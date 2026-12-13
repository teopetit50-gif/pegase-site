// Kratos V1 : la séance. Elle tient le rendez-vous de bout en bout : sources, transcription en direct, relances,
// puis la passe finale qui relit tout l'enregistrement par longs blocs et écrit la transcription que lit Omega Équipe.
import AppKit
import AVFoundation
import Foundation

struct Replique: Identifiable, Equatable {
    let id = UUID()
    var t: Double
    var fin: Double
    var piste: Piste
    var texte: String
}

enum Etat: Equatable {
    case repos, chargement, ecoute, finale, finie
}

@MainActor
final class Seance: ObservableObject {
    // La préparation
    @Published var client = ""
    @Published var noms = ""
    @Published var fiche = ""
    @Published var voixMicro = "Omega"
    @Published var voixMac = "Client"
    @Published var accord = false
    @Published var avecMicro = true
    @Published var avecMac = true
    // Le rendez-vous
    @Published var etat: Etat = .repos
    @Published var info = ""
    @Published var alerte = ""
    @Published var duree: Double = 0
    @Published var niveaux: [Piste: Float] = [:]
    @Published var repliques: [Replique] = []
    @Published var relances: [Relance] = []
    @Published var points: [String: String] = [:]
    @Published var chiffres: [String] = []
    @Published var analyseInfo = ""
    @Published var relancesPretes: Bool?
    @Published var progression: Double = 0
    @Published var dossierSeance: URL?
    @Published var transcriptionFinale: URL?
    /// Vrai quand la séance a été démarrée par la veille, sur un Google Meet : le bandeau flottant s'affiche.
    @Published var seul = false

    var avecAnalyse = true
    private let whisper = Whisper()
    private let analyse = Analyse()
    private let pipeline = Pipeline()
    private var micro: Micro?
    private var mac: SonDuMac?
    private var deuxPistes = false
    private var debut = Date()
    private var horloge: Timer?
    private var fileDirect: Task<Void, Never> = Task {}
    private var enAttente = 0
    private var boucleAnalyse: Task<Void, Never>?
    private var analyseEnCours = false
    private var caracteresAnalyses = 0
    private var derniereAnalyse = Date.distantPast
    private var compteurRelances = 0
    private var macEntendu = false
    /// Le client, les noms et la fiche tels qu'ils étaient au dernier démarrage : s'ils n'ont pas bougé depuis,
    /// ils appartiennent au rendez-vous d'avant.
    private var preparationPrise: [String]?
    /// Change à chaque remise à zéro : une analyse revenue après coup ne s'applique pas au rendez-vous suivant.
    private var tour = 0

    init() {
        NotificationCenter.default.addObserver(forName: NSApplication.willTerminateNotification, object: nil, queue: .main) { [whisper] _ in
            whisper.arreter()
        }
    }

    var modelePresent: Bool { FileManager.default.fileExists(atPath: Reglages.modele.path) }

    func verifierRelances() async {
        relancesPretes = await analyse.connecte()
    }

    func nom(_ piste: Piste) -> String {
        if piste == .mac { return voixMac.isEmpty ? "Client" : voixMac }
        return deuxPistes ? (voixMicro.isEmpty ? "Omega" : voixMicro) : "Salle"
    }

    // ——— Démarrer, terminer ———

    /// Démarré par la veille : un Google Meet vient de commencer. Rend vrai si Kratos écoute.
    func demarrerSeul(_ nomDuMeet: String) async -> Bool {
        guard etat == .repos || etat == .finie else { return false }
        // Une préparation saisie pour ce rendez-vous est gardée ; celle du rendez-vous d'avant, restée telle quelle, est retirée.
        if let prise = preparationPrise, prise == [client, noms, fiche] {
            client = ""
            noms = ""
            fiche = ""
        }
        if client.trimmingCharacters(in: .whitespaces).isEmpty { client = nomDuMeet.isEmpty ? "Google Meet" : nomDuMeet }
        avecMicro = true
        avecMac = true
        await demarrer(seul: true)
        return etat == .ecoute
    }

