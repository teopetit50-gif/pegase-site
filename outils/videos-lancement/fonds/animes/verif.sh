# verif.sh <n> <images> : contrôles du mp4 fini d'un film en hauteur + planche vv/fin<n>.jpg
cd /tmp/claude-0/s/405638185804/scratchpad/da; M=$(ls ../films/envoi/instagram/omega-$1-*-instagram.mp4); R=../films/bruits/m-$1v-br.npy; [ -f $R ] || R=../films/bruits/m-$1-br.npy; ls -la $M | awk '{print $5,$9}'
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_packets:format=duration -of compact $M; python3 lagv.py $M $R
ffmpeg -v info -i $M -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; python3 isole.py $M; python3 tremble.py $1 2>/dev/null
python3 pfin.py $M vv/fin$1.jpg 12 300 $(python3 -c "print(*range(30,$2,$2//36))")
