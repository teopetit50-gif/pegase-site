// Omega Équipe : la fenêtre Mac de l'app, et son connecteur pour Claude.
//
// Un seul exécutable, deux façons de le lancer :
//   - sans argument : la fenêtre de l'app (WebKit). Elle affiche les fichiers de Resources/app,
//     c'est-à-dire le bundle construit par build.mjs, sans navigateur ni serveur ;
//   - avec --mcp : le connecteur que Claude lance (protocole MCP sur l'entrée et la sortie standard).
//     Il ne touche pas à la base : il passe chaque demande à la fenêtre, qui l'exécute avec le compte
//     connecté (src/pont/pont.js). Si l'app est fermée, il l'ouvre.
//
// Entre les deux : une prise locale (127.0.0.1, port tiré au hasard), protégée par un jeton tiré à chaque
// ouverture et écrit dans ~/Library/Application Support/<identifiant>/pont.json, lisible par l'utilisateur seul.
//
// Construire : mac/construire.sh.

import AppKit
import CryptoKit
import Network
@preconcurrency import WebKit

enum Lieu {
    static let identifiant = Bundle.main.bundleIdentifier ?? "fr.omegaai.equipe"
    static let version = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "0"
    static let nom = Bundle.main.object(forInfoDictionaryKey: "CFBundleName") as? String ?? "Omega Équipe"
    static let dossier = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        .appendingPathComponent(identifiant, isDirectory: true)
    static let fichierPont = dossier.appendingPathComponent("pont.json")
    static let schema = "omega-equipe"
    /// La copie d'essai (mac/construire.sh --recette) : elle seule a les portes de mise au point.
    static let enRecette = identifiant.hasSuffix(".recette")
}

func enJSON(_ objet: Any) -> String {
    guard JSONSerialization.isValidJSONObject(objet),
          let donnees = try? JSONSerialization.data(withJSONObject: objet, options: [.withoutEscapingSlashes])
    else { return "{}" }
    return String(data: donnees, encoding: .utf8) ?? "{}"
}

func depuisJSON(_ texte: String) -> [String: Any]? {
    (try? JSONSerialization.jsonObject(with: Data(texte.utf8))) as? [String: Any]
}

func erreurJSON(_ code: String, _ message: String) -> String {
    enJSON(["erreur": code, "message": message])
}

// MARK: - La fenêtre

/// Sert les fichiers de l'app à l'adresse omega-equipe://app/… : une origine stable, donc une session gardée.
final class ServeurFichiers: NSObject, WKURLSchemeHandler {
    let racine: URL
    static let types = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
        "woff2": "font/woff2", "png": "image/png", "svg": "image/svg+xml", "json": "application/json",
    ]

    init(racine: URL) {
        self.racine = racine.standardizedFileURL
    }

    func webView(_ webView: WKWebView, start tache: WKURLSchemeTask) {
        guard let url = tache.request.url else { return tache.didFailWithError(URLError(.badURL)) }
        let chemin = url.path.isEmpty || url.path == "/" ? "/index.html" : url.path
        let fichier = racine.appendingPathComponent(String(chemin.dropFirst())).standardizedFileURL
        guard fichier.path.hasPrefix(racine.path + "/"), let donnees = try? Data(contentsOf: fichier) else {
            return tache.didFailWithError(URLError(.fileDoesNotExist))
        }
        let type = ServeurFichiers.types[fichier.pathExtension.lowercased()] ?? "application/octet-stream"
        let entetes = ["Content-Type": type, "Content-Length": String(donnees.count), "Cache-Control": "no-store"]
        guard let reponse = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: entetes) else {
            return tache.didFailWithError(URLError(.unknown))
        }
        tache.didReceive(reponse)
        tache.didReceive(donnees)
        tache.didFinish()
    }

    func webView(_ webView: WKWebView, stop tache: WKURLSchemeTask) {}
}

/// Les skills donnés à Claude sur ce Mac, pour Réglages › Skills de Claude (07/12/2026, Teo : « fais en sorte que ça
/// se mette à jour tout seul ») : la page les demande à chaque ouverture (relais « omegaSkills », plus bas) et les met
/// en forme elle-même (src/lib/skills-lecture.js). Mêmes endroits que outils/skills.mjs, qui fait la photo de secours :
///   1. ~/.claude/skills/<dossier> ;
///   2. ~/.claude/skills/synced/<compte>/<dossier>, sauf les skills d'Anthropic (manifest.json, source « anthropic… ») ;
///   3. les plugins envoyés par Teo sur son compte (manifest.json de …/local-agent-mode-sessions/*/*/rpm,
///      marketplaceKind « account_uploads »), dossier skills/<dossier>.
/// Rien n'est écrit : on lit les SKILL.md et leur date.
final class RelaisSkills: NSObject, WKScriptMessageHandlerWithReply {
    func userContentController(_ controleur: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.scheme == Lieu.schema else { return replyHandler("[]", nil) }
        replyHandler(enJSON(Skills.lire()), nil)
    }
}

enum Skills {
    static func lire() -> [[String: Any]] {
        let fm = FileManager.default
        let maison = fm.homeDirectoryForCurrentUser.path
        let date = ISO8601DateFormatter()
        date.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        func sousDossiers(_ dossier: String) -> [String] {
            ((try? fm.contentsOfDirectory(atPath: dossier)) ?? []).filter { nom in
                var estDossier: ObjCBool = false
                return !nom.hasPrefix(".") && fm.fileExists(atPath: (dossier as NSString).appendingPathComponent(nom), isDirectory: &estDossier) && estDossier.boolValue
            }
        }
        func json(_ fichier: String) -> [String: Any]? {
            (try? Data(contentsOf: URL(fileURLWithPath: fichier))).flatMap { (try? JSONSerialization.jsonObject(with: $0)) as? [String: Any] }
        }
        var trouves: [[String: Any]] = []
        func lireUn(_ dossier: String, _ nom: String, _ origine: String, _ lieu: String?) {
            let fichier = (dossier as NSString).appendingPathComponent("SKILL.md")
            guard let texte = try? String(contentsOfFile: fichier, encoding: .utf8),
                  let maj = (try? fm.attributesOfItem(atPath: fichier))?[.modificationDate] as? Date else { return }
            let chemin = dossier.hasPrefix(maison) ? "~" + dossier.dropFirst(maison.count) : dossier
            trouves.append(["dossier": nom, "origine": origine, "chemin": chemin, "lieu": lieu ?? chemin, "texte": texte, "maj": date.string(from: maj)])
        }
        let skills = (maison as NSString).appendingPathComponent(".claude/skills")
        for nom in sousDossiers(skills) where nom != "synced" {
            lireUn((skills as NSString).appendingPathComponent(nom), nom, "mac", nil)
        }
        let synchronises = (skills as NSString).appendingPathComponent("synced")
        for compte in sousDossiers(synchronises) {
            let base = (synchronises as NSString).appendingPathComponent(compte)
            let anthropic = Set(((json((base as NSString).appendingPathComponent("manifest.json"))?["skills"] as? [[String: Any]]) ?? [])
                .filter { (($0["source"] as? String) ?? "").hasPrefix("anthropic") }
                .compactMap { $0["name"] as? String })
            for nom in sousDossiers(base) where !anthropic.contains(nom) {
                lireUn((base as NSString).appendingPathComponent(nom), nom, "compte", "Compte Claude › skills synchronisés › \(nom)")
            }
        }
        let sessions = (maison as NSString).appendingPathComponent("Library/Application Support/Claude/local-agent-mode-sessions")
        for a in sousDossiers(sessions) {
            for b in sousDossiers((sessions as NSString).appendingPathComponent(a)) {
                let rpm = ((sessions as NSString).appendingPathComponent(a) as NSString).appendingPathComponent("\(b)/rpm")
                let envoyes = Set(((json((rpm as NSString).appendingPathComponent("manifest.json"))?["plugins"] as? [[String: Any]]) ?? [])
                    .filter { ($0["marketplaceKind"] as? String) == "account_uploads" }
                    .compactMap { $0["id"] as? String })
                for plugin in sousDossiers(rpm) where envoyes.contains(plugin) {
                    let dossier = (rpm as NSString).appendingPathComponent("\(plugin)/skills")
                    for nom in sousDossiers(dossier) {
                        lireUn((dossier as NSString).appendingPathComponent(nom), nom, "plugin", "Compte Claude › plugins envoyés › \(nom)")
                    }
                }
            }
        }
        return trouves
    }
}