    /// `seul` : démarré par la veille. L'accord ne peut pas être coché d'avance : le bandeau rappelle de le demander,
    /// et « Il refuse » efface tout.
    func demarrer(seul: Bool = false) async {
        guard etat == .repos || etat == .finie else { return }
        guard seul || accord else {
            alerte = "Sans son accord pour l'enregistrement, Kratos n'écoute pas : cochez la case une fois qu'il a dit oui."
            return
        }
        guard avecMicro || avecMac else {
            alerte = "Choisissez au moins une source : le micro, le son du Mac, ou les deux."
            return
        }
        remettreAZero()
        self.seul = seul
        preparationPrise = [client, noms, fiche]
        etat = .chargement
        info = "Chargement du modèle…"
        var modele: Task<Void, Error>?
        do {
            if avecMicro, !(await Micro.autorise()) {
                throw Erreur("Le micro est refusé. Réglages Système, Confidentialité et sécurité, Micro : cochez Kratos.")
            }
            guard modelePresent else { throw Erreur("Le modèle manque : \(Reglages.modele.path)") }
            let dossier = try ouvrirDossier()
            var pistes: [Piste] = []
            if avecMicro { pistes.append(.micro) }
            if avecMac { pistes.append(.mac) }
            deuxPistes = pistes.count == 2
            try pipeline.ouvrir(pistes, dans: dossier, tempsReel: true) { [weak self] s in
                Task { @MainActor in self?.recu(s) }
            }
            // Le modèle se charge pendant que Kratos écoute déjà : les premières secondes de l'appel sont gardées,
            // leurs prises de parole attendent leur tour derrière lui.
            let chargement = Task { try await whisper.demarrer() }
            modele = chargement
            fileDirect = Task { _ = try? await chargement.value }
            if avecMac {
                let m = SonDuMac()
                try m.demarrer { [pipeline] e in pipeline.ajouter(.mac, e) }
                mac = m
            }
            if avecMicro {
                let m = Micro()
                try m.demarrer { [pipeline] e in pipeline.ajouter(.micro, e) }
                micro = m
            }
            debut = Date()
            try await chargement.value
            etat = .ecoute
            info = "En écoute"
            journal("séance : démarrée (\(pistes.map(\.rawValue).joined(separator: " + "))\(seul ? ", toute seule" : ""))")
            horloge = Timer.scheduledTimer(withTimeInterval: 0.25, repeats: true) { [weak self] _ in
                Task { @MainActor in self?.battre() }
            }
            if avecAnalyse { lancerBoucleAnalyse() }
        } catch {
            arreterSources()
            // Si le modèle était encore en train de se charger, on attend qu'il ait fini pour bien arrêter son serveur.
            _ = try? await modele?.value
            whisper.arreter()
            // Ce qui a été capté pendant un démarrage raté ne sert à rien : on ne le garde pas.
            _ = await pipeline.fermer()
            if let d = dossierSeance { try? FileManager.default.removeItem(at: d) }
            dossierSeance = nil
            etat = .repos
            info = ""
            alerte = error.localizedDescription
            journal("séance : démarrage impossible (\(error.localizedDescription))")
        }
    }

    func terminer() async {
        guard etat == .ecoute else { return }
        arreterSources()
        await finir()
    }

    /// Il refuse l'enregistrement : tout s'arrête et rien n'est gardé de ce rendez-vous, ni le son ni le texte.
    func refuser() async {
        guard etat == .ecoute else { return }
        arreterSources()
        etat = .finale
        info = "Effacement…"
        _ = await pipeline.fermer()
        await Task.yield()
        while enAttente > 0 { await fileDirect.value }
        whisper.arreter()
        if let d = dossierSeance { try? FileManager.default.removeItem(at: d) }
        dossierSeance = nil
        remettreAZero()
        etat = .repos
        info = "Effacé : rien n'a été gardé de ce rendez-vous."
        journal("séance : effacée à la demande (enregistrement refusé)")
    }

    private func arreterSources() {
        horloge?.invalidate()
        horloge = nil
        boucleAnalyse?.cancel()
        boucleAnalyse = nil
        micro?.arreter()
        mac?.arreter()
        micro = nil
        mac = nil
        niveaux = [:]
    }

    private func battre() {
        guard etat == .ecoute else { return }
        duree = Date().timeIntervalSince(debut)
        niveaux = pipeline.niveaux()
        if (niveaux[.mac] ?? 0) > 0.0001 { macEntendu = true }
        if avecMac, !macEntendu, duree > 25, alerte.isEmpty {
            alerte = "Le son du Mac est muet. Si une visio joue en ce moment : Réglages Système, Confidentialité et sécurité, Enregistrement de l'écran et de l'audio du système, cochez Kratos."
        } else if macEntendu, alerte.hasPrefix("Le son du Mac est muet") {
            alerte = ""
        }
    }

