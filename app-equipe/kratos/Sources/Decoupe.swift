// Kratos V1 : le son en 16 kHz mono, découpé en prises de parole, et gardé sur disque pour la passe finale.
import AVFoundation
import Foundation

enum Piste: String, CaseIterable {
    case micro, mac
}

/// Une prise de parole : ses échantillons (16 kHz mono) et sa place dans le rendez-vous, en secondes.
struct Segment {
    let piste: Piste
    let debut: Double
    let fin: Double
    let echantillons: [Float]
}

/// Ramène n'importe quel tampon audio à du 16 kHz mono, le format que lit Whisper.
final class Vers16k {
    private var convertisseur: AVAudioConverter?
    private var formatEntree: AVAudioFormat?
    private let sortie = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: Double(Reglages.frequence), channels: 1, interleaved: false)!

    func convertir(_ tampon: AVAudioPCMBuffer) -> [Float] {
        guard tampon.frameLength > 0 else { return [] }
        if formatEntree == nil || !(formatEntree!.isEqual(tampon.format)) {
            formatEntree = tampon.format
            convertisseur = AVAudioConverter(from: tampon.format, to: sortie)
            convertisseur?.downmix = tampon.format.channelCount > 1
        }
        guard let c = convertisseur else { return [] }
        let capacite = AVAudioFrameCount(Double(tampon.frameLength) * sortie.sampleRate / tampon.format.sampleRate) + 256
        guard let rendu = AVAudioPCMBuffer(pcmFormat: sortie, frameCapacity: capacite) else { return [] }
        var fourni = false
        var erreur: NSError?
        let statut = c.convert(to: rendu, error: &erreur) { _, etat in
            if fourni {
                etat.pointee = .noDataNow
                return nil
            }
            fourni = true
            etat.pointee = .haveData
            return tampon
        }
        guard statut != .error, let p = rendu.floatChannelData, rendu.frameLength > 0 else { return [] }
        return Array(UnsafeBufferPointer(start: p[0], count: Int(rendu.frameLength)))
    }
}

/// Un fichier WAV 16 kHz mono 16 bits pour des échantillons.
func wav(_ e: [Float]) -> Data {
    var d = Data(capacity: 44 + e.count * 2)
    func u32(_ v: UInt32) { withUnsafeBytes(of: v.littleEndian) { d.append(contentsOf: $0) } }
    func u16(_ v: UInt16) { withUnsafeBytes(of: v.littleEndian) { d.append(contentsOf: $0) } }
    let f = UInt32(Reglages.frequence)
    d.append(Data("RIFF".utf8)); u32(UInt32(36 + e.count * 2)); d.append(Data("WAVE".utf8))
    d.append(Data("fmt ".utf8)); u32(16); u16(1); u16(1); u32(f); u32(f * 2); u16(2); u16(16)
    d.append(Data("data".utf8)); u32(UInt32(e.count * 2))
    d.append(pcm16(e))
    return d
}

private func pcm16(_ e: [Float]) -> Data {
    var pcm = [Int16](repeating: 0, count: e.count)
    for i in 0..<e.count { pcm[i] = Int16(max(-1, min(1, e[i])) * 32767) }
    return pcm.withUnsafeBufferPointer { Data(buffer: $0) }
}

/// Écrit une piste sur disque au fil de l'eau, puis relit une zone pour la passe finale.
final class EcritureWav {
    let url: URL
    private let h: FileHandle
    private(set) var echantillons = 0

    init(_ url: URL) throws {
        self.url = url
        FileManager.default.createFile(atPath: url.path, contents: wav([]))
        h = try FileHandle(forUpdating: url)
        h.seekToEndOfFile()
    }

    func ajouter(_ e: [Float]) {
        guard !e.isEmpty else { return }
        h.write(pcm16(e))
        echantillons += e.count
    }

