# compose au fil de l'eau tout morceau rendu, deux à la fois ; s'arrête quand les 116 y sont
while true; do
  L=$(for f in nu/[0-9]*/?????.mkv; do n=$(basename $(dirname $f)); d=$(basename $f .mkv); [ -s comp/$n/$d.mp4 ] && [ comp/$n/$d.mp4 -nt $f ] || echo "$n $((10#$d))"; done)
  [ -n "$L" ] && echo "$L" | xargs -P${1:-2} -L1 python3 comp.py
  [ $(ls comp/*/?????.mp4 2>/dev/null | wc -l) -ge $(wc -l < nu/liste.txt) ] && [ -z "$L" ] && { echo TOUT; break; }; sleep 5
done
