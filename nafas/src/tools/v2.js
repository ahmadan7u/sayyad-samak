const L=LOC[0]; let X,Z; F:for(let r=30;r<130;r+=4)for(let a=0;a<6.28;a+=.2){X=L.x+Math.cos(a)*r;Z=L.z+Math.sin(a)*r;if(W.homes.every(h=>Math.hypot(h.x-X,h.z-Z-3)>h.r+8)&&W.trees.every(h=>Math.hypot(h.x-X,h.z-Z-3)>6)&&W.slope(X,Z)<.08&&W.blocks.every(h=>Math.hypot(h.x-X,h.z-Z-3)>7))break F;} const y=W.ground(X,Z,99); const o=[]; const gs=['ar','ak','smg','sniper','shotgun','dmr','pistol']; const tg=['h','l','b0','b1','b2','b3','b4'];
const row=(n,f,cx=0,h=1.0,d=6.2,fov=38)=>o.push([n,{fov,p:[X+cx,y+1.3,Z+d],l:[X+cx,y+h,Z],f:[X,y,Z],ch:[0,1,2,3,4,5,6].map(i=>{const c=f(i);const px=X+(i-3)*1.25;return {tag:tg[i],x:px,z:Z,y:W.ground(px,Z,y+1),...c}})}]);
const g=(v,h,p)=>({v,h,p,vc:[.25,.27,.2],hc:[.22,.25,.18],pc:[.35,.3,.2]});
row('p1',i=>({st:{yaw:0,gun:gs[i]}}));
row('p2',i=>({st:{yaw:-1.2,gun:gs[i],aim:1},g:g(1,i%2,i%3)}));
row('p3',i=>({st:{yaw:-1.35,gun:gs[i],vx:[1.6,3,4.7,6.3,6.3,0,-3][i]*-.975,vz:[1.6,3,4.7,6.3,6.3,0,-3][i]*.22,sprint:i==3||i==4?1:0},ph:.1+i*.13,g:g(1,1,1+i%2)}));
row('p4',i=>({st:{yaw:-1.2,gun:gs[i],stance:i<4?1:2,aim:i%2}}));
return o;
