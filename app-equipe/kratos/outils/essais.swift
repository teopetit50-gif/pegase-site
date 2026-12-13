// Essais des outils de Kratos (Sources/Outils.swift) : le retrait de l'écho, puis la lecture d'un onglet Google Meet.
// Lancés par : zsh construire.sh --essais
import Foundation
let joue = "Bonjour, ceci est un essai de Kratos. Nos clients nous paient à 70 jours en moyenne."
let cas: [(String, String, String?)] = [
    ("écho pur", "Nos clients nous paient à 70 jours en moyenne.", nil),
    ("parole puis écho", "Test 1 2 3 4. Bonjour, ceci est un essai de Kratos. Nos clients nous paient à 70 jours en moyenne.", "Test 1 2 3 4."),
    ("écho puis reprise voulue", "Nos clients nous paient à 70 jours en moyenne. 70 jours en moyenne ?", "70 jours en moyenne ?"),
    ("écho mal transcrit", "Nos clients nous payent à 70 jours en moyenne", nil),
    ("parole sans écho", "D'accord, et qui s'occupe des relances ?", "D'accord, et qui s'occupe des relances ?"),
    ("deux mots communs seulement", "Vous dites 70 jours ?", "Vous dites 70 jours ?"),
]
var rates = 0
for (nom, texte, attendu) in cas {
    let rendu = sansEcho(texte, joue: joue)
    let bon = rendu == attendu
    if !bon { rates += 1 }
    print(bon ? "ok   " : "RATÉ ", nom, "→", rendu ?? "(retirée)")
}

let adresses: [(String, String?)] = [
    ("https://meet.google.com/abc-defg-hij", "abc-defg-hij"),
    ("https://meet.google.com/abc-defg-hij?authuser=0&hs=179", "abc-defg-hij"),
    ("https://meet.google.com/landing", nil),
    ("https://meet.google.com/new", nil),
    ("https://meet.google.com/", nil),
    ("https://calendar.google.com/abc-defg-hij", nil),
    ("https://meet.google.com/ABC-defg-hij", nil),
]
for (adresse, attendu) in adresses {
    let rendu = codeMeet(adresse)
    let bon = rendu == attendu
    if !bon { rates += 1 }
    print(bon ? "ok   " : "RATÉ ", "salle", adresse, "→", rendu ?? "(pas une salle)")
}
let titres: [(String, String)] = [
    ("Meet – R1 Sodimat", "R1 Sodimat"),
    ("Meet - abc-defg-hij", ""),
    ("Meet : abc-defg-hij", ""),
    ("(2) Meet – Point Omega", "Point Omega"),
    ("R1 Sodimat – Google Meet", "R1 Sodimat"),
    ("Meeting Sodimat", "Meeting Sodimat"),
    ("Meet", ""),
    ("", ""),
]
for (titre, attendu) in titres {
    let rendu = nomDuMeet(titre, code: "abc-defg-hij")
    let bon = rendu == attendu
    if !bon { rates += 1 }
    print(bon ? "ok   " : "RATÉ ", "titre « \(titre) » → « \(rendu) »")
}
exit(rates == 0 ? 0 : 1)