    private func remettreAZero() {
        alerte = ""
        repliques = []
        relances = []
        points = [:]
        chiffres = []
        duree = 0
        progression = 0
        analyseInfo = ""
        transcriptionFinale = nil
        caracteresAnalyses = 0
        compteurRelances = 0
        derniereAnalyse = .distantPast
        macEntendu = false
        enAttente = 0
        tour += 1
    }

    private func ouvrirDossier() throws -> URL {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd HHmm"
        let propre = client.components(separatedBy: CharacterSet(charactersIn: "/:\\?%*|\"<>")).joined(separator: " ").trimmingCharacters(in: .whitespaces)
        let d = Reglages.seances.appendingPathComponent("\(f.string(from: Date())) \(propre.isEmpty ? "sans nom" : propre)", isDirectory: true)
        try FileManager.default.createDirectory(at: d, withIntermediateDirectories: true)
        dossierSeance = d
        return d
    }

    // ——— Le direct ———

    private func recu(_ s: Segment) {
        enAttente += 1
        let precedente = fileDirect
        fileDirect = Task { [weak self] in
            await precedente.value
            await self?.traiter(s)
        }
    }

    private func traiter(_ s: Segment) async {
        defer { enAttente -= 1 }
        guard let texte = await whisper.transcrire(s.echantillons, amorce: amorce(s.piste, suite: repliques.last(where: { $0.piste == s.piste })?.texte ?? "")) else { return }
        guard let r = sansEchoDuMac(Replique(t: s.debut, fin: s.fin, piste: s.piste, texte: texte)) else { return }
        inserer(r)
        if etat != .ecoute || horloge == nil { duree = max(duree, s.fin) }
        ecrire("direct.txt", texteDe(repliques))
    }

    /// Les noms à reconnaître et la fin de la phrase d'avant : Whisper s'en sert pour écrire juste.
    private func amorce(_ piste: Piste, suite: String) -> String {
        var a = "Rendez-vous entre Omega et \(client.isEmpty ? "un dirigeant" : client)."
        if !noms.isEmpty { a += " \(noms)." }
        return a + " " + String(suite.suffix(200))
    }

    /// Sans casque, le micro réentend le client : la même phrase arrive deux fois. On garde celle du son du Mac.
    /// Ce que le Mac a joué autour d'une réplique du micro : c'est là qu'on cherche l'écho.
    private func joueAutour(_ r: Replique, dans liste: [Replique], marge: Double) -> String {
        liste.filter { $0.piste == .mac && $0.t < r.fin + marge && $0.fin > r.t - marge }.map(\.texte).joined(separator: " ")
    }

    /// Sans casque, le micro réentend le client. Rend la réplique sans cet écho, ou nil s'il n'en reste rien.
    /// Une réplique du Mac peut arriver après son écho : elle nettoie alors les répliques du micro déjà affichées autour d'elle.
    private func sansEchoDuMac(_ r: Replique) -> Replique? {
        guard deuxPistes else { return r }
        if r.piste == .micro {
            guard let reste = sansEcho(r.texte, joue: joueAutour(r, dans: repliques, marge: 3)) else { return nil }
            var nette = r
            nette.texte = reste
            return nette
        }
        repliques = repliques.compactMap { m in
            guard m.piste == .micro, m.t < r.fin + 3, m.fin > r.t - 3 else { return m }
            guard let reste = sansEcho(m.texte, joue: joueAutour(m, dans: repliques, marge: 3) + " " + r.texte) else { return nil }
            var nette = m
            nette.texte = reste
            return nette
        }
        return r
    }

    private func inserer(_ r: Replique) {
        var i = repliques.count
        while i > 0, repliques[i - 1].t > r.t { i -= 1 }
        if i > 0, repliques[i - 1].piste == r.piste, r.t - repliques[i - 1].fin < 1.2, repliques[i - 1].texte.count < 600 {
            repliques[i - 1].texte += " " + r.texte
            repliques[i - 1].fin = r.fin
        } else {
            repliques.insert(r, at: i)
        }
    }

    /// Le format que lit Omega Équipe : « 12:34 - Nom », puis ce qu'il a dit.
    func texteDe(_ liste: [Replique]) -> String {
        liste.map { "\(heureLisible($0.t)) - \(nom($0.piste))\n\($0.texte)\n" }.joined(separator: "\n")
    }

