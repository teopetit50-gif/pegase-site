"""colle.py <film>… : les morceaux comp/<film>/*.mp4 bout à bout, sans recompresser → films/fonds/omega-<film>.mp4"""
import sys, glob, subprocess, os, json
F = '/tmp/claude-0/s/405638185804/scratchpad/films/'; I = {1: 2490, 2: 2500, 3: 2508, 4: 2310, 5: 2048, 6: 2520, 7: 2516, 8: 2430, 9: 2372, 10: 2264}
V = 'v' if os.environ.get('VERT') else '' # VERT=1 : en hauteur, comp/<film>v → omega-<film>v.mp4
for n in map(int, sys.argv[1:]):
    L = sorted(glob.glob(f'comp/{n}{V}/?????.mp4')); open(f'comp/{n}{V}/liste.txt', 'w').write(''.join(f"file '{os.path.basename(x)}'\n" for x in L)); o = F + f'fonds/omega-{n}{V}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'comp/{n}{V}/liste.txt', '-c', 'copy', '-movflags', '+faststart', o], check=True)
    s = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=nb_read_packets,avg_frame_rate,color_space,color_range,duration', '-of', 'json', o], capture_output=True, text=True).stdout)['streams'][0]
    q = [float(x) for x in subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'packet=pts_time', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout.replace(',', ' ').split()]; e = max(abs(b - a - 1 / 60) for a, b in zip(q, q[1:]))
    print(f'film {n}: {s["nb_read_packets"]}/{I[n]} images', 'OK' if int(s['nb_read_packets']) == I[n] else 'FAUX', s['avg_frame_rate'], s['color_space'], s['color_range'], f'écart de cadence max {e * 1000:.2f} ms, {os.path.getsize(o) / 1e6:.0f} Mo', flush=True)
