// Recette de la refonte efferd (12/12/2026) : une page de la recette capturée dans WebKit, le moteur de l'app Mac
// (WKWebView, hors écran), avec quelques styles calculés : thème, police Geist chargée, largeur de la barre, fond et
// rayon du panneau, débordement. Un fichier JS facultatif est évalué en plus et son résultat imprimé.
//   ./capture-webkit <url> <largeur> <hauteur> <sombre|clair> <sortie.png> [sonde.js]
// Compilation (même masque que mac/construire.sh, pour le module en double des outils d'Apple) :
//   swiftc -O -swift-version 5 -target "$(uname -m)-apple-macos12.0" [-vfsoverlay masque.yaml] \
//     capture-webkit.swift -o capture-webkit -framework AppKit -framework WebKit
import AppKit
import WebKit
let a = CommandLine.arguments
let url = URL(string: a[1])!, L = CGFloat(Double(a[2])!), H = CGFloat(Double(a[3])!), theme = a[4], sortie = a[5]
class D: NSObject, WKNavigationDelegate {
  var etape = 0
  func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
    etape += 1
    if etape == 1 {
      w.evaluateJavaScript("localStorage.setItem('espace2.theme', '\(theme)'); location.reload(); 1") { _, _ in }
      return
    }
    DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) {
      let js = """
      JSON.stringify({ theme: document.documentElement.dataset.v2Theme, geist: document.fonts.check('14px Geist'),
        police: getComputedStyle(document.body).fontFamily.slice(0, 40),
        barre: Math.round(document.querySelector('.ef-barre')?.getBoundingClientRect().width || 0),
        inset: getComputedStyle(document.querySelector('.ef-inset') || document.body).backgroundColor,
        rayon: getComputedStyle(document.querySelector('.ef-inset') || document.body).borderTopLeftRadius,
        titre: (document.querySelector('.ef-titre') && getComputedStyle(document.querySelector('.ef-titre')).font) || '',
        largeur: innerWidth, defile: document.documentElement.scrollWidth })
      """
      let extra = a.count > 6 ? ((try? String(contentsOfFile: a[6], encoding: .utf8)) ?? "''") : "''"
      w.evaluateJavaScript(js) { r, e in
        print(r ?? e ?? "rien")
        w.evaluateJavaScript(extra) { r2, e2 in if a.count > 6 { print(r2 ?? e2 ?? "rien") } }
        let c = WKSnapshotConfiguration(); c.rect = NSRect(x: 0, y: 0, width: L, height: H)
        w.takeSnapshot(with: c) { img, err in
          guard let img = img, let t = img.tiffRepresentation, let b = NSBitmapImageRep(data: t), let png = b.representation(using: .png, properties: [:]) else { print("capture impossible", err ?? ""); exit(1) }
          try? png.write(to: URL(fileURLWithPath: sortie)); exit(0)
        }
      }
    }
  }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let fenetre = NSWindow(contentRect: NSRect(x: -20000, y: -20000, width: L, height: H), styleMask: [.borderless], backing: .buffered, defer: false)
let w = WKWebView(frame: NSRect(x: 0, y: 0, width: L, height: H))
fenetre.contentView = w
fenetre.orderBack(nil)
let d = D(); w.navigationDelegate = d
w.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 25) { print("délai"); exit(1) }
app.run()
