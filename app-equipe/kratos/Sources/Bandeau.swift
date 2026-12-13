// Kratos V1 : le bandeau. Quand Kratos a démarré tout seul sur un Google Meet, une petite carte flotte en haut à droite
// de l'écran, par-dessus l'appel, sans prendre le clavier. Elle dit que Kratos écoute, montre la relance du moment,
// et permet de terminer, d'ouvrir la fenêtre ou de tout effacer si l'interlocuteur refuse l'enregistrement.
import AppKit
import SwiftUI

struct Bandeau: View {
    @EnvironmentObject var seance: Seance
    var ouvrir: () -> Void = {}
    var fermer: () -> Void = {}
    var taille: (CGSize) -> Void = { _ in }
    @State private var effacer = false

    static let largeur: CGFloat = 340

    var body: some View {
        VStack(alignment: .leading, spacing: 9) {
            HStack(spacing: 8) {
                Circle().fill(seance.etat == .ecoute ? Teinte.rouge : Teinte.doux.opacity(0.5)).frame(width: 8, height: 8)
                Text(titre).font(.system(size: 13, weight: .semibold))
                Spacer()
                if seance.etat == .ecoute || seance.etat == .finale {
                    Text(heureLisible(seance.duree)).font(.system(size: 12.5, design: .monospaced)).foregroundColor(Teinte.doux)
                }
            }
            if !seance.client.isEmpty, seance.etat != .repos {
                Text(seance.client).font(.system(size: 12)).foregroundColor(Teinte.doux).lineLimit(1)
            }
            corps
            boutons
        }
        .padding(13)
        .frame(width: Self.largeur, alignment: .leading)
        .fixedSize(horizontal: false, vertical: true)
        .foregroundColor(Teinte.texte)
        .background(Teinte.carte)
        .overlay(RoundedRectangle(cornerRadius: 12).stroke(Teinte.bord, lineWidth: 1))
        .cornerRadius(12)
        .background(GeometryReader { g in
            Color.clear.onAppear { taille(g.size) }.onChange(of: g.size) { taille($0) }
        })
        .onChange(of: seance.etat) { _ in effacer = false }
        .preferredColorScheme(.dark)
    }

    private var titre: String {
        switch seance.etat {
        case .chargement: return "Kratos démarre…"
        case .ecoute: return "Kratos écoute"
        case .finale: return "Kratos relit l'enregistrement…"
        case .finie: return "Transcription prête"
        case .repos: return "Kratos"
        }
    }

    @ViewBuilder private var corps: some View {
        switch seance.etat {
        case .chargement:
            note("Le modèle se charge, l'écoute a déjà commencé.")
        case .ecoute:
            if let r = seance.relances.first(where: { $0.etat == .ouverte }) {
                Text(r.question).font(.system(size: 14.5, weight: .medium)).fixedSize(horizontal: false, vertical: true)
                HStack(spacing: 8) {
                    Button("Posée") { seance.marquer(r.id, .posee) }.buttonStyle(Plein(couleur: Teinte.vert))
                    Button("Passer") { seance.marquer(r.id, .passee) }.buttonStyle(Contour())
                    Spacer()
                    Text("dit à \(r.minute)").font(.system(size: 11)).foregroundColor(Teinte.doux)
                }
            } else if !seance.alerte.isEmpty {
                Text(seance.alerte).font(.system(size: 11.5)).foregroundColor(Teinte.ambre).fixedSize(horizontal: false, vertical: true)
            } else if seance.duree < 120 {
                note("Kratos n'apparaît pas dans l'appel : dites à votre interlocuteur que le rendez-vous est transcrit.")
            } else {
                note("Rien à creuser pour l'instant : écoutez.")
            }
        case .finale:
            ProgressView(value: seance.progression)
            note(seance.info)
        case .finie:
            note(seance.info)
        case .repos:
            if !seance.alerte.isEmpty {
                Text(seance.alerte).font(.system(size: 11.5)).foregroundColor(Teinte.ambre).fixedSize(horizontal: false, vertical: true)
            } else {
                note(seance.info)
            }
        }
    }

    @ViewBuilder private var boutons: some View {
        switch seance.etat {
        case .ecoute where effacer:
            note("Tout effacer ? Rien ne sera gardé de ce rendez-vous, ni le son ni le texte.")
            HStack(spacing: 8) {
                Button("Effacer") { Task { await seance.refuser() } }.buttonStyle(Plein(couleur: Teinte.rouge))
                Button("Annuler") { effacer = false }.buttonStyle(Contour())
            }
        case .ecoute:
            HStack(spacing: 8) {
                Button("Ouvrir") { ouvrir() }.buttonStyle(Contour())
                Button("Terminer") { Task { await seance.terminer() } }.buttonStyle(Contour())
                Spacer()
                Button("Il refuse") { effacer = true }.buttonStyle(Contour())
            }
        case .finie:
            HStack(spacing: 8) {
                Button("Ouvrir la transcription") { ouvrir() }.buttonStyle(Plein(couleur: Teinte.vert))
                Button("Fermer") { fermer() }.buttonStyle(Contour())
            }
        case .repos:
            Button("Fermer") { fermer() }.buttonStyle(Contour())
        case .chargement, .finale:
            EmptyView()
        }
    }

    private func note(_ texte: String) -> some View {
        Text(texte).font(.system(size: 11.5)).foregroundColor(Teinte.doux).fixedSize(horizontal: false, vertical: true)
    }
}

/// Un clic sur le bandeau agit tout de suite, même quand Kratos n'est pas l'app active.
private final class PremierClic<Contenu: View>: NSHostingView<Contenu> {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
}

@MainActor
final class BandeauFlottant {
    private var panneau: NSPanel?
    var visible: Bool { panneau?.isVisible == true }

    func montrer(_ seance: Seance, ouvrir: @escaping () -> Void) {
        if panneau == nil {
            let p = NSPanel(contentRect: NSRect(x: 0, y: 0, width: Bandeau.largeur, height: 120),
                            styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
            p.level = .floating
            p.isFloatingPanel = true
            p.hidesOnDeactivate = false
            p.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
            p.isOpaque = false
            p.backgroundColor = .clear
            p.hasShadow = true
            p.isMovableByWindowBackground = true
            p.appearance = NSAppearance(named: .darkAqua)
            let vue = Bandeau(ouvrir: ouvrir, fermer: { [weak self] in self?.cacher() }, taille: { [weak self] t in self?.ajuster(t) })
                .environmentObject(seance)
            p.contentView = PremierClic(rootView: vue)
            // En haut à droite de l'écran, sous la barre des menus.
            if let ecran = NSScreen.main?.visibleFrame {
                p.setFrameTopLeftPoint(NSPoint(x: ecran.maxX - Bandeau.largeur - 16, y: ecran.maxY - 12))
            }
            panneau = p
        }
        panneau?.orderFrontRegardless()
    }

    func cacher() {
        panneau?.orderOut(nil)
    }

    /// Le bandeau prend la hauteur de ce qu'il montre, sans bouger son coin haut gauche.
    private func ajuster(_ t: CGSize) {
        guard let p = panneau, t.width > 1, t.height > 1 else { return }
        let cadre = p.frame
        guard abs(cadre.height - t.height) > 0.5 || abs(cadre.width - t.width) > 0.5 else { return }
        p.setFrame(NSRect(x: cadre.minX, y: cadre.maxY - t.height, width: t.width, height: t.height), display: true)
    }
}
