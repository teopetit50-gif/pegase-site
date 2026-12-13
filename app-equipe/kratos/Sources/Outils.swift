// Kratos V1 : réglages, journal et petits outils partagés.
import Foundation

enum Reglages {
    /// Tout ce que Kratos garde vit ici, hors de tout dépôt : le modèle, les séances, le journal.
    static let dossier: URL = {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("Kratos", isDirectory: true)
        try? FileManager.default.createDirectory(at: base, withIntermediateDirectories: true)
        return base
    }()
    static var modele: URL { dossier.appendingPathComponent("modeles/ggml-large-v3-turbo.bin") }
    static var seances: URL { dossier.appendingPathComponent("seances", isDirectory: true) }
    /// Un dossier vide d'où lancer `claude` : aucun réglage de projet ne s'y applique.
    static var vide: URL {
        let u = dossier.appendingPathComponent("vide", isDirectory: true)
        try? FileManager.default.createDirectory(at: u, withIntermediateDirectories: true)
        return u
    }
    static let port = 8177
    static let frequence = 16_000

    /// Le chemin d'un outil installé sur le Mac (Homebrew ou dossier personnel), ou nil.
    static func outil(_ nom: String) -> String? {
        for d in ["/opt/homebrew/bin", "/usr/local/bin", NSHomeDirectory() + "/.local/bin", "/usr/bin"] {
            let p = d + "/" + nom
            if FileManager.default.isExecutableFile(atPath: p) { return p }
        }
        return nil
    }
}

struct Erreur: LocalizedError {
    let message: String
    init(_ m: String) { message = m }
    var errorDescription: String? { message }
}

private let verrouJournal = NSLock()

/// Une ligne dans le journal de Kratos et sur la sortie d'erreur. Jamais le texte d'un rendez-vous.
func journal(_ texte: String) {
    let ligne = "\(ISO8601DateFormatter().string(from: Date())) \(texte)\n"
    let donnees = Data(ligne.utf8)
    FileHandle.standardError.write(donnees)
    verrouJournal.lock()
    defer { verrouJournal.unlock() }
    let f = Reglages.dossier.appendingPathComponent("journal.txt")
    if let h = try? FileHandle(forWritingTo: f) {
        h.seekToEndOfFile()
        h.write(donnees)
        try? h.close()
    } else {
        try? donnees.write(to: f)
    }
}

/// 754 → « 12:34 », 3723 → « 1:02:03 » : le format que lit Omega Équipe.
func heureLisible(_ s: Double) -> String {
    let t = max(0, Int(s))
    let h = t / 3600, m = (t % 3600) / 60, r = t % 60
    return h > 0 ? String(format: "%d:%02d:%02d", h, m, r) : String(format: "%d:%02d", m, r)
}

/// Les mots d'un texte, sans accents ni ponctuation, pour comparer deux phrases.
func mots(_ texte: String) -> Set<String> {
    let plat = texte.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: Locale(identifier: "fr_FR"))
    return Set(plat.components(separatedBy: CharacterSet.alphanumerics.inverted).filter { $0.count > 2 })
}

/// Ressemblance de deux phrases, de 0 à 1 (mots communs sur mots en tout).
func ressemblance(_ a: String, _ b: String) -> Double {
    let x = mots(a), y = mots(b)
    guard x.count >= 3, y.count >= 3 else { return 0 }
    return Double(x.intersection(y).count) / Double(x.union(y).count)
}

/// Un mot ramené à sa forme simple : sans accent, sans majuscule, sans ponctuation.
func formeSimple(_ mot: String) -> String {
    let plat = mot.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: Locale(identifier: "fr_FR"))
    return String(String.UnicodeScalarView(plat.unicodeScalars.filter { CharacterSet.alphanumerics.contains($0) }))
}

/// Sans casque, le micro réentend ce que le Mac joue. Retire d'une réplique du micro toute suite d'au moins trois mots
/// qu'on retrouve dans ce que le Mac a joué au même moment (`joue`), et rend ce qui reste ; nil s'il ne reste rien qui vaille.
/// Chaque mot joué ne sert qu'une fois : si on répète exprès les mots du client après lui, la répétition reste.
func sansEcho(_ texte: String, joue: String) -> String? {
    let brut = texte.split(separator: " ").map(String.init)
    let a = brut.map(formeSimple)
    let b = joue.split(separator: " ").map { formeSimple(String($0)) }.filter { !$0.isEmpty }
    guard !b.isEmpty, !a.isEmpty else { return texte }
    func pareils(_ x: String, _ y: String) -> Bool {
        x == y || (min(x.count, y.count) >= 4 && (x.hasPrefix(y) || y.hasPrefix(x)))
    }
    var retire = [Bool](repeating: false, count: a.count)
    var pris = [Bool](repeating: false, count: b.count)
    var i = 0
    while i < a.count {
        guard !a[i].isEmpty else { i += 1; continue }
        var meilleur = (longueur: 0, fin: i, depart: 0)
        for j in 0..<b.count where !pris[j] && pareils(a[i], b[j]) {
            var longueur = 0, x = i, y = j
            while x < a.count, y < b.count, !pris[y] {
                if a[x].isEmpty { x += 1; continue }
                guard pareils(a[x], b[y]) else { break }
                longueur += 1; x += 1; y += 1
            }
            if longueur > meilleur.longueur { meilleur = (longueur, x, j) }
        }
        if meilleur.longueur >= 3 {
            for k in i..<meilleur.fin { retire[k] = true }
            for k in meilleur.depart..<(meilleur.depart + meilleur.longueur) { pris[k] = true }
            i = meilleur.fin
        } else {
            i += 1
        }
    }
    guard retire.contains(true) else { return texte }
    let enTout = a.filter { !$0.isEmpty }.count
    let restants = zip(a, retire).filter { !$0.1 && !$0.0.isEmpty }.count
    if restants == 0 { return nil }
    // Un ou deux mots isolés au milieu d'une longue phrase réentendue : une faute de transcription de l'écho, pas une parole.
    if enTout >= 6, restants <= 2, Double(restants) / Double(enTout) < 0.25 { return nil }
    return zip(brut, retire).filter { !$0.1 }.map(\.0).joined(separator: " ")
}

