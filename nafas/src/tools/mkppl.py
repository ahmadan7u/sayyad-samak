# يجمع build/*.json بملف واحد people.json
import json, sys, os
R='/home/user/nafas/'; J=json.load(open(R+'tools/rocket.json')); P={t: json.load(open(R+f'build/{t}.json')) for t in J if os.path.exists(R+f'build/{t}.json') and json.load(open(R+f'build/{t}.json')).get('av')}
G={k: json.load(open(R+f'build/g_{k}.json')) for k in 'mf' if os.path.exists(R+f'build/g_{k}.json')}; json.dump(dict(p=P,g=G),open(R+'assets/ch/people.json','w'),separators=(',',':')); print(list(P))
