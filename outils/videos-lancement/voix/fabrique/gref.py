import json,time,torch,soundfile as sf,os,sys
torch.set_num_threads(4)
from qwen_tts import Qwen3TTSModel as M
m=M.from_pretrained(open('qw.path').read().strip(),device_map="cpu",dtype=torch.bfloat16)
C=json.load(open('refs.json')); os.makedirs('ref',exist_ok=True)
for k in map(int,sys.argv[1].split(',')):
    torch.manual_seed(100+k); t=time.time()
    w,sr=m.generate_voice_design(text=[c['texte'] for c in C],language=["French"]*len(C),instruct=[c['desc'] for c in C],max_new_tokens=260)
    for c,x in zip(C,w): sf.write(f"ref/{c['n']:02d}-{k}.wav",x,sr)
    print('LOT',k,[round(len(x)/sr,1) for x in w],round(time.time()-t),'s',flush=True)
