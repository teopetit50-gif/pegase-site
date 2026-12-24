"""Les répliques des autres personnes : une voix à elles, faite d'un seul jet."""
import json,time,torch,soundfile as sf,os
torch.set_num_threads(4)
from qwen_tts import Qwen3TTSModel as M
S=" Native speaker of standard metropolitan French from Paris, no foreign accent. Dry close recording, no background noise. Natural everyday speech, not an announcer, not theatrical."
L=[("cliente","A French woman in her mid forties, medium natural voice, a bit tired and matter-of-fact, leaving a voice message to a colleague, quick fluent pace.","Chaque matin, avant la réunion, je recopie les ventes. Le neuf est faux. La réunion est à huit heures."),
("fournisseur","A French man around fifty five, deep friendly voice, answering the phone at his office, surprised and sure of himself, quick fluent pace.","Ah non. On n'a pas changé de compte."),
("paul","A French man in his forties, medium voice, hesitant, unsure, casual office talk, quick pace.","Oui, je crois."),
("remi","A young French man of about twenty five, soft shy medium voice, worried, speaking low to himself, quick pace.","Et si ça part chez le client ?"),
("annemarie","A cheerful French woman around fifty, bright polite voice, on the phone, quick fluent pace.","Parfait, à jeudi. Merci, Rémi.")]
os.makedirs('aut',exist_ok=True)
m=M.from_pretrained(open('qw.path').read().strip(),device_map="cpu",dtype=torch.bfloat16)
import sys
if len(sys.argv)>1: L=[x for x in L if x[0] in sys.argv[1].split(",")]
T=[(a,d,t,k) for k in range(4) for a,d,t in L]; torch.manual_seed(77); t0=time.time()
w,sr=m.generate_voice_design(text=[x[2] for x in T],language=["French"]*len(T),instruct=[x[1]+S for x in T],max_new_tokens=130)
for x,y in zip(T,w): sf.write(f"aut/{x[0]}-{x[3]}.wav",y,sr)
print('AUTRES',round(time.time()-t0),'s',[round(len(y)/sr,1) for y in w],flush=True)
