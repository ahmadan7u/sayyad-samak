const L=LOC[0]; const y=W.terr(L.x,L.z), t='@T@'; const g=(x,z)=>W.terr(x,z);
return [['g_'+t+'1',{p:[-18,g(-18,43)+1.9,43],l:[-60,g(-60,80)+4,90]}],['g_'+t+'2',{p:[L.x+20,g(L.x+20,L.z+60)+2,L.z+60],l:[L.x-10,y+3,L.z]}],['g_'+t+'3',{p:[L.x-90,y+45,L.z+110],l:[L.x,y,L.z]}]];
