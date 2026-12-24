"""Contrôle du mp4 avec voix : images intactes, niveau, crête, voix au-dessus de la musique, mots compris dans le mixage. verif.py <dossier> <films>"""
import sys,json,subprocess,glob,re,numpy as np,soundfile as sf,torch,torchaudio
from faster_whisper import WhisperModel
from couper import net
import difflib
D=sys.argv[1]; FS=list(map(int,sys.argv[2].split(','))); FI='../films'; R=json.load(open(f'{D}/pose.json'))
W=WhisperModel(glob.glob('hf/hub/models--deepdml--*/snapshots/*')[0],device='cpu',compute_type='int8',cpu_threads=4)
sh=lambda f:subprocess.run(['ffmpeg','-v','error','-i',f,'-map','0:v','-c','copy','-f','md5','-'],capture_output=True,text=True).stdout.strip()
for n in FS:
    a,b=f'{FI}/omega-{n}.mp4',f'{FI}/omega-{n}-voix.mp4'; q=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',b,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=[l.split()[1] for l in q.splitlines() if l.strip().startswith('I:')][-1]; pk=[l.split()[1] for l in q.splitlines() if 'Peak:' in l][-1]
    v,sr=sf.read(f'{D}/voix-{n}.wav',dtype='float32'); m,_=sf.read(f'{D}/mus-{n}.wav',dtype='float32'); m=m.mean(1); ec=[]
    for p in R[str(n)]:
        s=slice(int(p['de']*sr),int(p['a']*sr)); ec.append(10*np.log10((v[s]**2).mean()/((m[s]**2).mean()+1e-9)))
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',b,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'float32')
    seg,_=W.transcribe(x,language='fr',beam_size=3,condition_on_previous_text=False); t=' '.join(s.text.strip() for s in seg)
    ref=net(' '.join(p['dit'] for p in R[str(n)])); h=net(t); ok=sum(b.size for b in difflib.SequenceMatcher(None,ref,h,autojunk=False).get_matching_blocks())
    print(f"film {n} images intactes {sh(a)==sh(b)} | {I} LUFS crête {pk} dB | voix au-dessus de la musique : mini {min(ec):.1f} dB, moyenne {np.mean(ec):.1f} dB | mots compris {ok}/{len(ref)}\n   {t}",flush=True)
