# recadre.sh <n>… : un film en hauteur remonté sur un fond modifié, sans refaire le premier plan (nu/<n>v) ni le brouillon
cd /tmp/claude-0/s/405638185804/scratchpad/da; export VERT=1; exec 9>file.lock; flock 9
for n in "$@"; do ls nu/${n}v/*.mkv | sed 's/.*\///; s/.mkv//; s/^0*\(.\)/\1/' | xargs -P4 -I{} python3 comp.py $n {} | grep ÉCHEC; python3 colle.py $n; python3 ctl-v.py $n; (cd ../films/bruits; python3 monte-fonds.py $n); date +%H:%M; done
