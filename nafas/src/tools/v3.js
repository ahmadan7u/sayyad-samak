let X,Z;const L=LOC[0]; F:for(let r=30;r<130;r+=4)for(let a=0;a<6.28;a+=.2){X=L.x+Math.cos(a)*r;Z=L.z+Math.sin(a)*r;if(W.homes.every(h=>Math.hypot(h.x-X,h.z-Z-3)>h.r+8)&&W.trees.every(h=>Math.hypot(h.x-X,h.z-Z-3)>6)&&W.slope(X,Z)<.08&&W.blocks.every(h=>Math.hypot(h.x-X,h.z-Z-3)>7))break F;} const y=W.ground(X,Z,99); const o=[];
const g=(v,h,p)=>({v,h,p,vc:[.10,.11,.07],hc:[.09,.10,.065],pc:[.16,.13,.08]});
const row=(n,A,d=5,fov=30,h=.95)=>o.push([n,{fov,p:[X,y+1.3,Z+d],l:[X,y+h,Z],f:[X,y,Z],ch:A.map((c,i)=>{const px=X+(i-(A.length-1)/2)*1.1;return {x:px,z:Z,y:W.ground(px,Z,y+1),...c}})}]);
row('q1',[{tag:'h',st:{yaw:0,gun:'ar'}},{tag:'h',st:{yaw:3.14,gun:'ar'}},{tag:'l',st:{yaw:.3,gun:'smg'}},{tag:'l',st:{yaw:2.8,gun:'smg'},g:g(1,1,1)}],4.6);
row('q2',[.1,.3,.5,.7,.9].map(t=>({tag:'h',act:'reload',at:t,ad:2.2,st:{yaw:-.8,gun:'ar'}})));
row('q3',[{tag:'h',act:'throw',at:.35,ad:1.2,st:{yaw:-1}},{tag:'l',act:'throw',at:.6,ad:1.2,st:{yaw:-1}},{tag:'h',act:'heal',at:.5,ad:4,st:{yaw:0}},{tag:'b1',act:'punch',at:.45,ad:.5,st:{yaw:-1}},{tag:'b2',st:{yaw:0}}]);
row('q4',[{tag:'h',st:{yaw:0,gun:'ak',air:1,fall:'dive'}},{tag:'l',st:{yaw:.4,air:1,fall:'chute'}},{tag:'b0',st:{yaw:-1.2,gun:'ar',clip:'vault',clipT:.4}},{tag:'b1',st:{yaw:-1.2,air:1,vy:-3,gun:'ak'}}],7,34);
row('q5',[{tag:'h',rag:.25,imp:[0,0,-5],st:{yaw:0,vx:0,vz:0}},{tag:'b1',rag:1.5,imp:[2,0,-5],st:{yaw:0,vx:0,vz:3}},{tag:'l',rag:.6,imp:[0,0,-4],st:{yaw:0,vx:0,vz:0}}].map((c,i)=>({...c,x:X+(i-1)*2.4})),7,40,.5);
return o;
