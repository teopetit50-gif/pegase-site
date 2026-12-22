"""Écrit ecrans.html : les six plans, et les icônes reprises de ../ecrans-erx."""
import pathlib, re
ICI = pathlib.Path(__file__).resolve().parent
erx = (ICI / "../ecrans-erx/ecrans.html").read_text(encoding="utf8")
icones = "\n".join(re.findall(r"<symbol .*?</symbol>", erx, re.S))
corps = (ICI / "plans.html").read_text(encoding="utf8")
corps = re.sub(r"\{\{(\w[\w-]*)(?: ([^}]*))?\}\}", lambda m: f'<svg class="ico{" " + m[2] if m[2] else ""}"><use href="#i-{m[1]}"/></svg>', corps)
# espaces insécables : ponctuation double, guillemets, montants (texte seul)
tete, script = corps.split("<script>", 1)
def insecable(m):
    t = re.sub(r" ([:;?!»€])", "\u00a0\\1", m[0])
    t = t.replace("« ", "«\u00a0")
    return re.sub(r"(?<=\d) (?=\d{3}\b)", "\u00a0", t)
corps = re.sub(r">[^<>]+<", insecable, tete) + "<script>" + script
corps = corps.replace("{lire}", '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>')
(ICI / "ecrans.html").write_text(corps.replace("<!--ICONES-->", icones), encoding="utf8")
