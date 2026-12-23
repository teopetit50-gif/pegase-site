#!/bin/bash
# monter.sh film <fr|en> <sortie sans .mp4> | extrait <dossier net> <sortie sans .mp4> <instant de l'affiche>
C="out_range=tv:out_color_matrix=bt709:flags=lanczos"; TAGS="-color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -pix_fmt yuv420p"; X="-c:v libx264 -preset slower -profile:v high"
affiche() { python3 -c "import sys, os, re; from PIL import Image; d=sys.argv[1]; F=sorted(os.listdir(d), key=lambda f: int(re.sub(r'\D','',f))); w=int(sys.argv[4]); Image.open(os.path.join(d,F[int(sys.argv[2])])).resize((w,w*9//16),Image.LANCZOS).save(sys.argv[3],quality=int(sys.argv[5]),optimize=True,progressive=True)" "$@"; }
if [ "$1" = film ]; then D=rendu/film-$2/net; O=$3
  python3 outils/flux.py $D | ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1920x1080 -framerate 60 -i - -i son/film-n.wav \
    -filter_complex "[0:v]split[a][b];[a]scale=$C[g];[b]scale=1280:720:$C[p]" \
    -map "[g]" -map 1:a $X -crf 23 -maxrate 4800k -bufsize 9600k $TAGS -c:a aac -b:a 160k -movflags +faststart $O.mp4 \
    -map "[p]" -map 1:a $X -crf 25 -maxrate 2400k -bufsize 4800k $TAGS -c:a aac -b:a 128k -movflags +faststart $O-720.mp4
  affiche $D 2220 $O.jpg 1600 66
else D=$2; O=$3
  python3 outils/flux.py $D | ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1600x900 -framerate 30 -i - -vf "scale=$C" $X -crf 21 -maxrate 1800k -bufsize 3600k $TAGS -an -movflags +faststart $O.mp4
  affiche $D $(python3 -c "print(round($4*30))") $O.jpg 1200 78; fi
