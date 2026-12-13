// Kratos V1 : la veille. Comme Fathom, Kratos se met à écouter tout seul quand un Google Meet commence, et s'arrête
// quand il finit. Il ne rejoint pas l'appel comme un participant : il regarde, sur ce Mac, quel programme se sert du
// micro. Quand c'est un navigateur et qu'un de ses onglets est une salle Google Meet, un appel a commencé.
import AppKit
import CoreAudio
import Foundation

struct Navigateur: Equatable {
    let nom: String
    let identifiant: String
    /// Le mot d'AppleScript pour le titre d'un onglet : « title » chez Chrome et ses cousins, « name » chez Safari.
    let titre: String
}

/// Ce que le Mac dit d'un navigateur à un instant : se sert-il du micro, joue-t-il du son.
struct Vu {
    let navigateur: Navigateur
    var micro: Bool
    var son: Bool
}

enum Onglets {
    /// Les salles Google Meet ouvertes : le code de la salle et le titre de l'onglet.
    case lus([(code: String, titre: String)])
    /// Le Mac ne laisse pas Kratos lire les onglets de ce navigateur (Confidentialité, Automatisation).
    case refuses
    case illisibles
}

enum Ecoute {
    static let navigateurs: [Navigateur] = {
        var liste = [
            Navigateur(nom: "Google Chrome", identifiant: "com.google.Chrome", titre: "title"),
            Navigateur(nom: "Brave", identifiant: "com.brave.Browser", titre: "title"),
            Navigateur(nom: "Arc", identifiant: "company.thebrowser.Browser", titre: "title"),
            Navigateur(nom: "Microsoft Edge", identifiant: "com.microsoft.edgemac", titre: "title"),
            Navigateur(nom: "Safari", identifiant: "com.apple.Safari", titre: "name"),
        ]
        // Pour les essais : un autre programme tenu pour un navigateur (voir Kratos --essai-veille).
        if let essai = ProcessInfo.processInfo.environment["KRATOS_NAVIGATEUR"], !essai.isEmpty {
            liste.append(Navigateur(nom: "Essai", identifiant: essai, titre: "title"))
        }
        return liste
    }()

