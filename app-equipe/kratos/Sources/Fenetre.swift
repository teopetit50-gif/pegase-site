// Kratos V1 : la fenêtre. À gauche ce qu'il faut creuser (une relance à la fois, en grand) et les douze points ;
// à droite la transcription en direct. Sobre et sombre : au R1 on écoute, l'écran ne doit pas attirer l'œil.
import AppKit
import SwiftUI

enum Teinte {
    static let fond = Color(red: 0.035, green: 0.035, blue: 0.043)
    static let carte = Color(red: 0.075, green: 0.075, blue: 0.086)
    static let bord = Color.white.opacity(0.09)
    static let texte = Color(red: 0.90, green: 0.90, blue: 0.92)
    static let doux = Color(red: 0.60, green: 0.60, blue: 0.65)
    static let vert = Color(red: 0.20, green: 0.83, blue: 0.60)
    static let ambre = Color(red: 0.98, green: 0.75, blue: 0.14)
    static let rouge = Color(red: 0.97, green: 0.44, blue: 0.44)
}

private struct Carte<Contenu: View>: View {
    var titre: String
    var note: String = ""
    @ViewBuilder var contenu: Contenu
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text(titre.uppercased()).font(.system(size: 10.5, weight: .semibold)).kerning(0.8).foregroundColor(Teinte.doux)
                Spacer()
                if !note.isEmpty { Text(note).font(.system(size: 11)).foregroundColor(Teinte.doux) }
            }
            contenu
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Teinte.carte)
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Teinte.bord, lineWidth: 1))
        .cornerRadius(8)
    }
}

private struct Niveau: View {
    var valeur: Float
    var couleur: Color
    var body: some View {
        ZStack(alignment: .leading) {
            Capsule().fill(Color.white.opacity(0.08))
            Capsule().fill(couleur).frame(width: max(2, 44 * CGFloat(min(1, valeur))))
        }
        .frame(width: 44, height: 4)
    }
}

struct Fenetre: View {
    @EnvironmentObject var seance: Seance
    @EnvironmentObject var veille: Veille
    /// Le logo de Kratos en blanc (Resources/logo-blanc.png) ; absent quand le programme tourne hors de son app.
    private static let logo: NSImage? = Bundle.main.url(forResource: "logo-blanc", withExtension: "png").flatMap { NSImage(contentsOf: $0) }

    var body: some View {
        VStack(spacing: 0) {
            barre
            Divider().background(Teinte.bord)
            if !seance.alerte.isEmpty {
                Text(seance.alerte).font(.system(size: 12.5)).foregroundColor(Teinte.ambre)
                    .frame(maxWidth: .infinity, alignment: .leading).padding(.horizontal, 18).padding(.vertical, 9)
                    .background(Teinte.ambre.opacity(0.08))
            }
            if seance.etat == .repos { preparation } else { rendezVous }
            Divider().background(Teinte.bord)
            pied
        }
        .background(Teinte.fond)
        .foregroundColor(Teinte.texte)
        .frame(minWidth: 940, minHeight: 620)
        .task { await seance.verifierRelances() }
    }

    // ——— La barre ———

    private var barre: some View {
        HStack(spacing: 14) {
            Circle().fill(seance.etat == .ecoute ? Teinte.rouge : Teinte.doux.opacity(0.5)).frame(width: 9, height: 9)
            if let logo = Self.logo {
                Image(nsImage: logo).resizable().interpolation(.high).aspectRatio(contentMode: .fit).frame(height: 17).accessibilityLabel("Kratos")
            } else {
                Text("KRATOS").font(.system(size: 14, weight: .semibold)).kerning(3)
            }
            if seance.etat != .repos {
                Text(heureLisible(seance.duree)).font(.system(size: 15, design: .monospaced)).foregroundColor(Teinte.doux)
                if !seance.client.isEmpty { Text(seance.client).font(.system(size: 13)).foregroundColor(Teinte.doux) }
            }
            Spacer()
            if seance.etat == .ecoute {
                if seance.avecMicro { source("Micro", seance.niveaux[.micro] ?? 0) }
                if seance.avecMac { source("Son du Mac", seance.niveaux[.mac] ?? 0) }
            }
            bouton
        }
        .padding(.horizontal, 18).padding(.vertical, 12)
    }

