"""monte-video.py <n>… : morceaux sans perte → films/fonds/omega-<n>.mp4, une seule compression, images-clés aux mêmes instants que le film déjà livré."""
import subprocess,sys,glob
F='/tmp/claude-0/s/405638185804/scratchpad/films/'
for n in sys.argv[1:]:
    q=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts_time,flags','-of','csv=p=0',F+f'omega-{n}.mp4'],capture_output=True,text=True).stdout.split()
    K=[l.split(',')[0] for l in q if ',K' in l]; L=sorted(glob.glob(f'r/{n}/?????.mkv')); open(f'r/{n}/liste.txt','w').write(''.join(f"file '{x.split('/')[-1]}'\n" for x in L))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'r/{n}/liste.txt','-an','-vf','format=yuv420p','-r','60','-c:v','libx264','-preset','slow','-qp','12','-force_key_frames',','.join(K),'-x264-params','keyint=9999:scenecut=0:bframes=0:ipratio=1.0:deblock=-1,-1:no-fast-pskip=1:no-dct-decimate=1','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv','-movflags','+faststart',F+f'fonds/omega-{n}.mp4'],check=True)
    N=lambda f:subprocess.run(['ffprobe','-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets,avg_frame_rate','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip()
    import os; print(n,'ancien',N(F+f'omega-{n}.mp4'),len(K),'clés',os.path.getsize(F+f'omega-{n}.mp4')//10**6,'Mo | nouveau',N(F+f'fonds/omega-{n}.mp4'),os.path.getsize(F+f'fonds/omega-{n}.mp4')//10**6,'Mo',flush=True)