    private func ecrire(_ fichier: String, _ texte: String) {
        guard let d = dossierSeance else { return }
        try? texte.write(to: d.appendingPathComponent(fichier), atomically: true, encoding: .utf8)
    }

    // ——— Les relances ———

    private func lancerBoucleAnalyse() {
        boucleAnalyse = Task { [weak self] in
            while !Task.isCancelled {
                try? await Task.sleep(nanoseconds: 12_000_000_000)
                if Task.isCancelled { return }
                await self?.analyser(force: false)
            }
        }
    }

    func analyser(force: Bool) async {
        guard avecAnalyse, !analyseEnCours else { return }
        let total = repliques.reduce(0) { $0 + $1.texte.count }
        guard total > caracteresAnalyses else { return }
        guard force || (total - caracteresAnalyses >= 220 && Date().timeIntervalSince(derniereAnalyse) >= 40) else { return }
        analyseEnCours = true
        analyseInfo = "Analyse en cours…"
        let ceTour = tour
        let resultat = await analyse.passer(demande())
        analyseEnCours = false
        guard ceTour == tour else { return }
        derniereAnalyse = Date()
        switch resultat {
        case .success(let r):
            caracteresAnalyses = total
            appliquer(r)
            analyseInfo = "Analysé jusqu'à \(heureLisible(duree))"
        case .failure(let e):
            analyseInfo = e.message
            journal("analyse : \(e.message)")
        }
    }

    private func demande() -> String {
        var l: [String] = []
        l.append("Client : \(client.isEmpty ? "non renseigné" : client)")
        l.append("Minute du rendez-vous : \(heureLisible(duree))")
        l.append(deuxPistes || !repliques.contains { $0.piste == .micro }
            ? "Voix : « \(nom(.mac)) » est le dirigeant ; « \(voixMicro) » est l'équipe d'Omega."
            : "Une seule piste, « Salle » : les voix de l'équipe d'Omega et du dirigeant sont mêlées, à distinguer par le sens.")
        if !points.isEmpty {
            l.append("\nPoints déjà connus :")
            for a in AXES where points[a.cle] != nil { l.append("- \(a.cle) : \(points[a.cle]!)") }
        }
        let ouvertes = relances.filter { $0.etat == .ouverte }
        if !ouvertes.isEmpty {
            l.append("\nRelances ouvertes :")
            for r in ouvertes { l.append("- [\(r.id)] « \(r.citation) » → \(r.question)") }
        }
        let fermees = relances.filter { $0.etat != .ouverte }
        if !fermees.isEmpty {
            l.append("\nRelances déjà posées ou écartées (ne pas les reproposer) :")
            for r in fermees { l.append("- \(r.question)") }
        }
        if !fiche.isEmpty { l.append("\nFiche d'audit, écrite avant le rendez-vous :\n\(fiche.prefix(4000))") }
        // La transcription : tout tant qu'elle est courte, sinon les dix mille derniers signes. Le nouveau est marqué.
        var lignes: [String] = []
        var cumul = 0
        var marque = false
        for r in repliques {
            if !marque, cumul >= caracteresAnalyses, caracteresAnalyses > 0 {
                lignes.append("==== nouveau depuis la dernière passe ====")
                marque = true
            }
            lignes.append("\(heureLisible(r.t)) \(nom(r.piste)) : \(r.texte)")
            cumul += r.texte.count
        }
        var garde: [String] = []
        var taille = 0
        for ligne in lignes.reversed() {
            if taille + ligne.count > 10_000, !garde.isEmpty { break }
            garde.insert(ligne, at: 0)
            taille += ligne.count
        }
        l.append("\nTranscription\(garde.count < lignes.count ? " (la fin seulement)" : "") :\n" + garde.joined(separator: "\n"))
        return l.joined(separator: "\n")
    }

    private func appliquer(_ r: ResultatAnalyse) {
        for id in r.couvertes {
            if let i = relances.firstIndex(where: { $0.id == id && $0.etat == .ouverte }) { relances[i].etat = .couverte }
        }
        for n in r.relances.prefix(2) {
            if relances.contains(where: { ressemblance($0.question, n.question) > 0.6 }) { continue }
            compteurRelances += 1
            relances.append(Relance(id: "r\(compteurRelances)", minute: heureLisible(duree), citation: n.citation, question: n.question, etat: .ouverte))
        }
        for p in r.points { points[p.cle] = p.valeur }
        for c in r.chiffres where !chiffres.contains(where: { ressemblance($0, c) > 0.7 || $0 == c }) { chiffres.append(c) }
        sauver()
    }