/// Lance un programme, lui donne une entrée, attend au plus `delai` secondes et rend sa sortie.
func lancer(_ chemin: String, _ arguments: [String], entree: String? = nil, dossier: URL? = nil,
            environnement: [String: String]? = nil, delai: Double = 60) async -> (code: Int32, sortie: String, erreurs: String) {
    await withCheckedContinuation { suite in
        DispatchQueue.global(qos: .userInitiated).async {
            let p = Process()
            p.executableURL = URL(fileURLWithPath: chemin)
            p.arguments = arguments
            if let dossier { p.currentDirectoryURL = dossier }
            if let environnement { p.environment = environnement }
            let sortie = Pipe(), erreurs = Pipe(), stdin = Pipe()
            p.standardOutput = sortie
            p.standardError = erreurs
            p.standardInput = stdin
            do { try p.run() } catch {
                suite.resume(returning: (-1, "", error.localizedDescription))
                return
            }
            if let entree { stdin.fileHandleForWriting.write(Data(entree.utf8)) }
            try? stdin.fileHandleForWriting.close()
            let garde = DispatchWorkItem { if p.isRunning { p.terminate() } }
            DispatchQueue.global().asyncAfter(deadline: .now() + delai, execute: garde)
            // Lire les deux sorties en parallèle : un programme bavard ne doit pas se bloquer sur un tuyau plein.
            var e = Data()
            let groupe = DispatchGroup()
            groupe.enter()
            DispatchQueue.global().async {
                e = erreurs.fileHandleForReading.readDataToEndOfFile()
                groupe.leave()
            }
            let s = sortie.fileHandleForReading.readDataToEndOfFile()
            groupe.wait()
            p.waitUntilExit()
            garde.cancel()
            suite.resume(returning: (p.terminationStatus, String(decoding: s, as: UTF8.self), String(decoding: e, as: UTF8.self)))
        }
    }
}

// ——— Google Meet : reconnaître une salle à l'adresse de son onglet, et lire le nom du rendez-vous dans son titre ———

/// « https://meet.google.com/abc-defg-hij?authuser=0 » → « abc-defg-hij ». nil quand l'adresse n'est pas une salle
/// (l'accueil de Meet, la page « nouvelle réunion », un autre site).
func codeMeet(_ adresse: String) -> String? {
    guard let u = URLComponents(string: adresse.trimmingCharacters(in: .whitespacesAndNewlines)), u.host == "meet.google.com" else { return nil }
    let salle = u.path.split(separator: "/").first.map(String.init) ?? ""
    let parts = salle.split(separator: "-", omittingEmptySubsequences: false)
    guard parts.map(\.count) == [3, 4, 3], salle.allSatisfy({ ("a"..."z").contains($0) || $0 == "-" }) else { return nil }
    return salle
}

/// Le titre de l'onglet (« Meet – R1 Sodimat », « Meet : abc-defg-hij ») → le nom du rendez-vous, ou "" quand l'onglet
/// ne porte que le code de la salle.
func nomDuMeet(_ titre: String, code: String) -> String {
    let bords = CharacterSet(charactersIn: "–—-:|·•").union(.whitespaces)
    var t = titre.trimmingCharacters(in: .whitespacesAndNewlines)
    // « (2) Meet – … » : le compteur de messages que certains navigateurs mettent devant.
    if t.hasPrefix("("), let f = t.firstIndex(of: ")"), t[t.index(after: t.startIndex)..<f].allSatisfy(\.isNumber) {
        t = String(t[t.index(after: f)...]).trimmingCharacters(in: .whitespaces)
    }
    for marque in ["Google Meet", "Meet"] {
        if t.hasPrefix(marque) {
            let reste = t.dropFirst(marque.count)
            if let c = reste.unicodeScalars.first, !bords.contains(c) { continue }   // « Meeting… » n'est pas la marque
            t = String(reste).trimmingCharacters(in: bords)
            break
        }
        if t.hasSuffix(marque) {
            let reste = t.dropLast(marque.count)
            if let c = reste.unicodeScalars.last, !bords.contains(c) { continue }
            t = String(reste).trimmingCharacters(in: bords)
            break
        }
    }
    return t.isEmpty || t.lowercased() == code ? "" : t
}
