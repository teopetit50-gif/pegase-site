// Pose les phrases de la vidéo 4 sur les six images fixes.   usage : node cadres4.js <dossier des fonds> <dossier de sortie>
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const [src, out] = process.argv.slice(2), kit = path.join(__dirname, "../kit/public"), b64 = (f) => fs.readFileSync(f).toString("base64");
const logo = `<i class="logo" style="-webkit-mask-image:url(data:image/png;base64,${b64(kit + "/logo/omega-noir.png")})"></i>`;
// la donnée qui accompagne l'objet d'une image à l'autre : valeurs de la démonstration publiée sur omegaai.fr
const donnee = (place, nom, ...v) => `<div class="donnee ${place}"><b>${nom}</b>${v.map((x) => `<span>${x.replace(" €", "&#8239;€")}</span>`).join("")}</div>`;
const IMAGES = [
  ["point", "Un client passe commande.", donnee("pres", "Lemaire SAS", "421,20 €")],
  ["rythme", "Il revient chaque mois.", donnee("haut", "Lemaire SAS", "421,20 €")],
  ["absence", "Omega l’a vu :<br>plus rien depuis trois mois.", donnee("haut", "Lemaire SAS")],
  ["marge", "Omega voit aussi<br>votre marge se resserrer.", donnee("marge", "Ramette A4", "achat 48,00 €", "vente 62,00 €")],
  ["oui", "Je prépare vos nouveaux prix ?", `<b class="oui">Oui</b>` + donnee("pres bouton", "Ramette A4", "vente 62,00 €")],
  ["horizon", "Vous dirigez. Omega veille.", `<div class="nom">${logo}Omega</div>`],
];
(async () => {
  const n = await chromium.launch(), p = await n.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [k, [nom, phrase, plus = ""]] of IMAGES.entries()) {
    await p.setContent(`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${b64(kit + "/polices/Geist.woff2")});font-weight:100 900}
      *{margin:0}body{width:1920px;height:1080px;overflow:hidden;position:relative;font-family:G;font-weight:600;color:#2a2224;-webkit-font-smoothing:antialiased}
      img{position:absolute;inset:0;width:1920px;height:1080px}p{position:absolute;left:140px;bottom:126px;font-size:66px;line-height:1.14;letter-spacing:-.034em}
      .donnee{position:absolute;font-size:40px;line-height:1.28;letter-spacing:-.025em;font-variant-numeric:tabular-nums;font-weight:500;color:#7d6f72;display:flex}.donnee b{font-weight:600;color:#2a2224}
      .pres{right:810px;top:404px;flex-direction:column;align-items:flex-end}.bouton{right:912px;top:332px}.haut{left:140px;top:290px;gap:26px}.marge{left:140px;top:206px;gap:26px}
      .oui{position:absolute;left:1344px;top:378px;transform:translate(-50%,-50%);font-weight:600;font-size:104px;letter-spacing:-.035em;color:#fff;text-shadow:0 2px 10px rgba(150,52,8,.35)}
      .nom{position:absolute;left:140px;top:238px;font-size:168px;line-height:1;letter-spacing:-.05em;display:flex;align-items:center;gap:34px}
      .logo{width:130px;height:130px;background:#2a2224;-webkit-mask-size:109%;-webkit-mask-position:center;margin-top:14px}</style>
      <img src="data:image/png;base64,${b64(`${src}/${nom}.png`)}">${plus}<p>${phrase}</p>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${out}/${k + 1}-${nom}.png` });
  }
  await n.close();
})();
