// Kratos V1 : les deux sources de son. Le micro (notre voix, ou la salle) et le son du Mac (la voix du client en visio).
// Même principe que Fathom sans robot : deux captures séparées, donc deux pistes, donc « nous » et « eux » sans deviner.
// Un casque branché ou retiré pendant le rendez-vous change le micro et la sortie du Mac : les deux captures se rebranchent seules.
import AVFoundation
import AudioToolbox
import CoreAudio
import Foundation

/// Le micro par défaut du Mac. Demande l'autorisation « Micro » au premier démarrage.
final class Micro {
    private let moteur = AVAudioEngine()
    private let vers16k = Vers16k()
    private var branche = false
    private var recevoir: (([Float]) -> Void)?
    private var observateur: NSObjectProtocol?

    static func autorise() async -> Bool {
        switch AVCaptureDevice.authorizationStatus(for: .audio) {
        case .authorized: return true
        case .notDetermined: return await AVCaptureDevice.requestAccess(for: .audio)
        default: return false
        }
    }

    func demarrer(recevoir: @escaping ([Float]) -> Void) throws {
        self.recevoir = recevoir
        try brancher()
        // Quand le micro change (casque branché, AirPods qui se connectent), le moteur s'arrête et le signale.
        observateur = NotificationCenter.default.addObserver(forName: .AVAudioEngineConfigurationChange, object: moteur, queue: .main) { [weak self] _ in
            self?.rebrancher(essais: 3)
        }
    }

    private func brancher() throws {
        guard let recevoir else { return }
        let entree = moteur.inputNode
        let format = entree.outputFormat(forBus: 0)
        guard format.sampleRate > 0, format.channelCount > 0 else { throw Erreur("Aucun micro disponible.") }
        // Sans format imposé, la prise suit celui du micro : un format qui ne lui correspond plus ferait planter l'app.
        entree.installTap(onBus: 0, bufferSize: 4096, format: nil) { [vers16k] tampon, _ in
            recevoir(vers16k.convertir(tampon))
        }
        branche = true
        moteur.prepare()
        try moteur.start()
        journal("micro : démarré (\(Int(format.sampleRate)) Hz, \(format.channelCount) canal)")
    }

    private func debrancher() {
        if branche { moteur.inputNode.removeTap(onBus: 0) }
        moteur.stop()
        branche = false
    }

    private func rebrancher(essais: Int) {
        guard recevoir != nil else { return }
        debrancher()
        do {
            try brancher()
        } catch {
            journal("micro : reprise impossible (\(error.localizedDescription)), essais restants : \(essais - 1)")
            guard essais > 1 else { return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) { [weak self] in self?.rebrancher(essais: essais - 1) }
        }
    }

    func arreter() {
        if let observateur { NotificationCenter.default.removeObserver(observateur) }
        observateur = nil
        recevoir = nil
        debrancher()
    }
}

/// Tout ce que le Mac joue (Zoom, Meet, Teams, un navigateur), capté par une « prise » Core Audio (macOS 14.4 et plus).
/// Le Mac demande l'autorisation « Enregistrement de l'audio du système » au premier démarrage ; sans elle, la piste reste muette.
final class SonDuMac {
    private var prise = AudioObjectID(kAudioObjectUnknown)
    private var agregat = AudioObjectID(kAudioObjectUnknown)
    private var proc: AudioDeviceIOProcID?
    /// Les tampons de son arrivent sur cette file.
    private let file = DispatchQueue(label: "fr.omegaai.kratos.sondumac")
    /// Brancher et débrancher se font sur celle-ci, jamais sur la file des tampons : arrêter l'appareil attend la fin du tampon en cours.
    private let controle = DispatchQueue(label: "fr.omegaai.kratos.sondumac.controle")
    private let vers16k = Vers16k()
    private var recevoir: (([Float]) -> Void)?
    private var ecoute: AudioObjectPropertyListenerBlock?
    private var changements = 0

