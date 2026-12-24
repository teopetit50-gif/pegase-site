# film-v.sh <n> <Composition> <images> : premier plan (3 de front), fond et montage au fil de l'eau → comp/<n>v/*.mp4
cd /tmp/claude-0/s/405638185804/scratchpad/da; export VERT=1
seq 0 210 $(($3 - 1)) | xargs -P3 -I{} sh -c "node nu.mjs $1 $2 {} \$(({} + 209)) && python3 comp.py $1 {}"
echo "film $1 : $(ls comp/$1v/*.mp4 | wc -l) morceaux"