    func marquer(_ id: String, _ etat: Relance.Etat) {
        if let i = relances.firstIndex(where: { $0.id == id }) {
            relances[i].etat = etat
            sauver()
        }
    }

    private func sauver() {
        var l = ["Relances"]
        for r in relances { l.append("- [\(r.etat.rawValue)] \(r.minute) « \(r.citation) » → \(r.question)") }
        l.append("\nLes douze points")
        for a in AXES { l.append("- \(a.court) : \(points[a.cle] ?? "")") }
        l.append("\nChiffres cités")
        for c in chiffres { l.append("- \(c)") }
        ecrire("notes.txt", l.joined(separator: "\n") + "\n")
    }

    // ——— La fin : attendre le direct, une dernière analyse, puis la passe finale ———

    private func finir() async {
        etat = .finale
        info = "Fin du direct…"
        let pistes = await pipeline.fermer()
        // Les dernières prises reviennent par la file principale : on la laisse se vider avant d'attendre le direct.
        await Task.yield()
        while enAttente > 0 { await fileDirect.value }
        await analyser(force: true)
        info = "Passe finale : tout l'enregistrement est relu d'un seul tenant…"
        let finales = await passeFinale(pistes)
        let retenues = finales.isEmpty ? repliques : finales
        ecrire("transcription.txt", texteDe(retenues))
        if let d = dossierSeance { transcriptionFinale = d.appendingPathComponent("transcription.txt") }
        if !finales.isEmpty { repliques = finales }
        sauver()
        whisper.arreter()
        etat = .finie
        info = "Terminé : \(retenues.count) répliques, \(heureLisible(retenues.last?.fin ?? duree))"
        journal("séance : terminée (\(retenues.count) répliques)")
    }

    private func passeFinale(_ pistes: [Piste: (url: URL, zones: [(Int, Int)])]) async -> [Replique] {
        var blocs: [(piste: Piste, url: URL, de: Int, a: Int)] = []
        for (p, v) in pistes { for b in regrouper(v.zones) { blocs.append((p, v.url, b.0, b.1)) } }
        blocs.sort { $0.de < $1.de }
        guard !blocs.isEmpty else { return [] }
        let f = Double(Reglages.frequence)
        var rendu: [Replique] = []
        var suites: [Piste: String] = [:]
        for (i, b) in blocs.enumerated() {
            let e = EcritureWav.lire(b.url, de: b.de, a: b.a)
            if let t = await whisper.transcrire(e, amorce: amorce(b.piste, suite: suites[b.piste] ?? "")) {
                rendu.append(Replique(t: Double(b.de) / f, fin: Double(b.a) / f, piste: b.piste, texte: t))
                suites[b.piste] = t
            }
            progression = Double(i + 1) / Double(blocs.count)
        }
        if deuxPistes {
            let duMac = rendu
            rendu = rendu.compactMap { r in
                guard r.piste == .micro else { return r }
                guard let reste = sansEcho(r.texte, joue: joueAutour(r, dans: duMac, marge: 2)) else { return nil }
                var nette = r
                nette.texte = reste
                return nette
            }
        }
        // Deux blocs qui se suivent de près sur la même piste : une seule réplique.
        var fusion: [Replique] = []
        for r in rendu {
            if let d = fusion.last, d.piste == r.piste, r.t - d.fin < 1.5, d.texte.count < 900 {
                fusion[fusion.count - 1].texte += " " + r.texte
                fusion[fusion.count - 1].fin = r.fin
            } else {
                fusion.append(r)
            }
        }
        return fusion
    }

    // ——— L'essai sans micro : rejouer un ou deux fichiers comme si c'était un rendez-vous ———

    func essai(fichiers: [Piste: URL]) async throws {
        remettreAZero()
        accord = true
        etat = .chargement
        let dossier = try ouvrirDossier()
        try await whisper.demarrer()
        deuxPistes = fichiers.count == 2
        try pipeline.ouvrir(Array(fichiers.keys), dans: dossier, tempsReel: false) { [weak self] s in
            Task { @MainActor in self?.recu(s) }
        }
        etat = .ecoute
        var sons: [Piste: [Float]] = [:]
        for (p, url) in fichiers { sons[p] = try Self.lireFichier(url) }
        let pas = Reglages.frequence / 4
        let longueur = sons.values.map(\.count).max() ?? 0
        var i = 0
        while i < longueur {
            for (p, e) in sons where i < e.count { pipeline.ajouter(p, Array(e[i..<min(e.count, i + pas)])) }
            i += pas
        }
        await finir()
    }

