"""verifier.py <video.mp4> [...] : dimensions, nombre d'images, image noire ou blanche, tremblement aux arrêts (un pixel ou moins, dans un sens puis dans l'autre), raccord de la boucle."""
import sys, json, subprocess, numpy as np
def fiche(f): return json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-count_packets", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_packets,color_space,pix_fmt:format=duration,size", "-of", "json", f]))
def lire(f, L=480, H=270):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", f"scale={L}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(p, np.uint8).reshape(-1, H, L)
for f in sys.argv[1:]:
    j = fiche(f); v = [s for s in j["streams"] if s["codec_type"] == "video"][0]; a = [s["codec_name"] for s in j["streams"] if s["codec_type"] == "audio"]
    I = lire(f).astype(np.int16); m = I.mean((1, 2)); e = I.std((1, 2)); d = np.abs(np.diff(I, axis=0)); mx = d.max((1, 2)); my = d.mean((1, 2))
    pose = my < .02; bl = []; k = 0
    while k < len(pose):
        if pose[k]:
            q = k
            while q < len(pose) and pose[q]: q += 1
            if q - k >= 10: bl.append((k, q))
            k = q
        else: k += 1
    derive = max([float(np.abs(I[a_] - I[b_ - 1]).mean()) for a_, b_ in bl], default=0)
    aller = np.abs(I[2:] - I[:-2]).mean((1, 2)); tremble = int(((my[1:] > .15) & (my[:-1] > .15) & (aller < .25 * np.minimum(my[1:], my[:-1]))).sum())
    boucle = float(np.abs(I[0] - I[-1]).mean())
    print(f"{f.split('/')[-1]:24s} {v['width']}x{v['height']} {v['r_frame_rate']} {v['nb_read_packets']} im {float(j['format']['duration']):.2f} s {int(j['format']['size'])//1024} Ko {v.get('color_space')} son={a or '-'} | luminosité {m.min():.0f}-{m.max():.0f} contraste min {e.min():.1f} | pauses {len(bl)} ({sum(b_-a_ for a_, b_ in bl)} im) dérive {derive:.3f} | allers-retours {tremble} | boucle {boucle:.2f}")