final class Delegue: NSObject, NSApplicationDelegate, NSWindowDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    var fenetre: NSWindow!
    var vue: WKWebView!
    var pont: Pont?
    // Le lien de connexion cliqué dans l'e-mail : gardé tant que la page n'a pas dit qu'elle était prête.
    var pagePrete = false
    var lienEnAttente: String?
    // La page qu'un lien du guide demande d'ouvrir, gardée de même jusqu'à ce que la page soit prête.
    var routeEnAttente: String?
    // Le lien avec le compte Google de la personne (agenda et mail), voir la classe Google plus bas.
    let google = Google()
    // WhatsApp Web, dans une vue à part posée sur la page « WhatsApp » de l'app, voir la classe WhatsApp plus bas.
    lazy var whatsapp = WhatsApp(delegue: self)

    // Les trois boutons de la fenêtre se posent là où l'image de l'accueil dessine ses feux :
    // premier rond à 14 px du bord, centre des ronds à 21,5 px du haut, un rond tous les 20 px.
    static let hauteurBarre: CGFloat = 43
    static let premierFeu: CGFloat = 13
    static let pasDesFeux: CGFloat = 20

    func applicationDidFinishLaunching(_ notification: Notification) {
        construireMenus()

        let reglages = WKWebViewConfiguration()
        let racine = Bundle.main.resourceURL!.appendingPathComponent("app", isDirectory: true)
        reglages.setURLSchemeHandler(ServeurFichiers(racine: racine), forURLScheme: Lieu.schema)
        reglages.applicationNameForUserAgent = "Version/18.0 Safari/605.1.15 OmegaEquipe/\(Lieu.version)"
        reglages.userContentController.add(self, name: "omega")
        reglages.userContentController.addScriptMessageHandler(RelaisGoogle(delegue: self), contentWorld: .page, name: "omegaGoogle")
        reglages.userContentController.addScriptMessageHandler(RelaisWhatsApp(delegue: self), contentWorld: .page, name: "omegaWhatsApp")
        reglages.userContentController.addScriptMessageHandler(RelaisSkills(), contentWorld: .page, name: "omegaSkills")
        google.surChangement = { [weak self] in self?.prevenirGoogle(nil) }
        vue = WKWebView(frame: .zero, configuration: reglages)
        vue.navigationDelegate = self
        vue.uiDelegate = self
        vue.allowsBackForwardNavigationGestures = false
        /* 13/12/2026 (Teo : « tout est trop zoomé ») : la page est dessinée à 87,5 %, comme un ⌘ − dans un navigateur ;
           la DA d'efferd garde ses proportions, il tient simplement plus de choses dans la fenêtre */
        if #available(macOS 11.0, *) { vue.pageZoom = 0.875 }
        if #available(macOS 13.3, *) { vue.isInspectable = ProcessInfo.processInfo.environment["OMEGA_INSPECTER"] == "1" }

        fenetre = NSWindow(
            contentRect: NSRect(x: 0, y: 0, width: 1226, height: 794),
            styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView],
            backing: .buffered, defer: false)
        fenetre.title = Lieu.nom
        fenetre.titleVisibility = .hidden
        fenetre.titlebarAppearsTransparent = true
        // Sous 1101 px, les règles de l'image rétrécissent la barre latérale : la fenêtre ne descend pas plus bas.
        fenetre.contentMinSize = NSSize(width: 1101, height: 620)
        fenetre.isReleasedWhenClosed = false
        fenetre.backgroundColor = .white
        fenetre.delegate = self
        // La page de l'app remplit la fenêtre ; la vue WhatsApp, quand elle est montrée, se pose par-dessus.
        let contenu = NSView(frame: NSRect(x: 0, y: 0, width: 1226, height: 794))
        vue.frame = contenu.bounds
        vue.autoresizingMask = [.width, .height]
        contenu.addSubview(vue)
        fenetre.contentView = contenu
        fenetre.initialFirstResponder = vue
        fenetre.center()
        _ = fenetre.setFrameAutosaveName("principale")
        fenetre.makeKeyAndOrderFront(nil)
        placerFeux()
        DispatchQueue.main.async { self.placerFeux() }

        // Les pièces ouvertes la dernière fois ne restent pas sur le Mac : le dossier se vide à chaque lancement.
        try? FileManager.default.removeItem(at: Delegue.dossierPieces)
        vue.load(URLRequest(url: URL(string: "\(Lieu.schema)://app/index.html")!))

        pont = Pont(delegue: self)
        pont?.demarrer()

        // WhatsApp déjà relié sur ce Mac : la vue se charge en fond, pour que le nombre de non-lus soit à jour.
        if UserDefaults.standard.bool(forKey: WhatsApp.cleRelie) {
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) { self.whatsapp.precharger() }
        }
    }

    /// Le lien de connexion de l'e-mail passe par le navigateur, qui rend la main ici (omega-equipe://connexion…).
    /// La fenêtre ne juge pas le lien : elle le remet à la page, qui ne l'accepte que s'il répond à sa propre demande.
    func application(_ application: NSApplication, open urls: [URL]) {
        // Google rend la main à l'app après l'accord donné dans le navigateur.
        if Google.configure, let retour = urls.first(where: { $0.scheme?.lowercased() == Google.schema.lowercased() }) {
            NSApp.activate(ignoringOtherApps: true)
            if fenetre != nil { montrerFenetre() }
            google.recevoir(retour) { erreur in self.prevenirGoogle(erreur) }
            return
        }
        // Un lien du guide (omega-equipe://ouvrir/clients/dernier?onglet=audit) : il ne fait qu'ouvrir une page de l'app.
        if let ouvrir = urls.first(where: { $0.scheme?.hasPrefix(Lieu.schema) == true && $0.host == "ouvrir" }) {
            guard let route = Delegue.routeDuGuide(ouvrir) else { return }
            routeEnAttente = route
            NSApp.activate(ignoringOtherApps: true)
            if fenetre != nil { montrerFenetre() }
            remettreRoute()
            return
        }
        guard let lien = urls.first(where: { $0.scheme?.hasPrefix(Lieu.schema) == true && $0.host == "connexion" }) else { return }
        lienEnAttente = lien.absoluteString
        NSApp.activate(ignoringOtherApps: true)
        if fenetre != nil { montrerFenetre() }
        remettreLien()
    }

    /// Dit à la page que le lien Google a changé (relié, délié, ou accord refusé).
    func prevenirGoogle(_ erreur: String?) {
        guard vue != nil else { return }
        let corps = "if (window.omegaGoogleChange) window.omegaGoogleChange(erreur); return 'ok';"
        vue.callAsyncJavaScript(corps, arguments: ["erreur": erreur ?? NSNull()], in: nil, in: .page) { _ in }
    }

    /// Dit à la page où en est WhatsApp (relié ou non, nombre de non-lus), et, s'il y en a un, un message à afficher.
    func prevenirWhatsApp(message: String? = nil, erreur: Bool = false) {
        NSApp.dockTile.badgeLabel = whatsapp.nonLus > 0 ? String(whatsapp.nonLus) : nil
        guard vue != nil else { return }
        let corps = "if (window.omegaWhatsAppChange) window.omegaWhatsAppChange(etat, message, erreur); return 'ok';"
        vue.callAsyncJavaScript(corps, arguments: ["etat": whatsapp.etat, "message": message ?? NSNull(), "erreur": erreur], in: nil, in: .page) { _ in }
    }

    func remettreLien() {
        guard pagePrete, vue != nil, let lien = lienEnAttente else { return }
        lienEnAttente = nil
        let corps = "if (!window.omegaRetourConnexion) return 'absente'; await window.omegaRetourConnexion(lien); return 'remis';"
        vue.callAsyncJavaScript(corps, arguments: ["lien": lien], in: nil, in: .page) { resultat in
            if case .success(let valeur) = resultat, (valeur as? String) == "remis" { return }
            self.lienEnAttente = lien // la page se rechargeait : elle le recevra en s'annonçant
        }
    }

    /// Traduit un lien du guide en ancre de page (#/clients/dernier?onglet=audit). Seules passent les sections de l'app
    /// et des valeurs simples (minuscules, chiffres, tirets) : le lien ne peut rien faire d'autre que changer de page.
    static func routeDuGuide(_ url: URL) -> String? {
        let sections: Set<String> = ["a-valider", "activite", "clients", "groupes", "relances", "agenda", "mail", "whatsapp", "etapes", "audits", "equipe", "reglages"]
        let cles: Set<String> = ["onglet", "etape", "poste", "vue", "etat", "statut", "boite", "densite", "type"]
        let permis = Set("abcdefghijklmnopqrstuvwxyz0123456789-")
        func simple(_ s: String) -> Bool { !s.isEmpty && s.count <= 64 && s.allSatisfy { permis.contains($0) } }
        let morceaux = url.pathComponents.filter { $0 != "/" }
        guard morceaux.count <= 3, morceaux.allSatisfy(simple) else { return nil }
        if let premier = morceaux.first, !sections.contains(premier) { return nil }
        var requete: [String] = []
        for item in URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems ?? [] {
            guard cles.contains(item.name), let valeur = item.value, simple(valeur) else { return nil }
            requete.append("\(item.name)=\(valeur)")
        }
        return "#/" + morceaux.joined(separator: "/") + (requete.isEmpty ? "" : "?" + requete.joined(separator: "&"))
    }

    func remettreRoute() {
        guard pagePrete, vue != nil, let route = routeEnAttente else { return }
        routeEnAttente = nil
        vue.callAsyncJavaScript("location.hash = route; return 'ok';", arguments: ["route": route], in: nil, in: .page) { resultat in
            if case .success = resultat { return }
            self.routeEnAttente = route // la page se rechargeait : elle la recevra en s'annonçant
        }
    }

    func applicationWillTerminate(_ notification: Notification) {
        try? FileManager.default.removeItem(at: Lieu.fichierPont)
    }

    // Fermer la fenêtre la cache : l'app reste ouverte pour Claude, un clic sur l'icône du Dock la remontre.
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { false }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        montrerFenetre()
        return true
    }

    func windowShouldClose(_ sender: NSWindow) -> Bool {
        fenetre.orderOut(nil)
        return false
    }

    @objc func montrerFenetre() {
        fenetre.makeKeyAndOrderFront(nil)
        placerFeux()
    }

    @objc func actualiser() {
        whatsapp.cacher() // la page, une fois relue, redira où poser WhatsApp
        vue.reload()
    }

    // MARK: Les feux

    func placerFeux() {
        guard !fenetre.styleMask.contains(.fullScreen),
              let fermer = fenetre.standardWindowButton(.closeButton),
              let reduire = fenetre.standardWindowButton(.miniaturizeButton),
              let agrandir = fenetre.standardWindowButton(.zoomButton),
              let barre = fermer.superview, let conteneur = barre.superview
        else { return }
        var cadre = conteneur.frame
        let haut = fenetre.frame.height - Delegue.hauteurBarre
        if cadre.height != Delegue.hauteurBarre || cadre.origin.y != haut {
            cadre.size.height = Delegue.hauteurBarre
            cadre.origin.y = haut
            conteneur.frame = cadre
        }
        for (rang, bouton) in [fermer, reduire, agrandir].enumerated() {
            let point = NSPoint(
                x: Delegue.premierFeu + CGFloat(rang) * Delegue.pasDesFeux,
                y: (barre.bounds.height - bouton.frame.height) / 2)
            if bouton.frame.origin != point { bouton.setFrameOrigin(point) }
        }
    }

    func windowDidResize(_ notification: Notification) { placerFeux() }
    func windowDidBecomeKey(_ notification: Notification) { placerFeux() }
    func windowDidResignKey(_ notification: Notification) { placerFeux() }
    func windowDidExitFullScreen(_ notification: Notification) { placerFeux() }
    func windowDidDeminiaturize(_ notification: Notification) { placerFeux() }

    // MARK: Les menus

    func construireMenus() {
        let barre = NSMenu()
        func article(_ titre: String, _ action: Selector?, _ touche: String = "", _ modificateurs: NSEvent.ModifierFlags = .command, cible: AnyObject? = nil) -> NSMenuItem {
            let a = NSMenuItem(title: titre, action: action, keyEquivalent: touche)
            a.keyEquivalentModifierMask = modificateurs
            a.target = cible
            return a
        }
        func menu(_ titre: String, _ articles: [NSMenuItem]) {
            let m = NSMenu(title: titre)
            articles.forEach { m.addItem($0) }
            let entree = NSMenuItem(title: titre, action: nil, keyEquivalent: "")
            entree.submenu = m
            barre.addItem(entree)
        }
        menu(Lieu.nom, [
            article("À propos d’\(Lieu.nom)", #selector(NSApplication.orderFrontStandardAboutPanel(_:))),
            .separator(),
            article("Masquer \(Lieu.nom)", #selector(NSApplication.hide(_:)), "h"),
            article("Masquer les autres", #selector(NSApplication.hideOtherApplications(_:)), "h", [.command, .option]),
            article("Tout afficher", #selector(NSApplication.unhideAllApplications(_:))),
            .separator(),
            article("Quitter \(Lieu.nom)", #selector(NSApplication.terminate(_:)), "q"),
        ])
        menu("Édition", [
            article("Annuler", Selector(("undo:")), "z"),
            article("Rétablir", Selector(("redo:")), "z", [.command, .shift]),
            .separator(),
            article("Couper", #selector(NSText.cut(_:)), "x"),
            article("Copier", #selector(NSText.copy(_:)), "c"),
            article("Coller", #selector(NSText.paste(_:)), "v"),
            article("Tout sélectionner", #selector(NSText.selectAll(_:)), "a"),
        ])
        menu("Présentation", [
            article("Actualiser", #selector(actualiser), "r", cible: self),
            article("Plein écran", #selector(NSWindow.toggleFullScreen(_:)), "f", [.command, .control]),
        ])
        menu("Fenêtre", [
            article("Réduire", #selector(NSWindow.performMiniaturize(_:)), "m"),
            article("Agrandir", #selector(NSWindow.performZoom(_:))),
            article("Fermer", #selector(NSWindow.performClose(_:)), "w"),
            .separator(),
            article(Lieu.nom, #selector(montrerFenetre), "0", cible: self),
        ])
        NSApp.mainMenu = barre
    }

    // MARK: La page

    /// La fenêtre n'affiche que l'app. Tout autre lien (site, e-mail, téléphone) s'ouvre dans l'app du Mac prévue pour lui.
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else { return decisionHandler(.cancel) }
        if url.scheme == Lieu.schema || url.absoluteString == "about:blank" { return decisionHandler(.allow) }
        // Le cadre fermé qui montre un e-mail (page Mail) : son contenu est donné par la page, il ne va nulle part.
        let dansUnCadre = navigationAction.targetFrame?.isMainFrame == false
        if dansUnCadre && url.absoluteString == "about:srcdoc" { return decisionHandler(.allow) }
        // Un lien s'ouvre dans le navigateur. Dans un cadre, seulement s'il a été cliqué : un e-mail n'ouvre rien tout seul.
        if ["http", "https", "mailto", "tel"].contains(url.scheme ?? ""), !dansUnCadre || navigationAction.navigationType == .linkActivated {
            NSWorkspace.shared.open(url)
        }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url, ["http", "https", "mailto", "tel"].contains(url.scheme ?? "") { NSWorkspace.shared.open(url) }
        return nil
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        whatsapp.cacher()
        webView.reload()
    }

    /// Ce que la page demande à la fenêtre (src/lib/natif.js).
    func userContentController(_ controleur: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.scheme == Lieu.schema,
              let corps = message.body as? [String: Any], let action = corps["action"] as? String
        else { return }
        switch action {
        case "pret":
            pagePrete = true
            remettreLien()
            remettreRoute()
        case "deplacer":
            var geste = NSApp.currentEvent
            if geste?.type != .leftMouseDown && geste?.type != .leftMouseDragged {
                geste = NSEvent.mouseEvent(
                    with: .leftMouseDown, location: fenetre.mouseLocationOutsideOfEventStream, modifierFlags: [],
                    timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: fenetre.windowNumber, context: nil,
                    eventNumber: 0, clickCount: 1, pressure: 1)
            }
            if let geste { fenetre.performDrag(with: geste) }
        case "agrandir":
            fenetre.performZoom(nil)
        case "devant":
            // Un message attend dans WhatsApp que la personne clique sur Envoyer : l'app passe au premier plan.
            NSApp.activate(ignoringOtherApps: true)
            montrerFenetre()
        case "copier":
            if let texte = corps["texte"] as? String {
                NSPasteboard.general.clearContents()
                NSPasteboard.general.setString(texte, forType: .string)
            }
        case "ouvrir-claude":
            if let claude = NSWorkspace.shared.urlForApplication(withBundleIdentifier: "com.anthropic.claudefordesktop") {
                NSWorkspace.shared.openApplication(at: claude, configuration: NSWorkspace.OpenConfiguration())
            } else if let lien = URL(string: "claude://") {
                NSWorkspace.shared.open(lien)
            }
        case "ouvrir-fichier":
            if let nom = corps["nom"] as? String, let donnees = corps["donnees"] as? String { ouvrirPiece(nom: nom, base64: donnees) }
        default:
            break
        }
    }

    // MARK: Les pièces d'un client (onglet Pièces, src/ecrans/Pieces.jsx)

    /// Le bouton « Choisir des fichiers » de l'onglet Pièces : le sélecteur de fichiers du Mac, posé sur la fenêtre.
    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
        let panneau = NSOpenPanel()
        panneau.allowsMultipleSelection = parameters.allowsMultipleSelection
        panneau.canChooseDirectories = false
        panneau.canChooseFiles = true
        panneau.beginSheetModal(for: fenetre) { reponse in completionHandler(reponse == .OK ? panneau.urls : nil) }
    }

    /// Où une pièce se pose le temps de l'ouvrir : dans les caches de l'app, lisible par l'utilisateur seul, vidé à chaque lancement.
    static let dossierPieces = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
        .appendingPathComponent(Lieu.identifiant, isDirectory: true)
        .appendingPathComponent("pieces", isDirectory: true)

    /// Les fichiers qui s'ouvrent dans l'app du Mac prévue pour eux. Tout autre fichier (une app, un script, un raccourci,
    /// une page web, un classeur à macros) est seulement montré dans le Finder : une pièce reçue d'un client ne s'exécute pas d'un clic.
    static let ouvrables: Set<String> = [
        "pdf", "doc", "docx", "odt", "rtf", "txt", "md", "pages", "ppt", "pptx", "key", "odp", "eml",
        "xls", "xlsx", "ods", "csv", "tsv", "numbers", "json", "xml",
        "jpg", "jpeg", "png", "heic", "heif", "gif", "webp", "tif", "tiff",
        "m4a", "mp3", "wav", "aac", "caf", "aiff", "flac", "mp4", "mov", "m4v", "zip",
    ]

    /// La page a lu le fichier d'une pièce (avec le compte connecté) et le donne ici, en base64 : la fenêtre l'écrit dans
    /// son dossier privé puis l'ouvre, ou le montre dans le Finder si ce n'est pas une sorte de fichier sûre à ouvrir.
    func ouvrirPiece(nom: String, base64: String) {
        guard let donnees = Data(base64Encoded: base64) else { return }
        var propre = (nom as NSString).lastPathComponent
            .replacingOccurrences(of: ":", with: "-")
            .trimmingCharacters(in: CharacterSet(charactersIn: ". ").union(.whitespacesAndNewlines).union(.controlCharacters))
        if propre.isEmpty { propre = "piece" }
        let ext = (propre as NSString).pathExtension
        let base = (propre as NSString).deletingPathExtension
        if base.count > 100 { propre = String(base.prefix(100)) + (ext.isEmpty ? "" : ".\(ext)") }
        let gestion = FileManager.default
        let dossier = Delegue.dossierPieces.appendingPathComponent(UUID().uuidString, isDirectory: true)
        guard (try? gestion.createDirectory(at: dossier, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])) != nil
        else { return }
        let fichier = dossier.appendingPathComponent(propre, isDirectory: false)
        guard gestion.createFile(atPath: fichier.path, contents: donnees, attributes: [.posixPermissions: 0o600]) else { return }
        if Delegue.ouvrables.contains(fichier.pathExtension.lowercased()) {
            NSWorkspace.shared.open(fichier)
        } else {
            NSWorkspace.shared.activateFileViewerSelecting([fichier])
        }
    }

    // MARK: Les demandes de Claude

    /// Exécute une demande reçue par le pont et rend la réponse, en JSON.
    func executer(action: String, params: [String: Any], reponse: @escaping (String) -> Void) {
        switch action {
        case "diagnostic":
            return diagnostiquer(reponse)
        case "capture":
            return capturer(reponse)
        case "demander_suppression":
            // La confirmation s'affiche dans la fenêtre : on la met sous les yeux de la personne.
            NSApp.activate(ignoringOtherApps: true)
            montrerFenetre()
        default:
            break
        }
        let corps = """
            if (!window.omegaPont) return JSON.stringify({ erreur: 'pas_prete', message: "L'app n'a pas fini de s'ouvrir." });
            return await window.omegaPont.executer(action, params);
            """
        vue.callAsyncJavaScript(corps, arguments: ["action": action, "params": params], in: nil, in: .page) { resultat in
            switch resultat {
            case .success(let valeur):
                reponse(valeur as? String ?? erreurJSON("echec", "Réponse illisible de l'app."))
            case .failure(let erreur):
                reponse(erreurJSON("pas_prete", "L'app n'a pas pu exécuter la demande : \(erreur.localizedDescription)"))
            }
        }
    }

    /// Pour la recette : où sont les boutons de la fenêtre, et dans quel état est la page.
    func diagnostiquer(_ reponse: @escaping (String) -> Void) {
        var natif: [String: Any] = [
            "identifiant": Lieu.identifiant, "version": Lieu.version, "visible": fenetre.isVisible,
            "fenetre": [fenetre.frame.width, fenetre.frame.height],
            "contenu": [vue.frame.width, vue.frame.height],
            "whatsapp": whatsapp.diagnostic,
        ]
        let boutons: [NSWindow.ButtonType] = [.closeButton, .miniaturizeButton, .zoomButton]
        natif["feux"] = boutons.compactMap { type -> [CGFloat]? in
            guard let bouton = fenetre.standardWindowButton(type) else { return nil }
            let cadre = bouton.convert(bouton.bounds, to: nil)
            return [cadre.minX, fenetre.frame.height - cadre.maxY, cadre.width, cadre.height]
        }
        let script = """
            JSON.stringify({ agent: navigator.userAgent, origine: location.origin, adresse: location.hash, contexteSur: window.isSecureContext,
              natif: !!document.querySelector('.eq-natif'), pont: !!window.omegaPont, police: document.fonts.check('13px "Google Sans"'),
              ecran: document.querySelector('.sb-app') ? 'app' : document.querySelector('.eq-seuil-carte') ? 'connexion' : 'attente',
              stockage: (() => { try { localStorage.setItem('omega-essai', '1'); localStorage.removeItem('omega-essai'); return true; } catch { return false; } })() })
            """
        vue.evaluateJavaScript(script) { valeur, _ in
            natif["page"] = (valeur as? String).flatMap(depuisJSON) ?? [:]
            reponse(enJSON(natif))
        }
    }

    /// Pour la recette : une image de ce que la page affiche, dans le dossier de l'app.
    /// La vue WhatsApp n'est jamais capturée (un QR code de connexion, des conversations) : là où elle est posée,
    /// l'image porte un bloc gris, qui sert seulement à vérifier sa place.
    func capturer(_ reponse: @escaping (String) -> Void) {
        vue.takeSnapshot(with: nil) { image, erreur in
            var finale = image
            if let image, let cadre = self.whatsapp.cadreVisible {
                let composee = NSImage(size: image.size)
                composee.lockFocus()
                image.draw(in: NSRect(origin: .zero, size: image.size))
                NSColor(calibratedWhite: 0.9, alpha: 1).setFill()
                cadre.fill()
                let texte = NSAttributedString(string: "WhatsApp Web (jamais capturé)", attributes: [
                    .font: NSFont.systemFont(ofSize: 13, weight: .medium), .foregroundColor: NSColor(calibratedWhite: 0.45, alpha: 1),
                ])
                let taille = texte.size()
                texte.draw(at: NSPoint(x: cadre.midX - taille.width / 2, y: cadre.midY - taille.height / 2))
                composee.unlockFocus()
                finale = composee
            }
            guard let tiff = finale?.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
                  let png = rep.representation(using: .png, properties: [:])
            else { return reponse(erreurJSON("echec", erreur?.localizedDescription ?? "Capture impossible.")) }
            let fichier = Lieu.dossier.appendingPathComponent("capture.png")
            do {
                try png.write(to: fichier, options: .atomic)
                reponse(enJSON(["fichier": fichier.path]))
            } catch {
                reponse(erreurJSON("echec", error.localizedDescription))
            }
        }
    }
}

// MARK: - Le lien avec Google (agenda et mail)

extension Data {
    var base64URL: String {
        base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_").replacingOccurrences(of: "=", with: "")
    }
}

/// L'app se relie au compte Google de la personne, qui donne son accord sur la page de Google, dans son navigateur.
/// Le jeton ne passe jamais par la page de l'app : elle demande à la fenêtre de faire l'appel, et la fenêtre ne suit
/// qu'une liste fermée d'adresses (agenda principal en lecture et en écriture, mail en lecture seule).
final class Google {
    /// L'identifiant public de l'application déclarée chez Google (mac/google.json). Il n'y a pas de secret.
    static let client = (Bundle.main.object(forInfoDictionaryKey: "OmegaGoogleClient") as? String ?? "").trimmingCharacters(in: .whitespaces)
    static var configure: Bool { client.hasSuffix(".apps.googleusercontent.com") }
    /// Le domaine auquel l'application Google est réservée (mac/google.json, « domaine »), ou rien.
    static let domaine = (Bundle.main.object(forInfoDictionaryKey: "OmegaGoogleDomaine") as? String ?? "").trimmingCharacters(in: .whitespaces).lowercased()
    /// Le mot par lequel Google rend la main à l'app : l'identifiant, à l'envers.
    static var schema: String { client.split(separator: ".").reversed().joined(separator: ".") }
    static var retour: String { "\(schema):/oauth2redirect" }
    static let porteeAgenda = "https://www.googleapis.com/auth/calendar.events"
    static let porteeMail = "https://www.googleapis.com/auth/gmail.readonly"
    /// Envoyer un message, et rien d'autre : ce droit ne permet ni de lire, ni de modifier, ni de supprimer.
    static let porteeEnvoi = "https://www.googleapis.com/auth/gmail.send"
    static let envoisParMinute = 5
    static let envoisParJour = 100
    private var envois: [Date] = []
    static let bases = ["agenda": "https://www.googleapis.com/calendar/v3/", "mail": "https://gmail.googleapis.com/gmail/v1/users/me/"]
    /// L'autorisation durable est gardée ici, lisible par le seul compte du Mac (dossier 700, fichier 600).
    static let fichier = Lieu.dossier.appendingPathComponent("google.json")

    struct Refus: Error { let code: String; let message: String }

    private var acces: String?
    private var expire = Date.distantPast
    private var demande: (etat: String, verificateur: String, quand: Date)?
    private var attentes: [(Result<String, Refus>) -> Void] = []
    var surChangement: (() -> Void)?

    static func hasard(_ octets: Int) -> String {
        var tampon = [UInt8](repeating: 0, count: octets)
        _ = SecRandomCopyBytes(kSecRandomDefault, octets, &tampon)
        return Data(tampon).base64URL
    }

    private func lire() -> [String: String] {
        guard let donnees = try? Data(contentsOf: Google.fichier),
              let objet = try? JSONSerialization.jsonObject(with: donnees) as? [String: String]
        else { return [:] }
        return objet
    }

    private func ecrire(_ objet: [String: String]) {
        try? FileManager.default.createDirectory(at: Lieu.dossier, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
        guard let donnees = try? JSONSerialization.data(withJSONObject: objet) else { return }
        FileManager.default.createFile(atPath: Google.fichier.path, contents: donnees, attributes: [.posixPermissions: 0o600])
    }

    private func oublier() {
        acces = nil
        expire = .distantPast
        try? FileManager.default.removeItem(at: Google.fichier)
    }

    /// Ce que la page peut afficher : relié ou non, à quel compte, et ce que la personne a accordé.
    var etat: [String: Any] {
        let garde = lire()
        let portees = (garde["portees"] ?? "").split(separator: " ").map(String.init)
        var e: [String: Any] = [
            "configure": Google.configure, "relie": garde["suite"] != nil,
            "agenda": portees.contains(Google.porteeAgenda), "mail": portees.contains(Google.porteeMail),
            "envoi": portees.contains(Google.porteeEnvoi),
        ]
        if let compte = garde["compte"] { e["compte"] = compte }
        return e
    }

    /// Ouvre la page d'accord de Google dans le navigateur. `indice` : l'adresse à proposer d'abord.
    func relier(indice: String?) -> Bool {
        guard Google.configure, var adresse = URLComponents(string: "https://accounts.google.com/o/oauth2/v2/auth") else { return false }
        let verificateur = Google.hasard(48)
        let etat = Google.hasard(24)
        demande = (etat, verificateur, Date())
        adresse.queryItems = [
            URLQueryItem(name: "client_id", value: Google.client),
            URLQueryItem(name: "redirect_uri", value: Google.retour),
            URLQueryItem(name: "response_type", value: "code"),
            URLQueryItem(name: "scope", value: "\(Google.porteeAgenda) \(Google.porteeMail) \(Google.porteeEnvoi)"),
            URLQueryItem(name: "code_challenge", value: Data(SHA256.hash(data: Data(verificateur.utf8))).base64URL),
            URLQueryItem(name: "code_challenge_method", value: "S256"),
            URLQueryItem(name: "state", value: etat),
            URLQueryItem(name: "prompt", value: "consent"),
        ]
        // Application réservée à un domaine : Google propose les comptes de ce domaine, et une adresse d'ailleurs
        // n'est pas proposée (elle mènerait à un refus de Google au lieu du choix du compte).
        if !Google.domaine.isEmpty { adresse.queryItems?.append(URLQueryItem(name: "hd", value: Google.domaine)) }
        if let indice, !indice.isEmpty, Google.domaine.isEmpty || indice.lowercased().hasSuffix("@" + Google.domaine) {
            adresse.queryItems?.append(URLQueryItem(name: "login_hint", value: indice))
        }
        guard let url = adresse.url else { return false }
        return NSWorkspace.shared.open(url)
    }

    /// Google rend la main à l'app avec un code, échangé ici contre l'autorisation. `fin` reçoit le refus, ou rien.
    func recevoir(_ url: URL, fin: @escaping (String?) -> Void) {
        let parametres = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems ?? []
        let valeur = { (nom: String) in parametres.first { $0.name == nom }?.value }
        guard let d = demande, Date().timeIntervalSince(d.quand) < 900, valeur("state") == d.etat else {
            return fin("Ce retour de Google ne répond à aucune demande faite depuis cette app. Relancez « Relier Google ».")
        }
        demande = nil
        if let refus = valeur("error") {
            return fin(refus == "access_denied" ? "Accord refusé sur la page de Google : rien n'est relié." : "Google a refusé la demande (\(refus)).")
        }
        guard let code = valeur("code") else { return fin("Google n'a pas rendu de code.") }
        let champs = ["client_id": Google.client, "code": code, "code_verifier": d.verificateur, "grant_type": "authorization_code", "redirect_uri": Google.retour]
        poster("https://oauth2.googleapis.com/token", champs) { reponse in
            guard let acces = reponse["access_token"] as? String, let suite = reponse["refresh_token"] as? String else {
                let cause = (reponse["error_description"] as? String) ?? (reponse["error"] as? String) ?? "réponse inattendue"
                return fin("Google n'a pas donné d'autorisation durable (\(cause)).")
            }
            self.acces = acces
            self.expire = Date().addingTimeInterval(((reponse["expires_in"] as? Double) ?? 3000) - 60)
            self.ecrire(["suite": suite, "portees": (reponse["scope"] as? String) ?? ""])
            // À qui est ce compte : son adresse, lue chez Google (dans l'agenda, puis dans la boîte si l'agenda est refusé).
            self.adresseDuCompte { compte in
                var garde = self.lire()
                if let compte { garde["compte"] = compte }
                self.ecrire(garde)
                fin(nil)
            }
        }
    }

    private func adresseDuCompte(_ suite: @escaping (String?) -> Void) {
        let lireChamp = { (texte: String, champ: String) -> String? in
            ((depuisJSON(texte)?["corps"] as? [String: Any])?[champ]) as? String
        }
        appel(api: "agenda", methode: "GET", chemin: "calendars/primary", requete: [:], corps: nil) { texte in
            if let adresse = lireChamp(texte, "id") { return suite(adresse) }
            self.appel(api: "mail", methode: "GET", chemin: "profile", requete: [:], corps: nil) { suite(lireChamp($0, "emailAddress")) }
        }
    }

    /// Retire l'accord : chez Google, puis sur ce Mac.
    func delier(_ fin: @escaping () -> Void) {
        let durable = lire()["suite"]
        oublier()
        guard let durable else { return fin() }
        poster("https://oauth2.googleapis.com/revoke", ["token": durable]) { _ in fin() }
    }

    private func poster(_ adresse: String, _ champs: [String: String], suite: @escaping ([String: Any]) -> Void) {
        var requete = URLRequest(url: URL(string: adresse)!)
        requete.httpMethod = "POST"
        requete.timeoutInterval = 25
        requete.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
        var forme = URLComponents()
        forme.queryItems = champs.map { URLQueryItem(name: $0.key, value: $0.value) }
        requete.httpBody = forme.percentEncodedQuery?.replacingOccurrences(of: "+", with: "%2B").data(using: .utf8)
        URLSession.shared.dataTask(with: requete) { donnees, _, erreur in
            let objet = donnees.flatMap { try? JSONSerialization.jsonObject(with: $0) as? [String: Any] }
            DispatchQueue.main.async { suite(objet ?? ["error": erreur?.localizedDescription ?? "réseau"]) }
        }.resume()
    }

    /// Un jeton d'accès valable, renouvelé au besoin. Les demandes arrivées pendant un renouvellement l'attendent.
    private func jeton(_ suite: @escaping (Result<String, Refus>) -> Void) {
        if let acces, Date() < expire { return suite(.success(acces)) }
        guard let durable = lire()["suite"] else {
            return suite(.failure(Refus(code: "google_non_relie", message: "Google n'est pas relié à cette app.")))
        }
        attentes.append(suite)
        if attentes.count > 1 { return }
        poster("https://oauth2.googleapis.com/token", ["client_id": Google.client, "refresh_token": durable, "grant_type": "refresh_token"]) { reponse in
            let file = self.attentes
            self.attentes = []
            if let acces = reponse["access_token"] as? String {
                self.acces = acces
                self.expire = Date().addingTimeInterval(((reponse["expires_in"] as? Double) ?? 3000) - 60)
                return file.forEach { $0(.success(acces)) }
            }
            let cause = (reponse["error"] as? String) ?? "réseau"
            var refus = Refus(code: "google_injoignable", message: "Google est injoignable pour l'instant (\(cause)).")
            if cause == "invalid_grant" {
                // L'accord a été retiré chez Google, ou a expiré : il faut relier de nouveau.
                self.oublier()
                self.surChangement?()
                refus = Refus(code: "google_non_relie", message: "L'accord donné à Google n'est plus valable : reliez de nouveau le compte.")
            }
            file.forEach { $0(.failure(refus)) }
        }
    }

    /// Ce que la page a le droit de demander à Google. Tout le reste est refusé.
    static func permis(api: String, methode: String, chemin: String) -> Bool {
        let regles: [String: [(String, String)]] = [
            "agenda": [
                ("GET", #"^calendars/primary(/events(/[A-Za-z0-9_-]+)?)?$"#),
                ("POST", #"^calendars/primary/events$"#),
                ("PATCH", #"^calendars/primary/events/[A-Za-z0-9_-]+$"#),
                ("DELETE", #"^calendars/primary/events/[A-Za-z0-9_-]+$"#),
            ],
            "mail": [
                ("GET", #"^(profile|labels|threads|messages|threads/[A-Za-z0-9]+|messages/[A-Za-z0-9]+)$"#),
                // Envoyer un message (ou une réponse dans un fil) : le seul geste d'écriture permis dans la boîte.
                ("POST", #"^messages/send$"#),
            ],
        ]
        return (regles[api] ?? []).contains { $0.0 == methode && chemin.range(of: $0.1, options: .regularExpression) != nil }
    }

    /// Fait un appel à Google pour la page et rend { statut, corps }, en JSON. Les valeurs de `requete` sont du texte, ou des listes de textes.
    func appel(api: String, methode: String, chemin: String, requete: [String: Any], corps: Any?, reponse: @escaping (String) -> Void) {
        guard Google.permis(api: api, methode: methode, chemin: chemin), let base = Google.bases[api],
              var adresse = URLComponents(string: base + chemin)
        else { return reponse(erreurJSON("google_refuse", "Cette demande à Google n'est pas permise à l'app.")) }
        // Un envoi d'e-mail est compté : l'app n'en laisse pas partir en rafale, quoi qu'on lui demande.
        if api == "mail", methode == "POST" {
            let maintenant = Date()
            envois = envois.filter { maintenant.timeIntervalSince($0) < 86400 }
            guard envois.filter({ maintenant.timeIntervalSince($0) < 60 }).count < Google.envoisParMinute else {
                return reponse(erreurJSON("mail_cadence", "Trop d'envois rapprochés : l'app laisse partir \(Google.envoisParMinute) e-mails par minute au plus."))
            }
            guard envois.count < Google.envoisParJour else {
                return reponse(erreurJSON("mail_cadence", "L'app a déjà envoyé \(Google.envoisParJour) e-mails depuis vingt-quatre heures : elle s'arrête là."))
            }
            envois.append(maintenant)
        }
        var parametres: [URLQueryItem] = []
        for (nom, valeur) in requete {
            if let liste = valeur as? [Any] {
                liste.forEach { parametres.append(URLQueryItem(name: nom, value: "\($0)")) }
            } else {
                parametres.append(URLQueryItem(name: nom, value: "\(valeur)"))
            }
        }
        if !parametres.isEmpty {
            adresse.queryItems = parametres
            adresse.percentEncodedQuery = adresse.percentEncodedQuery?.replacingOccurrences(of: "+", with: "%2B")
        }
        guard let url = adresse.url else { return reponse(erreurJSON("google_refuse", "Adresse invalide.")) }
        jeton { resultat in
            switch resultat {
            case .failure(let refus):
                reponse(erreurJSON(refus.code, refus.message))
            case .success(let jeton):
                var demande = URLRequest(url: url)
                demande.httpMethod = methode
                demande.timeoutInterval = 25
                demande.setValue("Bearer \(jeton)", forHTTPHeaderField: "Authorization")
                if let corps, JSONSerialization.isValidJSONObject(corps) {
                    demande.httpBody = try? JSONSerialization.data(withJSONObject: corps)
                    demande.setValue("application/json", forHTTPHeaderField: "Content-Type")
                }
                URLSession.shared.dataTask(with: demande) { donnees, entete, erreur in
                    let statut = (entete as? HTTPURLResponse)?.statusCode ?? 0
                    let texte = donnees.flatMap { String(data: $0, encoding: .utf8) } ?? ""
                    let estJSON = donnees.map { (try? JSONSerialization.jsonObject(with: $0, options: [.fragmentsAllowed])) != nil } ?? false
                    DispatchQueue.main.async {
                        if statut == 0 { return reponse(erreurJSON("google_injoignable", erreur?.localizedDescription ?? "Google est injoignable.")) }
                        if statut == 401 { self.acces = nil }
                        // Le corps de Google est déjà du JSON : il est enveloppé tel quel.
                        reponse(estJSON ? "{\"statut\":\(statut),\"corps\":\(texte)}" : enJSON(["statut": statut, "texte": String(texte.prefix(400))]))
                    }
                }.resume()
            }
        }
    }
}

/// Ce que la page demande à Google passe par ici, avec une réponse (src/google/lien.js).
final class RelaisGoogle: NSObject, WKScriptMessageHandlerWithReply {
    unowned let delegue: Delegue
    init(delegue: Delegue) { self.delegue = delegue }

    func userContentController(_ controleur: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.scheme == Lieu.schema,
              let corps = message.body as? [String: Any], let action = corps["action"] as? String
        else { return replyHandler(erreurJSON("google_refuse", "Demande illisible."), nil) }
        let google = delegue.google
        switch action {
        case "etat":
            replyHandler(enJSON(google.etat), nil)
        case "relier":
            replyHandler(enJSON(["parti": google.relier(indice: corps["indice"] as? String)]), nil)
        case "delier":
            google.delier { replyHandler(enJSON(google.etat), nil) }
        case "appel":
            google.appel(
                api: corps["api"] as? String ?? "", methode: (corps["methode"] as? String ?? "GET").uppercased(),
                chemin: corps["chemin"] as? String ?? "", requete: corps["requete"] as? [String: Any] ?? [:], corps: corps["corps"]
            ) { replyHandler($0, nil) }
        default:
            replyHandler(erreurJSON("google_refuse", "Action inconnue."), nil)
        }
    }
}

// MARK: - WhatsApp (la page « WhatsApp » de l'app)

/// WhatsApp Web, le client officiel de WhatsApp, dans une vue à part posée sur la page « WhatsApp » de l'app.
///
/// Cette vue ne partage rien avec la page de l'app : ni message, ni script. Ses données (la session reliée par
/// le QR code) sont rangées à part de celles de l'app. D'elle-même, la fenêtre n'y lit que deux choses : le titre
/// de la page (le nombre de non-lus) et quel écran est affiché (le QR code ou les discussions).
///
/// Depuis le 03/12/2026, à la demande de Teo (« Chercher, lire et envoyer »), la fenêtre sait aussi faire dans cette
/// vue les gestes qu'une personne y ferait : lister les discussions, chercher un contact, ouvrir une discussion,
/// la lire, taper un message et cliquer sur Envoyer. Ces gestes ne partent jamais d'eux-mêmes : seulement sur une
/// demande de la page (donc de Teo ou de son Claude), un à la fois, et l'envoi est compté (cinq par minute au plus).
/// Ils sont écrits dans whatsapp-robot.js et tournent à l'écart des scripts de WhatsApp.
final class WhatsApp: NSObject, WKNavigationDelegate, WKUIDelegate, WKDownloadDelegate {
    static let hote = "web.whatsapp.com"
    static let accueil = URL(string: "https://web.whatsapp.com/")!
    // WhatsApp Web demande un navigateur qu'il connaît : la vue se présente comme le Safari du Mac, ce qu'elle est.
    static let agent = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15"
    static let magasin = UUID(uuidString: "0B5D6C1E-8A0F-4C57-9D43-6E2A7F31C4B8")!
    static let cleRelie = "whatsappRelie"
    static let fichierCle = Lieu.dossier.appendingPathComponent("whatsapp.cle")
    static let sansEncodage = CharacterSet(charactersIn: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~")

    unowned let delegue: Delegue
    private(set) var vue: WKWebView?
    private var titre: NSKeyValueObservation?
    private var veille: Timer?
    private var tic = 0
    private(set) var phase = "attente" // attente (la page se charge) | qr (à relier) | relie
    private(set) var nonLus = 0
    private(set) var erreur: String?
    private var cle: Data?
    private var cleDemandee = false // pour le diagnostic : WebKit a-t-il demandé la clé à l'app plutôt qu'au trousseau ?
    private var derniereSonde = "jamais" // pour le diagnostic : ce que le dernier coup d'œil a rendu, ou pourquoi il n'a pas eu lieu
    private var destinations: [ObjectIdentifier: URL] = [:]
    private var gesteEnCours = false
    private var envois: [Date] = []

    init(delegue: Delegue) { self.delegue = delegue }

    /// La session WhatsApp est rangée dans un magasin à elle (macOS 14 et suivants) ; avant, dans celui de l'app.
    private static func donnees() -> WKWebsiteDataStore {
        if #available(macOS 14.0, *) { return WKWebsiteDataStore(forIdentifier: magasin) }
        return .default()
    }

    var etat: [String: Any] {
        ["charge": vue != nil, "visible": vue?.isHidden == false, "phase": phase, "non_lus": nonLus, "erreur": erreur ?? NSNull()]
    }

    /// Où la vue est posée, dans le repère du contenu de la fenêtre (origine en bas à gauche) ; rien si elle est cachée.
    var cadreVisible: NSRect? {
        guard let vue, !vue.isHidden else { return nil }
        return vue.frame
    }

    /// Pour la recette : la place de la vue comptée depuis le haut de la fenêtre, comme la page la compte. Aucun contenu.
    var diagnostic: [String: Any] {
        var d = etat
        if let vue, let contenu = vue.superview {
            d["cadre"] = [vue.frame.minX, contenu.bounds.height - vue.frame.maxY, vue.frame.width, vue.frame.height]
            d["hote"] = vue.url?.host ?? ""
            d["chemin"] = vue.url?.path ?? ""
            d["en_chargement"] = vue.isLoading
            d["cle_demandee"] = cleDemandee
            d["sonde"] = derniereSonde
        }
        return d
    }

    /// WhatsApp Web range sur le Mac des clés qu'il fait chiffrer par WebKit. Sans ce qui suit, WebKit garde la clé de
    /// ce chiffrement dans le trousseau du Mac, et le Mac redemande le mot de passe de la session à chaque mise à jour
    /// de l'app (elle n'est pas signée par un compte développeur). L'app fournit donc cette clé elle-même : seize octets
    /// tirés au hasard, gardés dans son dossier, lisibles par l'utilisateur seul, comme l'accord Google.
    /// WebKit la demande par cette méthode de délégué, qui n'est pas dans sa documentation publique : s'il cessait de
    /// l'appeler, il reviendrait au trousseau (et à sa demande de mot de passe), sans rien casser d'autre.
    @objc(_webCryptoMasterKeyForWebView:)
    func cleDeChiffrement(_ webView: WKWebView) -> Data? {
        cleDemandee = true
        if let cle { return cle }
        if let lue = try? Data(contentsOf: WhatsApp.fichierCle), lue.count == 16 {
            cle = lue
            return lue
        }
        var octets = [UInt8](repeating: 0, count: 16)
        guard SecRandomCopyBytes(kSecRandomDefault, octets.count, &octets) == errSecSuccess else { return nil }
        let neuve = Data(octets)
        let gestion = FileManager.default
        try? gestion.createDirectory(at: Lieu.dossier, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
        try? gestion.removeItem(at: WhatsApp.fichierCle)
        guard gestion.createFile(atPath: WhatsApp.fichierCle.path, contents: neuve, attributes: [.posixPermissions: 0o600]) else { return nil }
        cle = neuve
        return neuve
    }

    /// Une page web recouverte par une autre fenêtre se met en sommeil : la liste de WhatsApp ne se redessine plus,
    /// et un geste y lirait des rangées périmées. Or Claude agit le plus souvent quand Teo regarde une autre app.
    /// Ce réglage interne de WebKit (présent de macOS 12 à 15) garde la page éveillée derrière une autre fenêtre.
    /// S'il disparaît un jour, rien ne casse : les gestes refusent (« whatsapp_cachee ») tant que la fenêtre est recouverte.
    private static func garderVivante(_ v: WKWebView) {
        let reglage = NSSelectorFromString("_setWindowOcclusionDetectionEnabled:")
        guard v.responds(to: reglage), let methode = v.method(for: reglage) else { return }
        typealias Regler = @convention(c) (AnyObject, Selector, Bool) -> Void
        unsafeBitCast(methode, to: Regler.self)(v, reglage, false)
    }

    private func creer() -> WKWebView {
        if let vue { return vue }
        let reglages = WKWebViewConfiguration()
        reglages.websiteDataStore = WhatsApp.donnees()
        reglages.preferences.javaScriptCanOpenWindowsAutomatically = false
        let v = WKWebView(frame: .zero, configuration: reglages)
        v.customUserAgent = WhatsApp.agent
        v.navigationDelegate = self
        v.uiDelegate = self
        v.allowsBackForwardNavigationGestures = false
        v.appearance = NSAppearance(named: .aqua)
        v.autoresizingMask = [.width, .height]
        v.isHidden = true
        WhatsApp.garderVivante(v)
        delegue.fenetre.contentView?.addSubview(v)
        titre = v.observe(\.title, options: [.new]) { [weak self] _, _ in self?.lireTitre() }
        vue = v
        veille = Timer.scheduledTimer(withTimeInterval: 3, repeats: true) { [weak self] _ in self?.veiller() }
        v.load(URLRequest(url: WhatsApp.accueil))
        return v
    }

    func precharger() {
        _ = creer()
    }

    /// Pose la vue sur le rectangle que la page réserve (compté depuis le haut à gauche, en points).
    func montrer(x: CGFloat, y: CGFloat, largeur: CGFloat, hauteur: CGFloat) {
        guard let contenu = delegue.fenetre.contentView else { return }
        let limites = contenu.bounds
        let voulu = NSRect(x: x, y: limites.height - y - hauteur, width: largeur, height: hauteur)
        let cadre = contenu.backingAlignedRect(voulu, options: .alignAllEdgesNearest).intersection(limites)
        guard cadre.width >= 240, cadre.height >= 240 else { return cacher() }
        let v = creer()
        if v.frame != cadre { v.frame = cadre }
        if v.isHidden {
            v.isHidden = false
            sonder()
        }
    }

    func cacher() {
        guard let v = vue, !v.isHidden else { return }
        if let actif = delegue.fenetre.firstResponder as? NSView, actif.isDescendant(of: v) {
            delegue.fenetre.makeFirstResponder(delegue.vue)
        }
        v.isHidden = true
    }

    /// Ouvre la conversation d'un numéro (chiffres seuls, indicatif du pays compris), avec un message déjà tapé.
    /// C'est le lien officiel de WhatsApp : rien n'est envoyé, la personne relit et clique sur Envoyer.
    func ouvrir(telephone: String, texte: String) -> Bool {
        guard (8...15).contains(telephone.count), telephone.allSatisfy({ $0.isASCII && $0.isNumber }) else { return false }
        var adresse = "https://\(WhatsApp.hote)/send?phone=\(telephone)"
        if !texte.isEmpty, let code = String(texte.prefix(2000)).addingPercentEncoding(withAllowedCharacters: WhatsApp.sansEncodage) {
            adresse += "&text=\(code)"
        }
        guard let url = URL(string: adresse), url.host == WhatsApp.hote else { return false }
        erreur = nil
        creer().load(URLRequest(url: url))
        return true
    }

    func recharger() {
        erreur = nil
        if phase != "relie" { phase = "attente" }
        creer().load(URLRequest(url: WhatsApp.accueil))
        delegue.prevenirWhatsApp()
    }

    /// Efface de ce Mac la session WhatsApp (il faudra scanner de nouveau le QR code). Le téléphone, lui, garde
    /// l'appareil dans sa liste tant qu'il n'y est pas retiré : la page le dit avant de demander le oui.
    func oublier(_ fin: @escaping () -> Void) {
        let magasin = vue?.configuration.websiteDataStore ?? WhatsApp.donnees()
        veille?.invalidate()
        veille = nil
        titre = nil
        if let v = vue {
            if let actif = delegue.fenetre.firstResponder as? NSView, actif.isDescendant(of: v) { delegue.fenetre.makeFirstResponder(delegue.vue) }
            v.stopLoading()
            v.removeFromSuperview()
        }
        vue = nil
        phase = "attente"
        nonLus = 0
        erreur = nil
        UserDefaults.standard.set(false, forKey: WhatsApp.cleRelie)
        let types = WKWebsiteDataStore.allWebsiteDataTypes()
        let fini = {
            // La session est effacée : la clé qui la chiffrait ne sert plus, une autre sera tirée à la prochaine liaison.
            self.cle = nil
            try? FileManager.default.removeItem(at: WhatsApp.fichierCle)
            self.delegue.prevenirWhatsApp()
            fin()
        }
        if #available(macOS 14.0, *) {
            magasin.removeData(ofTypes: types, modifiedSince: .distantPast, completionHandler: fini)
        } else {
            // Magasin partagé avec l'app : seules les données de WhatsApp partent, la session de l'app reste.
            magasin.fetchDataRecords(ofTypes: types) { fiches in
                magasin.removeData(ofTypes: types, for: fiches.filter { $0.displayName.lowercased().contains("whatsapp") }, completionHandler: fini)
            }
        }
    }

    // ——— ce que la fenêtre lit de WhatsApp : le titre et l'écran affiché, rien d'autre ———

    /// WhatsApp écrit le nombre de non-lus dans le titre de sa page : « (3) WhatsApp ».
    private func lireTitre() {
        let texte = vue?.title ?? ""
        var compte = 0
        if let trouve = texte.range(of: #"^\((\d{1,4})\+?\)"#, options: .regularExpression) {
            compte = Int(texte[trouve].filter { $0.isASCII && $0.isNumber }) ?? 0
        }
        guard compte != nonLus else { return }
        nonLus = compte
        delegue.prevenirWhatsApp()
    }

    private func veiller() {
        tic += 1
        if phase == "relie" && tic % 5 != 0 { return } // relié : un coup d'œil toutes les 15 s suffit
        sonder()
    }

    /// Quel écran WhatsApp affiche : la liste des discussions (relié), le QR code (à relier), ou rien encore.
    /// Le script tourne à l'écart des scripts de WhatsApp et ne rend qu'un de ces trois mots.
    private func sonder() {
        guard let v = vue else { return }
        guard !v.isLoading, v.url?.host == WhatsApp.hote else {
            derniereSonde = v.isLoading ? "page en chargement" : "autre adresse"
            return
        }
        let corps = """
            if (document.querySelector('#pane-side, #side, [data-testid="chat-list"], [role="grid"][aria-label]')) return 'relie';
            if (document.querySelector('canvas, [data-ref]')) return 'qr';
            return 'attente';
            """
        v.callAsyncJavaScript(corps, arguments: [:], in: nil, in: .defaultClient) { [weak self] resultat in
            guard let self else { return }
            guard case .success(let valeur) = resultat, let mot = valeur as? String, ["relie", "qr", "attente"].contains(mot) else {
                if case .failure(let echec) = resultat { self.derniereSonde = "échec : \(echec.localizedDescription)" } else { self.derniereSonde = "réponse illisible" }
                return
            }
            self.derniereSonde = mot
            guard mot != self.phase else { return }
            let avant = self.phase
            self.phase = mot
            if mot == "relie" { UserDefaults.standard.set(true, forKey: WhatsApp.cleRelie) }
            if mot == "qr" { UserDefaults.standard.set(false, forKey: WhatsApp.cleRelie) }
            self.delegue.prevenirWhatsApp(message: mot == "relie" && avant == "qr" ? "WhatsApp est relié" : nil)
        }
    }

    // ——— les gestes faits à la demande : chercher, lire, écrire, envoyer ———

    static let gestes: Set<String> = ["discussions", "chercher", "ouvrir", "discussion", "lire", "ecrire", "envoyer", "reperes"]
    static let envoisParMinute = 5
    static let envoisParJour = 80

    /// Le fichier des gestes, livré dans l'app et relu à chaque geste (il est court). Dans la copie d'essai, il peut
    /// être lu depuis un autre endroit (réglage « robotWhatsApp »), pour le mettre au point sans reconstruire.
    private static func lireRobot() -> String? {
        if Lieu.enRecette, let chemin = UserDefaults.standard.string(forKey: "robotWhatsApp"),
           let texte = try? String(contentsOfFile: chemin, encoding: .utf8) { return texte }
        guard let adresse = Bundle.main.url(forResource: "whatsapp-robot", withExtension: "js") else { return nil }
        return try? String(contentsOf: adresse, encoding: .utf8)
    }

    private func envoisDuJour() -> (jour: String, nombre: Int) {
        let format = DateFormatter()
        format.dateFormat = "yyyy-MM-dd"
        let jour = format.string(from: Date())
        let garde = UserDefaults.standard.string(forKey: "whatsappEnvois")?.split(separator: " ").map(String.init) ?? []
        return (jour, garde.count == 2 && garde[0] == jour ? Int(garde[1]) ?? 0 : 0)
    }

    /// Fait un geste dans la vue et rend ce qu'il a trouvé ou fait. Un seul geste à la fois.
    func piloter(_ geste: String, _ arguments: [String: Any], fin: @escaping ([String: Any]) -> Void) {
        let refus = { (code: String, message: String) in fin(["erreur": code, "message": message]) }
        guard WhatsApp.gestes.contains(geste) else { return refus("whatsapp_refuse", "Geste inconnu.") }
        guard let v = vue, phase == "relie", v.url?.host == WhatsApp.hote else {
            return refus("whatsapp_non_relie", "WhatsApp n'est pas relié dans l'app : Teo ouvre la page WhatsApp et scanne le QR code avec son téléphone.")
        }
        guard !v.isLoading else { return refus("whatsapp_occupe", "WhatsApp est en train de se charger : réessayez dans quelques secondes.") }
        guard !gesteEnCours else { return refus("whatsapp_occupe", "Un autre geste est en cours dans WhatsApp : réessayez dans un instant.") }
        guard let source = WhatsApp.lireRobot() else { return refus("whatsapp_robot", "Le fichier des gestes WhatsApp manque dans l'app.") }
        if geste == "envoyer" {
            let maintenant = Date()
            envois = envois.filter { maintenant.timeIntervalSince($0) < 60 }
            guard envois.count < WhatsApp.envoisParMinute else {
                return refus("whatsapp_cadence", "Trop d'envois rapprochés : l'app en laisse partir \(WhatsApp.envoisParMinute) par minute au plus.")
            }
            guard envoisDuJour().nombre < WhatsApp.envoisParJour else {
                return refus("whatsapp_cadence", "L'app a déjà envoyé \(WhatsApp.envoisParJour) messages WhatsApp aujourd'hui : elle s'arrête là pour la journée.")
            }
        }
        // Les gestes se font à l'écran : une app masquée ou une fenêtre réduite dans le Dock est remontrée, sans prendre
        // le clavier à l'app où Teo est en train d'écrire.
        if NSApp.isHidden { NSApp.unhideWithoutActivation() }
        if delegue.fenetre.isMiniaturized { delegue.fenetre.deminiaturize(nil) }
        // Taper dans WhatsApp demande que sa vue ait la main dans la fenêtre.
        if ["chercher", "ouvrir", "ecrire", "envoyer"].contains(geste), !v.isHidden { delegue.fenetre.makeFirstResponder(v) }
        gesteEnCours = true
        let corps = source + """

            try { return JSON.stringify(await robot[geste](args || {})); }
            catch (e) { return JSON.stringify({ erreur: (e && e.code) || 'whatsapp_robot', message: String((e && e.message) || e) }); }
            """
        v.callAsyncJavaScript(corps, arguments: ["geste": geste, "args": arguments], in: nil, in: .defaultClient) { [weak self] resultat in
            guard let self else { return }
            self.gesteEnCours = false
            switch resultat {
            case .success(let valeur):
                guard let texte = valeur as? String, let objet = depuisJSON(texte) else { return refus("whatsapp_robot", "WhatsApp n'a rien rendu de lisible.") }
                if geste == "envoyer", objet["envoye"] as? Bool == true {
                    self.envois.append(Date())
                    let compte = self.envoisDuJour()
                    UserDefaults.standard.set("\(compte.jour) \(compte.nombre + 1)", forKey: "whatsappEnvois")
                }
                fin(objet)
            case .failure(let echec):
                refus("whatsapp_robot", "Le geste n'a pas abouti dans WhatsApp (\(echec.localizedDescription)).")
            }
        }
    }

    /// Copie d'essai seulement : faire tourner un bout de script dans la vue, pour mettre les gestes au point.
    func evaluer(_ code: String, dansLaPage: Bool, fin: @escaping ([String: Any]) -> Void) {
        guard Lieu.enRecette, let v = vue else { return fin(["erreur": "whatsapp_refuse", "message": "Réservé à la copie d'essai."]) }
        v.callAsyncJavaScript(code, arguments: [:], in: nil, in: dansLaPage ? .page : .defaultClient) { resultat in
            switch resultat {
            case .success(let valeur): fin(["valeur": (valeur as? String) ?? String(describing: valeur)])
            case .failure(let echec): fin(["echec": "\(echec)"])
            }
        }
    }

    // ——— où la vue a le droit d'aller ———

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        let schema = url.scheme?.lowercased() ?? ""
        let hote = url.host?.lowercased() ?? ""
        let externe = ["http", "https", "mailto", "tel"].contains(schema)
        // Une pièce jointe que la personne enregistre.
        if action.shouldPerformDownload { return decisionHandler(.download) }
        // Un lien qui demande une nouvelle fenêtre (un lien reçu dans un message) : il s'ouvre dans le navigateur du Mac.
        guard let cadre = action.targetFrame else {
            if externe { NSWorkspace.shared.open(url) }
            return decisionHandler(.cancel)
        }
        if cadre.isMainFrame {
            // La vue ne montre que WhatsApp Web. Tout autre lien cliqué part dans le navigateur ; sans clic, il n'ouvre rien.
            if schema == "https" && hote == WhatsApp.hote { return decisionHandler(.allow) }
            if externe && action.navigationType == .linkActivated { NSWorkspace.shared.open(url) }
            return decisionHandler(.cancel)
        }
        let chezWhatsApp = schema == "https" && (hote == "whatsapp.com" || hote.hasSuffix(".whatsapp.com") || hote.hasSuffix(".whatsapp.net"))
        decisionHandler(chezWhatsApp || ["about", "blob"].contains(schema) ? .allow : .cancel)
    }

    func webView(_ webView: WKWebView, decidePolicyFor reponse: WKNavigationResponse, decisionHandler: @escaping (WKNavigationResponsePolicy) -> Void) {
        decisionHandler(reponse.canShowMIMEType ? .allow : .download)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        nil // jamais de seconde fenêtre : la demande a déjà été traitée plus haut
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if erreur != nil {
            erreur = nil
            delegue.prevenirWhatsApp()
        }
        sonder()
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        let e = error as NSError
        // Un chargement remplacé par un autre, ou devenu un téléchargement, n'est pas une panne.
        if e.code == NSURLErrorCancelled || (e.domain == "WebKitErrorDomain" && e.code == 102) { return }
        erreur = "WhatsApp Web ne répond pas : \(e.localizedDescription)"
        delegue.prevenirWhatsApp()
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()
    }

    // ——— pièces jointes : choisir un fichier à envoyer, enregistrer un fichier reçu ———

    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
        let panneau = NSOpenPanel()
        panneau.allowsMultipleSelection = parameters.allowsMultipleSelection
        panneau.canChooseDirectories = false
        panneau.beginSheetModal(for: delegue.fenetre) { reponse in completionHandler(reponse == .OK ? panneau.urls : nil) }
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }
    func webView(_ webView: WKWebView, navigationResponse: WKNavigationResponse, didBecome download: WKDownload) { download.delegate = self }

    /// Un fichier reçu va dans le dossier Téléchargements, sous un nom qui n'écrase rien. Il n'est jamais ouvert d'ici.
    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping (URL?) -> Void) {
        let dossier = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask)[0]
        var nom = (suggestedFilename as NSString).lastPathComponent.replacingOccurrences(of: ":", with: "-")
        if nom.isEmpty || nom.hasPrefix(".") { nom = "whatsapp" + nom }
        let base = (nom as NSString).deletingPathExtension, suffixe = (nom as NSString).pathExtension
        var cible = dossier.appendingPathComponent(nom)
        var rang = 2
        while FileManager.default.fileExists(atPath: cible.path) {
            cible = dossier.appendingPathComponent(suffixe.isEmpty ? "\(base) \(rang)" : "\(base) \(rang).\(suffixe)")
            rang += 1
        }
        destinations[ObjectIdentifier(download)] = cible
        completionHandler(cible)
    }

    func downloadDidFinish(_ download: WKDownload) {
        guard let cible = destinations.removeValue(forKey: ObjectIdentifier(download)) else { return }
        delegue.prevenirWhatsApp(message: "Enregistré dans Téléchargements : \(cible.lastPathComponent)")
    }

    func download(_ download: WKDownload, didFailWithError error: Error, resumeData: Data?) {
        destinations.removeValue(forKey: ObjectIdentifier(download))
        delegue.prevenirWhatsApp(message: "Le fichier n'a pas pu être enregistré : \(error.localizedDescription)", erreur: true)
    }

    /// Micro et caméra : refusés dans cette version (l'app ne demande pas ces accès au Mac).
    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin, initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(.deny)
        delegue.prevenirWhatsApp(message: "Le micro et la caméra ne sont pas ouverts à WhatsApp dans cette app : pour un vocal ou un appel, passez par le téléphone.", erreur: true)
    }
}

/// Ce que la page demande pour WhatsApp passe par ici, avec une réponse (src/whatsapp/lien.js).
/// La page peut placer la vue, la recharger, y ouvrir une conversation, la faire oublier. Elle ne peut rien y lire.
final class RelaisWhatsApp: NSObject, WKScriptMessageHandlerWithReply {
    unowned let delegue: Delegue
    init(delegue: Delegue) { self.delegue = delegue }

    func userContentController(_ controleur: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.scheme == Lieu.schema,
              let corps = message.body as? [String: Any], let action = corps["action"] as? String
        else { return replyHandler(erreurJSON("whatsapp_refuse", "Demande illisible."), nil) }
        let whatsapp = delegue.whatsapp
        let nombre = { (cle: String) -> CGFloat? in (corps[cle] as? NSNumber).map { CGFloat(truncating: $0) } }
        switch action {
        case "etat":
            break
        case "montrer":
            guard let x = nombre("x"), let y = nombre("y"), let largeur = nombre("largeur"), let hauteur = nombre("hauteur"),
                  [x, y, largeur, hauteur].allSatisfy({ $0.isFinite && $0 >= 0 && $0 < 20000 })
            else { return replyHandler(erreurJSON("whatsapp_refuse", "Cadre illisible."), nil) }
            whatsapp.montrer(x: x, y: y, largeur: largeur, hauteur: hauteur)
        case "cacher":
            whatsapp.cacher()
        case "ouvrir":
            guard whatsapp.ouvrir(telephone: corps["telephone"] as? String ?? "", texte: corps["texte"] as? String ?? "") else {
                return replyHandler(erreurJSON("whatsapp_numero", "Ce numéro n'est pas lisible : il faut 8 à 15 chiffres, indicatif du pays compris."), nil)
            }
        case "recharger":
            whatsapp.recharger()
        case "oublier":
            return whatsapp.oublier { replyHandler(enJSON(whatsapp.etat), nil) }
        case "robot":
            return whatsapp.piloter(corps["geste"] as? String ?? "", corps["arguments"] as? [String: Any] ?? [:]) { resultat in
                var reponse = whatsapp.etat
                reponse["resultat"] = resultat
                replyHandler(enJSON(reponse), nil)
            }
        case "js" where Lieu.enRecette:
            return whatsapp.evaluer(corps["code"] as? String ?? "", dansLaPage: corps["monde"] as? String == "page") { resultat in
                var reponse = whatsapp.etat
                reponse["resultat"] = resultat
                replyHandler(enJSON(reponse), nil)
            }
        default:
            return replyHandler(erreurJSON("whatsapp_refuse", "Action inconnue."), nil)
        }
        replyHandler(enJSON(whatsapp.etat), nil)
    }
}

// MARK: - Le pont : la prise locale où le connecteur dépose les demandes

final class Pont {
    weak var delegue: Delegue?
    private let file = DispatchQueue(label: "fr.omegaai.equipe.pont")
    private var ecoute: NWListener?
    private let jeton: String = (0..<32).map { _ in String(format: "%02x", UInt8.random(in: 0...255)) }.joined()

    init(delegue: Delegue) {
        self.delegue = delegue
    }

    func demarrer() {
        let reglages = NWParameters.tcp
        reglages.requiredLocalEndpoint = NWEndpoint.hostPort(host: NWEndpoint.Host("127.0.0.1"), port: .any)
        reglages.acceptLocalOnly = true
        guard let ecoute = try? NWListener(using: reglages) else { return }
        ecoute.newConnectionHandler = { [weak self] connexion in
            guard let self else { return }
            connexion.start(queue: self.file)
            self.lire(connexion, tampon: Data())
        }
        ecoute.stateUpdateHandler = { [weak self] etat in
            if case .ready = etat, let port = ecoute.port?.rawValue { self?.publier(port) }
        }
        ecoute.start(queue: file)
        self.ecoute = ecoute
    }

    /// Écrit le port et le jeton là où le connecteur les lira. Dossier et fichier ne sont lisibles que par l'utilisateur.
    private func publier(_ port: UInt16) {
        let gestion = FileManager.default
        try? gestion.createDirectory(at: Lieu.dossier, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
        try? gestion.removeItem(at: Lieu.fichierPont)
        let contenu = enJSON(["port": Int(port), "jeton": jeton, "pid": Int(getpid())])
        gestion.createFile(atPath: Lieu.fichierPont.path, contents: Data(contenu.utf8), attributes: [.posixPermissions: 0o600])
    }

    private func lire(_ connexion: NWConnection, tampon: Data) {
        connexion.receive(minimumIncompleteLength: 1, maximumLength: 1 << 20) { [weak self] morceau, _, fini, erreur in
            guard let self else { return connexion.cancel() }
            var reste = tampon
            if let morceau { reste.append(morceau) }
            while let saut = reste.firstIndex(of: 0x0A) {
                let ligne = Data(reste[reste.startIndex..<saut])
                reste = Data(reste[reste.index(after: saut)...])
                self.traiter(ligne, connexion)
            }
            if fini || erreur != nil || reste.count > (4 << 20) { return connexion.cancel() }
            self.lire(connexion, tampon: reste)
        }
    }

    private func memeJeton(_ recu: String) -> Bool {
        let a = Array(recu.utf8), b = Array(jeton.utf8)
        guard a.count == b.count else { return false }
        return zip(a, b).reduce(UInt8(0)) { $0 | ($1.0 ^ $1.1) } == 0
    }

    private func traiter(_ ligne: Data, _ connexion: NWConnection) {
        guard let message = (try? JSONSerialization.jsonObject(with: ligne)) as? [String: Any],
              let recu = message["jeton"] as? String, memeJeton(recu), let action = message["action"] as? String
        else { return connexion.cancel() }
        let id = message["id"] ?? NSNull()
        let params = message["params"] as? [String: Any] ?? [:]
        DispatchQueue.main.async {
            guard let delegue = self.delegue else { return connexion.cancel() }
            delegue.executer(action: action, params: params) { json in
                var sortie = Data(enJSON(["id": id, "json": json]).utf8)
                sortie.append(0x0A)
                connexion.send(content: sortie, completion: .contentProcessed { _ in })
            }
        }
    }
}

// MARK: - Le connecteur de Claude (mode --mcp)

final class ConnecteurMCP {
    private let sortie = DispatchQueue(label: "fr.omegaai.equipe.sortie")
    private let definition: [String: Any]
    private let versions = ["2025-06-18", "2025-03-26", "2024-11-05"]

    init() {
        let fichier = Bundle.main.url(forResource: "outils", withExtension: "json")
        definition = fichier.flatMap { try? Data(contentsOf: $0) }.flatMap { (try? JSONSerialization.jsonObject(with: $0)) as? [String: Any] } ?? [:]
    }

    private func ecrire(_ objet: [String: Any]) {
        sortie.sync {
            var ligne = Data(enJSON(objet).utf8)
            ligne.append(0x0A)
            FileHandle.standardOutput.write(ligne)
        }
    }

    private func repondre(_ id: Any, _ resultat: [String: Any]) {
        ecrire(["jsonrpc": "2.0", "id": id, "result": resultat])
    }

    func tourner() -> Never {
        while let ligne = readLine(strippingNewline: true) {
            guard let message = depuisJSON(ligne), let methode = message["method"] as? String else { continue }
            guard let id = message["id"], !(id is NSNull) else { continue } // une notification n'attend pas de réponse
            let params = message["params"] as? [String: Any] ?? [:]
            switch methode {
            case "initialize":
                let demandee = params["protocolVersion"] as? String ?? ""
                repondre(id, [
                    "protocolVersion": versions.contains(demandee) ? demandee : versions[0],
                    "capabilities": ["tools": [String: Any]()],
                    "serverInfo": ["name": "omega-equipe", "title": Lieu.nom, "version": Lieu.version],
                    "instructions": definition["instructions"] as? String ?? "",
                ])
            case "ping":
                repondre(id, [:])
            case "tools/list":
                repondre(id, ["tools": definition["outils"] as? [Any] ?? []])
            case "tools/call":
                let outil = params["name"] as? String ?? ""
                let arguments = params["arguments"] as? [String: Any] ?? [:]
                DispatchQueue.global().async { self.repondre(id, self.appeler(outil, arguments)) }
            default:
                ecrire(["jsonrpc": "2.0", "id": id, "error": ["code": -32601, "message": "Méthode inconnue : \(methode)"]])
            }
        }
        exit(0)
    }

    private func appeler(_ outil: String, _ arguments: [String: Any]) -> [String: Any] {
        let connus = (definition["outils"] as? [[String: Any]] ?? []).compactMap { $0["name"] as? String }
        guard connus.contains(outil) else {
            return ["content": [["type": "text", "text": erreurJSON("outil_inconnu", "Outil inconnu : \(outil)")]], "isError": true]
        }
        // Un geste dans WhatsApp peut demander le rechargement de sa page : il a plus de temps qu'une lecture.
        let lents: Set<String> = ["discussions_whatsapp", "chercher_whatsapp", "lire_whatsapp", "envoyer_whatsapp"]
        let json = demander(outil, arguments, attente: lents.contains(outil) ? 90 : outil == "demander_suppression" ? 60 : 30)
        let echec = depuisJSON(json)?["erreur"] != nil
        return ["content": [["type": "text", "text": json]], "isError": echec]
    }

    private enum Echange {
        case reponse(String)
        case injoignable
        case delai
    }

    /// Passe la demande à la fenêtre de l'app. L'ouvre si elle est fermée, attend qu'elle soit prête.
    func demander(_ action: String, _ params: [String: Any], attente: Int) -> String {
        let limite = Date().addingTimeInterval(25)
        var ouverte = false
        while true {
            if let pont = (try? String(contentsOf: Lieu.fichierPont, encoding: .utf8)).flatMap(depuisJSON),
               let port = pont["port"] as? Int, let jeton = pont["jeton"] as? String {
                switch echanger(port: port, jeton: jeton, action: action, params: params, attente: attente) {
                case .reponse(let json):
                    if depuisJSON(json)?["erreur"] as? String != "pas_prete" || Date() > limite { return json }
                case .delai:
                    if action == "demander_suppression" {
                        return enJSON([
                            "en_attente": true,
                            "message": "La demande de suppression est affichée dans l'app \(Lieu.nom). Teo n'a pas encore répondu. Rien n'est supprimé tant qu'il n'a pas cliqué sur « Supprimer » dans l'app.",
                        ])
                    }
                    if ["envoyer_whatsapp", "envoyer_mail", "repondre_mail"].contains(action) {
                        return enJSON([
                            "en_attente": true,
                            "message": "L'app n'a pas confirmé l'envoi à temps : il est peut-être parti. Ne le refaites pas. Vérifiez d'abord (lire_whatsapp pour WhatsApp ; boite_mail avec la boîte « envoyes » pour un e-mail), puis dites à Teo ce qu'il en est.",
                        ])
                    }
                    return erreurJSON("delai", "L'app n'a pas répondu à temps.")
                case .injoignable:
                    break
                }
            }
            if !ouverte {
                ouverte = true
                ouvrirApp()
            }
            if Date() > limite {
                return erreurJSON("app_fermee", "L'app \(Lieu.nom) ne répond pas. Teo peut l'ouvrir depuis le Dock, puis la demande peut être refaite.")
            }
            usleep(400_000)
        }
    }

    private func ouvrirApp() {
        let chemin = Bundle.main.bundlePath
        guard chemin.hasSuffix(".app") else { return }
        let ouvrir = Process()
        ouvrir.executableURL = URL(fileURLWithPath: "/usr/bin/open")
        ouvrir.arguments = ["-g", chemin] // -g : sans passer devant Claude
        ouvrir.standardOutput = FileHandle.nullDevice
        ouvrir.standardError = FileHandle.nullDevice
        try? ouvrir.run()
        ouvrir.waitUntilExit()
    }

    private func echanger(port: Int, jeton: String, action: String, params: [String: Any], attente: Int) -> Echange {
        let prise = socket(AF_INET, SOCK_STREAM, 0)
        guard prise >= 0 else { return .injoignable }
        defer { close(prise) }
        var adresse = sockaddr_in()
        adresse.sin_len = UInt8(MemoryLayout<sockaddr_in>.size)
        adresse.sin_family = sa_family_t(AF_INET)
        adresse.sin_port = in_port_t(port).bigEndian
        adresse.sin_addr.s_addr = inet_addr("127.0.0.1")
        let joint = withUnsafePointer(to: &adresse) {
            $0.withMemoryRebound(to: sockaddr.self, capacity: 1) { connect(prise, $0, socklen_t(MemoryLayout<sockaddr_in>.size)) }
        }
        guard joint == 0 else { return .injoignable }
        var delai = timeval(tv_sec: attente, tv_usec: 0)
        setsockopt(prise, SOL_SOCKET, SO_RCVTIMEO, &delai, socklen_t(MemoryLayout<timeval>.size))

        var envoi = Array(enJSON(["jeton": jeton, "id": 1, "action": action, "params": params]).utf8)
        envoi.append(0x0A)
        var ecrit = 0
        while ecrit < envoi.count {
            let n = envoi[ecrit...].withUnsafeBytes { write(prise, $0.baseAddress, $0.count) }
            if n <= 0 { return .injoignable }
            ecrit += n
        }

        var recu = [UInt8]()
        var bloc = [UInt8](repeating: 0, count: 65536)
        while !recu.contains(0x0A) {
            let n = read(prise, &bloc, bloc.count)
            if n < 0 { return errno == EAGAIN || errno == EWOULDBLOCK ? .delai : .injoignable }
            if n == 0 { return .injoignable } // jeton refusé ou app fermée
            recu.append(contentsOf: bloc[0..<n])
        }
        let ligne = String(decoding: recu.prefix { $0 != 0x0A }, as: UTF8.self)
        guard let json = depuisJSON(ligne)?["json"] as? String else { return .injoignable }
        return .reponse(json)
    }
}

// MARK: - Démarrage

if CommandLine.arguments.contains("--mcp") {
    signal(SIGPIPE, SIG_IGN)
    ConnecteurMCP().tourner()
} else {
    let app = NSApplication.shared
    let delegue = Delegue()
    app.delegate = delegue
    app.setActivationPolicy(.regular)
    app.run()
}