    func fermer() {
        let n = UInt32(echantillons * 2)
        h.seek(toFileOffset: 4)
        withUnsafeBytes(of: (36 + n).littleEndian) { h.write(Data($0)) }
        h.seek(toFileOffset: 40)
        withUnsafeBytes(of: n.littleEndian) { h.write(Data($0)) }
        try? h.close()
    }

    /// Les échantillons de `de` à `a` (indices) d'une piste déjà écrite.
    static func lire(_ url: URL, de: Int, a: Int) -> [Float] {
        guard a > de, let h = try? FileHandle(forReadingFrom: url) else { return [] }
        defer { try? h.close() }
        h.seek(toFileOffset: UInt64(44 + de * 2))
        let d = h.readData(ofLength: (a - de) * 2)
        return d.withUnsafeBytes { brut in
            brut.bindMemory(to: Int16.self).map { Float(Int16(littleEndian: $0)) / 32768 }
        }
    }
}

/// Repère les prises de parole d'une piste par l'énergie du son : une prise se ferme sur une pause ou au bout de 12 s.
/// N'est appelée que depuis la file de travail du pipeline.
final class Decoupe {
    private let piste: Piste
    private let surSegment: (Segment) -> Void
    private let trame = 480 // 30 ms
    private var reste: [Float] = []
    private var position = 0 // échantillons déjà passés en trames
    private var avant: [Float] = [] // les 300 ms qui précèdent, pour ne pas couper l'attaque du premier mot
    private var enCours: [Float] = []
    private var debutEnCours = 0
    private var parle = false
    private var voixDeSuite = 0
    private var silencesDeSuite = 0
    private var tramesDeVoix = 0
    private var bruit: Float = 0.002
    /// Les zones de parole (indices d'échantillons), dans l'ordre : la passe finale les regroupe.
    private(set) var zones: [(Int, Int)] = []
    /// Le niveau du moment, de 0 à 1, pour l'aiguille de la fenêtre.
    private(set) var niveau: Float = 0

    private let pauseFin = 23 // 0,7 s de silence ferme la prise
    private let dureeSouple = 12 * Reglages.frequence // passé 12 s, la moindre respiration ferme la prise
    private let dureeDure = 15 * Reglages.frequence

    init(piste: Piste, surSegment: @escaping (Segment) -> Void) {
        self.piste = piste
        self.surSegment = surSegment
    }

    func ajouter(_ e: [Float]) {
        reste.append(contentsOf: e)
        var i = 0
        while reste.count - i >= trame {
            traiter(Array(reste[i..<(i + trame)]))
            i += trame
        }
        if i > 0 { reste.removeFirst(i) }
    }

    /// Ferme la prise en cours à la fin du rendez-vous.
    func vider() {
        if parle { fermer() }
    }

    private func traiter(_ t: [Float]) {
        var somme: Float = 0
        for x in t { somme += x * x }
        let rms = (somme / Float(t.count)).squareRoot()
        niveau = min(1, rms * 12)
        let seuil = max(0.006, bruit * 3.5)
        let voix = rms > seuil
        if !voix { bruit = 0.97 * bruit + 0.03 * rms }

        if !parle {
            voixDeSuite = voix ? voixDeSuite + 1 : 0
            avant.append(contentsOf: t)
            if avant.count > trame * 10 { avant.removeFirst(avant.count - trame * 10) }
            if voixDeSuite >= 3 {
                parle = true
                enCours = avant
                debutEnCours = position + trame - avant.count
                avant = []
                tramesDeVoix = voixDeSuite
                silencesDeSuite = 0
                voixDeSuite = 0
            }
        } else {
            enCours.append(contentsOf: t)
            if voix {
                silencesDeSuite = 0
                tramesDeVoix += 1
            } else {
                silencesDeSuite += 1
            }
            let assezLong = enCours.count >= Reglages.frequence * 6 / 10
            if (silencesDeSuite >= pauseFin && assezLong)
                || (enCours.count >= dureeSouple && silencesDeSuite >= 6)
                || enCours.count >= dureeDure {
                fermer()
            }
        }
        position += trame
    }

