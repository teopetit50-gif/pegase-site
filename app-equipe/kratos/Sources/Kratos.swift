// Kratos V1 : l'entrée et l'app. Sans option, l'app : sa fenêtre, son signe dans la barre des menus, la veille qui démarre
// l'écoute toute seule sur un Google Meet, et le bandeau flottant. Les options servent aux essais, sans fenêtre :
//   Kratos --essai <son du Mac.wav> [--micro <micro.wav>] [--client <nom>] [--noms "a, b"] [--sans-analyse]
//   Kratos --image <dossier>            la fenêtre et le bandeau dessinés dans des images
//   Kratos --essai-veille <secondes>    la veille seule, qui dit ce qu'elle ferait
//   Kratos --a-l-allumage oui|non       ouvrir Kratos à l'allumage du Mac
// Et pour l'app : --discret (sans fenêtre, comme à l'allumage du Mac), --essai-capture <secondes>.
import AppKit
import Combine
import SwiftUI

@main
enum Entree {
    static let montrer = Notification.Name("fr.omegaai.kratos.montrer")

    @MainActor static func main() {
        let a = CommandLine.arguments
        if let i = a.firstIndex(of: "--essai"), i + 1 < a.count {
            Essai.lancer(a)
        } else if let i = a.firstIndex(of: "--image"), i + 1 < a.count {
            Apercu.dessiner(dans: a[i + 1])
        } else if let i = a.firstIndex(of: "--essai-veille") {
            EssaiVeille.lancer(i + 1 < a.count ? Double(a[i + 1]) ?? 60 : 60)
        } else if let i = a.firstIndex(of: "--a-l-allumage"), i + 1 < a.count {
            do {
                try AuDemarrage.regler(a[i + 1] == "oui")
                print("À l'allumage du Mac : \(AuDemarrage.actif ? "oui" : "non")")
            } catch {
                print("ÉCHEC : \(error.localizedDescription)")
                exit(1)
            }
        } else {
            // Un seul Kratos à la fois : s'il tourne déjà, on lui demande de montrer sa fenêtre et on s'arrête là.
            let moi = ProcessInfo.processInfo.processIdentifier
            if let deja = NSRunningApplication.runningApplications(withBundleIdentifier: "fr.omegaai.kratos").first(where: { $0.processIdentifier != moi }) {
                if !a.contains("--discret") {
                    DistributedNotificationCenter.default().postNotificationName(montrer, object: nil, userInfo: nil, deliverImmediately: true)
                    deja.activate()
                }
                exit(0)
            }
            let app = NSApplication.shared
            let appli = Appli()
            app.delegate = appli
            app.run()
        }
    }
}

@MainActor
final class Appli: NSObject, NSApplicationDelegate, NSMenuDelegate {
    let seance = Seance()
    private var veille: Veille!
    private var fenetre: NSWindow?
    private let bandeau = BandeauFlottant()
    private var pastille: NSStatusItem?
    private var suivis: Set<AnyCancellable> = []
    private var rangement: DispatchWorkItem?

