#!/bin/bash
# tout.sh : redessine toutes les textures de contenu et les range dans kit/public/omega6/tex (webp avec transparence)
cd "$(dirname "$0")"; T=$(mktemp -d); O=../../kit/public/omega6/tex; mkdir -p "$O"
for f in ${@:-pieces page compte}; do node "$f.js" "$T" || exit 1; done
python3 - "$T" "$O" <<'P'
import sys,glob,os
from PIL import Image
for f in glob.glob(sys.argv[1]+'/*.png'):
    n=os.path.basename(f)[:-4]; im=Image.open(f); im.save(f"{sys.argv[2]}/{n}.webp",quality=93,alpha_quality=100,method=4); print(n,im.size,os.path.getsize(f"{sys.argv[2]}/{n}.webp")//1024,'Ko')
P
rm -r "$T"
