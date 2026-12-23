#!/bin/bash
# Arma el reel del concierto. Uso: armar.sh <carpeta de los videos IMG_29xx> <carpeta temporal>
set -e; D=$(cd "$(dirname "$0")/.." && pwd); U=$1; W=$2; P=$D/../carruseles-estilos/fuente/fotos; mkdir -p $W/t $W/c; rm -f $W/c/*; node $D/fuente/textos.js $W/t
H="format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709,eq=contrast=1.1:saturation=1.2:gamma=0.92,"
X="-an -r 30 -c:v libx264 -preset veryfast -crf 18"
v(){ ffmpeg -nostdin -y -loglevel error -ss $2 -t $3 -i $U/*IMG_$1.* -loop 1 -t $3 -i $W/t/$4.png -filter_complex "[0]fps=30,$5scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1[a];[a][1]overlay=shortest=1,format=yuv420p" $X -t $3 $W/c/$(printf %02d $4).mp4; }
f(){ ffmpeg -nostdin -y -loglevel error -loop 1 -framerate 30 -t $2 -i $P/$1.jpg -loop 1 -framerate 30 -t $2 -i $W/t/$3.png -filter_complex "[0]scale=1620:2880:force_original_aspect_ratio=increase,crop=1620:2880,zoompan=z='1+0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[a];[a][1]overlay=shortest=1,format=yuv420p" $X -t $2 $W/c/$(printf %02d $3).mp4; }
v 2905 9.0 2.4 0 "$H" & f concierto-ori 2.3 1 & f all-day 2.1 2 & wait
v 2921 6.5 1.1 3 & v 2927 2.7 1.1 4 "$H" & v 2909 2.0 1.3 5 "$H" & wait
v 2920 3.4 2.1 6 "$H" & v 2921 3.7 2.3 7 & v 2921 14.0 2.4 8 & wait
v 2910 1.6 1.9 9 "$H" & v 2921 5.0 1.9 11 & f all-day 3.2 10 & wait
(ls $W/c/11.mp4; ls $W/c/0*.mp4 $W/c/10.mp4) | sed "s/.*/file '&'/" > $W/l.txt
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $W/l.txt -c:v libx264 -preset fast -crf 22 -movflags +faststart $D/lo-que-me-salvo.mp4
