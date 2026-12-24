# tout-v.sh <n> <Composition> <images> : rendu final, montage, brouillon et contrôle d'un film en hauteur
cd /tmp/claude-0/s/405638185804/scratchpad/da; export VERT=1
exec 9>/tmp/claude-0/s/405638185804/scratchpad/da/file.lock; flock 9
bash film-v.sh $1 $2 $3 | grep -E "ÉCHEC|morceaux"; bash brouillon-v.sh $1 $2; python3 colle.py $1; python3 ctl-v.py $1; cd ../films/bruits; python3 monte-fonds.py $1