    private static func lireFichier(_ url: URL) throws -> [Float] {
        let f = try AVAudioFile(forReading: url)
        let vers16k = Vers16k()
        var rendu: [Float] = []
        while f.framePosition < f.length {
            guard let tampon = AVAudioPCMBuffer(pcmFormat: f.processingFormat, frameCapacity: 16384) else { break }
            try f.read(into: tampon)
            if tampon.frameLength == 0 { break }
            rendu.append(contentsOf: vers16k.convertir(tampon))
        }
        return rendu
    }

    // ——— L'essai de capture (Kratos --essai-capture <secondes>) : un vrai démarrage, arrêté tout seul ———

    /// Démarre sur le micro et le son du Mac comme pour un rendez-vous, écoute le temps donné, puis termine.
    /// Le journal garde le niveau le plus fort entendu sur chaque source : c'est la preuve que les autorisations et la capture tiennent.
    func essaiDeCapture(_ secondes: Double) async {
        client = "Essai de capture"
        accord = true
        avecAnalyse = false
        journal("essai de capture : \(Int(secondes)) s")
        await demarrer()
        guard etat == .ecoute else {
            journal("essai de capture : pas démarré (\(alerte))")
            return
        }
        var plusFort: [Piste: Float] = [:]
        let fin = Date().addingTimeInterval(secondes)
        while Date() < fin, etat == .ecoute {
            try? await Task.sleep(nanoseconds: 250_000_000)
            for (piste, niveau) in niveaux { plusFort[piste] = max(plusFort[piste] ?? 0, niveau) }
        }
        journal(String(format: "essai de capture : niveau le plus fort, micro %.4f, son du Mac %.4f", plusFort[.micro] ?? 0, plusFort[.mac] ?? 0))
        await terminer()
        journal("essai de capture : fini, \(repliques.count) répliques, micro \(repliques.filter { $0.piste == .micro }.count), son du Mac \(repliques.filter { $0.piste == .mac }.count)")
    }

    // ——— L'aperçu : un rendez-vous inventé, pour dessiner la fenêtre sans micro (Kratos --image) ———

    func apercu() {
        client = "Essai Distribution"
        deuxPistes = true
        etat = .ecoute
        duree = 754
        info = "En écoute"
        analyseInfo = "Analysé jusqu'à 12:10"
        niveaux = [.micro: 0.25, .mac: 0.6]
        repliques = [
            Replique(t: 690, fin: 696, piste: .micro, texte: "Avant d'entrer dans le détail, quelles sont vos trois priorités pour l'année qui vient ?"),
            Replique(t: 697, fin: 717, piste: .mac, texte: "La première, c'est d'arrêter de perdre des commandes. On en perd toutes les semaines, parce que les commerciaux ne voient pas le stock en temps réel. La deuxième, c'est la trésorerie : les clients nous paient à 70 jours en moyenne."),
            Replique(t: 718, fin: 722, piste: .micro, texte: "Qui s'occupe des relances de paiement aujourd'hui ?"),
            Replique(t: 723, fin: 735, piste: .mac, texte: "C'est Nadine, à la comptabilité. Elle y passe à peu près deux jours par semaine, avec un tableau Excel. On a déjà essayé un autre outil il y a deux ans, mais ça n'a pas tenu."),
        ]
        relances = [
            Relance(id: "r1", minute: "11:41", citation: "On en perd toutes les semaines", question: "Combien de commandes perdez-vous par semaine, et que représente une commande perdue ?", etat: .ouverte),
            Relance(id: "r2", minute: "12:10", citation: "ça n'a pas tenu", question: "Qu'est-ce qui a fait que cet outil n'a pas tenu il y a deux ans ?", etat: .ouverte),
        ]
        points = [
            "priorites": "Arrêter de perdre des commandes, la trésorerie, remplacer le logiciel avant la clôture de juin.",
            "douleur": "Nadine passe deux jours par semaine aux relances de paiement.",
        ]
        chiffres = ["70 jours : délai moyen de paiement des clients", "2 jours par semaine : temps passé aux relances"]
    }
}