    private func fermer() {
        defer {
            parle = false
            enCours = []
            tramesDeVoix = 0
            silencesDeSuite = 0
        }
        // Moins d'un quart de seconde de voix : un bruit, pas une parole.
        guard tramesDeVoix >= 8 else { return }
        let f = Double(Reglages.frequence)
        zones.append((debutEnCours, debutEnCours + enCours.count))
        surSegment(Segment(piste: piste, debut: Double(max(0, debutEnCours)) / f, fin: Double(debutEnCours + enCours.count) / f, echantillons: enCours))
    }
}

/// Regroupe des zones de parole voisines en blocs de 28 s au plus : Whisper lit mieux une longue phrase d'un seul tenant.
func regrouper(_ zones: [(Int, Int)]) -> [(Int, Int)] {
    let max = 28 * Reglages.frequence, trou = 3 * Reglages.frequence
    var blocs: [(Int, Int)] = []
    for z in zones {
        if let d = blocs.last, z.1 - d.0 <= max, z.0 - d.1 <= trou {
            blocs[blocs.count - 1] = (d.0, z.1)
        } else {
            blocs.append((Swift.max(0, z.0), z.1))
        }
    }
    return blocs
}

/// Le pipeline du son : reçoit le 16 kHz de chaque piste, l'écrit sur disque et le découpe. Tout passe par une seule file.
final class Pipeline: @unchecked Sendable {
    private let file = DispatchQueue(label: "fr.omegaai.kratos.son")
    private var decoupes: [Piste: Decoupe] = [:]
    private var ecritures: [Piste: EcritureWav] = [:]
    private var debut = Date()
    private var tempsReel = true

    /// Ouvre les pistes dans le dossier de la séance. `tempsReel` : garder la piste calée sur l'horloge (vrai en capture).
    func ouvrir(_ pistes: [Piste], dans dossier: URL, tempsReel: Bool, surSegment: @escaping (Segment) -> Void) throws {
        var d: [Piste: Decoupe] = [:], e: [Piste: EcritureWav] = [:]
        for p in pistes {
            d[p] = Decoupe(piste: p, surSegment: surSegment)
            e[p] = try EcritureWav(dossier.appendingPathComponent("\(p.rawValue).wav"))
        }
        file.sync {
            decoupes = d
            ecritures = e
            debut = Date()
            self.tempsReel = tempsReel
        }
    }

    func ajouter(_ piste: Piste, _ e: [Float]) {
        guard !e.isEmpty else { return }
        file.async {
            guard let d = self.decoupes[piste], let w = self.ecritures[piste] else { return }
            if self.tempsReel {
                // Si la source s'est tue un moment (aucun tampon), on comble par du silence pour rester à l'heure.
                let attendu = Int(Date().timeIntervalSince(self.debut) * Double(Reglages.frequence))
                let manque = attendu - w.echantillons - e.count
                if manque > Reglages.frequence / 2 {
                    let silence = [Float](repeating: 0, count: manque)
                    w.ajouter(silence)
                    d.ajouter(silence)
                }
            }
            w.ajouter(e)
            d.ajouter(e)
        }
    }

    func niveaux() -> [Piste: Float] {
        file.sync { decoupes.mapValues { $0.niveau } }
    }

    /// Ferme les prises en cours et les fichiers ; rend, par piste, le fichier et ses zones de parole.
    func fermer() async -> [Piste: (url: URL, zones: [(Int, Int)])] {
        await withCheckedContinuation { suite in
            file.async {
                var rendu: [Piste: (url: URL, zones: [(Int, Int)])] = [:]
                for (p, d) in self.decoupes {
                    d.vider()
                    if let w = self.ecritures[p] {
                        w.fermer()
                        rendu[p] = (w.url, d.zones)
                    }
                }
                self.decoupes = [:]
                self.ecritures = [:]
                suite.resume(returning: rendu)
            }
        }
    }
}