    private static func adresse(_ quoi: AudioObjectPropertySelector) -> AudioObjectPropertyAddress {
        AudioObjectPropertyAddress(mSelector: quoi, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
    }

    private static func nombre(_ objet: AudioObjectID, _ quoi: AudioObjectPropertySelector) -> Int32? {
        var a = adresse(quoi)
        var valeur: Int32 = 0
        var taille = UInt32(MemoryLayout<Int32>.size)
        return AudioObjectGetPropertyData(objet, &a, 0, nil, &taille, &valeur) == noErr ? valeur : nil
    }

    private static func texte(_ objet: AudioObjectID, _ quoi: AudioObjectPropertySelector) -> String? {
        var a = adresse(quoi)
        var valeur: Unmanaged<CFString>?
        var taille = UInt32(MemoryLayout<Unmanaged<CFString>?>.size)
        guard AudioObjectGetPropertyData(objet, &a, 0, nil, &taille, &valeur) == noErr, let valeur else { return nil }
        return valeur.takeRetainedValue() as String
    }

    /// Le navigateur auquel appartient un programme, d'après son identifiant (« com.brave.Browser.helper » → Brave).
    private static func navigateur(_ identifiant: String) -> Navigateur? {
        // Safari capte le micro par un programme d'Apple partagé : on ne le lui attribue que si Safari est ouvert.
        if identifiant == "com.apple.WebKit.GPU" {
            guard !NSRunningApplication.runningApplications(withBundleIdentifier: "com.apple.Safari").isEmpty else { return nil }
            return navigateurs.first { $0.identifiant == "com.apple.Safari" }
        }
        return navigateurs.first { identifiant == $0.identifiant || identifiant.hasPrefix($0.identifiant + ".") }
    }

    /// Les navigateurs ouverts, avec pour chacun : se sert-il du micro, joue-t-il du son. Le Mac le dit sans autorisation.
    static func vus() -> [Vu] {
        let systeme = AudioObjectID(kAudioObjectSystemObject)
        var a = adresse(kAudioHardwarePropertyProcessObjectList)
        var taille: UInt32 = 0
        guard AudioObjectGetPropertyDataSize(systeme, &a, 0, nil, &taille) == noErr, taille > 0 else { return [] }
        var objets = [AudioObjectID](repeating: 0, count: Int(taille) / MemoryLayout<AudioObjectID>.size)
        guard AudioObjectGetPropertyData(systeme, &a, 0, nil, &taille, &objets) == noErr else { return [] }
        let moi = ProcessInfo.processInfo.processIdentifier
        var rendu: [Vu] = []
        for o in objets {
            guard nombre(o, kAudioProcessPropertyPID) != moi,
                  let identifiant = texte(o, kAudioProcessPropertyBundleID), let n = navigateur(identifiant) else { continue }
            let micro = nombre(o, kAudioProcessPropertyIsRunningInput) == 1
            let son = nombre(o, kAudioProcessPropertyIsRunningOutput) == 1
            if let i = rendu.firstIndex(where: { $0.navigateur == n }) {
                rendu[i].micro = rendu[i].micro || micro
                rendu[i].son = rendu[i].son || son
            } else {
                rendu.append(Vu(navigateur: n, micro: micro, son: son))
            }
        }
        return rendu
    }

    /// Le petit programme AppleScript qui rend, pour un navigateur, ses onglets Google Meet : une ligne « adresse, tabulation, titre ».
    /// Il ne rend rien des autres onglets.
    static func script(_ n: Navigateur) -> String {
        """
        tell application id "\(n.identifiant)"
            set sortie to ""
            repeat with f in windows
                repeat with o in tabs of f
                    try
                        set u to URL of o
                        if u starts with "https://meet.google.com/" then set sortie to sortie & u & (character id 9) & (\(n.titre) of o) & (character id 10)
                    end try
                end repeat
            end repeat
            return sortie
        end tell
        """
    }

    /// Les salles Google Meet ouvertes dans ce navigateur. La première fois, le Mac demande s'il laisse Kratos lire ses onglets.
    static func onglets(_ n: Navigateur) async -> Onglets {
        let r: (code: Int32, sortie: String, erreurs: String)
        if let faux = ProcessInfo.processInfo.environment["KRATOS_ONGLETS"], !faux.isEmpty {
            r = await lancer(faux, [n.identifiant], delai: 10)
        } else {
            r = await lancer("/usr/bin/osascript", ["-e", script(n)], delai: 45)
        }
        guard r.code == 0 else {
            if r.erreurs.contains("-1743") { return .refuses }
            journal("veille : onglets de \(n.nom) illisibles (code \(r.code))")
            return .illisibles
        }
        return .lus(r.sortie.split(separator: "\n").compactMap { ligne in
            let p = ligne.split(separator: "\t", maxSplits: 1, omittingEmptySubsequences: false)
            guard let adresse = p.first, let code = codeMeet(String(adresse)) else { return nil }
            return (code, p.count > 1 ? String(p[1]) : "")
        })
    }
}

/// L'ouverture de Kratos à l'allumage du Mac : un petit fichier que le Mac lit à l'ouverture de la session.
/// Kratos s'ouvre alors sans fenêtre, dans la barre des menus, et veille.
enum AuDemarrage {
    static let fichier = URL(fileURLWithPath: NSHomeDirectory() + "/Library/LaunchAgents/fr.omegaai.kratos.plist")
    static var actif: Bool { FileManager.default.fileExists(atPath: fichier.path) }

    static func regler(_ oui: Bool) throws {
        if oui {
            guard let programme = Bundle.main.executablePath, programme.contains(".app/Contents/MacOS/") else {
                throw Erreur("Kratos doit être lancé depuis son app (dossier Applications) pour s'ouvrir à l'allumage du Mac.")
            }
            let contenu: [String: Any] = [
                "Label": "fr.omegaai.kratos",
                "ProgramArguments": [programme, "--discret"],
                "RunAtLoad": true,
                "ProcessType": "Interactive",
                "LimitLoadToSessionType": "Aqua",
            ]
            try FileManager.default.createDirectory(at: fichier.deletingLastPathComponent(), withIntermediateDirectories: true)
            try PropertyListSerialization.data(fromPropertyList: contenu, format: .xml, options: 0).write(to: fichier)
        } else if actif {
            try FileManager.default.removeItem(at: fichier)
        }
        journal("à l'allumage du Mac : \(oui ? "oui" : "non")")
    }
}

@MainActor
final class Veille: ObservableObject {
    /// Ce que la veille demande à la séance. Des fermetures, pour pouvoir l'essayer sans micro (Kratos --essai-veille).
    struct Actions {
        var libre: @MainActor () -> Bool
        var enEcoute: @MainActor () -> Bool
        var demarrer: @MainActor (String) async -> Bool
        var terminer: @MainActor () async -> Void
        static let aucune = Actions(libre: { false }, enEcoute: { false }, demarrer: { _ in false }, terminer: {})
    }

