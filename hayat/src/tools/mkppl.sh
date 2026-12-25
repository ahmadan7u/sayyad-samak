#!/bin/bash
cd /home/user/hayat/tools; T="${@:-h1 h2 h3 h4 l1 l2 l3 l4 n0 n1 n2 n3 n4 n5 n6 n7}"; echo $T | tr ' ' '\n' | xargs -P4 -I{} sh -c 'python3 people.py {} > /tmp/ppl_{}.log 2>&1 || echo FAIL {}'
python3 -c "
import json,glob,os
json.dump({os.path.basename(f)[:-5]:json.load(open(f)) for f in sorted(glob.glob('../build/*.json'))},open('../assets/ch/people.json','w'),separators=(',',':'))"