    private static var adresseSortie: AudioObjectPropertyAddress {
        AudioObjectPropertyAddress(mSelector: kAudioHardwarePropertyDefaultOutputDevice, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
    }

    func demarrer(recevoir: @escaping ([Float]) -> Void) throws {
        try controle.sync {
            self.recevoir = recevoir
            try brancher()
        }
        // La sortie change (casque branché ou retiré) : l'appareil agrégé est calé sur l'ancienne, il faut refaire la prise.
        var adresse = Self.adresseSortie
        let bloc: AudioObjectPropertyListenerBlock = { [weak self] _, _ in self?.sortieChangee() }
        if AudioObjectAddPropertyListenerBlock(AudioObjectID(kAudioObjectSystemObject), &adresse, controle, bloc) == noErr { ecoute = bloc }
    }

    func arreter() {
        if let ecoute {
            var adresse = Self.adresseSortie
            AudioObjectRemovePropertyListenerBlock(AudioObjectID(kAudioObjectSystemObject), &adresse, controle, ecoute)
        }
        ecoute = nil
        controle.sync {
            recevoir = nil
            changements += 1
            debrancher()
        }
    }

    /// Sur la file de contrôle. Le Mac prévient plusieurs fois de suite : on attend qu'il se pose, puis on refait la prise une fois.
    private func sortieChangee() {
        changements += 1
        let numero = changements
        controle.asyncAfter(deadline: .now() + 0.8) { [weak self] in
            guard let self, numero == self.changements, self.recevoir != nil else { return }
            journal("son du Mac : la sortie audio a changé, la prise est refaite")
            self.debrancher()
            do { try self.brancher() } catch { journal("son du Mac : reprise impossible (\(error.localizedDescription))") }
        }
    }

    /// Sur la file de contrôle.
    private func brancher() throws {
        guard let recevoir else { return }
        // 1. La prise : tout le son du système, en stéréo, sans rien couper à l'écoute.
        let description = CATapDescription(stereoGlobalTapButExcludeProcesses: [])
        description.uuid = UUID()
        description.name = "Kratos"
        description.isPrivate = true
        description.muteBehavior = .unmuted
        var statut = AudioHardwareCreateProcessTap(description, &prise)
        guard statut == noErr, prise != kAudioObjectUnknown else { throw Erreur("Le son du Mac n'a pas pu être capté (prise refusée, code \(statut)).") }

        // 2. Son format.
        var format = AudioStreamBasicDescription()
        var taille = UInt32(MemoryLayout<AudioStreamBasicDescription>.size)
        var adresse = AudioObjectPropertyAddress(mSelector: kAudioTapPropertyFormat, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        statut = AudioObjectGetPropertyData(prise, &adresse, 0, nil, &taille, &format)
        guard statut == noErr, let formatAudio = AVAudioFormat(streamDescription: &format) else {
            debrancher()
            throw Erreur("Le son du Mac n'a pas de format lisible (code \(statut)).")
        }

        // 3. Un appareil agrégé privé qui lit la prise, calé sur la sortie par défaut.
        let sortie: String
        do { sortie = try Self.sortieParDefaut() } catch {
            debrancher()
            throw error
        }
        let reglages: [String: Any] = [
            kAudioAggregateDeviceNameKey: "Kratos",
            kAudioAggregateDeviceUIDKey: UUID().uuidString,
            kAudioAggregateDeviceMainSubDeviceKey: sortie,
            kAudioAggregateDeviceIsPrivateKey: true,
            kAudioAggregateDeviceIsStackedKey: false,
            kAudioAggregateDeviceTapAutoStartKey: true,
            kAudioAggregateDeviceSubDeviceListKey: [[kAudioSubDeviceUIDKey: sortie]],
            kAudioAggregateDeviceTapListKey: [[kAudioSubTapDriftCompensationKey: true, kAudioSubTapUIDKey: description.uuid.uuidString]],
        ]
        statut = AudioHardwareCreateAggregateDevice(reglages as CFDictionary, &agregat)
        guard statut == noErr else {
            debrancher()
            throw Erreur("Le son du Mac n'a pas pu être lu (appareil refusé, code \(statut)).")
        }

        // 4. La lecture : chaque tampon est ramené à 16 kHz mono et rendu. La prise occupe les derniers tampons de la liste :
        //    une sortie qui a aussi des entrées (un casque USB avec micro) place les siennes devant.
        let attendus = formatAudio.isInterleaved ? 1 : Int(formatAudio.channelCount)
        statut = AudioDeviceCreateIOProcIDWithBlock(&proc, agregat, file) { [vers16k] _, entree, _, _, _ in
            func rendre(_ liste: UnsafePointer<AudioBufferList>) {
                guard let tampon = AVAudioPCMBuffer(pcmFormat: formatAudio, bufferListNoCopy: liste, deallocator: nil) else { return }
                recevoir(vers16k.convertir(tampon))
            }
            let recus = UnsafeMutableAudioBufferListPointer(UnsafeMutablePointer(mutating: entree))
            if recus.count <= attendus {
                rendre(entree)
            } else {
                let derniers = AudioBufferList.allocate(maximumBuffers: attendus)
                for i in 0..<attendus { derniers[i] = recus[recus.count - attendus + i] }
                rendre(derniers.unsafePointer)
                free(derniers.unsafeMutablePointer)
            }
        }
        guard statut == noErr, let proc else {
            debrancher()
            throw Erreur("Le son du Mac n'a pas pu être écouté (code \(statut)).")
        }
        statut = AudioDeviceStart(agregat, proc)
        guard statut == noErr else {
            debrancher()
            throw Erreur("Le son du Mac n'a pas démarré (code \(statut)).")
        }
        journal("son du Mac : démarré (\(Int(format.mSampleRate)) Hz, \(format.mChannelsPerFrame) canaux)")
    }

    /// Sur la file de contrôle.
    private func debrancher() {
        if agregat != kAudioObjectUnknown {
            if let proc {
                AudioDeviceStop(agregat, proc)
                AudioDeviceDestroyIOProcID(agregat, proc)
            }
            AudioHardwareDestroyAggregateDevice(agregat)
        }
        if prise != kAudioObjectUnknown { AudioHardwareDestroyProcessTap(prise) }
        proc = nil
        agregat = AudioObjectID(kAudioObjectUnknown)
        prise = AudioObjectID(kAudioObjectUnknown)
    }

    /// L'identifiant de la sortie audio par défaut (haut-parleurs, casque).
    private static func sortieParDefaut() throws -> String {
        var appareil = AudioDeviceID(kAudioObjectUnknown)
        var taille = UInt32(MemoryLayout<AudioDeviceID>.size)
        var adresse = adresseSortie
        var statut = AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &adresse, 0, nil, &taille, &appareil)
        guard statut == noErr, appareil != kAudioObjectUnknown else { throw Erreur("Aucune sortie audio sur ce Mac (code \(statut)).") }
        var uid: Unmanaged<CFString>?
        taille = UInt32(MemoryLayout<Unmanaged<CFString>?>.size)
        adresse.mSelector = kAudioDevicePropertyDeviceUID
        statut = AudioObjectGetPropertyData(appareil, &adresse, 0, nil, &taille, &uid)
        guard statut == noErr, let uid else { throw Erreur("La sortie audio n'a pas d'identifiant (code \(statut)).") }
        return uid.takeRetainedValue() as String
    }
}
