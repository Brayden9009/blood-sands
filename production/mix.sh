#!/bin/sh
# Usage: run inside the folder containing score.mp3 and the four Kokoro WAV files.
set -eu
ffmpeg -hide_banner -loglevel error -y -i score.mp3 -i vox0.wav -i vox1.wav -i vox2.wav -i vox3.wav -filter_complex "
[1:a]adelay=7950:all=1,volume=0.9[a];
[2:a]adelay=14200:all=1,volume=0.74[b];
[3:a]adelay=23200:all=1,volume=0.76[c];
[4:a]adelay=31000:all=1,volume=0.92[d];
[a][b][c][d]amix=inputs=4:normalize=0,highpass=f=110,lowpass=f=6900,aecho=0.9:0.98:83|167|293|411:0.32|0.21|0.125|0.084[voices];
[0:a][voices]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.93:level=0:latency=1" -b:a 192k intro.mp3
