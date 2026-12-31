(()=>{var Gd=Object.defineProperty;var ig=(i,t,e)=>t in i?Gd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var sg=(i,t)=>{for(var e in t)Gd(i,e,{get:t[e],enumerable:!0})};var Vd=(i,t,e)=>ig(i,typeof t!="symbol"?t+"":t,e);var is=(i,t,e)=>i<t?t:i>e?e:i,qn=(i,t,e)=>i+(t-i)*e,Js=(i,t,e)=>(e=is((e-i)/(t-i),0,1),e*e*(3-2*e)),ys=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Wd=new Float32Array(65536);{let i=ys(77);for(let t=0;t<65536;t++)Wd[t]=i()}var Ga=(i,t)=>Wd[(i&255)<<8|t&255],Xn=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),qn(qn(Ga(e,n),Ga(e+1,n),s),qn(Ga(e,n+1),Ga(e+1,n+1),s),r)},Gh=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let o=0;o<e;o++)n+=Xn(i,t)*s,r+=s,i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n/r},We=[{n:"البلدة القديمة",x:-70,z:-190,r:105,k:"town",y:13},{n:"القلعة",x:45,z:15,r:46,k:"fort",y:37},{n:"المينا",x:262,z:286,r:78,k:"port",y:2.6},{n:"المعسكر",x:318,z:-62,r:72,k:"camp",y:11},{n:"قرية الزيتون",x:-285,z:45,r:82,k:"village",y:15},{n:"حارة البحر",x:-170,z:325,r:72,k:"sea",y:5},{n:"المدرسة",x:72,z:214,r:52,k:"school",y:9},{n:"المحجر",x:170,z:-318,r:62,k:"quarry",y:6},{n:"المزرعة",x:-282,z:-232,r:66,k:"farm",y:12},{n:"المحطة",x:132,z:-118,r:38,k:"gas",y:12}],rg=[[4,0],[0,9],[9,3],[3,2],[2,6],[6,5],[5,4],[8,0],[7,9],[4,8],[1,9],[1,6]],Wa=class{constructor(t=1){this.seed=t,this.H=new Float32Array(481*481),this.R=ys(1e3+t),this.blocks=[],this.cyl=[],this.trees=[],this.rocks=[],this.loot=[],this.homes=[],this.geo={},this.grid=new Map,this.roads=[],this.spawnProps=[],this.build()}base(t,e){let n=Math.atan2(e,t),s=Math.hypot(t,e),r=468+46*(Gh(Math.cos(n)*1.7+5,Math.sin(n)*1.7+5,3)-.5)*2+24*(Xn(Math.cos(n)*6+40,Math.sin(n)*6+40)-.5),o=Js(r+44,r-75,s),a=5+21*(Gh(t*.0042+3,e*.0042+8,5)-.28)+5*(Gh(t*.021,e*.021,3)-.5);a=Math.max(a,3.2+(a-3.2)*.3);let l=Math.exp(-(((t+120)*.6+(e-170)*.8)**2)/5200)*Math.exp(-(((t+120)*.8-(e-170)*.6)**2)/26e3);a+=l*24*(.7+.6*Xn(t*.02,e*.02));let c=Math.exp(-((t-230)**2+(e-110)**2)/9e3);a+=c*20*(.75+.5*Xn(t*.025,e*.025));let h=Math.exp(-((t+190)**2/9e3+(e+90)**2/3500));return a+=h*15,o*a+(1-o)*-13+(o>.02&&o<.9,0)}build(){let t=this.H;for(let e=0;e<481;e++)for(let n=0;n<481;n++){let s=n*2.5-600,r=e*2.5-600,o=this.base(s,r);for(let a of We){let l=Math.hypot(s-a.x,r-a.z),c=a.r*(a.k==="fort"?.8:1.05),h=a.k==="fort"?95:a.r*.75,f=Js(c+h,c,l);if(f>0){let u=a.y+(a.k==="town"||a.k==="village"?(Xn(s*.02+9,r*.02)-.5)*7:0);if(a.k==="port"){let m=Js(-6,10,440-(s*.62+r*.78));u=qn(-6,a.y,m)}if(a.k==="quarry"){let m=l/a.r;u=a.y+(m>.55?5.5*Js(.55,.62,m):0)+(m>.85?7*Js(.85,.93,m):0)}o=qn(o,u,a.k==="sea"&&o<2?f*.35:f)}}t[e*481+n]=o}this.makeRoads(),this.places(),this.pads(),this.nature(),this.index(),this.lootSpots()}hAt(t,e){return this.H[is(e,0,480)*481+is(t,0,480)]}terr(t,e){let n=(t+600)/2.5,s=(e+600)/2.5,r=Math.floor(n),o=Math.floor(s),a=n-r,l=s-o,c=this.hAt(r,o),h=this.hAt(r+1,o),f=this.hAt(r,o+1),u=this.hAt(r+1,o+1);return a+l<1?c+(h-c)*a+(f-c)*l:u+(f-u)*(1-a)+(h-u)*(1-l)}slope(t,e){return Math.hypot(this.terr(t+1.6,e)-this.terr(t-1.6,e),this.terr(t,e+1.6)-this.terr(t,e-1.6))/(2*1.6)}makeRoads(){for(let[s,r]of rg){let o=We[s],a=We[r],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.ceil(l/9),h=[],f=-(a.z-o.z)/l,u=(a.x-o.x)/l,m=(Xn(s*3.3,r*7.1)-.5)*l*.32;for(let g=0;g<=c;g++){let y=g/c,p=Math.sin(y*Math.PI)*m+Math.sin(y*Math.PI*3)*l*.025,d=o.x+(a.x-o.x)*y+f*p,x=o.z+(a.z-o.z)*y+u*p,_=We[1],M=Math.hypot(d-_.x,x-_.z);if(s!==1&&M<105){let w=105/Math.max(M,1);d=_.x+(d-_.x)*w,x=_.z+(x-_.z)*w}h.push([d,x])}this.roads.push({P:h,w:s===1?1.7:2.6})}this.rd=new Float32Array(481*481).fill(99);let t=this.H,e=Float32Array.from(t),n=this.roads.map(s=>{let r=s.P.map(o=>this.terr(o[0],o[1]));for(let o=0;o<7;o++)r=r.map((a,l)=>l&&l<r.length-1?(r[l-1]+a*2+r[l+1])/4:a);return r});this.roads.forEach((s,r)=>{for(let o=0;o<s.P.length-1;o++){let[a,l]=s.P[o],[c,h]=s.P[o+1],f=11,u=Math.floor((Math.min(a,c)-f+600)/2.5),m=Math.ceil((Math.max(a,c)+f+600)/2.5),g=Math.floor((Math.min(l,h)-f+600)/2.5),y=Math.ceil((Math.max(l,h)+f+600)/2.5);for(let p=g;p<=y;p++)for(let d=u;d<=m;d++){let x=d*2.5-600,_=p*2.5-600,M=c-a,w=h-l,S=is(((x-a)*M+(_-l)*w)/(M*M+w*w),0,1),v=Math.hypot(x-a-M*S,_-l-w*S)-s.w,b=p*481+d;if(v<this.rd[b]){this.rd[b]=v;let E=Js(8,1,v);t[b]=qn(e[b],qn(n[r][o],n[r][o+1],S),E*.9)}}}})}roadD(t,e){let n=(t+600)/2.5,s=(e+600)/2.5,r=Math.floor(n),o=Math.floor(s),a=n-r,l=s-o,c=(h,f)=>Math.min(20,this.rd[is(f,0,480)*481+is(h,0,480)]);return qn(qn(c(r,o),c(r+1,o),a),qn(c(r,o+1),c(r+1,o+1),a),l)}free(t,e,n){for(let s of this.homes)if(Math.hypot(s.x-t,s.z-e)<s.r+n)return!1;return!0}doorNear(t,e,n){let s=t.b;return s&&s.nodes.some(r=>{let o=Array.isArray(r)?r:[r.x,r.y,r.z],a=s.wp(o[0],o[1],o[2]);return Math.hypot(a[0]-e,a[2]-n)<2.3})}add(t,e,n,s,r={}){let o=Vh[t],a=r.w||o.w,l=r.d||o.d,c={t,x:e,z:n,yaw:s,w:a,d:l,r:Math.hypot(a,l)/2,o:r,i:this.homes.length,sd:this.R()*1e6|0};return this.homes.push(c),c}ring(t,e,n,s,r,o=60){for(let a of e){let l=Vh[a],c=Math.hypot(l.w,l.d)/2;for(let h=0;h<o;h++){let f=this.R()*6.283,u=qn(n,s,Math.sqrt(this.R())),m=t.x+Math.cos(f)*u,g=t.z+Math.sin(f)*u;if(!this.free(m,g,c+(r?1.6:4))||this.roadD(m,g)<c*.75+1||this.terr(m,g)<2.2)continue;let y=Math.round((t.a||0)/1.5708+Math.floor(this.R()*4))*1.5708+(t.a||0)+(r?(this.R()-.5)*.1:(this.R()-.5)*.5);this.add(a,m,g,y);break}}}places(){let t=this.R,e=l=>We.find(c=>c.k===l),n=e("town");n.a=.2;let s=["apt","apt","house2","house2","house2","house2","house2","shop","shop","shop","house1","house1","house1","house1","house2","house1","shop","house2","house1","house1","house2","house1","apt","house1","shed","shed","house1","house2"];this.ring(n,s,8,96,1,160),n=e("village"),n.a=.6,this.ring(n,["house2","house1","house1","house2","house1","shop","house1","shed","house1","shed","house2"],6,72,0,90),n=e("sea"),n.a=1.1,this.ring(n,["house1","house1","shop","house2","house1","shed","house1","shed"],6,60,0,90),n=e("farm"),this.add("ware",n.x+22,n.z+14,.15),this.ring(n,["house2","house1","shed","shed","house1"],14,56,0,90),n=e("camp");let r=n.x,o=n.z;for(let l=0;l<3;l++)this.add("barr",r-34+l*24,o-34,1.5708);this.add("ware",r+34,o+22,0),this.add("house2",r-32,o+24,0),this.add("barr",r,o+30,0);for(let[l,c]of[[-60,-58],[60,-58],[60,56],[-60,56]])this.add("tower",r+l,o+c,0);n=e("port"),this.add("ware",n.x-34,n.z-16,-.66),this.add("ware",n.x-10,n.z-48,-.66),this.add("house1",n.x-58,n.z+18,-.66),this.add("tower",n.x-44,n.z+34,-.66),n=e("school"),this.add("school",n.x,n.z-4,.35),this.add("shed",n.x+26,n.z+28,.35),this.add("house1",n.x-34,n.z+26,.8),n=e("gas"),this.add("gas",n.x+16,n.z+13,-.55),this.add("shop",n.x-17,n.z+17,2.2),this.add("house1",n.x-4,n.z-27,.2),n=e("quarry"),this.add("ware",n.x-4,n.z+6,.5),this.add("shed",n.x+18,n.z-14,1.2),this.add("shed",n.x-22,n.z-12,.2),n=e("fort"),this.fort=n,this.add("keep",n.x,n.z,.4);let a=e("fort");for(let l=0;l<4;l++){let c=1.185+l*1.5708;this.add("ftower",n.x+Math.sin(c)*33,n.z+Math.cos(c)*33,.4)}for(let l=0;l<400&&this.lone===void 0|0&&(this.ln||0)<16;l++){let c=(t()-.5)*860,h=(t()-.5)*860,f=["house1","shed","house2","house1"][Math.floor(t()*4)],u=8;We.some(m=>Math.hypot(m.x-c,m.z-h)<m.r+45)||!this.free(c,h,60)||this.terr(c,h)<5||this.slope(c,h)>.2||this.roadD(c,h)<9||(this.add(f,c,h,t()*6.28),this.ln=(this.ln||0)+1)}}pads(){let t=this.H;for(let e of this.homes){let n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=-99;for(let[f,u]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]]){let m=f*e.w/2,g=u*e.d/2;r=Math.max(r,this.terr(e.x+m*n+g*s,e.z-m*s+g*n)-(f?.5:0))}e.t!=="tower"&&(r=Math.max(r,1.6)),e.y=r;let o=e.r+9,a=Math.floor((e.x-o+600)/2.5),l=Math.ceil((e.x+o+600)/2.5),c=Math.floor((e.z-o+600)/2.5),h=Math.ceil((e.z+o+600)/2.5);for(let f=c;f<=h;f++)for(let u=a;u<=l;u++){let m=u*2.5-600-e.x,g=f*2.5-600-e.z,y=m*n-g*s,p=m*s+g*n,d=Math.hypot(Math.max(0,Math.abs(y)-e.w/2),Math.max(0,Math.abs(p)-e.d/2)),x=Js(8,2.7,d);if(x>0){let _=f*481+u;t[_]=qn(t[_],r-.06,x)}}}for(let e of this.homes){e.y=this.terr(e.x,e.z)+.06;let n=new bo(this,e.x,e.y,e.z,e.yaw,ys(e.sd));n.home=e,e.b=n,Vh[e.t].f(n,e),n.done()}this.compound()}put(t,e,n,s,r){let o=new bo(this,t,r===void 0?this.terr(t,e):r,e,n,this.R);return s(o),o.done(),o}compound(){let t=this.R,e=g=>We.find(y=>y.k===g),n=e("camp"),s=(g,y,p,d,x,_,M)=>{let w=Math.hypot(p-g,d-y),S=Math.round(w/6),v=Math.atan2(p-g,d-y);for(let b=0;b<S;b++){let E=(b+.5)/S,T=qn(g,p,E),A=qn(y,d,E);if(M&&M(E)||this.homes.some(P=>{let L=T-P.x,U=A-P.z,k=Math.cos(P.yaw),z=Math.sin(P.yaw);return Math.abs(L*k-U*z)<P.w/2+2.2&&Math.abs(L*z+U*k)<P.d/2+2.2}))continue;let I=Math.min(this.terr(T+Math.sin(v)*3,A+Math.cos(v)*3),this.terr(T-Math.sin(v)*3,A-Math.cos(v)*3));this.put(T,A,v,P=>{P.box(-.16,-1.2,-w/S/2-.02,.16,x+(_===4?(t()-.5)*.22:0),w/S/2+.02,_,_===6?[.9,.9,.88]:[1,.97,.9]),_===6&&P.box(-.21,x,-w/S/2,.21,x+.12,w/S/2,6,[.8,.8,.78])},I)}},r=n.x,o=n.z,a=66;s(r-a,o-a,r+a,o-a,2.6,6,g=>Math.abs(g-.5)<.06),s(r+a,o-a,r+a,o+a,2.6,6),s(r+a,o+a,r-a,o+a,2.6,6,g=>Math.abs(g-.5)<.06),s(r-a,o+a,r-a,o-a,2.6,6,g=>Math.abs(g-.5)<.06);let l=(g,y,p)=>this.put(g,y,p,d=>{for(let x=0;x<4;x++)for(let _=0;_<6-(x>2?2:0);_++)d.box(-1.5+_*.5+x%2*.2,x*.24,-.22,-1.02+_*.5+x%2*.2,x*.24+.235,.22,14,[.52+t()*.06,.45,.3],{nc:1,d:1});d.solid(-1.5,0,-.24,1.6,.96,.24)});for(let g=0;g<9;g++)l(r+(t()-.5)*100,o+(t()-.5)*90,t()*6.28);for(let g of["port","gas","fort","quarry"]){let y=e(g);for(let p=0;p<3;p++){let d=y.x+(t()-.5)*y.r*1.2,x=y.z+(t()-.5)*y.r*1.2;this.terr(d,x)>1.5&&this.free(d,x,3)&&l(d,x,t()*6.28)}}let c=(g,y,p,d)=>this.put(g,y,d,x=>{x.box(-p/2,0,-p/2,p/2,p,p/2,8,[.92,.8,.62]);for(let _ of[-1,1])for(let M of[-1,1])x.box(_*p/2-.05,0,M*p/2-.05,_*p/2+.05,p+.02,M*p/2+.05,8,[.62,.5,.36],{nc:1,d:1})});for(let g of this.homes)if(g.t==="ware"||g.t==="barr"||g.t==="shed")for(let y=0;y<3;y++){let p=t()*6.28,d=g.r+1+t()*3,x=g.x+Math.cos(p)*d,_=g.z+Math.sin(p)*d;this.free(x,_,1.2)&&this.terr(x,_)>1&&c(x,_,.9+t()*.5,t()*6)}n=e("port");let h=[[.55,.16,.12],[.12,.3,.42],[.16,.38,.26],[.7,.46,.14],[.42,.42,.42],[.3,.14,.1]],f=(g,y,p,d)=>this.put(g,y,p,x=>{for(let _=0;_<d;_++){let M=h[Math.floor(t()*6)],w=_*2.6;t()<.3&&!_?(x.box(-1.22,w,-3,-1.14,w+2.59,3,9,M),x.box(1.14,w,-3,1.22,w+2.59,3,9,M),x.box(-1.22,w+2.5,-3,1.22,w+2.59,3,9,M),x.box(-1.14,w,2.92,1.14,w+2.5,3,9,M),x.box(-1.14,w,-3,1.14,w+.08,2.92,8,[.6,.5,.4]),x.lootAt(0,w+.1,1.4)):x.box(-1.22,w,-3,1.22,w+2.59,3,9,M);for(let v of[-1,1])for(let b of[-1,1])x.box(v*1.2-.06,w,b*2.98-.06,v*1.2+.06,w+2.6,b*2.98+.06,9,M.map(E=>E*.7),{nc:1,d:1})}});for(let g=0;g<4;g++)for(let y=0;y<6;y++){if(t()<.22)continue;let p=-26+y*11+(t()-.5),d=-6+g*9,x=n.x+p*.79+d*.61+12,_=n.z-p*.61+d*.79;this.terr(x,_)>1.7&&this.free(x,_,4.2)&&f(x,_,2.48+(t()<.15?.3:0),t()<.4?2:1)}for(let g=0;g<4;g++){let y=We[7].x+(t()-.5)*60,p=We[7].z+(t()-.5)*60;this.free(y,p,5)&&f(y,p,t()*6,1)}this.put(n.x+46,n.z+60,-.67,g=>{g.box(-22,-5,-4,22,1.7,10,6,[.85,.84,.8]),g.box(-3,-5,10,3,1.5,44,8,[.7,.6,.48]);for(let y=0;y<7;y++)for(let p of[-1,1])g.box(p*3-.16,-6,13+y*5-.16,p*3+.16,2.3,13+y*5+.16,8,[.5,.4,.3],{d:1})},0);let u=e("sea");this.jetty(u);for(let[g,y]of[["village",15],["farm",13],["sea",7],["town",9]]){let p=e(g);for(let d=0;d<y;d++){let x=t()*6.28,_=p.r*(.55+t()*.75),M=p.x+Math.cos(x)*_,w=p.z+Math.sin(x)*_,S=x+1.5708+(t()<.4?1.57:0),v=9+t()*14,b=M+Math.cos(S)*v,E=w+Math.sin(S)*v;this.terr(M,w)<3||this.terr(b,E)<3||this.roadD(M,w)<4||this.roadD(b,E)<4||this.roadD((M+b)/2,(w+E)/2)<4||s(M,w,b,E,1,4)}}let m=e("fort");for(let g=0;g<4;g++){let y=1.185+g*1.5708,p=y+1.5708,d=33,x=(E,T)=>[m.x+Math.sin(E)*d,m.z+Math.cos(E)*d],_=x(y),M=x(p),w=M[0]-_[0],S=M[1]-_[1],v=Math.hypot(w,S),b=Math.atan2(w,S);for(let E=0;E<8;E++){let T=.11+(E+.5)/8*.78,A=_[0]+w*T,I=_[1]+S*T;if(g%2===0&&(E===3||E===4)){E===3&&this.put(_[0]+w*.5,_[1]+S*.5,b,L=>L.box(-.7,3.1,-3.7,.7,5,3.7,4,[.95,.9,.8]),this.terr(A,I));continue}let P=(g*3+E*5)%7===0;this.put(A,I,b,L=>{let U=P?1.6+t()*.8:4.2,k=v*.78/8/2+.02;if(L.box(-.7,-2,-k,.7,U,k,4,[.95,.9,.8]),!P)for(let z=-1;z<2;z+=2)L.box(.38,U,z*k*.5-.5,.7,U+.7,z*k*.5+.5,4,[.95,.9,.8])})}}}jetty(t){let e=Math.hypot(t.x,t.z),n=t.x/e,s=t.z/e,r=e;for(;this.terr(n*r,s*r)>.9&&r<560;)r+=1;this.put(n*r,s*r,Math.atan2(n,s),o=>{o.box(-1.3,1.05,-4,1.3,1.22,26,8,[.75,.64,.5]);for(let a=0;a<7;a++)for(let l of[-1,1])o.box(l*1.25-.11,-5,-2+a*4.4-.11,l*1.25+.11,1.7,-2+a*4.4+.11,8,[.45,.36,.27],{d:1})},0)}nature(){let t=this.R,e=(s,r,o)=>{for(let a of this.homes){let l=s-a.x,c=r-a.z;if(Math.abs(l)>a.r+4||Math.abs(c)>a.r+4)continue;let h=Math.cos(a.yaw),f=Math.sin(a.yaw);if(Math.abs(l*h-c*f)<a.w/2+o&&Math.abs(l*f+c*h)<a.d/2+o)return!1}return this.roadD(s,r)>o*.6},n=(s,r,o,a)=>{let l=this.terr(r,o);this.trees.push({k:s,x:r,y:l-.08,z:o,s:a,a:t()*6.28}),this.cyl.push([r,l-1,o,(s===0?.3:s===1?.22:s===2?.24:s===4?.2:0)*a,l+(s===0?1.9:6)*a])};for(let[s,r]of[[4,5],[8,4]]){let o=We[s];for(let a=0;a<r;a++){let l=a/r*6.28+1,c=o.x+Math.cos(l)*o.r*1.15,h=o.z+Math.sin(l)*o.r*1.15,f=t()*3;for(let u=-3;u<4;u++)for(let m=-3;m<4;m++){let g=u*7.5+(t()-.5)*1.6,y=m*7.5+(t()-.5)*1.6,p=c+g*Math.cos(f)+y*Math.sin(f),d=h-g*Math.sin(f)+y*Math.cos(f);t()<.86&&this.terr(p,d)>3&&e(p,d,2.6)&&n(0,p,d,.85+t()*.45)}}}for(let s of this.homes){if(!/house|apt|shop|school/.test(s.t))continue;let r=Math.cos(s.yaw),o=Math.sin(s.yaw),a=We.find(c=>Math.hypot(c.x-s.x,c.z-s.z)<c.r*1.1),l=(c,h)=>[s.x+c*r+h*o,s.z-c*o+h*r];for(let c=0;c<5;c++){let h=t()<.5?-1:1,[f,u]=t()<.5?l(h*(s.w/2+1+t()*.5),(t()-.5)*s.d):l((t()-.5)*s.w,h*(s.d/2+1+t()*.5));s.b&&s.b.door!==void 0&&this.doorNear(s,f,u)||e(f,u,.75)&&t()<.75&&this.trees.push({k:3,x:f,y:this.terr(f,u)-.1,z:u,s:.5+t()*.45,a:t()*6.28})}for(let c=0;c<3;c++){let h=t()*6.28,f=s.r+2+t()*6,u=s.x+Math.cos(h)*f,m=s.z+Math.sin(h)*f;e(u,m,2.2)&&this.roadD(u,m)>3.4&&!this.doorNear(s,u,m)&&this.trees.every(g=>g.k===3||Math.hypot(g.x-u,g.z-m)>4)&&n(t()<.5?0:t()<.5?1:a&&a.k==="sea"?4:t()<.4?2:4,u,m,.8+t()*.4)}}for(let s=0;s<7e3&&this.trees.length<1500;s++){let r=(t()-.5)*1040,o=(t()-.5)*1040,a=this.terr(r,o),l=Xn(r*.009+31,o*.009+7),c=Xn(r*.02+3,o*.02+60);if(a<2.2){a>1.2&&t()<.1&&e(r,o,2)&&n(4,r,o,.9+t()*.4);continue}if(!(this.slope(r,o)>.75||!e(r,o,2.3)||We.find(u=>Math.hypot(u.x-r,u.z-o)<u.r*1.02)&&t()<.72)){if(l>.6&&t()<.9)n(2,r,o,.8+t()*.55);else if(c>.62&&t()<.35)n(1,r,o,.8+t()*.5);else if(t()<.1)n(0,r,o,.9+t()*.5);else if(t()<.28){let u=a;this.trees.push({k:3,x:r,y:u-.1,z:o,s:.7+t()*.8,a:t()*6.28})}}}for(let s=0;s<2600&&this.rocks.length<330;s++){let r=(t()-.5)*1e3,o=(t()-.5)*1e3,a=this.terr(r,o),l=this.slope(r,o),c=Xn(r*.015+70,o*.015+11);if(a<.4||!e(r,o,3)||!this.free(r,o,3)||c<.56&&l<.5&&t()>.08)continue;let h=.5+t()*t()*2.6;this.rocks.push({x:r,y:a-h*.22,z:o,s:h,a:t()*6.28,k:Math.floor(t()*3),h:.62+t()*.5});let f=this.rocks[this.rocks.length-1].a,u=this.rocks[this.rocks.length-1].h,m=new bo(this,r,a-h*.22,o,f,t);m.solid(-h*.72,-1,-h*.72,h*.72,h*u*.7,h*.72),m.solid(-h*.42,-1,-h*.92,h*.42,h*u*.5,h*.92),m.done()}}index(){let t=this.grid,e=16,n=(s,r,o,a,l)=>{for(let c=Math.floor((s+600)/e);c<=Math.floor((o+600)/e);c++)for(let h=Math.floor((r+600)/e);h<=Math.floor((a+600)/e);h++){let f=c*1e3+h,u=t.get(f);u||t.set(f,u={b:[],c:[]}),(Array.isArray(l)?u.c:u.b).push(l)}};this.GC=e;for(let s of this.blocks)n(s.x-s.r,s.z-s.r,s.x+s.r,s.z+s.r,s);for(let s of this.cyl)s[3]>0&&n(s[0]-s[3],s[2]-s[3],s[0]+s[3],s[2]+s[3],s)}cell(t,e){return this.grid.get(Math.floor((t+600)/this.GC)*1e3+Math.floor((e+600)/this.GC))}ground(t,e,n=999,s=.42){let r=this.terr(t,e),o=this.cell(t,e);if(o)for(let a of o.b){let l=t-a.x,c=e-a.z;if(l*l+c*c>a.r*a.r)continue;let h=l*a.c-c*a.s,f=l*a.s+c*a.c,u=a.B,m=n+s-a.y;for(let g=0;g<u.length;g+=6)h>u[g]&&h<u[g+3]&&f>u[g+2]&&f<u[g+5]&&u[g+4]<=m&&u[g+4]+a.y>r&&(r=u[g+4]+a.y)}return r}surf(t,e,n=999,s=.42){let r=this.terr(t,e),o=100,a=this.cell(t,e);if(a)for(let l of a.b){let c=t-l.x,h=e-l.z;if(c*c+h*h>l.r*l.r)continue;let f=c*l.c-h*l.s,u=c*l.s+h*l.c,m=l.B,g=n+s-l.y;for(let y=0;y<m.length;y+=6)f>m[y]&&f<m[y+3]&&u>m[y+2]&&u<m[y+5]&&m[y+4]<=g&&m[y+4]+l.y>r&&(r=m[y+4]+l.y,o=l.L[y/6])}return[o,r]}roof(t,e,n){let s=999,r=this.cell(t,e);if(r)for(let o of r.b){let a=t-o.x,l=e-o.z;if(a*a+l*l>o.r*o.r)continue;let c=a*o.c-l*o.s,h=a*o.s+l*o.c,f=o.B;for(let u=0;u<f.length;u+=6)c>f[u]&&c<f[u+3]&&h>f[u+2]&&h<f[u+5]&&f[u+1]+o.y>n&&f[u+1]+o.y<s&&(s=f[u+1]+o.y)}return s}slide(t,e,n,s){let r=0;for(let o=0;o<3;o++){let a=0,l=new Set;for(let[c,h]of[[0,0],[e,0],[-e,0],[0,e],[0,-e]]){let f=this.cell(t.x+c,t.z+h);if(!(!f||l.has(f))){l.add(f);for(let u of f.b){let m=t.x-u.x,g=t.z-u.z;if(m*m+g*g>(u.r+e)*(u.r+e))continue;let y=m*u.c-g*u.s,p=m*u.s+g*u.c,d=0,x=u.B;for(let _=0;_<x.length;_+=6){if(x[_+4]+u.y<=n||x[_+1]+u.y>=s)continue;let M=is(y,x[_],x[_+3]),w=is(p,x[_+2],x[_+5]),S=y-M,v=p-w,b=S*S+v*v;if(!(b>=e*e)){if(b>1e-9){b=Math.sqrt(b);let E=(e-b)/b;y+=S*E,p+=v*E}else{let E=y-x[_],T=x[_+3]-y,A=p-x[_+2],I=x[_+5]-p,P=Math.min(E,T,A,I);P===E?y=x[_]-e:P===T?y=x[_+3]+e:P===A?p=x[_+2]-e:p=x[_+5]+e}d=1}}d&&(t.x=u.x+y*u.c+p*u.s,t.z=u.z-y*u.s+p*u.c,a=r=1)}for(let u of f.c){if(u[4]<n||u[1]>s)continue;let m=t.x-u[0],g=t.z-u[2],y=e+u[3],p=m*m+g*g;if(p<y*y&&p>1e-9){let d=y/Math.sqrt(p);t.x=u[0]+m*d,t.z=u[2]+g*d,a=r=1}}}}if(!a)break}return r}pushOut(t,e){let n={x:t[0],z:t[2]};this.slide(n,e,t[1]-e*.4,t[1]+e)&&(t[0]=n.x,t[2]=n.z)}ray(t,e,n,s,r,o,a,l){let c=a,h=0,f=1,u=0,m=-1,g=this.GC,y=Math.floor((t+600)/g),p=Math.floor((n+600)/g),d=s>0?1:-1,x=o>0?1:-1,_=Math.abs(g/(s||1e-9)),M=Math.abs(g/(o||1e-9)),w=((s>0?(y+1)*g:y*g)-600-t)/(s||1e-9),S=((o>0?(p+1)*g:p*g)-600-n)/(o||1e-9),v=0,b=this.rid=(this.rid||0)+1;for(;v<c;){let E=this.grid.get(y*1e3+p);if(E){for(let T of E.b){if(T.id===b)continue;T.id=b;let A=t-T.x,I=n-T.z,P=-(A*s+I*o),L=A+s*P,U=I+o*P,k=s*s+o*o;if(k>1e-4){let V=-(A*s+I*o)/k,at=A+s*V,ct=I+o*V;if(at*at+ct*ct>T.r*T.r)continue}else if(A*A+I*I>T.r*T.r)continue;let z=A*T.c-I*T.s,G=A*T.s+I*T.c,B=e-T.y,q=s*T.c-o*T.s||1e-9,tt=s*T.s+o*T.c||1e-9,it=r||1e-9,At=T.B;for(let V=0;V<At.length;V+=6){let at=(At[V]-z)/q,ct=(At[V+3]-z)/q,Mt=(At[V+1]-B)/it,lt=(At[V+4]-B)/it,Rt=(At[V+2]-G)/tt,le=(At[V+5]-G)/tt,ut=Math.min(at,ct),Vt=Math.min(Mt,lt),Ot=Math.min(Rt,le),Ft=Math.max(ut,Vt,Ot),de=Math.min(Math.max(at,ct),Math.max(Mt,lt),Math.max(Rt,le));if(Ft<de&&de>0&&Ft>0&&Ft<c)if(c=Ft,m=T.L[V/6],Ft===Vt)h=0,f=-Math.sign(it),u=0;else if(Ft===ut){let Qt=-Math.sign(q);h=Qt*T.c,u=-Qt*T.s,f=0}else{let Qt=-Math.sign(tt);h=Qt*T.s,u=Qt*T.c,f=0}}}for(let T of E.c){let A=t-T[0],I=n-T[2],P=s*s+o*o,L=A*s+I*o,U=A*A+I*I-T[3]*T[3],k=L*L-P*U;if(k<=0||P<1e-9)continue;let z=(-L-Math.sqrt(k))/P;if(z>0&&z<c){let G=e+r*z;G>T[1]&&G<T[4]&&(c=z,m=11,h=(A+s*z)/T[3],u=(I+o*z)/T[3],f=0)}}}if(w<S?(v=w,w+=_,y+=d):(v=S,S+=M,p+=x),y<0||p<0||y>76||p>76)break}if(!l){let E=0,T=e-this.terr(t,n),A=1.2;if(T>-.5)for(let I=.4;I<c+A;I+=A){let P=Math.min(I,c),L=e+r*P,U=L-this.terr(t+s*P,n+o*P);if(U<0){let k=E,z=P;for(let G=0;G<7;G++){let B=(k+z)/2;e+r*B-this.terr(t+s*B,n+o*B)<0?z=B:k=B}if(z<c){c=z,m=100;let G=t+s*z,B=n+o*z,q=.6;h=this.terr(G-q,B)-this.terr(G+q,B),u=this.terr(G,B-q)-this.terr(G,B+q),f=2*q;let tt=Math.hypot(h,f,u);h/=tt,f/=tt,u/=tt}break}if(P>=c||(E=P,A=is(U*.55,.6,9),r>0&&L>75))break}}return{t:c,m,n:[h,f,u],hit:m>=0}}sees(t,e){let n=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=Math.hypot(...n);return s<.2?!0:!this.ray(t[0],t[1],t[2],n[0]/s,n[1]/s,n[2]/s,s-.15).hit}lootSpots(){for(let t of this.blocks)for(let e of t.lt){let n=t.wp(e[0],e[1],e[2]);this.loot.push({x:n[0],y:n[1],z:n[2],h:t.home?t.home.i:-1})}}},bo=class{constructor(t,e,n,s,r,o){this.W=t,this.x=e,this.y=n,this.z=s,this.yaw=r,this.c=Math.cos(r),this.s=Math.sin(r),this.R=o,this.bx=[],this.L=[],this.f=[],this.lt=[],this.nodes=[],this.edges=[],this.id=0}wp(t,e,n){return[this.x+t*this.c+n*this.s,this.y+e,this.z-t*this.s+n*this.c]}solid(t,e,n,s,r,o,a=2){this.bx.push(t,e,n,s,r,o),this.L.push(a)}box(t,e,n,s,r,o,a,l=[1,1,1],c={}){c.nc||this.solid(t,e,n,s,r,o,a),c.nd||this.f.push([t,e,n,s,r,o,a,l,c])}lootAt(t,e,n){this.lt.push([t,e,n])}node(t,e,n){return this.nodes.push([t,e,n]),this.nodes.length-1}link(...t){for(let e=0;e<t.length-1;e++)this.edges.push([t[e],t[e+1]])}done(){this.B=new Float32Array(this.bx);let t=0;for(let e=0;e<this.bx.length;e+=6)for(let n of[this.bx[e],this.bx[e+3]])for(let s of[this.bx[e+2],this.bx[e+5]])t=Math.max(t,Math.hypot(n,s));for(let e of this.f)t=Math.max(t,Math.hypot(Math.max(-e[0],e[3]),Math.max(-e[2],e[5])));this.r=t+.01,this.bx=null,this.W.blocks.push(this)}wall(t,e,n,s,r,o,a,l,c,h,f,u,m){l=l.slice().sort((x,_)=>x.a-_.a);let g=(x,_,M,w,S,v)=>{if(_-x<.01||w-M<.01)return;let b={lo:c,li:h,co:f,ci:u,ax:t,ins:m,eL:S,eR:v};t?this.box(e-a/2,M,x,e+a/2,w,_,c,f,b):this.box(x,M,e-a/2,_,w,e+a/2,c,f,b)},y=x=>x&&x.y0>0&&x.sh!==0&&x.k;l.forEach((x,_)=>{let M=l[_-1],w=l[_+1],S=(v,b)=>b?(v-.36)/(y(b)?2:1):v-.2;x.gl=S(M?x.a-M.b:x.a-n,M),x.gr=S(w?w.a-x.b:s-x.b,w)});let p=n,d;for(let x of l){let _=[r+x.y0,r+x.y1];g(p,x.a,r,r+o,d,_),x.y0>0&&g(x.a,x.b,r,r+x.y0,null,null),g(x.a,x.b,r+x.y1,r+o,null,null),p=x.b,d=_,x.k&&this.trim(t,e,a,r,x,m)}g(p,s,r,r+o,d)}trim(t,e,n,s,r,o){let a={nc:1,d:1},l=(x,_,M,w,S,v,b,E,T=a)=>t?this.box(e+S,M,x,e+v,w,_,b,E,T):this.box(x,M,e+S,_,w,e+v,b,E,T),c=-o||1,h=n/2,f=r.fr||[.96,.92,.84],u=r.a,m=r.b,g=s+r.y0,y=s+r.y1,p=(x,_)=>c>0?[x,_]:[-_,-x],d=p(h-.02,h+.05);if(l(u-.14,u,g,y,...d,4,f,{nc:1}),l(m,m+.14,g,y,...d,4,f,{nc:1}),l(u-.18,m+.18,y,y+.2,...p(h-.02,h+.06),4,f,{nc:1}),r.y0>0){l(u-.16,m+.16,g-.07,g+.02,...p(-h,h+.1),4,f,a);let x=r.c||[.24,.42,.44];if(r.sh!==0)for(let _ of[-1,1]){let M=Math.min((m-u)/2,_<0?r.gl??9:r.gr??9);if(M<.24)continue;let w=_<0?u-.16-M:m+.16,S=w+M;l(w,S,g+.02,y-.02,...p(h+.01,h+.05),8,x,{nc:1});for(let v=0;v<5;v++){let b=g+.12+v*(y-g-.2)/5;l(w+.05,S-.05,b,b+.03,...p(h+.045,h+.065),8,x.map(E=>E*.7),a)}}l(u,u+.04,g,y,-.03,.03,8,[.5,.4,.3],a),l(m-.04,m,g,y,-.03,.03,8,[.5,.4,.3],a)}l(u,m,g,y,-.02,.02,14,[.055,.06,.07],{nc:1,far:1})}},og=[[1,.96,.88],[.96,.9,.8],[1,.93,.82],[.93,.9,.84],[1,.97,.93]],ag=[[.2,.4,.44],[.22,.36,.26],[.46,.28,.16],[.16,.28,.46],[.55,.52,.46]],lg=[[.95,.92,.86],[.84,.9,.88],[.94,.87,.76],[.9,.84,.82],[.8,.86,.9]],Ks=(i,t,e=1.1,n=.95,s=2.25)=>({a:i-e/2,b:i+e/2,y0:n,y1:s,k:1,c:t}),js=(i,t=1.15,e=2.25)=>({a:i-t/2,b:i+t/2,y0:0,y1:e,k:1}),Va=(i,t=1.1)=>({a:i-t/2,b:i+t/2,y0:0,y1:2.2});function $s(i,t,e,n,s={}){let r=i.R,o=s.col||og[Math.floor(r()*5)],a=ag[Math.floor(r()*5)],l=lg[Math.floor(r()*5)],c=t/2,h=e/2,f=.26,u=s.H||3.05,m=s.lo===void 0?4:s.lo,g=s.li===void 0?5:s.li,y=n>1||s.roofS,p=-c+f+.15,d=16*.285,x=1.15,_=-h+f;i.box(-c-.12,-2.2,-h-.12,c+.12,0,h+.12,m,o.map(P=>P*.86)),i.box(-c+f,-.02,-h+f,c-f,.03,h-f,s.fl||12,[1,1,1],{nc:1,d:1,inn:1}),i.box(-.85,-.6,h+.12,.85,-.14,h+.75,4,[.9,.86,.78]);for(let P=0;P<n;P++){let L=P*(u+.22),U=P===n-1,k=s.sp||3,z=(V,at)=>{let ct=Math.max(1,Math.floor((V-1.2)/k)),Mt=[];for(let lt=0;lt<ct;lt++){let Rt=-V/2+(lt+.5)*V/ct;(!at||!at(Rt))&&Mt.push(Ks(Rt,a))}return Mt},G=P===0?[js(0)]:[];i.wall(0,h-f/2,-c,c,L,u+.22,f,[...G,...z(t,V=>P===0&&Math.abs(V)<1.5)],m,g,o,l,-1),i.wall(0,-h+f/2,-c,c,L,u+.22,f,P===0?[js(c-1.5),...z(t,V=>V>c-3.2||y&&V<p+d+.4)]:z(t,V=>V<p+d+.4&&(!U||s.roofS)),m,g,o,l,1),i.wall(1,c-f/2,-h+f,h-f,L,u+.22,f,z(e-1),m,g,o,l,-1),i.wall(1,-c+f/2,-h+f,h-f,L,u+.22,f,z(e-1,V=>y&&V<-h+2.6),m,g,o,l,1);let B=L+u,q=(!U||s.roofS)&&y?1:0,tt={li:U?6:12,inn:1,slab:1};if(q?(i.box(-c+f,B,_+x+.05,c-f,B+.22,h-f,5,[.93,.92,.88],tt),i.box(p+d+.1,B,_,c-f,B+.22,_+x+.05,5,[.93,.92,.88],tt),i.box(p-.15,B+.22,_+x+0,p+d-.7,B+1.15,_+x+.06,8,[.6,.5,.4],{d:1})):i.box(-c+f,B,-h+f,c-f,B+.22,h-f,5,[.93,.92,.88],tt),q)for(let V=0;V<16;V++)i.box(p+V*.285,L+Math.max(0,(V-1.2)*(u+.22)/16),_+.02,p+(V+1)*.285+.02,L+(V+1)*(u+.22)/16,_+x,6,[.86,.84,.8],{d:1,inn:1});let it=-h+f+(y?x+1.75:e*.48),At=[];if(s.rooms!==0&&e>6&&(i.wall(0,it,-c+f,c-f,L,u,.16,[Va(c*.42),...t>8?[Va(-c*.45)]:[]],g,g,l,l,0),t>8&&i.wall(1,P%2?-.6:.6+(P===0?.9:0),it+.08,h-f,L,u,.16,[Va((it+h)/2+.3)],g,g,l,l,0)),s.rooms!==0){let V={d:1,inn:1},at=[.62,.44,.3],ct=(it+h)/2;if(r()<.8){let Mt=-c+1.7;i.box(Mt-.6,L+.72,ct-.4,Mt+.6,L+.78,ct+.4,8,at,V);for(let lt of[-.52,.52])for(let Rt of[-.32,.32])i.box(Mt+lt-.04,L+.03,ct+Rt-.04,Mt+lt+.04,L+.72,ct+Rt+.04,8,at,{...V,nc:1})}if(r()<.8&&(i.box(c-f-.55,L,it+.3,c-f-.02,L+1.95,it+1.5,8,at.map(Mt=>Mt*.85),V),i.box(c-f-.575,L+.1,it+.88,c-f-.55,L+1.85,it+.92,8,[.2,.15,.1],{...V,nc:1})),P&&r()<.9)i.box(c-2.4,L,h-f-1.1,c-f-.1,L+.38,h-f-.08,8,at,V),i.box(c-2.36,L+.38,h-f-1.06,c-f-.14,L+.56,h-f-.12,14,[.72,.7,.64],V),i.box(c-f-.6,L+.56,h-f-.95,c-f-.2,L+.66,h-f-.25,14,[.86,.85,.82],{...V,nc:1});else if(t>8&&r()<.7){let Mt=c*.5+.6;i.box(Mt-.85,L,h-f-.85,Mt+.85,L+.42,h-f-.05,14,[.36,.22,.18],V),i.box(Mt-.85,L+.42,h-f-.25,Mt+.85,L+.86,h-f-.05,14,[.36,.22,.18],V)}}i.lootAt(-c+1.3,L+.03,h-1.1),i.lootAt(c*.35,L+.03,it+.9>h-.8?h-1.2:(it+h)/2),i.lootAt(c-1.4,L+.03,(-h+it)/2+(y?.9:0)),t>8&&i.lootAt(-c*.2,L+.03,it+1.1)}let M=n*(u+.22);if(s.tile){i.box(-c-.3,M,-h-.3,c+.3,M+.16,h+.3,4,[.9,.86,.78]);let P=6,L=Math.min(2.5,c-.8);for(let U=0;U<P;U++){let k=U/P;i.box(-c-.3+k*L,M+.16+U*.26,-(h+.3)*(1-k),c+.3-k*L,M+.16+(U+1)*.26,(h+.3)*(1-k),7,[1,1,1],U?{nd:1}:{hip:[L,P*.26]})}}else{let L=s.par||.95;i.box(-c,M,h-.16,c,M+L,h,m,o),i.box(-c,M,-h,c,M+L,-h+.16,m,o),i.box(c-.16,M,-h+.16,c,M+L,h-.16,m,o),i.box(-c,M,-h+.16,-c+.16,M+L,h-.16,m,o);for(let U of[[-c-.04,h-.16-.04,c+.04,h+.04],[-c-.04,-h-.04,c+.04,-h+.16+.04]])i.box(U[0],M+L,U[1],U[2],M+L+.07,U[3],4,[.95,.9,.82],{nc:1,d:1});if(r()<.75){let U=c-1.4,k=-h+1.3+(s.roofS,0);i.box(U-.55,M,k-.4,U+.55,M+.6,k+.4,6,[.8,.8,.78]),i.box(U-.5,M+.6,k-.45,U+.5,M+1.5,k+.45,14,[.88,.89,.9])}s.roofS&&i.lootAt(c*.3,M+.02,h*.3)}let w=0,S=-h+f+(y?x+1.75:e*.48),v=i.node(0,0,h+2.2),b=i.node(0,0,h-1),E=s.rooms===0||e<=6?b:i.node(c*.42,0,S),T=i.node(c*.42,0,(S-h)/2+(y?.75:0)),A=i.node(c-1.5,0,-h+1),I=i.node(c-1.5,0,-h-2);if(i.link(v,b),E!==b){let P=i.node(c*.42,0,Math.min(h-.9,S+.9));i.link(b,P,E,T)}else i.link(b,T);if(i.link(T,A,I),i.door=[v,I],i.inside=[b,T],y){let P=T;for(let L=0;L<(s.roofS?n:n-1);L++){let U=L*(u+.22),k=U+u+.22,z=i.node(p-.02+.05,U,_+x+.55),G=i.node(p+.15,U+.1,_+x/2),B=i.node(p+d+.5,k,_+x/2),q=i.node(p+d+.5,k,_+x+.75),tt=i.node(-c*.45>p+1?-c*.45:0,U,_+x+.75);if(i.link(P,tt,z,G,B,q),i.inside.push(q),L<n-1&&e>6&&s.rooms!==0){let it=i.node(c*.42,k,S),At=i.node(c*.42,k,Math.min(h-.9,S+1.2));i.link(q,it,At),i.inside.push(At)}P=q}}}var Vh={house1:{w:9.4,d:7.6,f:(i,t)=>$s(i,t.w,t.d,1,{tile:i.R()<.3,roofS:0})},house2:{w:10.6,d:9,f:(i,t)=>$s(i,t.w,t.d,2,{roofS:1,lo:i.R()<.7?4:5})},apt:{w:13.6,d:10.4,f:(i,t)=>$s(i,t.w,t.d,3,{roofS:1,lo:i.R()<.5?5:4})},shop:{w:9.8,d:7.2,f:(i,t)=>{$s(i,t.w,t.d,1,{lo:5,roofS:0,rooms:0,fl:15});let e=[[.62,.18,.14],[.14,.36,.3],[.76,.56,.2]][Math.floor(i.R()*3)];for(let s=0;s<6;s++)i.box(-t.w/2+.3+s*1.55,2.62-0,t.d/2,-t.w/2+1.8+s*1.55,2.68,t.d/2+1.3,14,s%2?[.92,.89,.82]:e,{nc:1});let n={d:1,inn:1};for(let s of[-1.3,.7]){i.box(-3.6,0,s,-.4-(s>0?1.2:0),1.7,s+.42,8,[.6,.46,.34],n);for(let r=0;r<3;r++)for(let o=0;o<7;o++)i.box(-3.5+o*.3,.45+r*.5,s-.03,-3.28+o*.3,.45+r*.5+.2+i.R()*.12,s,14,[i.R(),i.R()*.8,i.R()*.6],{...n,nc:1})}i.box(1.8,0,-.6,3.6,1,0,8,[.5,.34,.22],n)}},shed:{w:5.4,d:4.4,f:(i,t)=>{let s=[.8,.7,.56];i.box(-2.7-.05,-1.6,-2.2-.05,2.7+.05,0,2.2+.05,6,[.8,.8,.78]),i.wall(0,2.2-.09,-2.7,2.7,0,2.6,.18,[js(.6,1.3)],8,8,s,s,-1),i.wall(0,-2.2+.09,-2.7,2.7,0,2.6,.18,[Ks(0,null,1.2)].map(a=>({...a,sh:0})),8,8,s,s,1),i.wall(1,2.7-.09,-2.2+.18,2.2-.18,0,2.6,.18,[],8,8,s,s,-1),i.wall(1,-2.7+.09,-2.2+.18,2.2-.18,0,2.6,.18,[],8,8,s,s,1),i.box(-2.7-.3,2.6,-2.2-.3,2.7+.3,2.7,2.2+.3,9,[.55,.42,.36]),i.box(-2.7+.3,0,-2.2+.35,-2.7+1.2,.8,-2.2+1.2,8,[.8,.7,.5],{d:1,inn:1}),i.lootAt(-1.3,.02,.6),i.lootAt(1.3,.02,-.9);let r=i.node(.6,0,2.2+1.8),o=i.node(.6,0,.2);i.link(r,o),i.door=[r],i.inside=[o]}},ware:{w:24,d:13,f:(i,t)=>{let s=[[.62,.66,.66],[.5,.36,.28],[.46,.54,.46]][Math.floor(i.R()*3)],r=[{a:-9,b:-4.5,y0:0,y1:4.2,k:1},{a:4.5,b:9,y0:0,y1:4.2,k:1}];i.box(-12-.1,-2,-6.5-.1,12+.1,0,6.5+.1,6,[.82,.82,.8]),i.wall(0,6.5-.12,-12,12,0,6,.24,r,9,9,s,s,-1),i.wall(0,-6.5+.12,-12,12,0,6,.24,[js(0,1.5),Ks(-7,0,2,3.4,4.6),Ks(7,0,2,3.4,4.6)].map(g=>({...g,sh:0})),9,9,s,s,1),i.wall(1,12-.12,-6.5+.24,6.5-.24,0,6,.24,[js(-2,1.4)],9,9,s,s,-1),i.wall(1,-12+.12,-6.5+.24,6.5-.24,0,6,.24,[],9,9,s,s,1),i.box(-12-.4,6,-6.5-.4,12+.4,6.18,6.5+.4,9,[.5,.48,.46],{inn:1});for(let g=0;g<4;g++)i.box(-12-.3+0,6.18+g*.3,-(6.5+.3)*(1-g/4),12+.3,6.18+(g+1)*.3,(6.5+.3)*(1-g/4),9,[.52,.5,.47]);i.box(-12+.3,2.9,-6.5+.3,-12+2.6,3.05,6.5-.3,8,[.6,.5,.4],{inn:1});for(let g=0;g<15;g++)i.box(-12+2.6+(14-g)*.28,g*.2,-6.5+.4,-12+2.9+(14-g)*.28,(g+1)*.2,-6.5+1.5,8,[.6,.5,.4],{inn:1,d:1});i.box(-12+2.56,3.05,-6.5+1.6,-12+2.62,4,6.5-.3,9,[.7,.6,.2],{d:1,inn:1});let o=i.R;for(let[g,y]of[[-2,-1],[2.6,1.2],[8.6,-3.6],[-1,3.6],[7.4,2.4]]){let p=1+o()*.5;i.box(g-p/2,0,y-p/2,g+p/2,p,y+p/2,8,[.9,.78,.6],{inn:1}),o()<.5&&i.box(g-p/2+.1,p,y-p/2+.1,g+p/2-.3,p+.8,y+p/2-.3,8,[.8,.7,.52],{inn:1})}for(let[g,y]of[[-10.6,3],[-10.6,-1.6]])i.lootAt(g,3.07,y);for(let[g,y]of[[0,0],[5,-2],[9.6,4.6],[-6,0],[-3.4,4.6],[6,4.4]])i.lootAt(g,.02,y);let a=i.node(-6.7,0,6.5+2.6),l=i.node(-6.7,0,3),c=i.node(6.7,0,6.5+2.6),h=i.node(5.2,0,3.4),f=i.node(0,0,-6.5-2.2),u=i.node(0,0,-4.6),m=i.node(0,0,1.4);i.link(a,l,m,h,c),i.link(f,u,m),i.door=[a,c,f],i.inside=[l,m,h,u]}},barr:{w:17,d:7.4,f:(i,t)=>{let s=[.8,.82,.72],r=[.78,.82,.76];i.box(-8.5-.1,-2,-3.7-.1,8.5+.1,0,3.7+.1,6,[.82,.82,.8]);let o=[-6.4,-3.6,3.6,6.4].map(g=>({...Ks(g,0,1.2),sh:0}));i.wall(0,3.7-.12,-8.5,8.5,0,3,.24,[js(0,1.3),...o],6,5,s,r,-1),i.wall(0,-3.7+.12,-8.5,8.5,0,3,.24,[js(5,1.2),...o.slice(0,2)],6,5,s,r,1),i.wall(1,8.5-.12,-3.7+.24,3.7-.24,0,3,.24,[{...Ks(0,0),sh:0}],6,5,s,r,-1),i.wall(1,-8.5+.12,-3.7+.24,3.7-.24,0,3,.24,[{...Ks(0,0),sh:0}],6,5,s,r,1),i.box(-8.5-.4,3,-3.7-.4,8.5+.4,3.2,3.7+.4,6,[.62,.66,.56],{inn:1}),i.wall(1,-2,-3.7+.24,3.7-.24,0,3,.16,[Va(.6)],5,5,r,r,0);let a={d:1,inn:1};for(let g=0;g<3;g++)for(let y of[.35,1.35])i.box(-8.5+.4+g*2.05,y,-3.7+.4,-8.5+2.2+g*2.05,y+.08,-3.7+1.25,9,[.4,.44,.36],a),i.box(-8.5+.42+g*2.05,y+.08,-3.7+.42,-8.5+2.18+g*2.05,y+.22,-3.7+1.23,14,[.44,.46,.36],{...a,nc:1});i.box(2.6,.74,-.6,4.6,.8,.5,8,[.5,.4,.3],a),i.lootAt(-5,.02,1.2),i.lootAt(-3.4,.02,-.6),i.lootAt(1.2,.02,-1.6),i.lootAt(6.8,.02,1.6),i.lootAt(3.6,.82,0);let l=i.node(0,0,3.7+2.2),c=i.node(0,0,1.6),h=i.node(5,0,-2.2),f=i.node(5,0,-3.7-2),u=i.node(-2,0,.6),m=i.node(-4.4,0,.6);i.link(l,c,u,m),i.link(c,i.node(1.6,0,-1.8),h,f),i.door=[l,f],i.inside=[c,m,h]}},tower:{w:4.2,d:4.2,f:(i,t)=>{let e=[.56,.48,.38],n=5.6;for(let c of[-1,1])for(let h of[-1,1])i.box(c*1.7-.13,-2,h*1.7-.13,c*1.7+.13,n+2.6,h*1.7+.13,8,e);i.box(-2,n,-2,2,n+.14,.75,8,[.7,.6,.46]),i.box(-2,n,.75,.2,n+.14,2,8,[.7,.6,.46]);for(let[c,h,f,u]of[[-2,-2,2,-1.9],[-2,1.9,.2,2],[-2,-2,-1.9,2],[1.9,-2,2,.8]])i.box(c,n+.14,h,f,n+1.15,u,8,e);i.box(-2.3,n+2.6,-2.3,2.3,n+2.72,2.3,9,[.44,.46,.4]);let s=28;for(let c=0;c<s;c++)i.box(1.55-0,0+c*n/s,5.6-c*.165-0,2.4+0,(c+1)*n/s+(c===s-1?.14:0),5.78-c*.165,8,[.62,.52,.4],{d:c%2});i.box(.2,n,.75,2.4,n+.14,1.3,8,[.7,.6,.46]),i.lootAt(-.8,n+.16,-.6),i.lootAt(.6,n+.16,.2);let r=i.node(2,0,6.8),o=i.node(2,.1,5.7),a=i.node(2,n+.14,1.05),l=i.node(0,n+.14,0);i.link(r,o,a,l),i.door=[r],i.inside=[l]}},school:{w:32,d:11.6,f:(i,t)=>{$s(i,32,11.6,2,{roofS:1,lo:5,col:[.98,.92,.76],H:3.3,sp:2.7,fl:15});let e={d:1,inn:1};for(let n=0;n<2;n++)for(let s=0;s<8;s++){let r=-13+s%4*2,o=1+Math.floor(s/4)*1.8,a=n*3.52;i.box(r,a+.7,o,r+1.1,a+.75,o+.5,8,[.7,.54,.36],e),i.box(r+.5,a,o+.2,r+.6,a+.7,o+.3,9,[.3,.3,.32],{...e,nc:1})}for(let n=0;n<2;n++)for(let s of[-10,-4,5,11])i.lootAt(s,n*3.52+.03,3.9)}},gas:{w:13,d:9,f:(i,t)=>{i.box(-6.5,-1.6,-4.5,6.5,0,4.5,6,[.78,.78,.77]);for(let s of[-4.4,4.4])for(let r of[-2.6,2.6])i.box(s-.2,0,r-.2,s+.2,4.4,r+.2,14,[.86,.86,.84]);i.box(-6.3,4.4,-4.3,6.3,5.1,4.3,14,[.9,.89,.86]),i.box(-6.34,4.5,-4.34,6.34,4.8,4.34,14,[.72,.22,.14],{nc:1});for(let s of[-2,2]){i.box(s-1.5,0,-.45,s+1.5,.16,.45,6,[.9,.9,.88]);for(let r of[-.8,.8])i.box(s+r-.32,.16,-.25,s+r+.32,1.8,.25,14,[.86,.85,.82]),i.box(s+r-.24,1.1,-.27,s+r+.24,1.6,.27,14,[.1,.12,.14],{nc:1,d:1})}i.lootAt(-5,.02,0),i.lootAt(5,.02,1);let e=i.node(0,0,6.4),n=i.node(0,0,1.6);i.link(e,n),i.door=[e],i.inside=[n]}},keep:{w:17,d:13,f:(i,t)=>$s(i,17,13,2,{roofS:1,lo:4,li:4,col:[.95,.89,.78],H:3.7,sp:4.2,fl:10,par:1.15})},ftower:{w:6.4,d:6.4,f:(i,t)=>{$s(i,6.4,6.4,2,{roofS:1,lo:4,li:4,col:[.93,.87,.76],H:3,sp:4,fl:10,rooms:0,par:1.2})}}};var Lt={ar:{n:"عاصفة",a:"a556",dmg:40,v:880,rpm:700,mag:30,ext:40,rel:2.2,rec:[.4,.2],hip:2.3,ads:.14,auto:1,far:120,t:.2,zm:1.25,snd:"ar",lo:1},ak:{n:"زلزال",a:"a762",dmg:47,v:715,rpm:600,mag:30,ext:40,rel:2.4,rec:[.58,.3],hip:2.7,ads:.19,auto:1,far:110,t:.22,zm:1.25,snd:"ak",lo:1},smg:{n:"نحلة",a:"a9",dmg:34,v:400,rpm:850,mag:30,ext:40,rel:1.9,rec:[.27,.16],hip:1.7,ads:.24,auto:1,far:50,t:.16,zm:1.2,snd:"smg",lo:1},sniper:{n:"نسر",a:"a762",dmg:79,v:760,rpm:38,mag:5,ext:10,rel:3,rec:[2.6,.5],hip:5,ads:.02,far:400,t:.32,zm:4,bolt:1,hs:2.5,snd:"sniper",sc:1},shotgun:{n:"رعد",a:"a12",dmg:24,v:370,rpm:70,mag:5,ext:8,rel:3.2,rec:[2.2,.6],hip:3,ads:2.4,pel:9,far:14,t:.2,zm:1.15,bolt:1,hs:1.5,snd:"shotgun"},dmr:{n:"شهاب",a:"a556",dmg:56,v:990,rpm:260,mag:10,ext:20,rel:2.5,rec:[1.15,.35],hip:4,ads:.04,far:260,t:.28,zm:4,snd:"dmr",sc:1},pistol:{n:"وفي",a:"a9",dmg:35,v:380,rpm:400,mag:15,ext:20,rel:1.6,rec:[.75,.3],hip:1.9,ads:.45,far:30,t:.14,zm:1.15,small:1,snd:"pistol"}},on={a556:{n:"رصاص 5.56",s:30,w:.5},a762:{n:"رصاص 7.62",s:30,w:.7},a9:{n:"رصاص 9 مم",s:30,w:.4},a12:{n:"خرطوش",s:10,w:1.2},bandage:{n:"ضماد",s:5,w:2,t:3.5,hp:12,cap:75},aid:{n:"إسعاف أولي",s:1,w:10,t:5,hp:75,cap:75},medkit:{n:"حقيبة طبية",s:1,w:20,t:7,hp:100,cap:100},drink:{n:"مشروب طاقة",s:1,w:4,t:3,boost:40},frag:{n:"قنبلة",s:1,w:12},smoke:{n:"قنبلة دخان",s:1,w:10},rds:{n:"منظار نقطة",att:"sc"},scope4:{n:"منظار 4x",att:"sc"},supp:{n:"كاتم صوت",att:"supp"},ext:{n:"مخزن موسّع",att:"ext"},vest:{n:"درع",gear:1},helm:{n:"خوذة",gear:1},pack:{n:"شنطة",gear:1}},Wh=[0,.3,.4,.55],So={vest:[0,200,220,250],helm:[0,80,150,230]},qa=[90,170,230,280],wo=[[0,80,300,.6],[70,65,165,1],[50,48,88,2.2],[40,36,42,4.5],[26,28,16,8],[15,24,0,12]],qd=["غيث","سند","نجم","صخر","ليث","راكان","سراج","تيم","كرم","زين","يمان","رعد الجبل","القناص","ابو العز","نمر","فارس","بدر","صقر","ريان","هيثم","جاد","عمر","نورس","حسام","سيف","طارق","كنان","مجد","ذيب","اوس","خالد","مهند","وسام","عاصي","يزن","شادي","رامي","سامر","هادي","باسل","نضال","قصي","لؤي","غسان","مالك","ابو صخر"],Xd=["ميار","جود","شام","ديمة","تالا","رند","لين","سلمى","يارا","دانا","حلا","ماسة","ورد"],Yd=["b0","b1","b2","b3","b4","b5","b6","b7","b8","b9"],Qs=i=>i.tag==="l"||i.tag==="b3"||i.tag==="b7",qh=[[.3,.32,.21],[.36,.29,.19],[.15,.18,.26],[.34,.12,.1],[.3,.3,.3],[.14,.14,.15],[.42,.37,.28],[.18,.27,.2],[.46,.44,.39],[.2,.26,.32],[.38,.23,.11]],Xh=[[.16,.18,.24],[.27,.24,.17],[.13,.13,.14],[.31,.27,.19],[.19,.21,.15],[.24,.24,.25]],Yh=50;var Xa=class{constructor(t,e,n){this.W=t,this.p=n;let s=Math.hypot(n.x-e.x,n.z-e.z);this.c=s<13?.32:.6,this.lim=s<13?2600:5200,this.ox=e.x,this.oz=e.z,this.H=[],this.G=new Map,this.n=0;let r={i:0,j:0,y:e.y,g:0,pr:null,x:e.x,z:e.z};this.best=r,this.bh=s,r.f=s,this.push(r),this.G.set(this.key(0,0,e.y),r),this.tol=s<13?.45:1.1}key(t,e,n){return(t+500)*1e5+(e+500)*100+Math.round(n/1.4)%90}push(t){let e=this.H,n=e.length;for(e.push(t);n;){let s=n-1>>1;if(e[s].f<=t.f)break;e[n]=e[s],n=s}e[n]=t}pop(){let t=this.H,e=t[0],n=t.pop();if(t.length){let s=0;for(;;){let r=2*s+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=n.f))break;t[s]=t[r],s=r}t[s]=n}return e}run(t){let e=this.W,n=this.p,s=this.c;for(;t-- >0;){if(!this.H.length||this.n++>this.lim)return this.out(this.bh<1.4?this.best:null);let r=this.pop();if(r.done)continue;r.done=1;let o=Math.hypot(r.x-n.x,r.z-n.z),a=n.y===void 0?0:Math.abs(n.y-r.y);if(o<this.tol&&a<.8)return this.out(r);o+a<this.bh&&(this.bh=o+a,this.best=r);for(let l=-1;l<2;l++)for(let c=-1;c<2;c++){if(!l&&!c)continue;let h=r.i+l,f=r.j+c,u=this.ox+h*s,m=this.oz+f*s,g=e.ground(u,m,r.y,.43);if(g-r.y>.44||r.y-g>1.3)continue;let y=this.key(h,f,g),p=r.g+(l&&c?1.414:1)*s+Math.abs(g-r.y)*.3,d=this.G.get(y);if(d&&d.g<=p+1e-6)continue;if(!d){let _={x:u,z:m};if(e.terr(u,m)<-.9||e.slide(_,.27,g+.44,g+1.6)){this.G.set(y,{g:-1});continue}let M={x:(u+r.x)/2,z:(m+r.z)/2};if(s>.4&&e.slide(M,.2,Math.max(g,r.y)+.44,g+1.6))continue}let x={i:h,j:f,y:g,g:p,pr:r,x:u,z:m};x.f=p+Math.hypot(u-n.x,m-n.z)*1.15,this.G.set(y,x),this.push(x)}}}out(t){if(!t)return null;let e=[];for(let s=t;s.pr;s=s.pr)e.unshift(s);let n=[];for(let s=0;s<e.length;s++){let r=e[s-1],o=e[s],a=e[s+1];(!a||!r||a.i-o.i!==o.i-r.i||a.j-o.j!==o.j-r.j||s%6===5)&&n.push({x:o.x,z:o.z,y:o.y,in:1,nav:1})}return n}};var tr=(i,t,e)=>i<t?t:i>e?e:i,mi=i=>(i=(i+Math.PI)%6.283185307,i<0?i+Math.PI:i-Math.PI),Ya=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),cg=[{re:.95,er:3.6,tr:3.2,bu:.75},{re:.65,er:2.3,tr:4.4,bu:1},{re:.55,er:2,tr:5,bu:1.08}],hg=[{rg:72,cap:1,miss:1.7,wait:.55,bu:.62},{rg:80,cap:1,miss:1.5,wait:.46,bu:.68},{rg:96,cap:2,miss:1.15,wait:.32,bu:.8}],Zh=[1.62,1.12,.36];function jd(i,t,e){let n=i._adj||(i._adj=i.nodes.map((a,l)=>i.edges.flatMap(([c,h])=>c===l?[h]:h===l?[c]:[]))),s=new Map([[t,-1]]),r=[t];for(;r.length;){let a=r.shift();if(a===e)break;for(let l of n[a])s.has(l)||(s.set(l,a),r.push(l))}if(!s.has(e))return null;let o=[];for(let a=e;a!==-1;a=s.get(a))o.unshift(a);return o}var Ja=(i,t)=>{let e=i.nodes[t],n=i.wp(e[0],e[1],e[2]);return{x:n[0],y:n[1],z:n[2],in:1}};function $h(i,t,e){let n=-1,s=1e9,r=e?i.door:i.nodes.keys();for(let o of r){let a=Ja(i,o),l=Math.hypot(a.x-t.x,a.z-t.z)+Math.abs(a.y-t.y)*4;l<s&&(s=l,n=o)}return n}var $a=(i,t)=>i.W.homes.find(e=>{if(!e.b||!e.b.nodes.length||!e.b.door)return!1;let n=t.x-e.x,s=t.z-e.z;return Math.abs(n*e.b.c-s*e.b.s)<e.w/2+.1&&Math.abs(n*e.b.s+s*e.b.c)<e.d/2+.1});function ug(i,t){let e=$a(i,t);if(!e)return[];let n=e.b,s=$h(n,t),r=$h(n,t,1),o=jd(n,s,r);return o?o.map(a=>Ja(n,a)):[]}function Zd(i,t,e){let n=e.b,s=i.R;if(!n||!n.door||!n.nodes.length)return[{x:e.x,z:e.z,y:e.y}];let r=$h(n,t,1),o=[Ja(n,r)];o[0].in=0;let a=r,l=n.nodes.map((h,f)=>f).filter(h=>!n.door.includes(h)),c=[];for(;l.length;){let h=0,f=null;for(let u=0;u<l.length;u++){let m=jd(n,a,l[u]);m&&(!f||m.length<f.length)&&(f=m,h=u)}if(!f)break;for(let u of f.slice(1))c.push({...Ja(n,u),look:1});a=l.splice(h,1)[0]}return o.concat(c)}var To=(i,t,e,n)=>{let s=t.ai;s.path=[...$a(i,t)&&e[0]&&!e[0].same?ug(i,t):[],...e],s.kind=n,s.stuck=0,s.dt=0};function Tr(i,t,e,n,s){let r=t.ai,o=i.W,a=e.x-t.x,l=e.z-t.z,c=Math.hypot(a,l)||1e-4,h=Math.atan2(a,l);if(r.pt+=s,r.pt>.9){let f=Math.hypot(t.x-r.lx,t.z-r.lz);if(f<.55&&!t.clip){if(r.stuck++,e===r.path[0]&&!r.fs){let u=e;if(c>44){u=null;for(let m=0;m<8&&!u;m++){let g=h+(m%2?1:-1)*m*.14,y=t.x+Math.sin(g)*38,p=t.z+Math.cos(g)*38;o.terr(y,p)>0&&!o.slide({x:y,z:p},.4,o.ground(y,p)+.4,o.ground(y,p)+1.6)&&(u={x:y,z:p})}}u&&(r.fs=new Xa(o,t,u),r.fp0=e,r.fq=u)}r.stuck%3===2&&(t.in.jump=1),r.det=(i.R()<.5?-1:1)*(.9+i.R()*1.2),r.detT=e.in?.35:.7+i.R()*.8}else f>1.5&&(r.stuck=0);r.lx=t.x,r.lz=t.z,r.pt=0}if(r.fs)if(r.path[0]!==r.fp0)r.fs=null;else{let f=r.fs.run(70);f!==void 0&&(r.fs=null,r.detT=0,f&&f.length?(r.path=r.fq===e?[...f,...r.path.slice(1)]:[...f,...r.path],r.fq===e&&e.look&&(f[f.length-1].look=1)):r.path.length>1?r.path.shift():(r.path=[],r.wait=0))}if(r.detT>0)r.detT-=s,h+=r.det;else if(!e.in){if(r.ft=(r.ft||0)-s,r.ft<=0){r.ft=.22+i.R()*.1;let f=Math.min(n?3.4:2.2,c),u=t.y+.75,m=g=>{let y=Math.sin(g),p=Math.cos(g);return!o.ray(t.x,u,t.z,y,Math.max(-.2,Math.min(.5,(o.terr(t.x+y*f,t.z+p*f)-o.terr(t.x,t.z))/f)),p,f,1).hit&&!o.ray(t.x+p*.3,u,t.z-y*.3,y,0,p,f*.7,1).hit&&o.terr(t.x+y*6,t.z+p*6)>-.7};if(r.off=0,m(h))i.R()<.04&&(r.side=0);else{let g=r.side||(r.side=i.R()<.5?1:-1),y=0;for(let p of[.45,.9,1.35,1.9,2.5]){for(let d of[g,-g])if(m(h+p*d)){r.off=p*d,r.side=d,y=1;break}if(y)break}y||(t.in.jump=1)}}h+=r.off||0}return r.mv=h,r.run=n,c}var Ka=(i,t,e,n,s)=>{let r=mi(t-i.yaw);return i.yaw=mi(i.yaw+tr(r,-n*s,n*s)),i.pitch+=tr(e-i.pitch,-n*.7*s,n*.7*s),Math.abs(r)};function Qd(i,t,e){let n=i.R,s=i.W,r=t.in,o=t.ai||(t.ai={path:[],kind:"",see:null,st:0,pt:0,lx:t.x,lz:t.z,stuck:0,tk:n()*.3,vis:0,houses:0,seen:{},det:0,detT:0,off:0,wait:0,side:0,id:0});if(r.fire=r.ads=r.run=0,r.x=r.z=0,t.dummy)return;if(t.mode==="dive"||t.mode==="chute"){let M=t.fly,w=M&&M.h;if(M&&i.t<M.t&&t.mode==="dive"&&w.mode==="dive"&&t.y-Math.max(0,i.W.terr(t.x,t.z))>78){let b=w.x+w.vx*1.1+M.x-t.x,E=w.z+w.vz*1.1+M.z-t.z,T=Math.hypot(b,E),A=t.y-w.y-M.y;t.yaw=mi(t.yaw+tr(mi(Math.atan2(b,E)-t.yaw),-1.6*e,1.6*e)),r.z=tr(T/31,0,1),r.x=Math.sin(i.t*.8+t.id*2.3)*.25;let I=A>5?-.95:A<-3?0:tr(w.pitch,-.9,0);t.pitch+=(I-t.pitch)*Math.min(1,e*2.5),o.lx=t.x,o.lz=t.z;return}r.x=0;let S=t.drop,v=Math.hypot(S.x-t.x,S.z-t.z);t.yaw=mi(t.yaw+tr(mi(Math.atan2(S.x-t.x,S.z-t.z)-t.yaw),-2*e,2*e)),r.z=v>14?1:v>5?.4:0,t.pitch=v<60&&t.mode==="dive"?-.7:0,t.mode==="dive"&&t.oh>62&&t.y-Math.max(0,i.W.terr(t.x,t.z))<t.oh&&(r.jump=1),o.lx=t.x,o.lz=t.z;return}let a=t.K||cg[i.lv],l=hg[i.lv],c=.75+t.sk*.5,h=i.gun(t),f=h&&Lt[h.k];if(o.tk-=e,o.tk<=0){o.tk=.2+n()*.08;let M=[t.x,t.y+Zh[t.stance],t.z],w=null,S=1e9;for(let v of i.A){if(v===t||!v.alive||v.mode==="plane"||v.team>=0&&v.team===t.team)continue;let b=Ya(t,v);if(b>230||o.skip&&o.skip[v.id]>i.t)continue;let E=Math.abs(mi(Math.atan2(v.x-t.x,v.z-t.z)-t.yaw)),T=o.see===v.id&&i.t-o.last<4,A=Math.hypot(v.vx,v.vz),I=T?220:(v.bot?i.t<200?62:88:l.rg*(f&&f.sc?1.5:1))*[1,.75,.45][v.stance]*(A>4?1.1:A<.4?.8:1)*(i.t-(v.nf||0)<.6?1.5:1);if(v.mode!=="ground"&&(I=60),b>I||E>(T?1.9:1.05)&&b>(A>4?14:5)||!T&&n()>1.25-b/I||!v.bot&&o.see!==v.id&&b>13&&!(v===t.lastBy&&i.t-t.hurtT<5)&&i.A.reduce((U,k)=>U+(k!==t&&k.alive&&k.bot&&k.ai&&k.ai.see===v.id&&i.t-k.ai.last<5?1:0),0)>=l.cap)continue;let P=b*(v===t.lastBy&&i.t-t.hurtT<4?.4:1)*(T?.7:1)*(v.down?3:1);if(P>=S)continue;let L=[v.x,v.y+Zh[v.stance]-.25,v.z];i.smoky(M,L)||!s.sees(M,L)&&!s.sees(M,[v.x,v.y+Zh[v.stance]*.5,v.z])||(w=v,S=P)}w&&w.bot&&t.bot&&o.see!==w.id&&S>5&&i.zone.ph<5&&i.t-t.hurtT>3&&n()<.88-i.zone.ph*.13&&((o.skip||(o.skip={}))[w.id]=i.t+12+n()*10,w=null,o.see=null),w?((o.see!==w.id||i.t-o.last>5)&&(o.see=w.id,o.first=i.t,o.re=a.re*(1.3-t.sk*.5)*(.8+n()*.5)*(Ya(t,w)>60?1.35:1)+(w.bot?0:l.wait),o.ex=(n()-.5)*2,o.ey=(n()-.5)*1.4),o.last=i.t,o.vis=1,o.px=w.x,o.pz=w.z,o.py=w.y):o.vis=0}let u=o.see!=null?i.A[o.see]:null,m=u&&u.alive&&i.t-o.last<7;if(u&&!u.alive&&(o.see=null),!m&&i.t-t.hurtT<1.2&&t.hurtBy&&t.hurtBy!==t&&t.hurtBy.alive&&!o.alert&&(o.alert=i.t,o.ly=Math.atan2(t.hurtBy.x-t.x,t.hurtBy.z-t.z)+(n()-.5)*.6,o.lt=1.6),o.alert&&i.t-o.alert>3&&(o.alert=0),!m&&t.hear&&i.t-t.hear.t<.4&&t.hear.d<70&&!(o.lt>0)&&(o.ly=Math.atan2(t.hear.x-t.x,t.hear.z-t.z),o.lt=1.2+n()),m&&!t.clip&&!t.swim&&!(!fg(t)&&!i.gun(u)&&Ya(t,u)>4.5)){let M=Ya(t,u),w=o.vis;if(!h||h.n<=0&&!(t.inv[f.a]>0)){let z=t.guns.findIndex(G=>G&&(G.n>0||t.inv[Lt[G.k].a]>0));if(z>=0)i.sel(t,z);else if(M<9&&!i.gun(u)){Tr(i,t,u,1,e),r.run=M>3?1:0,r.z=M>1.1?1:0,t.yaw=Math.atan2(u.x-t.x,u.z-t.z),t.pitch=-.05,M<1.7&&(r.fire=1),t.cur=-1;return}else{if(!o.flee||i.t>o.flee){o.flee=i.t+3;let G=Math.atan2(t.x-u.x,t.z-u.z)+(n()-.5);o.fp={x:t.x+Math.sin(G)*26,z:t.z+Math.cos(G)*26}}Tr(i,t,o.fp,1,e),Jh(t,o,1,5,e);return}}if(h&&f){let z=$d(i,t,M);z!==t.cur&&!t.act&&i.t-(o.sw||0)>4&&(o.sw=i.t,i.sel(t,z))}h&&h.n<=0&&i.reload(t),t.hp<38&&!w&&i.t-o.last>1&&Za(t)&&i.heal(t,Za(t));let S=Math.max(0,i.t-o.first),v=a.er/c*(.32+.68*Math.exp(-S/1.7))*(u.bot?.8:1+l.miss*Math.exp(-S/2.4))*(1+Math.hypot(u.vx,u.vz)*.1)*(i.t-t.hurtT<.5?1.5:1)*(u.stance===2?1.2:1);n()<e*2.2&&(o.ex=(n()-.5)*2,o.ey=(n()-.5)*1.6);let b=i.eye(t),E=f?M/f.v:0,T=(w?u.x:o.px)+u.vx*E,A=(w?u.z:o.pz)+u.vz*E,I=(w?u.y:o.py)+(u.down?.3:[1.18,.85,.28][u.stance])+(f?4.9*E*E:0)+(t.sk>.7&&M<60?.22:0),P=Math.hypot(T-b[0],A-b[2]),L=Math.atan2(T-b[0],A-b[2])+o.ex*v*.01745,U=Math.atan2(I-b[1],P)+o.ey*v*.01745*.7,k=Ka(t,L,tr(U,-1.2,1.2),a.tr*c,e);if(r.ads=M>9&&w?1:0,w&&S>o.re&&k<.1+1.2/Math.max(M,4)&&f){o.bt=(o.bt||0)-e;let z=f.auto&&M<45,G=a.bu*(u.bot?1:l.bu);o.bt<=0&&(o.bn=o.bn?0:1,o.bt=o.bn?(z?.5+n()*.9:.28+n()*.3)*G:(.25+M*.006+n()*.35)/G),o.bn&&(!(M>14)||t.ads>.75)&&(r.fire=f.auto?1:t.held?0:1)}if(o.ct=(o.ct||0)-e,o.ct<=0&&(o.ct=.7+n()*1.3,o.sd=n()<.4?-o.sd||1:n()<.5?1:-1,o.fw=M>90?.3:M<7?-.4:n()<.4?.5:0,(t.hp<45||i.t-t.hurtT<1&&n()<.5)&&(o.cv=dg(i,t,u)),M>35&&t.stance===0&&n()<.35?i.setStance(t,1):M<14&&t.stance&&i.setStance(t,0)),o.cv)if(Tr(i,t,o.cv,1,e)<1)o.cv=null;else{let G=mi(o.mv-t.yaw);r.x=Math.sin(G),r.z=Math.cos(G);return}if(w){let z=t.stance&&M>35?.35:.9;r.x=o.sd*z,r.z=o.fw||0;let G=t.yaw+Math.atan2(r.x,r.z),B=Math.sin(G),q=Math.cos(G);s.ray(t.x,t.y+.7,t.z,B,0,q,1,1).hit&&(o.sd*=-1,r.x=0),$a(i,t)&&(r.z=0,r.x*=.5)}else if(i.t-o.last>1.4&&t.hp>50&&t.sk>.35){Tr(i,t,{x:o.px,z:o.pz},0,e);let z=mi(o.mv-t.yaw);r.x=Math.sin(z)*.8,r.z=Math.cos(z)*.8}return}if(o.cv=null,t.stance&&!t.act&&i.t-(o.last||0)>9&&o.wait<=0&&i.setStance(t,0),h&&h.n<Lt[h.k].mag*.5&&!t.act&&i.reload(t),h&&!t.act){let M=$d(i,t,60);M!==t.cur&&!(o.sw>i.t-6)&&(o.sw=i.t,i.sel(t,M))}let g=i.zone,y=t.out||g.mode==="go"&&Math.hypot(t.x-g.nx,t.z-g.nz)>g.nr;if(t.hp<70&&!t.act&&!y&&i.t-t.hurtT>2&&Za(t)&&i.heal(t,Za(t)),t.act&&t.act.n==="heal"){Jd(t,o,e);return}if(o.lk=(o.lk||0)-e,o.lk<=0&&!t.swim){o.lk=.3+n()*.2;let M=null,w=99,S=$a(i,t);for(let v of i.near(t.x,t.y,t.z,S?4.6:9,b=>i.useful(t,b)&&!(o.seen[b.id]>i.t))){let b=Math.hypot(v.x-t.x,v.z-t.z);b<w&&s.sees([t.x,t.y+.9,t.z],[v.x,v.y+.25,v.z])&&(M=v,w=b)}o.it=M,o.itT=i.t}if(o.it&&i.items.has(o.it.id)){let M=o.it,w=Math.hypot(M.x-t.x,M.z-t.z);if(w<1.05)i.take(t,M),i.items.has(M.id)&&(o.seen[M.id]=i.t+60),o.it=null;else{i.t-(o.itS&&o.itS[0]===M.id?o.itS[1]:(o.itS=[M.id,i.t])[1])>6&&(o.seen[M.id]=i.t+90,o.it=null),Tr(i,t,{x:M.x,z:M.z,in:1},0,e),Jh(t,o,0,w,e);return}}if(o.path.length)y&&o.kind!=="zone"&&i.R()<e&&(o.path=[],Kd(i,t,o,y));else{if(o.wait>0&&!y){o.wait-=e,Jd(t,o,e),t.stance===0&&o.wait>4&&h&&i.setStance(t,1);return}Kd(i,t,o,y)}let p=o.path[0];if(!p)return;let d=Math.hypot(p.x-t.x,p.z-t.z),x=!p.in&&(d>9||o.path.length>1)&&!(o.lt>0);Tr(i,t,p,x,e);let _=o.path.length===1;d<(p.in?.55:_?1.6:1.3)?(o.path.shift(),o.stuck=0,p.look&&(o.lk=0),_&&(o.wait=o.kind==="loot"?.4:o.kind==="hold"?6+n()*16:1.5+n()*4,o.kind==="loot"&&o.houses++)):o.stuck>6&&(o.path=[],o.stuck=0,o.wait=0),Jh(t,o,x,d,e)}function Jh(i,t,e,n,s){if(t.lt>0){t.lt-=s,Ka(i,t.ly,0,4.5,s);let o=mi(t.mv-i.yaw);i.in.x=Math.sin(o),i.in.z=Math.cos(o);return}Ka(i,t.mv,0,6.5,s);let r=mi(t.mv-i.yaw);i.in.x=Math.sin(r)*(n<.8?.5:1),i.in.z=Math.cos(r)*(n<.8?.5:1),i.in.run=e&&Math.abs(r)<.5?1:0}function Jd(i,t,e){t.la=(t.la||0)-e,t.la<=0&&(t.la=1.4+Math.random()*2.4,t.ly=i.yaw+(Math.random()-.5)*3),Ka(i,t.ly||i.yaw,0,2.2,e)}var fg=i=>i.guns.some(t=>t&&(t.n>0||i.inv[Lt[t.k].a]>0)),Za=i=>i.hp<75&&i.inv.aid?"aid":i.inv.medkit&&i.hp<60?"medkit":i.hp<75&&i.inv.bandage?"bandage":null;function $d(i,t,e){let n=t.cur,s=-1;return t.guns.forEach((r,o)=>{if(!r)return;let a=Lt[r.k];if(!(r.n+(t.inv[a.a]||0)))return;let c=e<14?{shotgun:9,smg:8,ak:7,ar:7,pistol:3,dmr:3,sniper:1}[r.k]:e<80?{ar:9,ak:8.5,dmr:7,smg:6,sniper:6,pistol:2,shotgun:1}[r.k]:{sniper:9,dmr:8.5,ar:7,ak:6,smg:3,pistol:1,shotgun:.5}[r.k];o===t.cur&&(c+=.8),c>s&&(s=c,n=o)}),n}function dg(i,t,e){let n=[e.x,e.y+1.5,e.z],s=null,r=99;for(let o=0;o<12;o++){let a=o*.5236+i.R()*.3,l=3+o%3*3,c=t.x+Math.sin(a)*l,h=t.z+Math.cos(a)*l,f=i.W.ground(c,h,t.y+.3);Math.abs(f-t.y)>1.6||i.W.ray(t.x,t.y+.8,t.z,Math.sin(a),0,Math.cos(a),l,1).hit||!i.W.sees(n,[c,f+1.1,h])&&l<r&&(s={x:c,z:h},r=l)}return s}function Kd(i,t,e,n){let s=i.R,r=i.W,o=i.zone,a=i.gun(t),l=a?(t.inv[Lt[a.k].a]||0)+a.n:0,c=(g,y,p=0)=>Math.hypot(g-o.nx,y-o.nz)<o.nr-p,h=!a||l<45||!t.vest&&e.houses<3||e.houses<1+t.sk*2,f=Math.max(0,Math.hypot(t.x-o.nx,t.z-o.nz)-o.nr),u=f>0&&(o.mode==="go"||o.t<f/5+22);if(n||u&&!(h&&!a&&o.ph<1)){let g=null;for(let y=0;y<14;y++){let p=Math.atan2(t.x-o.nx,t.z-o.nz)+(s()-.5)*1.9,d=o.nr*(.25+s()*.6),x=o.nx+Math.sin(p)*d,_=o.nz+Math.cos(p)*d;if(r.terr(x,_)>.5){g={x,z:_};break}}To(i,t,[g||{x:o.nx,z:o.nz}],"zone");return}if(e.done=e.done||new Set,h||s()<.35&&o.ph<3){let g=null,y=1e9;for(let p of r.homes){if(e.done.has(p.i)||!p.b.door||!p.b.nodes.length)continue;let d=Math.hypot(p.x-t.x,p.z-t.z);if(d>260||o.ph>0&&!c(p.x,p.z))continue;let x=d*(.7+s()*.6)+(t.drop&&p.i===t.drop.h&&!e.houses?-200:0);x<y&&(y=x,g=p)}if(g){e.done.add(g.i),To(i,t,Zd(i,t,g),"loot");return}}if(s()<.45){let g=null,y=1e9;for(let p of r.homes){if(!p.b.door||!p.b.nodes.length||!c(p.x,p.z))continue;let d=Math.hypot(p.x-t.x,p.z-t.z)*(.6+s());d<y&&d<160&&(y=d,g=p)}if(g){let p=Zd(i,t,g);To(i,t,p.slice(0,2+Math.floor(s()*4)),"hold");return}}for(let g=0;g<12;g++){let y=s()*6.28,p=25+s()*70,d=t.x+Math.sin(y)*p,x=t.z+Math.cos(y)*p;if(r.terr(d,x)>1.5&&r.slope(d,x)<.8&&(c(d,x)||g>9)){To(i,t,[{x:d,z:x}],"roam");return}}To(i,t,[{x:o.nx,z:o.nz}],"zone")}var Kt=(i,t,e)=>i<t?t:i>e?e:i,kn=i=>(i=(i+Math.PI)%6.283185307,i<0?i+Math.PI:i-Math.PI),Kn=i=>(i=Kt(i,0,1),i*i*(3-2*i)),Kh=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Eo=[1.78,1.22,.55],pg=[1.62,1.12,.36],er=(i,t)=>({k:i,n:t?Lt[i].mag:0,sc:Lt[i].sc?"scope4":null,supp:0,ext:0}),Ro=i=>i.ext?Lt[i.k].ext:Lt[i.k].mag,Co=class{constructor(t,e,n){this.W=t,this.R=ys(e*77+5),this.lv=n.lv??1,this.o=n,this.t=0,this.A=[],this.bul=[],this.items=new Map,this.iid=1,this.nade=[],this.smokes=[],this.boxes=[],this.host=n.host!==!1,this.evs=[],this.phase=-1,this.place=0,this.ig=new Map,this.tick=0;let s=this.R,r=s()*6.28,o=(s()-.5)*260,a=Math.sin(r),l=Math.cos(r);this.plane={x:-a*760+l*o,z:-l*760-a*o,y:250,dx:a,dz:l,v:44,a:r,sx:0,sz:0,on:!n.noPlane},this.plane.sx=this.plane.x,this.plane.sz=this.plane.z,this.zone={x:0,z:0,r:700,x0:0,z0:0,r0:700,x1:0,z1:0,r1:700,ph:-1,t:n.zoneT??115,mode:"wait",dps:.4},this.nextZone(),n.loot!==!1&&this.genLoot()}ev(t,e,n,s,r){this.evs.push([t,e,n,s,r])}rnd(t,e){return t+this.R()*(e-t)}add(t){let e={id:this.A.length,name:"",tag:"b0",team:-1,bot:0,own:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,stance:0,hp:100,boost:0,alive:1,down:0,mode:"plane",guns:[null,null,null],cur:-1,vest:null,helm:null,pack:0,inv:{},act:null,aim:0,ads:0,want:0,sprint:0,air:0,kills:0,dmg:0,bloom:0,nf:0,shots:0,in:{x:0,z:0,run:0,fire:0,ads:0,jump:0},rp:0,ry:0,hurtT:-9,lastBy:null,land:0,peek:0,...t};return this.A.push(e),e}fill(t){let e=this.R,n=l=>{let c=l.slice();for(let h=c.length-1;h>0;h--){let f=Math.floor(e()*(h+1));[c[h],c[f]]=[c[f],c[h]]}return c},s=n(qd),r=n(Xd),o=[];for(let l=0;l<t;l++){o.length||(o=n(Yd));let c=o.pop(),h=Qs({tag:c})&&r.length?r:s,f=qh[Math.floor(e()*qh.length)],u=Xh[Math.floor(e()*Xh.length)],m=e(),g=c==="b6"?f:u;this.add({name:h.pop()||"لاعب "+(l+1),tag:c,bot:1,own:this.host?1:0,sk:e(),oh:e()<.4?62:80+e()*105,jt:0,t1:m<.3?null:[...f,.55+e()*.4],t2:m<.3?null:[...g,.5+e()*.4]})}let a=new Map;if(this.host){for(let l of this.A)if(l.bot){let c=this.plane,h=We[Math.floor(e()*We.length)],f=e()<.3,u=this.W.homes,g=f?u[Math.floor(e()*u.length)]:u.filter(p=>Math.hypot(p.x-h.x,p.z-h.z)<h.r*1.1).sort(()=>e()-.5)[0]||u[0];for(let p=0;p<40&&a.has(g.i);p++)g=u[Math.floor(e()*u.length)];a.set(g.i,1),l.drop={x:g.x+(e()-.5)*22,z:g.z+(e()-.5)*22,h:g.i};let y=(l.drop.x-c.sx)*c.dx+(l.drop.z-c.sz)*c.dz;l.jt=Kt(y-70-e()*60,230,1290)/c.v}}}spawn(t,e,n,s,r={}){let o={id:r.id||this.iid++,k:t,n:r.n||1,l:r.l||0,x:e,y:n,z:s,a:r.a??this.iid*2.4%6.28,g:r.g||null};this.items.set(o.id,o);let a=Math.floor(e/12)*1e3+Math.floor(s/12),l=this.ig.get(a);return l||this.ig.set(a,l=new Set),l.add(o),o.c=a,this.live&&!r.id&&this.ev("spawn",o),o}unspawn(t){this.items.delete(t.id);let e=this.ig.get(t.c);e&&e.delete(t)}near(t,e,n,s,r,o){let a=Math.floor((t-s)/12),l=Math.floor((t+s)/12),c=Math.floor((n-s)/12),h=Math.floor((n+s)/12),f=[];for(let u=a;u<=l;u++)for(let m=c;m<=h;m++){let g=this.ig.get(u*1e3+m);if(g)for(let y of g)(o||Math.abs(y.y-e)<1.5)&&Math.hypot(y.x-t,y.z-n)<s&&(!r||r(y))&&f.push(y)}return f}roll(t=0){let e=this.R,n=e();if(n<.36){let r=e()+t*.2;return["gun",r<.2?"pistol":r<.38?"smg":r<.5?"shotgun":r<.72?"ak":r<.9?"ar":r<.96?"dmr":"sniper"]}if(n<.5)return["ammo"];if(n<.7){let r=e(),o=e()+t*.25<.55?1:e()<.8?2:3,a=r<.36?"vest":r<.72?"helm":"pack";return[a,a==="pack"?Math.min(o,2):o]}if(n<.86){let r=e();return["heal",r<.5?"bandage":r<.72?"drink":r<.95?"aid":"medkit"]}if(n<.93)return["nade",e()<.6?"frag":"smoke"];let s=e();return["att",s<.34?"rds":s<.54?"scope4":s<.76?"ext":"supp"]}genLoot(){let t=this.R;for(let e of this.W.loot){if(t()<.06)continue;let n=We.find(o=>Math.hypot(o.x-e.x,o.z-e.z)<o.r*1.1),s=n&&/fort|camp|town|port/.test(n.k)?1:0,r=1+(t()<.5?1:0)+(s&&t()<.35?1:0);for(let o=0;o<r;o++)this.put1(this.roll(s),e.x+(o?(t()-.5)*1.1:0),e.y,e.z+(o?(t()-.5)*1.1:0))}}put1([t,e],n,s,r){let o=this.R;if(t==="gun"){this.spawn(e,n,s,r,{g:er(e,0)});let a=Lt[e].a;for(let l=0;l<2;l++)this.spawn(a,n+(o()-.5)*.7,s,r+.3+o()*.3,{n:on[a].s})}else if(t==="ammo"){let a=["a556","a762","a9","a12"][Math.floor(o()*3.4)];this.spawn(a,n,s,r,{n:on[a].s})}else t==="vest"||t==="helm"||t==="pack"?this.spawn(t,n,s,r,{l:e,n:t==="pack"?1:So[t][e]}):this.spawn(e,n,s,r,{n:e==="bandage"?5:1})}gun(t){return t.cur>=0?t.guns[t.cur]:null}weight(t){let e=0;for(let n in t.inv)e+=(on[n].w||0)*t.inv[n];return e}room(t,e){let n=on[e].w||0;return n?Math.floor((qa[t.pack]-this.weight(t))/n+1e-6):99}useful(t,e){let n=e.k;if(Lt[n])return n==="pistol"?!t.guns[2]&&!t.guns[0]:t.guns.slice(0,2).some(o=>o&&o.k===n)?!1:!t.guns[0]||!t.guns[1]?!0:t.bot?Ao[n]>Math.min(Ao[t.guns[0].k],Ao[t.guns[1].k])+1:!1;if(n==="vest"||n==="helm")return!t[n]||e.l>t[n].l||e.l===t[n].l&&e.n>t[n].d+40;if(n==="pack")return e.l>t.pack;if(on[n].att)return t.guns.some(o=>o&&this.fits(o,n));if(n[0]==="a"&&/\d/.test(n))return t.guns.some(o=>o&&Lt[o.k].a===n)&&(t.inv[n]||0)<(n==="a12"?30:t.bot?120:180)&&this.room(t,n)>0;let r={bandage:10,aid:4,medkit:2,drink:4,frag:3,smoke:2}[n]||0;return(t.inv[n]||0)<r&&this.room(t,n)>0}fits(t,e){let n=Lt[t.k];return e==="rds"?!n.sc&&!n.small&&!t.sc:e==="scope4"?!n.sc&&!n.small&&t.k!=="shotgun"&&t.k!=="smg"&&t.sc!=="scope4":e==="supp"?!t.supp&&t.k!=="shotgun":e==="ext"?!t.ext:!1}take(t,e,n){if(!this.items.has(e.id)||!t.alive||t.down)return!1;let s=e.k,r=this.R,o=(l,c)=>this.spawn(l,t.x+(r()-.5)*.8,t.y+.02,t.z+(r()-.5)*.8,c),a=0;if(Lt[s]){let l=n??(s==="pistol"?2:t.guns[0]?t.guns[1]?!t.bot&&t.cur===1?1:!t.bot&&t.cur===0||Ao[t.guns[0].k]<=Ao[t.guns[1].k]?0:1:1:0);s==="pistol"&&(l=2);let c=t.guns[l];c&&o(c.k,{g:c}),t.guns[l]=e.g||er(s),t.cur<0||t.cur===l?(t.cur=l,this.doAct(t,"switch",.55)):t.cur===2&&l<2&&t.bot&&this.sel(t,l)}else if(s==="vest"||s==="helm")t[s]&&o(s,{l:t[s].l,n:Math.max(1,Math.round(t[s].d))}),t[s]={l:e.l,d:e.n};else if(s==="pack")t.pack&&o("pack",{l:t.pack}),t.pack=e.l;else if(on[s].att){let l=[this.gun(t),...t.guns].find(h=>h&&this.fits(h,s));if(!l)return!1;let c=on[s].att;c==="sc"?(l.sc&&o(l.sc),l.sc=s):l[c]=1}else{let l=Math.min(e.n,this.room(t,s));if(l<=0)return this.ev("full",t),!1;t.inv[s]=(t.inv[s]||0)+l,a=e.n-l}return a>0?e.n=a:(this.unspawn(e),this.ev("gone",e.id)),this.ev("pick",t,e),!0}left(t,e){e&&(t.dropped??(t.dropped=new Set)).add(e.id??e)}dropInv(t,e,n){let s=t.inv[e]||0;if(n=Math.min(n,s),n<=0)return;t.inv[e]=s-n,t.inv[e]||delete t.inv[e];let r=this.W.ground(t.x,t.z,t.y);this.left(t,this.spawn(e,t.x+Math.sin(t.yaw)*.8,r+.02,t.z+Math.cos(t.yaw)*.8,{n}))}dropGun(t,e){let n=t.guns[e];n&&(t.guns[e]=null,this.left(t,this.spawn(n.k,t.x+Math.sin(t.yaw)*.8,t.y+.02,t.z+Math.cos(t.yaw)*.8,{g:n})),t.cur===e&&(t.act=null,t.cur=t.guns.findIndex(s=>s)))}doAct(t,e,n,s={}){t.act={n:e,t:0,d:n,...s}}sel(t,e){t.cur===e||e>=0&&!t.guns[e]||t.down||(t.cur=e,this.doAct(t,"switch",e===2?.45:.7),t.ads=0,this.ev("switch",t))}reload(t){let e=this.gun(t);if(!e||t.act||t.down)return;let n=Lt[e.k],s=t.inv[n.a]||0;if(e.n>=Ro(e)||s<=0)return;let r=Math.min(Ro(e)-e.n,s);this.doAct(t,"reload",n.bolt&&e.k==="shotgun"?.55*r+.4:n.rel,{need:r,e:e.n||e.k==="shotgun"?0:1}),this.ev("reload",t)}heal(t,e){if(!(t.inv[e]>0)||t.down||t.mode!=="ground"||t.act&&t.act.n!=="switch")return!1;let n=on[e];return n.cap&&t.hp>=n.cap?(this.ev("hpfull",t),!1):(this.doAct(t,"heal",n.t,{k:e}),this.ev("heal",t,e),!0)}throwN(t,e){!(t.inv[e]>0)||t.act||t.down||t.mode!=="ground"||(this.doAct(t,"throw",1.15,{k:e,done:0}),this.ev("pin",t))}endAct(t){let e=t.act;if(t.act=null,e.n==="reload"){let n=this.gun(t),s=n&&Lt[n.k];if(!n)return;let r=Math.min(Ro(n)-n.n,t.inv[s.a]||0);n.n+=r,t.inv[s.a]-=r,t.inv[s.a]<=0&&delete t.inv[s.a]}else if(e.n==="heal"){let n=on[e.k];t.inv[e.k]--,t.inv[e.k]<=0&&delete t.inv[e.k],n.hp&&(t.hp=Math.max(t.hp,Math.min(n.cap,t.hp+n.hp))),n.boost&&(t.boost=Math.min(100,t.boost+n.boost)),this.ev("healed",t)}else if(e.n==="revive"){let n=e.b;n&&n.down&&n.alive&&this.ev("revive",n,t)}}eye(t){let e=t.pk||0;return[t.x-Math.cos(t.yaw)*e*.32,t.y+pg[t.stance]+(t.down?-.1:0),t.z+Math.sin(t.yaw)*e*.32]}tryFire(t){let e=this.gun(t);if(!e||t.act||t.mode!=="ground"||t.down||t.clip||this.t<t.nf)return!1;let n=Lt[e.k];if(!n.auto&&t.held)return!1;if(e.n<=0)return t.held||this.ev("dry",t),t.held=1,t.nf=this.t+.25,t.inv[n.a]>0&&this.reload(t),!1;if(t.sprint)return t.sprint=0,t.nf=Math.max(t.nf,this.t+.14),!1;t.held=1,e.n--,t.nf=Math.max(this.t,t.nf+60/n.rpm),t.aimT=this.t+1.1,t.shots++;let s=this.eye(t),r=Math.hypot(t.vx,t.vz),o=[1,.8,.62][t.stance],a=(n.hip+(n.ads-n.hip)*Kn(t.ads))*o+r*(t.ads>.5?.1:.3)+(t.air?4:0)+t.bloom*(t.ads>.5?.05:.5)+(t.err||0),l=t.mz?t.mz:[s[0]+Math.sin(t.yaw)*.5,s[1]-.08,s[2]+Math.cos(t.yaw)*.5],c;if(t.pt){c=[t.pt[0]-l[0],t.pt[1]-l[1],t.pt[2]-l[2]];let u=Math.hypot(...c);u<1.2&&(c=[Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)],u=1),c=c.map(m=>m/u),u>25&&!n.sc&&(c[1]+=.5*9.8*u/(n.v*n.v)*(u<100?1:100/u))}else c=[Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)];if(t.mz){let u=[l[0]-s[0],l[1]-s[1],l[2]-s[2]],m=Math.hypot(...u);m>.05&&this.W.ray(s[0],s[1],s[2],u[0]/m,u[1]/m,u[2]/m,m,1).hit&&(l=s)}let h=n.pel||1;for(let u=0;u<h;u++){let m=a*.01745*Math.sqrt(Math.random())*(h>1?.8:.7),g=Math.random()*6.28,y=Math.cos(g)*m,p=Math.sin(g)*m,d=Math.cos(t.yaw),x=Math.sin(t.yaw),_=[c[0]+d*y,c[1]+p,c[2]-x*y],M=Math.hypot(..._);this.shoot(t,e.k,l,_.map(w=>w/M),n,u)}t.bloom=Math.min(5,t.bloom+(n.bolt?2:.55));let f=(t.stance===2?.55:t.stance===1?.78:1)*(t.ads>.5?1:.8);return t.rp+=n.rec[0]*f*.01745*(.85+Math.random()*.3),t.ry+=n.rec[1]*f*.01745*(Math.random()-.5)*2,this.ev("shot",t,e.k,l,c),this.noise(t,e.supp?45:260),n.bolt&&e.n>0&&this.doAct(t,"bolt",n.rpm<50?1.15:.62),!0}noise(t,e){for(let n of this.A)if(n.bot&&n.own&&n.alive&&n!==t&&n.team!==t.team){let s=Kh(t,n);s<e&&(n.hear={x:t.x+(this.R()-.5)*s*.25,z:t.z+(this.R()-.5)*s*.25,y:t.y,t:this.t,d:s,by:t.id})}}shoot(t,e,n,s,r,o,a){this.bul.push({x:n[0],y:n[1],z:n[2],vx:s[0]*r.v,vy:s[1]*r.v,vz:s[2]*r.v,a:t,k:e,t:0,s:[...n],tr:o<2&&o===0,ghost:a||0,w:new Set})}caps(t){let e=t.rig;if(e&&t.rigT>this.t-.2){let a=c=>e.j(c),l=e.at(21,[0,.075,.02]);return[[l,l,.125,0],[a(9),a(11),.185,1],[a(11),a(20),.17,1],[a(0),a(9),.175,1],[a(1),a(2),.1,2],[a(5),a(6),.1,2],[a(2),a(3),.07,2],[a(6),a(7),.07,2],[a(14),a(15),.065,2],[a(17),a(18),.065,2],[a(15),a(16),.055,2],[a(18),a(19),.055,2]]}let n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=(a,l)=>[t.x+n*a,t.y+l,t.z+s*a];if(t.stance===2||t.down)return[[r(.42,.32),r(.42,.32),.13,0],[r(-.35,.15),r(.25,.22),.2,1],[r(-1.1,.1),r(-.35,.13),.12,2]];let o=Eo[t.stance];return[[r(.03,o-.13),r(.03,o-.13),.125,0],[r(0,o*.53),r(.02,o-.38),.2,1],[r(0,.1),r(0,o*.53),.14,2]]}hitA(t,e,n,s,r,o,a,l,c){let h=a,f=null,u=0;for(let m of this.A){if(!m.alive||m===l||m.mode==="plane"||c>=0&&m.team===c)continue;let g=m.x-t,y=m.y+.9-e,p=m.z-n,d=Kt(g*s+y*r+p*o,0,a);if(!((g-s*d)**2+(y-r*d)**2+(p-o*d)**2>2.2))for(let[x,_,M,w]of this.caps(m)){let S=mg(t,e,n,s,r,o,x,_,M);S>=0&&S<h&&(h=S,f=m,u=w)}}return f?{a:f,t:h,p:u}:null}bullets(t){let e=this.bul,n=0;for(let s of e){let r=Lt[s.k];s.vy-=9.8*t;let o=Math.hypot(s.vx,s.vy,s.vz),a=o*t,l=s.vx/o,c=s.vy/o,h=s.vz/o,f=this.W.ray(s.x,s.y,s.z,l,c,h,a),u=this.hitA(s.x,s.y,s.z,l,c,h,f.t,s.a,s.a.team);if(u){let m=[s.x+l*u.t,s.y+c*u.t,s.z+h*u.t],g=Math.hypot(m[0]-s.s[0],m[2]-s.s[2]);if(this.ev("flesh",u.a,m,[l,c,h],s),!s.ghost){let y=g>r.far?Math.max(.45,1-(g-r.far)/(r.far*2.2)):1;this.damage(u.a,r.dmg*y,s.a,s.k,u.p,[l,c,h],g)}continue}if(f.hit){this.ev("impact",[s.x+l*f.t,s.y+c*f.t,s.z+h*f.t],f.n,f.m,s);continue}if(s.x+=l*a,s.y+=c*a,s.z+=h*a,s.t+=t,s.y<0&&s.y-c*a>=0&&this.W.terr(s.x,s.z)<0){this.ev("splash",[s.x,0,s.z]);continue}s.t<1.6&&Math.abs(s.x)<800&&Math.abs(s.z)<800&&(e[n++]=s)}e.length=n}damage(t,e,n,s,r,o,a){if(!t.alive||t.mode==="plane")return;let l=Lt[s],c=e;if(l){c*=r===0?l.hs||2.35:r===2?.55:1;let h=r===0?t.helm:r===1?t.vest:null;if(h&&h.d>0){let f=c*Wh[h.l];h.d-=c,c-=f,h.d<=0&&(r===0?t.helm=null:t.vest=null,this.ev("broke",t,r))}n&&n.bot&&!t.bot?c*=this.hd??[.36,.42,.52][this.lv]:n&&n.bot&&t.bot&&(c*=.45)}else s==="fist"&&n&&n.bot&&(c*=.4);if(n&&!n.bot&&n.own&&this.ev("mark",n,t,r,c),!t.own){n&&n.own&&(n.dmg+=c),this.ev("nethit",t,c,n,{k:s,part:r,dir:o,D:a});return}this.hurt(t,c,n,s,r,o,a)}hurt(t,e,n,s,r,o,a){t.alive&&(t.hp-=e,t.hurtT=this.t,t.hurtBy=n,t.aimHit=this.t,n&&(n.dmg+=e,t.lastBy=n,t.lastK=s,t.lastD=a,t.lastP=r),t.act&&t.act.n==="heal"&&t.bot,this.ev("hurt",t,e,n,{dir:o,part:r,k:s}),t.hp<=0&&(t.team>=0&&this.A.find(c=>c!==t&&c.team===t.team&&c.alive&&!c.down)&&!t.down&&t.mode==="ground"?(t.down=1,t.hp=100,t.act=null,t.downBy=n,t.downK=s,t.ads=0,this.ev("down",t,n,s)):this.kill(t,t.down&&t.downBy?t.downBy:n,t.down&&t.downK||s,o,a,r)))}kill(t,e,n,s,r,o){if(t.alive){t.alive=0,t.hp=0,t.down=0,t.act=null,t.dieT=this.t,t.rank=this.alive()+1,e&&e!==t&&(e.team<0||e.team!==t.team)&&e.kills++,this.ev("kill",t,e,n,{dir:s,D:r,part:o}),t.own&&t.mode!=="plane"&&this.dropAll(t);for(let a of this.A)a.team>=0&&a.team===t.team&&a.alive&&a.down&&a.own&&this.kill(a,e,n,s,r,o);this.check()}}dropAll(t){let e=this.W.ground(t.x,t.z,t.y+.5),n=this.R,s=[];for(let a of t.guns)a&&s.push([a.k,{g:a}]);for(let a of["vest","helm"])t[a]&&s.push([a,{l:t[a].l,n:Math.max(1,Math.round(t[a].d))}]);t.pack&&s.push(["pack",{l:t.pack}]);for(let a in t.inv)t.inv[a]>0&&s.push([a,{n:t.inv[a]}]);let r={x:t.x+Math.cos(t.yaw)*.85,y:e,z:t.z-Math.sin(t.yaw)*.85,a:n()*6.28,n:t.name};this.boxes.push(r);let o=[];s.forEach(([a,l],c)=>{let h=c/Math.max(1,s.length)*6.28,f=.75+c%2*.3,u=this.spawn(a,t.x+Math.cos(h)*f,e+.02,t.z+Math.sin(h)*f,l);o.push(u)}),this.ev("box",r,o),t.guns=[null,null,null],t.cur=-1,t.inv={}}alive(){let t=0;for(let e of this.A)e.alive&&t++;return t}check(){if(this.over)return;let t=new Set;for(let e of this.A)e.alive&&t.add(e.team>=0?"t"+e.team:e.id);if(t.size<=1&&this.A.length>2&&!this.o.free){this.over=1;for(let e of this.A)(e.alive||e.team>=0&&t.has("t"+e.team))&&(e.rank=1);this.ev("win",this.A.find(e=>e.alive))}}nades(t){let e=0;for(let n of this.nade){n.t-=t,n.vy-=9.8*t;let s=Math.hypot(n.vx,n.vy,n.vz),r=s*t;if(r>1e-4){let o=this.W.ray(n.x,n.y,n.z,n.vx/s,n.vy/s,n.vz/s,r+.05);if(o.hit){let a=Math.max(0,o.t-.05)/s;n.x+=n.vx*a,n.y+=n.vy*a,n.z+=n.vz*a;let l=n.vx*o.n[0]+n.vy*o.n[1]+n.vz*o.n[2];n.vx=(n.vx-1.42*l*o.n[0])*.62,n.vy=(n.vy-1.42*l*o.n[1])*.62,n.vz=(n.vz-1.42*l*o.n[2])*.62,Math.abs(l)>1.2&&this.ev("bounce",[n.x,n.y,n.z])}else n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t}if(n.y<this.W.terr(n.x,n.z)+.04&&(n.y=this.W.terr(n.x,n.z)+.04,n.vy<0&&(n.vy=0)),n.sp=(n.sp||0)+s*t*3,n.t>0){this.nade[e++]=n;continue}n.k==="frag"?this.boom(n):(this.smokes.push({x:n.x,y:n.y,z:n.z,t:0,d:24}),this.ev("smoke",[n.x,n.y,n.z]))}this.nade.length=e,e=0;for(let n of this.smokes)n.t+=t,n.t<n.d&&(this.smokes[e++]=n);this.smokes.length=e}boom(t){if(this.ev("boom",[t.x,t.y,t.z]),t.a&&this.noise(t.a,220),!t.ghost)for(let e of this.A){if(!e.alive||e.mode!=="ground")continue;let n=[e.x,e.y+Eo[e.stance]*.5,e.z],s=Math.hypot(n[0]-t.x,n[1]-t.y,n[2]-t.z);if(s>8.5||t.a&&e!==t.a&&e.team>=0&&e.team===t.a.team||!this.W.sees([t.x,t.y+.3,t.z],n))continue;let r=165*Math.pow(1-s/8.5,1.25)*(e.vest?1-Wh[e.vest.l]*.6:1);this.damage(e,r,t.a,"frag",1,[(n[0]-t.x)/s,.5,(n[2]-t.z)/s],s)}}smoky(t,e){for(let n of this.smokes){if(n.t<1.2)continue;let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=s*s+r*r+o*o,l=Kt(((n.x-t[0])*s+(n.y+1.4-t[1])*r+(n.z-t[2])*o)/a,0,1);if(Math.hypot(t[0]+s*l-n.x,t[1]+r*l-n.y-1.4,t[2]+o*l-n.z)<3.4)return!0}return!1}nextZone(){let t=this.zone,e=++t.ph;if(e>=wo.length){t.mode="end";return}let[n,s,r,o]=wo[e],a=this.R,l=0,c=0;for(let h=0;h<60;h++){let f=a()*6.28,u=Math.sqrt(a())*Math.max(0,(e===0?210:t.r1-r)*.92);if(l=t.x1+Math.cos(f)*u,c=t.z1+Math.sin(f)*u,this.W.terr(l,c)>2.5&&this.W.slope(l,c)<.5)break}t.nx=l,t.nz=c,t.nr=r,t.dps=e?wo[e-1][3]:.4,t.mode="wait",e&&(t.t=n),t.sd=s,t.x0=t.x1,t.z0=t.z1,t.r0=t.r1}zones(t){let e=this.zone;if(e.mode!=="end")if(e.t-=t,e.mode==="wait")e.t<=0&&(e.mode="go",e.t=e.sd,e.dps=wo[e.ph][3],this.ev("zone","go"));else{let n=1-Math.max(0,e.t)/e.sd;e.x=e.x0+(e.nx-e.x0)*n,e.z=e.z0+(e.nz-e.z0)*n,e.r=e.r0+(e.nr-e.r0)*n,e.t<=0&&(e.x1=e.nx,e.z1=e.nz,e.r1=e.nr,this.host?((e.ph===0||e.ph===2)&&this.airdrop(),this.nextZone(),this.ev("zone",e.mode)):e.mode="hold")}}airdrop(){let t=this.zone,e=this.R,n=0,s=0;for(let o=0;o<40;o++){let a=e()*6.28,l=Math.sqrt(e())*t.nr*.8;if(n=t.nx+Math.cos(a)*l,s=t.nz+Math.sin(a)*l,this.W.terr(n,s)>2&&this.W.ground(n,s,500)-this.W.terr(n,s)<.2&&this.W.slope(n,s)<.35)break}let r=e()*6.28;this.drop={x:n,z:s,y:190,g:this.W.terr(n,s),t:0,a:r,on:1},this.ev("drop",this.drop)}drops(t){let e=this.drop;if(e&&(e.t+=t,e.on===1&&e.t>6&&(e.y-=9*t,e.y<=e.g))){if(e.y=e.g,e.on=2,this.host){let n=[["gun",this.R()<.5?"sniper":"dmr"],["vest",3],["helm",3],["heal","medkit"],["heal","aid"],["att","supp"],["att","ext"],["nade","frag"]],s=[...this.items.keys()].length,r=this.iid;n.forEach((a,l)=>{let c=l/n.length*6.28;this.put1(a,e.x+Math.cos(c)*1.5,e.g+.03,e.z+Math.sin(c)*1.5)});let o=[];for(let a=r;a<this.iid;a++)o.push(this.items.get(a));this.ev("box",null,o)}this.ev("dropped",e)}}move(t,e){let n=this.W,s=t.in;if(t.mode==="plane"){let b=this.plane;t.x=b.x,t.y=b.y,t.z=b.z,t.vx=b.dx*b.v,t.vz=b.dz*b.v;return}if(t.mode==="dive"||t.mode==="chute"){let b=t.mode==="chute",E=Math.sin(t.yaw),T=Math.cos(t.yaw),A=t.y-Math.max(0,n.ground(t.x,t.z,t.y)),I=b?7+8*Math.max(0,s.z):9+19*Math.max(0,s.z),P=(b?4:9)*s.x,L=b?7.2+2.6*Math.max(0,-t.pitch):30+22*Kn(-t.pitch/.9),U=1-Math.exp(-e*(b?1.6:1.3)),k=E*I*(s.z<-.3?.15:1)+T*P,z=T*I*(s.z<-.3?.15:1)-E*P;if(t.vx+=(k-t.vx)*U,t.vz+=(z-t.vz)*U,t.vy+=(-L-t.vy)*(1-Math.exp(-e*(b?2.2:1))),t.x=Kt(t.x+t.vx*e,-780,780),t.z=Kt(t.z+t.vz*e,-780,780),t.y+=t.vy*e,!b&&(A<62||s.jump)&&(A<230&&(t.mode="chute",t.cht=this.t,this.ev("chute",t)),s.jump=0),A<16){let B={x:t.x,z:t.z};n.slide(B,.4,t.y,t.y+1.7),t.x=B.x,t.z=B.z}let G=n.ground(t.x,t.z,t.y+.3);t.y<=Math.max(G,-1.2)&&(t.y=Math.max(G,-1.2),t.mode="ground",t.vy=0,t.vx*=.4,t.vz*=.4,t.land=.5,t.landT=this.t,this.ev("land",t,6));return}if(t.clip){let b=t.clip;b.t+=e;let E=Math.min(1,b.t/b.d),T=Kn((E-.12)/.7);t.x=b.x0+(b.x1-b.x0)*T,t.z=b.z0+(b.z1-b.z0)*T;let A=Kn(E/.45),I=Kn((E-.5)/.45);t.y=b.y0+(b.top-.25-b.y0)*A+(b.y1-b.top+.25)*I,t.vx=(b.x1-b.x0)/b.d,t.vz=(b.z1-b.z0)/b.d,E>=1&&(t.clip=null,t.y=b.y1,t.air=0,t.vy=0);return}let r=-1.15,o=n.terr(t.x,t.z)<r&&n.ground(t.x,t.z,t.y)<r;t.swim=o&&t.y<r+.5?1:0;let a=this.gun(t),l=Math.hypot(s.x,s.z),c=l>1?s.x/l:s.x,h=l>1?s.z/l:s.z;l=Math.min(1,l),(t.swim||t.down)&&(t.stance=0);let f=s.run&&h>.35&&l>.5&&t.stance<2&&!(t.act&&/heal|throw|revive/.test(t.act.n))&&this.t>t.nf-.05+(t.want?9:0)&&!s.fire;f&&t.stance===1&&this.setStance(t,0),t.sprint=f&&!t.swim&&!t.down?1:0;let u=t.sprint?(a&&t.cur<2?6:6.3)+t.boost*.004:t.stance===2?1.15:t.stance===1?2.7:4.4;t.ads>.5?u=Math.min(u,t.stance===1?1.5:2.1):this.t<(t.aimT||0)&&!t.sprint&&(u=Math.min(u,3.5)),h<-.2&&(u*=.78),t.act&&t.act.n==="heal"&&(u=Math.min(u,1.5)),t.act&&t.act.n==="revive"&&(u=0),t.swim&&(u=2.4),t.down&&(u=.85),t.landT&&this.t-t.landT<.35&&(u*=.45),u*=l<.55&&!t.sprint?.42:1;let m=Math.sin(t.yaw),g=Math.cos(t.yaw),y=(m*h+g*c)*(l?u:0),p=(g*h-m*c)*(l?u:0),d=1-Math.exp(-e*(t.air?1.1:l?7.5:11));if(t.vx+=(y-t.vx)*d,t.vz+=(p-t.vz)*d,!t.air&&!t.swim){let E=n.terr(t.x+.5,t.z)-n.terr(t.x-.5,t.z),T=n.terr(t.x,t.z+.5)-n.terr(t.x,t.z-.5),A=Math.hypot(E,T);A>.95&&t.y-n.terr(t.x,t.z)<.1&&(t.vx-=E/A*9*(A-.8)*e*3,t.vz-=T/A*9*(A-.8)*e*3)}s.jump&&(s.jump=0,!t.air&&!t.swim&&!t.down&&(t.stance?this.setStance(t,t.stance-1):this.vault(t)||(t.vy=4.3,t.air=1,t.y+=.02,this.ev("jump",t))));let x={x:t.x+t.vx*e,z:t.z+t.vz*e},_=Eo[t.stance],M=t.stance===2?.34:.3;if(n.slide(x,M,t.y+(t.air?.25:.43),t.y+(t.down?.6:_))&&(t.blk=this.t),t.stance===2){let b={x:x.x+m*.55,z:x.z+g*.55},E={...b};n.slide(b,.2,t.y+.4,t.y+.6)&&(x.x+=b.x-E.x,x.z+=b.z-E.z)}let w=(x.x-t.x)/e,S=(x.z-t.z)/e;if(Math.hypot(w,S)<Math.hypot(t.vx,t.vz)&&(t.vx=w,t.vz=S),t.x=Kt(x.x,-590,590),t.z=Kt(x.z,-590,590),t.swim){t.y+=(r-.12-t.y)*(1-Math.exp(-e*5)),t.vy=0,t.air=0;return}let v=n.ground(t.x,t.z,t.y,t.air?.15:.43);if(t.air){if(t.vy-=9.8*1.12*e,t.y+=t.vy*e,t.vy>0){let b=n.roof(t.x,t.z,t.y+1);t.y+_>b&&(t.y=b-_,t.vy=0)}if(t.y<=v){let b=-t.vy;t.y=v,t.air=0,t.vy=0,n.terr(t.x,t.z)>-.6&&(this.ev("land",t,b),t.landT=b>4?this.t:t.landT,t.land=Kt((b-2)*.06,0,.6),b>10.5&&this.damage(t,(b-10.5)*11,null,"fall",2,[0,-1,0],0))}else t.y<r&&o&&(t.air=0,t.swim=1,this.ev("splash",[t.x,0,t.z]))}else t.y-v>.46?(t.air=1,t.vy=0):(t.dy=(t.dy||0)*1,t.y=v)}setStance(t,e){t.swim||t.air||t.down||e<t.stance&&this.W.roof(t.x,t.z,t.y+Eo[t.stance]-.1)-t.y<Eo[e]||e!==t.stance&&(t.stance=e,this.ev("stance",t))}vault(t){let e=this.W,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r={x:t.x+n*.55,z:t.z+s*.55};if(!e.slide(r,.22,t.y+.45,t.y+.8))return!1;let o=-99,a=0;for(let x of[.42,.55,.7,.85]){let _=e.ground(t.x+n*x,t.z+s*x,t.y,1.75);_>t.y+.45&&_>o&&(o=_,a=x)}if(o<0&&o<t.y)return!1;let l=o-t.y;if(l>1.75||e.roof(t.x+n*a,t.z+s*a,o+.1)-o<1.02)return!1;let c=a,h=a;for(let x=0;x<6&&(c+=.16,e.ground(t.x+n*c,t.z+s*c,t.y,1.75)>o-.15);x++)h=c;let f=h-a>.7,u=f?a+.35:h+.55,m=t.x+n*u,g=t.z+s*u;if(f&&e.roof(m,g,o+.1)-o<1.6)return!1;let y=f?o:e.ground(m,g,o,.02),p={x:m,z:g};if(e.slide(p,.24,Math.max(y,o-.6)+.5,Math.max(y,o-.6)+1.1)&&Math.hypot(p.x-m,p.z-g)>.3)return!1;let d=Math.max(y,o-1.1);return t.clip={n:"vault",t:0,d:l>1.25?.95:.72,x0:t.x,z0:t.z,y0:t.y,x1:p.x,z1:p.z,y1:d,top:o,vp:[t.x+n*a,o,t.z+s*a],after:y<d},t.air=0,t.ads=0,t.act&&t.act.n!=="switch"&&(t.act=null),this.ev("vault",t),!0}punch(t){t.act||t.down||t.clip||t.mode!=="ground"||t.swim||(t.ps=!t.ps,this.doAct(t,"punch",.48,{s:t.ps?1:0,done:0}),t.aimT=this.t+1)}acts(t,e){let n=t.act;if(n){if(n.t+=e,n.n==="punch"&&!n.done&&n.t>n.d*.32){n.done=1,this.ev("whoosh",t);let s=this.eye(t),r=[Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)],o=null;for(let a of[-.14,0,-.4]){let l=r[1]+a,c=Math.hypot(r[0],l,r[2]);o=o||this.hitA(s[0],s[1],s[2],r[0]/c,l/c,r[2]/c,1.75,t,t.team)}o&&(this.ev("punched",o.a),this.damage(o.a,o.p===0?30:19,t,"fist",o.p,r,1))}if(n.n==="throw"&&!n.done&&n.t>n.d*.58){n.done=1;let s=t.hand||this.eye(t),r=t.pitch+.17,o=t.tv||17;t.inv[n.k]--,t.inv[n.k]<=0&&delete t.inv[n.k];let a={k:n.k,a:t,x:s[0],y:s[1],z:s[2],vx:Math.sin(t.yaw)*Math.cos(r)*o+t.vx*.5,vy:Math.sin(r)*o,vz:Math.cos(t.yaw)*Math.cos(r)*o+t.vz*.5,t:n.k==="frag"?3.4:1.8};this.nade.push(a),this.ev("threw",t,a)}if(n.n==="heal"&&!t.bot&&t.in&&(t.in.fire||t.sprint)){t.act=null,this.ev("cancel",t);return}if(n.n==="revive"){let s=n.b;if(!s||!s.down||!s.alive||Kh(t,s)>2){t.act=null;return}}n.t>=n.d&&this.endAct(t)}}body(t,e){if(t.mode==="plane")return;let n=this.zone;if(Math.hypot(t.x-n.x,t.z-n.z)>n.r){if(t.zt=(t.zt||0)+e,t.zt>1&&(t.zt-=1,this.hurt(t,n.dps,null,"zone",1,null,0),!t.alive))return;t.out=1}else t.out=0,t.zt=0;t.boost>0&&(t.boost=Math.max(0,t.boost-e*.55),t.hp<100&&!t.down&&(t.hp=Math.min(100,t.hp+e*(t.boost>60?1.1:.6)))),t.down&&!this.A.some(s=>s.act&&s.act.n==="revive"&&(s.act.b===t||s.act.net&&s.team===t.team))&&(t.hp-=e*1.5,t.hp<=0&&this.kill(t,t.downBy,t.downK,null,0,1)),t.swim&&t.stance&&(t.stance=0)}upd(t,e){if(this.move(t,e),t.mode==="ground"&&!t.clip){let n=this.gun(t),s=t.in,r=n&&Lt[n.k],o=n&&!t.swim&&!t.down&&!t.sprint&&!(t.act&&/reload|heal|throw|revive|pick/.test(t.act.n));t.want=s.ads&&n?1:0;let a=o&&s.ads?1:0;t.ads=Kt(t.ads+(a?1:-1.4)*e/(r?r.t:.2),0,1),t.aim=n&&!t.swim&&!t.down&&(a||t.ads>.1||this.t<(t.aimT||0))?1:0,s.fire&&!t.swim?n?this.tryFire(t):this.punch(t):t.held=0}else t.ads=0,t.aim=0;t.bloom=Math.max(0,t.bloom-e*5),this.acts(t,e),this.body(t,e)}step(t){this.t+=t,this.tick++;let e=this.plane;e.on&&(e.x+=e.dx*e.v*t,e.z+=e.dz*e.v*t,e.s=(e.s||0)+e.v*t,e.s>1650&&(e.on=0));for(let n of this.A)if(!(!n.alive||!n.own))if(n.mode==="plane"&&e.s>(n.bot?1330:1290)&&this.jump(n),n.bot){let s=n.nr=this.focus(n);if(n.mode==="plane"){this.t>n.jt?this.jump(n):(n.x=e.x,n.z=e.z,n.y=e.y);continue}let r=s<120?1:s<260?2:4;if((this.tick+n.id)%r)continue;let o=t*r;Qd(this,n,o),this.upd(n,o),n.sd=o,n.st=this.tick}else this.upd(n,t);this.bullets(t),this.nades(t),this.zones(t),this.drops(t)}follow(t){if(this.flw||!this.host)return;this.flw=1;let e=this.R,n=this.plane,s=this.A.filter(c=>c.bot&&c.mode==="plane").sort((c,h)=>c.jt-h.jt).slice(0,[12,14,16][this.lv]),r=Math.sin(t.yaw),o=Math.cos(t.yaw),a=[],l=this.W.homes.map(c=>{let h=c.x-t.x,f=c.z-t.z,u=Math.hypot(h,f)||1;return{q:c,d:u,k:(h*r+f*o)/u}}).filter(c=>c.d>90&&c.d<480).sort((c,h)=>h.k-h.d/700-(c.k-c.d/700));s.forEach((c,h)=>{let f=null;for(let y of l)if(!a.some(p=>Math.hypot(p.x-y.q.x,p.z-y.q.z)<46)){f=y;break}f&&(a.push(f.q),c.drop={x:f.q.x+(e()-.5)*20,z:f.q.z+(e()-.5)*20,h:f.q.i});let u=(h%2?1:-1)*(5+h%7*3.2+e()*4),m=6+h*13%34+e()*6,g=-3-h*7%17-e()*4;c.fly={h:t,x:o*u+r*m,z:-r*u+o*m,y:g,t:this.t+5.5+e()*4},h<6?(this.jump(c),c.x+=c.fly.x,c.z+=c.fly.z,c.y+=g-2,c.vx=r*30,c.vz=o*30,c.vy=-9,c.yaw=t.yaw):c.jt=this.t+.1+(h-6)*.2+e()*.1})}focus(t){let e=999;for(let n of this.A)!n.bot&&n.mode!=="plane"&&(e=Math.min(e,Kh(t,n)));return e}jump(t){if(t.mode!=="plane")return;let e=this.plane;t.mode="dive",t.x=e.x,t.y=e.y-4,t.z=e.z,t.vx=e.dx*22,t.vz=e.dz*22,t.vy=-4,t.yaw=t.bot?Math.atan2(t.drop.x-t.x,t.drop.z-t.z):t.yaw,t.bot||this.follow(t),this.ev("jumped",t)}},Ao={pistol:1,smg:4,shotgun:3,ak:6,ar:6.5,dmr:6.2,sniper:5.5};function mg(i,t,e,n,s,r,o,a,l){let c=a[0]-o[0],h=a[1]-o[1],f=a[2]-o[2],u=i-o[0],m=t-o[1],g=e-o[2],y=c*c+h*h+f*f;if(y<1e-8){let T=u*n+m*s+g*r,A=u*u+m*m+g*g-l*l,I=T*T-A;if(I<0)return-1;let P=-T-Math.sqrt(I);return P>=0?P:A<0?0:-1}let p=n*c+s*h+r*f,d=n*u+s*m+r*g,x=c*u+h*m+f*g,_=y-p*p,M=_>1e-8?Kt((y*-d+p*x)/_*1,0,1e4):0,w=Kt((p*M+x)/y,0,1);M=Math.max(0,p*w-d);let S=u+n*M-c*w,v=m+s*M-h*w,b=g+r*M-f*w,E=S*S+v*v+b*b;return E<l*l?Math.max(0,M-Math.sqrt(l*l-E)):-1}var Rp=0,Au=1,Cp=2;var jo=1,Pp=2,$r=3,Oi=0,Tn=1,Je=2,us=0,Ls=1,Qo=2,Ru=3,Cu=4,Ip=5;var ur=100,Lp=101,Dp=102,Np=103,zp=104,Fp=200,Up=201,kp=202,Op=203,Pu=204,Iu=205,Bp=206,Hp=207,Gp=208,Vp=209,Wp=210,qp=211,Xp=212,Yp=213,Zp=214,Al=0,Rl=1,Cl=2,Gr=3,Pl=4,Il=5,Ll=6,Dl=7,Lu=0,Jp=1,$p=2,Bi=0,Du=1,Nu=2,zu=3,Fu=4,Uu=5,ku=6,Ou=7;var Bu=300,fs=301,Ds=302,ta=303,ea=304,ws=1e3,Ni=1001,Nl=1002,Ce=1003,rc=1004;var Hu=1005;var Ge=1006,Kp=1007;var ds=1008;var Wn=1009,Gu=1010,Vu=1011,Kr=1012,oc=1013,Jn=1014,En=1015,ni=1016,ac=1017,lc=1018,fr=1020,Wu=35902,qu=35899,Xu=1021,Yu=1022,Ln=1023,Fi=1026,Hi=1027,jr=1028,cc=1029,Gi=1030,hc=1031;var uc=1033,na=33776,ia=33777,sa=33778,ra=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,yc=37488,_c=37489,oa=37490,Mc=37491,bc=37808,Sc=37809,wc=37810,Tc=37811,Ec=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Lc=37818,Dc=37819,Nc=37820,zc=37821,Fc=36492,Uc=36494,kc=36495,Oc=36283,Bc=36284,aa=36285,Hc=36286;var Fo=2300,zl=2301,wl=2302,Mu=2303,bu=2400,Su=2401,wu=2402;var jp=3200;var Zu=0,Qp=1,Ti="",ti="srgb",lr="srgb-linear",Uo="linear",Re="srgb";var Tl=7680;var t0=519,e0=512,n0=513,i0=514,Qr=515,s0=516,r0=517,Ju=518,$u=519,Ku=35044,Ei=35048;var ju="300 es",li=2e3,ko=2001;function gg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xg.Float16Array=Float16Array);function vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){let i=Vr("canvas");return i.style.display="block",i}var tp={},Wr=null;function Oo(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function a0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=a0(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=a0(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zi(...i){let t=i.join(" ");t in tp||(tp[t]=!0,Jt(...i))}function l0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var c0={[Al]:Al,[Cl]:Ll,[Pl]:Pl,[Gr]:Il,[Rl]:Rl,[Ll]:Cl,[Dl]:Dl,[Il]:Gr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jh=Math.PI/180,Fl=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function yg(i,t){return(i%t+t)%t}function Qh(i,t,e){return(1-e)*i+e*t}function Gc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function h0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function u0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var sf=class sf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sf.prototype.isVector2=!0;var se=sf,Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==m||h!==g){let p=l*u+c*m+h*g+f*y;p<0&&(u=-u,m=-m,g=-g,y=-y,p=-p);let d=1-a;if(p<.9995){let x=Math.acos(p),_=Math.sin(x);d=Math.sin(d*x)/_,a=Math.sin(a*x)/_,l=l*d+u*a,c=c*d+m*a,h=h*d+g*a,f=f*d+y*a}else{l=l*d+u*a,c=c*d+m*a,h=h*d+g*a,f=f*d+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*m-c*u,t[e+1]=l*g+h*u+c*f-a*m,t[e+2]=c*g+h*m+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"YZX":this._x=u*h*f+c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f-u*m*g;break;case"XZY":this._x=u*h*f-c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f+u*m*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rf=class rf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tu.copy(this).projectOnVector(t),this.sub(tu)}reflect(t){return this.sub(tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rf.prototype.isVector3=!0;var Y=rf,tu=new Y,ep=new Hn,of=class of{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],y=s[0],p=s[3],d=s[6],x=s[1],_=s[4],M=s[7],w=s[2],S=s[5],v=s[8];return r[0]=o*y+a*x+l*w,r[3]=o*p+a*_+l*S,r[6]=o*d+a*M+l*v,r[1]=c*y+h*x+f*w,r[4]=c*p+h*_+f*S,r[7]=c*d+h*M+f*v,r[2]=u*y+m*x+g*w,r[5]=u*p+m*_+g*S,r[8]=u*d+m*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,m=c*r-o*l,g=e*f+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eu.makeScale(t,e)),this}rotate(t){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eu.makeRotation(-t)),this}translate(t,e){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};of.prototype.isMatrix3=!0;var te=of,eu=new te,np=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),i}var ge=_g();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Er===void 0&&(Er=Vr("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mg=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nu(s[o].image)):r.push(nu(s[o]))}else r=nu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var bg=0,iu=new Y,Sn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Ge,o=ds,a=Ln,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=dr(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Bu;Sn.DEFAULT_ANISOTROPY=1;var af=class af{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],g=l[9],y=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(m+1)/2,w=(d+1)/2,S=(h+u)/4,v=(f+y)/4,b=(g+p)/4;return _>M&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};af.prototype.isVector4=!0;var Me=af,kl=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sc=class sc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,m,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,m,g,y,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,m,g,y,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,g=c*h,y=c*f;e[0]=u+y*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,g=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,m=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sg,t,wg)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),_s.crossVectors(n,jn),_s.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),_s.crossVectors(n,jn)),_s.normalize(),ja.crossVectors(jn,_s),s[0]=_s.x,s[4]=ja.x,s[8]=jn.x,s[1]=_s.y,s[5]=ja.y,s[9]=jn.y,s[2]=_s.z,s[6]=ja.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],y=n[6],p=n[10],d=n[14],x=n[3],_=n[7],M=n[11],w=n[15],S=s[0],v=s[4],b=s[8],E=s[12],T=s[1],A=s[5],I=s[9],P=s[13],L=s[2],U=s[6],k=s[10],z=s[14],G=s[3],B=s[7],q=s[11],tt=s[15];return r[0]=o*S+a*T+l*L+c*G,r[4]=o*v+a*A+l*U+c*B,r[8]=o*b+a*I+l*k+c*q,r[12]=o*E+a*P+l*z+c*tt,r[1]=h*S+f*T+u*L+m*G,r[5]=h*v+f*A+u*U+m*B,r[9]=h*b+f*I+u*k+m*q,r[13]=h*E+f*P+u*z+m*tt,r[2]=g*S+y*T+p*L+d*G,r[6]=g*v+y*A+p*U+d*B,r[10]=g*b+y*I+p*k+d*q,r[14]=g*E+y*P+p*z+d*tt,r[3]=x*S+_*T+M*L+w*G,r[7]=x*v+_*A+M*U+w*B,r[11]=x*b+_*I+M*k+w*q,r[15]=x*E+_*P+M*z+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],y=t[7],p=t[11],d=t[15],x=l*m-c*u,_=a*m-c*f,M=a*u-l*f,w=o*m-c*h,S=o*u-l*h,v=o*f-a*h;return e*(y*x-p*_+d*M)-n*(g*x-p*w+d*S)+s*(g*_-y*w+d*v)-r*(g*M-y*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],y=t[13],p=t[14],d=t[15],x=e*a-n*o,_=e*l-s*o,M=e*c-r*o,w=n*l-s*a,S=n*c-r*a,v=s*c-r*l,b=h*y-f*g,E=h*p-u*g,T=h*d-m*g,A=f*p-u*y,I=f*d-m*y,P=u*d-m*p,L=x*P-_*I+M*A+w*T-S*E+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*P-l*I+c*A)*U,t[1]=(s*I-n*P-r*A)*U,t[2]=(y*v-p*S+d*w)*U,t[3]=(u*S-f*v-m*w)*U,t[4]=(l*T-o*P-c*E)*U,t[5]=(e*P-s*T+r*E)*U,t[6]=(p*M-g*v-d*_)*U,t[7]=(h*v-u*M+m*_)*U,t[8]=(o*I-a*T+c*b)*U,t[9]=(n*T-e*I-r*b)*U,t[10]=(g*S-y*M+d*x)*U,t[11]=(f*M-h*S-m*x)*U,t[12]=(a*E-o*A-l*b)*U,t[13]=(e*A-n*E+s*b)*U,t[14]=(y*_-g*w-p*x)*U,t[15]=(h*w-f*_+u*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,m=r*h,g=r*f,y=o*h,p=o*f,d=a*f,x=l*c,_=l*h,M=l*f,w=n.x,S=n.y,v=n.z;return s[0]=(1-(y+d))*w,s[1]=(m+M)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(u+d))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+_)*v,s[9]=(p-x)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=li,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ko)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=li,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===li)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===ko)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sc.prototype.isMatrix4=!0;var pe=sc,Ar=new Y,gi=new pe,Sg=new Y(0,0,0),wg=new Y(1,1,1),_s=new Y,ja=new Y,jn=new Y,sp=new pe,rp=new Hn,Mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,op=new Y,Rr=new Hn,ss=new pe,Qa=new Y,Po=new Y,Eg=new Y,Ag=new Hn,ap=new Y(1,0,0),lp=new Y(0,1,0),cp=new Y(0,0,1),hp={type:"added"},Rg={type:"removed"},Cr={type:"childadded",child:null},su={type:"childremoved",child:null},ru=!0,ou=!0,ki=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Mi,n=new Hn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new te}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ru,this.matrixWorldAutoUpdate=ou,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Po,Qa,this.up):ss.lookAt(Qa,Po,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ss),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hp),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),su.child=t,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hp),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ru}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ru=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ou=t}};ki.DEFAULT_UP=new Y(0,1,0);var ar=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),d=this._getHandJoint(c,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ar;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},nr={h:0,s:0,l:0};function au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=yg(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=au(o,r,t+1/3),this.g=au(o,r,t),this.b=au(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=ti){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let n=f0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return ge.workingToColorSpace(In.copy(this),t),Math.round(xe(In.r*255,0,255))*65536+Math.round(xe(In.g*255,0,255))*256+Math.round(xe(In.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ti){ge.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(nr),xi.s===0&&(xi.h=nr.h),nr.s===0&&(nr.h=xi.h);let n=Qh(xi.h,nr.h,e),s=Qh(xi.s,nr.s,e),r=Qh(xi.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ye;ye.NAMES=f0;var bi=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new Y,rs=new Y,lu=new Y,os=new Y,Pr=new Y,Ir=new Y,up=new Y,cu=new Y,hu=new Y,uu=new Y,fu=new Me,du=new Me,pu=new Me,Ho=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),rs.subVectors(n,e),lu.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(rs),l=vi.dot(lu),c=rs.dot(rs),h=rs.dot(lu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fu.setScalar(0),du.setScalar(0),pu.setScalar(0),fu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,n),pu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(pu,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),rs.subVectors(t,e),vi.cross(rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),vi.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Ir.subVectors(r,n),cu.subVectors(t,n);let l=Pr.dot(cu),c=Ir.dot(cu);if(l<=0&&c<=0)return e.copy(n);hu.subVectors(t,s);let h=Pr.dot(hu),f=Ir.dot(hu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Pr,o);uu.subVectors(t,r);let m=Pr.dot(uu),g=Ir.dot(uu);if(g>=0&&m<=g)return e.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ir,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return up.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(up,a);let d=1/(p+y+u);return o=y*d,a=u*d,e.copy(n).addScaledVector(Pr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Io),el.subVectors(this.max,Io),Lr.subVectors(t.a,Io),Dr.subVectors(t.b,Io),Nr.subVectors(t.c,Io),!mu(Pg,Lr,Dr,Nr,el)))return!1;Ms.subVectors(Dr,Lr),bs.subVectors(Nr,Dr),ir.subVectors(Lr,Nr);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-ir.z,ir.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,ir.z,0,-ir.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-ir.y,ir.x,0];return mu(e,Lr,Dr,Nr,el)?(nl.crossVectors(Ms,bs),e=[nl.x,nl.y,nl.z],mu(e,Lr,Dr,Nr,el)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],yi=new Y,tl=new Yn,Lr=new Y,Dr=new Y,Nr=new Y,Ms=new Y,bs=new Y,ir=new Y,Io=new Y,el=new Y,nl=new Y,sr=new Y,Pg=[1,0,0,0,1,0,0,0,1];function mu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new Y,il=new se,Ig=0,Xe=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):h0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):u0(t,this.array)}};var Go=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vo=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lg=new Yn,Lo=new Y,gu=new Y,Zn=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(gu)),this.expandByPoint(Lo.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dg=0,ai=new pe,xu=new ki,zr=new Y,Qn=new Yn,Do=new Yn,Li=new Y,sl=new Y,rl=new Y,wn=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gg(t)?Vo:Go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return xu.lookAt(t),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,Qn.min),rl.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(sl.addVectors(Qn.min,Do.min),rl.addVectors(Qn.max,Do.max),Qn.expandByPoint(sl),Qn.expandByPoint(rl)):(Qn.expandByPoint(Do.min),Qn.expandByPoint(Do.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(t,c),Li.add(zr)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new Y,l[E]=new Y;let h=new Y,f=new Y,u=new Y,m=new se,g=new se,y=new se,p=new Y,d=new Y;function x(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),y.fromBufferAttribute(r,A),f.sub(h),u.sub(h),g.sub(m),y.sub(m);let I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(I),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(I),a[E].add(p),a[T].add(p),a[A].add(p),l[E].add(d),l[T].add(d),l[A].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,T=_.length;E<T;++E){let A=_[E],I=A.start,P=A.count;for(let L=I,U=Math.min(t.count,I+P);L<U;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new Y,w=new Y,S=new Y,v=new Y;function b(E){S.fromBufferAttribute(s,E),v.copy(S);let T=a[E];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,T);let I=w.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,I)}for(let E=0,T=n.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*h;for(let d=0;d<h;d++)u[g++]=c[m++]}return new Xe(u,h,f)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=dr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new Y,hs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):h0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):u0(t,this.data.array)}},vu=new Y,Ng=new Y,zg=new te,_i=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vu.subVectors(n,e).cross(Ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zg.getNormalMatrix(t),s=this.coplanarPoint(vu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fg=0,hr=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Ls,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ls=new Y,yu=new Y,ol=new Y,al=new Y,Bl=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yu.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),al.copy(this.origin).sub(yu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ol),a=al.dot(this.direction),l=-al.dot(ol),c=al.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yu).addScaledVector(ol,u),m}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,m=t.z-o.z,g=e.x-o.x,y=e.y-o.y,p=e.z-o.z,d=n.x-o.x,x=n.y-o.y,_=n.z-o.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,E,T,A,I,P,L,U,k,z,G;if(M>=w&&M>=S?(E=l,I=f,U=g,G=d,l>=0?(v=c,b=h,T=u,A=m,P=y,L=p,k=x,z=_):(v=h,b=c,T=m,A=u,P=p,L=y,k=_,z=x)):w>=S?(E=c,I=u,U=y,G=x,c>=0?(v=h,b=l,T=m,A=f,P=p,L=g,k=_,z=d):(v=l,b=h,T=f,A=m,P=g,L=p,k=d,z=_)):(E=h,I=m,U=p,G=_,h>=0?(v=l,b=c,T=f,A=u,P=g,L=y,k=d,z=x):(v=c,b=l,T=u,A=f,P=y,L=g,k=x,z=d)),E===0)return null;let B=v/E,q=b/E,tt=1/E,it=T-B*I,At=A-q*I,V=P-B*U,at=L-q*U,ct=k-B*G,Mt=z-q*G,lt=ct*at-Mt*V,Rt=it*Mt-At*ct,le=V*At-at*it;if(s){if(lt<0||Rt<0||le<0)return null}else if((lt<0||Rt<0||le<0)&&(lt>0||Rt>0||le>0))return null;let ut=lt+Rt+le;if(ut===0)return null;let Vt=tt*(lt*I+Rt*U+le*G);return(ut>0?Vt<0:Vt>0)?null:this.at(Vt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hl=class extends hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dp=new pe,rr=new Bl,ll=new Zn,pp=new Y,cl=new Y,hl=new Y,ul=new Y,mp=new Y,gp=new Y,xp=new Y,fl=new se,dl=new se,pl=new se,_u=new Me,ml=new Me,vp=new Y,gl=new Y,Pe=class extends ki{constructor(t=new wn,e=new Hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ml.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(_u.fromBufferAttribute(o[c],e),a?ml.addScaledVector(_u,f):ml.addScaledVector(_u.sub(n),f))}n.add(ml)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(ll.containsPoint(rr.origin)===!1&&(rr.intersectSphere(ll,pp)===null||rr.origin.distanceToSquared(pp)>(t.far-t.near)**2))&&(dp.copy(r).invert(),rr.copy(t.ray).applyMatrix4(dp),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let p=u[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=_;M<w;M+=3){let S=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);s=xl(this,d,t,n,c,h,f,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let p=g,d=y;p<d;p+=3){let x=a.getX(p),_=a.getX(p+1),M=a.getX(p+2);s=xl(this,o,t,n,c,h,f,x,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let p=u[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=_;M<w;M+=3){let S=M,v=M+1,b=M+2;s=xl(this,d,t,n,c,h,f,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=g,d=y;p<d;p+=3){let x=p,_=p+1,M=p+2;s=xl(this,o,t,n,c,h,f,x,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ug(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;gl.copy(a),gl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gl);return c<e.near||c>e.far?null:{distance:c,point:gl.clone(),object:i}}function xl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,cl),i.getVertexAttribute("position",l,hl),i.getVertexAttribute("position",c,ul);let h=Ug(i,t,e,n,cl,hl,ul,vp);if(h){let f=new Y;Ho.getBarycoord(vp,cl,hl,ul,f),s&&(i.getVertexAttribute("uv",a,fl),i.getVertexAttribute("uv",l,dl),i.getVertexAttribute("uv",c,pl),h.uv=new se().addScaledVector(fl,f.x).addScaledVector(dl,f.y).addScaledVector(pl,f.z)),r&&(i.getVertexAttribute("uv1",a,fl),i.getVertexAttribute("uv1",l,dl),i.getVertexAttribute("uv1",c,pl),h.uv1=new se().addScaledVector(fl,f.x).addScaledVector(dl,f.y).addScaledVector(pl,f.z)),o&&(i.getVertexAttribute("normal",a,mp),i.getVertexAttribute("normal",l,gp),i.getVertexAttribute("normal",c,xp),h.normal=new Y().addScaledVector(mp,f.x).addScaledVector(gp,f.y).addScaledVector(xp,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};Ho.getNormal(cl,hl,ul,u.normal),h.face=u,h.barycoord=f}return h}var Si=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ce,h=Ce,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new pe,yp=new pe,vl=[],_p=new Yn,kg=new pe,No=new Pe,zo=new Zn,Ts=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),_p.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(_p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),zo.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),yp.multiplyMatrices(n,Fr),No.matrixWorld=yp,No.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,e.push(l)}vl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,jr,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},or=new Zn,Og=new se(.5,.5),yl=new Y,wi=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],y=r[9],p=r[10],d=r[11],x=r[12],_=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,m-h,d-g,w-x).normalize(),s[1].setComponents(c+o,m+h,d+g,w+x).normalize(),s[2].setComponents(c+a,m+f,d+y,w+_).normalize(),s[3].setComponents(c-a,m-f,d-y,w-_).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,m-u,d-p,w-M).normalize();else if(s[4].setComponents(c-l,m-u,d-p,w-M).normalize(),e===li)s[5].setComponents(c+l,m+u,d+p,w+M).normalize();else if(e===ko)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=Og.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mp=new pe,Gl=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(Mp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wo=class extends Sn{constructor(t=[],e=fs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends Sn{constructor(t,e,n=Jn,s,r,o,a=Ce,l=Ce,c,h=Fi,f=1){if(h!==Fi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends ci{constructor(t,e=Jn,n=fs,s,r,o=Ce,a=Ce,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yr=class i extends wn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function g(y,p,d,x,_,M,w,S,v,b,E){let T=M/v,A=w/b,I=M/2,P=w/2,L=S/2,U=v+1,k=b+1,z=0,G=0,B=new Y;for(let q=0;q<k;q++){let tt=q*A-P;for(let it=0;it<U;it++){let At=it*T-I;B[y]=At*x,B[p]=tt*_,B[d]=L,c.push(B.x,B.y,B.z),B[y]=0,B[p]=0,B[d]=S>0?1:-1,h.push(B.x,B.y,B.z),f.push(it/v),f.push(1-q/b),z+=1}}for(let q=0;q<b;q++)for(let tt=0;tt<v;tt++){let it=u+tt+U*q,At=u+tt+U*(q+1),V=u+(tt+1)+U*(q+1),at=u+(tt+1)+U*q;l.push(it,At,at),l.push(At,V,at),G+=6}a.addGroup(m,G,E),m+=G,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yo=class i extends wn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],g=0,y=[],p=n/2,d=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(m,2));function x(){let M=new Y,w=new Y,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let E=[],T=b/r,A=T*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,L=P*l+a,U=Math.sin(L),k=Math.cos(L);w.x=A*U,w.y=-T*n+p,w.z=A*k,f.push(w.x,w.y,w.z),M.set(U,v,k).normalize(),u.push(M.x,M.y,M.z),m.push(P,1-T),E.push(g++)}y.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let T=y[E][b],A=y[E+1][b],I=y[E+1][b+1],P=y[E][b+1];(t>0||E!==0)&&(h.push(T,A,P),S+=3),(e>0||E!==r-1)&&(h.push(A,I,P),S+=3)}c.addGroup(d,S,0),d+=S}function _(M){let w=g,S=new se,v=new Y,b=0,E=M===!0?t:e,T=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let L=I/s*l+a,U=Math.cos(L),k=Math.sin(L);v.x=E*k,v.y=p*T,v.z=E*U,f.push(v.x,v.y,v.z),u.push(0,T,0),S.x=U*.5+.5,S.y=k*.5*T+.5,m.push(S.x,S.y),g++}for(let I=0;I<s;I++){let P=w+I,L=A+I;M===!0?h.push(L,L+1,P):h.push(L+1,L,P),b+=3}c.addGroup(d,b,M===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vl=class i extends wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new Y,M=new Y,w=new Y;for(let S=0;S<e.length;S+=3)m(e[S+0],_),m(e[S+1],M),m(e[S+2],w),l(_,M,w,x)}function l(x,_,M,w){let S=w+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let E=x.clone().lerp(M,b/S),T=_.clone().lerp(M,b/S),A=S-b;for(let I=0;I<=A;I++)I===0&&b===S?v[b][I]=E:v[b][I]=E.clone().lerp(T,I/A)}for(let b=0;b<S;b++)for(let E=0;E<2*(S-b)-1;E++){let T=Math.floor(E/2);E%2===0?(u(v[b][T+1]),u(v[b+1][T]),u(v[b][T])):(u(v[b][T+1]),u(v[b+1][T+1]),u(v[b+1][T]))}}function c(x){let _=new Y;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new Y;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=p(x)/2/Math.PI+.5,w=d(x)/Math.PI+.5;o.push(M,1-w)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let _=o[x+0],M=o[x+2],w=o[x+4],S=Math.max(_,M,w),v=Math.min(_,M,w);S>.9&&v<.1&&(_<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function m(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let x=new Y,_=new Y,M=new Y,w=new Y,S=new se,v=new se,b=new se;for(let E=0,T=0;E<r.length;E+=9,T+=6){x.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),S.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),w.copy(x).add(_).add(M).divideScalar(3);let A=p(w);y(S,T+0,x,A),y(v,T+2,_,A),y(b,T+4,M,A)}}function y(x,_,M,w){w<0&&x.x===1&&(o[_]=x.x-1),M.x===0&&M.z===0&&(o[_]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zo=class i extends Vl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Es=class i extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,m=[],g=[],y=[],p=[];for(let d=0;d<h;d++){let x=d*u-o;for(let _=0;_<c;_++){let M=_*f-r;g.push(M,-x,0),y.push(0,0,1),p.push(_/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let _=x+c*d,M=x+c*(d+1),w=x+1+c*(d+1),S=x+1+c*d;m.push(_,M,S),m.push(M,w,S)}this.setIndex(m),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Jo=class i extends wn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new Y,u=new Y,m=[],g=[],y=[],p=[];for(let d=0;d<=n;d++){let x=[],_=d/n,M=o+_*a,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w),v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let E=b/e,T=s+E*r;f.x=-S*Math.cos(T),f.y=w,f.z=S*Math.sin(T),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(E+v,1-_),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let _=h[d][x+1],M=h[d][x],w=h[d+1][x],S=h[d+1][x+1];(d!==0||o>0)&&m.push(_,M,S),(d!==n-1||l<Math.PI)&&m.push(M,w,S)}this.setIndex(m),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bp(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function bp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var d0={clone:pr,merge:Dn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=Bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wl=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ql=class extends hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Su:r=t,a=2*e-n;break;case wu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:o=t,l=2*n-e;break;case wu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,d=-u*p+2*u*y-u*g,x=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-m)*p+(1.5+m)*y+.5*g,M=m*p-m*y;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+x*o[c+w]+_*o[l+w]+M*o[f+w];return r}},Zl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Jl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$l=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*g;return r}let u=a*2,m=t-1;for(let g=0;g!==a;++g){let y=o[c+g],p=o[l+g],d=m*u+g*2,x=f[d],_=f[d+1],M=t*u+g*2,w=h[M],S=h[M+1],v=Wg(n,e,x,w,s);r[g]=p0(v,y,_,S,p)}return r}};function p0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=p0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_l(t.settings)&&(n.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case Mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_l(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_l(this.settings)&&(wp(this.settings.inTangents,t),wp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&vg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=zl;var Rs=class extends ei{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Fo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="color";var jl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="number";var Ql=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},$o=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ei{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Fo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var El={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Tp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Tp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},m0=new ec,Zr=class{constructor(t){this.manager=t!==void 0?t:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new WeakMap,nc=class extends Zr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=El.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=kr.get(o);f===void 0&&(f=[],kr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Vr("img");function l(){h(),e&&e(this);let f=kr.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}kr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),El.remove(`image:${t}`);let u=kr.get(this)||[];for(let m=0;m<u.length;m++){let g=u[m];g.onError&&g.onError(f)}kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),El.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ko=class extends Zr{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,o=new nc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ml=new Y,bl=new Hn,Di=new Y,Ps=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ml,bl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ml,bl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new Y,Ep=new se,Ap=new se,Bn=class extends Ps{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,Ap),e.subVectors(Ap,Ep)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends Ps{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vn=class extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Or=-90,Br=1,Jr=class extends ki{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new Bn(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new Bn(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new Bn(Or,Br,t,e);a.layers=this.layers,this.add(a);let l=new Bn(Or,Br,t,e);l.layers=this.layers,this.add(l);let c=new Bn(Or,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ic=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tf="\\[\\]\\.:\\/",qg=new RegExp("["+tf+"]","g"),ef="[^"+tf+"]",Xg="[^"+tf.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",ef),Zg=/(WCOD+)?/.source.replace("WCOD",Xg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),Kg=new RegExp("^"+Yg+Zg+Jg+$g+"$"),jg=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],Tu=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(n)||Sl.includes(e.objectIndex)||Sl.includes(s)||Sl.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Tu;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var lf=class lf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};lf.prototype.isMatrix2=!0;var Eu=lf;function nf(i,t,e,n){let s=Qg(n);switch(e){case Xu:return i*t;case jr:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Gi:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case yc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:case oa:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Uc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case Wn:case Gu:return{byteLength:1,components:1};case Kr:case Vu:case ni:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case Jn:case oc:case En:return{byteLength:4,components:1};case Wu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let y=u[m],p=u[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++m,u[m]=p)}u.length=m+1;for(let g=0,y=u.length;g<y;g++){let p=u[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,m1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,g1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Y1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Q1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ux=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$x=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_v=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:l1,aomap_pars_fragment:c1,batching_pars_vertex:h1,batching_vertex:u1,begin_vertex:f1,beginnormal_vertex:d1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:_1,color_fragment:M1,color_pars_fragment:b1,color_pars_vertex:S1,color_vertex:w1,common:T1,defaultnormal_vertex:E1,displacementmap_pars_vertex:A1,displacementmap_vertex:R1,emissivemap_fragment:C1,emissivemap_pars_fragment:P1,colorspace_fragment:I1,colorspace_pars_fragment:L1,envmap_fragment:D1,envmap_common_pars_fragment:N1,envmap_pars_fragment:z1,envmap_pars_vertex:F1,envmap_physical_pars_fragment:Y1,envmap_vertex:U1,fog_vertex:k1,fog_pars_vertex:O1,fog_fragment:B1,fog_pars_fragment:H1,gradientmap_pars_fragment:G1,lightmap_pars_fragment:V1,lights_lambert_fragment:W1,lights_lambert_pars_fragment:q1,lights_pars_begin:X1,lights_toon_fragment:Z1,lights_toon_pars_fragment:J1,lights_phong_fragment:$1,lights_phong_pars_fragment:K1,lights_physical_fragment:j1,lights_physical_pars_fragment:Q1,lights_fragment_begin:tx,lights_fragment_maps:ex,lights_fragment_end:nx,lightprobes_pars_fragment:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:ax,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:fx,metalnessmap_pars_fragment:dx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:vx,normal_fragment_begin:yx,normal_fragment_maps:_x,normal_pars_fragment:Mx,normal_pars_vertex:bx,normal_vertex:Sx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:Nx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:kx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Bx,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Wx,specularmap_fragment:qx,specularmap_pars_fragment:Xx,tonemapping_fragment:Yx,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:$x,uv_pars_fragment:Kx,uv_pars_vertex:jx,uv_vertex:Qx,worldpos_vertex:tv,background_vert:ev,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:sv,cube_vert:rv,cube_frag:ov,depth_vert:av,depth_frag:lv,distance_vert:cv,distance_frag:hv,equirect_vert:uv,equirect_frag:fv,linedashed_vert:dv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:xv,meshlambert_frag:vv,meshmatcap_vert:yv,meshmatcap_frag:_v,meshnormal_vert:Mv,meshnormal_frag:bv,meshphong_vert:Sv,meshphong_frag:wv,meshphysical_vert:Tv,meshphysical_frag:Ev,meshtoon_vert:Av,meshtoon_frag:Rv,points_vert:Cv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Lv,sprite_vert:Dv,sprite_frag:Nv},ha=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Yr(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:us});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Ge),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Pe(new Yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fs||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yc(i,t,e){return new ha(i,{minFilter:ds,generateMipmaps:t,type:ni,colorSpace:lr,depthBuffer:e})}function eo(i,t,e){return new vn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Tn,blending:us,depthTest:!1,depthWrite:!1})}function g0(i){return eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function x0(i){return eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zv=256,v0=256,Fv=512,uf=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Gc(6/r),16),zv),a=Math.min(2*o,v0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Yc(o,!1,!1),n.texture.minFilter=Ge);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Uv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fs||t.mapping===Ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gc(s),v0),Fv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Uv(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Wi={basic:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Dn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Dn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ye(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Dn([Tt.points,Tt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Dn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Dn([Tt.common,Tt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Dn([Tt.sprite,Tt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Dn([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Dn([Tt.lights,Tt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Wi.physical={uniforms:Dn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Wc={r:0,b:0,g:0},kv=new pe,k0=new te;k0.set(-1,0,0,0,1,0,0,0,1);function Ov(i,t,e,n,s,r){let o=new ye(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,g=null;function y(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===fs||v===Ds||v===ta||v===ea)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(w):S=t.get(S)}return S}function p(w){let S=w.background,v=m.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new uf(i)),v.renderTarget=g.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function d(w){let S=!1,v=y(w);v===null?_(o,a):v&&v.isColor&&(_(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,S){let v=y(S);v&&v.isCubeTexture?(c===void 0&&(c=new Pe(new Yr(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:pr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k0),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Re,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Pe(new Es(2,2),new vn({name:"BackgroundMaterial",uniforms:pr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,S){w.getRGB(Wc,Qu(i)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,_(o,a)},render:d,addToRenderList:x,dispose:M}}function Bv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(A,I,P,L,U){let k=!1,z=f(A,L,P,I);r!==z&&(r=z,c(r.object)),k=m(A,L,P,U),k&&g(A,L,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(A,I,P,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,I,P,L){let U=L.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let z=A.isInstancedMesh===!0?A.id:0,G=k[z];G===void 0&&(G={},k[z]=G);let B=G[P.id];B===void 0&&(B={},G[P.id]=B);let q=B[U];return q===void 0&&(q=u(l()),B[U]=q),q}function u(A){let I=[],P=[],L=[];for(let U=0;U<e;U++)I[U]=0,P[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:L,object:A,attributes:{},index:null}}function m(A,I,P,L){let U=r.attributes,k=I.attributes,z=0,G=P.getAttributes();for(let B in G)if(G[B].location>=0){let tt=U[B],it=k[B];if(it===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(it=A.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function g(A,I,P,L){let U={},k=I.attributes,z=0,G=P.getAttributes();for(let B in G)if(G[B].location>=0){let tt=k[B];tt===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(tt=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(tt=A.instanceColor));let it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),U[B]=it,z++}r.attributes=U,r.attributesNum=z,r.index=L}function y(){let A=r.newAttributes;for(let I=0,P=A.length;I<P;I++)A[I]=0}function p(A){d(A,0)}function d(A,I){let P=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;P[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),U[A]!==I&&(i.vertexAttribDivisor(A,I),U[A]=I)}function x(){let A=r.newAttributes,I=r.enabledAttributes;for(let P=0,L=I.length;P<L;P++)I[P]!==A[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function _(A,I,P,L,U,k,z){z===!0?i.vertexAttribIPointer(A,I,P,U,k):i.vertexAttribPointer(A,I,P,L,U,k)}function M(A,I,P,L){y();let U=L.attributes,k=P.getAttributes(),z=I.defaultAttributeValues;for(let G in k){let B=k[G];if(B.location>=0){let q=U[G];if(q===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let tt=q.normalized,it=q.itemSize,At=t.get(q);if(At===void 0)continue;let V=At.buffer,at=At.type,ct=At.bytesPerElement,Mt=at===i.INT||at===i.UNSIGNED_INT||q.gpuType===oc;if(q.isInterleavedBufferAttribute){let lt=q.data,Rt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,le=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)d(B.location+ut,lt.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ut=0;ut<B.locationSize;ut++)p(B.location+ut);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ut=0;ut<B.locationSize;ut++)_(B.location+ut,it/B.locationSize,at,tt,Rt*ct,(le+it/B.locationSize*ut)*ct,Mt)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<B.locationSize;lt++)d(B.location+lt,q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<B.locationSize;lt++)p(B.location+lt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let lt=0;lt<B.locationSize;lt++)_(B.location+lt,it/B.locationSize,at,tt,it*ct,it/B.locationSize*lt*ct,Mt)}}else if(z!==void 0){let tt=z[G];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}x()}function w(){E();for(let A in n){let I=n[A];for(let P in I){let L=I[P];for(let U in L){let k=L[U];for(let z in k)h(k[z].object),delete k[z];delete L[U]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let P in I){let L=I[P];for(let U in L){let k=L[U];for(let z in k)h(k[z].object),delete k[z];delete L[U]}}delete n[A.id]}function v(A){for(let I in n){let P=n[I];for(let L in P){let U=P[L];if(U[A.id]===void 0)continue;let k=U[A.id];for(let z in k)h(k[z].object),delete k[z];delete U[A.id]}}}function b(A){for(let I in n){let P=n[I],L=A.isInstancedMesh===!0?A.id:0,U=P[L];if(U!==void 0){for(let k in U){let z=U[k];for(let G in z)h(z[G].object),delete z[G];delete U[k]}delete P[L],Object.keys(P).length===0&&delete n[I]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function Hv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ln&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Wn&&v!==En&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:S}}function Vv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,_=x*4,M=d.clippingState||null;l.value=M,M=h(g,u,_,m);for(let w=0;w!==_;++w)M[w]=e[w];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let d=m+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let _=0,M=m;_!==y;++_,M+=4)o.copy(f[_]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var y0=256,Wv=3,qv=20,O0=256,B0=16,Xv=3,Yv=new Y,Zv=new ye,Zc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Zv));let p=new Jr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(y0,Gc(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===Ds?this._setSize(t.image.length===0?y0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yc(t,!1,!1),n=Math.log2(t)-Wv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=$v());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/B0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Xv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(O0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Jv(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${O0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $v(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kv(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ta||m===ea)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new ha(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===ta||m===ea,y=m===fs||m===Ds;if(g||y){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Zc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new Zc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===ta?u.mapping=fs:m===ea&&(u.mapping=Ds),u}function l(u){let m=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Qv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zi("WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let x=y!==null?y.count:p.count-1,_=p.count>=65535?Vo:Go,M=new _(Math.ceil(x/3)*6,1),w=M.array;if(y!==null){let v=y.array;d=y.version;for(let b=0,E=0;b<x;b+=3){let T=v[b+0],A=v[b+1],I=v[b+2];w[E++]=T,w[E++]=A,w[E++]=A,w[E++]=I,w[E++]=I,w[E++]=T}}else{d=p.version;for(let v=0,b=0;v<x;v+=3){let E=v+0,T=v+1,A=v+2;w[b++]=E,w[b++]=T,w[b++]=T,w[b++]=A,w[b++]=A,w[b++]=E}}M.version=d;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function ey(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let y=0;for(let p=0;p<m;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ny(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let E=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let M=a.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*f),v=new cr(S,M,w,f);v.type=En,v.needsUpdate=!0;let b=_*4;for(let T=0;T<f;T++){let A=p[T],I=d[T],P=x[T],L=M*w*4*T;for(let U=0;U<A.count;U++){let k=U*b;m===!0&&(s.fromBufferAttribute(A,U),S[L+k+0]=s.x,S[L+k+1]=s.y,S[L+k+2]=s.z,S[L+k+3]=0),g===!0&&(s.fromBufferAttribute(I,U),S[L+k+4]=s.x,S[L+k+5]=s.y,S[L+k+6]=s.z,S[L+k+7]=0),y===!0&&(s.fromBufferAttribute(P,U),S[L+k+8]=s.x,S[L+k+9]=s.y,S[L+k+10]=s.z,S[L+k+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new se(M,w)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ry={[Du]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[ku]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function oy(i,t,e,n,s,r){let o=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wn;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let f=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(h,f),m=new Is(-1,1,1,-1,0,1),g=null,y=null,p=!1,d,x=null,_=[],M=!1,w=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let b=0;b<_.length;b++){let E=_[b];E.setSize&&E.setSize(S,v)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let v=o.width,b=o.height;_.length>0&&a===null&&(a=new ln(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new ln(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ci(v,b),r===!0&&(c.format=Hi,c.type=fr)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<_.length;T++){let A=_[T];A.setSize&&A.setSize(v,b),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,v){if(p||S.toneMapping===Bi&&_.length===0)return!1;if(x=v,v!==null){let b=v.width,E=v.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return M===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Bi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=d,p=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let E=o,T=a;for(let A=0;A<_.length;A++){let I=_[A];I.enabled!==!1&&(I.render(S,T,E,b),I.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,f.defines={},ge.getTransfer(g)===Re&&(f.defines.SRGB_TRANSFER="");let A=ry[y];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(x),S.render(u,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var H0=new Sn,G0=new ci(1,1),V0=new qo(1),W0=new cr,q0=new Ol,X0=new Wo,_0=[],M0=[],b0=new Float32Array(16),S0=new Float32Array(9),w0=new Float32Array(4);function no(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $c(i,t){let e=M0[t];e===void 0&&(e=new Int32Array(t),M0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;w0.set(n),i.uniformMatrix2fv(this.addr,!1,w0),fn(e,n)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;S0.set(n),i.uniformMatrix3fv(this.addr,!1,S0),fn(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;b0.set(n),i.uniformMatrix4fv(this.addr,!1,b0),fn(e,n)}}function py(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Kc(i){return i.version===0&&(i.compareFunction=$u,i.needsUpdate=!0),i}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kc(G0):r=H0,e.setTexture2D(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||q0,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kc(V0):r=X0,e.setTextureCube(t||r,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||W0,s)}function Ey(i){switch(i){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return vy;case 36294:return yy;case 36295:return _y;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(i,t){i.uniform1fv(this.addr,t)}function Ry(i,t){let e=no(t,this.size,2);i.uniform2fv(this.addr,e)}function Cy(i,t){let e=no(t,this.size,3);i.uniform3fv(this.addr,e)}function Py(i,t){let e=no(t,this.size,4);i.uniform4fv(this.addr,e)}function Iy(i,t){let e=no(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ly(i,t){let e=no(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dy(i,t){let e=no(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ny(i,t){i.uniform1iv(this.addr,t)}function zy(i,t){i.uniform2iv(this.addr,t)}function Fy(i,t){i.uniform3iv(this.addr,t)}function Uy(i,t){i.uniform4iv(this.addr,t)}function ky(i,t){i.uniform1uiv(this.addr,t)}function Oy(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function Hy(i,t){i.uniform4uiv(this.addr,t)}function Gy(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kc(G0):o=H0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Vy(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||q0,r[o])}function Wy(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kc(V0):o=X0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qy(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||W0,r[o])}function Xy(i){switch(i){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return zy;case 35668:case 35672:return Fy;case 35669:case 35673:return Uy;case 5125:return ky;case 36294:return Oy;case 36295:return By;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return qy}}var ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}},pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function T0(i,t){i.seq.push(t),i.map[t.id]=t}function Yy(i,t,e){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),o=cf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){T0(e,c===void 0?new ff(a,i,t):new df(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new pf(a),T0(e,f)),e=f}}}var to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Yy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function E0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zy=37297,Jy=0;function $y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var A0=new te;function Ky(i){ge._getMatrix(A0,ge.workingColorSpace,i);let t=`mat3( ${A0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function R0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$y(i.getShaderSource(t),a)}else return r}function jy(i,t){let e=Ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[Du]:"Linear",[Nu]:"Reinhard",[zu]:"Cineon",[Fu]:"ACESFilmic",[ku]:"AgX",[Ou]:"Neutral",[Uu]:"Custom"};function t_(i,t){let e=Qy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new Y;function e_(){ge.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function i_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function C0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function P0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(r_,o_)}function o_(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mf(e)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(i){return i.replace(a_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function L0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var c_={[jo]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[Ds]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d_={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=h_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(e),f=p_(e),u=n_(e),m=i_(r),g=s.createProgram(),y,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ca).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(y=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?he.tonemapping_pars_fragment:"",e.toneMapping!==Bi?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=mf(o),o=C0(o,e),o=P0(o,e),a=mf(a),a=C0(a,e),a=P0(a,e),o=I0(o),a=I0(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=d+y+o,_=d+p+a,M=E0(s,s.VERTEX_SHADER,x),w=E0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(w)||"",L=A.trim(),U=I.trim(),k=P.trim(),z=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let B=R0(s,M,"vertex"),q=R0(s,w,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+B+`
`+q)}else L!==""?Jt("WebGLProgram: Program Info Log:",L):(U===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:z,programLog:L,vertexShader:{log:U,prefix:y},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(w),v=new to(s,g),b=s_(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,Zy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var g_=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xf(t),e.set(t,n)),n}},xf=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function x_(i){return i===Gi||i===oa||i===aa}function v_(i,t,e,n,s,r){let o=new Bo,a=new gf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,E,T,A,I){let P=T.fog,L=A.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||U,k),G=u[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&Jt("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=q!==void 0?q.length:0,it=0;L.morphAttributes.position!==void 0&&(it=1),L.morphAttributes.normal!==void 0&&(it=2),L.morphAttributes.color!==void 0&&(it=3);let At,V,at,ct;if(G){let wt=Wi[G];At=wt.vertexShader,V=wt.fragmentShader}else{At=v.vertexShader,V=v.fragmentShader;let wt=a.getVertexShaderStage(v),ce=a.getFragmentShaderStage(v);a.update(v,wt,ce),at=wt.id,ct=ce.id}let Mt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Rt=A.isInstancedMesh===!0,le=A.isBatchedMesh===!0,ut=!!v.map,Vt=!!v.matcap,Ot=!!z,Ft=Ot&&z.isPMREMTexture===!0,de=!!v.aoMap,Qt=!!v.lightMap,ot=!!v.bumpMap&&v.wireframe===!1,Ut=!!v.normalMap,Ie=!!v.displacementMap,Ae=!!v.emissiveMap,Se=!!v.metalnessMap,Fe=!!v.roughnessMap,sn=v.anisotropy>0,H=v.clearcoat>0,mn=v.diffuseRoughness>0,we=v.dispersion>0,Le=v.retroreflectivity>0,gt=v.iridescence>0,Ke=v.sheen>0,Gt=v.transmission>0,$t=sn&&!!v.anisotropyMap,D=H&&!!v.clearcoatMap,R=H&&!!v.clearcoatNormalMap,W=H&&!!v.clearcoatRoughnessMap,nt=mn&&!!v.diffuseRoughnessMap,Q=gt&&!!v.iridescenceMap,pt=gt&&!!v.iridescenceThicknessMap,xt=Ke&&!!v.sheenColorMap,K=Ke&&!!v.sheenRoughnessMap,j=!!v.specularMap,vt=!!v.specularColorMap,Ct=!!v.specularIntensityMap,F=Gt&&!!v.transmissionMap,$=Gt&&!!v.thicknessMap,st=!!v.gradientMap,dt=!!v.alphaMap,bt=v.alphaTest>0,St=!!v.alphaHash,Wt=!!v.extensions,rt=Bi;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let ae=Ft?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:V,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:le,batchingColor:le&&A._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&A.instanceColor!==null,instancingMorph:Rt&&A.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ut,matcap:Vt,envMap:Ot,envMapMode:Ot&&z.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?ae.length-1:null,envMapSize:Ft?ae[0].width:null,aoMap:de,lightMap:Qt,bumpMap:ot,normalMap:Ut,displacementMap:Ie,emissiveMap:Ae,normalMapObjectSpace:Ut&&v.normalMapType===Qp,normalMapTangentSpace:Ut&&v.normalMapType===Zu,packedNormalMap:Ut&&v.normalMapType===Zu&&x_(v.normalMap.format),metalnessMap:Se,roughnessMap:Fe,anisotropy:sn,anisotropyMap:$t,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:mn,diffuseRoughnessMap:nt,dispersion:we,retroreflection:Le,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:pt,sheen:Ke,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:j,specularColorMap:vt,specularIntensityMap:Ct,transmission:Gt,transmissionMap:F,thicknessMap:$,gradientMap:st,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:bt,alphaHash:St,combine:v.combine,mapUv:ut&&m(v.map.channel),aoMapUv:de&&m(v.aoMap.channel),lightMapUv:Qt&&m(v.lightMap.channel),bumpMapUv:ot&&m(v.bumpMap.channel),normalMapUv:Ut&&m(v.normalMap.channel),displacementMapUv:Ie&&m(v.displacementMap.channel),emissiveMapUv:Ae&&m(v.emissiveMap.channel),metalnessMapUv:Se&&m(v.metalnessMap.channel),roughnessMapUv:Fe&&m(v.roughnessMap.channel),anisotropyMapUv:$t&&m(v.anisotropyMap.channel),clearcoatMapUv:D&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(v.sheenRoughnessMap.channel),specularMapUv:j&&m(v.specularMap.channel),specularColorMapUv:vt&&m(v.specularColorMap.channel),specularIntensityMapUv:Ct&&m(v.specularIntensityMap.channel),transmissionMapUv:F&&m(v.transmissionMap.channel),thicknessMapUv:$&&m(v.thicknessMap.channel),alphaMapUv:dt&&m(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ut||sn),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(ut||dt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ut===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:ut&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:Ae&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(p(b,v),d(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function d(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let b=u[v.type],E;if(b){let T=Wi[b];E=d0.clone(T.uniforms)}else E=v.uniforms;return E}function _(v,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new m_(i,b,v,s),c.push(E),h.set(b,E)),E}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function y_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function __(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function D0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function N0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,y,p,d){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:d},i[t]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=g,x.materialVariant=o(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=p,x.group=d),t++,x}function l(u,m,g,y,p,d,x){x.reversedDepth===!0&&(p=-p);let _=a(u,m,g,y,p,d);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(u,m,g,y,p,d){let x=a(u,m,g,y,p,d);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,m){e.length>1&&e.sort(u||__),n.length>1&&n.sort(m||D0),s.length>1&&s.sort(m||D0)}function f(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function M_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new N0,i.set(n,[o])):s>=r.length?(o=new N0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new ye};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E_(i){let t=new b_,e=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new pe,o=new pe;function a(c){let h=0,f=0,u=0,m=0,g=0,y=0,p=0,d=0,x=0,_=0,M=0,w=0,S=0,v=0,b=0,E=0;c.sort(T_);for(let A=0,I=c.length;A<I;A++){let P=c[A],L=P.color,U=P.intensity,k=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Gi?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*U,f+=L.g*U,u+=L.b*U;else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=z;let tt=B.getViewportCount();for(let it=0;it<tt;it++)n.sunShadowMatrix[y+it]=B.getMatrix(it),n.sunShadowCascade[y+it]=B._cascadeData[it];y+=tt,g++}n.sun[m]=G,m++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=G,p++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(L).multiplyScalar(U),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;let B=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,B.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=B.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=z,v++}x++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(L).multiplyScalar(U),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=G,_++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let B=P.shadow,q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[d]=q,n.pointShadowMap[d]=z,n.pointShadowMatrix[d]=P.shadow.matrix,S++}n.point[d]=G,d++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(U),G.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[M]=G,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==d||T.spotLength!==x||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=p,n.spot.length=x,n.rectArea.length=_,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,T.sunLength=m,T.directionalLength=p,T.pointLength=d,T.spotLength=x,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=b,n.version=w_++)}function l(c,h){let f=0,u=0,m=0,g=0,y=0,p=0,d=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),u++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),p++}}}return{setup:a,setupView:l,state:n}}function z0(i){let t=new E_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new z0(i),t.set(s,[a])):r>=o.length?(a=new z0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,P_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],I_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],F0=new pe,la=new Y,hf=new Y;function L_(i,t,e){let n=new wi,s=new se,r=new se,o=new Me,a=new ql,l=new Xl,c={},h=e.maxTextureSize,f={[Oi]:Tn,[Tn]:Oi,[Je]:Je},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new wn;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let d=this.type;this.render=function(S,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Pp&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=d!==this.type;P&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=S.length;L<U;L++){let k=S[L],z=k.shadow;if(z===void 0){Jt("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let G=z.getFrameExtents();s.multiply(G),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,z.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===$r){if(k.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ln(s.x,s.y,{format:Gi,type:ni,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new ci(s.x,s.y,En),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ce,z.map.depthTexture.magFilter=Ce}else k.isPointLight?(z.map=new ha(s.x),z.map.depthTexture=new qo(s.x,Jn)):(z.map=new ln(s.x,s.y),z.map.depthTexture=new ci(s.x,s.y,Jn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===jo?(z.map.depthTexture.compareFunction=B?Ju:Qr,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ce,z.map.depthTexture.magFilter=Ce);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,b);let tt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let it=0;it<q;it++){let At=z.getCamera(it);if(k.isPointLight){let V=z.camera,at=z.matrix,ct=k.distance||V.far;ct!==V.far&&(V.far=ct,V.updateProjectionMatrix()),la.setFromMatrixPosition(k.matrixWorld),V.position.copy(la),hf.copy(V.position),hf.add(P_[it]),V.up.copy(I_[it]),V.lookAt(hf),V.updateMatrixWorld(),at.makeTranslation(-la.x,-la.y,-la.z),F0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(F0,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,it),i.clear();else{it===0&&(i.setRenderTarget(z.map),i.clear());let V=z.getViewport(it);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(o)}n=z.getFrustum(it),M(v,b,At,k,tt,this.type)}z.isPointLightShadow!==!0&&this.type===$r&&x(z,b),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,A)};function x(S,v){let b=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(s.x,s.y,{format:Gi,type:ni}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,u,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,m,y,null)}function _(S,v,b,E){let T=null,A=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=T.uuid,P=v.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let U=L[P];U===void 0&&(U=T.clone(),L[P]=U,v.addEventListener("dispose",w)),T=U}if(T.visible=v.visible,T.wireframe=v.wireframe,E===$r?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=b}return T}function M(S,v,b,E,T,A){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===$r)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=t.update(S),U=S.material;if(Array.isArray(U)){let k=L.groups;for(let z=0,G=k.length;z<G;z++){let B=k[z],q=U[B.materialIndex];if(q&&q.visible){let tt=_(S,q,E,A);S.onBeforeShadow(i,S,v,b,L,tt,B),i.renderBufferDirect(b,null,L,tt,S,B),S.onAfterShadow(i,S,v,b,L,tt,B)}}}else if(U.visible){let k=_(S,U,E,A);S.onBeforeShadow(i,S,v,b,L,k,null),i.renderBufferDirect(b,null,L,k,S,null),S.onAfterShadow(i,S,v,b,L,k,null)}}let P=S.children;for(let L=0,U=P.length;L<U;L++)M(P[L],v,b,E,T,A)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let E=c[b],T=S.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function D_(i,t){function e(){let F=!1,$=new Me,st=null,dt=new Me(0,0,0,0);return{setMask:function(bt){st!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),st=bt)},setLocked:function(bt){F=bt},setClear:function(bt,St,Wt,rt,ae){ae===!0&&(bt*=rt,St*=rt,Wt*=rt),$.set(bt,St,Wt,rt),dt.equals($)===!1&&(i.clearColor(bt,St,Wt,rt),dt.copy($))},reset:function(){F=!1,st=null,dt.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,st=null,dt=null,bt=null;return{setReversed:function(St){if($!==St){let Wt=t.get("EXT_clip_control");St?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),$=St;let rt=bt;bt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(St){St?lt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(St){st!==St&&!F&&(i.depthMask(St),st=St)},setFunc:function(St){if($&&(St=c0[St]),dt!==St){switch(St){case Al:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Il:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=St}},setLocked:function(St){F=St},setClear:function(St){bt!==St&&(bt=St,$&&(St=1-St),i.clearDepth(St))},reset:function(){F=!1,st=null,dt=null,bt=null,$=!1}}}function s(){let F=!1,$=null,st=null,dt=null,bt=null,St=null,Wt=null,rt=null,ae=null;return{setTest:function(Nt){F||(Nt?lt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Nt){$!==Nt&&!F&&(i.stencilMask(Nt),$=Nt)},setFunc:function(Nt,wt,ce){(st!==Nt||dt!==wt||bt!==ce)&&(i.stencilFunc(Nt,wt,ce),st=Nt,dt=wt,bt=ce)},setOp:function(Nt,wt,ce){(St!==Nt||Wt!==wt||rt!==ce)&&(i.stencilOp(Nt,wt,ce),St=Nt,Wt=wt,rt=ce)},setLocked:function(Nt){F=Nt},setClear:function(Nt){ae!==Nt&&(i.clearStencil(Nt),ae=Nt)},reset:function(){F=!1,$=null,st=null,dt=null,bt=null,St=null,Wt=null,rt=null,ae=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],y=null,p=!1,d=null,x=null,_=null,M=null,w=null,S=null,v=null,b=new ye(0,0,0),E=0,T=!1,A=null,I=null,P=null,L=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=G>=2);let q=null,tt={},it=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),V=new Me().fromArray(it),at=new Me().fromArray(At);function ct(F,$,st,dt){let bt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<st;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D($+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return St}let Mt={};Mt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Gr),Ut(!1),Ie(Au),lt(i.CULL_FACE),Qt(us);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Rt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function le(F,$){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[F]===$?!1:(i.bindFramebuffer(F,$),u[F]=$,!0)}function ut(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function Vt(F,$){let st=g,dt=!1;if(F){st=m.get($),st===void 0&&(st=[],m.set($,st));let bt=F.textures;if(st.length!==bt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Wt=bt.length;St<Wt;St++)st[St]=i.COLOR_ATTACHMENT0+St;st.length=bt.length,dt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,dt=!0);dt&&i.drawBuffers(st)}function Ot(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let Ft={[ur]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Dp]:i.FUNC_REVERSE_SUBTRACT};Ft[Np]=i.MIN,Ft[zp]=i.MAX;let de={[Fp]:i.ZERO,[Up]:i.ONE,[kp]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Iu]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Hp]:i.ONE_MINUS_DST_ALPHA,[qp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Zp]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(F,$,st,dt,bt,St,Wt,rt,ae,Nt){if(F===us){p===!0&&(Rt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),F!==Ip){if(F!==d||Nt!==T){if((x!==ur||w!==ur)&&(i.blendEquation(i.FUNC_ADD),x=ur,w=ur),Nt)switch(F){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",F);break}_=null,M=null,S=null,v=null,b.set(0,0,0),E=0,d=F,T=Nt}return}bt=bt||$,St=St||st,Wt=Wt||dt,($!==x||bt!==w)&&(i.blendEquationSeparate(Ft[$],Ft[bt]),x=$,w=bt),(st!==_||dt!==M||St!==S||Wt!==v)&&(i.blendFuncSeparate(de[st],de[dt],de[St],de[Wt]),_=st,M=dt,S=St,v=Wt),(rt.equals(b)===!1||ae!==E)&&(i.blendColor(rt.r,rt.g,rt.b,ae),b.copy(rt),E=ae),d=F,T=!1}function ot(F,$){F.side===Je?Rt(i.CULL_FACE):lt(i.CULL_FACE);let st=F.side===Tn;$&&(st=!st),Ut(st),F.blending===Ls&&F.transparent===!1?Qt(us):Qt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let dt=F.stencilWrite;a.setTest(dt),dt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(F){A!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),A=F)}function Ie(F){F!==Rp?(lt(i.CULL_FACE),F!==I&&(F===Au?i.cullFace(i.BACK):F===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),I=F}function Ae(F){F!==P&&(z&&i.lineWidth(F),P=F)}function Se(F,$,st){F?(lt(i.POLYGON_OFFSET_FILL),(L!==$||U!==st)&&(L=$,U=st,o.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):Rt(i.POLYGON_OFFSET_FILL)}function Fe(F){F?lt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function sn(F){F===void 0&&(F=i.TEXTURE0+k-1),q!==F&&(i.activeTexture(F),q=F)}function H(F,$,st){st===void 0&&(q===null?st=i.TEXTURE0+k-1:st=q);let dt=tt[st];dt===void 0&&(dt={type:void 0,texture:void 0},tt[st]=dt),(dt.type!==F||dt.texture!==$)&&(q!==st&&(i.activeTexture(st),q=st),i.bindTexture(F,$||Mt[F]),dt.type=F,dt.texture=$)}function mn(){let F=tt[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function gt(){try{i.texSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function D(){try{i.texStorage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function R(){try{i.texStorage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function nt(){try{i.texImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function Q(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function pt(F,$){f[F]!==$&&(i.pixelStorei(F,$),f[F]=$)}function xt(F){V.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function K(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function j(F,$){let st=c.get($);st===void 0&&(st=new WeakMap,c.set($,st));let dt=st.get(F);dt===void 0&&(dt=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,dt,dt),st.set(F,dt))}function vt(F,$,st){let bt=c.get($).get(F);l[bt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,st),l[bt]=st)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,tt={},u={},l={},m=new WeakMap,g=[],y=null,p=!1,d=null,x=null,_=null,M=null,w=null,S=null,v=null,b=new ye(0,0,0),E=0,T=!1,A=null,I=null,P=null,L=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Rt,bindFramebuffer:le,getBoundFramebuffer:ut,drawBuffers:Vt,useProgram:Ot,setBlending:Qt,setMaterial:ot,setFlipSided:Ut,setCullFace:Ie,setLineWidth:Ae,setPolygonOffset:Se,setScissorTest:Fe,activeTexture:sn,bindTexture:H,unbindTexture:mn,compressedTexImage2D:we,compressedTexImage3D:Le,texImage2D:W,texImage3D:nt,pixelStorei:pt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:vt,texStorage2D:D,texStorage3D:R,texSubImage2D:gt,texSubImage3D:Ke,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$t,scissor:xt,viewport:K,reset:Ct}}function N_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,y=new FinalizationRegistry(D=>g.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,R){return p?new OffscreenCanvas(D,R):Vr("canvas")}function x(D,R,W){let nt=1,Q=$t(D);if((Q.width>W||Q.height>W)&&(nt=W/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pt=Math.floor(nt*Q.width),xt=Math.floor(nt*Q.height);u===void 0&&(u=d(pt,xt));let K=R?d(pt,xt):u;return K.width=pt,K.height=xt,K.getContext("2d").drawImage(D,0,0,pt,xt),Jt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+pt+"x"+xt+")."),K}else return"data"in D&&Jt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function _(D){return D.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,R,W,nt,Q,pt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;nt&&(xt=t.get("EXT_texture_norm16"),xt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=R;if(R===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8),W===i.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),W===i.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),R===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8),W===i.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),W===i.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),R===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),R===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),R===i.RGB&&(W===i.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),W===i.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),R===i.RGBA){let j=pt?Uo:ge.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=j===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),W===i.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(D,R){let W;return D?R===null||R===Jn||R===fr?W=i.DEPTH24_STENCIL8:R===En?W=i.DEPTH32F_STENCIL8:R===Kr&&(W=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Jn||R===fr?W=i.DEPTH_COMPONENT24:R===En?W=i.DEPTH_COMPONENT32F:R===Kr&&(W=i.DEPTH_COMPONENT16),W}function b(D,R){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ce&&D.minFilter!==Ge?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){let R=new WeakRef(D);n.get(D).__ref=R,g.add(R),y.register(D,R,R)}function T(D){let R=n.get(D).__ref;R!==void 0&&(g.delete(R),y.unregister(R))}function A(D){P(D.target)}function I(D){L(D.target)}function P(D){D.removeEventListener("dispose",A),T(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function L(D){D.removeEventListener("dispose",I),T(D),G(D)}function U(){for(let D of g){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):P(R))}g.clear(),f.clear()}function k(D){let R=n.get(D);if(R.__webglInit===void 0)return;let W=D.source,nt=m.get(W);if(nt){let Q=nt[R.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(D),Object.keys(nt).length===0&&m.delete(W)}n.remove(D)}function z(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let W=D.source,nt=m.get(W);delete nt[R.__cacheKey],o.memory.textures--}function G(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&P(W),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let pt=0;pt<R.__webglFramebuffer[Q].length;pt++)i.deleteFramebuffer(R.__webglFramebuffer[Q][pt]);else i.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)i.deleteFramebuffer(R.__webglFramebuffer[Q]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let nt=D.textures;for(let Q=0,pt=nt.length;Q<pt;Q++){let xt=n.get(nt[Q]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(nt[Q])}n.remove(D)}let B=0;function q(){B=0}function tt(){return B}function it(D){B=D}function At(){let D=B;return D>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function V(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function at(D,R){let W=n.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let nt=D.image;if(nt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(W,D,R);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+R)}function ct(D,R){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Qt(W,D,R);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+R)}function Mt(D,R){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Qt(W,D,R);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+R)}function lt(D,R){let W=n.get(D);if(D.version>0&&W.__version!==D.version){ot(W,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+R)}let Rt={[ws]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},le={[Ce]:i.NEAREST,[rc]:i.NEAREST_MIPMAP_NEAREST,[Hu]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Kp]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},ut={[e0]:i.NEVER,[$u]:i.ALWAYS,[n0]:i.LESS,[Qr]:i.LEQUAL,[i0]:i.EQUAL,[Ju]:i.GEQUAL,[s0]:i.GREATER,[r0]:i.NOTEQUAL};function Vt(D,R){let W=R.magFilter,nt=R.minFilter;if(R.type===En&&R.format!==Fi&&R.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((W!==Ce||nt!==Ce&&nt!==rc)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ce,nt=nt!==Ce&&nt!==Ge&&R.mipmaps.length>0?rc:Ce),i.texParameteri(D,i.TEXTURE_WRAP_S,Rt[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Rt[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Rt[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,le[W]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,le[nt]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ce||R.minFilter!==Hu&&R.minFilter!==ds||R.type===En&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ot(D,R){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",A),E(R));let nt=R.source,Q=m.get(nt);Q===void 0&&(Q={},m.set(nt,Q));let pt=V(R);if(pt!==D.__cacheKey){Q[pt]===void 0&&(Q[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[pt].usedTimes++;let xt=Q[D.__cacheKey];xt!==void 0&&(Q[D.__cacheKey].usedTimes--,xt.usedTimes===0&&z(R)),D.__cacheKey=pt,D.__webglTexture=Q[pt].texture}return W}function Ft(D,R,W){return Math.floor(Math.floor(D/W)/R)}function de(D,R,W,nt){let pt=D.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,W,nt,R.data);else{pt.sort((Ct,F)=>Ct.start-F.start);let xt=0;for(let Ct=1;Ct<pt.length;Ct++){let F=pt[xt],$=pt[Ct],st=F.start+F.count,dt=Ft($.start,R.width,4),bt=Ft(F.start,R.width,4);$.start<=st+1&&dt===bt&&Ft($.start+$.count-1,R.width,4)===dt?F.count=Math.max(F.count,$.start+$.count-F.start):(++xt,pt[xt]=$)}pt.length=xt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ct=0,F=pt.length;Ct<F;Ct++){let $=pt[Ct],st=Math.floor($.start/4),dt=Math.ceil($.count/4),bt=st%R.width,St=Math.floor(st/R.width),Wt=dt,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,bt,St,Wt,rt,W,nt,R.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Qt(D,R,W){let nt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=Ot(D,R),pt=R.source;e.bindTexture(nt,D.__webglTexture,i.TEXTURE0+W);let xt=n.get(pt);if(pt.version!==xt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let rt=ge.getPrimaries(ge.workingColorSpace),ae=R.colorSpace===Ti?null:ge.getPrimaries(R.colorSpace),Nt=R.colorSpace===Ti||rt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let j=x(R.image,!1,s.maxTextureSize);j=Gt(R,j);let vt=r.convert(R.format,R.colorSpace),Ct=r.convert(R.type),F=S(R.internalFormat,vt,Ct,R.normalized,R.colorSpace,R.isVideoTexture);Vt(nt,R);let $,st=R.mipmaps,dt=R.isVideoTexture!==!0,bt=xt.__version===void 0||Q===!0,St=pt.dataReady,Wt=b(R,j);if(R.isDepthTexture)F=v(R.format===Hi,R.type),bt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,F,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,vt,Ct,null));else if(R.isDataTexture)if(st.length>0){dt&&bt&&e.texStorage2D(i.TEXTURE_2D,Wt,F,st[0].width,st[0].height);for(let rt=0,ae=st.length;rt<ae;rt++)$=st[rt],dt?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,vt,Ct,$.data):e.texImage2D(i.TEXTURE_2D,rt,F,$.width,$.height,0,vt,Ct,$.data);R.generateMipmaps=!1}else dt?(bt&&e.texStorage2D(i.TEXTURE_2D,Wt,F,j.width,j.height),St&&de(R,j,vt,Ct)):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,vt,Ct,j.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){dt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,F,st[0].width,st[0].height,j.depth);for(let rt=0,ae=st.length;rt<ae;rt++)if($=st[rt],R.format!==Ln)if(vt!==null)if(dt){if(St)if(R.layerUpdates.size>0){let Nt=nf($.width,$.height,R.format,R.type);for(let wt of R.layerUpdates){let ce=$.data.subarray(wt*Nt/$.data.BYTES_PER_ELEMENT,(wt+1)*Nt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,wt,$.width,$.height,1,vt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,j.depth,vt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,F,$.width,$.height,j.depth,0,$.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,j.depth,vt,Ct,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,F,$.width,$.height,j.depth,0,vt,Ct,$.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{dt&&bt&&e.texStorage2D(i.TEXTURE_2D,Wt,F,st[0].width,st[0].height);for(let rt=0,ae=st.length;rt<ae;rt++)$=st[rt],R.format!==Ln?vt!==null?dt?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,vt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,F,$.width,$.height,0,$.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,vt,Ct,$.data):e.texImage2D(i.TEXTURE_2D,rt,F,$.width,$.height,0,vt,Ct,$.data)}else if(R.isDataArrayTexture)if(dt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,F,j.width,j.height,j.depth),St)if(R.layerUpdates.size>0){let rt=nf(j.width,j.height,R.format,R.type);for(let ae of R.layerUpdates){let Nt=j.data.subarray(ae*rt/j.data.BYTES_PER_ELEMENT,(ae+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,j.width,j.height,1,vt,Ct,Nt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,Ct,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,vt,Ct,j.data);else if(R.isData3DTexture)dt?(bt&&e.texStorage3D(i.TEXTURE_3D,Wt,F,j.width,j.height,j.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,Ct,j.data)):e.texImage3D(i.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,vt,Ct,j.data);else if(R.isFramebufferTexture){if(bt)if(dt)e.texStorage2D(i.TEXTURE_2D,Wt,F,j.width,j.height);else{let rt=j.width,ae=j.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,F,rt,ae,0,vt,Ct,null),rt>>=1,ae>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),f.add(R),rt.onpaint=ce=>{let rn=ce.changedElements;for(let di of f)rn.includes(di.image)&&(di.needsUpdate=!0)},rt.requestPaint();return}let ae;try{ae=rt.getElementImageDefaultSize(j)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;rt.requestPaint();return}let Nt=Math.ceil(ae.width),wt=Math.ceil(ae.height);if(Nt===0||wt===0)return;(bt||D.__width!==Nt||D.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Nt,D.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Nt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(dt&&bt){let rt=$t(st[0]);e.texStorage2D(i.TEXTURE_2D,Wt,F,rt.width,rt.height)}for(let rt=0,ae=st.length;rt<ae;rt++)$=st[rt],dt?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,vt,Ct,$):e.texImage2D(i.TEXTURE_2D,rt,F,vt,Ct,$);R.generateMipmaps=!1}else if(dt){if(bt){let rt=$t(j);e.texStorage2D(i.TEXTURE_2D,Wt,F,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ct,j)}else e.texImage2D(i.TEXTURE_2D,0,F,vt,Ct,j);_(R)&&R.mipmapsAutoUpdate===!0&&M(nt),xt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ot(D,R,W){if(R.image.length!==6)return;let nt=Ot(D,R),Q=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);let pt=n.get(Q);if(Q.version!==pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let xt=ge.getPrimaries(ge.workingColorSpace),K=R.colorSpace===Ti?null:ge.getPrimaries(R.colorSpace),j=R.colorSpace===Ti||xt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let vt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ct=R.image[0]&&R.image[0].isDataTexture,F=[];for(let wt=0;wt<6;wt++)!vt&&!Ct?F[wt]=x(R.image[wt],!0,s.maxCubemapSize):F[wt]=Ct?R.image[wt].image:R.image[wt],F[wt]=Gt(R,F[wt]);let $=F[0],st=r.convert(R.format,R.colorSpace),dt=r.convert(R.type),bt=S(R.internalFormat,st,dt,R.normalized,R.colorSpace),St=R.isVideoTexture!==!0,Wt=pt.__version===void 0||nt===!0,rt=Q.dataReady,ae=b(R,$);Vt(i.TEXTURE_CUBE_MAP,R);let Nt;if(R.isDepthTexture){if(bt=v(R.format===Hi,R.type),Wt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,$.width,$.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,$.width,$.height,0,st,dt,null)}else if(vt){St&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,bt,$.width,$.height);for(let wt=0;wt<6;wt++){Nt=F[wt].mipmaps;for(let ce=0;ce<Nt.length;ce++){let rn=Nt[ce];R.format!==Ln?st!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,0,0,rn.width,rn.height,st,rn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,bt,rn.width,rn.height,0,rn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,0,0,rn.width,rn.height,st,dt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,bt,rn.width,rn.height,0,st,dt,rn.data)}}}else{if(Nt=R.mipmaps,St&&Wt){Nt.length>0&&ae++;let wt=$t(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ct){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,F[wt].width,F[wt].height,st,dt,F[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,F[wt].width,F[wt].height,0,st,dt,F[wt].data);for(let ce=0;ce<Nt.length;ce++){let di=Nt[ce].image[wt].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,0,0,di.width,di.height,st,dt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,bt,di.width,di.height,0,st,dt,di.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,st,dt,F[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,st,dt,F[wt]);for(let ce=0;ce<Nt.length;ce++){let rn=Nt[ce];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,0,0,st,dt,rn.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,bt,st,dt,rn.image[wt])}}}_(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=Q.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ut(D,R,W,nt,Q,pt){let xt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=S(W.internalFormat,xt,K,W.normalized,W.colorSpace),vt=n.get(R),Ct=n.get(W);if(Ct.__renderTarget=R,!vt.__hasExternalTextures){let F=Math.max(1,R.width>>pt),$=Math.max(1,R.height>>pt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,pt,j,F,$,R.depth,0,xt,K,null):e.texImage2D(Q,pt,j,F,$,0,xt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),gt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,Ct.__webglTexture,0,Le(R)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,Ct.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(D,R,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let nt=R.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,pt=v(R.stencilBuffer,Q),xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(R),pt,R.width,R.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(R),pt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,D)}else{let nt=R.textures;for(let Q=0;Q<nt.length;Q++){let pt=nt[Q],xt=r.convert(pt.format,pt.colorSpace),K=r.convert(pt.type),j=S(pt.internalFormat,xt,K,pt.normalized,pt.colorSpace);gt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(R),j,R.width,R.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(R),j,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,j,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(D,R,W){let nt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(R.depthTexture);Q.__renderTarget=R;let pt=nt?R.depthTexture.image[0]:R.depthTexture.image;(!Q.__webglTexture||pt.width!==R.width||pt.height!==R.height)&&(pt.width=R.width,pt.height=R.height,R.depthTexture.needsUpdate=!0),nt?lt(R.depthTexture,0):at(R.depthTexture,0);let xt=Q.__webglTexture,K=Le(R),j=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=R.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Fi)gt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,xt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,xt,0);else if(R.depthTexture.format===Hi)gt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,xt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(D){let R=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let nt=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let Q=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),R.__depthDisposeCallback=Q}R.__boundDepthTexture=nt}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Ae(R.__webglFramebuffer[nt],D,nt);else D.texture.mipmaps.length>0?Ae(R.__webglFramebuffer[0],D,0):Ae(R.__webglFramebuffer,D,0);else if(W){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ie(R.__webglDepthbuffer[nt],D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ie(R.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(D,R,W){let nt=n.get(D);R!==void 0&&Ut(nt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Se(D)}function sn(D){let R=D.texture,W=n.get(D),nt=n.get(R);D.addEventListener("dispose",I),E(D);let Q=D.textures,pt=D.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=R.version,o.memory.textures++),pt){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(R.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<R.mipmaps.length;j++)W.__webglFramebuffer[K][j]=i.createFramebuffer()}else W.__webglFramebuffer[K]=i.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<R.mipmaps.length;K++)W.__webglFramebuffer[K]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xt)for(let K=0,j=Q.length;K<j;K++){let vt=n.get(Q[K]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&gt(D)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let vt=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),F=S(j.internalFormat,vt,Ct,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),$=Le(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,R);for(let K=0;K<6;K++)if(R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)Ut(W.__webglFramebuffer[K][j],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Ut(W.__webglFramebuffer[K],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,j=Q.length;K<j;K++){let vt=Q[K],Ct=n.get(vt),F=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ct.__webglTexture),Vt(F,vt),Ut(W.__webglFramebuffer,D,vt,i.COLOR_ATTACHMENT0+K,F,0),_(vt)&&M(F)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),Vt(K,R),R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)Ut(W.__webglFramebuffer[j],D,R,i.COLOR_ATTACHMENT0,K,j);else Ut(W.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,K,0);_(R)?M(K):R.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Se(D)}function H(D){let R=D.textures;for(let W=0,nt=R.length;W<nt;W++){let Q=R[W];if(_(Q)&&Q.mipmapsAutoUpdate===!0){let pt=w(D),xt=n.get(Q).__webglTexture;e.bindTexture(pt,xt),M(pt),e.unbindTexture()}}}let mn=[];function we(D){if(D.samples>0){if(gt(D)===!1){let R=D.textures,W=D.width,nt=D.height,Q=i.COLOR_BUFFER_BIT,pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(D),K=R.length>1;if(K)for(let vt=0;vt<R.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<R.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let Ct=n.get(R[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,Q,i.NEAREST),l===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&mn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let vt=0;vt<R.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let Ct=n.get(R[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Le(D){return Math.min(s.maxSamples,D.samples)}function gt(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Gt(D,R){let W=D.colorSpace,nt=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==lr&&W!==Ti&&(ge.getTransfer(W)===Re?(nt!==Ln||Q!==Wn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),R}function $t(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=ct,this.setTexture3D=Mt,this.setTextureCube=lt,this.rebindTextures=Fe,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=gt,this.dispose=U}function z_(i,t){function e(n,s=Ti){let r,o=ge.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Ln)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc||n===yc||n===_c||n===oa||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Uc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===aa||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:F_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,g=null,y=typeof XRWebGLBinding<"u",p=new vf,d={},x=e.getContextAttributes(),_=null,M=null,w=[],S=[],v=new se,b=null,E=null,T=new Bn;T.viewport=new Me;let A=new Bn;A.viewport=new Me;let I=[T,A],P=new ic,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let at=w[V];return at===void 0&&(at=new Xr,w[V]=at),at.getTargetRaySpace()},this.getControllerGrip=function(V){let at=w[V];return at===void 0&&(at=new Xr,w[V]=at),at.getGripSpace()},this.getHand=function(V){let at=w[V];return at===void 0&&(at=new Xr,w[V]=at),at.getHandSpace()};function k(V){let at=S.indexOf(V.inputSource);if(at===-1)return;let ct=w[at];ct!==void 0&&(ct.update(V.inputSource,V.frame,c||o),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",G);for(let V=0;V<w.length;V++){let at=S[V];at!==null&&(S[V]=null,w[V].disconnect(at))}L=null,U=null,p.reset();for(let V in d)delete d[V];if(t.setRenderTarget(_),m=null,u=null,f=null,s=null,M=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),E!==null){let V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Mt=null,lt=null;x.depth&&(lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?Hi:Fi,Mt=x.stencil?fr:Jn);let Rt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ln(u.textureWidth,u.textureHeight,{format:Ln,type:Wn,depthTexture:new ci(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ln(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(V){for(let at=0;at<V.removed.length;at++){let ct=V.removed[at],Mt=S.indexOf(ct);Mt>=0&&(S[Mt]=null,w[Mt].disconnect(ct))}for(let at=0;at<V.added.length;at++){let ct=V.added[at],Mt=S.indexOf(ct);if(Mt===-1){for(let Rt=0;Rt<w.length;Rt++)if(Rt>=S.length){S.push(ct),Mt=Rt;break}else if(S[Rt]===null){S[Rt]=ct,Mt=Rt;break}if(Mt===-1)break}let lt=w[Mt];lt&&lt.connect(ct)}}function B(V,at){at===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(at.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let at=V.near,ct=V.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),P.near=A.near=T.near=at,P.far=A.far=T.far=ct,(L!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,U=P.far),P.layers.mask=V.layers.mask|6,T.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Mt=V.parent,lt=P.cameras;B(P,Mt);for(let Rt=0;Rt<lt.length;Rt++)B(lt[Rt],Mt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),q(V,P,Mt)};function q(V,at,ct){ct===null?V.matrix.copy(at.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(at.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(at.projectionMatrix),V.projectionMatrixInverse.copy(at.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Fl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(V){return d[V]};let tt=null;function it(V,at){if(h=at.getViewerPose(c||o),g=at,h!==null){let ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Mt=!1;ct.length!==P.cameras.length&&(P.cameras.length=0,Mt=!0);for(let ut=0;ut<ct.length;ut++){let Vt=ct[ut],Ot=null;if(m!==null)Ot=m.getViewport(Vt);else{let de=f.getViewSubImage(u,Vt);Ot=de.viewport,ut===0&&(t.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(M))}let Ft=I[ut];Ft===void 0&&(Ft=new Bn,Ft.layers.enable(ut),Ft.viewport=new Me,I[ut]=Ft),Ft.matrix.fromArray(Vt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Vt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),ut===0&&(P.matrix.copy(Ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Mt===!0&&P.cameras.push(Ft)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let ut=f.getDepthInformation(ct[0]);ut&&ut.isValid&&ut.texture&&p.init(ut,s.renderState)}if(lt&&lt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let ut=0;ut<ct.length;ut++){let Vt=ct[ut].camera;if(Vt){let Ot=d[Vt];Ot||(Ot=new Xo,d[Vt]=Ot);let Ft=f.getCameraImage(Vt);Ot.sourceTexture=Ft}}}}for(let ct=0;ct<w.length;ct++){let Mt=S[ct],lt=w[ct];Mt!==null&&lt!==void 0&&lt.update(Mt,at,c||o)}tt&&tt(V,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let At=new U0;At.setAnimationLoop(it),this.setAnimationLoop=function(V){tt=V},this.dispose=function(){}}},k_=new pe,Y0=new te;Y0.set(-1,0,0,0,1,0,0,0,1);function O_(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Qu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,x,_,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),y(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,x,_):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Tn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Tn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let x=t.get(d),_=x.envMap,M=x.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Y0),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,_){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=_*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){let x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,t,e,n){let s={},r={};function o(x,_){let M=_.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,_){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));let w=_.program;n.updateUBOMapping(x,w);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let _=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)h(b[E],S,E,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,M,w){if(u(x,_,M,w)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let E=0;E<v.length;E++){let T=v[E],A=y(T,!0);f(T,x.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function u(x,_,M,w){let S=x.value,v=_+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],E=!1;for(let T=0;T<S.length;T++)m(S[T],b,T)===!0&&(E=!0);return E}return m(S,w,v)}function m(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let w=_[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let _=x.uniforms,M=0,w=16;for(let v=0,b=_.length;v<b;v++){let E=Array.isArray(_[v])?_[v]:[_[v]];for(let T=0,A=E.length;T<A;T++){let I=E[T],P=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(_[v])||Array.isArray(I.value),U=M;for(let z=0,G=P.length;z<G;z++){let B=P[z],q=y(B,L),tt=M%w,it=tt%q.boundary,At=tt+it;M+=it,At!==0&&w-At<q.storage&&(M+=w-At),z===0&&(U=M),M+=q.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((M-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let S=M%w;return S>0&&(M+=w-S),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let _=x.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function G_(){return Vi===null&&(Vi=new Si(H_,16,16,Gi,ni),Vi.name="DFG_LUT",Vi.minFilter=Ge,Vi.magFilter=Ge,Vi.wrapS=Ni,Vi.wrapT=Ni,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Jc=class{constructor(t={}){let{canvas:e=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Wn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=m,p=new Set([uc,hc,cc]),d=new Set([Wn,Jn,Kr,fr,ac,lc]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,I=null,P=null,L=null,U=null;this._outputColorSpace=ti;let k=0,z=0,G=null,B=-1,q=null,tt=new Me,it=new Me,At=null,V=new ye(0),at=0,ct=e.width,Mt=e.height,lt=1,Rt=null,le=null,ut=new Me(0,0,ct,Mt),Vt=new Me(0,0,ct,Mt),Ot=!1,Ft=new wi,de=new Gl,Qt=!1,ot=!1,Ut=new pe,Ie=new Y,Ae=new Me,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function sn(){return G===null?lt:1}let H=n;function mn(C,O){return e.getContext(C,O)}let we,Le,gt,Ke,Gt,$t,D,R,W,nt,Q,pt,xt,K,j,vt,Ct,F,$,st,dt,bt,St;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),H===null){let O="webgl2";if(H=mn(O,C),H===null)throw mn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(C){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+C.message),C}function Wt(){we=new Qv(H),we.init(),dt=new z_(H,we),Le=new Gv(H,we,t,dt),gt=new D_(H,we),Le.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),P=H.createFramebuffer(),L=H.createFramebuffer(),U=H.createFramebuffer(),Ke=new ny(H),Gt=new y_,$t=new N_(H,we,gt,Gt,Le,dt,Ke),D=new jv(T),R=new e1(H),bt=new Bv(H,R),W=new ty(H,R,Ke,bt),nt=new sy(H,W,R,bt,Ke),F=new iy(H,Le,$t),j=new Vv(Gt),Q=new v_(T,D,we,Le,bt,j),pt=new O_(T,Gt),xt=new M_,K=new A_(we),Ct=new Ov(T,D,gt,nt,g,l),vt=new L_(T,nt,Le),St=new B_(H,Ke,Le,gt),$=new Hv(H,we,Ke),st=new ey(H,we,Ke),Ke.programs=Q.programs,T.capabilities=Le,T.extensions=we,T.properties=Gt,T.renderLists=xt,T.shadowMap=vt,T.state=gt,T.info=Ke}y!==Wn&&(E=new oy(y,e.width,e.height,a,s,r));let rt=new yf(T,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=we.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=we.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(C){C===void 0||C===lt||(lt=C,this.setSize(ct,Mt,!1))},this.getSize=function(C){return C.set(ct,Mt)},this.setSize=function(C,O,J=!0){if(rt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=C,Mt=O,e.width=Math.floor(C*lt),e.height=Math.floor(O*lt),J===!0&&(e.style.width=C+"px",e.style.height=O+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(ct*lt,Mt*lt).floor()},this.setDrawingBufferSize=function(C,O,J){ct=C,Mt=O,lt=J,e.width=Math.floor(C*J),e.height=Math.floor(O*J),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(y===Wn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,O,J,X){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,O,J,X),gt.viewport(tt.copy(ut).multiplyScalar(sn()).round())},this.getScissor=function(C){return C.copy(Vt)},this.setScissor=function(C,O,J,X){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,O,J,X),gt.scissor(it.copy(Vt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(C){gt.setScissorTest(Ot=C)},this.setOpaqueSort=function(C){Rt=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,J=!0){let X=0;if(C){let Z=!1;if(G!==null){let yt=G.texture.format;Z=p.has(yt)}if(Z){let yt=G.texture.type,Pt=d.has(yt),_t=Ct.getClearColor(),Et=Ct.getClearAlpha(),Bt=_t.r,Zt=_t.g,me=_t.b;Pt?(x[0]=Bt,x[1]=Zt,x[2]=me,x[3]=Et,H.clearBufferuiv(H.COLOR,0,x)):(_[0]=Bt,_[1]=Zt,_[2]=me,_[3]=Et,H.clearBufferiv(H.COLOR,0,_))}else X|=H.COLOR_BUFFER_BIT}O&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),E!==null&&E.dispose(),Ct.dispose(),xt.dispose(),K.dispose(),$t.dispose(),Gt.dispose(),D.dispose(),nt.dispose(),W.dispose(),bt.dispose(),St.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ld),rt.removeEventListener("sessionend",Dd),Xs.stop()};function ae(C){C.preventDefault(),Oo("WebGLRenderer: Context Lost."),A=!0}function Nt(){Oo("WebGLRenderer: Context Restored."),A=!1;let C=Ke.autoReset,O=vt.enabled,J=vt.autoUpdate,X=vt.needsUpdate,Z=vt.type;Wt(),Ke.autoReset=C,vt.enabled=O,vt.autoUpdate=J,vt.needsUpdate=X,vt.type=Z}function wt(C){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let O=C.target;O.removeEventListener("dispose",ce),rn(O)}function rn(C){di(C),Gt.remove(C)}function di(C){let O=Gt.get(C).programs;O!==void 0&&(O.forEach(function(J){Q.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,J,X,Z,yt){O===null&&(O=Se);let Pt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_t=tg(C,O,J,X,Z);gt.setMaterial(X,Pt);let Et=J.index,Bt=1;if(X.wireframe===!0){if(Et=W.getWireframeAttribute(J),Et===void 0)return;Bt=2}let Zt=J.drawRange,me=J.attributes.position,Dt=Zt.start*Bt,fe=(Zt.start+Zt.count)*Bt;yt!==null&&(Dt=Math.max(Dt,yt.start*Bt),fe=Math.min(fe,(yt.start+yt.count)*Bt)),Et!==null?(Dt=Math.max(Dt,0),fe=Math.min(fe,Et.count)):me!=null&&(Dt=Math.max(Dt,0),fe=Math.min(fe,me.count));let je=fe-Dt;if(je<0||je===1/0)return;bt.setup(Z,X,_t,J,Et);let He,Ue=$;if(Et!==null&&(He=R.get(Et),Ue=st,Ue.setIndex(He)),Z.isMesh)X.wireframe===!0?(gt.setLineWidth(X.wireframeLinewidth*sn()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(Z.isLine){let Rn=X.linewidth;Rn===void 0&&(Rn=1),gt.setLineWidth(Rn*sn()),Z.isLineSegments?Ue.setMode(H.LINES):Z.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else Z.isPoints?Ue.setMode(H.POINTS):Z.isSprite&&Ue.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Rn=Z._multiDrawStarts,It=Z._multiDrawCounts,Un=Z._multiDrawCount,Te=Et?R.get(Et).bytesPerElement:1,Ys=Gt.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)Ys.setValue(H,"_gl_DrawID",Cn),Ue.render(Rn[Cn]/Te,It[Cn])}else if(Z.isInstancedMesh)Ue.renderInstances(Dt,je,Z.count);else if(J.isInstancedBufferGeometry){let Rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,Rn);Ue.renderInstances(Dt,je,It)}else Ue.render(Dt,je)};function Id(C,O,J,X){I!==null&&C.isNodeMaterial&&I.setObject(X,C),Qt===!0&&j.setState(C,J,!1),C.transparent===!0&&C.side===Je&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,Mo(C,O,X),C.side=Oi,C.needsUpdate=!0,Mo(C,O,X),C.side=Je):Mo(C,O,X)}this.compile=function(C,O,J=null){J===null&&(J=C),I!==null&&I.renderStart(C,O,J),S=K.get(J),S.init(O),b.push(S),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),C!==J&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),ot=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,ot),Qt===!0&&j.setGlobalState(this.clippingPlanes,O),I!==null&&vt.render(S.state.shadowsArray,J,O);let X=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let yt=Z.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let _t=yt[Pt];Id(_t,J,O,Z),X.add(_t)}else Id(yt,J,O,Z),X.add(yt)}),S=b.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(C,O,J=null){let X=this.compile(C,O,J);return new Promise(Z=>{function yt(){if(X.forEach(function(Pt){let Et=Gt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&X.delete(Pt)}),X.size===0){Z(C);return}setTimeout(yt,10)}we.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Bh=null;function jm(C){Bh&&Bh(C)}function Ld(){Xs.stop()}function Dd(){Xs.start()}let Xs=new U0;Xs.setAnimationLoop(jm),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(C){Bh=C,rt.setAnimationLoop(C),C===null?Xs.stop():Xs.start()},rt.addEventListener("sessionstart",Ld),rt.addEventListener("sessionend",Dd),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(C,O);let J=rt.enabled===!0&&rt.isPresenting===!0,X=E!==null&&(G===null||J)&&E.begin(T,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,O,G),S=K.get(C,b.length),S.init(O),S.state.textureUnits=$t.getTextureUnits(),b.push(S),Ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):Ft.setFromProjectionMatrix(Ut,li,O.reversedDepth),ot=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,ot),w=xt.get(C,v.length),w.init(),v.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Pt=T.xr.getDepthSensingMesh();Pt!==null&&Hh(Pt,O,-1/0,T.sortObjects)}Hh(C,O,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(Rt,le),Fe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Fe&&Ct.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&j.beginShadows();let Z=S.state.shadowsArray;if(vt.render(Z,C,O),Qt===!0&&j.endShadows(),(X&&E.hasRenderPass())===!1){let Pt=w.opaque,_t=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Et=O.cameras;if(_t.length>0)for(let Bt=0,Zt=Et.length;Bt<Zt;Bt++){let me=Et[Bt];zd(Pt,_t,C,me)}Fe&&Ct.render(C);for(let Bt=0,Zt=Et.length;Bt<Zt;Bt++){let me=Et[Bt];Nd(w,C,me,me.viewport)}}else _t.length>0&&zd(Pt,_t,C,O),Fe&&Ct.render(C),Nd(w,C,O)}G!==null&&z===0&&($t.updateMultisampleRenderTarget(G),$t.updateRenderTargetMipmap(G)),X&&E.end(T),C.isScene===!0&&C.onAfterRender(T,C,O),bt.resetDefaultState(),B=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],$t.setTextureUnits(S.state.textureUnits),Qt===!0&&j.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function Hh(C,O,J,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Pt=O.isArrayCamera?de:Ft;if(!C.frustumCulled||C.intersectsFrustum(Pt)){X&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ut);let _t=nt.update(C),Et=C.material;Et.visible&&w.push(C,_t,Et,J,Ae.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let Pt=O.isArrayCamera?de:Ft;if(!C.frustumCulled||C.intersectsFrustum(Pt)){let _t=nt.update(C),Et=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ae.copy(_t.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(Ut)),Array.isArray(Et)){let Bt=_t.groups;for(let Zt=0,me=Bt.length;Zt<me;Zt++){let Dt=Bt[Zt],fe=Et[Dt.materialIndex];fe&&fe.visible&&w.push(C,_t,fe,J,Ae.z,Dt,O)}}else Et.visible&&w.push(C,_t,Et,J,Ae.z,null,O)}}}let yt=C.children;for(let Pt=0,_t=yt.length;Pt<_t;Pt++)Hh(yt[Pt],O,J,X)}function Nd(C,O,J,X){let{opaque:Z,transmissive:yt,transparent:Pt}=C;S.setupLightsView(J),Qt===!0&&j.setGlobalState(T.clippingPlanes,J),X&&gt.viewport(tt.copy(X)),Z.length>0&&Ba(Z,O,J),yt.length>0&&Ba(yt,O,J),Pt.length>0&&Ba(Pt,O,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function zd(C,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Dt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new ln(1,1,{generateMipmaps:!0,type:Dt?ni:Wn,minFilter:ds,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let yt=S.state.transmissionRenderTarget[X.id],Pt=X.viewport||tt;yt.setSize(Pt.z*T.transmissionResolutionScale,Pt.w*T.transmissionResolutionScale);let _t=T.getRenderTarget(),Et=T.getActiveCubeFace(),Bt=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(V),at=T.getClearAlpha(),at<1&&T.setClearColor(16777215,.5),T.clear(),Fe&&Ct.render(J);let Zt=T.toneMapping;T.toneMapping=Bi;let me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Qt===!0&&j.setGlobalState(T.clippingPlanes,X),Ba(C,J,X),$t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let fe=0,je=O.length;fe<je;fe++){let He=O[fe],{object:Ue,geometry:Rn,material:It,group:Un}=He;if(It.side===Je&&Ue.layers.test(X.layers)){let Te=It.side;It.side=Tn,It.needsUpdate=!0,Fd(Ue,J,X,Rn,It,Un),It.side=Te,It.needsUpdate=!0,Dt=!0}}Dt===!0&&($t.updateMultisampleRenderTarget(yt),$t.updateRenderTargetMipmap(yt))}T.setRenderTarget(_t,Et,Bt),T.setClearColor(V,at),me!==void 0&&(X.viewport=me),T.toneMapping=Zt}function Ba(C,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,yt=C.length;Z<yt;Z++){let Pt=C[Z],{object:_t,geometry:Et,group:Bt}=Pt,Zt=Pt.material;Zt.allowOverride===!0&&X!==null&&(Zt=X),_t.layers.test(J.layers)&&Fd(_t,O,J,Et,Zt,Bt)}}function Fd(C,O,J,X,Z,yt){I!==null&&Z.isNodeMaterial&&I.setObject(C,Z),C.onBeforeRender(T,O,J,X,Z,yt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(T,O,J,X,C,yt),Z.transparent===!0&&Z.side===Je&&Z.forceSinglePass===!1?(Z.side=Tn,Z.needsUpdate=!0,T.renderBufferDirect(J,O,X,Z,C,yt),Z.side=Oi,Z.needsUpdate=!0,T.renderBufferDirect(J,O,X,Z,C,yt),Z.side=Je):T.renderBufferDirect(J,O,X,Z,C,yt),C.onAfterRender(T,O,J,X,Z,yt)}function Ud(C){let O=0;for(let J of C)J.texture!==null&&O++;return O}function Mo(C,O,J){O.isScene!==!0&&(O=Se);let X=Gt.get(C),Z=S.state.lights,yt=S.state.shadowsArray,Pt=Z.state.version,_t=Q.getParameters(C,Z.state,yt,O,J,S.state.lightProbeGridArray),Et=Q.getProgramCacheKey(_t),Bt=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Zt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=D.get(C.envMap||X.environment,Zt),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Bt===void 0&&(C.addEventListener("dispose",ce),Bt=new Map,X.programs=Bt,X.programVariants=new Map);let me=Bt.get(Et);if(me!==void 0){if(X.currentProgram===me&&X.lightsStateVersion===Pt)return Od(C,_t),me}else _t.uniforms=Q.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,J,_t),C.onBeforeCompile(_t,T),me=Q.acquireProgram(_t,Et),Bt.set(Et,me),X.uniforms=_t.uniforms;let Dt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=j.uniform),Od(C,_t),X.needsLights=ng(C),X.lightsStateVersion=Pt,X.needsLights&&(Dt.ambientLightColor.value=Z.state.ambient,Dt.sunLights.value=Z.state.sun,Dt.sunLightShadows.value=Z.state.sunShadow,Dt.directionalLights.value=Z.state.directional,Dt.directionalLightShadows.value=Z.state.directionalShadow,Dt.spotLights.value=Z.state.spot,Dt.spotLightShadows.value=Z.state.spotShadow,Dt.rectAreaLights.value=Z.state.rectArea,Dt.ltc_1.value=Z.state.rectAreaLTC1,Dt.ltc_2.value=Z.state.rectAreaLTC2,Dt.pointLights.value=Z.state.point,Dt.pointLightShadows.value=Z.state.pointShadow,Dt.hemisphereLights.value=Z.state.hemi,Dt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Dt.sunShadowCascade.value=Z.state.sunShadowCascade,Dt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Dt.spotLightMatrix.value=Z.state.spotLightMatrix,Dt.spotLightMap.value=Z.state.spotLightMap,Dt.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=Ud(S.state.lightProbeGridArray),X.currentProgram=me,X.uniformsList=null,me}function Qm(C,O,J,X,Z){let yt=Gt.get(C),Pt=yt.currentProgram.id+","+X+","+Z,_t=yt.programVariants.get(Pt);return _t===void 0?(_t=Mo(C,O,J),yt.programVariants.set(Pt,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=X,yt.toneMapping=Z),_t}function kd(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=to.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Od(C,O){let J=Gt.get(C);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function tg(C,O,J,X,Z){O.isScene!==!0&&(O=Se),$t.resetTextureUnits();let yt=O.fog,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,_t=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ge.workingColorSpace,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Bt=D.get(X.envMap||Pt,Et),Zt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,me=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!J.morphAttributes.position,fe=!!J.morphAttributes.normal,je=!!J.morphAttributes.color,He=Bi;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(He=T.toneMapping);let Ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Rn=Ue!==void 0?Ue.length:0,It=Gt.get(X),Un=S.state.lights;if(Qt===!0&&(ot===!0||C!==q)){let Ve=C===q&&X.id===B;j.setState(X,C,Ve)}let Te=!1,Ys=!1;X.version===It.__version?It.needsLights&&It.lightsStateVersion!==Un.state.version||Z.isBatchedMesh&&It.batching===!1||!Z.isBatchedMesh&&It.batching===!0||Z.isBatchedMesh&&It.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&It.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&It.instancing===!1||!Z.isInstancedMesh&&It.instancing===!0||Z.isSkinnedMesh&&It.skinning===!1||!Z.isSkinnedMesh&&It.skinning===!0||Z.isInstancedMesh&&It.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&It.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&It.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&It.instancingMorph===!1&&Z.morphTexture!==null||It.envMap!==Bt||X.fog===!0&&It.fog!==yt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==j.numPlanes||It.numIntersection!==j.numIntersection)||It.vertexAlphas!==Zt||It.vertexTangents!==me||It.morphTargets!==Dt||It.morphNormals!==fe||It.morphColors!==je||It.morphTargetsCount!==Rn||It.numLightProbeGrids!==Ud(S.state.lightProbeGridArray)?Te=!0:(It.outputColorSpace!==_t||It.toneMapping!==He)&&(Ys=!0):(Te=!0,It.__version=X.version);let Cn=It.currentProgram;(Te===!0||Ys===!0)&&(Cn=Ys===!0?Qm(X,O,Z,_t,He):Mo(X,O,Z),I&&X.isNodeMaterial&&I.onUpdateProgram(X,Cn,It));let Ha=!1,vs=!1,Zs=!1,ve=Cn.getUniforms(),gn=It.uniforms;if(gt.useProgram(Cn.program)&&(Ha=!0,vs=!0,Zs=!0),X.id!==B&&(B=X.id,vs=!0),Ha||q!==C){gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ve.setValue(H,"projectionMatrix",C.projectionMatrix),ve.setValue(H,"viewMatrix",C.matrixWorldInverse);let hn=ve.map.cameraPosition;hn!==void 0&&hn.setValue(H,Ie.setFromMatrixPosition(C.matrixWorld)),Le.logarithmicDepthBuffer&&ve.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,vs=!0,Zs=!0)}if(It.needsLights&&(Un.state.sunShadowMap.length>0&&ve.setValue(H,"sunShadowMap",Un.state.sunShadowMap,$t),Un.state.directionalShadowMap.length>0&&ve.setValue(H,"directionalShadowMap",Un.state.directionalShadowMap,$t),Un.state.spotShadowMap.length>0&&ve.setValue(H,"spotShadowMap",Un.state.spotShadowMap,$t),Un.state.pointShadowMap.length>0&&ve.setValue(H,"pointShadowMap",Un.state.pointShadowMap,$t)),Z.isSkinnedMesh){ve.setOptional(H,Z,"bindMatrix"),ve.setOptional(H,Z,"bindMatrixInverse");let Ve=Z.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ve.setValue(H,"boneTexture",Ve.boneTexture,$t))}Z.isBatchedMesh&&(ve.setOptional(H,Z,"batchingTexture"),ve.setValue(H,"batchingTexture",Z._matricesTexture,$t),ve.setOptional(H,Z,"batchingIdTexture"),ve.setValue(H,"batchingIdTexture",Z._indirectTexture,$t),ve.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ve.setValue(H,"batchingColorTexture",Z._colorsTexture,$t));let pi=J.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&F.update(Z,J,Cn),(vs||It.receiveShadow!==Z.receiveShadow)&&(It.receiveShadow=Z.receiveShadow,ve.setValue(H,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(gn.envMapIntensity.value=O.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=G_()),vs){if(ve.setValue(H,"toneMappingExposure",T.toneMappingExposure),It.needsLights&&eg(gn,Zs),yt&&X.fog===!0&&pt.refreshFogUniforms(gn,yt),pt.refreshMaterialUniforms(gn,X,lt,Mt,S.state.transmissionRenderTarget[C.id]),It.needsLights&&It.numLightProbeGrids>0){let Ve=M,hn=0;for(let Ii of S.state.lightProbeGridArray)Ii.texture!==null&&(Ve.textures[hn]=Ii.texture,Ve.min[hn]=Ii.boundingBox.min,Ve.max[hn]=Ii.boundingBox.max,Ve.resolution[hn]=Ii.resolution,Ve.intensity[hn]=Ii.intensity,hn++);for(let Ii in Ve)Ve[Ii].length=hn;gn.probesSH.value=Ve.textures,gn.probesMin.value=Ve.min,gn.probesMax.value=Ve.max,gn.probesResolution.value=Ve.resolution,gn.probesIntensity.value=Ve.intensity}to.upload(H,kd(It),gn,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(to.upload(H,kd(It),gn,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(H,"center",Z.center),ve.setValue(H,"modelViewMatrix",Z.modelViewMatrix),ve.setValue(H,"normalMatrix",Z.normalMatrix),ve.setValue(H,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Ve=X.uniformsGroups;for(let hn=0,Ii=Ve.length;hn<Ii;hn++){let Hd=Ve[hn];St.update(Hd,Cn),St.bind(Hd,Cn)}}return Cn}function eg(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function ng(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,O,J){let X=Gt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Gt.get(C.texture).__webglTexture=O,Gt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let J=Gt.get(C);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,J=0){G=C,k=O,z=J;let X=null,Z=!1,yt=!1;if(C){let _t=Gt.get(C);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(H.FRAMEBUFFER,_t.__webglFramebuffer),tt.copy(C.viewport),it.copy(C.scissor),At=C.scissorTest,gt.viewport(tt),gt.scissor(it),gt.setScissorTest(At),B=-1;return}else if(_t.__webglFramebuffer===void 0)$t.setupRenderTarget(C);else if(_t.__hasExternalTextures)$t.rebindTextures(C,Gt.get(C.texture).__webglTexture,Gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Zt=C.depthTexture;if(_t.__boundDepthTexture!==Zt){if(Zt!==null&&Gt.has(Zt)&&(C.width!==Zt.image.width||C.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(C)}}let Et=C.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let Bt=Gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?X=Bt[O][J]:X=Bt[O],Z=!0):C.samples>0&&$t.useMultisampledRTT(C)===!1?X=Gt.get(C).__webglMultisampledFramebuffer:Array.isArray(Bt)?X=Bt[J]:X=Bt,tt.copy(C.viewport),it.copy(C.scissor),At=C.scissorTest}else tt.copy(ut).multiplyScalar(lt).round(),it.copy(Vt).multiplyScalar(lt).round(),At=Ot;if(J!==0&&(X=P),gt.bindFramebuffer(H.FRAMEBUFFER,X)&&gt.drawBuffers(C,X),gt.viewport(tt),gt.scissor(it),gt.setScissorTest(At),Z){let _t=Gt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,J)}else if(yt){let _t=O;for(let Et=0;Et<C.textures.length;Et++){let Bt=Gt.get(C.textures[Et]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Et,Bt.__webglTexture,J,_t)}}else if(C!==null&&J!==0){let _t=Gt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,J)}B=-1};function Bd(C){let O=Gt.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=Le.textureFormatReadable(C.format),O.__typeReadable=Le.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,J,X,Z,yt,Pt,_t=0){if(!(C&&C.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Bt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Et);try{let Zt=C.textures[_t],me=Zt.format,Dt=Zt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let fe=Bd(Zt);if(fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&J>=0&&J<=C.height-Z&&H.readPixels(O,J,X,Z,dt.convert(me),dt.convert(Dt),yt)}finally{gt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(C,O,J,X,Z,yt,Pt,_t=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(O>=0&&O<=C.width-X&&J>=0&&J<=C.height-Z){let Bt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Et);let Zt=C.textures[_t],me=Zt.format,Dt=Zt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let fe=Bd(Zt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,je),H.bufferData(H.PIXEL_PACK_BUFFER,yt.byteLength,H.STREAM_READ),H.readPixels(O,J,X,Z,dt.convert(me),dt.convert(Dt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);let He=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await l0(H,He,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,je),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,yt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(je),H.deleteSync(He),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,J=0){let X=Math.pow(2,-J),Z=Math.floor(C.image.width*X),yt=Math.floor(C.image.height*X),Pt=O!==null?O.x:0,_t=O!==null?O.y:0;$t.setTexture2D(C,0),gt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Pt,_t,Z,yt),gt.unbindTexture()},this.copyTextureToTexture=function(C,O,J=null,X=null,Z=0,yt=0){let Pt,_t,Et,Bt,Zt,me,Dt,fe,je,He=C.isCompressedTexture?C.mipmaps[yt]:C.image;if(J!==null)Pt=J.max.x-J.min.x,_t=J.max.y-J.min.y,Et=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Zt=J.min.y,me=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-Z);Pt=Math.floor(C.width*ve),_t=Math.floor(C.height*ve),C.isDataArrayTexture?Et=He.depth:C.isData3DTexture?Et=Math.floor(He.depth*ve):Et=1,Bt=0,Zt=0,me=0}X!==null?(Dt=X.x,fe=X.y,je=X.z):(Dt=0,fe=0,je=0);let Ue=dt.convert(O.format),Rn=dt.convert(O.type),It;O.isData3DTexture?($t.setTexture3D(O,0),It=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($t.setTexture2DArray(O,0),It=H.TEXTURE_2D_ARRAY):($t.setTexture2D(O,0),It=H.TEXTURE_2D),gt.activeTexture(H.TEXTURE0),gt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),gt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),gt.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let Un=gt.getParameter(H.UNPACK_ROW_LENGTH),Te=gt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ys=gt.getParameter(H.UNPACK_SKIP_PIXELS),Cn=gt.getParameter(H.UNPACK_SKIP_ROWS),Ha=gt.getParameter(H.UNPACK_SKIP_IMAGES);gt.pixelStorei(H.UNPACK_ROW_LENGTH,He.width),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,He.height),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,Bt),gt.pixelStorei(H.UNPACK_SKIP_ROWS,Zt),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,me);let vs=C.isDataArrayTexture||C.isData3DTexture,Zs=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let ve=Gt.get(C),gn=Gt.get(O),pi=Gt.get(ve.__renderTarget),Ve=Gt.get(gn.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,pi.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let hn=0;hn<Et;hn++)vs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(C).__webglTexture,Z,me+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,yt,je+hn)),H.blitFramebuffer(Bt,Zt,Bt+Pt,Zt+_t,Dt,fe,Dt+Pt,fe+_t,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Gt.has(C)){let ve=Gt.get(C),gn=Gt.get(O);gt.bindFramebuffer(H.READ_FRAMEBUFFER,L),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let pi=0;pi<Et;pi++)vs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ve.__webglTexture,Z,me+pi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ve.__webglTexture,Z),Zs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gn.__webglTexture,yt,je+pi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gn.__webglTexture,yt),Z!==0?H.blitFramebuffer(Bt,Zt,Bt+Pt,Zt+_t,Dt,fe,Dt+Pt,fe+_t,H.COLOR_BUFFER_BIT,H.NEAREST):Zs?H.copyTexSubImage3D(It,yt,Dt,fe,je+pi,Bt,Zt,Pt,_t):H.copyTexSubImage2D(It,yt,Dt,fe,Bt,Zt,Pt,_t);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Zs?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(It,yt,Dt,fe,je,Pt,_t,Et,Ue,Rn,He.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(It,yt,Dt,fe,je,He.width,He.height,Et,Ue,He.data):H.texSubImage3D(It,yt,Dt,fe,je,Pt,_t,Et,Ue,Rn,He):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,yt,Dt,fe,Pt,_t,Ue,Rn,He.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,yt,Dt,fe,He.width,He.height,Ue,He.data):H.texSubImage2D(H.TEXTURE_2D,yt,Dt,fe,Pt,_t,Ue,Rn,He);gt.pixelStorei(H.UNPACK_ROW_LENGTH,Un),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ys),gt.pixelStorei(H.UNPACK_SKIP_ROWS,Cn),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ha),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(It),gt.unbindTexture()},this.initRenderTarget=function(C){Gt.get(C).__webglFramebuffer===void 0&&$t.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$t.setTextureCube(C,0):C.isData3DTexture?$t.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$t.setTexture2DArray(C,0):$t.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){k=0,z=0,G=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var da=[-1,0,1,2,3,0,5,6,7,0,9,10,11,11,12,14,15,13,17,18,11,20];for(let i=0;i<2;i++)for(let t=0;t<5;t++)for(let e=0;e<3;e++)da.push(e?22+i*15+t*3+e-1:i?19:16);da.push(21,21,21,21);var Ye=(i,t,e)=>i<t?t:i>e?e:i,qi=i=>Math.atan2(Math.sin(i),Math.cos(i)),ii=(i,t,e)=>i+(t-i)*e,ie=i=>(i=Ye(i,0,1),i*i*(3-2*i)),cn={},Fs=null,pa=null;function J0(i,t){for(let e in i){let[n,s,r,o]=i[e],a=new Int16Array(t,n,s*91),l=new Float32Array(s*91);for(let c=0;c<l.length;c++)l[c]=c%91<3?a[c]/8e3:a[c]/32767;cn[e]={n:e,f:s,loop:!!r,st:o,d:l,dur:(r?s:s-1)/30}}}function $0(i){Fs=i.p,pa=i.g;for(let t in Fs){let e=Fs[t],n=e.heads;e.off=da.map((s,r)=>s<0?n[r]:[n[r][0]-n[s][0],n[r][1]-n[s][1],n[r][2]-n[s][2]]),e.leg=n[0][1]/.93931,e.sole=[n[3][1],n[4][1]]}}var Sf=(i,t,e)=>{let n=t[0],s=t[1],r=t[2],o=t[3],a=e[0],l=e[1],c=e[2],h=e[3];return i[0]=o*a+n*h+s*c-r*l,i[1]=o*l-n*c+s*h+r*a,i[2]=o*c+n*l-s*a+r*h,i[3]=o*h-n*a-s*l-r*c,i},kt=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*o+n*l-s*a,t[1]+r*a+s*o-e*l,t[2]+r*l+e*a-n*o]},zs=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},yn=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],An=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],ua=i=>[0,0,Math.sin(i/2),Math.cos(i/2)],K0=i=>[-i[0],-i[1],-i[2],i[3]],Xt=(...i)=>i.reduce((t,e)=>Sf([0,0,0,0],t,e)),mt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],be=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],ps=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],tn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Xi=i=>Math.hypot(i[0],i[1],i[2]),Ne=i=>{let t=Xi(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},De=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],_f=(i,t)=>{i=Ne(i),t=Ne(t);let e=ps(i,t);if(e<-.9999){let o=Ne(Math.abs(i[0])<.9?tn(i,[1,0,0]):tn(i,[0,1,0]));return[o[0],o[1],o[2],0]}let n=tn(i,t),s=1+e,r=Math.hypot(n[0],n[1],n[2],s);return[n[0]/r,n[1]/r,n[2]/r,s/r]},Ai=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=1;n<0&&(n=-n,s=-1);let r,o;if(n>.9995)r=1-e,o=e*s;else{let c=Math.acos(n),h=Math.sin(c);r=Math.sin((1-e)*c)/h,o=Math.sin(e*c)/h*s}let a=[i[0]*r+t[0]*o,i[1]*r+t[1]*o,i[2]*r+t[2]*o,i[3]*r+t[3]*o],l=Math.hypot(a[0],a[1],a[2],a[3])||1;return a[0]/=l,a[1]/=l,a[2]/=l,a[3]/=l,a},fa=(i,t,e)=>{let n=i[0]+t[1]+e[2],s;if(n>0){let r=.5/Math.sqrt(n+1);s=[(t[2]-e[1])*r,(e[0]-i[2])*r,(i[1]-t[0])*r,.25/r]}else if(i[0]>t[1]&&i[0]>e[2]){let r=2*Math.sqrt(1+i[0]-t[1]-e[2]);s=[.25*r,(t[0]+i[1])/r,(e[0]+i[2])/r,(t[2]-e[1])/r]}else if(t[1]>e[2]){let r=2*Math.sqrt(1+t[1]-i[0]-e[2]);s=[(t[0]+i[1])/r,.25*r,(e[1]+t[2])/r,(e[0]-i[2])/r]}else{let r=2*Math.sqrt(1+e[2]-i[0]-t[1]);s=[(e[0]+i[2])/r,(e[1]+t[2])/r,.25*r,(i[1]-t[0])/r]}return s},Mf=(i,t)=>{let e=Ne(i),n=Ne(tn(t,e)),s=tn(e,n);return fa(n,s,e)},si=new Float32Array(91);function mr(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Ye(n,0,i.f-1);let s=Math.min(i.f-1,Math.floor(n)),r=n-s,o=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),a=s*91,l=o*91,c=i.d;for(let h=0;h<91;h++)e[h]=c[a+h]+(c[l+h]-c[a+h])*r}function gr(i,t,e){if(!(e<=0)){for(let n=0;n<3;n++)i[n]+=(t[n]-i[n])*e;for(let n=3;n<91;n+=4){let s=i[n]*t[n]+i[n+1]*t[n+1]+i[n+2]*t[n+2]+i[n+3]*t[n+3],r=s<0?-e:e;for(let o=0;o<4;o++)i[n+o]=i[n+o]*(1-e)+t[n+o]*r}}}var V_={aim:null,low:[[.075,-.215,.235],[.3,.42,-.1]],run:[[.12,-.265,.215],[1.02,-.34,-.35]],tuck:[[.06,-.12,.2],[.05,-.75,0]]},W_={low:[[.1,-.3,.26],[.12,.75,0]],run:[[.02,-.36,.16],[.15,.9,0]],tuck:[[.05,-.18,.22],[.05,-.8,0]]},Ns=[{a:14,c:12,f:22},{a:17,c:13,f:37}],eh=(i,t,e,n,s,r,...o)=>[i,t,e,i+n,t,e,i+s,t,e,i+r,t,e,...o],Qc={m:{o:[-.002,.007],f:[-.5,.1,.86],n:[.32,.95,0],c:eh(1.295,1.512,.425,.258,.289,.241,.67,-.15,-.037)},f:{o:[.002,.003],f:[-.47,.04,.88],n:[.32,.95,0],c:eh(.245,1.725,1.19,-.207,.011,.357,.785,-.157,-.046)}},ms={m:{o:[.005,-.06,-.036],f:[-.07,.04,1],n:[.99,-.13,0],s:.189,i:[.153,.474,.24],c:eh(0,0,0,.801,.883,.758,.485,-.126,.477),j:[.671,.308]},f:{o:[-.007,-.079,-.038],f:[-.09,.05,1],n:[.99,-.16,0],s:-.097,i:[.069,.507,.245],c:eh(0,0,0,.994,1.078,1.345,.21,-.14,.215),j:[.743,.398]}};for(let i in ms)for(let t=1;t<4;t++)ms[i].c[t*3+1]=ms[i].j[0],ms[i].c[t*3+2]=ms[i].j[1];var th=[.07,.016],q_=[-.3,-.06,.08,.17],nh=class{constructor(t,e=Math.random()){this.tag=t,this.p=Fs[t],this.o=new Float32Array(91),this.W=new Float32Array(224),this.J=new Float32Array(168),this.B=new Float32Array(672),this.ph=e,this.t=e*9,this.g=[1,0,0,0],this.ry=null,this.crc=0,this.prn=0,this.air=0,this.aw=0,this.mw=[0,1,0],this.kick=0,this.kv=0,this.kp=0,this.kpv=0,this.fl=[0,0],this.fv=[0,0],this.land=0,this.lv=0,this.lean=0,this.acc=0,this.pv=[0,0],this.lk=[null,null],this.lf=[{o:[0,0],on:0},{o:[0,0],on:0}],this.dy=0,this.pd=0,this.fo=[0,0],this.act=null,this.aT=0,this.gun={p:[0,0,0],q:[0,0,0,1],on:0},this.mag={p:[0,0,0],q:[0,0,0,1],on:0},this.fc=[new Float32Array(5).fill(.3),new Float32Array(5).fill(.3)],this.gb=0,this.gw=0,this.gr=0,this.tf=0,this.bolt=0,this.sw=1,this.pk=0,this.root=[0,0,0],this.free=0,this.bk_=1+e*3,this.bl=0,this.sac=[0,0],this.sT=0,this.jaw=0,this.ey=[0,0]}j(t){let e=this.J;return[e[t*3],e[t*3+1],e[t*3+2]]}w(t){return this.W.subarray(t*4,t*4+4)}at(t,e){return mt(this.j(t),kt(this.w(t),e))}shot(t){this.kv+=2.6*t,this.kpv+=1.9*t,this.bolt=1}hit(t,e){this.fv[0]+=t*7,this.fv[1]+=e*7,this.ow=1,this.bl=.19}update(t,e,n,s=1){t.aim??(t.aim=0),t.ads??(t.ads=0),t.pitch??(t.pitch=0),t.stance??(t.stance=0);let r=this.p,o=this.o,a=r.leg;this.t+=e;let l=Math.hypot(t.vx,t.vz),c=1-Math.exp(-e*10),h=1-Math.exp(-e*6.5);{let ot=t.act,Ut=ot?Ye(ot.t/ot.d,0,1):0,Ie=0,Ae=0,Se=0;if(ot){let Fe=ie(Ut/.1)*(1-ie((Ut-.9)/.1));ot.n==="throw"?Ie=Ut<.46?-.62*ie(Ut/.36):Ut<.8?.42:0:ot.n==="punch"?Ie=(ot.s?-1:1)*(Ut<.12?-.12:Ut<.5?.42:.05):ot.n==="pick"?(Ae=Math.sin(Ut*Math.PI)*Ye(ot.p?(t.y+1.15-ot.p[1])/1.1:1,0,1),Se=.55*Ae):ot.n==="revive"?(Ae=.62*Fe,Se=.42*Fe):ot.n==="heal"&&ot.k!=="drink"&&(Se=.4*Fe)}this.tw=(this.tw||0)+(Ie-(this.tw||0))*(1-Math.exp(-e*17)),this.pb=(this.pb||0)+(Ae-(this.pb||0))*(1-Math.exp(-e*16)),this.hd=(this.hd||0)+(Se-(this.hd||0))*(1-Math.exp(-e*7))}let f=t.stance===1?1:0,u=t.stance===2?1:0;this.crc+=(f-this.crc)*(1-Math.exp(-e*9)),this.prn+=Ye(u-this.prn,-e*1.9,e*1.9);let m=ie(this.prn),g=this.crc*(1-m);this.air+=((t.air?1:0)-this.air)*(1-Math.exp(-e*(t.air?9:14))),this.ry===null&&(this.ry=t.yaw);let y=l>.15?qi(Math.atan2(t.vx,t.vz)-t.yaw):0;this.bk===void 0&&(this.bk=0),l>.15?(this.bk?Math.abs(y)<1.7:Math.abs(y)>1.95)&&(this.bk=this.bk?0:1):this.bk=0;let p=this.bk?qi(y-Math.PI):y,d=p*(t.sprint?1:.58),x=p-d,_=l>.15,M=t.yaw+d;if(_||u)this.ry+=qi(M-this.ry)*(1-Math.exp(-e*(u?5:11))),this.turn=0;else{let ot=qi(t.yaw-this.ry);Math.abs(ot)>.95||this.turn&&Math.abs(ot)>.06?(this.turn=1,this.ry+=Ye(ot,-e*5.2,e*5.2),Math.abs(ot)>1.35&&(this.ry=t.yaw-Math.sign(ot)*1.35)):this.turn=0}this.ry=qi(this.ry),this.res=this.res===void 0?0:this.res+qi(x-this.res)*c;let w=[0,0,0,0];l<.12?w[0]=1:l<2?(w[1]=Math.min(1,(l-.12)/.45),w[0]=1-w[1]):l<5.2?(w[2]=Math.min(1,(l-2)/.9),w[1]=1-w[2]):(w[3]=Math.min(1,(l-5.2)/.8),w[2]=1-w[3]);let S=this.g,v=0;for(let ot=0;ot<4;ot++)S[ot]+=(w[ot]-S[ot])*c,v+=S[ot];let b=this.bk?g>.5?"cback":"bwalk":g>.5?"cwalk":"walk",E=S[1]+S[2]+S[3],T=E>.02?(S[1]*cn[b].st+S[2]*cn.jog.st+S[3]*cn.run.st)/E*a:1.4,A=E>.02?(S[1]*cn[b].st/cn[b].dur+S[2]*3.09+S[3]*3.57)/E:1.3,I=this.am=Ye(Math.sqrt(l/A),.55,l>5?1.42:1.22)*(1-.22*g*(l>2?1:0));if(l>.05){let ot=m>.5?cn.crawl.st:T*I,Ut=this.bk&&(S[2]+S[3]>S[1]||m>.5)?-1:1;this.ph+=Ut*e*l/ot,this.ph-=Math.floor(this.ph)}let P=1,L=0;for(let ot=0;ot<4;ot++){let Ut=S[ot]/v;if(Ut<.01)continue;let Ie=ot===0?cn.stand:ot===1?cn[b]:ot===2?cn.jog:cn.run;mr(Ie,ot?this.ph*Ie.dur:this.t,si),L+=Ut,P?(o.set(si),P=0):gr(o,si,Ut/L)}let U=S[0]/v;if(g>.01&&(mr(cn.kneel,this.t,si),gr(o,si,g*U)),this.air>.01){if(mr(cn[t.fall||"air"],this.t,si),t.fall==="dive"&&(this.dv=(this.dv||0)+((t.dv||0)-(this.dv||0))*(1-Math.exp(-e*3.2)),this.dv>.01)){let ot=this._t2||(this._t2=new Float32Array(91));mr(cn.delta,this.t,ot),gr(si,ot,this.dv)}if(gr(o,si,this.air*(t.fall?1:.75)),t.fall){let ot=(t.fall==="dive"?.03:.012)*this.air,Ut=this.t;for(let[Ie,Ae]of[[1,9.1],[2,13],[5,8.3],[6,12.1],[14,11],[15,15.7],[17,10.2],[18,14.9]]){let Se=3+Ie*4,Fe=Math.sin(Ut*Ae+Ie)*ot,sn=o[Se],H=o[Se+1],mn=o[Se+2],we=o[Se+3];o[Se]=sn+we*Fe,o[Se+1]=H+mn*Fe,o[Se+2]=mn-H*Fe,o[Se+3]=we-sn*Fe}}}if(m>.001){if(mr(cn.prone,this.t,si),E/v>.02){let ot=this._t2||(this._t2=new Float32Array(91));mr(cn.crawl,this.ph*cn.crawl.dur,ot),gr(si,ot,E/v)}gr(o,si,m)}t.clip?(this.cw=Math.min(1,(this.cw||0)+e*7),this.cn=t.clip,this.ct=t.clipT):this.cw=Math.max(0,(this.cw||0)-e*6),this.cw>0&&this.cn&&(mr(cn[this.cn],this.ct===void 0?this.t:this.ct,si),gr(o,si,ie(this.cw)));for(let ot=3;ot<91;ot+=4){let Ut=1/(Math.hypot(o[ot],o[ot+1],o[ot+2],o[ot+3])||1);o[ot]*=Ut,o[ot+1]*=Ut,o[ot+2]*=Ut,o[ot+3]*=Ut}let k=t.fall||this.cw>.5,z=(t.vx-this.pv[0])/Math.max(e,.001),G=(t.vz-this.pv[1])/Math.max(e,.001);this.pv=[t.vx,t.vz];let B=Math.sin(this.ry),q=Math.cos(this.ry),tt=Ye(z*B+G*q,-14,14),it=Ye(z*q-G*B,-14,14);if(this.acc+=(tt*.011-this.acc)*h,this.lean+=(it*.011-this.lean)*h,this.lv+=(-this.land*190-this.lv*19)*e,this.land+=this.lv*e,this.land=Ye(this.land,-.05,.38),this.dy+=((t.dy||0)-this.dy)*(1-Math.exp(-e*14)),t.fall){let ot=(t.vx*q-t.vz*B)/(t.fall==="dive"?14:8),Ut=((t.vx-(this.pvx??t.vx))*q-(t.vz-(this.pvz??t.vz))*B)/Math.max(e,.004)/6;this.pvx=t.vx,this.pvz=t.vz,this.al=(this.al||0)+(Ye(Ut,-3,3)-(this.al||0))*(1-Math.exp(-e*7)),this.bnk=(this.bnk||0)+(Ye(ot+this.al,-1,1)*(t.fall==="dive"?.55:.36)-(this.bnk||0))*h*.5}else this.bnk=this.al=0,this.pvx=this.pvz=void 0;let At=Xt(An(this.ry),yn(t.fall?0:this.acc*(1-m)+(t.sprint?.1:0)*E/v),ua(t.fall?-this.bnk:-this.lean*(1-m))),V=o[1]*a;V-=g*(E/v)*(S[1]>S[2]?.06:.2)+(this.land+this.pb*.22*(1-.75*g))*(1-m);let at=this.stepOff||[0,0],ct=t.x,Mt=t.z;this.pd+=((this.pdT||0)-this.pd)*(1-Math.exp(-e*12));let lt=kt(An(this.ry),[o[0]*a,0,o[2]*a]),Rt=[ct+lt[0],t.y+V-this.pd+0,Mt+lt[2]];this.hip=Rt,this.fk(At,Rt,0,9),k||this.legs(t,e,n,s,{sp:l,pr:m,cc:g,mv:E/v,still:U});let le=t.gun,ut=le?1:0,Vt=le&&t.aim&&!t.sprint?1:0;this.aw+=(Vt-this.aw)*(1-Math.exp(-e*(Vt?17:9)));let Ot=this.aw,Ft=ut*(m>.5?1:Ot),de=t.sprint?1:0;this.lkq=Xt(An(t.yaw),yn(-t.pitch));let Qt=Math.sin(this.t*1.55)*.01*(1-.6*t.ads);this.fl[0]+=this.fv[0]*e,this.fl[1]+=this.fv[1]*e;for(let ot=0;ot<2;ot++)this.fv[ot]+=(-this.fl[ot]*160-this.fv[ot]*17)*e;if(k)this.fk(null,null,9,22);else{let ot=ii(ii(t.sprint?.22:l>2?.13:.05,.06,Ot)+.2*g+.62*this.pb+Math.abs(this.tw)*.16,1.02,m),Ut=t.pitch*ii(ii(.25,.72,Ot),.55,m),Ie=(le&&le.small?-.12:-.42)*ii(.35,1,Ot)*ut*(1-m*.75),Ae=[this.fl[0]*q-this.fl[1]*B,this.fl[0]*B+this.fl[1]*q],Se=ii(this.ry+qi(t.yaw-this.ry)*(de?.2:1),t.yaw,m)+Ie+this.tw*(1-m),Fe=Xt(An(Se),yn(ot-Ut+Qt+Ae[1]*.1),ua(-this.lean*.8-(t.peek||0)*.3-Ae[0]*.1)),sn=[...this.w(0)],H=[.3,.64,1],mn=sn;for(let D=0;D<3;D++){let R=9+D,W=3+R*4,nt=[o[W],o[W+1],o[W+2],o[W+3]],Q=Sf([0,0,0,0],mn,nt),pt=Ai(sn,Fe,H[D]),xt=Ai(Q,pt,ii(de?.55:.8,.97,Math.max(Ot,m)));this.set(R,xt),D<2&&this.setJ(R+1,R),mn=xt}this.fk(null,null,12,22);let we=Xt(An(t.yaw-this.gb*.06),yn(-t.pitch*(this.hd>.02?.4:.92)+.05+this.hd+(t.ads?.1:.03)*Ot),ua(-.2*Ot*(le&&!le.small?1:0)-(t.peek||0)*.1)),Le=[...this.w(11)],gt=2*Math.acos(Math.min(1,Math.abs(X_(Le,we)))),Ke=gt>1.25?1.25/gt:1,Gt=Ai(Le,we,.45*Ke);this.set(20,Gt);let $t=Ai(Le,we,.97*Ke);this.setJ(21,20),this.set(21,$t)}if(t.hands?t.hands(this,e):(!k||t.gunAir)&&this.arms(t,e,{sp:l,aw:Ot,pr:m,cc:g,mv:E/v,run:de}),this.cw>.02&&this.cn==="vault"&&t.vp&&s)for(let ot=0;ot<2;ot++){let Ut=ie(this.ct/.16)*(1-ie((this.ct-.34)/.16));this.limb(ot,mt(t.vp,kt(An(t.yaw),[ot?-.2:.2,.055,0])),Ut)}this.gw+=((this.gt||0)-this.gw)*(1-Math.exp(-e*12)),this.gt=0,this.gr+=((this.gq||0)-this.gr)*(1-Math.exp(-e*12)),this.gq=0,this.tf+=((t.aim?1:0)-this.tf)*(1-Math.exp(-e*14)),this.fingers(),this.face(e,t),this.mats()}set(t,e){let n=this.W,s=t*4;n[s]=e[0],n[s+1]=e[1],n[s+2]=e[2],n[s+3]=e[3]}setJ(t,e){let n=mt(this.j(e),kt(this.w(e),this.p.off[t]));this.J.set(n,t*3)}fk(t,e,n,s){let r=this.o,o=this.W,a=this.J,l=this.p.off;for(let c=n;c<s;c++){let h=3+c*4,f=[r[h],r[h+1],r[h+2],r[h+3]],u=da[c];if(u<0){this.set(0,Xt(t,f)),a.set(e,0);continue}let m=this.w(u),g=mt(this.j(u),kt(m,l[c]));a.set(g,c*3),this.set(c,Sf([0,0,0,0],m,f))}s===9&&this.J.set(mt(this.j(0),kt(this.w(0),l[9])),27)}legs(t,e,n,s,r){let o=this.p.leg,a=this.ry,l=Math.sin(a),c=Math.cos(a),h=this.p.sole,f=r.mv*(1-r.pr),u=[],m=t.y,g=0;for(let d=0;d<2;d++){let x=d?7:3,_=this.j(x),M=_[0]-t.x,w=_[2]-t.z,S=M*c-w*l,v=M*l+w*c,b=d?-.1:.1,E=S-b,T=v;if(f>.01){T*=this.am,E*=.8;let P=this.res*f,L=Math.cos(P),U=Math.sin(P),k=E*L+T*U,z=-E*U+T*L;S=b*(1+.25*Math.abs(U))+k,v=z,(d?S>.015&&Math.abs(U)<.5:S<-.015&&Math.abs(U)<.5)&&(S=d?.015:-.015)}let A=_[1]-(this.hip[1]-this.o[1]*o)-0;A=_[1]-m;let I=this.o[1]*o-(this.hip[1]-m);A+=r.pr>.5?0:I,u.push([t.x+S*c+v*l,A,t.z-S*l+v*c,S,v])}let y=r.sp<.15&&!t.air&&r.pr<.3;for(let d=0;d<2;d++){let x=u[d],_=this.lk[d];if(!y){this.lk[d]=null;continue}if(!_){let S=this.pf&&this.pf[d];_=this.lk[d]={x:S?S[0]:x[0],z:S?S[2]:x[2],a,s:0}}let M=this.lk[1-d],w=Math.hypot(x[0]-_.x,x[2]-_.z);if(_.s<=0&&(w>.085||Math.abs(qi(a-_.a))>.5)&&!(M&&M.s>0)&&(_.s=1e-4,_.fx=_.x,_.fz=_.z,_.fa=_.a),_.s>0){_.s+=e/(this.turn?.17:.24);let S=ie(_.s);_.x=ii(_.fx,x[0],S),_.z=ii(_.fz,x[2],S),_.a=_.fa+qi(a-_.fa)*S,x[1]+=Math.sin(Math.min(1,_.s)*Math.PI)*.07,_.s>=1&&(_.s=0)}x[0]=_.x,x[2]=_.z,x.a=_.a}let p=[0,0];if(s&&!t.air&&r.pr<.5){for(let d=0;d<2;d++){let x=n(u[d][0],u[d][2],m)-m;p[d]=Ye(x,-.42,.42)}g=Math.min(p[0],p[1],0)}for(let d=0;d<2;d++)this.fo[d]+=(p[d]-this.fo[d])*(1-Math.exp(-e*16));this.pdT=-g,this.pf=[];for(let d=0;d<2;d++){let x=u[d],_=d?5:1,M=m+x[1]+(t.air?0:this.fo[d]),w=[x[0],M,x[2]];this.pf.push(w);let S=x.a!==void 0?qi(x.a-a):0;if(Math.abs(S)>.01){let b=An(S);this.set(_+2,Xt(b,this.w(_+2))),this.set(_+3,Xt(b,this.w(_+3)))}if(s&&!t.air&&r.pr<.5){let b=kt(this.w(_+2),be([0,0,.12],[0,0,0])),E=n(x[0]+b[0],x[2]+b[2],m)-n(x[0],x[2],m);if(Math.abs(E)<.1&&Math.abs(E)>.003){let T=Ne([b[2],0,-b[0]]),A=zs(T,-Math.atan2(E,.12)*.9);this.set(_+2,Xt(A,this.w(_+2))),this.set(_+3,Xt(A,this.w(_+3)))}}{let b=this.lf[d],E=mt(w,kt(this.w(_+2),this.p.off[_+3])),T=E[1]-m-this.fo[d]-h[1],A=s&&r.sp>.3&&!t.air&&r.pr<.3,I=b.p?Math.hypot(E[0]-b.p[0],E[2]-b.p[1])/Math.max(e,.004):99;if(b.p=[E[0],E[2]],I>25&&(b.on=0,b.o=[0,0]),b.on){b.o=[b.x-E[0],b.z-E[2]];let L=Math.hypot(...b.o);(!A||T>.05||L>.17)&&(b.on=0,L>.17&&(b.o=b.o.map(U=>U*.17/L)))}else{let L=Math.exp(-e*15);b.o=[b.o[0]*L,b.o[1]*L],A&&T<.032&&I<r.sp*.5+.35&&(b.on=1,b.hit=1,b.x=E[0]+b.o[0],b.z=E[2]+b.o[1])}let P=A&&!b.on&&I>3&&I<25?.034*ie((I-3)/4)*(1-ie((T-.035)/.06)):0;b.u=(b.u||0)+(P-(b.u||0))*(1-Math.exp(-e*(P>(b.u||0)?40:55))),w[0]+=b.o[0],w[1]+=b.u,w[2]+=b.o[1]}let v=kt(An(a+(d?-.16:.16)),[0,0,1]);r.pr<.85&&this.two(_,_+1,_+2,w,1-r.pr,r.cc*r.still>.5&&d?null:v,1),this.setJ(_+3,_+2),this.J[(_+3)*3+1]<m+h[1]-.3}}two(t,e,n,s,r,o,a){if(r<=.001)return;let l=this.J,c=this.j(t),h=this.j(e),f=this.j(n);s=De(f,s,r);let u=Xi(be(h,c)),m=Xi(be(f,h)),g=be(s,c),y=Xi(g),p=(u+m)*.9985,d=Math.abs(u-m)+.03;y>p?(s=mt(c,g,p/y),y=p):y<d&&(s=mt(c,g,d/(y||1)),y=d);let x=Ne(be(s,c)),_=be(h,c);o&&(_=mt(_,o,.55*r));let M=ps(_,x);_=Ne(mt(_,x,-M));let w=Ye((u*u+y*y-m*m)/(2*u*y),-1,1),S=Math.sqrt(1-w*w),v=[c[0]+(x[0]*w+_[0]*S)*u,c[1]+(x[1]*w+_[1]*S)*u,c[2]+(x[2]*w+_[2]*S)*u],b=_f(be(h,c),be(v,c));this.set(t,Xt(b,this.w(t)));let E=_f(be(f,h),be(s,v));this.set(e,Xt(E,this.w(e))),a||this.set(n,Xt(E,this.w(n))),l.set(v,e*3),l.set(s,n*3)}palmQ(t,e,n){let[s,r]=this.p.fing[t],o=Ne(r),a=Ne(tn(o,s)),l=tn(a,o),c=Ne(e),h=Ne(tn(c,n)),f=tn(h,c);return Xt(fa(c,f,h),K0(fa(o,l,a)))}limb(t,e,n,s,r,o,a){if(n<=.002)return;let l=Ns[t].a,c=l+2,[h,f]=this.p.fing[t],u=s?Ai([...this.w(c)],this.palmQ(t,s,r),n):[...this.w(c)],m=a||th,g=kt(u,mt([f[0]*m[0],f[1]*m[0],f[2]*m[0]],h,m[1])),y=be(e,g),p=this.j(l),d=be(y,p),x=Xi(d),_=Xi(this.p.off[l+1])+Xi(this.p.off[l+2]);if(x>_*.95){let M=Math.min(.09,x-_*.95)*n,w=_f(be(p,this.j(Ns[t].c)),mt(be(p,this.j(Ns[t].c)),Ne(d),M));this.set(Ns[t].c,Xt(w,this.w(Ns[t].c)));let S=mt(this.j(Ns[t].c),kt(w,be(p,this.j(Ns[t].c)))),v=be(S,p);for(let b of[l,l+1,l+2])this.J[b*3]+=v[0],this.J[b*3+1]+=v[1],this.J[b*3+2]+=v[2]}if(this.two(l,l+1,c,y,n,o),s&&this.set(c,u),s){let M=l+1,w=Ne(be(this.j(c),this.j(M))),S=kt(this.w(M),h),v=kt(u,h),b=I=>Ne(mt(I,w,-ps(I,w))),E=b(S),T=b(v),A=Math.atan2(ps(tn(E,T),w),ps(E,T));this.set(M,Xt(zs(w,Ye(A,-2.2,2.2)*.55),this.w(M)))}}curl(t,e,n){let s=this.fc[t];for(let r=0;r<5;r++)s[r]+=((typeof e=="number"?e:e[r])-s[r])*n}arms(t,e,n){let s=t.gun,r=this.gun,o=1-Math.exp(-e*12);this.kick+=this.kv*e,this.kv+=(-this.kick*420-this.kv*30)*e,this.kp+=this.kpv*e,this.kpv+=(-this.kp*300-this.kpv*24)*e,this.kick=Ye(this.kick,-.02,.1),this.bolt=Math.max(0,this.bolt-e*14),this.mag.on=0;let a=t.act;if(!s){r.on=0,this.gb=0,this.empty(t,e,n,o);return}let l=a&&a.n==="reload"?a.t/a.d:-1,c=a&&a.n==="switch"?a.t/a.d:-1,h=a&&a.n==="bolt"?a.t/a.d:-1,f=a&&(a.n==="throw"||a.n==="heal"||a.n==="pick"||a.n==="revive")?1:0,u=f&&a.n!=="pick"&&a.t>.15&&a.d-a.t>.13,m=s.small?W_:V_,g=[0,0,0];f||t.wall?g[2]=1:n.run||n.sp>5.5?g[1]=1:g[0]=1;for(let ut=0;ut<3;ut++)this.mw[ut]+=(g[ut]-this.mw[ut])*o;let y=this.mw,p=y[0]+y[1]+y[2],d=[0,0,0],x=[0,0,0];["low","run","tuck"].forEach((ut,Vt)=>{let Ot=y[Vt]/p;d=mt(d,m[ut][0],Ot),x=mt(x,m[ut][1],Ot)});let _=this.j(17),M=An(t.yaw*1),w=Xt(An(t.yaw),yn(-t.pitch*.5)),S=n.mv*(n.run?.016:.009)*(1-.8*t.ads),v=Math.sin(this.ph*6.283)*S,b=Math.abs(Math.cos(this.ph*6.283))*S*1.3,E=mt(_,kt(w,mt(d,[v,b,0]))),T=Xt(w,An(x[0]),yn(x[1]+b*2),ua(x[2])),A=Xt(An(t.yaw),yn(-t.pitch)),I=A,P,L=this.p.eye,U=this.at(21,[-.031,L[1],L[2]+.012]);if(s.stock){let ut=mt(_,kt(A,[.052,.012+.018*t.ads,.05-this.kick*.55]));P=be(ut,kt(A,s.stock));let Vt=mt(P,kt(A,s.sight)),Ot=kt(A,[0,1,0]),Ft=kt(A,[1,0,0]),de=be(U,Vt);P=mt(P,Ot,Ye(ps(de,Ot),-.05,.09)*(.45+.5*t.ads)),P=mt(P,Ft,Ye(ps(de,Ft),-.05,.05)*.8*t.ads)}else P=mt(mt(mt(this.j(11),kt(A,[-.035,.13,.5-this.kick])),kt(A,[0,1,0]),.03*t.ads),kt(A,[v,b,0]));P=mt(P,kt(A,[v*.4,b*.4,0])),I=Xt(A,yn(-this.kp*.35));let k=Math.max(ie(n.aw),n.pr>.5?1:0)*(f?0:1),z=De(E,P,k),G=Ai(T,I,k);if(l>=0){let ut=Math.min(1,l/.12)*(1-ie((l-.9)/.1));G=Ai(G,Xt(G,yn(-.22),ua(-.34)),ut),z=mt(z,kt(M,[.03,-.03,-.01]),ut)}if(c>=0){let ut=Math.sin(Math.min(1,c)*Math.PI);z=De(z,mt(_,kt(M,[0,.02,.02])),ut*.8),G=Ai(G,Xt(M,yn(-1.35)),ut*.85)}this.gb+=(k*(s.stock?1:0)-this.gb)*o,r.p=z,r.q=G,r.on=u?0:1,r.b=this.bolt;let B=ut=>mt(z,kt(G,ut)),q=ut=>kt(G,ut),tt=kt(M,[-.62,-.75,-.25]),it=kt(M,[.45,-.85,.05]),At=1,V=f;if(!V){let ut=ms[this.p.k]||ms.m,Vt=B(ut.o),Ot=q(ut.f),Ft=q(ut.n);if(this.gq=1,h>=0){let de=ie(h/.18)*(1-ie((h-.82)/.18)),Qt=ie((h-.2)/.22)*(1-ie((h-.55)/.22));r.bz=Qt;let ot=s.pump?null:B([-.05,.014,-.05-Qt*.085]);ot&&(Vt=De(Vt,ot,de),Ot=Ne(De(Ot,q([.5,.2,.8]),de)),Ft=Ne(De(Ft,q([.5,-.8,0]),de)),this.gq=1-de)}else r.bz=0;this.limb(1,Vt,At,Ot,Ft,tt,[.062,th[1]])}this.curl(1,V?.5:[t.aim?.42:.12,.95,1,1,.75],o);let at=s.fore,ct=s.small?B([.012,-.034,.01]):s.vfore?B(mt(at,[0,-.01,0])):B(mt(at,[0,-.012,0])),Mt=s.small?q([-.35,-.25,.9]):s.vfore?q([-.05,-.1,1]):q([-.62,.1,.78]),lt=s.small?q([-.95,.1,-.3]):s.vfore?q([-1,0,0]):q([-.1,.99,-.05]),Rt=s.vfore?.95:.84,le=s.small||s.vfore?null:Qc[this.p.k]||Qc.m;if(le&&(ct=B(mt(at,[le.o[0],le.o[1],0])),Mt=q(le.f),lt=q(le.n),this.gt=1),h>=0&&s.pump){let ut=Math.sin(Ye((h-.15)/.7,0,1)*Math.PI);ct=mt(ct,q([0,0,-.095]),ut),r.bz=ut}if(l>=0){let ut=B(s.mag),Vt=q([-.25,.55,.8]),Ot=q([-.97,.1,.05]),Ft=mt(this.j(0),kt(Xt(An(this.ry),n.pr>.5?yn(1.2):yn(0)),[.17,.02,.14])),de=B(mt(s.mag,[.02,-.13,.02])),Qt,ot=ct,Ut=this.mag;if(s.pump){let Se=s.n||5,Fe=l*Se%1,sn=B([0,-.028,.075]);ot=De(Ft,sn,ie(Fe<.5?Fe*2:(1-Fe)*2)),this.limb(0,ot,1,q([-.3,.8,.5]),q([-.9,.3,0]),it),this.curl(0,.7,o),this.gt=0;return}l<.14?(Qt=ie(l/.14),ot=De(ct,ut,Qt)):l<.3?(Qt=ie((l-.14)/.16),ot=De(ut,de,Qt)):l<.44?(Qt=ie((l-.3)/.14),ot=De(de,Ft,Qt)):l<.62?(Qt=ie((l-.46)/.16),ot=De(Ft,de,Qt)):l<.74?(Qt=ie((l-.62)/.12),ot=De(de,ut,Qt)):l<.8?ot=ut:(Qt=ie((l-.8)/.2),ot=De(ut,ct,Qt));let Ie=l<.14?ie(l/.14):l>.8?1-ie((l-.8)/.2):1;this.limb(0,ot,1,Ne(De(Mt,Vt,Ie)),Ne(De(lt,Ot,Ie)),it),this.curl(0,ii(Rt,.8,Ie),o),le&&(this.gt=1-Ie),Ut.on=l<(a.e?.3:.4)||l>.46?1:0,a.e&&l>=.3&&!a.dr&&(a.dr=1,this.magd=1);let Ae=l<.14||l>.74;Ut.p=Ae?z:mt(z,be(ot,ut)),Ut.q=G,Ut.hand=Ae?0:1,l>.82&&l<.95&&(this.bolt=1),r.nomag=1;return}if(r.nomag=0,f){a.n==="pick"?(this.limb(0,ct,1,Mt,lt,it),this.curl(0,Rt,o),this.empty(t,e,n,o,1)):(this.gt=0,this.empty(t,e,n,o));return}this.limb(0,ct,1,Mt,lt,it),this.curl(0,Rt,o)}grip(t,e,n=0){let s=t?19:16,r=this.w(s),[o,a]=this.p.fing[t],l=kt(r,Ne(a)),c=kt(r,Ne(o)),h=Ne(t?tn(l,c):tn(c,l)),f=Ne(tn(tn(h,c),h)),u=fa(tn(h,f),h,f),m=mt(mt(this.j(s),l,th[0]+.014),c,th[1]+e);return{p:mt(m,h,-n),q:u,c:m,U:h,P:c}}empty(t,e,n,s,r){let o=t.act,a=An(t.yaw),l=(d,x,_)=>kt(a,[d,x,_]),c=this.j(17),h=this.j(14),f=o?Ye(o.t/o.d,0,1):0,u=o?o.t:0;if(r||this.curl(0,.38,s),(!t.gun||!o)&&this.curl(1,.38,s),this.item=this.wrap=null,!o)return;let m=Math.min(.3,.35/o.d),g=ie(f/m)*(1-ie((f-1+m)/m)),y=De(this.j(11),this.j(9),.35),p=(d,x,_)=>Ne(De(d,x,_));if(o.n==="throw"){let d=mt(y,l(-.05,.08,.27)),x=mt(c,l(-.17,.25,-.19)),_=mt(c,kt(Xt(a,yn(-t.pitch)),[.07,.3,.5])),M=mt(c,l(.26,-.3,.4)),w=ie((f-.22)/.2),S=Ye((f-.46)/.14,0,1)**1.5,v=ie((f-.6)/.3),b=v>0?De(_,M,v):S>0?De(x,_,S):De(d,x,w),E=S>0?p(l(.1,.95,-.25),l(.1,.1-.9*v,.95),S):p(l(.35,.25,.9),l(.1,.95,-.25),w),T=S>0?p(l(.15,.25,1),l(.15,-1,.1),S):p(l(1,0,-.35),l(.15,.25,1),w);this.limb(1,b,g,E,T,l(-.9,.1-.5*(1-w),-.3)),this.curl(1,f<.585?.8:.1,.4),f<.585&&(this.item=this.grip(1,o.k==="smoke"?.032:.03));let A=ie((f-.13)/.12),I=ie((f-.27)/.15),P=mt(d,l(.055+.13*A,.055,.01)),L=De(P,mt(h,l(.02,.02,.46)),I);this.limb(0,L,g*(1-ie((f-.56)/.28)),p(l(-.75,.1,.6),l(-.1,.25,1),I),p(l(-.2,-.9,-.2),l(-.1,-1,.15),I),l(.65,-.7,0)),this.curl(0,ii(.95,.18,I),.35)}else if(o.n==="heal"&&o.k==="drink"){let d=ie((f-.2)/.16)*(1-ie((f-.8)/.13)),x=ie((f-.33)/.13)*(1-ie((f-.74)/.1));if(d>.001){let I=Xt(a,yn(-.4*x-.05*d),An(-t.yaw));this.set(20,Xt(Ai([0,0,0,1],I,.35),this.w(20))),this.setJ(21,20),this.set(21,Xt(I,this.w(21))),this.ow=Math.max(this.ow||0,.3*x)}let _=this.p.eye,M=this.at(21,[0,_[1]-.07,_[2]+.008]),w=.45+1.1*x+.05*Math.sin(u*8)*x,S=l(0,Math.cos(w),-Math.sin(w)),v=mt(y,l(-.03,.05,.3)),b=p(l(0,1,-.05),S,d),E=l(1,0,0),T=De(v,mt(mt(M,S,-.066),l(0,-.004,.006)),d);this.limb(1,mt(T,E,-.028),g,tn(E,b),E,l(-.8,-.55,.1)),this.curl(1,.66,.3),this.item=this.grip(1,.027,.064);let A=g*(1-ie((f-.17)/.1));this.limb(0,mt(v,l(.045,.095,-.005)),A,l(-.75,-.12,.6),l(-.25,-1,0),l(.65,-.75,0)),this.curl(0,.55,.3)}else if(o.n==="heal"&&o.k==="bandage"){this.limb(0,mt(y,l(-.05,.05,.3)),g,l(-.92,.24,.22),l(0,-.35,-.95),l(.78,-.6,.15)),this.curl(0,1.05,.3);let d=this.j(15),x=this.j(16),_=Ne(be(x,d)),M=Ne(mt([0,1,0],_,-_[1])),w=tn(_,M),S=u*6.4,v=mt([M[0]*Math.cos(S),M[1]*Math.cos(S),M[2]*Math.cos(S)],w,Math.sin(S)),b=De(d,x,.64+.1*Math.sin(u*1.7));this.limb(1,mt(b,v,.092),g,l(.82,.05,.55),p([-v[0],-v[1],-v[2]],[0,-1,0],.42),l(-.72,-.7,0)),this.curl(1,.72,.3);let E=fa(_,M,w),T=this.grip(1,.03),A=ie((f-.12)/.55);if(this.item={p:mt(T.c,M,-.03),q:E},A>.02){let I=t.wr||1.7;this.wrap={p:mt(De(d,x,.66),M,-.03*I),q:E,s:[.35+.95*A,I,I]}}}else if(o.n==="heal"){let d=o.k==="medkit",x=d?.18:.12,_=mt(y,l(.05,d?-.2:-.14,.31));this.limb(0,_,g,l(-.74,0,.68),[0,1,0],l(.5,-.86,-.12)),this.curl(0,.22,.3);let M=this.grip(0,.006).c;this.item={p:M,q:Xt(a,An(.3))};let w=u/1.55%1,S=ie((w-.36)/.16)*(1-ie((w-.8)/.16)),v=mt(M,l(-.03+.045*Math.sin(u*7),x+.035+.02*Math.abs(Math.sin(u*5)),.02*Math.cos(u*7))),b=mt(De(h,this.j(15),.38),l(-.05,.02+.02*Math.sin(u*11),.1));this.limb(1,De(v,b,S),g,p(l(.4,-.35,.85),l(.8,.45,.15),S),p(l(.15,-1,-.1),l(.55,-.1,-.82),S),l(-.7,-.7,.05)),this.curl(1,ii(.7,.35,S),.3)}else if(o.n==="revive"){let d=o.p||mt([t.x,t.y+.22,t.z],l(0,0,.72)),x=l(1,0,0),_=M=>Math.max(0,Math.sin(u*4.2+M*3.14));for(let M=0;M<2;M++)this.limb(M,mt(mt(d,x,M?-.09:.09),[0,.1+.07*_(M),0]),g,l(M?.25:-.25,-.3,.9),l(0,-1,-.25),l(M?-.75:.75,-.5,0));this.curl(0,.3,.3),this.curl(1,.3,.3)}else if(o.n==="pick"){let d=ie(f/.38)*(1-ie((f-.55)/.45)),x=o.p?[o.p[0],o.p[1]+.05,o.p[2]]:mt(c,l(.1,-.8,.45));this.limb(1,x,d,l(.05,-.75,.65),l(.35,-.55,-.75),l(-.75,-.2,-.25)),this.curl(1,f<.42?.25:.85,.35)}else if(o.n==="punch"){let d=o.s?0:1,x=d?1:-1,_=f<.3?ie(f/.3):1-ie((f-.34)/.55),M=w=>mt(w?c:h,l(w?.1:-.1,.02,.25));this.limb(1-d,M(1-d),g,l(0,.8,.6),l(d?-.8:.8,0,-.3),l(d?.5:-.5,-.9,0)),this.limb(d,De(M(d),mt(d?c:h,kt(Xt(a,yn(-t.pitch)),[x*.15,.06,.62])),_),g,p(l(x*.1,.8,.6),l(x*.1,.05,1),_),p(l(x*.8,0,-.3),l(x*.1,-1,0),_),l(-x*.5,-.7,0)),this.curl(0,1.15,.5),this.curl(1,1.15,.5)}}fingers(){let t=this.W,e=this.p.off;for(let n=0;n<2;n++){let s=n?19:16,r=this.p.fing[n],o=[...this.w(s)];for(let a=0;a<5;a++){let l=Ns[n].f+a*3,c=r[2+a],h=this.fc[n][a],f=a<4?[1.05*h,1.45*h,1*h]:[.45*h,.55*h,.75*h];if(!n&&this.gw>.01){let g=(Qc[this.p.k]||Qc.m).c,y=this.gw;for(let p=0;p<3;p++)f[p]+=(g[a*3+p]-f[p])*y}let u=a<4?q_[a]*(n?-1:1)*(n&&!a?.5:.8+.2*(n?this.gr:this.gw)):0;if(n&&this.gr>.01){let g=ms[this.p.k]||ms.m,y=this.gr,p=this.tf;for(let d=0;d<3;d++){let x=a?g.c[a*3+d]:ii([.1,.16,.12][d],g.i[d],p);f[d]+=(x-f[d])*y}a||(u+=(g.s-u)*y)}let m=u?Xt(o,zs(Ne(r[0]),u),zs(c,f[0])):Xt(o,zs(c,f[0]));this.J.set(mt(this.j(s),kt(o,e[l])),l*3),this.set(l,m);for(let g=1;g<3;g++)this.J.set(mt(this.j(l+g-1),kt(m,e[l+g])),(l+g)*3),m=Xt(m,zs(c,f[g])),this.set(l+g,m)}}}face(t,e,n){let s=[...this.w(21)],r=this.p.off,o=(u,m)=>{this.J.set(mt(this.j(21),kt(s,r[u])),u*3),this.set(u,m?Xt(s,m):s)};this.bk_-=t,this.bk_<0&&(this.bl=.19,this.bk_=Math.random()<.16?.3:1.6+Math.random()*3.8),this.bl=Math.max(0,this.bl-t);let a=n?.8:this.bl>0?Math.sin(Math.PI*Math.min(1,this.bl/.19))**.7:e&&e.ads>.7?.18:.03;if(this.sT-=t,this.sT<0){this.sT=.35+Math.random()*1.7;let u=e&&e.gun&&e.aim?.03:.11;this.sac=[(Math.random()-.5)*2*u,(Math.random()-.5)*u]}let l=1-Math.exp(-t*30),c=e&&e.gaze||[0,0];for(let u=0;u<2;u++)this.ey[u]+=(Ye(this.sac[u]+c[u],-.5,.5)-this.ey[u])*l;let h=n?.35:(this.ow||0)*.7+(e&&e.sprint?.22+.13*Math.sin(this.t*7):0);this.ow=Math.max(0,(this.ow||0)-t*2.2),this.jaw+=(h-this.jaw)*(1-Math.exp(-t*14)),o(52,yn(.85*a+this.ey[1]*.35));let f=Xt(An(this.ey[0]),yn(this.ey[1]));o(53,f),o(54,f),o(55,yn(.19*this.jaw))}mats(){let t=this.W,e=this.J,n=this.p.heads,s=this.B;for(let r=0;r<56;r++){let o=t[r*4],a=t[r*4+1],l=t[r*4+2],c=t[r*4+3],h=n[r],f=r*12,u=1-2*(a*a+l*l),m=2*(o*a-l*c),g=2*(o*l+a*c),y=2*(o*a+l*c),p=1-2*(o*o+l*l),d=2*(a*l-o*c),x=2*(o*l-a*c),_=2*(a*l+o*c),M=1-2*(o*o+a*a);s[f]=u,s[f+1]=m,s[f+2]=g,s[f+3]=e[r*3]-(u*h[0]+m*h[1]+g*h[2]),s[f+4]=y,s[f+5]=p,s[f+6]=d,s[f+7]=e[r*3+1]-(y*h[0]+p*h[1]+d*h[2]),s[f+8]=x,s[f+9]=_,s[f+10]=M,s[f+11]=e[r*3+2]-(x*h[0]+_*h[1]+M*h[2])}}},X_=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],wf=[0,11,21,14,15,16,17,18,19,1,2,3,5,6,7,4,8,20],io={};wf.forEach((i,t)=>io[i]=t);var bf=[[0,11],[11,20],[20,21],[11,14],[11,17],[14,17],[14,15],[15,16],[17,18],[18,19],[0,1],[0,5],[1,5],[1,2],[2,3],[5,6],[6,7],[3,4],[7,8],[1,11],[5,11],[0,14],[0,17],[20,14],[20,17],[1,17],[5,14],[21,14],[21,17]].map(([i,t])=>[io[i],io[t]]),Y_=[[1,3,.52],[5,7,.52],[14,16,.3],[17,19,.3],[2,6,.16],[21,0,.55],[16,11,.16],[19,11,.16],[3,0,.4],[7,0,.4]].map(([i,t,e])=>[io[i],io[t],e]),Z0=[.11,.13,.1,.06,.045,.04,.06,.045,.04,.08,.06,.05,.08,.06,.05,.03,.03,.07],ih=class{constructor(t,e,n,s){this.r=t;let r=wf.length;this.x=wf.map(a=>t.j(a)),this.head=0;let o=s||t.j(11);this.o=this.x.map((a,l)=>{let c=Math.exp(-Xi(be(a,o))*3.2);return[a[0]-(e[0]+n[0]*c)/60,a[1]-(e[1]+n[1]*c)/60,a[2]-(e[2]+n[2]*c)/60]}),this.L=bf.map(([a,l])=>Xi(be(this.x[a],this.x[l]))),this.W0=Float32Array.from(t.W),this.J0=Float32Array.from(t.J),this.t=0,this.ac=0,this.still=0,t.gun.on=0,t.mag.on=0,this.B0=this.frames(a=>{let l=a*3;return[this.J0[l],this.J0[l+1],this.J0[l+2]]})}frames(t){let e={},n=be(t(14),t(17)),s=be(t(1),t(5)),r=(a,l,c)=>Mf(be(l,a),c),o=be(t(11),t(0));e[0]=r(t(0),t(11),s),e[11]=r(t(0),t(11),n),e[20]=r(t(11),t(20),n),e[21]=r(t(20),t(21),n);for(let[a,l,c]of[[14,15,16],[17,18,19],[1,2,3],[5,6,7]]){let h=be(t(l),t(a)),f=be(t(c),t(l)),u=tn(h,f),m=a<9?s:n;Xi(u)<.004&&(u=tn(h,tn(m,h))),ps(u,m)<0&&a<9&&(u=m),e[a]=Mf(h,u),e[l]=Mf(f,u)}return e[3]=r(t(3),t(4),s),e[7]=r(t(7),t(8),s),e}step(t,e){this.ac+=Math.min(t,.1);let n=0;for(;this.ac>=1/60&&n++<4;)this.ac-=1/60,this.sub(e);this.t+=t}sub(t){let e=this.x,n=this.o,s=e.length;if(this.still>40)return;let r=0;for(let a=0;a<s;a++){let l=e[a],c=n[a],h=.988,f=l[0]+Ye((l[0]-c[0])*h,-.4,.4),u=l[1]+Ye((l[1]-c[1])*h,-.6,.4)-9.8/3600*1.15,m=l[2]+Ye((l[2]-c[2])*h,-.4,.4);n[a]=l,e[a]=[f,u,m]}let o=Math.max(0,1-this.t*2.2);for(let a=0;a<7;a++){for(let l=0;l<bf.length;l++){let[c,h]=bf[l],f=e[c],u=e[h],m=u[0]-f[0],g=u[1]-f[1],y=u[2]-f[2],p=Math.hypot(m,g,y)||1e-4,d=(p-this.L[l])/p*.5;f[0]+=m*d,f[1]+=g*d,f[2]+=y*d,u[0]-=m*d,u[1]-=g*d,u[2]-=y*d}for(let[l,c,h]of Y_){let f=e[l],u=e[c],m=u[0]-f[0],g=u[1]-f[1],y=u[2]-f[2],p=Math.hypot(m,g,y)||1e-4;if(p<h){let d=(p-h)/p*.5;f[0]+=m*d,f[1]+=g*d,f[2]+=y*d,u[0]-=m*d,u[1]-=g*d,u[2]-=y*d}}for(let[l,c,h,f]of[[9,10,11,1],[12,13,14,-1]]){let u=e[l],m=e[c],g=e[h],y=be(e[9],e[12]),p=be(e[1],e[0]),d=Ne(tn(y,p)),x=De(u,g,.5),_=ps(be(m,x),d);if(_<0){let M=-_*.5;e[c]=mt(m,d,M),e[l]=mt(u,d,-M*.5),e[h]=mt(g,d,-M*.5)}}for(let l=0;l<s;l++){let c=e[l],h=Z0[l],f=t.ground(c[0],c[2],c[1]+.4)+h;if(c[1]<f){let u=f-c[1];c[1]=f;let m=n[l],g=.42;m[0]+=(c[0]-m[0])*g,m[2]+=(c[2]-m[2])*g,m[1]<c[1]-.02&&(m[1]=c[1]-.02*.2)}}}if(t.pushOut)for(let a=0;a<s;a++)t.pushOut(e[a],Z0[a]);for(let a=0;a<s;a++)r+=Math.abs(e[a][0]-n[a][0])+Math.abs(e[a][1]-n[a][1])+Math.abs(e[a][2]-n[a][2]);this.still=r<.035?this.still+1:0}pose(){let t=this.r,e=this.x,n=h=>e[io[h]],s=this.frames(n),r=h=>Xt(s[h],K0(this.B0[h])),o=this.W0,a=(h,f)=>t.set(h,Xt(f,o.subarray(h*4,h*4+4))),l=r(0),c=r(11);a(0,l),a(9,Ai(l,c,.3)),a(10,Ai(l,c,.65)),a(11,c),a(12,c),a(13,c),a(20,r(20)),a(21,r(21));for(let h of[14,15,17,18,1,2,5,6])a(h,r(h));a(16,r(15)),a(19,r(18)),a(3,r(3)),a(4,r(3)),a(7,r(7)),a(8,r(7)),t.J.set(n(0),0);for(let h=1;h<22;h++)t.setJ(h,da[h]);t.curl(0,.35,.1),t.curl(1,.35,.1),t.fingers(),t.face(1/60,null,1),t.mats()}};var Bf={};sg(Bf,{Crowd:()=>ma,DynShadow:()=>ga,Fx:()=>xa,NS:()=>oh,Props:()=>oo,Q:()=>vr,U:()=>Oe,V:()=>Qe,bakeSun:()=>zf,buildMat:()=>Rf,cl:()=>_n,cluster:()=>Lf,depthInst:()=>ch,depthLeaf:()=>Cf,depthStat:()=>Pf,groundMat:()=>Af,haze:()=>Nf,leafMat:()=>ah,makeSea:()=>kf,makeSky:()=>Uf,makeZone:()=>Of,mat:()=>Nn,mixn:()=>Z_,propMat:()=>lh,rockMat:()=>If,setQ:()=>Ef,setTime:()=>Df,texels:()=>Ff});var Qe=(i=0,t=0,e=0)=>new Y(i,t,e),_n=(i,t,e)=>i<t?t:i>e?e:i,Z_=(i,t,e)=>i+(t-i)*e,oh=(()=>{let i=new Uint8Array(65536),t=1;for(let n=0;n<65536;n++)t=t*16807%2147483647,i[n]=t/2147483647*256;let e=new Si(i,256,256,jr);return e.wrapS=e.wrapT=ws,e.minFilter=e.magFilter=Ge,e.needsUpdate=!0,e})(),ke=i=>({value:i}),Oe={uNs:ke(oh),uRes:ke(new se(1,1)),uTime:ke(0),uCam:ke(Qe()),uSunD:ke(Qe(.5,.6,.4).normalize()),uSun:ke(Qe(3,2.6,2)),uSky:ke(Qe(.5,.6,.8)),uGnd:ke(Qe(.3,.27,.22)),uZen:ke(Qe(.1,.25,.6)),uHor:ke(Qe(.7,.72,.74)),uGlow:ke(Qe(.5,.4,.2)),uFogD:ke(.0021),uExp:ke(.6),uSH:ke(null),uHM:ke(null),uMap:ke(null),uTex:ke(null),uLf:ke(null),uDS:ke(null),uDM:ke(new pe),uDK:ke(0),uPl:ke(new Me),uZn:ke(new Me(0,0,9999,0)),uFl:ke(new Me),uFi:ke(0),uGr:ke(new Me(1.02,.22,1,0)),uBr:ke(1)},vr=1,Ef=i=>{vr=i},j0=i=>`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
#define QQ ${i}
uniform vec4 uGr; uniform float uBr; uniform vec2 uRes; uniform float uTime,uFogD,uExp,uDK,uFi; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow; uniform vec4 uPl,uZn,uFl; uniform sampler2D uSH,uHM,uMap,uNs; uniform sampler2DShadow uDS; uniform mat4 uDM;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return textureLod(uNs,(i+f+.5)/256.,0.).r;}
vec3 skyb(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));float s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSunD.x,uSunD.y*.7,uSunD.z))),0.);return c+uGlow*(pow(s,6.)*.42+pow(s,60.)*.6)*(1.-y*.7);}
vec3 fog(vec3 c,vec3 P){vec3 v=P-uCam;float d=length(v);float hk=exp(-max(P.y-6.,0.)*.018);d*=1.-.62*smoothstep(50.,220.,uCam.y); float f=1.-exp(-pow(d*uFogD,1.35)*(.45+.75*hk));return mix(c,skyb(vec3(v.x,max(v.y,0.)*.35,v.z)/max(length(v),.01)),f);}
vec3 tone(vec3 c){return c;}
float dynS(vec3 P,vec3 N){if(uDK<.5)return 1.;vec3 q=(uDM*vec4(P+N*.045,1.)).xyz;if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;vec3 z=q-vec3(0.,0.,.0011);float s=texture(uDS,z);
#if QQ>0
 float o=.00075;s=(s+texture(uDS,z+vec3(o,o*.4,0.))+texture(uDS,z+vec3(-o*.4,o,0.))+texture(uDS,z+vec3(-o,-o*.4,0.))+texture(uDS,z+vec3(o*.4,-o,0.)))*.2;
#endif
 return s;}
float dynE(vec3 P){if(uDK<.5)return 1.;vec3 q=(uDM*vec4(P,1.)).xyz;vec2 e=abs(q.xy-.5)*2.;return smoothstep(.78,.98,max(e.x,e.y));}
float sunV(vec3 P,vec3 N){vec2 uv=(P.xz+N.xz*1.35+600.)/1200.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return 1.;float h=texture(uSH,uv).r;return smoothstep(-.5,.5,P.y-h);}
// ظل الغيوم بيمشي عالأرض مع الريح
#if QQ>0
float cld(vec3 P){vec2 q=P.xz-uSunD.xz/max(uSunD.y,.25)*P.y;return 1.-.60*smoothstep(.50,.76,vn2(q*.0058+uTime*vec2(.0105,.0062))*.68+vn2(q*.0145+uTime*vec2(.014,.004))*.32);}
#endif
// قريب: خريطة ظل دقيقة. بعيد: الظل المحسوب مسبقاً
float shad(vec3 P,vec3 N){
#if QQ>0
 float e=dynE(P);float a=e<1.?dynS(P,N):1.;return (e<=0.?a:mix(a,sunV(P,N),e))*cld(P);
#else
 return min(sunV(P,N),dynS(P,N));
#endif
}
vec3 light(vec3 N,vec3 P,float ao,float sv){vec3 l=mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*(max(dot(N,uSunD),0.)*sv);if(uFl.w>0.){vec3 v=uFl.xyz-P;float d=length(v);l+=vec3(1.6,1.,.5)*uFl.w*max(dot(N,v/d),.15)*4./(1.+d*d*.6);}return l;}
vec3 env(vec3 r){vec3 s=skyb(vec3(r.x,max(r.y,0.),r.z));return mix(mix(uGnd,uSky,.35)*.5,s,smoothstep(-.12,.08,r.y));}
`,J_="vec3 tone(vec3 c){c*=uExp*1.08*uBr;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,uGr.x),0.);c=mix(c,c*c*(3.-2.*c),uGr.y);c*=vec3(1.)+uGr.z*mix(vec3(-.05,-.005,.05),vec3(.03,0.,-.05),smoothstep(.10,.72,l));c=c*(1.-uGr.w)+uGr.w;vec2 q=gl_FragCoord.xy/uRes-.5;return clamp(c*(1.-dot(q,q)*.36),0.,1.);}",Nn=(i,t,e={})=>new vn({uniforms:{...Oe,...e.u||{}},vertexShader:j0(vr)+i,fragmentShader:j0(vr).replace("vec3 tone(vec3 c){return c;}",J_)+t,side:e.side===void 0?Oi:e.side,transparent:!!e.tr,depthWrite:e.dw===void 0?!e.tr:e.dw,defines:e.d||{},blending:e.bl||Ls,alphaToCoverage:!!e.a2c,polygonOffset:!!e.po,polygonOffsetFactor:e.po||0,polygonOffsetUnits:e.po||0}),Af=()=>Nn("varying vec3 vP,vN; void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",`uniform sampler2DArray uTex; varying vec3 vP,vN; vec3 T(float l,vec2 u){vec3 q=texture(uTex,vec3(u,l)).rgb;return q*q;}
void main(){ vec3 N=normalize(vN),Vv=uCam-vP; float D=length(Vv); Vv/=D; vec4 m=texture(uMap,(vP.xz+600.)/1200.); vec2 p=vP.xz; float n1=vn2(p*.09),n2=vn2(p*.31),n3=vn2(p*.013+9.); float sl=1.-N.y;
 float rk=smoothstep(.16,.30,sl+(n2-.5)*.10+(n1-.5)*.06), sd=smoothstep(2.3,1.2,vP.y+(n1-.5)*.9), dt=clamp(m.g*1.5-.25+(n2-.5)*.7*step(.02,m.g),0.,1.), cb=smoothstep(.35,.65,m.b+(n2-.5)*.3); float bare=smoothstep(.60,.74,n1*.55+n2*.45); dt=max(dt,bare*.75);
 vec3 a=T(0.,p*.31); float far=smoothstep(12.,70.,D); a=mix(a,T(0.,p*.067+.3),.35+.45*far); vec3 dry=vec3(dot(a,vec3(.4,.5,.1)))*vec3(1.56,1.36,.86); a=mix(mix(vec3(dot(a,vec3(.33,.57,.10))),a,.66)*vec3(1.06,1.02,.84),dry,smoothstep(.30,.72,n3*.75+n1*.25)*.9); a*=.74+.52*n1;
 if(dt>.01){vec3 q=T(3.,p*.27);q=mix(q,T(3.,p*.06),.3+.4*far);a=mix(a,q*vec3(.90,.89,.88)*(.82+.3*n2),dt);} if(rk>.01){vec2 u=abs(N.x)>abs(N.z)?vec2(p.y,vP.y*1.3):vec2(p.x,vP.y*1.3);vec3 q=mix(T(2.,u*.16),T(2.,p*.12),smoothstep(.5,.85,N.y));a=mix(a,q*(.82+.4*n1),rk);} if(sd>.01){vec3 q=T(1.,p*.21);a=mix(a,q,sd);} if(cb>.01){vec3 q=T(10.,p*.62);q=mix(q,T(10.,p*.13),.25*far);a=mix(a,q*vec3(.86,.84,.82)*(.72+.45*n1),cb*(1.-rk));}
 float wt=smoothstep(.55,.02,vP.y-sin(uTime*.6+p.x*.05)*.10); a*=1.-.5*wt;
#if QQ>0
 if(D<26.){ vec3 dx=dFdx(vP),dy=dFdy(vP); float h=dot(a,vec3(.5)); float hx=dFdx(h),hy=dFdy(h); vec3 r1=cross(dy,N),r2=cross(N,dx); float dd=dot(dx,r1); vec3 gr=sign(dd)*(hx*r1+hy*r2)*(.07-.034*cb)*smoothstep(22.,5.,D); float gl=length(gr)/max(abs(dd),1e-9); N=normalize(abs(dd)*N-gr*min(1.,.55/max(gl,1e-4))); }
#endif
 float sv=shad(vP,vec3(0.,1.,0.)*.3); vec3 c=a*light(N,vP,m.r,sv); c+=a*uSun*sv*pow(max(dot(-Vv,uSunD),0.),4.)*.35*(1.-dt)*(1.-rk); c+=wt*skyb(reflect(-Vv,vec3(0.,1.,0.)))*(.05+.6*pow(1.-max(Vv.y,0.),4.));
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }`),Rf=()=>Nn("attribute vec4 na; attribute vec4 col; attribute vec4 lf; attribute vec2 auv; varying vec3 vP,vN,vC; varying vec2 vU; varying float vA; flat varying float vL,vI; void main(){vP=position;vN=na.xyz/127.;vC=col.rgb/255.;vC*=vC;vA=col.a/255.;vU=auv;vL=lf.x;vI=lf.y;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",`uniform sampler2DArray uTex; varying vec3 vP,vN,vC; varying vec2 vU; varying float vA; flat varying float vL,vI;
void main(){ vec3 N=normalize(vN),Vv=uCam-vP; float D=length(Vv); Vv/=D; vec3 t=texture(uTex,vec3(vU,vL)).rgb; vec3 a=t*t*vC; float in_=vI; if(vL==8.) a=mix(vec3(dot(a,vec3(.36,.52,.12)))*vec3(1.10,1.,.86),a,.52)*(.86+.28*vn2(vP.xz*.7+vP.y*1.9));
 if(in_<.5){ float g=vn2(vec2(vP.x+vP.z,vP.y*.35)*.9)*.6+vn2(vP.xz*.35+vP.y*.2)*.4; a*=.80+.36*g; if(vL==9.){ float u=vP.x*.8+vP.z*1.1,ru=smoothstep(.60,.80,vn2(vec2(u*2.6,vP.y*.42))*.72+vn2(vec2(u,vP.y)*5.5)*.28),ds=smoothstep(.40,.85,vn2(vec2(u*.9,vP.y*.9)+7.)); a=mix(a,vec3(.34,.29,.215)*(.7+.5*g),.055+.10*ds); a=mix(a,vec3(.150,.058,.024)*(.6+.8*g),ru*.62); } if(vL==7.){ a=mix(vec3(dot(a,vec3(.46,.46,.08)))*vec3(1.22,.94,.76),a,.60)*(.74+.46*vn2(vU*vec2(11.,7.))); float li=smoothstep(.58,.86,vn2(vP.xz*1.3)*.62+vn2(vP.xz*6.5)*.38); a=mix(a,vec3(.135,.125,.090)*(.7+.6*g),li*.42); } }
#if QQ>0
 float gl=0.; if(D<22.&&vL!=14.){ vec3 dx=dFdx(vP),dy=dFdy(vP); float h=dot(t,vec3(.4)); float hx=dFdx(h),hy=dFdy(h); vec3 r1=cross(dy,N),r2=cross(N,dx); float dd=dot(dx,r1); N=normalize(abs(dd)*N-sign(dd)*(hx*r1+hy*r2)*(vL==4.||vL==10.?.030:.012)*smoothstep(22.,8.,D)); }
 float sv=in_>.5?dynS(vP,N)*(1.-dynE(vP)):shad(vP,N);
#else
 float sv=in_>.5?0.:shad(vP,N);
#endif
 float ao=vA*(in_>.5?.50:1.); vec3 c=a*light(N,vP,ao,sv); if(in_>.5) c+=a*vec3(.20,.17,.13)*vA*(1.2+N.y*.3);
 if(vL==9.||vL==14.){ vec3 r=reflect(-Vv,N); float f=.04+.4*pow(1.-max(dot(N,Vv),0.),4.); c+=env(r)*f*ao*.6+uSun*sv*pow(max(dot(r,uSunD),0.),40.)*.25; }
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }`),$_=`attribute vec4 na; attribute vec2 auv; attribute vec4 col; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying float vF;
void main(){ mat4 m=instanceMatrix; vec4 q=m*vec4(position,1.); vec3 o=vec3(m[3]); float w=na.w/127.; q.xyz+=w*vec3(sin(uTime*1.3+o.x+position.y*.6)*.13+sin(uTime*2.9+position.x*2.+o.z)*.045,sin(uTime*2.1+position.x+position.z)*.04,cos(uTime*1.1+o.z+position.y*.5)*.10);
#ifdef GRASS
 float gu=smoothstep(.40,.82,vn2(o.xz*.055-uTime*vec2(.42,.26))); q.xyz+=w*gu*vec3(.20,-.07,.125);
 float d=distance(o.xz,uCam.xz); float k=smoothstep(uPl.w,uPl.w*.72,d); q.y=mix(o.y-.1,q.y,k); vec2 b=o.xz-uPl.xz; float bl=length(b); if(abs(o.y-uPl.y)<1.2) q.xz+=b/max(bl,.05)*position.y*smoothstep(.95,.15,bl)*.8; q.y-=position.y*smoothstep(.8,.1,bl)*.45*step(abs(o.y-uPl.y),1.2); q.y=mix(o.y-.1,q.y,smoothstep(.7,2.3,distance(vec3(o.x,o.y+.45,o.z),uCam)));
#endif
 vP=q.xyz; vN=normalize(mat3(m)*na.xyz); vU=auv; vC=vec4(col.rgb/127.*(.80+.4*h21(o.xz)),col.a/255.); vF=1.;
#ifdef GRASS
 vC.rgb*=1.+.34*gu*w;
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,K_=`uniform sampler2D uLf; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying float vF;
void main(){ vec4 t=texture(uLf,vU); vec3 Vv=uCam-vP; float D=length(Vv); Vv/=D; if(t.a<mix(.42,.20,clamp(D/80.,0.,1.))) discard;
#ifndef GRASS
 if(D<2.4&&h21(floor(gl_FragCoord.xy))>smoothstep(.6,2.4,D)) discard;
#endif
 vec3 N=normalize(vN); vec3 a=t.rgb*t.rgb*vC.rgb; a=mix(vec3(dot(a,vec3(.33,.57,.10))),a,.60)*vec3(1.05,1.,.90);
#ifdef GRASS
 float sv=shad(vP,vec3(0.,.4,0.)); float n3=vn2(vP.xz*.013+9.),n1=vn2(vP.xz*.09); vec3 dry=vec3(dot(a,vec3(.4,.5,.1)))*vec3(1.50,1.31,.84); a=mix(a,dry,smoothstep(.30,.72,n3*.75+n1*.25)*.9)*.98; float nl=uSunD.y*.75;
#else
 float sv=mix(min(1.,sunV(vP,vec3(0.))+.25),1.,.25*vC.a); 
#if QQ>0
 sv*=mix(dynS(vP,N*3.),1.,max(dynE(vP),.35));
#endif
 float nl=max(dot(N,uSunD)*.75+.25,0.);
#endif
 float tr=pow(max(dot(-Vv,uSunD),0.),3.)*.9; vec3 l=mix(uGnd,uSky,N.y*.5+.5)*vC.a*1.05+uSun*sv*(nl*(.4+.6*vC.a)+tr*vec3(.9,1.,.4)*vC.a); gl_FragColor=vec4(tone(fog(a*l,vP)),1.); }`,ah=i=>Nn($_,K_,{side:Je,d:i?{GRASS:1}:{}}),lh=()=>Nn("attribute vec4 na; attribute vec4 cc; attribute vec4 iT; varying vec3 vP,vN,vC,vO; flat varying int vM; varying vec4 vT; void main(){vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;vO=position*length(instanceMatrix[0].xyz);vN=normalize(mat3(instanceMatrix)*na.xyz);vC=cc.rgb/255.;vC*=vC;vM=int(cc.a+.5);vT=iT;gl_Position=projectionMatrix*viewMatrix*q;}",`varying vec3 vP,vN,vC,vO; flat varying int vM; varying vec4 vT;
void main(){ vec3 N=normalize(vN),Vv=normalize(uCam-vP); float in_=vT.y; float sv=in_>.5?dynS(vP,N)*.0:(uFi>.5?dynS(vP,N*.4)*vT.x:shad(vP,N*.5)); vec3 r=reflect(-Vv,N); float nv=max(dot(N,Vv),0.),f5=pow(1.-nv,5.),rs=max(dot(r,uSunD),0.); vec3 a=vC; if(vT.z>.5){ float i=floor(vT.z+.5); vec3 t=i<1.5?vec3(1.25,.42,.16):i<2.5?vec3(.30,.52,.95):i<3.5?vec3(1.15,1.12,1.02):i<4.5?vec3(.95,.16,.14):vec3(.40,.62,.30); a=mix(a,dot(a,vec3(.4,.4,.2))*t*2.1,.85); } float ao=vT.x*(in_>.5?.55:1.); vec3 l=light(N,vP,ao,sv)+vec3(.20,.17,.13)*in_; vec3 c;
 float g1=vn2(vO.zy*190.+vO.x*60.)*.5+vn2(vO.zy*vec2(700.,90.))*.5; 
 if(vM==0){ a*=.85+.35*g1; float w=smoothstep(.62,.9,vn2(vO.zy*46.)); float ed=smoothstep(.62,.95,vn2(vO.zy*vec2(150.,260.)+vO.x*90.)); a=mix(vec3(dot(a,vec3(.33,.45,.22))),a,.45); a=mix(a,vec3(.205,.20,.192),w*.35+ed*.10); vec3 e=env(r); e=mix(vec3(dot(e,vec3(.35,.5,.15)))*vec3(1.02,1.,.97),e,.28); c=a*l*vec3(1.02,1.,.95)*.58+e*(.095+.5*f5)*ao*(.62+.6*g1)+uSun*sv*(pow(rs,60.)*.9+pow(rs,9.)*.06); }
 else if(vM==9){ a*=.80+.35*g1; c=a*l*.42+a*env(r)*1.5*ao+uSun*a*sv*(pow(rs,36.)*4.5+pow(rs,6.)*.35); }
 else if(vM==1||vM==3){ a*=.88+.24*g1; c=a*l+env(r)*(.025+.25*f5)*ao+uSun*sv*pow(rs,18.)*.10; }
 else if(vM==2){ float w=vn2(vec2(vO.z*22.+vn2(vO.zy*30.)*1.5,vO.y*260.+vO.x*120.)); a*=.62+.72*w; c=a*l+env(r)*(.03+.3*f5)*ao+uSun*sv*pow(rs,30.)*.22; }
 else if(vM==4){ if(length(uCam-vP)<.75) discard; c=vC*.25*l+env(r)*(.25+.6*f5); }
 else if(vM==5){ a*=.86+.28*vn2(vO.xy*420.)*vn2(vO.zy*420.)*2.; c=a*l+a*pow(1.-nv,3.)*l*.4+a*uSun*max(-dot(N,uSunD),0.)*.25*sv; }
 else if(vM==8){ float up=dot(N,uSunD); vec2 q=abs(fract(vO.xz*14.)-.5); a*=.95+.07*vn2(vO.xz*3.+vO.y)-.05*smoothstep(.44,.5,max(q.x,q.y))*smoothstep(26.,6.,length(uCam-vP)); vec3 am=mix(uGnd,uSky,N.y*.5+.5); c=a*(am*vT.x+uSun*(max(up,0.)*.86+max(-up,0.)*.52)*sv)+env(r)*(.02+.22*f5)*.7+uSun*sv*pow(rs,14.)*.05; }
 else { a*=.92+.14*g1; if(length(vO)>2.6) a*=.93+.12*vn2(vO.zy*1.3)*vn2(vO.zx*.7+5.)*2.-.05*step(.985,fract(vO.z*.41)); c=a*l+env(r)*(.035+.35*f5)*ao+uSun*sv*pow(rs,40.)*.3; }
 if(vT.w>0.) c+=vec3(1.,.82,.4)*pow(1.-nv,2.)*vT.w*(.6+.3*sin(uTime*4.)); gl_FragColor=vec4(tone(fog(c,vP)),1.); }`,{side:Je}),ch=()=>new vn({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Je}),Cf=()=>new vn({uniforms:{uLf:Oe.uLf},vertexShader:"attribute vec2 auv;varying vec2 v;void main(){v=auv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uLf;varying vec2 v;void main(){if(texture2D(uLf,v).a<.4)discard;gl_FragColor=vec4(1.);}",side:Je}),Pf=()=>new vn({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Je}),If=()=>Nn("attribute vec3 iR; varying vec3 vP,vN; varying float vK; void main(){vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;vN=normalize(mat3(instanceMatrix)*normal);vK=position.y;gl_Position=projectionMatrix*viewMatrix*q;}",`uniform sampler2DArray uTex; varying vec3 vP,vN; varying float vK;
void main(){ vec3 N=normalize(vN),Vv=normalize(uCam-vP); vec3 w=pow(abs(N),vec3(3.)); w/=w.x+w.y+w.z; vec3 a=texture(uTex,vec3(vP.zy*.33,2.)).rgb*w.x+texture(uTex,vec3(vP.xz*.33,2.)).rgb*w.y+texture(uTex,vec3(vP.xy*.33,2.)).rgb*w.z; a*=a; a*=vec3(1.04,1.,.93)*(.8+.4*vn2(vP.xz*.8+vP.y)); float ms=smoothstep(.55,.9,N.y+vn2(vP.xz*1.7)*.4-.25); a=mix(a,vec3(.14,.15,.06),ms*.45); float ao=smoothstep(-.1,.5,vK)*.45+.55; float sv=shad(vP,N*1.2); gl_FragColor=vec4(tone(fog(a*light(N,vP,ao,sv),vP)),1.); }`),em=`precision highp sampler2D; uniform sampler2D uB; attribute float row; attribute vec2 part; attribute vec4 bj; attribute vec4 bw;
vec4 BB(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(vec3 q,out vec3 wp,out vec3 wn){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<=0.)continue; int j=int(bj[i]+.5)*3; a+=BB(j)*w; b+=BB(j+1)*w; c+=BB(j+2)*w;} vec4 p=vec4(q,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal)); }
`,sh=168,j_=(i,t,e)=>Nn(em+`varying vec2 vU; varying vec3 vP,vN,vR; varying float vAo; flat varying int vPt; flat varying vec4 vT1,vT2,vPr,vGe; void main(){ vec3 q=position*2.0479375; vec3 p,n; skin(q,p,n); vP=p; vN=n; vU=uv; vR=q; vPt=int(part.x+.5); vAo=part.y/255.; vT1=BB(${sh}); vT2=BB(${sh+1}); vPr=BB(${sh+2}); vGe=BB(${sh+3}); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float bi=part.x>7.5?.040:0.; if(bi>0.&&v.z<-.4){ vec4 w=projectionMatrix*vec4(v.xyz*(1.-bi/length(v.xyz)),1.); gl_Position.z=w.z/w.w*gl_Position.w; } }`,`uniform sampler2D uT,uN; varying vec2 vU; varying vec3 vP,vN,vR; varying float vAo; flat varying int vPt; flat varying vec4 vT1,vT2,vPr,vGe;
void main(){ vec3 V=uCam-vP; float D=length(V); V/=D; if(vPr.y>.5&&D<vPr.z) discard;
 float wet=floor(vPr.x*.5)*.02,aoP=vPr.x-2.*floor(vPr.x*.5); vec4 t=texture(uT,vU); vec3 a=t.rgb*t.rgb; float sk=0.,cov=1.,gl=.22; vec3 N=normalize(vN); if(vGe.w>0.&&(vPt==0||vPt==6)&&vR.y>vGe.w+(vR.z-.08)*.28) discard;
 if(vPt==6||vPt==5){ float w=max(fwidth(t.a),.02); cov=clamp((t.a-.45)/w+.5,0.,1.); if(cov<.05) discard; } else if(vPt==8){ a*=mix(vGe.rgb*4.2,vec3(1.),t.a); gl=.18+.4*t.a; } else sk=t.a;
 if(sk>0.) a*=mix(vec3(1.),mix(vec3(1.),vec3(.62,.64,.70),smoothstep(.08,.40,dot(a,vec3(.3,.6,.1)))),sk); if(vPt==1&&vT1.w>0.) a=mix(a,dot(a,vec3(.3,.5,.2))*vT1.rgb*3.2,vT1.w*(1.-sk)); if(vPt==2&&vT2.w>0.) a=mix(a,dot(a,vec3(.3,.5,.2))*vT2.rgb*3.2,vT2.w*(1.-sk));
 a*=1.-wet*.50*(1.-sk); if(vPt==6||vPt==5){ if(dot(N,V)<0.) N=-N; } 
#if QQ>0
 else { vec3 nm=texture(uN,vU).xyz; vec2 b=(nm.xy*2.-1.)*NS; gl=nm.z; vec3 dx=dFdx(vP),dy=dFdy(vP); vec2 ux=dFdx(vU),uy=dFdy(vU); vec3 px=cross(N,dx),py=cross(dy,N); vec3 T=py*ux.x+px*uy.x,B=py*ux.y+px*uy.y; float im=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); N=normalize(T*im*b.x+B*im*b.y*NG+N*sqrt(max(.05,1.-dot(b,b)))); }
#endif
 float in_=vPr.w; float sv=in_>.5?dynS(vP,N)*.0:shad(vP,N*.4); float nl=dot(N,uSunD),nv=clamp(dot(N,V),.001,1.); vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.); gl=mix(gl,1.,wet*mix(.85,.55,sk)); float ao=aoP*vAo*mix(.62,1.,smoothstep(-.75,.6,N.y+.25))*(in_>.5?.6:1.); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao+vec3(.22,.18,.14)*in_; if(uFl.w>0.){vec3 v=uFl.xyz-vP;float d=length(v);amb+=vec3(1.6,1.,.5)*uFl.w*max(dot(N,v/d),.1)*2./(1.+d*d*1.2);}
 // جلد: ضو بيفوت لجوا وبيطلع أحمر عند طرف الظل
 vec3 wr=clamp((vec3(nl)+vec3(.42,.20,.12))/vec3(1.42,1.20,1.12),0.,1.); wr*=wr*.4+.6; vec3 dS=amb*vec3(1.10,1.03,1.)+uSun*wr*mix(sv,1.,.0); vec3 dC=amb+uSun*max(nl,0.)*sv; dS=amb*vec3(1.10,1.03,1.)+uSun*wr*sv; vec3 c=a*mix(dC,dS,sk)*(.55+.45*vAo);
 // لمعة: خشونة من الصورة
 float ro=mix(mix(.82,.42,gl),mix(.56,.36,gl),sk); if(vPt==3) ro=mix(.60,.30,gl); if(vPt==4) ro=.12; ro*=1.-.32*wet; float r2=ro*ro; r2*=r2; float dd=nh*nh*(r2-1.)+1.; float k_=(ro+1.)*(ro+1.)*.125; float G=1./((nv*(1.-k_)+k_)*(max(nl,0.)*(1.-k_)+k_)); float F=.04+.96*pow(1.-vh,5.); float sp=r2/(3.1416*dd*dd)*G*F*.25*max(nl,0.);
 float hr=vPt==6||(vPt==0&&sk<.35&&vR.y>1.2)?1.:0.; if(hr<.5){ c+=uSun*sv*min(sp,6.)*(vPt==4?.9:mix(.35+.65*gl,.9,sk)); float fr=pow(1.-nv,5.); vec3 R=reflect(-V,N); c+=env(R)*ao*(fr*(1.-ro)*.55+.018*(1.-ro)); }
 else { vec3 T=normalize(cross(N,normalize(vec3(N.z,.12,-N.x)))); float th=dot(T,H); c+=(uSun*sv*.34+amb*.10)*pow(sqrt(max(0.,1.-th*th)),60.)*(a*3.+.05)*.55; }
 if(vPt!=4&&sk<.5&&hr<.5) c+=a*pow(1.-nv,3.)*(amb*.55+uSun*sv*.10); // وبر القماش عالطرف
 float rim=pow(1.-nv,3.)*max(dot(-V,uSunD)*.7+.3,0.); c+=uSun*sv*rim*mix(.03+a*.5,vec3(.30,.13,.08),sk)*.6;
 if(vPt==4){ vec3 R=reflect(-V,N); c+=env(R)*.10; c*=.92; }
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }`,{u:{uB:{value:i},uT:{value:t},uN:{value:e||null}},side:Je,a2c:1,d:{NS:"1.",NG:"-1."}}),ma=class{constructor(t,e,n=48){this.max=n,this.scene=t,this.dyn=e,this.data=new Float32Array(172*n*4);let s=this.tex=new Si(this.data,172,n,Ln,En);s.minFilter=s.magFilter=Ce,s.needsUpdate=!0,this.B={},this.hi=12,this.low=40,this.bin={},this.tx={},this.nx={},this.dmat=new vn({uniforms:{uB:{value:s}},vertexShader:"precision highp float;"+em+"void main(){vec3 p,n;skin(position*2.0479375,p,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Je}),this.n=0}async load(t,e,n,s=""){let r=(o,a)=>new Promise((l,c)=>new Ko().load(t+"ch/"+o+".webp"+n,h=>{h.flipY=!1,h.colorSpace=Ti,h.anisotropy=4,h.premultiplyAlpha=!1,l(h)},void 0,c));await Promise.all([...e.map(async o=>{let[a,l,c]=await Promise.all([fetch(t+"ch/"+o+".bin"+n).then(h=>h.arrayBuffer()),r(o+s),vr?r(o+"_n"):null]);this.bin[o]=a,this.tx[o]=l,this.nx[o]=c}),(async()=>{this.tx.g=await r("g"+s),vr&&(this.nx.g=await r("g_n"))})(),...["m","f"].map(async o=>{this.bin["g_"+o]=await fetch(t+"ch/g_"+o+".bin"+n).then(a=>a.arrayBuffer())})])}mesh(t,e){return t[1]==="_"?pa[t[2]][e.split("~")[0]]:Fs[t].mesh[e]}geo(t,e){let[n,s,r,o]=this.mesh(t,e),a=this.bin[t],l=hs,c=new xn(new Int16Array(a,n,s*12),12),h=new xn(new Uint8Array(a,n,s*24),24),f=new xn(new Int8Array(a,n,s*24),24),u=new xn(new Uint16Array(a,n,s*12),12),m=new Vn;m.setAttribute("position",new l(c,3,0,!0)),m.setAttribute("part",new l(h,2,6)),m.setAttribute("normal",new l(f,3,8,!0)),m.setAttribute("uv",new l(u,2,6,!0)),m.setAttribute("bj",new l(h,4,16)),m.setAttribute("bw",new l(h,4,20,!0));let g=e.split("~").length-1,y=new Uint16Array(a,r,o);g&&(y=Lf(y,s,(d,x)=>c.array[d*12+x]/16e3,d=>h.array[d*24+16],g>1?.06:.024)),m.setIndex(new Xe(y,1));let p=new Gn(new Float32Array(this.max),1);return p.setUsage(Ei),m.setAttribute("row",p),m.instanceCount=0,{g:m,row:p}}batch(t,e,n){let s=(n?"s":"")+t+e,r=this.B[s];if(r)return r;let{g:o,row:a}=this.geo(t,e);this.gm||(this.gm={});let l=new Pe(o,n?this.dmat:this.gm[t]||(this.gm[t]=j_(this.tex,this.tx[t]||this.tx.g,this.nx[t]||this.nx.g)));return l.frustumCulled=!1,l.renderOrder=1,(n?this.dyn:this.scene).add(l),this.B[s]={g:o,row:a,m:l,n:0}}begin(){this.n=0;for(let t in this.B)this.B[t].n=0}put(t,e,n,s){if(this.n>=this.max)return;let r=this.n++,o=r*172*4,a=this.data,l=t.rig;if(a.set(l.B,o),t.of)for(let p=0,d=o;p<56;p++,d+=12)a[d+3]+=t.of[0],a[d+7]+=t.of[1],a[d+11]+=t.of[2];if(t.fp)for(let p of[20,21,52,53,54,55]){let d=l.J,x=o+p*12;a.fill(0,x,x+12),a[x+3]=d[33],a[x+7]=d[34]-.1,a[x+11]=d[35]}let c=o+672,h=Fs[t.tag].heads;a.set(t.t1||Tf,c),a.set(t.t2||Tf,c+4),a[c+8]=(t.ao||1)+(t.wet>.02?2*Math.round(t.wet*50):0),a[c+9]=t.fade?1:0,a[c+10]=t.fade||0,a[c+11]=t.in||0,a.set(Tf,c+12),a[c+15]=t.g&&t.g.h?h[52][1]+.045:0;let f=l.J,u=Math.hypot(f[0]-e.x,f[1]-e.y,f[2]-e.z)*(t.zoom||1),m=t.top||u<this.hi?"hi":u<this.low?"mid":"low",g=Math.hypot(f[0]-n.x,f[2]-n.z)<s;if(!t.noBody){let p=this.batch(t.tag,m);p.row.array[p.n++]=r}if(g){let p=this.batch(t.tag,u<9?"mid":"low",1);p.row.array[p.n++]=r}let y=t.g;if(y){let p="g_"+Fs[t.tag].k;for(let[d,x,_]of[[y.v,"vest"+y.v,y.vc],[y.h&&!t.fp,"helm"+y.h,y.hc],[y.p,y.p>1?"pack2":"pack1",y.pc]])if(d&&!(t.fp&&x[0]==="p")){if(this.n>=this.max)return;let M=this.n++,w=M*172*4,S=w+672;a.copyWithin(w,o,o+688),a[S+12]=_[0],a[S+13]=_[1],a[S+14]=_[2];let v=this.batch(p,x+(t.top||u<this.hi*.8?"":u<this.low*.8?"~":"~~"));if(v.row.array[v.n++]=M,g&&vr>0){let b=this.batch(p,x+"~",1);b.row.array[b.n++]=M}}}}end(t){for(let r in this.B){let o=this.B[r];o.g.instanceCount=o.n,o.m.visible=o.n>0,o.n&&(o.row.clearUpdateRanges(),o.row.addUpdateRange(0,o.n),o.row.needsUpdate=!0)}if(!this.n)return;let e=this.tex,n=t.properties.get(e).__webglTexture;if(!n){e.needsUpdate=!0;return}let s=t.getContext();t.state.bindTexture(s.TEXTURE_2D,n),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texSubImage2D(s.TEXTURE_2D,0,0,0,172,this.n,s.RGBA,s.FLOAT,this.data,0)}},Tf=[0,0,0,0];var ro=(i,t)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0};function Lf(i,t,e,n,s){let r=1<<Math.ceil(Math.log2(t*2+2)),o=new Int32Array(r).fill(-1),a=new Int32Array(t*4),l=new Int32Array(t).fill(-1),c=[],h=f=>{if(l[f]>=0)return l[f];let u=Math.round(e(f,0)/s),m=Math.round(e(f,1)/s),g=Math.round(e(f,2)/s),y=n(f),p=(Math.imul(u,73856093)^Math.imul(m,19349663)^Math.imul(g,83492791)^Math.imul(y,-1640531535))&r-1;for(;;){let d=o[p];if(d<0)return o[p]=f,a[f*4]=u,a[f*4+1]=m,a[f*4+2]=g,a[f*4+3]=y,l[f]=f;if(a[d*4]===u&&a[d*4+1]===m&&a[d*4+2]===g&&a[d*4+3]===y)return l[f]=d;p=p+1&r-1}};for(let f=0;f<i.length;f+=3){let u=h(i[f]),m=h(i[f+1]),g=h(i[f+2]);u!==m&&m!==g&&u!==g&&c.push(u,m,g)}return new Uint16Array(c)}var oo=class{constructor(t,e,n,s){this.J=t.m,this.I=t.i,this.b=e,this.scene=n,this.dyn=s,this.B={},this.mat=lh(),this.dm=ch(),this.M=new pe,this.S=new pe,this.fo={x:0,z:0},this.span=20}cust(t,e,n,s,r){this.J[t]={buf:e,nv:n,ix:s,sc:r,4:r}}geo(t){let e=this.J[t];if(e&&e.buf){let x=hs,_=new Vn,M=e.buf;return _.setAttribute("position",new x(new xn(new Int16Array(M),8),3,0)),_.setAttribute("na",new x(new xn(new Int8Array(M),16),4,8,!0)),_.setAttribute("cc",new x(new xn(new Uint8Array(M),16),4,12)),_.setIndex(new Xe(new Uint16Array(e.ix),1)),_}let n=t.endsWith("~"),s=n?t.slice(0,-1):t,r=this.J[s],[o,a,l,c,h]=r,f=this.b,u=hs,m=new xn(new Int16Array(f,o,a*8),8),g=new xn(new Int8Array(f,o,a*16),16),y=new xn(new Uint8Array(f,o,a*16),16),p=new Vn;p.setAttribute("position",new u(m,3,0)),p.setAttribute("na",new u(g,4,8,!0)),p.setAttribute("cc",new u(y,4,12));let d=new Uint16Array(f,l,c);if(n){let x=m.array,_=y.array;d=Lf(d,a,(M,w)=>x[M*8+w]*h,M=>_[M*16+15]*8+(_[M*16+12]>>5),.013)}return p.setIndex(new Xe(d,1)),p}batch(t){let e=this.B[t];if(e)return e;let n=90,s=this.geo(t),r=new Ts(s,this.mat,n);r.frustumCulled=!1,r.renderOrder=1,r.instanceMatrix.setUsage(Ei);let o=new Gn(new Float32Array(n*4),4);o.setUsage(Ei),s.setAttribute("iT",o);let a=new Ts(s,this.dm,n);return a.frustumCulled=!1,a.instanceMatrix.setUsage(Ei),this.scene.add(r),this.dyn.add(a),this.B[t]={o:r,t:o,s:a,n:0,sn:0,max:n,sc:this.J[t.replace("~","")][4]}}begin(){for(let t in this.B)this.B[t].n=this.B[t].sn=0}put(t,e,n,s=1,r=eM,o=1){let a=this.batch(t);if(a.n>=a.max)return;let l=a.sc;this.M.compose(Q_.set(e[0],e[1],e[2]),tM.set(n[0],n[1],n[2],n[3]),s.length?Q0.set(l*s[0],l*s[1],l*s[2]):Q0.set(l*s,l*s,l*s)),this.M.toArray(a.o.instanceMatrix.array,a.n*16),a.t.array.set(r,a.n*4),a.n++,o&&Math.hypot(e[0]-this.fo.x,e[2]-this.fo.z)<this.span&&(this.M.toArray(a.s.instanceMatrix.array,a.sn*16),a.sn++)}end(){for(let t in this.B){let e=this.B[t];e.o.count=e.n,e.o.visible=e.n>0,e.s.count=e.sn,e.s.visible=e.sn>0,e.n&&(ro(e.o.instanceMatrix,e.n),ro(e.t,e.n)),e.sn&&ro(e.s.instanceMatrix,e.sn)}}},Q_=Qe(),tM=new Hn,Q0=Qe(),eM=[1,0,0,0],tm={morning:[[3.3,2.62,1.8],[.5,.58,.76],[.34,.29,.21],[.1,.25,.56],[.84,.75,.63],[.95,.55,.25],.62,[-.62,.52,.58]],noon:[[3.05,2.85,2.5],[.64,.78,1],[.42,.39,.32],[.08,.24,.62],[.58,.73,.88],[.25,.22,.18],.47,[-.38,.86,.34]],evening:[[3.5,2.2,1.18],[.44,.46,.6],[.3,.23,.16],[.12,.24,.5],[.96,.72,.5],[1.35,.7,.28],.66,[.74,.4,.54]]};function Df(i){let t=tm[i]||tm.morning;["uSun","uSky","uGnd","uZen","uHor","uGlow"].forEach((e,n)=>Oe[e].value.set(...t[n])),Oe.uExp.value=t[6],Oe.uSunD.value.set(...t[7]).normalize(),Oe.uSky.value.multiplyScalar(1.5),Oe.uGnd.value.multiplyScalar(1.5),xr=t[4]}var xr=[.84,.75,.63],Nf=i=>{let t=Math.min(1,Math.max(0,(i-45)/150)),e=t*t*(3-2*t)*.78;Oe.uHor.value.set(xr[0]+(.6-xr[0])*e,xr[1]+(.71-xr[1])*e,xr[2]+(.86-xr[2])*e)};function zf(i,t,e,n){let s=new ln(e,e,{type:n?ni:Wn,format:Ln,minFilter:Ge,magFilter:Ge,depthBuffer:!1}),r=new vn({uniforms:{uHM:{value:t},d:{value:Oe.uSunD.value}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 u;uniform sampler2D uHM;uniform vec3 d;void main(){float c=length(d.xz);vec2 s=d.xz/c;float k=d.y/c;float h=-50.;float t=1.5;for(int i=0;i<70;i++){float H=texture2D(uHM,u+s*t/1200.).g;h=max(h,H-t*k);t+=.8+t*.045;}gl_FragColor=vec4(h,0.,0.,1.);}",depthTest:!1,depthWrite:!1}),o=new Pe(new Es(2,2),r),a=new bi,l=new Ps;o.frustumCulled=!1,a.add(o),s.scissorTest=!0;let c=16;for(let h=0;h<c;h++)s.scissor.set(0,h*e/c,e,e/c),i.setRenderTarget(s),i.render(a,l);i.setRenderTarget(null),Oe.uSH.value&&Oe.uSH.value.dispose&&Oe.uSH.value.dispose(),Oe.uSH.value=s.texture,o.geometry.dispose(),r.dispose()}function Ff(i,t,e){let n=new ln(e,e,{depthBuffer:!1}),s=new vn({uniforms:{t:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",depthTest:!1,depthWrite:!1,blending:us}),r=new Pe(new Es(2,2),s),o=new bi,a=new Uint8Array(e*e*4),l=i.getRenderTarget();return r.frustumCulled=!1,o.add(r),i.setRenderTarget(n),i.render(o,new Ps),i.readRenderTargetPixels(n,0,0,e,e,a),i.setRenderTarget(l),n.dispose(),s.dispose(),r.geometry.dispose(),a}var ga=class{constructor(t,e,n){this.r=t,this.span=n;let s=new ci(e,e,Jn);s.compareFunction=Qr,s.minFilter=s.magFilter=Ge,this.rt=new ln(e,e,{depthTexture:s,depthBuffer:!0,minFilter:Ce,magFilter:Ce}),this.size=e,this.scene=new bi,this.cam=new Is(-n,n,n,-n,1,200),Oe.uDS.value=s}resize(t,e){if(this.span=e,t===this.size)return;let n=this.rt,s={depthTexture:null},r=new ci(t,t,Jn);r.compareFunction=Qr,r.minFilter=r.magFilter=Ge,this.rt=new ln(t,t,{depthTexture:r,depthBuffer:!0,minFilter:Ce,magFilter:Ce}),n.depthTexture&&n.depthTexture.dispose(),n.dispose(),this.size=t,Oe.uDS.value=r,Oe.uDK.value=0,this.ok=0}render(t){let e=this.cam,n=Oe.uSunD.value;e.position.copy(t).addScaledVector(n,90),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld();let s=2*this.span/this.size,r=e.matrixWorldInverse,o=Qe().applyMatrix4(r),a=o.x-Math.round(o.x/s)*s,l=o.y-Math.round(o.y/s)*s;e.left=-this.span+a,e.right=this.span+a,e.top=this.span+l,e.bottom=-this.span+l,e.updateProjectionMatrix(),Oe.uDM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(r);let c=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.r.clear(!0,!0,!1),this.r.render(this.scene,e),this.r.setRenderTarget(c),Oe.uDK.value=1,this.ok=1}};function Uf(i){let t=Nn("varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",`varying vec3 d; float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=vn2(p)*w;p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
 void main(){ vec3 v=normalize(d); vec3 c=skyb(v); float s=max(dot(v,uSunD),0.); c+=uSun*(smoothstep(.9994,.9998,s)*12.+pow(s,900.)*1.3); if(v.y>.012){ vec2 p=v.xz/(v.y+.10)*1.05+uTime*.003; float n=fb(p); float k=smoothstep(.48,.80,n)*smoothstep(.012,.2,v.y); float n2=fb(p+uSunD.xz*.14); vec3 cc=mix(uSky*.85+uHor*.35,uSun*.42+uSky*.6+uGlow*.5,clamp(.5+(n-n2)*3.5,0.,1.)); c=mix(c,cc,k*.86); } gl_FragColor=vec4(tone(c),1.); }`,{side:Tn,dw:!1}),e=new Pe(new Jo(1,24,14),t);return e.frustumCulled=!1,e.renderOrder=4,i.add(e),e}function kf(i){let t=[0,6,12,20,32,50,80,130,220,380,700,1400,3e3],e=40,n=[],s=[];for(let l of t)for(let c=0;c<e;c++){let h=c/e*6.28319;n.push(Math.cos(h)*l,0,Math.sin(h)*l)}for(let l=0;l<t.length-1;l++)for(let c=0;c<e;c++){let h=l*e+c,f=l*e+(c+1)%e;s.push(h,f,h+e,f,f+e,h+e)}let r=new wn;r.setAttribute("position",new Ee(n,3)),r.setIndex(s);let o=Nn("varying vec3 vP;void main(){vec3 p=position+vec3(uCam.x,0.,uCam.z);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",`varying vec3 vP; vec3 wn(vec2 p){float t=uTime;vec2 a=p*.55+vec2(t*.55,t*.32),b=p*1.35-vec2(t*.62,-t*.5);float e=.14;vec2 g=vec2(vn2(a+vec2(e,0.))-vn2(a-vec2(e,0.)),vn2(a+vec2(0.,e))-vn2(a-vec2(0.,e)))*.6+vec2(vn2(b+vec2(e,0.))-vn2(b-vec2(e,0.)),vn2(b+vec2(0.,e))-vn2(b-vec2(0.,e)))*.4;return vec3(-g.x,1.,-g.y);}
 void main(){ vec3 Vv=uCam-vP; float D=length(Vv); Vv/=D; vec3 N=wn(vP.xz); N.xz*=mix(1.,.25,smoothstep(20.,300.,D)); N=normalize(N); vec2 u=(vP.xz+600.)/1200.; float gd=-14.; if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.) gd=texture(uHM,u).r; float dep=max(-gd,0.); float fr=.02+.98*pow(1.-max(dot(N,Vv),0.),5.); vec3 r=reflect(-Vv,N); r.y=abs(r.y); vec3 dl=uSky*.6+uSun*.22*uSunD.y; vec3 w=mix(vec3(.05,.34,.36),vec3(.006,.07,.11),1.-exp(-dep*.25))*dl*1.3; vec3 c=w*(1.-fr)+skyb(r)*fr+uSun*pow(max(dot(r,uSunD),0.),240.)*2.4; float n=vn2(vP.xz*1.7+uTime*.25)*.6+vn2(vP.xz*4.3-uTime*.3)*.4; float ln=sin(dep*5.2-uTime*1.15+n*3.2)*.5+.5; float fo=smoothstep(1.25,.0,dep)*smoothstep(.45,.85,ln*.7+n*.55); fo=clamp(fo,0.,1.)*smoothstep(0.,.05,dep); c=mix(c,(uSky+uSun*.42)*.8,fo*.85); float al=clamp(max((1.-exp(-dep*.75))*.95+fr*.5,fo*.9),0.,1.); gl_FragColor=vec4(tone(fog(c,vP)),al); }`,{tr:1}),a=new Pe(r,o);return a.frustumCulled=!1,a.renderOrder=5,i.add(a),a}function Of(i){let t=new Yo(1,1,1,96,1,!0),e=Nn("uniform vec4 uZ;varying vec3 vP;varying vec2 v;void main(){v=uv;vP=vec3(position.x*uZ.z+uZ.x,position.y*260.+100.,position.z*uZ.z+uZ.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}","varying vec3 vP;varying vec2 v; void main(){ float D=length(uCam-vP); float a=atan(vP.x-uZn.x,vP.z-uZn.y)*uZn.z; float n=vn2(vec2(a*.10,vP.y*.06-uTime*.35)); float l=smoothstep(.02,.0,abs(fract(a*.05)-.5))*.35; float al=(.16+.20*n+l*.25)*smoothstep(1.5,9.,D)*smoothstep(230.,20.,vP.y); al+=smoothstep(3.,0.,abs(vP.y-texture(uHM,(vP.xz+600.)/1200.).r))*.35; gl_FragColor=vec4(mix(vec3(.16,.42,.95),vec3(.5,.8,1.),n*.6),clamp(al,0.,.75)); }",{tr:1,side:Je,u:{uZ:Oe.uZn}}),n=new Pe(t,e);return n.frustumCulled=!1,n.renderOrder=7,i.add(n),n}var xa=class{constructor(t,e=420){this.max=e,this.p=[];let n=new Vn;n.setAttribute("position",new Ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.a=new Gn(new Float32Array(e*4),4),this.b=new Gn(new Float32Array(e*4),4),this.c=new Gn(new Float32Array(e*4),4),[this.a,this.b,this.c].forEach(o=>o.setUsage(Ei)),n.setAttribute("A",this.a),n.setAttribute("C",this.b),n.setAttribute("E",this.c),n.instanceCount=0,this.g=n;let s=Nn("attribute vec4 A,C,E; varying vec2 v; varying vec4 vC; varying float vK,vS; varying vec3 vP; void main(){ v=position.xy; vC=C; vK=E.w; vS=fract(E.x*7.3+E.y); vec3 p; if(E.w>2.5&&E.w<3.5){ vec3 d=E.xyz; vec3 m_=A.xyz+d*(position.y*.5+.5); vec3 s=normalize(cross(d,uCam-m_)); p=m_+s*position.x*A.w; } else { float r=E.x; vec2 q=mat2(cos(r),-sin(r),sin(r),cos(r))*position.xy*A.w; vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); p=A.xyz+rt*q.x+u*q.y; } vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }","varying vec2 v; varying vec4 vC; varying float vK,vS; varying vec3 vP; void main(){ float r=length(v); float a; vec3 c=vC.rgb; if(vK>2.5&&vK<3.5){ a=(1.-abs(v.x))*smoothstep(-1.,1.,v.y); gl_FragColor=vec4(c,a*vC.a); return; } if(vK<.5){ float n=vn2(v*1.6+vS*40.)*.6+vn2(v*3.7+vS*90.)*.4; a=smoothstep(1.,.1,r+(n-.5)*.9); c*=uSky*.55+uSun*.30*(.6+.6*n); c=tone(fog(c,vP)); gl_FragColor=vec4(c,a*vC.a); return; } if(vK>3.5){} else if(vK<1.5){ a=pow(max(0.,1.-r),2.); float s=pow(max(0.,1.-abs(v.x*v.y)*14.),3.)*max(0.,1.-r); gl_FragColor=vec4(c*(a*1.6+s*.8),a+s*.6)*vC.a; return; } if(vK>3.5){ float w=.05+.13*vS,k=v.x+(vn2(vec2(v.y*2.2+vS*50.,vS*9.))-.5)*.30; a=smoothstep(0.,.05,w*(1.-.8*v.y*v.y)-abs(k))*smoothstep(1.,.92,abs(v.y)+vS*.35); c*=.62+.7*step(0.,k); } else a=smoothstep(1.,.6,r+(vn2(v*3.+vS*50.)-.5)*.8); gl_FragColor=vec4(tone(c*(uSky*.6+uSun*.35)),a*vC.a); }",{tr:1}),r=new Pe(n,s);r.frustumCulled=!1,r.renderOrder=9,t.add(r),this.o=r}add(t,e,n,s,r,o,a,l,c,h,f,u,m=0,g=0){this.p.length>=this.max&&this.p.shift(),this.p.push({k:t,x:e,y:n,z:s,vx:r,vy:o,vz:a,s0:l,s1:c,life:h,t:0,c:f,al:u,grav:m,drag:g,r:Math.random()*6.28,rv:(Math.random()-.5)*(t===4?30:1.2)})}trail(t,e,n,s,r,o){this.p.length>=this.max&&this.p.shift(),this.p.push({k:3,x:t[0],y:t[1],z:t[2],d:e,s0:n,s1:n,life:s,t:0,c:r,al:o,vx:0,vy:0,vz:0,grav:0,drag:0})}step(t,e){let n=this.p,s=0;for(let r of n){if(r.life<=.03){if(r.t)continue;r.t=1e-4,n[s++]=r;continue}if(r.t+=t,r.t>=r.life)continue;let o=Math.exp(-r.drag*t);r.vx*=o,r.vy=r.vy*o-r.grav*t,r.vz*=o,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,n[s++]=r}n.length=s,n.sort((r,o)=>(o.x-e.x)**2+(o.z-e.z)**2-((r.x-e.x)**2+(r.z-e.z)**2));for(let r=0;r<s;r++){let o=n[r],a=o.t/o.life,l=o.s0+(o.s1-o.s0)*Math.sqrt(a);this.a.array.set([o.x,o.y,o.z,l],r*4);let c=o.k===5?Math.min(1,Math.max(0,(Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z)-.45)/1.3)):1;this.b.array.set([o.c[0],o.c[1],o.c[2],o.al*c*(o.k===0?Math.min(1,a*8)*(1-a):1-a*a)],r*4),this.c.array.set(o.k===5?[o.vx*-.016,o.vy*-.016,o.vz*-.016,3]:o.k===3?[o.d[0],o.d[1],o.d[2],3]:[o.r+o.rv*o.t,0,0,o.k],r*4)}this.g.instanceCount=s,this.o.visible=s>0,s&&(ro(this.a,s),ro(this.b,s),ro(this.c,s))}};var nm=(i,t)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0},im=[3.2,4,5,3.6,2.5,3,3.5,2.4,1.5,2.2,2,1,2.2,3,1.4,2.4],hh=class{constructor(t,e,n,s){this.o=s;let r=this.q=s.q;this.W=t,this.scene=e,this.dyn=n,this.fr=new wi,this.mm=new pe,this.maps(),this.ground(),this.blocks(),this.plants(r)}opt(t){this.o=t,this.gmax=t.gm,this.gR=t.gR,this.gc=[1e9,1e9]}maps(){let t=this.W,e=1024,n=new Float32Array(e*e*2),s=1200/e,r=new Float32Array(e*e),o=new Float32Array(e*e);for(let y=0;y<e;y++)for(let p=0;p<e;p++){let d=t.terr((p+.5)*s-600,(y+.5)*s-600);o[y*e+p]=d,r[y*e+p]=d}let a=(y,p,d,x,_,M)=>{let w=Math.hypot(Math.max(Math.abs(p),Math.abs(x)),Math.max(Math.abs(d),Math.abs(_))),S=Math.max(0,Math.floor((y.x-w+600)/s)),v=Math.min(e-1,Math.ceil((y.x+w+600)/s)),b=Math.max(0,Math.floor((y.z-w+600)/s)),E=Math.min(e-1,Math.ceil((y.z+w+600)/s));for(let T=b;T<=E;T++)for(let A=S;A<=v;A++){let I=(A+.5)*s-600-y.x,P=(T+.5)*s-600-y.z,L=I*y.c-P*y.s,U=I*y.s+P*y.c;if(L>p-.35&&L<x+.35&&U>d-.35&&U<_+.35){let k=T*e+A;M>r[k]&&(r[k]=M)}}};for(let y of t.blocks)for(let p=0;p<y.B.length;p+=6){let d=y.B;if(d[p+4]<.7)continue;let x=d[p+3]-d[p],_=d[p+5]-d[p+2];Math.max(x,_)<.8||a(y,d[p],d[p+2],d[p+3],d[p+5],y.y+d[p+4])}let l=[[2,3.6],[.8,8],[2.9,8.6],[.9,1.3],[1.7,6.4]],c=new Uint8Array(e*e);for(let y of t.trees){let[p,d]=l[y.k],x=p*y.s,_=Math.floor((y.x-x+600)/s),M=Math.ceil((y.x+x+600)/s),w=Math.floor((y.z-x+600)/s),S=Math.ceil((y.z+x+600)/s);for(let v=w;v<=S;v++)for(let b=_;b<=M;b++){if(b<0||v<0||b>=e||v>=e)continue;let E=Math.hypot((b+.5)*s-600-y.x,(v+.5)*s-600-y.z)/x;if(E<1){let T=v*e+b,A=y.y+d*y.s*(1-E*E*.35);A>r[T]&&(r[T]=A),c[T]=1}}}for(let y=0;y<e*e;y++)n[y*2]=o[y],n[y*2+1]=r[y];this.top=r;let h=this.hm=new Si(n,e,e,Gi,En);h.minFilter=h.magFilter=Ge,h.needsUpdate=!0,Oe.uHM.value=h;let f=new Float32Array(e*e);for(let y=0;y<e*e;y++)f[y]=_n((r[y]-o[y])/2.6,0,1)*(c[y]?.75:1);for(let y=0;y<2;y++){let p=new Float32Array(e*e);for(let d=1;d<e-1;d++)for(let x=1;x<e-1;x++){let _=d*e+x;p[_]=(f[_]*2+f[_-1]+f[_+1]+f[_-e]+f[_+e])/6}f=p}let u=new Uint8Array(e*e*4),m=We.filter(y=>y.k==="town"||y.k==="fort"||y.k==="port"||y.k==="gas");for(let y=0;y<e;y++)for(let p=0;p<e;p++){let d=y*e+p,x=(p+.5)*s-600,_=(y+.5)*s-600,M=d*4;u[M]=255*(1-.52*Math.min(1,f[d]*1.25));let w=t.roadD(x,_),S=_n(1-(w+.4)/1.9,0,1),v=0;for(let b of m){let E=Math.hypot(b.x-x,b.z-_)/b.r;if(E<1.15){let T=Xn(x*.06+40,_*.06);b.k==="town"&&(v=Math.max(v,_n(1.35-w/5,0,1)*_n((1.1-E)*5,0,1),_n((.24-E)*14,0,1))),S=Math.max(S,_n((1.05-E)*2.5,0,b.k==="port"?1:b.k==="town"?.25+.75*_n(T*2.2-.55,0,1):.72))}}u[M+1]=255*S,u[M+2]=255*v,u[M+3]=255}for(let y of t.homes){let p=y.r+3,d=Math.floor((y.x-p+600)/s),x=Math.ceil((y.x+p+600)/s),_=Math.floor((y.z-p+600)/s),M=Math.ceil((y.z+p+600)/s),w=y.b;for(let S=_;S<=M;S++)for(let v=d;v<=x;v++){let b=(v+.5)*s-600-y.x,E=(S+.5)*s-600-y.z,T=b*w.c-E*w.s,A=b*w.s+E*w.c,I=Math.hypot(Math.max(0,Math.abs(T)-y.w/2),Math.max(0,Math.abs(A)-y.d/2)),P=(S*e+v)*4;u[P+1]=Math.max(u[P+1],215*_n(1.25-I/2.4,0,1))}}this.mapD=u;let g=new Si(u,e,e,Ln);g.minFilter=g.magFilter=Ge,g.needsUpdate=!0,Oe.uMap.value=g,this.mapS=e}ground(){let t=this.W,e=40,n=480/e;this.ch=[];let s=this.gm=Af();this.gix=[1,2,4,8].map(r=>{let o=[],a=e/r,l=(u,m)=>m*r*(e+1)+u*r;for(let u=0;u<a;u++)for(let m=0;m<a;m++)o.push(l(m,u),l(m,u+1),l(m+1,u),l(m+1,u),l(m,u+1),l(m+1,u+1));let c=(e+1)*(e+1),h=(u,m)=>c+u*(e+1)+m,f=[u=>u,u=>e*(e+1)+u,u=>u*(e+1),u=>u*(e+1)+e];for(let u=0;u<4;u++)for(let m=0;m<e;m+=r){let g=f[u](m),y=f[u](m+r),p=h(u,m),d=h(u,m+r);u===0||u===3?o.push(g,y,p,y,d,p):o.push(g,p,y,y,p,d)}return new Xe(new Uint16Array(o),1)});for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=(e+1)*(e+1)+4*(e+1),l=new Float32Array(a*3),c=new Int8Array(a*4),h=-99,f=99,u=0,m=(x,_,M)=>{let w=x*2.5-600,S=_*2.5-600,v=t.hAt(x,_);l[u*3]=w,l[u*3+1]=v-M,l[u*3+2]=S;let b=t.hAt(x-1,_)-t.hAt(x+1,_),E=t.hAt(x,_-1)-t.hAt(x,_+1),T=Math.hypot(b,2*2.5,E);c[u*4]=b/T*127,c[u*4+1]=2*2.5/T*127,c[u*4+2]=E/T*127,h=Math.max(h,v),f=Math.min(f,v),u++};for(let x=0;x<=e;x++)for(let _=0;_<=e;_++)m(o*e+_,r*e+x,0);for(let x=0;x<4;x++)for(let _=0;_<=e;_++)x<2?m(o*e+_,r*e+(x?e:0),3):m(o*e+(x===3?e:0),r*e+_,3);if(h<-2.5)continue;let g=new wn;g.setAttribute("position",new Xe(l,3)),g.setAttribute("normal",new Xe(c,4,!0)),g.setIndex(this.gix[0]);let y=(o+.5)*e*2.5-600,p=(r+.5)*e*2.5-600;g.boundingSphere=new Zn(Qe(y,(h+f)/2,p),Math.hypot(e*2.5*.71,(h-f)/2+3));let d=new Pe(g,s);d.renderOrder=3,this.scene.add(d),this.ch.push({o:d,cx:y,cz:p})}}blocks(){let t=new Map,e=60,n=this.W,s=ys(5);for(let a of n.blocks){if(!a.f.length)continue;let l=Math.floor((a.x+600)/e)*100+Math.floor((a.z+600)/e),c=t.get(l);c||t.set(l,c={g:[[],[],[]],b:[]}),c.b.push(a);for(let h of a.f)this.face(a,h,c.g)}let r=this.bm=Rf(),o=Pf();this.cells=[];for(let a of t.values()){let l={m:[],x:0,z:0,n:0},c=new Yn;for(let f=0;f<3;f++){let u=a.g[f],m=u.length/14;if(!m){l.m.push(null);continue}let g=m*4/4,y=new ArrayBuffer(g*32),p=new Float32Array(y),d=new Uint8Array(y),x=new Int8Array(y);for(let T=0;T<g;T++){let A=T*14,I=T*8,P=T*32;p[I]=u[A],p[I+1]=u[A+1],p[I+2]=u[A+2],p[I+3]=u[A+3],p[I+4]=u[A+4],x[P+20]=u[A+5]*127,x[P+21]=u[A+6]*127,x[P+22]=u[A+7]*127,d[P+24]=_n(u[A+8]*255,0,255),d[P+25]=_n(u[A+9]*255,0,255),d[P+26]=_n(u[A+10]*255,0,255),d[P+27]=_n(u[A+11]*255,0,255),d[P+28]=u[A+12],d[P+29]=u[A+13],c.expandByPoint(iM.set(u[A],u[A+1],u[A+2]))}let _=new Uint32Array(g/4*6);for(let T=0;T<g/4;T++)_.set([T*4,T*4+1,T*4+2,T*4,T*4+2,T*4+3],T*6);let M=new wn,w=new xn(p,8),S=new xn(d,32),v=new xn(x,32),b=hs;M.setAttribute("position",new b(w,3,0)),M.setAttribute("auv",new b(w,2,3)),M.setAttribute("na",new b(v,4,20)),M.setAttribute("col",new b(S,4,24)),M.setAttribute("lf",new b(S,4,28)),M.setIndex(new Xe(_,1));let E=new Pe(M,r);if(E.renderOrder=2,this.scene.add(E),l.m.push(E),f<2){let T=new Pe(M,o);this.dyn.add(T),(l.d||(l.d=[])).push(T)}}let h=c.getBoundingSphere(new Zn);for(let f of l.m)f&&(f.geometry.boundingSphere=h);l.x=h.center.x,l.z=h.center.z,l.r=h.radius,this.cells.push(l)}this.W.blocks.forEach(a=>{a.f=null})}hip(t,e,n){let[s,r,o,a,,l,,c,h]=e,[f,u]=h.hip,m=n[0],g=im[7],y=r+.13,p=y+u,d=s+f,x=a-f,_=(o+l)/2,M=(l-o)/2,w=Math.hypot(M,u),S=Math.hypot(f,u),v=(b,E,T,A=c,I=1)=>b.forEach((P,L)=>m.push(t.x+P[0]*t.c+P[2]*t.s,t.y+P[1],t.z-P[0]*t.s+P[2]*t.c,T[L][0]/g,T[L][1]/g,E[0]*t.c+E[2]*t.s,E[1],-E[0]*t.s+E[2]*t.c,A[0],A[1],A[2],I,7,0));v([[s,y,l],[a,y,l],[x,p,_],[d,p,_]],[0,M/w,u/w],[[s,0],[a,0],[x,w],[d,w]]),v([[a,y,o],[s,y,o],[d,p,_],[x,p,_]],[0,M/w,-u/w],[[-a,0],[-s,0],[-d,w],[-x,w]]),v([[a,y,l],[a,y,o],[x,p,_],[x,p,_]],[u/S,f/S,0],[[-l,0],[-o,0],[-_,S],[-_,S]]),v([[s,y,o],[s,y,l],[d,p,_],[d,p,_]],[-u/S,f/S,0],[[o,0],[l,0],[_,S],[_,S]]);for(let[b,E,T]of[[[s,l],[a,l],[0,0,1]],[[a,o],[s,o],[0,0,-1]],[[a,l],[a,o],[1,0,0]],[[s,o],[s,l],[-1,0,0]]]){let A=Math.hypot(E[0]-b[0],E[1]-b[1]);v([[b[0],r,b[1]],[E[0],r,E[1]],[E[0],y,E[1]],[b[0],y,b[1]]],T,[[0,.02],[A,.02],[A,.15],[0,.15]],[.86,.84,.82],.82)}for(let[b,E]of[[[d,p,_],[x,p,_]],[[s,y,o],[d,p,_]],[[s,y,l],[d,p,_]],[[a,y,o],[x,p,_]],[[a,y,l],[x,p,_]]]){let T=[E[0]-b[0],E[1]-b[1],E[2]-b[2]],A=Math.hypot(...T),I=Math.hypot(T[0],T[2])||1,P=T[2]/I*.13,L=-T[0]/I*.13,U=.085;for(let k of[1,-1]){let z=[b[0]+P*k,b[1]-.035,b[2]+L*k],G=[E[0]+P*k,E[1]-.035,E[2]+L*k],B=[b[0],b[1]+U,b[2]],q=[E[0],E[1]+U,E[2]],tt=[P*k*4.6,.78,L*k*4.6],it=[z,G,q,B],At=[[0,0],[0,A],[.12,A],[.12,0]];v(k<0?it:[it[1],it[0],it[3],it[2]],tt,k<0?At:[At[1],At[0],At[3],At[2]],[.9,.86,.84])}}}face(t,e,n){if(e[8].hip)return this.hip(t,e,n);let[s,r,o,a,l,c,h,f,u]=e,m=u.inn&&!u.d&&!u.slab&&r>2.8&&a-s>10,g=[a-s,l-r,c-o];for(let y=0;y<3;y++)for(let p of[-1,1]){let d=(y+1)%3,x=(y+2)%3;if(y===1&&p<0&&(r<.05||u.nc&&g[1]<.3))continue;let _=h,M=f,w=u.inn?1:0,S=u.far?2:u.d?1:0;if(u.ins!==void 0){let G=u.ax?0:2;if(y===G)(u.ins===0||p===u.ins)&&(_=u.li,M=u.ci,w=1,S=1);else if(u.ins===0)w=1,S=1;else if(y===1&&p>0&&l%3.27<.01)continue}u.slab&&(S=1,y===1&&p>0&&(_=u.li,u.li===6?(w=0,S=0,M=[.92,.9,.86]):M=[1,1,1])),m&&((y!==1||p>0)&&(w=0),S=w?1:0),u.inn&&!m&&!u.slab&&(S=1),u.far&&(w=0),_===4&&(M=[M[0]*.9,M[1]*.87,M[2]*.88]);let v=[0,0,0],b=[[0,0],[1,0],[1,1],[0,1]];p<0&&b.reverse();let E=[s,r,o],T=[a,l,c],A=im[_],I=[0,0,0];I[y]=p;let P=u.ax?0:2,L=u.ins!==void 0&&y===P?.004:0;if(u.ins!==void 0&&y===2-P){let G=p<0?u.eL:u.eR;if(G===null)continue;G&&(E[1]=G[0],T[1]=G[1])}let U=I[0]*t.c+I[2]*t.s,k=-I[0]*t.s+I[2]*t.c,z=n[S];for(let[G,B]of b){v[y]=p>0?T[y]:E[y],v[d]=G?T[d]+L:E[d]-L,v[x]=B?T[x]+L:E[x]-L;let q,tt;if(y===1?(q=v[0],tt=v[2]):y===0?(q=v[2],tt=v[1]):(q=v[0],tt=v[1]),_===8&&g[1]<.3&&g[0]>g[2]*1.5){let At=q;q=tt,tt=At}_===7&&(tt=v[y===1?2:1]*1);let it=w?.86:u.nc?1:.6+.4*_n(v[1]/1.7,0,1);y===1&&p<0&&(it*=w?.92:.6),y===1&&p>0&&!w&&(it=1),z.push(t.x+v[0]*t.c+v[2]*t.s,t.y+v[1],t.z-v[0]*t.s+v[2]*t.c,q/A,tt/A,U,I[1],k,M[0],M[1],M[2],it,_,w)}}}leafGeo(t){let e=[],n=[],s=[],r=[],o=[];t((c,h,f,u,m,g,y,p,d,x=1,_=1)=>{let M=e.length/3;for(let[w,S]of[[-1,0],[1,0],[1,1],[-1,1]]){e.push(c[0]+h[0]*w+f[0]*S,c[1]+h[1]*w+f[1]*S,c[2]+h[2]*w+f[2]*S);let v=typeof u=="function"?u(e.slice(-3)):u;n.push(v[0]*127,v[1]*127,v[2]*127,(S?d:p)*127),s.push(w>0?.98:.02,(m+(S?.006:.994))/6),r.push(Math.min(255,g[0]*127),Math.min(255,g[1]*127),Math.min(255,g[2]*127),(typeof y=="function"?y(e.slice(-3)):y)*255)}o.push(M,M+1,M+2,M,M+2,M+3)});let l=new Vn;return l.setAttribute("position",new Ee(e,3)),l.setAttribute("na",new Xe(new Int8Array(n),4)),l.setAttribute("auv",new Ee(s,2)),l.setAttribute("col",new Xe(new Uint8Array(r),4)),l.setIndex(o),l}trunk(t,e=7){let n=[],s=[],r=[],o=[];t.forEach(([a,l,c,h],f)=>{for(let u=0;u<e;u++){let m=u/e*6.283,g=h*(1+.18*Math.sin(u*2.7+f*1.7));n.push(a+Math.cos(m)*g,l,c+Math.sin(m)*g),s.push(Math.cos(m)*126,10,Math.sin(m)*126,0),r.push(112,96,78,2)}});for(let a=0;a<t.length-1;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e;o.push(c,c+e,h,h,c+e,h+e)}return{p:n,n:s,c:r,ix:o}}tgeo(t){let e=[],n=[],s=[],r=[];for(let a of t){let l=e.length/3;e.push(...a.p),n.push(...a.n),s.push(...a.c),r.push(...a.ix.map(c=>c+l))}let o=new Vn;return o.setAttribute("position",new Ee(e,3)),o.setAttribute("na",new Xe(new Int8Array(n),4,!0)),o.setAttribute("cc",new Xe(new Uint8Array(s),4)),o.setIndex(r),o}plants(t){let e=ys(9),n=(_,M,w,S,v,b,E,T=.5)=>{let A=e()*6.28,I=(e()-.5)*1.5,P=[Math.cos(A)*w,0,Math.sin(A)*w],L=[-Math.sin(A)*Math.sin(I)*w*2,Math.cos(I)*w*2,Math.cos(A)*Math.sin(I)*w*2];_([M[0]-L[0]/2,M[1]-L[1]/2,M[2]-L[2]/2],P,L,S,v,b,E,T,T)},s=(_,M=1)=>w=>{let S=[w[0]-_[0],(w[1]-_[1])/M,w[2]-_[2]],v=Math.hypot(...S)||1;return[S[0]/v,S[1]/v*.8+.2,S[2]/v]},r=(_,M,w,S,v,b,E,T)=>A=>{for(let I=0;I<_;I++){let P=I*2.399,L=1-(I+.5)/_*1.75,U=Math.sqrt(Math.max(0,1-L*L)),k=.74+e()*.26,z=[Math.cos(P)*U*M*k,S+L*M*w*k,Math.sin(P)*U*M*k];n(A,z,v*(.8+e()*.4),s([0,S,0],w),b,E.map(G=>G*(.85+e()*.3)),G=>_n(.42+.58*((G[1]-S)/(M*w)*.5+.5),.3,1),T)}},o=[.86,.78,.74],a=[.95,.92,.8],l=[1.25,1.02,.9],c=[[r(34,1.75,.74,2.75,.82,1,o,.5),r(9,1.7,.72,2.7,1.45,1,o,.4),[[[0,-.4,0,.34],[.08,.5,.05,.25],[-.05,1.2,.1,.2],[.1,2.4,0,.1]],[[-.02,.9,.05,.15],[-.5,1.7,.3,.1],[-.8,2.6,.5,.04]]]],[_=>{for(let M of[.3,1.35,2.4])_([0,.35,0],[Math.cos(M)*.62,0,Math.sin(M)*.62],[0,7.5,0],w=>{let S=Math.hypot(w[0],w[2])||1;return[w[0]/S,.3,w[2]/S]},3,a,.5,.1,.5);for(let M=0;M<34;M++){let w=.45+(M+e()*.9)/34*7.1,S=.72*Math.pow(Math.sin(Math.min(1,(1-M/34)*1.12+.02)*1.57),.8)*(w<1.4?.7:1),v=e()*6.283,b=.35+e()*.35;n(_,[Math.cos(v)*S*b,w,Math.sin(v)*S*b],.62*(S+.35),E=>{let T=Math.hypot(E[0],E[2])||1;return[E[0]/T*.95,.3,E[2]/T*.95]},3,a,E=>_n(.4+Math.hypot(E[0],E[2])*.8,0,1),.35)}},_=>{for(let M of[0,1.05,2.1])_([0,.3,0],[Math.cos(M)*.8,0,Math.sin(M)*.8],[0,7.7,0],w=>{let S=Math.hypot(w[0],w[2])||1;return[w[0]/S,.3,w[2]/S]},3,a,.8,.1,.5)},[[[0,-.4,0,.16],[0,1.6,0,.12]]]],[_=>{for(let M=0;M<40;M++){let w=M*2.399,S=Math.sqrt((M+.5)/40),v=2.75*S,b=7.2+(1-S*S)*1.5+(e()-.5)*.5;n(_,[Math.cos(w)*v,b,Math.sin(w)*v],.95,E=>{let T=[E[0]*.5,1.1+(E[1]-7.4)*.6,E[2]*.5],A=Math.hypot(...T);return T.map(I=>I/A)},3,l,E=>_n(.45+(E[1]-6.6)*.28,.3,1),.4)}},_=>{for(let M=0;M<9;M++){let w=M*2.4,S=Math.sqrt((M+.5)/9),v=2.4*S;n(_,[Math.cos(w)*v,7.5+(1-S)*1,Math.sin(w)*v],1.7,[0,1,0],3,l,.8,.3)}},[[[0,-.5,0,.27],[.1,2,.05,.2],[.02,4.4,-.08,.17],[.12,7.4,0,.1]],[[.03,4.8,0,.1],[.9,6.4,.5,.07],[1.7,7.5,.9,.03]],[[.03,5.4,0,.1],[-.8,6.7,-.5,.07],[-1.6,7.6,-.9,.03]]]],[r(12,.85,.75,.55,.62,1,[.9,.78,.66],.4),r(4,.7,.7,.55,1,1,[.9,.78,.66],.3),[]],[_=>{for(let M=0;M<15;M++){let w=M*2.399,S=M<5?.9:M<10?.3:-.35,v=2.3,b=[.35,5.9,0],E=[Math.cos(w),Math.sin(w)],T=b[1]+S*v*.5+.25,A=b[1]+S*v*.7-.5-(M>9?.5:0),I=b,P=[b[0]+E[0]*v*.55,T,E[1]*v*.55],L=[b[0]+E[0]*v,A,E[1]*v],U=[-E[1]*.62,0,E[0]*.62],k=(z,G,B)=>_(z,U,[G[0]-z[0],G[1]-z[1],G[2]-z[2]],[E[0]*.3,.9,E[1]*.3],0,[.9,.92,.75],.9,B?.7:.1,B?1:.7);_(I,U,[L[0]-I[0],T-I[1],L[2]-I[2]],[E[0]*.3,.9,E[1]*.3],0,[.9,.92,.75],.9,.1,1)}},_=>{for(let M=0;M<6;M++){let w=M*1.047;_([.35,5.8,0],[-Math.sin(w)*.9,0,Math.cos(w)*.9],[Math.cos(w)*2.3,.1,Math.sin(w)*2.3],[0,1,0],0,[.9,.92,.75],.9,.1,.5)}},[[[0,-.5,0,.24],[.12,1.5,0,.17],[.28,4,0,.15],[.35,6,0,.14]]]]],h=this.lm=ah(0),f=Cf(),u=lh(),m=ch(),g=(_,M,w)=>{let S=new Ts(_,M,w);return S.frustumCulled=!1,S.instanceMatrix.setUsage(Ei),S.count=0,S};this.TK=c.map(([_,M,w],S)=>{let b=this.leafGeo(_),E=this.leafGeo(M),T={near:g(b,h,220),far:g(E,h,420),sh:g(b,f,60)};if(this.scene.add(T.near,T.far),this.dyn.add(T.sh),w.length){let A=this.tgeo(w.map(I=>this.trunk(I)));A.setAttribute("iT",new Gn(new Float32Array(420*4).map((I,P)=>P%4?0:1),4)),T.tr=g(A,u,420),this.scene.add(T.tr),T.ts=g(A,m,60),this.dyn.add(T.ts)}return T.near.renderOrder=T.far.renderOrder=2.5,T});let y=new pe,p=this.W.trees;this.tm=p.map(_=>new pe().compose(Qe(_.x,_.y,_.z),new Hn().setFromEuler(new Mi((e()-.5)*.08,_.a,(e()-.5)*.08)),Qe(_.s,_.s*(.92+e()*.16),_.s))),this.RK=[0,1,2].map(_=>{let M=new Zo(1,3),w=M.attributes.position,S=new Map;for(let E=0;E<w.count;E++){let T=w.getX(E),A=w.getY(E),I=w.getZ(E),P=.8+.42*(Xn(T*1.5+_*9,I*1.5+A*1.3+4)-.3)+.16*(Xn(T*4+7,A*4+I*4+_)-.5),L=[T*P,A*P,I*P];for(let[U,k,z,G]of[[.7,.5,.5,.66],[-.8,.3,.5,.7],[.2,.9,-.3,.62],[-.1,.3,-.95,.7]]){let B=L[0]*U+L[1]*k+L[2]*z;B>G&&(L=[L[0]-U*(B-G)*.85,L[1]-k*(B-G)*.85,L[2]-z*(B-G)*.85])}w.setXYZ(E,...L)}M.computeVertexNormals();let v=M.attributes.normal;for(let E=0;E<w.count;E++){let T=[w.getX(E),w.getY(E),w.getZ(E)].map(I=>I.toFixed(3)).join(),A=S.get(T)||[0,0,0];A[0]+=v.getX(E),A[1]+=v.getY(E),A[2]+=v.getZ(E),S.set(T,A)}for(let E=0;E<w.count;E++){let T=S.get([w.getX(E),w.getY(E),w.getZ(E)].map(I=>I.toFixed(3)).join()),A=Math.hypot(...T);v.setXYZ(E,v.getX(E)*.3+T[0]/A*.7,v.getY(E)*.3+T[1]/A*.7,v.getZ(E)*.3+T[2]/A*.7)}M.deleteAttribute("uv");let b=new Vn;return b.setAttribute("position",w),b.setAttribute("normal",v),b});let d=If();this.rk=this.RK.map(_=>{let M=g(_,d,160),w=g(_,m,40);return M.renderOrder=2.2,this.scene.add(M),this.dyn.add(w),{o:M,s:w}}),this.rm=this.W.rocks.map(_=>new pe().compose(Qe(_.x,_.y,_.z),new Hn().setFromEuler(new Mi(0,_.a,0)),Qe(_.s,_.s*_.h,_.s)));let x=this.leafGeo(_=>{for(let M=0;M<2;M++){let w=M*1.57+.4;_([0,-.03,0],[Math.cos(w)*.42,0,Math.sin(w)*.42],[0,.62,0],[0,1,0],4,[.44,.49,.33],S=>S[1]>.2?1:.55,0,.55)}});this.gmax=this.o.gm,this.gr=g(x,ah(1),3600),this.gr.renderOrder=2.8,this.scene.add(this.gr),this.gR=this.o.gR,this.gc=[1e9,1e9]}grass(t,e){let n=this.o.gs,s=this.gR;if(Math.hypot(t-this.gc[0],e-this.gc[1])<3)return;this.gc=[t,e];let r=this.W,o=this.mm,a=this.gr.instanceMatrix.array,l=0,c=Math.floor((t-s-3)/n),h=Math.ceil((t+s+3)/n),f=Math.floor((e-s-3)/n),u=Math.ceil((e+s+3)/n),m=this.mapS,g=this.mapD;for(let y=f;y<=u&&l<this.gmax;y++)for(let p=c;p<=h&&l<this.gmax;p++){let d=Math.imul(p,374761393)+Math.imul(y,668265263)|0;d=Math.imul(d^d>>>13,1274126177),d^=d>>>16;let x=(d>>>3&1023)/1023,_=(d>>>13&1023)/1023,M=(d>>>21&1023)/1023,w=(p+x)*n,S=(y+_)*n,v=w-t,b=S-e;if(v*v+b*b>(s+3)*(s+3))continue;let E=Xn(w*.05+7,S*.05+3);if(M>.35+E*.9)continue;let T=(Math.floor((S+600)/1200*m)*m+Math.floor((w+600)/1200*m))*4;if(g[T+1]>60||g[T+2]>40)continue;let A=r.terr(w,S);if(A<2.2||r.slope(w,S)>.62)continue;let I=.55+M*.5+E*.45,P=x*6.28,L=Math.cos(P)*I,U=Math.sin(P)*I,k=l*16;a[k]=L,a[k+1]=0,a[k+2]=-U,a[k+3]=0,a[k+4]=0,a[k+5]=I*(.75+_*.5),a[k+6]=0,a[k+7]=0,a[k+8]=U,a[k+9]=0,a[k+10]=L,a[k+11]=0,a[k+12]=w,a[k+13]=A,a[k+14]=S,a[k+15]=1,l++}this.gr.count=l,nm(this.gr.instanceMatrix,l)}update(t,e,n,s,r){let o=t.position.x,a=t.position.z,l=1/n;this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let c=this.q===0;for(let x of this.ch){let _=Math.max(0,Math.hypot(x.cx-o,x.cz-a)-60)*l,M=_<(c?40:75)?0:_<190?1:_<380?2:3;x.l!==M&&(x.l=M,x.o.geometry.setIndex(this.gix[M]))}let h=this.o.cell;for(let x of this.cells){let _=Math.max(0,Math.hypot(x.x-o,x.z-a)-x.r)*l,M=_<h;x.m[1]&&(x.m[1].visible=M),x.m[2]&&(x.m[2].visible=!M);let w=r&&Math.hypot(x.x-e.x,x.z-e.z)<x.r+s;if(x.d)for(let S of x.d)S.visible=w}let f=this.W.trees,u=this._s||(this._s=new Zn(Qe(),5));for(let x of this.TK)x.a=x.b=x.c=x.t=x.u=0;let m=this.o.tree;for(let x=0;x<f.length;x++){let _=f[x],M=_.x-o,w=_.z-a,S=Math.sqrt(M*M+w*w)*l;if(_.k===3&&S>130)continue;let v=this.TK[_.k];u.center.set(_.x,_.y+4,_.z),r&&v.c<60&&(_.x-e.x)**2+(_.z-e.z)**2<(s+8)**2&&(this.tm[x].toArray(v.sh.instanceMatrix.array,v.c*16),v.c++,v.ts&&(this.tm[x].toArray(v.ts.instanceMatrix.array,v.u*16),v.u++)),this.fr.intersectsSphere(u)&&(S<m&&v.a<220?(this.tm[x].toArray(v.near.instanceMatrix.array,v.a*16),v.a++):v.b<420&&(this.tm[x].toArray(v.far.instanceMatrix.array,v.b*16),v.b++),v.tr&&S<160&&v.t<420&&(this.tm[x].toArray(v.tr.instanceMatrix.array,v.t*16),v.t++))}let g=(x,_)=>{x&&(x.count=_,x.visible=_>0,_&&nm(x.instanceMatrix,_))};for(let x of this.TK)g(x.near,x.a),g(x.far,x.b),g(x.tr,x.t),g(x.sh,x.c),g(x.ts,x.u);let y=this.W.rocks,p=[0,0,0],d=[0,0,0];for(let x=0;x<y.length;x++){let _=y[x];Math.hypot(_.x-o,_.z-a)*l>60+_.s*130||(r&&d[_.k]<40&&Math.hypot(_.x-e.x,_.z-e.z)<s+_.s&&this.rm[x].toArray(this.rk[_.k].s.instanceMatrix.array,d[_.k]++*16),u.center.set(_.x,_.y,_.z),p[_.k]<160&&this.fr.intersectsSphere(u)&&this.rm[x].toArray(this.rk[_.k].o.instanceMatrix.array,p[_.k]++*16))}this.rk.forEach((x,_)=>{g(x.o,p[_]),g(x.s,d[_])}),this.grass(e.x,e.z)}},iM=Qe();var Mn=i=>(Math.random()-.5)*i,sm=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],rm=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],ao=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),sM=oh.image.data,uh=(i,t)=>sM[(t&255)<<8|i&255]/255,om=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(uh(e,n)*(1-s)+uh(e+1,n)*s)*(1-r)+(uh(e,n+1)*(1-s)+uh(e+1,n+1)*s)*r};function Vf(i,t,e,n,s){let[r,o]=i.surf(e,n,s);return r!==100?[r===8||r===11?"w":r===9?"m":"c",o,1]:[Wf(i,t,e,n,o),o,0]}function Wf(i,t,e,n,s){if(s<-.03)return"a";let r=om(e*.09,n*.09);if(ao(2.3,1.2,s+(r-.5)*.9)>.5)return"s";let o=om(e*.31,n*.31),a=t.mapS,l=(Math.floor((n+600)/1200*a)*a+Math.floor((e+600)/1200*a))*4,c=t.mapD,h=(c[l+1]||0)/255,f=(c[l+2]||0)/255;if(ao(.35,.65,f+(o-.5)*.3)>.5)return"c";let u=i.slope(e,n);return 1-1/Math.sqrt(1+u*u)>.24?"c":Math.max(Math.min(1,Math.max(0,h*1.5-.25+(h>.02?(o-.5)*.7:0))),ao(.6,.74,r*.55+o*.45)*.75)>.42?"d":"g"}var _a=(i,t,e)=>{let s=i.terr(t-.3,e)-i.terr(t+.3,e),r=i.terr(t,e-.3)-i.terr(t,e+.3),o=Math.hypot(s,2*.3,r);return[s/o,2*.3/o,r/o]},qf=i=>{let t=new Vn;return t.setAttribute("position",new Ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t},va=(i,t,e=4)=>{let n=new Gn(new Float32Array(t*e),e);return n.setUsage(Ei),n},gh=(i,t,e)=>(t.frustumCulled=!1,t.renderOrder=e,i.add(t),t),cm=10,hm=0,um=1,fm=2,dm=3,pm=4,Ma=5,mm=6,gm=7,Xf=8,ba=9,rM=()=>Nn(`attribute vec4 A,B,C; varying vec2 v; varying vec3 vP; flat varying vec4 vC; flat varying vec3 vL; flat varying vec2 vS; varying float vA;
void main(){ v=position.xy; float ty=floor(C.x+.01),in_=step(.2,fract(C.x+.001)),age=uTime-C.y; vC=vec4(ty,age,C.z,fract(C.y*.731+A.x*.37)+.01); float al=C.w; if(C.z>0.) al*=1.-smoothstep(C.z*.6,C.z,age);
 vec2 s=vec2(A.w); if(ty==4.||ty==7.||ty==10.) s.x*=.40; if(ty==9.) s.x*=.42; if(ty==5.) s*=.20+.80*(1.-exp(-age*2.4));
 vec3 n=normalize(B.xyz),t=abs(n.y)>.8?normalize(vec3(1.,0.,0.)-n*n.x):normalize(cross(vec3(0.,1.,0.),n)),b=cross(t,n); float c=cos(B.w),k=sin(B.w); vec2 q=position.xy*s; q=vec2(q.x*c+q.y*k,q.y*c-q.x*k); vS=vec2(dot(uSunD,t*c-b*k),dot(uSunD,t*k+b*c));
 vec3 p=A.xyz+t*q.x+b*q.y,w=uCam-p; float D=length(w); p+=w/D*(.004+.0022*D); vP=p; float sv=in_>.5?0.:sunV(A.xyz,n); vL=mix(uGnd,uSky,n.y*.5+.5)*(in_>.5?.5:1.)+uSun*max(dot(n,uSunD),0.)*sv; vA=al; gl_Position=al<=.002?vec4(0.,0.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); }`,`varying vec2 v; varying vec3 vP; flat varying vec4 vC; flat varying vec3 vL; flat varying vec2 vS; varying float vA;
void main(){ float ty=vC.x,sd=vC.w*97.,r=length(v),a=0.; vec3 c=vec3(0.);
 if(ty>7.5&&ty<9.5){ a=exp(-r*r*2.8)*smoothstep(1.,.65,r); }
 else if(ty<.5){ float n=vn2(v*3.+sd)*.6+vn2(v*9.+sd*2.)*.4,q=r+(n-.5)*.42,k=smoothstep(.26,.15,q),h=smoothstep(.60,.48,q); c=mix(vec3(.10,.095,.09),vec3(.46,.43,.38)*(.55+.9*n)*(1.+.5*dot(v,vS)),h)*vL; c=mix(c,vec3(.010),k); a=max(max(k,h*.92),smoothstep(1.,.35,q)*.22); }
 else if(ty<1.5){ float n=vn2(vec2(v.x*11.+sd,v.y*1.6+sd)),q=length(v*vec2(1.3,.62))+(n-.5)*.55,k=smoothstep(.24,.13,r+(n-.5)*.1),h=smoothstep(.56,.43,q); c=mix(vec3(.52,.36,.20)*(.45+.95*n)*vL,vec3(.010),k); a=max(k,h*.92); }
 else if(ty<2.5){ float n=vn2(v*5.+sd),q=r+(n-.5)*.10,k=smoothstep(.28,.21,q),h=smoothstep(.50,.42,q),e=dot(normalize(v+1e-4),normalize(vS+1e-4))*smoothstep(.20,.34,q); c=mix(vec3(.05),vec3(.36,.37,.38)*(.8+.3*n)*(1.-.6*e),h)*vL; c=mix(c,vec3(.008),k); a=max(max(k,h),smoothstep(.95,.4,q)*.28); }
 else if(ty<3.5){ float n=vn2(v*2.5+sd)*.6+vn2(v*7.+sd)*.4,q=r+(n-.5)*.7; c=vec3(.085,.062,.040)*vL*(.6+.6*n); a=smoothstep(.85,.15,q)*.85; }
 else if(ty<4.5||ty>6.5){ float y=v.y,w=.50+.40*exp(-pow((y-.36)/.44,2.))+.16*exp(-pow((y+.70)/.26,2.)); w*=sqrt(max(0.,1.-pow(abs(y),6.))); float e=w-abs(v.x),i=smoothstep(0.,.12,e),lug=smoothstep(.25,.45,abs(fract(y*4.6+abs(v.x)*.8)-.5)*2.);
  if(ty>6.5){ c=vec3(.010,.011,.012); a=i*(.34+.26*lug); }
  else { float s=dot(normalize(v*vec2(.5,1.)+1e-4),normalize(vS+1e-4)),ed=(1.-smoothstep(.0,.34,e))*i,rim=smoothstep(-.24,-.05,e)*(1.-smoothstep(-.05,.05,e)); float dk=i*(.30+.26*lug)+ed*max(s,0.)*.45; float lt=ed*max(-s,0.)*.55+rim*.30*(.4+.6*max(s,0.)); vec3 lo=ty>9.?vec3(.215,.165,.100):vec3(.075,.054,.032); c=mix(lo,ty>9.?vec3(.86,.71,.48):vec3(.42,.32,.20),lt/max(lt+dk,.001))*vL; a=clamp((dk+lt)*(ty>9.?1.5:1.),0.,.92); } }
 else if(ty<5.5){ float k=clamp(vC.y/vC.z,0.,1.),w=.045+.07*k; a=(smoothstep(w,0.,abs(r-.86))*.95+smoothstep(w*1.3,0.,abs(r-.56))*.5)*(1.-k)*(1.-k); c=uSky*.95+uSun*.30; }
 else { float n=vn2(v*2.2+sd)*.55+vn2(v*6.+sd)*.45,q=r+(n-.5)*.8; a=smoothstep(.95,.08,q)*.9; c=vec3(.020,.017,.013)*(.6+n)*vL*.7; }
 gl_FragColor=vec4(tone(fog(c,vP)),a*vA); }`,{tr:1,po:-2,side:Je}),ya=class i{constructor(t,e,n=6){this.max=e,this.i=this.n=0,this.lo=1e9,this.hi=-1;let s=this.g=qf();this.at=["A","B","C"].map(r=>{let o=va(s,e);return s.setAttribute(r,o),o}),s.instanceCount=0,this.o=gh(t,new Pe(s,i.m||(i.m=rM())),n),this.o.visible=!1}set(t,e,n,s,r,o,a,l,c,h){let[f,u,m]=this.at,g=t*4;f.array[g]=n,f.array[g+1]=s,f.array[g+2]=r,f.array[g+3]=a,u.array[g]=o[0],u.array[g+1]=o[1],u.array[g+2]=o[2],u.array[g+3]=l,m.array[g]=e,m.array[g+1]=Oe.uTime.value,m.array[g+2]=c,m.array[g+3]=h,t<this.lo&&(this.lo=t),t>this.hi&&(this.hi=t)}add(t,e,n,s,r,o,a=0,l=0,c=1){this.set(this.i++%this.max,t,e,n,s,r,o,a,l,c),this.n=Math.min(this.max,this.i)}begin(){this.n=0}put(t,e,n,s,r,o,a,l){this.n<this.max&&l>.01&&this.set(this.n++,t,e,n,s,r,o,a,0,l)}end(){if(this.g.instanceCount=this.n,this.o.visible=this.n>0,!(this.hi<0)){for(let t of this.at)t.clearUpdateRanges(),t.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),t.needsUpdate=!0;this.lo=1e9,this.hi=-1}}clear(){this.i=this.n=0}},$e=[214,168,82],Us=[40,34,26],oM=(i,t=7)=>{let e=[],n=[];for(let l=0;l<i.length-1;l++){let[c,h,f,u]=i[l],[m,g]=i[l+1],y=Math.hypot(m-c,g-h)||1,p=(g-h)/y,d=-(m-c)/y,x=e.length;for(let _=0;_<=t;_++){let M=_/t*6.28319,w=Math.cos(M),S=Math.sin(M);if(e.push([w*c,S*c,h,w*p,S*p,d,f,u],[w*m,S*m,g,w*p,S*p,d,f,u]),_<t){let v=x+_*2;n.push(v,v+2,v+1,v+1,v+2,v+3)}}}let s=new ArrayBuffer(e.length*16),r=new Int16Array(s),o=new Int8Array(s),a=new Uint8Array(s);return e.forEach((l,c)=>{for(let h=0;h<3;h++)r[c*8+h]=Math.round(l[h]*2e5),o[c*16+8+h]=Math.round(l[3+h]*127),a[c*16+12+h]=l[6][h];a[c*16+15]=l[7]}),[s,e.length,new Uint16Array(n),1/2e5]},am={rifle:[[1e-4,-.0225,$e,9],[.0055,-.0225,$e,9],[.0055,-.021,$e,9],[.0046,-.0205,$e,9],[.0053,-.019,$e,9],[.005,.01,$e,9],[.0035,.0145,$e,9],[.0035,.0225,Us,1],[1e-4,.0205,Us,1]],long:[[1e-4,-.034,$e,9],[.0065,-.034,$e,9],[.0065,-.032,$e,9],[.0055,-.0315,$e,9],[.0062,-.03,$e,9],[.0058,.016,$e,9],[.0042,.022,$e,9],[.0042,.034,Us,1],[1e-4,.031,Us,1]],small:[[1e-4,-.0095,$e,9],[.0049,-.0095,$e,9],[.0049,-.008,$e,9],[.0042,-.0076,$e,9],[.0048,-.0066,$e,9],[.0047,.0095,Us,1],[1e-4,.008,Us,1]],shell:[[1e-4,-.034,$e,9],[.0112,-.034,$e,9],[.0112,-.031,$e,9],[.0101,-.031,$e,9],[.0101,-.016,[168,30,24],6],[.0099,.031,[150,26,22],6],[.007,.034,Us,1],[1e-4,.028,Us,1]]},Hf={ar:"rifle",ak:"rifle",dmr:"long",sniper:"long",smg:"small",pistol:"small",shotgun:"shell"},fh=class{constructor(t){this.P=t;for(let e in am)t.cust("cs_"+e,...oM(am[e]));this.a=[],this.wait=[],this.max=40}clear(){this.a.length=this.wait.length=0}shell(t,e,n,s,r){let o=n.q,a=e.mag[2]+(e.small?.05:.01),l=mt(n.p,kt(o,[-.026,e.muz[1]-.002,a])),c=kt(o,[-(1.9+Math.random()*1),1.5+Math.random()*.9,-.2+Mn(.7)]);this.add({n:"cs_"+Hf[t],x:l[0],y:l[1],z:l[2],v:[c[0]+s[0],c[1],c[2]+s[1]],q:Xt(o,rm(Mn(.4))),ax:Gf([Mn(1),1+Mn(.6),Mn(1)]),w:16+Math.random()*20,r:Hf[t]==="shell"?.011:.006,s:Hf[t]==="small"?1.45:1.25,i:r,life:14,k:0})}mag(t,e,n,s,r,o){let a=mt(n,kt(s,e.mag));this.add({n:t+"_mag",x:a[0],y:a[1],z:a[2],v:[r[0]+Mn(.3),-.3,r[1]+Mn(.3)],q:[...s],ax:Gf([Mn(1),Mn(.3),1]),w:4+Math.random()*3,r:.018,s:1,i:o,life:26,k:1,off:e.mag})}later(t,e){this.wait.push([t,e])}add(t){t.t=0,t.h=0,this.a.length>=this.max&&this.a.shift(),this.a.push(t)}step(t,e,n,s){for(let o=this.wait.length;o--;)if(e.t>=this.wait[o][0]){let a=this.wait.splice(o,1)[0][1];a()}let r=0;for(let o of this.a){if(o.t+=t,o.t>o.life)continue;if(this.a[r++]=o,!o.rest){let f=o.v;f[1]-=9.8*t;let u=o.x+f[0]*t,m=o.z+f[2]*t,g=Math.hypot(f[0],f[2]);if(g>.8&&!o.wall){let p=n.ray(o.x,o.y,o.z,f[0]/g,0,f[2]/g,g*t+.02,1);if(p.hit){let d=f[0]*p.n[0]+f[2]*p.n[2];f[0]=(f[0]-1.5*d*p.n[0])*.7,f[2]=(f[2]-1.5*d*p.n[2])*.7,o.wall=1,this.hit&&this.hit(o,"c",.5)}}o.x+=f[0]*t,o.z+=f[2]*t,o.y+=f[1]*t,o.q=Xt(zs(o.ax,o.w*t),o.q);let y=n.ground(o.x,o.z,o.y+.12,.12)+o.r;if(o.y<y&&f[1]<0){o.y=y;let p=this.kind(o.x,o.z,y),d=p==="g"||p==="s"||p==="a",x=-f[1];if(x>.5&&this.hit&&o.h<3&&this.hit(o,p,Math.min(1,x/3.4)*(o.h?.5:1)),o.h++,f[1]=x*(d?.12:o.k?.22:.4),f[0]*=d?.3:.6,f[2]*=d?.3:.6,o.w*=.55,o.ax=Gf([Mn(1),Mn(1),Mn(1)]),f[1]<.35||o.h>5){o.rest=1;let _=kt(o.q,o.k?[0,1,0]:[0,0,1]);o.q=o.k?Xt(sm(Math.atan2(_[0],_[2])),rm(1.5708)):sm(Math.atan2(_[0],_[2])),p==="a"&&(o.t=o.life)}}}let a=o.x-s.x,l=o.z-s.z;if(a*a+l*l>(o.k?900:260))continue;let c=o.off?aM([o.x,o.y,o.z],kt(o.q,o.off)):[o.x,o.y,o.z],h=o.s*Math.min(1,(o.life-o.t)*2);this.P.put(o.n,c,o.q,h,[1,o.i,0,0],o.k?1:0)}this.a.length=r}},Gf=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},aM=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],lm={value:new se(1,1)},dh=class{constructor(t,e=180){let n=this.g=qf(),s=va(n,e);for(let r=0;r<e*4;r++)s.array[r]=Math.random();for(let r=0;r<e;r++)s.array[r*4+3]=r%4===3?.9:.3;n.setAttribute("S",s),n.instanceCount=0,this.max=e,this.o=gh(t,new Pe(n,Nn(`uniform vec2 uMo; attribute vec4 S; varying vec2 v; varying vec4 vC; varying float vK;
void main(){ v=position.xy; float lf=step(.74,S.w),t=uTime; vK=lf; vec3 B=mix(vec3(7.,3.6,7.),vec3(17.,6.5,17.),lf); vec3 w=lf>.5?vec3(.9,-.62,.55)*t*(.7+.6*S.y)+vec3(sin(t*1.7+S.x*30.),0.,cos(t*1.4+S.z*30.))*.35:vec3(.20,-.02,.13)*t+vec3(sin(t*.5+S.x*40.),sin(t*.37+S.y*40.)*.6,cos(t*.43+S.z*40.))*.25;
 vec3 p=mod(S.xyz*B+w-uCam,B)-B*.5+uCam; vec3 d=p-uCam; float D=length(d); d/=D; float f=smoothstep(.45,1.1,D)*(1.-smoothstep(B.x*.36,B.x*.5,D)); vec2 u=(p.xz+600.)/1200.; float gh=textureLod(uHM,u,0.).r,sv=smoothstep(-.4,.4,p.y-textureLod(uSH,u,0.).r); if(p.y<gh+.03) f=0.;
 vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 if(lf>.5){ float s=.016+.016*S.x,a=t*(1.4+2.2*S.z)+S.x*20.,b=t*(1.1+1.3*S.y)+S.z*17.; vec3 X=vec3(cos(a),sin(a)*.5,sin(a)*.8),Y=normalize(cross(X,vec3(sin(b),cos(b),.3))); p+=(X*position.x+Y*position.y)*s; vec3 c=mix(vec3(.20,.22,.07),vec3(.42,.27,.09),fract(S.x*7.)); vC=vec4(c*(uSky*.8+uSun*(.25+.55*sv)),f*uMo.y); }
 else { float s=max(.0022+.0026*S.x,D*.0021); p+=(rt*position.x+up*position.y)*s; vC=vec4(uSun*.55+uSky*.3,f*sv*uMo.x*(.10+.85*pow(max(dot(d,uSunD),0.),4.))); }
 gl_Position=vC.a<.004?vec4(0.,0.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); }`,"varying vec2 v; varying vec4 vC; varying float vK; void main(){ float a; vec3 c=vC.rgb; if(vK>.5){ float w=.46*(1.-v.y*v.y); a=smoothstep(0.,.12,w-abs(v.x)); c*=.8+.5*smoothstep(.10,.0,abs(v.x)); } else a=smoothstep(1.,.15,length(v)); gl_FragColor=vec4(tone(c),a*vC.a); }",{tr:1,side:Je,u:{uMo:lm}})),8.5)}set(t,e,n){this.g.instanceCount=Math.min(this.max,t),this.o.visible=t>0&&e+n>.01,lm.value.set(e,n)}},ph=class{constructor(t,e=40){this.max=e;let n=[0,.42,1],s=new Vn,r=[],o=[],a=(p,d,x)=>(r.push(p,d,x),r.length/3-1);for(let p of[-1,1]){let d=a(.03*p,.02,.16),x=a(.03*p,.02,-.1),_=a(.42*p,.03,.22),M=a(.42*p,.03,-.02),w=a(p,0,.02),S=a(.95*p,0,-.07);o.push(d,_,x,x,_,M,_,w,M,M,w,S)}let l=a(0,0,.46),c=a(0,.07,.05),h=a(0,-.08,.1),f=a(.075,0,.1),u=a(-.075,0,.1),m=a(0,.02,-.26),g=a(.11,.01,-.44),y=a(-.11,.01,-.44);o.push(l,f,c,l,c,u,l,h,f,l,u,h,m,c,f,m,u,c,m,f,h,m,h,u,m,g,y),s.setAttribute("position",new Ee(r,3)),s.setIndex(o),this.A=va(s,e),this.B=va(s,e),s.setAttribute("A",this.A),s.setAttribute("B",this.B),s.instanceCount=0,this.g=s,this.f=[],this.t=0,this.cd=0,this.o=gh(t,new Pe(s,Nn("attribute vec4 A,B; varying vec3 vP,vC; void main(){ vec3 p=position; float s=abs(B.w),k=step(B.w,0.),a1=sin(B.y)*B.z,a2=sin(B.y-.95)*B.z*.8-.10,x=abs(p.x),sg=sign(p.x); if(x>.3){ vec2 h=vec2(cos(a1),sin(a1)); vec2 q=h*min(x,.42)+max(x-.42,0.)*vec2(cos(a1+a2),sin(a1+a2)); p.x=sg*q.x; p.y+=q.y; } float tip=smoothstep(.55,.95,x),bl=step(p.y,-.01); vC=mix(mix(vec3(.62,.64,.67),vec3(.93),step(x,.09)),vec3(.05),tip); vC=mix(vC,mix(vec3(.050,.042,.036),vec3(.20,.17,.13),bl),k); p*=s; float c=cos(B.x),n=sin(B.x); p=vec3(p.x*c-p.y*n,p.x*n+p.y*c,p.z); c=cos(A.w); n=sin(A.w); p=vec3(p.x*c+p.z*n,p.y,p.z*c-p.x*n)+A.xyz; vP=p; vC*=uSky*.7+uSun*(.30+.35*max(cos(a1)*uSunD.y,0.)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }","varying vec3 vP,vC; void main(){ gl_FragColor=vec4(tone(fog(vC,vP)),1.); }",{side:Je})),1),this.gull=[]}world(t,e){this.gull=[];let n=(c,h,f,u,m,g,y)=>{for(let p=0;p<f;p++)this.gull.push({x:c,z:h,h:u+p*1.7+Mn(5),r:m*(.55+Math.random()*.75),a:Math.random()*6.28,w:y*(.8+Math.random()*.4)*(g?p%2?1:-1:1),p:Math.random()*9,i:p,k:g,s:g?.19:.62+Mn(.1)})},s=c=>e.find(h=>h.k===c),r=s("port"),o=s("sea"),a=s("town"),l=s("village");n(r.x+40,r.z+40,7,17,42,0,.2),n(o.x*1.18,o.z*1.18,6,15,36,0,-.22),n(a.x,a.z,6,t.terr(a.x,a.z)+19,30,1,.52),n(l.x,l.z,4,t.terr(l.x,l.z)+15,24,1,-.5)}burst(t,e,n,s,r,o=7){this.cd=22;for(let a=0;a<o;a++){let l=Math.atan2(t-s,n-r)+Mn(1.9),c=4.5+Math.random()*3;this.f.push({x:t+Mn(2.4),y:e+Mn(1.6),z:n+Mn(2.4),vx:Math.sin(l)*c,vy:2.6+Math.random()*1.8,vz:Math.cos(l)*c,t:-Math.random()*.35,p:Math.random()*6,s:.15+Math.random()*.05})}}clear(){this.f.length=0,this.cd=0}step(t,e,n){this.t+=t,this.cd-=t;let s=0,r=this.A.array,o=this.B.array,a=(l,c,h,f,u,m,g,y)=>{s>=this.max||(r.set([l,c,h,f],s*4),o.set([u,m,g,y],s*4),s++)};if(e){let l=this.t;for(let h of this.gull){let f=h.x-n.x,u=h.z-n.z;if(f*f+u*u>14e4)continue;h.a+=h.w*t;let m=h.k?ao(.35,.6,Math.sin(l*.9+h.i*2.3)*.5+.5):ao(.58,.8,Math.sin(l*.34+h.i*1.9)*.5+.5);h.p+=t*(h.k?17:6.5)*(.35+m*.65);let g=Math.sin(l*(h.k?1.3:.31)+h.i*1.7),y=h.r*(1+.22*g),p=Math.sign(h.w);a(h.x+Math.cos(h.a)*y,h.h+(h.k?3:2.4)*Math.sin(l*.23+h.i)+(h.k?2*g:0),h.z-Math.sin(h.a)*y,-h.a+(p>0?Math.PI:0)+Math.PI*0+(p>0,0),p*(h.k?.6:.34),h.p,.08+.55*m,h.k?-h.s:h.s)}let c=0;for(let h of this.f){if(h.t+=t,h.t>9||(this.f[c++]=h,h.t<0))continue;let f=Math.min(1,h.t);h.vy+=(1.1+Math.sin(h.t*2.2+h.p)*1.2-h.vy)*t*.8,h.vx*=1+t*.06,h.vz*=1+t*.06;let u=Math.sin(h.t*1.7+h.p)*.7*t,m=Math.cos(u),g=Math.sin(u),y=h.vx*m+h.vz*g;h.vz=h.vz*m-h.vx*g,h.vx=y,h.x+=h.vx*t*f,h.y+=h.vy*t,h.z+=h.vz*t*f,h.p+=t*(h.t<1.2?46:30),a(h.x,h.y,h.z,Math.atan2(h.vx,h.vz),Math.sin(h.t*1.7+h.p*.02)*.4,h.p,.95,-h.s*Math.min(1,9-h.t))}this.f.length=c}if(this.g.instanceCount=s,this.o.visible=s>0,s)for(let l of[this.A,this.B])l.clearUpdateRanges(),l.addUpdateRange(0,s*4),l.needsUpdate=!0}},mh=class{constructor(t){this.k=0,this.u={uSp:{value:new Me}};let e=qf(),n=va(e,4,2);n.array.set([0,1,1.42,.17,1.75,.3,.45,.09]),e.setAttribute("G",n),e.instanceCount=4;let s=Nn("uniform vec4 uSp; attribute vec2 G; varying vec2 v; varying float vG; void main(){ v=position.xy; vG=G.x; vec2 c=mix(uSp.xy,-uSp.xy,G.x*.5); float s=G.y*(G.x<.01?1.15:1.); gl_Position=vec4(c+position.xy*vec2(s/uSp.w,s),0.,1.); }","uniform vec4 uSp; varying vec2 v; varying float vG; void main(){ float r=length(v),a; vec3 c; if(vG<.01){ float an=atan(v.y,v.x); a=pow(max(0.,1.-r),3.2)*.55+pow(max(0.,1.-r),9.)*.5+smoothstep(.02,.0,abs(v.y))*pow(max(0.,1.-abs(v.x)),3.)*.16; a*=1.+.10*sin(an*9.)*smoothstep(.05,.3,r); c=mix(vec3(1.,.90,.70),vec3(1.,.72,.42),r); } else { a=(smoothstep(1.,.86,r)*.045+smoothstep(.14,.0,abs(r-.88))*.05); c=vG>1.6?vec3(.45,.75,1.):vec3(1.,.8,.5); } gl_FragColor=vec4(c*a*uSp.z,1.); }",{tr:1,u:this.u,bl:Qo});s.depthTest=!1,this.o=gh(t,new Pe(e,s),12),this.o.visible=!1,this.p=Qe()}step(t,e,n,s,r,o){let a=Oe.uSunD.value,l=this.p.copy(e.position).addScaledVector(a,1e3).project(e),c=r&&l.z<1&&Math.abs(l.x)<1.25&&Math.abs(l.y)<1.3;if(c&&s%3===0){let f=e.position;this.v=n.ray(f.x,f.y,f.z,a.x,a.y,a.z,170).hit?0:1}let h=c&&this.v?1-.75*ao(.85,1.3,Math.max(Math.abs(l.x),Math.abs(l.y))):0;this.k+=(h-this.k)*(1-Math.exp(-t*9)),this.o.visible=this.k>.015,c?this.u.uSp.value.set(l.x,l.y,this.k,o):this.u.uSp.value.z=this.k}};var{V:Zi,U:Be}=Bf,Yi=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],lo=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],ks=i=>[0,0,Math.sin(i/2),Math.cos(i/2)],Yf=i=>fetch(i).then(t=>{if(!t.ok)throw Error(i);return t.json()}),xm=i=>fetch(i).then(t=>{if(!t.ok)throw Error(i);return t.arrayBuffer()});var Zf=[null,[.13,.125,.085],[.085,.095,.06],[.045,.048,.05]],vm=[null,[.17,.13,.08],[.09,.095,.06]],ym=2.04,Os=[0,1,0],co=()=>Math.random()*6.28,cM={ar:.07,ak:.08,smg:.05,dmr:.14,sniper:.5,shotgun:.42,pistol:.08},xh=class{constructor(t,e,n,s=1){Vd(this,"gnd",(t,e,n)=>this.W.ground(t,e,n));let r=this.q=e.q;this.o=e,this.fov0=62,this.ver=n||"",Ef(r);let o=this.r=new Jc({canvas:t,antialias:!!s,powerPreference:"high-performance"});o.outputColorSpace=lr,o.autoClear=!1,this.cam=new Bn(62,1,.06,2600),this.scale=1,this.fl=0,this.shk=0,this.cd=2.4,this.ch=1.5,this.fr=0,this.fru=new wi,this.m4=new pe,this.dec=[],this.span=e.span}opt(t){this.o=t,this.span=t.span,this.sh&&(this.sh.resize(t.sm,t.span),t.noSh&&(Be.uDK.value=0),this.crowd.hi=t.hi,this.crowd.low=t.low,this.fx.max=Math.min(t.fx,this.fx.cap),this.bits.max=t.bt),this.sc&&this.sc.opt(t)}grade(t,e){Be.uGr.value.set(...t),Be.uBr.value=this.br=e}async load(t){let e=0,n=9,s=w=>w.then(S=>(t(++e/n),S)),r=this.ver,o="assets/",a=w=>new Promise((S,v)=>{let b=new Image;b.onload=()=>S(b),b.onerror=v,b.src=w}),l=this.crowdLoad=null,[c,h,f,u,m,g,y]=await Promise.all([s(Yf(o+"anim.json"+r)),s(xm(o+"anim.bin"+r)),s(Yf(o+"ch/people.json"+r)),s(Yf(o+"props.json"+r)),s(xm(o+"props.bin"+r)),s(a(o+"tex.webp"+r)),s(a(o+"leaf.webp"+r))]);J0(c,h),$0(f),this.pp=f,this.I=u.i,this.pj=u,this.pb=m;let p=document.createElement("canvas"),d=this.q?512:256;p.width=d,p.height=d*16;let x=p.getContext("2d",{willReadFrequently:!0});x.drawImage(g,0,0,d,d*16);let _=new cr(new Uint8Array(x.getImageData(0,0,d,d*16).data.buffer),d,d,16);_.wrapS=_.wrapT=ws,_.generateMipmaps=!0,_.minFilter=ds,_.magFilter=Ge,_.anisotropy=this.q?4:2,_.needsUpdate=!0,Be.uTex.value=_;let M=new Sn(y);M.flipY=!1,M.premultiplyAlpha=!1,M.anisotropy=2,M.needsUpdate=!0,Be.uLf.value=M,this.sh=new ga(this.r,this.o.sm,this.span),this.scene=new bi,this.crowd=new ma(this.scene,this.sh.scene,150),this.crowd.hi=this.o.hi,this.crowd.low=this.o.low,await s(this.crowd.load(o,Object.keys(f.p),r,this.o.small?"_s":"")),this.props=new oo(u,m,this.scene,this.sh.scene),this.gearProps(),this.sky=Uf(this.scene),this.sea=kf(this.scene),this.zw=Of(this.scene),this.fx=new xa(this.scene,700),this.fx.cap=700,this.fx.max=this.o.fx,this.tiny(),t(1)}gearProps(){let t=this.crowd.bin.g_m,e=512,n=Ff(this.r,this.crowd.tx.g,e);for(let[s,[r,o,a,l]]of Object.entries(pa.m)){let c=new Int16Array(t,r,o*12),h=new Int8Array(t,r,o*24),f=new Uint8Array(t,r,o*24),u=new Uint16Array(t,r,o*12),m=[1e9,1e9,1e9],g=[-1e9,-1e9,-1e9];for(let S=0;S<o;S++)for(let v=0;v<3;v++){let b=c[S*12+v];m[v]=Math.min(m[v],b),g[v]=Math.max(g[v],b)}let y=m.map((S,v)=>(S+g[v])/2),p=+s[4],d=s[0]==="p"?vm[p]:Zf[p],x=new ArrayBuffer(o*16),_=new Int16Array(x),M=new Int8Array(x),w=new Uint8Array(x);for(let S=0;S<o;S++){for(let T=0;T<3;T++)_[S*8+T]=c[S*12+T]-(T===1&&s[0]!=="v"?m[1]:y[T]),M[S*16+8+T]=h[S*24+8+T];let v=(Math.min(e-1,u[S*12+7]/65535*e|0)*e+Math.min(e-1,u[S*12+6]/65535*e|0))*4,b=f[S*24+7]/255,E=n[v+3]/255;for(let T=0;T<3;T++){let A=n[v+T]/255;w[S*16+12+T]=Kt(A*Math.sqrt((E+(1-E)*d[T]*4.2)*(.4+.6*b))*255,0,255)}w[S*16+15]=5}this.props.cust(s,x,o,new Uint16Array(t,a,l),1/16e3)}}tiny(){let t=this.scene;this.marks=new ya(t,this.q?260:150),this.blobs=new ya(t,150,5.9),this.bits=new fh(this.props),this.bits.max=this.o.bt,this.bits.hit=(e,n,s)=>this.onBit&&this.onBit(e,n,s),this.bits.kind=(e,n,s)=>Vf(this.W,this.sc,e,n,s)[0],this.motes=new dh(t),this.birds=new ph(t),this.glare=new mh(t),this.ex=1,this.dp=this.dv=this.ci=0}wipe(){this.marks.clear(),this.bits.clear(),this.birds.clear(),this.fx.p.length=0,this.dp=this.dv=0,this.ex=1}floor(t,e,n){return Vf(this.W,this.sc,t,e,n)}foot(t,e,n){let s=this.W,r=n.j(e?7:3),o=n.j(e?8:4),a=Math.atan2(o[0]-r[0],o[2]-r[2]),l=r[0]+Math.sin(a)*.07,c=r[2]+Math.cos(a)*.07,[h,f,u]=this.floor(l,c,t.ry_+.05),m=this.fx,g=this.marks,y=u?Os:_a(s,l,c),p=t._in?.5:0,d=Math.hypot(t.vx,t.vz),x=d>5?1:d>3?.55:.15,_=M=>(Math.random()-.5)*M;if(h==="a"){g.add(Ma,l,.015,c,Os,.62+x*.4,co(),1.5,.55+x*.3);for(let M=0;M<2+x*5;M++)m.add(2,l+_(.2),.05,c+_(.2),t.vx*.3+_(1.3),.8+Math.random()*1.8*(x+.4),t.vz*.3+_(1.3),.011,.017,.5,[.85,.95,1.05],.75,9,.5);x>.5&&m.add(0,l,.1,c,t.vx*.2,.5,t.vz*.2,.06,.3,.35,[1.2,1.3,1.4],.28,1,2),t.wet=Math.max(t.wet||0,.3)}else if(h==="s"||h==="d"){if(g.add((h==="s"?cm:pm)+p,l,f+.004,c,y,.155,a,h==="s"?80:50,h==="s"?.95:.75),x>.3)for(let M=0;M<(h==="s"?3:2);M++)m.add(0,l+_(.14),f+.04,c+_(.14),_(.7)-t.vx*.05,.3+Math.random()*.35,_(.7)-t.vz*.05,.05,.24+x*.18,.8,h==="s"?[.78,.66,.46]:[.56,.46,.33],.12+x*.2,-.05,2.4)}else if(h==="g"){if(x>.8&&Math.random()<.5)for(let M=0;M<2;M++)m.add(4,l+_(.1),f+.06,c+_(.1),_(1)-t.vx*.12,1.1+Math.random(),_(1)-t.vz*.12,.013,.013,.6,[.22,.27,.09],.95,7,1)}else t.wet>.2&&g.add(gm+p,l,f+.004,c,y,.155,a,8+10*t.wet,Math.min(.9,t.wet*1.2))}blob(t,e,n,s){let r=this.W,o=this.blobs,a=t.rd||t.down||t.stance===2,l=e.j(0),c=a?l[0]:t.rx,h=a?l[2]:t.rz,f=a?l[1]:t.ry_,u=r.ground(c,h,f+.2),m=Math.max(0,f-u-(a?.2:0));if(u<-.04||m>2.6)return;let g=Math.abs(u-r.terr(c,h))<.06?_a(r,c,h):Os,y=Math.max(0,1-m/1.7),p=s?.5:0,d=this.o.noSh||n>this.span*.85;if(a){let x=e.j(20),_=e.j(3);o.put(ba+p,(x[0]+_[0])/2,u+.012,(x[2]+_[2])/2,g,1.05,Math.atan2(x[0]-_[0],x[2]-_[2]),.62*y)}else if(o.put(Xf+p,c,u+.012,h,g,.46,0,(d?.42:.32)*y),n<16)for(let x=0;x<2;x++){let _=e.j(x?7:3),M=e.j(x?8:4),w=1-(_[1]-u-.09)/.2;w>.05&&o.put(ba+p,(_[0]+M[0])/2,u+.014,(_[2]+M[2])/2,g,.23,Math.atan2(M[0]-_[0],M[2]-_[2]),.62*Math.min(1,w)*y)}if(d&&!s&&n<170){let x=Be.uSunD.value;if((t._sn===void 0||(this.fr+t.id)%14===0)&&(t._sn=!r.ray(t.rx,t.ry_+1.1,t.rz,x.x,x.y,x.z,60).hit),t._sn){let _=Math.hypot(x.x,x.z),M=a?.4:Math.min(3,(t.stance?1.15:1.75)*_/x.y)/2;o.put(ba,c-x.x/_*M,u+.014,h-x.z/_*M,g,M+.32,Math.atan2(x.x,x.z),.55*y)}}}hitWall(t,e,n,s){let r=this.fx,o=this.W,a=d=>(Math.random()-.5)*d,l=1+s*.012,c=n===11,h=n===9?"m":n===8||c?"w":n===100?Wf(o,this.sc,t[0],t[2],t[1]):"c",f=s<60&&o.roof(t[0]+e[0]*.3,t[2]+e[2]*.3,t[1])<t[1]+7?.5:0,u=this.q?1:.6,m=(d,x,_)=>[e[0]*d+a(_),e[1]*d+x+a(_*.6),e[2]*d+a(_)],g=(d,x,_)=>s<70&&this.marks.add(d+f,t[0]+e[0]*.004,t[1]+e[1]*.004,t[2]+e[2]*.004,e,x,co(),n===100?40:0,_),y=(d,x,_,M,w=1.6)=>{let S=m(w,.4,.5);r.add(0,t[0]+e[0]*.05,t[1]+e[1]*.05,t[2]+e[2]*.05,...S,.05*l,_*l,M,d,x,0,3)},p=(d,x,_,M,w,S,v,b=9,E=.6)=>{for(let T=0;T<_*u;T++)r.add(d,t[0],t[1],t[2],...m(M*(.6+Math.random()*.8),w,S),v*l,v*l,E*(.6+Math.random()*.7),x,1,b,.4)};if(h==="m")g(fm,.036,1),p(5,[3.4,2.1,.8],9,4.2,1.2,6.5,.0045,9,.34),r.add(1,t[0],t[1],t[2],0,0,0,.1*l,.16*l,.05,[2.6,1.8,.9],1),y([.55,.55,.56],.35,.22,.5,1);else if(h==="w"){if(g(um,c?.044:.04,1),p(4,c?[.34,.25,.16]:[.62,.44,.25],7,2,.9,2.6,.02,9,.7),y([.52,.4,.27],.5,.26,.5,1.3),c&&Math.random()<.8)for(let d=0;d<4*u;d++)r.add(4,t[0]+a(2.6),t[1]+2+Math.random()*1.6,t[2]+a(2.6),a(.5),-.2,a(.5),.022,.022,3.2,[.24,.3,.1],1,.9,1.1)}else if(h==="c")g(hm,.05+Math.random()*.018,1),y([.78,.73,.64],.75,.44,.75),y([.84,.8,.72],.5,.16,.28,4.2),p(4,[.6,.56,.49],5,2.4,1,2.6,.015,9.5,.65),Math.random()<.3&&p(5,[3,2,1],3,4,1,5,.004,9,.2);else if(h==="a")this.plop(t[0],t[2],1);else{let d=h==="s",x=h==="d",_=d?[.8,.68,.47]:x?[.52,.42,.3]:[.4,.33,.23];g(dm,d?.07:.085,d?.5:.9),y(_,.75,d?.5:.42,.7),y(_,.6,.18,.35,3.4),p(2,d?[.62,.52,.35]:[.13,.095,.06],6,.6,2.5,1.7,d?.012:.02,9,.7),h==="g"&&p(4,[.22,.28,.09],3,.6,2.2,1.6,.014,7,.7)}return h}plop(t,e,n){let s=this.fx,r=o=>(Math.random()-.5)*o;this.marks.add(Ma,t,.015,e,Os,1.05*n,co(),1.7,.9),this.marks.add(Ma,t,.017,e,Os,.55*n,co(),1.1,.8);for(let o=0;o<9;o++)s.add(2,t+r(.12),.05,e+r(.12),r(1.1),1.6+Math.random()*3.2,r(1.1),.013*n,.022*n,.75,[.85,.95,1.05],.8,9,.3);for(let o=0;o<3;o++)s.add(0,t,.1,e,r(.5),1.6+Math.random()*1.6,r(.5),.06,.28*n,.5,[1.2,1.3,1.4],.5,6,1)}scare(t,e){let n=this.cam.position,s=this.dir||[0,0,1],r=null,o=0;for(let l of this.W.trees){if(l.k===3)continue;let c=Math.hypot(l.x-t,l.z-e);if(c>50||c<5)continue;let h=l.x-n.x,f=l.z-n.z,u=Math.hypot(h,f);if(u>95||u<9)continue;let m=(h*s[0]+f*s[2])/u+Math.random()*.4-u*.006;m>.45&&m>o&&(o=m,r=l)}if(!r){this.birds.cd=1.5;return}let a=r.y+[2.6,6,7,0,5.4][r.k]*r.s;this.birds.burst(r.x,a,r.z,t,e,5+(Math.random()*5|0)),this.onFly&&this.onFly(r.x,r.z)}setWorld(t,e){Df(e),!(this.W===t&&this.time===e)&&(this.time=e,this.W!==t&&(this.W=t,this.sc=new hh(t,this.scene,this.sh.scene,this.o),this.birds.world(t,We)),zf(this.r,this.sc.hm,this.q?2048:1024,1))}size(t,e,n){this.w=t,this.h=e,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*n*this.scale),Math.round(e*n*this.scale),!1),this.cam.aspect=t/e,Be.uRes.value.set(t*n*this.scale,e*n*this.scale)}info(t){if(t._i&&t._s===t.sc)return t._i;let e=this.I[t.k];if(t._s=t.sc,t.sc&&e.rail){let n=this.I[t.sc].h;return t._i={...e,sight:[e.rail[0],e.rail[1]+n,e.rail[2]],eye:t.sc==="rds"?.27:.15,n:5}}return t._i={...e,eye:e.small?.37:e.eye,n:5}}gunProps(t,e,n,s,r,o,a,l){let c=this.props,h=this.pj.m,f=l?"~":"";if(c.put(t+f,e,n,1,o,a),h[t+"_bolt"]){let m=r?Lt[t].bolt?(r.bz||0)*(t==="shotgun"?.095:.085):r.b*.035:0;c.put(t+"_bolt"+f,m?mt(e,kt(n,[0,0,-m])):e,n,1,o,a)}h[t+"_mag"]&&!(r&&r.nomag)&&c.put(t+"_mag"+f,e,n,1,o,a);let u=this.I[t];s&&!l&&(s.sc&&u.rail&&c.put(s.sc,mt(e,kt(n,u.rail)),n,1,o,0),s.supp&&c.put("supp",mt(e,kt(n,u.muz)),n,1,o,0))}actor(t,e,n,s,r,o){let a=e.rig;if(a||(a=e.rig=new nh(e.tag,e.id*.37%1),e.rdt=0),e.rd)e.rd.step(n,this.W),e.rd.pose();else{e.rdt+=n;let p=e.mode==="dive"||e.mode==="chute",d=p?o>300?12:o>130?6:o>50?3:1:o>70*this.zm?3:o>30*this.zm?2:1;if((this.fr+e.id)%d===0||e===s){let x=t.gun(e),_=x&&this.info(x),M=e.clip,w=Kn(e.ads),S=!e.alive,v=e._s||(e._s={});v.x=e.rx,v.y=e.ry_+1.2*(e.swk=(e.swk||0)+((e.swim?1:0)-(e.swk||0))*(1-Math.exp(-n*6))),v.z=e.rz,v.yaw=e.yaw,v.pitch=e.pitch,v.vx=e.vx,v.vz=e.vz,v.stance=e.down?2:e.swim?0:e.stance;let b=x&&!e.swim&&!e.down&&!M&&e.mode==="ground";if(v.gun=b?_:null,v.aim=e.aim,v.ads=w,v.sprint=e.sprint,v.air=e.air||e.mode==="dive"||e.mode==="chute",v.fall=e.mode==="dive"?"dive":e.mode==="chute"?"chute":null,v.act=e.act||(e.pick&&t.t-e.pick.t0<.5&&!e.aim?{n:"pick",t:t.t-e.pick.t0,d:.5,p:e.pick.p}:null),e.act&&e.act.n==="revive"){let A=e.act.b;e.act.p=A&&A.rx!==void 0?[A.rx,A.ry_+.2,A.rz]:null}if(v.peek=e.pk||0,v.dv=e.mode==="dive"?Kt(-e.pitch/.9,0,1):0,M?(v.clip="vault",v.clipT=M.t/M.d*cn.vault.dur,v.vp=M.vp):e.swim?(v.clip="swim",v.clipT=void 0):v.clip=null,v.wall=0,b&&!e.aim&&(e===s||o<14)){let A=Math.sin(e.yaw),I=Math.cos(e.yaw);v.wall=this.W.ray(e.rx,e.ry_+1.15,e.rz,A,0,I,.75,1).hit}a.update(v,Math.min(.05,e.rdt),this.gnd,o<45?1:0),e.land&&(a.land+=e.land*.35,e.land=0),e.rdt=0,e.rigT=t.t,e._ux=e.rx,e._uy=e.ry_,e._uz=e.rz,e.own&&a.gun.on&&e.aim&&a.aw>.6?e.mz=mt(a.gun.p,kt(a.gun.q,_.muz)):e.mz=null,e.hand=a.j(19),a.magd&&(a.magd=0,o<24&&x&&this.pj.m[x.k+"_mag"]&&this.bits.mag(x.k,_,a.mag.p,a.mag.q,[e.vx,e.vz],e._in||0));for(let A=0;A<2;A++){let I=a.lf[A];I.hit&&(I.hit=0,o<24*this.zm&&e.mode==="ground"&&!e.swim&&this.foot(e,A,a))}let E=e.swim||e.mode==="ground"&&e.ry_<-.35?1:0;if(e.wet=E?Math.min(1,(e.wet||0)+n*2):Math.max(0,(e.wet||0)-n/42),o<30&&(e.swim&&(e.rgt=(e.rgt||0)-n)<0&&(e.rgt=Math.hypot(e.vx,e.vz)>.6?.42:1.1,this.marks.add(Ma,e.rx,.015,e.rz,Os,1.15,co(),1.9,.6)),e.wet>.3&&!E&&o<13&&Math.random()<n*9*e.wet)){let A=a.j([0,16,19,11,2,6][Math.random()*6|0]);this.fx.add(2,A[0]+(Math.random()-.5)*.15,A[1],A[2]+(Math.random()-.5)*.15,e.vx*.5,-.3,e.vz*.5,.0065,.006,.6,[.8,.9,1],.7,9)}let T=a.ph*2|0;T!==e._ph&&Math.hypot(e.vx,e.vz)>1&&!e.air&&e.mode==="ground"&&!e.swim&&this.onStep&&this.onStep(e,o),e._ph=T}}if(!r)return;let l=e.mode==="dive"||e.mode==="chute";e.mode==="ground"&&!e.swim&&o<170&&this.blob(e,a,o,e._in);let c=e.rd||e===s||e._ux===void 0?null:[e.rx-e._ux,e.ry_-e._uy,e.rz-e._uz],h=c?p=>mt(p,c):p=>p,f=e._in=(this.fr+e.id)%12&&e._in!==void 0?e._in:this.W.roof(e.x,e.z,e.y+1.8)<e.y+7?1:0,u=e===s&&this.fp,m=[1,f,0,0],g=e.vest,y=e.helm;if(!(e===s&&this.scoped)){this.crowd.put({rig:a,of:c,tag:e.tag,wet:e.wet,in:f,t1:e.t1,t2:e.t2,g:g||y||e.pack||l?{v:g?g.l:0,h:y?y.l:0,p:e.pack||(l?1:0),vc:Zf[g?g.l:1],hc:Zf[y?y.l:1],pc:l&&!e.pack?[.05,.055,.05]:vm[Math.max(1,e.pack)]}:null,fp:u,top:e===s||o<5&&this.q,zoom:1/this.zm},this.cam.position,this.fo,this.span);let p=t.gun(e),d=a.gun,x=o<this.span,_=o>(this.q?14:7)*this.zm;if(d.on&&p&&!e.rd&&e.alive&&(this.gunProps(p.k,h(d.p),d.q,p,d,m,x,_),a.mag.on&&this.pj.m[p.k+"_mag"]&&this.props.put(p.k+"_mag",h(a.mag.p),a.mag.q,1,m,0),e.heat>.3&&o<18&&t.t-(e.shV||0)>.09&&(e.smk=(e.smk||0)-this.dt)<0)){e.smk=.04;let M=mt(h(d.p),kt(d.q,this.I[p.k].muz)),w=S=>(Math.random()-.5)*S;this.fx.add(0,M[0],M[1],M[2],e.vx*.2+w(.08),.4,e.vz*.2+w(.08),.01,.11,1.25,[.86,.87,.9],Math.min(.34,(e.heat-.28)*.5),-.06,.6)}if(e.act&&a.item&&!e.rd&&o<90&&(/^(frag|smoke|bandage|aid|medkit|drink)$/.test(e.act.k)&&this.props.put(e.act.k,h(a.item.p),a.item.q,1,m,0),a.wrap&&this.props.put("bandage",h(a.wrap.p),a.wrap.q,a.wrap.s,m,0)),o<60*this.zm&&e.alive&&!e.rd)for(let M=0;M<2;M++){let w=e.guns[M];if(!w||M===e.cur&&d.on)continue;let S=[...a.w(11)],v=e.pack?-.34:g?-.205:-.155,b=Xt(S,ks(M?.5:-.5),lo(-1.5708),ks(1.5708));this.gunProps(w.k,mt(h(a.j(11)),kt(S,[M?-.07:.07,.02,v-M*.05])),b,w,null,m,0,o>9*this.zm)}}if(e.landT&&t.t-e.landT<2.6&&e.mode==="ground"&&o<160&&this.fallen(t,e),e.mode==="chute"){let p=t.t-(e.cht||0),d=Kn(p/.55)*.94+.06,x=p<.35?.1:p<1.5?.1+.9*Kn((p-.35)/.95)+Math.sin((p-.35)*9)*.05*(1.5-p):1,_=e.rig&&e.rig.bnk||0,M=Math.sin(t.t*1.3+e.id)*.025,w=Xt(Yi(e.yaw),Xt(ks(-_*.9-M),lo(.03+Math.sin(t.t*.9+e.id*2)*.02))),S=kt(w,[0,2.02*d,0]);this.props.put(o>70?"chutel":"chute",[e.rx-S[0],e.ry_+ym-S[1],e.rz-S[2]],w,[x,d,.35+.65*x],[1,0,e.bot?e.id%6:0,0],0)}}fallen(t,e){let n=t.t-e.landT;if(!(e.cht&&n<2.6&&e.cht<e.landT))return;n<.2&&(e.x0=e.rx,e.z0=e.rz);let s=Kn((n-.08)/1.5),r=Math.sin(n*11)*.05*(1-s),o=Xt(Yi(e.landY??(e.landY=e.yaw)),lo(-1.15*s)),a=this.W.ground(e.x0??(e.x0=e.rx),e.z0??(e.z0=e.rz),e.ry_+.5);e.y0??(e.y0=e.ry_),n>.9&&(e.ln=1);let l=1-.55*Kn((n-1.6)/1);this.props.put("chute",[e.x0,Math.max(a-1.3,e.y0+ym-2.02-s*1.5),e.z0],o,[(1+r)*(1-.35*s),Math.max(.1,1-.84*s)*l,1-.2*s],[1,0,e.bot?e.id%6:0,0],0)}plane(t,e,n,s,r){let o=Xt(Yi(s),ks(r)),a=[t,e,n],l=this._pt=(this._pt||0)+1,c=Be.uTime.value;this.props.put("plane",a,o,1,[1,0,0,0],0);for(let[f,u,m]of[[5,1.82,1],[9.6,2,.7],[-5,1.82,2.1],[-9.6,2,1.7]])this.props.put("blade",mt(a,kt(o,[f,u,5.4])),Xt(o,ks(c*33*(1+m*.02)+m)),1,[1,0,0,0],0);let h=(f,u,m)=>{let g=mt(a,kt(o,f));this.fx.add(1,g[0],g[1],g[2],0,0,0,m,m,.02,u,1)};h([17.3,2.6,1.6],[2.4,.25,.15],.8),h([-17.3,2.6,1.6],[.2,2.2,.5],.8),c%1.3<.09&&h([0,8.4,-13.8],[3,3,3.2],1.9)}items(t,e){let n=this.props,s=this.o.item,r=this.cam.position,o=this.dir;for(let a of t.near(e.x,e.y,e.z,s,null,1))this.item(a,r,o)}item(t,e,n){let s=n,r=t.x-e.x,o=t.z-e.z,a=t.y-e.y,l=Math.hypot(r,o);if(r*s[0]+a*s[1]+o*s[2]<-1.5)return;let c=t.k,h=[.95,t.inn??(t.inn=this.W.roof(t.x,t.z,t.y+.3)<t.y+7?1:0),0,l<7?.5:0],f=this.props;if(l<13&&(t.nn??(t.nn=t.inn||Math.abs(this.W.terr(t.x,t.z)-t.y)>.2?Os:_a(this.W,t.x,t.z)),this.blobs.put((Lt[c]?ba:Xf)+(t.inn?.5:0),t.x,t.y+.008,t.z,t.nn,Lt[c]?.46:c==="vest"||c==="pack"?.34:.17,t.a||0,.55*Math.min(1,(13-l)*.4))),Lt[c]){this.gunProps(c,[t.x,t.y+.045,t.z],Xt(Yi(t.a),ks(1.5708)),t.g,null,h,0,l>6);return}let u=c==="vest"||c==="helm"?c+t.l:c==="pack"?"pack"+t.l:c==="ext"?"ar_mag":c,m=c==="vest"?lo(-1.53):c==="pack"?lo(-.1):c==="ext"||c==="supp"?ks(1.57):null;f.put(u,[t.x,t.y+(c==="vest"?.075:c==="helm"?-.062:c==="ext"||c==="supp"?.03:c==="rds"||c==="scope4"?.01:0),t.z],m?Xt(Yi(t.a),m):Yi(t.a),c==="vest"?[1.04,1,.46]:1,h,0)}event(t,[e,n,s,r,o],a){let l=this.fx,c=this.cam.position,h=u=>(Math.random()-.5)*u,f=u=>Math.hypot(u[0]-c.x,u[2]-c.z);if(e==="shot"){n.rig&&n.rig.shot({sniper:2.1,shotgun:2,dmr:1.4,ak:1.05,pistol:1.3,smg:.7}[s]||.9);let u=t.gun(n),m=u&&u.supp,g=r,y=f(g);if(n.heat=Math.min(1.3,(n.heat||0)+(cM[s]||.07)),n.shV=t.t,y<220&&!(n===a&&this.scoped)){if(!m){let d=.16+y*.004,x=.75+Math.random()*.5;if(l.add(1,g[0]+o[0]*.06,g[1]+o[1]*.06,g[2]+o[2]*.06,0,0,0,d*x,d*.6,.045,[3.2,2,.8],1),l.add(1,g[0]+o[0]*.2,g[1]+o[1]*.2,g[2]+o[2]*.2,0,0,0,d*.55*x,d*.4,.035,[3.4,2.3,1],1),y<40&&(this.fl=1,Be.uFl.value.set(g[0]+o[0]*.3,g[1]+.1,g[2]+o[2]*.3,1),this.q))for(let _=0;_<3;_++)l.add(5,g[0],g[1],g[2],o[0]*9+h(5),o[1]*9+h(5),o[2]*9+h(5),.004,.003,.09,[3,1.7,.6],1,4)}if(y<50&&(l.add(0,g[0]+o[0]*.15,g[1]+o[1]*.15,g[2]+o[2]*.15,o[0]*1.4,.35,o[2]*1.4,.04,.28,.5,[.8,.8,.8],.28,0,3),Lt[s].bolt&&!m))for(let d=0;d<3;d++)l.add(0,g[0]+o[0]*.3,g[1]+o[1]*.3,g[2]+o[2]*.3,o[0]*3.5+h(1.4),.3+h(.6),o[2]*3.5+h(1.4),.07,.55,.9,[.82,.82,.84],.34,0,3.4)}let p=n.rig&&n.rig.gun;if(p&&p.on&&y<19){let d=()=>n.rig&&n.rig.gun.on&&this.bits.shell(s,this.I[s],n.rig.gun,[n.vx,n.vz],n._in||0);Lt[s].bolt?this.bits.later(t.t+(s==="sniper"?.44:.3),d):d()}if(Lt[s].bolt&&y<60&&!m&&n.stance===2&&this.floor(g[0],g[2],n.y+.1)[0]!=="c")for(let d=0;d<5;d++)l.add(0,g[0]+h(.3),n.y+.06,g[2]+h(.3),o[0]*1.5+h(2.2),.5,o[2]*1.5+h(2.2),.1,.6,1.1,[.62,.53,.38],.3,0,2.6);!m&&this.birds.cd<0&&y<130&&this.scare(n.x,n.z),n===a&&(this.shk=Math.min(1,this.shk+({sniper:.9,shotgun:.9,dmr:.45,ak:.26}[s]||.16)))}else if(e==="impact"){let u=f(n);if(u<130)return this.hitWall(n,s,r,u)}else if(e==="flesh"){let u=1+f(s)*.008;for(let m=0;m<5;m++)l.add(2,s[0],s[1],s[2],r[0]*1.8+h(1.6),.4+h(1.4),r[2]*1.8+h(1.6),.022*u,.06*u,.34,[.3,.012,.01],.85,6,2);l.add(0,s[0],s[1],s[2],r[0]*.8,.1,r[2]*.8,.05*u,.22*u,.3,[.34,.03,.02],.5,1,3),n.rig&&!n.rd&&n.rig.hit(r[0],r[2])}else if(e==="pick")s&&s.x!==void 0&&!n.sprint&&Math.hypot(n.vx,n.vz)<4.5&&(n.pick={t0:t.t,p:[s.x,s.y,s.z]});else if(e==="splash")f(n)<120&&this.plop(n[0],n[2],s||1);else if(e==="boom"){this.fl=2.4,Be.uFl.value.set(n[0],n[1]+1,n[2],9),this.shk=Math.min(2.2,this.shk+14/(4+f(n))),l.add(1,n[0],n[1]+.6,n[2],0,0,0,1.6,4.6,.14,[4,2.4,1],1);for(let y=0;y<14;y++)l.add(0,n[0]+h(1),n[1]+.5,n[2]+h(1),h(9),2+Math.random()*5,h(9),.6,2.6,1.6+Math.random(),y<5?[.55,.36,.2]:[.22,.2,.18],.8,.6,2.4);for(let y=0;y<16;y++)l.add(5,n[0],n[1]+.3,n[2],h(26),Math.random()*14,h(26),.018,.008,.6,[3,1.5,.4],1,12);let[u,m,g]=this.floor(n[0],n[2],n[1]+.3);if(u==="a")this.plop(n[0],n[2],3);else if(Math.abs(m-n[1])<1){this.marks.add(mm,n[0],m+.01,n[2],g?Os:_a(this.W,n[0],n[2]),1.8,co(),90,.95);for(let y=0;y<12;y++){let p=Math.random()*6.28,d=2+Math.random()*5;l.add(2,n[0],m+.2,n[2],Math.sin(p)*d,4+Math.random()*6,Math.cos(p)*d,.03,.035,1.3,u==="g"||u==="d"?[.13,.095,.06]:[.5,.46,.4],1,10)}for(let y=0;y<10;y++){let p=y/10*6.28;l.add(0,n[0]+Math.sin(p),m+.15,n[2]+Math.cos(p),Math.sin(p)*6,.3,Math.cos(p)*6,.3,1.5,.9,[.6,.5,.38],.4,0,3.4)}}this.scare(n[0],n[2])}else if(e==="land"){if(n.rx===void 0)return;let u=this.floor(n.x,n.z,n.y+.1)[0];if(n===a&&(this.dv-=Math.min(2,s*.17)),f([n.x,0,n.z])>40)return;if(u==="a"){this.plop(n.x,n.z,1.3);return}if(s>2.4&&u!=="c"&&u!=="w"&&u!=="m")for(let m=0;m<6;m++)l.add(0,n.x+h(.4),n.y+.05,n.z+h(.4),h(2.4),.4,h(2.4),.1,.5,.7,u==="s"?[.78,.66,.46]:[.58,.49,.36],.3,0,3)}else if(e==="kill"){if(n.rig&&n.mode==="ground"&&!n.swim){let u=o&&o.dir,m=s&&r!=="zone"?r==="sniper"||r==="shotgun"?6.5:r==="frag"?8:3.6:0;n.rig.gun.on=0,n.rd=new ih(n.rig,[n.vx,0,n.vz],u?[u[0]*m,(u[1]||0)*m*.5+(r==="frag"?4:.4),u[2]*m]:[0,0,0],u&&o.part===0?n.rig.j(21):n.rig.j(11))}n.dieT=t.t}}camera(t,e,n,s){let r=this.W,o=this.cam,a=this.scoped;this.dd=e.alive?0:Math.min(1,(this.dd||0)+n*1.1);let l=Kn(this.dd),c=s.yaw,h=s.pitch+(-.52-s.pitch)*l,f=Math.sin(c),u=Math.cos(c),m=Math.cos(h),g=Math.sin(h),y=[f*m,g,u*m],p=[u,0,-f];this.dir=y;let d,x=s.fov||this.fov0;if(s.cam){let A=s.cam;o.position.set(...A.p),o.up.set(0,1,0),o.lookAt(...A.l);let I=Zi().setFromMatrixColumn(o.matrixWorld.compose(o.position,o.quaternion,o.scale),0);return o.position.addScaledVector(I,A.sh),o.fov=x,o.updateProjectionMatrix(),o.updateMatrixWorld(),Be.uCam.value.copy(o.position),this.fov=void 0,this.dir=Zi().subVectors(Zi(...A.l),Zi(...A.p)).normalize().toArray(),A.p}let _=e.rx,M=e.ry_,w=e.rz,S=A=>1-Math.exp(-n*A);if(this.fp=0,this.scoped=0,this.zm=1,e.mode==="plane"){let A=t.plane;d=[A.x-y[0]*34,A.y+7-y[1]*34,A.z-y[2]*34],x=66}else{let A=e.mode==="dive"||e.mode==="chute",I=e.down||e.stance===2,P=e.alive?A?e.mode==="chute"?2.2:.6:e.swim?2.15:I?.55:e.stance===1?1.12:1.52:.35,L=e.alive?A?e.mode==="chute"?9.4:4.4:I?2.3:2.25:2.3+2.4*l;this.ch+=(P-this.ch)*S(9),this.cy=this.cy===void 0||Math.abs(this.cy-M)>1.2?M:this.cy+(M-this.cy)*S(16);let U=e.aim&&!e.ads?.3:0,k=e.sprint?.25:0,z=(A?0:.5*(1-l))*(s.side||1),G=this.ch+.1,B=[_,this.cy+G,w],q=r.ray(B[0],B[1],B[2],-p[0]*Math.sign(z||1),0,-p[2]*Math.sign(z||1),Math.abs(z)+.2,1);z=Math.sign(z||1)*Math.min(Math.abs(z),Math.max(0,q.t-.2)),this.sd=this.sd===void 0?z:this.sd+(z-this.sd)*S(14);let tt=[B[0]-p[0]*this.sd,B[1],B[2]-p[2]*this.sd],it=L-U+k;q=r.ray(tt[0],tt[1],tt[2],-y[0],-y[1],-y[2],it+.25);let At=Math.max(.25,Math.min(it,q.t-.22));this.cd=At<this.cd?At:this.cd+(At-this.cd)*S(6),d=[tt[0]-y[0]*this.cd,tt[1]-y[1]*this.cd,tt[2]-y[2]*this.cd];let V=r.roof(d[0],d[2],tt[1]-.2);d[1]>V-.12&&(d[1]=Math.max(tt[1]-.3,V-.12));let at=r.terr(d[0],d[2]);d[1]<at+.2&&(d[1]=at+.2),d[1]<.3&&(d[1]=.3),x+=e.sprint?3:0;let ct=t.gun(e),Mt=Kn((e.ads-.25)/.75);if(ct&&e.alive&&e.ads>0&&e.rig&&e.rig.gun.on&&!e.clip){let Rt=this.info(ct),le=e.rig.gun,ut=mt(le.p,kt(le.q,[Rt.sight[0],Rt.sight[1],Rt.sight[2]-Rt.eye]));d=d.map((Ot,Ft)=>Ot+(ut[Ft]-Ot)*Mt),Mt>.55&&(this.fp=1);let Vt=ct.sc==="scope4"?4:Lt[ct.k].zm;if(ct.sc==="scope4"){if(e.ads>.86){this.scoped=1,d=[_,0,w];let Ot=t.eye(e);d=[Ot[0]+y[0]*.2,Ot[1]+y[1]*.2,Ot[2]+y[2]*.2],x=2*Math.atan(Math.tan(x*.00873)/Vt)*57.3,this.zm=Vt}}else x=2*Math.atan(Math.tan(x*.00873)/(1+(Vt-1)*Mt))*57.3}else this.cd<.75&&(this.fp=0);let lt=Math.min(n,.04);this.dv+=(-this.dp*120-this.dv*15)*lt,this.dp+=this.dv*lt,this.sb=(this.sb||0)+((e.sprint&&!e.air?1:0)-(this.sb||0))*S(5),!this.scoped&&!this.fp&&(d[1]+=this.dp+(e.rig?Math.abs(Math.sin(e.rig.ph*6.283))*.022*this.sb:0))}this.fov=this.scoped||a||this.fov===void 0?x:this.fov+(x-this.fov)*S(14),this.shk=Math.max(0,this.shk-n*(3+this.shk*4));let v=this.shk*this.shk*.018/this.zm,b=t.t*37,E=Math.sin(b)*v,T=Math.sin(b*1.3+2)*v;return o.position.set(d[0],d[1],d[2]),o.up.set(0,1,0),o.lookAt(d[0]+y[0]+p[0]*E,d[1]+y[1]+T,d[2]+y[2]+p[2]*E),o.fov=this.fov,o.updateProjectionMatrix(),o.updateMatrixWorld(),Be.uCam.value.copy(o.position),d}frame(t,e,n,s){this.fr++,this.dt=n,Be.uTime.value+=n;let r=this.cam;if(this.blobs.begin(),this.fl>0&&(this.fl-=n*14,Be.uFl.value.w=Math.max(0,Math.min(9,this.fl*1))),this.fo=Zi(e.rx,e.ry_,e.rz),e.mode==="plane"&&(this.fo=Zi(t.plane.x,t.plane.y,t.plane.z)),this.crowd.begin(),this.props.begin(),this.props.fo=this.fo,this.props.span=this.span,this.zm=this.zm||1,e.mode!=="plane"&&(e.alive||e.rd)&&this.actor(t,e,n,e,0,1),this.camera(t,e,n,s),this.fru.setFromProjectionMatrix(this.m4.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),e.mode!=="plane"&&(e.alive||e.rd)){let d=x=>0;this.drawOnly(t,e)}let o=this._L||(this._L=[]);o.length=0;let a=this._sp||(this._sp=new Zn(Zi(),1.4));for(let d of t.A){if(d===e||d.mode==="plane"||d.rx===void 0)continue;if(!d.alive&&(!d.rd||t.t-d.dieT>28)){d.rig&&t.t-d.dieT>28&&(d.rig=d.rd=null);continue}let x=Math.hypot(d.rx-r.position.x,d.rz-r.position.z,(d.ry_-r.position.y)*.5),_=d.mode==="dive"||d.mode==="chute";if(x>(_?820:340*(this.zm>1?1.4:1))){d.rig=d.alive?null:d.rig;continue}a.center.set(d.rx,d.ry_+.9,d.rz),a.radius=d.mode==="chute"?6:1.4;let M=this.fru.intersectsSphere(a);!M&&x>22||o.push([x,d,M])}o.sort((d,x)=>d[0]-x[0]);let l=this.o.na,c=this.o.ns;for(let[d,x,_]of o)x.mode==="dive"||x.mode==="chute"?c-- >0&&this.actor(t,x,n,e,_,d):l-- >0&&this.actor(t,x,n,e,_,d);e.mode!=="plane"&&this.items(t,e);for(let d of t.boxes)(d.vt??(d.vt=t.t))<t.t-1.5&&Math.hypot(d.x-e.x,d.z-e.z)<90&&this.props.put("box",[d.x,d.y,d.z],Yi(d.a),1,[1,0,0,0],1);for(let d of t.nade)this.props.put(d.k,[d.x,d.y,d.z],Xt(lo(d.sp||0),ks((d.sp||0)*.7)),1,[1,0,0,0],1);let h=t.plane;h.on&&this.plane(h.x,h.y+Math.sin(t.t*.7)*.5,h.z,h.a,Math.sin(t.t*.43)*.02);let f=t.drop;if(f){if(f.t<14){let d=f.t-6;this.plane(f.x+Math.sin(f.a)*d*60,192,f.z+Math.cos(f.a)*d*60,f.a,0)}f.t>6&&(this.props.put("drop",[f.x,f.y,f.z],Yi(f.a),1,[1,0,0,0],1),f.on===1&&this.props.put("chute",[f.x,f.y+1.6,f.z],Yi(f.a),1.15,[1,0,0,0],0),f.t<150&&this.fr%3===0&&this.fx.add(0,f.x,f.y+1.3,f.z,(Math.random()-.5)*.8+.5,3+Math.random(),.3,.5,2.6,4,[.85,.12,.1],.55,0,.2))}for(let d of t.smokes)if(Math.hypot(d.x-r.position.x,d.z-r.position.z)<160&&Math.random()<n*(d.t<2?26:10)){let x=Math.random()*6.28,_=Math.random()*2.2;this.fx.add(0,d.x+Math.cos(x)*_,d.y+.5+Math.random()*1.6,d.z+Math.sin(x)*_,Math.cos(x)*.9,.35,Math.sin(x)*.9,.8,3.1,4.2,[.95,.97,1],.92,0,.6)}for(let d of t.bul){if(!d.tr||d.t<.02)continue;let x=Math.hypot(d.vx,d.vy,d.vz),_=Math.min(d.a===e?9:14,x*d.t*.8);Math.hypot(d.x-r.position.x,d.z-r.position.z)<260&&this.fx.trail([d.x,d.y,d.z],[-d.vx/x*_,-d.vy/x*_,-d.vz/x*_],.018+22e-5*Math.hypot(d.x-r.position.x,d.z-r.position.z),.02,[1.4,1.1,.7],.5)}if(Nf(r.position.y),e.mode==="dive"&&!this.sl){let d=Math.hypot(e.vx,e.vy,e.vz),x=this.dir,_=()=>Math.random()-.5;for(let M=0;M<2;M++)if(Math.random()<d*n*.9){let w=[r.position.x+x[0]*5+_()*13,r.position.y+x[1]*5+_()*9-1.5,r.position.z+x[2]*5+_()*13],S=1.2+Math.random()*1.6;this.fx.trail(w,[-e.vx/d*S,-e.vy/d*S,-e.vz/d*S],.007,.07,[1.2,1.25,1.35],.16)}}let u=r.position,m=e.mode==="ground"||!!s.cam,g=u.y-Math.max(0,this.W.terr(u.x,u.z));this.fr%5===1&&(this.ci=this.W.roof(u.x,u.z,u.y)<u.y+8?1:0),this.birds.step(n,this.o.bd,u),this.motes.set(this.o.mo,this.zm>2||g>40?0:this.ci?.7:1,this.ci||!m||g>25||this.zm>2?0:1),this.bits.step(n,t,this.W,u),this.glare.step(n,r,this.W,this.fr,this.o.gl&&this.zm<2,this.w/this.h),this.ex+=((this.ci&&!s.cam?1.24:1)-this.ex)*(1-Math.exp(-n*(this.ci?1.3:2.3))),Be.uBr.value=(this.br||1)*this.ex,this.marks.end(),this.blobs.end(),this.fx.step(n,r.position),this.crowd.end(this.r),this.props.end();let y=t.zone;Be.uZn.value.set(y.x,y.z,Math.max(.5,y.r),0),this.zw.visible=y.r<650&&this.zm<2,Be.uPl.value.set(e.rx,e.ry_,e.rz,e.mode==="ground"?this.sc.gR:0),this.sc.gr.visible=e.mode==="ground",this.sc.update(r,this.fo,this.zm,this.span,this.q>0),(!this.sh.ok||!this.o.noSh&&(this.q||this.fr%2))&&this.sh.render(this.fo),this.o.noSh&&(Be.uDK.value=0);let p=this.r;p.clear(),p.render(this.scene,r)}drawOnly(t,e){let n=e.rd,s=0;e._no=1;let r=e.rig;if(!r)return;let o=this.fr,a=r.update,l=e.rd&&e.rd.step;r.update=()=>{},n&&(n.step=()=>{});let c=e.mz,h=e.hand;this.actor(t,e,0,e,1,1),r.update=a,n&&(n.step=l),e.mz=c,e.hand=h}};function _m(i,t){let s=new ln(192,96),r=new bi,o=new oo(i.pj,i.pb,r,new bi),a={},l=i.r,c=new Is(-1,1,.5,-.5,.1,20),h=new Uint8Array(18432*4),f=4e3,u=Be.uCam.value.clone(),m=Be.uFi.value,g=Be.uFl.value.w;Be.uFi.value=1,Be.uFl.value.w=0;for(let y of t){o.begin();let p=[1,0,0,0],d=i.pj.m,x=/^(ar|ak|smg|sniper|shotgun|dmr|pistol|supp|ext)$/.test(y)?[0,0,0,1]:Yi(-.75),M=[y==="ext"?"ar_mag":y==="vest"||y==="helm"?y+2:y==="pack"?"pack2":y];Lt[y]&&(d[y+"_mag"]&&M.push(y+"_mag"),d[y+"_bolt"]&&M.push(y+"_bolt"));for(let P of M)o.put(P,[0,f,0],x,1,p,0);o.end();let w=new Yn,S=Zi();for(let P of M){let L=o.B[P],U=L.o.geometry.attributes.position,k=new pe().fromArray(L.o.instanceMatrix.array);for(let z=0;z<U.count;z+=3)w.expandByPoint(S.set(U.getX(z),U.getY(z),U.getZ(z)).applyMatrix4(k))}let v=w.getSize(Zi()),b=w.getCenter(Zi()),E=Math.max(v.z,v.y*2)*.54;c.left=-E,c.right=E,c.top=E/2,c.bottom=-E/2,c.updateProjectionMatrix(),c.position.set(b.x-6,b.y+(Lt[y]?0:1.6),b.z),c.lookAt(b),c.updateMatrixWorld(),Be.uCam.value.copy(c.position),l.setRenderTarget(s),l.setClearColor(0,0),l.clear(),l.render(r,c),l.readRenderTargetPixels(s,0,0,192,96,h);let T=document.createElement("canvas");T.width=192,T.height=96;let A=T.getContext("2d"),I=A.createImageData(192,96);for(let P=0;P<96;P++)I.data.set(h.subarray((95-P)*192*4,(96-P)*192*4),P*192*4);A.putImageData(I,0,0),a[y]=T}return l.setRenderTarget(null),s.dispose(),Be.uCam.value.copy(u),Be.uFi.value=m,Be.uFl.value.w=g,a}var Jf={العب:"العبي",اقفز:"اقفزي",استعمل:"استعملي",أسعف:"أسعفي",افتح:"افتحي",اختار:"اختاري",تنزل:"تنزلي",اكبس:"اكبسي",روح:"روحي",كمّل:"كمّلي",خليك:"خليكي",ازحف:"ازحفي",حرّك:"حرّكي",بتركض:"بتركضي",لف:"لفّي",اسحب:"اسحبي",خود:"خدي",صوّب:"صوّبي",صيب:"صيبي",تسحب:"تسحبي",فيك:"فيكي",إنت:"إنتِ",كابس:"كابسة",اقعد:"اقعدي",عالج:"عالجي",تتعالج:"تتعالجي",اطلع:"اطلعي",استنى:"استني",دوّر:"دوّري",فتّش:"فتّشي",المس:"المسي",لتحط:"لتحطي",تخلص:"تخلصي",بتبعد:"بتبعدي",بتنزل:"بتنزلي",تلقّم:"تلقّمي",تسعف:"تسعفي",تراقب:"تراقبي",جاهز:"جاهزة",جرّبها:"جرّبيها",رجّع:"رجّعي",مصوّب:"مصوّبة",تضرب:"تضربي",تقرّب:"تقرّبي",تفتح:"تفتحي",أعد:"أعيدي",تعرف:"تعرفي",لتثبّت:"لتثبّتي",ترفع:"ترفعي",لعبت:"لعبتي",فزت:"فزتي",قتلت:"قتلتي",وقعت:"وقعتي",رجعت:"رجعتي",عشت:"عشتي",تطلع:"تطلعي",بتصوّب:"بتصوّبي",تلحقه:"تلحقيه",تنصاب:"تنصابي",تقتل:"تقتلي",شايفك:"شايفك"},Kf=0,Mm=i=>Kf=i,Bs=i=>!Kf||!i?i:String(i).replace("آخر واحد واقف","آخر وحدة واقفة").replace("إنت بتضرب","إنتِ بتضربي").replace(/[\u0621-\u0652]+/g,t=>Jf[t]||(t[0]==="و"&&Jf[t.slice(1)]?"و"+Jf[t.slice(1)]:t)),bm=i=>{if(!Kf)return;let t=document.createTreeWalker(i,4);for(;t.nextNode();){let e=t.currentNode,n=Bs(e.data);n!==e.data&&(e.data=n)}},ft=(i,t=document)=>t.querySelector(i),$f=i=>{let t=document.createElement("div");return t.innerHTML=i,t.firstElementChild},Ji=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},_r=(i,t)=>{t=!!t,i._v!==t&&(i._v=t,i.classList.toggle("hide",!t))},ri=(i,t,e)=>{let n="_c"+t;e=!!e,i[n]!==e&&(i[n]=e,i.classList.toggle(t,e))},hM=i=>Lt[i.k]?Lt[i.k].n:on[i.k].n+(i.l?" مستوى "+i.l:""),vh=class{constructor(t,e){this.ic=t,this.on=e,this.mm=ft("#mm").getContext("2d"),this.cp=ft("#cp canvas").getContext("2d"),this.t=0,this.lsK="",this.wpK="",this.nm=new Map}mapImg(t){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d"),r=s.createImageData(1024,1024),o=1200/1024;for(let l=0;l<1024;l++)for(let c=0;c<1024;c++){let h=(c+.5)*o-600,f=(l+.5)*o-600,u=t.terr(h,f),m=t.terr(h+3,f),g=t.terr(h,f+3),y,p,d;if(u<0){let _=Kt(1+u/12,0,1);y=34+_*52,p=62+_*72,d=74+_*64}else{let _=Kt(1+(m-u+(g-u))*.16,.55,1.4),M=Kt(u/48,0,1);y=(118+M*62)*_,p=(122+M*34)*_,d=(78+M*36)*_,u<2&&(y=196*_,p=182*_,d=142*_)}let x=(l*1024+c)*4;r.data[x]=y,r.data[x+1]=p,r.data[x+2]=d,r.data[x+3]=255}s.putImageData(r,0,0);let a=l=>(l+600)/o;s.fillStyle="#39502c70";for(let l of t.trees)l.k!==3&&(s.beginPath(),s.arc(a(l.x),a(l.z),2.3,0,7),s.fill());s.lineJoin=s.lineCap="round";for(let[l,c]of[[7,"#5a533f"],[4.5,"#d9cba4"]]){s.strokeStyle=c;for(let h of t.roads)s.lineWidth=l*h.w/2.6,s.beginPath(),h.P.forEach(([f,u],m)=>m?s.lineTo(a(f),a(u)):s.moveTo(a(f),a(u))),s.stroke()}for(let l of t.homes){s.save(),s.translate(a(l.x),a(l.z)),s.rotate(-l.yaw),s.fillStyle="#f4efe2",s.strokeStyle="#2a2a24",s.lineWidth=1;let c=l.w/o,h=l.d/o;s.fillRect(-c/2,-h/2,c,h),s.strokeRect(-c/2,-h/2,c,h),s.restore()}this.map=n}dot(t,e,n,s,r,o){t.save(),t.translate(e,n),t.rotate(Math.PI-s),t.fillStyle=r,t.strokeStyle="#000a",t.lineWidth=o*.25,t.beginPath(),t.moveTo(0,-o*1.5),t.lineTo(o,o),t.lineTo(0,o*.5),t.lineTo(-o,o),t.closePath(),t.stroke(),t.fill(),t.restore()}zones(t,e,n,s,r){let o=s.zone;if((s.t>40||!s.plane.on)&&(o.r<690&&(t.strokeStyle="#4b8dff",t.lineWidth=r*1.3,t.beginPath(),t.arc(e(o.x),e(o.z),Math.max(0,o.r/n),0,7),t.stroke()),o.mode!=="end"&&(t.strokeStyle="#fff",t.lineWidth=r,t.beginPath(),t.arc(e(o.nx),e(o.nz),Math.max(1,o.nr/n),0,7),t.stroke())),s.plane.on){let a=s.plane;t.strokeStyle="#fff9",t.setLineDash([r*5,r*4]),t.lineWidth=r,t.beginPath(),t.moveTo(e(a.sx),e(a.sz)),t.lineTo(e(a.sx+a.dx*1520),e(a.sz+a.dz*1520)),t.stroke(),t.setLineDash([])}s.drop&&(t.fillStyle="#f0b23a",t.fillRect(e(s.drop.x)-r*3,e(s.drop.z)-r*3,r*6,r*6))}mini(t,e,n,s,r){let o=this.mm,a=e.mode==="plane"?420:e.mode==="dive"?260:130,l=a*2/256,c=1200/1024;o.fillStyle="#223e4a",o.fillRect(0,0,256,256);let h=(e.x+600-a)/c,f=(e.z+600-a)/c,u=a*2/c;o.drawImage(this.map,h,f,u,u,0,0,256,256);let m=p=>(p-e.x)/l+128,g=p=>(p-e.z)/l+128,y=null;o.save(),this.zones2(o,m,g,l,t,2),o.restore();for(let p of t.A)if(p.bot&&p.alive&&p.mode!=="plane"&&p!==e&&t.t-(p.shotT||-9)<1.2){let d=Kt(m(p.x),8,248),x=Kt(g(p.z),8,248);Math.hypot(p.x-e.x,p.z-e.z)<220&&(o.fillStyle="#ff4433",o.beginPath(),o.arc(d,x,6,0,7),o.fill())}r&&(o.fillStyle="#f0b23a",o.beginPath(),o.arc(Kt(m(r[0]),6,250),Kt(g(r[1]),6,250),6,0,7),o.fill()),n&&n.alive&&this.dot(o,Kt(m(n.x),10,246),Kt(g(n.z),10,246),n.yaw,"#48c78e",8),this.dot(o,128,128,s,"#fff",9)}zones2(t,e,n,s,r,o){let a=r.zone;if(a.r<690&&(t.strokeStyle="#4b8dff",t.lineWidth=o*1.6,t.beginPath(),t.arc(e(a.x),n(a.z),Math.max(0,a.r/s),0,7),t.stroke()),a.mode!=="end"){t.strokeStyle="#fff",t.lineWidth=o,t.beginPath(),t.arc(e(a.nx),n(a.nz),Math.max(1,a.nr/s),0,7),t.stroke();let l=Math.hypot(a.nx-e.x||0,0)}if(r.drop&&(t.fillStyle="#f0b23a",t.fillRect(Kt(e(r.drop.x),4,252)-5,Kt(n(r.drop.z),4,252)-5,10,10)),r.plane.on){let l=r.plane;t.strokeStyle="#fffb",t.setLineDash([9,7]),t.lineWidth=2,t.beginPath(),t.moveTo(e(l.sx),n(l.sz)),t.lineTo(e(l.sx+l.dx*1520),n(l.sz+l.dz*1520)),t.stroke(),t.setLineDash([])}}line(t,e,n,s,r){}compass(t){let e=this.cp,n=((Math.PI-t)*57.2958%360+360)%360;e.clearRect(0,0,600,52),e.textAlign="center";let s={0:"شمال",45:"ش ق",90:"شرق",135:"ج ق",180:"جنوب",225:"ج غ",270:"غرب",315:"ش غ"};for(let r=Math.ceil((n-62)/15)*15;r<n+62;r+=15){let o=300+(r-n)*4.8,a=(r%360+360)%360,l=1-Math.abs(r-n)/66;e.globalAlpha=l,e.fillStyle="#fff",e.shadowColor="#000",e.shadowBlur=4,s[a]?(e.font="700 21px Plex",e.fillText(s[a],o,25)):(e.font="500 16px Plex",e.fillText(a,o,24)),e.fillRect(o-1,31,2,7)}e.globalAlpha=1,e.fillStyle="#f0b23a",e.beginPath(),e.moveTo(300,40),e.lineTo(293,51),e.lineTo(307,51),e.fill()}gun(t,e){let n=e.guns.map((s,r)=>s?s.k+(s.sc||""):"-").join()+e.cur;if(n!==this.wpK){this.wpK=n;let s=ft("#wp");s.innerHTML="",e.guns.forEach((r,o)=>{if(!r)return;let a=document.createElement("button");a.className="w"+(o===2?" p":"")+(o===e.cur?" on":"");let l=document.createElement("canvas");l.width=192,l.height=96,l.getContext("2d").drawImage(this.ic[r.k],0,0),a.append(l,document.createElement("b"),document.createElement("i")),a.dataset.i=o,a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.on.sel(o)}),s.append(a)})}for(let s of ft("#wp").children){let r=e.guns[s.dataset.i];r&&(Ji(s.children[1],r.n),Ji(s.children[2],e.inv[Lt[r.k].a]||0),ri(s,"lo",r.n<=Ro(r)*.25))}}list(t,e,n){let s=n.map(o=>o.id+":"+o.n).join();if(s===this.lsK)return;this.lsK=s;let r=ft("#ls");r.innerHTML="";for(let o of n){let a=document.createElement("button"),l=document.createElement("canvas");l.width=96,l.height=48;let c=this.ic[o.k];c&&l.getContext("2d").drawImage(c,0,0,96,48);let h=document.createElement("b");h.textContent=Lt[o.k]||on[o.k].gear||o.n===1?"":o.n,a.append(l,document.createTextNode(hM(o)),h),Lt[o.k]&&(a.className="g"),a.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.on.take(o)}),r.append(a)}}feed(t,e,n,s){let r=ft("#kf"),o=document.createElement("div"),a=Lt[n]?Lt[n].n:{frag:"قنبلة",zone:"المنطقة",fall:"وقعة",fist:"بوكس"}[n]||"";for(o.textContent=t&&t!==e?`${t.name} ${Qs(t)?"قتلت":"قتل"} ${e.name} (${a})`:`${e.name} ${Qs(e)?"ماتت":"مات"} ${n==="zone"?"برا المنطقة":n==="fall"?"من وقعة":""}`,s&&(o.className="m"),r.append(o);r.children.length>4;)r.firstChild.remove();setTimeout(()=>o.remove(),6500)}msg(t,e="",n=2.4,s){let r=ft("#ms");r.innerHTML="";let o=document.createElement("b"),a=document.createElement("span");o.textContent=Bs(t),a.textContent=Bs(e),r.append(o,a),r.className=s?"k":"",clearTimeout(this.mt),this.mt=setTimeout(()=>r.innerHTML="",n*1e3)}mark(t,e){let n=ft("#hm");n.classList.remove("hit"),n.classList.toggle("hd",t===0||!!e),n.offsetWidth,n.classList.add("hit")}hurt(t,e){if(!t)return;let n=document.createElement("i"),s=Math.atan2(-t[0],-t[2]);n.style.transform=`rotate(${kn(e-s)}rad)`,ft("#dir").append(n),requestAnimationFrame(()=>requestAnimationFrame(()=>n.style.opacity=0)),setTimeout(()=>n.remove(),1300)}frame(t,e,n,s,r){this.t-=r;let o=this.t<=0;o&&(this.t=.1);let a=e.boost>0;if(ft("#hp b").style.width=Kt(e.hp,0,100)+"%",o){ri(ft("#hp"),"lo",e.hp<30&&!e.down),ri(ft("#hp"),"dw",e.down),ft("#hp u").style.width=e.boost+"%",Ji(ft("#nA"),t.alive()),Ji(ft("#nK"),e.kills),this.gun(t,e),this.compass(s.yaw),this.mini(t,e,n,s.py??s.yaw,s.mark);for(let[v,b]of[["#aH","helm"],["#aV","vest"]]){let E=ft(v),T=e[b];ri(E,"y",T),ri(E,"k",T&&T.d<So[b][T.l]*.3),Ji(E.children[1],T?T.l:"")}let y=t.zone,p=ft("#zt"),d=v=>(v=Math.max(0,Math.ceil(v)),(v/60|0)+":"+String(v%60).padStart(2,"0")),x=Math.hypot(e.x-y.nx,e.z-y.nz)-y.nr;Ji(p,t.o.free?"تدريب":y.mode==="wait"?`بتضيق بعد ${d(y.t)}`:y.mode==="go"?`عم تضيق ${d(y.t)}`:"آخر دائرة"),ri(p,"r",e.out||y.mode==="go"&&x>0),ft("#zv").style.opacity=e.out&&e.alive?.16:0;let _=ft("#mt");_r(_,n),n&&(Ji(_.firstChild,n.name+(n.alive?n.down?n.tag==="l"?" وقعت! أسعفها":" وقع! أسعفيه":"":n.tag==="l"?" ماتت":" مات")),_.querySelector("b").style.width=(n.alive?n.hp:0)+"%",ri(_,"dw",n.down));let M=["aid","medkit","bandage","drink"].filter(v=>e.inv[v]),w=this.hk=e.hp>=75?e.inv.drink?"drink":e.hp<92&&e.inv.medkit?"medkit":null:e.inv.aid?"aid":e.inv.medkit?"medkit":e.inv.bandage?"bandage":null;_r(ft("#bH"),M.length&&e.mode==="ground"&&!e.down),Ji(ft("#bH small"),w?e.inv[w]:M.length),ri(ft("#bH"),"pu",e.hp<50&&w);let S=this.nk=e.inv.frag?"frag":e.inv.smoke?"smoke":null;_r(ft("#bG"),S&&e.mode==="ground"&&!e.down),S&&Ji(ft("#bG small"),e.inv[S]+(S==="smoke"?" د":"")),ri(ft("#bC"),"on",e.stance===1),ri(ft("#bZ"),"on",e.stance===2)}ri(ft("#hud"),"air",e.mode!=="ground"||e.swim),ri(ft("#hud"),"off",!e.alive),ri(ft("#bA"),"on",s.ads);let l=e.act,c=ft("#ac"),h=l&&/reload|heal|revive/.test(l.n);_r(c,h),h&&(Ji(c.firstChild,Bs(l.n==="reload"?"عم تلقّم":l.n==="revive"?"عم تسعف":on[l.k].n)),c.querySelector("b").style.width=Kt(l.t/l.d,0,1)*100+"%");let f=t.gun(e),u=f&&Lt[f.k],m=ft("#cr"),g=e.alive&&e.mode==="ground"&&!e.down&&!e.swim&&!(e.ads>.5&&!(u&&u.pel));if(_r(m,g),g){let y=(u?(u.hip+Math.hypot(e.vx,e.vz)*.3+e.bloom*.55+(e.air?4:0))*[1,.8,.62][e.stance]:1)*.01745*.75*s.ppr+3;this.sp=(this.sp||y)+(y-(this.sp||y))*Math.min(1,r*16);let[p,d,x,_]=m.children;p.style.transform=`translateX(${-this.sp-9}px)`,d.style.transform=`translateX(${this.sp}px)`,x.style.transform=`translateY(${-this.sp-9}px)`,_.style.transform=`translateY(${this.sp}px)`;let M=s.foe?"#ff5747":"#fff";if(m._k!==M){m._k=M;for(let w of m.children)w.style.background=M}}_r(ft("#sc"),s.scoped),_r(ft("#rd"),e.ads>.8&&f&&f.sc==="rds"&&e.alive),ft("#vg").style.opacity=e.alive?Kt((55-e.hp)/70,0,.75)+(e.down?.2:0)+Math.max(0,.35-(t.t-e.hurtT)):0}name(t,e){let n=this.nm.get(t.id);if(n||(n=document.createElement("div"),n.className="nm",n.textContent=t.name,ft("#wm").append(n),this.nm.set(t.id,n)),!e){n.style.display="none";return}n.style.display="",n.style.transform=`translate(${e[0]}px,${e[1]}px) translate(-50%,-100%)`}bag(t,e,n){let s=ft("#pop"),r=t.weight(e),o=qa[e.pack];s.innerHTML="";let a=$f(`<div class="ps" id="bagp"><header><h2>الشنطة</h2><button class="x" aria-label="إغلاق">✕</button></header><div class="bg"><section><small>${Math.round(r)} من ${o}</small><div class="cap"><b style="width:${Math.min(100,r/o*100)}%"></b></div><div id="bi"></div></section><section id="bw"></section></div></div>`);s.append(a),ft(".x",a).onclick=n;let l=(h,f,u,m)=>{let g=$f('<div class="it"><canvas width="116" height="64"></canvas><span></span></div>'),y=this.ic[h];y&&g.firstChild.getContext("2d").drawImage(y,-3,0,122,64);let p=document.createElement("b"),d=document.createElement("small");p.textContent=f,d.textContent=u,g.children[1].append(p,d);for(let[x,_,M]of m){let w=document.createElement("button");w.textContent=x,M&&(w.className="y"),w.onclick=()=>{_(),this.bag(t,e,n)},g.append(w)}return g},c=Object.keys(e.inv).sort((h,f)=>(on[h].t?0:1)-(on[f].t?0:1));c.length||ft("#bi").append($f('<p class="cr" style="padding:10px 0">فاضية، فتّش البيوت.</p>'));for(let h of c){let f=on[h],u=e.inv[h];ft("#bi").append(l(h,f.n,"×"+u,[...f.t?[["استعمل",()=>{t.heal(e,h),n()},1]]:[],["ارمي",()=>t.dropInv(e,h,/\d/.test(h)?Math.min(u,30):1)]]))}e.guns.forEach((h,f)=>{if(!h)return;let u=Lt[h.k];ft("#bw").append(l(h.k,u.n,[on[u.a].n,h.sc&&!u.sc?on[h.sc].n:"",h.supp?"كاتم":"",h.ext?"مخزن موسّع":""].filter(Boolean).join("، "),[["ارمي",()=>t.dropGun(e,f)]]))});for(let h of["helm","vest"])e[h]&&ft("#bw").append(l(h,on[h].n+" مستوى "+e[h].l,"باقي "+Math.max(0,Math.round(e[h].d/So[h][e[h].l]*100))+"%",[]));e.pack&&ft("#bw").append(l("pack","شنطة مستوى "+e.pack,"بتوسع "+o,[]))}big(t,e,n,s,r,o,a){let l=ft("#pop"),c=ft("#map canvas");c||(l.innerHTML='<div class="ps" id="map"><canvas width="1024" height="1024"></canvas><aside></aside><button class="x" aria-label="إغلاق">✕</button></div>',c=ft("#map canvas"),ft("#map .x").onclick=a,c.addEventListener("pointerdown",m=>{o(m,c)}),ft("#map aside").innerHTML="<b>الخريطة</b><br>المس مكان لتحط علامة.<br><br>الأبيض: الدائرة الجاية<br>الأزرق: المنطقة هلأ<br>الأصفر: صندوق الإمداد");let h=c.getContext("2d"),f=1200/1024,u=m=>(m+600)/f;h.drawImage(this.map,0,0),h.textAlign="center",h.font="700 24px Plex";for(let m of We)h.lineWidth=5,h.strokeStyle="#000b",h.strokeText(m.n,u(m.x),u(m.z-m.r)+2),h.fillStyle="#fff",h.fillText(m.n,u(m.x),u(m.z-m.r)+2);this.zones(h,u,f,t,2.5),r&&(h.fillStyle="#f0b23a",h.beginPath(),h.arc(u(r[0]),u(r[1]),9,0,7),h.fill(),h.lineWidth=3,h.strokeStyle="#000",h.stroke()),n&&n.alive&&this.dot(h,u(n.x),u(n.z),n.yaw,"#48c78e",12),this.dot(h,u(e.x),u(e.z),s,"#fff",13)}};var oe,Gs,_h,wa,jf,Sm,wm,Qf,ho,Sa,td={},yh=(i,t)=>{let e=oe.createBufferSource(),n=oe.createBiquadFilter(),s=oe.createGain();return e.buffer=wa,e.loop=!0,n.type=i,n.frequency.value=t,s.gain.value=0,e.connect(n),n.connect(s),s.connect(Gs),e.start(),{f:n,g:s}},Ta=i=>{if(!oe.createStereoPanner)return Gs;let t=oe.createStereoPanner();return t.pan.value=Math.max(-1,Math.min(1,i||0)),t.connect(Gs),t},zt=(i,t,e,n,s,r,o,a=1,l=0)=>{let c=oe.createBufferSource(),h=oe.createBiquadFilter(),f=oe.createGain();c.buffer=wa,h.type=n,h.Q.value=a,h.frequency.setValueAtTime(s,i),r&&h.frequency.exponentialRampToValueAtTime(r,i+e),l?(f.gain.setValueAtTime(1e-4,i),f.gain.linearRampToValueAtTime(t,i+l)):f.gain.setValueAtTime(t,i),f.gain.exponentialRampToValueAtTime(4e-4,i+e),c.connect(h),h.connect(f),f.connect(typeof o=="object"?o:Ta(o)),c.start(i,Math.random()*1.5),c.stop(i+e+.02)},Ht=(i,t,e,n,s,r="sine",o=0)=>{let a=oe.createOscillator(),l=oe.createGain();a.type=r,a.frequency.setValueAtTime(n,i),s&&a.frequency.exponentialRampToValueAtTime(s,i+e),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(t,i+.004),l.gain.exponentialRampToValueAtTime(4e-4,i+e),a.connect(l),l.connect(typeof o=="object"?o:Ta(o)),a.start(i),a.stop(i+e+.02)},Em=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(e,t+.0015),i.gain.setTargetAtTime(0,t+.0015+n,s)},Hs=(i,t,e,n,s,r,o,a,l=.7)=>{let c=oe.createBufferSource(),h=oe.createBiquadFilter(),f=oe.createGain(),u=i+e+n*6.5;c.buffer=wa,h.type=s,h.Q.value=l,h.frequency.setValueAtTime(r,i),o&&h.frequency.setTargetAtTime(o,i+e,n*1.3),Em(f,i,t,e,n),c.connect(h),h.connect(f),f.connect(a),c.start(i,Math.random()*1.5),c.stop(Math.min(u,i+1.9))},Am=(i,t,e,n,s,r,o)=>{let a=oe.createOscillator(),l=oe.createGain();a.frequency.setValueAtTime(s,i),a.frequency.setTargetAtTime(r,i,n*.8),Em(l,i,t,e,n),a.connect(l),l.connect(o),a.start(i),a.stop(i+e+n*6.5)},uM={step:1.9,reload:1.2,mark:2.6,head:2.4,kill:2,hurt:1.5,flesh:1.3,whiz:4,pick:2.5,heal:2,zone:1.5,win:1.6,imp:3.2,ping:1.6,rico:2,shell:2.4,magd:1.6,flut:3.8,chirp:2,gull:1.1,cric:4,gear:5,tap:2,whoosh:2,splash:1.6,cloth:1.5,bolt:2,sw:2.2,jump:2,bounce:1.4},fM=1,dM={ar:[.8,.11,130,3200,.5],ak:[.95,.13,100,2500,.6],smg:[.6,.08,170,3800,.3],dmr:[1,.14,110,3e3,.75],sniper:[1.25,.2,70,2400,1.3],shotgun:[1.2,.22,65,1700,.8],pistol:[.65,.09,190,3600,.32]},Tm={step:(i,t,e,n)=>{if(n==="w")Ht(i,t*.5,.07,130,70,"sine",e),zt(i,t*.3,.05,"lowpass",1200,400,e);else if(n==="s")zt(i,t*.8,.07,"bandpass",1500,700,e,1.2),Ht(i,t*.3,.05,95,60,"sine",e);else if(n==="c")Ht(i,t*.42,.045,175,92,"sine",e),zt(i,t*.75,.034,"bandpass",2300,1200,e,1),zt(i+.014,t*.22,.03,"highpass",4300,0,e);else if(n==="d")Ht(i,t*.38,.06,100,60,"sine",e),zt(i,t*.8,.05,"bandpass",2100,900,e,1.3),zt(i+.028,t*.5,.045,"bandpass",3e3,1700,e,1.4),zt(i+.06,t*.22,.04,"highpass",3400,0,e);else if(n==="m")Ht(i,t*.5,.13,215,160,"triangle",e),Ht(i,t*.14,.2,610,570,"sine",e),zt(i,t*.55,.03,"bandpass",2600,1500,e,1);else if(n==="a"){zt(i,t*1,.2,"bandpass",820,360,e,.7,.02),zt(i+.05,t*.5,.22,"bandpass",2600,1500,e,.8,.03);for(let s=0;s<3;s++)Ht(i+.1+Math.random()*.16,t*.1,.035,700+Math.random()*700,1500,"sine",e)}else zt(i,t*1.1,.12,"bandpass",900,380,e,.8),zt(i+.02,t*.22,.09,"highpass",3200,2600,e),Ht(i,t*.35,.07,105,62,"sine",e)},land:(i,t,e)=>{Ht(i,t,.16,90,42,"sine",e),zt(i,t*.6,.14,"lowpass",900,200,e)},jump:(i,t,e)=>zt(i,t*.3,.12,"bandpass",700,1100,e),cloth:(i,t,e)=>zt(i,t*.3,.16,"bandpass",1900,900,e,.8,.03),reload:(i,t,e)=>{zt(i+.18,t*.5,.03,"highpass",2600,0,e),Ht(i+.18,t*.2,.04,900,500,"square",e),zt(i+.7,t*.2,.15,"bandpass",1500,800,e),zt(i+1.42,t*.6,.04,"highpass",2200,0,e),Ht(i+1.42,t*.3,.05,480,260,"square",e),zt(i+1.8,t*.45,.03,"highpass",3e3,0,e),zt(i+1.9,t*.6,.035,"highpass",2400,0,e)},bolt:(i,t,e)=>{zt(i+.16,t*.4,.035,"highpass",2800,0,e),zt(i+.34,t*.3,.06,"bandpass",2200,1500,e),zt(i+.62,t*.5,.035,"highpass",2300,0,e)},sw:(i,t,e)=>{zt(i,t*.3,.14,"bandpass",1700,800,e,.8,.03),zt(i+.16,t*.3,.03,"highpass",2600,0,e)},dry:(i,t)=>{zt(i,t*.5,.02,"highpass",3200),Ht(i,t*.14,.03,1400,900,"square")},pick:(i,t)=>{zt(i,t*.3,.08,"bandpass",1600,2600,0,1),Ht(i+.03,t*.1,.07,620,880,"triangle")},whiz:(i,t,e)=>{zt(i,t*.5,.16,"bandpass",3600,1300,e,5),zt(i,t*.5,.02,"highpass",5e3,0,e)},imp:(i,t,e,n)=>{if(n==="w")Ht(i,t*.5,.06,330,140,"triangle",e),zt(i,t*.5,.05,"bandpass",1300,500,e,1),zt(i+.03,t*.18,.05,"highpass",3e3,0,e);else if(n==="c"){zt(i,t*.55,.022,"highpass",2800,0,e),zt(i,t*.6,.07,"bandpass",2200,800,e,.8);for(let s=0;s<3;s++)zt(i+.09+Math.random()*.22,t*.12,.018,"bandpass",3e3+Math.random()*2e3,0,e,2)}else zt(i,t*.75,.1,"lowpass",850,170,e),Ht(i,t*.5,.07,105,55,"sine",e),zt(i+.05,t*.16,.12,"bandpass",2300,1200,e,1)},rico:(i,t,e)=>{let n=2600+Math.random()*1400;Ht(i,t*.16,.38,n,n*.32,"sine",e),Ht(i+.01,t*.06,.3,n*1.5,n*.5,"triangle",e)},shell:(i,t,e,n)=>{if(n==="c"||n==="m"){let s=4700+Math.random()*1700;Ht(i,t*.22,.07,s,s*.93,"triangle",e),Ht(i,t*.1,.05,s*1.52,0,"sine",e),zt(i,t*.25,.01,"highpass",6e3,0,e)}else n==="w"?(Ht(i,t*.2,.05,2500+Math.random()*500,2100,"triangle",e),zt(i,t*.3,.014,"bandpass",2200,0,e,1)):zt(i,t*.22,.03,"bandpass",1500,800,e,1)},magd:(i,t,e,n)=>{let s=n==="c"||n==="m"||n==="w";zt(i,t*.6,.05,"bandpass",s?1700:700,s?900:300,e,1),Ht(i,t*.35,.05,s?420:160,s?220:80,"triangle",e),s&&(zt(i+.1,t*.3,.03,"bandpass",2100,0,e,1.4),Ht(i+.1,t*.14,.04,560,380,"triangle",e))},flut:(i,t,e)=>{for(let n=0;n<16;n++)zt(i+n*.052+Math.random()*.012,t*.5*(1-n/17),.035,"bandpass",1100+Math.random()*500,600,e,.9)},chirp:(i,t,e)=>{let n=2500+Math.random()*1500,s=2+(Math.random()*4|0),r=Math.random();for(let o=0;o<s;o++){let a=i+o*(.1+r*.05);r<.5?Ht(a,t*.3,.07,n*(1+o%2*.16),n*1.28,"sine",e):Ht(a,t*.3,.06,n*1.35,n*(.92-o*.03),"sine",e)}},gull:(i,t,e)=>{let n=1150+Math.random()*250;for(let s=0;s<3;s++)Ht(i+s*.34,t*.28,.26,n*1.35,n*.82,"triangle",e),Ht(i+s*.34,t*.08,.24,n*2.7,n*1.7,"sine",e)},cric:(i,t,e)=>{for(let n=0;n<4;n++)Ht(i+n*.042,t*.16,.028,4350,4250,"sine",e)},gear:(i,t,e)=>{zt(i,t*.22,.028,"bandpass",3300,2300,e,2),Ht(i+.004,t*.05,.03,2350,2050,"triangle",e),zt(i+.02,t*.16,.06,"bandpass",1500,900,e,.8)},ping:(i,t,e)=>{Ht(i,t*.16,.25,2600+Math.random()*900,1900,"triangle",e),zt(i,t*.4,.03,"highpass",4e3,0,e)},flesh:(i,t,e)=>{zt(i,t*.6,.07,"lowpass",900,240,e),Ht(i,t*.5,.06,150,70,"sine",e)},mark:(i,t)=>{Ht(i,t*.16,.045,1900,1500,"square")},head:(i,t)=>{Ht(i,t*.2,.09,2500,2200,"triangle"),Ht(i+.03,t*.15,.12,3300,0,"sine")},kill:(i,t)=>{Ht(i,t*.3,.12,520,0,"triangle"),Ht(i+.07,t*.3,.26,780,0,"triangle")},hurt:(i,t)=>{Ht(i,t*.6,.13,120,55),zt(i,t*.5,.1,"lowpass",700,180)},boom:(i,t,e)=>{Ht(i,t*1.4,.5,75,24,"sine",e),zt(i,t*1.3,.28,"lowpass",3500,200,e);let n=Ta(e);n.connect(_h),Hs(i+.03,t*.9,.1,.4,"lowpass",900,120,n),Am(i+.02,t*.5,.08,.3,60,32,n);for(let s=0;s<8;s++)zt(i+.3+Math.random()*.8,t*.1,.04,"highpass",2800,0,e)},bounce:(i,t,e)=>{Ht(i,t*.3,.06,420,260,"triangle",e),zt(i,t*.3,.03,"highpass",2e3,0,e)},pin:(i,t)=>{zt(i,t*.4,.03,"highpass",4200),Ht(i+.02,t*.12,.2,3100,2700,"triangle")},smoke:(i,t,e)=>zt(i,t*.6,2.6,"bandpass",2600,1400,e,.6,.1),whoosh:(i,t,e)=>zt(i,t*.5,.16,"bandpass",500,1300,e,1,.05),punch:(i,t,e)=>{Ht(i,t,.1,140,50,"sine",e),zt(i,t*.6,.07,"lowpass",1300,300,e)},splash:(i,t,e)=>{zt(i,t*.5,.4,"bandpass",1500,400,e,.7)},chute:(i,t)=>{zt(i,t,.45,"lowpass",500,1900),Ht(i+.28,t*.6,.25,80,40)},heal:(i,t)=>{for(let e=0;e<4;e++)zt(i+e*.55+.1,t*.22,.3,"bandpass",2300,1300,0,.8,.08)},sip:(i,t)=>{Ht(i+.2,t*.12,.05,1500,700,"triangle"),zt(i+.25,t*.3,.3,"highpass",4500,3e3);for(let e=0;e<3;e++)Ht(i+1+e*.5,t*.12,.1,260,170)},ok:(i,t)=>{Ht(i,t*.14,.1,700,0,"triangle"),Ht(i+.08,t*.14,.18,1050,0,"triangle")},tap:(i,t)=>Ht(i,t*.1,.05,700,520,"triangle"),zone:(i,t)=>{Ht(i,t*.3,.5,330,0,"triangle"),Ht(i+.25,t*.3,.8,247,0,"triangle")},win:(i,t)=>[392,523,659,784].forEach((e,n)=>{Ht(i+n*.16,t*.3,1.2,e,0,"triangle"),Ht(i+n*.16,t*.12,1.2,e/2,0,"sine")}),lose:(i,t)=>[392,330,262].forEach((e,n)=>Ht(i+n*.22,t*.25,.8,e,0,"triangle")),beat:(i,t)=>{Ht(i,t*.8,.12,62,40),Ht(i+.17,t*.55,.12,56,38)}},ne={vol:.9,vs:1,va:1,unlock(){if(oe){oe.state==="suspended"&&oe.resume();return}try{oe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Gs=oe.createGain(),Gs.gain.value=this.vol,ho=oe.createBiquadFilter(),ho.type="lowpass",ho.frequency.value=2e4;let i=oe.createWaveShaper(),t=new Float32Array(1025);for(let n=0;n<1025;n++)t[n]=Math.tanh((n/512-1)*4);i.curve=t,Sa=oe.createGain(),Sa.gain.value=1/4,Gs.connect(ho),ho.connect(Sa),Sa.connect(i),i.connect(oe.destination),_h=oe.createGain();for(let[n,s,r,o]of[[.15,.26,1500,-.6],[.27,.19,1e3,.55],[.44,.13,700,-.2]]){let a=oe.createDelay(1),l=oe.createBiquadFilter(),c=oe.createGain();a.delayTime.value=n,l.type="lowpass",l.frequency.value=r,c.gain.value=s,_h.connect(a),a.connect(l),l.connect(c),c.connect(Ta(o))}wa=oe.createBuffer(1,oe.sampleRate*2,oe.sampleRate);let e=wa.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;jf=yh("bandpass",600),Sm=yh("lowpass",160),wm=yh("bandpass",300),Qf=yh("lowpass",520)},set(i){this.vol=i,Gs&&(Gs.gain.value=i)},play(i,t=.5,e=0,n,s=.03){if(!oe||!this.vol||t<.012)return;let r=oe.currentTime;td[i]&&r-td[i]<s||(td[i]=r,Tm[i]&&Tm[i](r,t*(uM[i]||1)*(i==="step"?this.vs:1),e,n))},deaf(i){if(!oe||i<.1)return;let t=oe.currentTime,e=ho.frequency;if(e.cancelScheduledValues(t),e.setValueAtTime(420+(1-i)*2500,t),e.setValueAtTime(420+(1-i)*2500,t+.25*i),e.exponentialRampToValueAtTime(2e4,t+.4+2.6*i),i>.45&&this.vol){let n=oe.createOscillator(),s=oe.createGain();n.frequency.value=3900,s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.05*i*this.vol,t+.1),s.gain.exponentialRampToValueAtTime(3e-4,t+2.6*i),n.connect(s),s.connect(Sa),n.start(t),n.stop(t+2.7*i)}},gun(i,t,e,n){if(!oe||!this.vol)return;let s=t<1,r=oe.currentTime+Math.min(1.2,t/340),o=dM[i],a=1/(1+t/20),l=Math.exp(-t/210),c=Ta(e);if(n){if(t>70)return;Hs(r,.5*a,.004,.022,"bandpass",1500,600,c,.8),Hs(r,.22*a,.001,.006,"highpass",3e3,0,c),s&&Hs(r+.05,.1,.001,.006,"bandpass",2600,0,c,2);return}let h=o[0]*fM,f=Math.max(650,o[3]*Math.exp(-t/150)),u=oe.createGain();h*Math.max(a,l*.1)<.02||(u.gain.value=s?.55:.8*l,c.connect(u),u.connect(_h),t<90&&Hs(r,h*a*.8,.003,.006,"highpass",o[3],0,c),t<420&&(Hs(r,h*a*1.15,.01,o[1]*.42,"lowpass",f*2.4,320,c),Am(r,h*a*1.1,.008,o[1]*.5,o[2]*1.7,o[2]*.42,c)),Hs(r+.012,h*(.2*a+.42*l*Math.min(1,t/140+.3)),.02,o[4]*.26*(1+t/260),"lowpass",f*.6,150,c,.6),s&&Hs(r+.055,.16,.002,.008,"bandpass",2600,0,c,2))},frame(i){if(!oe)return;let t=oe.currentTime;jf.g.gain.setTargetAtTime(i.wind*this.va,t,.2),jf.f.frequency.setTargetAtTime(380+i.wind*1500,t,.2),Sm.g.gain.setTargetAtTime(i.eng,t,.3),wm.g.gain.setTargetAtTime(i.hum,t,.4),Qf.g.gain.setTargetAtTime((i.sea||0)*this.va,t,.35),Qf.f.frequency.setTargetAtTime(340+(i.sea||0)*2600,t,.4)}};var pM="https://uitwqjlrogdzrbtygcaa.supabase.co",mM="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Mh=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(pM,mM,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("nafas-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),o=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!o||c.at>o.at)&&(o=c);let a=this.partner;this.partner=o,(!o||a&&a.cid!==o.cid)&&this.drop(),o&&(!a||a.cid!==o.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!o,a,o)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&(this.send("ping",performance.now()),this.best&&(this.best*=1.01))},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",[e,Date.now()]);return}if(t==="pong"){let n=(performance.now()-e[0])/1e3;if(this.rtt=this.rtt*.6+n*.4,this.me==="l"){let s=e[1]+n*500-Date.now();(this.best===void 0||n<this.best*1.15)&&(this.best=n,this.off=this.off===void 0?s:this.off*.5+s*.5)}return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){if(/^testroom/.test(this.room))return null;try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){if(!/^testroom/.test(this.room))try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};var Ea=Object.keys(Lt),Rm=["ground","dive","chute","plane"],Cm=["","reload","switch","bolt","throw","heal","punch","revive","pick"],zn=i=>Math.round(i*100)/100,gs=i=>Math.round(i*10)/10,bh=class{constructor(t,e,n,s,r){if(this.n=t,this.S=e,this.me=n,this.mate=s,this.host=r,this.q=[],this.t=0,this.k=0,this.zt=0,this.last=performance.now(),r||(e.iid=5e5),e.live=1,s.own=0,!r)for(let o of e.A)o.bot&&(o.own=0)}pack(t){let e=t.guns[t.cur],n=t.guns[t.cur===0?1:0],s=t.act;return[t.id,zn(t.x),zn(t.y),zn(t.z),zn(t.yaw),zn(t.pitch),gs(t.vx),gs(t.vz),(t.aim?1:0)|(t.sprint?2:0)|(t.air?4:0)|(t.down?8:0)|(t.swim?16:0)|(t.ads>.5?32:0)|Rm.indexOf(t.mode)<<6|t.stance<<8|(t.vest?t.vest.l:0)<<10|(t.helm?t.helm.l:0)<<12|t.pack<<14|(e?Ea.indexOf(e.k)+1:0)<<16|(n?Ea.indexOf(n.k)+1:0)<<20,Math.round(t.hp),s?Cm.indexOf(s.n):0,s?gs(s.d):0,t.cur,e?(e.sc?1:0)|(e.supp?2:0):0,s&&s.k||0]}unpack(t){let e=this.S.A[t[0]];if(!e||e.own||!e.alive)return;let n=t[8],s=performance.now();e.n={x:t[1],y:t[2],z:t[3],t:s},(e.nt===void 0||Math.hypot(e.x-t[1],e.z-t[3])>9||e.mode==="plane")&&(e.x=t[1],e.y=t[2],e.z=t[3]),e.nt=s,e.tyaw=t[4],e.tp=t[5],e.vx=t[6],e.vz=t[7],e.aim=n&1,e.sprint=n&2?1:0,e.air=n&4?1:0,e.down=n&8?1:0,e.swim=n&16?1:0,e.tads=n&32?1:0;let r=Rm[n>>6&3];r==="chute"&&e.mode!=="chute"&&(e.cht=this.S.t),e.mode=r,e.stance=n>>8&3;let o=n>>10&3,a=n>>12&3;e.vest=o?{l:o,d:e.vest&&e.vest.l===o?e.vest.d:100}:null,e.helm=a?{l:a,d:e.helm&&e.helm.l===a?e.helm.d:100}:null,e.pack=n>>14&3;let l=n>>16&15,c=n>>20&15,h=t[12],f=(m,g,y)=>{let p=Ea[g-1];if(!g){e.guns[m]=null;return}if((!e.guns[m]||e.guns[m].k!==p)&&(e.guns[m]=er(p,1)),y!==void 0&&(e.guns[m].supp=y&2?1:0,!Lt[p].sc)){let d=y&1?"rds":null;!!e.guns[m].sc!=!!d&&(e.guns[m].sc=d)}};e.cur=l?h:-1,l&&f(h,l,t[13]),f(h===0?1:0,c),e.hp=t[9];let u=Cm[t[10]];u&&(!e.act||e.act.n!==u)?e.act={n:u,t:0,d:t[11]||1,k:t[14]||0,net:1,need:1}:u||(e.act=null)}smooth(t){let e=performance.now(),n=1-Math.exp(-t*11),s=1-Math.exp(-t*16);for(let r of this.S.A){if(r.own||!r.n||!r.alive)continue;let o=Math.min(.25,(e-r.n.t)/1e3);r.x+=r.vx*t,r.z+=r.vz*t,r.x+=(r.n.x+r.vx*o-r.x)*n,r.z+=(r.n.z+r.vz*o-r.z)*n,r.y+=(r.n.y-r.y)*n,r.yaw=kn(r.yaw+kn(r.tyaw-r.yaw)*s),r.pitch+=(r.tp-r.pitch)*s,r.ads+=Math.max(-t*5,Math.min(t*5,(r.tads||0)-r.ads)),r.act&&(r.act.t+=t,r.act.t>r.act.d&&(r.act=r.act.n==="heal"?{...r.act,t:r.act.d*.5}:null))}}ev([t,e,n,s,r]){let o=this.S,a=this.q;t==="shot"&&e.own?(!e.bot||Math.hypot(e.x-this.mate.x,e.z-this.mate.z)<320)&&this.n.send("f",[e.id,Ea.indexOf(n),s.map(zn),r.map(l=>Math.round(l*1e4)/1e4)],1):t==="nethit"?a.push(["h",e.id,gs(n),s?s.id:-1,r.k,r.part,r.dir&&r.dir.map(zn),Math.round(r.D||0)]):t==="kill"&&e.own?a.push(["k",e.id,n?n.id:-1,s,r.dir?r.dir.map(zn):0,r.part,Math.round(r.D||0),e.dmg|0]):t==="gone"?a.push(["g",e]):t==="spawn"?a.push(["i",e.id,e.k,e.n,e.l,zn(e.x),zn(e.y),zn(e.z),zn(e.a),e.g]):t==="box"&&e?a.push(["b",zn(e.x),zn(e.y),zn(e.z),e.a,e.n]):t==="threw"&&e.own?a.push(["n",e.id,n.k,...[n.x,n.y,n.z,n.vx,n.vy,n.vz,n.t].map(zn)]):t==="revive"&&!e.own?a.push(["r",e.id]):t==="drop"&&this.host?a.push(["d",gs(e.x),gs(e.z),gs(e.g),e.a]):t==="down"&&e.own&&a.push(["w",e.id,n?n.id:-1,s])}send(t){let e=this.S;if(this.t-=t,this.zt-=t,this.q.length&&!(this.qt>performance.now())){this.qt=performance.now()+50;let s=this.q.splice(0,40);this.sq=(this.sq||0)+1,this.n.send("e",s)}if(this.t>0)return;this.t=this.n.direct()?.066:.11,this.k++;let n={p:[this.pack(this.me)]};if(this.host){let s=this.mate;if(e.A.filter(o=>o.bot&&o.alive&&o.own&&o.mode!=="plane").map(o=>[Math.hypot(o.x-s.x,o.z-s.z),o]).filter(o=>o[0]<(o[1].mode==="ground"?380:640)).sort((o,a)=>o[0]-a[0]).forEach(([o,a],l)=>{let c=l<6&&o<120?1:o<180?2:5;(this.k+a.id)%c===0&&n.p.push(this.pack(a))}),this.zt<=0){this.zt=.8;let o=e.zone;n.z=[o.x,o.z,o.r,o.nx,o.nz,o.nr,o.x0,o.z0,o.r0,o.sd,o.dps,o.t].map(gs).concat(o.mode,o.ph,gs(e.plane.s||0)),n.al=e.A.filter(a=>a.alive).map(a=>a.id)}}this.n.send("s",n,1)}got(t,e){let n=this.S,s=n.A;if(this.last=performance.now(),t==="s"){for(let r of e.p)this.unpack(r);if(e.z&&!this.host){let r=n.zone,o=e.z;if(["x","z","r","nx","nz","nr","x0","z0","r0","sd","dps","t"].forEach((l,c)=>r[l]=o[c]),r.mode!==o[12]&&!(r.mode==="hold"&&o[12]==="go")&&n.ev("zone",o[12]),r.mode=o[12],r.ph=o[13],n.plane.on){let l=n.plane,c=o[14]-(l.s||0);Math.abs(c)>12&&(l.s=o[14],l.x=l.sx+l.dx*l.s,l.z=l.sz+l.dz*l.s)}let a=new Set(e.al);for(let l of s)l.bot&&l.alive&&(a.has(l.id)?l.mis=0:(l.mis=(l.mis||0)+1)>2&&this.mk(l,null,"zone",0,1,0))}return}if(t==="f"){let r=s[e[0]],o=Ea[e[1]];if(!r||!r.alive)return;r.aimT=n.t+1;let a=r.guns[r.cur];if(a&&a.k!==o)return;n.shoot(r,o,e[2],e[3],Lt[o],0,1),r.nf=n.t,n.ev("shot",r,o,e[2],e[3]),this.host&&n.noise(r,a&&a.supp?45:260);return}if(t==="e")for(let r of e){let o=r[0];if(o==="h"){let a=s[r[1]];if(a&&a.own&&a.alive){let l=s[r[3]]||null,c=r[5]===0?a.helm:r[5]===1?a.vest:null;c&&Lt[r[4]]&&(c.d-=r[2],c.d<=0&&(r[5]===0?a.helm=null:a.vest=null,n.ev("broke",a,r[5]))),n.hurt(a,r[2],l,r[4],r[5],r[6],r[7])}}else if(o==="k"){let a=s[r[1]];a&&a.alive&&(this.mk(a,s[r[2]]||null,r[3],r[4],r[5],r[6]),a.dmg=r[7])}else if(o==="g"){let a=n.items.get(r[1]);a&&n.unspawn(a)}else if(o==="i")n.items.has(r[1])||(n.live=0,n.spawn(r[2],r[5],r[6],r[7],{id:r[1],n:r[3],l:r[4],a:r[8],g:r[9]}),n.live=1);else if(o==="b")n.boxes.push({x:r[1],y:r[2],z:r[3],a:r[4],n:r[5]});else if(o==="n")n.nade.push({a:s[r[1]],k:r[2],x:r[3],y:r[4],z:r[5],vx:r[6],vy:r[7],vz:r[8],t:r[9],ghost:1});else if(o==="r"){let a=s[r[1]];a&&a.own&&a.down&&n.ev("revive",a,this.mate)}else if(o==="d")n.drop={x:r[1],z:r[2],y:190,g:r[3],t:0,a:r[4],on:1},n.ev("drop",n.drop);else if(o==="w"){let a=s[r[1]];a&&(a.down=1,n.ev("down",a,s[r[2]]||null,r[3]))}}}mk(t,e,n,s,r,o){let a=this.S;t.alive=0,t.hp=0,t.down=0,t.act=null,t.dieT=a.t,t.rank=a.alive()+1,e&&e!==t&&e.team!==t.team&&e.kills++,a.ev("kill",t,e,n,{dir:s||null,D:o,part:r}),a.check()}gone(){let t=this.S;if(this.me.alive&&this.me.down&&t.ev("revive",this.me,null),this.mate.alive&&(this.mate.alive=0,this.mate.hp=0,this.mate.dieT=t.t-99),!this.host){this.host=1,t.host=!0,t.zone.mode==="hold"&&t.nextZone();for(let e of t.A)if(e.bot){e.own=1,e.drop=e.drop||{x:e.x,z:e.z,h:0},e.jt=t.t;for(let n of e.guns)n&&(e.inv[Lt[n.k].a]=60)}}t.check()}};var Im={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},$i={slow:{c:[70,45,40,17],f:[70,45,40,17],y:[200,200,200,200],look:80},mid:{c:[100,60,55,24],f:[100,60,55,24],y:[300,300,300,300],look:100},fast:{c:[150,85,75,34],f:[140,80,70,30],y:[400,400,400,340],look:140}},gM={v:2,lv:0,vol:.9,vs:100,va:100,assist:1,side:1,g:null,fps:0,res:0,sh:1,gr:1,col:0,br:100,fov:62,aa:1,sf:0,gy:0,lb:1,ap:1,ef:1,vb:1,bs:100,bo:100,c:$i.mid.c,f:$i.mid.f,y:$i.mid.y,look:100},et=(()=>{let i={};try{i=JSON.parse(Im.get("nafas_cfg")||"{}")||{}}catch{}let t=Object.assign(JSON.parse(JSON.stringify(gM)),i);if(i.v!==2){t.v=2;let e=(i.sens||1)*100,n=(i.ads||.8)/.8;t.c=[e,e*.6*n,e*.55*n,e*.24*n].map(Math.round),t.f=[...t.c],t.g=i.q===1?2:i.q===0?0:null}delete t.sens,delete t.ads,delete t.q;for(let e of["c","f","y"])(!Array.isArray(t[e])||t[e].length!==4)&&(t[e]=[...$i.mid[e]]);return t})(),Sh=()=>Im.set("nafas_cfg",JSON.stringify(et)),wh=[{q:0,small:1,res:.72,dpr:1.15,sm:640,span:17,hi:5,low:18,na:13,ns:30,gm:520,gR:12,gs:1.18,fx:220,tree:24,cell:44,item:22,lo:.45,bt:14,mo:26},{q:0,small:0,res:.82,dpr:1.35,sm:1024,span:22,hi:8,low:28,na:16,ns:38,gm:900,gR:16,gs:1.04,fx:300,tree:32,cell:58,item:28,lo:.5,bt:24,mo:52},{q:1,small:0,res:.85,dpr:1.75,sm:1536,span:34,hi:12,low:40,na:24,ns:50,gm:1900,gR:24,gs:.92,fx:420,tree:46,cell:75,item:38,lo:.55,bt:40,mo:96},{q:1,small:0,res:1,dpr:2.2,sm:2048,span:40,hi:18,low:60,na:30,ns:50,gm:3600,gR:34,gs:.84,fx:620,tree:64,cell:105,item:46,lo:.6,bt:60,mo:160}],Pm=["سلس","متوازن","عالي","فائق"],Th=[["كلاسيك",[1.02,.22,1,0]],["ملوّن",[1.3,.28,.7,0]],["واقعي",[.84,.32,.8,0]],["ناعم",[.95,.04,.9,.035]],["سينمائي",[.88,.46,2,-.012]]];function nd(i){let t={...wh[i]};et.sh===2&&(t.sm=Math.min(2048,t.sm*1.5),t.span*=1.15),t.noSh=et.sh===0,t.bd=t.gl=et.ef,et.ef||(t.mo=0,t.bt=6,t.fx=Math.round(t.fx*.55));let e=[0,1,1.7][et.gr]??1;return t.gm=Math.min(3600,Math.round(t.gm*e*e)),t.gR*=e?Math.sqrt(e)*(e>1?1.1:1):0,t}var _e=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},ed=0,xM=["الحساسية","الرسومات","التحكم","الصوت","معلومات"];function Lm(i){let t=ft("#pop");t.innerHTML="";let e=_e("div","ps set"),n=_e("header");n.append(_e("h2","",i.inGame?"الإعدادات والمباراة":"الإعدادات"));let s=_e("button","x","✕");s.setAttribute("aria-label","إغلاق"),s.onclick=i.close,n.append(s);let r=_e("div","sb"),o=_e("nav"),a=_e("div","sc");r.append(o,a),e.append(n,r),t.append(e);let l=_=>{Sh(),i.apply(_)},c=(_,M,w,S,v,b,E="%")=>{let T=_e("div","rowk"),A=_e("div","sld"),I=_e("button","","−"),P=_e("input"),L=_e("button","","+"),U=_e("output");P.type="range",P.min=S,P.max=v,P.step=b,P.value=M(),P.setAttribute("aria-label",_),I.setAttribute("aria-label","أقل"),L.setAttribute("aria-label","أكثر");let k=()=>{U.textContent=Math.round(P.value*100)/100+E,P.style.setProperty("--p",(P.value-S)/(v-S)*100+"%")},z=G=>{P.value=G,w(+P.value),k()};return P.oninput=()=>{w(+P.value),k()},I.onclick=()=>z(+P.value-Math.max(b,+((v-S)/100).toFixed(2))),L.onclick=()=>z(+P.value+Math.max(b,+((v-S)/100).toFixed(2))),k(),A.append(I,P,L,U),T.append(_e("span","",_),A),a.append(T),T},h=(_,M,w,S,v)=>{let b=_e("div","rowk"),E=_e("div","sg"),T=()=>[...E.children].forEach((I,P)=>I.classList.toggle("on",P===w()));M.forEach((I,P)=>{let L=_e("button","",I);L.onclick=()=>{S(P),T()},E.append(L)}),T();let A=_e("span","",_);return v&&A.append(_e("small","",v)),b.append(A,E),a.append(b),T},f=(_,M)=>{let w=_e("h3","",_);return M&&w.append(" ",_e("small","",M)),a.append(w),w},u=()=>{if(o.innerHTML="",xM.forEach((_,M)=>{let w=_e("button",M===ed?"on":"",_);w.onclick=()=>{ed=M,u()},o.append(w)}),i.inGame){let _=_e("button","lv","اطلع من المباراة");_.onclick=i.leave,o.append(_)}a.innerHTML="",a.scrollTop=0,[g,y,p,d,x][ed]()},m=["بدون منظار","منظار السلاح","النقطة الحمرا","منظار 4×"];function g(){let _=["slow","mid","fast"],w=h("ضبط سريع",["بطيئة","متوسطة","سريعة","على كيفي"],()=>{let A=_.findIndex(I=>["c","f","y"].every(P=>et[P].every((L,U)=>L===$i[I][P][U]))&&et.look===$i[I].look);return A<0?3:A},A=>{if(A>2)return;let I=$i[_[A]];et.c=[...I.c],et.f=[...I.f],et.y=[...I.y],et.look=I.look,l("sens"),u()}),S=(A,I)=>m.forEach((P,L)=>c(P,()=>et[A][L],U=>{et[A][L]=U,l("sens"),w()},1,I,1));f("حساسية الكاميرا","لما تسحب إصبعك وما عم تضرب"),S("c",300),f("الحساسية وإنت بتضرب","لما تسحب لتثبّت السلاح والرصاص طالع"),S("f",300),f("الجيروسكوب","بتصوّب بتحريك التلفون نفسه");let v=_e("p","cr");h("التشغيل",["مطفي","وإنت مصوّب بس","دايماً"],()=>et.gy,async A=>{if(et.gy=A,l("gyro"),!A){v.textContent="";return}v.textContent="حرّك التلفون شوي لنفحصه.";let I=await i.gyro();v.isConnected&&(v.textContent=I?"الجيروسكوب شغّال على تلفونك.":"تلفونك ما بعث أي حركة. ممكن ما فيه جيروسكوب، أو المتصفح مانعه.")}),a.append(v),S("y",400),f("النظر الحر","زر العين جنب الخريطة: بتلف الكاميرا بدون ما يلف اللاعب"),c("سرعة النظر الحر",()=>et.look,A=>{et.look=A,l("sens"),w()},1,300,1);let b=_e("div","rowk"),E=_e("button","go s","رجّع الأرقام الأصلية"),T=_e("button","go s","جرّبها بالتدريب");E.onclick=()=>{et.c=[...$i.mid.c],et.f=[...$i.mid.f],et.y=[...$i.mid.y],et.look=100,l("sens"),u()},T.onclick=i.train,b.append(E),i.inGame||b.append(T),b.classList.add("two"),a.append(b)}function y(){let _=()=>et.g??i.auto,M=_e("p","cr"),w=()=>{M.textContent=wh[_()].q!==i.Q||_()===0!=!!i.small?i.inGame?"خامات هاي الدرجة بتشتغل أول ما تطلع من المباراة.":"هاي الدرجة بدها إعادة فتح اللعبة.":"",S.classList.toggle("hide",!M.textContent||!!i.inGame)},S=_e("button","go","أعد الفتح الآن");S.onclick=()=>location.reload();let v=()=>{l("gfx"),w()};h("درجة الرسم",Pm,_,b=>{et.g=b,v()},i.auto===_()?"هاي المناسبة لتلفونك":"المناسبة لتلفونك: "+Pm[i.auto]),a.append(M,S),w(),h("عدد الإطارات",["30 ثابت","60","أقصى إشي"],()=>[30,60,0].indexOf(et.fps),b=>{et.fps=[30,60,0][b],l("fps")},"على 60 اللعبة بتخفّف دقة الصورة لتضل سريعة"),h("دقة الصورة",["تلقائي","60%","80%","100%"],()=>[0,.6,.8,1].indexOf(et.res),b=>{et.res=[0,.6,.8,1][b],l("res")}),h("لون الصورة",Th.map(b=>b[0]),()=>et.col,b=>{et.col=b,l("col")}),c("السطوع",()=>et.br,b=>{et.br=b,l("col")},60,150,1),h("الظلال",["بدون","عادية","دقيقة"],()=>et.sh,b=>{et.sh=b,l("gfx")}),h("العشب",["بدون","عادي","كثيف"],()=>et.gr,b=>{et.gr=b,l("gfx")}),h("المؤثرات",["خفيفة","كاملة"],()=>et.ef,b=>{et.ef=b,l("gfx")},"غبار، وهج الشمس، عصافير، وظروف الرصاص"),h("تنعيم الحواف",["مطفي","شغّال"],()=>et.aa,b=>{et.aa=b,l("aa")},"بيتغيّر لما تفتح اللعبة من جديد"),c("اتساع الكاميرا",()=>et.fov,b=>{et.fov=b,l("fov")},54,78,1,"°"),h("عدّاد الإطارات عالشاشة",["مخفي","ظاهر"],()=>et.sf,b=>{et.sf=b,l("ui")})}function p(){let _=(M,w,S,v=["مطفي","شغّال"])=>h(M,v,()=>et[w],b=>{et[w]=b,l("ui")},S);_("مساعدة التصويب","assist","بتبطّئ الكاميرا فوق العدو وبتساعدك تلحقه"),_("أخد الأغراض لحاله","ap","رصاص وعلاج ودروع لما تقرّب عليها"),h("الكاميرا فوق كتف",["يمين","شمال"],()=>et.side>0?0:1,M=>{et.side=M?-1:1,l("ui")}),_("كبسة نار عالشمال","lb","",["مخفية","ظاهرة"]),_("اهتزاز التلفون","vb","لما تنصاب، ولما تقتل"),c("حجم الكبسات",()=>et.bs,M=>{et.bs=M,l("ui")},75,130,1),c("وضوح الكبسات",()=>et.bo,M=>{et.bo=M,l("ui")},25,100,1)}function d(){c("الصوت العام",()=>Math.round(et.vol*100),_=>{et.vol=_/100,l("vol")},0,100,1),c("خطوات اللاعبين",()=>et.vs,_=>{et.vs=_,l("vol")},0,200,5),c("أصوات الجو",()=>et.va,_=>{et.va=_,l("vol")},0,200,5),a.append(_e("p","cr","السماعات بتخليك تعرف من وين جاي الصوت: يمين، شمال، قريب، أو بعيد."))}function x(){f("الكيبورد"),a.append(_e("p","cr","WASD مشي، Shift ركض، شمال الفارة نار، يمينها تصويب، C قرفص، Z انبطح، R تلقيم، F خود، H علاج، G قنبلة، M خريطة، Tab شنطة، Alt نظر حر.")),f("المصادر"),a.append(_e("p","cr","الأشخاص من مكتبة Microsoft Rocketbox (رخصة MIT، حقوق 2020 Microsoft)، والحركة من مكتبة CMU للحركة (mocap.cs.cmu.edu)، والمحرك three.js. الجزيرة والأسلحة والأصوات تصميمنا.")),a.append(_e("p","cr",i.gpu||""))}u()}var _o={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},ui=new URLSearchParams(location.search),wr=ui.has("test"),md=ui.get("room")||_o.get("mk_room"),dn=ui.get("p")||_o.get("mk_me")||"h",ji={h:"حمود",l:"لولو"},fo=dn==="h"?"l":"h";function vM(){try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";if(window.__gpu=e,i.getExtension("WEBGL_lose_context")?.loseContext(),/Adreno.*? [1-5]\d\d|Adreno.*? 6[01]\d|Mali-(T|G[1-4]\d\b|G5[12]\b)|SwiftShader/i.test(e))return 0;if(/Adreno.*? 6[1-4]\d|Mali-G5\d|PowerVR/i.test(e))return 1}catch{}return 2}window.WebGL2RenderingContext||(ft("#ldm").textContent="المتصفح ما بيدعم الرسم ثلاثي الأبعاد");var Ua=vM(),_d=ui.has("g")?+ui.get("g"):ui.has("q")?+ui.get("q")?2:0:et.g??Ua,Sr=wh[_d].q;(ui.has("q")||ui.has("g"))&&(et.g=_d);var Qi=nd(_d),Um=Qi.small,yM=window.__v?"?v="+window.__v:"",ka=matchMedia("(pointer:coarse)").matches||wr&&!ui.has("kb"),Ws,xs,Mr=0,Nh=1,Yt=new xh(ft("#c"),Qi,yM,et.aa);window.__view=Yt;function km(){let i=innerWidth,t=innerHeight;Mr=t>i*1.05;let e=ft("#app").style;Ws=Mr?t:i,xs=Mr?i:t,e.width=Ws+"px",e.height=xs+"px",e.transformOrigin="0 0",e.transform=Mr?`translateX(${i}px) rotate(90deg)`:"",Nh=Math.min(devicePixelRatio||1,Qi.dpr),Yt.size(Ws,xs,Nh)}var Vs=i=>Mr?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],Ki=Yt.scale=et.res||Qi.res;km();addEventListener("resize",()=>{km(),yo(!nn)});var ze,jt,ht=null,N=null,ue=null,Ze=null,pn=null,nn=0,ee={yaw:0,pitch:0},Na=[0,0],Ia=0,$n=0,bn=0,Ri={},vo=null,ns="",ts=0,br=null,Pi=null,Ci={m:0,w:0,k:0},Fn={me:0,o:0},po=null,Om=0,_M=.016,es=(i,t,e)=>(i&&i.name||i)+" "+(i&&i.tag?Qs(i)?e:t:i===ji.l?e:t),Bm=null,Hm=()=>{try{navigator.wakeLock&&!document.hidden&&navigator.wakeLock.request("screen").then(i=>Bm=i).catch(()=>{})}catch{}};function Dh(){if(!(!ka||wr)){Hm();try{let i=!document.fullscreenElement&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}}document.addEventListener("visibilitychange",()=>{!document.hidden&&Bm&&Hm()});var Gm=()=>{if(Yt.scoped)return 3;let i=ht&&N&&N.ads>.5&&bn&&ht.gun(N);return i?i.sc==="rds"?2:1:0},zh=(i,t)=>{let e=.0044*et[$n&&N&&N.mode==="ground"&&ht.gun(N)?"f":"c"][Gm()]/100*(br&&ka&&et.assist?.6:1);ee.yaw=kn(ee.yaw-i*e),ee.pitch=Kt(ee.pitch-t*e*.82,-1.35,1.25)},Eh=0,gd=0,Dm=0,MM=[1,1,1,.4],Nm=i=>{let t=i.rotationRate;if(!t||t.alpha==null)return;let e=performance.now(),n=Kt((e-Dm)/1e3,0,.05);if(Dm=e,gd++,!nn||!N||!N.alive||ns||!et.gy||en.on||et.gy===1&&!(bn&&N.ads>.25))return;let s=window.screen.orientation,r=Mr?90:((s?s.angle:window.orientation||0)+360)%360,o=f=>Math.abs(f)<.5?0:f,a=t.beta,l=t.alpha;r===90?(a=t.alpha,l=-t.beta):r===270?(a=-t.alpha,l=t.beta):r===180&&(a=-t.beta,l=-t.alpha);let c=Gm(),h=et.y[c]/100*MM[c]*.01745*n;ee.yaw=kn(ee.yaw+o(a)*h),ee.pitch=Kt(ee.pitch+o(l)*h,-1.35,1.25)};async function Md(){if(et.gy&&!Eh){try{window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()}catch{}addEventListener("devicemotion",Nm),Eh=1}else!et.gy&&Eh&&(removeEventListener("devicemotion",Nm),Eh=0);let i=gd;return await new Promise(t=>setTimeout(t,1200)),gd>i+3}var en={on:0,y:0,p:0},bd=(i,t)=>{let e=.005*et.look/100;en.y=Kt(en.y-i*e,-3.05,3.05),en.p=Kt(en.p-t*e*.8,-1.2,1.2)};{let i=ft("#lz"),t=ft("#look"),e=ft("#joy"),n=null,s=[0,0],r=null,o=null,a=(h,f)=>{let u=h-s[0],m=f-s[1],g=Math.hypot(u,m);Ia=m<-62&&Math.abs(u)<-m*.75?1:0;let y=g>44?44/g:1;e.children[1].style.transform=`translate(${u*y}px,${m*y}px)`;let p=Kt((g-7)/34,0,1)/(g||1);Na=[-u*p,-m*p],e.classList.toggle("run",!!Ia)};i.addEventListener("pointerdown",h=>{if(ne.unlock(),n!==null)return;n=h.pointerId;try{i.setPointerCapture(n)}catch{}let[f,u]=Vs(h);s=[Kt(f,78,Ws*.36),Kt(u,96,xs-64)],e.style.left=s[0]-60+"px",e.style.top=s[1]-60+"px",e.style.bottom="auto",e.classList.add("on"),a(f,u)}),i.addEventListener("pointermove",h=>{h.pointerId===n&&a(...Vs(h))});let l=h=>{h.pointerId===n&&(n=null,Na=[0,0],Ia=0,e.classList.remove("on","run"),e.children[1].style.transform="",e.style.left=e.style.top=e.style.bottom="")};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),t.addEventListener("pointerdown",h=>{if(ne.unlock(),h.pointerType==="mouse"&&nn&&!ka){document.pointerLockElement!==t?t.requestPointerLock?.():h.button===0?$n=1:h.button===2&&(bn=!bn);return}if(r===null){r=h.pointerId,o=Vs(h);try{t.setPointerCapture(r)}catch{}}}),t.addEventListener("pointermove",h=>{if(document.pointerLockElement===t){(Ri.AltLeft?bd:zh)(h.movementX*.55,h.movementY*.55),en.on=Ri.AltLeft?1:0;return}if(h.pointerId!==r)return;let[f,u]=Vs(h);zh(f-o[0],u-o[1]),o=[f,u]});let c=h=>{h.pointerType==="mouse"&&h.button===0&&($n=0),h.pointerId===r&&(r=null)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",h=>h.preventDefault())}var oi=(i,t,e,n)=>{let s=ft(i),r=null,o=null;s.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),ne.unlock(),r===null){r=l.pointerId,o=Vs(l);try{s.setPointerCapture(r)}catch{}s.classList.add("dn"),t&&t()}}),s.addEventListener("pointermove",l=>{if(l.pointerId!==r||!n)return;let c=Vs(l);zh(c[0]-o[0],c[1]-o[1]),o=c});let a=l=>{l.pointerId===r&&(r=null,s.classList.remove("dn"),e&&e())};s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a)};{let i=ft("#bE"),t=null,e;i.addEventListener("pointerdown",s=>{if(s.preventDefault(),s.stopPropagation(),t===null){t=s.pointerId,e=Vs(s);try{i.setPointerCapture(t)}catch{}en.on=1,i.classList.add("dn")}}),i.addEventListener("pointermove",s=>{if(s.pointerId!==t)return;let r=Vs(s);bd(r[0]-e[0],r[1]-e[1]),e=r});let n=s=>{s.pointerId===t&&(t=null,en.on=0,i.classList.remove("dn"))};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}oi("#bF",()=>$n=1,()=>$n=0,1);oi("#bL",()=>$n=1,()=>$n=0,1);oi("#bA",()=>{bn=!bn},null,1);oi("#bJ",()=>N.in.jump=1);oi("#bC",()=>ht.setStance(N,N.stance===1?0:1));oi("#bZ",()=>ht.setStance(N,N.stance===2?0:2));oi("#bR",()=>ht.reload(N));oi("#bH",()=>Vm());oi("#bG",()=>ts=1,()=>{ts&&jt.nk&&ht.throwN(N,jt.nk),ts=0},1);oi("#bB",()=>Sd());oi("#mmb",()=>wd());oi("#bX",()=>Fh());oi("#bO",()=>Pd(1));var Vm=()=>{let i=jt.hk||["drink","aid","medkit","bandage"].find(t=>N.inv[t]);i&&(bn=0,ht.heal(N,i))},Sd=()=>{if(ns==="bag")return fi();ns="bag",jt.bag(ht,N,fi)},wd=()=>{if(ns==="map")return fi();ns="map"},fi=()=>{ns="",ft("#pop").innerHTML=""},bM=(i,t)=>{let e=t.getBoundingClientRect(),n,s;Mr?(n=(i.clientY-e.top)/e.height,s=1-(i.clientX-e.left)/e.width):(n=(i.clientX-e.left)/e.width,s=(i.clientY-e.top)/e.height),vo=[n*1200-600,s*1200-600],ne.play("tap",.5),Ze&&pn.send("mk",vo.map(Math.round))};addEventListener("keydown",i=>{if(!nn||i.repeat||!N)return;document.body.classList.add("kb");let t=i.code;Ri[t]=1,t==="Space"?(N.mode==="plane"?Fh():N.in.jump=1,i.preventDefault()):t==="KeyC"?ht.setStance(N,N.stance===1?0:1):t==="KeyZ"?ht.setStance(N,N.stance===2?0:2):t==="KeyR"?ht.reload(N):t==="KeyF"?Fh()||La[0]&&ht.take(N,La[0]):/^Digit[123]$/.test(t)?ht.sel(N,+t[5]-1):t==="KeyX"?(ht.sel(N,-1),N.cur=-1):t==="KeyH"?Vm():t==="KeyG"?ts=1:t==="KeyM"?wd():t==="Tab"?(i.preventDefault(),document.exitPointerLock?.(),Sd()):t==="Escape"&&fi()});addEventListener("keyup",i=>{Ri[i.code]=0,i.code==="KeyG"&&ts&&(jt.nk&&ht.throwN(N,jt.nk),ts=0)});document.addEventListener("mouseup",i=>{i.button===0&&($n=0)});var La=[],uo=null;function Fh(){return uo?(uo(),1):0}function Wm(){uo=null;let i="";if(!N.alive)return"";let t=N.y-ze.terr(N.x,N.z);return N.mode==="plane"?ht.plane.s>205&&(i="اقفز",uo=()=>{ht.jump(N),N.yaw=ee.yaw}):N.mode==="dive"?t<225&&(i="افتح المظلة",uo=()=>N.in.jump=1):ue&&ue.alive&&ue.down&&!N.down&&Math.hypot(ue.x-N.x,ue.z-N.z)<1.8&&!(N.act&&N.act.n==="revive")&&(i="أسعف "+ue.name,uo=()=>{N.act=null,bn=0,ht.setStance(N,1),ht.doAct(N,"revive",8,{b:ue})}),i}function qm(i,t){ht=new Co(ze,t,i),fi(),vo=null,$n=bn=ts=0,po=null,Om=0,br=null,ft("#ls").innerHTML="",jt.lsK=jt.wpK="",ft("#kf").innerHTML="",jt.msg("","",0);for(let[,e]of jt.nm)e.remove();jt.nm.clear(),Yt.wipe(),Yt.cy=void 0,Yt.fov=void 0,window.__S=ht}function Oa(i,t,e){if(nn=1,Pi=null,Ze=null,qm({lv:e,host:!i||dn==="h"},t),Yt.setWorld(ze,["morning","noon","evening","morning"][t%4]),i){let n=ht.add({name:ji.h,tag:"h",team:0}),s=ht.add({name:ji.l,tag:"l",team:0});N=dn==="h"?n:s,ue=dn==="h"?s:n}else N=ht.add({name:ji[dn],tag:dn,team:0}),ue=null;ht.fill(Yh),i&&(Ze=new bh(pn,ht,N,ue,dn==="h")),ee.yaw=ht.plane.a,ee.pitch=-.35,Uh(1),jt.msg("الطيارة فوق الجزيرة","افتح الخريطة، اختار وين تنزل، واكبس اقفز",5),window.__diag&&!wr&&__diag("nafas",`start duo ${i?1:0} lv ${e} q ${Sr} ${window.__gpu||""} ${Ws}x${xs}`)}function yo(i){Yt.scale=i?Sr?1:.95:Ki,Yt.size(Ws,xs,i?Math.min(devicePixelRatio||1,Sr?2:1.5):Nh)}var Xm=0;function Td(i){if(i==="gfx"||i==="all"){let t=et.g??Ua,e=nd(t);Xm=e.q!==Sr||!!e.small!=!!Um?1:0,e.q===Sr&&(Qi=e,Yt.opt(e),Nh=Math.min(devicePixelRatio||1,e.dpr),Ki=et.res||e.res,xo=go=0,yo(!nn))}if(i==="res"&&(Ki=et.res||Qi.res,xo=go=0,yo(!nn)),(i==="col"||i==="all")&&Yt.grade((Th[et.col]||Th[0])[1],et.br/100),(i==="fov"||i==="all")&&(Yt.fov0=et.fov),(i==="vol"||i==="all")&&(ne.set(et.vol),ne.vs=et.vs/100,ne.va=et.va/100),(i==="gyro"||i==="all")&&Md(),i==="fps"&&(xo=go=0,Pa=0),i==="ui"||i==="all"){let t=document.body.style;t.setProperty("--bs",et.bs/100),t.setProperty("--bo",et.bo/100),document.body.classList.toggle("nl",!et.lb),ft("#fps").classList.toggle("hide",!et.sf)}}function Uh(i){i&&yo(0),ft("#hud").classList.toggle("hide",!i),ft("#menu").classList.toggle("hide",i),document.body.classList.toggle("play",!!i)}var SM=["بأزرار W A S D، ومع Shift بتركض","حرّك الفارة. كبسة عالشاشة بتمسكها","امشي لعندهم واكبس F","اكبس R","يمين الفارة بيقرّب، وشمالها بيضرب","اكبس C","اكبس H. لا تتعالج وحدا شايفك"],Ym=[["حرّك العصا لتمشي","لفوق للآخر بتركض"],["لف الكاميرا","اسحب إصبعك عالنص اليمين"],["خود السلاح والرصاص","امشي لعندهم، واكبس على اسم السلاح بالقائمة"],["عبّي السلاح","كبسة التلقيم الدائرية"],["صوّب وصيب الأهداف الثلاثة","كبسة المنظار بتقرّب، والرصاصة بتضرب. فيك تسحب وإنت كابس"],["اقعد قرفصة","كبسة القرفصة بتخليك أدق وأصعب عليهم"],["عالج حالك","إشارة الزائد. لا تتعالج وحدا شايفك"]];function za(){nn=1,ue=null,Ze=null,qm({lv:0,free:1,noPlane:1,loot:!1},7),ht.zone.mode="end",ht.zone.r=700,Yt.setWorld(ze,"morning"),N=ht.add({name:ji[dn],tag:dn,team:0,mode:"ground"});let i=wM();N.x=i[0],N.z=i[1],N.y=ze.ground(N.x,N.z),ee.yaw=N.yaw=i[2],ee.pitch=0;let t=(n,s)=>{let r=N.x+Math.sin(i[2])*n+Math.cos(i[2])*s,o=N.z+Math.cos(i[2])*n-Math.sin(i[2])*s;return[r,ze.ground(r,o,99),o]},e=t(6,0);ht.spawn("ar",e[0],e[1]+.02,e[2],{g:er("ar")});for(let n=0;n<3;n++){let s=t(6.4,n*.5-.5);ht.spawn("a556",s[0],s[1]+.02,s[2],{n:30})}for(let n=0;n<3;n++){let s=t(24+n*5,(n-1)*6);ht.add({name:"هدف",tag:"b"+(n+1),bot:1,dummy:1,own:1,mode:"ground",x:s[0],y:s[1],z:s[2],yaw:i[2]+Math.PI,hc:n,sk:0,hp:60})}Pi={i:0,t:0,y:ee.yaw,d:0,x:N.x,z:N.z},Uh(1),Zm()}function wM(){let i=null,t=-1;for(let e=0;e<900;e++){let n=Math.sin(e*12.9898)*43758.5453%1*380,s=Math.sin(e*78.233)*12543.123%1*380,r=e;if(ze.terr(n,s)<5)continue;let o=1;for(let a=0;a<42&&o;a+=3)for(let l of[-8,-4,0,4,8]){let c=n+Math.sin(r)*a+Math.cos(r)*l,h=s+Math.cos(r)*a-Math.sin(r)*l;if(ze.slope(c,h)>.22||Math.abs(ze.terr(c,h)-ze.terr(n,s))>2.6||ze.slide({x:c,z:h},1,ze.terr(c,h)+.3,ze.terr(c,h)+2)){o=0;break}}if(o)return[n,s,r%6.283]}return[We[0].x,We[0].z,0]}var Zm=()=>{let i=ft("#tu"),t=Ym[Pi.i];i.classList.toggle("hide",!t),t&&(i.children[0].textContent=Bs(t[0]),i.children[1].textContent=Bs(ka?t[1]:SM[Pi.i]||t[1])),document.querySelectorAll(".pu").forEach(n=>n.id!=="bH"&&n.classList.remove("pu"));let e={3:"#bR",5:"#bC"}[Pi.i];e&&ft(e).classList.add("pu")};function TM(i){let t=Pi;t.t+=i;let e=()=>{t.i++,t.t=0,ne.play("ok",.6),t.i===5&&ht.spawn("bandage",N.x+.5,N.y+.02,N.z+.5,{n:5}),t.i===6&&(N.hp=45,N.inv.aid=Math.max(1,N.inv.aid||0)),Zm(),t.i>=Ym.length&&(_o.set("nafas_tr",1),jt.msg("جاهز للجزيرة","اطلع من كبسة الإعدادات أو استنى شوي",4),setTimeout(()=>Pi===t&&Fa(),4200))};t.d+=Math.abs(kn(ee.yaw-t.y)),t.y=ee.yaw;let n=t.i;(n===0&&Math.hypot(N.x-t.x,N.z-t.z)>2.5||n===1&&t.d>1.2||n===2&&N.guns[0]&&N.inv.a556||n===3&&N.guns[0]&&N.guns[0].n>0||n===4&&ht.A.filter(s=>s.dummy&&s.alive).length===0||n===5&&N.stance===1||n===6&&N.hp>70)&&e(),n>=4&&(N.inv.a556||0)<10&&(N.inv.a556=60)}function Fa(){if(Ze&&pn.send("bye",1),Xm){location.reload();return}nn=0,Pi=null,Ze=null,fi(),ft("#tu").classList.add("hide"),document.exitPointerLock?.(),Ad(),Uh(0),Rd()}var mo=(i,t)=>{let e=kn(Math.atan2(i-N.x,t-N.z)-ee.yaw);return-Math.sin(e)*.85},qs=(i,t)=>Math.hypot(i-N.x,t-N.z),kh=(i,t)=>Kt(1-i/t,0,1)**1.6;Yt.onStep=(i,t)=>{if(!N||!nn)return;let e=i===N,n=e?.16:.55*kh(qs(i.x,i.z),34);if(n<.015)return;let s=i.y-ze.terr(i.x,i.z),r=Yt.floor(i.x,i.z,i.y+.05)[0],o=e?0:mo(i.x,i.z);ne.play("step",n*(i.sprint?1.25:i.stance?.4:1)*(r==="a"?1.5:1),o,r,.05),i.sprint&&(i.gk=!i.gk)&&ne.play("gear",e?.1:n*.5,o,0,.1)};Yt.onBit=(i,t,e)=>{if(!N||!nn)return;let n=e*(i.k?.5:.3)*kh(qs(i.x,i.z),i.k?14:9);n>.012&&ne.play(i.k?"magd":"shell",n,mo(i.x,i.z),t,.035)};Yt.onFly=(i,t)=>{let e=.5*kh(qs(i,t),75);e>.02&&ne.play("flut",e,mo(i,t))};var id=i=>et.vb&&navigator.vibrate?.(i);addEventListener("click",i=>{let t=i.target.closest?.("button,a");t&&!t.closest("#hud")&&(ne.unlock(),ne.play("tap",.45))},!0);var sd=2,rd=0,Da=0,Ah=200,od=0;function EM(i){if(Da=Math.max(0,Da-i),N.mode==="plane"||N.mode==="dive")return 0;if(od-=i,od<0){od=.7;let r=200;for(let o=0;o<16;o++)for(let a of[8,22,45,80,130])if(a<r&&ze.terr(N.x+Math.sin(o*.3927)*a,N.z+Math.cos(o*.3927)*a)<0){r=a;break}ze.terr(N.x,N.z)<0&&(r=2),Ah=r}let t=ne.va,e=Yt.time==="evening",n=Yt.ci?.45:1;if(sd-=i,sd<0&&t){if(sd=e?5+Math.random()*7:1.6+Math.random()*5,Ah<110&&Math.random()<.5)ne.play("gull",.16*t*n*(1-Ah/150),(Math.random()-.5)*1.7);else if(!Da){let r=0;for(let o of ze.trees)if(o.k!==3&&Math.abs(o.x-N.x)<45&&Math.abs(o.z-N.z)<45&&++r>14)break;r>1&&ne.play("chirp",(.05+r*.006)*t*n*(.6+Math.random()*.6),(Math.random()-.5)*1.8)}}e&&t&&(rd-=i,rd<0&&(rd=.62+Math.random()*.5,ne.play("cric",.05*t*n,Math.sin(ht.t*.05)*.7)));let s=.5+.5*Math.sin(ht.t*.72+Math.sin(ht.t*.23)*1.4);return .13*(1-Ah/200)**2*(.35+.65*s*s)*n}function AM(){let i=ht.evs;if(i.length){ht.evs=[];for(let t of i){let[e,n,s,r,o]=t;Ze&&Ze.ev(t);let a=Yt.event(ht,t,N),l=(h,f,u,m,g)=>{let y=qs(h[0],h[2]),p=u*kh(y,f);p>.01&&ne.play(m,p,mo(h[0],h[2]),g)},c=n&&n.x!==void 0?[n.x,n.y,n.z]:null;if(e==="shot"){let h=ht.gun(n),f=n===N?0:qs(n.x,n.z),u=h&&h.supp;if(ne.gun(s,f,n===N?0:mo(n.x,n.z),u),u||(n.shotT=ht.t,f<160&&(Da=14)),n===N&&Lt[s].bolt&&h.n>0&&ne.play("bolt",.4),n!==N&&f>4&&n.team!==N.team){let m=[N.x-r[0],N.y+1.3-r[1],N.z-r[2]],g=m[0]*o[0]+m[1]*o[1]+m[2]*o[2];g>0&&Math.hypot(m[0]-o[0]*g,m[1]-o[1]*g,m[2]-o[2]*g)<2.2&&setTimeout(()=>ne.play("whiz",.5,(Math.random()-.5)*1.4),g/Lt[s].v*1e3)}}else if(e==="impact")a==="a"?l(n,34,.5,"splash"):l(n,34,.4,a==="m"?"ping":"imp",a),(a==="c"||a==="m")&&Math.random()<.22&&l(n,40,.35,"rico");else if(e==="flesh")n===N?ne.play("flesh",.8):l(s,26,.35,"flesh");else if(e==="mark")n===N&&(jt.mark(r),ne.play(r===0?"head":"mark",.8));else if(e==="hurt")n===N&&(jt.hurt(o.dir,ee.yaw),ne.play("hurt",r?.7:.35),r&&(Yt.shk=Math.min(1,Yt.shk+.35)),id(r?45:15));else if(e==="broke")n===N&&jt.msg(s===0?"الخوذة انكسرت":"الدرع انكسر","",1.6,1);else if(e==="kill")jt.feed(s,n,r,s===N||n===N||s===ue),s===N&&n!==N&&(jt.mark(0,1),ne.play("kill",.8),id([22,40,30]),nn&&!n.dummy&&jt.msg("قتلت "+n.name,N.kills+(N.kills>10||N.kills===1?" قتل":" قتلى"),1.8)),n===N&&RM(s,r),n===ue&&(jt.msg(es(ue,"مات","ماتت"),"كمّل عنكم الاثنين",3,1),N.alive||setTimeout(()=>xd(),1600));else if(e==="down")jt.msg(n===N?"وقعت!":es(n,"وقع","وقعت"),n===N?"ازحف لورا ساتر، "+(ue?es(ue,"بيقدر يسعفك","بتقدر تسعفك"):""):(n.tag==="l"?"روح لعندها":"روح لعنده")+" واكبس أسعف",4,1),n===N&&(bn=0,ne.play("land",1));else if(e==="revive")n.own&&(n.down=0,n.hp=30,n.stance=1,ne.play("ok",.7),jt.msg("رجعت للمعركة","",2));else if(e==="land")l(c,30,n===N?.3:.5,s>3?"land":"step");else if(e==="jump"||e==="vault"||e==="stance")l(c,20,.4,"cloth");else if(e==="reload")l(c,22,.55,"reload");else if(e==="switch")l(c,14,.4,"sw");else if(e==="dry")n===N&&ne.play("dry",.6);else if(e==="pick")n===N&&ne.play("pick",.6);else if(e==="full")n===N&&jt.msg("الشنطة مليانة","ارمي إشي أو دوّر على شنطة أكبر",1.6);else if(e==="hpfull")n===N&&jt.msg("صحتك ما بتحتاج هاد هلأ","",1.4);else if(e==="heal")l(c,12,.5,s==="drink"?"sip":"heal");else if(e==="healed")n===N&&ne.play("ok",.5);else if(e==="pin")l(c,16,.6,"pin");else if(e==="threw"||e==="whoosh")l(c,14,.5,"whoosh");else if(e==="bounce")l(n,30,.5,"bounce");else if(e==="boom"){let h=qs(n[0],n[2]);setTimeout(()=>ne.play("boom",Math.max(.08,1.1/(1+h/25)),mo(n[0],n[2])),h/.34),h<11&&N.alive&&(ne.deaf(1-h/11),id(120)),Da=25}else e==="smoke"?l(n,40,.5,"smoke"):e==="punched"?l(c,20,.7,"punch"):e==="splash"?l(n,40,.5,"splash"):e==="chute"?(n===N&&ne.play("chute",.8),n===N&&jt.msg("","",0)):e==="jumped"?n===N&&(ee.pitch=-.5,jt.msg("سقوط حر","لقدام بتبعد، ولتحت بتنزل أسرع. المظلة بتفتح لحالها",4.5)):e==="zone"?(ne.play("zone",.5),n==="go"&&jt.msg("المنطقة عم تضيق","خليك جوا الدائرة البيضا",3)):e==="drop"?jt.msg("طيارة إمداد","صندوق بدخان أحمر فيه أقوى سلاح ودرع",4):e==="win"&&(N.alive||ue&&ue.alive)&&setTimeout(()=>xd(1),1500)}}}function RM(i,t){if(bn=$n=0,fi(),Om=ht.t,po=null,Pi){za();return}jt.msg(i&&i!==N?es(i,"قتلك","قتلتك"):"انتهت",i&&i!==N?Lt[t]?`بسلاح ${Lt[t].n} من ${Math.round(N.lastD||Math.hypot(i.x-N.x,i.z-N.z))} م`:"":t==="zone"?"المنطقة لحقتك":"",4,1),ne.play("lose",.6),ue&&ue.alive?setTimeout(()=>{po=ue,jt.msg("عم تراقب "+ue.name,"",3)},3200):setTimeout(()=>xd(),3400)}var zm=0;function xd(i){if(!nn||ft("#rs")||zm===ht)return;zm=ht;let t=ht.A.filter(r=>r.team===N.team),e=i||t.some(r=>r.rank===1),n=e?1:Math.min(...t.map(r=>r.rank||1));e||(n=Math.max(2,n)),Ci.m++,e&&Ci.w++,Ci.k+=N.kills,Ci.b=Math.min(Ci.b||99,n),_o.set("nafas_st",JSON.stringify(Ci)),pn&&pn.load("nafas/stats").then(r=>{r=r||{};let o=r[dn]=r[dn]||{m:0,w:0,k:0};o.m++,o.k+=N.kills,e&&o.w++,ue&&dn==="h"&&(r.t=r.t||{m:0,w:0},r.t.m++,e&&r.t.w++),pn.save("nafas/stats",r)}),ne.play(e?"win":"tap",.8),document.exitPointerLock?.(),fi(),ft("#pop").innerHTML=`<div class="ps" id="rs"><h1 class="${e?"win":""}">${e?"آخر نَفَس إلك!":"المركز "+n}</h1><p>${e?ue?"إنتو آخر اثنين واقفين عالجزيرة":"إنت آخر واحد واقف عالجزيرة":"من "+ht.A.length+" لاعب"}</p><dl><div><dt>قتل</dt><dd>${N.kills}</dd></div><div><dt>ضرر</dt><dd>${Math.round(N.dmg)}</dd></div><div><dt>عشت</dt><dd>${CM(N.alive?ht.t:N.dieT)}</dd></div>${ue?`<div><dt>قتل ${ue.name}</dt><dd>${ue.kills}</dd></div>`:""}</dl><div class="rw"><button class="go" id="r1">مباراة جديدة</button><button class="go s" id="r2">القائمة</button></div></div>`;let s=!!Ze;ft("#r1").onclick=()=>{let r=Ze;Fa(),r?Cd(1):Oa(0,Ed(),et.lv)},ft("#r2").onclick=Fa,window.__diag&&!wr&&__diag("nafas",`end rank ${n} kills ${N.kills} t ${ht.t|0} fps ${yd|0} scale ${Yt.scale.toFixed(2)} duo ${s?1:0}`)}var CM=i=>(i/60|0)+":"+String(Math.floor(i%60)).padStart(2,"0"),Ed=()=>1+Math.floor(Math.random()*1e6),Aa=0,ad=0,ld=0,PM=()=>{let i=N.in,t=Na[0],e=Na[1];Ri.KeyW&&(e=1),Ri.KeyS&&(e=-1),Ri.KeyA&&(t=1),Ri.KeyD&&(t=-1),i.x=t,i.z=e,i.run=(Ia||Ri.ShiftLeft)&&!bn?1:0;let n=ns!=="";i.fire=$n&&!n&&!ts?1:0,i.ads=bn&&!n?1:0,N.pk=(N.pk||0)+((Ri.KeyE?1:0)-(Ri.KeyQ?1:0)-(N.pk||0))*.2,bn&&(N.sprint||!ht.gun(N)||N.act&&/reload|heal|throw/.test(N.act.n)&&Lt[ht.gun(N).k].sc)&&(ht.gun(N)||(bn=0)),N.act&&N.act.n==="heal"&&i.fire&&(i.fire=0)};function IM(i){let t=Yt.cam.position,e=Yt.dir;if(!e||!N.alive)return;if(Math.abs(en.y)+Math.abs(en.p)>.03){N.pt=null,br=null;return}let n=Yt.fp||Yt.scoped?.3:Yt.cd+.3,s=[t.x+e[0]*n,t.y+e[1]*n,t.z+e[2]*n],r=ze.ray(s[0],s[1],s[2],...e,500),o=ht.hitA(s[0],s[1],s[2],...e,r.t,N,N.team),a=o?o.t:r.t;if(N.pt=[s[0]+e[0]*a,s[1]+e[1]*a,s[2]+e[2]*a],ad-=i,ad<=0){ad=.12;let l=null,c=.075/Yt.zm+.012,h=ht.eye(N);for(let f of ht.A){if(!f.alive||f===N||f.team===N.team||f.mode==="plane"||qs(f.x,f.z)>170)continue;let m=[f.x-t.x,f.y+[1.1,.8,.3][f.stance]-t.y,f.z-t.z],g=Math.hypot(...m),y=Math.acos(Kt((m[0]*e[0]+m[1]*e[1]+m[2]*e[2])/g,-1,1))-.35/g;y<c&&!ht.smoky(h,[f.x,f.y+1,f.z])&&ze.sees(h,[f.x,f.y+[1.3,.9,.3][f.stance],f.z])&&(l=f,c=y)}br=l}if(br&&ka&&et.assist&&ht.gun(N)&&($n||bn)){let l=br,c=Math.atan2(l.x-t.x,l.z-t.z),h=Math.atan2(l.y+[1.15,.8,.3][l.stance]-t.y,qs(l.x,l.z)),f=Math.min(1,i*($n?2.6:1.6));ee.yaw=kn(ee.yaw+Kt(kn(c-ee.yaw),-.05,.05)*f),ee.pitch+=Kt(h-ee.pitch,-.04,.04)*f*.7}}function LM(){let t=ee.pitch+.17,n=[...N.hand||ht.eye(N)],s=[Math.sin(ee.yaw)*Math.cos(t)*17+N.vx*.5,Math.sin(t)*17,Math.cos(ee.yaw)*Math.cos(t)*17+N.vz*.5];for(let r=0;r<46;r++){let o=n.map((l,c)=>l+s[c]*.05);s[1]-=.49,r%3&&Yt.fx.trail(o,[n[0]-o[0],n[1]-o[1],n[2]-o[2]],.05+r*.007,.02,[1.7,.85,.12],1);let a=Math.hypot(o[0]-n[0],o[1]-n[1],o[2]-n[2]);if(ze.ray(...n,(o[0]-n[0])/a,(o[1]-n[1])/a,(o[2]-n[2])/a,a).hit)break;n=o}Yt.fx.add(1,n[0],n[1]+.15,n[2],0,0,0,.55,.55,.02,[2,1.2,.4],1)}var Ra=0,Rh=0,Ch=0,Ph=0;function DM(i){Ph=Kt(Ph+(N.sprint?i/7:-i/5),0,1);let t=N.alive&&!N.down&&N.mode==="ground"&&N.ads>.6&&ht.gun(N)?1:0,e=t*(Yt.scoped?.00115:.0017)*[1,.62,.3][N.stance]*(1+1.6*Ph)*(Math.hypot(N.vx,N.vz)>.5?1.5:1);Ra+=i*(1+.7*Ph);let n=(Math.sin(Ra*1.15)+.45*Math.sin(Ra*.43+1))*e,s=(Math.sin(Ra*1.9+.6)*.8+.4*Math.sin(Ra*.7))*e,r=1-Math.exp(-i*7),o=Rh+(n-Rh)*r,a=Ch+(s-Ch)*r;ee.yaw=kn(ee.yaw+o-Rh),ee.pitch=Kt(ee.pitch+a-Ch,-1.35,1.25),Rh=o,Ch=a}var Ca=0;function NM(i){for(DM(i),Aa=Math.min(Aa+i,.12);Aa>=1/60;){Aa-=1/60;for(let s of ht.A)!s.bot&&s.own&&(s.px=s.x,s.py=s.y,s.pz=s.z);if(N.alive&&(PM(),N.yaw=ee.yaw,N.pitch=ee.pitch,N.stance0=N.stance),ht.step(1/60),N.rp||N.ry)ee.pitch=Kt(ee.pitch+N.rp,-1.35,1.25),ee.yaw=kn(ee.yaw+N.ry),Ca+=N.rp*.55,N.rp=N.ry=0;else if(Ca>0&&ht.t>N.nf+.08){let s=Math.min(Ca,Ca*.14+4e-4);Ca-=s,ee.pitch-=s}}if(AM(),!nn)return;Ze&&(Ze.smooth(i),Ze.send(i),performance.now()-Ze.last>14e3&&!pn.online()&&(jt.msg(es(ue,"طلع من اللعبة","طلعت من اللعبة"),"كمّل لحالك",4),Ze.gone(),Ze=null));let t=Aa*60,e=1-Math.exp(-i*9),n=1-Math.exp(-i*15);for(let s of ht.A){if(s.mode==="plane"){s.rx=void 0,s===N&&(s.rx=s.x,s.ry_=s.y,s.rz=s.z);continue}if(s.own&&!s.bot){s.rx=s.px+(s.x-s.px)*t,s.rz=s.pz+(s.z-s.pz)*t;let r=s.py+(s.y-s.py)*t;s.ry_=s.air||s.mode!=="ground"||s.clip||s.ry_===void 0||Math.abs(r-s.ry_)>.8?r:s.ry_+(r-s.ry_)*n}else(s.rx===void 0||Math.hypot(s.x-s.rx,s.z-s.rz)>4)&&(s.rx=s.x,s.rz=s.z,s.ry_=s.y),s.alive&&s.own&&(s.rx+=s.vx*i,s.rz+=s.vz*i),s.rx+=(s.x-s.rx)*(s.own?e:1),s.rz+=(s.z-s.rz)*(s.own?e:1),s.ry_+=(s.y-s.ry_)*(s.clip||s.mode!=="ground"?1:n)}if(Pi&&TM(i),N.alive)if(ld-=i,ld<=0&&N.mode==="ground"&&!N.down){ld=.22,La=ht.near(N.x,N.y,N.z,1.9).filter(r=>ze.sees([N.x,N.y+.9,N.z],[r.x,r.y+.3,r.z])).sort((r,o)=>(Lt[o.k]?1:0)-(Lt[r.k]?1:0)||Math.hypot(r.x-N.x,r.z-N.z)-Math.hypot(o.x-N.x,o.z-N.z));let s=et.ap&&!N.act&&La.find(r=>(!Lt[r.k]||!Pi)&&ht.useful(N,r)&&!(N.dropped&&N.dropped.has(r.id))&&Math.hypot(r.x-N.x,r.z-N.z)<1.5);s&&ht.take(N,s),jt.list(ht,N,La.filter(r=>ht.items.has(r.id)).slice(0,5))}else N.mode!=="ground"&&jt.list(ht,N,[]);else jt.list(ht,N,[])}var Fm="";function zM(i){let t=po&&po.alive?po:N;if(t!==N&&(ee.yaw=kn(ee.yaw)),!en.on){let c=Math.exp(-i*11);en.y*=c,en.p*=c,Math.abs(en.y)<.002&&(en.y=0),Math.abs(en.p)<.002&&(en.p=0)}let e={yaw:ee.yaw+en.y,pitch:Kt(ee.pitch+en.p,-1.4,1.35),side:et.side};t.mode==="plane"&&(e.pitch=Math.min(e.pitch,.2)),Yt.frame(ht,t,i,e),N.alive&&IM(i),ts&&jt.nk&&N.alive&&LM();let n=Wm(),s=n||"";s!==Fm&&(Fm=s,ft("#bX").textContent=Bs(s),ft("#bX").classList.toggle("hide",!s));let r=Yt.cam;if(jt.frame(ht,N,ue,{yaw:ee.yaw+en.y,py:ee.yaw,ads:bn,scoped:Yt.scoped,foe:br&&ht.gun(N),mark:vo,ppr:xs/(2*Math.tan(Yt.fov*.00873))},i),ue&&ue.alive&&ue.rx!==void 0&&t===N){let c=Yt.fo.clone().set(ue.rx,ue.ry_+2.1,ue.rz).project(r);jt.name(ue,c.z<1?[(c.x*.5+.5)*Ws,(.5-c.y*.5)*xs]:null)}else ue&&jt.name(ue,null);ns==="map"&&(Yt.fr%6===0||!ft("#map"))&&jt.big(ht,N,ue,ee.yaw,vo,bM,fi),N.alive&&N.hp<30&&!N.down&&(cd-=i,cd<0&&(cd=.85,ne.play("beat",.5)));let o=ht.plane,a=o.on?Math.hypot(o.x-N.x,o.y-N.y,o.z-N.z):999,l=ht.zone.r<690?Math.abs(Math.hypot(N.x-ht.zone.x,N.z-ht.zone.z)-ht.zone.r):999;ne.frame({wind:N.mode==="dive"?.5:N.mode==="chute"?.16:N.mode==="plane"?.1:.035,eng:N.mode==="plane"?.7:.55*Math.exp(-a/90),hum:N.out?.1:.12*Math.exp(-l/12),sea:EM(i)})}var cd=0,hi=null;function Ad(){ht=new Co(ze,3,{free:1,noPlane:1,loot:!1}),ht.zone.mode="end",ht.zone.r=700,hi||(hi=[-98.113,-117.242,-.369]),yo(1);let i=(e,n,s)=>{let r=hi[0]+Math.cos(hi[2])*n,o=hi[1]-Math.sin(hi[2])*n,a=ht.add({name:ji[e],tag:e,team:0,mode:"ground",x:r,z:o,y:ze.ground(r,o),yaw:hi[2]+(n?-n*.3:-.25)});return a.guns[0]=er(s,1),a.guns[0].sc=s==="ar"?"rds":null,a.cur=0,a.vest={l:2,d:220},a.pack=1,a.rx=a.x,a.ry_=a.y,a.rz=a.z,a},t=pn&&pn.online();N=i(dn,t?.55:0,dn==="h"?"ar":"smg"),t&&i(fo,-.55,fo==="h"?"ar":"smg"),Yt.setWorld(ze,"morning"),Yt.fx.p.length=0,Yt.fov=void 0}function vd(i){ht.t+=i;for(let h of ht.A)h.pitch=-.03;let t=ht.t*.12,e=hi[2],n=3,s=.95+Math.sin(t)*.1,r=hi[0]+Math.sin(e)*n+Math.cos(e)*s*0,o=hi[1]+Math.cos(e)*n,a=[r,N.y+1.35,o],l=[hi[0]-Math.cos(e)*0,N.y+1.02,hi[1]],c=Ws/xs>1.5?.85:.6;Yt.frame(ht,N,i,{cam:{p:a,l,sh:c},fov:40})}function Rd(){let i=ft("#menu"),t=pn&&pn.online();i.innerHTML=`<div id="mT"><a class="ic" href="../" aria-label="كل الألعاب"><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg><span dir="rtl">كل الألعاب</span></a><button class="ic" id="mO"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span dir="rtl">الإعدادات</span></button></div><div id="mL"><h1>آخر نَفَس</h1><p>${Yh} لاعب بيقفزوا معك من نفس الطيارة، وواحد بس بيضل.</p><button class="go" id="m1">العب</button><button class="go s" id="m2"></button><div class="sg" id="mD">${["سهل","عادي","صعب"].map((e,n)=>`<button data-i="${n}" class="${et.lv===n?"on":""}">${e}</button>`).join("")}</div><button class="go s" id="m3">تدريب قصير</button></div><div id="mS"></div>`,ft("#m1").onclick=()=>{if(ne.unlock(),Dh(),!_o.get("nafas_tr")&&!wr){za();return}Oa(0,Ed(),et.lv)},ft("#m2").onclick=()=>{ne.unlock(),Dh(),Cd(!Fn.me)},ft("#m3").onclick=()=>{ne.unlock(),Dh(),za()},ft("#mO").onclick=()=>Pd();for(let e of ft("#mD").children)e.onclick=()=>{et.lv=+e.dataset.i,Sh();for(let n of ft("#mD").children)n.classList.toggle("on",n===e);ne.play("tap",.5)};ft("#mS").textContent=Ci.m?`لعبت ${Ci.m}، فزت ${Ci.w}، قتلت ${Ci.k}`:"",Oh()}function Oh(){let i=ft("#m2");if(!i)return;let t=pn&&pn.online(),e=ji[fo];i.disabled=!t,i.innerHTML=`<span class="dot ${t?"on":""}"></span> ${md?t?Fn.me?Fn.o?"عم نبلّش":`عم نستنى ${e}. اكبس لتلغي`:Fn.o?es(e,"جاهز، يلا سوا","جاهزة، يلا سوا"):`العب سوا مع ${e}`:`سوا مع ${e} (${es(e,"مش فاتح","مش فاتحة").slice(e.length+1)} اللعبة)`:"اللعب سوا بيفتح من رابطكم الخاص"}`,i.classList.toggle("on",!!Fn.me)}function Cd(i){Fn.me=i?1:0,pn&&pn.send("rd",[Fn.me,et.lv]),Oh(),Jm()}function Jm(){if(dn==="h"&&Fn.me&&Fn.o&&!nn){let i=Ed();pn.send("go",[i,et.lv]),Fn.me=Fn.o=0,Oa(1,i,et.lv)}}function FM(i,t){if(i==="rd")Fn.o=t[0],nn&&!Ze&&t[0]&&jt.msg(es(ji[fo],"بده يلعب معك","بدها تلعب معك"),"اطلع للقائمة لما تخلص",3),Oh(),Jm();else if(i==="go")dn==="l"&&(Fn.me=Fn.o=0,Oa(1,t[0],t[1]));else if(i==="mk")vo=t,jt.msg(es(ji[fo],"حط علامة عالخريطة","حطت علامة عالخريطة"),"",2);else if(i==="bye"){if(Ze){jt.msg(es(ji[fo],"طلع من المباراة","طلعت من المباراة"),"كمّل لحالك",4);let e=Ze;Ze=null,e.gone()}}else Ze&&Ze.got(i,t)}function UM(){if(!(!md||!window.supabase||ui.has("nonet")))try{pn=new Mh(md,dn,{msg:FM,online:i=>{i||(Fn.o=0),nn||Ad(),i&&Fn.me&&pn.send("rd",[1,et.lv]),Oh()}}),window.__net=pn}catch(i){console.error(i)}}function Pd(i){ns="set",Lm({inGame:!!i,Q:Sr,small:Um,auto:Ua,gpu:window.__gpu?"كرت الرسم: "+window.__gpu:"",apply:Td,gyro:Md,close:fi,leave:Fa,train:()=>{fi(),ne.unlock(),Dh(),za()}})}var hd=0,Ih=0,ud=0,yd=40,Lh=0,fd=0,dd=3,pd=25,Pa=0,go=0,xo=0;function kM(i){if(et.res)return;let t=Qi.lo,e=Ki,n=et.fps;i<(n===60?50:27)&&e>t&&!xo?(go=Pa&&i<Pa*1.04?go+1:0,Pa=i,go>1?(xo=1,Ki=Math.min(Qi.res,e/.81)):Ki=Math.max(t,e*.9)):i>(n===30?29:n===60?57:52)&&e<(n?Qi.res:1)&&(Ki=Math.min(1,e*1.05),Pa=0),Ki!==e&&yo(0)}function $m(i){if(requestAnimationFrame($m),et.fps&&i-ud<1e3/et.fps-3)return;let t=Math.min(.1,(i-ud)/1e3||.016);if(ud=i,Km(t),!document.hidden){if(fd++,Lh+=t,dd-=t,et.sf&&(hd++,Ih+=t,Ih>.5&&(ft("#fps").textContent=Math.round(hd/Ih),hd=Ih=0)),dd<=0&&Lh>0){let e=fd/Lh;yd=e,fd=Lh=0,dd=2.2,nn&&kM(e)}pd-=t,pd<0&&nn&&(pd=120,window.__diag&&!wr&&__diag("nafas",`v2 fps ${yd|0} g ${et.g??Ua} cap ${et.fps} scale ${Ki.toFixed(2)}${xo?" cpu":""} calls ${Yt.r.info.render.calls} tri ${Yt.r.info.render.triangles/1e3|0}k ${window.__gpu||""}`))}}function Km(i){_M=i,ht&&(nn?((ns!=="set"||Ze)&&NM(i),nn&&zM(i)):vd(i))}ft("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),document.hidden||(et.g=Math.max(0,(et.g??Ua)-1),Sh()),window.__diag&&!wr&&__diag("nafas","context lost q "+Sr),setTimeout(()=>location.reload(),600)});Mm(dn==="l");if(dn==="l")for(let i of["#pop","#menu"])new MutationObserver(()=>bm(ft(i))).observe(ft(i),{childList:!0,subtree:!0});async function OM(){Object.assign(Ci,JSON.parse(_o.get("nafas_st")||"{}")),Td("all");let i=ft("#ldb");await Yt.load(t=>i.style.width=t*80+"%"),ze=new Wa(1),window.__W=ze,await new Promise(t=>setTimeout(t,20)),i.style.width="88%",Yt.setWorld(ze,"morning"),await document.fonts.ready,jt=new vh({},{sel:t=>ht.sel(N,N.cur===t?-1:t),take:t=>{let e=Lt[t.k];ht.take(N,t)}}),jt.mapImg(ze),UM(),Ad(),vd(.016),jt.ic=_m(Yt,[...Object.keys(Lt),"a556","a762","a9","a12","bandage","aid","medkit","drink","frag","smoke","rds","scope4","supp","ext","vest","helm","pack"]),vd(.016),i.style.width="100%",Rd(),Uh(0),ft("#ld").style.opacity=0,setTimeout(()=>ft("#ld").remove(),650),ui.has("noloop")||requestAnimationFrame($m),window.__ok=1}window.__t={tick:Km,start:Oa,training:za,leave:Fa,menu:Rd,get S(){return ht},get me(){return N},get mate(){return ue},look:ee,set joy(i){Na=i},set run(i){Ia=i},set fire(i){$n=i},set ads(i){bn=i},set nade(i){ts=i},hud:jt,view:Yt,ready:Cd,openBag:Sd,openMap:wd,shut:fi,settings:Pd,cfg:et,apply:Td,turn:zh,turnF:bd,fk:en,gyro:Md,get opt(){return Qi},get gs(){return Ki},get hudO(){return jt},get link(){return Ze},act:Fh,context:Wm};OM().catch(i=>{console.error(i),window.__diag&&__diag("nafas-err",String(i&&i.stack||i).slice(0,300)),ft("#ldm").textContent="صار خطأ بفتح اللعبة: "+(i&&i.message||i)});})();