    func applicationDidFinishLaunching(_ notification: Notification) {
        let a = CommandLine.arguments
        let discret = a.contains("--discret")
        veille = Veille(actions: Veille.Actions(
            libre: { [seance] in seance.etat == .repos || seance.etat == .finie },
            enEcoute: { [seance] in seance.etat == .ecoute },
            demarrer: { [weak self] nom in await self?.demarrerSeul(nom) ?? false },
            terminer: { [seance] in await seance.terminer() }))
        NSApp.setActivationPolicy(.regular)
        // L'icône du Dock est posée par l'app elle-même : le Dock garde parfois l'icône générique d'une ancienne version.
        if let url = Bundle.main.url(forResource: "icone", withExtension: "icns"), let icone = NSImage(contentsOf: url) {
            NSApp.applicationIconImage = icone
        }
        NSApp.mainMenu = menuPrincipal()
        poserPastille()
        DistributedNotificationCenter.default().addObserver(forName: Entree.montrer, object: nil, queue: .main) { [weak self] _ in
            Task { @MainActor in self?.montrerFenetre() }
        }
        // L'état est publié juste avant de changer : on le relit au tour suivant.
        seance.$etat.receive(on: RunLoop.main).sink { [weak self] _ in self?.etatChange() }.store(in: &suivis)
        journal("kratos : ouvert (\(discret ? "sans fenêtre" : "avec sa fenêtre"), écoute automatique \(veille.active ? "activée" : "coupée"))")
        if !discret { montrerFenetre() }
        // Kratos --essai-capture <secondes> : un vrai démarrage sur le micro et le son du Mac, arrêté tout seul. Sans veille.
        if let i = a.firstIndex(of: "--essai-capture") {
            Task { await seance.essaiDeCapture(i + 1 < a.count ? Double(a[i + 1]) ?? 20 : 20) }
            return
        }
        Task {
            await veille.autorisationsSiNouvelle()
            veille.lancer()
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { false }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        montrerFenetre()
        return true
    }

    /// Quitter pendant un rendez-vous : Kratos termine d'abord, pour ne rien perdre de l'enregistrement.
    func applicationShouldTerminate(_ sender: NSApplication) -> NSApplication.TerminateReply {
        guard seance.etat == .ecoute else { return .terminateNow }
        montrerFenetre()
        Task {
            await seance.terminer()
            NSApp.reply(toApplicationShouldTerminate: true)
        }
        return .terminateLater
    }

    // ——— La fenêtre : fermée, elle n'arrête pas Kratos, qui reste dans la barre des menus ———

    @objc func montrerFenetre() {
        if fenetre == nil {
            let w = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1100, height: 700),
                             styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
            w.title = "Kratos"
            w.isReleasedWhenClosed = false
            w.appearance = NSAppearance(named: .darkAqua)
            w.contentMinSize = NSSize(width: 940, height: 620)
            w.contentView = NSHostingView(rootView: Fenetre().environmentObject(seance).environmentObject(veille).preferredColorScheme(.dark))
            w.center()
            w.setFrameAutosaveName("Kratos")
            fenetre = w
            journal("fenêtre : prête (modèle \(seance.modelePresent ? "présent" : "absent"))")
        }
        fenetre?.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    // ——— Le démarrage tout seul et le bandeau ———

    private func demarrerSeul(_ nom: String) async -> Bool {
        rangement?.cancel()
        bandeau.montrer(seance) { [weak self] in self?.montrerFenetre() }
        let parti = await seance.demarrerSeul(nom)
        // Si Kratos n'a pas pu démarrer (micro refusé, modèle absent), le bandeau le dit, puis s'efface.
        if !parti { rangerBandeau(dans: 30) }
        return parti
    }

    private func etatChange() {
        pastille?.button?.attributedTitle = seance.etat == .ecoute
            ? NSAttributedString(string: " ●", attributes: [.foregroundColor: NSColor.systemRed, .font: NSFont.systemFont(ofSize: 9)])
            : NSAttributedString(string: "")
        guard seance.seul, bandeau.visible else { return }
        switch seance.etat {
        case .repos: rangerBandeau(dans: 10)
        case .finie: rangerBandeau(dans: 120)
        default: rangement?.cancel()
        }
    }

    private func rangerBandeau(dans secondes: Double) {
        rangement?.cancel()
        let r = DispatchWorkItem { [weak self] in self?.bandeau.cacher() }
        rangement = r
        DispatchQueue.main.asyncAfter(deadline: .now() + secondes, execute: r)
    }

    // ——— La barre des menus ———

    private func poserPastille() {
        let p = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        if let url = Bundle.main.url(forResource: "barre", withExtension: "png"), let image = NSImage(contentsOf: url) {
            image.size = NSSize(width: 15 * image.size.width / max(1, image.size.height), height: 15)
            image.isTemplate = true
            p.button?.image = image
            p.button?.imagePosition = .imageLeading
        } else {
            p.button?.title = "K"
        }
        p.button?.toolTip = "Kratos"
        let m = NSMenu()
        m.delegate = self
        p.menu = m
        pastille = p
    }

    func menuNeedsUpdate(_ menu: NSMenu) {
        menu.removeAllItems()
        let etat = seance.etat == .ecoute && !seance.seul ? "Kratos écoute" : veille.court
        menu.addItem(withTitle: etat, action: nil, keyEquivalent: "")
        menu.addItem(.separator())
        menu.addItem(ligne("Ouvrir Kratos", #selector(montrerFenetre)))
        if seance.etat == .ecoute { menu.addItem(ligne("Terminer le rendez-vous", #selector(terminerRendezVous))) }
        menu.addItem(.separator())
        menu.addItem(ligne("Démarrer tout seul sur Google Meet", #selector(basculerVeille), coche: veille.active))
        menu.addItem(ligne("Ouvrir Kratos à l'allumage du Mac", #selector(basculerAllumage), coche: veille.auDemarrage))
        menu.addItem(.separator())
        menu.addItem(withTitle: "Quitter Kratos", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
    }

    private func ligne(_ titre: String, _ action: Selector, coche: Bool? = nil) -> NSMenuItem {
        let l = NSMenuItem(title: titre, action: action, keyEquivalent: "")
        l.target = self
        if let coche { l.state = coche ? .on : .off }
        return l
    }

    @objc private func terminerRendezVous() { Task { await seance.terminer() } }
    @objc private func basculerVeille() { veille.regler(active: !veille.active) }
    @objc private func basculerAllumage() { veille.regler(auDemarrage: !veille.auDemarrage) }

    /// Les menus du haut de l'écran. Sans le menu Édition, on ne pourrait ni coller ni copier dans les champs.
    private func menuPrincipal() -> NSMenu {
        let barre = NSMenu()
        func sousMenu(_ titre: String, _ lignes: [NSMenuItem]) -> NSMenu {
            let tete = NSMenuItem()
            let m = NSMenu(title: titre)
            lignes.forEach { m.addItem($0) }
            tete.submenu = m
            barre.addItem(tete)
            return m
        }
        func l(_ titre: String, _ action: Selector, _ touche: String) -> NSMenuItem { NSMenuItem(title: titre, action: action, keyEquivalent: touche) }
        _ = sousMenu("Kratos", [
            l("À propos de Kratos", #selector(NSApplication.orderFrontStandardAboutPanel(_:)), ""),
            .separator(),
            l("Masquer Kratos", #selector(NSApplication.hide(_:)), "h"),
            .separator(),
            l("Quitter Kratos", #selector(NSApplication.terminate(_:)), "q"),
        ])
        _ = sousMenu("Édition", [
            l("Annuler", Selector(("undo:")), "z"),
            l("Rétablir", Selector(("redo:")), "Z"),
            .separator(),
            l("Couper", #selector(NSText.cut(_:)), "x"),
            l("Copier", #selector(NSText.copy(_:)), "c"),
            l("Coller", #selector(NSText.paste(_:)), "v"),
            l("Tout sélectionner", #selector(NSText.selectAll(_:)), "a"),
        ])
        NSApp.windowsMenu = sousMenu("Fenêtre", [
            l("Fermer", #selector(NSWindow.performClose(_:)), "w"),
            l("Placer dans le Dock", #selector(NSWindow.performMiniaturize(_:)), "m"),
        ])
        return barre
    }
}

/// Kratos --essai-veille <secondes> : la veille seule, sans micro ni fenêtre. Elle regarde pour de vrai quel programme se
/// sert du micro, et dit ce qu'elle ferait. KRATOS_NAVIGATEUR tient un autre programme pour un navigateur, KRATOS_ONGLETS
/// désigne un programme qui rend ses onglets à la place du navigateur.
enum EssaiVeille {
    @MainActor static func lancer(_ secondes: Double) {
        final class Fausse { var ecoute = false }
        let fausse = Fausse()
        let debut = Date()
        func dire(_ texte: String) {
            print(String(format: "%5.1f s  %@", Date().timeIntervalSince(debut), texte))
            fflush(stdout)
        }
        let veille = Veille(actions: Veille.Actions(
            libre: { !fausse.ecoute },
            enEcoute: { fausse.ecoute },
            demarrer: { nom in
                dire("DÉMARRE la séance : « \(nom) »")
                fausse.ecoute = true
                return true
            },
            terminer: {
                dire("TERMINE la séance")
                fausse.ecoute = false
            }), active: true)
        Task { @MainActor in
            var dernier = ""
            while Date().timeIntervalSince(debut) < secondes {
                await veille.battre()
                let vus = Ecoute.vus().filter { $0.micro || $0.son }.map { "\($0.navigateur.nom)\($0.micro ? " micro" : "")\($0.son ? " son" : "")" }.joined(separator: ", ")
                let ligne = "\(veille.court)\(vus.isEmpty ? "" : " [\(vus)]")"
                if ligne != dernier {
                    dire(ligne)
                    dernier = ligne
                }
                try? await Task.sleep(nanoseconds: Veille.pas)
            }
            exit(0)
        }
        RunLoop.main.run()
    }
}

enum Essai {
    static func valeur(_ a: [String], _ option: String) -> String? {
        guard let i = a.firstIndex(of: option), i + 1 < a.count else { return nil }
        return a[i + 1]
    }

    @MainActor static func lancer(_ a: [String]) {
        Task { @MainActor in
            let s = Seance()
            s.client = valeur(a, "--client") ?? "Essai"
            s.noms = valeur(a, "--noms") ?? ""
            s.avecAnalyse = !a.contains("--sans-analyse")
            var fichiers: [Piste: URL] = [.mac: URL(fileURLWithPath: valeur(a, "--essai")!)]
            if let m = valeur(a, "--micro") { fichiers[.micro] = URL(fileURLWithPath: m) }
            let debut = Date()
            do {
                try await s.essai(fichiers: fichiers)
            } catch {
                print("ÉCHEC : \(error.localizedDescription)")
                exit(1)
            }
            print("=== Transcription finale (\(s.repliques.count) répliques, essai en \(Int(Date().timeIntervalSince(debut))) s) ===")
            print(s.texteDe(s.repliques))
            print("=== Relances (\(s.relances.count)) ===")
            for r in s.relances { print("- [\(r.minute)] « \(r.citation) » → \(r.question)") }
            print("=== Points (\(s.points.count) sur 12) ===")
            for x in AXES where s.points[x.cle] != nil { print("- \(x.court) : \(s.points[x.cle]!)") }
            print("=== Chiffres ===")
            for c in s.chiffres { print("- \(c)") }
            print("=== Analyse : \(s.analyseInfo.isEmpty ? "non lancée" : s.analyseInfo) ===")
            print("=== Dossier : \(s.dossierSeance?.path ?? "") ===")
            exit(0)
        }
        RunLoop.main.run()
    }
}

/// Kratos --image <dossier> : la fenêtre (avant et pendant un rendez-vous inventé) et le bandeau flottant dessinés dans
/// des images, hors écran, pour vérifier l'affichage sans autorisation de capture d'écran.
enum Apercu {
    @MainActor static func dessiner(dans dossier: String) {
        Task { @MainActor in
            NSApplication.shared.setActivationPolicy(.accessory)
            let taille = NSRect(x: 0, y: 0, width: 1100, height: 700)
            let veille = Veille(actions: .aucune, active: true)
            @MainActor func dessiner<V: View>(_ contenu: V, _ taille: NSRect, _ nom: String) {
                let vue = NSHostingView(rootView: contenu)
                let w = NSWindow(contentRect: taille, styleMask: [.titled], backing: .buffered, defer: false)
                w.appearance = NSAppearance(named: .darkAqua)
                w.contentView = vue
                vue.layoutSubtreeIfNeeded()
                RunLoop.main.run(until: Date().addingTimeInterval(1.5))
                guard let rep = vue.bitmapImageRepForCachingDisplay(in: vue.bounds) else { return }
                vue.cacheDisplay(in: vue.bounds, to: rep)
                try? rep.representation(using: .png, properties: [:])?.write(to: URL(fileURLWithPath: dossier).appendingPathComponent(nom))
            }
            @MainActor func image(_ s: Seance, _ nom: String) {
                dessiner(Fenetre().environmentObject(s).environmentObject(veille).preferredColorScheme(.dark).frame(width: taille.width, height: taille.height), taille, nom)
            }
            @MainActor func bandeau(_ s: Seance, _ nom: String) {
                let cadre = NSRect(x: 0, y: 0, width: Bandeau.largeur + 40, height: 220)
                dessiner(Bandeau().environmentObject(s).frame(width: cadre.width, height: cadre.height).background(Color.gray), cadre, nom)
            }
            let avant = Seance()
            avant.client = "Essai Distribution"
            avant.noms = "Nadine, Bernard"
            avant.accord = true
            image(avant, "preparation.png")
            let pendant = Seance()
            pendant.apercu()
            image(pendant, "rendez-vous.png")
            bandeau(pendant, "bandeau.png")
            let debut = Seance()
            debut.apercu()
            debut.relances = []
            debut.duree = 12
            bandeau(debut, "bandeau-debut.png")
            exit(0)
        }
        RunLoop.main.run()
    }
}
