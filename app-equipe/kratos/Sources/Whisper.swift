// Kratos V1 : la transcription. Le serveur de whisper.cpp tourne sur ce Mac le temps du rendez-vous, modèle chargé une fois ;
// chaque prise de parole lui est envoyée en local (127.0.0.1). Rien ne sort du Mac, rien n'est facturé.
import Foundation

final class Whisper {
    private var processus: Process?
    private let racine = "http://127.0.0.1:\(Reglages.port)"

    var pret: Bool { processus?.isRunning == true }

    /// Lance le serveur et attend que le modèle soit chargé.
    func demarrer() async throws {
        if pret { return }
        guard let serveur = Reglages.outil("whisper-server") else {
            throw Erreur("whisper-server n'est pas installé sur ce Mac (brew install whisper-cpp).")
        }
        guard FileManager.default.fileExists(atPath: Reglages.modele.path) else {
            throw Erreur("Le modèle manque : \(Reglages.modele.path)")
        }
        // Un serveur resté d'une séance interrompue garderait 2 Go pour rien : on ne ferme que le nôtre, reconnu à son port.
        _ = await lancer("/usr/bin/pkill", ["-f", "whisper-server.*--port \(Reglages.port)"], delai: 5)
        let p = Process()
        p.executableURL = URL(fileURLWithPath: serveur)
        p.arguments = ["-m", Reglages.modele.path, "-l", "fr", "--host", "127.0.0.1", "--port", "\(Reglages.port)", "-t", "4", "-sns", "-nf"]
        p.standardOutput = FileHandle.nullDevice
        p.standardError = FileHandle.nullDevice
        try p.run()
        processus = p
        journal("whisper : serveur lancé (pid \(p.processIdentifier))")
        let debut = Date()
        while Date().timeIntervalSince(debut) < 90 {
            if !p.isRunning { throw Erreur("Le serveur de transcription s'est arrêté au démarrage (mémoire insuffisante ?).") }
            if await repond() {
                journal("whisper : modèle chargé en \(Int(Date().timeIntervalSince(debut))) s")
                return
            }
            try? await Task.sleep(nanoseconds: 400_000_000)
        }
        arreter()
        throw Erreur("Le modèle n'a pas fini de charger en 90 s.")
    }

    func arreter() {
        if let p = processus, p.isRunning {
            p.terminate()
            journal("whisper : serveur arrêté")
        }
        processus = nil
    }

    private func repond() async -> Bool {
        var r = URLRequest(url: URL(string: racine + "/")!)
        r.timeoutInterval = 2
        guard let (_, rep) = try? await URLSession.shared.data(for: r) else { return false }
        return (rep as? HTTPURLResponse)?.statusCode == 200
    }

    /// Le texte d'une prise de parole, ou nil. `amorce` : les noms à reconnaître et la fin de la phrase d'avant.
    func transcrire(_ echantillons: [Float], amorce: String) async -> String? {
        guard pret, echantillons.count > Reglages.frequence / 4 else { return nil }
        let limite = "kratos-\(UUID().uuidString)"
        var corps = Data()
        func champ(_ nom: String, _ valeur: String) {
            corps.append(Data("--\(limite)\r\nContent-Disposition: form-data; name=\"\(nom)\"\r\n\r\n\(valeur)\r\n".utf8))
        }
        champ("response_format", "json")
        champ("temperature", "0.0")
        champ("language", "fr")
        if !amorce.isEmpty { champ("prompt", String(amorce.suffix(380))) }
        corps.append(Data("--\(limite)\r\nContent-Disposition: form-data; name=\"file\"; filename=\"prise.wav\"\r\nContent-Type: audio/wav\r\n\r\n".utf8))
        corps.append(wav(echantillons))
        corps.append(Data("\r\n--\(limite)--\r\n".utf8))
        var r = URLRequest(url: URL(string: racine + "/inference")!)
        r.httpMethod = "POST"
        r.timeoutInterval = 120
        r.setValue("multipart/form-data; boundary=\(limite)", forHTTPHeaderField: "Content-Type")
        guard let (donnees, rep) = try? await URLSession.shared.upload(for: r, from: corps),
              (rep as? HTTPURLResponse)?.statusCode == 200,
              let json = try? JSONSerialization.jsonObject(with: donnees) as? [String: Any],
              let texte = json["text"] as? String else { return nil }
        return nettoyer(texte)
    }
}

private let INVENTE = try! NSRegularExpression(pattern: "sous-?titr|amara\\.org|soustitreur|merci d'avoir regard|abonnez-vous|radio-canada", options: [.caseInsensitive])
private let ENTRE_CROCHETS = try! NSRegularExpression(pattern: "\\[[^\\]]*\\]|\\([^)]*\\)|\\*[^*]*\\*|♪", options: [])

/// Retire ce que Whisper invente sur un silence (les génériques de sous-titres) et les bruits entre crochets.
func nettoyer(_ brut: String) -> String? {
    var t = brut.replacingOccurrences(of: "\n", with: " ")
    t = ENTRE_CROCHETS.stringByReplacingMatches(in: t, range: NSRange(t.startIndex..., in: t), withTemplate: " ")
    t = t.replacingOccurrences(of: " +", with: " ", options: .regularExpression).trimmingCharacters(in: .whitespacesAndNewlines)
    if t.count < 2 { return nil }
    if t.count < 140, INVENTE.firstMatch(in: t, range: NSRange(t.startIndex..., in: t)) != nil { return nil }
    if t.allSatisfy({ ".…!?- ".contains($0) }) { return nil }
    return t
}
