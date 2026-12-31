(()=>{var Cf=Object.defineProperty;var bm=(i,t,e)=>t in i?Cf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var wm=(i,t)=>{for(var e in t)Cf(i,e,{get:t[e],enumerable:!0})};var Pf=(i,t,e)=>bm(i,typeof t!="symbol"?t+"":t,e);var Zi=(i,t,e)=>i<t?t:i>e?e:i,Nn=(i,t,e)=>i+(t-i)*e,Us=(i,t,e)=>(e=Zi((e-i)/(t-i),0,1),e*e*(3-2*e)),ps=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},If=new Float32Array(65536);{let i=ps(77);for(let t=0;t<65536;t++)If[t]=i()}var fa=(i,t)=>If[(i&255)<<8|t&255],Fn=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),Nn(Nn(fa(e,n),fa(e+1,n),s),Nn(fa(e,n+1),fa(e+1,n+1),s),r)},Yc=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let o=0;o<e;o++)n+=Fn(i,t)*s,r+=s,i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n/r},Oe=[{n:"البلدة القديمة",x:-70,z:-190,r:105,k:"town",y:13},{n:"القلعة",x:45,z:15,r:46,k:"fort",y:37},{n:"المينا",x:262,z:286,r:78,k:"port",y:2.6},{n:"المعسكر",x:318,z:-62,r:72,k:"camp",y:11},{n:"قرية الزيتون",x:-285,z:45,r:82,k:"village",y:15},{n:"حارة البحر",x:-170,z:325,r:72,k:"sea",y:5},{n:"المدرسة",x:72,z:214,r:52,k:"school",y:9},{n:"المحجر",x:170,z:-318,r:62,k:"quarry",y:6},{n:"المزرعة",x:-282,z:-232,r:66,k:"farm",y:12},{n:"المحطة",x:132,z:-118,r:38,k:"gas",y:12}],Tm=[[4,0],[0,9],[9,3],[3,2],[2,6],[6,5],[5,4],[8,0],[7,9],[4,8],[1,9],[1,6]],pa=class{constructor(t=1){this.seed=t,this.H=new Float32Array(481*481),this.R=ps(1e3+t),this.blocks=[],this.cyl=[],this.trees=[],this.rocks=[],this.loot=[],this.homes=[],this.geo={},this.grid=new Map,this.roads=[],this.spawnProps=[],this.build()}base(t,e){let n=Math.atan2(e,t),s=Math.hypot(t,e),r=468+46*(Yc(Math.cos(n)*1.7+5,Math.sin(n)*1.7+5,3)-.5)*2+24*(Fn(Math.cos(n)*6+40,Math.sin(n)*6+40)-.5),o=Us(r+44,r-75,s),a=5+21*(Yc(t*.0042+3,e*.0042+8,5)-.28)+5*(Yc(t*.021,e*.021,3)-.5);a=Math.max(a,3.2+(a-3.2)*.3);let l=Math.exp(-(((t+120)*.6+(e-170)*.8)**2)/5200)*Math.exp(-(((t+120)*.8-(e-170)*.6)**2)/26e3);a+=l*24*(.7+.6*Fn(t*.02,e*.02));let c=Math.exp(-((t-230)**2+(e-110)**2)/9e3);a+=c*20*(.75+.5*Fn(t*.025,e*.025));let h=Math.exp(-((t+190)**2/9e3+(e+90)**2/3500));return a+=h*15,o*a+(1-o)*-13+(o>.02&&o<.9,0)}build(){let t=this.H;for(let e=0;e<481;e++)for(let n=0;n<481;n++){let s=n*2.5-600,r=e*2.5-600,o=this.base(s,r);for(let a of Oe){let l=Math.hypot(s-a.x,r-a.z),c=a.r*(a.k==="fort"?.8:1.05),h=a.k==="fort"?95:a.r*.75,f=Us(c+h,c,l);if(f>0){let u=a.y+(a.k==="town"||a.k==="village"?(Fn(s*.02+9,r*.02)-.5)*7:0);if(a.k==="port"){let d=Us(-6,10,440-(s*.62+r*.78));u=Nn(-6,a.y,d)}if(a.k==="quarry"){let d=l/a.r;u=a.y+(d>.55?5.5*Us(.55,.62,d):0)+(d>.85?7*Us(.85,.93,d):0)}o=Nn(o,u,a.k==="sea"&&o<2?f*.35:f)}}t[e*481+n]=o}this.makeRoads(),this.places(),this.pads(),this.nature(),this.index(),this.lootSpots()}hAt(t,e){return this.H[Zi(e,0,480)*481+Zi(t,0,480)]}terr(t,e){let n=(t+600)/2.5,s=(e+600)/2.5,r=Math.floor(n),o=Math.floor(s),a=n-r,l=s-o,c=this.hAt(r,o),h=this.hAt(r+1,o),f=this.hAt(r,o+1),u=this.hAt(r+1,o+1);return a+l<1?c+(h-c)*a+(f-c)*l:u+(f-u)*(1-a)+(h-u)*(1-l)}slope(t,e){return Math.hypot(this.terr(t+1.6,e)-this.terr(t-1.6,e),this.terr(t,e+1.6)-this.terr(t,e-1.6))/(2*1.6)}makeRoads(){for(let[s,r]of Tm){let o=Oe[s],a=Oe[r],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.ceil(l/9),h=[],f=-(a.z-o.z)/l,u=(a.x-o.x)/l,d=(Fn(s*3.3,r*7.1)-.5)*l*.32;for(let m=0;m<=c;m++){let x=m/c,p=Math.sin(x*Math.PI)*d+Math.sin(x*Math.PI*3)*l*.025,g=o.x+(a.x-o.x)*x+f*p,y=o.z+(a.z-o.z)*x+u*p,_=Oe[1],M=Math.hypot(g-_.x,y-_.z);if(s!==1&&M<105){let b=105/Math.max(M,1);g=_.x+(g-_.x)*b,y=_.z+(y-_.z)*b}h.push([g,y])}this.roads.push({P:h,w:s===1?1.7:2.6})}this.rd=new Float32Array(481*481).fill(99);let t=this.H,e=Float32Array.from(t),n=this.roads.map(s=>{let r=s.P.map(o=>this.terr(o[0],o[1]));for(let o=0;o<7;o++)r=r.map((a,l)=>l&&l<r.length-1?(r[l-1]+a*2+r[l+1])/4:a);return r});this.roads.forEach((s,r)=>{for(let o=0;o<s.P.length-1;o++){let[a,l]=s.P[o],[c,h]=s.P[o+1],f=11,u=Math.floor((Math.min(a,c)-f+600)/2.5),d=Math.ceil((Math.max(a,c)+f+600)/2.5),m=Math.floor((Math.min(l,h)-f+600)/2.5),x=Math.ceil((Math.max(l,h)+f+600)/2.5);for(let p=m;p<=x;p++)for(let g=u;g<=d;g++){let y=g*2.5-600,_=p*2.5-600,M=c-a,b=h-l,w=Zi(((y-a)*M+(_-l)*b)/(M*M+b*b),0,1),v=Math.hypot(y-a-M*w,_-l-b*w)-s.w,S=p*481+g;if(v<this.rd[S]){this.rd[S]=v;let E=Us(8,1,v);t[S]=Nn(e[S],Nn(n[r][o],n[r][o+1],w),E*.9)}}}})}roadD(t,e){let n=(t+600)/2.5,s=(e+600)/2.5,r=Math.floor(n),o=Math.floor(s),a=n-r,l=s-o,c=(h,f)=>Math.min(20,this.rd[Zi(f,0,480)*481+Zi(h,0,480)]);return Nn(Nn(c(r,o),c(r+1,o),a),Nn(c(r,o+1),c(r+1,o+1),a),l)}free(t,e,n){for(let s of this.homes)if(Math.hypot(s.x-t,s.z-e)<s.r+n)return!1;return!0}doorNear(t,e,n){let s=t.b;return s&&s.nodes.some(r=>{let o=Array.isArray(r)?r:[r.x,r.y,r.z],a=s.wp(o[0],o[1],o[2]);return Math.hypot(a[0]-e,a[2]-n)<2.3})}add(t,e,n,s,r={}){let o=Zc[t],a=r.w||o.w,l=r.d||o.d,c={t,x:e,z:n,yaw:s,w:a,d:l,r:Math.hypot(a,l)/2,o:r,i:this.homes.length,sd:this.R()*1e6|0};return this.homes.push(c),c}ring(t,e,n,s,r,o=60){for(let a of e){let l=Zc[a],c=Math.hypot(l.w,l.d)/2;for(let h=0;h<o;h++){let f=this.R()*6.283,u=Nn(n,s,Math.sqrt(this.R())),d=t.x+Math.cos(f)*u,m=t.z+Math.sin(f)*u;if(!this.free(d,m,c+(r?1.6:4))||this.roadD(d,m)<c*.75+1||this.terr(d,m)<2.2)continue;let x=Math.round((t.a||0)/1.5708+Math.floor(this.R()*4))*1.5708+(t.a||0)+(r?(this.R()-.5)*.1:(this.R()-.5)*.5);this.add(a,d,m,x);break}}}places(){let t=this.R,e=l=>Oe.find(c=>c.k===l),n=e("town");n.a=.2;let s=["apt","apt","house2","house2","house2","house2","house2","shop","shop","shop","house1","house1","house1","house1","house2","house1","shop","house2","house1","house1","house2","house1","apt","house1","shed","shed","house1","house2"];this.ring(n,s,8,96,1,160),n=e("village"),n.a=.6,this.ring(n,["house2","house1","house1","house2","house1","shop","house1","shed","house1","shed","house2"],6,72,0,90),n=e("sea"),n.a=1.1,this.ring(n,["house1","house1","shop","house2","house1","shed","house1","shed"],6,60,0,90),n=e("farm"),this.add("ware",n.x+22,n.z+14,.15),this.ring(n,["house2","house1","shed","shed","house1"],14,56,0,90),n=e("camp");let r=n.x,o=n.z;for(let l=0;l<3;l++)this.add("barr",r-34+l*24,o-34,1.5708);this.add("ware",r+34,o+22,0),this.add("house2",r-32,o+24,0),this.add("barr",r,o+30,0);for(let[l,c]of[[-60,-58],[60,-58],[60,56],[-60,56]])this.add("tower",r+l,o+c,0);n=e("port"),this.add("ware",n.x-34,n.z-16,-.66),this.add("ware",n.x-10,n.z-48,-.66),this.add("house1",n.x-58,n.z+18,-.66),this.add("tower",n.x-44,n.z+34,-.66),n=e("school"),this.add("school",n.x,n.z-4,.35),this.add("shed",n.x+26,n.z+28,.35),this.add("house1",n.x-34,n.z+26,.8),n=e("gas"),this.add("gas",n.x+16,n.z+13,-.55),this.add("shop",n.x-17,n.z+17,2.2),this.add("house1",n.x-4,n.z-27,.2),n=e("quarry"),this.add("ware",n.x-4,n.z+6,.5),this.add("shed",n.x+18,n.z-14,1.2),this.add("shed",n.x-22,n.z-12,.2),n=e("fort"),this.fort=n,this.add("keep",n.x,n.z,.4);let a=e("fort");for(let l=0;l<4;l++){let c=1.185+l*1.5708;this.add("ftower",n.x+Math.sin(c)*33,n.z+Math.cos(c)*33,.4)}for(let l=0;l<400&&this.lone===void 0|0&&(this.ln||0)<16;l++){let c=(t()-.5)*860,h=(t()-.5)*860,f=["house1","shed","house2","house1"][Math.floor(t()*4)],u=8;Oe.some(d=>Math.hypot(d.x-c,d.z-h)<d.r+45)||!this.free(c,h,60)||this.terr(c,h)<5||this.slope(c,h)>.2||this.roadD(c,h)<9||(this.add(f,c,h,t()*6.28),this.ln=(this.ln||0)+1)}}pads(){let t=this.H;for(let e of this.homes){let n=Math.cos(e.yaw),s=Math.sin(e.yaw),r=-99;for(let[f,u]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]]){let d=f*e.w/2,m=u*e.d/2;r=Math.max(r,this.terr(e.x+d*n+m*s,e.z-d*s+m*n)-(f?.5:0))}e.t!=="tower"&&(r=Math.max(r,1.6)),e.y=r;let o=e.r+9,a=Math.floor((e.x-o+600)/2.5),l=Math.ceil((e.x+o+600)/2.5),c=Math.floor((e.z-o+600)/2.5),h=Math.ceil((e.z+o+600)/2.5);for(let f=c;f<=h;f++)for(let u=a;u<=l;u++){let d=u*2.5-600-e.x,m=f*2.5-600-e.z,x=d*n-m*s,p=d*s+m*n,g=Math.hypot(Math.max(0,Math.abs(x)-e.w/2),Math.max(0,Math.abs(p)-e.d/2)),y=Us(8,2.7,g);if(y>0){let _=f*481+u;t[_]=Nn(t[_],r-.06,y)}}}for(let e of this.homes){e.y=this.terr(e.x,e.z)+.06;let n=new to(this,e.x,e.y,e.z,e.yaw,ps(e.sd));n.home=e,e.b=n,Zc[e.t].f(n,e),n.done()}this.compound()}put(t,e,n,s,r){let o=new to(this,t,r===void 0?this.terr(t,e):r,e,n,this.R);return s(o),o.done(),o}compound(){let t=this.R,e=m=>Oe.find(x=>x.k===m),n=e("camp"),s=(m,x,p,g,y,_,M)=>{let b=Math.hypot(p-m,g-x),w=Math.round(b/6),v=Math.atan2(p-m,g-x);for(let S=0;S<w;S++){let E=(S+.5)/w,T=Nn(m,p,E),C=Nn(x,g,E);if(M&&M(E)||this.homes.some(P=>{let D=T-P.x,U=C-P.z,z=Math.cos(P.yaw),N=Math.sin(P.yaw);return Math.abs(D*z-U*N)<P.w/2+2.2&&Math.abs(D*N+U*z)<P.d/2+2.2}))continue;let L=Math.min(this.terr(T+Math.sin(v)*3,C+Math.cos(v)*3),this.terr(T-Math.sin(v)*3,C-Math.cos(v)*3));this.put(T,C,v,P=>{P.box(-.16,-1.2,-b/w/2-.02,.16,y+(_===4?(t()-.5)*.22:0),b/w/2+.02,_,_===6?[.9,.9,.88]:[1,.97,.9]),_===6&&P.box(-.21,y,-b/w/2,.21,y+.12,b/w/2,6,[.8,.8,.78])},L)}},r=n.x,o=n.z,a=66;s(r-a,o-a,r+a,o-a,2.6,6,m=>Math.abs(m-.5)<.06),s(r+a,o-a,r+a,o+a,2.6,6),s(r+a,o+a,r-a,o+a,2.6,6,m=>Math.abs(m-.5)<.06),s(r-a,o+a,r-a,o-a,2.6,6,m=>Math.abs(m-.5)<.06);let l=(m,x,p)=>this.put(m,x,p,g=>{for(let y=0;y<4;y++)for(let _=0;_<6-(y>2?2:0);_++)g.box(-1.5+_*.5+y%2*.2,y*.24,-.22,-1.02+_*.5+y%2*.2,y*.24+.235,.22,14,[.52+t()*.06,.45,.3],{nc:1,d:1});g.solid(-1.5,0,-.24,1.6,.96,.24)});for(let m=0;m<9;m++)l(r+(t()-.5)*100,o+(t()-.5)*90,t()*6.28);for(let m of["port","gas","fort","quarry"]){let x=e(m);for(let p=0;p<3;p++){let g=x.x+(t()-.5)*x.r*1.2,y=x.z+(t()-.5)*x.r*1.2;this.terr(g,y)>1.5&&this.free(g,y,3)&&l(g,y,t()*6.28)}}let c=(m,x,p,g)=>this.put(m,x,g,y=>{y.box(-p/2,0,-p/2,p/2,p,p/2,8,[.92,.8,.62]);for(let _ of[-1,1])for(let M of[-1,1])y.box(_*p/2-.05,0,M*p/2-.05,_*p/2+.05,p+.02,M*p/2+.05,8,[.62,.5,.36],{nc:1,d:1})});for(let m of this.homes)if(m.t==="ware"||m.t==="barr"||m.t==="shed")for(let x=0;x<3;x++){let p=t()*6.28,g=m.r+1+t()*3,y=m.x+Math.cos(p)*g,_=m.z+Math.sin(p)*g;this.free(y,_,1.2)&&this.terr(y,_)>1&&c(y,_,.9+t()*.5,t()*6)}n=e("port");let h=[[.55,.16,.12],[.12,.3,.42],[.16,.38,.26],[.7,.46,.14],[.42,.42,.42],[.3,.14,.1]],f=(m,x,p,g)=>this.put(m,x,p,y=>{for(let _=0;_<g;_++){let M=h[Math.floor(t()*6)],b=_*2.6;t()<.3&&!_?(y.box(-1.22,b,-3,-1.14,b+2.59,3,9,M),y.box(1.14,b,-3,1.22,b+2.59,3,9,M),y.box(-1.22,b+2.5,-3,1.22,b+2.59,3,9,M),y.box(-1.14,b,2.92,1.14,b+2.5,3,9,M),y.box(-1.14,b,-3,1.14,b+.08,2.92,8,[.6,.5,.4]),y.lootAt(0,b+.1,1.4)):y.box(-1.22,b,-3,1.22,b+2.59,3,9,M);for(let v of[-1,1])for(let S of[-1,1])y.box(v*1.2-.06,b,S*2.98-.06,v*1.2+.06,b+2.6,S*2.98+.06,9,M.map(E=>E*.7),{nc:1,d:1})}});for(let m=0;m<4;m++)for(let x=0;x<6;x++){if(t()<.22)continue;let p=-26+x*11+(t()-.5),g=-6+m*9,y=n.x+p*.79+g*.61+12,_=n.z-p*.61+g*.79;this.terr(y,_)>1.7&&this.free(y,_,4.2)&&f(y,_,2.48+(t()<.15?.3:0),t()<.4?2:1)}for(let m=0;m<4;m++){let x=Oe[7].x+(t()-.5)*60,p=Oe[7].z+(t()-.5)*60;this.free(x,p,5)&&f(x,p,t()*6,1)}this.put(n.x+46,n.z+60,-.67,m=>{m.box(-22,-5,-4,22,1.7,10,6,[.85,.84,.8]),m.box(-3,-5,10,3,1.5,44,8,[.7,.6,.48]);for(let x=0;x<7;x++)for(let p of[-1,1])m.box(p*3-.16,-6,13+x*5-.16,p*3+.16,2.3,13+x*5+.16,8,[.5,.4,.3],{d:1})},0);let u=e("sea");this.jetty(u);for(let[m,x]of[["village",15],["farm",13],["sea",7],["town",9]]){let p=e(m);for(let g=0;g<x;g++){let y=t()*6.28,_=p.r*(.55+t()*.75),M=p.x+Math.cos(y)*_,b=p.z+Math.sin(y)*_,w=y+1.5708+(t()<.4?1.57:0),v=9+t()*14,S=M+Math.cos(w)*v,E=b+Math.sin(w)*v;this.terr(M,b)<3||this.terr(S,E)<3||this.roadD(M,b)<4||this.roadD(S,E)<4||this.roadD((M+S)/2,(b+E)/2)<4||s(M,b,S,E,1,4)}}let d=e("fort");for(let m=0;m<4;m++){let x=1.185+m*1.5708,p=x+1.5708,g=33,y=(E,T)=>[d.x+Math.sin(E)*g,d.z+Math.cos(E)*g],_=y(x),M=y(p),b=M[0]-_[0],w=M[1]-_[1],v=Math.hypot(b,w),S=Math.atan2(b,w);for(let E=0;E<8;E++){let T=.11+(E+.5)/8*.78,C=_[0]+b*T,L=_[1]+w*T;if(m%2===0&&(E===3||E===4)){E===3&&this.put(_[0]+b*.5,_[1]+w*.5,S,D=>D.box(-.7,3.1,-3.7,.7,5,3.7,4,[.95,.9,.8]),this.terr(C,L));continue}let P=(m*3+E*5)%7===0;this.put(C,L,S,D=>{let U=P?1.6+t()*.8:4.2,z=v*.78/8/2+.02;if(D.box(-.7,-2,-z,.7,U,z,4,[.95,.9,.8]),!P)for(let N=-1;N<2;N+=2)D.box(.38,U,N*z*.5-.5,.7,U+.7,N*z*.5+.5,4,[.95,.9,.8])})}}}jetty(t){let e=Math.hypot(t.x,t.z),n=t.x/e,s=t.z/e,r=e;for(;this.terr(n*r,s*r)>.9&&r<560;)r+=1;this.put(n*r,s*r,Math.atan2(n,s),o=>{o.box(-1.3,1.05,-4,1.3,1.22,26,8,[.75,.64,.5]);for(let a=0;a<7;a++)for(let l of[-1,1])o.box(l*1.25-.11,-5,-2+a*4.4-.11,l*1.25+.11,1.7,-2+a*4.4+.11,8,[.45,.36,.27],{d:1})},0)}nature(){let t=this.R,e=(s,r,o)=>{for(let a of this.homes){let l=s-a.x,c=r-a.z;if(Math.abs(l)>a.r+4||Math.abs(c)>a.r+4)continue;let h=Math.cos(a.yaw),f=Math.sin(a.yaw);if(Math.abs(l*h-c*f)<a.w/2+o&&Math.abs(l*f+c*h)<a.d/2+o)return!1}return this.roadD(s,r)>o*.6},n=(s,r,o,a)=>{let l=this.terr(r,o);this.trees.push({k:s,x:r,y:l-.08,z:o,s:a,a:t()*6.28}),this.cyl.push([r,l-1,o,(s===0?.3:s===1?.22:s===2?.24:s===4?.2:0)*a,l+(s===0?1.9:6)*a])};for(let[s,r]of[[4,5],[8,4]]){let o=Oe[s];for(let a=0;a<r;a++){let l=a/r*6.28+1,c=o.x+Math.cos(l)*o.r*1.15,h=o.z+Math.sin(l)*o.r*1.15,f=t()*3;for(let u=-3;u<4;u++)for(let d=-3;d<4;d++){let m=u*7.5+(t()-.5)*1.6,x=d*7.5+(t()-.5)*1.6,p=c+m*Math.cos(f)+x*Math.sin(f),g=h-m*Math.sin(f)+x*Math.cos(f);t()<.86&&this.terr(p,g)>3&&e(p,g,2.6)&&n(0,p,g,.85+t()*.45)}}}for(let s of this.homes){if(!/house|apt|shop|school/.test(s.t))continue;let r=Math.cos(s.yaw),o=Math.sin(s.yaw),a=Oe.find(c=>Math.hypot(c.x-s.x,c.z-s.z)<c.r*1.1),l=(c,h)=>[s.x+c*r+h*o,s.z-c*o+h*r];for(let c=0;c<5;c++){let h=t()<.5?-1:1,[f,u]=t()<.5?l(h*(s.w/2+1+t()*.5),(t()-.5)*s.d):l((t()-.5)*s.w,h*(s.d/2+1+t()*.5));s.b&&s.b.door!==void 0&&this.doorNear(s,f,u)||e(f,u,.75)&&t()<.75&&this.trees.push({k:3,x:f,y:this.terr(f,u)-.1,z:u,s:.5+t()*.45,a:t()*6.28})}for(let c=0;c<3;c++){let h=t()*6.28,f=s.r+2+t()*6,u=s.x+Math.cos(h)*f,d=s.z+Math.sin(h)*f;e(u,d,2.2)&&this.roadD(u,d)>3.4&&!this.doorNear(s,u,d)&&this.trees.every(m=>m.k===3||Math.hypot(m.x-u,m.z-d)>4)&&n(t()<.5?0:t()<.5?1:a&&a.k==="sea"?4:t()<.4?2:4,u,d,.8+t()*.4)}}for(let s=0;s<7e3&&this.trees.length<1500;s++){let r=(t()-.5)*1040,o=(t()-.5)*1040,a=this.terr(r,o),l=Fn(r*.009+31,o*.009+7),c=Fn(r*.02+3,o*.02+60);if(a<2.2){a>1.2&&t()<.1&&e(r,o,2)&&n(4,r,o,.9+t()*.4);continue}if(!(this.slope(r,o)>.75||!e(r,o,2.3)||Oe.find(u=>Math.hypot(u.x-r,u.z-o)<u.r*1.02)&&t()<.72)){if(l>.6&&t()<.9)n(2,r,o,.8+t()*.55);else if(c>.62&&t()<.35)n(1,r,o,.8+t()*.5);else if(t()<.1)n(0,r,o,.9+t()*.5);else if(t()<.28){let u=a;this.trees.push({k:3,x:r,y:u-.1,z:o,s:.7+t()*.8,a:t()*6.28})}}}for(let s=0;s<2600&&this.rocks.length<330;s++){let r=(t()-.5)*1e3,o=(t()-.5)*1e3,a=this.terr(r,o),l=this.slope(r,o),c=Fn(r*.015+70,o*.015+11);if(a<.4||!e(r,o,3)||!this.free(r,o,3)||c<.56&&l<.5&&t()>.08)continue;let h=.5+t()*t()*2.6;this.rocks.push({x:r,y:a-h*.22,z:o,s:h,a:t()*6.28,k:Math.floor(t()*3),h:.62+t()*.5});let f=this.rocks[this.rocks.length-1].a,u=this.rocks[this.rocks.length-1].h,d=new to(this,r,a-h*.22,o,f,t);d.solid(-h*.72,-1,-h*.72,h*.72,h*u*.7,h*.72),d.solid(-h*.42,-1,-h*.92,h*.42,h*u*.5,h*.92),d.done()}}index(){let t=this.grid,e=16,n=(s,r,o,a,l)=>{for(let c=Math.floor((s+600)/e);c<=Math.floor((o+600)/e);c++)for(let h=Math.floor((r+600)/e);h<=Math.floor((a+600)/e);h++){let f=c*1e3+h,u=t.get(f);u||t.set(f,u={b:[],c:[]}),(Array.isArray(l)?u.c:u.b).push(l)}};this.GC=e;for(let s of this.blocks)n(s.x-s.r,s.z-s.r,s.x+s.r,s.z+s.r,s);for(let s of this.cyl)s[3]>0&&n(s[0]-s[3],s[2]-s[3],s[0]+s[3],s[2]+s[3],s)}cell(t,e){return this.grid.get(Math.floor((t+600)/this.GC)*1e3+Math.floor((e+600)/this.GC))}ground(t,e,n=999,s=.42){let r=this.terr(t,e),o=this.cell(t,e);if(o)for(let a of o.b){let l=t-a.x,c=e-a.z;if(l*l+c*c>a.r*a.r)continue;let h=l*a.c-c*a.s,f=l*a.s+c*a.c,u=a.B,d=n+s-a.y;for(let m=0;m<u.length;m+=6)h>u[m]&&h<u[m+3]&&f>u[m+2]&&f<u[m+5]&&u[m+4]<=d&&u[m+4]+a.y>r&&(r=u[m+4]+a.y)}return r}roof(t,e,n){let s=999,r=this.cell(t,e);if(r)for(let o of r.b){let a=t-o.x,l=e-o.z;if(a*a+l*l>o.r*o.r)continue;let c=a*o.c-l*o.s,h=a*o.s+l*o.c,f=o.B;for(let u=0;u<f.length;u+=6)c>f[u]&&c<f[u+3]&&h>f[u+2]&&h<f[u+5]&&f[u+1]+o.y>n&&f[u+1]+o.y<s&&(s=f[u+1]+o.y)}return s}slide(t,e,n,s){let r=0;for(let o=0;o<3;o++){let a=0,l=new Set;for(let[c,h]of[[0,0],[e,0],[-e,0],[0,e],[0,-e]]){let f=this.cell(t.x+c,t.z+h);if(!(!f||l.has(f))){l.add(f);for(let u of f.b){let d=t.x-u.x,m=t.z-u.z;if(d*d+m*m>(u.r+e)*(u.r+e))continue;let x=d*u.c-m*u.s,p=d*u.s+m*u.c,g=0,y=u.B;for(let _=0;_<y.length;_+=6){if(y[_+4]+u.y<=n||y[_+1]+u.y>=s)continue;let M=Zi(x,y[_],y[_+3]),b=Zi(p,y[_+2],y[_+5]),w=x-M,v=p-b,S=w*w+v*v;if(!(S>=e*e)){if(S>1e-9){S=Math.sqrt(S);let E=(e-S)/S;x+=w*E,p+=v*E}else{let E=x-y[_],T=y[_+3]-x,C=p-y[_+2],L=y[_+5]-p,P=Math.min(E,T,C,L);P===E?x=y[_]-e:P===T?x=y[_+3]+e:P===C?p=y[_+2]-e:p=y[_+5]+e}g=1}}g&&(t.x=u.x+x*u.c+p*u.s,t.z=u.z-x*u.s+p*u.c,a=r=1)}for(let u of f.c){if(u[4]<n||u[1]>s)continue;let d=t.x-u[0],m=t.z-u[2],x=e+u[3],p=d*d+m*m;if(p<x*x&&p>1e-9){let g=x/Math.sqrt(p);t.x=u[0]+d*g,t.z=u[2]+m*g,a=r=1}}}}if(!a)break}return r}pushOut(t,e){let n={x:t[0],z:t[2]};this.slide(n,e,t[1]-e*.4,t[1]+e)&&(t[0]=n.x,t[2]=n.z)}ray(t,e,n,s,r,o,a,l){let c=a,h=0,f=1,u=0,d=-1,m=this.GC,x=Math.floor((t+600)/m),p=Math.floor((n+600)/m),g=s>0?1:-1,y=o>0?1:-1,_=Math.abs(m/(s||1e-9)),M=Math.abs(m/(o||1e-9)),b=((s>0?(x+1)*m:x*m)-600-t)/(s||1e-9),w=((o>0?(p+1)*m:p*m)-600-n)/(o||1e-9),v=0,S=this.rid=(this.rid||0)+1;for(;v<c;){let E=this.grid.get(x*1e3+p);if(E){for(let T of E.b){if(T.id===S)continue;T.id=S;let C=t-T.x,L=n-T.z,P=-(C*s+L*o),D=C+s*P,U=L+o*P,z=s*s+o*o;if(z>1e-4){let V=-(C*s+L*o)/z,rt=C+s*V,ct=L+o*V;if(rt*rt+ct*ct>T.r*T.r)continue}else if(C*C+L*L>T.r*T.r)continue;let N=C*T.c-L*T.s,G=C*T.s+L*T.c,k=e-T.y,Z=s*T.c-o*T.s||1e-9,it=s*T.s+o*T.c||1e-9,at=r||1e-9,Dt=T.B;for(let V=0;V<Dt.length;V+=6){let rt=(Dt[V]-N)/Z,ct=(Dt[V+3]-N)/Z,_t=(Dt[V+1]-k)/at,st=(Dt[V+4]-k)/at,ot=(Dt[V+2]-G)/it,Yt=(Dt[V+5]-G)/it,Tt=Math.min(rt,ct),zt=Math.min(_t,st),Bt=Math.min(ot,Yt),Pt=Math.max(Tt,zt,Bt),ne=Math.min(Math.max(rt,ct),Math.max(_t,st),Math.max(ot,Yt));if(Pt<ne&&ne>0&&Pt>0&&Pt<c)if(c=Pt,d=T.L[V/6],Pt===zt)h=0,f=-Math.sign(at),u=0;else if(Pt===Tt){let fe=-Math.sign(Z);h=fe*T.c,u=-fe*T.s,f=0}else{let fe=-Math.sign(it);h=fe*T.s,u=fe*T.c,f=0}}}for(let T of E.c){let C=t-T[0],L=n-T[2],P=s*s+o*o,D=C*s+L*o,U=C*C+L*L-T[3]*T[3],z=D*D-P*U;if(z<=0||P<1e-9)continue;let N=(-D-Math.sqrt(z))/P;if(N>0&&N<c){let G=e+r*N;G>T[1]&&G<T[4]&&(c=N,d=11,h=(C+s*N)/T[3],u=(L+o*N)/T[3],f=0)}}}if(b<w?(v=b,b+=_,x+=g):(v=w,w+=M,p+=y),x<0||p<0||x>76||p>76)break}if(!l){let E=0,T=e-this.terr(t,n),C=1.2;if(T>-.5)for(let L=.4;L<c+C;L+=C){let P=Math.min(L,c),D=e+r*P,U=D-this.terr(t+s*P,n+o*P);if(U<0){let z=E,N=P;for(let G=0;G<7;G++){let k=(z+N)/2;e+r*k-this.terr(t+s*k,n+o*k)<0?N=k:z=k}if(N<c){c=N,d=100;let G=t+s*N,k=n+o*N,Z=.6;h=this.terr(G-Z,k)-this.terr(G+Z,k),u=this.terr(G,k-Z)-this.terr(G,k+Z),f=2*Z;let it=Math.hypot(h,f,u);h/=it,f/=it,u/=it}break}if(P>=c||(E=P,C=Zi(U*.55,.6,9),r>0&&D>75))break}}return{t:c,m:d,n:[h,f,u],hit:d>=0}}sees(t,e){let n=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=Math.hypot(...n);return s<.2?!0:!this.ray(t[0],t[1],t[2],n[0]/s,n[1]/s,n[2]/s,s-.15).hit}lootSpots(){for(let t of this.blocks)for(let e of t.lt){let n=t.wp(e[0],e[1],e[2]);this.loot.push({x:n[0],y:n[1],z:n[2],h:t.home?t.home.i:-1})}}},to=class{constructor(t,e,n,s,r,o){this.W=t,this.x=e,this.y=n,this.z=s,this.yaw=r,this.c=Math.cos(r),this.s=Math.sin(r),this.R=o,this.bx=[],this.L=[],this.f=[],this.lt=[],this.nodes=[],this.edges=[],this.id=0}wp(t,e,n){return[this.x+t*this.c+n*this.s,this.y+e,this.z-t*this.s+n*this.c]}solid(t,e,n,s,r,o,a=2){this.bx.push(t,e,n,s,r,o),this.L.push(a)}box(t,e,n,s,r,o,a,l=[1,1,1],c={}){c.nc||this.solid(t,e,n,s,r,o,a),c.nd||this.f.push([t,e,n,s,r,o,a,l,c])}lootAt(t,e,n){this.lt.push([t,e,n])}node(t,e,n){return this.nodes.push([t,e,n]),this.nodes.length-1}link(...t){for(let e=0;e<t.length-1;e++)this.edges.push([t[e],t[e+1]])}done(){this.B=new Float32Array(this.bx);let t=0;for(let e=0;e<this.bx.length;e+=6)for(let n of[this.bx[e],this.bx[e+3]])for(let s of[this.bx[e+2],this.bx[e+5]])t=Math.max(t,Math.hypot(n,s));for(let e of this.f)t=Math.max(t,Math.hypot(Math.max(-e[0],e[3]),Math.max(-e[2],e[5])));this.r=t+.01,this.bx=null,this.W.blocks.push(this)}wall(t,e,n,s,r,o,a,l,c,h,f,u,d){l=l.slice().sort((p,g)=>p.a-g.a);let m=(p,g,y,_)=>{if(g-p<.01||_-y<.01)return;let M={lo:c,li:h,co:f,ci:u,ax:t,ins:d};t?this.box(e-a/2,y,p,e+a/2,_,g,c,f,M):this.box(p,y,e-a/2,g,_,e+a/2,c,f,M)},x=n;for(let p of l)m(x,p.a,r,r+o),p.y0>0&&m(p.a,p.b,r,r+p.y0),m(p.a,p.b,r+p.y1,r+o),x=p.b,p.k&&this.trim(t,e,a,r,p,d);m(x,s,r,r+o)}trim(t,e,n,s,r,o){let a={nc:1,d:1},l=(y,_,M,b,w,v,S,E,T=a)=>t?this.box(e+w,M,y,e+v,b,_,S,E,T):this.box(y,M,e+w,_,b,e+v,S,E,T),c=-o||1,h=n/2,f=r.fr||[.96,.92,.84],u=r.a,d=r.b,m=s+r.y0,x=s+r.y1,p=(y,_)=>c>0?[y,_]:[-_,-y],g=p(h-.02,h+.05);if(l(u-.14,u,m,x,...g,4,f,{nc:1}),l(d,d+.14,m,x,...g,4,f,{nc:1}),l(u-.18,d+.18,x,x+.2,...p(h-.02,h+.06),4,f,{nc:1}),r.y0>0){l(u-.16,d+.16,m-.07,m+.02,...p(-h,h+.1),4,f,a);let y=r.c||[.24,.42,.44];if(r.sh!==0)for(let _ of[-1,1]){let M=_<0?u-.16-(d-u)/2:d+.16,b=M+(d-u)/2;l(M,b,m+.02,x-.02,...p(h+.01,h+.05),8,y,{nc:1});for(let w=0;w<5;w++){let v=m+.12+w*(x-m-.2)/5;l(M+.05,b-.05,v,v+.03,...p(h+.045,h+.065),8,y.map(S=>S*.7),a)}}l(u,u+.04,m,x,-.03,.03,8,[.5,.4,.3],a),l(d-.04,d,m,x,-.03,.03,8,[.5,.4,.3],a)}l(u,d,m,x,-.02,.02,14,[.055,.06,.07],{nc:1,far:1})}},Em=[[1,.96,.88],[.96,.9,.8],[1,.93,.82],[.93,.9,.84],[1,.97,.93]],Am=[[.2,.4,.44],[.22,.36,.26],[.46,.28,.16],[.16,.28,.46],[.55,.52,.46]],Rm=[[.95,.92,.86],[.84,.9,.88],[.94,.87,.76],[.9,.84,.82],[.8,.86,.9]],Os=(i,t,e=1.1,n=.95,s=2.25)=>({a:i-e/2,b:i+e/2,y0:n,y1:s,k:1,c:t}),Bs=(i,t=1.15,e=2.25)=>({a:i-t/2,b:i+t/2,y0:0,y1:e,k:1}),da=(i,t=1.1)=>({a:i-t/2,b:i+t/2,y0:0,y1:2.2});function zs(i,t,e,n,s={}){let r=i.R,o=s.col||Em[Math.floor(r()*5)],a=Am[Math.floor(r()*5)],l=Rm[Math.floor(r()*5)],c=t/2,h=e/2,f=.26,u=s.H||3.05,d=s.lo===void 0?4:s.lo,m=s.li===void 0?5:s.li,x=n>1||s.roofS,p=-c+f+.15,g=16*.285,y=1.15,_=-h+f;i.box(-c-.12,-2.2,-h-.12,c+.12,0,h+.12,d,o.map(P=>P*.86)),i.box(-c+f,-.02,-h+f,c-f,.03,h-f,s.fl||12,[1,1,1],{nc:1,d:1,inn:1}),i.box(-.85,-.6,h+.12,.85,-.14,h+.75,4,[.9,.86,.78]);for(let P=0;P<n;P++){let D=P*(u+.22),U=P===n-1,z=s.sp||3,N=(V,rt)=>{let ct=Math.max(1,Math.floor((V-1.2)/z)),_t=[];for(let st=0;st<ct;st++){let ot=-V/2+(st+.5)*V/ct;(!rt||!rt(ot))&&_t.push(Os(ot,a))}return _t},G=P===0?[Bs(0)]:[];i.wall(0,h-f/2,-c,c,D,u+.22,f,[...G,...N(t,V=>P===0&&Math.abs(V)<1.5)],d,m,o,l,-1),i.wall(0,-h+f/2,-c,c,D,u+.22,f,P===0?[Bs(c-1.5),...N(t,V=>V>c-3.2||x&&V<p+g+.4)]:N(t,V=>V<p+g+.4&&(!U||s.roofS)),d,m,o,l,1),i.wall(1,c-f/2,-h+f,h-f,D,u+.22,f,N(e-1),d,m,o,l,-1),i.wall(1,-c+f/2,-h+f,h-f,D,u+.22,f,N(e-1,V=>x&&V<-h+2.6),d,m,o,l,1);let k=D+u,Z=(!U||s.roofS)&&x?1:0,it={li:U?6:12,inn:1,slab:1};if(Z?(i.box(-c+f,k,_+y+.05,c-f,k+.22,h-f,5,[.93,.92,.88],it),i.box(p+g+.1,k,_,c-f,k+.22,_+y+.05,5,[.93,.92,.88],it),i.box(p-.15,k+.22,_+y+0,p+g-.7,k+1.15,_+y+.06,8,[.6,.5,.4],{d:1})):i.box(-c+f,k,-h+f,c-f,k+.22,h-f,5,[.93,.92,.88],it),Z)for(let V=0;V<16;V++)i.box(p+V*.285,D+Math.max(0,(V-1.2)*(u+.22)/16),_+.02,p+(V+1)*.285+.02,D+(V+1)*(u+.22)/16,_+y,6,[.86,.84,.8],{d:1,inn:1});let at=-h+f+(x?y+1.75:e*.48),Dt=[];if(s.rooms!==0&&e>6&&(i.wall(0,at,-c+f,c-f,D,u,.16,[da(c*.42),...t>8?[da(-c*.45)]:[]],m,m,l,l,0),t>8&&i.wall(1,P%2?-.6:.6+(P===0?.9:0),at+.08,h-f,D,u,.16,[da((at+h)/2+.3)],m,m,l,l,0)),s.rooms!==0){let V={d:1,inn:1},rt=[.62,.44,.3],ct=(at+h)/2;if(r()<.8){let _t=-c+1.7;i.box(_t-.6,D+.72,ct-.4,_t+.6,D+.78,ct+.4,8,rt,V);for(let st of[-.52,.52])for(let ot of[-.32,.32])i.box(_t+st-.04,D+.03,ct+ot-.04,_t+st+.04,D+.72,ct+ot+.04,8,rt,{...V,nc:1})}if(r()<.8&&(i.box(c-f-.55,D,at+.3,c-f-.02,D+1.95,at+1.5,8,rt.map(_t=>_t*.85),V),i.box(c-f-.575,D+.1,at+.88,c-f-.55,D+1.85,at+.92,8,[.2,.15,.1],{...V,nc:1})),P&&r()<.9)i.box(c-2.4,D,h-f-1.1,c-f-.1,D+.38,h-f-.08,8,rt,V),i.box(c-2.36,D+.38,h-f-1.06,c-f-.14,D+.56,h-f-.12,14,[.72,.7,.64],V),i.box(c-f-.6,D+.56,h-f-.95,c-f-.2,D+.66,h-f-.25,14,[.86,.85,.82],{...V,nc:1});else if(t>8&&r()<.7){let _t=c*.5+.6;i.box(_t-.85,D,h-f-.85,_t+.85,D+.42,h-f-.05,14,[.36,.22,.18],V),i.box(_t-.85,D+.42,h-f-.25,_t+.85,D+.86,h-f-.05,14,[.36,.22,.18],V)}}i.lootAt(-c+1.3,D+.03,h-1.1),i.lootAt(c*.35,D+.03,at+.9>h-.8?h-1.2:(at+h)/2),i.lootAt(c-1.4,D+.03,(-h+at)/2+(x?.9:0)),t>8&&i.lootAt(-c*.2,D+.03,at+1.1)}let M=n*(u+.22);if(s.tile){i.box(-c-.3,M,-h-.3,c+.3,M+.16,h+.3,4,[.9,.86,.78]);let P=6;for(let D=0;D<P;D++){let U=D/P,z=(D+1)/P;i.box(-c-.3+U*1.2,M+.16+D*.26,-(h+.3)*(1-U),c+.3-U*1.2,M+.16+(D+1)*.26,(h+.3)*(1-U),7,[1,1,1])}}else{let D=s.par||.95;i.box(-c,M,h-.16,c,M+D,h,d,o),i.box(-c,M,-h,c,M+D,-h+.16,d,o),i.box(c-.16,M,-h+.16,c,M+D,h-.16,d,o),i.box(-c,M,-h+.16,-c+.16,M+D,h-.16,d,o);for(let U of[[-c-.04,h-.16-.04,c+.04,h+.04],[-c-.04,-h-.04,c+.04,-h+.16+.04]])i.box(U[0],M+D,U[1],U[2],M+D+.07,U[3],4,[.95,.9,.82],{nc:1,d:1});if(r()<.75){let U=c-1.4,z=-h+1.3+(s.roofS,0);i.box(U-.55,M,z-.4,U+.55,M+.6,z+.4,6,[.8,.8,.78]),i.box(U-.5,M+.6,z-.45,U+.5,M+1.5,z+.45,14,[.88,.89,.9])}s.roofS&&i.lootAt(c*.3,M+.02,h*.3)}let b=0,w=-h+f+(x?y+1.75:e*.48),v=i.node(0,0,h+2.2),S=i.node(0,0,h-1),E=s.rooms===0||e<=6?S:i.node(c*.42,0,w),T=i.node(c*.42,0,(w-h)/2+(x?.75:0)),C=i.node(c-1.5,0,-h+1),L=i.node(c-1.5,0,-h-2);if(i.link(v,S),E!==S){let P=i.node(c*.42,0,Math.min(h-.9,w+.9));i.link(S,P,E,T)}else i.link(S,T);if(i.link(T,C,L),i.door=[v,L],i.inside=[S,T],x){let P=T;for(let D=0;D<(s.roofS?n:n-1);D++){let U=D*(u+.22),z=U+u+.22,N=i.node(p-.02+.05,U,_+y+.55),G=i.node(p+.15,U+.1,_+y/2),k=i.node(p+g+.5,z,_+y/2),Z=i.node(p+g+.5,z,_+y+.75),it=i.node(-c*.45>p+1?-c*.45:0,U,_+y+.75);if(i.link(P,it,N,G,k,Z),i.inside.push(Z),D<n-1&&e>6&&s.rooms!==0){let at=i.node(c*.42,z,w),Dt=i.node(c*.42,z,Math.min(h-.9,w+1.2));i.link(Z,at,Dt),i.inside.push(Dt)}P=Z}}}var Zc={house1:{w:9.4,d:7.6,f:(i,t)=>zs(i,t.w,t.d,1,{tile:i.R()<.3,roofS:0})},house2:{w:10.6,d:9,f:(i,t)=>zs(i,t.w,t.d,2,{roofS:1,lo:i.R()<.7?4:5})},apt:{w:13.6,d:10.4,f:(i,t)=>zs(i,t.w,t.d,3,{roofS:1,lo:i.R()<.5?5:4})},shop:{w:9.8,d:7.2,f:(i,t)=>{zs(i,t.w,t.d,1,{lo:5,roofS:0,rooms:0,fl:15});let e=[[.62,.18,.14],[.14,.36,.3],[.76,.56,.2]][Math.floor(i.R()*3)];for(let s=0;s<6;s++)i.box(-t.w/2+.3+s*1.55,2.62-0,t.d/2,-t.w/2+1.8+s*1.55,2.68,t.d/2+1.3,14,s%2?[.92,.89,.82]:e,{nc:1});let n={d:1,inn:1};for(let s of[-1.3,.7]){i.box(-3.6,0,s,-.4-(s>0?1.2:0),1.7,s+.42,8,[.6,.46,.34],n);for(let r=0;r<3;r++)for(let o=0;o<7;o++)i.box(-3.5+o*.3,.45+r*.5,s-.03,-3.28+o*.3,.45+r*.5+.2+i.R()*.12,s,14,[i.R(),i.R()*.8,i.R()*.6],{...n,nc:1})}i.box(1.8,0,-.6,3.6,1,0,8,[.5,.34,.22],n)}},shed:{w:5.4,d:4.4,f:(i,t)=>{let s=[.8,.7,.56];i.box(-2.7-.05,-1.6,-2.2-.05,2.7+.05,0,2.2+.05,6,[.8,.8,.78]),i.wall(0,2.2-.09,-2.7,2.7,0,2.6,.18,[Bs(.6,1.3)],8,8,s,s,-1),i.wall(0,-2.2+.09,-2.7,2.7,0,2.6,.18,[Os(0,null,1.2)].map(a=>({...a,sh:0})),8,8,s,s,1),i.wall(1,2.7-.09,-2.2+.18,2.2-.18,0,2.6,.18,[],8,8,s,s,-1),i.wall(1,-2.7+.09,-2.2+.18,2.2-.18,0,2.6,.18,[],8,8,s,s,1),i.box(-2.7-.3,2.6,-2.2-.3,2.7+.3,2.7,2.2+.3,9,[.55,.42,.36]),i.box(-2.7+.3,0,-2.2+.35,-2.7+1.2,.8,-2.2+1.2,8,[.8,.7,.5],{d:1,inn:1}),i.lootAt(-1.3,.02,.6),i.lootAt(1.3,.02,-.9);let r=i.node(.6,0,2.2+1.8),o=i.node(.6,0,.2);i.link(r,o),i.door=[r],i.inside=[o]}},ware:{w:24,d:13,f:(i,t)=>{let s=[[.62,.66,.66],[.5,.36,.28],[.46,.54,.46]][Math.floor(i.R()*3)],r=[{a:-9,b:-4.5,y0:0,y1:4.2,k:1},{a:4.5,b:9,y0:0,y1:4.2,k:1}];i.box(-12-.1,-2,-6.5-.1,12+.1,0,6.5+.1,6,[.82,.82,.8]),i.wall(0,6.5-.12,-12,12,0,6,.24,r,9,9,s,s,-1),i.wall(0,-6.5+.12,-12,12,0,6,.24,[Bs(0,1.5),Os(-7,0,2,3.4,4.6),Os(7,0,2,3.4,4.6)].map(m=>({...m,sh:0})),9,9,s,s,1),i.wall(1,12-.12,-6.5+.24,6.5-.24,0,6,.24,[Bs(-2,1.4)],9,9,s,s,-1),i.wall(1,-12+.12,-6.5+.24,6.5-.24,0,6,.24,[],9,9,s,s,1),i.box(-12-.4,6,-6.5-.4,12+.4,6.18,6.5+.4,9,[.5,.48,.46],{inn:1});for(let m=0;m<4;m++)i.box(-12-.3+0,6.18+m*.3,-(6.5+.3)*(1-m/4),12+.3,6.18+(m+1)*.3,(6.5+.3)*(1-m/4),9,[.52,.5,.47]);i.box(-12+.3,2.9,-6.5+.3,-12+2.6,3.05,6.5-.3,8,[.6,.5,.4],{inn:1});for(let m=0;m<15;m++)i.box(-12+2.6+(14-m)*.28,m*.2,-6.5+.4,-12+2.9+(14-m)*.28,(m+1)*.2,-6.5+1.5,8,[.6,.5,.4],{inn:1,d:1});i.box(-12+2.56,3.05,-6.5+1.6,-12+2.62,4,6.5-.3,9,[.7,.6,.2],{d:1,inn:1});let o=i.R;for(let[m,x]of[[-2,-1],[2.6,1.2],[8.6,-3.6],[-1,3.6],[7.4,2.4]]){let p=1+o()*.5;i.box(m-p/2,0,x-p/2,m+p/2,p,x+p/2,8,[.9,.78,.6],{inn:1}),o()<.5&&i.box(m-p/2+.1,p,x-p/2+.1,m+p/2-.3,p+.8,x+p/2-.3,8,[.8,.7,.52],{inn:1})}for(let[m,x]of[[-10.6,3],[-10.6,-1.6]])i.lootAt(m,3.07,x);for(let[m,x]of[[0,0],[5,-2],[9.6,4.6],[-6,0],[-3.4,4.6],[6,4.4]])i.lootAt(m,.02,x);let a=i.node(-6.7,0,6.5+2.6),l=i.node(-6.7,0,3),c=i.node(6.7,0,6.5+2.6),h=i.node(5.2,0,3.4),f=i.node(0,0,-6.5-2.2),u=i.node(0,0,-4.6),d=i.node(0,0,1.4);i.link(a,l,d,h,c),i.link(f,u,d),i.door=[a,c,f],i.inside=[l,d,h,u]}},barr:{w:17,d:7.4,f:(i,t)=>{let s=[.8,.82,.72],r=[.78,.82,.76];i.box(-8.5-.1,-2,-3.7-.1,8.5+.1,0,3.7+.1,6,[.82,.82,.8]);let o=[-6.4,-3.6,3.6,6.4].map(m=>({...Os(m,0,1.2),sh:0}));i.wall(0,3.7-.12,-8.5,8.5,0,3,.24,[Bs(0,1.3),...o],6,5,s,r,-1),i.wall(0,-3.7+.12,-8.5,8.5,0,3,.24,[Bs(5,1.2),...o.slice(0,2)],6,5,s,r,1),i.wall(1,8.5-.12,-3.7+.24,3.7-.24,0,3,.24,[{...Os(0,0),sh:0}],6,5,s,r,-1),i.wall(1,-8.5+.12,-3.7+.24,3.7-.24,0,3,.24,[{...Os(0,0),sh:0}],6,5,s,r,1),i.box(-8.5-.4,3,-3.7-.4,8.5+.4,3.2,3.7+.4,6,[.62,.66,.56],{inn:1}),i.wall(1,-2,-3.7+.24,3.7-.24,0,3,.16,[da(.6)],5,5,r,r,0);let a={d:1,inn:1};for(let m=0;m<3;m++)for(let x of[.35,1.35])i.box(-8.5+.4+m*2.05,x,-3.7+.4,-8.5+2.2+m*2.05,x+.08,-3.7+1.25,9,[.4,.44,.36],a),i.box(-8.5+.42+m*2.05,x+.08,-3.7+.42,-8.5+2.18+m*2.05,x+.22,-3.7+1.23,14,[.44,.46,.36],{...a,nc:1});i.box(2.6,.74,-.6,4.6,.8,.5,8,[.5,.4,.3],a),i.lootAt(-5,.02,1.2),i.lootAt(-3.4,.02,-.6),i.lootAt(1.2,.02,-1.6),i.lootAt(6.8,.02,1.6),i.lootAt(3.6,.82,0);let l=i.node(0,0,3.7+2.2),c=i.node(0,0,1.6),h=i.node(5,0,-2.2),f=i.node(5,0,-3.7-2),u=i.node(-2,0,.6),d=i.node(-4.4,0,.6);i.link(l,c,u,d),i.link(c,i.node(1.6,0,-1.8),h,f),i.door=[l,f],i.inside=[c,d,h]}},tower:{w:4.2,d:4.2,f:(i,t)=>{let e=[.56,.48,.38],n=5.6;for(let c of[-1,1])for(let h of[-1,1])i.box(c*1.7-.13,-2,h*1.7-.13,c*1.7+.13,n+2.6,h*1.7+.13,8,e);i.box(-2,n,-2,2,n+.14,.75,8,[.7,.6,.46]),i.box(-2,n,.75,.2,n+.14,2,8,[.7,.6,.46]);for(let[c,h,f,u]of[[-2,-2,2,-1.9],[-2,1.9,.2,2],[-2,-2,-1.9,2],[1.9,-2,2,.8]])i.box(c,n+.14,h,f,n+1.15,u,8,e);i.box(-2.3,n+2.6,-2.3,2.3,n+2.72,2.3,9,[.44,.46,.4]);let s=28;for(let c=0;c<s;c++)i.box(1.55-0,0+c*n/s,5.6-c*.165-0,2.4+0,(c+1)*n/s+(c===s-1?.14:0),5.78-c*.165,8,[.62,.52,.4],{d:c%2});i.box(.2,n,.75,2.4,n+.14,1.3,8,[.7,.6,.46]),i.lootAt(-.8,n+.16,-.6),i.lootAt(.6,n+.16,.2);let r=i.node(2,0,6.8),o=i.node(2,.1,5.7),a=i.node(2,n+.14,1.05),l=i.node(0,n+.14,0);i.link(r,o,a,l),i.door=[r],i.inside=[l]}},school:{w:32,d:11.6,f:(i,t)=>{zs(i,32,11.6,2,{roofS:1,lo:5,col:[.98,.92,.76],H:3.3,sp:2.7,fl:15});let e={d:1,inn:1};for(let n=0;n<2;n++)for(let s=0;s<8;s++){let r=-13+s%4*2,o=1+Math.floor(s/4)*1.8,a=n*3.52;i.box(r,a+.7,o,r+1.1,a+.75,o+.5,8,[.7,.54,.36],e),i.box(r+.5,a,o+.2,r+.6,a+.7,o+.3,9,[.3,.3,.32],{...e,nc:1})}for(let n=0;n<2;n++)for(let s of[-10,-4,5,11])i.lootAt(s,n*3.52+.03,3.9)}},gas:{w:13,d:9,f:(i,t)=>{i.box(-6.5,-1.6,-4.5,6.5,0,4.5,6,[.78,.78,.77]);for(let s of[-4.4,4.4])for(let r of[-2.6,2.6])i.box(s-.2,0,r-.2,s+.2,4.4,r+.2,14,[.86,.86,.84]);i.box(-6.3,4.4,-4.3,6.3,5.1,4.3,14,[.9,.89,.86]),i.box(-6.34,4.5,-4.34,6.34,4.8,4.34,14,[.72,.22,.14],{nc:1});for(let s of[-2,2]){i.box(s-1.5,0,-.45,s+1.5,.16,.45,6,[.9,.9,.88]);for(let r of[-.8,.8])i.box(s+r-.32,.16,-.25,s+r+.32,1.8,.25,14,[.86,.85,.82]),i.box(s+r-.24,1.1,-.27,s+r+.24,1.6,.27,14,[.1,.12,.14],{nc:1,d:1})}i.lootAt(-5,.02,0),i.lootAt(5,.02,1);let e=i.node(0,0,6.4),n=i.node(0,0,1.6);i.link(e,n),i.door=[e],i.inside=[n]}},keep:{w:17,d:13,f:(i,t)=>zs(i,17,13,2,{roofS:1,lo:4,li:4,col:[.95,.89,.78],H:3.7,sp:4.2,fl:10,par:1.15})},ftower:{w:6.4,d:6.4,f:(i,t)=>{zs(i,6.4,6.4,2,{roofS:1,lo:4,li:4,col:[.93,.87,.76],H:3,sp:4,fl:10,rooms:0,par:1.2})}}};var Ft={ar:{n:"عاصفة",a:"a556",dmg:40,v:880,rpm:700,mag:30,ext:40,rel:2.2,rec:[.4,.2],hip:2.3,ads:.14,auto:1,far:120,t:.2,zm:1.25,snd:"ar",lo:1},ak:{n:"زلزال",a:"a762",dmg:47,v:715,rpm:600,mag:30,ext:40,rel:2.4,rec:[.58,.3],hip:2.7,ads:.19,auto:1,far:110,t:.22,zm:1.25,snd:"ak",lo:1},smg:{n:"نحلة",a:"a9",dmg:34,v:400,rpm:850,mag:30,ext:40,rel:1.9,rec:[.27,.16],hip:1.7,ads:.24,auto:1,far:50,t:.16,zm:1.2,snd:"smg",lo:1},sniper:{n:"نسر",a:"a762",dmg:79,v:760,rpm:38,mag:5,ext:10,rel:3,rec:[2.6,.5],hip:5,ads:.02,far:400,t:.32,zm:4,bolt:1,hs:2.5,snd:"sniper",sc:1},shotgun:{n:"رعد",a:"a12",dmg:24,v:370,rpm:70,mag:5,ext:8,rel:3.2,rec:[2.2,.6],hip:3,ads:2.4,pel:9,far:14,t:.2,zm:1.15,bolt:1,hs:1.5,snd:"shotgun"},dmr:{n:"شهاب",a:"a556",dmg:56,v:990,rpm:260,mag:10,ext:20,rel:2.5,rec:[1.15,.35],hip:4,ads:.04,far:260,t:.28,zm:4,snd:"dmr",sc:1},pistol:{n:"وفي",a:"a9",dmg:35,v:380,rpm:400,mag:15,ext:20,rel:1.6,rec:[.75,.3],hip:1.9,ads:.45,far:30,t:.14,zm:1.15,small:1,snd:"pistol"}},qe={a556:{n:"رصاص 5.56",s:30,w:.5},a762:{n:"رصاص 7.62",s:30,w:.7},a9:{n:"رصاص 9 مم",s:30,w:.4},a12:{n:"خرطوش",s:10,w:1.2},bandage:{n:"ضماد",s:5,w:2,t:3.5,hp:12,cap:75},aid:{n:"إسعاف أولي",s:1,w:10,t:5,hp:75,cap:75},medkit:{n:"حقيبة طبية",s:1,w:20,t:7,hp:100,cap:100},drink:{n:"مشروب طاقة",s:1,w:4,t:3,boost:40},frag:{n:"قنبلة",s:1,w:12},smoke:{n:"قنبلة دخان",s:1,w:10},rds:{n:"منظار نقطة",att:"sc"},scope4:{n:"منظار 4x",att:"sc"},supp:{n:"كاتم صوت",att:"supp"},ext:{n:"مخزن موسّع",att:"ext"},vest:{n:"درع",gear:1},helm:{n:"خوذة",gear:1},pack:{n:"شنطة",gear:1}},Jc=[0,.3,.4,.55],eo={vest:[0,200,220,250],helm:[0,80,150,230]},ma=[90,170,230,280],no=[[0,80,300,.6],[70,65,165,1],[50,48,88,2.2],[40,36,42,4.5],[26,28,16,8],[15,24,0,12]],Lf=["غيث","سند","ورد","نجم","صخر","ميار","ليث","راكان","سراج","جود","تيم","كرم","زين","يمان","شام","رعد الجبل","قناص حيفا","ابو العز","نمر","فارس","بدر","صقر","ريان","هيثم","جاد","عمر","نورس","حسام","ديمة","سيف","طارق","كنان","مجد","ذيب","اوس","تالا","خالد","مهند","رند","وسام","عاصي","يزن","لين","شادي"];var ga=class{constructor(t,e,n){this.W=t,this.p=n;let s=Math.hypot(n.x-e.x,n.z-e.z);this.c=s<13?.32:.6,this.lim=s<13?2600:5200,this.ox=e.x,this.oz=e.z,this.H=[],this.G=new Map,this.n=0;let r={i:0,j:0,y:e.y,g:0,pr:null,x:e.x,z:e.z};this.best=r,this.bh=s,r.f=s,this.push(r),this.G.set(this.key(0,0,e.y),r),this.tol=s<13?.45:1.1}key(t,e,n){return(t+500)*1e5+(e+500)*100+Math.round(n/1.4)%90}push(t){let e=this.H,n=e.length;for(e.push(t);n;){let s=n-1>>1;if(e[s].f<=t.f)break;e[n]=e[s],n=s}e[n]=t}pop(){let t=this.H,e=t[0],n=t.pop();if(t.length){let s=0;for(;;){let r=2*s+1;if(r>=t.length||(r+1<t.length&&t[r+1].f<t[r].f&&r++,t[r].f>=n.f))break;t[s]=t[r],s=r}t[s]=n}return e}run(t){let e=this.W,n=this.p,s=this.c;for(;t-- >0;){if(!this.H.length||this.n++>this.lim)return this.out(this.bh<1.4?this.best:null);let r=this.pop();if(r.done)continue;r.done=1;let o=Math.hypot(r.x-n.x,r.z-n.z),a=n.y===void 0?0:Math.abs(n.y-r.y);if(o<this.tol&&a<.8)return this.out(r);o+a<this.bh&&(this.bh=o+a,this.best=r);for(let l=-1;l<2;l++)for(let c=-1;c<2;c++){if(!l&&!c)continue;let h=r.i+l,f=r.j+c,u=this.ox+h*s,d=this.oz+f*s,m=e.ground(u,d,r.y,.43);if(m-r.y>.44||r.y-m>1.3)continue;let x=this.key(h,f,m),p=r.g+(l&&c?1.414:1)*s+Math.abs(m-r.y)*.3,g=this.G.get(x);if(g&&g.g<=p+1e-6)continue;if(!g){let _={x:u,z:d};if(e.terr(u,d)<-.9||e.slide(_,.27,m+.44,m+1.6)){this.G.set(x,{g:-1});continue}let M={x:(u+r.x)/2,z:(d+r.z)/2};if(s>.4&&e.slide(M,.2,Math.max(m,r.y)+.44,m+1.6))continue}let y={i:h,j:f,y:m,g:p,pr:r,x:u,z:d};y.f=p+Math.hypot(u-n.x,d-n.z)*1.15,this.G.set(x,y),this.push(y)}}}out(t){if(!t)return null;let e=[];for(let s=t;s.pr;s=s.pr)e.unshift(s);let n=[];for(let s=0;s<e.length;s++){let r=e[s-1],o=e[s],a=e[s+1];(!a||!r||a.i-o.i!==o.i-r.i||a.j-o.j!==o.j-r.j||s%6===5)&&n.push({x:o.x,z:o.z,y:o.y,in:1,nav:1})}return n}};var _a=(i,t,e)=>i<t?t:i>e?e:i,Ji=i=>(i=(i+Math.PI)%6.283185307,i<0?i+Math.PI:i-Math.PI),xa=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Cm=[{re:.95,er:3.6,tr:3.2,bu:.75},{re:.65,er:2.3,tr:4.4,bu:1},{re:.55,er:2,tr:5,bu:1.08}],Pm=[{rg:72,cap:1,miss:1.7,wait:.55,bu:.62},{rg:80,cap:1,miss:1.5,wait:.46,bu:.68},{rg:96,cap:2,miss:1.15,wait:.32,bu:.8}],$c=[1.62,1.12,.36];function zf(i,t,e){let n=i._adj||(i._adj=i.nodes.map((a,l)=>i.edges.flatMap(([c,h])=>c===l?[h]:h===l?[c]:[]))),s=new Map([[t,-1]]),r=[t];for(;r.length;){let a=r.shift();if(a===e)break;for(let l of n[a])s.has(l)||(s.set(l,a),r.push(l))}if(!s.has(e))return null;let o=[];for(let a=e;a!==-1;a=s.get(a))o.unshift(a);return o}var ya=(i,t)=>{let e=i.nodes[t],n=i.wp(e[0],e[1],e[2]);return{x:n[0],y:n[1],z:n[2],in:1}};function jc(i,t,e){let n=-1,s=1e9,r=e?i.door:i.nodes.keys();for(let o of r){let a=ya(i,o),l=Math.hypot(a.x-t.x,a.z-t.z)+Math.abs(a.y-t.y)*4;l<s&&(s=l,n=o)}return n}var Ma=(i,t)=>i.W.homes.find(e=>{if(!e.b||!e.b.nodes.length||!e.b.door)return!1;let n=t.x-e.x,s=t.z-e.z;return Math.abs(n*e.b.c-s*e.b.s)<e.w/2+.1&&Math.abs(n*e.b.s+s*e.b.c)<e.d/2+.1});function Im(i,t){let e=Ma(i,t);if(!e)return[];let n=e.b,s=jc(n,t),r=jc(n,t,1),o=zf(n,s,r);return o?o.map(a=>ya(n,a)):[]}function Df(i,t,e){let n=e.b,s=i.R;if(!n||!n.door||!n.nodes.length)return[{x:e.x,z:e.z,y:e.y}];let r=jc(n,t,1),o=[ya(n,r)];o[0].in=0;let a=r,l=n.nodes.map((h,f)=>f).filter(h=>!n.door.includes(h)),c=[];for(;l.length;){let h=0,f=null;for(let u=0;u<l.length;u++){let d=zf(n,a,l[u]);d&&(!f||d.length<f.length)&&(f=d,h=u)}if(!f)break;for(let u of f.slice(1))c.push({...ya(n,u),look:1});a=l.splice(h,1)[0]}return o.concat(c)}var io=(i,t,e,n)=>{let s=t.ai;s.path=[...Ma(i,t)&&e[0]&&!e[0].same?Im(i,t):[],...e],s.kind=n,s.stuck=0,s.dt=0};function or(i,t,e,n,s){let r=t.ai,o=i.W,a=e.x-t.x,l=e.z-t.z,c=Math.hypot(a,l)||1e-4,h=Math.atan2(a,l);if(r.pt+=s,r.pt>.9){let f=Math.hypot(t.x-r.lx,t.z-r.lz);if(f<.55&&!t.clip){if(r.stuck++,e===r.path[0]&&!r.fs){let u=e;if(c>44){u=null;for(let d=0;d<8&&!u;d++){let m=h+(d%2?1:-1)*d*.14,x=t.x+Math.sin(m)*38,p=t.z+Math.cos(m)*38;o.terr(x,p)>0&&!o.slide({x,z:p},.4,o.ground(x,p)+.4,o.ground(x,p)+1.6)&&(u={x,z:p})}}u&&(r.fs=new ga(o,t,u),r.fp0=e,r.fq=u)}r.stuck%3===2&&(t.in.jump=1),r.det=(i.R()<.5?-1:1)*(.9+i.R()*1.2),r.detT=e.in?.35:.7+i.R()*.8}else f>1.5&&(r.stuck=0);r.lx=t.x,r.lz=t.z,r.pt=0}if(r.fs)if(r.path[0]!==r.fp0)r.fs=null;else{let f=r.fs.run(70);f!==void 0&&(r.fs=null,r.detT=0,f&&f.length?(r.path=r.fq===e?[...f,...r.path.slice(1)]:[...f,...r.path],r.fq===e&&e.look&&(f[f.length-1].look=1)):r.path.length>1?r.path.shift():(r.path=[],r.wait=0))}if(r.detT>0)r.detT-=s,h+=r.det;else if(!e.in){if(r.ft=(r.ft||0)-s,r.ft<=0){r.ft=.22+i.R()*.1;let f=Math.min(n?3.4:2.2,c),u=t.y+.75,d=m=>{let x=Math.sin(m),p=Math.cos(m);return!o.ray(t.x,u,t.z,x,Math.max(-.2,Math.min(.5,(o.terr(t.x+x*f,t.z+p*f)-o.terr(t.x,t.z))/f)),p,f,1).hit&&!o.ray(t.x+p*.3,u,t.z-x*.3,x,0,p,f*.7,1).hit&&o.terr(t.x+x*6,t.z+p*6)>-.7};if(r.off=0,d(h))i.R()<.04&&(r.side=0);else{let m=r.side||(r.side=i.R()<.5?1:-1),x=0;for(let p of[.45,.9,1.35,1.9,2.5]){for(let g of[m,-m])if(d(h+p*g)){r.off=p*g,r.side=g,x=1;break}if(x)break}x||(t.in.jump=1)}}h+=r.off||0}return r.mv=h,r.run=n,c}var Sa=(i,t,e,n,s)=>{let r=Ji(t-i.yaw);return i.yaw=Ji(i.yaw+_a(r,-n*s,n*s)),i.pitch+=_a(e-i.pitch,-n*.7*s,n*.7*s),Math.abs(r)};function Of(i,t,e){let n=i.R,s=i.W,r=t.in,o=t.ai||(t.ai={path:[],kind:"",see:null,st:0,pt:0,lx:t.x,lz:t.z,stuck:0,tk:n()*.3,vis:0,houses:0,seen:{},det:0,detT:0,off:0,wait:0,side:0,id:0});if(r.fire=r.ads=r.run=0,r.x=r.z=0,t.dummy)return;if(t.mode==="dive"||t.mode==="chute"){let M=t.drop,b=Math.hypot(M.x-t.x,M.z-t.z);t.yaw=Ji(t.yaw+_a(Ji(Math.atan2(M.x-t.x,M.z-t.z)-t.yaw),-2*e,2*e)),r.z=b>14?1:b>5?.4:0,t.pitch=b<60&&t.mode==="dive"?-.7:0,o.lx=t.x,o.lz=t.z;return}let a=t.K||Cm[i.lv],l=Pm[i.lv],c=.75+t.sk*.5,h=i.gun(t),f=h&&Ft[h.k];if(o.tk-=e,o.tk<=0){o.tk=.2+n()*.08;let M=[t.x,t.y+$c[t.stance],t.z],b=null,w=1e9;for(let v of i.A){if(v===t||!v.alive||v.mode==="plane"||v.team>=0&&v.team===t.team)continue;let S=xa(t,v);if(S>230||o.skip&&o.skip[v.id]>i.t)continue;let E=Math.abs(Ji(Math.atan2(v.x-t.x,v.z-t.z)-t.yaw)),T=o.see===v.id&&i.t-o.last<4,C=Math.hypot(v.vx,v.vz),L=T?220:(v.bot?i.t<200?62:88:l.rg*(f&&f.sc?1.5:1))*[1,.75,.45][v.stance]*(C>4?1.1:C<.4?.8:1)*(i.t-(v.nf||0)<.6?1.5:1);if(v.mode!=="ground"&&(L=60),S>L||E>(T?1.9:1.05)&&S>(C>4?14:5)||!T&&n()>1.25-S/L||!v.bot&&o.see!==v.id&&S>13&&!(v===t.lastBy&&i.t-t.hurtT<5)&&i.A.reduce((U,z)=>U+(z!==t&&z.alive&&z.bot&&z.ai&&z.ai.see===v.id&&i.t-z.ai.last<5?1:0),0)>=l.cap)continue;let P=S*(v===t.lastBy&&i.t-t.hurtT<4?.4:1)*(T?.7:1)*(v.down?3:1);if(P>=w)continue;let D=[v.x,v.y+$c[v.stance]-.25,v.z];i.smoky(M,D)||!s.sees(M,D)&&!s.sees(M,[v.x,v.y+$c[v.stance]*.5,v.z])||(b=v,w=P)}b&&b.bot&&t.bot&&o.see!==b.id&&w>5&&i.zone.ph<5&&i.t-t.hurtT>3&&n()<.88-i.zone.ph*.13&&((o.skip||(o.skip={}))[b.id]=i.t+12+n()*10,b=null,o.see=null),b?((o.see!==b.id||i.t-o.last>5)&&(o.see=b.id,o.first=i.t,o.re=a.re*(1.3-t.sk*.5)*(.8+n()*.5)*(xa(t,b)>60?1.35:1)+(b.bot?0:l.wait),o.ex=(n()-.5)*2,o.ey=(n()-.5)*1.4),o.last=i.t,o.vis=1,o.px=b.x,o.pz=b.z,o.py=b.y):o.vis=0}let u=o.see!=null?i.A[o.see]:null,d=u&&u.alive&&i.t-o.last<7;if(u&&!u.alive&&(o.see=null),!d&&i.t-t.hurtT<1.2&&t.hurtBy&&t.hurtBy!==t&&t.hurtBy.alive&&!o.alert&&(o.alert=i.t,o.ly=Math.atan2(t.hurtBy.x-t.x,t.hurtBy.z-t.z)+(n()-.5)*.6,o.lt=1.6),o.alert&&i.t-o.alert>3&&(o.alert=0),!d&&t.hear&&i.t-t.hear.t<.4&&t.hear.d<70&&!(o.lt>0)&&(o.ly=Math.atan2(t.hear.x-t.x,t.hear.z-t.z),o.lt=1.2+n()),d&&!t.clip&&!t.swim&&!(!Lm(t)&&!i.gun(u)&&xa(t,u)>4.5)){let M=xa(t,u),b=o.vis;if(!h||h.n<=0&&!(t.inv[f.a]>0)){let N=t.guns.findIndex(G=>G&&(G.n>0||t.inv[Ft[G.k].a]>0));if(N>=0)i.sel(t,N);else if(M<9&&!i.gun(u)){or(i,t,u,1,e),r.run=M>3?1:0,r.z=M>1.1?1:0,t.yaw=Math.atan2(u.x-t.x,u.z-t.z),t.pitch=-.05,M<1.7&&(r.fire=1),t.cur=-1;return}else{if(!o.flee||i.t>o.flee){o.flee=i.t+3;let G=Math.atan2(t.x-u.x,t.z-u.z)+(n()-.5);o.fp={x:t.x+Math.sin(G)*26,z:t.z+Math.cos(G)*26}}or(i,t,o.fp,1,e),Kc(t,o,1,5,e);return}}if(h&&f){let N=Ff(i,t,M);N!==t.cur&&!t.act&&i.t-(o.sw||0)>4&&(o.sw=i.t,i.sel(t,N))}h&&h.n<=0&&i.reload(t),t.hp<38&&!b&&i.t-o.last>1&&va(t)&&i.heal(t,va(t));let w=Math.max(0,i.t-o.first),v=a.er/c*(.32+.68*Math.exp(-w/1.7))*(u.bot?.8:1+l.miss*Math.exp(-w/2.4))*(1+Math.hypot(u.vx,u.vz)*.1)*(i.t-t.hurtT<.5?1.5:1)*(u.stance===2?1.2:1);n()<e*2.2&&(o.ex=(n()-.5)*2,o.ey=(n()-.5)*1.6);let S=i.eye(t),E=f?M/f.v:0,T=(b?u.x:o.px)+u.vx*E,C=(b?u.z:o.pz)+u.vz*E,L=(b?u.y:o.py)+(u.down?.3:[1.18,.85,.28][u.stance])+(f?4.9*E*E:0)+(t.sk>.7&&M<60?.22:0),P=Math.hypot(T-S[0],C-S[2]),D=Math.atan2(T-S[0],C-S[2])+o.ex*v*.01745,U=Math.atan2(L-S[1],P)+o.ey*v*.01745*.7,z=Sa(t,D,_a(U,-1.2,1.2),a.tr*c,e);if(r.ads=M>9&&b?1:0,b&&w>o.re&&z<.1+1.2/Math.max(M,4)&&f){o.bt=(o.bt||0)-e;let N=f.auto&&M<45,G=a.bu*(u.bot?1:l.bu);o.bt<=0&&(o.bn=o.bn?0:1,o.bt=o.bn?(N?.5+n()*.9:.28+n()*.3)*G:(.25+M*.006+n()*.35)/G),o.bn&&(!(M>14)||t.ads>.75)&&(r.fire=f.auto?1:t.held?0:1)}if(o.ct=(o.ct||0)-e,o.ct<=0&&(o.ct=.7+n()*1.3,o.sd=n()<.4?-o.sd||1:n()<.5?1:-1,o.fw=M>90?.3:M<7?-.4:n()<.4?.5:0,(t.hp<45||i.t-t.hurtT<1&&n()<.5)&&(o.cv=Dm(i,t,u)),M>35&&t.stance===0&&n()<.35?i.setStance(t,1):M<14&&t.stance&&i.setStance(t,0)),o.cv)if(or(i,t,o.cv,1,e)<1)o.cv=null;else{let G=Ji(o.mv-t.yaw);r.x=Math.sin(G),r.z=Math.cos(G);return}if(b){let N=t.stance&&M>35?.35:.9;r.x=o.sd*N,r.z=o.fw||0;let G=t.yaw+Math.atan2(r.x,r.z),k=Math.sin(G),Z=Math.cos(G);s.ray(t.x,t.y+.7,t.z,k,0,Z,1,1).hit&&(o.sd*=-1,r.x=0),Ma(i,t)&&(r.z=0,r.x*=.5)}else if(i.t-o.last>1.4&&t.hp>50&&t.sk>.35){or(i,t,{x:o.px,z:o.pz},0,e);let N=Ji(o.mv-t.yaw);r.x=Math.sin(N)*.8,r.z=Math.cos(N)*.8}return}if(o.cv=null,t.stance&&!t.act&&i.t-(o.last||0)>9&&o.wait<=0&&i.setStance(t,0),h&&h.n<Ft[h.k].mag*.5&&!t.act&&i.reload(t),h&&!t.act){let M=Ff(i,t,60);M!==t.cur&&!(o.sw>i.t-6)&&(o.sw=i.t,i.sel(t,M))}let m=i.zone,x=t.out||m.mode==="go"&&Math.hypot(t.x-m.nx,t.z-m.nz)>m.nr;if(t.hp<70&&!t.act&&!x&&i.t-t.hurtT>2&&va(t)&&i.heal(t,va(t)),t.act&&t.act.n==="heal"){Nf(t,o,e);return}if(o.lk=(o.lk||0)-e,o.lk<=0&&!t.swim){o.lk=.3+n()*.2;let M=null,b=99,w=Ma(i,t);for(let v of i.near(t.x,t.y,t.z,w?4.6:9,S=>i.useful(t,S)&&!(o.seen[S.id]>i.t))){let S=Math.hypot(v.x-t.x,v.z-t.z);S<b&&s.sees([t.x,t.y+.9,t.z],[v.x,v.y+.25,v.z])&&(M=v,b=S)}o.it=M,o.itT=i.t}if(o.it&&i.items.has(o.it.id)){let M=o.it,b=Math.hypot(M.x-t.x,M.z-t.z);if(b<1.05)i.take(t,M),i.items.has(M.id)&&(o.seen[M.id]=i.t+60),o.it=null;else{i.t-(o.itS&&o.itS[0]===M.id?o.itS[1]:(o.itS=[M.id,i.t])[1])>6&&(o.seen[M.id]=i.t+90,o.it=null),or(i,t,{x:M.x,z:M.z,in:1},0,e),Kc(t,o,0,b,e);return}}if(o.path.length)x&&o.kind!=="zone"&&i.R()<e&&(o.path=[],Uf(i,t,o,x));else{if(o.wait>0&&!x){o.wait-=e,Nf(t,o,e),t.stance===0&&o.wait>4&&h&&i.setStance(t,1);return}Uf(i,t,o,x)}let p=o.path[0];if(!p)return;let g=Math.hypot(p.x-t.x,p.z-t.z),y=!p.in&&(g>9||o.path.length>1)&&!(o.lt>0);or(i,t,p,y,e);let _=o.path.length===1;g<(p.in?.55:_?1.6:1.3)?(o.path.shift(),o.stuck=0,p.look&&(o.lk=0),_&&(o.wait=o.kind==="loot"?.4:o.kind==="hold"?6+n()*16:1.5+n()*4,o.kind==="loot"&&o.houses++)):o.stuck>6&&(o.path=[],o.stuck=0,o.wait=0),Kc(t,o,y,g,e)}function Kc(i,t,e,n,s){if(t.lt>0){t.lt-=s,Sa(i,t.ly,0,4.5,s);let o=Ji(t.mv-i.yaw);i.in.x=Math.sin(o),i.in.z=Math.cos(o);return}Sa(i,t.mv,0,6.5,s);let r=Ji(t.mv-i.yaw);i.in.x=Math.sin(r)*(n<.8?.5:1),i.in.z=Math.cos(r)*(n<.8?.5:1),i.in.run=e&&Math.abs(r)<.5?1:0}function Nf(i,t,e){t.la=(t.la||0)-e,t.la<=0&&(t.la=1.4+Math.random()*2.4,t.ly=i.yaw+(Math.random()-.5)*3),Sa(i,t.ly||i.yaw,0,2.2,e)}var Lm=i=>i.guns.some(t=>t&&(t.n>0||i.inv[Ft[t.k].a]>0)),va=i=>i.hp<75&&i.inv.aid?"aid":i.inv.medkit&&i.hp<60?"medkit":i.hp<75&&i.inv.bandage?"bandage":null;function Ff(i,t,e){let n=t.cur,s=-1;return t.guns.forEach((r,o)=>{if(!r)return;let a=Ft[r.k];if(!(r.n+(t.inv[a.a]||0)))return;let c=e<14?{shotgun:9,smg:8,ak:7,ar:7,pistol:3,dmr:3,sniper:1}[r.k]:e<80?{ar:9,ak:8.5,dmr:7,smg:6,sniper:6,pistol:2,shotgun:1}[r.k]:{sniper:9,dmr:8.5,ar:7,ak:6,smg:3,pistol:1,shotgun:.5}[r.k];o===t.cur&&(c+=.8),c>s&&(s=c,n=o)}),n}function Dm(i,t,e){let n=[e.x,e.y+1.5,e.z],s=null,r=99;for(let o=0;o<12;o++){let a=o*.5236+i.R()*.3,l=3+o%3*3,c=t.x+Math.sin(a)*l,h=t.z+Math.cos(a)*l,f=i.W.ground(c,h,t.y+.3);Math.abs(f-t.y)>1.6||i.W.ray(t.x,t.y+.8,t.z,Math.sin(a),0,Math.cos(a),l,1).hit||!i.W.sees(n,[c,f+1.1,h])&&l<r&&(s={x:c,z:h},r=l)}return s}function Uf(i,t,e,n){let s=i.R,r=i.W,o=i.zone,a=i.gun(t),l=a?(t.inv[Ft[a.k].a]||0)+a.n:0,c=(m,x,p=0)=>Math.hypot(m-o.nx,x-o.nz)<o.nr-p,h=!a||l<45||!t.vest&&e.houses<3||e.houses<1+t.sk*2,f=Math.max(0,Math.hypot(t.x-o.nx,t.z-o.nz)-o.nr),u=f>0&&(o.mode==="go"||o.t<f/5+22);if(n||u&&!(h&&!a&&o.ph<1)){let m=null;for(let x=0;x<14;x++){let p=Math.atan2(t.x-o.nx,t.z-o.nz)+(s()-.5)*1.9,g=o.nr*(.25+s()*.6),y=o.nx+Math.sin(p)*g,_=o.nz+Math.cos(p)*g;if(r.terr(y,_)>.5){m={x:y,z:_};break}}io(i,t,[m||{x:o.nx,z:o.nz}],"zone");return}if(e.done=e.done||new Set,h||s()<.35&&o.ph<3){let m=null,x=1e9;for(let p of r.homes){if(e.done.has(p.i)||!p.b.door||!p.b.nodes.length)continue;let g=Math.hypot(p.x-t.x,p.z-t.z);if(g>260||o.ph>0&&!c(p.x,p.z))continue;let y=g*(.7+s()*.6)+(t.drop&&p.i===t.drop.h&&!e.houses?-200:0);y<x&&(x=y,m=p)}if(m){e.done.add(m.i),io(i,t,Df(i,t,m),"loot");return}}if(s()<.45){let m=null,x=1e9;for(let p of r.homes){if(!p.b.door||!p.b.nodes.length||!c(p.x,p.z))continue;let g=Math.hypot(p.x-t.x,p.z-t.z)*(.6+s());g<x&&g<160&&(x=g,m=p)}if(m){let p=Df(i,t,m);io(i,t,p.slice(0,2+Math.floor(s()*4)),"hold");return}}for(let m=0;m<12;m++){let x=s()*6.28,p=25+s()*70,g=t.x+Math.sin(x)*p,y=t.z+Math.cos(x)*p;if(r.terr(g,y)>1.5&&r.slope(g,y)<.8&&(c(g,y)||m>9)){io(i,t,[{x:g,z:y}],"roam");return}}io(i,t,[{x:o.nx,z:o.nz}],"zone")}var ie=(i,t,e)=>i<t?t:i>e?e:i,Hn=i=>(i=(i+Math.PI)%6.283185307,i<0?i+Math.PI:i-Math.PI),bi=i=>(i=ie(i,0,1),i*i*(3-2*i)),Qc=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),so=[1.78,1.22,.55],Nm=[1.62,1.12,.36],ks=(i,t)=>({k:i,n:t?Ft[i].mag:0,sc:Ft[i].sc?"scope4":null,supp:0,ext:0}),oo=i=>i.ext?Ft[i.k].ext:Ft[i.k].mag,ao=class{constructor(t,e,n){this.W=t,this.R=ps(e*77+5),this.lv=n.lv??1,this.o=n,this.t=0,this.A=[],this.bul=[],this.items=new Map,this.iid=1,this.nade=[],this.smokes=[],this.boxes=[],this.host=n.host!==!1,this.evs=[],this.phase=-1,this.place=0,this.ig=new Map,this.tick=0;let s=this.R,r=s()*6.28,o=(s()-.5)*260,a=Math.sin(r),l=Math.cos(r);this.plane={x:-a*760+l*o,z:-l*760-a*o,y:250,dx:a,dz:l,v:44,a:r,sx:0,sz:0,on:!n.noPlane},this.plane.sx=this.plane.x,this.plane.sz=this.plane.z,this.zone={x:0,z:0,r:700,x0:0,z0:0,r0:700,x1:0,z1:0,r1:700,ph:-1,t:n.zoneT??115,mode:"wait",dps:.4},this.nextZone(),n.loot!==!1&&this.genLoot()}ev(t,e,n,s,r){this.evs.push([t,e,n,s,r])}rnd(t,e){return t+this.R()*(e-t)}add(t){let e={id:this.A.length,name:"",tag:"b0",team:-1,bot:0,own:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,stance:0,hp:100,boost:0,alive:1,down:0,mode:"plane",guns:[null,null,null],cur:-1,vest:null,helm:null,pack:0,inv:{},act:null,aim:0,ads:0,want:0,sprint:0,air:0,kills:0,dmg:0,bloom:0,nf:0,shots:0,in:{x:0,z:0,run:0,fire:0,ads:0,jump:0},rp:0,ry:0,hurtT:-9,lastBy:null,land:0,peek:0,...t};return this.A.push(e),e}fill(t){let e=this.R,n=Lf.slice().sort(()=>e()-.5),s=["b0","b1","b2","b3","b4"];for(let o=0;o<t;o++)this.add({name:n[o%n.length],tag:s[Math.floor(e()*5)],bot:1,own:this.host?1:0,sk:e(),hc:Math.floor(e()*5),jt:0});let r=new Map;if(this.host){for(let o of this.A)if(o.bot){let a=this.plane,l=Oe[Math.floor(e()*Oe.length)],c=e()<.3,h=this.W.homes,u=c?h[Math.floor(e()*h.length)]:h.filter(m=>Math.hypot(m.x-l.x,m.z-l.z)<l.r*1.1).sort(()=>e()-.5)[0]||h[0];for(let m=0;m<40&&r.has(u.i);m++)u=h[Math.floor(e()*h.length)];r.set(u.i,1),o.drop={x:u.x+(e()-.5)*22,z:u.z+(e()-.5)*22,h:u.i};let d=(o.drop.x-a.sx)*a.dx+(o.drop.z-a.sz)*a.dz;o.jt=ie(d-70-e()*60,230,1290)/a.v}}}spawn(t,e,n,s,r={}){let o={id:r.id||this.iid++,k:t,n:r.n||1,l:r.l||0,x:e,y:n,z:s,a:r.a??this.iid*2.4%6.28,g:r.g||null};this.items.set(o.id,o);let a=Math.floor(e/12)*1e3+Math.floor(s/12),l=this.ig.get(a);return l||this.ig.set(a,l=new Set),l.add(o),o.c=a,this.live&&!r.id&&this.ev("spawn",o),o}unspawn(t){this.items.delete(t.id);let e=this.ig.get(t.c);e&&e.delete(t)}near(t,e,n,s,r,o){let a=Math.floor((t-s)/12),l=Math.floor((t+s)/12),c=Math.floor((n-s)/12),h=Math.floor((n+s)/12),f=[];for(let u=a;u<=l;u++)for(let d=c;d<=h;d++){let m=this.ig.get(u*1e3+d);if(m)for(let x of m)(o||Math.abs(x.y-e)<1.5)&&Math.hypot(x.x-t,x.z-n)<s&&(!r||r(x))&&f.push(x)}return f}roll(t=0){let e=this.R,n=e();if(n<.36){let r=e()+t*.2;return["gun",r<.2?"pistol":r<.38?"smg":r<.5?"shotgun":r<.72?"ak":r<.9?"ar":r<.96?"dmr":"sniper"]}if(n<.5)return["ammo"];if(n<.7){let r=e(),o=e()+t*.25<.55?1:e()<.8?2:3,a=r<.36?"vest":r<.72?"helm":"pack";return[a,a==="pack"?Math.min(o,2):o]}if(n<.86){let r=e();return["heal",r<.5?"bandage":r<.72?"drink":r<.95?"aid":"medkit"]}if(n<.93)return["nade",e()<.6?"frag":"smoke"];let s=e();return["att",s<.34?"rds":s<.54?"scope4":s<.76?"ext":"supp"]}genLoot(){let t=this.R;for(let e of this.W.loot){if(t()<.06)continue;let n=Oe.find(o=>Math.hypot(o.x-e.x,o.z-e.z)<o.r*1.1),s=n&&/fort|camp|town|port/.test(n.k)?1:0,r=1+(t()<.5?1:0)+(s&&t()<.35?1:0);for(let o=0;o<r;o++)this.put1(this.roll(s),e.x+(o?(t()-.5)*1.1:0),e.y,e.z+(o?(t()-.5)*1.1:0))}}put1([t,e],n,s,r){let o=this.R;if(t==="gun"){this.spawn(e,n,s,r,{g:ks(e,0)});let a=Ft[e].a;for(let l=0;l<2;l++)this.spawn(a,n+(o()-.5)*.7,s,r+.3+o()*.3,{n:qe[a].s})}else if(t==="ammo"){let a=["a556","a762","a9","a12"][Math.floor(o()*3.4)];this.spawn(a,n,s,r,{n:qe[a].s})}else t==="vest"||t==="helm"||t==="pack"?this.spawn(t,n,s,r,{l:e,n:t==="pack"?1:eo[t][e]}):this.spawn(e,n,s,r,{n:e==="bandage"?5:1})}gun(t){return t.cur>=0?t.guns[t.cur]:null}weight(t){let e=0;for(let n in t.inv)e+=(qe[n].w||0)*t.inv[n];return e}room(t,e){let n=qe[e].w||0;return n?Math.floor((ma[t.pack]-this.weight(t))/n+1e-6):99}useful(t,e){let n=e.k;if(Ft[n])return n==="pistol"?!t.guns[2]&&!t.guns[0]:t.guns.slice(0,2).some(o=>o&&o.k===n)?!1:!t.guns[0]||!t.guns[1]?!0:t.bot?ro[n]>Math.min(ro[t.guns[0].k],ro[t.guns[1].k])+1:!1;if(n==="vest"||n==="helm")return!t[n]||e.l>t[n].l||e.l===t[n].l&&e.n>t[n].d+40;if(n==="pack")return e.l>t.pack;if(qe[n].att)return t.guns.some(o=>o&&this.fits(o,n));if(n[0]==="a"&&/\d/.test(n))return t.guns.some(o=>o&&Ft[o.k].a===n)&&(t.inv[n]||0)<(n==="a12"?30:t.bot?120:180)&&this.room(t,n)>0;let r={bandage:10,aid:4,medkit:2,drink:4,frag:3,smoke:2}[n]||0;return(t.inv[n]||0)<r&&this.room(t,n)>0}fits(t,e){let n=Ft[t.k];return e==="rds"?!n.sc&&!n.small&&!t.sc:e==="scope4"?!n.sc&&!n.small&&t.k!=="shotgun"&&t.k!=="smg"&&t.sc!=="scope4":e==="supp"?!t.supp&&t.k!=="shotgun":e==="ext"?!t.ext:!1}take(t,e,n){if(!this.items.has(e.id)||!t.alive||t.down)return!1;let s=e.k,r=this.R,o=(l,c)=>this.spawn(l,t.x+(r()-.5)*.8,t.y+.02,t.z+(r()-.5)*.8,c),a=0;if(Ft[s]){let l=n??(s==="pistol"?2:t.guns[0]?t.guns[1]?!t.bot&&t.cur===1?1:!t.bot&&t.cur===0||ro[t.guns[0].k]<=ro[t.guns[1].k]?0:1:1:0);s==="pistol"&&(l=2);let c=t.guns[l];c&&o(c.k,{g:c}),t.guns[l]=e.g||ks(s),t.cur<0||t.cur===l?(t.cur=l,this.doAct(t,"switch",.55)):t.cur===2&&l<2&&t.bot&&this.sel(t,l)}else if(s==="vest"||s==="helm")t[s]&&o(s,{l:t[s].l,n:Math.max(1,Math.round(t[s].d))}),t[s]={l:e.l,d:e.n};else if(s==="pack")t.pack&&o("pack",{l:t.pack}),t.pack=e.l;else if(qe[s].att){let l=[this.gun(t),...t.guns].find(h=>h&&this.fits(h,s));if(!l)return!1;let c=qe[s].att;c==="sc"?(l.sc&&o(l.sc),l.sc=s):l[c]=1}else{let l=Math.min(e.n,this.room(t,s));if(l<=0)return this.ev("full",t),!1;t.inv[s]=(t.inv[s]||0)+l,a=e.n-l}return a>0?e.n=a:(this.unspawn(e),this.ev("gone",e.id)),this.ev("pick",t,e),!0}left(t,e){e&&(t.dropped??(t.dropped=new Set)).add(e.id??e)}dropInv(t,e,n){let s=t.inv[e]||0;if(n=Math.min(n,s),n<=0)return;t.inv[e]=s-n,t.inv[e]||delete t.inv[e];let r=this.W.ground(t.x,t.z,t.y);this.left(t,this.spawn(e,t.x+Math.sin(t.yaw)*.8,r+.02,t.z+Math.cos(t.yaw)*.8,{n}))}dropGun(t,e){let n=t.guns[e];n&&(t.guns[e]=null,this.left(t,this.spawn(n.k,t.x+Math.sin(t.yaw)*.8,t.y+.02,t.z+Math.cos(t.yaw)*.8,{g:n})),t.cur===e&&(t.act=null,t.cur=t.guns.findIndex(s=>s)))}doAct(t,e,n,s={}){t.act={n:e,t:0,d:n,...s}}sel(t,e){t.cur===e||e>=0&&!t.guns[e]||t.down||(t.cur=e,this.doAct(t,"switch",e===2?.45:.7),t.ads=0,this.ev("switch",t))}reload(t){let e=this.gun(t);if(!e||t.act||t.down)return;let n=Ft[e.k],s=t.inv[n.a]||0;if(e.n>=oo(e)||s<=0)return;let r=Math.min(oo(e)-e.n,s);this.doAct(t,"reload",n.bolt&&e.k==="shotgun"?.55*r+.4:n.rel,{need:r}),this.ev("reload",t)}heal(t,e){if(!(t.inv[e]>0)||t.down||t.mode!=="ground"||t.act&&t.act.n!=="switch")return!1;let n=qe[e];return n.cap&&t.hp>=n.cap?(this.ev("hpfull",t),!1):(this.doAct(t,"heal",n.t,{k:e}),this.ev("heal",t,e),!0)}throwN(t,e){!(t.inv[e]>0)||t.act||t.down||t.mode!=="ground"||(this.doAct(t,"throw",1.15,{k:e,done:0}),this.ev("pin",t))}endAct(t){let e=t.act;if(t.act=null,e.n==="reload"){let n=this.gun(t),s=n&&Ft[n.k];if(!n)return;let r=Math.min(oo(n)-n.n,t.inv[s.a]||0);n.n+=r,t.inv[s.a]-=r,t.inv[s.a]<=0&&delete t.inv[s.a]}else if(e.n==="heal"){let n=qe[e.k];t.inv[e.k]--,t.inv[e.k]<=0&&delete t.inv[e.k],n.hp&&(t.hp=Math.max(t.hp,Math.min(n.cap,t.hp+n.hp))),n.boost&&(t.boost=Math.min(100,t.boost+n.boost)),this.ev("healed",t)}else if(e.n==="revive"){let n=e.b;n&&n.down&&n.alive&&this.ev("revive",n,t)}}eye(t){let e=t.pk||0;return[t.x-Math.cos(t.yaw)*e*.32,t.y+Nm[t.stance]+(t.down?-.1:0),t.z+Math.sin(t.yaw)*e*.32]}tryFire(t){let e=this.gun(t);if(!e||t.act||t.mode!=="ground"||t.down||t.clip||this.t<t.nf)return!1;let n=Ft[e.k];if(!n.auto&&t.held)return!1;if(e.n<=0)return t.held||this.ev("dry",t),t.held=1,t.nf=this.t+.25,t.inv[n.a]>0&&this.reload(t),!1;if(t.sprint)return t.sprint=0,t.nf=Math.max(t.nf,this.t+.14),!1;t.held=1,e.n--,t.nf=Math.max(this.t,t.nf+60/n.rpm),t.aimT=this.t+1.1,t.shots++;let s=this.eye(t),r=Math.hypot(t.vx,t.vz),o=[1,.8,.62][t.stance],a=(n.hip+(n.ads-n.hip)*bi(t.ads))*o+r*(t.ads>.5?.1:.3)+(t.air?4:0)+t.bloom*(t.ads>.5?.05:.5)+(t.err||0),l=t.mz?t.mz:[s[0]+Math.sin(t.yaw)*.5,s[1]-.08,s[2]+Math.cos(t.yaw)*.5],c;if(t.pt){c=[t.pt[0]-l[0],t.pt[1]-l[1],t.pt[2]-l[2]];let u=Math.hypot(...c);u<1.2&&(c=[Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)],u=1),c=c.map(d=>d/u),u>25&&!n.sc&&(c[1]+=.5*9.8*u/(n.v*n.v)*(u<100?1:100/u))}else c=[Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)];if(t.mz){let u=[l[0]-s[0],l[1]-s[1],l[2]-s[2]],d=Math.hypot(...u);d>.05&&this.W.ray(s[0],s[1],s[2],u[0]/d,u[1]/d,u[2]/d,d,1).hit&&(l=s)}let h=n.pel||1;for(let u=0;u<h;u++){let d=a*.01745*Math.sqrt(Math.random())*(h>1?.8:.7),m=Math.random()*6.28,x=Math.cos(m)*d,p=Math.sin(m)*d,g=Math.cos(t.yaw),y=Math.sin(t.yaw),_=[c[0]+g*x,c[1]+p,c[2]-y*x],M=Math.hypot(..._);this.shoot(t,e.k,l,_.map(b=>b/M),n,u)}t.bloom=Math.min(5,t.bloom+(n.bolt?2:.55));let f=(t.stance===2?.55:t.stance===1?.78:1)*(t.ads>.5?1:.8);return t.rp+=n.rec[0]*f*.01745*(.85+Math.random()*.3),t.ry+=n.rec[1]*f*.01745*(Math.random()-.5)*2,this.ev("shot",t,e.k,l,c),this.noise(t,e.supp?45:260),n.bolt&&e.n>0&&this.doAct(t,"bolt",n.rpm<50?1.15:.62),!0}noise(t,e){for(let n of this.A)if(n.bot&&n.own&&n.alive&&n!==t&&n.team!==t.team){let s=Qc(t,n);s<e&&(n.hear={x:t.x+(this.R()-.5)*s*.25,z:t.z+(this.R()-.5)*s*.25,y:t.y,t:this.t,d:s,by:t.id})}}shoot(t,e,n,s,r,o,a){this.bul.push({x:n[0],y:n[1],z:n[2],vx:s[0]*r.v,vy:s[1]*r.v,vz:s[2]*r.v,a:t,k:e,t:0,s:[...n],tr:o<2&&o===0,ghost:a||0,w:new Set})}caps(t){let e=t.rig;if(e&&t.rigT>this.t-.2){let a=c=>e.j(c),l=e.at(21,[0,.075,.02]);return[[l,l,.125,0],[a(9),a(11),.185,1],[a(11),a(20),.17,1],[a(0),a(9),.175,1],[a(1),a(2),.1,2],[a(5),a(6),.1,2],[a(2),a(3),.07,2],[a(6),a(7),.07,2],[a(14),a(15),.065,2],[a(17),a(18),.065,2],[a(15),a(16),.055,2],[a(18),a(19),.055,2]]}let n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=(a,l)=>[t.x+n*a,t.y+l,t.z+s*a];if(t.stance===2||t.down)return[[r(.42,.32),r(.42,.32),.13,0],[r(-.35,.15),r(.25,.22),.2,1],[r(-1.1,.1),r(-.35,.13),.12,2]];let o=so[t.stance];return[[r(.03,o-.13),r(.03,o-.13),.125,0],[r(0,o*.53),r(.02,o-.38),.2,1],[r(0,.1),r(0,o*.53),.14,2]]}hitA(t,e,n,s,r,o,a,l,c){let h=a,f=null,u=0;for(let d of this.A){if(!d.alive||d===l||d.mode==="plane"||c>=0&&d.team===c)continue;let m=d.x-t,x=d.y+.9-e,p=d.z-n,g=ie(m*s+x*r+p*o,0,a);if(!((m-s*g)**2+(x-r*g)**2+(p-o*g)**2>2.2))for(let[y,_,M,b]of this.caps(d)){let w=Fm(t,e,n,s,r,o,y,_,M);w>=0&&w<h&&(h=w,f=d,u=b)}}return f?{a:f,t:h,p:u}:null}bullets(t){let e=this.bul,n=0;for(let s of e){let r=Ft[s.k];s.vy-=9.8*t;let o=Math.hypot(s.vx,s.vy,s.vz),a=o*t,l=s.vx/o,c=s.vy/o,h=s.vz/o,f=this.W.ray(s.x,s.y,s.z,l,c,h,a),u=this.hitA(s.x,s.y,s.z,l,c,h,f.t,s.a,s.a.team);if(u){let d=[s.x+l*u.t,s.y+c*u.t,s.z+h*u.t],m=Math.hypot(d[0]-s.s[0],d[2]-s.s[2]);if(this.ev("flesh",u.a,d,[l,c,h],s),!s.ghost){let x=m>r.far?Math.max(.45,1-(m-r.far)/(r.far*2.2)):1;this.damage(u.a,r.dmg*x,s.a,s.k,u.p,[l,c,h],m)}continue}if(f.hit){this.ev("impact",[s.x+l*f.t,s.y+c*f.t,s.z+h*f.t],f.n,f.m,s);continue}if(s.x+=l*a,s.y+=c*a,s.z+=h*a,s.t+=t,s.y<0&&s.y-c*a>=0&&this.W.terr(s.x,s.z)<0){this.ev("splash",[s.x,0,s.z]);continue}s.t<1.6&&Math.abs(s.x)<800&&Math.abs(s.z)<800&&(e[n++]=s)}e.length=n}damage(t,e,n,s,r,o,a){if(!t.alive||t.mode==="plane")return;let l=Ft[s],c=e;if(l){c*=r===0?l.hs||2.35:r===2?.55:1;let h=r===0?t.helm:r===1?t.vest:null;if(h&&h.d>0){let f=c*Jc[h.l];h.d-=c,c-=f,h.d<=0&&(r===0?t.helm=null:t.vest=null,this.ev("broke",t,r))}n&&n.bot&&!t.bot?c*=this.hd??[.36,.42,.52][this.lv]:n&&n.bot&&t.bot&&(c*=.45)}else s==="fist"&&n&&n.bot&&(c*=.4);if(n&&!n.bot&&n.own&&this.ev("mark",n,t,r,c),!t.own){n&&n.own&&(n.dmg+=c),this.ev("nethit",t,c,n,{k:s,part:r,dir:o,D:a});return}this.hurt(t,c,n,s,r,o,a)}hurt(t,e,n,s,r,o,a){t.alive&&(t.hp-=e,t.hurtT=this.t,t.hurtBy=n,t.aimHit=this.t,n&&(n.dmg+=e,t.lastBy=n,t.lastK=s,t.lastD=a,t.lastP=r),t.act&&t.act.n==="heal"&&t.bot,this.ev("hurt",t,e,n,{dir:o,part:r,k:s}),t.hp<=0&&(t.team>=0&&this.A.find(c=>c!==t&&c.team===t.team&&c.alive&&!c.down)&&!t.down&&t.mode==="ground"?(t.down=1,t.hp=100,t.act=null,t.downBy=n,t.downK=s,t.ads=0,this.ev("down",t,n,s)):this.kill(t,t.down&&t.downBy?t.downBy:n,t.down&&t.downK||s,o,a,r)))}kill(t,e,n,s,r,o){if(t.alive){t.alive=0,t.hp=0,t.down=0,t.act=null,t.dieT=this.t,t.rank=this.alive()+1,e&&e!==t&&(e.team<0||e.team!==t.team)&&e.kills++,this.ev("kill",t,e,n,{dir:s,D:r,part:o}),t.own&&t.mode!=="plane"&&this.dropAll(t);for(let a of this.A)a.team>=0&&a.team===t.team&&a.alive&&a.down&&a.own&&this.kill(a,e,n,s,r,o);this.check()}}dropAll(t){let e=this.W.ground(t.x,t.z,t.y+.5),n=this.R,s=[];for(let a of t.guns)a&&s.push([a.k,{g:a}]);for(let a of["vest","helm"])t[a]&&s.push([a,{l:t[a].l,n:Math.max(1,Math.round(t[a].d))}]);t.pack&&s.push(["pack",{l:t.pack}]);for(let a in t.inv)t.inv[a]>0&&s.push([a,{n:t.inv[a]}]);let r={x:t.x+Math.cos(t.yaw)*.85,y:e,z:t.z-Math.sin(t.yaw)*.85,a:n()*6.28,n:t.name};this.boxes.push(r);let o=[];s.forEach(([a,l],c)=>{let h=c/Math.max(1,s.length)*6.28,f=.75+c%2*.3,u=this.spawn(a,t.x+Math.cos(h)*f,e+.02,t.z+Math.sin(h)*f,l);o.push(u)}),this.ev("box",r,o),t.guns=[null,null,null],t.cur=-1,t.inv={}}alive(){let t=0;for(let e of this.A)e.alive&&t++;return t}check(){if(this.over)return;let t=new Set;for(let e of this.A)e.alive&&t.add(e.team>=0?"t"+e.team:e.id);if(t.size<=1&&this.A.length>2&&!this.o.free){this.over=1;for(let e of this.A)(e.alive||e.team>=0&&t.has("t"+e.team))&&(e.rank=1);this.ev("win",this.A.find(e=>e.alive))}}nades(t){let e=0;for(let n of this.nade){n.t-=t,n.vy-=9.8*t;let s=Math.hypot(n.vx,n.vy,n.vz),r=s*t;if(r>1e-4){let o=this.W.ray(n.x,n.y,n.z,n.vx/s,n.vy/s,n.vz/s,r+.05);if(o.hit){let a=Math.max(0,o.t-.05)/s;n.x+=n.vx*a,n.y+=n.vy*a,n.z+=n.vz*a;let l=n.vx*o.n[0]+n.vy*o.n[1]+n.vz*o.n[2];n.vx=(n.vx-1.42*l*o.n[0])*.62,n.vy=(n.vy-1.42*l*o.n[1])*.62,n.vz=(n.vz-1.42*l*o.n[2])*.62,Math.abs(l)>1.2&&this.ev("bounce",[n.x,n.y,n.z])}else n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t}if(n.y<this.W.terr(n.x,n.z)+.04&&(n.y=this.W.terr(n.x,n.z)+.04,n.vy<0&&(n.vy=0)),n.sp=(n.sp||0)+s*t*3,n.t>0){this.nade[e++]=n;continue}n.k==="frag"?this.boom(n):(this.smokes.push({x:n.x,y:n.y,z:n.z,t:0,d:24}),this.ev("smoke",[n.x,n.y,n.z]))}this.nade.length=e,e=0;for(let n of this.smokes)n.t+=t,n.t<n.d&&(this.smokes[e++]=n);this.smokes.length=e}boom(t){if(this.ev("boom",[t.x,t.y,t.z]),t.a&&this.noise(t.a,220),!t.ghost)for(let e of this.A){if(!e.alive||e.mode!=="ground")continue;let n=[e.x,e.y+so[e.stance]*.5,e.z],s=Math.hypot(n[0]-t.x,n[1]-t.y,n[2]-t.z);if(s>8.5||t.a&&e!==t.a&&e.team>=0&&e.team===t.a.team||!this.W.sees([t.x,t.y+.3,t.z],n))continue;let r=165*Math.pow(1-s/8.5,1.25)*(e.vest?1-Jc[e.vest.l]*.6:1);this.damage(e,r,t.a,"frag",1,[(n[0]-t.x)/s,.5,(n[2]-t.z)/s],s)}}smoky(t,e){for(let n of this.smokes){if(n.t<1.2)continue;let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=s*s+r*r+o*o,l=ie(((n.x-t[0])*s+(n.y+1.4-t[1])*r+(n.z-t[2])*o)/a,0,1);if(Math.hypot(t[0]+s*l-n.x,t[1]+r*l-n.y-1.4,t[2]+o*l-n.z)<3.4)return!0}return!1}nextZone(){let t=this.zone,e=++t.ph;if(e>=no.length){t.mode="end";return}let[n,s,r,o]=no[e],a=this.R,l=0,c=0;for(let h=0;h<60;h++){let f=a()*6.28,u=Math.sqrt(a())*Math.max(0,(e===0?210:t.r1-r)*.92);if(l=t.x1+Math.cos(f)*u,c=t.z1+Math.sin(f)*u,this.W.terr(l,c)>2.5&&this.W.slope(l,c)<.5)break}t.nx=l,t.nz=c,t.nr=r,t.dps=e?no[e-1][3]:.4,t.mode="wait",e&&(t.t=n),t.sd=s,t.x0=t.x1,t.z0=t.z1,t.r0=t.r1}zones(t){let e=this.zone;if(e.mode!=="end")if(e.t-=t,e.mode==="wait")e.t<=0&&(e.mode="go",e.t=e.sd,e.dps=no[e.ph][3],this.ev("zone","go"));else{let n=1-Math.max(0,e.t)/e.sd;e.x=e.x0+(e.nx-e.x0)*n,e.z=e.z0+(e.nz-e.z0)*n,e.r=e.r0+(e.nr-e.r0)*n,e.t<=0&&(e.x1=e.nx,e.z1=e.nz,e.r1=e.nr,this.host?((e.ph===0||e.ph===2)&&this.airdrop(),this.nextZone(),this.ev("zone",e.mode)):e.mode="hold")}}airdrop(){let t=this.zone,e=this.R,n=0,s=0;for(let o=0;o<40;o++){let a=e()*6.28,l=Math.sqrt(e())*t.nr*.8;if(n=t.nx+Math.cos(a)*l,s=t.nz+Math.sin(a)*l,this.W.terr(n,s)>2&&this.W.ground(n,s,500)-this.W.terr(n,s)<.2&&this.W.slope(n,s)<.35)break}let r=e()*6.28;this.drop={x:n,z:s,y:190,g:this.W.terr(n,s),t:0,a:r,on:1},this.ev("drop",this.drop)}drops(t){let e=this.drop;if(e&&(e.t+=t,e.on===1&&e.t>6&&(e.y-=9*t,e.y<=e.g))){if(e.y=e.g,e.on=2,this.host){let n=[["gun",this.R()<.5?"sniper":"dmr"],["vest",3],["helm",3],["heal","medkit"],["heal","aid"],["att","supp"],["att","ext"],["nade","frag"]],s=[...this.items.keys()].length,r=this.iid;n.forEach((a,l)=>{let c=l/n.length*6.28;this.put1(a,e.x+Math.cos(c)*1.5,e.g+.03,e.z+Math.sin(c)*1.5)});let o=[];for(let a=r;a<this.iid;a++)o.push(this.items.get(a));this.ev("box",null,o)}this.ev("dropped",e)}}move(t,e){let n=this.W,s=t.in;if(t.mode==="plane"){let S=this.plane;t.x=S.x,t.y=S.y,t.z=S.z,t.vx=S.dx*S.v,t.vz=S.dz*S.v;return}if(t.mode==="dive"||t.mode==="chute"){let S=t.mode==="chute",E=Math.sin(t.yaw),T=Math.cos(t.yaw),C=t.y-Math.max(0,n.ground(t.x,t.z,t.y)),L=S?7+8*Math.max(0,s.z):9+19*Math.max(0,s.z),P=(S?4:9)*s.x,D=S?7.2+2.6*Math.max(0,-t.pitch):30+22*bi(-t.pitch/.9),U=1-Math.exp(-e*(S?1.6:1.3)),z=E*L*(s.z<-.3?.15:1)+T*P,N=T*L*(s.z<-.3?.15:1)-E*P;if(t.vx+=(z-t.vx)*U,t.vz+=(N-t.vz)*U,t.vy+=(-D-t.vy)*(1-Math.exp(-e*(S?2.2:1))),t.x=ie(t.x+t.vx*e,-780,780),t.z=ie(t.z+t.vz*e,-780,780),t.y+=t.vy*e,!S&&(C<62||s.jump)&&(C<230&&(t.mode="chute",t.cht=this.t,this.ev("chute",t)),s.jump=0),C<16){let k={x:t.x,z:t.z};n.slide(k,.4,t.y,t.y+1.7),t.x=k.x,t.z=k.z}let G=n.ground(t.x,t.z,t.y+.3);t.y<=Math.max(G,-1.2)&&(t.y=Math.max(G,-1.2),t.mode="ground",t.vy=0,t.vx*=.4,t.vz*=.4,t.land=.5,t.landT=this.t,this.ev("land",t,6));return}if(t.clip){let S=t.clip;S.t+=e;let E=Math.min(1,S.t/S.d),T=bi((E-.12)/.7);t.x=S.x0+(S.x1-S.x0)*T,t.z=S.z0+(S.z1-S.z0)*T;let C=bi(E/.45),L=bi((E-.5)/.45);t.y=S.y0+(S.top-.25-S.y0)*C+(S.y1-S.top+.25)*L,t.vx=(S.x1-S.x0)/S.d,t.vz=(S.z1-S.z0)/S.d,E>=1&&(t.clip=null,t.y=S.y1,t.air=0,t.vy=0);return}let r=-1.15,o=n.terr(t.x,t.z)<r&&n.ground(t.x,t.z,t.y)<r;t.swim=o&&t.y<r+.5?1:0;let a=this.gun(t),l=Math.hypot(s.x,s.z),c=l>1?s.x/l:s.x,h=l>1?s.z/l:s.z;l=Math.min(1,l),(t.swim||t.down)&&(t.stance=0);let f=s.run&&h>.35&&l>.5&&t.stance<2&&!(t.act&&/heal|throw|revive/.test(t.act.n))&&this.t>t.nf-.05+(t.want?9:0)&&!s.fire;f&&t.stance===1&&this.setStance(t,0),t.sprint=f&&!t.swim&&!t.down?1:0;let u=t.sprint?(a&&t.cur<2?6:6.3)+t.boost*.004:t.stance===2?1.15:t.stance===1?2.7:4.4;t.ads>.5?u=Math.min(u,t.stance===1?1.5:2.1):this.t<(t.aimT||0)&&!t.sprint&&(u=Math.min(u,3.5)),h<-.2&&(u*=.78),t.act&&t.act.n==="heal"&&(u=Math.min(u,1.5)),t.act&&t.act.n==="revive"&&(u=0),t.swim&&(u=2.4),t.down&&(u=.85),t.landT&&this.t-t.landT<.35&&(u*=.45),u*=l<.55&&!t.sprint?.42:1;let d=Math.sin(t.yaw),m=Math.cos(t.yaw),x=(d*h+m*c)*(l?u:0),p=(m*h-d*c)*(l?u:0),g=1-Math.exp(-e*(t.air?1.1:l?7.5:11));if(t.vx+=(x-t.vx)*g,t.vz+=(p-t.vz)*g,!t.air&&!t.swim){let E=n.terr(t.x+.5,t.z)-n.terr(t.x-.5,t.z),T=n.terr(t.x,t.z+.5)-n.terr(t.x,t.z-.5),C=Math.hypot(E,T);C>.95&&t.y-n.terr(t.x,t.z)<.1&&(t.vx-=E/C*9*(C-.8)*e*3,t.vz-=T/C*9*(C-.8)*e*3)}s.jump&&(s.jump=0,!t.air&&!t.swim&&!t.down&&(t.stance?this.setStance(t,t.stance-1):this.vault(t)||(t.vy=4.3,t.air=1,t.y+=.02,this.ev("jump",t))));let y={x:t.x+t.vx*e,z:t.z+t.vz*e},_=so[t.stance],M=t.stance===2?.34:.3;if(n.slide(y,M,t.y+(t.air?.25:.43),t.y+(t.down?.6:_))&&(t.blk=this.t),t.stance===2){let S={x:y.x+d*.55,z:y.z+m*.55},E={...S};n.slide(S,.2,t.y+.4,t.y+.6)&&(y.x+=S.x-E.x,y.z+=S.z-E.z)}let b=(y.x-t.x)/e,w=(y.z-t.z)/e;if(Math.hypot(b,w)<Math.hypot(t.vx,t.vz)&&(t.vx=b,t.vz=w),t.x=ie(y.x,-590,590),t.z=ie(y.z,-590,590),t.swim){t.y+=(r-.12-t.y)*(1-Math.exp(-e*5)),t.vy=0,t.air=0;return}let v=n.ground(t.x,t.z,t.y,t.air?.15:.43);if(t.air){if(t.vy-=9.8*1.12*e,t.y+=t.vy*e,t.vy>0){let S=n.roof(t.x,t.z,t.y+1);t.y+_>S&&(t.y=S-_,t.vy=0)}if(t.y<=v){let S=-t.vy;t.y=v,t.air=0,t.vy=0,n.terr(t.x,t.z)>-.6&&(this.ev("land",t,S),t.landT=S>4?this.t:t.landT,t.land=ie((S-2)*.06,0,.6),S>10.5&&this.damage(t,(S-10.5)*11,null,"fall",2,[0,-1,0],0))}else t.y<r&&o&&(t.air=0,t.swim=1,this.ev("splash",[t.x,0,t.z]))}else t.y-v>.46?(t.air=1,t.vy=0):(t.dy=(t.dy||0)*1,t.y=v)}setStance(t,e){t.swim||t.air||t.down||e<t.stance&&this.W.roof(t.x,t.z,t.y+so[t.stance]-.1)-t.y<so[e]||e!==t.stance&&(t.stance=e,this.ev("stance",t))}vault(t){let e=this.W,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r={x:t.x+n*.55,z:t.z+s*.55};if(!e.slide(r,.22,t.y+.45,t.y+.8))return!1;let o=-99,a=0;for(let y of[.42,.55,.7,.85]){let _=e.ground(t.x+n*y,t.z+s*y,t.y,1.75);_>t.y+.45&&_>o&&(o=_,a=y)}if(o<0&&o<t.y)return!1;let l=o-t.y;if(l>1.75||e.roof(t.x+n*a,t.z+s*a,o+.1)-o<1.02)return!1;let c=a,h=a;for(let y=0;y<6&&(c+=.16,e.ground(t.x+n*c,t.z+s*c,t.y,1.75)>o-.15);y++)h=c;let f=h-a>.7,u=f?a+.35:h+.55,d=t.x+n*u,m=t.z+s*u;if(f&&e.roof(d,m,o+.1)-o<1.6)return!1;let x=f?o:e.ground(d,m,o,.02),p={x:d,z:m};if(e.slide(p,.24,Math.max(x,o-.6)+.5,Math.max(x,o-.6)+1.1)&&Math.hypot(p.x-d,p.z-m)>.3)return!1;let g=Math.max(x,o-1.1);return t.clip={n:"vault",t:0,d:l>1.25?.95:.72,x0:t.x,z0:t.z,y0:t.y,x1:p.x,z1:p.z,y1:g,top:o,vp:[t.x+n*a,o,t.z+s*a],after:x<g},t.air=0,t.ads=0,t.act&&t.act.n!=="switch"&&(t.act=null),this.ev("vault",t),!0}punch(t){t.act||t.down||t.clip||t.mode!=="ground"||t.swim||(t.ps=!t.ps,this.doAct(t,"punch",.48,{s:t.ps?1:0,done:0}),t.aimT=this.t+1)}acts(t,e){let n=t.act;if(n){if(n.t+=e,n.n==="punch"&&!n.done&&n.t>n.d*.32){n.done=1,this.ev("whoosh",t);let s=this.eye(t),r=[Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)],o=null;for(let a of[-.14,0,-.4]){let l=r[1]+a,c=Math.hypot(r[0],l,r[2]);o=o||this.hitA(s[0],s[1],s[2],r[0]/c,l/c,r[2]/c,1.75,t,t.team)}o&&(this.ev("punched",o.a),this.damage(o.a,o.p===0?30:19,t,"fist",o.p,r,1))}if(n.n==="throw"&&!n.done&&n.t>n.d*.58){n.done=1;let s=t.hand||this.eye(t),r=t.pitch+.17,o=t.tv||17;t.inv[n.k]--,t.inv[n.k]<=0&&delete t.inv[n.k];let a={k:n.k,a:t,x:s[0],y:s[1],z:s[2],vx:Math.sin(t.yaw)*Math.cos(r)*o+t.vx*.5,vy:Math.sin(r)*o,vz:Math.cos(t.yaw)*Math.cos(r)*o+t.vz*.5,t:n.k==="frag"?3.4:1.8};this.nade.push(a),this.ev("threw",t,a)}if(n.n==="heal"&&!t.bot&&t.in&&(t.in.fire||t.sprint)){t.act=null,this.ev("cancel",t);return}if(n.n==="revive"){let s=n.b;if(!s||!s.down||!s.alive||Qc(t,s)>2){t.act=null;return}}n.t>=n.d&&this.endAct(t)}}body(t,e){if(t.mode==="plane")return;let n=this.zone;if(Math.hypot(t.x-n.x,t.z-n.z)>n.r){if(t.zt=(t.zt||0)+e,t.zt>1&&(t.zt-=1,this.hurt(t,n.dps,null,"zone",1,null,0),!t.alive))return;t.out=1}else t.out=0,t.zt=0;t.boost>0&&(t.boost=Math.max(0,t.boost-e*.55),t.hp<100&&!t.down&&(t.hp=Math.min(100,t.hp+e*(t.boost>60?1.1:.6)))),t.down&&!this.A.some(s=>s.act&&s.act.n==="revive"&&(s.act.b===t||s.act.net&&s.team===t.team))&&(t.hp-=e*1.5,t.hp<=0&&this.kill(t,t.downBy,t.downK,null,0,1)),t.swim&&t.stance&&(t.stance=0)}upd(t,e){if(this.move(t,e),t.mode==="ground"&&!t.clip){let n=this.gun(t),s=t.in,r=n&&Ft[n.k],o=n&&!t.swim&&!t.down&&!t.sprint&&!(t.act&&/reload|heal|throw|revive|pick/.test(t.act.n));t.want=s.ads&&n?1:0;let a=o&&s.ads?1:0;t.ads=ie(t.ads+(a?1:-1.4)*e/(r?r.t:.2),0,1),t.aim=n&&!t.swim&&!t.down&&(a||t.ads>.1||this.t<(t.aimT||0))?1:0,s.fire&&!t.swim?n?this.tryFire(t):this.punch(t):t.held=0}else t.ads=0,t.aim=0;t.bloom=Math.max(0,t.bloom-e*5),this.acts(t,e),this.body(t,e)}step(t){this.t+=t,this.tick++;let e=this.plane;e.on&&(e.x+=e.dx*e.v*t,e.z+=e.dz*e.v*t,e.s=(e.s||0)+e.v*t,e.s>1650&&(e.on=0));for(let n of this.A)if(!(!n.alive||!n.own))if(n.mode==="plane"&&e.s>(n.bot?1330:1290)&&this.jump(n),n.bot){let s=n.nr=this.focus(n);if(n.mode==="plane"){this.t>n.jt?this.jump(n):(n.x=e.x,n.z=e.z,n.y=e.y);continue}let r=s<120?1:s<260?2:4;if((this.tick+n.id)%r)continue;let o=t*r;Of(this,n,o),this.upd(n,o),n.sd=o,n.st=this.tick}else this.upd(n,t);this.bullets(t),this.nades(t),this.zones(t),this.drops(t)}focus(t){let e=999;for(let n of this.A)!n.bot&&n.mode!=="plane"&&(e=Math.min(e,Qc(t,n)));return e}jump(t){if(t.mode!=="plane")return;let e=this.plane;t.mode="dive",t.x=e.x,t.y=e.y-4,t.z=e.z,t.vx=e.dx*22,t.vz=e.dz*22,t.vy=-4,t.yaw=t.bot?Math.atan2(t.drop.x-t.x,t.drop.z-t.z):t.yaw,this.ev("jumped",t)}},ro={pistol:1,smg:4,shotgun:3,ak:6,ar:6.5,dmr:6.2,sniper:5.5};function Fm(i,t,e,n,s,r,o,a,l){let c=a[0]-o[0],h=a[1]-o[1],f=a[2]-o[2],u=i-o[0],d=t-o[1],m=e-o[2],x=c*c+h*h+f*f;if(x<1e-8){let T=u*n+d*s+m*r,C=u*u+d*d+m*m-l*l,L=T*T-C;if(L<0)return-1;let P=-T-Math.sqrt(L);return P>=0?P:C<0?0:-1}let p=n*c+s*h+r*f,g=n*u+s*d+r*m,y=c*u+h*d+f*m,_=x-p*p,M=_>1e-8?ie((x*-g+p*y)/_*1,0,1e4):0,b=ie((p*M+y)/x,0,1);M=Math.max(0,p*b-g);let w=u+n*M-c*b,v=d+s*M-h*b,S=m+r*M-f*b,E=w*w+v*v+S*S;return E<l*l?Math.max(0,M-Math.sqrt(l*l-E)):-1}var dd=0,Ch=1,pd=2;var Lo=1,md=2,Lr=3,Li=0,pn=1,Ke=2,Ks=0,ws=1,Ph=2,Ih=3,Lh=4,gd=5;var js=100,xd=101,vd=102,_d=103,yd=104,Md=200,Sd=201,bd=202,wd=203,Dh=204,Nh=205,Td=206,Ed=207,Ad=208,Rd=209,Cd=210,Pd=211,Id=212,Ld=213,Dd=214,ja=0,Qa=1,tl=2,br=3,el=4,nl=5,il=6,sl=7,Fh=0,Nd=1,Fd=2,Di=0,Uh=1,zh=2,Oh=3,Bh=4,kh=5,Hh=6,Gh=7;var Vh=300,ss=301,Ts=302,Do=303,No=304,_s=1e3,Ei=1001,rl=1002,Re=1003,Cl=1004;var Wh=1005;var De=1006,Ud=1007;var rs=1008;var Ln=1009,Xh=1010,qh=1011,Dr=1012,Pl=1013,Yn=1014,mn=1015,Zn=1016,Il=1017,Ll=1018,Qs=1020,Yh=35902,Zh=35899,Jh=1021,$h=1022,Mn=1023,Ri=1026,Ni=1027,Nr=1028,Dl=1029,Fi=1030,Nl=1031;var Fl=1033,Fo=33776,Uo=33777,zo=33778,Oo=33779,Ul=35840,zl=35841,Ol=35842,Bl=35843,kl=36196,Hl=37492,Gl=37496,Vl=37488,Wl=37489,Bo=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,ko=36285,uc=36286;var mo=2300,ol=2301,Ja=2302,bh=2303,wh=2400,Th=2401,Eh=2402;var zd=3200;var Kh=0,Od=1,xi="",Wn="srgb",Ys="srgb-linear",go="linear",ye="srgb";var $a=7680;var Bd=519,kd=512,Hd=513,Gd=514,Ho=515,Vd=516,Wd=517,jh=518,Qh=519,tu=35044,os=35048;var eu="300 es",ti=2e3,xo=2001;function Um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zm.Float16Array=Float16Array);function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=wr("canvas");return i.style.display="block",i}var Bf={},Tr=null;function vo(...i){let t="THREE."+i.shift();Tr?Tr("log",t,...i):console.log(t,...i)}function qd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=qd(i);let t="THREE."+i.shift();if(Tr)Tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=qd(i);let t="THREE."+i.shift();if(Tr)Tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ai(...i){let t=i.join(" ");t in Bf||(Bf[t]=!0,Vt(...i))}function Yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zd={[ja]:ja,[tl]:il,[el]:el,[br]:nl,[Qa]:Qa,[il]:tl,[sl]:sl,[nl]:br},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var th=Math.PI/180,al=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Bm(i,t){return(i%t+t)%t}function eh(i,t,e){return(1-e)*i+e*t}function fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ou=class ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var Kt=ou,In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+x*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var q=au,nh=new q,kf=new In,lu=class lu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],_=s[4],M=s[7],b=s[2],w=s[5],v=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*p+a*_+l*w,r[6]=o*g+a*M+l*v,r[1]=c*x+h*y+f*b,r[4]=c*p+h*_+f*w,r[7]=c*g+h*M+f*v,r[2]=u*x+d*y+m*b,r[5]=u*p+d*_+m*w,r[8]=u*g+d*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;var qt=lu,ih=new qt,Hf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),i}var ce=km();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=wr("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Gm=0,rh=new q,on=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=De,o=rs,a=Mn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=tr(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Vh;on.DEFAULT_ANISOTROPY=1;var cu=class cu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,b=(g+1)/2,w=(h+u)/4,v=(f+x)/4,S=(m+p)/4;return _>M&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=v/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;var Me=cu,cl=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rl=class Rl{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,x,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Wm)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ms.crossVectors(n,Gn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ms.crossVectors(n,Gn)),ms.normalize(),ba.crossVectors(Gn,ms),s[0]=ms.x,s[4]=ba.x,s[8]=Gn.x,s[1]=ms.y,s[5]=ba.y,s[9]=Gn.y,s[2]=ms.z,s[6]=ba.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],_=n[7],M=n[11],b=n[15],w=s[0],v=s[4],S=s[8],E=s[12],T=s[1],C=s[5],L=s[9],P=s[13],D=s[2],U=s[6],z=s[10],N=s[14],G=s[3],k=s[7],Z=s[11],it=s[15];return r[0]=o*w+a*T+l*D+c*G,r[4]=o*v+a*C+l*U+c*k,r[8]=o*S+a*L+l*z+c*Z,r[12]=o*E+a*P+l*N+c*it,r[1]=h*w+f*T+u*D+d*G,r[5]=h*v+f*C+u*U+d*k,r[9]=h*S+f*L+u*z+d*Z,r[13]=h*E+f*P+u*N+d*it,r[2]=m*w+x*T+p*D+g*G,r[6]=m*v+x*C+p*U+g*k,r[10]=m*S+x*L+p*z+g*Z,r[14]=m*E+x*P+p*N+g*it,r[3]=y*w+_*T+M*D+b*G,r[7]=y*v+_*C+M*U+b*k,r[11]=y*S+_*L+M*z+b*Z,r[15]=y*E+_*P+M*N+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=l*d-c*u,_=a*d-c*f,M=a*u-l*f,b=o*d-c*h,w=o*u-l*h,v=o*f-a*h;return e*(x*y-p*_+g*M)-n*(m*y-p*b+g*w)+s*(m*_-x*b+g*v)-r*(m*M-x*w+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*a-n*o,_=e*l-s*o,M=e*c-r*o,b=n*l-s*a,w=n*c-r*a,v=s*c-r*l,S=h*x-f*m,E=h*p-u*m,T=h*g-d*m,C=f*p-u*x,L=f*g-d*x,P=u*g-d*p,D=y*P-_*L+M*C+b*T-w*E+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(a*P-l*L+c*C)*U,t[1]=(s*L-n*P-r*C)*U,t[2]=(x*v-p*w+g*b)*U,t[3]=(u*w-f*v-d*b)*U,t[4]=(l*T-o*P-c*E)*U,t[5]=(e*P-s*T+r*E)*U,t[6]=(p*M-m*v-g*_)*U,t[7]=(h*v-u*M+d*_)*U,t[8]=(o*L-a*T+c*S)*U,t[9]=(n*T-e*L-r*S)*U,t[10]=(m*w-x*M+g*y)*U,t[11]=(f*M-h*w-d*y)*U,t[12]=(a*E-o*C-l*S)*U,t[13]=(e*C-n*E+s*S)*U,t[14]=(x*_-m*b-p*y)*U,t[15]=(h*b-f*_+u*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,x=o*h,p=o*f,g=a*f,y=l*c,_=l*h,M=l*f,b=n.x,w=n.y,v=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+M)*b,s[2]=(m-_)*b,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+g))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(m+_)*v,s[9]=(p-y)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=lr.set(s[0],s[1],s[2]).length(),a=lr.set(s[4],s[5],s[6]).length(),l=lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,h=1/a,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ti)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ti)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===xo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Rl.prototype.isMatrix4=!0;var re=Rl,lr=new q,li=new re,Vm=new q(0,0,0),Wm=new q(1,1,1),ms=new q,ba=new q,Gn=new q,Vf=new re,Wf=new In,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,Xf=new q,cr=new In,$i=new re,wa=new q,lo=new q,qm=new q,Ym=new In,qf=new q(1,0,0),Yf=new q(0,1,0),Zf=new q(0,0,1),Jf={type:"added"},Zm={type:"removed"},hr={type:"childadded",child:null},oh={type:"childremoved",child:null},ah=!0,lh=!0,ei=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new di,n=new In,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(lo,wa,this.up):$i.lookAt(wa,lo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),cr.setFromRotationMatrix($i),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),hr.child=t,this.dispatchEvent(hr),hr.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=t}};ei.DEFAULT_UP=new q(0,1,0);var qs=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Bm(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ch(o,r,t+1/3),this.g=ch(o,r,t),this.b=ch(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Wn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return ce.workingToColorSpace(yn.copy(this),t),Math.round(he(yn.r*255,0,255))*65536+Math.round(he(yn.g*255,0,255))*256+Math.round(he(yn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Wn){ce.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Hs),ci.s===0&&(ci.h=Hs.h),Hs.s===0&&(Hs.h=ci.h);let n=eh(ci.h,Hs.h,e),s=eh(ci.s,Hs.s,e),r=eh(ci.l,Hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new me;me.NAMES=Kd;var Pi=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new q,Ki=new q,hh=new q,ji=new q,ur=new q,fr=new q,$f=new q,uh=new q,fh=new q,dh=new q,ph=new Me,mh=new Me,gh=new Me,yo=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Ki.subVectors(n,e),hh.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(Ki),l=hi.dot(hh),c=Ki.dot(Ki),h=Ki.dot(hh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,n),gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Ki.subVectors(t,e),hi.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),hi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),uh.subVectors(t,n);let l=ur.dot(uh),c=fr.dot(uh);if(l<=0&&c<=0)return e.copy(n);fh.subVectors(t,s);let h=ur.dot(fh),f=fr.dot(fh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);dh.subVectors(t,r);let d=ur.dot(dh),m=fr.dot(dh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(fr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return $f.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector($f,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(co),Ea.subVectors(this.max,co),dr.subVectors(t.a,co),pr.subVectors(t.b,co),mr.subVectors(t.c,co),!xh($m,dr,pr,mr,Ea)))return!1;gs.subVectors(pr,dr),xs.subVectors(mr,pr),Gs.subVectors(dr,mr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Gs.z,Gs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Gs.z,0,-Gs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Gs.y,Gs.x,0];return xh(e,dr,pr,mr,Ea)?(Aa.crossVectors(gs,xs),e=[Aa.x,Aa.y,Aa.z],xh(e,dr,pr,mr,Ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new q,new q,new q,new q,new q,new q,new q,new q],ui=new q,Ta=new Un,dr=new q,pr=new q,mr=new q,gs=new q,xs=new q,Gs=new q,co=new q,Ea=new q,Aa=new q,Vs=new q,$m=[1,0,0,0,1,0,0,0,1];function xh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new q,Ra=new Kt,Km=0,Le=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var Mo=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var So=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=new Un,ho=new q,vh=new q,zn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(vh)),this.expandByPoint(ho.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,Qn=new re,_h=new ei,gr=new q,Vn=new Un,uo=new Un,wi=new q,Ca=new q,Pa=new q,fn=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?So:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,Vn.min),Pa.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ca.addVectors(Vn.min,uo.min),Pa.addVectors(Vn.max,uo.max),Vn.expandByPoint(Ca),Vn.expandByPoint(Pa)):(Vn.expandByPoint(uo.min),Vn.expandByPoint(uo.max))}Vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(t,c),wi.add(gr)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new q,l[E]=new q;let h=new q,f=new q,u=new q,d=new Kt,m=new Kt,x=new Kt,p=new q,g=new q;function y(E,T,C){c[E]=c[T]=c[C]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),m.sub(d),x.sub(d);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(L),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(L),a[E].add(p),a[T].add(p),a[C].add(p),l[E].add(g),l[T].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,T=_.length;E<T;++E){let C=_[E],L=C.start,P=C.count;for(let D=L,U=Math.min(t.count,L+P);D<U;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new q,b=new q,w=new q,v=new q;function S(E){w.fromBufferAttribute(s,E),v.copy(w);let T=a[E];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),b.crossVectors(v,T);let L=b.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,T=n.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,f=new q;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Le(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=tr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new q,ns=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?dc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.data.array)}},yh=new q,t0=new q,e0=new qt,fi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e0.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n0=0,Js=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ws,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new q,Mh=new q,Ia=new q,La=new q,ul=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),La.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ia),a=La.dot(this.direction),l=-La.dot(Ia),c=La.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mh).addScaledVector(Ia,u),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,_=n.z-o.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(h),v,S,E,T,C,L,P,D,U,z,N,G;if(M>=b&&M>=w?(E=l,L=f,U=m,G=g,l>=0?(v=c,S=h,T=u,C=d,P=x,D=p,z=y,N=_):(v=h,S=c,T=d,C=u,P=p,D=x,z=_,N=y)):b>=w?(E=c,L=u,U=x,G=y,c>=0?(v=h,S=l,T=d,C=f,P=p,D=m,z=_,N=g):(v=l,S=h,T=f,C=d,P=m,D=p,z=g,N=_)):(E=h,L=d,U=p,G=_,h>=0?(v=l,S=c,T=f,C=u,P=m,D=x,z=g,N=y):(v=c,S=l,T=u,C=f,P=x,D=m,z=y,N=g)),E===0)return null;let k=v/E,Z=S/E,it=1/E,at=T-k*L,Dt=C-Z*L,V=P-k*U,rt=D-Z*U,ct=z-k*G,_t=N-Z*G,st=ct*rt-_t*V,ot=at*_t-Dt*ct,Yt=V*Dt-rt*at;if(s){if(st<0||ot<0||Yt<0)return null}else if((st<0||ot<0||Yt<0)&&(st>0||ot>0||Yt>0))return null;let Tt=st+ot+Yt;if(Tt===0)return null;let zt=it*(st*L+ot*U+Yt*G);return(Tt>0?zt<0:zt>0)?null:this.at(zt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rr=class extends Js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jf=new re,Ws=new ul,Da=new zn,Qf=new q,Na=new q,Fa=new q,Ua=new q,td=new q,ed=new q,nd=new q,za=new Kt,Oa=new Kt,Ba=new Kt,Sh=new Me,ka=new Me,id=new q,Ha=new q,Be=class extends ei{constructor(t=new fn,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ka.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Sh.fromBufferAttribute(o[c],e),a?ka.addScaledVector(Sh,f):ka.addScaledVector(Sh.sub(n),f))}n.add(ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(Da.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Da,Qf)===null||Ws.origin.distanceToSquared(Qf)>(t.far-t.near)**2))&&(jf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(jf),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,b=_;M<b;M+=3){let w=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);s=Ga(this,g,t,n,c,h,f,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),_=a.getX(p+1),M=a.getX(p+2);s=Ga(this,o,t,n,c,h,f,y,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,b=_;M<b;M+=3){let w=M,v=M+1,S=M+2;s=Ga(this,g,t,n,c,h,f,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,_=p+1,M=p+2;s=Ga(this,o,t,n,c,h,f,y,_,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function i0(i,t,e,n,s,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Li,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ha);return c<e.near||c>e.far?null:{distance:c,point:Ha.clone(),object:i}}function Ga(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Na),i.getVertexAttribute("position",l,Fa),i.getVertexAttribute("position",c,Ua);let h=i0(i,t,e,n,Na,Fa,Ua,id);if(h){let f=new q;yo.getBarycoord(id,Na,Fa,Ua,f),s&&(i.getVertexAttribute("uv",a,za),i.getVertexAttribute("uv",l,Oa),i.getVertexAttribute("uv",c,Ba),h.uv=new Kt().addScaledVector(za,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),r&&(i.getVertexAttribute("uv1",a,za),i.getVertexAttribute("uv1",l,Oa),i.getVertexAttribute("uv1",c,Ba),h.uv1=new Kt().addScaledVector(za,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),o&&(i.getVertexAttribute("normal",a,td),i.getVertexAttribute("normal",l,ed),i.getVertexAttribute("normal",c,nd),h.normal=new q().addScaledVector(td,f.x).addScaledVector(ed,f.y).addScaledVector(nd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new q,materialIndex:0};yo.getNormal(Na,Fa,Ua,u.normal),h.face=u,h.barycoord=f}return h}var pi=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Re,h=Re,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new re,sd=new re,Va=[],rd=new Un,s0=new re,fo=new Be,po=new zn,Ii=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),rd.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),po.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),sd.multiplyMatrices(n,xr),fo.matrixWorld=sd,fo.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,Nr,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new zn,r0=new Kt(.5,.5),Wa=new q,mi=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],_=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-m,b-y).normalize(),s[1].setComponents(c+o,d+h,g+m,b+y).normalize(),s[2].setComponents(c+a,d+f,g+x,b+_).normalize(),s[3].setComponents(c-a,d-f,g-x,b-_).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,g-p,b-M).normalize();else if(s[4].setComponents(c-l,d-u,g-p,b-M).normalize(),e===ti)s[5].setComponents(c+l,d+u,g+p,b+M).normalize();else if(e===xo)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=r0.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wa.x=s.normal.x>0?t.max.x:t.min.x,Wa.y=s.normal.y>0?t.max.y:t.min.y,Wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new re,fl=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bo=class extends on{constructor(t=[],e=ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wo=class extends on{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends on{constructor(t,e,n=Yn,s,r,o,a=Re,l=Re,c,h=Ri,f=1){if(h!==Ri&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},To=class extends gi{constructor(t,e=Yn,n=ss,s,r,o=Re,a=Re,l,c=Ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Eo=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cr=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function m(x,p,g,y,_,M,b,w,v,S,E){let T=M/v,C=b/S,L=M/2,P=b/2,D=w/2,U=v+1,z=S+1,N=0,G=0,k=new q;for(let Z=0;Z<z;Z++){let it=Z*C-P;for(let at=0;at<U;at++){let Dt=at*T-L;k[x]=Dt*y,k[p]=it*_,k[g]=D,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),f.push(at/v),f.push(1-Z/S),N+=1}}for(let Z=0;Z<S;Z++)for(let it=0;it<v;it++){let at=u+it+U*Z,Dt=u+it+U*(Z+1),V=u+(it+1)+U*(Z+1),rt=u+(it+1)+U*Z;l.push(at,Dt,rt),l.push(Dt,V,rt),G+=6}a.addGroup(d,G,E),d+=G,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ao=class i extends fn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function y(){let M=new q,b=new q,w=0,v=(e-t)/n;for(let S=0;S<=r;S++){let E=[],T=S/r,C=T*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,D=P*l+a,U=Math.sin(D),z=Math.cos(D);b.x=C*U,b.y=-T*n+p,b.z=C*z,f.push(b.x,b.y,b.z),M.set(U,v,z).normalize(),u.push(M.x,M.y,M.z),d.push(P,1-T),E.push(m++)}x.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let T=x[E][S],C=x[E+1][S],L=x[E+1][S+1],P=x[E][S+1];(t>0||E!==0)&&(h.push(T,C,P),w+=3),(e>0||E!==r-1)&&(h.push(C,L,P),w+=3)}c.addGroup(g,w,0),g+=w}function _(M){let b=m,w=new Kt,v=new q,S=0,E=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*T,0),u.push(0,T,0),d.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let D=L/s*l+a,U=Math.cos(D),z=Math.sin(D);v.x=E*z,v.y=p*T,v.z=E*U,f.push(v.x,v.y,v.z),u.push(0,T,0),w.x=U*.5+.5,w.y=z*.5*T+.5,d.push(w.x,w.y),m++}for(let L=0;L<s;L++){let P=b+L,D=C+L;M===!0?h.push(D,D+1,P):h.push(D+1,D,P),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dl=class i extends fn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new q,M=new q,b=new q;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],M),d(e[w+2],b),l(_,M,b,y)}function l(y,_,M,b){let w=b+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let E=y.clone().lerp(M,S/w),T=_.clone().lerp(M,S/w),C=w-S;for(let L=0;L<=C;L++)L===0&&S===w?v[S][L]=E:v[S][L]=E.clone().lerp(T,L/C)}for(let S=0;S<w;S++)for(let E=0;E<2*(w-S)-1;E++){let T=Math.floor(E/2);E%2===0?(u(v[S][T+1]),u(v[S+1][T]),u(v[S][T])):(u(v[S][T+1]),u(v[S+1][T+1]),u(v[S+1][T]))}}function c(y){let _=new q;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new q;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=p(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;o.push(M,1-b)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let _=o[y+0],M=o[y+2],b=o[y+4],w=Math.max(_,M,b),v=Math.min(_,M,b);w>.9&&v<.1&&(_<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let y=new q,_=new q,M=new q,b=new q,w=new Kt,v=new Kt,S=new Kt;for(let E=0,T=0;E<r.length;E+=9,T+=6){y.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),b.copy(y).add(_).add(M).divideScalar(3);let C=p(b);x(w,T+0,y,C),x(v,T+2,_,C),x(S,T+4,M,C)}}function x(y,_,M,b){b<0&&y.x===1&&(o[_]=y.x-1),M.x===0&&M.z===0&&(o[_]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ro=class i extends dl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var is=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let _=0;_<c;_++){let M=_*f-r;m.push(M,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,M=y+c*(g+1),b=y+1+c*(g+1),w=y+1+c*g;d.push(_,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Co=class i extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new q,u=new q,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],_=g/n,M=o+_*a,b=t*Math.cos(M),w=Math.sqrt(t*t-b*b),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=s+E*r;f.x=-w*Math.cos(T),f.y=b,f.z=w*Math.sin(T),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(E+v,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=h[g][y+1],M=h[g][y],b=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&d.push(_,M,w),(g!==n-1||l<Math.PI)&&d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ad(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var jd={clone:er,merge:Sn},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ml=class extends Js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=t,a=2*e-n;break;case Eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:o=t,l=2*n-e;break;case Eh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[c+b]+_*o[l+b]+M*o[f+b];return r}},vl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},_l=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends ys{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=d*u+m*2,y=f[g],_=f[g+1],M=t*u+m*2,b=h[M],w=h[M+1],v=h0(n,e,y,b,s);r[m]=Qd(v,x,_,w,p)}return r}};function Qd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function c0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function h0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=c0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xa(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xa(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xa(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Om(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=ol;var Ms=class extends qn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=mo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends qn{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=mo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(hd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new Tl,Pr=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,El=class extends Pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ka.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=_r.get(o);f===void 0&&(f=[],_r.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=wr("img");function l(){h(),e&&e(this);let f=_r.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}_r.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ka.remove(`image:${t}`);let u=_r.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}_r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ka.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Io=class extends Pr{constructor(t){super(t)}load(t,e,n,s){let r=new on,o=new El(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var qa=new q,Ya=new In,Ti=new q,$s=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,Ya,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qa,Ya,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new q,ud=new Kt,fd=new Kt,Pn=class extends $s{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(th*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,ud,fd),e.subVectors(fd,ud)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(th*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bs=class extends $s{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ni=class extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,Mr=1,Ir=class extends ei{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(yr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(yr,Mr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(yr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(yr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Al=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",u0=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",f0="[^"+iu.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",su),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),x0=new RegExp("^"+d0+p0+m0+g0+"$"),v0=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"],Ah=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(t){let e=x0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(n)||Za.includes(e.objectIndex)||Za.includes(s)||Za.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ah;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var hu=class hu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hu.prototype.isMatrix2=!0;var Rh=hu;function ru(i,t,e,n){let s=_0(n);switch(e){case Jh:return i*t;case Nr:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case $h:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Fo:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case kl:case Hl:case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Bo:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ko:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(i){switch(i){case Ln:case Xh:return{byteLength:1,components:1};case Dr:case qh:case Zn:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Yn:case Pl:case mn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function M0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ANISOTROPY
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,Qx=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:E0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:U0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:k0,color_fragment:H0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:W0,common:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:dg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:_g,lights_fragment_begin:yg,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Ug,morphtarget_pars_vertex:zg,morphtarget_vertex:Og,normal_fragment_begin:Bg,normal_fragment_maps:kg,normal_pars_fragment:Hg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:$g,premultiplied_alpha_fragment:Kg,project_vertex:jg,dithering_fragment:Qg,dithering_pars_fragment:tx,roughnessmap_fragment:ex,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:fx,tonemapping_fragment:dx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:_x,worldpos_vertex:yx,background_vert:Mx,background_frag:Sx,backgroundCube_vert:bx,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:Ex,depth_vert:Ax,depth_frag:Rx,distance_vert:Cx,distance_frag:Px,equirect_vert:Ix,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Nx,meshbasic_vert:Fx,meshbasic_frag:Ux,meshlambert_vert:zx,meshlambert_frag:Ox,meshmatcap_vert:Bx,meshmatcap_frag:kx,meshnormal_vert:Hx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:Zx,points_vert:Jx,points_frag:$x,shadow_vert:Kx,shadow_frag:jx,sprite_vert:Qx,sprite_frag:t1},Wo=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ks});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=De),new Ir(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Be(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,t,e){return new Wo(i,{minFilter:rs,generateMipmaps:t,type:Zn,colorSpace:Ys,depthBuffer:e})}function Ur(i,t,e){return new dn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:pn,blending:Ks,depthTest:!1,depthWrite:!1})}function ep(i){return Ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(i){return Ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e1=256,ip=256,n1=512,du=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fc(6/r),16),e1),a=Math.min(2*o,ip),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xc(o,!1,!1),n.texture.minFilter=De);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=i1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===Ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fc(s),ip),n1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function i1(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},zi={basic:{uniforms:Sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Sn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Sn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Sn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new me(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Sn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Sn([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Sn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Sn([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Sn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Sn([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Sn([St.common,St.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Sn([St.lights,St.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};zi.physical={uniforms:Sn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var pc={r:0,b:0,g:0},s1=new re,bp=new qt;bp.set(-1,0,0,0,1,0,0,0,1);function r1(i,t,e,n,s,r){let o=new me(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function x(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let v=w.mapping;(v===ss||v===Ts||v===Do||v===No)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(b):w=t.get(w)}return w}function p(b){let w=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let S=b.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new du(i)),v.renderTarget=m.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(b){let w=!1,v=x(b);v===null?_(o,a):v&&v.isColor&&(_(v,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new Be(new Cr(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:er(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=ce.getTransfer(v.colorSpace)!==ye,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Be(new is(2,2),new dn({name:"BackgroundMaterial",uniforms:er(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function _(b,w){b.getRGB(pc,nu(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,_(o,a)},render:g,addToRenderList:y,dispose:M}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,L,P,D,U){let z=!1,N=f(C,D,P,L);r!==N&&(r=N,c(r.object)),z=d(C,D,P,U),z&&m(C,D,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(C,L,P,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,L,P,D){let U=D.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let N=C.isInstancedMesh===!0?C.id:0,G=z[N];G===void 0&&(G={},z[N]=G);let k=G[P.id];k===void 0&&(k={},G[P.id]=k);let Z=k[U];return Z===void 0&&(Z=u(l()),k[U]=Z),Z}function u(C){let L=[],P=[],D=[];for(let U=0;U<e;U++)L[U]=0,P[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function d(C,L,P,D){let U=r.attributes,z=L.attributes,N=0,G=P.getAttributes();for(let k in G)if(G[k].location>=0){let it=U[k],at=z[k];if(at===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(at=C.instanceColor)),it===void 0||it.attribute!==at||at&&it.data!==at.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function m(C,L,P,D){let U={},z=L.attributes,N=0,G=P.getAttributes();for(let k in G)if(G[k].location>=0){let it=z[k];it===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(it=C.instanceColor));let at={};at.attribute=it,it&&it.data&&(at.data=it.data),U[k]=at,N++}r.attributes=U,r.attributesNum=N,r.index=D}function x(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function p(C){g(C,0)}function g(C,L){let P=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;P[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),U[C]!==L&&(i.vertexAttribDivisor(C,L),U[C]=L)}function y(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function _(C,L,P,D,U,z,N){N===!0?i.vertexAttribIPointer(C,L,P,U,z):i.vertexAttribPointer(C,L,P,D,U,z)}function M(C,L,P,D){x();let U=D.attributes,z=P.getAttributes(),N=L.defaultAttributeValues;for(let G in z){let k=z[G];if(k.location>=0){let Z=U[G];if(Z===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let it=Z.normalized,at=Z.itemSize,Dt=t.get(Z);if(Dt===void 0)continue;let V=Dt.buffer,rt=Dt.type,ct=Dt.bytesPerElement,_t=rt===i.INT||rt===i.UNSIGNED_INT||Z.gpuType===Pl;if(Z.isInterleavedBufferAttribute){let st=Z.data,ot=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Yt=Z.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Tt=0;Tt<k.locationSize;Tt++)g(k.location+Tt,st.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)p(k.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Tt=0;Tt<k.locationSize;Tt++)_(k.location+Tt,at/k.locationSize,rt,it,ot*ct,(Yt+at/k.locationSize*Tt)*ct,_t)}else{if(Z.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)g(k.location+st,Z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let st=0;st<k.locationSize;st++)p(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,V);for(let st=0;st<k.locationSize;st++)_(k.location+st,at/k.locationSize,rt,it,at*ct,at/k.locationSize*st*ct,_t)}}else if(N!==void 0){let it=N[G];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(k.location,it);break;case 3:i.vertexAttrib3fv(k.location,it);break;case 4:i.vertexAttrib4fv(k.location,it);break;default:i.vertexAttrib1fv(k.location,it)}}}}y()}function b(){E();for(let C in n){let L=n[C];for(let P in L){let D=L[P];for(let U in D){let z=D[U];for(let N in z)h(z[N].object),delete z[N];delete D[U]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let D=L[P];for(let U in D){let z=D[U];for(let N in z)h(z[N].object),delete z[N];delete D[U]}}delete n[C.id]}function v(C){for(let L in n){let P=n[L];for(let D in P){let U=P[D];if(U[C.id]===void 0)continue;let z=U[C.id];for(let N in z)h(z[N].object),delete z[N];delete U[C.id]}}}function S(C){for(let L in n){let P=n[L],D=C.isInstancedMesh===!0?C.id:0,U=P[D];if(U!==void 0){for(let z in U){let N=U[z];for(let G in N)h(N[G].object),delete N[G];delete U[z]}delete P[D],Object.keys(P).length===0&&delete n[L]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function a1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function l1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Mn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ln&&v!==mn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:b,samples:w}}function c1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fi,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,_=y*4,M=g.clippingState||null;l.value=M,M=h(m,u,_,d);for(let b=0;b!==_;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var sp=256,h1=3,u1=20,wp=256,Tp=16,f1=3,d1=new q,p1=new me,vc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=d1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(p1));let p=new Ir(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sp,fc(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Ts?this._setSize(t.image.length===0?sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-h1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m1(),this._integrationMaterial=g1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-f1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(wp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function m1(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function g1(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function x1(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u1}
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
	`)}function v1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Do||d===No)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Wo(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Do||d===No,x=d===ss||d===Ts;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new vc(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new vc(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Do?u.mapping=ss:d===No&&(u.mapping=Ts),u}function l(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function _1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function y1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,_=p.count>=65535?So:Mo,M=new _(Math.ceil(y/3)*6,1),b=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,E=0;S<y;S+=3){let T=v[S+0],C=v[S+1],L=v[S+2];b[E++]=T,b[E++]=C,b[E++]=C,b[E++]=L,b[E++]=L,b[E++]=T}}else{g=p.version;for(let v=0,S=0;v<y;v+=3){let E=v+0,T=v+1,C=v+2;b[S++]=E,b[S++]=T,b[S++]=T,b[S++]=C,b[S++]=C,b[S++]=E}}M.version=g;let w=r.get(m);w&&t.remove(w),r.set(m,M)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function M1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let E=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*b*4*f),v=new Zs(w,M,b,f);v.type=mn,v.needsUpdate=!0;let S=_*4;for(let T=0;T<f;T++){let C=p[T],L=g[T],P=y[T],D=M*b*4*T;for(let U=0;U<C.count;U++){let z=U*S;d===!0&&(s.fromBufferAttribute(C,U),w[D+z+0]=s.x,w[D+z+1]=s.y,w[D+z+2]=s.z,w[D+z+3]=0),m===!0&&(s.fromBufferAttribute(L,U),w[D+z+4]=s.x,w[D+z+5]=s.y,w[D+z+6]=s.z,w[D+z+7]=0),x===!0&&(s.fromBufferAttribute(P,U),w[D+z+8]=s.x,w[D+z+9]=s.y,w[D+z+10]=s.z,w[D+z+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Kt(M,b)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function w1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var T1={[Uh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function E1(i,t,e,n,s,r){let o=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fn;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let f=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,f),d=new bs(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,_=[],M=!1,b=performance.now();this.setSize=function(w,v){o.setSize(w,v),a!==null&&a.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<_.length;S++){let E=_[S];E.setSize&&E.setSize(w,v)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let v=o.width,S=o.height;_.length>0&&a===null&&(a=new an(v,S,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new an(v,S,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new gi(v,S),r===!0&&(c.format=Ni,c.type=Qs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<_.length;T++){let C=_[T];C.setSize&&C.setSize(v,S),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,v){if(p||w.toneMapping===Di&&_.length===0)return!1;if(y=v,v!==null){let S=v.width,E=v.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Di,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=g,p=!0;let v=performance.now(),S=(v-b)/1e3;b=v;let E=o,T=a;for(let C=0;C<_.length;C++){let L=_[C];L.enabled!==!1&&(L.render(w,T,E,S),L.needsSwap!==!1&&(E=T,T=T===a?l:a))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,f.defines={},ce.getTransfer(m)===ye&&(f.defines.SRGB_TRANSFER="");let C=T1[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(y),w.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ep=new on,Ap=new gi(1,1),Rp=new To(1),Cp=new Zs,Pp=new hl,Ip=new bo,rp=[],op=[],ap=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),Qe(e,n)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),Qe(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),Qe(e,n)}}function N1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function G1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Ap):r=Ep,e.setTexture2D(t||r,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pp,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Rp):r=Ip,e.setTextureCube(t||r,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function q1(i){switch(i){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return U1;case 35669:case 35673:return z1;case 5125:return O1;case 36294:return B1;case 36295:return k1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function Y1(i,t){i.uniform1fv(this.addr,t)}function Z1(i,t){let e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function J1(i,t){let e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function $1(i,t){let e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function K1(i,t){let e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function j1(i,t){let e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Q1(i,t){let e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tv(i,t){i.uniform1iv(this.addr,t)}function ev(i,t){i.uniform2iv(this.addr,t)}function nv(i,t){i.uniform3iv(this.addr,t)}function iv(i,t){i.uniform4iv(this.addr,t)}function sv(i,t){i.uniform1uiv(this.addr,t)}function rv(i,t){i.uniform2uiv(this.addr,t)}function ov(i,t){i.uniform3uiv(this.addr,t)}function av(i,t){i.uniform4uiv(this.addr,t)}function lv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mc(Ap):o=Ep;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function cv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pp,r[o])}function hv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Mc(Rp):o=Ip;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function uv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cp,r[o])}function fv(i){switch(i){case 5126:return Y1;case 35664:return Z1;case 35665:return J1;case 35666:return $1;case 35674:return K1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q1(e.type)}},mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fv(e.type)}},gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function hp(i,t){i.seq.push(t),i.map[t.id]=t}function dv(i,t,e){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),o=uu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hp(e,c===void 0?new pu(a,i,t):new mu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new gu(a),hp(e,f)),e=f}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pv=37297,mv=0;function gv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fp=new qt;function xv(i){ce._getMatrix(fp,ce.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gv(i.getShaderSource(t),a)}else return r}function vv(i,t){let e=xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[Uh]:"Linear",[zh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[Hh]:"AgX",[Gh]:"Neutral",[kh]:"Custom"};function yv(i,t){let e=_v[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new q;function Mv(){ce.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(Tv,Ev)}function Ev(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xu(e)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(Av,Rv)}function Rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Cv={[Lo]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Pv(i){return Cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[Ts]:"ENVMAP_MODE_REFRACTION"};function Lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dv={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[i.combine]||"ENVMAP_BLENDING_NONE"}function Fv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Pv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lv(e),f=Nv(e),u=Sv(e),d=bv(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),p.length>0&&(p+=`
`)):(x=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),p=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Di?yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=xu(o),o=pp(o,e),o=mp(o,e),a=xu(a),a=pp(a,e),a=mp(a,e),o=gp(o),a=gp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,_=g+p+a,M=up(s,s.VERTEX_SHADER,y),b=up(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(b)||"",D=C.trim(),U=L.trim(),z=P.trim(),N=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{let k=dp(s,M,"vertex"),Z=dp(s,b,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+k+`
`+Z)}else D!==""?Vt("WebGLProgram: Program Info Log:",D):(U===""||z==="")&&(G=!1);G&&(T.diagnostics={runnable:N,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(b),v=new Fr(s,m),S=wv(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,pv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var Uv=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function zv(i){return i===Fi||i===Bo||i===ko}function Ov(i,t,e,n,s,r){let o=new _o,a=new vu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,E,T,C,L){let P=T.fog,D=C.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=t.get(v.envMap||U,z),G=u[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=Z!==void 0?Z.length:0,at=0;D.morphAttributes.position!==void 0&&(at=1),D.morphAttributes.normal!==void 0&&(at=2),D.morphAttributes.color!==void 0&&(at=3);let Dt,V,rt,ct;if(G){let Mt=zi[G];Dt=Mt.vertexShader,V=Mt.fragmentShader}else{Dt=v.vertexShader,V=v.fragmentShader;let Mt=a.getVertexShaderStage(v),jt=a.getFragmentShaderStage(v);a.update(v,Mt,jt),rt=Mt.id,ct=jt.id}let _t=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ot=C.isInstancedMesh===!0,Yt=C.isBatchedMesh===!0,Tt=!!v.map,zt=!!v.matcap,Bt=!!N,Pt=Bt&&N.isPMREMTexture===!0,ne=!!v.aoMap,fe=!!v.lightMap,Et=!!v.bumpMap&&v.wireframe===!1,Zt=!!v.normalMap,sn=!!v.displacementMap,Ue=!!v.emissiveMap,un=!!v.metalnessMap,Dn=!!v.roughnessMap,En=v.anisotropy>0,H=v.clearcoat>0,An=v.diffuseRoughness>0,Se=v.dispersion>0,be=v.retroreflectivity>0,dt=v.iridescence>0,ke=v.sheen>0,Ot=v.transmission>0,Wt=En&&!!v.anisotropyMap,I=H&&!!v.clearcoatMap,A=H&&!!v.clearcoatNormalMap,W=H&&!!v.clearcoatRoughnessMap,tt=An&&!!v.diffuseRoughnessMap,Q=dt&&!!v.iridescenceMap,ut=dt&&!!v.iridescenceThicknessMap,pt=ke&&!!v.sheenColorMap,K=ke&&!!v.sheenRoughnessMap,j=!!v.specularMap,mt=!!v.specularColorMap,At=!!v.specularIntensityMap,F=Ot&&!!v.transmissionMap,$=Ot&&!!v.thicknessMap,et=!!v.gradientMap,ht=!!v.alphaMap,vt=v.alphaTest>0,yt=!!v.alphaHash,kt=!!v.extensions,nt=Di;v.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(nt=i.toneMapping);let $t=Pt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Nt={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:V,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Yt,batchingColor:Yt&&C._colorsTexture!==null,instancing:ot,instancingColor:ot&&C.instanceColor!==null,instancingMorph:ot&&C.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Tt,matcap:zt,envMap:Bt,envMapMode:Bt&&N.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?$t.length-1:null,envMapSize:Pt?$t[0].width:null,aoMap:ne,lightMap:fe,bumpMap:Et,normalMap:Zt,displacementMap:sn,emissiveMap:Ue,normalMapObjectSpace:Zt&&v.normalMapType===Od,normalMapTangentSpace:Zt&&v.normalMapType===Kh,packedNormalMap:Zt&&v.normalMapType===Kh&&zv(v.normalMap.format),metalnessMap:un,roughnessMap:Dn,anisotropy:En,anisotropyMap:Wt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:An,diffuseRoughnessMap:tt,dispersion:Se,retroreflection:be,iridescence:dt,iridescenceMap:Q,iridescenceThicknessMap:ut,sheen:ke,sheenColorMap:pt,sheenRoughnessMap:K,specularMap:j,specularColorMap:mt,specularIntensityMap:At,transmission:Ot,transmissionMap:F,thicknessMap:$,gradientMap:et,opaque:v.transparent===!1&&v.blending===ws&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:vt,alphaHash:yt,combine:v.combine,mapUv:Tt&&d(v.map.channel),aoMapUv:ne&&d(v.aoMap.channel),lightMapUv:fe&&d(v.lightMap.channel),bumpMapUv:Et&&d(v.bumpMap.channel),normalMapUv:Zt&&d(v.normalMap.channel),displacementMapUv:sn&&d(v.displacementMap.channel),emissiveMapUv:Ue&&d(v.emissiveMap.channel),metalnessMapUv:un&&d(v.metalnessMap.channel),roughnessMapUv:Dn&&d(v.roughnessMap.channel),anisotropyMapUv:Wt&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(v.sheenRoughnessMap.channel),specularMapUv:j&&d(v.specularMap.channel),specularColorMapUv:mt&&d(v.specularColorMap.channel),specularIntensityMapUv:At&&d(v.specularIntensityMap.channel),transmissionMapUv:F&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:ht&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Zt||En),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Tt||ht),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Zt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&ce.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ke,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:kt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&v.extensions.multiDraw===!0||Yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)S.push(E),S.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let S=u[v.type],E;if(S){let T=zi[S];E=jd.clone(T.uniforms)}else E=v.uniforms;return E}function _(v,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new Fv(i,S,v,s),c.push(E),h.set(S,E)),E}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function Bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _p(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,x,p,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function l(u,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let _=a(u,d,m,x,p,g);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):e.push(_)}function c(u,d,m,x,p,g){let y=a(u,d,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||kv),n.length>1&&n.sort(d||vp),s.length>1&&s.sort(d||vp)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Hv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _p,i.set(n,[o])):s>=r.length?(o=new _p,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new me};break;case"SpotLight":e={position:new q,direction:new q,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wv=0;function Xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qv(i){let t=new Gv,e=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new re,o=new re;function a(c){let h=0,f=0,u=0,d=0,m=0,x=0,p=0,g=0,y=0,_=0,M=0,b=0,w=0,v=0,S=0,E=0;c.sort(Xv);for(let C=0,L=c.length;C<L;C++){let P=c[C],D=P.color,U=P.intensity,z=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fi?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*U,f+=D.g*U,u+=D.b*U;else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,Z=e.get(P);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=N;let it=k.getViewportCount();for(let at=0;at<it;at++)n.sunShadowMatrix[x+at]=k.getMatrix(at),n.sunShadowCascade[x+at]=k._cascadeData[at];x+=it,m++}n.sun[d]=G,d++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,Z=e.get(P);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=G,p++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(U),G.distance=z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[y]=G;let k=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,k.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[y]=k.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=N,v++}y++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(D).multiplyScalar(U),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=G,_++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let k=P.shadow,Z=e.get(P);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(U),G.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[M]=G,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==m||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==v||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,T.sunLength=d,T.directionalLength=p,T.pointLength=g,T.spotLength=y,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=m,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=v,T.numSpotMaps=S,n.version=Wv++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let M=c[y];if(M.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(M.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function yp(i){let t=new qv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yp(i),t.set(s,[a])):r>=o.length?(a=new yp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`,$v=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Kv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Mp=new re,Go=new q,fu=new q;function jv(i,t,e){let n=new mi,s=new Kt,r=new Kt,o=new Me,a=new ml,l=new gl,c={},h=e.maxTextureSize,f={[Li]:pn,[pn]:Li,[Ke]:Ke},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let g=this.type;this.render=function(w,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===md&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ks),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=w.length;D<U;D++){let z=w[D],N=z.shadow;if(N===void 0){Vt("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=k,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Lr){if(z.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new an(s.x,s.y,{format:Fi,type:Zn,minFilter:De,magFilter:De,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new gi(s.x,s.y,mn),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Ri,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Re,N.map.depthTexture.magFilter=Re}else z.isPointLight?(N.map=new Wo(s.x),N.map.depthTexture=new To(s.x,Yn)):(N.map=new an(s.x,s.y),N.map.depthTexture=new gi(s.x,s.y,Yn)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Ri,this.type===Lo?(N.map.depthTexture.compareFunction=k?jh:Ho,N.map.depthTexture.minFilter=De,N.map.depthTexture.magFilter=De):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Re,N.map.depthTexture.magFilter=Re);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,S);let it=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let at=0;at<Z;at++){let Dt=N.getCamera(at);if(z.isPointLight){let V=N.camera,rt=N.matrix,ct=z.distance||V.far;ct!==V.far&&(V.far=ct,V.updateProjectionMatrix()),Go.setFromMatrixPosition(z.matrixWorld),V.position.copy(Go),fu.copy(V.position),fu.add($v[at]),V.up.copy(Kv[at]),V.lookAt(fu),V.updateMatrixWorld(),rt.makeTranslation(-Go.x,-Go.y,-Go.z),Mp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Mp,V.coordinateSystem,V.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,at),i.clear();else{at===0&&(i.setRenderTarget(N.map),i.clear());let V=N.getViewport(at);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),L.viewport(o)}n=N.getFrustum(at),M(v,S,Dt,z,it,this.type)}N.isPointLightShadow!==!0&&this.type===Lr&&y(N,S),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,C)};function y(w,v){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(s.x,s.y,{format:Fi,type:Zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function _(w,v,S,E){let T=null,C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=T.uuid,P=v.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let U=D[P];U===void 0&&(U=T.clone(),D[P]=U,v.addEventListener("dispose",b)),T=U}if(T.visible=v.visible,T.wireframe=v.wireframe,E===Lr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=S}return T}function M(w,v,S,E,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Lr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=t.update(w),U=w.material;if(Array.isArray(U)){let z=D.groups;for(let N=0,G=z.length;N<G;N++){let k=z[N],Z=U[k.materialIndex];if(Z&&Z.visible){let it=_(w,Z,E,C);w.onBeforeShadow(i,w,v,S,D,it,k),i.renderBufferDirect(S,null,D,it,w,k),w.onAfterShadow(i,w,v,S,D,it,k)}}}else if(U.visible){let z=_(w,U,E,C);w.onBeforeShadow(i,w,v,S,D,z,null),i.renderBufferDirect(S,null,D,z,w,null),w.onAfterShadow(i,w,v,S,D,z,null)}}let P=w.children;for(let D=0,U=P.length;D<U;D++)M(P[D],v,S,E,T,C)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let E=c[S],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Qv(i,t){function e(){let F=!1,$=new Me,et=null,ht=new Me(0,0,0,0);return{setMask:function(vt){et!==vt&&!F&&(i.colorMask(vt,vt,vt,vt),et=vt)},setLocked:function(vt){F=vt},setClear:function(vt,yt,kt,nt,$t){$t===!0&&(vt*=nt,yt*=nt,kt*=nt),$.set(vt,yt,kt,nt),ht.equals($)===!1&&(i.clearColor(vt,yt,kt,nt),ht.copy($))},reset:function(){F=!1,et=null,ht.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,et=null,ht=null,vt=null;return{setReversed:function(yt){if($!==yt){let kt=t.get("EXT_clip_control");yt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=yt;let nt=vt;vt=null,this.setClear(nt)}},getReversed:function(){return $},setTest:function(yt){yt?st(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(yt){et!==yt&&!F&&(i.depthMask(yt),et=yt)},setFunc:function(yt){if($&&(yt=Zd[yt]),ht!==yt){switch(yt){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){F=yt},setClear:function(yt){vt!==yt&&(vt=yt,$&&(yt=1-yt),i.clearDepth(yt))},reset:function(){F=!1,et=null,ht=null,vt=null,$=!1}}}function s(){let F=!1,$=null,et=null,ht=null,vt=null,yt=null,kt=null,nt=null,$t=null;return{setTest:function(Nt){F||(Nt?st(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Nt){$!==Nt&&!F&&(i.stencilMask(Nt),$=Nt)},setFunc:function(Nt,Mt,jt){(et!==Nt||ht!==Mt||vt!==jt)&&(i.stencilFunc(Nt,Mt,jt),et=Nt,ht=Mt,vt=jt)},setOp:function(Nt,Mt,jt){(yt!==Nt||kt!==Mt||nt!==jt)&&(i.stencilOp(Nt,Mt,jt),yt=Nt,kt=Mt,nt=jt)},setLocked:function(Nt){F=Nt},setClear:function(Nt){$t!==Nt&&(i.clearStencil(Nt),$t=Nt)},reset:function(){F=!1,$=null,et=null,ht=null,vt=null,yt=null,kt=null,nt=null,$t=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,_=null,M=null,b=null,w=null,v=null,S=new me(0,0,0),E=0,T=!1,C=null,L=null,P=null,D=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=G>=2);let Z=null,it={},at=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),V=new Me().fromArray(at),rt=new Me().fromArray(Dt);function ct(F,$,et,ht){let vt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(F,yt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<et;kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D($+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return yt}let _t={};_t[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(br),Zt(!1),sn(Ch),st(i.CULL_FACE),fe(Ks);function st(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ot(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Yt(F,$){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[F]===$?!1:(i.bindFramebuffer(F,$),u[F]=$,!0)}function Tt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function zt(F,$){let et=m,ht=!1;if(F){et=d.get($),et===void 0&&(et=[],d.set($,et));let vt=F.textures;if(et.length!==vt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,kt=vt.length;yt<kt;yt++)et[yt]=i.COLOR_ATTACHMENT0+yt;et.length=vt.length,ht=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ht=!0);ht&&i.drawBuffers(et)}function Bt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let Pt={[js]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};Pt[_d]=i.MIN,Pt[yd]=i.MAX;let ne={[Md]:i.ZERO,[Sd]:i.ONE,[bd]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[Td]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(F,$,et,ht,vt,yt,kt,nt,$t,Nt){if(F===Ks){p===!0&&(ot(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),F!==gd){if(F!==g||Nt!==T){if((y!==js||b!==js)&&(i.blendEquation(i.FUNC_ADD),y=js,b=js),Nt)switch(F){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",F);break}else switch(F){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",F);break}_=null,M=null,w=null,v=null,S.set(0,0,0),E=0,g=F,T=Nt}return}vt=vt||$,yt=yt||et,kt=kt||ht,($!==y||vt!==b)&&(i.blendEquationSeparate(Pt[$],Pt[vt]),y=$,b=vt),(et!==_||ht!==M||yt!==w||kt!==v)&&(i.blendFuncSeparate(ne[et],ne[ht],ne[yt],ne[kt]),_=et,M=ht,w=yt,v=kt),(nt.equals(S)===!1||$t!==E)&&(i.blendColor(nt.r,nt.g,nt.b,$t),S.copy(nt),E=$t),g=F,T=!1}function Et(F,$){F.side===Ke?ot(i.CULL_FACE):st(i.CULL_FACE);let et=F.side===pn;$&&(et=!et),Zt(et),F.blending===ws&&F.transparent===!1?fe(Ks):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;a.setTest(ht),ht&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),un(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(F){C!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),C=F)}function sn(F){F!==dd?(st(i.CULL_FACE),F!==L&&(F===Ch?i.cullFace(i.BACK):F===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),L=F}function Ue(F){F!==P&&(N&&i.lineWidth(F),P=F)}function un(F,$,et){F?(st(i.POLYGON_OFFSET_FILL),(D!==$||U!==et)&&(D=$,U=et,o.getReversed()&&($=-$,et=-et),i.polygonOffset($,et))):ot(i.POLYGON_OFFSET_FILL)}function Dn(F){F?st(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function En(F){F===void 0&&(F=i.TEXTURE0+z-1),Z!==F&&(i.activeTexture(F),Z=F)}function H(F,$,et){et===void 0&&(Z===null?et=i.TEXTURE0+z-1:et=Z);let ht=it[et];ht===void 0&&(ht={type:void 0,texture:void 0},it[et]=ht),(ht.type!==F||ht.texture!==$)&&(Z!==et&&(i.activeTexture(et),Z=et),i.bindTexture(F,$||_t[F]),ht.type=F,ht.texture=$)}function An(){let F=it[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function dt(){try{i.texSubImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function ke(){try{i.texSubImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function tt(){try{i.texImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Q(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function ut(F,$){f[F]!==$&&(i.pixelStorei(F,$),f[F]=$)}function pt(F){V.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function K(F){rt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),rt.copy(F))}function j(F,$){let et=c.get($);et===void 0&&(et=new WeakMap,c.set($,et));let ht=et.get(F);ht===void 0&&(ht=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,ht,ht),et.set(F,ht))}function mt(F,$,et){let vt=c.get($).get(F);l[vt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,et),l[vt]=et)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,it={},u={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,_=null,M=null,b=null,w=null,v=null,S=new me(0,0,0),E=0,T=!1,C=null,L=null,P=null,D=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:ot,bindFramebuffer:Yt,getBoundFramebuffer:Tt,drawBuffers:zt,useProgram:Bt,setBlending:fe,setMaterial:Et,setFlipSided:Zt,setCullFace:sn,setLineWidth:Ue,setPolygonOffset:un,setScissorTest:Dn,activeTexture:En,bindTexture:H,unbindTexture:An,compressedTexImage2D:Se,compressedTexImage3D:be,texImage2D:W,texImage3D:tt,pixelStorei:ut,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:mt,texStorage2D:I,texStorage3D:A,texSubImage2D:dt,texSubImage3D:ke,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Wt,scissor:pt,viewport:K,reset:At}}function t_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return p?new OffscreenCanvas(I,A):wr("canvas")}function y(I,A,W){let tt=1,Q=Wt(I);if((Q.width>W||Q.height>W)&&(tt=W/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ut=Math.floor(tt*Q.width),pt=Math.floor(tt*Q.height);u===void 0&&(u=g(ut,pt));let K=A?g(ut,pt):u;return K.width=ut,K.height=pt,K.getContext("2d").drawImage(I,0,0,ut,pt),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+pt+")."),K}else return"data"in I&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function _(I){return I.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,A,W,tt,Q,ut=!1){if(I!==null){if(i[I]!==void 0)return i[I];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt;tt&&(pt=t.get("EXT_texture_norm16"),pt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8),W===i.UNSIGNED_SHORT&&pt&&(K=pt.R16_EXT),W===i.SHORT&&pt&&(K=pt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),A===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8),W===i.UNSIGNED_SHORT&&pt&&(K=pt.RG16_EXT),W===i.SHORT&&pt&&(K=pt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_SHORT&&pt&&(K=pt.RGB16_EXT),W===i.SHORT&&pt&&(K=pt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),A===i.RGBA){let j=ut?go:ce.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=j===ye?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pt&&(K=pt.RGBA16_EXT),W===i.SHORT&&pt&&(K=pt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(I,A){let W;return I?A===null||A===Yn||A===Qs?W=i.DEPTH24_STENCIL8:A===mn?W=i.DEPTH32F_STENCIL8:A===Dr&&(W=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Yn||A===Qs?W=i.DEPTH_COMPONENT24:A===mn?W=i.DEPTH_COMPONENT32F:A===Dr&&(W=i.DEPTH_COMPONENT16),W}function S(I,A){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Re&&I.minFilter!==De?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){let A=new WeakRef(I);n.get(I).__ref=A,m.add(A),x.register(I,A,A)}function T(I){let A=n.get(I).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function C(I){P(I.target)}function L(I){D(I.target)}function P(I){I.removeEventListener("dispose",C),T(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",L),T(I),G(I)}function U(){for(let I of m){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):P(A))}m.clear(),f.clear()}function z(I){let A=n.get(I);if(A.__webglInit===void 0)return;let W=I.source,tt=d.get(W);if(tt){let Q=tt[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&N(I),Object.keys(tt).length===0&&d.delete(W)}n.remove(I)}function N(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let W=I.source,tt=d.get(W);delete tt[A.__cacheKey],o.memory.textures--}function G(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&P(W),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let ut=0;ut<A.__webglFramebuffer[Q].length;ut++)i.deleteFramebuffer(A.__webglFramebuffer[Q][ut]);else i.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let tt=I.textures;for(let Q=0,ut=tt.length;Q<ut;Q++){let pt=n.get(tt[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(tt[Q])}n.remove(I)}let k=0;function Z(){k=0}function it(){return k}function at(I){k=I}function Dt(){let I=k;return I>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function V(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function rt(I,A){let W=n.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let tt=I.image;if(tt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(W,I,A);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function ct(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){fe(W,I,A);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function _t(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){fe(W,I,A);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function st(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Et(W,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let ot={[_s]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},Yt={[Re]:i.NEAREST,[Cl]:i.NEAREST_MIPMAP_NEAREST,[Wh]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Ud]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Tt={[kd]:i.NEVER,[Qh]:i.ALWAYS,[Hd]:i.LESS,[Ho]:i.LEQUAL,[Gd]:i.EQUAL,[jh]:i.GEQUAL,[Vd]:i.GREATER,[Wd]:i.NOTEQUAL};function zt(I,A){let W=A.magFilter,tt=A.minFilter;if(A.type===mn&&A.format!==Ri&&A.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((W!==Re||tt!==Re&&tt!==Cl)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Re,tt=tt!==Re&&tt!==De&&A.mipmaps.length>0?Cl:Re),i.texParameteri(I,i.TEXTURE_WRAP_S,ot[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ot[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ot[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Yt[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Yt[tt]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Re||A.minFilter!==Wh&&A.minFilter!==rs||A.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Bt(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C),E(A));let tt=A.source,Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));let ut=V(A);if(ut!==I.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[ut].usedTimes++;let pt=Q[I.__cacheKey];pt!==void 0&&(Q[I.__cacheKey].usedTimes--,pt.usedTimes===0&&N(A)),I.__cacheKey=ut,I.__webglTexture=Q[ut].texture}return W}function Pt(I,A,W){return Math.floor(Math.floor(I/W)/A)}function ne(I,A,W,tt){let ut=I.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,W,tt,A.data);else{ut.sort((At,F)=>At.start-F.start);let pt=0;for(let At=1;At<ut.length;At++){let F=ut[pt],$=ut[At],et=F.start+F.count,ht=Pt($.start,A.width,4),vt=Pt(F.start,A.width,4);$.start<=et+1&&ht===vt&&Pt($.start+$.count-1,A.width,4)===ht?F.count=Math.max(F.count,$.start+$.count-F.start):(++pt,ut[pt]=$)}ut.length=pt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let At=0,F=ut.length;At<F;At++){let $=ut[At],et=Math.floor($.start/4),ht=Math.ceil($.count/4),vt=et%A.width,yt=Math.floor(et/A.width),kt=ht,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,vt,yt,kt,nt,W,tt,A.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function fe(I,A,W){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);let Q=Bt(I,A),ut=A.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+W);let pt=n.get(ut);if(ut.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let nt=ce.getPrimaries(ce.workingColorSpace),$t=A.colorSpace===xi?null:ce.getPrimaries(A.colorSpace),Nt=A.colorSpace===xi||nt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let j=y(A.image,!1,s.maxTextureSize);j=Ot(A,j);let mt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),F=w(A.internalFormat,mt,At,A.normalized,A.colorSpace,A.isVideoTexture);zt(tt,A);let $,et=A.mipmaps,ht=A.isVideoTexture!==!0,vt=pt.__version===void 0||Q===!0,yt=ut.dataReady,kt=S(A,j);if(A.isDepthTexture)F=v(A.format===Ni,A.type),vt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,F,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,mt,At,null));else if(A.isDataTexture)if(et.length>0){ht&&vt&&e.texStorage2D(i.TEXTURE_2D,kt,F,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)$=et[nt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,$.width,$.height,mt,At,$.data):e.texImage2D(i.TEXTURE_2D,nt,F,$.width,$.height,0,mt,At,$.data);A.generateMipmaps=!1}else ht?(vt&&e.texStorage2D(i.TEXTURE_2D,kt,F,j.width,j.height),yt&&ne(A,j,mt,At)):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,mt,At,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,F,et[0].width,et[0].height,j.depth);for(let nt=0,$t=et.length;nt<$t;nt++)if($=et[nt],A.format!==Mn)if(mt!==null)if(ht){if(yt)if(A.layerUpdates.size>0){let Nt=ru($.width,$.height,A.format,A.type);for(let Mt of A.layerUpdates){let jt=$.data.subarray(Mt*Nt/$.data.BYTES_PER_ELEMENT,(Mt+1)*Nt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Mt,$.width,$.height,1,mt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,j.depth,mt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,F,$.width,$.height,j.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,j.depth,mt,At,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,F,$.width,$.height,j.depth,0,mt,At,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ht&&vt&&e.texStorage2D(i.TEXTURE_2D,kt,F,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)$=et[nt],A.format!==Mn?mt!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,F,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,$.width,$.height,mt,At,$.data):e.texImage2D(i.TEXTURE_2D,nt,F,$.width,$.height,0,mt,At,$.data)}else if(A.isDataArrayTexture)if(ht){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,F,j.width,j.height,j.depth),yt)if(A.layerUpdates.size>0){let nt=ru(j.width,j.height,A.format,A.type);for(let $t of A.layerUpdates){let Nt=j.data.subarray($t*nt/j.data.BYTES_PER_ELEMENT,($t+1)*nt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,j.width,j.height,1,mt,At,Nt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,At,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,mt,At,j.data);else if(A.isData3DTexture)ht?(vt&&e.texStorage3D(i.TEXTURE_3D,kt,F,j.width,j.height,j.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,At,j.data)):e.texImage3D(i.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,mt,At,j.data);else if(A.isFramebufferTexture){if(vt)if(ht)e.texStorage2D(i.TEXTURE_2D,kt,F,j.width,j.height);else{let nt=j.width,$t=j.height;for(let Nt=0;Nt<kt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,F,nt,$t,0,mt,At,null),nt>>=1,$t>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==nt){nt.appendChild(j),f.add(A),nt.onpaint=jt=>{let Xe=jt.changedElements;for(let oi of f)Xe.includes(oi.image)&&(oi.needsUpdate=!0)},nt.requestPaint();return}let $t;try{$t=nt.getElementImageDefaultSize(j)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;nt.requestPaint();return}let Nt=Math.ceil($t.width),Mt=Math.ceil($t.height);if(Nt===0||Mt===0)return;(vt||I.__width!==Nt||I.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Nt,I.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Nt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(ht&&vt){let nt=Wt(et[0]);e.texStorage2D(i.TEXTURE_2D,kt,F,nt.width,nt.height)}for(let nt=0,$t=et.length;nt<$t;nt++)$=et[nt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,mt,At,$):e.texImage2D(i.TEXTURE_2D,nt,F,mt,At,$);A.generateMipmaps=!1}else if(ht){if(vt){let nt=Wt(j);e.texStorage2D(i.TEXTURE_2D,kt,F,nt.width,nt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,At,j)}else e.texImage2D(i.TEXTURE_2D,0,F,mt,At,j);_(A)&&A.mipmapsAutoUpdate===!0&&M(tt),pt.__version=ut.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Et(I,A,W){if(A.image.length!==6)return;let tt=Bt(I,A),Q=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let ut=n.get(Q);if(Q.version!==ut.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let pt=ce.getPrimaries(ce.workingColorSpace),K=A.colorSpace===xi?null:ce.getPrimaries(A.colorSpace),j=A.colorSpace===xi||pt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let mt=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Mt=0;Mt<6;Mt++)!mt&&!At?F[Mt]=y(A.image[Mt],!0,s.maxCubemapSize):F[Mt]=At?A.image[Mt].image:A.image[Mt],F[Mt]=Ot(A,F[Mt]);let $=F[0],et=r.convert(A.format,A.colorSpace),ht=r.convert(A.type),vt=w(A.internalFormat,et,ht,A.normalized,A.colorSpace),yt=A.isVideoTexture!==!0,kt=ut.__version===void 0||tt===!0,nt=Q.dataReady,$t=S(A,$);zt(i.TEXTURE_CUBE_MAP,A);let Nt;if(A.isDepthTexture){if(vt=v(A.format===Ni,A.type),kt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,$.width,$.height,0,et,ht,null)}else if(mt){yt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,vt,$.width,$.height);for(let Mt=0;Mt<6;Mt++){Nt=F[Mt].mipmaps;for(let jt=0;jt<Nt.length;jt++){let Xe=Nt[jt];A.format!==Mn?et!==null?yt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,Xe.width,Xe.height,et,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,vt,Xe.width,Xe.height,0,Xe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,Xe.width,Xe.height,et,ht,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,vt,Xe.width,Xe.height,0,et,ht,Xe.data)}}}else{if(Nt=A.mipmaps,yt&&kt){Nt.length>0&&$t++;let Mt=Wt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){yt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,F[Mt].width,F[Mt].height,et,ht,F[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,F[Mt].width,F[Mt].height,0,et,ht,F[Mt].data);for(let jt=0;jt<Nt.length;jt++){let oi=Nt[jt].image[Mt].image;yt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,oi.width,oi.height,et,ht,oi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,vt,oi.width,oi.height,0,et,ht,oi.data)}}else{yt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et,ht,F[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,et,ht,F[Mt]);for(let jt=0;jt<Nt.length;jt++){let Xe=Nt[jt];yt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,et,ht,Xe.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,vt,et,ht,Xe.image[Mt])}}}_(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ut.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Zt(I,A,W,tt,Q,ut){let pt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=w(W.internalFormat,pt,K,W.normalized,W.colorSpace),mt=n.get(A),At=n.get(W);if(At.__renderTarget=A,!mt.__hasExternalTextures){let F=Math.max(1,A.width>>ut),$=Math.max(1,A.height>>ut);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,j,F,$,A.depth,0,pt,K,null):e.texImage2D(Q,ut,j,F,$,0,pt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Q,At.__webglTexture,0,be(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Q,At.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(I,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let tt=A.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,ut=v(A.stencilBuffer,Q),pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),ut,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ut,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,I)}else{let tt=A.textures;for(let Q=0;Q<tt.length;Q++){let ut=tt[Q],pt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),j=w(ut.internalFormat,pt,K,ut.normalized,ut.colorSpace);dt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),j,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(I,A,W){let tt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(A.depthTexture);Q.__renderTarget=A;let ut=tt?A.depthTexture.image[0]:A.depthTexture.image;(!Q.__webglTexture||ut.width!==A.width||ut.height!==A.height)&&(ut.width=A.width,ut.height=A.height,A.depthTexture.needsUpdate=!0),tt?st(A.depthTexture,0):rt(A.depthTexture,0);let pt=Q.__webglTexture,K=be(A),j=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=A.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ri)dt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,pt,0);else if(A.depthTexture.format===Ni)dt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(I){let A=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=tt}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let tt=0;tt<6;tt++)Ue(A.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Ue(A.__webglFramebuffer[0],I,0):Ue(A.__webglFramebuffer,I,0);else if(W){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),sn(A.__webglDepthbuffer[tt],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ut)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),sn(A.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(I,A,W){let tt=n.get(I);A!==void 0&&Zt(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&un(I)}function En(I){let A=I.texture,W=n.get(I),tt=n.get(A);I.addEventListener("dispose",L),E(I);let Q=I.textures,ut=I.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,o.memory.textures++),ut){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<A.mipmaps.length;j++)W.__webglFramebuffer[K][j]=i.createFramebuffer()}else W.__webglFramebuffer[K]=i.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)W.__webglFramebuffer[K]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pt)for(let K=0,j=Q.length;K<j;K++){let mt=n.get(Q[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&dt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let mt=r.convert(j.format,j.colorSpace),At=r.convert(j.type),F=w(j.internalFormat,mt,At,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),$=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),sn(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Zt(W.__webglFramebuffer[K][j],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Zt(W.__webglFramebuffer[K],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let K=0,j=Q.length;K<j;K++){let mt=Q[K],At=n.get(mt),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,At.__webglTexture),zt(F,mt),Zt(W.__webglFramebuffer,I,mt,i.COLOR_ATTACHMENT0+K,F,0),_(mt)&&M(F)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),zt(K,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Zt(W.__webglFramebuffer[j],I,A,i.COLOR_ATTACHMENT0,K,j);else Zt(W.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,K,0);_(A)?M(K):A.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&un(I)}function H(I){let A=I.textures;for(let W=0,tt=A.length;W<tt;W++){let Q=A[W];if(_(Q)&&Q.mipmapsAutoUpdate===!0){let ut=b(I),pt=n.get(Q).__webglTexture;e.bindTexture(ut,pt),M(ut),e.unbindTexture()}}}let An=[];function Se(I){if(I.samples>0){if(dt(I)===!1){let A=I.textures,W=I.width,tt=I.height,Q=i.COLOR_BUFFER_BIT,ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(I),K=A.length>1;if(K)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);let At=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,Q,i.NEAREST),l===!0&&(An.length=0,An.push(i.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&An.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);let At=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ot(I,A){let W=I.colorSpace,tt=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Ys&&W!==xi&&(ce.getTransfer(W)===ye?(tt!==Mn||Q!==Ln)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",W)),A}function Wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Z,this.getTextureUnits=it,this.setTextureUnits=at,this.setTexture2D=rt,this.setTexture2DArray=ct,this.setTexture3D=_t,this.setTextureCube=st,this.rebindTextures=Dn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=dt,this.dispose=U}function e_(i,t){function e(n,s=xi){let r,o=ce.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Mn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Nr)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Fo||n===Uo||n===zo||n===Oo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===zl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Bo||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Hl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===ko||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new yu,g={},y=e.getContextAttributes(),_=null,M=null,b=[],w=[],v=new Kt,S=null,E=null,T=new Pn;T.viewport=new Me;let C=new Pn;C.viewport=new Me;let L=[T,C],P=new Al,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let rt=b[V];return rt===void 0&&(rt=new Ar,b[V]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(V){let rt=b[V];return rt===void 0&&(rt=new Ar,b[V]=rt),rt.getGripSpace()},this.getHand=function(V){let rt=b[V];return rt===void 0&&(rt=new Ar,b[V]=rt),rt.getHandSpace()};function z(V){let rt=w.indexOf(V.inputSource);if(rt===-1)return;let ct=b[rt];ct!==void 0&&(ct.update(V.inputSource,V.frame,c||o),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let V=0;V<b.length;V++){let rt=w[V];rt!==null&&(w[V]=null,b[V].disconnect(rt))}D=null,U=null,p.reset();for(let V in g)delete g[V];if(t.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),E!==null){let V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,_t=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Ni:Ri,_t=y.stencil?Qs:Yn);let ot={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new an(u.textureWidth,u.textureHeight,{format:Mn,type:Ln,depthTexture:new gi(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new an(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(V){for(let rt=0;rt<V.removed.length;rt++){let ct=V.removed[rt],_t=w.indexOf(ct);_t>=0&&(w[_t]=null,b[_t].disconnect(ct))}for(let rt=0;rt<V.added.length;rt++){let ct=V.added[rt],_t=w.indexOf(ct);if(_t===-1){for(let ot=0;ot<b.length;ot++)if(ot>=w.length){w.push(ct),_t=ot;break}else if(w[ot]===null){w[ot]=ct,_t=ot;break}if(_t===-1)break}let st=b[_t];st&&st.connect(ct)}}function k(V,rt){rt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(rt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let rt=V.near,ct=V.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),P.near=C.near=T.near=rt,P.far=C.far=T.far=ct,(D!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,U=P.far),P.layers.mask=V.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let _t=V.parent,st=P.cameras;k(P,_t);for(let ot=0;ot<st.length;ot++)k(st[ot],_t);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,P,_t)};function Z(V,rt,ct){ct===null?V.matrix.copy(rt.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(rt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(rt.projectionMatrix),V.projectionMatrixInverse.copy(rt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=al*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(V){return g[V]};let it=null;function at(V,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let _t=!1;ct.length!==P.cameras.length&&(P.cameras.length=0,_t=!0);for(let Tt=0;Tt<ct.length;Tt++){let zt=ct[Tt],Bt=null;if(d!==null)Bt=d.getViewport(zt);else{let ne=f.getViewSubImage(u,zt);Bt=ne.viewport,Tt===0&&(t.setRenderTargetTextures(M,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(M))}let Pt=L[Tt];Pt===void 0&&(Pt=new Pn,Pt.layers.enable(Tt),Pt.viewport=new Me,L[Tt]=Pt),Pt.matrix.fromArray(zt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(zt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Tt===0&&(P.matrix.copy(Pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_t===!0&&P.cameras.push(Pt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Tt=f.getDepthInformation(ct[0]);Tt&&Tt.isValid&&Tt.texture&&p.init(Tt,s.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Tt=0;Tt<ct.length;Tt++){let zt=ct[Tt].camera;if(zt){let Bt=g[zt];Bt||(Bt=new Eo,g[zt]=Bt);let Pt=f.getCameraImage(zt);Bt.sourceTexture=Pt}}}}for(let ct=0;ct<b.length;ct++){let _t=w[ct],st=b[ct];_t!==null&&st!==void 0&&st.update(_t,rt,c||o)}it&&it(V,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Dt=new Sp;Dt.setAnimationLoop(at),this.setAnimationLoop=function(V){it=V},this.dispose=function(){}}},s_=new re,Lp=new qt;Lp.set(-1,0,0,0,1,0,0,0,1);function r_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,nu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,M=y.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,t,e,n){let s={},r={};function o(y,_){let M=_.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,_){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let b=_.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let _=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,v=M.length;w<v;w++){let S=M[w];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)h(S[E],w,E,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,M,b){if(u(y,_,M,b)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let E=0;E<v.length;E++){let T=v[E],C=x(T,!0);f(T,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function f(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function u(y,_,M,b){let w=y.value,v=_+"_"+M;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);let S=b[v],E=!1;for(let T=0;T<w.length;T++)d(w[T],S,T)===!0&&(E=!0);return E}return d(w,b,v)}function d(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let b=_[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let _=y.uniforms,M=0,b=16;for(let v=0,S=_.length;v<S;v++){let E=Array.isArray(_[v])?_[v]:[_[v]];for(let T=0,C=E.length;T<C;T++){let L=E[T],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(_[v])||Array.isArray(L.value),U=M;for(let N=0,G=P.length;N<G;N++){let k=P[N],Z=x(k,D),it=M%b,at=it%Z.boundary,Dt=it+at;M+=at,Dt!==0&&b-Dt<Z.storage&&(M+=b-Dt),N===0&&(U=M),M+=Z.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((M-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let w=M%b;return w>0&&(M+=b-w),y.__size=M,y.__cache={},this}function x(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let _=y.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function l_(){return Ui===null&&(Ui=new pi(a_,16,16,Fi,Zn),Ui.name="DFG_LUT",Ui.minFilter=De,Ui.magFilter=De,Ui.wrapS=Ei,Ui.wrapT=Ei,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var _c=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ln}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([Fl,Nl,Dl]),g=new Set([Ln,Yn,Dr,Qs,Il,Ll]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,v=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,P=null,D=null,U=null;this._outputColorSpace=Wn;let z=0,N=0,G=null,k=-1,Z=null,it=new Me,at=new Me,Dt=null,V=new me(0),rt=0,ct=e.width,_t=e.height,st=1,ot=null,Yt=null,Tt=new Me(0,0,ct,_t),zt=new Me(0,0,ct,_t),Bt=!1,Pt=new mi,ne=new fl,fe=!1,Et=!1,Zt=new re,sn=new q,Ue=new Me,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function En(){return G===null?st:1}let H=n;function An(R,B){return e.getContext(R,B)}let Se,be,dt,ke,Ot,Wt,I,A,W,tt,Q,ut,pt,K,j,mt,At,F,$,et,ht,vt,yt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),H===null){let B="webgl2";if(H=An(B,R),H===null)throw An(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+R.message),R}function kt(){Se=new _1(H),Se.init(),ht=new e_(H,Se),be=new l1(H,Se,t,ht),dt=new Qv(H,Se),be.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),P=H.createFramebuffer(),D=H.createFramebuffer(),U=H.createFramebuffer(),ke=new S1(H),Ot=new Bv,Wt=new t_(H,Se,dt,Ot,be,ht,ke),I=new v1(T),A=new M0(H),vt=new o1(H,A),W=new y1(H,A,ke,vt),tt=new w1(H,W,A,vt,ke),F=new b1(H,be,Wt),j=new c1(Ot),Q=new Ov(T,I,Se,be,vt,j),ut=new r_(T,Ot),pt=new Hv,K=new Yv(Se),At=new r1(T,I,dt,tt,m,l),mt=new jv(T,tt,be),yt=new o_(H,ke,be,dt),$=new a1(H,Se,ke),et=new M1(H,Se,ke),ke.programs=Q.programs,T.capabilities=be,T.extensions=Se,T.properties=Ot,T.renderLists=pt,T.shadowMap=mt,T.state=dt,T.info=ke}x!==Ln&&(E=new E1(x,e.width,e.height,a,s,r));let nt=new Mu(T,H);this.xr=nt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R===void 0||R===st||(st=R,this.setSize(ct,_t,!1))},this.getSize=function(R){return R.set(ct,_t)},this.setSize=function(R,B,J=!0){if(nt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=R,_t=B,e.width=Math.floor(R*st),e.height=Math.floor(B*st),J===!0&&(e.style.width=R+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(ct*st,_t*st).floor()},this.setDrawingBufferSize=function(R,B,J){ct=R,_t=B,st=J,e.width=Math.floor(R*J),e.height=Math.floor(B*J),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(x===Ln){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(it)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,B,J,X){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,B,J,X),dt.viewport(it.copy(Tt).multiplyScalar(En()).round())},this.getScissor=function(R){return R.copy(zt)},this.setScissor=function(R,B,J,X){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,B,J,X),dt.scissor(at.copy(zt).multiplyScalar(En()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){dt.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){ot=R},this.setTransparentSort=function(R){Yt=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,J=!0){let X=0;if(R){let Y=!1;if(G!==null){let gt=G.texture.format;Y=p.has(gt)}if(Y){let gt=G.texture.type,Rt=g.has(gt),xt=At.getClearColor(),bt=At.getClearAlpha(),Ut=xt.r,Gt=xt.g,le=xt.b;Rt?(y[0]=Ut,y[1]=Gt,y[2]=le,y[3]=bt,H.clearBufferuiv(H.COLOR,0,y)):(_[0]=Ut,_[1]=Gt,_[2]=le,_[3]=bt,H.clearBufferiv(H.COLOR,0,_))}else X|=H.COLOR_BUFFER_BIT}B&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),E!==null&&E.dispose(),At.dispose(),pt.dispose(),K.dispose(),Wt.dispose(),Ot.dispose(),I.dispose(),tt.dispose(),W.dispose(),vt.dispose(),yt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",_f),nt.removeEventListener("sessionend",yf),Ds.stop()};function $t(R){R.preventDefault(),vo("WebGLRenderer: Context Lost."),C=!0}function Nt(){vo("WebGLRenderer: Context Restored."),C=!1;let R=ke.autoReset,B=mt.enabled,J=mt.autoUpdate,X=mt.needsUpdate,Y=mt.type;kt(),ke.autoReset=R,mt.enabled=B,mt.autoUpdate=J,mt.needsUpdate=X,mt.type=Y}function Mt(R){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function jt(R){let B=R.target;B.removeEventListener("dispose",jt),Xe(B)}function Xe(R){oi(R),Ot.remove(R)}function oi(R){let B=Ot.get(R).programs;B!==void 0&&(B.forEach(function(J){Q.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,J,X,Y,gt){B===null&&(B=un);let Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xt=ym(R,B,J,X,Y);dt.setMaterial(X,Rt);let bt=J.index,Ut=1;if(X.wireframe===!0){if(bt=W.getWireframeAttribute(J),bt===void 0)return;Ut=2}let Gt=J.drawRange,le=J.attributes.position,It=Gt.start*Ut,se=(Gt.start+Gt.count)*Ut;gt!==null&&(It=Math.max(It,gt.start*Ut),se=Math.min(se,(gt.start+gt.count)*Ut)),bt!==null?(It=Math.max(It,0),se=Math.min(se,bt.count)):le!=null&&(It=Math.max(It,0),se=Math.min(se,le.count));let He=se-It;if(He<0||He===1/0)return;vt.setup(Y,X,xt,J,bt);let Ce,Ae=$;if(bt!==null&&(Ce=A.get(bt),Ae=et,Ae.setIndex(Ce)),Y.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*En()),Ae.setMode(H.LINES)):Ae.setMode(H.TRIANGLES);else if(Y.isLine){let xn=X.linewidth;xn===void 0&&(xn=1),dt.setLineWidth(xn*En()),Y.isLineSegments?Ae.setMode(H.LINES):Y.isLineLoop?Ae.setMode(H.LINE_LOOP):Ae.setMode(H.LINE_STRIP)}else Y.isPoints?Ae.setMode(H.POINTS):Y.isSprite&&Ae.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let xn=Y._multiDrawStarts,Ct=Y._multiDrawCounts,Rn=Y._multiDrawCount,ve=bt?A.get(bt).bytesPerElement:1,Ns=Ot.get(X).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)Ns.setValue(H,"_gl_DrawID",vn),Ae.render(xn[vn]/ve,Ct[vn])}else if(Y.isInstancedMesh)Ae.renderInstances(It,He,Y.count);else if(J.isInstancedBufferGeometry){let xn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ct=Math.min(J.instanceCount,xn);Ae.renderInstances(It,He,Ct)}else Ae.render(It,He)};function vf(R,B,J,X){L!==null&&R.isNodeMaterial&&L.setObject(X,R),fe===!0&&j.setState(R,J,!1),R.transparent===!0&&R.side===Ke&&R.forceSinglePass===!1?(R.side=pn,R.needsUpdate=!0,Qr(R,B,X),R.side=Li,R.needsUpdate=!0,Qr(R,B,X),R.side=Ke):Qr(R,B,X)}this.compile=function(R,B,J=null){J===null&&(J=R),L!==null&&L.renderStart(R,B,J),w=K.get(J),w.init(B),S.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),R!==J&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Et=this.localClippingEnabled,fe=j.init(this.clippingPlanes,Et),fe===!0&&j.setGlobalState(this.clippingPlanes,B),L!==null&&mt.render(w.state.shadowsArray,J,B);let X=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let xt=gt[Rt];vf(xt,J,B,Y),X.add(xt)}else vf(gt,J,B,Y),X.add(gt)}),w=S.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(R,B,J=null){let X=this.compile(R,B,J);return new Promise(Y=>{function gt(){if(X.forEach(function(Rt){let bt=Ot.get(Rt).currentProgram;(bt===void 0||bt.isReady())&&X.delete(Rt)}),X.size===0){Y(R);return}setTimeout(gt,10)}Se.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Xc=null;function vm(R){Xc&&Xc(R)}function _f(){Ds.stop()}function yf(){Ds.start()}let Ds=new Sp;Ds.setAnimationLoop(vm),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(R){Xc=R,nt.setAnimationLoop(R),R===null?Ds.stop():Ds.start()},nt.addEventListener("sessionstart",_f),nt.addEventListener("sessionend",yf),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,B);let J=nt.enabled===!0&&nt.isPresenting===!0,X=E!==null&&(G===null||J)&&E.begin(T,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(B),B=nt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,G),w=K.get(R,S.length),w.init(B),w.state.textureUnits=Wt.getTextureUnits(),S.push(w),Zt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ne.setFromArrayCamera(B):Pt.setFromProjectionMatrix(Zt,ti,B.reversedDepth),Et=this.localClippingEnabled,fe=j.init(this.clippingPlanes,Et),b=pt.get(R,v.length),b.init(),v.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Rt=T.xr.getDepthSensingMesh();Rt!==null&&qc(Rt,B,-1/0,T.sortObjects)}qc(R,B,0,T.sortObjects),b.finish(),L!==null&&L.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(ot,Yt),Dn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Dn&&At.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),fe===!0&&j.beginShadows();let Y=w.state.shadowsArray;if(mt.render(Y,R,B),fe===!0&&j.endShadows(),(X&&E.hasRenderPass())===!1){let Rt=b.opaque,xt=b.transmissive;if(w.setupLights(),B.isArrayCamera){let bt=B.cameras;if(xt.length>0)for(let Ut=0,Gt=bt.length;Ut<Gt;Ut++){let le=bt[Ut];Sf(Rt,xt,R,le)}Dn&&At.render(R);for(let Ut=0,Gt=bt.length;Ut<Gt;Ut++){let le=bt[Ut];Mf(b,R,le,le.viewport)}}else xt.length>0&&Sf(Rt,xt,R,B),Dn&&At.render(R),Mf(b,R,B)}G!==null&&N===0&&(Wt.updateMultisampleRenderTarget(G),Wt.updateRenderTargetMipmap(G)),X&&E.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),vt.resetDefaultState(),k=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],Wt.setTextureUnits(w.state.textureUnits),fe===!0&&j.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,L!==null&&L.renderEnd()};function qc(R,B,J,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Rt=B.isArrayCamera?ne:Pt;if(!R.frustumCulled||R.intersectsFrustum(Rt)){X&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Zt);let xt=tt.update(R),bt=R.material;bt.visible&&b.push(R,xt,bt,J,Ue.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Rt=B.isArrayCamera?ne:Pt;if(!R.frustumCulled||R.intersectsFrustum(Rt)){let xt=tt.update(R),bt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ue.copy(xt.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(Zt)),Array.isArray(bt)){let Ut=xt.groups;for(let Gt=0,le=Ut.length;Gt<le;Gt++){let It=Ut[Gt],se=bt[It.materialIndex];se&&se.visible&&b.push(R,xt,se,J,Ue.z,It,B)}}else bt.visible&&b.push(R,xt,bt,J,Ue.z,null,B)}}}let gt=R.children;for(let Rt=0,xt=gt.length;Rt<xt;Rt++)qc(gt[Rt],B,J,X)}function Mf(R,B,J,X){let{opaque:Y,transmissive:gt,transparent:Rt}=R;w.setupLightsView(J),fe===!0&&j.setGlobalState(T.clippingPlanes,J),X&&dt.viewport(it.copy(X)),Y.length>0&&ha(Y,B,J),gt.length>0&&ha(gt,B,J),Rt.length>0&&ha(Rt,B,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Sf(R,B,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let It=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new an(1,1,{generateMipmaps:!0,type:It?Zn:Ln,minFilter:rs,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let gt=w.state.transmissionRenderTarget[X.id],Rt=X.viewport||it;gt.setSize(Rt.z*T.transmissionResolutionScale,Rt.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),bt=T.getActiveCubeFace(),Ut=T.getActiveMipmapLevel();T.setRenderTarget(gt),T.getClearColor(V),rt=T.getClearAlpha(),rt<1&&T.setClearColor(16777215,.5),T.clear(),Dn&&At.render(J);let Gt=T.toneMapping;T.toneMapping=Di;let le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),fe===!0&&j.setGlobalState(T.clippingPlanes,X),ha(R,J,X),Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let se=0,He=B.length;se<He;se++){let Ce=B[se],{object:Ae,geometry:xn,material:Ct,group:Rn}=Ce;if(Ct.side===Ke&&Ae.layers.test(X.layers)){let ve=Ct.side;Ct.side=pn,Ct.needsUpdate=!0,bf(Ae,J,X,xn,Ct,Rn),Ct.side=ve,Ct.needsUpdate=!0,It=!0}}It===!0&&(Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt))}T.setRenderTarget(xt,bt,Ut),T.setClearColor(V,rt),le!==void 0&&(X.viewport=le),T.toneMapping=Gt}function ha(R,B,J){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,gt=R.length;Y<gt;Y++){let Rt=R[Y],{object:xt,geometry:bt,group:Ut}=Rt,Gt=Rt.material;Gt.allowOverride===!0&&X!==null&&(Gt=X),xt.layers.test(J.layers)&&bf(xt,B,J,bt,Gt,Ut)}}function bf(R,B,J,X,Y,gt){L!==null&&Y.isNodeMaterial&&L.setObject(R,Y),R.onBeforeRender(T,B,J,X,Y,gt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(T,B,J,X,R,gt),Y.transparent===!0&&Y.side===Ke&&Y.forceSinglePass===!1?(Y.side=pn,Y.needsUpdate=!0,T.renderBufferDirect(J,B,X,Y,R,gt),Y.side=Li,Y.needsUpdate=!0,T.renderBufferDirect(J,B,X,Y,R,gt),Y.side=Ke):T.renderBufferDirect(J,B,X,Y,R,gt),R.onAfterRender(T,B,J,X,Y,gt)}function wf(R){let B=0;for(let J of R)J.texture!==null&&B++;return B}function Qr(R,B,J){B.isScene!==!0&&(B=un);let X=Ot.get(R),Y=w.state.lights,gt=w.state.shadowsArray,Rt=Y.state.version,xt=Q.getParameters(R,Y.state,gt,B,J,w.state.lightProbeGridArray),bt=Q.getProgramCacheKey(xt),Ut=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Gt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=I.get(R.envMap||X.environment,Gt),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ut===void 0&&(R.addEventListener("dispose",jt),Ut=new Map,X.programs=Ut,X.programVariants=new Map);let le=Ut.get(bt);if(le!==void 0){if(X.currentProgram===le&&X.lightsStateVersion===Rt)return Ef(R,xt),le}else xt.uniforms=Q.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,J,xt),R.onBeforeCompile(xt,T),le=Q.acquireProgram(xt,bt),Ut.set(bt,le),X.uniforms=xt.uniforms;let It=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=j.uniform),Ef(R,xt),X.needsLights=Sm(R),X.lightsStateVersion=Rt,X.needsLights&&(It.ambientLightColor.value=Y.state.ambient,It.sunLights.value=Y.state.sun,It.sunLightShadows.value=Y.state.sunShadow,It.directionalLights.value=Y.state.directional,It.directionalLightShadows.value=Y.state.directionalShadow,It.spotLights.value=Y.state.spot,It.spotLightShadows.value=Y.state.spotShadow,It.rectAreaLights.value=Y.state.rectArea,It.ltc_1.value=Y.state.rectAreaLTC1,It.ltc_2.value=Y.state.rectAreaLTC2,It.pointLights.value=Y.state.point,It.pointLightShadows.value=Y.state.pointShadow,It.hemisphereLights.value=Y.state.hemi,It.sunShadowMatrix.value=Y.state.sunShadowMatrix,It.sunShadowCascade.value=Y.state.sunShadowCascade,It.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,It.spotLightMatrix.value=Y.state.spotLightMatrix,It.spotLightMap.value=Y.state.spotLightMap,It.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=wf(w.state.lightProbeGridArray),X.currentProgram=le,X.uniformsList=null,le}function _m(R,B,J,X,Y){let gt=Ot.get(R),Rt=gt.currentProgram.id+","+X+","+Y,xt=gt.programVariants.get(Rt);return xt===void 0?(xt=Qr(R,B,J),gt.programVariants.set(Rt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=Y),xt}function Tf(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Fr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Ef(R,B){let J=Ot.get(R);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function ym(R,B,J,X,Y){B.isScene!==!0&&(B=un),Wt.resetTextureUnits();let gt=B.fog,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,xt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ce.workingColorSpace,bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ut=I.get(X.envMap||Rt,bt),Gt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,le=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!J.morphAttributes.position,se=!!J.morphAttributes.normal,He=!!J.morphAttributes.color,Ce=Di;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ce=T.toneMapping);let Ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xn=Ae!==void 0?Ae.length:0,Ct=Ot.get(X),Rn=w.state.lights;if(fe===!0&&(Et===!0||R!==Z)){let Pe=R===Z&&X.id===k;j.setState(X,R,Pe)}let ve=!1,Ns=!1;X.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Rn.state.version||Y.isBatchedMesh&&Ct.batching===!1||!Y.isBatchedMesh&&Ct.batching===!0||Y.isBatchedMesh&&Ct.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ct.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ct.instancing===!1||!Y.isInstancedMesh&&Ct.instancing===!0||Y.isSkinnedMesh&&Ct.skinning===!1||!Y.isSkinnedMesh&&Ct.skinning===!0||Y.isInstancedMesh&&Ct.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ct.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ct.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ct.instancingMorph===!1&&Y.morphTexture!==null||Ct.envMap!==Ut||X.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==j.numPlanes||Ct.numIntersection!==j.numIntersection)||Ct.vertexAlphas!==Gt||Ct.vertexTangents!==le||Ct.morphTargets!==It||Ct.morphNormals!==se||Ct.morphColors!==He||Ct.morphTargetsCount!==xn||Ct.numLightProbeGrids!==wf(w.state.lightProbeGridArray)?ve=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==Ce)&&(Ns=!0):(ve=!0,Ct.__version=X.version);let vn=Ct.currentProgram;(ve===!0||Ns===!0)&&(vn=Ns===!0?_m(X,B,Y,xt,Ce):Qr(X,B,Y),L&&X.isNodeMaterial&&L.onUpdateProgram(X,vn,Ct));let ua=!1,ds=!1,Fs=!1,pe=vn.getUniforms(),rn=Ct.uniforms;if(dt.useProgram(vn.program)&&(ua=!0,ds=!0,Fs=!0),X.id!==k&&(k=X.id,ds=!0),ua||Z!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pe.setValue(H,"projectionMatrix",R.projectionMatrix),pe.setValue(H,"viewMatrix",R.matrixWorldInverse);let $e=pe.map.cameraPosition;$e!==void 0&&$e.setValue(H,sn.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,ds=!0,Fs=!0)}if(Ct.needsLights&&(Rn.state.sunShadowMap.length>0&&pe.setValue(H,"sunShadowMap",Rn.state.sunShadowMap,Wt),Rn.state.directionalShadowMap.length>0&&pe.setValue(H,"directionalShadowMap",Rn.state.directionalShadowMap,Wt),Rn.state.spotShadowMap.length>0&&pe.setValue(H,"spotShadowMap",Rn.state.spotShadowMap,Wt),Rn.state.pointShadowMap.length>0&&pe.setValue(H,"pointShadowMap",Rn.state.pointShadowMap,Wt)),Y.isSkinnedMesh){pe.setOptional(H,Y,"bindMatrix"),pe.setOptional(H,Y,"bindMatrixInverse");let Pe=Y.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(H,"boneTexture",Pe.boneTexture,Wt))}Y.isBatchedMesh&&(pe.setOptional(H,Y,"batchingTexture"),pe.setValue(H,"batchingTexture",Y._matricesTexture,Wt),pe.setOptional(H,Y,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",Y._indirectTexture,Wt),pe.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",Y._colorsTexture,Wt));let ai=J.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&F.update(Y,J,vn),(ds||Ct.receiveShadow!==Y.receiveShadow)&&(Ct.receiveShadow=Y.receiveShadow,pe.setValue(H,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=l_()),ds){if(pe.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ct.needsLights&&Mm(rn,Fs),gt&&X.fog===!0&&ut.refreshFogUniforms(rn,gt),ut.refreshMaterialUniforms(rn,X,st,_t,w.state.transmissionRenderTarget[R.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Pe=M,$e=0;for(let Si of w.state.lightProbeGridArray)Si.texture!==null&&(Pe.textures[$e]=Si.texture,Pe.min[$e]=Si.boundingBox.min,Pe.max[$e]=Si.boundingBox.max,Pe.resolution[$e]=Si.resolution,Pe.intensity[$e]=Si.intensity,$e++);for(let Si in Pe)Pe[Si].length=$e;rn.probesSH.value=Pe.textures,rn.probesMin.value=Pe.min,rn.probesMax.value=Pe.max,rn.probesResolution.value=Pe.resolution,rn.probesIntensity.value=Pe.intensity}Fr.upload(H,Tf(Ct),rn,Wt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Fr.upload(H,Tf(Ct),rn,Wt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(H,"center",Y.center),pe.setValue(H,"modelViewMatrix",Y.modelViewMatrix),pe.setValue(H,"normalMatrix",Y.normalMatrix),pe.setValue(H,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Pe=X.uniformsGroups;for(let $e=0,Si=Pe.length;$e<Si;$e++){let Rf=Pe[$e];yt.update(Rf,vn),yt.bind(Rf,vn)}}return vn}function Mm(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Sm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,B,J){let X=Ot.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ot.get(R.texture).__webglTexture=B,Ot.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let J=Ot.get(R);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,J=0){G=R,z=B,N=J;let X=null,Y=!1,gt=!1;if(R){let xt=Ot.get(R);if(xt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(H.FRAMEBUFFER,xt.__webglFramebuffer),it.copy(R.viewport),at.copy(R.scissor),Dt=R.scissorTest,dt.viewport(it),dt.scissor(at),dt.setScissorTest(Dt),k=-1;return}else if(xt.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(xt.__hasExternalTextures)Wt.rebindTextures(R,Ot.get(R.texture).__webglTexture,Ot.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Gt=R.depthTexture;if(xt.__boundDepthTexture!==Gt){if(Gt!==null&&Ot.has(Gt)&&(R.width!==Gt.image.width||R.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}let bt=R.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(gt=!0);let Ut=Ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?X=Ut[B][J]:X=Ut[B],Y=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?X=Ot.get(R).__webglMultisampledFramebuffer:Array.isArray(Ut)?X=Ut[J]:X=Ut,it.copy(R.viewport),at.copy(R.scissor),Dt=R.scissorTest}else it.copy(Tt).multiplyScalar(st).round(),at.copy(zt).multiplyScalar(st).round(),Dt=Bt;if(J!==0&&(X=P),dt.bindFramebuffer(H.FRAMEBUFFER,X)&&dt.drawBuffers(R,X),dt.viewport(it),dt.scissor(at),dt.setScissorTest(Dt),Y){let xt=Ot.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,xt.__webglTexture,J)}else if(gt){let xt=B;for(let bt=0;bt<R.textures.length;bt++){let Ut=Ot.get(R.textures[bt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+bt,Ut.__webglTexture,J,xt)}}else if(R!==null&&J!==0){let xt=Ot.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,J)}k=-1};function Af(R){let B=Ot.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=be.textureFormatReadable(R.format),B.__typeReadable=be.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,J,X,Y,gt,Rt,xt=0){if(!(R&&R.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ut=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,bt);try{let Gt=R.textures[xt],le=Gt.format,It=Gt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xt);let se=Af(Gt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&J>=0&&J<=R.height-Y&&H.readPixels(B,J,X,Y,ht.convert(le),ht.convert(It),gt)}finally{dt.bindFramebuffer(H.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,B,J,X,Y,gt,Rt,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(B>=0&&B<=R.width-X&&J>=0&&J<=R.height-Y){let Ut=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,bt);let Gt=R.textures[xt],le=Gt.format,It=Gt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xt);let se=Af(Gt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.bufferData(H.PIXEL_PACK_BUFFER,gt.byteLength,H.STREAM_READ),H.readPixels(B,J,X,Y,ht.convert(le),ht.convert(It),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(H.READ_FRAMEBUFFER,Ut);let Ce=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yd(H,Ce,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,gt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(He),H.deleteSync(Ce),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(R.image.width*X),gt=Math.floor(R.image.height*X),Rt=B!==null?B.x:0,xt=B!==null?B.y:0;Wt.setTexture2D(R,0),dt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Rt,xt,Y,gt),dt.unbindTexture()},this.copyTextureToTexture=function(R,B,J=null,X=null,Y=0,gt=0){let Rt,xt,bt,Ut,Gt,le,It,se,He,Ce=R.isCompressedTexture?R.mipmaps[gt]:R.image;if(J!==null)Rt=J.max.x-J.min.x,xt=J.max.y-J.min.y,bt=J.isBox3?J.max.z-J.min.z:1,Ut=J.min.x,Gt=J.min.y,le=J.isBox3?J.min.z:0;else{let pe=Math.pow(2,-Y);Rt=Math.floor(R.width*pe),xt=Math.floor(R.height*pe),R.isDataArrayTexture?bt=Ce.depth:R.isData3DTexture?bt=Math.floor(Ce.depth*pe):bt=1,Ut=0,Gt=0,le=0}X!==null?(It=X.x,se=X.y,He=X.z):(It=0,se=0,He=0);let Ae=ht.convert(B.format),xn=ht.convert(B.type),Ct;B.isData3DTexture?(Wt.setTexture3D(B,0),Ct=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Ct=H.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Ct=H.TEXTURE_2D),dt.activeTexture(H.TEXTURE0),dt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),dt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),dt.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Rn=dt.getParameter(H.UNPACK_ROW_LENGTH),ve=dt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ns=dt.getParameter(H.UNPACK_SKIP_PIXELS),vn=dt.getParameter(H.UNPACK_SKIP_ROWS),ua=dt.getParameter(H.UNPACK_SKIP_IMAGES);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Ce.width),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ce.height),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ut),dt.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,le);let ds=R.isDataArrayTexture||R.isData3DTexture,Fs=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let pe=Ot.get(R),rn=Ot.get(B),ai=Ot.get(pe.__renderTarget),Pe=Ot.get(rn.__renderTarget);dt.bindFramebuffer(H.READ_FRAMEBUFFER,ai.__webglFramebuffer),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<bt;$e++)ds&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(R).__webglTexture,Y,le+$e),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(B).__webglTexture,gt,He+$e)),H.blitFramebuffer(Ut,Gt,Ut+Rt,Gt+xt,It,se,It+Rt,se+xt,H.DEPTH_BUFFER_BIT,H.NEAREST);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Ot.has(R)){let pe=Ot.get(R),rn=Ot.get(B);dt.bindFramebuffer(H.READ_FRAMEBUFFER,D),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let ai=0;ai<bt;ai++)ds?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pe.__webglTexture,Y,le+ai):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,Y),Fs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rn.__webglTexture,gt,He+ai):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,rn.__webglTexture,gt),Y!==0?H.blitFramebuffer(Ut,Gt,Ut+Rt,Gt+xt,It,se,It+Rt,se+xt,H.COLOR_BUFFER_BIT,H.NEAREST):Fs?H.copyTexSubImage3D(Ct,gt,It,se,He+ai,Ut,Gt,Rt,xt):H.copyTexSubImage2D(Ct,gt,It,se,Ut,Gt,Rt,xt);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ct,gt,It,se,He,Rt,xt,bt,Ae,xn,Ce.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ct,gt,It,se,He,Ce.width,Ce.height,bt,Ae,Ce.data):H.texSubImage3D(Ct,gt,It,se,He,Rt,xt,bt,Ae,xn,Ce):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,gt,It,se,Rt,xt,Ae,xn,Ce.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,gt,It,se,Ce.width,Ce.height,Ae,Ce.data):H.texSubImage2D(H.TEXTURE_2D,gt,It,se,Rt,xt,Ae,xn,Ce);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Rn),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ve),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ns),dt.pixelStorei(H.UNPACK_SKIP_ROWS,vn),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,ua),gt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ct),dt.unbindTexture()},this.initRenderTarget=function(R){Ot.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){z=0,N=0,G=null,dt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Ec=[-1,0,1,2,3,0,5,6,7,0,9,10,11,11,12,14,15,13,17,18,11,20];for(let i=0;i<2;i++)for(let t=0;t<5;t++)for(let e=0;e<3;e++)Ec.push(e?22+i*15+t*3+e-1:i?19:16);var cn=(i,t,e)=>i<t?t:i>e?e:i,Oi=i=>Math.atan2(Math.sin(i),Math.cos(i)),vi=(i,t,e)=>i+(t-i)*e,Te=i=>(i=cn(i,0,1),i*i*(3-2*i)),tn={},Jn=null,qo=null;function Np(i,t){for(let e in i){let[n,s,r,o]=i[e],a=new Int16Array(t,n,s*91),l=new Float32Array(s*91);for(let c=0;c<l.length;c++)l[c]=c%91<3?a[c]/8e3:a[c]/32767;tn[e]={n:e,f:s,loop:!!r,st:o,d:l,dur:(r?s:s-1)/30}}}function Fp(i){Jn=i.p,qo=i.g;for(let t in Jn){let e=Jn[t],n=e.heads;e.off=Ec.map((s,r)=>s<0?n[r]:[n[r][0]-n[s][0],n[r][1]-n[s][1],n[r][2]-n[s][2]]),e.leg=n[0][1]/Jn.h.heads[0][1],e.sole=[n[3][1],n[4][1]]}}var Eu=(i,t,e)=>{let n=t[0],s=t[1],r=t[2],o=t[3],a=e[0],l=e[1],c=e[2],h=e[3];return i[0]=o*a+n*h+s*c-r*l,i[1]=o*l-n*c+s*h+r*a,i[2]=o*c+n*l-s*a+r*h,i[3]=o*h-n*a-s*l-r*c,i},wt=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*o+n*l-s*a,t[1]+r*a+s*o-e*l,t[2]+r*l+e*a-n*o]},Or=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},On=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],Bn=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],Xo=i=>[0,0,Math.sin(i/2),Math.cos(i/2)],Up=i=>[-i[0],-i[1],-i[2],i[3]],de=(...i)=>i.reduce((t,e)=>Eu([0,0,0,0],t,e)),Lt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],_e=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],as=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],kn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ki=i=>Math.hypot(i[0],i[1],i[2]),Ve=i=>{let t=ki(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Ge=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],bu=(i,t)=>{i=Ve(i),t=Ve(t);let e=as(i,t);if(e<-.9999){let o=Ve(Math.abs(i[0])<.9?kn(i,[1,0,0]):kn(i,[0,1,0]));return[o[0],o[1],o[2],0]}let n=kn(i,t),s=1+e,r=Math.hypot(n[0],n[1],n[2],s);return[n[0]/r,n[1]/r,n[2]/r,s/r]},Bi=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=1;n<0&&(n=-n,s=-1);let r,o;if(n>.9995)r=1-e,o=e*s;else{let c=Math.acos(n),h=Math.sin(c);r=Math.sin((1-e)*c)/h,o=Math.sin(e*c)/h*s}let a=[i[0]*r+t[0]*o,i[1]*r+t[1]*o,i[2]*r+t[2]*o,i[3]*r+t[3]*o],l=Math.hypot(a[0],a[1],a[2],a[3])||1;return a[0]/=l,a[1]/=l,a[2]/=l,a[3]/=l,a},Au=(i,t,e)=>{let n=i[0]+t[1]+e[2],s;if(n>0){let r=.5/Math.sqrt(n+1);s=[(t[2]-e[1])*r,(e[0]-i[2])*r,(i[1]-t[0])*r,.25/r]}else if(i[0]>t[1]&&i[0]>e[2]){let r=2*Math.sqrt(1+i[0]-t[1]-e[2]);s=[.25*r,(t[0]+i[1])/r,(e[0]+i[2])/r,(t[2]-e[1])/r]}else if(t[1]>e[2]){let r=2*Math.sqrt(1+t[1]-i[0]-e[2]);s=[(t[0]+i[1])/r,.25*r,(e[1]+t[2])/r,(e[0]-i[2])/r]}else{let r=2*Math.sqrt(1+e[2]-i[0]-t[1]);s=[(e[0]+i[2])/r,(e[1]+t[2])/r,.25*r,(i[1]-t[0])/r]}return s},wu=(i,t)=>{let e=Ve(i),n=Ve(kn(t,e)),s=kn(e,n);return Au(n,s,e)},ii=new Float32Array(91);function Br(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=cn(n,0,i.f-1);let s=Math.min(i.f-1,Math.floor(n)),r=n-s,o=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),a=s*91,l=o*91,c=i.d;for(let h=0;h<91;h++)e[h]=c[a+h]+(c[l+h]-c[a+h])*r}function kr(i,t,e){if(!(e<=0)){for(let n=0;n<3;n++)i[n]+=(t[n]-i[n])*e;for(let n=3;n<91;n+=4){let s=i[n]*t[n]+i[n+1]*t[n+1]+i[n+2]*t[n+2]+i[n+3]*t[n+3],r=s<0?-e:e;for(let o=0;o<4;o++)i[n+o]=i[n+o]*(1-e)+t[n+o]*r}}}var c_={aim:null,low:[[.075,-.215,.235],[.3,.42,-.1]],run:[[.12,-.265,.215],[1.02,-.34,-.35]],tuck:[[.06,-.12,.2],[.05,-.75,0]]},h_={low:[[.1,-.3,.26],[.12,.75,0]],run:[[.02,-.36,.16],[.15,.9,0]],tuck:[[.05,-.18,.22],[.05,-.8,0]]},Es=[{a:14,c:12,f:22},{a:17,c:13,f:37}],bc=(i,t,e,n,s,r,...o)=>[i,t,e,i+n,t,e,i+s,t,e,i+r,t,e,...o],Sc={m:{o:[.002,-.006],c:bc(1.594,.506,.462,.092,-.247,-.616,.832,.758,.356)},f:{o:[-.009,.002],c:bc(1.574,.482,.274,.026,-.252,-.566,.805,.708,.477)}},u_=[-.87,-.11,.48],f_=[.32,.95,0],ls={m:{o:[-.034,-.026,-.042],f:[-.18,.11,.98],n:[.9,.43,0],s:-.6,i:[.224,.996,.211],c:bc(0,0,0,.513,.054,.923,.756,.261,.723),j:[1.392,1.179]},f:{o:[-.026,-.021,-.031],f:[-.17,.08,.98],n:[.92,.38,0],s:-.55,i:[.628,.424,.02],c:bc(0,0,0,.739,.336,.495,.773,0,.833),j:[.743,1.142]}};for(let i in ls)for(let t=1;t<4;t++)ls[i].c[t*3+1]=ls[i].j[0],ls[i].c[t*3+2]=ls[i].j[1];var wc=class{constructor(t,e=Math.random()){this.tag=t,this.p=Jn[t],this.o=new Float32Array(91),this.W=new Float32Array(208),this.J=new Float32Array(156),this.B=new Float32Array(624),this.ph=e,this.t=e*9,this.g=[1,0,0,0],this.ry=null,this.crc=0,this.prn=0,this.air=0,this.aw=0,this.mw=[0,1,0],this.kick=0,this.kv=0,this.kp=0,this.kpv=0,this.fl=[0,0],this.fv=[0,0],this.land=0,this.lv=0,this.lean=0,this.acc=0,this.pv=[0,0],this.lk=[null,null],this.lf=[{o:[0,0],on:0},{o:[0,0],on:0}],this.dy=0,this.pd=0,this.fo=[0,0],this.act=null,this.aT=0,this.gun={p:[0,0,0],q:[0,0,0,1],on:0},this.mag={p:[0,0,0],q:[0,0,0,1],on:0},this.fc=[new Float32Array(5).fill(.3),new Float32Array(5).fill(.3)],this.gb=0,this.gw=0,this.gr=0,this.tf=0,this.bolt=0,this.sw=1,this.pk=0,this.root=[0,0,0],this.free=0}j(t){let e=this.J;return[e[t*3],e[t*3+1],e[t*3+2]]}w(t){return this.W.subarray(t*4,t*4+4)}at(t,e){return Lt(this.j(t),wt(this.w(t),e))}shot(t){this.kv+=2.6*t,this.kpv+=1.9*t,this.bolt=1}hit(t,e){this.fv[0]+=t*7,this.fv[1]+=e*7}update(t,e,n,s=1){t.aim??(t.aim=0),t.ads??(t.ads=0),t.pitch??(t.pitch=0),t.stance??(t.stance=0);let r=this.p,o=this.o,a=r.leg;this.t+=e;let l=Math.hypot(t.vx,t.vz),c=1-Math.exp(-e*10),h=1-Math.exp(-e*6.5),f=t.stance===1?1:0,u=t.stance===2?1:0;this.crc+=(f-this.crc)*(1-Math.exp(-e*9)),this.prn+=cn(u-this.prn,-e*1.9,e*1.9);let d=Te(this.prn),m=this.crc*(1-d);this.air+=((t.air?1:0)-this.air)*(1-Math.exp(-e*(t.air?9:14))),this.ry===null&&(this.ry=t.yaw);let x=l>.15?Oi(Math.atan2(t.vx,t.vz)-t.yaw):0;this.bk===void 0&&(this.bk=0),l>.15?(this.bk?Math.abs(x)<1.7:Math.abs(x)>1.95)&&(this.bk=this.bk?0:1):this.bk=0;let p=this.bk?Oi(x-Math.PI):x,g=p*(t.sprint?1:.58),y=p-g,_=l>.15,M=t.yaw+g;if(_||u)this.ry+=Oi(M-this.ry)*(1-Math.exp(-e*(u?5:11))),this.turn=0;else{let Et=Oi(t.yaw-this.ry);Math.abs(Et)>.95||this.turn&&Math.abs(Et)>.06?(this.turn=1,this.ry+=cn(Et,-e*5.2,e*5.2),Math.abs(Et)>1.35&&(this.ry=t.yaw-Math.sign(Et)*1.35)):this.turn=0}this.ry=Oi(this.ry),this.res=this.res===void 0?0:this.res+Oi(y-this.res)*c;let b=[0,0,0,0];l<.12?b[0]=1:l<2?(b[1]=Math.min(1,(l-.12)/.45),b[0]=1-b[1]):l<5.2?(b[2]=Math.min(1,(l-2)/.9),b[1]=1-b[2]):(b[3]=Math.min(1,(l-5.2)/.8),b[2]=1-b[3]);let w=this.g,v=0;for(let Et=0;Et<4;Et++)w[Et]+=(b[Et]-w[Et])*c,v+=w[Et];let S=this.bk?m>.5?"cback":"bwalk":m>.5?"cwalk":"walk",E=w[1]+w[2]+w[3],T=E>.02?(w[1]*tn[S].st+w[2]*tn.jog.st+w[3]*tn.run.st)/E*a:1.4,C=E>.02?(w[1]*tn[S].st/tn[S].dur+w[2]*3.09+w[3]*3.57)/E:1.3,L=this.am=cn(Math.sqrt(l/C),.55,l>5?1.42:1.22)*(1-.22*m*(l>2?1:0));if(l>.05){let Et=d>.5?tn.crawl.st:T*L,Zt=this.bk&&(w[2]+w[3]>w[1]||d>.5)?-1:1;this.ph+=Zt*e*l/Et,this.ph-=Math.floor(this.ph)}let P=1,D=0;for(let Et=0;Et<4;Et++){let Zt=w[Et]/v;if(Zt<.01)continue;let sn=Et===0?tn.stand:Et===1?tn[S]:Et===2?tn.jog:tn.run;Br(sn,Et?this.ph*sn.dur:this.t,ii),D+=Zt,P?(o.set(ii),P=0):kr(o,ii,Zt/D)}let U=w[0]/v;if(m>.01&&(Br(tn.kneel,this.t,ii),kr(o,ii,m*U)),this.air>.01&&(Br(tn[t.fall||"air"],this.t,ii),kr(o,ii,this.air*(t.fall?1:.75))),d>.001){if(Br(tn.prone,this.t,ii),E/v>.02){let Et=this._t2||(this._t2=new Float32Array(91));Br(tn.crawl,this.ph*tn.crawl.dur,Et),kr(ii,Et,E/v)}kr(o,ii,d)}t.clip?(this.cw=Math.min(1,(this.cw||0)+e*7),this.cn=t.clip,this.ct=t.clipT):this.cw=Math.max(0,(this.cw||0)-e*6),this.cw>0&&this.cn&&(Br(tn[this.cn],this.ct===void 0?this.t:this.ct,ii),kr(o,ii,Te(this.cw)));for(let Et=3;Et<91;Et+=4){let Zt=1/(Math.hypot(o[Et],o[Et+1],o[Et+2],o[Et+3])||1);o[Et]*=Zt,o[Et+1]*=Zt,o[Et+2]*=Zt,o[Et+3]*=Zt}let z=t.fall||this.cw>.5,N=(t.vx-this.pv[0])/Math.max(e,.001),G=(t.vz-this.pv[1])/Math.max(e,.001);this.pv=[t.vx,t.vz];let k=Math.sin(this.ry),Z=Math.cos(this.ry),it=cn(N*k+G*Z,-14,14),at=cn(N*Z-G*k,-14,14);this.acc+=(it*.011-this.acc)*h,this.lean+=(at*.011-this.lean)*h,this.lv+=(-this.land*190-this.lv*19)*e,this.land+=this.lv*e,this.land=cn(this.land,-.05,.38),this.dy+=((t.dy||0)-this.dy)*(1-Math.exp(-e*14));let Dt=de(Bn(this.ry),On(this.acc*(1-d)+(t.sprint?.1:0)*E/v),Xo(-this.lean*(1-d))),V=o[1]*a;V-=m*(E/v)*(w[1]>w[2]?.06:.2)+this.land*(1-d);let rt=this.stepOff||[0,0],ct=t.x,_t=t.z;this.pd+=((this.pdT||0)-this.pd)*(1-Math.exp(-e*12));let st=wt(Bn(this.ry),[o[0]*a,0,o[2]*a]),ot=[ct+st[0],t.y+V-this.pd+0,_t+st[2]];this.hip=ot,this.fk(Dt,ot,0,9),z||this.legs(t,e,n,s,{sp:l,pr:d,cc:m,mv:E/v,still:U});let Yt=t.gun,Tt=Yt?1:0,zt=Yt&&t.aim&&!t.sprint?1:0;this.aw+=(zt-this.aw)*(1-Math.exp(-e*(zt?17:9)));let Bt=this.aw,Pt=Tt*(d>.5?1:Bt),ne=t.sprint?1:0;this.lkq=de(Bn(t.yaw),On(-t.pitch));let fe=Math.sin(this.t*1.55)*.01*(1-.6*t.ads);this.fl[0]+=this.fv[0]*e,this.fl[1]+=this.fv[1]*e;for(let Et=0;Et<2;Et++)this.fv[Et]+=(-this.fl[Et]*160-this.fv[Et]*17)*e;if(z)this.fk(null,null,9,22);else{let Et=vi(vi(t.sprint?.22:l>2?.13:.05,.06,Bt)+.2*m,1.02,d),Zt=t.pitch*vi(vi(.25,.72,Bt),.55,d),sn=(Yt&&Yt.small?-.12:-.42)*vi(.35,1,Bt)*Tt*(1-d*.75),Ue=[this.fl[0]*Z-this.fl[1]*k,this.fl[0]*k+this.fl[1]*Z],un=vi(this.ry+Oi(t.yaw-this.ry)*(ne?.2:1),t.yaw,d)+sn,Dn=de(Bn(un),On(Et-Zt+fe+Ue[1]*.1),Xo(-this.lean*.8-(t.peek||0)*.3-Ue[0]*.1)),En=[...this.w(0)],H=[.3,.64,1],An=En;for(let I=0;I<3;I++){let A=9+I,W=3+A*4,tt=[o[W],o[W+1],o[W+2],o[W+3]],Q=Eu([0,0,0,0],An,tt),ut=Bi(En,Dn,H[I]),pt=Bi(Q,ut,vi(ne?.55:.8,.97,Math.max(Bt,d)));this.set(A,pt),I<2&&this.setJ(A+1,A),An=pt}this.fk(null,null,12,22);let Se=de(Bn(t.yaw-this.gb*.06),On(-t.pitch*.92+.05+(t.ads?.1:.03)*Bt),Xo(-.2*Bt*(Yt&&!Yt.small?1:0)-(t.peek||0)*.1)),be=[...this.w(11)],dt=2*Math.acos(Math.min(1,Math.abs(d_(be,Se)))),ke=dt>1.25?1.25/dt:1,Ot=Bi(be,Se,.45*ke);this.set(20,Ot);let Wt=Bi(be,Se,.97*ke);this.setJ(21,20),this.set(21,Wt)}if(t.hands?t.hands(this,e):(!z||t.gunAir)&&this.arms(t,e,{sp:l,aw:Bt,pr:d,cc:m,mv:E/v,run:ne}),this.cw>.02&&this.cn==="vault"&&t.vp&&s)for(let Et=0;Et<2;Et++){let Zt=Te(this.ct/.16)*(1-Te((this.ct-.34)/.16));this.limb(Et,Lt(t.vp,wt(Bn(t.yaw),[Et?-.2:.2,.055,0])),Zt)}this.gw+=((this.gt||0)-this.gw)*(1-Math.exp(-e*12)),this.gt=0,this.gr+=((this.gq||0)-this.gr)*(1-Math.exp(-e*12)),this.gq=0,this.tf+=((t.aim?1:0)-this.tf)*(1-Math.exp(-e*14)),this.fingers(),this.mats()}set(t,e){let n=this.W,s=t*4;n[s]=e[0],n[s+1]=e[1],n[s+2]=e[2],n[s+3]=e[3]}setJ(t,e){let n=Lt(this.j(e),wt(this.w(e),this.p.off[t]));this.J.set(n,t*3)}fk(t,e,n,s){let r=this.o,o=this.W,a=this.J,l=this.p.off;for(let c=n;c<s;c++){let h=3+c*4,f=[r[h],r[h+1],r[h+2],r[h+3]],u=Ec[c];if(u<0){this.set(0,de(t,f)),a.set(e,0);continue}let d=this.w(u),m=Lt(this.j(u),wt(d,l[c]));a.set(m,c*3),this.set(c,Eu([0,0,0,0],d,f))}s===9&&this.J.set(Lt(this.j(0),wt(this.w(0),l[9])),27)}legs(t,e,n,s,r){let o=this.p.leg,a=this.ry,l=Math.sin(a),c=Math.cos(a),h=this.p.sole,f=r.mv*(1-r.pr),u=[],d=t.y,m=0;for(let g=0;g<2;g++){let y=g?7:3,_=this.j(y),M=_[0]-t.x,b=_[2]-t.z,w=M*c-b*l,v=M*l+b*c,S=g?-.1:.1,E=w-S,T=v;if(f>.01){T*=this.am,E*=.8;let P=this.res*f,D=Math.cos(P),U=Math.sin(P),z=E*D+T*U,N=-E*U+T*D;w=S*(1+.25*Math.abs(U))+z,v=N,(g?w>.015&&Math.abs(U)<.5:w<-.015&&Math.abs(U)<.5)&&(w=g?.015:-.015)}let C=_[1]-(this.hip[1]-this.o[1]*o)-0;C=_[1]-d;let L=this.o[1]*o-(this.hip[1]-d);C+=r.pr>.5?0:L,u.push([t.x+w*c+v*l,C,t.z-w*l+v*c,w,v])}let x=r.sp<.15&&!t.air&&r.pr<.3;for(let g=0;g<2;g++){let y=u[g],_=this.lk[g];if(!x){this.lk[g]=null;continue}if(!_){let w=this.pf&&this.pf[g];_=this.lk[g]={x:w?w[0]:y[0],z:w?w[2]:y[2],a,s:0}}let M=this.lk[1-g],b=Math.hypot(y[0]-_.x,y[2]-_.z);if(_.s<=0&&(b>.085||Math.abs(Oi(a-_.a))>.5)&&!(M&&M.s>0)&&(_.s=1e-4,_.fx=_.x,_.fz=_.z,_.fa=_.a),_.s>0){_.s+=e/(this.turn?.17:.24);let w=Te(_.s);_.x=vi(_.fx,y[0],w),_.z=vi(_.fz,y[2],w),_.a=_.fa+Oi(a-_.fa)*w,y[1]+=Math.sin(Math.min(1,_.s)*Math.PI)*.07,_.s>=1&&(_.s=0)}y[0]=_.x,y[2]=_.z,y.a=_.a}let p=[0,0];if(s&&!t.air&&r.pr<.5){for(let g=0;g<2;g++){let y=n(u[g][0],u[g][2],d)-d;p[g]=cn(y,-.42,.42)}m=Math.min(p[0],p[1],0)}for(let g=0;g<2;g++)this.fo[g]+=(p[g]-this.fo[g])*(1-Math.exp(-e*16));this.pdT=-m,this.pf=[];for(let g=0;g<2;g++){let y=u[g],_=g?5:1,M=d+y[1]+(t.air?0:this.fo[g]),b=[y[0],M,y[2]];this.pf.push(b);let w=y.a!==void 0?Oi(y.a-a):0;if(Math.abs(w)>.01){let S=Bn(w);this.set(_+2,de(S,this.w(_+2))),this.set(_+3,de(S,this.w(_+3)))}if(s&&!t.air&&r.pr<.5){let S=wt(this.w(_+2),_e([0,0,.12],[0,0,0])),E=n(y[0]+S[0],y[2]+S[2],d)-n(y[0],y[2],d);if(Math.abs(E)<.1&&Math.abs(E)>.003){let T=Ve([S[2],0,-S[0]]),C=Or(T,-Math.atan2(E,.12)*.9);this.set(_+2,de(C,this.w(_+2))),this.set(_+3,de(C,this.w(_+3)))}}{let S=this.lf[g],E=Lt(b,wt(this.w(_+2),this.p.off[_+3])),T=E[1]-d-this.fo[g]-h[1],C=s&&r.sp>.3&&!t.air&&r.pr<.3,L=S.p?Math.hypot(E[0]-S.p[0],E[2]-S.p[1])/Math.max(e,.004):99;if(S.p=[E[0],E[2]],L>25&&(S.on=0,S.o=[0,0]),S.on){S.o=[S.x-E[0],S.z-E[2]];let P=Math.hypot(...S.o);(!C||T>.05||P>.17)&&(S.on=0,P>.17&&(S.o=S.o.map(D=>D*.17/P)))}else{let P=Math.exp(-e*15);S.o=[S.o[0]*P,S.o[1]*P],C&&T<.032&&L<r.sp*.5+.35&&(S.on=1,S.x=E[0]+S.o[0],S.z=E[2]+S.o[1])}b[0]+=S.o[0],b[2]+=S.o[1]}let v=wt(Bn(a+(g?-.16:.16)),[0,0,1]);r.pr<.85&&this.two(_,_+1,_+2,b,1-r.pr,r.cc*r.still>.5&&g?null:v,1),this.setJ(_+3,_+2),this.J[(_+3)*3+1]<d+h[1]-.3}}two(t,e,n,s,r,o,a){if(r<=.001)return;let l=this.J,c=this.j(t),h=this.j(e),f=this.j(n);s=Ge(f,s,r);let u=ki(_e(h,c)),d=ki(_e(f,h)),m=_e(s,c),x=ki(m),p=(u+d)*.9985,g=Math.abs(u-d)+.03;x>p?(s=Lt(c,m,p/x),x=p):x<g&&(s=Lt(c,m,g/(x||1)),x=g);let y=Ve(_e(s,c)),_=_e(h,c);o&&(_=Lt(_,o,.55*r));let M=as(_,y);_=Ve(Lt(_,y,-M));let b=cn((u*u+x*x-d*d)/(2*u*x),-1,1),w=Math.sqrt(1-b*b),v=[c[0]+(y[0]*b+_[0]*w)*u,c[1]+(y[1]*b+_[1]*w)*u,c[2]+(y[2]*b+_[2]*w)*u],S=bu(_e(h,c),_e(v,c));this.set(t,de(S,this.w(t)));let E=bu(_e(f,h),_e(s,v));this.set(e,de(E,this.w(e))),a||this.set(n,de(E,this.w(n))),l.set(v,e*3),l.set(s,n*3)}palmQ(t,e,n){let[s,r]=this.p.fing[t],o=Ve(r),a=Ve(kn(o,s)),l=kn(a,o),c=Ve(e),h=Ve(kn(c,n)),f=kn(h,c);return de(Au(c,f,h),Up(Au(o,l,a)))}limb(t,e,n,s,r,o,a){if(n<=.002)return;let l=Es[t].a,c=l+2,[h,f]=this.p.fing[t],u=s?Bi([...this.w(c)],this.palmQ(t,s,r),n):[...this.w(c)],d=a||[.07,.03],m=wt(u,Lt([f[0]*d[0],f[1]*d[0],f[2]*d[0]],h,d[1])),x=_e(e,m),p=this.j(l),g=_e(x,p),y=ki(g),_=ki(this.p.off[l+1])+ki(this.p.off[l+2]);if(y>_*.95){let M=Math.min(.09,y-_*.95)*n,b=bu(_e(p,this.j(Es[t].c)),Lt(_e(p,this.j(Es[t].c)),Ve(g),M));this.set(Es[t].c,de(b,this.w(Es[t].c)));let w=Lt(this.j(Es[t].c),wt(b,_e(p,this.j(Es[t].c)))),v=_e(w,p);for(let S of[l,l+1,l+2])this.J[S*3]+=v[0],this.J[S*3+1]+=v[1],this.J[S*3+2]+=v[2]}if(this.two(l,l+1,c,x,n,o),s&&this.set(c,u),s){let M=l+1,b=Ve(_e(this.j(c),this.j(M))),w=wt(this.w(M),h),v=wt(u,h),S=L=>Ve(Lt(L,b,-as(L,b))),E=S(w),T=S(v),C=Math.atan2(as(kn(E,T),b),as(E,T));this.set(M,de(Or(b,cn(C,-2.2,2.2)*.55),this.w(M)))}}curl(t,e,n){let s=this.fc[t];for(let r=0;r<5;r++)s[r]+=((typeof e=="number"?e:e[r])-s[r])*n}arms(t,e,n){let s=t.gun,r=this.gun,o=1-Math.exp(-e*12);this.kick+=this.kv*e,this.kv+=(-this.kick*420-this.kv*30)*e,this.kp+=this.kpv*e,this.kpv+=(-this.kp*300-this.kpv*24)*e,this.kick=cn(this.kick,-.02,.1),this.bolt=Math.max(0,this.bolt-e*14),this.mag.on=0;let a=t.act;if(!s){r.on=0,this.gb=0,this.empty(t,e,n,o);return}let l=a&&a.n==="reload"?a.t/a.d:-1,c=a&&a.n==="switch"?a.t/a.d:-1,h=a&&a.n==="bolt"?a.t/a.d:-1,f=a&&(a.n==="throw"||a.n==="heal"||a.n==="pick")?1:0,u=s.small?h_:c_,d=[0,0,0];f||t.wall?d[2]=1:n.run||n.sp>5.5?d[1]=1:d[0]=1;for(let ot=0;ot<3;ot++)this.mw[ot]+=(d[ot]-this.mw[ot])*o;let m=this.mw,x=m[0]+m[1]+m[2],p=[0,0,0],g=[0,0,0];["low","run","tuck"].forEach((ot,Yt)=>{let Tt=m[Yt]/x;p=Lt(p,u[ot][0],Tt),g=Lt(g,u[ot][1],Tt)});let y=this.j(17),_=Bn(t.yaw*1),M=de(Bn(t.yaw),On(-t.pitch*.5)),b=n.mv*(n.run?.016:.009)*(1-.8*t.ads),w=Math.sin(this.ph*6.283)*b,v=Math.abs(Math.cos(this.ph*6.283))*b*1.3,S=Lt(y,wt(M,Lt(p,[w,v,0]))),E=de(M,Bn(g[0]),On(g[1]+v*2),Xo(g[2])),T=de(Bn(t.yaw),On(-t.pitch)),C=T,L,P=this.at(21,[-.031,.078,.085]);if(s.stock){let ot=Lt(y,wt(T,[.052,.012+.018*t.ads,.05-this.kick*.55]));L=_e(ot,wt(T,s.stock));let Yt=Lt(L,wt(T,s.sight)),Tt=wt(T,[0,1,0]),zt=wt(T,[1,0,0]),Bt=_e(P,Yt);L=Lt(L,Tt,cn(as(Bt,Tt),-.05,.09)*(.45+.5*t.ads)),L=Lt(L,zt,cn(as(Bt,zt),-.05,.05)*.8*t.ads)}else L=Lt(Lt(Lt(this.j(11),wt(T,[-.035,.13,.5-this.kick])),wt(T,[0,1,0]),.03*t.ads),wt(T,[w,v,0]));L=Lt(L,wt(T,[w*.4,v*.4,0])),C=de(T,On(-this.kp*.35));let D=Math.max(Te(n.aw),n.pr>.5?1:0)*(f?0:1),U=Ge(S,L,D),z=Bi(E,C,D);if(l>=0){let ot=Math.min(1,l/.12)*(1-Te((l-.9)/.1));z=Bi(z,de(z,On(-.22),Xo(-.34)),ot),U=Lt(U,wt(_,[.03,-.03,-.01]),ot)}if(c>=0){let ot=Math.sin(Math.min(1,c)*Math.PI);U=Ge(U,Lt(y,wt(_,[0,.02,.02])),ot*.8),z=Bi(z,de(_,On(-1.35)),ot*.85)}this.gb+=(D*(s.stock?1:0)-this.gb)*o,r.p=U,r.q=z,r.on=1,r.b=this.bolt;let N=ot=>Lt(U,wt(z,ot)),G=ot=>wt(z,ot),k=wt(_,[-.62,-.75,-.25]),Z=wt(_,[.45,-.85,.05]),it=1,at=f;if(!at){let ot=ls[this.p.k]||ls.m,Yt=N(ot.o),Tt=G(ot.f),zt=G(ot.n);if(this.gq=1,h>=0){let Bt=Te(h/.18)*(1-Te((h-.82)/.18)),Pt=Te((h-.2)/.22)*(1-Te((h-.55)/.22));r.bz=Pt;let ne=s.pump?null:N([-.05,.014,-.05-Pt*.085]);ne&&(Yt=Ge(Yt,ne,Bt),Tt=Ve(Ge(Tt,G([.5,.2,.8]),Bt)),zt=Ve(Ge(zt,G([.5,-.8,0]),Bt)),this.gq=1-Bt)}else r.bz=0;this.limb(1,Yt,it,Tt,zt,k,[.062,.03])}this.curl(1,at?.5:[t.aim?.42:.12,.95,1,1,.75],o);let Dt=s.fore,V=s.small?N([.012,-.034,.01]):s.vfore?N(Lt(Dt,[0,-.01,0])):N(Lt(Dt,[0,-.012,0])),rt=s.small?G([-.35,-.25,.9]):s.vfore?G([-.05,-.1,1]):G([-.62,.1,.78]),ct=s.small?G([-.95,.1,-.3]):s.vfore?G([-1,0,0]):G([-.1,.99,-.05]),_t=s.vfore?.95:.84,st=s.small||s.vfore?null:Sc[this.p.k]||Sc.m;if(st&&(V=N(Lt(Dt,[st.o[0],st.o[1],0])),rt=G(u_),ct=G(f_),this.gt=1),h>=0&&s.pump){let ot=Math.sin(cn((h-.15)/.7,0,1)*Math.PI);V=Lt(V,G([0,0,-.095]),ot),r.bz=ot}if(l>=0){let ot=N(s.mag),Yt=G([-.25,.55,.8]),Tt=G([-.97,.1,.05]),zt=Lt(this.j(0),wt(de(Bn(this.ry),n.pr>.5?On(1.2):On(0)),[.17,.02,.14])),Bt=N(Lt(s.mag,[.02,-.13,.02])),Pt,ne=V,fe=this.mag;if(s.pump){let sn=s.n||5,Ue=l*sn%1,un=N([0,-.028,.075]);ne=Ge(zt,un,Te(Ue<.5?Ue*2:(1-Ue)*2)),this.limb(0,ne,1,G([-.3,.8,.5]),G([-.9,.3,0]),Z),this.curl(0,.7,o),this.gt=0;return}l<.14?(Pt=Te(l/.14),ne=Ge(V,ot,Pt)):l<.3?(Pt=Te((l-.14)/.16),ne=Ge(ot,Bt,Pt)):l<.44?(Pt=Te((l-.3)/.14),ne=Ge(Bt,zt,Pt)):l<.62?(Pt=Te((l-.46)/.16),ne=Ge(zt,Bt,Pt)):l<.74?(Pt=Te((l-.62)/.12),ne=Ge(Bt,ot,Pt)):l<.8?ne=ot:(Pt=Te((l-.8)/.2),ne=Ge(ot,V,Pt));let Et=l<.14?Te(l/.14):l>.8?1-Te((l-.8)/.2):1;this.limb(0,ne,1,Ve(Ge(rt,Yt,Et)),Ve(Ge(ct,Tt,Et)),Z),this.curl(0,vi(_t,.8,Et),o),st&&(this.gt=1-Et),fe.on=l<.4||l>.46?1:0;let Zt=l<.14||l>.74;fe.p=Zt?U:Lt(U,_e(ne,ot)),fe.q=z,fe.hand=Zt?0:1,l>.82&&l<.95&&(this.bolt=1),r.nomag=1;return}if(r.nomag=0,f){this.gt=0,this.empty(t,e,n,o);return}this.limb(0,V,1,rt,ct,Z,[.07,.036]),this.curl(0,_t,o)}empty(t,e,n,s){let r=t.act,o=Bn(t.yaw),a=this.j(17),l=this.j(14),c=r?r.t/r.d:0;this.curl(0,.38,s),(!t.gun||!r)&&this.curl(1,.38,s),this.item=null;let h=(u,d)=>{};if(!r)return;let f=Te(c/.12)*(1-Te((c-.88)/.12));if(r.n==="throw"){let u=Lt(a,wt(o,[-.16,.22,-.16])),d=Lt(a,wt(de(o,On(-t.pitch)),[.1,.28,.52])),m=Lt(a,wt(o,[.28,-.25,.42])),x=c<.45?Ge(Lt(a,wt(o,[.1,-.3,.25])),u,Te(c/.4)):c<.62?Ge(u,d,Te((c-.45)/.17)):Ge(d,m,Te((c-.62)/.3));this.limb(1,x,f,wt(o,[.1,.6,c<.5?.2:.9]),wt(o,[.1,-.3,1]),wt(o,[-.9,.1,-.3])),this.curl(1,c<.6?.8:.1,.4),this.limb(0,Lt(l,wt(o,[-.02,-.05,.42])),f*(1-Te((c-.5)/.3)),wt(o,[-.2,.2,1]),wt(o,[0,-1,0]),wt(o,[.6,-.7,0])),c<.6&&(this.item=1)}else if(r.n==="heal"){let u=Ge(this.j(11),this.j(9),.35),d=this.t*5,m=Lt(u,wt(o,[.06,-.04,.3])),x=Lt(m,wt(o,[-.05+Math.cos(d)*.05,.02+Math.sin(d)*.06,.03+Math.sin(d)*.02]));this.limb(0,m,f,wt(o,[-.8,.2,.5]),wt(o,[-.1,.8,-.5]),wt(o,[.6,-.8,0])),this.limb(1,x,f,wt(o,[.8,.1,.5]),wt(o,[.1,-.9,-.2]),wt(o,[-.6,-.8,0])),this.curl(1,.75,.3),this.curl(0,.55,.3),this.item=1}else if(r.n==="pick"){let u=Math.sin(c*Math.PI),d=r.p||Lt(a,wt(o,[.1,-.8,.45]));this.limb(1,Ge(Lt(a,wt(o,[.05,-.4,.3])),d,.35+.5*u),u,wt(o,[0,-.6,.8]),wt(o,[.3,-.8,-.4]),wt(o,[-.7,-.3,-.2]))}else if(r.n==="punch"){let u=r.s?0:1,d=u?1:-1,m=c<.35?Te(c/.35):1-Te((c-.35)/.65),x=p=>Lt(p?a:l,wt(o,[p?.1:-.1,-.02,.27]));this.limb(1-u,x(1-u),f,wt(o,[0,.75,.6]),wt(o,[u?-.8:.8,0,-.3]),wt(o,[u?.5:-.5,-.9,0])),this.limb(u,Ge(x(u),Lt(u?a:l,wt(de(o,On(-t.pitch)),[d*.16,.04,.6])),m),f,wt(o,[d*.1,.1,1]),wt(o,[0,-1,0]),wt(o,[-d*.5,-.7,0])),this.curl(0,1.15,.5),this.curl(1,1.15,.5)}}fingers(){let t=this.W,e=this.p.off;for(let n=0;n<2;n++){let s=n?19:16,r=this.p.fing[n],o=[...this.w(s)];for(let a=0;a<5;a++){let l=Es[n].f+a*3,c=r[2+a],h=this.fc[n][a],f=a<4?[1.05*h,1.45*h,1*h]:[.45*h,.55*h,.75*h];if(!n&&this.gw>.01){let m=(Sc[this.p.k]||Sc.m).c,x=this.gw;for(let p=0;p<3;p++)f[p]+=(m[a*3+p]-f[p])*x}let u=0;if(n&&this.gr>.01){let m=ls[this.p.k]||ls.m,x=this.gr,p=this.tf;for(let g=0;g<3;g++){let y=a?m.c[a*3+g]:vi([.1,.16,.12][g],m.i[g],p);f[g]+=(y-f[g])*x}a||(u=m.s*x)}let d=u?de(o,Or(Ve(r[0]),u),Or(c,f[0])):de(o,Or(c,f[0]));this.J.set(Lt(this.j(s),wt(o,e[l])),l*3),this.set(l,d);for(let m=1;m<3;m++)this.J.set(Lt(this.j(l+m-1),wt(d,e[l+m])),(l+m)*3),d=de(d,Or(c,f[m])),this.set(l+m,d)}}}mats(){let t=this.W,e=this.J,n=this.p.heads,s=this.B;for(let r=0;r<52;r++){let o=t[r*4],a=t[r*4+1],l=t[r*4+2],c=t[r*4+3],h=n[r],f=r*12,u=1-2*(a*a+l*l),d=2*(o*a-l*c),m=2*(o*l+a*c),x=2*(o*a+l*c),p=1-2*(o*o+l*l),g=2*(a*l-o*c),y=2*(o*l-a*c),_=2*(a*l+o*c),M=1-2*(o*o+a*a);s[f]=u,s[f+1]=d,s[f+2]=m,s[f+3]=e[r*3]-(u*h[0]+d*h[1]+m*h[2]),s[f+4]=x,s[f+5]=p,s[f+6]=g,s[f+7]=e[r*3+1]-(x*h[0]+p*h[1]+g*h[2]),s[f+8]=y,s[f+9]=_,s[f+10]=M,s[f+11]=e[r*3+2]-(y*h[0]+_*h[1]+M*h[2])}}},d_=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],Ru=[0,11,21,14,15,16,17,18,19,1,2,3,5,6,7,4,8,20],Hr={};Ru.forEach((i,t)=>Hr[i]=t);var Tu=[[0,11],[11,20],[20,21],[11,14],[11,17],[14,17],[14,15],[15,16],[17,18],[18,19],[0,1],[0,5],[1,5],[1,2],[2,3],[5,6],[6,7],[3,4],[7,8],[1,11],[5,11],[0,14],[0,17],[20,14],[20,17],[1,17],[5,14],[21,14],[21,17]].map(([i,t])=>[Hr[i],Hr[t]]),p_=[[1,3,.52],[5,7,.52],[14,16,.3],[17,19,.3],[2,6,.16],[21,0,.55],[16,11,.16],[19,11,.16],[3,0,.4],[7,0,.4]].map(([i,t,e])=>[Hr[i],Hr[t],e]),Dp=[.11,.13,.1,.06,.045,.04,.06,.045,.04,.08,.06,.05,.08,.06,.05,.03,.03,.07],Tc=class{constructor(t,e,n,s){this.r=t;let r=Ru.length;this.x=Ru.map(a=>t.j(a)),this.head=0;let o=s||t.j(11);this.o=this.x.map((a,l)=>{let c=Math.exp(-ki(_e(a,o))*3.2);return[a[0]-(e[0]+n[0]*c)/60,a[1]-(e[1]+n[1]*c)/60,a[2]-(e[2]+n[2]*c)/60]}),this.L=Tu.map(([a,l])=>ki(_e(this.x[a],this.x[l]))),this.W0=Float32Array.from(t.W),this.J0=Float32Array.from(t.J),this.t=0,this.ac=0,this.still=0,t.gun.on=0,t.mag.on=0,this.B0=this.frames(a=>{let l=a*3;return[this.J0[l],this.J0[l+1],this.J0[l+2]]})}frames(t){let e={},n=_e(t(14),t(17)),s=_e(t(1),t(5)),r=(a,l,c)=>wu(_e(l,a),c),o=_e(t(11),t(0));e[0]=r(t(0),t(11),s),e[11]=r(t(0),t(11),n),e[20]=r(t(11),t(20),n),e[21]=r(t(20),t(21),n);for(let[a,l,c]of[[14,15,16],[17,18,19],[1,2,3],[5,6,7]]){let h=_e(t(l),t(a)),f=_e(t(c),t(l)),u=kn(h,f),d=a<9?s:n;ki(u)<.004&&(u=kn(h,kn(d,h))),as(u,d)<0&&a<9&&(u=d),e[a]=wu(h,u),e[l]=wu(f,u)}return e[3]=r(t(3),t(4),s),e[7]=r(t(7),t(8),s),e}step(t,e){this.ac+=Math.min(t,.1);let n=0;for(;this.ac>=1/60&&n++<4;)this.ac-=1/60,this.sub(e);this.t+=t}sub(t){let e=this.x,n=this.o,s=e.length;if(this.still>40)return;let r=0;for(let a=0;a<s;a++){let l=e[a],c=n[a],h=.988,f=l[0]+cn((l[0]-c[0])*h,-.4,.4),u=l[1]+cn((l[1]-c[1])*h,-.6,.4)-9.8/3600*1.15,d=l[2]+cn((l[2]-c[2])*h,-.4,.4);n[a]=l,e[a]=[f,u,d]}let o=Math.max(0,1-this.t*2.2);for(let a=0;a<7;a++){for(let l=0;l<Tu.length;l++){let[c,h]=Tu[l],f=e[c],u=e[h],d=u[0]-f[0],m=u[1]-f[1],x=u[2]-f[2],p=Math.hypot(d,m,x)||1e-4,g=(p-this.L[l])/p*.5;f[0]+=d*g,f[1]+=m*g,f[2]+=x*g,u[0]-=d*g,u[1]-=m*g,u[2]-=x*g}for(let[l,c,h]of p_){let f=e[l],u=e[c],d=u[0]-f[0],m=u[1]-f[1],x=u[2]-f[2],p=Math.hypot(d,m,x)||1e-4;if(p<h){let g=(p-h)/p*.5;f[0]+=d*g,f[1]+=m*g,f[2]+=x*g,u[0]-=d*g,u[1]-=m*g,u[2]-=x*g}}for(let[l,c,h,f]of[[9,10,11,1],[12,13,14,-1]]){let u=e[l],d=e[c],m=e[h],x=_e(e[9],e[12]),p=_e(e[1],e[0]),g=Ve(kn(x,p)),y=Ge(u,m,.5),_=as(_e(d,y),g);if(_<0){let M=-_*.5;e[c]=Lt(d,g,M),e[l]=Lt(u,g,-M*.5),e[h]=Lt(m,g,-M*.5)}}for(let l=0;l<s;l++){let c=e[l],h=Dp[l],f=t.ground(c[0],c[2],c[1]+.4)+h;if(c[1]<f){let u=f-c[1];c[1]=f;let d=n[l],m=.42;d[0]+=(c[0]-d[0])*m,d[2]+=(c[2]-d[2])*m,d[1]<c[1]-.02&&(d[1]=c[1]-.02*.2)}}}if(t.pushOut)for(let a=0;a<s;a++)t.pushOut(e[a],Dp[a]);for(let a=0;a<s;a++)r+=Math.abs(e[a][0]-n[a][0])+Math.abs(e[a][1]-n[a][1])+Math.abs(e[a][2]-n[a][2]);this.still=r<.035?this.still+1:0}pose(){let t=this.r,e=this.x,n=h=>e[Hr[h]],s=this.frames(n),r=h=>de(s[h],Up(this.B0[h])),o=this.W0,a=(h,f)=>t.set(h,de(f,o.subarray(h*4,h*4+4))),l=r(0),c=r(11);a(0,l),a(9,Bi(l,c,.3)),a(10,Bi(l,c,.65)),a(11,c),a(12,c),a(13,c),a(20,r(20)),a(21,r(21));for(let h of[14,15,17,18,1,2,5,6])a(h,r(h));a(16,r(15)),a(19,r(18)),a(3,r(3)),a(4,r(3)),a(7,r(7)),a(8,r(7)),t.J.set(n(0),0);for(let h=1;h<22;h++)t.setJ(h,Ec[h]);t.curl(0,.35,.1),t.curl(1,.35,.1),t.fingers(),t.mats()}};var ku={};wm(ku,{Crowd:()=>Zo,DynShadow:()=>Jo,Fx:()=>$o,Props:()=>Wr,Q:()=>Yo,U:()=>We,V:()=>Ze,bakeSun:()=>Uu,buildMat:()=>Iu,cl:()=>hn,cluster:()=>Hp,depthInst:()=>Cc,depthLeaf:()=>Lu,depthStat:()=>Du,groundMat:()=>Pu,leafMat:()=>Ac,makeSea:()=>Ou,makeSky:()=>zu,makeZone:()=>Bu,mixn:()=>m_,propMat:()=>Rc,rockMat:()=>Nu,setQ:()=>Cu,setTime:()=>Fu});var Ze=(i=0,t=0,e=0)=>new q(i,t,e),hn=(i,t,e)=>i<t?t:i>e?e:i,m_=(i,t,e)=>i+(t-i)*e,g_=(()=>{let i=new Uint8Array(65536),t=1;for(let n=0;n<65536;n++)t=t*16807%2147483647,i[n]=t/2147483647*256;let e=new pi(i,256,256,Nr);return e.wrapS=e.wrapT=_s,e.minFilter=e.magFilter=De,e.needsUpdate=!0,e})(),Ne=i=>({value:i}),We={uNs:Ne(g_),uRes:Ne(new Kt(1,1)),uTime:Ne(0),uCam:Ne(Ze()),uSunD:Ne(Ze(.5,.6,.4).normalize()),uSun:Ne(Ze(3,2.6,2)),uSky:Ne(Ze(.5,.6,.8)),uGnd:Ne(Ze(.3,.27,.22)),uZen:Ne(Ze(.1,.25,.6)),uHor:Ne(Ze(.7,.72,.74)),uGlow:Ne(Ze(.5,.4,.2)),uFogD:Ne(.0021),uExp:Ne(.6),uSH:Ne(null),uHM:Ne(null),uMap:Ne(null),uTex:Ne(null),uLf:Ne(null),uDS:Ne(null),uDM:Ne(new re),uDK:Ne(0),uPl:Ne(new Me),uZn:Ne(new Me(0,0,9999,0)),uFl:Ne(new Me),uFi:Ne(0)},Yo=1,Cu=i=>{Yo=i},zp=i=>`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
#define QQ ${i}
uniform vec2 uRes; uniform float uTime,uFogD,uExp,uDK,uFi; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow; uniform vec4 uPl,uZn,uFl; uniform sampler2D uSH,uHM,uMap,uNs; uniform sampler2DShadow uDS; uniform mat4 uDM;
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
// قريب: خريطة ظل دقيقة. بعيد: الظل المحسوب مسبقاً
float shad(vec3 P,vec3 N){
#if QQ>0
 float e=dynE(P);float a=e<1.?dynS(P,N):1.;return e<=0.?a:mix(a,sunV(P,N),e);
#else
 return min(sunV(P,N),dynS(P,N));
#endif
}
vec3 light(vec3 N,vec3 P,float ao,float sv){vec3 l=mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*(max(dot(N,uSunD),0.)*sv);if(uFl.w>0.){vec3 v=uFl.xyz-P;float d=length(v);l+=vec3(1.6,1.,.5)*uFl.w*max(dot(N,v/d),.15)*4./(1.+d*d*.6);}return l;}
vec3 env(vec3 r){vec3 s=skyb(vec3(r.x,max(r.y,0.),r.z));return mix(mix(uGnd,uSky,.35)*.5,s,smoothstep(-.12,.08,r.y));}
`,x_="vec3 tone(vec3 c){c*=uExp*1.08;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.02);c=mix(c,c*c*(3.-2.*c),.22);c*=mix(vec3(.95,.995,1.05),vec3(1.03,1.,.95),smoothstep(.10,.72,l));vec2 q=gl_FragCoord.xy/uRes-.5;return clamp(c*(1.-dot(q,q)*.36),0.,1.);}",Hi=(i,t,e={})=>new dn({uniforms:{...We,...e.u||{}},vertexShader:zp(Yo)+i,fragmentShader:zp(Yo).replace("vec3 tone(vec3 c){return c;}",x_)+t,side:e.side===void 0?Li:e.side,transparent:!!e.tr,depthWrite:e.dw===void 0?!e.tr:e.dw,defines:e.d||{},blending:e.bl||ws,alphaToCoverage:!!e.a2c,polygonOffset:!!e.po,polygonOffsetFactor:e.po||0,polygonOffsetUnits:e.po||0}),Pu=()=>Hi("varying vec3 vP,vN; void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",`uniform sampler2DArray uTex; varying vec3 vP,vN; vec3 T(float l,vec2 u){vec3 q=texture(uTex,vec3(u,l)).rgb;return q*q;}
void main(){ vec3 N=normalize(vN),Vv=uCam-vP; float D=length(Vv); Vv/=D; vec4 m=texture(uMap,(vP.xz+600.)/1200.); vec2 p=vP.xz; float n1=vn2(p*.09),n2=vn2(p*.31),n3=vn2(p*.013+9.); float sl=1.-N.y;
 float rk=smoothstep(.16,.30,sl+(n2-.5)*.10+(n1-.5)*.06), sd=smoothstep(2.3,1.2,vP.y+(n1-.5)*.9), dt=clamp(m.g*1.5-.25+(n2-.5)*.7*step(.02,m.g),0.,1.), cb=smoothstep(.35,.65,m.b+(n2-.5)*.3); float bare=smoothstep(.60,.74,n1*.55+n2*.45); dt=max(dt,bare*.75);
 vec3 a=T(0.,p*.31); float far=smoothstep(12.,70.,D); a=mix(a,T(0.,p*.067+.3),.35+.45*far); vec3 dry=vec3(dot(a,vec3(.4,.5,.1)))*vec3(1.56,1.36,.86); a=mix(mix(vec3(dot(a,vec3(.33,.57,.10))),a,.66)*vec3(1.06,1.02,.84),dry,smoothstep(.30,.72,n3*.75+n1*.25)*.9); a*=.74+.52*n1;
 if(dt>.01){vec3 q=T(3.,p*.27);q=mix(q,T(3.,p*.06),.3+.4*far);a=mix(a,q*vec3(.90,.89,.88)*(.82+.3*n2),dt);} if(rk>.01){vec2 u=abs(N.x)>abs(N.z)?vec2(p.y,vP.y*1.3):vec2(p.x,vP.y*1.3);vec3 q=mix(T(2.,u*.16),T(2.,p*.12),smoothstep(.5,.85,N.y));a=mix(a,q*(.82+.4*n1),rk);} if(sd>.01){vec3 q=T(1.,p*.21);a=mix(a,q,sd);} if(cb>.01){vec3 q=T(10.,p*.62);q=mix(q,T(10.,p*.13),.25*far);a=mix(a,q*vec3(.86,.84,.82)*(.72+.45*n1),cb*(1.-rk));}
 float wt=smoothstep(.55,.02,vP.y-sin(uTime*.6+p.x*.05)*.10); a*=1.-.5*wt;
#if QQ>0
 if(D<26.){ vec3 dx=dFdx(vP),dy=dFdy(vP); float h=dot(a,vec3(.5)); float hx=dFdx(h),hy=dFdy(h); vec3 r1=cross(dy,N),r2=cross(N,dx); float dd=dot(dx,r1); vec3 gr=sign(dd)*(hx*r1+hy*r2)*(.07-.034*cb)*smoothstep(22.,5.,D); float gl=length(gr)/max(abs(dd),1e-9); N=normalize(abs(dd)*N-gr*min(1.,.55/max(gl,1e-4))); }
#endif
 float sv=shad(vP,vec3(0.,1.,0.)*.3); vec3 c=a*light(N,vP,m.r,sv); c+=a*uSun*sv*pow(max(dot(-Vv,uSunD),0.),4.)*.35*(1.-dt)*(1.-rk); c+=wt*skyb(reflect(-Vv,vec3(0.,1.,0.)))*(.05+.6*pow(1.-max(Vv.y,0.),4.));
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }`),Iu=()=>Hi("attribute vec4 na; attribute vec4 col; attribute vec4 lf; attribute vec2 auv; varying vec3 vP,vN,vC; varying vec2 vU; varying float vA; flat varying float vL,vI; void main(){vP=position;vN=na.xyz/127.;vC=col.rgb/255.;vC*=vC;vA=col.a/255.;vU=auv;vL=lf.x;vI=lf.y;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",`uniform sampler2DArray uTex; varying vec3 vP,vN,vC; varying vec2 vU; varying float vA; flat varying float vL,vI;
void main(){ vec3 N=normalize(vN),Vv=uCam-vP; float D=length(Vv); Vv/=D; vec3 t=texture(uTex,vec3(vU,vL)).rgb; vec3 a=t*t*vC; float in_=vI;
 if(in_<.5){ float g=vn2(vec2(vP.x+vP.z,vP.y*.35)*.9)*.6+vn2(vP.xz*.35+vP.y*.2)*.4; a*=.80+.36*g; }
#if QQ>0
 float gl=0.; if(D<22.&&vL!=14.){ vec3 dx=dFdx(vP),dy=dFdy(vP); float h=dot(t,vec3(.4)); float hx=dFdx(h),hy=dFdy(h); vec3 r1=cross(dy,N),r2=cross(N,dx); float dd=dot(dx,r1); N=normalize(abs(dd)*N-sign(dd)*(hx*r1+hy*r2)*(vL==4.||vL==10.?.030:.012)*smoothstep(22.,8.,D)); }
 float sv=in_>.5?dynS(vP,N)*(1.-dynE(vP)):shad(vP,N);
#else
 float sv=in_>.5?0.:shad(vP,N);
#endif
 float ao=vA*(in_>.5?.50:1.); vec3 c=a*light(N,vP,ao,sv); if(in_>.5) c+=a*vec3(.20,.17,.13)*vA*(1.2+N.y*.3);
 if(vL==9.||vL==14.){ vec3 r=reflect(-Vv,N); float f=.04+.4*pow(1.-max(dot(N,Vv),0.),4.); c+=env(r)*f*ao*.6+uSun*sv*pow(max(dot(r,uSunD),0.),40.)*.25; }
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }`),v_=`attribute vec4 na; attribute vec2 auv; attribute vec4 col; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying float vF;
void main(){ mat4 m=instanceMatrix; vec4 q=m*vec4(position,1.); vec3 o=vec3(m[3]); float w=na.w/127.; q.xyz+=w*vec3(sin(uTime*1.3+o.x+position.y*.6)*.13+sin(uTime*2.9+position.x*2.+o.z)*.045,sin(uTime*2.1+position.x+position.z)*.04,cos(uTime*1.1+o.z+position.y*.5)*.10);
#ifdef GRASS
 float d=distance(o.xz,uCam.xz); float k=smoothstep(uPl.w,uPl.w*.72,d); q.y=mix(o.y-.1,q.y,k); vec2 b=o.xz-uPl.xz; float bl=length(b); if(abs(o.y-uPl.y)<1.2) q.xz+=b/max(bl,.05)*position.y*smoothstep(.95,.15,bl)*.8; q.y-=position.y*smoothstep(.8,.1,bl)*.45*step(abs(o.y-uPl.y),1.2); q.y=mix(o.y-.1,q.y,smoothstep(.7,2.3,distance(vec3(o.x,o.y+.45,o.z),uCam)));
#endif
 vP=q.xyz; vN=normalize(mat3(m)*na.xyz); vU=auv; vC=vec4(col.rgb/127.*(.80+.4*h21(o.xz)),col.a/255.); vF=1.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,__=`uniform sampler2D uLf; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying float vF;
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
 float tr=pow(max(dot(-Vv,uSunD),0.),3.)*.9; vec3 l=mix(uGnd,uSky,N.y*.5+.5)*vC.a*1.05+uSun*sv*(nl*(.4+.6*vC.a)+tr*vec3(.9,1.,.4)*vC.a); gl_FragColor=vec4(tone(fog(a*l,vP)),1.); }`,Ac=i=>Hi(v_,__,{side:Ke,d:i?{GRASS:1}:{}}),Rc=()=>Hi("attribute vec4 na; attribute vec4 cc; attribute vec4 iT; varying vec3 vP,vN,vC,vO; flat varying int vM; varying vec4 vT; void main(){vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;vO=position*length(instanceMatrix[0].xyz);vN=normalize(mat3(instanceMatrix)*na.xyz);vC=cc.rgb/255.;vC*=vC;vM=int(cc.a+.5);vT=iT;gl_Position=projectionMatrix*viewMatrix*q;}",`varying vec3 vP,vN,vC,vO; flat varying int vM; varying vec4 vT;
void main(){ vec3 N=normalize(vN),Vv=normalize(uCam-vP); float in_=vT.y; float sv=in_>.5?dynS(vP,N)*.0:(uFi>.5?dynS(vP,N*.4)*vT.x:shad(vP,N*.5)); vec3 r=reflect(-Vv,N); float nv=max(dot(N,Vv),0.),f5=pow(1.-nv,5.),rs=max(dot(r,uSunD),0.); vec3 a=vC; float ao=vT.x*(in_>.5?.55:1.); vec3 l=light(N,vP,ao,sv)+vec3(.20,.17,.13)*in_; vec3 c;
 float g1=vn2(vO.zy*190.+vO.x*60.)*.5+vn2(vO.zy*vec2(700.,90.))*.5; 
 if(vM==0){ a*=.85+.35*g1; float w=smoothstep(.62,.9,vn2(vO.zy*46.)); a=mix(a,vec3(.20,.20,.21),w*.35); c=a*l*.55+env(r)*(.10+.5*f5)*ao*(.7+.5*g1)+uSun*sv*(pow(rs,60.)*.9+pow(rs,9.)*.06); }
 else if(vM==1||vM==3){ a*=.88+.24*g1; c=a*l+env(r)*(.025+.25*f5)*ao+uSun*sv*pow(rs,18.)*.10; }
 else if(vM==2){ float w=vn2(vec2(vO.z*22.+vn2(vO.zy*30.)*1.5,vO.y*260.+vO.x*120.)); a*=.62+.72*w; c=a*l+env(r)*(.03+.3*f5)*ao+uSun*sv*pow(rs,30.)*.22; }
 else if(vM==4){ if(length(uCam-vP)<.75) discard; c=vC*.25*l+env(r)*(.25+.6*f5); }
 else if(vM==5){ a*=.86+.28*vn2(vO.xy*420.)*vn2(vO.zy*420.)*2.; c=a*l+a*pow(1.-nv,3.)*l*.4+a*uSun*max(-dot(N,uSunD),0.)*.25*sv; }
 else { a*=.92+.14*g1; c=a*l+env(r)*(.035+.35*f5)*ao+uSun*sv*pow(rs,40.)*.3; }
 if(vT.w>0.) c+=vec3(1.,.82,.4)*pow(1.-nv,2.)*vT.w*(.6+.3*sin(uTime*4.)); gl_FragColor=vec4(tone(fog(c,vP)),1.); }`,{side:Ke}),Cc=()=>new dn({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Ke}),Lu=()=>new dn({uniforms:{uLf:We.uLf},vertexShader:"attribute vec2 auv;varying vec2 v;void main(){v=auv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uLf;varying vec2 v;void main(){if(texture2D(uLf,v).a<.4)discard;gl_FragColor=vec4(1.);}",side:Ke}),Du=()=>new dn({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Ke}),Nu=()=>Hi("attribute vec3 iR; varying vec3 vP,vN; varying float vK; void main(){vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;vN=normalize(mat3(instanceMatrix)*normal);vK=position.y;gl_Position=projectionMatrix*viewMatrix*q;}",`uniform sampler2DArray uTex; varying vec3 vP,vN; varying float vK;
void main(){ vec3 N=normalize(vN),Vv=normalize(uCam-vP); vec3 w=pow(abs(N),vec3(3.)); w/=w.x+w.y+w.z; vec3 a=texture(uTex,vec3(vP.zy*.33,2.)).rgb*w.x+texture(uTex,vec3(vP.xz*.33,2.)).rgb*w.y+texture(uTex,vec3(vP.xy*.33,2.)).rgb*w.z; a*=a; a*=vec3(1.04,1.,.93)*(.8+.4*vn2(vP.xz*.8+vP.y)); float ms=smoothstep(.55,.9,N.y+vn2(vP.xz*1.7)*.4-.25); a=mix(a,vec3(.14,.15,.06),ms*.45); float ao=smoothstep(-.1,.5,vK)*.45+.55; float sv=shad(vP,N*1.2); gl_FragColor=vec4(tone(fog(a*light(N,vP,ao,sv),vP)),1.); }`),kp=`precision highp sampler2D; uniform sampler2D uB; attribute float row; attribute float part; attribute vec4 bj; attribute vec4 bw;
vec4 BB(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(vec3 q,out vec3 wp,out vec3 wn){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<=0.)continue; int j=int(bj[i]+.5)*3; a+=BB(j)*w; b+=BB(j+1)*w; c+=BB(j+2)*w;} vec4 p=vec4(q,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal)); }
`,y_=(i,t)=>Hi(kp+"varying vec2 vU; varying vec3 vP,vN,vR; flat varying int vPt; flat varying vec4 vHc,vPr,vTi,vGe; void main(){ vec3 q=position*2.0479375; vec3 p,n; skin(q,p,n); vP=p; vN=n; vU=uv; vR=q; vPt=int(part+.5); vHc=BB(156); vPr=BB(157); vTi=BB(158); vGe=BB(159); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float tr=step(8.5,bj.x)*step(bj.x,13.5)+step(bj.x,1.5)+step(4.5,bj.x)*step(bj.x,5.5); float bi=part<.5?0.:part<1.5?.012+.022*tr:part<2.5?.008:part<3.5?.012:part>7.5?.046:part>5.5&&part<6.5?.006+.038*clamp((1.47-q.y)*10.,0.,1.):0.; if(bi>0.&&v.z<-.4){ vec4 w=projectionMatrix*vec4(v.xyz*(1.-bi/length(v.xyz)),1.); gl_Position.z=w.z/w.w*gl_Position.w; } }",`uniform sampler2D uT; varying vec2 vU; varying vec3 vP,vN,vR; flat varying int vPt; flat varying vec4 vHc,vPr,vTi,vGe;
void main(){ float cov=1.; vec3 a; vec3 N=normalize(vN),V=normalize(uCam-vP); if(vPr.y>.5&&length(uCam-vP)<vPr.z) discard;
 if(vPt==8){ int k=int(vU.x*100.+.5); vec3 b=vGe.rgb; a=k==50?b:k==42?b*.80:k==62?b*1.18:b*.36+vec3(.007,.006,.005); float g=vn2(vR.xy*520.)*.5+vn2(vR.zy*520.)*.5; a*=.80+.4*g; if(k!=22){ float cm=vn2(vR.xy*13.+vR.z*7.); a*=cm>.6?.74:cm<.36?1.16:1.; } a*=vU.y; }
 else { vec4 t=texture(uT,vU); if(vPt==6||vPt==5){ if(vPt==6&&vGe.w>.5&&vR.y>vHc.w) discard; float w=max(fwidth(t.a),.02); cov=vPt==5?clamp(t.a*1.15-.12,0.,1.):clamp((t.a-.40)/w+.5,0.,1.); if(cov<.05) discard; } a=t.rgb*t.rgb; if(vPt==6){ a=vHc.rgb*(.25+1.5*t.r*t.r); } if(vPt==1) a=mix(a,dot(a,vec3(.33))*vTi.rgb*2.6,vTi.w); }
 if(vPt!=0&&dot(N,V)<(vPt==6?0.:-.15)) N=-N; 
#if QQ>0
 if(vPt==1||vPt==2||vPt==8){ float h=vn2(vR.xy*240.+vR.z*170.)*.6+vn2(vR.zy*90.)*.4; vec3 dx=dFdx(vP),dy=dFdy(vP); float hx=dFdx(h),hy=dFdy(h); vec3 r1=cross(dy,N),r2=cross(N,dx); float dd=dot(dx,r1); N=normalize(abs(dd)*N-sign(dd)*(hx*r1+hy*r2)*.0011); }
#endif
 float in_=vPr.w; float sv=in_>.5?dynS(vP,N)*.0:shad(vP,N*.4); float nl=dot(N,uSunD),nv=max(dot(N,V),0.); vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.); vec3 c; float ao=vPr.x*mix(.70,1.,smoothstep(-.6,.6,N.y+.35))*(in_>.5?.6:1.); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao+vec3(.22,.18,.14)*in_; if(uFl.w>0.){vec3 v=uFl.xyz-vP;float d=length(v);amb+=vec3(1.6,1.,.5)*uFl.w*max(dot(N,v/d),.1)*2./(1.+d*d*1.2);}
 if(vPt==0){ vec3 wr=clamp((vec3(nl)+vec3(.36,.22,.16))/vec3(1.36,1.22,1.16),0.,1.); wr*=wr*.35+.65; c=a*(amb*1.12+uSun*wr*sv); float f=pow(1.-nv,4.); c+=uSun*sv*(pow(nh,28.)*.085+pow(nh,90.)*.05)*step(0.,nl)+uSky*ao*f*.10; c+=uSun*sv*pow(1.-nv,3.)*pow(max(dot(-V,uSunD),0.),1.5)*vec3(1.,.55,.4)*.6; }
 else if(vPt==6){ c=a*(amb+uSun*sv*(max(nl,0.)*.8+.2)); vec3 T=normalize(cross(N,normalize(vec3(N.z,.12,-N.x)))); float th=dot(T,H); c+=(uSun*sv*.30+amb*.10)*pow(sqrt(max(0.,1.-th*th)),70.)*(vHc.rgb*1.4+.12)*.6; }
 else if(vPt==4){ c=a*(amb*1.05+uSun*max(nl*.6+.3,0.)*sv)*.95; vec3 r=reflect(-V,N); c+=(uSun*sv+vec3(.8))*pow(max(dot(r,normalize(vec3(.3,.75,.3)+V*.6)),0.),90.)*.35; }
 else if(vPt==5){ c=(a*.4+vHc.rgb*.55)*(amb+uSun*max(nl,0.)*sv); }
 else { c=a*(amb+uSun*max(nl,0.)*sv); float f=pow(1.-nv,3.); c+=a*f*(amb*.9+uSun*sv*.12); c+=uSun*sv*pow(1.-nv,2.6)*max(dot(-V,uSunD)*.7+.3,0.)*(.04+a*.8)*.6; if(vPt==3) c+=uSun*sv*pow(nh,40.)*.2+uSky*f*.12*ao; if(vPt==8) c+=uSun*sv*pow(nh,26.)*.05+uSky*pow(1.-nv,4.)*.10*ao; }
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }`,{u:{uB:{value:i},uT:{value:t}},side:Ke,a2c:1}),Zo=class{constructor(t,e,n=48){this.max=n,this.scene=t,this.dyn=e,this.data=new Float32Array(160*n*4);let s=this.tex=new pi(this.data,160,n,Mn,mn);s.minFilter=s.magFilter=Re,s.needsUpdate=!0,this.B={},this.hi=0,this.mid=16,this.low=48,this.bin={},this.tx={},this.dmat=new dn({uniforms:{uB:{value:s}},vertexShader:"precision highp float;"+kp+"void main(){vec3 p,n;skin(position*2.0479375,p,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Ke}),this.n=0}async load(t,e,n){await Promise.all([...e.map(async s=>{let[r,o]=await Promise.all([fetch(t+"ch/"+s+".bin"+n).then(a=>a.arrayBuffer()),new Promise((a,l)=>new Io().load(t+"ch/"+s+".webp"+n,c=>{c.flipY=!1,c.colorSpace=xi,c.anisotropy=4,c.premultiplyAlpha=!1,a(c)},void 0,l))]);this.bin[s]=r,this.tx[s]=o}),...["m","f"].map(async s=>{this.bin["g_"+s]=await fetch(t+"ch/g_"+s+".bin"+n).then(r=>r.arrayBuffer())})])}mesh(t,e){return t[1]==="_"?qo[t[2]][e]:Jn[t].mesh[e]}geo(t,e){let[n,s,r,o]=this.mesh(t,e),a=this.bin[t],l=ns,c=new ln(new Int16Array(a,n,s*12),12),h=new ln(new Uint8Array(a,n,s*24),24),f=new ln(new Int8Array(a,n,s*24),24),u=new ln(new Uint16Array(a,n,s*12),12),d=new ni;d.setAttribute("position",new l(c,3,0,!0)),d.setAttribute("part",new l(h,1,6)),d.setAttribute("normal",new l(f,3,8,!0)),d.setAttribute("uv",new l(u,2,6,!0)),d.setAttribute("bj",new l(h,4,16)),d.setAttribute("bw",new l(h,4,20,!0)),d.setIndex(new Le(new Uint16Array(a,r,o),1));let m=new Xn(new Float32Array(this.max),1);return m.setUsage(os),d.setAttribute("row",m),d.instanceCount=0,{g:d,row:m}}batch(t,e,n){let s=(n?"s":"")+t+e,r=this.B[s];if(r)return r;let{g:o,row:a}=this.geo(t,e);this.gm||(this.gm={});let l=new Be(o,n?this.dmat:this.gm[t]||(this.gm[t]=y_(this.tex,this.tx[t]||Object.values(this.tx)[0])));return l.frustumCulled=!1,l.renderOrder=1,(n?this.dyn:this.scene).add(l),this.B[s]={g:o,row:a,m:l,n:0}}begin(){this.n=0;for(let t in this.B)this.B[t].n=0}put(t,e,n,s){if(this.n>=this.max)return;let r=this.n++,o=r*160*4,a=this.data,l=t.rig;if(a.set(l.B,o),t.fp)for(let g of[20,21]){let y=l.J,_=o+g*12;a.fill(0,_,_+12),a[_+3]=y[33],a[_+7]=y[34]-.1,a[_+11]=y[35]}let c=o+624,h=Jn[t.tag].heads[21][1];a[c]=t.hair[0],a[c+1]=t.hair[1],a[c+2]=t.hair[2],a[c+3]=h+(t.long?.035:-.2),a[c+4]=t.ao||1,a[c+5]=t.fade?1:0,a[c+6]=t.fade||0,a[c+7]=t.in||0,a.set(t.tint||Op,c+8),a.set(Op,c+12),a[c+15]=t.g&&t.g.h?1:0;let f=l.J,u=Math.hypot(f[0]-e.x,f[1]-e.y,f[2]-e.z)*(t.zoom||1),d=Jn[t.tag].mesh,m=t.top&&d.hi&&this.hi?"hi":u<this.mid?"mh":u<this.low?"mid":"low",x=Math.hypot(f[0]-n.x,f[2]-n.z)<s;if(!t.noBody){let g=this.batch(t.tag,m);g.row.array[g.n++]=r}if(x){let g=this.batch(t.tag,u<9?"mid":"low",1);g.row.array[g.n++]=r}let p=t.g;if(p){let g="g_"+Jn[t.tag].k;for(let[y,_,M]of[[p.v,"vest",p.vc],[p.h&&!t.fp,"helm",p.hc],[p.p,p.p>1?"pack2":"pack1",p.pc]])if(y&&!(t.fp&&_[0]==="p")){if(this.n>=this.max)return;let b=this.n++,w=b*160*4;a.copyWithin(w,o,o+640),a[w+636]=M[0],a[w+637]=M[1],a[w+638]=M[2];let v=Jn[t.tag].heads,S=Jn[Jn[t.tag].k==="m"?"h":"l"].heads,E=_[0]==="p"?.032:0;for(let C of M_){let L=v[C][0]-S[C][0],P=v[C][1]-S[C][1],D=v[C][2]-S[C][2]+E;for(let U=0;U<3;U++){let z=w+C*12+U*4;a[z+3]+=a[z]*L+a[z+1]*P+a[z+2]*D}}let T=this.batch(g,_);if(T.row.array[T.n++]=b,x&&Yo>0){let C=this.batch(g,_,1);C.row.array[C.n++]=b}}}}end(t){for(let r in this.B){let o=this.B[r];o.g.instanceCount=o.n,o.m.visible=o.n>0,o.n&&(o.row.clearUpdateRanges(),o.row.addUpdateRange(0,o.n),o.row.needsUpdate=!0)}if(!this.n)return;let e=this.tex,n=t.properties.get(e).__webglTexture;if(!n){e.needsUpdate=!0;return}let s=t.getContext();t.state.bindTexture(s.TEXTURE_2D,n),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texSubImage2D(s.TEXTURE_2D,0,0,0,160,this.n,s.RGBA,s.FLOAT,this.data,0)}},Op=[0,0,0,0],M_=[0,9,10,11,21],Vr=(i,t)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0};function Hp(i,t,e,n,s){let r=1<<Math.ceil(Math.log2(t*2+2)),o=new Int32Array(r).fill(-1),a=new Int32Array(t*4),l=new Int32Array(t).fill(-1),c=[],h=f=>{if(l[f]>=0)return l[f];let u=Math.round(e(f,0)/s),d=Math.round(e(f,1)/s),m=Math.round(e(f,2)/s),x=n(f),p=(Math.imul(u,73856093)^Math.imul(d,19349663)^Math.imul(m,83492791)^Math.imul(x,-1640531535))&r-1;for(;;){let g=o[p];if(g<0)return o[p]=f,a[f*4]=u,a[f*4+1]=d,a[f*4+2]=m,a[f*4+3]=x,l[f]=f;if(a[g*4]===u&&a[g*4+1]===d&&a[g*4+2]===m&&a[g*4+3]===x)return l[f]=g;p=p+1&r-1}};for(let f=0;f<i.length;f+=3){let u=h(i[f]),d=h(i[f+1]),m=h(i[f+2]);u!==d&&d!==m&&u!==m&&c.push(u,d,m)}return new Uint16Array(c)}var Wr=class{constructor(t,e,n,s){this.J=t.m,this.I=t.i,this.b=e,this.scene=n,this.dyn=s,this.B={},this.mat=Rc(),this.dm=Cc(),this.M=new re,this.S=new re,this.fo={x:0,z:0},this.span=20}cust(t,e,n,s,r){this.J[t]={buf:e,nv:n,ix:s,sc:r,4:r}}geo(t){let e=this.J[t];if(e&&e.buf){let y=ns,_=new ni,M=e.buf;return _.setAttribute("position",new y(new ln(new Int16Array(M),8),3,0)),_.setAttribute("na",new y(new ln(new Int8Array(M),16),4,8,!0)),_.setAttribute("cc",new y(new ln(new Uint8Array(M),16),4,12)),_.setIndex(new Le(new Uint16Array(e.ix),1)),_}let n=t.endsWith("~"),s=n?t.slice(0,-1):t,r=this.J[s],[o,a,l,c,h]=r,f=this.b,u=ns,d=new ln(new Int16Array(f,o,a*8),8),m=new ln(new Int8Array(f,o,a*16),16),x=new ln(new Uint8Array(f,o,a*16),16),p=new ni;p.setAttribute("position",new u(d,3,0)),p.setAttribute("na",new u(m,4,8,!0)),p.setAttribute("cc",new u(x,4,12));let g=new Uint16Array(f,l,c);if(n){let y=d.array,_=x.array;g=Hp(g,a,(M,b)=>y[M*8+b]*h,M=>_[M*16+15]*8+(_[M*16+12]>>5),.013)}return p.setIndex(new Le(g,1)),p}batch(t){let e=this.B[t];if(e)return e;let n=90,s=this.geo(t),r=new Ii(s,this.mat,n);r.frustumCulled=!1,r.renderOrder=1,r.instanceMatrix.setUsage(os);let o=new Xn(new Float32Array(n*4),4);o.setUsage(os),s.setAttribute("iT",o);let a=new Ii(s,this.dm,n);return a.frustumCulled=!1,a.instanceMatrix.setUsage(os),this.scene.add(r),this.dyn.add(a),this.B[t]={o:r,t:o,s:a,n:0,sn:0,max:n,sc:this.J[t.replace("~","")][4]}}begin(){for(let t in this.B)this.B[t].n=this.B[t].sn=0}put(t,e,n,s=1,r=T_,o=1){let a=this.batch(t);if(a.n>=a.max)return;let l=s*a.sc;this.M.compose(S_.set(e[0],e[1],e[2]),b_.set(n[0],n[1],n[2],n[3]),w_.set(l,l,l)),this.M.toArray(a.o.instanceMatrix.array,a.n*16),a.t.array.set(r,a.n*4),a.n++,o&&Math.hypot(e[0]-this.fo.x,e[2]-this.fo.z)<this.span&&(this.M.toArray(a.s.instanceMatrix.array,a.sn*16),a.sn++)}end(){for(let t in this.B){let e=this.B[t];e.o.count=e.n,e.o.visible=e.n>0,e.s.count=e.sn,e.s.visible=e.sn>0,e.n&&(Vr(e.o.instanceMatrix,e.n),Vr(e.t,e.n)),e.sn&&Vr(e.s.instanceMatrix,e.sn)}}},S_=Ze(),b_=new In,w_=Ze(),T_=[1,0,0,0],Bp={morning:[[3.3,2.62,1.8],[.5,.58,.76],[.34,.29,.21],[.1,.25,.56],[.84,.75,.63],[.95,.55,.25],.62,[-.62,.52,.58]],noon:[[3.05,2.85,2.5],[.64,.78,1],[.42,.39,.32],[.08,.24,.62],[.58,.73,.88],[.25,.22,.18],.47,[-.38,.86,.34]],evening:[[3.5,2.2,1.18],[.44,.46,.6],[.3,.23,.16],[.12,.24,.5],[.96,.72,.5],[1.35,.7,.28],.66,[.74,.4,.54]]};function Fu(i){let t=Bp[i]||Bp.morning;["uSun","uSky","uGnd","uZen","uHor","uGlow"].forEach((e,n)=>We[e].value.set(...t[n])),We.uExp.value=t[6],We.uSunD.value.set(...t[7]).normalize(),We.uSky.value.multiplyScalar(1.5),We.uGnd.value.multiplyScalar(1.5)}function Uu(i,t,e,n){let s=new an(e,e,{type:n?Zn:Ln,format:Mn,minFilter:De,magFilter:De,depthBuffer:!1}),r=new dn({uniforms:{uHM:{value:t},d:{value:We.uSunD.value}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 u;uniform sampler2D uHM;uniform vec3 d;void main(){float c=length(d.xz);vec2 s=d.xz/c;float k=d.y/c;float h=-50.;float t=1.5;for(int i=0;i<70;i++){float H=texture2D(uHM,u+s*t/1200.).g;h=max(h,H-t*k);t+=.8+t*.045;}gl_FragColor=vec4(h,0.,0.,1.);}",depthTest:!1,depthWrite:!1}),o=new Be(new is(2,2),r),a=new Pi,l=new $s;o.frustumCulled=!1,a.add(o),s.scissorTest=!0;let c=16;for(let h=0;h<c;h++)s.scissor.set(0,h*e/c,e,e/c),i.setRenderTarget(s),i.render(a,l);i.setRenderTarget(null),We.uSH.value&&We.uSH.value.dispose&&We.uSH.value.dispose(),We.uSH.value=s.texture,o.geometry.dispose(),r.dispose()}var Jo=class{constructor(t,e,n){this.r=t,this.span=n;let s=new gi(e,e,Yn);s.compareFunction=Ho,s.minFilter=s.magFilter=De,this.rt=new an(e,e,{depthTexture:s,depthBuffer:!0,minFilter:Re,magFilter:Re}),this.size=e,this.scene=new Pi,this.cam=new bs(-n,n,n,-n,1,200),We.uDS.value=s}render(t){let e=this.cam,n=We.uSunD.value;e.position.copy(t).addScaledVector(n,90),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld();let s=2*this.span/this.size,r=e.matrixWorldInverse,o=Ze().applyMatrix4(r),a=o.x-Math.round(o.x/s)*s,l=o.y-Math.round(o.y/s)*s;e.left=-this.span+a,e.right=this.span+a,e.top=this.span+l,e.bottom=-this.span+l,e.updateProjectionMatrix(),We.uDM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(r);let c=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.r.clear(!0,!0,!1),this.r.render(this.scene,e),this.r.setRenderTarget(c),We.uDK.value=1}};function zu(i){let t=Hi("varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",`varying vec3 d; float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=vn2(p)*w;p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
 void main(){ vec3 v=normalize(d); vec3 c=skyb(v); float s=max(dot(v,uSunD),0.); c+=uSun*(smoothstep(.9994,.9998,s)*12.+pow(s,900.)*1.3); if(v.y>.012){ vec2 p=v.xz/(v.y+.10)*1.05+uTime*.003; float n=fb(p); float k=smoothstep(.48,.80,n)*smoothstep(.012,.2,v.y); float n2=fb(p+uSunD.xz*.14); vec3 cc=mix(uSky*.85+uHor*.35,uSun*.42+uSky*.6+uGlow*.5,clamp(.5+(n-n2)*3.5,0.,1.)); c=mix(c,cc,k*.86); } gl_FragColor=vec4(tone(c),1.); }`,{side:pn,dw:!1}),e=new Be(new Co(1,24,14),t);return e.frustumCulled=!1,e.renderOrder=4,i.add(e),e}function Ou(i){let t=[0,6,12,20,32,50,80,130,220,380,700,1400,3e3],e=40,n=[],s=[];for(let l of t)for(let c=0;c<e;c++){let h=c/e*6.28319;n.push(Math.cos(h)*l,0,Math.sin(h)*l)}for(let l=0;l<t.length-1;l++)for(let c=0;c<e;c++){let h=l*e+c,f=l*e+(c+1)%e;s.push(h,f,h+e,f,f+e,h+e)}let r=new fn;r.setAttribute("position",new we(n,3)),r.setIndex(s);let o=Hi("varying vec3 vP;void main(){vec3 p=position+vec3(uCam.x,0.,uCam.z);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",`varying vec3 vP; vec3 wn(vec2 p){float t=uTime;vec2 a=p*.55+vec2(t*.55,t*.32),b=p*1.35-vec2(t*.62,-t*.5);float e=.14;vec2 g=vec2(vn2(a+vec2(e,0.))-vn2(a-vec2(e,0.)),vn2(a+vec2(0.,e))-vn2(a-vec2(0.,e)))*.6+vec2(vn2(b+vec2(e,0.))-vn2(b-vec2(e,0.)),vn2(b+vec2(0.,e))-vn2(b-vec2(0.,e)))*.4;return vec3(-g.x,1.,-g.y);}
 void main(){ vec3 Vv=uCam-vP; float D=length(Vv); Vv/=D; vec3 N=wn(vP.xz); N.xz*=mix(1.,.25,smoothstep(20.,300.,D)); N=normalize(N); vec2 u=(vP.xz+600.)/1200.; float gd=-14.; if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.) gd=texture(uHM,u).r; float dep=max(-gd,0.); float fr=.02+.98*pow(1.-max(dot(N,Vv),0.),5.); vec3 r=reflect(-Vv,N); r.y=abs(r.y); vec3 dl=uSky*.6+uSun*.22*uSunD.y; vec3 w=mix(vec3(.05,.34,.36),vec3(.006,.07,.11),1.-exp(-dep*.25))*dl*1.3; vec3 c=w*(1.-fr)+skyb(r)*fr+uSun*pow(max(dot(r,uSunD),0.),240.)*2.4; float n=vn2(vP.xz*1.7+uTime*.25)*.6+vn2(vP.xz*4.3-uTime*.3)*.4; float ln=sin(dep*5.2-uTime*1.15+n*3.2)*.5+.5; float fo=smoothstep(1.25,.0,dep)*smoothstep(.45,.85,ln*.7+n*.55); fo=clamp(fo,0.,1.)*smoothstep(0.,.05,dep); c=mix(c,(uSky+uSun*.42)*.8,fo*.85); float al=clamp(max((1.-exp(-dep*.75))*.95+fr*.5,fo*.9),0.,1.); gl_FragColor=vec4(tone(fog(c,vP)),al); }`,{tr:1}),a=new Be(r,o);return a.frustumCulled=!1,a.renderOrder=5,i.add(a),a}function Bu(i){let t=new Ao(1,1,1,96,1,!0),e=Hi("uniform vec4 uZ;varying vec3 vP;varying vec2 v;void main(){v=uv;vP=vec3(position.x*uZ.z+uZ.x,position.y*260.+100.,position.z*uZ.z+uZ.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}","varying vec3 vP;varying vec2 v; void main(){ float D=length(uCam-vP); float a=atan(vP.x-uZn.x,vP.z-uZn.y)*uZn.z; float n=vn2(vec2(a*.10,vP.y*.06-uTime*.35)); float l=smoothstep(.02,.0,abs(fract(a*.05)-.5))*.35; float al=(.16+.20*n+l*.25)*smoothstep(1.5,9.,D)*smoothstep(230.,20.,vP.y); al+=smoothstep(3.,0.,abs(vP.y-texture(uHM,(vP.xz+600.)/1200.).r))*.35; gl_FragColor=vec4(mix(vec3(.16,.42,.95),vec3(.5,.8,1.),n*.6),clamp(al,0.,.75)); }",{tr:1,side:Ke,u:{uZ:We.uZn}}),n=new Be(t,e);return n.frustumCulled=!1,n.renderOrder=7,i.add(n),n}var $o=class{constructor(t,e=420){this.max=e,this.p=[];let n=new ni;n.setAttribute("position",new we([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.a=new Xn(new Float32Array(e*4),4),this.b=new Xn(new Float32Array(e*4),4),this.c=new Xn(new Float32Array(e*4),4),[this.a,this.b,this.c].forEach(o=>o.setUsage(os)),n.setAttribute("A",this.a),n.setAttribute("C",this.b),n.setAttribute("E",this.c),n.instanceCount=0,this.g=n;let s=Hi("attribute vec4 A,C,E; varying vec2 v; varying vec4 vC; varying float vK,vS; varying vec3 vP; void main(){ v=position.xy; vC=C; vK=E.w; vS=fract(E.x*7.3+E.y); vec3 p; if(E.w>2.5){ vec3 d=E.xyz; vec3 m_=A.xyz+d*(position.y*.5+.5); vec3 s=normalize(cross(d,uCam-m_)); p=m_+s*position.x*A.w; } else { float r=E.x; vec2 q=mat2(cos(r),-sin(r),sin(r),cos(r))*position.xy*A.w; vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); p=A.xyz+rt*q.x+u*q.y; } vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }","varying vec2 v; varying vec4 vC; varying float vK,vS; varying vec3 vP; void main(){ float r=length(v); float a; vec3 c=vC.rgb; if(vK>2.5){ a=(1.-abs(v.x))*smoothstep(-1.,1.,v.y); gl_FragColor=vec4(c,a*vC.a); return; } if(vK<.5){ float n=vn2(v*1.6+vS*40.)*.6+vn2(v*3.7+vS*90.)*.4; a=smoothstep(1.,.1,r+(n-.5)*.9); c*=uSky*.55+uSun*.30*(.6+.6*n); c=tone(fog(c,vP)); gl_FragColor=vec4(c,a*vC.a); return; } if(vK<1.5){ a=pow(max(0.,1.-r),2.); float s=pow(max(0.,1.-abs(v.x*v.y)*14.),3.)*max(0.,1.-r); gl_FragColor=vec4(c*(a*1.6+s*.8),a+s*.6)*vC.a; return; } a=smoothstep(1.,.6,r+(vn2(v*3.+vS*50.)-.5)*.8); gl_FragColor=vec4(tone(c*(uSky*.6+uSun*.35)),a*vC.a); }",{tr:1}),r=new Be(n,s);r.frustumCulled=!1,r.renderOrder=9,t.add(r),this.o=r}add(t,e,n,s,r,o,a,l,c,h,f,u,d=0,m=0){this.p.length>=this.max&&this.p.shift(),this.p.push({k:t,x:e,y:n,z:s,vx:r,vy:o,vz:a,s0:l,s1:c,life:h,t:0,c:f,al:u,grav:d,drag:m,r:Math.random()*6.28,rv:(Math.random()-.5)*1.2})}trail(t,e,n,s,r,o){this.p.length>=this.max&&this.p.shift(),this.p.push({k:3,x:t[0],y:t[1],z:t[2],d:e,s0:n,s1:n,life:s,t:0,c:r,al:o,vx:0,vy:0,vz:0,grav:0,drag:0})}step(t,e){let n=this.p,s=0;for(let r of n){if(r.life<=.03){if(r.t)continue;r.t=1e-4,n[s++]=r;continue}if(r.t+=t,r.t>=r.life)continue;let o=Math.exp(-r.drag*t);r.vx*=o,r.vy=r.vy*o-r.grav*t,r.vz*=o,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,n[s++]=r}n.length=s,n.sort((r,o)=>(o.x-e.x)**2+(o.z-e.z)**2-((r.x-e.x)**2+(r.z-e.z)**2));for(let r=0;r<s;r++){let o=n[r],a=o.t/o.life,l=o.s0+(o.s1-o.s0)*Math.sqrt(a);this.a.array.set([o.x,o.y,o.z,l],r*4),this.b.array.set([o.c[0],o.c[1],o.c[2],o.al*(o.k===0?Math.min(1,a*8)*(1-a):1-a*a)],r*4),this.c.array.set(o.k===3?[o.d[0],o.d[1],o.d[2],3]:[o.r+o.rv*o.t,0,0,o.k],r*4)}this.g.instanceCount=s,this.o.visible=s>0,s&&(Vr(this.a,s),Vr(this.b,s),Vr(this.c,s))}};var Gp=(i,t)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0},A_=[3.2,4,5,3.6,2.5,3,3.5,2.4,1.5,2.2,2,1,2.2,3,1.4,2.4],Pc=class{constructor(t,e,n,s){this.W=t,this.scene=e,this.dyn=n,this.fr=new mi,this.mm=new re,this.maps(),this.ground(),this.blocks(),this.plants(s),this.q=s}maps(){let t=this.W,e=1024,n=new Float32Array(e*e*2),s=1200/e,r=new Float32Array(e*e),o=new Float32Array(e*e);for(let x=0;x<e;x++)for(let p=0;p<e;p++){let g=t.terr((p+.5)*s-600,(x+.5)*s-600);o[x*e+p]=g,r[x*e+p]=g}let a=(x,p,g,y,_,M)=>{let b=Math.hypot(Math.max(Math.abs(p),Math.abs(y)),Math.max(Math.abs(g),Math.abs(_))),w=Math.max(0,Math.floor((x.x-b+600)/s)),v=Math.min(e-1,Math.ceil((x.x+b+600)/s)),S=Math.max(0,Math.floor((x.z-b+600)/s)),E=Math.min(e-1,Math.ceil((x.z+b+600)/s));for(let T=S;T<=E;T++)for(let C=w;C<=v;C++){let L=(C+.5)*s-600-x.x,P=(T+.5)*s-600-x.z,D=L*x.c-P*x.s,U=L*x.s+P*x.c;if(D>p-.35&&D<y+.35&&U>g-.35&&U<_+.35){let z=T*e+C;M>r[z]&&(r[z]=M)}}};for(let x of t.blocks)for(let p=0;p<x.B.length;p+=6){let g=x.B;if(g[p+4]<.7)continue;let y=g[p+3]-g[p],_=g[p+5]-g[p+2];Math.max(y,_)<.8||a(x,g[p],g[p+2],g[p+3],g[p+5],x.y+g[p+4])}let l=[[2,3.6],[.8,8],[2.9,8.6],[.9,1.3],[1.7,6.4]],c=new Uint8Array(e*e);for(let x of t.trees){let[p,g]=l[x.k],y=p*x.s,_=Math.floor((x.x-y+600)/s),M=Math.ceil((x.x+y+600)/s),b=Math.floor((x.z-y+600)/s),w=Math.ceil((x.z+y+600)/s);for(let v=b;v<=w;v++)for(let S=_;S<=M;S++){if(S<0||v<0||S>=e||v>=e)continue;let E=Math.hypot((S+.5)*s-600-x.x,(v+.5)*s-600-x.z)/y;if(E<1){let T=v*e+S,C=x.y+g*x.s*(1-E*E*.35);C>r[T]&&(r[T]=C),c[T]=1}}}for(let x=0;x<e*e;x++)n[x*2]=o[x],n[x*2+1]=r[x];this.top=r;let h=this.hm=new pi(n,e,e,Fi,mn);h.minFilter=h.magFilter=De,h.needsUpdate=!0,We.uHM.value=h;let f=new Float32Array(e*e);for(let x=0;x<e*e;x++)f[x]=hn((r[x]-o[x])/2.6,0,1)*(c[x]?.75:1);for(let x=0;x<2;x++){let p=new Float32Array(e*e);for(let g=1;g<e-1;g++)for(let y=1;y<e-1;y++){let _=g*e+y;p[_]=(f[_]*2+f[_-1]+f[_+1]+f[_-e]+f[_+e])/6}f=p}let u=new Uint8Array(e*e*4),d=Oe.filter(x=>x.k==="town"||x.k==="fort"||x.k==="port"||x.k==="gas");for(let x=0;x<e;x++)for(let p=0;p<e;p++){let g=x*e+p,y=(p+.5)*s-600,_=(x+.5)*s-600,M=g*4;u[M]=255*(1-.52*Math.min(1,f[g]*1.25));let b=t.roadD(y,_),w=hn(1-(b+.4)/1.9,0,1),v=0;for(let S of d){let E=Math.hypot(S.x-y,S.z-_)/S.r;if(E<1.15){let T=Fn(y*.06+40,_*.06);S.k==="town"&&(v=Math.max(v,hn(1.35-b/5,0,1)*hn((1.1-E)*5,0,1),hn((.24-E)*14,0,1))),w=Math.max(w,hn((1.05-E)*2.5,0,S.k==="port"?1:S.k==="town"?.25+.75*hn(T*2.2-.55,0,1):.72))}}u[M+1]=255*w,u[M+2]=255*v,u[M+3]=255}for(let x of t.homes){let p=x.r+3,g=Math.floor((x.x-p+600)/s),y=Math.ceil((x.x+p+600)/s),_=Math.floor((x.z-p+600)/s),M=Math.ceil((x.z+p+600)/s),b=x.b;for(let w=_;w<=M;w++)for(let v=g;v<=y;v++){let S=(v+.5)*s-600-x.x,E=(w+.5)*s-600-x.z,T=S*b.c-E*b.s,C=S*b.s+E*b.c,L=Math.hypot(Math.max(0,Math.abs(T)-x.w/2),Math.max(0,Math.abs(C)-x.d/2)),P=(w*e+v)*4;u[P+1]=Math.max(u[P+1],215*hn(1.25-L/2.4,0,1))}}this.mapD=u;let m=new pi(u,e,e,Mn);m.minFilter=m.magFilter=De,m.needsUpdate=!0,We.uMap.value=m,this.mapS=e}ground(){let t=this.W,e=40,n=480/e;this.ch=[];let s=this.gm=Pu();this.gix=[1,2,4,8].map(r=>{let o=[],a=e/r,l=(u,d)=>d*r*(e+1)+u*r;for(let u=0;u<a;u++)for(let d=0;d<a;d++)o.push(l(d,u),l(d,u+1),l(d+1,u),l(d+1,u),l(d,u+1),l(d+1,u+1));let c=(e+1)*(e+1),h=(u,d)=>c+u*(e+1)+d,f=[u=>u,u=>e*(e+1)+u,u=>u*(e+1),u=>u*(e+1)+e];for(let u=0;u<4;u++)for(let d=0;d<e;d+=r){let m=f[u](d),x=f[u](d+r),p=h(u,d),g=h(u,d+r);u===0||u===3?o.push(m,x,p,x,g,p):o.push(m,p,x,x,p,g)}return new Le(new Uint16Array(o),1)});for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=(e+1)*(e+1)+4*(e+1),l=new Float32Array(a*3),c=new Int8Array(a*4),h=-99,f=99,u=0,d=(y,_,M)=>{let b=y*2.5-600,w=_*2.5-600,v=t.hAt(y,_);l[u*3]=b,l[u*3+1]=v-M,l[u*3+2]=w;let S=t.hAt(y-1,_)-t.hAt(y+1,_),E=t.hAt(y,_-1)-t.hAt(y,_+1),T=Math.hypot(S,2*2.5,E);c[u*4]=S/T*127,c[u*4+1]=2*2.5/T*127,c[u*4+2]=E/T*127,h=Math.max(h,v),f=Math.min(f,v),u++};for(let y=0;y<=e;y++)for(let _=0;_<=e;_++)d(o*e+_,r*e+y,0);for(let y=0;y<4;y++)for(let _=0;_<=e;_++)y<2?d(o*e+_,r*e+(y?e:0),3):d(o*e+(y===3?e:0),r*e+_,3);if(h<-2.5)continue;let m=new fn;m.setAttribute("position",new Le(l,3)),m.setAttribute("normal",new Le(c,4,!0)),m.setIndex(this.gix[0]);let x=(o+.5)*e*2.5-600,p=(r+.5)*e*2.5-600;m.boundingSphere=new zn(Ze(x,(h+f)/2,p),Math.hypot(e*2.5*.71,(h-f)/2+3));let g=new Be(m,s);g.renderOrder=3,this.scene.add(g),this.ch.push({o:g,cx:x,cz:p})}}blocks(){let t=new Map,e=60,n=this.W,s=ps(5);for(let a of n.blocks){if(!a.f.length)continue;let l=Math.floor((a.x+600)/e)*100+Math.floor((a.z+600)/e),c=t.get(l);c||t.set(l,c={g:[[],[],[]],b:[]}),c.b.push(a);for(let h of a.f)this.face(a,h,c.g)}let r=this.bm=Iu(),o=Du();this.cells=[];for(let a of t.values()){let l={m:[],x:0,z:0,n:0},c=new Un;for(let f=0;f<3;f++){let u=a.g[f],d=u.length/14;if(!d){l.m.push(null);continue}let m=d*4/4,x=new ArrayBuffer(m*32),p=new Float32Array(x),g=new Uint8Array(x),y=new Int8Array(x);for(let T=0;T<m;T++){let C=T*14,L=T*8,P=T*32;p[L]=u[C],p[L+1]=u[C+1],p[L+2]=u[C+2],p[L+3]=u[C+3],p[L+4]=u[C+4],y[P+20]=u[C+5]*127,y[P+21]=u[C+6]*127,y[P+22]=u[C+7]*127,g[P+24]=hn(u[C+8]*255,0,255),g[P+25]=hn(u[C+9]*255,0,255),g[P+26]=hn(u[C+10]*255,0,255),g[P+27]=hn(u[C+11]*255,0,255),g[P+28]=u[C+12],g[P+29]=u[C+13],c.expandByPoint(R_.set(u[C],u[C+1],u[C+2]))}let _=new Uint32Array(m/4*6);for(let T=0;T<m/4;T++)_.set([T*4,T*4+1,T*4+2,T*4,T*4+2,T*4+3],T*6);let M=new fn,b=new ln(p,8),w=new ln(g,32),v=new ln(y,32),S=ns;M.setAttribute("position",new S(b,3,0)),M.setAttribute("auv",new S(b,2,3)),M.setAttribute("na",new S(v,4,20)),M.setAttribute("col",new S(w,4,24)),M.setAttribute("lf",new S(w,4,28)),M.setIndex(new Le(_,1));let E=new Be(M,r);if(E.renderOrder=2,this.scene.add(E),l.m.push(E),f<2){let T=new Be(M,o);this.dyn.add(T),(l.d||(l.d=[])).push(T)}}let h=c.getBoundingSphere(new zn);for(let f of l.m)f&&(f.geometry.boundingSphere=h);l.x=h.center.x,l.z=h.center.z,l.r=h.radius,this.cells.push(l)}this.W.blocks.forEach(a=>{a.f=null})}face(t,e,n){let[s,r,o,a,l,c,h,f,u]=e,d=u.inn&&!u.d&&!u.slab&&r>2.8&&a-s>10,m=[a-s,l-r,c-o];for(let x=0;x<3;x++)for(let p of[-1,1]){let g=(x+1)%3,y=(x+2)%3;if(x===1&&p<0&&(r<.05||u.nc&&m[1]<.3))continue;let _=h,M=f,b=u.inn?1:0,w=u.far?2:u.d?1:0;if(u.ins!==void 0){let z=u.ax?0:2;if(x===z)(u.ins===0||p===u.ins)&&(_=u.li,M=u.ci,b=1,w=1);else if(u.ins===0)b=1,w=1;else if(x===1&&p>0&&l%3.27<.01)continue}u.slab&&(w=1,x===1&&p>0&&(_=u.li,u.li===6?(b=0,w=0,M=[.92,.9,.86]):M=[1,1,1])),d&&((x!==1||p>0)&&(b=0),w=b?1:0),u.inn&&!d&&!u.slab&&(w=1),u.far&&(b=0),_===4&&(M=[M[0]*.9,M[1]*.87,M[2]*.88]);let v=[0,0,0],S=[[0,0],[1,0],[1,1],[0,1]];p<0&&S.reverse();let E=[s,r,o],T=[a,l,c],C=A_[_],L=[0,0,0];L[x]=p;let P=L[0]*t.c+L[2]*t.s,D=-L[0]*t.s+L[2]*t.c,U=n[w];for(let[z,N]of S){v[x]=p>0?T[x]:E[x],v[g]=z?T[g]:E[g],v[y]=N?T[y]:E[y];let G,k;if(x===1?(G=v[0],k=v[2]):x===0?(G=v[2],k=v[1]):(G=v[0],k=v[1]),_===8&&m[1]<.3&&m[0]>m[2]*1.5){let it=G;G=k,k=it}_===7&&(k=v[x===1?2:1]*1);let Z=b?.86:u.nc?1:.6+.4*hn(v[1]/1.7,0,1);x===1&&p<0&&(Z*=b?.92:.6),x===1&&p>0&&!b&&(Z=1),U.push(t.x+v[0]*t.c+v[2]*t.s,t.y+v[1],t.z-v[0]*t.s+v[2]*t.c,G/C,k/C,P,L[1],D,M[0],M[1],M[2],Z,_,b)}}}leafGeo(t){let e=[],n=[],s=[],r=[],o=[];t((c,h,f,u,d,m,x,p,g,y=1,_=1)=>{let M=e.length/3;for(let[b,w]of[[-1,0],[1,0],[1,1],[-1,1]]){e.push(c[0]+h[0]*b+f[0]*w,c[1]+h[1]*b+f[1]*w,c[2]+h[2]*b+f[2]*w);let v=typeof u=="function"?u(e.slice(-3)):u;n.push(v[0]*127,v[1]*127,v[2]*127,(w?g:p)*127),s.push(b>0?.98:.02,(d+(w?.006:.994))/6),r.push(Math.min(255,m[0]*127),Math.min(255,m[1]*127),Math.min(255,m[2]*127),(typeof x=="function"?x(e.slice(-3)):x)*255)}o.push(M,M+1,M+2,M,M+2,M+3)});let l=new ni;return l.setAttribute("position",new we(e,3)),l.setAttribute("na",new Le(new Int8Array(n),4)),l.setAttribute("auv",new we(s,2)),l.setAttribute("col",new Le(new Uint8Array(r),4)),l.setIndex(o),l}trunk(t,e=7){let n=[],s=[],r=[],o=[];t.forEach(([a,l,c,h],f)=>{for(let u=0;u<e;u++){let d=u/e*6.283,m=h*(1+.18*Math.sin(u*2.7+f*1.7));n.push(a+Math.cos(d)*m,l,c+Math.sin(d)*m),s.push(Math.cos(d)*126,10,Math.sin(d)*126,0),r.push(112,96,78,2)}});for(let a=0;a<t.length-1;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e;o.push(c,c+e,h,h,c+e,h+e)}return{p:n,n:s,c:r,ix:o}}tgeo(t){let e=[],n=[],s=[],r=[];for(let a of t){let l=e.length/3;e.push(...a.p),n.push(...a.n),s.push(...a.c),r.push(...a.ix.map(c=>c+l))}let o=new ni;return o.setAttribute("position",new we(e,3)),o.setAttribute("na",new Le(new Int8Array(n),4,!0)),o.setAttribute("cc",new Le(new Uint8Array(s),4)),o.setIndex(r),o}plants(t){let e=ps(9),n=(_,M,b,w,v,S,E,T=.5)=>{let C=e()*6.28,L=(e()-.5)*1.5,P=[Math.cos(C)*b,0,Math.sin(C)*b],D=[-Math.sin(C)*Math.sin(L)*b*2,Math.cos(L)*b*2,Math.cos(C)*Math.sin(L)*b*2];_([M[0]-D[0]/2,M[1]-D[1]/2,M[2]-D[2]/2],P,D,w,v,S,E,T,T)},s=(_,M=1)=>b=>{let w=[b[0]-_[0],(b[1]-_[1])/M,b[2]-_[2]],v=Math.hypot(...w)||1;return[w[0]/v,w[1]/v*.8+.2,w[2]/v]},r=(_,M,b,w,v,S,E,T)=>C=>{for(let L=0;L<_;L++){let P=L*2.399,D=1-(L+.5)/_*1.75,U=Math.sqrt(Math.max(0,1-D*D)),z=.74+e()*.26,N=[Math.cos(P)*U*M*z,w+D*M*b*z,Math.sin(P)*U*M*z];n(C,N,v*(.8+e()*.4),s([0,w,0],b),S,E.map(G=>G*(.85+e()*.3)),G=>hn(.42+.58*((G[1]-w)/(M*b)*.5+.5),.3,1),T)}},o=[.86,.78,.74],a=[.95,.92,.8],l=[1.25,1.02,.9],c=[[r(34,1.75,.74,2.75,.82,1,o,.5),r(9,1.7,.72,2.7,1.45,1,o,.4),[[[0,-.4,0,.34],[.08,.5,.05,.25],[-.05,1.2,.1,.2],[.1,2.4,0,.1]],[[-.02,.9,.05,.15],[-.5,1.7,.3,.1],[-.8,2.6,.5,.04]]]],[_=>{for(let M of[.3,1.35,2.4])_([0,.35,0],[Math.cos(M)*.62,0,Math.sin(M)*.62],[0,7.5,0],b=>{let w=Math.hypot(b[0],b[2])||1;return[b[0]/w,.3,b[2]/w]},3,a,.5,.1,.5);for(let M=0;M<34;M++){let b=.45+(M+e()*.9)/34*7.1,w=.72*Math.pow(Math.sin(Math.min(1,(1-M/34)*1.12+.02)*1.57),.8)*(b<1.4?.7:1),v=e()*6.283,S=.35+e()*.35;n(_,[Math.cos(v)*w*S,b,Math.sin(v)*w*S],.62*(w+.35),E=>{let T=Math.hypot(E[0],E[2])||1;return[E[0]/T*.95,.3,E[2]/T*.95]},3,a,E=>hn(.4+Math.hypot(E[0],E[2])*.8,0,1),.35)}},_=>{for(let M of[0,1.05,2.1])_([0,.3,0],[Math.cos(M)*.8,0,Math.sin(M)*.8],[0,7.7,0],b=>{let w=Math.hypot(b[0],b[2])||1;return[b[0]/w,.3,b[2]/w]},3,a,.8,.1,.5)},[[[0,-.4,0,.16],[0,1.6,0,.12]]]],[_=>{for(let M=0;M<40;M++){let b=M*2.399,w=Math.sqrt((M+.5)/40),v=2.75*w,S=7.2+(1-w*w)*1.5+(e()-.5)*.5;n(_,[Math.cos(b)*v,S,Math.sin(b)*v],.95,E=>{let T=[E[0]*.5,1.1+(E[1]-7.4)*.6,E[2]*.5],C=Math.hypot(...T);return T.map(L=>L/C)},3,l,E=>hn(.45+(E[1]-6.6)*.28,.3,1),.4)}},_=>{for(let M=0;M<9;M++){let b=M*2.4,w=Math.sqrt((M+.5)/9),v=2.4*w;n(_,[Math.cos(b)*v,7.5+(1-w)*1,Math.sin(b)*v],1.7,[0,1,0],3,l,.8,.3)}},[[[0,-.5,0,.27],[.1,2,.05,.2],[.02,4.4,-.08,.17],[.12,7.4,0,.1]],[[.03,4.8,0,.1],[.9,6.4,.5,.07],[1.7,7.5,.9,.03]],[[.03,5.4,0,.1],[-.8,6.7,-.5,.07],[-1.6,7.6,-.9,.03]]]],[r(12,.85,.75,.55,.62,1,[.9,.78,.66],.4),r(4,.7,.7,.55,1,1,[.9,.78,.66],.3),[]],[_=>{for(let M=0;M<15;M++){let b=M*2.399,w=M<5?.9:M<10?.3:-.35,v=2.3,S=[.35,5.9,0],E=[Math.cos(b),Math.sin(b)],T=S[1]+w*v*.5+.25,C=S[1]+w*v*.7-.5-(M>9?.5:0),L=S,P=[S[0]+E[0]*v*.55,T,E[1]*v*.55],D=[S[0]+E[0]*v,C,E[1]*v],U=[-E[1]*.62,0,E[0]*.62],z=(N,G,k)=>_(N,U,[G[0]-N[0],G[1]-N[1],G[2]-N[2]],[E[0]*.3,.9,E[1]*.3],0,[.9,.92,.75],.9,k?.7:.1,k?1:.7);_(L,U,[D[0]-L[0],T-L[1],D[2]-L[2]],[E[0]*.3,.9,E[1]*.3],0,[.9,.92,.75],.9,.1,1)}},_=>{for(let M=0;M<6;M++){let b=M*1.047;_([.35,5.8,0],[-Math.sin(b)*.9,0,Math.cos(b)*.9],[Math.cos(b)*2.3,.1,Math.sin(b)*2.3],[0,1,0],0,[.9,.92,.75],.9,.1,.5)}},[[[0,-.5,0,.24],[.12,1.5,0,.17],[.28,4,0,.15],[.35,6,0,.14]]]]],h=this.lm=Ac(0),f=Lu(),u=Rc(),d=Cc(),m=(_,M,b)=>{let w=new Ii(_,M,b);return w.frustumCulled=!1,w.instanceMatrix.setUsage(os),w.count=0,w};this.TK=c.map(([_,M,b],w)=>{let S=this.leafGeo(_),E=this.leafGeo(M),T={near:m(S,h,140),far:m(E,h,420),sh:m(S,f,60)};if(this.scene.add(T.near,T.far),this.dyn.add(T.sh),b.length){let C=this.tgeo(b.map(L=>this.trunk(L)));C.setAttribute("iT",new Xn(new Float32Array(420*4).map((L,P)=>P%4?0:1),4)),T.tr=m(C,u,420),this.scene.add(T.tr),T.ts=m(C,d,60),this.dyn.add(T.ts)}return T.near.renderOrder=T.far.renderOrder=2.5,T});let x=new re,p=this.W.trees;this.tm=p.map(_=>new re().compose(Ze(_.x,_.y,_.z),new In().setFromEuler(new di((e()-.5)*.08,_.a,(e()-.5)*.08)),Ze(_.s,_.s*(.92+e()*.16),_.s))),this.RK=[0,1,2].map(_=>{let M=new Ro(1,3),b=M.attributes.position,w=new Map;for(let E=0;E<b.count;E++){let T=b.getX(E),C=b.getY(E),L=b.getZ(E),P=.8+.42*(Fn(T*1.5+_*9,L*1.5+C*1.3+4)-.3)+.16*(Fn(T*4+7,C*4+L*4+_)-.5),D=[T*P,C*P,L*P];for(let[U,z,N,G]of[[.7,.5,.5,.66],[-.8,.3,.5,.7],[.2,.9,-.3,.62],[-.1,.3,-.95,.7]]){let k=D[0]*U+D[1]*z+D[2]*N;k>G&&(D=[D[0]-U*(k-G)*.85,D[1]-z*(k-G)*.85,D[2]-N*(k-G)*.85])}b.setXYZ(E,...D)}M.computeVertexNormals();let v=M.attributes.normal;for(let E=0;E<b.count;E++){let T=[b.getX(E),b.getY(E),b.getZ(E)].map(L=>L.toFixed(3)).join(),C=w.get(T)||[0,0,0];C[0]+=v.getX(E),C[1]+=v.getY(E),C[2]+=v.getZ(E),w.set(T,C)}for(let E=0;E<b.count;E++){let T=w.get([b.getX(E),b.getY(E),b.getZ(E)].map(L=>L.toFixed(3)).join()),C=Math.hypot(...T);v.setXYZ(E,v.getX(E)*.3+T[0]/C*.7,v.getY(E)*.3+T[1]/C*.7,v.getZ(E)*.3+T[2]/C*.7)}M.deleteAttribute("uv");let S=new ni;return S.setAttribute("position",b),S.setAttribute("normal",v),S});let g=Nu();this.rk=this.RK.map(_=>{let M=m(_,g,160),b=m(_,d,40);return M.renderOrder=2.2,this.scene.add(M),this.dyn.add(b),{o:M,s:b}}),this.rm=this.W.rocks.map(_=>new re().compose(Ze(_.x,_.y,_.z),new In().setFromEuler(new di(0,_.a,0)),Ze(_.s,_.s*_.h,_.s)));let y=this.leafGeo(_=>{for(let M=0;M<2;M++){let b=M*1.57+.4;_([0,-.03,0],[Math.cos(b)*.42,0,Math.sin(b)*.42],[0,.62,0],[0,1,0],4,[.44,.49,.33],w=>w[1]>.2?1:.55,0,.55)}});this.gmax=[700,1900,3200][t],this.gr=m(y,Ac(1),this.gmax),this.gr.renderOrder=2.8,this.scene.add(this.gr),this.gR=[15,24,32][t],this.gc=[1e9,1e9]}grass(t,e){let n=[1.1,.92,.84][this.q],s=this.gR;if(Math.hypot(t-this.gc[0],e-this.gc[1])<3)return;this.gc=[t,e];let r=this.W,o=this.mm,a=this.gr.instanceMatrix.array,l=0,c=Math.floor((t-s-3)/n),h=Math.ceil((t+s+3)/n),f=Math.floor((e-s-3)/n),u=Math.ceil((e+s+3)/n),d=this.mapS,m=this.mapD;for(let x=f;x<=u&&l<this.gmax;x++)for(let p=c;p<=h&&l<this.gmax;p++){let g=Math.imul(p,374761393)+Math.imul(x,668265263)|0;g=Math.imul(g^g>>>13,1274126177),g^=g>>>16;let y=(g>>>3&1023)/1023,_=(g>>>13&1023)/1023,M=(g>>>21&1023)/1023,b=(p+y)*n,w=(x+_)*n,v=b-t,S=w-e;if(v*v+S*S>(s+3)*(s+3))continue;let E=Fn(b*.05+7,w*.05+3);if(M>.35+E*.9)continue;let T=(Math.floor((w+600)/1200*d)*d+Math.floor((b+600)/1200*d))*4;if(m[T+1]>60||m[T+2]>40)continue;let C=r.terr(b,w);if(C<2.2||r.slope(b,w)>.62)continue;let L=.55+M*.5+E*.45,P=y*6.28,D=Math.cos(P)*L,U=Math.sin(P)*L,z=l*16;a[z]=D,a[z+1]=0,a[z+2]=-U,a[z+3]=0,a[z+4]=0,a[z+5]=L*(.75+_*.5),a[z+6]=0,a[z+7]=0,a[z+8]=U,a[z+9]=0,a[z+10]=D,a[z+11]=0,a[z+12]=b,a[z+13]=C,a[z+14]=w,a[z+15]=1,l++}this.gr.count=l,Gp(this.gr.instanceMatrix,l)}update(t,e,n,s,r){let o=t.position.x,a=t.position.z,l=1/n;this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let c=this.q===0;for(let y of this.ch){let _=Math.max(0,Math.hypot(y.cx-o,y.cz-a)-60)*l,M=_<(c?40:75)?0:_<190?1:_<380?2:3;y.l!==M&&(y.l=M,y.o.geometry.setIndex(this.gix[M]))}let h=c?48:75;for(let y of this.cells){let _=Math.max(0,Math.hypot(y.x-o,y.z-a)-y.r)*l,M=_<h;y.m[1]&&(y.m[1].visible=M),y.m[2]&&(y.m[2].visible=!M);let b=r&&Math.hypot(y.x-e.x,y.z-e.z)<y.r+s;if(y.d)for(let w of y.d)w.visible=b}let f=this.W.trees,u=this._s||(this._s=new zn(Ze(),5));for(let y of this.TK)y.a=y.b=y.c=y.t=y.u=0;let d=c?26:46;for(let y=0;y<f.length;y++){let _=f[y],M=_.x-o,b=_.z-a,w=Math.sqrt(M*M+b*b)*l;if(_.k===3&&w>130)continue;let v=this.TK[_.k];u.center.set(_.x,_.y+4,_.z),r&&v.c<60&&(_.x-e.x)**2+(_.z-e.z)**2<(s+8)**2&&(this.tm[y].toArray(v.sh.instanceMatrix.array,v.c*16),v.c++,v.ts&&(this.tm[y].toArray(v.ts.instanceMatrix.array,v.u*16),v.u++)),this.fr.intersectsSphere(u)&&(w<d&&v.a<140?(this.tm[y].toArray(v.near.instanceMatrix.array,v.a*16),v.a++):v.b<420&&(this.tm[y].toArray(v.far.instanceMatrix.array,v.b*16),v.b++),v.tr&&w<160&&v.t<420&&(this.tm[y].toArray(v.tr.instanceMatrix.array,v.t*16),v.t++))}let m=(y,_)=>{y&&(y.count=_,y.visible=_>0,_&&Gp(y.instanceMatrix,_))};for(let y of this.TK)m(y.near,y.a),m(y.far,y.b),m(y.tr,y.t),m(y.sh,y.c),m(y.ts,y.u);let x=this.W.rocks,p=[0,0,0],g=[0,0,0];for(let y=0;y<x.length;y++){let _=x[y];Math.hypot(_.x-o,_.z-a)*l>60+_.s*130||(r&&g[_.k]<40&&Math.hypot(_.x-e.x,_.z-e.z)<s+_.s&&this.rm[y].toArray(this.rk[_.k].s.instanceMatrix.array,g[_.k]++*16),u.center.set(_.x,_.y,_.z),p[_.k]<160&&this.fr.intersectsSphere(u)&&this.rm[y].toArray(this.rk[_.k].o.instanceMatrix.array,p[_.k]++*16))}this.rk.forEach((y,_)=>{m(y.o,p[_]),m(y.s,g[_])}),this.grass(e.x,e.z)}},R_=Ze();var{V:Vi,U:Je}=ku,Gi=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],Ic=i=>[Math.sin(i/2),0,0,Math.cos(i/2)],Ko=i=>[0,0,Math.sin(i/2),Math.cos(i/2)],Hu=i=>fetch(i).then(t=>{if(!t.ok)throw Error(i);return t.json()}),Vp=i=>fetch(i).then(t=>{if(!t.ok)throw Error(i);return t.arrayBuffer()}),Wp=[[.04,.027,.02],[.026,.019,.015],[.11,.06,.03],[.05,.05,.055],[.02,.013,.01]],Gu=[null,[.13,.125,.085],[.085,.095,.06],[.045,.048,.05]],Xp=[null,[.17,.13,.08],[.09,.095,.06]],C_=2.04,Lc=class{constructor(t,e,n){Pf(this,"gnd",(t,e,n)=>this.W.ground(t,e,n));this.q=e,this.ver=n||"",Cu(e);let s=this.r=new _c({canvas:t,antialias:!0,powerPreference:"high-performance"});s.outputColorSpace=Ys,s.autoClear=!1,this.cam=new Pn(62,1,.06,2600),this.scale=1,this.fl=0,this.shk=0,this.cd=2.4,this.ch=1.5,this.fr=0,this.fru=new mi,this.m4=new re,this.dec=[],this.span=e?34:20}async load(t){let e=0,n=9,s=b=>b.then(w=>(t(++e/n),w)),r=this.ver,o="assets/",a=b=>new Promise((w,v)=>{let S=new Image;S.onload=()=>w(S),S.onerror=v,S.src=b}),l=this.crowdLoad=null,[c,h,f,u,d,m,x]=await Promise.all([s(Hu(o+"anim.json"+r)),s(Vp(o+"anim.bin"+r)),s(Hu(o+"ch/people.json"+r)),s(Hu(o+"props.json"+r)),s(Vp(o+"props.bin"+r)),s(a(o+"tex.webp"+r)),s(a(o+"leaf.webp"+r))]);Np(c,h),Fp(f),this.pp=f,this.I=u.i,this.pj=u,this.pb=d;let p=document.createElement("canvas"),g=this.q?512:256;p.width=g,p.height=g*16;let y=p.getContext("2d",{willReadFrequently:!0});y.drawImage(m,0,0,g,g*16);let _=new Zs(new Uint8Array(y.getImageData(0,0,g,g*16).data.buffer),g,g,16);_.wrapS=_.wrapT=_s,_.generateMipmaps=!0,_.minFilter=rs,_.magFilter=De,_.anisotropy=this.q?4:2,_.needsUpdate=!0,Je.uTex.value=_;let M=new on(x);M.flipY=!1,M.premultiplyAlpha=!1,M.anisotropy=2,M.needsUpdate=!0,Je.uLf.value=M,this.sh=new Jo(this.r,this.q?1536:768,this.span),this.scene=new Pi,this.crowd=new Zo(this.scene,this.sh.scene,90),this.crowd.hi=this.q,this.q||(this.crowd.mid=7,this.crowd.low=24),await s(this.crowd.load(o,Object.keys(f.p),r)),this.props=new Wr(u,d,this.scene,this.sh.scene),this.gearProps(),this.sky=zu(this.scene),this.sea=Ou(this.scene),this.zw=Bu(this.scene),this.fx=new $o(this.scene,this.q?420:220),this.decals(),t(1)}gearProps(){let t=this.crowd.bin.g_m;for(let[e,[n,s,r,o]]of Object.entries(qo.m)){let a=new Int16Array(t,n,s*12),l=new Int8Array(t,n,s*24),c=new Uint16Array(t,n,s*12),h=[1e9,1e9,1e9],f=[-1e9,-1e9,-1e9];for(let m=0;m<s;m++)for(let x=0;x<3;x++){let p=a[m*12+x];h[x]=Math.min(h[x],p),f[x]=Math.max(f[x],p)}let u=h.map((m,x)=>(m+f[x])/2);(e[0]==="p"?[Xp[+e[4]]]:Gu.slice(1)).forEach((m,x)=>{let p=new ArrayBuffer(s*16),g=new Int16Array(p),y=new Int8Array(p),_=new Uint8Array(p);for(let M=0;M<s;M++){for(let S=0;S<3;S++)g[M*8+S]=a[M*12+S]-(S===1?h[1]:u[S]),y[M*16+8+S]=l[M*24+8+S];let b=Math.round(c[M*12+6]/65535*100),w=c[M*12+7]/65535,v=(b===50?1:b===42?.8:b===62?1.2:0)*w;for(let S=0;S<3;S++)_[M*16+12+S]=ie(Math.sqrt(v?m[S]*v:.03)*255,0,255);_[M*16+15]=5}this.props.cust(e[0]==="p"?e:e+(x+1),p,s,new Uint16Array(t,r,o),1/16e3)})}}decals(){let t=new is(1,1),e=new Rr({color:657414,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),n=document.createElement("canvas");n.width=n.height=32;let s=n.getContext("2d"),r=s.createRadialGradient(16,16,2,16,16,15);r.addColorStop(0,"#000"),r.addColorStop(.35,"#1a1512"),r.addColorStop(1,"#0000"),s.fillStyle=r,s.fillRect(0,0,32,32),e.map=new wo(n),e.color.set(16777215),this.dm=new Ii(t,e,80),this.dm.count=0,this.dm.frustumCulled=!1,this.dm.renderOrder=6,this.di=0,this.scene.add(this.dm)}hole(t,e){let n=new ei;n.position.set(t[0]+e[0]*.012,t[1]+e[1]*.012,t[2]+e[2]*.012),n.lookAt(t[0]+e[0],t[1]+e[1],t[2]+e[2]),n.scale.setScalar(.075),n.updateMatrix(),this.dm.setMatrixAt(this.di%80,n.matrix),this.di++,this.dm.count=Math.min(80,this.di),this.dm.instanceMatrix.needsUpdate=!0}setWorld(t,e){Fu(e),!(this.W===t&&this.time===e)&&(this.time=e,this.W!==t&&(this.W=t,this.sc=new Pc(t,this.scene,this.sh.scene,this.q)),Uu(this.r,this.sc.hm,this.q?2048:1024,1))}size(t,e,n){this.w=t,this.h=e,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*n*this.scale),Math.round(e*n*this.scale),!1),this.cam.aspect=t/e,Je.uRes.value.set(t*n*this.scale,e*n*this.scale)}info(t){if(t._i&&t._s===t.sc)return t._i;let e=this.I[t.k];if(t._s=t.sc,t.sc&&e.rail){let n=this.I[t.sc].h;return t._i={...e,sight:[e.rail[0],e.rail[1]+n,e.rail[2]],eye:t.sc==="rds"?.27:.15,n:5}}return t._i={...e,n:5}}gunProps(t,e,n,s,r,o,a,l){let c=this.props,h=this.pj.m,f=l?"~":"";if(c.put(t+f,e,n,1,o,a),h[t+"_bolt"]){let d=r?Ft[t].bolt?(r.bz||0)*(t==="shotgun"?.095:.085):r.b*.035:0;c.put(t+"_bolt"+f,d?Lt(e,wt(n,[0,0,-d])):e,n,1,o,a)}h[t+"_mag"]&&!(r&&r.nomag)&&c.put(t+"_mag"+f,e,n,1,o,a);let u=this.I[t];s&&!l&&(s.sc&&u.rail&&c.put(s.sc,Lt(e,wt(n,u.rail)),n,1,o,0),s.supp&&c.put("supp",Lt(e,wt(n,u.muz)),n,1,o,0))}actor(t,e,n,s,r,o){let a=e.rig;if(a||(a=e.rig=new wc(e.tag,e.id*.37%1),e.rdt=0),e.rd)e.rd.step(n,this.W),e.rd.pose();else{e.rdt+=n;let d=o>70*this.zm?3:o>30*this.zm?2:1;if((this.fr+e.id)%d===0||e===s){let m=t.gun(e),x=m&&this.info(m),p=e.clip,g=bi(e.ads),y=!e.alive,_=e._s||(e._s={});_.x=e.rx,_.y=e.ry_+1.2*(e.swk=(e.swk||0)+((e.swim?1:0)-(e.swk||0))*(1-Math.exp(-n*6))),_.z=e.rz,_.yaw=e.yaw,_.pitch=e.pitch,_.vx=e.vx,_.vz=e.vz,_.stance=e.down?2:e.swim?0:e.stance;let M=m&&!e.swim&&!e.down&&!p&&e.mode==="ground";if(_.gun=M?x:null,_.aim=e.aim,_.ads=g,_.sprint=e.sprint,_.air=e.air||e.mode==="dive"||e.mode==="chute",_.fall=e.mode==="dive"?"dive":e.mode==="chute"?"chute":null,_.act=e.act,_.peek=e.pk||0,p?(_.clip="vault",_.clipT=p.t/p.d*tn.vault.dur,_.vp=p.vp):e.swim?(_.clip="swim",_.clipT=void 0):_.clip=null,_.wall=0,M&&!e.aim&&(e===s||o<14)){let w=Math.sin(e.yaw),v=Math.cos(e.yaw);_.wall=this.W.ray(e.rx,e.ry_+1.15,e.rz,w,0,v,.75,1).hit}a.update(_,Math.min(.05,e.rdt),this.gnd,o<45?1:0),e.land&&(a.land+=e.land*.35,e.land=0),e.rdt=0,e.rigT=t.t,e.own&&a.gun.on&&e.aim&&a.aw>.6?e.mz=Lt(a.gun.p,wt(a.gun.q,x.muz)):e.mz=null,e.hand=a.j(19);let b=a.ph*2|0;b!==e._ph&&Math.hypot(e.vx,e.vz)>1&&!e.air&&e.mode==="ground"&&!e.swim&&this.onStep&&this.onStep(e,o),e._ph=b}}if(!r)return;let l=e._in=(this.fr+e.id)%12&&e._in!==void 0?e._in:this.W.roof(e.x,e.z,e.y+1.8)<e.y+7?1:0,c=e===s&&this.fp,h=[1,l,0,0],f=e.vest,u=e.helm;if(!(e===s&&this.scoped)){this.crowd.put({rig:a,tag:e.tag,hair:e.bot?Wp[e.hc]:e.tag==="l"?[.044,.021,.012]:Wp[1],in:l,tint:e.tint,g:f||u||e.pack?{v:f?1:0,h:u?1:0,p:e.pack,vc:Gu[f?f.l:1],hc:Gu[u?u.l:1],pc:Xp[Math.max(1,e.pack)]}:null,fp:c,top:e===s||o<5&&this.q,long:e.tag==="l"||e.tag==="b3",zoom:1/this.zm},this.cam.position,this.fo,this.span);let d=t.gun(e),m=a.gun,x=o<this.span,p=o>(this.q?14:7)*this.zm;if(m.on&&d&&!e.rd&&e.alive&&(this.gunProps(d.k,m.p,m.q,d,m,h,x,p),a.mag.on&&this.pj.m[d.k+"_mag"]&&this.props.put(d.k+"_mag",a.mag.p,a.mag.q,1,h,0)),e.act&&a.item&&!e.rd){let g=e.act.k,y={frag:"frag",smoke:"smoke",bandage:"bandage",aid:"aid",medkit:"medkit",drink:"drink"}[g],_=e.act.n==="throw"?1:0;y&&this.props.put(y,Lt(a.j(_?19:16),wt(a.w(_?19:16),[_?-.09:.09,-.02,.03])),a.w(_?19:16),1,h,0)}if(o<60*this.zm&&e.alive&&!e.rd)for(let g=0;g<2;g++){let y=e.guns[g];if(!y||g===e.cur&&m.on)continue;let _=[...a.w(11)],M=e.pack?-.34:f?-.205:-.155,b=de(_,Ko(g?.5:-.5),Ic(-1.5708),Ko(1.5708));this.gunProps(y.k,Lt(a.j(11),wt(_,[g?-.07:.07,.02,M-g*.05])),b,y,null,h,0,o>9*this.zm)}}if(e.mode==="chute"){let d=bi((t.t-(e.cht||0))/.8)*.98+.02;this.props.put("chute",[e.rx,e.ry_+C_-2.02*d,e.rz],de(Gi(e.yaw),Ic(.03)),d,[1,0,0,0],0)}}items(t,e){let n=this.props,s=this.q?38:24,r=this.cam.position,o=this.dir;for(let a of t.near(e.x,e.y,e.z,s,null,1))this.item(a,r,o)}item(t,e,n){let s=t.x-e.x,r=t.z-e.z,o=t.y-e.y,a=Math.hypot(s,r);if(s*n[0]+o*n[1]+r*n[2]<-1.5)return;let l=t.k,c=[.95,t.inn??(t.inn=this.W.roof(t.x,t.z,t.y+.3)<t.y+7?1:0),0,a<7?.5:0],h=this.props;if(Ft[l]){this.gunProps(l,[t.x,t.y+.045,t.z],de(Gi(t.a),Ko(1.5708)),t.g,null,c,0,a>6);return}let f=l==="vest"||l==="helm"?l+t.l:l==="pack"?"pack"+t.l:l==="ext"?"ar_mag":l,u=l==="vest"||l==="pack"?Ic(-1.45):l==="ext"||l==="supp"?Ko(1.57):null;h.put(f,[t.x,t.y+(u?l==="pack"?.13:l==="vest"?.15:.03:l==="rds"||l==="scope4"?.01:0),t.z],u?de(Gi(t.a),u):Gi(t.a),1,c,0)}event(t,[e,n,s,r,o],a){let l=this.fx,c=this.cam.position,h=u=>(Math.random()-.5)*u,f=u=>Math.hypot(u[0]-c.x,u[2]-c.z);if(e==="shot"){n.rig&&n.rig.shot({sniper:2.1,shotgun:2,dmr:1.4,ak:1.05,pistol:1.3,smg:.7}[s]||.9);let u=t.gun(n),d=u&&u.supp,m=r,x=f(m);x<220&&!(n===a&&this.scoped)&&(d||(l.add(1,m[0]+o[0]*.06,m[1]+o[1]*.06,m[2]+o[2]*.06,0,0,0,.16+x*.004,.1+x*.004,.045,[3.2,2,.8],1),x<40&&(this.fl=1,Je.uFl.value.set(m[0]+o[0]*.3,m[1]+.1,m[2]+o[2]*.3,1))),x<50&&l.add(0,m[0]+o[0]*.15,m[1]+o[1]*.15,m[2]+o[2]*.15,o[0]*1.4,.35,o[2]*1.4,.04,.28,.5,[.8,.8,.8],.28,0,3)),n===a&&(this.shk=Math.min(1,this.shk+({sniper:.9,shotgun:.9,dmr:.45,ak:.26}[s]||.16)))}else if(e==="impact"){let u=f(n);if(u>130)return;let d=r===9,m=1+u*.012;if(r!==100&&u<60&&this.hole(n,s),d)for(let p=0;p<4;p++)l.add(1,n[0],n[1],n[2],s[0]*3+h(4),s[1]*3+h(4)+1,s[2]*3+h(4),.03*m,.01,.22,[3,1.8,.6],1,9);let x=r===100?[.42,.33,.22]:r===8||r===11?[.36,.25,.15]:d?[.4,.4,.4]:[.72,.66,.56];l.add(0,n[0]+s[0]*.05,n[1]+s[1]*.05,n[2]+s[2]*.05,s[0]*1.6,s[1]*1.6+.5,s[2]*1.6,.05*m,.38*m,.55,x,.7,1,3),r===100&&l.add(2,n[0],n[1]+.05,n[2],h(1),2.6,h(1),.03,.03,.4,[.12,.09,.06],.9,9)}else if(e==="flesh"){let u=1+f(s)*.008;for(let d=0;d<4;d++)l.add(2,s[0],s[1],s[2],r[0]*1.5+h(1.4),.4+h(1.2),r[2]*1.5+h(1.4),.03*u,.1*u,.32,[.3,.012,.01],.85,6,2);n.rig&&!n.rd&&n.rig.hit(r[0],r[2])}else if(e==="splash"){if(f(n)<120)for(let u=0;u<5;u++)l.add(0,n[0]+h(.2),.05,n[2]+h(.2),h(1),2.4+h(1),h(1),.08,.3,.5,[1.3,1.4,1.5],.6,8,1)}else if(e==="boom"){this.fl=2.4,Je.uFl.value.set(n[0],n[1]+1,n[2],9),this.shk=Math.min(2.2,this.shk+14/(4+f(n))),l.add(1,n[0],n[1]+.6,n[2],0,0,0,1.6,4.6,.14,[4,2.4,1],1);for(let u=0;u<14;u++)l.add(0,n[0]+h(1),n[1]+.5,n[2]+h(1),h(9),2+Math.random()*5,h(9),.6,2.6,1.6+Math.random(),u<5?[.55,.36,.2]:[.22,.2,.18],.8,.6,2.4);for(let u=0;u<16;u++)l.add(1,n[0],n[1]+.3,n[2],h(22),Math.random()*12,h(22),.05,.02,.55,[3,1.5,.4],1,12)}else if(e==="land"&&s>2.4&&n.rx!==void 0&&Math.hypot(n.x-c.x,n.z-c.z)<40)for(let u=0;u<6;u++)l.add(0,n.x+h(.4),n.y+.05,n.z+h(.4),h(2.4),.4,h(2.4),.1,.5,.7,[.6,.5,.38],.3,0,3);else if(e==="kill"){if(n.rig&&n.mode==="ground"&&!n.swim){let u=o&&o.dir,d=s&&r!=="zone"?r==="sniper"||r==="shotgun"?6.5:r==="frag"?8:3.6:0;n.rig.gun.on=0,n.rd=new Tc(n.rig,[n.vx,0,n.vz],u?[u[0]*d,(u[1]||0)*d*.5+(r==="frag"?4:.4),u[2]*d]:[0,0,0],u&&o.part===0?n.rig.j(21):n.rig.j(11))}n.dieT=t.t}}camera(t,e,n,s){let r=this.W,o=this.cam,a=this.scoped;this.dd=e.alive?0:Math.min(1,(this.dd||0)+n*1.1);let l=bi(this.dd),c=s.yaw,h=s.pitch+(-.52-s.pitch)*l,f=Math.sin(c),u=Math.cos(c),d=Math.cos(h),m=Math.sin(h),x=[f*d,m,u*d],p=[u,0,-f];this.dir=x;let g,y=s.fov||62;if(s.cam){let C=s.cam;o.position.set(...C.p),o.up.set(0,1,0),o.lookAt(...C.l);let L=Vi().setFromMatrixColumn(o.matrixWorld.compose(o.position,o.quaternion,o.scale),0);return o.position.addScaledVector(L,C.sh),o.fov=y,o.updateProjectionMatrix(),o.updateMatrixWorld(),Je.uCam.value.copy(o.position),this.fov=void 0,this.dir=Vi().subVectors(Vi(...C.l),Vi(...C.p)).normalize().toArray(),C.p}let _=e.rx,M=e.ry_,b=e.rz,w=C=>1-Math.exp(-n*C);if(this.fp=0,this.scoped=0,this.zm=1,e.mode==="plane"){let C=t.plane;g=[C.x-x[0]*34,C.y+7-x[1]*34,C.z-x[2]*34],y=66}else{let C=e.mode==="dive"||e.mode==="chute",L=e.down||e.stance===2,P=e.alive?C?.6:e.swim?2.15:L?.55:e.stance===1?1.12:1.52:.35,D=e.alive?C?e.mode==="chute"?7.5:4.2:L?2.3:2.25:2.3+2.4*l;this.ch+=(P-this.ch)*w(9),this.cy=this.cy===void 0||Math.abs(this.cy-M)>1.2?M:this.cy+(M-this.cy)*w(16);let U=e.aim&&!e.ads?.3:0,z=e.sprint?.25:0,N=(C?0:.5*(1-l))*(s.side||1),G=this.ch+.1,k=[_,this.cy+G,b],Z=r.ray(k[0],k[1],k[2],-p[0]*Math.sign(N||1),0,-p[2]*Math.sign(N||1),Math.abs(N)+.2,1);N=Math.sign(N||1)*Math.min(Math.abs(N),Math.max(0,Z.t-.2)),this.sd=this.sd===void 0?N:this.sd+(N-this.sd)*w(14);let it=[k[0]-p[0]*this.sd,k[1],k[2]-p[2]*this.sd],at=D-U+z;Z=r.ray(it[0],it[1],it[2],-x[0],-x[1],-x[2],at+.25);let Dt=Math.max(.25,Math.min(at,Z.t-.22));this.cd=Dt<this.cd?Dt:this.cd+(Dt-this.cd)*w(6),g=[it[0]-x[0]*this.cd,it[1]-x[1]*this.cd,it[2]-x[2]*this.cd];let V=r.roof(g[0],g[2],it[1]-.2);g[1]>V-.12&&(g[1]=Math.max(it[1]-.3,V-.12));let rt=r.terr(g[0],g[2]);g[1]<rt+.2&&(g[1]=rt+.2),g[1]<.3&&(g[1]=.3),y+=e.sprint?3:0;let ct=t.gun(e),_t=bi((e.ads-.25)/.75);if(ct&&e.alive&&e.ads>0&&e.rig&&e.rig.gun.on&&!e.clip){let st=this.info(ct),ot=e.rig.gun,Yt=Lt(ot.p,wt(ot.q,[st.sight[0],st.sight[1],st.sight[2]-st.eye]));g=g.map((zt,Bt)=>zt+(Yt[Bt]-zt)*_t),_t>.55&&(this.fp=1);let Tt=ct.sc==="scope4"?4:Ft[ct.k].zm;if(ct.sc==="scope4"){if(e.ads>.86){this.scoped=1,g=[_,0,b];let zt=t.eye(e);g=[zt[0]+x[0]*.2,zt[1]+x[1]*.2,zt[2]+x[2]*.2],y=2*Math.atan(Math.tan(y*.00873)/Tt)*57.3,this.zm=Tt}}else y=2*Math.atan(Math.tan(y*.00873)/(1+(Tt-1)*_t))*57.3}else this.cd<.75&&(this.fp=0)}this.fov=this.scoped||a||this.fov===void 0?y:this.fov+(y-this.fov)*w(14),this.shk=Math.max(0,this.shk-n*(3+this.shk*4));let v=this.shk*this.shk*.018/this.zm,S=t.t*37,E=Math.sin(S)*v,T=Math.sin(S*1.3+2)*v;return o.position.set(g[0],g[1],g[2]),o.up.set(0,1,0),o.lookAt(g[0]+x[0]+p[0]*E,g[1]+x[1]+T,g[2]+x[2]+p[2]*E),o.fov=this.fov,o.updateProjectionMatrix(),o.updateMatrixWorld(),Je.uCam.value.copy(o.position),g}frame(t,e,n,s){this.fr++,Je.uTime.value+=n;let r=this.cam;if(this.fl>0&&(this.fl-=n*14,Je.uFl.value.w=Math.max(0,Math.min(9,this.fl*1))),this.fo=Vi(e.rx,e.ry_,e.rz),e.mode==="plane"&&(this.fo=Vi(t.plane.x,t.plane.y,t.plane.z)),this.crowd.begin(),this.props.begin(),this.props.fo=this.fo,this.props.span=this.span,this.zm=this.zm||1,e.mode!=="plane"&&(e.alive||e.rd)&&this.actor(t,e,n,e,0,1),this.camera(t,e,n,s),this.fru.setFromProjectionMatrix(this.m4.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),e.mode!=="plane"&&(e.alive||e.rd)){let d=m=>0;this.drawOnly(t,e)}let o=this._L||(this._L=[]);o.length=0;let a=this._sp||(this._sp=new zn(Vi(),1.4));for(let d of t.A){if(d===e||d.mode==="plane"||d.rx===void 0)continue;if(!d.alive&&(!d.rd||t.t-d.dieT>28)){d.rig&&t.t-d.dieT>28&&(d.rig=d.rd=null);continue}let m=Math.hypot(d.rx-r.position.x,d.rz-r.position.z,(d.ry_-r.position.y)*.5);if(m>340*(this.zm>1?1.4:1)){d.rig=d.alive?null:d.rig;continue}a.center.set(d.rx,d.ry_+.9,d.rz),a.radius=d.mode==="chute"?6:1.4;let x=this.fru.intersectsSphere(a);!x&&m>22||o.push([m,d,x])}o.sort((d,m)=>d[0]-m[0]);let l=this.q?22:13;for(let d=0;d<o.length&&d<l;d++)this.actor(t,o[d][1],n,e,o[d][2],o[d][0]);e.mode!=="plane"&&this.items(t,e);for(let d of t.boxes)(d.vt??(d.vt=t.t))<t.t-1.5&&Math.hypot(d.x-e.x,d.z-e.z)<90&&this.props.put("box",[d.x,d.y,d.z],Gi(d.a),1,[1,0,0,0],1);for(let d of t.nade)this.props.put(d.k,[d.x,d.y,d.z],de(Ic(d.sp||0),Ko((d.sp||0)*.7)),1,[1,0,0,0],1);let c=t.plane;c.on&&this.props.put("plane",[c.x,c.y,c.z],Gi(c.a),1,[1,0,0,0],0);let h=t.drop;if(h){if(h.t<14){let d=h.t-6;this.props.put("plane",[h.x+Math.sin(h.a)*d*60,192,h.z+Math.cos(h.a)*d*60],Gi(h.a),1,[1,0,0,0],0)}h.t>6&&(this.props.put("drop",[h.x,h.y,h.z],Gi(h.a),1,[1,0,0,0],1),h.on===1&&this.props.put("chute",[h.x,h.y+1.6,h.z],Gi(h.a),1.15,[1,0,0,0],0),h.t<150&&this.fr%3===0&&this.fx.add(0,h.x,h.y+1.3,h.z,(Math.random()-.5)*.8+.5,3+Math.random(),.3,.5,2.6,4,[.85,.12,.1],.55,0,.2))}for(let d of t.smokes)if(Math.hypot(d.x-r.position.x,d.z-r.position.z)<160&&Math.random()<n*(d.t<2?26:10)){let m=Math.random()*6.28,x=Math.random()*2.2;this.fx.add(0,d.x+Math.cos(m)*x,d.y+.5+Math.random()*1.6,d.z+Math.sin(m)*x,Math.cos(m)*.9,.35,Math.sin(m)*.9,.8,3.1,4.2,[.95,.97,1],.92,0,.6)}for(let d of t.bul){if(!d.tr||d.t<.02)continue;let m=Math.hypot(d.vx,d.vy,d.vz),x=Math.min(d.a===e?9:14,m*d.t*.8);Math.hypot(d.x-r.position.x,d.z-r.position.z)<260&&this.fx.trail([d.x,d.y,d.z],[-d.vx/m*x,-d.vy/m*x,-d.vz/m*x],.018+22e-5*Math.hypot(d.x-r.position.x,d.z-r.position.z),.02,[1.4,1.1,.7],.5)}this.fx.step(n,r.position),this.crowd.end(this.r),this.props.end();let f=t.zone;Je.uZn.value.set(f.x,f.z,Math.max(.5,f.r),0),this.zw.visible=f.r<650&&this.zm<2,Je.uPl.value.set(e.rx,e.ry_,e.rz,e.mode==="ground"?this.sc.gR:0),this.sc.gr.visible=e.mode==="ground",this.sc.update(r,this.fo,this.zm,this.span,this.q>0),(this.q||this.fr%2)&&this.sh.render(this.fo);let u=this.r;u.clear(),u.render(this.scene,r)}drawOnly(t,e){let n=e.rd,s=0;e._no=1;let r=e.rig;if(!r)return;let o=this.fr,a=r.update,l=e.rd&&e.rd.step;r.update=()=>{},n&&(n.step=()=>{});let c=e.mz,h=e.hand;this.actor(t,e,0,e,1,1),r.update=a,n&&(n.step=l),e.mz=c,e.hand=h}};function qp(i,t){let s=new an(192,96),r=new Pi,o=new Wr(i.pj,i.pb,r,new Pi),a={},l=i.r,c=new bs(-1,1,.5,-.5,.1,20),h=new Uint8Array(18432*4),f=4e3,u=Je.uCam.value.clone(),d=Je.uFi.value,m=Je.uFl.value.w;Je.uFi.value=1,Je.uFl.value.w=0;for(let x of t){o.begin();let p=[1,0,0,0],g=i.pj.m,y=/^(ar|ak|smg|sniper|shotgun|dmr|pistol|supp|ext)$/.test(x)?[0,0,0,1]:Gi(-.75),M=[x==="ext"?"ar_mag":x==="vest"||x==="helm"?x+2:x==="pack"?"pack2":x];Ft[x]&&(g[x+"_mag"]&&M.push(x+"_mag"),g[x+"_bolt"]&&M.push(x+"_bolt"));for(let P of M)o.put(P,[0,f,0],y,1,p,0);o.end();let b=new Un,w=Vi();for(let P of M){let D=o.B[P],U=D.o.geometry.attributes.position,z=new re().fromArray(D.o.instanceMatrix.array);for(let N=0;N<U.count;N+=3)b.expandByPoint(w.set(U.getX(N),U.getY(N),U.getZ(N)).applyMatrix4(z))}let v=b.getSize(Vi()),S=b.getCenter(Vi()),E=Math.max(v.z,v.y*2)*.54;c.left=-E,c.right=E,c.top=E/2,c.bottom=-E/2,c.updateProjectionMatrix(),c.position.set(S.x-6,S.y+(Ft[x]?0:1.6),S.z),c.lookAt(S),c.updateMatrixWorld(),Je.uCam.value.copy(c.position),l.setRenderTarget(s),l.setClearColor(0,0),l.clear(),l.render(r,c),l.readRenderTargetPixels(s,0,0,192,96,h);let T=document.createElement("canvas");T.width=192,T.height=96;let C=T.getContext("2d"),L=C.createImageData(192,96);for(let P=0;P<96;P++)L.data.set(h.subarray((95-P)*192*4,(96-P)*192*4),P*192*4);C.putImageData(L,0,0),a[x]=T}return l.setRenderTarget(null),s.dispose(),Je.uCam.value.copy(u),Je.uFi.value=d,Je.uFl.value.w=m,a}var Vu={العب:"العبي",اقفز:"اقفزي",استعمل:"استعملي",أسعف:"أسعفي",افتح:"افتحي",اختار:"اختاري",تنزل:"تنزلي",اكبس:"اكبسي",روح:"روحي",كمّل:"كمّلي",خليك:"خليكي",ازحف:"ازحفي",حرّك:"حرّكي",بتركض:"بتركضي",لف:"لفّي",اسحب:"اسحبي",خود:"خدي",صوّب:"صوّبي",صيب:"صيبي",تسحب:"تسحبي",فيك:"فيكي",إنت:"إنتِ",كابس:"كابسة",اقعد:"اقعدي",عالج:"عالجي",تتعالج:"تتعالجي",اطلع:"اطلعي",استنى:"استني",دوّر:"دوّري",فتّش:"فتّشي",المس:"المسي",لتحط:"لتحطي",تخلص:"تخلصي",بتبعد:"بتبعدي",بتنزل:"بتنزلي",تلقّم:"تلقّمي",تسعف:"تسعفي",تراقب:"تراقبي",جاهز:"جاهزة"},Xu=0,Yp=i=>Xu=i,As=i=>!Xu||!i?i:String(i).replace("آخر واحد واقف","آخر وحدة واقفة").replace(/[\u0621-\u0652]+/g,t=>Vu[t]||(t[0]==="و"&&Vu[t.slice(1)]?"و"+Vu[t.slice(1)]:t)),Zp=i=>{if(!Xu)return;let t=document.createTreeWalker(i,4);for(;t.nextNode();){let e=t.currentNode,n=As(e.data);n!==e.data&&(e.data=n)}},lt=(i,t=document)=>t.querySelector(i),Wu=i=>{let t=document.createElement("div");return t.innerHTML=i,t.firstElementChild},Wi=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},ir=(i,t)=>{t=!!t,i._v!==t&&(i._v=t,i.classList.toggle("hide",!t))},$n=(i,t,e)=>{let n="_c"+t;e=!!e,i[n]!==e&&(i[n]=e,i.classList.toggle(t,e))},P_=i=>Ft[i.k]?Ft[i.k].n:qe[i.k].n+(i.l?" مستوى "+i.l:""),Dc=class{constructor(t,e){this.ic=t,this.on=e,this.mm=lt("#mm").getContext("2d"),this.cp=lt("#cp canvas").getContext("2d"),this.t=0,this.lsK="",this.wpK="",this.nm=new Map}mapImg(t){let n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d"),r=s.createImageData(1024,1024),o=1200/1024;for(let l=0;l<1024;l++)for(let c=0;c<1024;c++){let h=(c+.5)*o-600,f=(l+.5)*o-600,u=t.terr(h,f),d=t.terr(h+3,f),m=t.terr(h,f+3),x,p,g;if(u<0){let _=ie(1+u/12,0,1);x=34+_*52,p=62+_*72,g=74+_*64}else{let _=ie(1+(d-u+(m-u))*.16,.55,1.4),M=ie(u/48,0,1);x=(118+M*62)*_,p=(122+M*34)*_,g=(78+M*36)*_,u<2&&(x=196*_,p=182*_,g=142*_)}let y=(l*1024+c)*4;r.data[y]=x,r.data[y+1]=p,r.data[y+2]=g,r.data[y+3]=255}s.putImageData(r,0,0);let a=l=>(l+600)/o;s.fillStyle="#39502c70";for(let l of t.trees)l.k!==3&&(s.beginPath(),s.arc(a(l.x),a(l.z),2.3,0,7),s.fill());s.lineJoin=s.lineCap="round";for(let[l,c]of[[7,"#5a533f"],[4.5,"#d9cba4"]]){s.strokeStyle=c;for(let h of t.roads)s.lineWidth=l*h.w/2.6,s.beginPath(),h.P.forEach(([f,u],d)=>d?s.lineTo(a(f),a(u)):s.moveTo(a(f),a(u))),s.stroke()}for(let l of t.homes){s.save(),s.translate(a(l.x),a(l.z)),s.rotate(-l.yaw),s.fillStyle="#f4efe2",s.strokeStyle="#2a2a24",s.lineWidth=1;let c=l.w/o,h=l.d/o;s.fillRect(-c/2,-h/2,c,h),s.strokeRect(-c/2,-h/2,c,h),s.restore()}this.map=n}dot(t,e,n,s,r,o){t.save(),t.translate(e,n),t.rotate(Math.PI-s),t.fillStyle=r,t.strokeStyle="#000a",t.lineWidth=o*.25,t.beginPath(),t.moveTo(0,-o*1.5),t.lineTo(o,o),t.lineTo(0,o*.5),t.lineTo(-o,o),t.closePath(),t.stroke(),t.fill(),t.restore()}zones(t,e,n,s,r){let o=s.zone;if((s.t>40||!s.plane.on)&&(o.r<690&&(t.strokeStyle="#4b8dff",t.lineWidth=r*1.3,t.beginPath(),t.arc(e(o.x),e(o.z),Math.max(0,o.r/n),0,7),t.stroke()),o.mode!=="end"&&(t.strokeStyle="#fff",t.lineWidth=r,t.beginPath(),t.arc(e(o.nx),e(o.nz),Math.max(1,o.nr/n),0,7),t.stroke())),s.plane.on){let a=s.plane;t.strokeStyle="#fff9",t.setLineDash([r*5,r*4]),t.lineWidth=r,t.beginPath(),t.moveTo(e(a.sx),e(a.sz)),t.lineTo(e(a.sx+a.dx*1520),e(a.sz+a.dz*1520)),t.stroke(),t.setLineDash([])}s.drop&&(t.fillStyle="#f0b23a",t.fillRect(e(s.drop.x)-r*3,e(s.drop.z)-r*3,r*6,r*6))}mini(t,e,n,s,r){let o=this.mm,a=e.mode==="plane"?420:e.mode==="dive"?260:130,l=a*2/256,c=1200/1024;o.fillStyle="#223e4a",o.fillRect(0,0,256,256);let h=(e.x+600-a)/c,f=(e.z+600-a)/c,u=a*2/c;o.drawImage(this.map,h,f,u,u,0,0,256,256);let d=p=>(p-e.x)/l+128,m=p=>(p-e.z)/l+128,x=null;o.save(),this.zones2(o,d,m,l,t,2),o.restore();for(let p of t.A)if(p.bot&&p.alive&&p.mode!=="plane"&&p!==e&&t.t-(p.shotT||-9)<1.2){let g=ie(d(p.x),8,248),y=ie(m(p.z),8,248);Math.hypot(p.x-e.x,p.z-e.z)<220&&(o.fillStyle="#ff4433",o.beginPath(),o.arc(g,y,6,0,7),o.fill())}r&&(o.fillStyle="#f0b23a",o.beginPath(),o.arc(ie(d(r[0]),6,250),ie(m(r[1]),6,250),6,0,7),o.fill()),n&&n.alive&&this.dot(o,ie(d(n.x),10,246),ie(m(n.z),10,246),n.yaw,"#48c78e",8),this.dot(o,128,128,s,"#fff",9)}zones2(t,e,n,s,r,o){let a=r.zone;if(a.r<690&&(t.strokeStyle="#4b8dff",t.lineWidth=o*1.6,t.beginPath(),t.arc(e(a.x),n(a.z),Math.max(0,a.r/s),0,7),t.stroke()),a.mode!=="end"){t.strokeStyle="#fff",t.lineWidth=o,t.beginPath(),t.arc(e(a.nx),n(a.nz),Math.max(1,a.nr/s),0,7),t.stroke();let l=Math.hypot(a.nx-e.x||0,0)}if(r.drop&&(t.fillStyle="#f0b23a",t.fillRect(ie(e(r.drop.x),4,252)-5,ie(n(r.drop.z),4,252)-5,10,10)),r.plane.on){let l=r.plane;t.strokeStyle="#fffb",t.setLineDash([9,7]),t.lineWidth=2,t.beginPath(),t.moveTo(e(l.sx),n(l.sz)),t.lineTo(e(l.sx+l.dx*1520),n(l.sz+l.dz*1520)),t.stroke(),t.setLineDash([])}}line(t,e,n,s,r){}compass(t){let e=this.cp,n=((Math.PI-t)*57.2958%360+360)%360;e.clearRect(0,0,600,52),e.textAlign="center";let s={0:"شمال",45:"ش ق",90:"شرق",135:"ج ق",180:"جنوب",225:"ج غ",270:"غرب",315:"ش غ"};for(let r=Math.ceil((n-62)/15)*15;r<n+62;r+=15){let o=300+(r-n)*4.8,a=(r%360+360)%360,l=1-Math.abs(r-n)/66;e.globalAlpha=l,e.fillStyle="#fff",e.shadowColor="#000",e.shadowBlur=4,s[a]?(e.font="700 21px Plex",e.fillText(s[a],o,25)):(e.font="500 16px Plex",e.fillText(a,o,24)),e.fillRect(o-1,31,2,7)}e.globalAlpha=1,e.fillStyle="#f0b23a",e.beginPath(),e.moveTo(300,40),e.lineTo(293,51),e.lineTo(307,51),e.fill()}gun(t,e){let n=e.guns.map((s,r)=>s?s.k+(s.sc||""):"-").join()+e.cur;if(n!==this.wpK){this.wpK=n;let s=lt("#wp");s.innerHTML="",e.guns.forEach((r,o)=>{if(!r)return;let a=document.createElement("button");a.className="w"+(o===2?" p":"")+(o===e.cur?" on":"");let l=document.createElement("canvas");l.width=192,l.height=96,l.getContext("2d").drawImage(this.ic[r.k],0,0),a.append(l,document.createElement("b"),document.createElement("i")),a.dataset.i=o,a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.on.sel(o)}),s.append(a)})}for(let s of lt("#wp").children){let r=e.guns[s.dataset.i];r&&(Wi(s.children[1],r.n),Wi(s.children[2],e.inv[Ft[r.k].a]||0),$n(s,"lo",r.n<=oo(r)*.25))}}list(t,e,n){let s=n.map(o=>o.id+":"+o.n).join();if(s===this.lsK)return;this.lsK=s;let r=lt("#ls");r.innerHTML="";for(let o of n){let a=document.createElement("button"),l=document.createElement("canvas");l.width=96,l.height=48;let c=this.ic[o.k];c&&l.getContext("2d").drawImage(c,0,0,96,48);let h=document.createElement("b");h.textContent=Ft[o.k]||qe[o.k].gear||o.n===1?"":o.n,a.append(l,document.createTextNode(P_(o)),h),Ft[o.k]&&(a.className="g"),a.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.on.take(o)}),r.append(a)}}feed(t,e,n,s){let r=lt("#kf"),o=document.createElement("div"),a=Ft[n]?Ft[n].n:{frag:"قنبلة",zone:"المنطقة",fall:"وقعة",fist:"بوكس"}[n]||"";for(o.textContent=t&&t!==e?`${t.name} ${t.tag==="l"?"قتلت":"قتل"} ${e.name} (${a})`:`${e.name} ${e.tag==="l"?"ماتت":"مات"} ${n==="zone"?"برا المنطقة":n==="fall"?"من وقعة":""}`,s&&(o.className="m"),r.append(o);r.children.length>4;)r.firstChild.remove();setTimeout(()=>o.remove(),6500)}msg(t,e="",n=2.4,s){let r=lt("#ms");r.innerHTML="";let o=document.createElement("b"),a=document.createElement("span");o.textContent=As(t),a.textContent=As(e),r.append(o,a),r.className=s?"k":"",clearTimeout(this.mt),this.mt=setTimeout(()=>r.innerHTML="",n*1e3)}mark(t,e){let n=lt("#hm");n.classList.remove("hit"),n.classList.toggle("hd",t===0||!!e),n.offsetWidth,n.classList.add("hit")}hurt(t,e){if(!t)return;let n=document.createElement("i"),s=Math.atan2(-t[0],-t[2]);n.style.transform=`rotate(${Hn(e-s)}rad)`,lt("#dir").append(n),requestAnimationFrame(()=>requestAnimationFrame(()=>n.style.opacity=0)),setTimeout(()=>n.remove(),1300)}frame(t,e,n,s,r){this.t-=r;let o=this.t<=0;o&&(this.t=.1);let a=e.boost>0;if(lt("#hp b").style.width=ie(e.hp,0,100)+"%",o){$n(lt("#hp"),"lo",e.hp<30&&!e.down),$n(lt("#hp"),"dw",e.down),lt("#hp u").style.width=e.boost+"%",Wi(lt("#nA"),t.alive()),Wi(lt("#nK"),e.kills),this.gun(t,e),this.compass(s.yaw),this.mini(t,e,n,s.yaw,s.mark);for(let[v,S]of[["#aH","helm"],["#aV","vest"]]){let E=lt(v),T=e[S];$n(E,"y",T),$n(E,"k",T&&T.d<eo[S][T.l]*.3),Wi(E.children[1],T?T.l:"")}let x=t.zone,p=lt("#zt"),g=v=>(v=Math.max(0,Math.ceil(v)),(v/60|0)+":"+String(v%60).padStart(2,"0")),y=Math.hypot(e.x-x.nx,e.z-x.nz)-x.nr;Wi(p,t.o.free?"تدريب":x.mode==="wait"?`بتضيق بعد ${g(x.t)}`:x.mode==="go"?`عم تضيق ${g(x.t)}`:"آخر دائرة"),$n(p,"r",e.out||x.mode==="go"&&y>0),lt("#zv").style.opacity=e.out&&e.alive?.16:0;let _=lt("#mt");ir(_,n),n&&(Wi(_.firstChild,n.name+(n.alive?n.down?n.tag==="l"?" وقعت! أسعفها":" وقع! أسعفيه":"":n.tag==="l"?" ماتت":" مات")),_.querySelector("b").style.width=(n.alive?n.hp:0)+"%",$n(_,"dw",n.down));let M=["aid","medkit","bandage","drink"].filter(v=>e.inv[v]),b=this.hk=e.hp>=75?e.inv.drink?"drink":e.hp<92&&e.inv.medkit?"medkit":null:e.inv.aid?"aid":e.inv.medkit?"medkit":e.inv.bandage?"bandage":null;ir(lt("#bH"),M.length&&e.mode==="ground"&&!e.down),Wi(lt("#bH small"),b?e.inv[b]:M.length),$n(lt("#bH"),"pu",e.hp<50&&b);let w=this.nk=e.inv.frag?"frag":e.inv.smoke?"smoke":null;ir(lt("#bG"),w&&e.mode==="ground"&&!e.down),w&&Wi(lt("#bG small"),e.inv[w]+(w==="smoke"?" د":"")),$n(lt("#bC"),"on",e.stance===1),$n(lt("#bZ"),"on",e.stance===2)}$n(lt("#hud"),"air",e.mode!=="ground"||e.swim),$n(lt("#hud"),"off",!e.alive),$n(lt("#bA"),"on",s.ads);let l=e.act,c=lt("#ac"),h=l&&/reload|heal|revive/.test(l.n);ir(c,h),h&&(Wi(c.firstChild,As(l.n==="reload"?"عم تلقّم":l.n==="revive"?"عم تسعف":qe[l.k].n)),c.querySelector("b").style.width=ie(l.t/l.d,0,1)*100+"%");let f=t.gun(e),u=f&&Ft[f.k],d=lt("#cr"),m=e.alive&&e.mode==="ground"&&!e.down&&!e.swim&&!(e.ads>.5&&!(u&&u.pel));if(ir(d,m),m){let x=(u?(u.hip+Math.hypot(e.vx,e.vz)*.3+e.bloom*.55+(e.air?4:0))*[1,.8,.62][e.stance]:1)*.01745*.75*s.ppr+3;this.sp=(this.sp||x)+(x-(this.sp||x))*Math.min(1,r*16);let[p,g,y,_]=d.children;p.style.transform=`translateX(${-this.sp-9}px)`,g.style.transform=`translateX(${this.sp}px)`,y.style.transform=`translateY(${-this.sp-9}px)`,_.style.transform=`translateY(${this.sp}px)`;let M=s.foe?"#ff5747":"#fff";if(d._k!==M){d._k=M;for(let b of d.children)b.style.background=M}}ir(lt("#sc"),s.scoped),ir(lt("#rd"),e.ads>.8&&f&&f.sc==="rds"&&e.alive),lt("#vg").style.opacity=e.alive?ie((55-e.hp)/70,0,.75)+(e.down?.2:0)+Math.max(0,.35-(t.t-e.hurtT)):0}name(t,e){let n=this.nm.get(t.id);if(n||(n=document.createElement("div"),n.className="nm",n.textContent=t.name,lt("#wm").append(n),this.nm.set(t.id,n)),!e){n.style.display="none";return}n.style.display="",n.style.transform=`translate(${e[0]}px,${e[1]}px) translate(-50%,-100%)`}bag(t,e,n){let s=lt("#pop"),r=t.weight(e),o=ma[e.pack];s.innerHTML="";let a=Wu(`<div class="ps" id="bagp"><header><h2>الشنطة</h2><button class="x" aria-label="إغلاق">✕</button></header><div class="bg"><section><small>${Math.round(r)} من ${o}</small><div class="cap"><b style="width:${Math.min(100,r/o*100)}%"></b></div><div id="bi"></div></section><section id="bw"></section></div></div>`);s.append(a),lt(".x",a).onclick=n;let l=(h,f,u,d)=>{let m=Wu('<div class="it"><canvas width="116" height="64"></canvas><span></span></div>'),x=this.ic[h];x&&m.firstChild.getContext("2d").drawImage(x,-3,0,122,64);let p=document.createElement("b"),g=document.createElement("small");p.textContent=f,g.textContent=u,m.children[1].append(p,g);for(let[y,_,M]of d){let b=document.createElement("button");b.textContent=y,M&&(b.className="y"),b.onclick=()=>{_(),this.bag(t,e,n)},m.append(b)}return m},c=Object.keys(e.inv).sort((h,f)=>(qe[h].t?0:1)-(qe[f].t?0:1));c.length||lt("#bi").append(Wu('<p class="cr" style="padding:10px 0">فاضية، فتّش البيوت.</p>'));for(let h of c){let f=qe[h],u=e.inv[h];lt("#bi").append(l(h,f.n,"×"+u,[...f.t?[["استعمل",()=>{t.heal(e,h),n()},1]]:[],["ارمي",()=>t.dropInv(e,h,/\d/.test(h)?Math.min(u,30):1)]]))}e.guns.forEach((h,f)=>{if(!h)return;let u=Ft[h.k];lt("#bw").append(l(h.k,u.n,[qe[u.a].n,h.sc&&!u.sc?qe[h.sc].n:"",h.supp?"كاتم":"",h.ext?"مخزن موسّع":""].filter(Boolean).join("، "),[["ارمي",()=>t.dropGun(e,f)]]))});for(let h of["helm","vest"])e[h]&&lt("#bw").append(l(h,qe[h].n+" مستوى "+e[h].l,"باقي "+Math.max(0,Math.round(e[h].d/eo[h][e[h].l]*100))+"%",[]));e.pack&&lt("#bw").append(l("pack","شنطة مستوى "+e.pack,"بتوسع "+o,[]))}big(t,e,n,s,r,o,a){let l=lt("#pop"),c=lt("#map canvas");c||(l.innerHTML='<div class="ps" id="map"><canvas width="1024" height="1024"></canvas><aside></aside><button class="x" aria-label="إغلاق">✕</button></div>',c=lt("#map canvas"),lt("#map .x").onclick=a,c.addEventListener("pointerdown",d=>{o(d,c)}),lt("#map aside").innerHTML="<b>الخريطة</b><br>المس مكان لتحط علامة.<br><br>الأبيض: الدائرة الجاية<br>الأزرق: المنطقة هلأ<br>الأصفر: صندوق الإمداد");let h=c.getContext("2d"),f=1200/1024,u=d=>(d+600)/f;h.drawImage(this.map,0,0),h.textAlign="center",h.font="700 24px Plex";for(let d of Oe)h.lineWidth=5,h.strokeStyle="#000b",h.strokeText(d.n,u(d.x),u(d.z-d.r)+2),h.fillStyle="#fff",h.fillText(d.n,u(d.x),u(d.z-d.r)+2);this.zones(h,u,f,t,2.5),r&&(h.fillStyle="#f0b23a",h.beginPath(),h.arc(u(r[0]),u(r[1]),9,0,7),h.fill(),h.lineWidth=3,h.strokeStyle="#000",h.stroke()),n&&n.alive&&this.dot(h,u(n.x),u(n.z),n.yaw,"#48c78e",12),this.dot(h,u(e.x),u(e.z),s,"#fff",13)}};var oe,Cs,Nc,jo,qu,Jp,$p,Yu={},Zu=(i,t)=>{let e=oe.createBufferSource(),n=oe.createBiquadFilter(),s=oe.createGain();return e.buffer=jo,e.loop=!0,n.type=i,n.frequency.value=t,s.gain.value=0,e.connect(n),n.connect(s),s.connect(Cs),e.start(),{f:n,g:s}},Qo=i=>{if(!oe.createStereoPanner)return Cs;let t=oe.createStereoPanner();return t.pan.value=Math.max(-1,Math.min(1,i||0)),t.connect(Cs),t},ue=(i,t,e,n,s,r,o,a=1,l=0)=>{let c=oe.createBufferSource(),h=oe.createBiquadFilter(),f=oe.createGain();c.buffer=jo,h.type=n,h.Q.value=a,h.frequency.setValueAtTime(s,i),r&&h.frequency.exponentialRampToValueAtTime(r,i+e),l?(f.gain.setValueAtTime(1e-4,i),f.gain.linearRampToValueAtTime(t,i+l)):f.gain.setValueAtTime(t,i),f.gain.exponentialRampToValueAtTime(4e-4,i+e),c.connect(h),h.connect(f),f.connect(typeof o=="object"?o:Qo(o)),c.start(i,Math.random()*1.5),c.stop(i+e+.02)},ge=(i,t,e,n,s,r="sine",o=0)=>{let a=oe.createOscillator(),l=oe.createGain();a.type=r,a.frequency.setValueAtTime(n,i),s&&a.frequency.exponentialRampToValueAtTime(s,i+e),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(t,i+.004),l.gain.exponentialRampToValueAtTime(4e-4,i+e),a.connect(l),l.connect(typeof o=="object"?o:Qo(o)),a.start(i),a.stop(i+e+.02)},jp=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(e,t+.0015),i.gain.setTargetAtTime(0,t+.0015+n,s)},Rs=(i,t,e,n,s,r,o,a,l=.7)=>{let c=oe.createBufferSource(),h=oe.createBiquadFilter(),f=oe.createGain(),u=i+e+n*6.5;c.buffer=jo,h.type=s,h.Q.value=l,h.frequency.setValueAtTime(r,i),o&&h.frequency.setTargetAtTime(o,i+e,n*1.3),jp(f,i,t,e,n),c.connect(h),h.connect(f),f.connect(a),c.start(i,Math.random()*1.5),c.stop(Math.min(u,i+1.9))},Qp=(i,t,e,n,s,r,o)=>{let a=oe.createOscillator(),l=oe.createGain();a.frequency.setValueAtTime(s,i),a.frequency.setTargetAtTime(r,i,n*.8),jp(l,i,t,e,n),a.connect(l),l.connect(o),a.start(i),a.stop(i+e+n*6.5)},I_={step:1.9,reload:1.2,mark:2.6,head:2.4,kill:2,hurt:1.5,flesh:1.3,whiz:4,pick:2.5,heal:2,zone:1.5,win:1.6,imp:4,ping:1.6,whoosh:2,splash:1.6,cloth:1.5,bolt:2,sw:2.2,jump:2,bounce:1.4},L_=1,D_={ar:[.8,.11,130,3200,.5],ak:[.95,.13,100,2500,.6],smg:[.6,.08,170,3800,.3],dmr:[1,.14,110,3e3,.75],sniper:[1.25,.2,70,2400,1.3],shotgun:[1.2,.22,65,1700,.8],pistol:[.65,.09,190,3600,.32]},Kp={step:(i,t,e,n)=>{n==="w"?(ge(i,t*.5,.07,130,70,"sine",e),ue(i,t*.3,.05,"lowpass",1200,400,e)):n==="s"?(ue(i,t*.8,.07,"bandpass",1500,700,e,1.2),ge(i,t*.3,.05,95,60,"sine",e)):(ue(i,t*1.1,.12,"bandpass",900,380,e,.8),ue(i+.02,t*.22,.09,"highpass",3200,2600,e),ge(i,t*.35,.07,105,62,"sine",e))},land:(i,t,e)=>{ge(i,t,.16,90,42,"sine",e),ue(i,t*.6,.14,"lowpass",900,200,e)},jump:(i,t,e)=>ue(i,t*.3,.12,"bandpass",700,1100,e),cloth:(i,t,e)=>ue(i,t*.3,.16,"bandpass",1900,900,e,.8,.03),reload:(i,t,e)=>{ue(i+.18,t*.5,.03,"highpass",2600,0,e),ge(i+.18,t*.2,.04,900,500,"square",e),ue(i+.7,t*.2,.15,"bandpass",1500,800,e),ue(i+1.42,t*.6,.04,"highpass",2200,0,e),ge(i+1.42,t*.3,.05,480,260,"square",e),ue(i+1.8,t*.45,.03,"highpass",3e3,0,e),ue(i+1.9,t*.6,.035,"highpass",2400,0,e)},bolt:(i,t,e)=>{ue(i+.16,t*.4,.035,"highpass",2800,0,e),ue(i+.34,t*.3,.06,"bandpass",2200,1500,e),ue(i+.62,t*.5,.035,"highpass",2300,0,e)},sw:(i,t,e)=>{ue(i,t*.3,.14,"bandpass",1700,800,e,.8,.03),ue(i+.16,t*.3,.03,"highpass",2600,0,e)},dry:(i,t)=>{ue(i,t*.5,.02,"highpass",3200),ge(i,t*.14,.03,1400,900,"square")},pick:(i,t)=>{ue(i,t*.3,.08,"bandpass",1600,2600,0,1),ge(i+.03,t*.1,.07,620,880,"triangle")},whiz:(i,t,e)=>{ue(i,t*.5,.16,"bandpass",3600,1300,e,5),ue(i,t*.5,.02,"highpass",5e3,0,e)},imp:(i,t,e)=>{ue(i,t*.5,.06,"bandpass",1800,600,e,.8)},ping:(i,t,e)=>{ge(i,t*.16,.25,2600+Math.random()*900,1900,"triangle",e),ue(i,t*.4,.03,"highpass",4e3,0,e)},flesh:(i,t,e)=>{ue(i,t*.6,.07,"lowpass",900,240,e),ge(i,t*.5,.06,150,70,"sine",e)},mark:(i,t)=>{ge(i,t*.16,.045,1900,1500,"square")},head:(i,t)=>{ge(i,t*.2,.09,2500,2200,"triangle"),ge(i+.03,t*.15,.12,3300,0,"sine")},kill:(i,t)=>{ge(i,t*.3,.12,520,0,"triangle"),ge(i+.07,t*.3,.26,780,0,"triangle")},hurt:(i,t)=>{ge(i,t*.6,.13,120,55),ue(i,t*.5,.1,"lowpass",700,180)},boom:(i,t,e)=>{ge(i,t*1.4,.5,75,24,"sine",e),ue(i,t*1.3,.28,"lowpass",3500,200,e);let n=Qo(e);n.connect(Nc),Rs(i+.03,t*.9,.1,.4,"lowpass",900,120,n),Qp(i+.02,t*.5,.08,.3,60,32,n);for(let s=0;s<8;s++)ue(i+.3+Math.random()*.8,t*.1,.04,"highpass",2800,0,e)},bounce:(i,t,e)=>{ge(i,t*.3,.06,420,260,"triangle",e),ue(i,t*.3,.03,"highpass",2e3,0,e)},pin:(i,t)=>{ue(i,t*.4,.03,"highpass",4200),ge(i+.02,t*.12,.2,3100,2700,"triangle")},smoke:(i,t,e)=>ue(i,t*.6,2.6,"bandpass",2600,1400,e,.6,.1),whoosh:(i,t,e)=>ue(i,t*.5,.16,"bandpass",500,1300,e,1,.05),punch:(i,t,e)=>{ge(i,t,.1,140,50,"sine",e),ue(i,t*.6,.07,"lowpass",1300,300,e)},splash:(i,t,e)=>{ue(i,t*.5,.4,"bandpass",1500,400,e,.7)},chute:(i,t)=>{ue(i,t,.45,"lowpass",500,1900),ge(i+.28,t*.6,.25,80,40)},heal:(i,t)=>{for(let e=0;e<4;e++)ue(i+e*.55+.1,t*.22,.3,"bandpass",2300,1300,0,.8,.08)},sip:(i,t)=>{ge(i+.2,t*.12,.05,1500,700,"triangle"),ue(i+.25,t*.3,.3,"highpass",4500,3e3);for(let e=0;e<3;e++)ge(i+1+e*.5,t*.12,.1,260,170)},ok:(i,t)=>{ge(i,t*.14,.1,700,0,"triangle"),ge(i+.08,t*.14,.18,1050,0,"triangle")},tap:(i,t)=>ge(i,t*.1,.05,700,520,"triangle"),zone:(i,t)=>{ge(i,t*.3,.5,330,0,"triangle"),ge(i+.25,t*.3,.8,247,0,"triangle")},win:(i,t)=>[392,523,659,784].forEach((e,n)=>{ge(i+n*.16,t*.3,1.2,e,0,"triangle"),ge(i+n*.16,t*.12,1.2,e/2,0,"sine")}),lose:(i,t)=>[392,330,262].forEach((e,n)=>ge(i+n*.22,t*.25,.8,e,0,"triangle")),beat:(i,t)=>{ge(i,t*.8,.12,62,40),ge(i+.17,t*.55,.12,56,38)}},xe={vol:.9,unlock(){if(oe){oe.state==="suspended"&&oe.resume();return}try{oe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Cs=oe.createGain(),Cs.gain.value=this.vol;let i=oe.createWaveShaper(),t=oe.createGain(),e=new Float32Array(1025);for(let s=0;s<1025;s++)e[s]=Math.tanh((s/512-1)*4);i.curve=e,t.gain.value=1/4,Cs.connect(t),t.connect(i),i.connect(oe.destination),Nc=oe.createGain();for(let[s,r,o,a]of[[.15,.26,1500,-.6],[.27,.19,1e3,.55],[.44,.13,700,-.2]]){let l=oe.createDelay(1),c=oe.createBiquadFilter(),h=oe.createGain();l.delayTime.value=s,c.type="lowpass",c.frequency.value=o,h.gain.value=r,Nc.connect(l),l.connect(c),c.connect(h),h.connect(Qo(a))}jo=oe.createBuffer(1,oe.sampleRate*2,oe.sampleRate);let n=jo.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;qu=Zu("bandpass",600),Jp=Zu("lowpass",160),$p=Zu("bandpass",300)},set(i){this.vol=i,Cs&&(Cs.gain.value=i)},play(i,t=.5,e=0,n,s=.03){if(!oe||!this.vol||t<.012)return;let r=oe.currentTime;Yu[i]&&r-Yu[i]<s||(Yu[i]=r,Kp[i]&&Kp[i](r,t*(I_[i]||1),e,n))},gun(i,t,e,n){if(!oe||!this.vol)return;let s=t<1,r=oe.currentTime+Math.min(1.2,t/340),o=D_[i],a=1/(1+t/20),l=Math.exp(-t/210),c=Qo(e);if(n){if(t>70)return;Rs(r,.5*a,.004,.022,"bandpass",1500,600,c,.8),Rs(r,.22*a,.001,.006,"highpass",3e3,0,c),s&&Rs(r+.05,.1,.001,.006,"bandpass",2600,0,c,2);return}let h=o[0]*L_,f=Math.max(650,o[3]*Math.exp(-t/150)),u=oe.createGain();h*Math.max(a,l*.1)<.02||(u.gain.value=s?.55:.8*l,c.connect(u),u.connect(Nc),t<90&&Rs(r,h*a*.8,.003,.006,"highpass",o[3],0,c),t<420&&(Rs(r,h*a*1.15,.01,o[1]*.42,"lowpass",f*2.4,320,c),Qp(r,h*a*1.1,.008,o[1]*.5,o[2]*1.7,o[2]*.42,c)),Rs(r+.012,h*(.2*a+.42*l*Math.min(1,t/140+.3)),.02,o[4]*.26*(1+t/260),"lowpass",f*.6,150,c,.6),s&&Rs(r+.055,.16,.002,.008,"bandpass",2600,0,c,2))},frame(i){if(!oe)return;let t=oe.currentTime;qu.g.gain.setTargetAtTime(i.wind,t,.2),qu.f.frequency.setTargetAtTime(380+i.wind*1500,t,.2),Jp.g.gain.setTargetAtTime(i.eng,t,.3),$p.g.gain.setTargetAtTime(i.hum,t,.4)}};var N_="https://uitwqjlrogdzrbtygcaa.supabase.co",F_="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Fc=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(N_,F_,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("nafas-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),o=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!o||c.at>o.at)&&(o=c);let a=this.partner;this.partner=o,(!o||a&&a.cid!==o.cid)&&this.drop(),o&&(!a||a.cid!==o.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!o,a,o)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&(this.send("ping",performance.now()),this.best&&(this.best*=1.01))},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",[e,Date.now()]);return}if(t==="pong"){let n=(performance.now()-e[0])/1e3;if(this.rtt=this.rtt*.6+n*.4,this.me==="l"){let s=e[1]+n*500-Date.now();(this.best===void 0||n<this.best*1.15)&&(this.best=n,this.off=this.off===void 0?s:this.off*.5+s*.5)}return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){if(/^testroom/.test(this.room))return null;try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){if(!/^testroom/.test(this.room))try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};var ta=Object.keys(Ft),tm=["ground","dive","chute","plane"],em=["","reload","switch","bolt","throw","heal","punch","revive","pick"],bn=i=>Math.round(i*100)/100,cs=i=>Math.round(i*10)/10,Uc=class{constructor(t,e,n,s,r){if(this.n=t,this.S=e,this.me=n,this.mate=s,this.host=r,this.q=[],this.t=0,this.k=0,this.zt=0,this.last=performance.now(),r||(e.iid=5e5),e.live=1,s.own=0,!r)for(let o of e.A)o.bot&&(o.own=0)}pack(t){let e=t.guns[t.cur],n=t.guns[t.cur===0?1:0],s=t.act;return[t.id,bn(t.x),bn(t.y),bn(t.z),bn(t.yaw),bn(t.pitch),cs(t.vx),cs(t.vz),(t.aim?1:0)|(t.sprint?2:0)|(t.air?4:0)|(t.down?8:0)|(t.swim?16:0)|(t.ads>.5?32:0)|tm.indexOf(t.mode)<<6|t.stance<<8|(t.vest?t.vest.l:0)<<10|(t.helm?t.helm.l:0)<<12|t.pack<<14|(e?ta.indexOf(e.k)+1:0)<<16|(n?ta.indexOf(n.k)+1:0)<<20,Math.round(t.hp),s?em.indexOf(s.n):0,s?cs(s.d):0,t.cur,e?(e.sc?1:0)|(e.supp?2:0):0,s&&s.k||0]}unpack(t){let e=this.S.A[t[0]];if(!e||e.own||!e.alive)return;let n=t[8],s=performance.now();e.n={x:t[1],y:t[2],z:t[3],t:s},(e.nt===void 0||Math.hypot(e.x-t[1],e.z-t[3])>9||e.mode==="plane")&&(e.x=t[1],e.y=t[2],e.z=t[3]),e.nt=s,e.tyaw=t[4],e.tp=t[5],e.vx=t[6],e.vz=t[7],e.aim=n&1,e.sprint=n&2?1:0,e.air=n&4?1:0,e.down=n&8?1:0,e.swim=n&16?1:0,e.tads=n&32?1:0;let r=tm[n>>6&3];r==="chute"&&e.mode!=="chute"&&(e.cht=this.S.t),e.mode=r,e.stance=n>>8&3;let o=n>>10&3,a=n>>12&3;e.vest=o?{l:o,d:e.vest&&e.vest.l===o?e.vest.d:100}:null,e.helm=a?{l:a,d:e.helm&&e.helm.l===a?e.helm.d:100}:null,e.pack=n>>14&3;let l=n>>16&15,c=n>>20&15,h=t[12],f=(d,m,x)=>{let p=ta[m-1];if(!m){e.guns[d]=null;return}if((!e.guns[d]||e.guns[d].k!==p)&&(e.guns[d]=ks(p,1)),x!==void 0&&(e.guns[d].supp=x&2?1:0,!Ft[p].sc)){let g=x&1?"rds":null;!!e.guns[d].sc!=!!g&&(e.guns[d].sc=g)}};e.cur=l?h:-1,l&&f(h,l,t[13]),f(h===0?1:0,c),e.hp=t[9];let u=em[t[10]];u&&(!e.act||e.act.n!==u)?e.act={n:u,t:0,d:t[11]||1,k:t[14]||0,net:1,need:1}:u||(e.act=null)}smooth(t){let e=performance.now(),n=1-Math.exp(-t*11),s=1-Math.exp(-t*16);for(let r of this.S.A){if(r.own||!r.n||!r.alive)continue;let o=Math.min(.25,(e-r.n.t)/1e3);r.x+=r.vx*t,r.z+=r.vz*t,r.x+=(r.n.x+r.vx*o-r.x)*n,r.z+=(r.n.z+r.vz*o-r.z)*n,r.y+=(r.n.y-r.y)*n,r.yaw=Hn(r.yaw+Hn(r.tyaw-r.yaw)*s),r.pitch+=(r.tp-r.pitch)*s,r.ads+=Math.max(-t*5,Math.min(t*5,(r.tads||0)-r.ads)),r.act&&(r.act.t+=t,r.act.t>r.act.d&&(r.act=r.act.n==="heal"?{...r.act,t:r.act.d*.5}:null))}}ev([t,e,n,s,r]){let o=this.S,a=this.q;t==="shot"&&e.own?(!e.bot||Math.hypot(e.x-this.mate.x,e.z-this.mate.z)<320)&&this.n.send("f",[e.id,ta.indexOf(n),s.map(bn),r.map(l=>Math.round(l*1e4)/1e4)],1):t==="nethit"?a.push(["h",e.id,cs(n),s?s.id:-1,r.k,r.part,r.dir&&r.dir.map(bn),Math.round(r.D||0)]):t==="kill"&&e.own?a.push(["k",e.id,n?n.id:-1,s,r.dir?r.dir.map(bn):0,r.part,Math.round(r.D||0),e.dmg|0]):t==="gone"?a.push(["g",e]):t==="spawn"?a.push(["i",e.id,e.k,e.n,e.l,bn(e.x),bn(e.y),bn(e.z),bn(e.a),e.g]):t==="box"&&e?a.push(["b",bn(e.x),bn(e.y),bn(e.z),e.a,e.n]):t==="threw"&&e.own?a.push(["n",e.id,n.k,...[n.x,n.y,n.z,n.vx,n.vy,n.vz,n.t].map(bn)]):t==="revive"&&!e.own?a.push(["r",e.id]):t==="drop"&&this.host?a.push(["d",cs(e.x),cs(e.z),cs(e.g),e.a]):t==="down"&&e.own&&a.push(["w",e.id,n?n.id:-1,s])}send(t){let e=this.S;if(this.t-=t,this.zt-=t,this.q.length&&!(this.qt>performance.now())){this.qt=performance.now()+50;let s=this.q.splice(0,40);this.sq=(this.sq||0)+1,this.n.send("e",s)}if(this.t>0)return;this.t=this.n.direct()?.066:.11,this.k++;let n={p:[this.pack(this.me)]};if(this.host){let s=this.mate;if(e.A.filter(o=>o.bot&&o.alive&&o.own&&o.mode!=="plane").map(o=>[Math.hypot(o.x-s.x,o.z-s.z),o]).filter(o=>o[0]<380).sort((o,a)=>o[0]-a[0]).forEach(([o,a],l)=>{let c=l<6&&o<120?1:o<180?2:5;(this.k+a.id)%c===0&&n.p.push(this.pack(a))}),this.zt<=0){this.zt=.8;let o=e.zone;n.z=[o.x,o.z,o.r,o.nx,o.nz,o.nr,o.x0,o.z0,o.r0,o.sd,o.dps,o.t].map(cs).concat(o.mode,o.ph,cs(e.plane.s||0)),n.al=e.A.filter(a=>a.alive).map(a=>a.id)}}this.n.send("s",n,1)}got(t,e){let n=this.S,s=n.A;if(this.last=performance.now(),t==="s"){for(let r of e.p)this.unpack(r);if(e.z&&!this.host){let r=n.zone,o=e.z;if(["x","z","r","nx","nz","nr","x0","z0","r0","sd","dps","t"].forEach((l,c)=>r[l]=o[c]),r.mode!==o[12]&&!(r.mode==="hold"&&o[12]==="go")&&n.ev("zone",o[12]),r.mode=o[12],r.ph=o[13],n.plane.on){let l=n.plane,c=o[14]-(l.s||0);Math.abs(c)>12&&(l.s=o[14],l.x=l.sx+l.dx*l.s,l.z=l.sz+l.dz*l.s)}let a=new Set(e.al);for(let l of s)l.bot&&l.alive&&(a.has(l.id)?l.mis=0:(l.mis=(l.mis||0)+1)>2&&this.mk(l,null,"zone",0,1,0))}return}if(t==="f"){let r=s[e[0]],o=ta[e[1]];if(!r||!r.alive)return;r.aimT=n.t+1;let a=r.guns[r.cur];if(a&&a.k!==o)return;n.shoot(r,o,e[2],e[3],Ft[o],0,1),r.nf=n.t,n.ev("shot",r,o,e[2],e[3]),this.host&&n.noise(r,a&&a.supp?45:260);return}if(t==="e")for(let r of e){let o=r[0];if(o==="h"){let a=s[r[1]];if(a&&a.own&&a.alive){let l=s[r[3]]||null,c=r[5]===0?a.helm:r[5]===1?a.vest:null;c&&Ft[r[4]]&&(c.d-=r[2],c.d<=0&&(r[5]===0?a.helm=null:a.vest=null,n.ev("broke",a,r[5]))),n.hurt(a,r[2],l,r[4],r[5],r[6],r[7])}}else if(o==="k"){let a=s[r[1]];a&&a.alive&&(this.mk(a,s[r[2]]||null,r[3],r[4],r[5],r[6]),a.dmg=r[7])}else if(o==="g"){let a=n.items.get(r[1]);a&&n.unspawn(a)}else if(o==="i")n.items.has(r[1])||(n.live=0,n.spawn(r[2],r[5],r[6],r[7],{id:r[1],n:r[3],l:r[4],a:r[8],g:r[9]}),n.live=1);else if(o==="b")n.boxes.push({x:r[1],y:r[2],z:r[3],a:r[4],n:r[5]});else if(o==="n")n.nade.push({a:s[r[1]],k:r[2],x:r[3],y:r[4],z:r[5],vx:r[6],vy:r[7],vz:r[8],t:r[9],ghost:1});else if(o==="r"){let a=s[r[1]];a&&a.own&&a.down&&n.ev("revive",a,this.mate)}else if(o==="d")n.drop={x:r[1],z:r[2],y:190,g:r[3],t:0,a:r[4],on:1},n.ev("drop",n.drop);else if(o==="w"){let a=s[r[1]];a&&(a.down=1,n.ev("down",a,s[r[2]]||null,r[3]))}}}mk(t,e,n,s,r,o){let a=this.S;t.alive=0,t.hp=0,t.down=0,t.act=null,t.dieT=a.t,t.rank=a.alive()+1,e&&e!==t&&e.team!==t.team&&e.kills++,a.ev("kill",t,e,n,{dir:s||null,D:o,part:r}),a.check()}gone(){let t=this.S;if(this.me.alive&&this.me.down&&t.ev("revive",this.me,null),this.mate.alive&&(this.mate.alive=0,this.mate.hp=0,this.mate.dieT=t.t-99),!this.host){this.host=1,t.host=!0,t.zone.mode==="hold"&&t.nextZone();for(let e of t.A)if(e.bot){e.own=1,e.drop=e.drop||{x:e.x,z:e.z,h:0},e.jt=t.t;for(let n of e.guns)n&&(e.inv[Ft[n.k].a]=60)}}t.check()}};var Ls={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},Is=new URLSearchParams(location.search),rr=Is.has("test"),sf=Is.get("room")||Ls.get("mk_room"),en=Is.get("p")||Ls.get("mk_me")||"h",Xi={h:"حمود",l:"لولو"},Zr=en==="h"?"l":"h",Ee=Object.assign({lv:0,sens:1,ads:.8,vol:.9,assist:1,q:null,side:1},JSON.parse(Ls.get("nafas_cfg")||"{}")),ia=()=>Ls.set("nafas_cfg",JSON.stringify(Ee));function U_(){try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";if(window.__gpu=e,i.getExtension("WEBGL_lose_context")?.loseContext(),/Adreno.*? [1-5]\d\d|Adreno.*? 6[01]\d|Mali-(T|G[1-5]\d\b)|PowerVR|SwiftShader/i.test(e))return 0}catch{}return 1}window.WebGL2RenderingContext||(lt("#ldm").textContent="المتصفح ما بيدعم الرسم ثلاثي الأبعاد");var ri=Is.has("q")?+Is.get("q"):Ee.q??U_(),z_=window.__v?"?v="+window.__v:"",la=matchMedia("(pointer:coarse)").matches||rr&&!Is.has("kb"),Ps,us,Xr=0,rf=1,Jt=new Lc(lt("#c"),ri,z_);window.__view=Jt;function rm(){let i=innerWidth,t=innerHeight;Xr=t>i*1.05;let e=lt("#app").style;Ps=Xr?t:i,us=Xr?i:t,e.width=Ps+"px",e.height=us+"px",e.transformOrigin="0 0",e.transform=Xr?`translateX(${i}px) rotate(90deg)`:"",rf=Math.min(devicePixelRatio||1,ri?1.75:1.25),Jt.size(Ps,us,rf)}var qr=i=>Xr?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],sr=Jt.scale=ri?.85:.72;rm();addEventListener("resize",()=>{rm(),Gc(!gn)});var Fe,Xt,ft=null,O=null,ee=null,ze=null,nn=null,gn=0,ae={yaw:0,pitch:0},oa=[0,0],sa=0,Kn=0,wn=0,hs={},jr=null,fs="",qi=0,Jr=null,yi=null,_i={m:0,w:0,k:0},Tn={me:0,o:0},$r=null,om=0,O_=.016,Yi=(i,t,e)=>(i&&i.name||i)+" "+((i&&i.name||i)===Xi.l?e:t),am=null,lm=()=>{try{navigator.wakeLock&&!document.hidden&&navigator.wakeLock.request("screen").then(i=>am=i).catch(()=>{})}catch{}};function Ju(){if(!(!la||rr)){lm();try{let i=!document.fullscreenElement&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}}document.addEventListener("visibilitychange",()=>{!document.hidden&&am&&lm()});var B_=()=>Jt.scoped?Ee.ads*.3:wn&&O&&O.ads>.5?Ee.ads*.75:1,of=(i,t)=>{let e=.0044*Ee.sens*B_()*(Jr&&la&&Ee.assist?.6:1);ae.yaw=Hn(ae.yaw-i*e),ae.pitch=ie(ae.pitch-t*e*.82,-1.35,1.25)};{let i=lt("#lz"),t=lt("#look"),e=lt("#joy"),n=null,s=[0,0],r=null,o=null,a=(h,f)=>{let u=h-s[0],d=f-s[1],m=Math.hypot(u,d);sa=d<-62&&Math.abs(u)<-d*.75?1:0;let x=m>44?44/m:1;e.children[1].style.transform=`translate(${u*x}px,${d*x}px)`;let p=ie((m-7)/34,0,1)/(m||1);oa=[-u*p,-d*p],e.classList.toggle("run",!!sa)};i.addEventListener("pointerdown",h=>{if(xe.unlock(),n!==null)return;n=h.pointerId;try{i.setPointerCapture(n)}catch{}let[f,u]=qr(h);s=[ie(f,78,Ps*.36),ie(u,96,us-64)],e.style.left=s[0]-60+"px",e.style.top=s[1]-60+"px",e.style.bottom="auto",e.classList.add("on"),a(f,u)}),i.addEventListener("pointermove",h=>{h.pointerId===n&&a(...qr(h))});let l=h=>{h.pointerId===n&&(n=null,oa=[0,0],sa=0,e.classList.remove("on","run"),e.children[1].style.transform="",e.style.left=e.style.top=e.style.bottom="")};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),t.addEventListener("pointerdown",h=>{if(xe.unlock(),h.pointerType==="mouse"&&gn&&!la){document.pointerLockElement!==t?t.requestPointerLock?.():h.button===0?Kn=1:h.button===2&&(wn=!wn);return}if(r===null){r=h.pointerId,o=qr(h);try{t.setPointerCapture(r)}catch{}}}),t.addEventListener("pointermove",h=>{if(document.pointerLockElement===t){of(h.movementX*.55,h.movementY*.55);return}if(h.pointerId!==r)return;let[f,u]=qr(h);of(f-o[0],u-o[1]),o=[f,u]});let c=h=>{h.pointerType==="mouse"&&h.button===0&&(Kn=0),h.pointerId===r&&(r=null)};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",h=>h.preventDefault())}var jn=(i,t,e,n)=>{let s=lt(i),r=null,o=null;s.addEventListener("pointerdown",l=>{if(l.preventDefault(),l.stopPropagation(),xe.unlock(),r===null){r=l.pointerId,o=qr(l);try{s.setPointerCapture(r)}catch{}s.classList.add("dn"),t&&t()}}),s.addEventListener("pointermove",l=>{if(l.pointerId!==r||!n)return;let c=qr(l);of(c[0]-o[0],c[1]-o[1]),o=c});let a=l=>{l.pointerId===r&&(r=null,s.classList.remove("dn"),e&&e())};s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a)};jn("#bF",()=>Kn=1,()=>Kn=0,1);jn("#bL",()=>Kn=1,()=>Kn=0,1);jn("#bA",()=>{wn=!wn},null,1);jn("#bJ",()=>O.in.jump=1);jn("#bC",()=>ft.setStance(O,O.stance===1?0:1));jn("#bZ",()=>ft.setStance(O,O.stance===2?0:2));jn("#bR",()=>ft.reload(O));jn("#bH",()=>cm());jn("#bG",()=>qi=1,()=>{qi&&Xt.nk&&ft.throwN(O,Xt.nk),qi=0},1);jn("#bB",()=>uf());jn("#mmb",()=>ff());jn("#bX",()=>kc());jn("#bO",()=>xf(1));var cm=()=>{let i=Xt.hk||["drink","aid","medkit","bandage"].find(t=>O.inv[t]);i&&(wn=0,ft.heal(O,i))},uf=()=>{if(fs==="bag")return Mi();fs="bag",Xt.bag(ft,O,Mi)},ff=()=>{if(fs==="map")return Mi();fs="map"},Mi=()=>{fs="",lt("#pop").innerHTML=""},k_=(i,t)=>{let e=t.getBoundingClientRect(),n,s;Xr?(n=(i.clientY-e.top)/e.height,s=1-(i.clientX-e.left)/e.width):(n=(i.clientX-e.left)/e.width,s=(i.clientY-e.top)/e.height),jr=[n*1200-600,s*1200-600],xe.play("tap",.5),ze&&nn.send("mk",jr.map(Math.round))};addEventListener("keydown",i=>{if(!gn||i.repeat||!O)return;document.body.classList.add("kb");let t=i.code;hs[t]=1,t==="Space"?(O.mode==="plane"?kc():O.in.jump=1,i.preventDefault()):t==="KeyC"?ft.setStance(O,O.stance===1?0:1):t==="KeyZ"?ft.setStance(O,O.stance===2?0:2):t==="KeyR"?ft.reload(O):t==="KeyF"?kc()||ra[0]&&ft.take(O,ra[0]):/^Digit[123]$/.test(t)?ft.sel(O,+t[5]-1):t==="KeyX"?(ft.sel(O,-1),O.cur=-1):t==="KeyH"?cm():t==="KeyG"?qi=1:t==="KeyM"?ff():t==="Tab"?(i.preventDefault(),document.exitPointerLock?.(),uf()):t==="Escape"&&Mi()});addEventListener("keyup",i=>{hs[i.code]=0,i.code==="KeyG"&&qi&&(Xt.nk&&ft.throwN(O,Xt.nk),qi=0)});document.addEventListener("mouseup",i=>{i.button===0&&(Kn=0)});var ra=[],Yr=null;function kc(){return Yr?(Yr(),1):0}function hm(){Yr=null;let i="";if(!O.alive)return"";let t=O.y-Fe.terr(O.x,O.z);return O.mode==="plane"?ft.plane.s>205&&(i="اقفز",Yr=()=>{ft.jump(O),O.yaw=ae.yaw}):O.mode==="dive"?t<225&&(i="افتح المظلة",Yr=()=>O.in.jump=1):ee&&ee.alive&&ee.down&&!O.down&&Math.hypot(ee.x-O.x,ee.z-O.z)<1.8&&!(O.act&&O.act.n==="revive")&&(i="أسعف "+ee.name,Yr=()=>{O.act=null,ft.doAct(O,"revive",8,{b:ee})}),i}function um(i,t){ft=new ao(Fe,t,i),Mi(),jr=null,Kn=wn=qi=0,$r=null,om=0,Jr=null,lt("#ls").innerHTML="",Xt.lsK=Xt.wpK="",lt("#kf").innerHTML="",Xt.msg("","",0);for(let[,e]of Xt.nm)e.remove();Xt.nm.clear(),Jt.dm.count=0,Jt.di=0,Jt.fx.p.length=0,Jt.cy=void 0,Jt.fov=void 0,window.__S=ft}function ca(i,t,e){if(gn=1,yi=null,ze=null,um({lv:e,host:!i||en==="h"},t),Jt.setWorld(Fe,["morning","noon","evening","morning"][t%4]),i){let n=ft.add({name:Xi.h,tag:"h",team:0}),s=ft.add({name:Xi.l,tag:"l",team:0});O=en==="h"?n:s,ee=en==="h"?s:n}else O=ft.add({name:Xi[en],tag:en,team:0}),ee=null;ft.fill(40-ft.A.length),i&&(ze=new Uc(nn,ft,O,ee,en==="h")),ae.yaw=ft.plane.a,ae.pitch=-.35,Vc(1),Xt.msg("الطيارة فوق الجزيرة","افتح الخريطة، اختار وين تنزل، واكبس اقفز",5),window.__diag&&!rr&&__diag("nafas",`start duo ${i?1:0} lv ${e} q ${ri} ${window.__gpu||""} ${Ps}x${us}`)}function Gc(i){Jt.scale=i?ri?1:.95:sr,Jt.size(Ps,us,i?Math.min(devicePixelRatio||1,ri?2:1.5):rf)}function Vc(i){i&&Gc(0),lt("#hud").classList.toggle("hide",!i),lt("#menu").classList.toggle("hide",i),document.body.classList.toggle("play",!!i)}var H_=["بأزرار W A S D، ومع Shift بتركض","حرّك الفارة. كبسة عالشاشة بتمسكها","امشي لعندهم واكبس F","اكبس R","يمين الفارة بيقرّب، وشمالها بيضرب","اكبس C","اكبس H. لا تتعالج وحدا شايفك"],fm=[["حرّك العصا لتمشي","لفوق للآخر بتركض"],["لف الكاميرا","اسحب إصبعك عالنص اليمين"],["خود السلاح والرصاص","امشي لعندهم، واكبس على اسم السلاح بالقائمة"],["عبّي السلاح","كبسة التلقيم الدائرية"],["صوّب وصيب الأهداف الثلاثة","كبسة المنظار بتقرّب، والرصاصة بتضرب. فيك تسحب وإنت كابس"],["اقعد قرفصة","كبسة القرفصة بتخليك أدق وأصعب عليهم"],["عالج حالك","إشارة الزائد. لا تتعالج وحدا شايفك"]];function Hc(){gn=1,ee=null,ze=null,um({lv:0,free:1,noPlane:1,loot:!1},7),ft.zone.mode="end",ft.zone.r=700,Jt.setWorld(Fe,"morning"),O=ft.add({name:Xi[en],tag:en,team:0,mode:"ground"});let i=G_();O.x=i[0],O.z=i[1],O.y=Fe.ground(O.x,O.z),ae.yaw=O.yaw=i[2],ae.pitch=0;let t=(n,s)=>{let r=O.x+Math.sin(i[2])*n+Math.cos(i[2])*s,o=O.z+Math.cos(i[2])*n-Math.sin(i[2])*s;return[r,Fe.ground(r,o,99),o]},e=t(6,0);ft.spawn("ar",e[0],e[1]+.02,e[2],{g:ks("ar")});for(let n=0;n<3;n++){let s=t(6.4,n*.5-.5);ft.spawn("a556",s[0],s[1]+.02,s[2],{n:30})}for(let n=0;n<3;n++){let s=t(24+n*5,(n-1)*6);ft.add({name:"هدف",tag:"b"+(n+1),bot:1,dummy:1,own:1,mode:"ground",x:s[0],y:s[1],z:s[2],yaw:i[2]+Math.PI,hc:n,sk:0,hp:60})}yi={i:0,t:0,y:ae.yaw,d:0,x:O.x,z:O.z},Vc(1),dm()}function G_(){let i=null,t=-1;for(let e=0;e<900;e++){let n=Math.sin(e*12.9898)*43758.5453%1*380,s=Math.sin(e*78.233)*12543.123%1*380,r=e;if(Fe.terr(n,s)<5)continue;let o=1;for(let a=0;a<42&&o;a+=3)for(let l of[-8,-4,0,4,8]){let c=n+Math.sin(r)*a+Math.cos(r)*l,h=s+Math.cos(r)*a-Math.sin(r)*l;if(Fe.slope(c,h)>.22||Math.abs(Fe.terr(c,h)-Fe.terr(n,s))>2.6||Fe.slide({x:c,z:h},1,Fe.terr(c,h)+.3,Fe.terr(c,h)+2)){o=0;break}}if(o)return[n,s,r%6.283]}return[Oe[0].x,Oe[0].z,0]}var dm=()=>{let i=lt("#tu"),t=fm[yi.i];i.classList.toggle("hide",!t),t&&(i.children[0].textContent=As(t[0]),i.children[1].textContent=As(la?t[1]:H_[yi.i]||t[1])),document.querySelectorAll(".pu").forEach(n=>n.id!=="bH"&&n.classList.remove("pu"));let e={3:"#bR",5:"#bC"}[yi.i];e&&lt(e).classList.add("pu")};function V_(i){let t=yi;t.t+=i;let e=()=>{t.i++,t.t=0,xe.play("ok",.6),t.i===5&&ft.spawn("bandage",O.x+.5,O.y+.02,O.z+.5,{n:5}),t.i===6&&(O.hp=45,O.inv.aid=Math.max(1,O.inv.aid||0)),dm(),t.i>=fm.length&&(Ls.set("nafas_tr",1),Xt.msg("جاهز للجزيرة","اطلع من كبسة الإعدادات أو استنى شوي",4),setTimeout(()=>yi===t&&aa(),4200))};t.d+=Math.abs(Hn(ae.yaw-t.y)),t.y=ae.yaw;let n=t.i;(n===0&&Math.hypot(O.x-t.x,O.z-t.z)>2.5||n===1&&t.d>1.2||n===2&&O.guns[0]&&O.inv.a556||n===3&&O.guns[0]&&O.guns[0].n>0||n===4&&ft.A.filter(s=>s.dummy&&s.alive).length===0||n===5&&O.stance===1||n===6&&O.hp>70)&&e(),n>=4&&(O.inv.a556||0)<10&&(O.inv.a556=60)}function aa(){ze&&nn.send("bye",1),gn=0,yi=null,ze=null,Mi(),lt("#tu").classList.add("hide"),document.exitPointerLock?.(),pf(),Vc(0),mf()}var Bc=(i,t)=>{let e=Hn(Math.atan2(i-O.x,t-O.z)-ae.yaw);return-Math.sin(e)*.85},Kr=(i,t)=>Math.hypot(i-O.x,t-O.z),pm=(i,t)=>ie(1-i/t,0,1)**1.6;Jt.onStep=(i,t)=>{if(!O||!gn)return;let e=i===O,n=e?.16:.55*pm(Kr(i.x,i.z),34);if(n<.015)return;let s=i.y-Fe.terr(i.x,i.z),r=s>.05&&s<.5||s>=.5?"w":i.y<2.3?"s":"g";xe.play("step",n*(i.sprint?1.25:i.stance?.4:1),e?0:Bc(i.x,i.z),r,.05)};function W_(){let i=ft.evs;if(i.length){ft.evs=[];for(let t of i){let[e,n,s,r,o]=t;ze&&ze.ev(t),Jt.event(ft,t,O);let a=(c,h,f,u,d)=>{let m=Kr(c[0],c[2]),x=f*pm(m,h);x>.01&&xe.play(u,x,Bc(c[0],c[2]),d)},l=n&&n.x!==void 0?[n.x,n.y,n.z]:null;if(e==="shot"){let c=ft.gun(n),h=n===O?0:Kr(n.x,n.z),f=c&&c.supp;if(xe.gun(s,h,n===O?0:Bc(n.x,n.z),f),f||(n.shotT=ft.t),n===O&&Ft[s].bolt&&c.n>0&&xe.play("bolt",.4),n!==O&&h>4&&n.team!==O.team){let u=[O.x-r[0],O.y+1.3-r[1],O.z-r[2]],d=u[0]*o[0]+u[1]*o[1]+u[2]*o[2];d>0&&Math.hypot(u[0]-o[0]*d,u[1]-o[1]*d,u[2]-o[2]*d)<2.2&&setTimeout(()=>xe.play("whiz",.5,(Math.random()-.5)*1.4),d/Ft[s].v*1e3)}}else if(e==="impact")a(n,32,.4,r===9?"ping":"imp");else if(e==="flesh")n===O?xe.play("flesh",.8):a(s,26,.35,"flesh");else if(e==="mark")n===O&&(Xt.mark(r),xe.play(r===0?"head":"mark",.8));else if(e==="hurt")n===O&&(Xt.hurt(o.dir,ae.yaw),xe.play("hurt",r?.7:.35),r&&(Jt.shk=Math.min(1,Jt.shk+.35)),navigator.vibrate?.(r?45:15));else if(e==="broke")n===O&&Xt.msg(s===0?"الخوذة انكسرت":"الدرع انكسر","",1.6,1);else if(e==="kill")Xt.feed(s,n,r,s===O||n===O||s===ee),s===O&&n!==O&&(Xt.mark(0,1),xe.play("kill",.8),gn&&!n.dummy&&Xt.msg("قتلت "+n.name,O.kills+(O.kills>10||O.kills===1?" قتل":" قتلى"),1.8)),n===O&&X_(s,r),n===ee&&(Xt.msg(Yi(ee,"مات","ماتت"),"كمّل عنكم الاثنين",3,1),O.alive||setTimeout(()=>af(),1600));else if(e==="down")Xt.msg(n===O?"وقعت!":Yi(n,"وقع","وقعت"),n===O?"ازحف لورا ساتر، "+(ee?Yi(ee,"بيقدر يسعفك","بتقدر تسعفك"):""):(n.tag==="l"?"روح لعندها":"روح لعنده")+" واكبس أسعف",4,1),n===O&&(wn=0,xe.play("land",1));else if(e==="revive")n.own&&(n.down=0,n.hp=30,n.stance=1,xe.play("ok",.7),Xt.msg("رجعت للمعركة","",2));else if(e==="land")a(l,30,n===O?.3:.5,s>3?"land":"step");else if(e==="jump"||e==="vault"||e==="stance")a(l,20,.4,"cloth");else if(e==="reload")a(l,22,.55,"reload");else if(e==="switch")a(l,14,.4,"sw");else if(e==="dry")n===O&&xe.play("dry",.6);else if(e==="pick")n===O&&xe.play("pick",.6);else if(e==="full")n===O&&Xt.msg("الشنطة مليانة","ارمي إشي أو دوّر على شنطة أكبر",1.6);else if(e==="hpfull")n===O&&Xt.msg("صحتك ما بتحتاج هاد هلأ","",1.4);else if(e==="heal")a(l,12,.5,s==="drink"?"sip":"heal");else if(e==="healed")n===O&&xe.play("ok",.5);else if(e==="pin")a(l,16,.6,"pin");else if(e==="threw"||e==="whoosh")a(l,14,.5,"whoosh");else if(e==="bounce")a(n,30,.5,"bounce");else if(e==="boom"){let c=Kr(n[0],n[2]);setTimeout(()=>xe.play("boom",Math.max(.08,1.1/(1+c/25)),Bc(n[0],n[2])),c/.34)}else e==="smoke"?a(n,40,.5,"smoke"):e==="punched"?a(l,20,.7,"punch"):e==="splash"?a(n,40,.5,"splash"):e==="chute"?(n===O&&xe.play("chute",.8),n===O&&Xt.msg("","",0)):e==="jumped"?n===O&&(ae.pitch=-.5,Xt.msg("سقوط حر","لقدام بتبعد، ولتحت بتنزل أسرع. المظلة بتفتح لحالها",4.5)):e==="zone"?(xe.play("zone",.5),n==="go"&&Xt.msg("المنطقة عم تضيق","خليك جوا الدائرة البيضا",3)):e==="drop"?Xt.msg("طيارة إمداد","صندوق بدخان أحمر فيه أقوى سلاح ودرع",4):e==="win"&&(O.alive||ee&&ee.alive)&&setTimeout(()=>af(1),1500)}}}function X_(i,t){if(wn=Kn=0,Mi(),om=ft.t,$r=null,yi){Hc();return}Xt.msg(i&&i!==O?Yi(i,"قتلك","قتلتك"):"انتهت",i&&i!==O?Ft[t]?`بسلاح ${Ft[t].n} من ${Math.round(O.lastD||Math.hypot(i.x-O.x,i.z-O.z))} م`:"":t==="zone"?"المنطقة لحقتك":"",4,1),xe.play("lose",.6),ee&&ee.alive?setTimeout(()=>{$r=ee,Xt.msg("عم تراقب "+ee.name,"",3)},3200):setTimeout(()=>af(),3400)}var nm=0;function af(i){if(!gn||lt("#rs")||nm===ft)return;nm=ft;let t=ft.A.filter(r=>r.team===O.team),e=i||t.some(r=>r.rank===1),n=e?1:Math.min(...t.map(r=>r.rank||1));e||(n=Math.max(2,n)),_i.m++,e&&_i.w++,_i.k+=O.kills,_i.b=Math.min(_i.b||99,n),Ls.set("nafas_st",JSON.stringify(_i)),nn&&nn.load("nafas/stats").then(r=>{r=r||{};let o=r[en]=r[en]||{m:0,w:0,k:0};o.m++,o.k+=O.kills,e&&o.w++,ee&&en==="h"&&(r.t=r.t||{m:0,w:0},r.t.m++,e&&r.t.w++),nn.save("nafas/stats",r)}),xe.play(e?"win":"tap",.8),document.exitPointerLock?.(),Mi(),lt("#pop").innerHTML=`<div class="ps" id="rs"><h1 class="${e?"w":""}">${e?"آخر نَفَس إلك!":"المركز "+n}</h1><p>${e?ee?"إنتو آخر اثنين واقفين عالجزيرة":"إنت آخر واحد واقف عالجزيرة":"من "+ft.A.length+" لاعب"}</p><dl><div><dt>قتل</dt><dd>${O.kills}</dd></div><div><dt>ضرر</dt><dd>${Math.round(O.dmg)}</dd></div><div><dt>عشت</dt><dd>${q_(O.alive?ft.t:O.dieT)}</dd></div>${ee?`<div><dt>قتل ${ee.name}</dt><dd>${ee.kills}</dd></div>`:""}</dl><div class="rw"><button class="go" id="r1">مباراة جديدة</button><button class="go s" id="r2">القائمة</button></div></div>`;let s=!!ze;lt("#r1").onclick=()=>{let r=ze;aa(),r?gf(1):ca(0,df(),Ee.lv)},lt("#r2").onclick=aa,window.__diag&&!rr&&__diag("nafas",`end rank ${n} kills ${O.kills} t ${ft.t|0} fps ${cf|0} scale ${Jt.scale.toFixed(2)} duo ${s?1:0}`)}var q_=i=>(i/60|0)+":"+String(Math.floor(i%60)).padStart(2,"0"),df=()=>1+Math.floor(Math.random()*1e6),ea=0,$u=0,Ku=0,Y_=()=>{let i=O.in,t=oa[0],e=oa[1];hs.KeyW&&(e=1),hs.KeyS&&(e=-1),hs.KeyA&&(t=1),hs.KeyD&&(t=-1),i.x=t,i.z=e,i.run=(sa||hs.ShiftLeft)&&!wn?1:0;let n=fs!=="";i.fire=Kn&&!n&&!qi?1:0,i.ads=wn&&!n?1:0,O.pk=(O.pk||0)+((hs.KeyE?1:0)-(hs.KeyQ?1:0)-(O.pk||0))*.2,wn&&(O.sprint||!ft.gun(O)||O.act&&/reload|heal|throw/.test(O.act.n)&&Ft[ft.gun(O).k].sc)&&(ft.gun(O)||(wn=0)),O.act&&O.act.n==="heal"&&i.fire&&(i.fire=0)};function Z_(i){let t=Jt.cam.position,e=Jt.dir;if(!e||!O.alive)return;let n=Jt.fp||Jt.scoped?.3:Jt.cd+.3,s=[t.x+e[0]*n,t.y+e[1]*n,t.z+e[2]*n],r=Fe.ray(s[0],s[1],s[2],...e,500),o=ft.hitA(s[0],s[1],s[2],...e,r.t,O,O.team),a=o?o.t:r.t;if(O.pt=[s[0]+e[0]*a,s[1]+e[1]*a,s[2]+e[2]*a],$u-=i,$u<=0){$u=.12;let l=null,c=.075/Jt.zm+.012,h=ft.eye(O);for(let f of ft.A){if(!f.alive||f===O||f.team===O.team||f.mode==="plane"||Kr(f.x,f.z)>170)continue;let d=[f.x-t.x,f.y+[1.1,.8,.3][f.stance]-t.y,f.z-t.z],m=Math.hypot(...d),x=Math.acos(ie((d[0]*e[0]+d[1]*e[1]+d[2]*e[2])/m,-1,1))-.35/m;x<c&&!ft.smoky(h,[f.x,f.y+1,f.z])&&Fe.sees(h,[f.x,f.y+[1.3,.9,.3][f.stance],f.z])&&(l=f,c=x)}Jr=l}if(Jr&&la&&Ee.assist&&ft.gun(O)&&(Kn||wn)){let l=Jr,c=Math.atan2(l.x-t.x,l.z-t.z),h=Math.atan2(l.y+[1.15,.8,.3][l.stance]-t.y,Kr(l.x,l.z)),f=Math.min(1,i*(Kn?2.6:1.6));ae.yaw=Hn(ae.yaw+ie(Hn(c-ae.yaw),-.05,.05)*f),ae.pitch+=ie(h-ae.pitch,-.04,.04)*f*.7}}function J_(){let t=ae.pitch+.17,n=[...O.hand||ft.eye(O)],s=[Math.sin(ae.yaw)*Math.cos(t)*17+O.vx*.5,Math.sin(t)*17,Math.cos(ae.yaw)*Math.cos(t)*17+O.vz*.5];for(let r=0;r<46;r++){let o=n.map((l,c)=>l+s[c]*.05);s[1]-=.49,r%3&&Jt.fx.trail(o,[n[0]-o[0],n[1]-o[1],n[2]-o[2]],.05+r*.007,.02,[1.7,.85,.12],1);let a=Math.hypot(o[0]-n[0],o[1]-n[1],o[2]-n[2]);if(Fe.ray(...n,(o[0]-n[0])/a,(o[1]-n[1])/a,(o[2]-n[2])/a,a).hit)break;n=o}Jt.fx.add(1,n[0],n[1]+.15,n[2],0,0,0,.55,.55,.02,[2,1.2,.4],1)}var na=0;function $_(i){for(ea=Math.min(ea+i,.12);ea>=1/60;){ea-=1/60;for(let s of ft.A)!s.bot&&s.own&&(s.px=s.x,s.py=s.y,s.pz=s.z);if(O.alive&&(Y_(),O.yaw=ae.yaw,O.pitch=ae.pitch,O.stance0=O.stance),ft.step(1/60),O.rp||O.ry)ae.pitch=ie(ae.pitch+O.rp,-1.35,1.25),ae.yaw=Hn(ae.yaw+O.ry),na+=O.rp*.55,O.rp=O.ry=0;else if(na>0&&ft.t>O.nf+.08){let s=Math.min(na,na*.14+4e-4);na-=s,ae.pitch-=s}}if(W_(),!gn)return;ze&&(ze.smooth(i),ze.send(i),performance.now()-ze.last>14e3&&!nn.online()&&(Xt.msg(Yi(ee,"طلع من اللعبة","طلعت من اللعبة"),"كمّل لحالك",4),ze.gone(),ze=null));let t=ea*60,e=1-Math.exp(-i*9),n=1-Math.exp(-i*15);for(let s of ft.A){if(s.mode==="plane"){s.rx=void 0,s===O&&(s.rx=s.x,s.ry_=s.y,s.rz=s.z);continue}if(s.own&&!s.bot){s.rx=s.px+(s.x-s.px)*t,s.rz=s.pz+(s.z-s.pz)*t;let r=s.py+(s.y-s.py)*t;s.ry_=s.air||s.mode!=="ground"||s.clip||s.ry_===void 0||Math.abs(r-s.ry_)>.8?r:s.ry_+(r-s.ry_)*n}else(s.rx===void 0||Math.hypot(s.x-s.rx,s.z-s.rz)>4)&&(s.rx=s.x,s.rz=s.z,s.ry_=s.y),s.alive&&s.own&&(s.rx+=s.vx*i,s.rz+=s.vz*i),s.rx+=(s.x-s.rx)*(s.own?e:1),s.rz+=(s.z-s.rz)*(s.own?e:1),s.ry_+=(s.y-s.ry_)*(s.clip||s.mode!=="ground"?1:n)}if(yi&&V_(i),O.alive)if(Ku-=i,Ku<=0&&O.mode==="ground"&&!O.down){Ku=.22,ra=ft.near(O.x,O.y,O.z,1.9).filter(r=>Fe.sees([O.x,O.y+.9,O.z],[r.x,r.y+.3,r.z])).sort((r,o)=>(Ft[o.k]?1:0)-(Ft[r.k]?1:0)||Math.hypot(r.x-O.x,r.z-O.z)-Math.hypot(o.x-O.x,o.z-O.z));let s=!O.act&&ra.find(r=>(!Ft[r.k]||!yi)&&ft.useful(O,r)&&!(O.dropped&&O.dropped.has(r.id))&&Math.hypot(r.x-O.x,r.z-O.z)<1.5);s&&ft.take(O,s),Xt.list(ft,O,ra.filter(r=>ft.items.has(r.id)).slice(0,5))}else O.mode!=="ground"&&Xt.list(ft,O,[]);else Xt.list(ft,O,[])}var im="";function K_(i){let t=$r&&$r.alive?$r:O;t!==O&&(ae.yaw=Hn(ae.yaw));let e={yaw:ae.yaw,pitch:ae.pitch,side:Ee.side};t.mode==="plane"&&(e.pitch=Math.min(e.pitch,.2)),Jt.frame(ft,t,i,e),O.alive&&Z_(i),qi&&Xt.nk&&O.alive&&J_();let n=hm(),s=n||"";s!==im&&(im=s,lt("#bX").textContent=As(s),lt("#bX").classList.toggle("hide",!s));let r=Jt.cam;if(Xt.frame(ft,O,ee,{yaw:ae.yaw,ads:wn,scoped:Jt.scoped,foe:Jr&&ft.gun(O),mark:jr,ppr:us/(2*Math.tan(Jt.fov*.00873))},i),ee&&ee.alive&&ee.rx!==void 0&&t===O){let c=Jt.fo.clone().set(ee.rx,ee.ry_+2.1,ee.rz).project(r);Xt.name(ee,c.z<1?[(c.x*.5+.5)*Ps,(.5-c.y*.5)*us]:null)}else ee&&Xt.name(ee,null);fs==="map"&&(Jt.fr%6===0||!lt("#map"))&&Xt.big(ft,O,ee,ae.yaw,jr,k_,Mi),O.alive&&O.hp<30&&!O.down&&(ju-=i,ju<0&&(ju=.85,xe.play("beat",.5)));let o=ft.plane,a=o.on?Math.hypot(o.x-O.x,o.y-O.y,o.z-O.z):999,l=ft.zone.r<690?Math.abs(Math.hypot(O.x-ft.zone.x,O.z-ft.zone.z)-ft.zone.r):999;xe.frame({wind:O.mode==="dive"?.5:O.mode==="chute"?.16:O.mode==="plane"?.1:.035,eng:O.mode==="plane"?.7:.55*Math.exp(-a/90),hum:O.out?.1:.12*Math.exp(-l/12)})}var ju=0,si=null;function pf(){ft=new ao(Fe,3,{free:1,noPlane:1,loot:!1}),ft.zone.mode="end",ft.zone.r=700,si||(si=[-98.113,-117.242,-.369]),Gc(1);let i=(e,n,s)=>{let r=si[0]+Math.cos(si[2])*n,o=si[1]-Math.sin(si[2])*n,a=ft.add({name:Xi[e],tag:e,team:0,mode:"ground",x:r,z:o,y:Fe.ground(r,o),yaw:si[2]+(n?-n*.3:-.25)});return a.guns[0]=ks(s,1),a.guns[0].sc=s==="ar"?"rds":null,a.cur=0,a.vest={l:2,d:220},a.pack=1,a.rx=a.x,a.ry_=a.y,a.rz=a.z,a},t=nn&&nn.online();O=i(en,t?.55:0,en==="h"?"ar":"smg"),t&&i(Zr,-.55,Zr==="h"?"ar":"smg"),Jt.setWorld(Fe,"morning"),Jt.fx.p.length=0,Jt.fov=void 0}function lf(i){ft.t+=i;for(let h of ft.A)h.pitch=-.03;let t=ft.t*.12,e=si[2],n=3,s=.95+Math.sin(t)*.1,r=si[0]+Math.sin(e)*n+Math.cos(e)*s*0,o=si[1]+Math.cos(e)*n,a=[r,O.y+1.35,o],l=[si[0]-Math.cos(e)*0,O.y+1.02,si[1]],c=Ps/us>1.5?.85:.6;Jt.frame(ft,O,i,{cam:{p:a,l,sh:c},fov:40})}function mf(){let i=lt("#menu"),t=nn&&nn.online();i.innerHTML=`<div id="mT"><a class="ic" href="../" aria-label="كل الألعاب"><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg><span dir="rtl">كل الألعاب</span></a><button class="ic" id="mO"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span dir="rtl">الإعدادات</span></button></div><div id="mL"><h1>آخر نَفَس</h1><p>40 بينزلوا عالجزيرة، وواحد بيضل.</p><button class="go" id="m1">العب</button><button class="go s" id="m2"></button><div class="sg" id="mD">${["سهل","عادي","صعب"].map((e,n)=>`<button data-i="${n}" class="${Ee.lv===n?"on":""}">${e}</button>`).join("")}</div><button class="go s" id="m3">تدريب قصير</button></div><div id="mS"></div>`,lt("#m1").onclick=()=>{if(xe.unlock(),Ju(),!Ls.get("nafas_tr")&&!rr){Hc();return}ca(0,df(),Ee.lv)},lt("#m2").onclick=()=>{xe.unlock(),Ju(),gf(!Tn.me)},lt("#m3").onclick=()=>{xe.unlock(),Ju(),Hc()},lt("#mO").onclick=()=>xf();for(let e of lt("#mD").children)e.onclick=()=>{Ee.lv=+e.dataset.i,ia();for(let n of lt("#mD").children)n.classList.toggle("on",n===e);xe.play("tap",.5)};lt("#mS").textContent=_i.m?`لعبت ${_i.m}، فزت ${_i.w}، قتلت ${_i.k}`:"",Wc()}function Wc(){let i=lt("#m2");if(!i)return;let t=nn&&nn.online(),e=Xi[Zr];i.disabled=!t,i.innerHTML=`<span class="dot ${t?"on":""}"></span> ${sf?t?Tn.me?Tn.o?"عم نبلّش":`عم نستنى ${e}. اكبس لتلغي`:Tn.o?Yi(e,"جاهز، يلا سوا","جاهزة، يلا سوا"):`العب سوا مع ${e}`:`سوا مع ${e} (${Yi(e,"مش فاتح","مش فاتحة").slice(e.length+1)} اللعبة)`:"اللعب سوا بيفتح من رابطكم الخاص"}`,i.classList.toggle("on",!!Tn.me)}function gf(i){Tn.me=i?1:0,nn&&nn.send("rd",[Tn.me,Ee.lv]),Wc(),mm()}function mm(){if(en==="h"&&Tn.me&&Tn.o&&!gn){let i=df();nn.send("go",[i,Ee.lv]),Tn.me=Tn.o=0,ca(1,i,Ee.lv)}}function j_(i,t){if(i==="rd")Tn.o=t[0],gn&&!ze&&t[0]&&Xt.msg(Yi(Xi[Zr],"بده يلعب معك","بدها تلعب معك"),"اطلع للقائمة لما تخلص",3),Wc(),mm();else if(i==="go")en==="l"&&(Tn.me=Tn.o=0,ca(1,t[0],t[1]));else if(i==="mk")jr=t,Xt.msg(Yi(Xi[Zr],"حط علامة عالخريطة","حطت علامة عالخريطة"),"",2);else if(i==="bye"){if(ze){Xt.msg(Yi(Xi[Zr],"طلع من المباراة","طلعت من المباراة"),"كمّل لحالك",4);let e=ze;ze=null,e.gone()}}else ze&&ze.got(i,t)}function Q_(){if(!(!sf||!window.supabase||Is.has("nonet")))try{nn=new Fc(sf,en,{msg:j_,online:i=>{i||(Tn.o=0),gn||pf(),i&&Tn.me&&nn.send("rd",[1,Ee.lv]),Wc()}}),window.__net=nn}catch(i){console.error(i)}}function xf(i){let t=lt("#pop");fs="set",t.innerHTML=`<div class="ps"><header><h2>${i?"الإعدادات والمباراة":"الإعدادات"}</h2><button class="x" aria-label="إغلاق">✕</button></header><div class="st"><label>سرعة اللف<input type="range" id="s1" min=".4" max="2" step=".05" value="${Ee.sens}"></label><label>سرعة اللف بالمنظار<input type="range" id="s2" min=".3" max="1.6" step=".05" value="${Ee.ads}"></label><label>الصوت<input type="range" id="s3" min="0" max="1" step=".05" value="${Ee.vol}"></label><label>مساعدة التصويب<div class="sg" id="s4"><button>شغّالة</button><button>مطفية</button></div></label><label>الكاميرا فوق كتف<div class="sg" id="s6"><button>يمين</button><button>شمال</button></div></label><label>الرسم (بيعيد فتح اللعبة)<div class="sg" id="s5"><button>خفيف</button><button>عالي</button></div></label>${i?'<button class="go s" id="sx">اطلع من المباراة</button>':""}<p class="cr">الأجسام من MakeHuman (CC0)، والحركة من مكتبة CMU للحركة (mocap.cs.cmu.edu)، والمحرك three.js. الكيبورد: WASD، شمال الفارة نار، يمينها تصويب، C قرفص، Z انبطح، R تلقيم، F خود، H علاج، G قنبلة، M خريطة، Tab شنطة.</p></div></div>`,lt(".x",t).onclick=Mi,[["s1","sens"],["s2","ads"],["s3","vol"]].forEach(([n,s])=>lt("#"+n).oninput=r=>{Ee[s]=+r.target.value,s==="vol"&&xe.set(Ee.vol),ia()});let e=(n,s,r)=>{let o=lt("#"+n).children,a=()=>[...o].forEach((l,c)=>l.classList.toggle("on",c===s()));a(),[...o].forEach((l,c)=>l.onclick=()=>{r(c),ia(),a()})};e("s4",()=>Ee.assist?0:1,n=>Ee.assist=n?0:1),e("s6",()=>Ee.side>0?0:1,n=>Ee.side=n?-1:1),e("s5",()=>ri,n=>{n!==ri&&(Ee.q=n,ia(),location.reload())}),i&&(lt("#sx").onclick=aa)}var sm=0,cf=40,zc=0,Qu=0,tf=3,ef=25,Oc=0,nf=0,hf=0;function ty(i){let t=ri?.55:.5,e=sr;i<27&&e>t&&!hf?(nf=Oc&&i<Oc*1.04?nf+1:0,Oc=i,nf>1?(hf=1,sr=Math.min(ri?.85:.72,e/.81)):sr=Math.max(t,e*.9)):i>52&&e<1&&(sr=Math.min(1,e*1.05),Oc=0),sr!==e&&Gc(0)}function gm(i){requestAnimationFrame(gm);let t=Math.min(.1,(i-sm)/1e3||.016);if(sm=i,xm(t),!document.hidden){if(Qu++,zc+=t,tf-=t,tf<=0&&zc>0){let e=Qu/zc;cf=e,Qu=zc=0,tf=2.2,gn&&ty(e)}ef-=t,ef<0&&gn&&(ef=120,window.__diag&&!rr&&__diag("nafas",`fps ${cf|0} q ${ri} scale ${sr.toFixed(2)}${hf?" cpu":""} calls ${Jt.r.info.render.calls} tri ${Jt.r.info.render.triangles/1e3|0}k ${window.__gpu||""}`))}}function xm(i){O_=i,ft&&(gn?((fs!=="set"||ze)&&$_(i),gn&&K_(i)):lf(i))}lt("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),document.hidden||(Ee.q=0,ia()),window.__diag&&!rr&&__diag("nafas","context lost q "+ri),setTimeout(()=>location.reload(),600)});Yp(en==="l");if(en==="l")for(let i of["#pop","#menu"])new MutationObserver(()=>Zp(lt(i))).observe(lt(i),{childList:!0,subtree:!0});async function ey(){Object.assign(_i,JSON.parse(Ls.get("nafas_st")||"{}")),xe.vol=Ee.vol;let i=lt("#ldb");await Jt.load(t=>i.style.width=t*80+"%"),Fe=new pa(1),window.__W=Fe,await new Promise(t=>setTimeout(t,20)),i.style.width="88%",Jt.setWorld(Fe,"morning"),await document.fonts.ready,Xt=new Dc({},{sel:t=>ft.sel(O,O.cur===t?-1:t),take:t=>{let e=Ft[t.k];ft.take(O,t)}}),Xt.mapImg(Fe),Q_(),pf(),lf(.016),Xt.ic=qp(Jt,[...Object.keys(Ft),"a556","a762","a9","a12","bandage","aid","medkit","drink","frag","smoke","rds","scope4","supp","ext","vest","helm","pack"]),lf(.016),i.style.width="100%",mf(),Vc(0),lt("#ld").style.opacity=0,setTimeout(()=>lt("#ld").remove(),650),Is.has("noloop")||requestAnimationFrame(gm),window.__ok=1}window.__t={tick:xm,start:ca,training:Hc,leave:aa,menu:mf,get S(){return ft},get me(){return O},get mate(){return ee},look:ae,set joy(i){oa=i},set run(i){sa=i},set fire(i){Kn=i},set ads(i){wn=i},set nade(i){qi=i},hud:Xt,view:Jt,ready:gf,openBag:uf,openMap:ff,shut:Mi,settings:xf,get hudO(){return Xt},get link(){return ze},act:kc,context:hm};ey().catch(i=>{console.error(i),window.__diag&&__diag("nafas-err",String(i&&i.stack||i).slice(0,300)),lt("#ldm").textContent="صار خطأ بفتح اللعبة: "+(i&&i.message||i)});})();