    @Published private(set) var active: Bool
    @Published private(set) var etat = ""
    @Published private(set) var court = "En veille"
    @Published private(set) var autorisations = ""
    @Published private(set) var auDemarrage = AuDemarrage.actif
    @Published private(set) var erreurDemarrage = ""

    private let actions: Actions
    private var boucle: Task<Void, Never>?
    private var avecMicro = 0          // battements de suite avec un navigateur au micro
    private var sansMicro = 0          // battements de suite sans
    private var enCours: Navigateur?   // le navigateur de l'appel que Kratos écoute
    private var ecarte = false         // arrêté à la main pendant l'appel : on ne reprend pas avant la fin de cet appel
    private var refuse: Navigateur?    // ses onglets sont interdits à Kratos
    private var sansSalle = false      // un navigateur est au micro, mais aucun onglet n'est une salle Meet

    /// Un battement toutes les deux secondes. Début : micro pris depuis deux battements. Fin : micro rendu depuis vingt
    /// secondes et plus de son dans le navigateur de l'appel, ou micro rendu depuis trois minutes.
    static let pas: UInt64 = 2_000_000_000
    private static let finCalme = 10, finLongue = 90, repriseApres = 5

    init(actions: Actions, active: Bool? = nil) {
        self.actions = actions
        self.active = active ?? (UserDefaults.standard.object(forKey: "ecouteSeule") as? Bool ?? true)
        dire()
    }

    func regler(active oui: Bool) {
        active = oui
        UserDefaults.standard.set(oui, forKey: "ecouteSeule")
        journal("veille : écoute automatique \(oui ? "activée" : "coupée")")
        dire()
    }

    func regler(auDemarrage oui: Bool) {
        do {
            try AuDemarrage.regler(oui)
            erreurDemarrage = ""
        } catch {
            erreurDemarrage = error.localizedDescription
        }
        auDemarrage = AuDemarrage.actif
    }

    func lancer() {
        guard boucle == nil else { return }
        boucle = Task { [weak self] in
            while !Task.isCancelled {
                await self?.battre()
                try? await Task.sleep(nanoseconds: Veille.pas)
            }
        }
    }

    func battre() async {
        let vus = Ecoute.vus()
        let auMicro = vus.filter(\.micro).map(\.navigateur)
        if auMicro.isEmpty {
            sansMicro += 1
            avecMicro = 0
            sansSalle = false
        } else {
            avecMicro += 1
            sansMicro = 0
        }
        defer { dire() }

        if let n = enCours {
            if !actions.enEcoute() {
                // La séance s'est arrêtée sans la veille : « Terminer » ou « Il refuse », pendant l'appel.
                enCours = nil
                ecarte = !auMicro.isEmpty
                if ecarte { journal("veille : séance arrêtée à la main, reprise au prochain appel") }
            } else {
                let son = vus.contains { $0.navigateur == n && $0.son }
                if (sansMicro >= Self.finCalme && !son) || sansMicro >= Self.finLongue {
                    enCours = nil
                    journal("veille : l'appel est fini, la séance se termine")
                    await actions.terminer()
                }
            }
            return
        }
        if ecarte {
            if sansMicro >= Self.repriseApres { ecarte = false }
            return
        }
        guard active, actions.libre(), avecMicro >= 2, avecMicro % 2 == 0 else { return }
        for n in auMicro {
            switch await Ecoute.onglets(n) {
            case .refuses:
                if refuse != n { journal("veille : le Mac refuse à Kratos les onglets de \(n.nom)") }
                refuse = n
            case .illisibles:
                break
            case .lus(let salles):
                if refuse == n { refuse = nil }
                guard let salle = salles.first else {
                    sansSalle = true
                    continue
                }
                sansSalle = false
                guard actions.libre() else { return }
                journal("veille : Google Meet dans \(n.nom), la séance démarre")
                if await actions.demarrer(nomDuMeet(salle.titre, code: salle.code)) {
                    enCours = n
                } else {
                    ecarte = true
                    journal("veille : la séance n'a pas pu démarrer")
                }
                return
            }
        }
    }