    private func source(_ nom: String, _ niveau: Float) -> some View {
        HStack(spacing: 7) {
            Text(nom).font(.system(size: 11.5)).foregroundColor(Teinte.doux)
            Niveau(valeur: niveau, couleur: Teinte.vert)
        }
    }

    @ViewBuilder private var bouton: some View {
        switch seance.etat {
        case .repos, .finie:
            Button(seance.etat == .finie ? "Nouveau rendez-vous" : "Démarrer le rendez-vous") {
                if seance.etat == .finie { seance.etat = .repos } else { Task { await seance.demarrer() } }
            }
            .buttonStyle(Plein(couleur: Teinte.vert))
            .disabled(!seance.modelePresent)
        case .chargement:
            ProgressView().controlSize(.small)
        case .ecoute:
            Button("Terminer") { Task { await seance.terminer() } }.buttonStyle(Plein(couleur: Teinte.rouge))
        case .finale:
            ProgressView(value: seance.progression).frame(width: 140)
        }
    }

    // ——— Avant le rendez-vous ———

    private var preparation: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                Carte(titre: "Le rendez-vous") {
                    champ("Client", "Le nom de l'entreprise", $seance.client)
                    champ("Noms à reconnaître", "Personnes, logiciels, lieux, séparés par des virgules", $seance.noms)
                    HStack(spacing: 10) {
                        Button(seance.fiche.isEmpty ? "Coller la fiche d'audit" : "Fiche collée (\(seance.fiche.count) signes) · recoller") {
                            seance.fiche = NSPasteboard.general.string(forType: .string) ?? ""
                        }.buttonStyle(Contour())
                        if !seance.fiche.isEmpty { Button("Retirer") { seance.fiche = "" }.buttonStyle(Contour()) }
                        Text("Facultatif : les relances en tiennent compte.").font(.system(size: 11.5)).foregroundColor(Teinte.doux)
                    }
                }
                Carte(titre: "Ce que Kratos écoute") {
                    Toggle(isOn: $seance.avecMicro) { ligne("Le micro", "Notre voix en visio ; toute la salle quand le rendez-vous est sur place.") }
                    Toggle(isOn: $seance.avecMac) { ligne("Le son du Mac", "La voix du client en visio (Zoom, Meet, Teams). À décocher sur place.") }
                    if seance.avecMicro && seance.avecMac {
                        HStack(spacing: 10) {
                            champ("Au micro", "Omega", $seance.voixMicro)
                            champ("Dans le Mac", "Client", $seance.voixMac)
                        }
                        Text("Avec un casque, les deux voix restent bien séparées.").font(.system(size: 11.5)).foregroundColor(Teinte.doux)
                    }
                }
                Carte(titre: "Écoute automatique") {
                    Toggle(isOn: Binding(get: { veille.active }, set: { veille.regler(active: $0) })) {
                        ligne("Démarrer tout seul quand un Google Meet commence", "Kratos voit que le navigateur prend le micro sur un onglet Meet : il écoute, puis s'arrête à la fin de l'appel. Il n'apparaît pas dans l'appel : dites à votre interlocuteur que le rendez-vous est transcrit.")
                    }
                    Toggle(isOn: Binding(get: { veille.auDemarrage }, set: { veille.regler(auDemarrage: $0) })) {
                        ligne("Ouvrir Kratos à l'allumage du Mac", "Sans fenêtre, dans la barre des menus : Kratos veille sans qu'on y pense.")
                    }
                    if !veille.erreurDemarrage.isEmpty { etatLigne(false, "", veille.erreurDemarrage) }
                    etatLigne(veille.active && !veille.etat.contains("pas le droit"), veille.etat, veille.etat)
                    HStack(spacing: 10) {
                        Button("Demander les autorisations du Mac") { Task { await veille.demanderAutorisations() } }.buttonStyle(Contour())
                        Text(veille.autorisations.isEmpty ? "Le Mac les redemande à chaque nouvelle version de Kratos." : veille.autorisations)
                            .font(.system(size: 11.5)).foregroundColor(Teinte.doux).fixedSize(horizontal: false, vertical: true)
                    }
                }
                Carte(titre: "Avant de démarrer") {
                    Toggle(isOn: $seance.accord) { ligne("Il a accepté l'enregistrement", "Pour démarrer par le bouton. Demandé en début de rendez-vous : sans son accord, Kratos n'écoute pas, on note à la main.") }
                    etatLigne(seance.modelePresent, "Transcription : le modèle est sur ce Mac, rien ne sort.", "Transcription : le modèle manque dans le dossier de Kratos.")
                    switch seance.relancesPretes {
                    case .some(true): etatLigne(true, "Relances : Claude est connecté par l'abonnement.", "")
                    case .some(false): etatLigne(false, "", "Relances coupées : dans un terminal, tapez claude puis /login, une seule fois. La transcription marche sans.")
                    case .none: etatLigne(false, "", "Relances : vérification de Claude…")
                    }
                }
            }
            .toggleStyle(.checkbox)
            .padding(18)
            .frame(maxWidth: 720, alignment: .leading)
            .frame(maxWidth: .infinity)
        }
    }

    private func champ(_ titre: String, _ exemple: String, _ valeur: Binding<String>) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(titre).font(.system(size: 11.5)).foregroundColor(Teinte.doux)
            TextField(exemple, text: valeur).textFieldStyle(.plain).font(.system(size: 13))
                .padding(.horizontal, 10).padding(.vertical, 7)
                .background(Color.white.opacity(0.04))
                .overlay(RoundedRectangle(cornerRadius: 6).stroke(Teinte.bord, lineWidth: 1)).cornerRadius(6)
        }
    }

    private func ligne(_ titre: String, _ detail: String) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(titre).font(.system(size: 13))
            Text(detail).font(.system(size: 11.5)).foregroundColor(Teinte.doux)
        }
    }

    private func etatLigne(_ bon: Bool, _ oui: String, _ non: String) -> some View {
        HStack(alignment: .top, spacing: 8) {
            Circle().fill(bon ? Teinte.vert : Teinte.ambre).frame(width: 7, height: 7).padding(.top, 5)
            Text(bon ? oui : non).font(.system(size: 12.5)).foregroundColor(bon ? Teinte.texte : Teinte.ambre)
        }
    }

    // ——— Pendant et après ———

    private var rendezVous: some View {
        HStack(spacing: 0) {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    aCreuser
                    lesPoints
                    if !seance.chiffres.isEmpty {
                        Carte(titre: "Chiffres cités") {
                            ForEach(seance.chiffres, id: \.self) { Text("· \($0)").font(.system(size: 12.5)) }
                        }
                    }
                }.padding(18)
            }
            .frame(minWidth: 400, idealWidth: 460, maxWidth: 520)
            Divider().background(Teinte.bord)
            direct
        }
    }

    private var aCreuser: some View {
        let ouvertes = seance.relances.filter { $0.etat == .ouverte }
        return Carte(titre: "À creuser", note: ouvertes.isEmpty ? "" : "\(ouvertes.count) en attente") {
            if let r = ouvertes.first {
                VStack(alignment: .leading, spacing: 10) {
                    Text("« \(r.citation) »").font(.system(size: 13)).italic().foregroundColor(Teinte.doux)
                    Text(r.question).font(.system(size: 21, weight: .medium)).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 8) {
                        Button("Posée") { seance.marquer(r.id, .posee) }.buttonStyle(Plein(couleur: Teinte.vert))
                        Button("Passer") { seance.marquer(r.id, .passee) }.buttonStyle(Contour())
                        Spacer()
                        Text("dit à \(r.minute)").font(.system(size: 11.5)).foregroundColor(Teinte.doux)
                    }
                }
                ForEach(ouvertes.dropFirst()) { s in
                    Divider().background(Teinte.bord)
                    HStack(alignment: .top) {
                        Text(s.question).font(.system(size: 12.5)).foregroundColor(Teinte.doux)
                        Spacer()
                        Button("Passer") { seance.marquer(s.id, .passee) }.buttonStyle(.plain).font(.system(size: 11.5)).foregroundColor(Teinte.doux)
                    }
                }
            } else {
                Text(seance.etat == .ecoute ? "Rien à creuser pour l'instant : écoutez." : "Aucune relance en attente.")
                    .font(.system(size: 13)).foregroundColor(Teinte.doux)
            }
        }
    }

    private var lesPoints: some View {
        let connus = AXES.filter { seance.points[$0.cle] != nil }.count
        return Carte(titre: "Les douze points", note: "\(connus) sur 12") {
            LazyVGrid(columns: [GridItem(.adaptive(minimum: 96), spacing: 6)], alignment: .leading, spacing: 6) {
                ForEach(AXES, id: \.cle) { a in
                    let su = seance.points[a.cle] != nil
                    Text(a.court).font(.system(size: 11.5)).padding(.horizontal, 8).padding(.vertical, 4)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .foregroundColor(su ? Teinte.vert : Teinte.doux)
                        .background(su ? Teinte.vert.opacity(0.10) : Color.white.opacity(0.03))
                        .overlay(RoundedRectangle(cornerRadius: 6).stroke(su ? Teinte.vert.opacity(0.35) : Teinte.bord, lineWidth: 1)).cornerRadius(6)
                        .help(seance.points[a.cle] ?? "Pas encore entendu : \(a.quoi)")
                }
            }
            ForEach(AXES.filter { seance.points[$0.cle] != nil }, id: \.cle) { a in
                HStack(alignment: .top, spacing: 6) {
                    Text(a.court).font(.system(size: 11.5, weight: .semibold)).foregroundColor(Teinte.vert).frame(width: 78, alignment: .leading)
                    Text(seance.points[a.cle] ?? "").font(.system(size: 12.5)).fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }

    private var direct: some View {
        ScrollViewReader { defile in
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    Text(seance.etat == .finie ? "TRANSCRIPTION" : "EN DIRECT").font(.system(size: 10.5, weight: .semibold)).kerning(0.8).foregroundColor(Teinte.doux)
                    if seance.repliques.isEmpty {
                        Text(seance.etat == .chargement ? "Le modèle se charge, une dizaine de secondes…" : "La transcription s'écrit ici dès que quelqu'un parle.")
                            .font(.system(size: 13)).foregroundColor(Teinte.doux)
                    }
                    ForEach(seance.repliques) { r in
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(spacing: 8) {
                                Text(seance.nom(r.piste)).font(.system(size: 11.5, weight: .semibold)).foregroundColor(r.piste == .mac ? Teinte.ambre : Teinte.vert)
                                Text(heureLisible(r.t)).font(.system(size: 11, design: .monospaced)).foregroundColor(Teinte.doux)
                            }
                            Text(r.texte).font(.system(size: 13.5)).lineSpacing(3).textSelection(.enabled).fixedSize(horizontal: false, vertical: true)
                        }.id(r.id)
                    }
                    Color.clear.frame(height: 1).id("bas")
                }
                .padding(18).frame(maxWidth: .infinity, alignment: .leading)
            }
            .onChange(of: seance.repliques) { _ in
                if seance.etat == .ecoute { withAnimation(.easeOut(duration: 0.2)) { defile.scrollTo("bas", anchor: .bottom) } }
            }
        }
    }

    // ——— Le pied ———

    private var pied: some View {
        HStack(spacing: 12) {
            Text(seance.info).font(.system(size: 11.5)).foregroundColor(Teinte.doux)
            if !seance.analyseInfo.isEmpty { Text("· \(seance.analyseInfo)").font(.system(size: 11.5)).foregroundColor(Teinte.doux).lineLimit(1) }
            Spacer()
            if seance.etat == .finie {
                Button("Copier la transcription") {
                    NSPasteboard.general.clearContents()
                    NSPasteboard.general.setString(seance.texteDe(seance.repliques), forType: .string)
                }.buttonStyle(Contour())
            }
            if let d = seance.dossierSeance, seance.etat != .repos {
                Button("Ouvrir le dossier") { NSWorkspace.shared.open(d) }.buttonStyle(Contour())
            }
        }
        .padding(.horizontal, 18).padding(.vertical, 9)
    }
}

struct Plein: ButtonStyle {
    var couleur: Color
    @Environment(\.isEnabled) private var actif
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.font(.system(size: 12.5, weight: .semibold)).foregroundColor(.black)
            .padding(.horizontal, 12).padding(.vertical, 6)
            .background(couleur.opacity(!actif ? 0.35 : configuration.isPressed ? 0.75 : 1)).cornerRadius(6)
    }
}

struct Contour: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.font(.system(size: 12.5)).foregroundColor(Teinte.texte)
            .padding(.horizontal, 12).padding(.vertical, 6)
            .background(Color.white.opacity(configuration.isPressed ? 0.10 : 0.04))
            .overlay(RoundedRectangle(cornerRadius: 6).stroke(Teinte.bord, lineWidth: 1)).cornerRadius(6)
    }
}
