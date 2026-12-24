# recoit.sh <n> <branche> : le code vertical poussé par la session du film <n> → assemblé dans f<n>/paquet-v
set -e; S=/tmp/claude-0/s/405638185804/scratchpad/da; n=$1; b=$2; cd /home/user/pegase-site; git fetch -q origin $b; T=$S/fv$n; mkdir -p $T; rm -rf $T/outils
git archive FETCH_HEAD outils/videos-lancement/kit | tar x -C $T; K=$T/outils/videos-lancement/kit; ln -sfn $S/f$n/outils/videos-lancement/kit/node_modules $K/node_modules
git log -1 --format='film '$n' : %h %s' FETCH_HEAD; cd $K; npx tsc --noEmit 2>&1 | head -5; npx remotion bundle src/index.ts --out-dir $S/f$n/paquet-v --log=error 2>&1 | grep -viE "mem|^$" | tail -5 || true
grep -oE 'id="[A-Za-z0-9]+V"[^/]*' src/Root.tsx | cut -c1-160
