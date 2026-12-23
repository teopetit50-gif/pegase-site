#!/bin/bash
# planche.sh <sortie.jpg> <composition> '<props JSON>'   (paquet dans build/)
npx remotion still build "$2" "$1" --props="$3" --image-format=jpeg --jpeg-quality=88 --log=error
