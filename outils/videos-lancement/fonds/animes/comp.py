"""comp.py <film> <première image> : le premier plan nu/<film>/<de>.mkv posé sur son fond → comp/<film>/<de>.mp4"""
import sys, os, subprocess, time, numpy as np, cv2, fonds, couleurs
cv2.setNumThreads(1); n, de = int(sys.argv[1]), int(sys.argv[2]); W, H = fonds.W, fonds.H; D = f'{n}v' if fonds.VERT else str(n); src, out = f'nu/{D}/{de:05d}.mkv', f'comp/{D}/{de:05d}.mp4' # VERT=1 : en hauteur
if os.path.exists(out) and os.path.getmtime(out) > os.path.getmtime(src): sys.exit(0)
if n in (2, 4, 5, 7, 8): fonds.FONDS.update(__import__('paysages').FONDS)
os.makedirs(f'comp/{D}', exist_ok=True); t0 = time.time()
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], stdout=subprocess.PIPE, bufsize=0)
s = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '60', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int+full_chroma_inp,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', os.environ.get('CRF', '16'), '-threads', '1', '-x264-params', 'bframes=0:keyint=105:min-keyint=105:scenecut=0:aq-mode=3:deblock=-1,-1:colorprim=bt709:transfer=bt709:colormatrix=bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-video_track_timescale', '15360', out + '.tmp.mp4'], stdin=subprocess.PIPE)
f, P, av, buf = de, [], None, bytearray(W * H * 4); vue = memoryview(buf)
while True:
    k = 0
    while k < len(buf):
        r = e.stdout.readinto(vue[k:])
        if not r: break
        k += r
    if k < len(buf): break
    b = fonds.fini(fonds.FONDS[n](f / 2), n); p = cv2.resize(b, (W // 12, H // 12), interpolation=cv2.INTER_AREA).astype(np.float32); P.append(p); s.stdin.write(fonds.pose(b, couleurs.recolore(np.frombuffer(buf, np.uint8).reshape(H, W, 4), n)).tobytes()); f += 1
s.stdin.close(); c = s.wait() or e.wait()
if c or k: print('ÉCHEC', n, de, f - de); sys.exit(1)
np.save(f'comp/{D}/{de:05d}.npy', np.array(P)); os.replace(out + '.tmp.mp4', out); print(f'film {n} {de} {f - de} images {time.time() - t0:.0f} s {os.path.getsize(out) / 1e6:.1f} Mo', flush=True)
