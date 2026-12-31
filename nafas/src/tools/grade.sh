#!/bin/bash
# صور مقارنة الألوان بثلاث أوقات: ./grade.sh اسم
cd "$(dirname "$0")"; for T in morning noon evening; do sed "s/@T@/$1_$T/" v5.js > /tmp/v5_$T.js; (Q=0 T=$T WH=700,380 timeout 100 node sv.mjs /tmp/v5_$T.js > /tmp/g_$T.log 2>&1) & done; wait; grep -h -i "err\|fail" /tmp/g_*.log | head
/tmp/bv/bin/python - "$1" <<'P'
import sys
from PIL import Image
n=sys.argv[1]; T=['morning','noon','evening']; ims=[[Image.open(f'../shots/g_{n}_{t}{k}.jpg') for k in (1,2,3)] for t in T]; w,h=ims[0][0].size
o=Image.new('RGB',(w*3,h*3)); [[o.paste(im,(k*w,j*h)) for k,im in enumerate(r)] for j,r in enumerate(ims)]; o.save(f'../shots/G_{n}.jpg',quality=88)
P
