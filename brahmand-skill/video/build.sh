#!/usr/bin/env bash
# One command: story html -> frames (parallel) -> soundtrack -> MP4.
# usage: ./build.sh <story.html> <cues.json> <out.mp4> [duration=30] [fps=24] [workers=4]
set -euo pipefail
HTML=$(realpath "$1"); CUES=$(realpath "$2"); OUT=$3; DUR=${4:-30}; FPS=${5:-24}; WK=${6:-4}
HERE=$(cd "$(dirname "$0")" && pwd)
TMP=${TMPDIR:-/tmp}/bk_build_$$; mkdir -p "$TMP/frames"
N=$(python3 -c "print(round($DUR*$FPS))"); PER=$(( (N + WK - 1) / WK ))
echo "rendering $N frames with $WK workers..."
for ((w=0; w<WK; w++)); do a=$((w*PER)); b=$(( (w+1)*PER < N ? (w+1)*PER : N ));
  node "$HERE/render.js" "$HTML" "$TMP/frames" "$FPS" $a $b > "$TMP/log$w.txt" 2>&1 & done
wait; cat "$TMP"/log*.txt
grep -h PAGEERR "$TMP"/log*.txt && { echo "page errors, stopping"; exit 1; } || true
[ "$(ls "$TMP/frames" | wc -l)" -eq "$N" ] || { echo "frame count mismatch"; exit 1; }
python3 "$HERE/audio_kit.py" "$CUES" "$TMP/sound.wav"
mkdir -p "$(dirname "$OUT")"
ffmpeg -y -loglevel error -framerate "$FPS" -i "$TMP/frames/f_%05d.jpg" -i "$TMP/sound.wav" -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
python3 - "$TMP/frames" "$OUT" "$N" <<'PY'
import sys; from PIL import Image
d,out,n=sys.argv[1],sys.argv[2],int(sys.argv[3]); W,H=Image.open(f'{d}/f_00000.jpg').size; tw,th=(480,270) if W>=H else (270,480); c=Image.new('RGB',(tw*4,th*2))
for i in range(8):
    f=min(n-1,int((i+.5)*n/8)); c.paste(Image.open(f'{d}/f_{f:05d}.jpg').resize((tw,th)),((i%4)*tw,(i//4)*th))
c.save(out.rsplit('.',1)[0]+'_contact.jpg',quality=88)
PY
rm -rf "$TMP"; echo "done -> $OUT"