    /// La phrase de la fenêtre et le mot du menu, d'après l'état de la veille.
    private func dire() {
        let (long, bref): (String, String)
        if enCours != nil {
            (long, bref) = ("Google Meet en cours : Kratos écoute.", "Kratos écoute un Google Meet")
        } else if !active {
            (long, bref) = ("L'écoute automatique est coupée : Kratos ne démarre que par le bouton.", "Écoute automatique coupée")
        } else if ecarte {
            (long, bref) = ("Arrêté pendant l'appel : Kratos reprendra tout seul au prochain Google Meet.", "Arrêté pour cet appel")
        } else if let n = refuse {
            (long, bref) = ("Kratos n'a pas le droit de lire les onglets de \(n.nom) : Réglages Système, Confidentialité et sécurité, Automatisation, cochez \(n.nom) sous Kratos.", "Onglets de \(n.nom) interdits")
        } else if sansSalle {
            (long, bref) = ("Un navigateur se sert du micro, mais aucun de ses onglets n'est une salle Google Meet.", "En veille")
        } else {
            (long, bref) = ("En veille : Kratos démarre tout seul dès qu'un Google Meet commence dans le navigateur.", "En veille")
        }
        if etat != long { etat = long }
        if court != bref { court = bref }
    }

    // ——— Les autorisations du Mac : mieux vaut les donner à l'ouverture que pendant un rendez-vous ———

    /// La marque de cette construction de Kratos : le Mac redemande ses autorisations à chaque nouvelle construction.
    private static var construction: String {
        guard let p = Bundle.main.executablePath, let a = try? FileManager.default.attributesOfItem(atPath: p) else { return "" }
        return "\(a[.size] ?? 0) \((a[.modificationDate] as? Date)?.timeIntervalSince1970 ?? 0)"
    }

    /// À la première ouverture d'une nouvelle construction, Kratos demande ses trois autorisations d'un coup.
    func autorisationsSiNouvelle() async {
        guard UserDefaults.standard.string(forKey: "autorisationsDemandees") != Self.construction else { return }
        await demanderAutorisations()
    }

    /// Fait apparaître les trois fenêtres du Mac : le micro, le son du Mac, les onglets du navigateur ouvert.
    func demanderAutorisations() async {
        guard actions.libre() else {
            autorisations = "Pas pendant un rendez-vous : terminez-le d'abord."
            return
        }
        autorisations = "Demande en cours : répondez aux fenêtres du Mac…"
        var lignes: [String] = []
        lignes.append("Micro : \(await Micro.autorise() ? "autorisé" : "refusé")")
        // Le Mac ne dit pas si le son du Mac est autorisé : on ouvre la prise une seconde, ce qui fait apparaître sa question.
        let prise = SonDuMac()
        do {
            try prise.demarrer { _ in }
            try? await Task.sleep(nanoseconds: 1_500_000_000)
            prise.arreter()
            lignes.append("Son du Mac : demandé")
        } catch {
            lignes.append("Son du Mac : impossible à ouvrir")
        }
        for n in Ecoute.navigateurs where !NSRunningApplication.runningApplications(withBundleIdentifier: n.identifiant).isEmpty {
            switch await Ecoute.onglets(n) {
            case .lus: lignes.append("Onglets de \(n.nom) : autorisés")
            case .refuses: lignes.append("Onglets de \(n.nom) : refusés")
            case .illisibles: lignes.append("Onglets de \(n.nom) : pas de réponse")
            }
        }
        autorisations = lignes.joined(separator: " · ")
        UserDefaults.standard.set(Self.construction, forKey: "autorisationsDemandees")
        journal("autorisations : \(autorisations)")
    }
}
