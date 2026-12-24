# verif.sh <n> <images> : contrôles du mp4 fini d'un film en hauteur, tous en même temps + planche vv/fin<n>.jpg
cd /tmp/claude-0/s/405638185804/scratchpad/da; M=$(ls ../films/envoi/instagram/omega-$1-*-instagram.mp4); R=../films/bruits/m-$1v-br.npy; [ -f $R ] || R=../films/bruits/m-$1-br.npy; ls -la $M | awk '{print $5,$9}'
T=$(mktemp -d); { ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_packets:format=duration -of compact $M; python3 lagv.py $M $R; } >$T/1 2>&1 &
ffmpeg -v info -vn -i $M -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 >$T/2 &
python3 isole.py $M >$T/3 2>&1 & python3 tremble.py $1 >$T/4 2>&1 &
python3 pn.py $M vv/fin$1.jpg 12 300 $(python3 -c "print(*range(30,$2,$2//36))") >$T/5 2>&1 &
wait; cat $T/[1-5]; rm -r $T
