(()=>{var Hp=Object.defineProperty;var Vp=(i,t,e)=>t in i?Hp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Oa=(i,t,e)=>Vp(i,typeof t!="symbol"?t+"":t,e);var of=0,Qc=1,lf=2;var sa=1,cf=2,Mr=3,as=0,Ke=1,Pe=2,zs=0,Sr=1,ra=2,th=3,eh=4,hf=5;var Os=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,xf=202,vf=203,nh=204,ih=205,_f=206,yf=207,Mf=208,Sf=209,bf=210,wf=211,Tf=212,Ef=213,Af=214,xo=0,vo=1,_o=2,ur=3,yo=4,Mo=5,So=6,bo=7,sh=0,Rf=1,Cf=2,yi=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,uh=7;var fh=300,Hi=301,os=302,aa=303,oa=304,Cs=1e3,di=1001,wo=1002,ce=1003,Jo=1004;var dh=1005;var Ce=1006,Pf=1007;var Mi=1008;var xn=1009,ph=1010,mh=1011,br=1012,Zo=1013,Cn=1014,vn=1015,_n=1016,$o=1017,jo=1018,Bs=1020,gh=35902,xh=35899,vh=1021,_h=1022,cn=1023,mi=1026,Si=1027,Ko=1028,Qo=1029,bi=1030,tl=1031;var el=1033,la=33776,ca=33777,ha=33778,ua=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,fa=37490,ul=37491,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,_l=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,wl=37820,Tl=37821,El=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,da=36285,Il=36286;var Hr=2300,To=2301,po=2302,Xc=2303,Yc=2400,Jc=2401,Zc=2402;var If=3200;var yh=0,Lf=1,Pn="",En="srgb",Ps="srgb-linear",Vr="linear",oe="srgb";var mo=7680;var Df=519,Nf=512,Uf=513,Ff=514,pa=515,zf=516,Of=517,Mh=518,Sh=519,bh=35044,li=35048;var wh="300 es",Hn=2e3,Gr=2001;function Gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wp.Float16Array=Float16Array);function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=fr("canvas");return i.style.display="block",i}var Pu={},dr=null;function Wr(...i){let t="THREE."+i.shift();dr?dr("log",t,...i):console.log(t,...i)}function kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=kf(i);let t="THREE."+i.shift();if(dr)dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=kf(i);let t="THREE."+i.shift();if(dr)dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,Ut(...i))}function Hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vf={[xo]:xo,[_o]:So,[yo]:yo,[ur]:Mo,[vo]:vo,[So]:_o,[bo]:bo,[Mo]:ur},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bc=Math.PI/180,Eo=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Xp(i,t){return(i%t+t)%t}function wc(i,t,e){return(1-e)*i+e*t}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Zt=Ch,Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==g){let d=l*f+c*p+h*g+u*v;d<0&&(f=-f,p=-p,g=-g,v=-v,d=-d);let m=1-o;if(d<.9995){let _=Math.acos(d),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+f*o,c=c*m+p*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+g*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var k=Ph,Tc=new k,Iu=new Ye,Ih=class Ih{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],d=s[3],m=s[6],_=s[1],w=s[4],M=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*d+o*w+l*T,r[6]=a*m+o*M+l*x,r[1]=c*v+h*_+u*E,r[4]=c*d+h*w+u*T,r[7]=c*m+h*M+u*x,r[2]=f*v+p*_+g*E,r[5]=f*d+p*w+g*T,r[8]=f*m+p*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var Ot=Ih,Ec=new Ot,Lu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var Kt=Yp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=fr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Zp=0,Rc=new k,gn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=Ce,a=Mi,o=cn,l=xn,c=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ks(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=fh;gn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(p+1)/2,E=(m+1)/2,T=(h+f)/4,x=(u+v)/4,b=(g+d)/4;return w>M&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var he=Lh,Ro=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Is=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,d)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,jp)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ji.crossVectors(n,wn),ji.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ji.crossVectors(n,wn)),ji.normalize(),Ba.crossVectors(wn,ji),s[0]=ji.x,s[4]=Ba.x,s[8]=wn.x,s[1]=ji.y,s[5]=Ba.y,s[9]=wn.y,s[2]=ji.z,s[6]=Ba.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],d=n[10],m=n[14],_=n[3],w=n[7],M=n[11],E=n[15],T=s[0],x=s[4],b=s[8],P=s[12],R=s[1],N=s[5],F=s[9],I=s[13],z=s[2],V=s[6],q=s[10],G=s[14],K=s[3],X=s[7],Q=s[11],vt=s[15];return r[0]=a*T+o*R+l*z+c*K,r[4]=a*x+o*N+l*V+c*X,r[8]=a*b+o*F+l*q+c*Q,r[12]=a*P+o*I+l*G+c*vt,r[1]=h*T+u*R+f*z+p*K,r[5]=h*x+u*N+f*V+p*X,r[9]=h*b+u*F+f*q+p*Q,r[13]=h*P+u*I+f*G+p*vt,r[2]=g*T+v*R+d*z+m*K,r[6]=g*x+v*N+d*V+m*X,r[10]=g*b+v*F+d*q+m*Q,r[14]=g*P+v*I+d*G+m*vt,r[3]=_*T+w*R+M*z+E*K,r[7]=_*x+w*N+M*V+E*X,r[11]=_*b+w*F+M*q+E*Q,r[15]=_*P+w*I+M*G+E*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],d=t[11],m=t[15],_=l*p-c*f,w=o*p-c*u,M=o*f-l*u,E=a*p-c*h,T=a*f-l*h,x=a*u-o*h;return e*(v*_-d*w+m*M)-n*(g*_-d*E+m*T)+s*(g*w-v*E+m*x)-r*(g*M-v*T+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],d=t[14],m=t[15],_=e*o-n*a,w=e*l-s*a,M=e*c-r*a,E=n*l-s*o,T=n*c-r*o,x=s*c-r*l,b=h*v-u*g,P=h*d-f*g,R=h*m-p*g,N=u*d-f*v,F=u*m-p*v,I=f*m-p*d,z=_*I-w*F+M*N+E*R-T*P+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(o*I-l*F+c*N)*V,t[1]=(s*F-n*I-r*N)*V,t[2]=(v*x-d*T+m*E)*V,t[3]=(f*T-u*x-p*E)*V,t[4]=(l*R-a*I-c*P)*V,t[5]=(e*I-s*R+r*P)*V,t[6]=(d*M-g*x-m*w)*V,t[7]=(h*x-f*M+p*w)*V,t[8]=(a*F-o*R+c*b)*V,t[9]=(n*R-e*F-r*b)*V,t[10]=(g*T-v*M+m*_)*V,t[11]=(u*M-h*T-p*_)*V,t[12]=(o*P-a*N-l*b)*V,t[13]=(e*N-n*P+s*b)*V,t[14]=(v*w-g*E-d*_)*V,t[15]=(h*E-u*w+f*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,d=a*u,m=o*u,_=l*c,w=l*h,M=l*u,E=n.x,T=n.y,x=n.z;return s[0]=(1-(v+m))*E,s[1]=(p+M)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+m))*T,s[6]=(d+_)*T,s[7]=0,s[8]=(g+w)*x,s[9]=(d-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Gr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Hn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Gr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yo.prototype.isMatrix4=!0;var Qt=Yo,$s=new k,Qn=new Qt,$p=new k(0,0,0),jp=new k(1,1,1),ji=new k,Ba=new k,wn=new k,Nu=new Qt,Uu=new Ye,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Fu=new k,js=new Ye,Li=new Qt,ka=new k,Ur=new k,Qp=new k,tm=new Ye,zu=new k(1,0,0),Ou=new k(0,1,0),Bu=new k(0,0,1),ku={type:"added"},em={type:"removed"},Ks={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0,si=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Vn,n=new Ye,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ot}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ur,ka,this.up):Li.lookAt(ka,Ur,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Li),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=t}};si.DEFAULT_UP=new k(0,1,0);var Oi=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),m=this._getHandJoint(c,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Xp(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return Kt.workingToColorSpace(on.copy(this),t),Math.round(Jt(on.r*255,0,255))*65536+Math.round(Jt(on.g*255,0,255))*256+Math.round(Jt(on.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=En){Kt.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(ws),ti.s===0&&(ti.h=ws.h),ws.s===0&&(ws.h=ti.h);let n=wc(ti.h,ws.h,e),s=wc(ti.s,ws.s,e),r=wc(ti.l,ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ee;ee.NAMES=qf;var es=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new k,Di=new k,Dc=new k,Ni=new k,Qs=new k,tr=new k,Hu=new k,Nc=new k,Uc=new k,Fc=new k,zc=new he,Oc=new he,Bc=new he,Xr=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Di.subVectors(n,e),Dc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Di),l=ei.dot(Dc),c=Di.dot(Di),h=Di.dot(Dc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),zc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Di.subVectors(t,e),ei.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ei.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),tr.subVectors(r,n),Nc.subVectors(t,n);let l=Qs.dot(Nc),c=tr.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let h=Qs.dot(Uc),u=tr.dot(Uc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Qs,a);Fc.subVectors(t,r);let p=Qs.dot(Fc),g=tr.dot(Fc);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(tr,o);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return Hu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Hu,o);let m=1/(d+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(Qs,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),Va.subVectors(this.max,Fr),er.subVectors(t.a,Fr),nr.subVectors(t.b,Fr),ir.subVectors(t.c,Fr),!kc(im,er,nr,ir,Va)))return!1;Ki.subVectors(nr,er),Qi.subVectors(ir,nr),Ts.subVectors(er,ir);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-Ts.z,Ts.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,Ts.z,0,-Ts.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-Ts.y,Ts.x,0];return kc(e,er,nr,ir,Va)?(Ga.crossVectors(Ki,Qi),e=[Ga.x,Ga.y,Ga.z],kc(e,er,nr,ir,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new k,new k,new k,new k,new k,new k,new k,new k],ni=new k,Ha=new xi,er=new k,nr=new k,ir=new k,Ki=new k,Qi=new k,Ts=new k,Fr=new k,Va=new k,Ga=new k,Es=new k,im=[1,0,0,0,1,0,0,0,1];function kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new k,Wa=new Zt,sm=0,Ae=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.array)}};var Yr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},rm=new xi,zr=new k,Hc=new k,ri=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Hc)),this.expandByPoint(zr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,kn=new Qt,Vc=new si,sr=new k,Tn=new xi,Or=new xi,ui=new k,qa=new k,Xa=new k,Be=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gp(t)?Jr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Tn.min),Xa.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(Tn.min,Or.min),Xa.addVectors(Tn.max,Or.max),Tn.expandByPoint(qa),Tn.expandByPoint(Xa)):(Tn.expandByPoint(Or.min),Tn.expandByPoint(Or.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ui.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),ui.add(sr)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new k,l[P]=new k;let h=new k,u=new k,f=new k,p=new Zt,g=new Zt,v=new Zt,d=new k,m=new k;function _(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),u.sub(h),f.sub(h),g.sub(p),v.sub(p);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(d.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),o[P].add(d),o[R].add(d),o[N].add(d),l[P].add(m),l[R].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let N=w[P],F=N.start,I=N.count;for(let z=F,V=Math.min(t.count,F+I);z<V;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new k,E=new k,T=new k,x=new k;function b(P){T.fromBufferAttribute(s,P),x.copy(T);let R=o[P];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,R);let F=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new Ae(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ks()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new k,Ls=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.data.array)}},Gc=new k,om=new k,lm=new Ot,ii=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gc.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cm=0,ns=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Sr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new k,Wc=new k,Ya=new k,Ja=new k,Zr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Ja.dot(this.direction),l=-Ja.dot(Ya),c=Ja.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(Ya,f),p}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,g=e.x-a.x,v=e.y-a.y,d=e.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),x,b,P,R,N,F,I,z,V,q,G,K;if(M>=E&&M>=T?(P=l,F=u,V=g,K=m,l>=0?(x=c,b=h,R=f,N=p,I=v,z=d,q=_,G=w):(x=h,b=c,R=p,N=f,I=d,z=v,q=w,G=_)):E>=T?(P=c,F=f,V=v,K=_,c>=0?(x=h,b=l,R=p,N=u,I=d,z=g,q=w,G=m):(x=l,b=h,R=u,N=p,I=g,z=d,q=m,G=w)):(P=h,F=p,V=d,K=w,h>=0?(x=l,b=c,R=u,N=f,I=g,z=v,q=m,G=_):(x=c,b=l,R=f,N=u,I=v,z=g,q=_,G=m)),P===0)return null;let X=x/P,Q=b/P,vt=1/P,yt=R-X*F,Yt=N-Q*F,$=I-X*V,mt=z-Q*V,St=q-X*K,Pt=G-Q*K,gt=St*mt-Pt*$,Vt=yt*Pt-Yt*St,Fe=$*Yt-mt*yt;if(s){if(gt<0||Vt<0||Fe<0)return null}else if((gt<0||Vt<0||Fe<0)&&(gt>0||Vt>0||Fe>0))return null;let It=gt+Vt+Fe;if(It===0)return null;let le=vt*(gt*F+Vt*V+Fe*K);return(It>0?le<0:le>0)?null:this.at(le/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Po=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new Qt,As=new Zr,Za=new ri,Wu=new k,$a=new k,ja=new k,Ka=new k,qu=new k,Xu=new k,Yu=new k,Qa=new Zt,to=new Zt,eo=new Zt,qc=new he,no=new he,Ju=new k,io=new k,Me=class extends si{constructor(t=new Be,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(qc.fromBufferAttribute(a[c],e),o?no.addScaledVector(qc,u):no.addScaledVector(qc.sub(n),u))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Za.containsPoint(As.origin)===!1&&(As.intersectSphere(Za,Wu)===null||As.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),As.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),w=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,E=w;M<E;M+=3){let T=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=so(this,m,t,n,c,h,u,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let _=o.getX(d),w=o.getX(d+1),M=o.getX(d+2);s=so(this,a,t,n,c,h,u,_,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let d=f[g],m=a[d.materialIndex],_=Math.max(d.start,p.start),w=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,E=w;M<E;M+=3){let T=M,x=M+1,b=M+2;s=so(this,m,t,n,c,h,u,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let _=d,w=d+1,M=d+2;s=so(this,a,t,n,c,h,u,_,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function hm(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===as,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,ja),i.getVertexAttribute("position",c,Ka);let h=hm(i,t,e,n,$a,ja,Ka,Ju);if(h){let u=new k;Xr.getBarycoord(Ju,$a,ja,Ka,u),s&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",l,to),i.getVertexAttribute("uv",c,eo),h.uv=new Zt().addScaledVector(Qa,u.x).addScaledVector(to,u.y).addScaledVector(eo,u.z)),r&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",l,to),i.getVertexAttribute("uv1",c,eo),h.uv1=new Zt().addScaledVector(Qa,u.x).addScaledVector(to,u.y).addScaledVector(eo,u.z)),a&&(i.getVertexAttribute("normal",o,qu),i.getVertexAttribute("normal",l,Xu),i.getVertexAttribute("normal",c,Yu),h.normal=new k().addScaledVector(qu,u.x).addScaledVector(Xu,u.y).addScaledVector(Yu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Xr.getNormal($a,ja,Ka,f.normal),h.face=f,h.barycoord=u}return h}var ki=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ce,h=ce,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Qt,Zu=new Qt,ro=[],$u=new xi,um=new Qt,Br=new Me,kr=new ri,vi=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),$u.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union($u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),kr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Zu.multiplyMatrices(n,rr),Br.matrixWorld=Zu,Br.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=r,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Ko,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new ri,fm=new Zt(.5,.5),ao=new k,Ds=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],v=r[9],d=r[10],m=r[11],_=r[12],w=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,m-g,E-_).normalize(),s[1].setComponents(c+a,p+h,m+g,E+_).normalize(),s[2].setComponents(c+o,p+u,m+v,E+w).normalize(),s[3].setComponents(c-o,p-u,m-v,E-w).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,E-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,E-M).normalize(),e===Hn)s[5].setComponents(c+l,p+f,m+d,E+M).normalize();else if(e===Gr)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=fm.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ju=new Qt,Io=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lo=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new Qt,$c=new Zr,oo=new ri,lo=new k,$r=class extends si{constructor(t=new Be,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Ku.copy(s).invert(),$c.copy(t.ray).applyMatrix4(Ku);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){let d=c.getX(g);lo.fromBufferAttribute(u,d),Qu(lo,d,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,v=p;g<v;g++)lo.fromBufferAttribute(u,g),Qu(lo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qu(i,t,e,n,s,r,a){let o=$c.distanceSqToPoint(i);if(o<e){let l=new k;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jr=class extends gn{constructor(t=[],e=Hi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var oi=class extends gn{constructor(t,e,n=Cn,s,r,a,o=ce,l=ce,c,h=mi,u=1){if(h!==mi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends oi{constructor(t,e=Cn,n=Hi,s,r,a=ce,o=ce,l,c=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gr=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(v,d,m,_,w,M,E,T,x,b,P){let R=M/x,N=E/b,F=M/2,I=E/2,z=T/2,V=x+1,q=b+1,G=0,K=0,X=new k;for(let Q=0;Q<q;Q++){let vt=Q*N-I;for(let yt=0;yt<V;yt++){let Yt=yt*R-F;X[v]=Yt*_,X[d]=vt*w,X[m]=z,c.push(X.x,X.y,X.z),X[v]=0,X[d]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(yt/x),u.push(1-Q/b),G+=1}}for(let Q=0;Q<b;Q++)for(let vt=0;vt<x;vt++){let yt=f+vt+V*Q,Yt=f+vt+V*(Q+1),$=f+(vt+1)+V*(Q+1),mt=f+(vt+1)+V*Q;l.push(yt,Yt,mt),l.push(Yt,$,mt),K+=6}o.addGroup(p,K,P),p+=K,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xr=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new Zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ta=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],d=n/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(p,2));function _(){let M=new k,E=new k,T=0,x=(e-t)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,N=R*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,z=I*l+o,V=Math.sin(z),q=Math.cos(z);E.x=N*V,E.y=-R*n+d,E.z=N*q,u.push(E.x,E.y,E.z),M.set(V,x,q).normalize(),f.push(M.x,M.y,M.z),p.push(I,1-R),P.push(g++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=v[P][b],N=v[P+1][b],F=v[P+1][b+1],I=v[P][b+1];(t>0||P!==0)&&(h.push(R,N,I),T+=3),(e>0||P!==r-1)&&(h.push(N,F,I),T+=3)}c.addGroup(m,T,0),m+=T}function w(M){let E=g,T=new Zt,x=new k,b=0,P=M===!0?t:e,R=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,d*R,0),f.push(0,R,0),p.push(.5,.5),g++;let N=g;for(let F=0;F<=s;F++){let z=F/s*l+o,V=Math.cos(z),q=Math.sin(z);x.x=P*q,x.y=d*R,x.z=P*V,u.push(x.x,x.y,x.z),f.push(0,R,0),T.x=V*.5+.5,T.y=q*.5*R+.5,p.push(T.x,T.y),g++}for(let F=0;F<s;F++){let I=E+F,z=N+F;M===!0?h.push(z,z+1,I):h.push(z+1,z,I),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _i=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],v=[],d=[];for(let m=0;m<h;m++){let _=m*f-a;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-_,0),v.push(0,0,1),d.push(w/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),T=_+1+c*m;p.push(w,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ea=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,f=new k,p=[],g=[],v=[],d=[];for(let m=0;m<=n;m++){let _=[],w=m/n,M=a+w*o,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let P=b/e,R=s+P*r;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(P+x,1-w),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let w=h[m][_+1],M=h[m][_],E=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&p.push(w,M,T),(m!==n-1||l<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tf(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Xf={clone:Hs,merge:hn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var No=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-n;break;case Zc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,l=2*n-e;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,d=v*g,m=-f*d+2*f*v-f*g,_=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-p)*d+(1.5+p)*v+.5*g,M=p*d-p*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[c+E]+w*a[l+E]+M*a[u+E];return r}},zo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Oo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*g;return r}let f=o*2,p=t-1;for(let g=0;g!==o;++g){let v=a[c+g],d=a[l+g],m=p*f+g*2,_=u[m],w=u[m+1],M=t*f+g*2,E=h[M],T=h[M+1],x=xm(n,e,_,E,s);r[g]=Yf(x,v,w,T,d)}return r}};function Yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Yf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=gm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),co(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;co(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;co(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=To;var ss=class extends Rn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Hr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="color";var Ho=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Vo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Rn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Hr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="vector";var go={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(sf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!sf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Wo,vr=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=new WeakMap,qo=class extends vr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=go.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=or.get(a);u===void 0&&(u=[],or.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=fr("img");function l(){h(),e&&e(this);let u=or.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}or.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),go.remove(`image:${t}`);let f=or.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),go.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ns=class extends vr{constructor(t){super(t)}load(t,e,n,s){let r=new gn,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var ho=new k,uo=new Ye,fi=new k,Us=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ho,uo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new k,rf=new Zt,af=new Zt,mn=class extends Us{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,rf,af),e.subVectors(af,rf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _r=class extends Us{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fs=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lr=-90,cr=1,yr=class extends si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new mn(lr,cr,t,e);r.layers=this.layers,this.add(r);let a=new mn(lr,cr,t,e);a.layers=this.layers,this.add(a);let o=new mn(lr,cr,t,e);o.layers=this.layers,this.add(o);let l=new mn(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new mn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",vm=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",_m="[^"+Eh.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Mm=/(WCOD+)?/.source.replace("WCOD",_m),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),wm=new RegExp("^"+ym+Mm+Sm+bm+"$"),Tm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],jc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(e.objectIndex)||fo.includes(s)||fo.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=jc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Dh=class Dh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var Kc=Dh;var zi=Em();function Em(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Am(i){Math.abs(i)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),i=Jt(i,-65504,65504),zi.floatView[0]=i;let t=zi.uint32View[0],e=t>>23&511;return zi.baseTable[e]+((t&8388607)>>zi.shiftTable[e])}function Rm(i){let t=i>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[t]+(i&1023)]+zi.exponentTable[t],zi.floatView[0]}var ia=class{static toHalfFloat(t){return Am(t)}static fromHalfFloat(t){return Rm(t)}};function Rh(i,t,e,n){let s=Cm(n);switch(e){case vh:return i*t;case Ko:return i*t/s.components*s.byteLength;case Qo:return i*t/s.components*s.byteLength;case bi:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case al:case ol:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case fa:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(i){switch(i){case xn:case ph:return{byteLength:1,components:1};case br:case mh:case _n:return{byteLength:2,components:1};case $o:case jo:return{byteLength:2,components:4};case Cn:case Zo:case vn:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Im(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){let v=f[p],d=f[g];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,f[p]=d)}f.length=p+1;for(let g=0,v=f.length;g<v;g++){let d=f[g];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b0=`#ifdef USE_ANISOTROPY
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:zm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:km,batching_vertex:Hm,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:qm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:jm,color_pars_fragment:Km,color_pars_vertex:Qm,color_vertex:t0,common:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:b0,envmap_vertex:d0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:_0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:M0,lights_pars_begin:S0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:z0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:k0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:G0,morphinstance_vertex:W0,morphcolor_vertex:q0,morphnormal_vertex:X0,morphtarget_pars_vertex:Y0,morphtarget_vertex:J0,normal_fragment_begin:Z0,normal_fragment_maps:$0,normal_pars_fragment:j0,normal_pars_vertex:K0,normal_vertex:Q0,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:xg,skinning_pars_vertex:vg,skinning_vertex:_g,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:bg,tonemapping_pars_fragment:wg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Fg,depth_vert:zg,depth_frag:Og,distance_vert:Bg,distance_frag:kg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:qg,meshbasic_frag:Xg,meshlambert_vert:Yg,meshlambert_frag:Jg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:jg,meshnormal_frag:Kg,meshphong_vert:Qg,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},xa=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gr(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:zs});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Ce),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Me(new gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,t,e){return new xa(i,{minFilter:Mi,generateMipmaps:t,type:_n,colorSpace:Ps,depthBuffer:e})}function Tr(i,t,e){return new de({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ke,blending:zs,depthTest:!1,depthWrite:!1})}function Zf(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,jf=256,fx=512,Fh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ll(6/r),16),ux),o=Math.min(2*a,jf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=Ce);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ll(s),jf),fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ti={basic:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:hn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:hn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:hn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:hn([pt.points,pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:hn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:hn([pt.common,pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:hn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:hn([pt.sprite,pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:hn([pt.common,pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:hn([pt.lights,pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ti.physical={uniforms:hn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Nl={r:0,b:0,g:0},px=new Qt,xd=new Ot;xd.set(-1,0,0,0,1,0,0,0,1);function mx(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,g=null;function v(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Hi||x===os||x===aa||x===oa)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(E):T=t.get(T)}return T}function d(E){let T=E.background,x=p.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==b){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Fh(i)),x.renderTarget=g.fromTexture(T,b,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(E){let T=!1,x=v(E);x===null?w(a,o):x&&x.isColor&&(w(x,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,T){let x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new Me(new gr(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:Hs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==oe,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new _i(2,2),new de({name:"BackgroundMaterial",uniforms:Hs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,T){E.getRGB(Nl,Th(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:m,addToRenderList:_,dispose:M}}function gx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,F,I,z,V){let q=!1,G=u(N,z,I,F);r!==G&&(r=G,c(r.object)),q=p(N,z,I,V),q&&g(N,z,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(N,F,I,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,F,I,z){let V=z.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let G=N.isInstancedMesh===!0?N.id:0,K=q[G];K===void 0&&(K={},q[G]=K);let X=K[I.id];X===void 0&&(X={},K[I.id]=X);let Q=X[V];return Q===void 0&&(Q=f(l()),X[V]=Q),Q}function f(N){let F=[],I=[],z=[];for(let V=0;V<e;V++)F[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:z,object:N,attributes:{},index:null}}function p(N,F,I,z){let V=r.attributes,q=F.attributes,G=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let vt=V[X],yt=q[X];if(yt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(yt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(yt=N.instanceColor)),vt===void 0||vt.attribute!==yt||yt&&vt.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(N,F,I,z){let V={},q=F.attributes,G=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let vt=q[X];vt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor));let yt={};yt.attribute=vt,vt&&vt.data&&(yt.data=vt.data),V[X]=yt,G++}r.attributes=V,r.attributesNum=G,r.index=z}function v(){let N=r.newAttributes;for(let F=0,I=N.length;F<I;F++)N[F]=0}function d(N){m(N,0)}function m(N,F){let I=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;I[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),V[N]!==F&&(i.vertexAttribDivisor(N,F),V[N]=F)}function _(){let N=r.newAttributes,F=r.enabledAttributes;for(let I=0,z=F.length;I<z;I++)F[I]!==N[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function w(N,F,I,z,V,q,G){G===!0?i.vertexAttribIPointer(N,F,I,V,q):i.vertexAttribPointer(N,F,I,z,V,q)}function M(N,F,I,z){v();let V=z.attributes,q=I.getAttributes(),G=F.defaultAttributeValues;for(let K in q){let X=q[K];if(X.location>=0){let Q=V[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let vt=Q.normalized,yt=Q.itemSize,Yt=t.get(Q);if(Yt===void 0)continue;let $=Yt.buffer,mt=Yt.type,St=Yt.bytesPerElement,Pt=mt===i.INT||mt===i.UNSIGNED_INT||Q.gpuType===Zo;if(Q.isInterleavedBufferAttribute){let gt=Q.data,Vt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Fe=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)m(X.location+It,gt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let It=0;It<X.locationSize;It++)d(X.location+It);i.bindBuffer(i.ARRAY_BUFFER,$);for(let It=0;It<X.locationSize;It++)w(X.location+It,yt/X.locationSize,mt,vt,Vt*St,(Fe+yt/X.locationSize*It)*St,Pt)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<X.locationSize;gt++)d(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let gt=0;gt<X.locationSize;gt++)w(X.location+gt,yt/X.locationSize,mt,vt,yt*St,yt/X.locationSize*gt*St,Pt)}}else if(G!==void 0){let vt=G[K];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(X.location,vt);break;case 3:i.vertexAttrib3fv(X.location,vt);break;case 4:i.vertexAttrib4fv(X.location,vt);break;default:i.vertexAttrib1fv(X.location,vt)}}}}_()}function E(){P();for(let N in n){let F=n[N];for(let I in F){let z=F[I];for(let V in z){let q=z[V];for(let G in q)h(q[G].object),delete q[G];delete z[V]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let I in F){let z=F[I];for(let V in z){let q=z[V];for(let G in q)h(q[G].object),delete q[G];delete z[V]}}delete n[N.id]}function x(N){for(let F in n){let I=n[F];for(let z in I){let V=I[z];if(V[N.id]===void 0)continue;let q=V[N.id];for(let G in q)h(q[G].object),delete q[G];delete V[N.id]}}}function b(N){for(let F in n){let I=n[F],z=N.isInstancedMesh===!0?N.id:0,V=I[z];if(V!==void 0){for(let q in V){let G=V[q];for(let K in G)h(G[K].object),delete G[K];delete V[q]}delete I[z],Object.keys(I).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function xx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==vn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:T}}function _x(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,w=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,w,p);for(let E=0;E!==w;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let m=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let w=0,M=p;w!==v;++w,M+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Kf=256,yx=3,Mx=20,vd=256,_d=16,Sx=3,bx=new k,wx=new ee,Ol=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=bx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(wx));let d=new yr(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kf,Ll(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===os?this._setSize(t.image.length===0?Kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-yx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function Ex(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function Ax(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===aa||p===oa)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new xa(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===aa||p===oa,v=p===Hi||p===os;if(g||v){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ol(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ol(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,p){return p===aa?f.mapping=Hi:p===oa&&(f.mapping=os),f}function l(f){let p=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Cx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function u(g){let v=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=v!==null?v.count:d.count-1,w=d.count>=65535?Jr:Yr,M=new w(Math.ceil(_/3)*6,1),E=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,P=0;b<_;b+=3){let R=x[b+0],N=x[b+1],F=x[b+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=F,E[P++]=F,E[P++]=R}}else{m=d.version;for(let x=0,b=0;x<_;x+=3){let P=x+0,R=x+1,N=x+2;E[b++]=P,E[b++]=R,E[b++]=R,E[b++]=N,E[b++]=N,E[b++]=P}}M.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,M)}function f(g){let v=r.get(g);if(v){let d=g.index;d!==null&&v.version<d.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Ix(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let v=0;for(let d=0;d<p;d++)v+=f[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*u),x=new Is(T,M,E,u);x.type=vn,x.needsUpdate=!0;let b=w*4;for(let R=0;R<u;R++){let N=d[R],F=m[R],I=_[R],z=M*E*4*R;for(let V=0;V<N.count;V++){let q=V*b;p===!0&&(s.fromBufferAttribute(N,V),T[z+q+0]=s.x,T[z+q+1]=s.y,T[z+q+2]=s.z,T[z+q+3]=0),g===!0&&(s.fromBufferAttribute(F,V),T[z+q+4]=s.x,T[z+q+5]=s.y,T[z+q+6]=s.z,T[z+q+7]=0),v===!0&&(s.fromBufferAttribute(I,V),T[z+q+8]=s.x,T[z+q+9]=s.y,T[z+q+10]=s.z,T[z+q+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Zt(M,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ux={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function Fx(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(h,u),p=new _r(-1,1,1,-1,0,1),g=null,v=null,d=!1,m,_=null,w=[],M=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let b=0;b<w.length;b++){let P=w[b];P.setSize&&P.setSize(T,x)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new ln(x,b,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new ln(x,b,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new oi(x,b),r===!0&&(c.format=Si,c.type=Bs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(x,b),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,x){if(d||T.toneMapping===yi&&w.length===0)return!1;if(_=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,d=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let P=a,R=o;for(let N=0;N<w.length;N++){let F=w[N];F.enabled!==!1&&(F.render(T,R,P,b),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,u.defines={},Kt.getTransfer(g)===oe&&(u.defines.SRGB_TRANSFER="");let N=Ux[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(_),T.render(f,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var yd=new gn,Md=new oi(1,1),Sd=new Kr(1),bd=new Is,wd=new Co,Td=new jr,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kl(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),We(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),We(e,n)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),We(e,n)}}function Wx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Hl(i){return i.version===0&&(i.compareFunction=Sh,i.needsUpdate=!0),i}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(Md):r=yd,e.setTexture2D(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(Sd):r=Td,e.setTextureCube(t||r,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bd,s)}function nv(i){switch(i){case 5126:return zx;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return Jx;case 36294:return Zx;case 36295:return $x;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}function iv(i,t){i.uniform1fv(this.addr,t)}function sv(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function rv(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function av(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function ov(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lv(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cv(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hv(i,t){i.uniform1iv(this.addr,t)}function uv(i,t){i.uniform2iv(this.addr,t)}function fv(i,t){i.uniform3iv(this.addr,t)}function dv(i,t){i.uniform4iv(this.addr,t)}function pv(i,t){i.uniform1uiv(this.addr,t)}function mv(i,t){i.uniform2uiv(this.addr,t)}function gv(i,t){i.uniform3uiv(this.addr,t)}function xv(i,t){i.uniform4uiv(this.addr,t)}function vv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hl(Md):a=yd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wd,r[a])}function yv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hl(Sd):a=Td;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bd,r[a])}function Sv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return av;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nv(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function bv(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sd(e,c===void 0?new zh(o,i,t):new Oh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Bh(o),sd(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wv=37297,Tv=0;function Ev(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ad=new Ot;function Av(i){Kt._getMatrix(ad,Kt.workingColorSpace,i);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function od(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(t),o)}else return r}function Rv(i,t){let e=Av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cv={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function Pv(i,t){let e=Cv[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new k;function Iv(){Kt.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(Uv,Fv)}function Fv(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kh(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(zv,Ov)}function Ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Bv={[sa]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function kv(i){return Bv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[os]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[sh]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function qv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vv(e),u=Wv(e),f=Lv(e),p=Dv(r),g=s.createProgram(),v,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(v=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?qt.tonemapping_pars_fragment:"",e.toneMapping!==yi?Pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),Iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=kh(a),a=ld(a,e),a=cd(a,e),o=kh(o),o=ld(o,e),o=cd(o,e),a=hd(a),o=hd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+v+a,w=m+d+o,M=rd(s,s.VERTEX_SHADER,_),E=rd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(E)||"",z=N.trim(),V=F.trim(),q=I.trim(),G=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{let X=od(s,M,"vertex"),Q=od(s,E,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+X+`
`+Q)}else z!==""?Ut("WebGLProgram: Program Info Log:",z):(V===""||q==="")&&(K=!1);K&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:V,prefix:v},fragmentShader:{log:q,prefix:d}})}s.deleteShader(M),s.deleteShader(E),x=new wr(s,g),b=Nv(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,wv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var Xv=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function Yv(i){return i===bi||i===fa||i===da}function Jv(i,t,e,n,s,r){let a=new qr,o=new Hh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,P,R,N,F){let I=R.fog,z=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||V,q),K=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=Q!==void 0?Q.length:0,yt=0;z.morphAttributes.position!==void 0&&(yt=1),z.morphAttributes.normal!==void 0&&(yt=2),z.morphAttributes.color!==void 0&&(yt=3);let Yt,$,mt,St;if(K){let dt=Ti[K];Yt=dt.vertexShader,$=dt.fragmentShader}else{Yt=x.vertexShader,$=x.fragmentShader;let dt=o.getVertexShaderStage(x),Wt=o.getFragmentShaderStage(x);o.update(x,dt,Wt),mt=dt.id,St=Wt.id}let Pt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,It=!!x.map,le=!!x.matcap,be=!!G,$t=be&&G.isPMREMTexture===!0,$e=!!x.aoMap,Le=!!x.lightMap,Fn=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,$n=!!x.displacementMap,je=!!x.emissiveMap,bn=!!x.metalnessMap,zn=!!x.roughnessMap,On=x.anisotropy>0,U=x.clearcoat>0,Bn=x.diffuseRoughness>0,Te=x.dispersion>0,Ee=x.retroreflectivity>0,ot=x.iridescence>0,He=x.sheen>0,Lt=x.transmission>0,Ht=On&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,O=U&&!!x.clearcoatRoughnessMap,tt=Bn&&!!x.diffuseRoughnessMap,j=ot&&!!x.iridescenceMap,st=ot&&!!x.iridescenceThicknessMap,lt=He&&!!x.sheenColorMap,J=He&&!!x.sheenRoughnessMap,Z=!!x.specularMap,rt=!!x.specularColorMap,Mt=!!x.specularIntensityMap,C=Lt&&!!x.transmissionMap,Y=Lt&&!!x.thicknessMap,et=!!x.gradientMap,it=!!x.alphaMap,ut=x.alphaTest>0,ft=!!x.alphaHash,Dt=!!x.extensions,nt=yi;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Gt=$t?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,At={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:$,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:le,envMap:be,envMapMode:be&&G.mapping,envMapPMREM:$t,envMapMaxLod:$t?Gt.length-1:null,envMapSize:$t?Gt[0].width:null,aoMap:$e,lightMap:Le,bumpMap:Fn,normalMap:we,displacementMap:$n,emissiveMap:je,normalMapObjectSpace:we&&x.normalMapType===Lf,normalMapTangentSpace:we&&x.normalMapType===yh,packedNormalMap:we&&x.normalMapType===yh&&Yv(x.normalMap.format),metalnessMap:bn,roughnessMap:zn,anisotropy:On,anisotropyMap:Ht,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:Bn,diffuseRoughnessMap:tt,dispersion:Te,retroreflection:Ee,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:st,sheen:He,sheenColorMap:lt,sheenRoughnessMap:J,specularMap:Z,specularColorMap:rt,specularIntensityMap:Mt,transmission:Lt,transmissionMap:C,thicknessMap:Y,gradientMap:et,opaque:x.transparent===!1&&x.blending===Sr&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:ft,combine:x.combine,mapUv:It&&p(x.map.channel),aoMapUv:$e&&p(x.aoMap.channel),lightMapUv:Le&&p(x.lightMap.channel),bumpMapUv:Fn&&p(x.bumpMap.channel),normalMapUv:we&&p(x.normalMap.channel),displacementMapUv:$n&&p(x.displacementMap.channel),emissiveMapUv:je&&p(x.emissiveMap.channel),metalnessMapUv:bn&&p(x.metalnessMap.channel),roughnessMapUv:zn&&p(x.roughnessMap.channel),anisotropyMapUv:Ht&&p(x.anisotropyMap.channel),clearcoatMapUv:A&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:Z&&p(x.specularMap.channel),specularColorMapUv:rt&&p(x.specularColorMap.channel),specularIntensityMapUv:Mt&&p(x.specularIntensityMap.channel),transmissionMapUv:C&&p(x.transmissionMap.channel),thicknessMapUv:Y&&p(x.thicknessMap.channel),alphaMapUv:it&&p(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(we||On),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(It||it),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:yt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:je&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(d(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function d(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=f[x.type],P;if(b){let R=Ti[b];P=Xf.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new qv(i,b,x,s),c.push(P),h.set(b,P)),P}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function Zv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,v,d,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=g,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=d,_.group=m),t++,_}function l(f,p,g,v,d,m,_){_.reversedDepth===!0&&(d=-d);let w=o(f,p,g,v,d,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(f,p,g,v,d,m){let _=o(f,p,g,v,d,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||$v),n.length>1&&n.sort(p||fd),s.length>1&&s.sort(p||fd)}function u(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function jv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ee};break;case"SpotLight":e={position:new k,direction:new k,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t_=0;function e_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n_(i){let t=new Kv,e=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Qt,a=new Qt;function o(c){let h=0,u=0,f=0,p=0,g=0,v=0,d=0,m=0,_=0,w=0,M=0,E=0,T=0,x=0,b=0,P=0;c.sort(e_);for(let N=0,F=c.length;N<F;N++){let I=c[N],z=I.color,V=I.intensity,q=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bi?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*V,u+=z.g*V,f+=z.b*V;else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=G;let vt=X.getViewportCount();for(let yt=0;yt<vt;yt++)n.sunShadowMatrix[v+yt]=X.getMatrix(yt),n.sunShadowCascade[v+yt]=X._cascadeData[yt];v+=vt,g++}n.sun[p]=K,p++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=I.shadow.matrix,E++}n.directional[d]=K,d++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(z).multiplyScalar(V),K.distance=q,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[_]=K;let X=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=X.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=G,x++}_++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(z).multiplyScalar(V),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=K,w++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let X=I.shadow,Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=K,m++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(V),K.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[M]=K,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=b,n.version=t_++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,d=0,m=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function pd(i){let t=new n_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function i_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pd(i),t.set(s,[o])):r>=a.length?(o=new pd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,a_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],o_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],md=new Qt,ma=new k,Uh=new k;function l_(i,t,e){let n=new Ds,s=new Zt,r=new Zt,a=new he,o=new No,l=new Uo,c={},h=e.maxTextureSize,u={[as]:Ke,[Ke]:as,[Pe]:Pe},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let m=this.type;this.render=function(T,x,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===cf&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(zs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=T.length;z<V;z++){let q=T[z],G=q.shadow;if(G===void 0){Ut("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Mr){if(q.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ln(s.x,s.y,{format:bi,type:_n,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new oi(s.x,s.y,vn),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=mi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ce,G.map.depthTexture.magFilter=ce}else q.isPointLight?(G.map=new xa(s.x),G.map.depthTexture=new Kr(s.x,Cn)):(G.map=new ln(s.x,s.y),G.map.depthTexture=new oi(s.x,s.y,Cn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=mi,this.type===sa?(G.map.depthTexture.compareFunction=X?Mh:pa,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ce,G.map.depthTexture.magFilter=ce);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,b);let vt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let yt=0;yt<Q;yt++){let Yt=G.getCamera(yt);if(q.isPointLight){let $=G.camera,mt=G.matrix,St=q.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),ma.setFromMatrixPosition(q.matrixWorld),$.position.copy(ma),Uh.copy($.position),Uh.add(a_[yt]),$.up.copy(o_[yt]),$.lookAt(Uh),$.updateMatrixWorld(),mt.makeTranslation(-ma.x,-ma.y,-ma.z),md.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(md,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(G.map),i.clear());let $=G.getViewport(yt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=G.getFrustum(yt),M(x,b,Yt,q,vt,this.type)}G.isPointLightShadow!==!0&&this.type===Mr&&_(G,b),G.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(P,R,N)};function _(T,x){let b=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(s.x,s.y,{format:bi,type:_n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,p,v,null)}function w(T,x,b,P){let R=null,N=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,I=x.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let V=z[I];V===void 0&&(V=R.clone(),z[I]=V,x.addEventListener("dispose",E)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Mr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=b}return R}function M(T,x,b,P,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Mr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let z=t.update(T),V=T.material;if(Array.isArray(V)){let q=z.groups;for(let G=0,K=q.length;G<K;G++){let X=q[G],Q=V[X.materialIndex];if(Q&&Q.visible){let vt=w(T,Q,P,N);T.onBeforeShadow(i,T,x,b,z,vt,X),i.renderBufferDirect(b,null,z,vt,T,X),T.onAfterShadow(i,T,x,b,z,vt,X)}}}else if(V.visible){let q=w(T,V,P,N);T.onBeforeShadow(i,T,x,b,z,q,null),i.renderBufferDirect(b,null,z,q,T,null),T.onAfterShadow(i,T,x,b,z,q,null)}}let I=T.children;for(let z=0,V=I.length;z<V;z++)M(I[z],x,b,P,R,N)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function c_(i,t){function e(){let C=!1,Y=new he,et=null,it=new he(0,0,0,0);return{setMask:function(ut){et!==ut&&!C&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){C=ut},setClear:function(ut,ft,Dt,nt,Gt){Gt===!0&&(ut*=nt,ft*=nt,Dt*=nt),Y.set(ut,ft,Dt,nt),it.equals(Y)===!1&&(i.clearColor(ut,ft,Dt,nt),it.copy(Y))},reset:function(){C=!1,et=null,it.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,et=null,it=null,ut=null;return{setReversed:function(ft){if(Y!==ft){let Dt=t.get("EXT_clip_control");ft?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=ft;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(ft){ft?gt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(ft){et!==ft&&!C&&(i.depthMask(ft),et=ft)},setFunc:function(ft){if(Y&&(ft=Vf[ft]),it!==ft){switch(ft){case xo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ft}},setLocked:function(ft){C=ft},setClear:function(ft){ut!==ft&&(ut=ft,Y&&(ft=1-ft),i.clearDepth(ft))},reset:function(){C=!1,et=null,it=null,ut=null,Y=!1}}}function s(){let C=!1,Y=null,et=null,it=null,ut=null,ft=null,Dt=null,nt=null,Gt=null;return{setTest:function(At){C||(At?gt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(At){Y!==At&&!C&&(i.stencilMask(At),Y=At)},setFunc:function(At,dt,Wt){(et!==At||it!==dt||ut!==Wt)&&(i.stencilFunc(At,dt,Wt),et=At,it=dt,ut=Wt)},setOp:function(At,dt,Wt){(ft!==At||Dt!==dt||nt!==Wt)&&(i.stencilOp(At,dt,Wt),ft=At,Dt=dt,nt=Wt)},setLocked:function(At){C=At},setClear:function(At){Gt!==At&&(i.clearStencil(At),Gt=At)},reset:function(){C=!1,Y=null,et=null,it=null,ut=null,ft=null,Dt=null,nt=null,Gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],v=null,d=!1,m=null,_=null,w=null,M=null,E=null,T=null,x=null,b=new ee(0,0,0),P=0,R=!1,N=null,F=null,I=null,z=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let Q=null,vt={},yt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),$=new he().fromArray(yt),mt=new he().fromArray(Yt);function St(C,Y,et,it){let ut=new Uint8Array(4),ft=i.createTexture();i.bindTexture(C,ft),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<et;Dt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(Y+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ft}let Pt={};Pt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(ur),we(!1),$n(Qc),gt(i.CULL_FACE),Le(zs);function gt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Vt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Fe(C,Y){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[C]===Y?!1:(i.bindFramebuffer(C,Y),f[C]=Y,!0)}function It(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function le(C,Y){let et=g,it=!1;if(C){et=p.get(Y),et===void 0&&(et=[],p.set(Y,et));let ut=C.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Dt=ut.length;ft<Dt;ft++)et[ft]=i.COLOR_ATTACHMENT0+ft;et.length=ut.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function be(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let $t={[Os]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};$t[df]=i.MIN,$t[pf]=i.MAX;let $e={[mf]:i.ZERO,[gf]:i.ONE,[xf]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(C,Y,et,it,ut,ft,Dt,nt,Gt,At){if(C===zs){d===!0&&(Vt(i.BLEND),d=!1);return}if(d===!1&&(gt(i.BLEND),d=!0),C!==hf){if(C!==m||At!==R){if((_!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),_=Os,E=Os),At)switch(C){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",C);break}else switch(C){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",C);break}w=null,M=null,T=null,x=null,b.set(0,0,0),P=0,m=C,R=At}return}ut=ut||Y,ft=ft||et,Dt=Dt||it,(Y!==_||ut!==E)&&(i.blendEquationSeparate($t[Y],$t[ut]),_=Y,E=ut),(et!==w||it!==M||ft!==T||Dt!==x)&&(i.blendFuncSeparate($e[et],$e[it],$e[ft],$e[Dt]),w=et,M=it,T=ft,x=Dt),(nt.equals(b)===!1||Gt!==P)&&(i.blendColor(nt.r,nt.g,nt.b,Gt),b.copy(nt),P=Gt),m=C,R=!1}function Fn(C,Y){C.side===Pe?Vt(i.CULL_FACE):gt(i.CULL_FACE);let et=C.side===Ke;Y&&(et=!et),we(et),C.blending===Sr&&C.transparent===!1?Le(zs):Le(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let it=C.stencilWrite;o.setTest(it),it&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),bn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function $n(C){C!==of?(gt(i.CULL_FACE),C!==F&&(C===Qc?i.cullFace(i.BACK):C===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),F=C}function je(C){C!==I&&(G&&i.lineWidth(C),I=C)}function bn(C,Y,et){C?(gt(i.POLYGON_OFFSET_FILL),(z!==Y||V!==et)&&(z=Y,V=et,a.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):Vt(i.POLYGON_OFFSET_FILL)}function zn(C){C?gt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function On(C){C===void 0&&(C=i.TEXTURE0+q-1),Q!==C&&(i.activeTexture(C),Q=C)}function U(C,Y,et){et===void 0&&(Q===null?et=i.TEXTURE0+q-1:et=Q);let it=vt[et];it===void 0&&(it={type:void 0,texture:void 0},vt[et]=it),(it.type!==C||it.texture!==Y)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(C,Y||Pt[C]),it.type=C,it.texture=Y)}function Bn(){let C=vt[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function ot(){try{i.texSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function He(){try{i.texSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function st(C,Y){u[C]!==Y&&(i.pixelStorei(C,Y),u[C]=Y)}function lt(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function J(C){mt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),mt.copy(C))}function Z(C,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let it=et.get(C);it===void 0&&(it=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,it,it),et.set(C,it))}function rt(C,Y,et){let ut=c.get(Y).get(C);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,vt={},f={},l={},p=new WeakMap,g=[],v=null,d=!1,m=null,_=null,w=null,M=null,E=null,T=null,x=null,b=new ee(0,0,0),P=0,R=!1,N=null,F=null,I=null,z=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Vt,bindFramebuffer:Fe,getBoundFramebuffer:It,drawBuffers:le,useProgram:be,setBlending:Le,setMaterial:Fn,setFlipSided:we,setCullFace:$n,setLineWidth:je,setPolygonOffset:bn,setScissorTest:zn,activeTexture:On,bindTexture:U,unbindTexture:Bn,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:O,texImage3D:tt,pixelStorei:st,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:rt,texStorage2D:A,texStorage3D:y,texSubImage2D:ot,texSubImage3D:He,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ht,scissor:lt,viewport:J,reset:Mt}}function h_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return d?new OffscreenCanvas(A,y):fr("canvas")}function _(A,y,O){let tt=1,j=Ht(A);if((j.width>O||j.height>O)&&(tt=O/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let st=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);f===void 0&&(f=m(st,lt));let J=y?m(st,lt):f;return J.width=st,J.height=lt,J.getContext("2d").drawImage(A,0,0,st,lt),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+lt+")."),J}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,O,tt,j,st=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8),O===i.UNSIGNED_SHORT&&lt&&(J=lt.R16_EXT),O===i.SHORT&&lt&&(J=lt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),y===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8),O===i.UNSIGNED_SHORT&&lt&&(J=lt.RG16_EXT),O===i.SHORT&&lt&&(J=lt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&lt&&(J=lt.RGB16_EXT),O===i.SHORT&&lt&&(J=lt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let Z=st?Vr:Kt.getTransfer(j);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=Z===oe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&lt&&(J=lt.RGBA16_EXT),O===i.SHORT&&lt&&(J=lt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(A,y){let O;return A?y===null||y===Cn||y===Bs?O=i.DEPTH24_STENCIL8:y===vn?O=i.DEPTH32F_STENCIL8:y===br&&(O=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Cn||y===Bs?O=i.DEPTH_COMPONENT24:y===vn?O=i.DEPTH_COMPONENT32F:y===br&&(O=i.DEPTH_COMPONENT16),O}function b(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ce&&A.minFilter!==Ce?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function P(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),v.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function N(A){I(A.target)}function F(A){z(A.target)}function I(A){A.removeEventListener("dispose",N),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",F),R(A),K(A)}function V(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):I(y))}g.clear(),u.clear()}function q(A){let y=n.get(A);if(y.__webglInit===void 0)return;let O=A.source,tt=p.get(O);if(tt){let j=tt[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(tt).length===0&&p.delete(O)}n.remove(A)}function G(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let O=A.source,tt=p.get(O);delete tt[y.__cacheKey],a.memory.textures--}function K(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&I(O),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let st=0;st<y.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[j][st]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=A.textures;for(let j=0,st=tt.length;j<st;j++){let lt=n.get(tt[j]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(A)}let X=0;function Q(){X=0}function vt(){return X}function yt(A){X=A}function Yt(){let A=X;return A>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function mt(A,y){let O=n.get(A);if(A.isVideoTexture&&He(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let tt=A.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function St(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Le(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Pt(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Le(O,A,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function gt(A,y){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Fn(O,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let Vt={[Cs]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},Fe={[ce]:i.NEAREST,[Jo]:i.NEAREST_MIPMAP_NEAREST,[dh]:i.NEAREST_MIPMAP_LINEAR,[Ce]:i.LINEAR,[Pf]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},It={[Nf]:i.NEVER,[Sh]:i.ALWAYS,[Uf]:i.LESS,[pa]:i.LEQUAL,[Ff]:i.EQUAL,[Mh]:i.GEQUAL,[zf]:i.GREATER,[Of]:i.NOTEQUAL};function le(A,y){let O=y.magFilter,tt=y.minFilter;if(y.type===vn&&y.format!==mi&&y.format!==Si&&t.has("OES_texture_float_linear")===!1&&((O!==ce||tt!==ce&&tt!==Jo)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ce,tt=tt!==ce&&tt!==Ce&&y.mipmaps.length>0?Jo:ce),i.texParameteri(A,i.TEXTURE_WRAP_S,Vt[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Vt[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Vt[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Fe[O]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Fe[tt]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ce||y.minFilter!==dh&&y.minFilter!==Mi||y.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function be(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),P(y));let tt=y.source,j=p.get(tt);j===void 0&&(j={},p.set(tt,j));let st=$(y);if(st!==A.__cacheKey){j[st]===void 0&&(j[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[st].usedTimes++;let lt=j[A.__cacheKey];lt!==void 0&&(j[A.__cacheKey].usedTimes--,lt.usedTimes===0&&G(y)),A.__cacheKey=st,A.__webglTexture=j[st].texture}return O}function $t(A,y,O){return Math.floor(Math.floor(A/O)/y)}function $e(A,y,O,tt){let st=A.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,tt,y.data);else{st.sort((Mt,C)=>Mt.start-C.start);let lt=0;for(let Mt=1;Mt<st.length;Mt++){let C=st[lt],Y=st[Mt],et=C.start+C.count,it=$t(Y.start,y.width,4),ut=$t(C.start,y.width,4);Y.start<=et+1&&it===ut&&$t(Y.start+Y.count-1,y.width,4)===it?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++lt,st[lt]=Y)}st.length=lt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Mt=0,C=st.length;Mt<C;Mt++){let Y=st[Mt],et=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),ut=et%y.width,ft=Math.floor(et/y.width),Dt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,ut,ft,Dt,nt,O,tt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Le(A,y,O){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);let j=be(A,y),st=y.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+O);let lt=n.get(st);if(st.version!==lt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=Kt.getPrimaries(Kt.workingColorSpace),Gt=y.colorSpace===Pn?null:Kt.getPrimaries(y.colorSpace),At=y.colorSpace===Pn||nt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=_(y.image,!1,s.maxTextureSize);Z=Lt(y,Z);let rt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),C=T(y.internalFormat,rt,Mt,y.normalized,y.colorSpace,y.isVideoTexture);le(tt,y);let Y,et=y.mipmaps,it=y.isVideoTexture!==!0,ut=lt.__version===void 0||j===!0,ft=st.dataReady,Dt=b(y,Z);if(y.isDepthTexture)C=x(y.format===Si,y.type),ut&&(it?e.texStorage2D(i.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,rt,Mt,null));else if(y.isDataTexture)if(et.length>0){it&&ut&&e.texStorage2D(i.TEXTURE_2D,Dt,C,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)Y=et[nt],it?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,rt,Mt,Y.data);y.generateMipmaps=!1}else it?(ut&&e.texStorage2D(i.TEXTURE_2D,Dt,C,Z.width,Z.height),ft&&$e(y,Z,rt,Mt)):e.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,rt,Mt,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){it&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,et[0].width,et[0].height,Z.depth);for(let nt=0,Gt=et.length;nt<Gt;nt++)if(Y=et[nt],y.format!==cn)if(rt!==null)if(it){if(ft)if(y.layerUpdates.size>0){let At=Rh(Y.width,Y.height,y.format,y.type);for(let dt of y.layerUpdates){let Wt=Y.data.subarray(dt*At/Y.data.BYTES_PER_ELEMENT,(dt+1)*At/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,Y.width,Y.height,1,rt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,rt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,C,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,rt,Mt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,C,Y.width,Y.height,Z.depth,0,rt,Mt,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(i.TEXTURE_2D,Dt,C,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)Y=et[nt],y.format!==cn?rt!==null?it?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,Mt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,rt,Mt,Y.data)}else if(y.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,Z.width,Z.height,Z.depth),ft)if(y.layerUpdates.size>0){let nt=Rh(Z.width,Z.height,y.format,y.type);for(let Gt of y.layerUpdates){let At=Z.data.subarray(Gt*nt/Z.data.BYTES_PER_ELEMENT,(Gt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,Z.width,Z.height,1,rt,Mt,At)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,rt,Mt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,rt,Mt,Z.data);else if(y.isData3DTexture)it?(ut&&e.texStorage3D(i.TEXTURE_3D,Dt,C,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,rt,Mt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,rt,Mt,Z.data);else if(y.isFramebufferTexture){if(ut)if(it)e.texStorage2D(i.TEXTURE_2D,Dt,C,Z.width,Z.height);else{let nt=Z.width,Gt=Z.height;for(let At=0;At<Dt;At++)e.texImage2D(i.TEXTURE_2D,At,C,nt,Gt,0,rt,Mt,null),nt>>=1,Gt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),u.add(y),nt.onpaint=Wt=>{let ze=Wt.changedElements;for(let jn of u)ze.includes(jn.image)&&(jn.needsUpdate=!0)},nt.requestPaint();return}let Gt;try{Gt=nt.getElementImageDefaultSize(Z)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;nt.requestPaint();return}let At=Math.ceil(Gt.width),dt=Math.ceil(Gt.height);if(At===0||dt===0)return;(ut||A.__width!==At||A.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=At,A.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:At,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ut){let nt=Ht(et[0]);e.texStorage2D(i.TEXTURE_2D,Dt,C,nt.width,nt.height)}for(let nt=0,Gt=et.length;nt<Gt;nt++)Y=et[nt],it?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,rt,Mt,Y):e.texImage2D(i.TEXTURE_2D,nt,C,rt,Mt,Y);y.generateMipmaps=!1}else if(it){if(ut){let nt=Ht(Z);e.texStorage2D(i.TEXTURE_2D,Dt,C,nt.width,nt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,Mt,Z)}else e.texImage2D(i.TEXTURE_2D,0,C,rt,Mt,Z);w(y)&&y.mipmapsAutoUpdate===!0&&M(tt),lt.__version=st.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Fn(A,y,O){if(y.image.length!==6)return;let tt=be(A,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let st=n.get(j);if(j.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);let lt=Kt.getPrimaries(Kt.workingColorSpace),J=y.colorSpace===Pn?null:Kt.getPrimaries(y.colorSpace),Z=y.colorSpace===Pn||lt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,Mt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let dt=0;dt<6;dt++)!rt&&!Mt?C[dt]=_(y.image[dt],!0,s.maxCubemapSize):C[dt]=Mt?y.image[dt].image:y.image[dt],C[dt]=Lt(y,C[dt]);let Y=C[0],et=r.convert(y.format,y.colorSpace),it=r.convert(y.type),ut=T(y.internalFormat,et,it,y.normalized,y.colorSpace),ft=y.isVideoTexture!==!0,Dt=st.__version===void 0||tt===!0,nt=j.dataReady,Gt=b(y,Y);le(i.TEXTURE_CUBE_MAP,y);let At;if(y.isDepthTexture){if(ut=x(y.format===Si,y.type),Dt)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,Y.width,Y.height,0,et,it,null)}else if(rt){ft&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,Y.width,Y.height);for(let dt=0;dt<6;dt++){At=C[dt].mipmaps;for(let Wt=0;Wt<At.length;Wt++){let ze=At[Wt];y.format!==cn?et!==null?ft?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,0,0,ze.width,ze.height,et,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,ut,ze.width,ze.height,0,ze.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,0,0,ze.width,ze.height,et,it,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,ut,ze.width,ze.height,0,et,it,ze.data)}}}else{if(At=y.mipmaps,ft&&Dt){At.length>0&&Gt++;let dt=Ht(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Mt){ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,C[dt].width,C[dt].height,et,it,C[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,C[dt].width,C[dt].height,0,et,it,C[dt].data);for(let Wt=0;Wt<At.length;Wt++){let jn=At[Wt].image[dt].image;ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,0,0,jn.width,jn.height,et,it,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,ut,jn.width,jn.height,0,et,it,jn.data)}}else{ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,et,it,C[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,et,it,C[dt]);for(let Wt=0;Wt<At.length;Wt++){let ze=At[Wt];ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,0,0,et,it,ze.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,ut,et,it,ze.image[dt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),st.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function we(A,y,O,tt,j,st){let lt=r.convert(O.format,O.colorSpace),J=r.convert(O.type),Z=T(O.internalFormat,lt,J,O.normalized,O.colorSpace),rt=n.get(y),Mt=n.get(O);if(Mt.__renderTarget=y,!rt.__hasExternalTextures){let C=Math.max(1,y.width>>st),Y=Math.max(1,y.height>>st);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,st,Z,C,Y,y.depth,0,lt,J,null):e.texImage2D(j,st,Z,C,Y,0,lt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,0,Ee(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(A,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let tt=y.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,st=x(y.stencilBuffer,j),lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(y),st,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(y),st,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,st,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,A)}else{let tt=y.textures;for(let j=0;j<tt.length;j++){let st=tt[j],lt=r.convert(st.format,st.colorSpace),J=r.convert(st.type),Z=T(st.internalFormat,lt,J,st.normalized,st.colorSpace);ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(y),Z,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(y),Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(A,y,O){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let st=tt?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||st.width!==y.width||st.height!==y.height)&&(st.width=y.width,st.height=y.height,y.depthTexture.needsUpdate=!0),tt?gt(y.depthTexture,0):mt(y.depthTexture,0);let lt=j.__webglTexture,J=Ee(y),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,rt=y.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===mi)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,lt,0);else if(y.depthTexture.format===Si)ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(A){let y=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=tt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)je(y.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?je(y.__webglFramebuffer[0],A,0):je(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),$n(y.__webglDepthbuffer[tt],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),$n(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(A,y,O){let tt=n.get(A);y!==void 0&&we(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&bn(A)}function On(A){let y=A.texture,O=n.get(A),tt=n.get(y);A.addEventListener("dispose",F),P(A);let j=A.textures,st=A.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,a.memory.textures++),st){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let Z=0;Z<y.mipmaps.length;Z++)O.__webglFramebuffer[J][Z]=i.createFramebuffer()}else O.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)O.__webglFramebuffer[J]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(lt)for(let J=0,Z=j.length;J<Z;J++){let rt=n.get(j[J]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Z=j[J];O.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let rt=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),C=T(Z.internalFormat,rt,Mt,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=Ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,O.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),$n(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),le(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)we(O.__webglFramebuffer[J][Z],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else we(O.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let J=0,Z=j.length;J<Z;J++){let rt=j[J],Mt=n.get(rt),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Mt.__webglTexture),le(C,rt),we(O.__webglFramebuffer,A,rt,i.COLOR_ATTACHMENT0+J,C,0),w(rt)&&M(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),le(J,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)we(O.__webglFramebuffer[Z],A,y,i.COLOR_ATTACHMENT0,J,Z);else we(O.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,J,0);w(y)?M(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&bn(A)}function U(A){let y=A.textures;for(let O=0,tt=y.length;O<tt;O++){let j=y[O];if(w(j)&&j.mipmapsAutoUpdate===!0){let st=E(A),lt=n.get(j).__webglTexture;e.bindTexture(st,lt),M(st),e.unbindTexture()}}}let Bn=[];function Te(A){if(A.samples>0){if(ot(A)===!1){let y=A.textures,O=A.width,tt=A.height,j=i.COLOR_BUFFER_BIT,st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(A),J=y.length>1;if(J)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let Mt=n.get(y[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,O,tt,0,0,O,tt,j,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+rt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Bn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let Mt=n.get(y[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ee(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function He(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Lt(A,y){let O=A.colorSpace,tt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Ps&&O!==Pn&&(Kt.getTransfer(O)===oe?(tt!==cn||j!==xn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",O)),y}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=Q,this.getTextureUnits=vt,this.setTextureUnits=yt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=gt,this.rebindTextures=zn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ot,this.dispose=V}function u_(i,t){function e(n,s=Pn){let r,a=Kt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===_h)return i.RGB;if(n===cn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===fa||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===da||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",d=new Gh,m={},_=e.getContextAttributes(),w=null,M=null,E=[],T=[],x=new Zt,b=null,P=null,R=new mn;R.viewport=new he;let N=new mn;N.viewport=new he;let F=[R,N],I=new Xo,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=E[$];return mt===void 0&&(mt=new mr,E[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=E[$];return mt===void 0&&(mt=new mr,E[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=E[$];return mt===void 0&&(mt=new mr,E[$]=mt),mt.getHandSpace()};function q($){let mt=T.indexOf($.inputSource);if(mt===-1)return;let St=E[mt];St!==void 0&&(St.update($.inputSource,$.frame,c||a),St.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let $=0;$<E.length;$++){let mt=T[$];mt!==null&&(T[$]=null,E[$].disconnect(mt))}z=null,V=null,d.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(w),p=null,f=null,u=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?Si:mi,Pt=_.stencil?Bs:Cn);let Vt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ln(f.textureWidth,f.textureHeight,{format:cn,type:xn,depthTexture:new oi(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ln(p.framebufferWidth,p.framebufferHeight,{format:cn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K($){for(let mt=0;mt<$.removed.length;mt++){let St=$.removed[mt],Pt=T.indexOf(St);Pt>=0&&(T[Pt]=null,E[Pt].disconnect(St))}for(let mt=0;mt<$.added.length;mt++){let St=$.added[mt],Pt=T.indexOf(St);if(Pt===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=T.length){T.push(St),Pt=Vt;break}else if(T[Vt]===null){T[Vt]=St,Pt=Vt;break}if(Pt===-1)break}let gt=E[Pt];gt&&gt.connect(St)}}function X($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let mt=$.near,St=$.far;d.texture!==null&&(d.depthNear>0&&(mt=d.depthNear),d.depthFar>0&&(St=d.depthFar)),I.near=N.near=R.near=mt,I.far=N.far=R.far=St,(z!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,V=I.far),I.layers.mask=$.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Pt=$.parent,gt=I.cameras;X(I,Pt);for(let Vt=0;Vt<gt.length;Vt++)X(gt[Vt],Pt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Q($,I,Pt)};function Q($,mt,St){St===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Eo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function($){return m[$]};let vt=null;function yt($,mt){if(h=mt.getViewerPose(c||a),g=mt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Pt=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let It=0;It<St.length;It++){let le=St[It],be=null;if(p!==null)be=p.getViewport(le);else{let $e=u.getViewSubImage(f,le);be=$e.viewport,It===0&&(t.setRenderTargetTextures(M,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(M))}let $t=F[It];$t===void 0&&($t=new mn,$t.layers.enable(It),$t.viewport=new he,F[It]=$t),$t.matrix.fromArray(le.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(le.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(be.x,be.y,be.width,be.height),It===0&&(I.matrix.copy($t.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push($t)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let It=u.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&d.init(It,s.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let It=0;It<St.length;It++){let le=St[It].camera;if(le){let be=m[le];be||(be=new Qr,m[le]=be);let $t=u.getCameraImage(le);be.sourceTexture=$t}}}}for(let St=0;St<E.length;St++){let Pt=T[St],gt=E[St];Pt!==null&&gt!==void 0&&gt.update(Pt,mt,c||a)}vt&&vt($,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}let Yt=new gd;Yt.setAnimationLoop(yt),this.setAnimationLoop=function($){vt=$},this.dispose=function(){}}},p_=new Qt,Ed=new Ot;Ed.set(-1,0,0,0,1,0,0,0,1);function m_(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Th(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,_,w):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ke&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ke&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,M=_.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ed),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,_,w){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=w*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,t,e,n){let s={},r={};function a(_,w){let M=w.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,w){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",d));let E=w.program;n.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let w=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=M.length;T<x;T++){let b=M[T];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],T,P,E);else h(b,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,M,E){if(f(_,w,M,E)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let R=x[P],N=v(R,!0);u(R,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function f(_,w,M,E){let T=_.value,x=w+"_"+M;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],P=!1;for(let R=0;R<T.length;R++)p(T[R],b,R)===!0&&(P=!0);return P}return p(T,E,x)}function p(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let E=w[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let w=_.uniforms,M=0,E=16;for(let x=0,b=w.length;x<b;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=P.length;R<N;R++){let F=P[R],I=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(w[x])||Array.isArray(F.value),V=M;for(let G=0,K=I.length;G<K;G++){let X=I[G],Q=v(X,z),vt=M%E,yt=vt%Q.boundary,Yt=vt+yt;M+=yt,Yt!==0&&E-Yt<Q.storage&&(M+=E-Yt),G===0&&(V=M),M+=Q.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let T=M%E;return T>0&&(M+=E-T),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let w=_.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function v_(){return wi===null&&(wi=new ki(x_,16,16,bi,_n),wi.name="DFG_LUT",wi.minFilter=Ce,wi.magFilter=Ce,wi.wrapS=di,wi.wrapT=di,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Bl=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,d=new Set([el,tl,Qo]),m=new Set([xn,Cn,br,Bs,$o,jo]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,I=null,z=null,V=null;this._outputColorSpace=En;let q=0,G=0,K=null,X=-1,Q=null,vt=new he,yt=new he,Yt=null,$=new ee(0),mt=0,St=e.width,Pt=e.height,gt=1,Vt=null,Fe=null,It=new he(0,0,St,Pt),le=new he(0,0,St,Pt),be=!1,$t=new Ds,$e=new Io,Le=!1,Fn=!1,we=new Qt,$n=new k,je=new he,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function On(){return K===null?gt:1}let U=n;function Bn(S,L){return e.getContext(S,L)}let Te,Ee,ot,He,Lt,Ht,A,y,O,tt,j,st,lt,J,Z,rt,Mt,C,Y,et,it,ut,ft;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){let L="webgl2";if(U=Bn(L,S),U===null)throw Bn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(S){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Nt("WebGLRenderer: "+S.message),S}function Dt(){Te=new Cx(U),Te.init(),it=new u_(U,Te),Ee=new vx(U,Te,t,it),ot=new c_(U,Te),Ee.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),I=U.createFramebuffer(),z=U.createFramebuffer(),V=U.createFramebuffer(),He=new Lx(U),Lt=new Zv,Ht=new h_(U,Te,ot,Lt,Ee,it,He),A=new Rx(R),y=new Im(U),ut=new gx(U,y),O=new Px(U,y,He,ut),tt=new Nx(U,O,y,ut,He),C=new Dx(U,Ee,Ht),Z=new _x(Lt),j=new Jv(R,A,Te,Ee,ut,Z),st=new m_(R,Lt),lt=new jv,J=new i_(Te),Mt=new mx(R,A,ot,tt,g,l),rt=new l_(R,tt,Ee),ft=new g_(U,He,Ee,ot),Y=new xx(U,Te,He),et=new Ix(U,Te,He),He.programs=j.programs,R.capabilities=Ee,R.extensions=Te,R.properties=Lt,R.renderLists=lt,R.shadowMap=rt,R.state=ot,R.info=He}v!==xn&&(P=new Fx(v,e.width,e.height,o,s,r));let nt=new Wh(R,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Te.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Te.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S===void 0||S===gt||(gt=S,this.setSize(St,Pt,!1))},this.getSize=function(S){return S.set(St,Pt)},this.setSize=function(S,L,W=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Pt=L,e.width=Math.floor(S*gt),e.height=Math.floor(L*gt),W===!0&&(e.style.width=S+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(St*gt,Pt*gt).floor()},this.setDrawingBufferSize=function(S,L,W){St=S,Pt=L,gt=W,e.width=Math.floor(S*W),e.height=Math.floor(L*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(v===xn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(It)},this.setViewport=function(S,L,W,B){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,L,W,B),ot.viewport(vt.copy(It).multiplyScalar(On()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,L,W,B){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,L,W,B),ot.scissor(yt.copy(le).multiplyScalar(On()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(S){ot.setScissorTest(be=S)},this.setOpaqueSort=function(S){Vt=S},this.setTransparentSort=function(S){Fe=S},this.getClearColor=function(S){return S.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,W=!0){let B=0;if(S){let H=!1;if(K!==null){let ct=K.texture.format;H=d.has(ct)}if(H){let ct=K.texture.type,bt=m.has(ct),ht=Mt.getClearColor(),xt=Mt.getClearAlpha(),Ct=ht.r,Ft=ht.g,jt=ht.b;bt?(_[0]=Ct,_[1]=Ft,_[2]=jt,_[3]=xt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Ct,w[1]=Ft,w[2]=jt,w[3]=xt,U.clearBufferiv(U.COLOR,0,w))}else B|=U.COLOR_BUFFER_BIT}L&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),P!==null&&P.dispose(),Mt.dispose(),lt.dispose(),J.dispose(),Ht.dispose(),Lt.dispose(),A.dispose(),tt.dispose(),O.dispose(),ut.dispose(),ft.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",yu),nt.removeEventListener("sessionend",Mu),Ms.stop()};function Gt(S){S.preventDefault(),Wr("WebGLRenderer: Context Lost."),N=!0}function At(){Wr("WebGLRenderer: Context Restored."),N=!1;let S=He.autoReset,L=rt.enabled,W=rt.autoUpdate,B=rt.needsUpdate,H=rt.type;Dt(),He.autoReset=S,rt.enabled=L,rt.autoUpdate=W,rt.needsUpdate=B,rt.type=H}function dt(S){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Wt(S){let L=S.target;L.removeEventListener("dispose",Wt),ze(L)}function ze(S){jn(S),Lt.remove(S)}function jn(S){let L=Lt.get(S).programs;L!==void 0&&(L.forEach(function(W){j.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,W,B,H,ct){L===null&&(L=bn);let bt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=Op(S,L,W,B,H);ot.setMaterial(B,bt);let xt=W.index,Ct=1;if(B.wireframe===!0){if(xt=O.getWireframeAttribute(W),xt===void 0)return;Ct=2}let Ft=W.drawRange,jt=W.attributes.position,Et=Ft.start*Ct,Xt=(Ft.start+Ft.count)*Ct;ct!==null&&(Et=Math.max(Et,ct.start*Ct),Xt=Math.min(Xt,(ct.start+ct.count)*Ct)),xt!==null?(Et=Math.max(Et,0),Xt=Math.min(Xt,xt.count)):jt!=null&&(Et=Math.max(Et,0),Xt=Math.min(Xt,jt.count));let De=Xt-Et;if(De<0||De===1/0)return;ut.setup(H,B,ht,W,xt);let me,fe=Y;if(xt!==null&&(me=y.get(xt),fe=et,fe.setIndex(me)),H.isMesh)B.wireframe===!0?(ot.setLineWidth(B.wireframeLinewidth*On()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(H.isLine){let sn=B.linewidth;sn===void 0&&(sn=1),ot.setLineWidth(sn*On()),H.isLineSegments?fe.setMode(U.LINES):H.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else H.isPoints?fe.setMode(U.POINTS):H.isSprite&&fe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let sn=H._multiDrawStarts,wt=H._multiDrawCounts,dn=H._multiDrawCount,ae=xt?y.get(xt).bytesPerElement:1,Ss=Lt.get(B).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)Ss.setValue(U,"_gl_DrawID",rn),fe.render(sn[rn]/ae,wt[rn])}else if(H.isInstancedMesh)fe.renderInstances(Et,De,H.count);else if(W.isInstancedBufferGeometry){let sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,sn);fe.renderInstances(Et,De,wt)}else fe.render(Et,De)};function _u(S,L,W,B){F!==null&&S.isNodeMaterial&&F.setObject(B,S),Le===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===Pe&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Nr(S,L,B),S.side=as,S.needsUpdate=!0,Nr(S,L,B),S.side=Pe):Nr(S,L,B)}this.compile=function(S,L,W=null){W===null&&(W=S),F!==null&&F.renderStart(S,L,W),T=J.get(W),T.init(L),b.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),S!==W&&S.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Fn=this.localClippingEnabled,Le=Z.init(this.clippingPlanes,Fn),Le===!0&&Z.setGlobalState(this.clippingPlanes,L),F!==null&&rt.render(T.state.shadowsArray,W,L);let B=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let ht=ct[bt];_u(ht,W,L,H),B.add(ht)}else _u(ct,W,L,H),B.add(ct)}),T=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(S,L,W=null){let B=this.compile(S,L,W);return new Promise(H=>{function ct(){if(B.forEach(function(bt){let xt=Lt.get(bt).currentProgram;(xt===void 0||xt.isReady())&&B.delete(bt)}),B.size===0){H(S);return}setTimeout(ct,10)}Te.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Mc=null;function Fp(S){Mc&&Mc(S)}function yu(){Ms.stop()}function Mu(){Ms.start()}let Ms=new gd;Ms.setAnimationLoop(Fp),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(S){Mc=S,nt.setAnimationLoop(S),S===null?Ms.stop():Ms.start()},nt.addEventListener("sessionstart",yu),nt.addEventListener("sessionend",Mu),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(S,L);let W=nt.enabled===!0&&nt.isPresenting===!0,B=P!==null&&(K===null||W)&&P.begin(R,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,L,K),T=J.get(S,b.length),T.init(L),T.state.textureUnits=Ht.getTextureUnits(),b.push(T),we.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?$e.setFromArrayCamera(L):$t.setFromProjectionMatrix(we,Hn,L.reversedDepth),Fn=this.localClippingEnabled,Le=Z.init(this.clippingPlanes,Fn),E=lt.get(S,x.length),E.init(),x.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();bt!==null&&Sc(bt,L,-1/0,R.sortObjects)}Sc(S,L,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Vt,Fe),zn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,zn&&Mt.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Le===!0&&Z.beginShadows();let H=T.state.shadowsArray;if(rt.render(H,S,L),Le===!0&&Z.endShadows(),(B&&P.hasRenderPass())===!1){let bt=E.opaque,ht=E.transmissive;if(T.setupLights(),L.isArrayCamera){let xt=L.cameras;if(ht.length>0)for(let Ct=0,Ft=xt.length;Ct<Ft;Ct++){let jt=xt[Ct];bu(bt,ht,S,jt)}zn&&Mt.render(S);for(let Ct=0,Ft=xt.length;Ct<Ft;Ct++){let jt=xt[Ct];Su(E,S,jt,jt.viewport)}}else ht.length>0&&bu(bt,ht,S,L),zn&&Mt.render(S),Su(E,S,L)}K!==null&&G===0&&(Ht.updateMultisampleRenderTarget(K),Ht.updateRenderTargetMipmap(K)),B&&P.end(R),S.isScene===!0&&S.onAfterRender(R,S,L),ut.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(T=b[b.length-1],Ht.setTextureUnits(T.state.textureUnits),Le===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function Sc(S,L,W,B){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let bt=L.isArrayCamera?$e:$t;if(!S.frustumCulled||S.intersectsFrustum(bt)){B&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let ht=tt.update(S),xt=S.material;xt.visible&&E.push(S,ht,xt,W,je.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let bt=L.isArrayCamera?$e:$t;if(!S.frustumCulled||S.intersectsFrustum(bt)){let ht=tt.update(S),xt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),je.copy(ht.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(xt)){let Ct=ht.groups;for(let Ft=0,jt=Ct.length;Ft<jt;Ft++){let Et=Ct[Ft],Xt=xt[Et.materialIndex];Xt&&Xt.visible&&E.push(S,ht,Xt,W,je.z,Et,L)}}else xt.visible&&E.push(S,ht,xt,W,je.z,null,L)}}}let ct=S.children;for(let bt=0,ht=ct.length;bt<ht;bt++)Sc(ct[bt],L,W,B)}function Su(S,L,W,B){let{opaque:H,transmissive:ct,transparent:bt}=S;T.setupLightsView(W),Le===!0&&Z.setGlobalState(R.clippingPlanes,W),B&&ot.viewport(vt.copy(B)),H.length>0&&Fa(H,L,W),ct.length>0&&Fa(ct,L,W),bt.length>0&&Fa(bt,L,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function bu(S,L,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Et=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new ln(1,1,{generateMipmaps:!0,type:Et?_n:xn,minFilter:Mi,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ct=T.state.transmissionRenderTarget[B.id],bt=B.viewport||vt;ct.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor($),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),zn&&Mt.render(W);let Ft=R.toneMapping;R.toneMapping=yi;let jt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),Le===!0&&Z.setGlobalState(R.clippingPlanes,B),Fa(S,W,B),Ht.updateMultisampleRenderTarget(ct),Ht.updateRenderTargetMipmap(ct),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Xt=0,De=L.length;Xt<De;Xt++){let me=L[Xt],{object:fe,geometry:sn,material:wt,group:dn}=me;if(wt.side===Pe&&fe.layers.test(B.layers)){let ae=wt.side;wt.side=Ke,wt.needsUpdate=!0,wu(fe,W,B,sn,wt,dn),wt.side=ae,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Ht.updateMultisampleRenderTarget(ct),Ht.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,xt,Ct),R.setClearColor($,mt),jt!==void 0&&(B.viewport=jt),R.toneMapping=Ft}function Fa(S,L,W){let B=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ct=S.length;H<ct;H++){let bt=S[H],{object:ht,geometry:xt,group:Ct}=bt,Ft=bt.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),ht.layers.test(W.layers)&&wu(ht,L,W,xt,Ft,Ct)}}function wu(S,L,W,B,H,ct){F!==null&&H.isNodeMaterial&&F.setObject(S,H),S.onBeforeRender(R,L,W,B,H,ct),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,L,W,B,S,ct),H.transparent===!0&&H.side===Pe&&H.forceSinglePass===!1?(H.side=Ke,H.needsUpdate=!0,R.renderBufferDirect(W,L,B,H,S,ct),H.side=as,H.needsUpdate=!0,R.renderBufferDirect(W,L,B,H,S,ct),H.side=Pe):R.renderBufferDirect(W,L,B,H,S,ct),S.onAfterRender(R,L,W,B,H,ct)}function Tu(S){let L=0;for(let W of S)W.texture!==null&&L++;return L}function Nr(S,L,W){L.isScene!==!0&&(L=bn);let B=Lt.get(S),H=T.state.lights,ct=T.state.shadowsArray,bt=H.state.version,ht=j.getParameters(S,H.state,ct,L,W,T.state.lightProbeGridArray),xt=j.getProgramCacheKey(ht),Ct=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Ft=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=A.get(S.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",Wt),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let jt=Ct.get(xt);if(jt!==void 0){if(B.currentProgram===jt&&B.lightsStateVersion===bt)return Au(S,ht),jt}else ht.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,W,ht),S.onBeforeCompile(ht,R),jt=j.acquireProgram(ht,xt),Ct.set(xt,jt),B.uniforms=ht.uniforms;let Et=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=Z.uniform),Au(S,ht),B.needsLights=kp(S),B.lightsStateVersion=bt,B.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.sunLights.value=H.state.sun,Et.sunLightShadows.value=H.state.sunShadow,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.sunShadowMatrix.value=H.state.sunShadowMatrix,Et.sunShadowCascade.value=H.state.sunShadowCascade,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Tu(T.state.lightProbeGridArray),B.currentProgram=jt,B.uniformsList=null,jt}function zp(S,L,W,B,H){let ct=Lt.get(S),bt=ct.currentProgram.id+","+B+","+H,ht=ct.programVariants.get(bt);return ht===void 0?(ht=Nr(S,L,W),ct.programVariants.set(bt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=B,ct.toneMapping=H),ht}function Eu(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=wr.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Au(S,L){let W=Lt.get(S);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Op(S,L,W,B,H){L.isScene!==!0&&(L=bn),Ht.resetTextureUnits();let ct=L.fog,bt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,ht=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=A.get(B.envMap||bt,xt),Ft=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!W.morphAttributes.position,Xt=!!W.morphAttributes.normal,De=!!W.morphAttributes.color,me=yi;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(me=R.toneMapping);let fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,sn=fe!==void 0?fe.length:0,wt=Lt.get(B),dn=T.state.lights;if(Le===!0&&(Fn===!0||S!==Q)){let _e=S===Q&&B.id===X;Z.setState(B,S,_e)}let ae=!1,Ss=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==dn.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Ct||B.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Z.numPlanes||wt.numIntersection!==Z.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==jt||wt.morphTargets!==Et||wt.morphNormals!==Xt||wt.morphColors!==De||wt.morphTargetsCount!==sn||wt.numLightProbeGrids!==Tu(T.state.lightProbeGridArray)?ae=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==me)&&(Ss=!0):(ae=!0,wt.__version=B.version);let rn=wt.currentProgram;(ae===!0||Ss===!0)&&(rn=Ss===!0?zp(B,L,H,ht,me):Nr(B,L,H),F&&B.isNodeMaterial&&F.onUpdateProgram(B,rn,wt));let za=!1,$i=!1,bs=!1,ne=rn.getUniforms(),Xe=wt.uniforms;if(ot.useProgram(rn.program)&&(za=!0,$i=!0,bs=!0),B.id!==X&&(X=B.id,$i=!0),za||Q!==S){ot.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ne.setValue(U,"projectionMatrix",S.projectionMatrix),ne.setValue(U,"viewMatrix",S.matrixWorldInverse);let Ve=ne.map.cameraPosition;Ve!==void 0&&Ve.setValue(U,$n.setFromMatrixPosition(S.matrixWorld)),Ee.logarithmicDepthBuffer&&ne.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ne.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,$i=!0,bs=!0)}if(wt.needsLights&&(dn.state.sunShadowMap.length>0&&ne.setValue(U,"sunShadowMap",dn.state.sunShadowMap,Ht),dn.state.directionalShadowMap.length>0&&ne.setValue(U,"directionalShadowMap",dn.state.directionalShadowMap,Ht),dn.state.spotShadowMap.length>0&&ne.setValue(U,"spotShadowMap",dn.state.spotShadowMap,Ht),dn.state.pointShadowMap.length>0&&ne.setValue(U,"pointShadowMap",dn.state.pointShadowMap,Ht)),H.isSkinnedMesh){ne.setOptional(U,H,"bindMatrix"),ne.setOptional(U,H,"bindMatrixInverse");let _e=H.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ne.setValue(U,"boneTexture",_e.boneTexture,Ht))}H.isBatchedMesh&&(ne.setOptional(U,H,"batchingTexture"),ne.setValue(U,"batchingTexture",H._matricesTexture,Ht),ne.setOptional(U,H,"batchingIdTexture"),ne.setValue(U,"batchingIdTexture",H._indirectTexture,Ht),ne.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&ne.setValue(U,"batchingColorTexture",H._colorsTexture,Ht));let Kn=W.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&C.update(H,W,rn),($i||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,ne.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Xe.envMapIntensity.value=L.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=v_()),$i){if(ne.setValue(U,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Bp(Xe,bs),ct&&B.fog===!0&&st.refreshFogUniforms(Xe,ct),st.refreshMaterialUniforms(Xe,B,gt,Pt,T.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let _e=M,Ve=0;for(let hi of T.state.lightProbeGridArray)hi.texture!==null&&(_e.textures[Ve]=hi.texture,_e.min[Ve]=hi.boundingBox.min,_e.max[Ve]=hi.boundingBox.max,_e.resolution[Ve]=hi.resolution,_e.intensity[Ve]=hi.intensity,Ve++);for(let hi in _e)_e[hi].length=Ve;Xe.probesSH.value=_e.textures,Xe.probesMin.value=_e.min,Xe.probesMax.value=_e.max,Xe.probesResolution.value=_e.resolution,Xe.probesIntensity.value=_e.intensity}wr.upload(U,Eu(wt),Xe,Ht)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(wr.upload(U,Eu(wt),Xe,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ne.setValue(U,"center",H.center),ne.setValue(U,"modelViewMatrix",H.modelViewMatrix),ne.setValue(U,"normalMatrix",H.normalMatrix),ne.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let _e=B.uniformsGroups;for(let Ve=0,hi=_e.length;Ve<hi;Ve++){let Cu=_e[Ve];ft.update(Cu,rn),ft.bind(Cu,rn)}}return rn}function Bp(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function kp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,L,W){let B=Lt.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=L,Lt.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let W=Lt.get(S);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,W=0){K=S,q=L,G=W;let B=null,H=!1,ct=!1;if(S){let ht=Lt.get(S);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),vt.copy(S.viewport),yt.copy(S.scissor),Yt=S.scissorTest,ot.viewport(vt),ot.scissor(yt),ot.setScissorTest(Yt),X=-1;return}else if(ht.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(ht.__hasExternalTextures)Ht.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ft=S.depthTexture;if(ht.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}let xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let Ct=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?B=Ct[L][W]:B=Ct[L],H=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?B=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[W]:B=Ct,vt.copy(S.viewport),yt.copy(S.scissor),Yt=S.scissorTest}else vt.copy(It).multiplyScalar(gt).round(),yt.copy(le).multiplyScalar(gt).round(),Yt=be;if(W!==0&&(B=I),ot.bindFramebuffer(U.FRAMEBUFFER,B)&&ot.drawBuffers(S,B),ot.viewport(vt),ot.scissor(yt),ot.setScissorTest(Yt),H){let ht=Lt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ht.__webglTexture,W)}else if(ct){let ht=L;for(let xt=0;xt<S.textures.length;xt++){let Ct=Lt.get(S.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,W,ht)}}else if(S!==null&&W!==0){let ht=Lt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,W)}X=-1};function Ru(S){let L=Lt.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=Ee.textureFormatReadable(S.format),L.__typeReadable=Ee.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,W,B,H,ct,bt,ht=0){if(!(S&&S.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let Ft=S.textures[ht],jt=Ft.format,Et=Ft.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Xt=Ru(Ft);if(Xt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-B&&W>=0&&W<=S.height-H&&U.readPixels(L,W,B,H,it.convert(jt),it.convert(Et),ct)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,L,W,B,H,ct,bt,ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(L>=0&&L<=S.width-B&&W>=0&&W<=S.height-H){let Ct=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let Ft=S.textures[ht],jt=Ft.format,Et=Ft.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Xt=Ru(Ft);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(L,W,B,H,it.convert(jt),it.convert(Et),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hf(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(De),U.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,W=0){let B=Math.pow(2,-W),H=Math.floor(S.image.width*B),ct=Math.floor(S.image.height*B),bt=L!==null?L.x:0,ht=L!==null?L.y:0;Ht.setTexture2D(S,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,bt,ht,H,ct),ot.unbindTexture()},this.copyTextureToTexture=function(S,L,W=null,B=null,H=0,ct=0){let bt,ht,xt,Ct,Ft,jt,Et,Xt,De,me=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(W!==null)bt=W.max.x-W.min.x,ht=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ft=W.min.y,jt=W.isBox3?W.min.z:0;else{let ne=Math.pow(2,-H);bt=Math.floor(S.width*ne),ht=Math.floor(S.height*ne),S.isDataArrayTexture?xt=me.depth:S.isData3DTexture?xt=Math.floor(me.depth*ne):xt=1,Ct=0,Ft=0,jt=0}B!==null?(Et=B.x,Xt=B.y,De=B.z):(Et=0,Xt=0,De=0);let fe=it.convert(L.format),sn=it.convert(L.type),wt;L.isData3DTexture?(Ht.setTexture3D(L,0),wt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ht.setTexture2DArray(L,0),wt=U.TEXTURE_2D_ARRAY):(Ht.setTexture2D(L,0),wt=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let dn=ot.getParameter(U.UNPACK_ROW_LENGTH),ae=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),Ss=ot.getParameter(U.UNPACK_SKIP_PIXELS),rn=ot.getParameter(U.UNPACK_SKIP_ROWS),za=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ft),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let $i=S.isDataArrayTexture||S.isData3DTexture,bs=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let ne=Lt.get(S),Xe=Lt.get(L),Kn=Lt.get(ne.__renderTarget),_e=Lt.get(Xe.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ve=0;Ve<xt;Ve++)$i&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,H,jt+Ve),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,ct,De+Ve)),U.blitFramebuffer(Ct,Ft,Ct+bt,Ft+ht,Et,Xt,Et+bt,Xt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Lt.has(S)){let ne=Lt.get(S),Xe=Lt.get(L);ot.bindFramebuffer(U.READ_FRAMEBUFFER,z),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Kn=0;Kn<xt;Kn++)$i?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.__webglTexture,H,jt+Kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ne.__webglTexture,H),bs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,ct,De+Kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,ct),H!==0?U.blitFramebuffer(Ct,Ft,Ct+bt,Ft+ht,Et,Xt,Et+bt,Xt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):bs?U.copyTexSubImage3D(wt,ct,Et,Xt,De+Kn,Ct,Ft,bt,ht):U.copyTexSubImage2D(wt,ct,Et,Xt,Ct,Ft,bt,ht);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(wt,ct,Et,Xt,De,bt,ht,xt,fe,sn,me.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,ct,Et,Xt,De,me.width,me.height,xt,fe,me.data):U.texSubImage3D(wt,ct,Et,Xt,De,bt,ht,xt,fe,sn,me):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,Et,Xt,bt,ht,fe,sn,me.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,Et,Xt,me.width,me.height,fe,me.data):U.texSubImage2D(U.TEXTURE_2D,ct,Et,Xt,bt,ht,fe,sn,me);ot.pixelStorei(U.UNPACK_ROW_LENGTH,dn),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Ss),ot.pixelStorei(U.UNPACK_SKIP_ROWS,rn),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,za),ct===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),ot.unbindTexture()},this.resetState=function(){q=0,G=0,K=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var zt=(i=0,t=0,e=0)=>new k(i,t,e),at=(i,t,e)=>i<t?t:i>e?e:i,Gn=(i,t,e)=>i+(t-i)*e,Ue=1024,Tt={uBed:{value:new he},uTime:{value:0},uCam:{value:zt()},uSunD:{value:zt(.5,.6,.4).normalize()},uSun:{value:zt(3,2.8,2.4)},uSky:{value:zt(.5,.6,.8)},uGnd:{value:zt(.3,.27,.22)},uZen:{value:zt(.1,.25,.6)},uHor:{value:zt(.6,.7,.8)},uGlow:{value:zt(.5,.4,.2)},uFogD:{value:.0011},uNight:{value:0},uExp:{value:.62},uSH:{value:null},uHM:{value:null},uGL:{value:null},uTex:{value:null},uDS:{value:null},uDM:{value:new Qt},uDK:{value:0},uWet:{value:0},uUnder:{value:0},uStar:{value:0},uMoon:{value:0},uSun2:{value:zt(0,1,0)},uHL:{value:[0,1,2,3].map(()=>new he(0,-999,0,0))},uHD:{value:[0,1,2,3].map(()=>zt(0,0,1))}},Ne=`precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform float uTime,uFogD,uNight,uExp,uDK,uUnder,uStar,uMoon; uniform vec4 uBed; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow,uSun2; uniform sampler2D uSH,uHM,uGL; uniform sampler2DShadow uDS; uniform mat4 uDM; uniform vec4 uHL[4]; uniform vec3 uHD[4];
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 skyb(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.));float s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSun2.x,max(uSun2.y,.02)*.7,uSun2.z))),0.);return c+uGlow*(pow(s,5.)*.5+pow(s,60.)*.7)*(1.-y*.8);}
vec3 fog(vec3 c,vec3 P){vec3 v=P-uCam;float d=length(v);float f=1.-exp(-pow(d*uFogD,1.4));c=mix(c,skyb(vec3(v.x,max(v.y,0.)*.3,v.z)/max(d,.01)),f);if(uUnder>.5){float u=1.-exp(-d*.075);c=mix(c*vec3(.45,.85,.95),vec3(.015,.16,.22)*(.25+uSky.b),u);}return c;}
vec3 tone(vec3 c){c*=uExp;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
float dynS(vec3 P,vec3 N){if(uDK<.5)return 1.;vec3 q=(uDM*vec4(P+N*.035,1.)).xyz;if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;float s=texture(uDS,q-vec3(0.,0.,.0018));vec2 e=abs(q.xy-.5)*2.;return mix(s,1.,smoothstep(.8,1.,max(e.x,e.y)));}
float sunV(vec3 P,vec3 N){vec2 uv=(P.xz+N.xz*.75+512.)/1024.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return 1.;float h=texture(uSH,uv).r;return smoothstep(-.35,.55,P.y-h);}
vec3 head(vec3 P,vec3 N){vec3 o=vec3(0.);for(int i=0;i<4;i++){vec4 L=uHL[i];if(L.w<=0.)continue;vec3 v=P-L.xyz;float d=length(v);if(d>34.)continue;v/=max(d,.01);float c=dot(v,uHD[i]);float a=smoothstep(.72,.95,c)*(1.-d/34.);o+=vec3(1.,.93,.78)*L.w*a*a*(.25+.75*max(dot(N,-v),0.))*5./(1.+d*.18);}return o;}
vec3 light(vec3 N,vec3 P,float ao,float sv,float ln,float la){vec3 l=mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*(max(dot(N,uSunD),0.)*sv);l+=vec3(1.55,.92,.42)*ln*uNight+vec3(1.25,1.0,.72)*la;if(uNight>.05)l+=head(P,N);return l;}
vec3 env(vec3 r,vec3 P){vec3 s=skyb(vec3(r.x,max(r.y,0.),r.z));float t=smoothstep(-.10,.06,r.y);vec3 g=mix(uGnd,uSky,.35)*.38;float b=smoothstep(.0,.03,r.y)*(1.-smoothstep(.05,.24,r.y+.09*h21(floor(vec2(atan(r.x,r.z)*9.,1.)))));vec3 c=mix(g,s,t);return mix(c,mix(uGnd,uSky,.5)*.55,b*.55);}
`,Ad="int ww=int(pos4.w); if(ww<0) ww+=65536; int lay=ww&255; int f=ww>>8; vec3 p=pos4.xyz/256.;",__=`attribute vec4 pos4; attribute vec4 col; attribute vec4 na; attribute vec2 auv; uniform vec3 uOrg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
void main(){ ${Ad}
#ifdef USE_INSTANCING
 vec4 q=instanceMatrix*vec4(p,1.); p=q.xyz; vN=normalize(mat3(instanceMatrix)*na.xyz);
#else
 p+=uOrg; vN=na.xyz/127.;
#endif
 vP=p; vU=auv/256.; vC=col.rgb/255.;
#ifndef TERRAIN
 vC*=vC;
#endif
 float lm=col.a/255.*1.6; vL=vec3((na.w+128.)/255.,(f&4)>0?0.:lm,(f&4)>0?lm:0.); vT=float(lay); vF=float(f); 
#ifdef USE_INSTANCING
 vec4 g=textureLod(uGL,(vec2(instanceMatrix[3][0],instanceMatrix[3][2])+512.)/1024.,0.); if((f&16)==0){vL.x*=mix(1.,g.r,.6);vL.y=max(vL.y,g.g*1.3);vL.z=max(vL.z,g.b*1.3);}
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,y_=`uniform sampler2DArray uTex; uniform sampler2D uSg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
void main(){ int f=int(vF+.5); int t=int(vT+.5); vec3 N=normalize(vN),Vv=uCam-vP; float dist=length(Vv); Vv/=dist; vec3 a; float gl=0.;
#ifdef TERRAIN
 vec2 tu=vP.xz*.25; vec3 w=vC; float gw=max(0.,1.-w.r-w.g-w.b); a=vec3(0.); vec3 q; if(gw>.02){q=texture(uTex,vec3(tu,7.)).rgb;a+=q*q*gw*vec3(.86,.80,.80);} if(w.r>.02){q=texture(uTex,vec3(tu,8.)).rgb;a+=q*q*w.r;} if(w.g>.02){vec2 ru=abs(N.y)>.6?tu*.6:abs(N.x)>abs(N.z)?vP.zy*.15:vP.xy*.15;q=texture(uTex,vec3(ru,9.)).rgb;a+=q*q*w.g;} if(w.b>.02){q=texture(uTex,vec3(tu,10.)).rgb;a+=q*q*w.b;} a/=max(gw+w.r+w.g+w.b,.01);
 { float m=vn2(vP.xz*.045)*.6+vn2(vP.xz*.21)*.4; a*=.72+.56*m; a=mix(a,a*vec3(1.12,1.0,.72),gw*vn2(vP.xz*.012)); } float wetS=smoothstep(.55,.05,vP.y-sin(uTime*.5)*.1)*w.r; a*=1.-.45*wetS; f|=1;
#else
 vec4 tx=texture(uTex,vec3(vU,vT));
 if((f&16)>0){ vec4 s=texture(uSg,vU); a=s.rgb*s.rgb; } else { vec3 t2=tx.rgb*tx.rgb; if(t==4) t2=mix(t2,vec3(.72,.70,.66),(f&2)>0?.86:.45); if(t==14&&(f&2)==0) t2*=.74; if(t==7) t2*=vec3(.86,.80,.80); a=t2*vC; gl=clamp((1.-tx.a)*2.,0.,1.); }
 if(t==7||t==8||t==10||t==9){ float m=vn2(vP.xz*.045)*.6+vn2(vP.xz*.21)*.4; a*=.72+.56*m; }
#endif
 vec3 L=vL; if((f&1)>0){ vec4 g=texture(uGL,(vP.xz+512.)/1024.); L=vec3(g.r*vL.x,g.g*1.6,g.b*1.6); }
 float sv=(f&2)>0?0.:1.; if(sv>0.&&dot(N,uSunD)>0.) sv=min(sunV(vP,N),dynS(vP,N)); vec3 l=light(N,vP,L.x,sv,L.y,L.z); if((f&2)>0){ l=l*1.12+vec3(.13,.12,.10)*L.x; l*=mix(1.,.6,1.-dynS(vP,N)); } vec3 c=a*l;
 if((f&32)>0){ vec3 r=reflect(-Vv,N); float fr=.04+.5*pow(1.-max(dot(N,Vv),0.),4.); c+=(((f&2)>0)?vec3(.55,.48,.38)*(L.z+.1):skyb(vec3(r.x,abs(r.y),r.z))*L.x)*fr*.7; }
 if(gl>.02){ // زجاج: انعكاس السما وغرفة مضوية ورا الشباك
  vec3 r=reflect(-Vv,N); float fr=.06+.94*pow(1.-max(dot(N,Vv),0.),4.); vec2 cell=floor(vU); float id=h21(cell+floor((vP.y-4.7)/3.2)*7.+floor((abs(N.x)>.5?vP.x+N.x*.23:vP.z+N.z*.23)*.5)); 
  float on=step(t==19?.0:.46,id)*uNight*step(id,t==19?2.:.93); vec3 wc=mix(vec3(1.5,.92,.45),vec3(1.1,1.15,1.2),step(.86,id)); vec2 q=fract(vU);
  vec3 T=normalize(vec3(-N.z,0.,N.x)); vec3 v=-Vv; vec2 par=q+vec2(dot(v,T),v.y)*(.28/max(.25,-dot(v,N))); float room=(.35+.65*smoothstep(1.1,.0,abs(par.x-.5)*1.6))*(.4+.6*smoothstep(.0,.9,1.-par.y)); 
  vec3 inn=a*(uSky*.16+.02)+wc*on*room*(t==19?1.25:.75)*1.; vec3 ref=env(r,vP)*(.55+.45*L.x)+uSun*.9*pow(max(dot(r,uSunD),0.),220.)*sv; 
#ifndef TERRAIN
 c=mix(c,inn*(1.-fr)+ref*fr*1.15+ref*.10,gl);
#endif
 }
 if((f&8)>0) c+=a*(.25+1.35*uNight)*(vL.z+vL.y+.6);
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }`,Xh={value:null},Yh=(i,t)=>new de({defines:t?{TERRAIN:1}:{},uniforms:{...Tt,uOrg:{value:i||zt()},uSg:Xh},vertexShader:Ne+__,fragmentShader:Ne+y_}),M_=`attribute vec4 pos4; attribute vec4 na; attribute vec2 auv; attribute vec4 col; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ ${Ad} mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); float w=float(f)/127.; vec3 o=vec3(m[3]); q.xyz+=w*vec3(sin(uTime*1.3+o.x+p.y*.6)*.16+sin(uTime*2.9+p.x*2.+o.z)*.05,sin(uTime*2.1+p.x+p.z)*.05,cos(uTime*1.1+o.z+p.y*.5)*.12); vP=q.xyz; vN=normalize(mat3(m)*na.xyz); vU=auv/16384.; vC=vec4(col.rgb/255.*(.82+.36*h21(o.xz)),(na.w+128.)/255.); vG=vec2(1.,1.6)*texture(uGL,(o.xz+512.)/1024.).rg; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,S_=`uniform sampler2D uLf; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ vec4 t=texture(uLf,vU); vec3 Vv=uCam-vP; float d=length(Vv); Vv/=d; if(t.a<mix(.45,.22,clamp(d/90.,0.,1.))) discard; if(d<2.6&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.6,d)) discard; vec3 N=normalize(vN); vec3 a=t.rgb*t.rgb*vC.rgb; float sv=smoothstep(-2.6,1.2,vP.y-texture(uSH,(vP.xz+512.)/1024.).r); sv=max(sv,.35*vC.a); float nl=max(dot(N,uSunD)*.75+.25,0.); float tr=pow(max(dot(-Vv,uSunD),0.),3.)*.8; vec3 l=mix(uGnd,uSky,N.y*.5+.5)*vC.a*1.05+uSun*sv*(nl*(.45+.55*vC.a)+tr*vec3(.9,1.,.4)*vC.a)+vec3(1.55,.92,.42)*vG.y*uNight*(1.2-vC.a*.6)*smoothstep(9.,2.,vP.y-4.); gl_FragColor=vec4(tone(fog(a*l,vP)),1.); }`,Rd=i=>new de({uniforms:{...Tt,uLf:{value:i}},vertexShader:Ne+M_,fragmentShader:Ne+S_,side:Pe}),Cd=`attribute float mt; attribute vec3 nn; attribute vec4 cc; attribute vec3 iC; attribute vec4 iF; attribute vec3 iL; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
void main(){ vec3 p=position/1024.; vO=p; mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); vP=q.xyz; vN=normalize(mat3(m)*nn); vC=cc.rgb/255.; vC*=vC; vI=iC*iC; vX=iF; vPr=iL; vM=int(mt+.5); vLy=cc.a; gl_Position=projectionMatrix*viewMatrix*q; }`,Pd=`uniform sampler2DArray uTex; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
void main(){ vec3 N=normalize(vN),Vv=normalize(uCam-vP); 
#ifdef GLASS
 if(dot(N,Vv)<0.) N=-N; vec3 r=reflect(-Vv,N); float fr=.05+.9*pow(1.-max(dot(N,Vv),0.),4.); float sv=min(sunV(vP+vec3(0.,.6,0.),vec3(0.)),1.); vec3 c=env(r,vP)*(.35+.65*vPr.x)*fr+uSun*sv*pow(max(dot(r,uSunD),0.),260.)*3.; float al=clamp(.30+fr*.75,0.,.95); c+=vec3(.012,.018,.02)*uSky; gl_FragColor=vec4(tone(fog(c/al,vP)),al);
#else
 vec3 a=vC; float sv=1.; if(dot(N,uSunD)>0.) sv=min(sunV(vP,N*.4),dynS(vP,N)); if(vLy<26.5) {vec4 t=texture(uTex,vec3(vO.xz*.8,vLy)); a*=t.rgb*t.rgb*1.6;} vec3 r=reflect(-Vv,N); float nv=max(dot(N,Vv),0.),f5=pow(1.-nv,5.); vec3 c; vec3 e=vec3(0.);
 if(vM==1) a*=vI; vec3 l=light(N,vP,vPr.x,sv,vPr.y,vPr.z);
 if(vM==1||vM==10){ float fr=.045+.75*f5; float fl=vM==1?.08*h21(floor(vO.xy*900.)+floor(vO.z*900.)):0.; c=a*l*(1.-fr)*(1.+fl)+env(r,vP)*(.3+.7*vPr.x)*fr*1.15+uSun*sv*(pow(max(dot(r,uSunD),0.),350.)*5.+pow(max(dot(r,uSunD),0.),18.)*.10*(a+.1)); c+=(vec3(1.5,.9,.45)*vPr.y*uNight+vec3(1.1,.95,.7)*vPr.z)*(fr*1.2+.1*pow(max(r.y,0.),12.)); }
 else if(vM==3){ c=a*(env(r,vP)*(.3+.7*vPr.x)*(.62+.38*f5)+l*.18)+uSun*sv*pow(max(dot(r,uSunD),0.),90.)*1.2+vec3(1.2,.8,.45)*(vPr.y*uNight+vPr.z)*.25; }
 else if(vM==5){ c=vec3(.75,.8,.85)*(l*.3+env(r,vP)*.6*vPr.x); e=vec3(1.5,1.35,1.05)*vX.x*3.; }
 else if(vM==6){ c=vec3(.42,.012,.012)*(l*.7+.05)+env(r,vP)*.10*vPr.x; e=vec3(1.7,.05,.03)*(vX.x*.45+vX.y*1.9); }
 else if(vM==8){ c=a*l*.5; e=a*(.5+.9*uNight)*max(vX.x,.25)*1.4; }
 else if(vM==9){ float s=vX.z>.5?step(.5,fract(uTime*2.6+(vC.r>vC.b?0.:.5))):0.; c=a*(l*.5); e=a*s*9.; }
 else { float sp=vM==7?.05:.03; c=a*l+uSun*sv*sp*pow(max(dot(r,uSunD),0.),14.)+env(r,vP)*f5*.12*vPr.x; }
 c+=e; if(vX.w>0.) c=mix(c,vec3(1.6,1.2,.5)*(.5+.3*sin(uTime*5.)),vX.w*pow(1.-nv,2.)); gl_FragColor=vec4(tone(fog(c,vP)),1.);
#endif
}`,Id=()=>new de({uniforms:{...Tt},vertexShader:Ne+Cd,fragmentShader:Ne+Pd,side:Pe}),Ld=()=>new de({uniforms:{...Tt},vertexShader:Ne+Cd,fragmentShader:Ne+Pd,defines:{GLASS:1},transparent:!0,depthWrite:!1,side:Pe}),Dd=()=>new de({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position/1024.,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Pe}),qh=[[0,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1],[4.7,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.012,.02,.055],[.05,.06,.11],[.02,.01,.01],1.5,1],[5.8,[.5,.28,.16],[.2,.2,.27],[.1,.085,.085],[.08,.14,.32],[.62,.42,.34],[.9,.42,.16],1,.75],[6.9,[2.3,1.45,.8],[.4,.44,.54],[.24,.2,.16],[.12,.27,.56],[.72,.64,.56],[.9,.5,.2],.74,0],[9,[3.2,2.75,2.1],[.58,.7,.9],[.36,.33,.27],[.09,.25,.62],[.55,.7,.86],[.35,.28,.18],.6,0],[12.5,[3.6,3.3,2.8],[.64,.78,1],[.42,.39,.33],[.08,.24,.64],[.52,.7,.9],[.2,.2,.18],.56,0],[15.8,[3.3,2.75,2],[.58,.68,.86],[.38,.34,.27],[.09,.25,.6],[.6,.7,.82],[.4,.3,.18],.6,0],[17.6,[2.7,1.65,.82],[.44,.46,.56],[.28,.22,.17],[.11,.23,.5],[.86,.66,.5],[1.1,.6,.22],.7,0],[18.7,[1.1,.48,.18],[.28,.26,.36],[.15,.11,.11],[.09,.13,.34],[.84,.44,.32],[1.5,.55,.2],.92,.7],[19.5,[.12,.12,.2],[.11,.13,.22],[.055,.05,.07],[.03,.05,.15],[.22,.17,.24],[.35,.14,.12],1.25,1],[20.6,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1],[24,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1]];function Jh(i){i=(i%24+24)%24;let t=0;for(;qh[t+1][0]<i;)t++;let e=qh[t],n=qh[t+1],s=(i-e[0])/(n[0]-e[0]),r=(p,g)=>Tt[p].value.set(...e[g].map((v,d)=>Gn(v,n[g][d],s)));r("uSun",1),r("uSky",2),r("uGnd",3),r("uZen",4),r("uHor",5),r("uGlow",6),Tt.uExp.value=Gn(e[7],n[7],s),Tt.uNight.value=Gn(e[8],n[8],s);let a=i>5.55&&i<19.05,o=(i-5.5)/13.6,l=Math.sin(o*Math.PI)*1.12,c=-1.75+o*3+1.62,h=Math.cos(o*Math.PI),u=zt(h,Math.sin(o*Math.PI)*1.15,.42).normalize();Tt.uSun2.value.copy(u),a?(Tt.uSunD.value.copy(u),u.y<.06&&Tt.uSunD.value.set(u.x,.06,u.z).normalize()):Tt.uSunD.value.set(-.42,.74,.52).normalize(),Tt.uStar.value=at((i>12?i-18.9:5.6-i)/1.1,0,1);let f=at(a?(u.y-0)/.09:Tt.uStar.value,0,1);Tt.uSun.value.multiplyScalar(f)}var Vl=class{constructor(t,e,n){this.r=t;let s={type:n?_n:xn,format:cn,minFilter:Ce,magFilter:Ce,depthBuffer:!1,generateMipmaps:!1};this.rt=[0,1].map(()=>new ln(Ue,Ue,s)),this.i=0,this.row=-1,this.dir=zt(0,0,0),this.N=32,this.m=new de({uniforms:{uHM:{value:e},d:{value:zt()}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 u;uniform sampler2D uHM;uniform vec3 d;void main(){float c=length(d.xz);vec2 s=d.xz/c;float k=d.y/c;float h=-50.;float t=1.6;for(int i=0;i<56;i++){float H=texture2D(uHM,u+s*t/1024.).g;h=max(h,H-t*k);t+=1.0+t*.055;}gl_FragColor=vec4(h,0.,0.,1.);}",depthTest:!1,depthWrite:!1}),this.q=new Me(new _i(2,2),this.m),this.q.frustumCulled=!1,this.s=new es,this.s.add(this.q),this.c=new Us}strip(t){let e=this.r,n=this.rt[1-this.i],s=Ue/this.N,r=e.getRenderTarget();e.setRenderTarget(n),n.scissorTest=!0;for(let a=0;a<t&&this.row<this.N;a++,this.row++)n.scissor.set(0,this.row*s,Ue,s),e.setRenderTarget(n),e.render(this.s,this.c);e.setRenderTarget(r),this.row>=this.N&&(this.i=1-this.i,Tt.uSH.value=this.rt[this.i].texture,this.row=-1)}full(){this.dir.copy(Tt.uSunD.value),this.m.uniforms.d.value.copy(this.dir),this.row=0,this.strip(99)}update(){if(this.row<0){if(this.dir.angleTo(Tt.uSunD.value)<.006)return;if(this.dir.angleTo(Tt.uSunD.value)>.15)return this.full();this.dir.copy(Tt.uSunD.value),this.m.uniforms.d.value.copy(this.dir),this.row=0}this.strip(1)}},Gl=class{constructor(t,e,n){this.r=t,this.span=n;let s=new oi(e,e,Cn);s.compareFunction=pa,s.minFilter=s.magFilter=Ce,this.rt=new ln(e,e,{depthTexture:s,depthBuffer:!0,minFilter:ce,magFilter:ce}),this.size=e,this.scene=new es,this.cam=new _r(-n,n,n,-n,1,120),Tt.uDS.value=s}render(t){let e=this.cam,n=Tt.uSunD.value;e.position.copy(t).addScaledVector(n,60),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld();let s=2*this.span/this.size,r=zt().copy(t).applyMatrix4(e.matrixWorldInverse),a=r.x-Math.round(r.x/s)*s;e.updateProjectionMatrix(),Tt.uDM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);let o=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.r.clear(!0,!0,!1),this.r.render(this.scene,e),this.r.setRenderTarget(o),Tt.uDK.value=1}};function Nd(i){let t=new ea(1,32,20),e=new de({uniforms:{...Tt},side:Ke,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Ne+`varying vec3 d; float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=vn2(p)*w;p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
  void main(){ vec3 v=normalize(d); if(uUnder>.5){gl_FragColor=vec4(tone(vec3(.015,.16,.22)*(.25+uSky.b)*(1.+max(v.y,0.)*2.)),1.);return;} vec3 c=skyb(v); float s=max(dot(v,uSun2),0.); float up=smoothstep(-.02,.02,uSun2.y+.02); c+=uSun*(smoothstep(.99965,.99985,s)*14.+pow(s,900.)*1.4)*up*(1.-uStar);
   if(uStar>.01&&v.y>0.){ vec3 q=v*170.; vec3 i=floor(q); float h=h21(i.xy+i.z*17.3); vec3 f=fract(q)-.5; c+=vec3(.8,.9,1.)*step(.9955,h)*smoothstep(.34,.0,length(f))*uStar*(.5+.5*sin(uTime*2.+h*900.))*smoothstep(0.,.25,v.y)*.9; float mo=dot(v,normalize(vec3(-.42,.74,.52))); c+=vec3(.75,.78,.72)*smoothstep(.99935,.9995,mo)*uStar*(.75+.25*vn2(v.xy*140.))+vec3(.05,.07,.11)*pow(max(mo,0.),60.)*uStar; }
   if(v.y>.015){ vec2 p=v.xz/(v.y+.09)*1.05+uTime*.0035; float n=fb(p); float k=smoothstep(.50,.80,n)*smoothstep(.015,.2,v.y); float n2=fb(p+uSun2.xz*.14); vec3 cc=mix(uSky*1.25+uHor*.35,uSun*.42+uSky*.9+uGlow*.5,clamp(.5+(n-n2)*3.5,0.,1.)); c=mix(c,cc,k*.86); }
   gl_FragColor=vec4(tone(c),1.); }`}),n=new Me(t,e);return n.frustumCulled=!1,n.renderOrder=4,i.add(n),n}var va=(i,t,e)=>Math.sin(i*.11+e*.9)*.16+Math.sin(t*.17-e*1.15+i*.05)*.12+Math.sin((i+t)*.31+e*1.7)*.05;function Ud(i){let t=[0,2,4,6,9,12,16,21,27,35,45,58,75,100,135,180,250,360,520,800,1300,2200,4200],e=72,n=[],s=[];for(let c of t)for(let h=0;h<e;h++){let u=h/e*6.28319;n.push(Math.cos(u)*c,0,Math.sin(u)*c)}for(let c=0;c<t.length-1;c++)for(let h=0;h<e;h++){let u=c*e+h,f=c*e+(h+1)%e;s.push(u,f,u+e,f,f+e,u+e)}let r=new Be;r.setAttribute("position",new ge(n,3)),r.setIndex(s);let a=new de({uniforms:{...Tt,uO:{value:zt()}},transparent:!0,side:Pe,vertexShader:Ne+`uniform vec3 uO; varying vec3 vP; float gh(vec2 p){vec2 u=(p+512.)/1024.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return -14.;return textureLod(uHM,u,0.).r;} void main(){ vec3 p=position+vec3(uO.x,0.,uO.z); float d=length(position.xz); float k=smoothstep(.0,2.2,-gh(p.xz))*smoothstep(520.,120.,d); 
#ifdef POOL
 p=position; p.y+=(sin(p.x*1.7+uTime*1.6)+sin(p.z*2.1-uTime*1.9))*.008;
#else
 p.y=(sin(p.x*.11+uTime*.9)*.16+sin(p.z*.17-uTime*1.15+p.x*.05)*.12+sin((p.x+p.z)*.31+uTime*1.7)*.05)*k;
#endif
 vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:Ne+`varying vec3 vP; vec3 wn(vec2 p){ float t=uTime; vec2 a=p*.55+vec2(t*.55,t*.32),b=p*1.35-vec2(t*.62,-t*.5),c=p*.13+vec2(-t*.12,t*.16); float e=.12; 
   #define HH(q) (vn2(q)) 
   vec2 g=vec2(HH(a+vec2(e,0.))-HH(a-vec2(e,0.)),HH(a+vec2(0.,e))-HH(a-vec2(0.,e)))*.55+vec2(HH(b+vec2(e,0.))-HH(b-vec2(e,0.)),HH(b+vec2(0.,e))-HH(b-vec2(0.,e)))*.38+vec2(HH(c+vec2(e,0.))-HH(c-vec2(e,0.)),HH(c+vec2(0.,e))-HH(c-vec2(0.,e)))*.8; return vec3(-g.x,1.,-g.y);} 
   void main(){ vec3 Vv=uCam-vP; float dist=length(Vv); Vv/=dist; vec3 N=wn(vP.xz); N.xz*=mix(1.,.28,smoothstep(20.,400.,dist))*.95; N=normalize(N); vec2 u=(vP.xz+512.)/1024.; float gd=-14.; if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.) gd=texture(uHM,u).r; float dep=max(vP.y-gd,0.); if(uUnder>.5){ float f=pow(1.-abs(dot(N,Vv)),2.); gl_FragColor=vec4(tone(mix(skyb(vec3(0.,1.,0.))*.9,vec3(.02,.18,.24),clamp(f*1.6,0.,1.))),.85); return; }
   float fr=.02+.98*pow(1.-max(dot(N,Vv),0.),5.); vec3 r=reflect(-Vv,N); r.y=abs(r.y); vec3 sk=skyb(r); float sh=u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.?smoothstep(-.35,.8,vP.y-texture(uSH,u).r):1.; vec3 dl=uSky*.8+uSun*.22*max(uSunD.y,0.)*sh; 
#ifdef POOL
 dep=1.5; fr*=.75;
#endif
 vec3 deep=vec3(.006,.075,.115),sha=vec3(.045,.34,.36); vec3 w=mix(sha,deep,1.-exp(-dep*.22))*dl*1.35; float al=clamp(1.-exp(-dep*.75),0.,1.); 
   float sp=pow(max(dot(r,uSunD),0.),240.); vec3 c=w*(1.-fr)+sk*fr+uSun*sp*2.6*sh+uGlow*pow(max(dot(r,normalize(vec3(uSun2.x,.05,uSun2.z))),0.),24.)*.5;
   float n=vn2(vP.xz*1.7+uTime*.25)*.6+vn2(vP.xz*4.3-uTime*.3)*.4; float line=sin(dep*5.2-uTime*1.15+n*3.2)*.5+.5; float fo=smoothstep(1.25,.0,dep)*smoothstep(.45,.85,line*.7+n*.55)+smoothstep(.16,.02,dep); fo=clamp(fo,0.,1.)*smoothstep(.0,.05,dep); 
#ifdef POOL
 fo=0.; al=.5+fr*.5; w=vec3(.10,.55,.62)*dl; c=w*(1.-fr)+sk*fr+uSun*sp*2.6*sh; vec2 cq=vP.xz*1.3+vec2(uTime*.3,-uTime*.2); c+=uSun*.10*pow(1.-abs(vn2(cq)-vn2(cq.yx*1.3+3.)),14.);
#endif
 if(gd>-13.) c=mix(c,(uSky+uSun*.42*sh+vec3(1.,.7,.4)*.12*uNight)*.8,fo*.85); 
#ifndef POOL
 al=clamp(max(al*.93+fr*.5,fo*.9),0.,1.);
#endif
 vec4 gl=texture(uGL,u); if(uNight>.05&&dist<600.) c+=vec3(1.3,.75,.35)*uNight*pow(max(r.y,0.),.5)*.0; gl_FragColor=vec4(tone(fog(c,vP)),al); }`}),o=new Me(r,a);o.frustumCulled=!1,o.renderOrder=6,i.add(o);let l=a.clone();for(let c in Tt)l.uniforms[c]=Tt[c];return l.defines={POOL:1},o.userData.pool=(c,h,u,f)=>{c.rotateX(-Math.PI/2),c.translate(h,u,f);let p=new Me(c,l);return p.renderOrder=6,i.add(p),p},o}async function Fd(i,t,e){let n=await(await fetch(i)).blob(),s=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=s.width,a=document.createElement("canvas");a.width=r,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(r*r*4*t);for(let h=0;h<t;h++)o.clearRect(0,0,r,r),o.drawImage(s,0,h*r,r,r,0,0,r,r),l.set(o.getImageData(0,0,r,r).data,h*r*r*4);s.close&&s.close();let c=new Is(l,r,r,t);return c.format=cn,c.wrapS=c.wrapT=Cs,c.minFilter=Mi,c.magFilter=Ce,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c.onUpdate=()=>{c.image.data=null},c}var Wl=(i,t)=>new Promise((e,n)=>new Ns().load(i,s=>{s.flipY=!1,s.colorSpace=Pn,s.anisotropy=4,s.minFilter=Mi,t&&(s.wrapS=s.wrapT=Cs),e(s)},void 0,()=>n(new Error(i))));var Jl=22,ql=28,Zh=90,Gi=(i,t,e)=>i<t?t:i>e?e:i,b_=i=>Math.atan2(Math.sin(i),Math.cos(i)),$l=["pelvis","thigh_l","calf_l","foot_l","ball_l","thigh_r","calf_r","foot_r","ball_r","spine_01","spine_02","spine_03","clavicle_l","clavicle_r","upperarm_l","lowerarm_l","hand_l","upperarm_r","lowerarm_r","hand_r","neck_01","head"],w_={};$l.forEach((i,t)=>w_[i]=t);var kd=[-1,0,1,2,3,0,5,6,7,0,9,10,11,11,12,14,15,13,17,18,11,20],T_=$l.map((i,t)=>t>=10?1:0),E_=$l.map((i,t)=>t>=12&&t<=19?1:0),A_=$l.map((i,t)=>t===13||t>=17&&t<=19?1:0),Ai={},In,$h;var Hd={},zd={};async function Vd(i){$h=i;let[t,e,n]=await Promise.all([fetch(i+"anim.json").then(s=>s.json()),fetch(i+"anim.bin").then(s=>s.arrayBuffer()),fetch(i+"ch/people.json").then(s=>s.json())]);In=n;for(let s in t){let[r,a,o,l]=t[s],c=new Int16Array(e,r,a*91),h=new Float32Array(a*91);for(let u=0;u<h.length;u++)h[u]=u%91<3?c[u]/8e3:c[u]/32767;Ai[s]={n:s,f:a,loop:!!o,ev:l,d:h,dur:(o?a:a-1)/30}}for(let s in In){let r=In[s],a=r.heads;r.off=kd.map((o,l)=>o<0?a[l]:[a[l][0]-a[o][0],a[l][1]-a[o][1],a[l][2]-a[o][2]]),r.leg=a[0][1]/In.h1.heads[0][1]}return In}function Wi(i){return zd[i]||(zd[i]=(async()=>{let[t,e]=await Promise.all([fetch($h+"ch/"+i+".bin").then(n=>{if(!n.ok)throw new Error(i);return n.arrayBuffer()}),new Promise((n,s)=>new Ns().load($h+"ch/"+i+".webp",r=>{r.flipY=!1,r.colorSpace=Pn,r.anisotropy=4,r.premultiplyAlpha=!1,n(r)},void 0,()=>s(new Error(i))))]);In[i].buf=t,Hd[i]=e})())}var jl=i=>!!(In&&In[i]&&In[i].buf),Vi=new Float32Array(91),LS=new Float32Array(91),Wn=(i,t,e)=>{let n=t[0],s=t[1],r=t[2],a=t[3],o=e[0],l=e[1],c=e[2],h=e[3];return i[0]=a*o+n*h+s*c-r*l,i[1]=a*l-n*c+s*h+r*o,i[2]=a*c+n*l-s*o+r*h,i[3]=a*h-n*o-s*l-r*c,i},Rr=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],a=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*a+n*l-s*o,t[1]+r*o+s*a-e*l,t[2]+r*l+e*o-n*a]},Vs=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},Ri=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Ei=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],ls=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Kh=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],jh=(i,t)=>{i=Ri(i),t=Ri(t);let e=Kh(i,t);if(e<-.9999){let a=Ri(Math.abs(i[0])<.9?ls(i,[1,0,0]):ls(i,[0,1,0]));return[a[0],a[1],a[2],0]}let n=ls(i,t),s=1+e,r=Math.hypot(n[0],n[1],n[2],s);return[n[0]/r,n[1]/r,n[2]/r,s/r]},Gd=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=n<0?-e:e,r=[0,1,2,3].map(o=>i[o]*(1-e)+t[o]*s),a=Math.hypot(...r)||1;return r.map(o=>o/a)},Od=(i,t,e)=>{let n=new Qt().makeBasis(new k(...i),new k(...t),new k(...e)),s=new Ye().setFromRotationMatrix(n);return[s.x,s.y,s.z,s.w]},Wd=i=>[-i[0],-i[1],-i[2],i[3]],R_=i=>[0,Math.sin(i/2),0,Math.cos(i/2)];function Xl(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Gi(n,0,i.f-1);let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let h=0;h<91;h++)e[h]=c[o+h]+(c[l+h]-c[o+h])*r}function Yl(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<Jl;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}var _a=class{constructor(t){this.o=new Float32Array(91),this.W=new Float32Array(ql*4),this.J=new Float32Array(ql*3),this.B=new Float32Array(ql*12),this.ph=Math.random(),this.t=Math.random()*9,this.w=[1,0,0,0],this.cur=null,this.cw=0,this.ct=0,this.old=null,this.upw=0,this.upc=null,this.upt=0,this.ly=0,this.lp=0,this.lean=0,this.pit=0,this.f=[.35,.35],this.th=[.2,.2],this.set(t)}set(t){this.tag=t,this.p=In[t]}update(t,e){let n=this.o,s=this.w,r=t.sp||0;this.t+=e;let a=[0,0,0,0];if(r<.25)a[0]=1;else if(r<1.6){let M=(r-.25)/1;a[1]=Math.min(1,M),a[0]=1-a[1]}else r<3.4?(a[2]=(r-1.6)/1.8,a[1]=1-a[2]):(a[3]=Math.min(1,(r-3.4)/2),a[2]=1-a[3]);let o=1-Math.exp(-e*9),l=0;for(let M=0;M<4;M++)s[M]+=(a[M]-s[M])*o,l+=s[M];let c=r<1.6?1.18-Gi(r-.8,-.4,.8)*.2:.86-Gi(r-2,0,5)*.035;r>.15&&(this.ph+=(t.back?-1:1)*e/c,this.ph-=Math.floor(this.ph));let h=!0,u=0,f=[Ai[t.idle||"stand"],Ai.walk,Ai.jog,Ai.run];for(let M=0;M<4;M++){let E=s[M]/l;E<.01||(Xl(f[M],M?this.ph*f[M].dur:this.t,Vi),t.idle,u+=E,h?(n.set(Vi),h=!1):Yl(n,Vi,E/u))}let p=t.act||null;if(p!==this.cur&&(this.cur&&this.cw>.05&&(this.old=this.cur,this.ot=this.ct,this.ow=this.cw),this.cur=p,this.cw=0,this.ct=t.at0||0),this.old&&(this.ow-=e*3.4,this.ow<=0?this.old=null:(Xl(Ai[this.old],this.ot+=e,Vi),Yl(n,Vi,Gi(this.ow,0,1)))),p){this.ct=t.at!==void 0?t.at:this.ct+e*(t.rate||1),this.cw=Math.min(1,this.cw+e*(t.snap?60:4.2)),Xl(Ai[p],this.ct,Vi);let M=this.cw*this.cw*(3-2*this.cw);Yl(n,Vi,M)}t.up&&t.up!==this.upn&&(this.upn=t.up,this.upc=Ai[t.up],this.upt=0),this.upt+=e,this.upw+=((t.up?1:0)-this.upw)*(1-Math.exp(-e*6)),this.upw>.02&&this.upc&&(Xl(this.upc,t.upT!==void 0?t.upT:this.upt,Vi),Yl(n,Vi,this.upw,t.upm==="arm"?E_:t.upm==="r"?A_:T_));for(let M=0;M<Jl;M++){let E=3+M*4,T=1/(Math.hypot(n[E],n[E+1],n[E+2],n[E+3])||1);n[E]*=T,n[E+1]*=T,n[E+2]*=T,n[E+3]*=T}let g=p?1-this.cw:1,v=this.h0===void 0||e<=0?0:b_(t.h-this.h0)/e;this.h0=t.h,this.lean+=(Gi(-v*r*.014,-.3,.3)-this.lean)*(1-Math.exp(-e*6)),this.pit+=(Gi(r*.012,0,.12)-this.pit)*o;let d=1-Math.exp(-e*5);this.ly+=(Gi(t.lookY||0,-1.15,1.15)-this.ly)*d,this.lp+=(Gi(t.lookP||0,-.6,.6)-this.lp)*d;let m=(M,E,T)=>{let x=3+M*4,b=Wn([],[n[x],n[x+1],n[x+2],n[x+3]],Vs(E,T));n[x]=b[0],n[x+1]=b[1],n[x+2]=b[2],n[x+3]=b[3]};m(21,[0,1,0],this.ly*.6),m(20,[0,1,0],this.ly*.3),m(21,[1,0,0],this.lp*.65),m(20,[1,0,0],this.lp*.35),t.bend&&(m(9,[1,0,0],t.bend*.4),m(10,[1,0,0],t.bend*.6));let _=Math.sin(this.t*1.5)*.012;m(11,[1,0,0],_),m(21,[1,0,0],-_);let w=t.q||R_(t.h);!t.q&&(Math.abs(this.lean)>.004||this.pit>.004)&&(w=Wn([],Wn([],w,Vs([1,0,0],this.pit*g)),Vs([0,0,1],this.lean*g))),this.rq=w,this.solve(t)}solve(t){let e=this.o,n=this.p.off,s=this.W,r=this.J,a=this.p.leg;for(let o=0;o<Jl;o++){let l=3+o*4,c=kd[o],h=[e[l],e[l+1],e[l+2],e[l+3]],u,f,p;c<0?(u=this.rq,f=[t.x,t.y,t.z],p=[e[0],e[1]*a,e[2]],t.hip&&(f=t.hip,p=[0,0,0])):(u=s.subarray(c*4,c*4+4),f=[r[c*3],r[c*3+1],r[c*3+2]],p=n[o]);let g=Rr(u,p);r[o*3]=f[0]+g[0],r[o*3+1]=f[1]+g[1],r[o*3+2]=f[2]+g[2];let v=Wn([],u,h);s.set(v,o*4)}}j(t){return[this.J[t*3],this.J[t*3+1],this.J[t*3+2]]}at(t,e){let n=Rr(this.W.subarray(t*4,t*4+4),e);return[this.J[t*3]+n[0],this.J[t*3+1]+n[1],this.J[t*3+2]+n[2]]}shift(t){for(let e=0;e<Jl;e++)this.J[e*3]+=t[0],this.J[e*3+1]+=t[1],this.J[e*3+2]+=t[2]}limb(t,e,n,s,r,a,o){if(r<=.001)return;let l=this.J,c=this.W,h=this.j(t),u=this.j(e),f=this.j(n);s=[f[0]+(s[0]-f[0])*r,f[1]+(s[1]-f[1])*r,f[2]+(s[2]-f[2])*r];let p=Math.hypot(...Ei(u,h)),g=Math.hypot(...Ei(f,u)),v=Ei(s,h),d=Math.hypot(...v),m=(p+g)*.998;d>m&&(s=[h[0]+v[0]/d*m,h[1]+v[1]/d*m,h[2]+v[2]/d*m],d=m);let _=Ri(Ei(s,h)),w=a?a.map((N,F)=>N*r+(u[F]-h[F])*(1-r)*2):Ei(u,h),M=Kh(w,_);w=Ri([w[0]-_[0]*M,w[1]-_[1]*M,w[2]-_[2]*M]);let E=Gi((p*p+d*d-g*g)/(2*p*d),-1,1),T=Math.sqrt(1-E*E),x=[h[0]+(_[0]*E+w[0]*T)*p,h[1]+(_[1]*E+w[1]*T)*p,h[2]+(_[2]*E+w[2]*T)*p],b=jh(Ei(u,h),Ei(x,h)),P=jh(Ei(f,u),Ei(s,x));c.set(Wn([],b,c.subarray(t*4,t*4+4)),t*4),c.set(Wn([],P,c.subarray(e*4,e*4+4)),e*4);let R=n*4;if(o||c.set(Wn([],P,c.subarray(R,R+4)),R),l.set(x,e*3),l.set(s,n*3),o){let N=this.p.off[o],F=Rr(c.subarray(R,R+4),N);l.set([s[0]+F[0],s[1]+F[1],s[2]+F[2]],o*3)}}hand(t,e,n=1,s){let r=t?17:14;this.limb(r,r+1,r+2,e,n,s)}foot(t,e,n=1,s){let r=t?5:1;this.limb(r,r+1,r+2,e,n,s,r+3)}aim(t,e,n,s=1){let[,,r,a]=this.p.fing[t],o=(t?19:16)*4,l=Ri(a),c=Ri(ls(l,r)),h=ls(c,l),u=Ri(e),f=Ri(ls(u,n)),p=ls(f,u),g=Wn([],Od(u,p,f),Wd(Od(l,h,c)));this.W.set(Gd(this.W.subarray(o,o+4),g,s),o)}palm(t){let e=t?19:16,[,,n,s]=this.p.fing[t],r=this.W.subarray(e*4,e*4+4);return{p:Rr(r,n),f:Rr(r,s),c:this.at(e,[s[0]*.075+n[0]*.022,s[1]*.075+n[1]*.022,s[2]*.075+n[2]*.022])}}curl(t,e,n,s=1){this.f[t]+=(e-this.f[t])*s,this.th[t]+=(n-this.th[t])*s}finish(){let t=this.W,e=this.J,n=this.p.heads,s=this.B;for(let r=0;r<2;r++){let a=r?19:16,o=22+r*3,[l,c]=this.p.fing[r],h=t.subarray(a*4,a*4+4),u=(p,g)=>[n[p][0]-n[g][0],n[p][1]-n[g][1],n[p][2]-n[g][2]],f=Wn([],h,Vs(l,this.f[r]*1.25));t.set(f,o*4),e.set(this.at(a,u(o,a)),o*3),t.set(Wn([],f,Vs(l,this.f[r]*1.5)),o*4+4),e.set(this.at(o,u(o+1,o)),o*3+3),t.set(Wn([],h,Vs(c,this.th[r]*.9)),o*4+8),e.set(this.at(a,u(o+2,a)),o*3+6)}for(let r=0;r<ql;r++){let a=t[r*4],o=t[r*4+1],l=t[r*4+2],c=t[r*4+3],h=n[r],u=r*12,f=e[r*3],p=e[r*3+1],g=e[r*3+2],v=1-2*(o*o+l*l),d=2*(a*o-l*c),m=2*(a*l+o*c),_=2*(a*o+l*c),w=1-2*(a*a+l*l),M=2*(o*l-a*c),E=2*(a*l-o*c),T=2*(o*l+a*c),x=1-2*(a*a+o*o);s[u]=v,s[u+1]=d,s[u+2]=m,s[u+3]=f-(v*h[0]+d*h[1]+m*h[2]),s[u+4]=_,s[u+5]=w,s[u+6]=M,s[u+7]=p-(_*h[0]+w*h[1]+M*h[2]),s[u+8]=E,s[u+9]=T,s[u+10]=x,s[u+11]=g-(E*h[0]+T*h[1]+x*h[2])}}grip(t,e,n){let s=this.palm(t),r=new k(...s.p),a=new k(...n||[0,1,0]),o=new k().crossVectors(r,a).normalize();return r.crossVectors(a,o).normalize(),e.makeBasis(r,a,o),e.setPosition(s.c[0]+s.p[0]*.02,s.c[1]+s.p[1]*.02,s.c[2]+s.p[2]*.02),e}},Qe={qm:Wn,qr:Rr,qax:Vs,nv:Ri,sb:Ei,cr:ls,dt3:Kh,qnl:Gd,qft:jh,qinv:Wd},qd=`precision highp sampler2D; uniform sampler2D uB; attribute float row; attribute float part; attribute vec4 bj; attribute vec4 bw;
vec4 BB(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(vec3 q,out vec3 wp,out vec3 wn){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<=0.)continue; int j=int(bj[i]+.5)*3; a+=BB(j)*w; b+=BB(j+1)*w; c+=BB(j+2)*w;} vec4 p=vec4(q,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal)); }
`,C_=qd+`varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
#ifdef MORPH
attribute vec3 m0,m1,m2,m3;
#endif
void main(){ vec3 q=position*2.0479375;
#ifdef MORPH
 vec4 w=BB(86); q+=(m0*w.x+m1*w.y+m2*w.z+m3*w.w)*.05;
#endif
 vec3 p,n; skin(q,p,n); vP=p; vN=n; vU=uv; vPt=int(part+.5); vHc=BB(84); vPr=BB(85); vTi=BB(87); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,P_=`uniform sampler2D uT; varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
void main(){ if(uBed.w>0.&&vP.z>uBed.z&&vP.z<uBed.z+1.6&&abs(vP.x-uBed.x)<1.2&&vP.y>uBed.y&&vP.y<uBed.y+1.4) discard; vec4 t=texture(uT,vU); float nr=length(uCam-vP); float cov=1.; if(vPt==6||vPt==5){ float w=max(fwidth(t.a),.02); cov=vPt==5?clamp(t.a*1.15-.12,0.,1.):clamp((t.a-.40)/w+.5,0.,1.); if(cov<.05) discard; } vec3 N=normalize(vN),V=normalize(uCam-vP); if(dot(N,V)<0.&&vPt==6) N=-N; vec3 a=t.rgb*t.rgb; float sv=min(sunV(vP,N*.35),dynS(vP,N)); float nl=dot(N,uSunD),nv=max(dot(N,V),0.); vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.); vec3 c; 
 float ao=vPr.x*mix(.72,1.,smoothstep(-.6,.6,N.y+.35)); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao+vec3(1.5,.92,.45)*vPr.y*uNight*(.45+.55*max(N.y,0.))+vec3(1.22,1.02,.78)*vPr.z*(.62+.38*N.y); if(uNight>.05) amb+=head(vP,N);
 amb+=vec3(.05,.055,.075)*uNight;
 if(vPt==0){ vec3 wr=clamp((vec3(nl)+vec3(.36,.22,.16))/vec3(1.36,1.22,1.16),0.,1.); wr*=wr*.35+.65; c=a*(amb+uSun*wr*sv); float f=pow(1.-nv,4.); c+=uSun*sv*(pow(nh,28.)*.085+pow(nh,90.)*.05)*step(0.,nl)+(uSky*ao+vec3(.5,.4,.3)*vPr.z)*f*.10; c+=a*uSun*sv*pow(max(dot(-V,uSunD),0.),3.)*f*.6; c+=vPr.w*(uSky*.25*pow(nv,3.)+uSun*sv*pow(nh,120.)*.5); }
 else if(vPt==6){ float l=t.r; a=vHc.rgb*(.25+1.5*l*l); c=a*(amb+uSun*sv*(max(nl,0.)*.8+.2)); vec3 T=normalize(cross(N,normalize(vec3(N.z,.12,-N.x)))); float th=dot(T,H); float s=pow(sqrt(max(0.,1.-th*th)),70.); c+=(uSun*sv*.30+amb*.10)*s*l*(vHc.rgb*1.4+.12); }
 else if(vPt==4){ c=a*(amb*1.05+uSun*max(nl*.6+.3,0.)*sv)*.95; vec3 r=reflect(-V,N); c+=(uSun*sv+vec3(.8))*pow(max(dot(r,normalize(vec3(.3,.75,.3)+V*.6)),0.),90.)*.35+skyb(vec3(r.x,abs(r.y),r.z))*.035*ao; }
 else if(vPt==5){ c=(a*.4+vHc.rgb*.55)*(amb+uSun*max(nl,0.)*sv); }
 else { if(vPt==1) a=mix(a,(dot(a,vec3(.33)))*vTi.rgb*2.6,vTi.w); c=a*(amb+uSun*max(nl,0.)*sv); float f=pow(1.-nv,3.); c+=a*f*(amb*.9+uSun*sv*.12); if(vPt==3) c+=uSun*sv*pow(nh,40.)*.25+uSky*f*.12*ao; c+=vPr.w*uSky*.12*pow(nv,2.); c*=1.-.35*vPr.w; }
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }`,Zl=class{constructor(t,e,n=48){Oa(this,"fo",{x:0,z:0});this.max=n,this.scene=t,this.dyn=e,this.data=new Float32Array(Zh*n*4);let s=this.tex=new ki(this.data,Zh,n,cn,vn);s.minFilter=s.magFilter=ce,s.needsUpdate=!0,this.B={},this.list=[],this.hi=7,this.mid=32,this.dmat=new de({uniforms:{uB:{value:s}},vertexShader:"precision highp float;"+qd+"void main(){vec3 p,n;skin(position*2.0479375,p,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Pe})}geo(t,e,n){let s=In[t],[r,a,o,l,c]=s.mesh[e],h=s.buf,u=Ls,f=new An(new Int16Array(h,r,a*12),12),p=new An(new Uint8Array(h,r,a*24),24),g=new An(new Int8Array(h,r,a*24),24),v=new An(new Uint16Array(h,r,a*12),12),d=new Fs;if(d.setAttribute("position",new u(f,3,0,!0)),d.setAttribute("part",new u(p,1,6)),d.setAttribute("normal",new u(g,3,8,!0)),d.setAttribute("uv",new u(v,2,6,!0)),d.setAttribute("bj",new u(p,4,16)),d.setAttribute("bw",new u(p,4,20,!0)),e==="hi"&&c){let _=new An(new Int8Array(h,c,a*16),16);for(let w=0;w<4;w++)d.setAttribute("m"+w,new u(_,3,w*4,!0))}d.setIndex(new Ae(new Uint16Array(h,o,l),1));let m=new ai(new Float32Array(n),1);return m.setUsage(li),d.setAttribute("row",m),d.instanceCount=0,{g:d,row:m}}batch(t,e){let n=t+e,s=this.B[n];if(s)return s;let{g:r,row:a}=this.geo(t,e,this.max),o=e==="hi"&&In[t].mesh.hi[4],l=new Me(r,new de({uniforms:{...Tt,uB:{value:this.tex},uT:{value:Hd[t]}},vertexShader:Ne+C_,fragmentShader:Ne+P_,defines:o?{MORPH:1}:{},side:Pe,alphaToCoverage:!0}));return l.frustumCulled=!1,l.renderOrder=1,this.scene.add(l),this.B[n]={g:r,row:a,m:l,n:0}}shadow(t,e){let n="s"+t+e,s=this.B[n];if(s)return s;let{g:r,row:a}=this.geo(t,e,this.max),o=new Me(r,this.dmat);return o.frustumCulled=!1,this.dyn.add(o),this.B[n]={g:r,row:a,m:o,n:0}}begin(){this.n=0;for(let t in this.B)this.B[t].n=0}put(t,e){if(this.n>=this.max||!jl(t.tag))return;let n=this.n++,s=n*Zh*4,r=this.data;r.set(t.an.B,s),r.set(t.hair,s+336),r.set(t.pr,s+340),r.set(t.mo||Bd,s+344),r.set(t.tint||Bd,s+348);let a=t.an.J,o=Math.hypot(a[0]-e.x,a[1]-e.y,a[2]-e.z),l=In[t.tag].mesh,c=o<this.hi&&l.hi?"hi":o<this.mid?"mid":"low",h=this.batch(t.tag,c);if(h.row.array[h.n++]=n,Math.hypot(a[0]-this.fo.x,a[2]-this.fo.z)<22){let u=this.shadow(t.tag,o<12?"mid":"low");u.row.array[u.n++]=n}}end(){for(let t in this.B){let e=this.B[t];e.g.instanceCount=e.n,e.m.visible=e.n>0,e.n&&(e.row.needsUpdate=!0)}this.tex.needsUpdate=!0}},Bd=[0,0,0,0];var{nv:tu,sb:cs,cr:zS}=Qe,ya=Math.sin,Xd=Math.cos,Bt=i=>(i=i<0?0:i>1?1:i,i*i*(3-2*i)),Rt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],eu=(i,t)=>[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2],qi=i=>[-i[0],-i[1],-i[2]];function yn(i,t,e,n,s,r=1,a,o=.02){s=tu(s);let l=qi(n),c=Rt(Rt(e,s,-.085),n,o+.012);i.hand(t,c,r,a),i.aim(t,s,l,r)}function nu(i,t,e,n,s,r,a,o=1,l,c){r=tu(r),a=tu(a),i.hand(t,Rt(Rt(s,a,-.07),r,-.03),o,l),i.aim(t,a,r,o),e.hand(n,Rt(Rt(s,a,-.092),r,.03),o,c),e.aim(n,a,qi(r),o),i.curl(t,1.15*o+.35*(1-o),.75*o+.2,.4),e.curl(n,1.05*o+.35*(1-o),.6*o+.2,.4)}var te=i=>[ya(i),0,Xd(i)],Je=i=>[Xd(i),0,-ya(i)],iu={hug:{dur:6,st:(i,t)=>{let e=Bt(t/.8),n=.55-.25*e,s=te(i.h);return[{x:i.x-s[0]*n/2,y:i.y,z:i.z-s[2]*n/2,h:i.h,idle:"stand",lookY:.55*e,lookP:.22*e,bend:.16*e},{x:i.x+s[0]*n/2,y:i.y,z:i.z+s[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookY:.75*e,lookP:.12*e,bend:.06*e}]},post:(i,t,e,n)=>{let s=Bt(e/1),r=ya(e*1.7)*.03;for(let a of[0,1]){let o=a?-1:1,l=Je(n.h);yn(i,a,t.at(10,[-o*(a?.055:.02),a?.13+r:0-r*.5,-.115]),te(n.h),Rt([0,a?.5:.15,0],l,-o*.8),s,Rt(Rt([0,-.7,0],l,o*1),te(n.h),.1)),yn(t,a,i.at(11,[-o*.07,a?.16:.09,-.125]),qi(te(n.h)),Rt([0,a?.35:.1,0],Je(n.h),o*.8),s,Rt(Rt([0,a?.4:-.1,0],l,-o*1),te(n.h),-.1)),i.curl(a,.22,.1,.2),t.curl(a,.2,.1,.2)}},mo:i=>{let t=Bt((i-.6)/.8);return[[t*.9,.45*t,0,0],[t,.55*t,0,0]]}},kiss:{dur:5.2,st:(i,t)=>{let e=Bt(t/1),n=.6-.24*e,s=te(i.h);return[{x:i.x-s[0]*n/2,y:i.y,z:i.z-s[2]*n/2,h:i.h,idle:"stand",lookP:.34*e,bend:.16*e},{x:i.x+s[0]*n/2,y:i.y,z:i.z+s[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookP:-.4*e,bend:-.02*e}]},post:(i,t,e,n)=>{let s=Bt((e-.3)/1.1)*(1-Bt((e-4.4)/.7)),r=.3*s,a=te(n.h);for(let[w,M]of[[i,1],[t,1]])for(let E of[20,21]){let T=w.W.subarray(E*4,E*4+4);w.W.set(Qe.qm([],Qe.qax(a,r*M*(w===i?1:-1)*(E===21?1:.4)),T),E*4)}let o=w=>{let M=Qe.qr(w.W.subarray(80,84),w.p.off[21]);w.J.set([w.J[60]+M[0],w.J[61]+M[1],w.J[62]+M[2]],63)};o(i),o(t);let l=w=>w.at(21,cs(w.p.mouth,w.p.heads[21])),c=l(i),h=l(t),u=cs(h,c),f=-.012,p=te(n.h),g=[u[0]-p[0]*f,u[1],u[2]-p[2]*f];i.shift([g[0]*.5*s,0,g[2]*.5*s]),t.shift([-g[0]*.5*s,0,-g[2]*.5*s]);let v=g[1];v<0,Qh(t,-v*s);let d=Bt((e-.1)/.9)*(1-Bt((e-4.6)/.6)),m=Je(n.h);yn(i,0,t.at(9,[-.13,.06,-.03]),Rt(m,te(n.h),.3),Rt([0,.1,0],te(n.h),1),d,Rt(Rt([0,-.7,0],m,1),te(n.h),-.1));let _=t.at(21,[.068,.015,.035]);yn(i,1,_,qi(m),Rt([0,.75,0],te(n.h),.55),d,Rt(Rt([0,-.8,0],m,-1),te(n.h),.1)),yn(t,0,i.at(11,[-.1,.06,.115]),te(n.h+Math.PI).map(w=>-w).map(w=>-w),[0,1,0],d,Rt([0,-1,0],m,-.8)),yn(t,1,i.at(20,[.055,-.03,-.05]),Rt(m,te(n.h),-.6),Rt([0,.3,0],te(n.h),-1),d,Rt([0,-.4,0],m,1)),i.curl(0,.3,.1,.2),i.curl(1,.22,.3,.2),t.curl(0,.25,.1,.2),t.curl(1,.3,.1,.2)},mo:i=>{let t=Bt((i-.5)/.6)*(1-Bt((i-4.3)/.6)),e=Bt((i-.9)/.4)*(1-Bt((i-4)/.4))*(.75+.25*ya(i*3)),n=Bt((i-4.4)/.5);return[[t,n*.8,e*.55,0],[t,n*.9,e*.6,0]]}},cheek:{dur:3.6,st:(i,t)=>{let e=Bt(t/.7)*(1-Bt((t-2.8)/.7)),n=te(i.h),s=Je(i.h),r=.46;return[{x:i.x-n[0]*r/2,y:i.y,z:i.z-n[2]*r/2,h:i.h,idle:"stand",lookY:.6*e,lookP:.05},{x:i.x+n[0]*r/2+s[0]*.02,y:i.y,z:i.z+n[2]*r/2+s[2]*.02,h:i.h+Math.PI,idle:"stand2",lookP:-.12*e,bend:.05*e}]},post:(i,t,e,n)=>{let s=Bt((e-.3)/.7)*(1-Bt((e-2.6)/.6)),r=t.at(21,cs(t.p.mouth,t.p.heads[21])),a=i.at(21,[-.055,-.015,.075]),o=cs(a,r);t.shift([o[0]*s,0,o[2]*s]),Qh(t,o[1]*s);let l=s,c=Je(n.h);yn(t,0,i.at(11,[-.1,.12,.11]),qi(te(n.h)),[0,1,0],l,Rt([0,-1,0],c,-.8)),yn(t,1,i.at(14,[.03,.02,.05]),qi(te(n.h)),Rt([0,1,0],c,.3),l,Rt([0,-1,0],c,.8))},mo:i=>{let t=Bt((i-.8)/.3)*(1-Bt((i-2.4)/.3)),e=Bt((i-1.2)/.5);return[[.15,.9*e,0,0],[t,e*.5,t*.8,0]]}},dance:{dur:24,st:(i,t)=>[{x:i.x,y:i.y,z:i.z,h:i.h,act:"danceA",at:t},{x:i.x,y:i.y,z:i.z,h:i.h,act:"danceB",at:t}],post:(i,t,e)=>{let n=i.j(16),s=t.j(19),r=cs(s,n),a=Math.hypot(...r),o=1-Bt((a-.5)/.45);nu(i,0,t,1,Rt(eu(n,s),[0,.04,0]),r,[0,1,.2],o);let l=t.at(10,[0,.08,-.13]),c=i.j(19),h=Math.hypot(...cs(l,c)),u=1-Bt((h-.34)/.3),f=Qe.qr(t.W.subarray(40,44),[0,0,-1]);yn(i,1,l,f,Qe.qr(t.W.subarray(40,44),[.9,.2,0]),u);let p=i.at(14,[0,.055,-.01]),g=t.j(16),v=Math.hypot(...cs(p,g)),d=1-Bt((v-.3)/.3);yn(t,0,p,[0,1,0],cs(p,t.j(15)),d),i.curl(1,.25,.1,.3),t.curl(0,.3,.1,.3)},mo:i=>[[0,.6+.2*ya(i),0,0],[0,.75,0,0]]},propose:{dur:11,st:(i,t)=>{let e=te(i.h),n=1-.52*Bt((t-7.2)/.9),s=t>7;return[{x:i.x-e[0]*n/2,y:i.y,z:i.z-e[2]*n/2,h:i.h,idle:"stand",act:s?null:"propose",at:Math.min(t,1.7),lookP:s?.1:-.35},{x:i.x+e[0]*n/2,y:i.y,z:i.z+e[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookP:s?.1:.4}]},post:(i,t,e,n)=>{let s=te(n.h),r=Je(n.h);if(e<7){let a=Bt((e-1.2)/.7),o=Rt(i.j(11),s,.4);i.hand(1,Rt(o,[0,.07,0]),a,[0,-1,0]),i.aim(1,s,[0,1,0],a),i.curl(1,.42,.45,.2);let l=Bt((e-2)/.7)*(1-Bt((e-4.6)/.5));for(let h of[0,1]){let u=h?1:-1;yn(t,h,t.at(21,[h?-.035:.035,-.055,.115]),qi(s),Rt([0,1,0],r,u*.25),l,Rt([0,-1,0],r,u*.4),.01)}let c=Bt((e-4.9)/.7);if(c>0){let h=Rt(Rt(i.j(11),s,.52),[0,.16,0]);t.hand(0,h,c,[0,-1,0]),t.aim(0,qi(s),[0,-1,0],c),i.hand(0,Rt(h,[0,-.05,0]),c,[0,-1,0]),i.aim(0,s,[0,1,0],c)}}else{let a=Bt((e-7.4)/.8);iu.hug.post(i,t,a*1.2+Math.max(0,e-8),n)}},mo:i=>i<7?[[0,.6,0,0],[Bt((i-2)/.5)*.1,.5+.4*Bt((i-4)/1),0,Bt((i-1.8)/.3)*(1-Bt((i-4)/.6))*.5]]:[[.9*Bt((i-7.6)/.6),.8,0,0],[Bt((i-7.6)/.6),.9,0,0]]},five:{dur:1.5,st:(i,t)=>{let e=te(i.h),n=.95;return[{x:i.x-e[0]*n/2,y:i.y,z:i.z-e[2]*n/2,h:i.h,idle:"stand"},{x:i.x+e[0]*n/2,y:i.y,z:i.z+e[2]*n/2,h:i.h+Math.PI,idle:"stand2"}]},post:(i,t,e,n)=>{let s=te(n.h),r=Je(n.h),a=Bt(e/.4)*(1-Bt((e-.9)/.5)),o=.16*(1-Bt((e-.3)/.16))+.05*Bt((e-.55)/.3),l=Rt([n.x,i.j(21)[1]-.02,n.z],r,-.04);for(let[c,h]of[[i,1],[t,-1]]){let u=Rt(Rt(l,s,-h*(.02+o)),[0,-.09,0]);c.hand(1,u,a,[0,-1,0]),c.aim(1,[0,1,0],[s[0]*h,0,s[2]*h],a),c.curl(1,.05,.1,.4)}},mo:()=>[[0,.9,0,0],[0,.9,0,0]]},selfie:{dur:3.2,st:(i,t)=>{let e=Je(i.h),n=Bt(t/.6);return[{x:i.x-e[0]*.17,y:i.y,z:i.z-e[2]*.17,h:i.h+.12,idle:"stand",lookY:-.12*n,lookP:-.08},{x:i.x+e[0]*.17,y:i.y,z:i.z+e[2]*.17,h:i.h-.15,idle:"stand2",lookY:.1*n,lookP:-.05}]},post:(i,t,e,n)=>{let s=te(n.h),r=Je(n.h),a=Bt(e/.7)*(1-Bt((e-2.7)/.5)),o=i.j(21);i.hand(1,Rt(Rt([o[0],o[1]+.1,o[2]],s,.52),r,-.18),a,[0,-1,0]),i.aim(1,[0,1,0],qi(s),a),i.curl(1,.55,.5,.3),yn(i,0,t.at(14,[.05,-.03,-.03]),r,Rt([0,-.7,0],s,.5),a,Rt([0,-.3,0],s,-1));for(let[l,c]of[[21,1]]){let h=t.W.subarray(84,88);t.W.set(Qe.qm([],Qe.qax(s,.22*a),h),84)}yn(t,1,i.at(11,[-.03,.02,.15]),s,[0,1,0],a*.9,[0,-1,0]),t.hand(0,Rt(Rt(t.j(21),r,.16),Rt([0,-.08,0],s,.12)),a,[0,-1,0]),t.aim(0,[0,1,0],s,a),t.curl(0,.3,.8,.3)},mo:i=>[[0,.9,0,0],[0,.9,i>1.4?0:.5,0]]}};function Qh(i,t){t>.16&&(t=.16),t<-.1&&(t=-.1);let e=i.at(4,[0,0,0]),n=i.at(8,[0,0,0]),s=i.at(3,[0,0,0]),r=i.at(7,[0,0,0]);i.shift([0,t,0]);let a=Math.max(0,t)*1;i.foot(0,[s[0],s[1]+a*.75,s[2]],1),i.foot(1,[r[0],r[1]+a*.75,r[2]],1)}function Yd(i,t,e,n=1,s=0){let r=Je(e),a=te(e),o=i.j(14),l=t.j(17),c=eu(o,l),h=i.j(0),u=t.j(0),f=[c[0],(h[1]+u[1])/2-.1,c[2]],p=i.sw||0,g=Rt(f,a,.02+p);nu(i,0,t,1,g,r,Rt([0,-1,0],a,.35+p),n,Rt([0,-.2,0],a,-1),Rt([0,-.2,0],a,-1))}function Jd(i,t,e,n,s=1,r=1){let a=Je(e),o=te(e),l=r,c=(g,v,d)=>{g.W.set(Qe.qm([],Qe.qax(o,d),g.W.subarray(v*4,v*4+4)),v*4)};for(let[g,v]of[[20,.22],[21,.3]])c(t,g,v*s*l);let h=Qe.qr(t.W.subarray(80,84),t.p.off[21]);t.J.set([t.J[60]+h[0],t.J[61]+h[1],t.J[62]+h[2]],63),c(i,21,-.16*s*l);let u=l>0?0:1,f=t.at(l>0?14:17,[l*.05,-.05,.02]);yn(i,u,f,a.map(g=>g*l),Rt([0,-1,0],o,.35),s,Rt([0,.5,0],o,-1));let p=Rt(Rt(eu(i.j(0),t.j(0)),o,.3),[0,.16,0]);nu(i,1-u,t,u?1:0,p,[0,1,0],Rt(a.map(g=>g*l),o,.6),s*.98,[0,-1,0],[0,-.6,0]),i.curl(u,.3,.2,.2)}function Zd(i,t,e,n=1){let s=t.at(10,[.02,.06,.17]);yn(i,0,Rt(s,[0,.02,0]),Qe.qr(t.W.subarray(40,44),[0,0,1]),Qe.qr(t.W.subarray(40,44),[-.2,.25,.9]),n,[0,1,0]);let r=i.palm(0).c;t.hand(0,Rt(r,[0,.05,0]),n*.9),t.curl(0,.5,.3,.3),i.curl(0,.3,.2,.3)}var Mn=Math.sin,qn=Math.cos,Gs=i=>Math.atan2(Mn(i),qn(i)),Sn={hatch:{n:"سوسنة",price:2600,vm:34,a:6,g:6.5,say:"صغيرة وبتوفر بنزين"},sedan:{n:"نورس",price:5200,vm:40,a:7.2,g:7,say:"هادية ومريحة لاثنين"},pickup:{n:"زيتون",price:6900,vm:36,a:7,g:6,say:"قوية عالجبل"},van:{n:"قافلة",price:6100,vm:32,a:5.4,g:6,say:"واسعة للمشاوير"},suv:{n:"جبل",price:9800,vm:42,a:8,g:7,say:"عالية وفخمة"},sport:{n:"برق",price:18500,vm:58,a:12.5,g:8.5,say:"أسرع سيارة بالمدينة"},plane:{n:"طيارة",vm:62},boat:{n:"قارب",vm:19}},Xi=["#b01820","#e8e8e6","#1c2f4a","#14161a","#f0a010","#2a7a6a","#8a8f96","#e86a90","#5a3a8a","#3a5a3a"],I_=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function Ln(i,t,e,n,s,r,a,o={}){return{id:i,t,c:e,col:I_(e),x:n,y:s,z:r,h:a,v:0,vx:0,vz:0,vy:0,st:0,p:0,r:0,w:0,drv:null,pas:[null,null,null],fuel:1,brk:0,thr:0,imp:0,lights:0,own:null,...o}}var hs=(i,t)=>{let e=Mn(i.h),n=qn(i.h);return[i.x+t[0]*n+t[2]*e,i.y+t[1],i.z-t[0]*e+t[2]*n]},Kl=(i,t,e)=>{let n=i.W.pool;return t>n[0]&&t<n[2]&&e>n[1]&&e<n[3]?4.02:Math.hypot(t-50,e-166)<4.35?4.52:0};function us(i,t,e,n,s,r,a){let o=Sn[i.t],l=t.wb[0]-t.wb[1],c=Mn(i.h),h=qn(i.h),u=i.vx*c+i.vz*h,f=i.vx*h-i.vz*c,p=i.air;if(i.st+=(e.s*(.62/(1+Math.abs(u)*.055))-i.st)*(1-Math.exp(-n*7)),i.brk=0,!p){let m=i.fuel>0?e.t:0;m>0?u<-.5?(u=Math.min(0,u+16*n),i.brk=1):u+=m*o.a*Math.max(0,1-u/o.vm)*n:m<0?u>.5?(u=Math.max(0,u+m*17*n),i.brk=1):u+=m*o.a*.6*Math.max(0,1+u/9)*n:u*=Math.exp(-n*.28),i.fuel||(u*=Math.exp(-n*.5)),e.b&&(u*=Math.exp(-n*1.1),i.brk=1),u-=u*Math.abs(u)*9e-4*n*10,u-=9.8*Mn(-i.p)*n*.85,Math.abs(u)<.12&&!m&&(u=0);let _=u*Math.tan(i.st)/l;i.h=Gs(i.h+_*n);let w=c*u+h*f,M=h*u-c*f;c=Mn(i.h),h=qn(i.h),u=w*c+M*h,f=w*h-M*c;let E=e.b?1.6:o.g,T=f;f*=Math.exp(-n*E),u+=Math.sign(u)*(Math.abs(T)-Math.abs(f))*.35,i.skid=Math.abs(f)>2.6?Math.min(1,Math.abs(f)/7):0}i.vx=c*u+h*f,i.vz=h*u-c*f,i.x+=i.vx*n,i.z+=i.vz*n,i.v=u,i.imp=0;let g=t.W*.5,v=t.L/2-g,d=(m,_,w)=>{let M=m[0],E=m[1];i.x+=M,i.z+=E;let T=Math.hypot(M,E);if(T<1e-4)return;let x=M/T,b=E/T,P=i.vx*x+i.vz*b;P<0&&(i.imp=Math.max(i.imp,-P),i.vx-=x*P*1.25,i.vz-=b*P*1.25,i.vx*=.985,i.vz*=.985),i.h=Gs(i.h+at((x*h-b*c)*Math.sign(w)*Math.min(.06,T*.5)*(w?1:0),-.05,.05))};for(let m of[v,0,-v]){let _={x:i.x+c*m,z:i.z+h*m},w=_.x,M=_.z;s.push(_,g,i.y,1.2,.42,a)&&d([_.x-w,_.z-M],0,m)}if(r)for(let m of r){if(m===i||Math.abs(m.y-i.y)>2||m.t==="boat")continue;let _=i.x-m.x,w=i.z-m.z;if(_*_+w*w>50)continue;let M=m.I||t,E=M.W*.5,T=Math.max(0,M.L/2-E),x=Mn(m.h),b=qn(m.h);for(let P of[v,0,-v])for(let R of[T,0,-T]){let N=i.x+c*P-m.x-x*R,F=i.z+h*P-m.z-b*R,I=Math.hypot(N,F),z=g+E;if(I<z&&I>.01){let V=z-I,q=(i.vx-(m.vx||0))*N/I+(i.vz-(m.vz||0))*F/I;d([N/I*V,F/I*V],0,P),q<-1&&(i.bump=m,i.bumpV=-q,m.drv||(m.vx=(m.vx||0)-N/I*-q*.35,m.vz=(m.vz||0)-F/I*-q*.35,m.free=1))}}}$d(i,t,n,s),i.w+=u*n/t.wr,e.t&&i.fuel>0&&(i.fuel=Math.max(0,i.fuel-n*Math.abs(u)*22e-6))}function $d(i,t,e,n){let s=Mn(i.h),r=qn(i.h),a=(_,w)=>n.floor(i.x+s*_+r*w,i.z+r*_-s*w,i.y+.15,.5),o=t.wb?t.wb[0]:2,l=t.wb?t.wb[1]:-1.2,c=t.wx||.8,h=a(o,c),u=a(o,-c),f=a(l,c),p=a(l,-c),g=(h+u+f+p)/4,v=Math.atan2((f+p-h-u)/2,o-l),d=Math.atan2((h+f-u-p)/2,c*2);if(i.y>g+.12&&!i.air&&(i.air=i.y>g+.3),i.air||i.vy>0)i.vy-=9.8*e,i.y+=i.vy*e,i.y<=g&&(i.y=g,i.vy<-6&&(i.imp=Math.max(i.imp,-i.vy*.6)),i.vy=0,i.air=!1);else{let _=i.y+(g-i.y)*(1-Math.exp(-e*16));i.y=_,i.vy=0}let m=1-Math.exp(-e*10);i.p+=(at(v,-.6,.6)-i.p)*m,i.r+=(at(d,-.5,.5)-i.r)*m}function jd(i,t,e,n){if(!i.free)return;if(Math.hypot(i.vx,i.vz)<.1){i.free=0,i.vx=i.vz=0,i.v=0;return}let r=Math.exp(-e*2.4);i.vx*=r,i.vz*=r,i.x+=i.vx*e,i.z+=i.vz*e;let a={x:i.x,z:i.z};t.wb&&n.push(a,t.W*.5,i.y,1.2,.42)&&(i.x=a.x,i.z=a.z),t.wb&&$d(i,t,e,n)}function Kd(i,t,e,n,s,r){i.thr===void 0&&(i.thr=0),i.thr=at(i.thr+e.t*n*.55,0,1);let a=Math.max(s.floor(i.x,i.z,i.y+.3,.6),-.3),o=i.y<=a+.06,l=i.thr*13,c=i.v*i.v*.0034+.02*i.v+(o?.25*i.v*(e.t<0&&i.thr<.02?1.6:.12):0);if(i.v=Math.max(0,i.v+(l-c-(o?0:9.8*Mn(i.p)*.55))*n),i.imp=0,o){i.gnd=!0,i.y=a,i.r+=(0-i.r)*(1-Math.exp(-n*6));let f=i.v>19&&e.u>.15;i.h=Gs(i.h+e.s*n*at(i.v*.12,0,.9)*(1-at(i.v/34,0,.75))),f?(i.p=Math.min(.24,i.p+e.u*n*.55),i.p>.06&&(i.y+=.08)):i.p+=(0-i.p)*(1-Math.exp(-n*4)),i.y>a+.07&&(i.gnd=!1);let p={x:i.x,z:i.z};s.push(p,2.2,i.y,2,.6,r)&&(i.imp=i.v,i.x=p.x,i.z=p.z,i.v*=.3)}else{i.gnd=!1;let f=at((i.v-9)/14,.15,1),p=e.s*-.95;i.r+=(p-i.r)*(1-Math.exp(-n*2.3*f));let g=e.u*.62-(i.v<15?(15-i.v)*.07:0);i.p+=(at(g,-.75,.75)-i.p)*(1-Math.exp(-n*1.5*f)),i.h=Gs(i.h-Math.tan(i.r)*9.8/Math.max(14,i.v)*n*1.25);let v={x:i.x,z:i.z};s.push(v,1.9,i.y,2,.2,r)&&(i.imp=i.v),Math.max(Math.abs(i.x),Math.abs(i.z))>950&&(i.h=Gs(i.h+Gs(Math.atan2(-i.x,-i.z)-i.h)*n*.9)),i.y>420&&(i.p=Math.min(i.p,0))}let h=qn(i.p),u=Mn(i.p)*i.v-(o?0:Math.max(0,16-i.v)*.35);if(i.x+=Mn(i.h)*h*i.v*n,i.z+=qn(i.h)*h*i.v*n,!o){i.y+=u*n;let f=Math.max(s.floor(i.x,i.z,i.y+.8,.6),-.2);i.y<f&&(f<-.1?i.imp=99:(u<-5.5||Math.abs(i.r)>.55||i.p<-.35)&&(i.imp=Math.max(20,i.v)),i.y=f,i.landed=-u)}i.vx=Mn(i.h)*i.v,i.vz=qn(i.h)*i.v,i.pa=(i.pa||0)+n*(i.thr*38+i.v*.5+(i.drv?6:0))}function Qd(i,t,e,n,s){let r=Sn.boat,a=Mn(i.h),o=qn(i.h),l=i.vx*a+i.vz*o,c=i.vx*o-i.vz*a;l+=(t.t>0?t.t*6.2*Math.max(0,1-l/r.vm):t.t*3.2)*e,l*=Math.exp(-e*.32),c*=Math.exp(-e*1.5),i.st+=(t.s-i.st)*(1-Math.exp(-e*4)),i.h=Gs(i.h+i.st*e*at(l*.12,-.35,.85)),a=Mn(i.h),o=qn(i.h),i.vx=a*l+o*c,i.vz=o*l-a*c;let h=i.x+i.vx*e,u=i.z+i.vz*e;i.imp=0,n.ground(h+a*2.4*Math.sign(l||1),u+o*2.4*Math.sign(l||1))>-.75?(i.imp=Math.abs(l),i.vx*=-.3,i.vz*=-.3):(i.x=h,i.z=u);let f={x:i.x,z:i.z};if(n.push(f,1.25,-.3,1.6,.1)){i.x=f.x,i.z=f.z;let p=i.vx*f.nx+i.vz*f.nz;p<0&&(i.vx-=f.nx*p*1.3,i.vz-=f.nz*p*1.3)}i.v=l,su(i,e,s)}function su(i,t,e){let n=Mn(i.h),s=qn(i.h),r=at(-0,0,1),a=va(i.x+n*2,i.z+s*2,e),o=va(i.x-n*2,i.z-s*2,e),l=(a+o)/2,c=1-Math.exp(-t*5);i.y+=(l*.8-.02-i.y)*c,i.p+=(Math.atan2(o-a,4)*-1+at(i.v,0,20)*.009-i.p)*c,i.r+=(at(i.st*i.v*-.012,-.3,.3)+Mn(e*1.1+i.x)*.02-i.r)*c}var Ma=Math.sin,Sa=Math.cos,Ws=i=>Math.atan2(Ma(i),Sa(i)),ba=[-200,-100,0,100,200],wa=[-160,-60,40,140,220],tp=2.9;var ec=(i,t)=>{let e=i%22;return t==="z"?e<9?2:e<11?1:0:e>=11&&e<20?2:e>=20?1:0},ci=[[0,1],[1,0],[0,-1],[-1,0]],ru=i=>Math.atan2(ci[i][0],ci[i][1]),au=(i,t)=>i>=0&&t>=0&&i<5&&t<5,Xn=(i,t)=>[ba[i],wa[t]],Ql=(i,t,e,n)=>{let[s,r]=ci[e],a=ba[i]-s*n,o=wa[t]-r*n;return[a-r*tp,o+s*tp]},Ta=(i,t)=>{let e=(o,l)=>o*5+l,n=[i],s={[e(...i)]:null};for(;n.length;){let o=n.shift();if(o[0]===t[0]&&o[1]===t[1])break;for(let[l,c]of ci){let h=[o[0]+l,o[1]+c];au(...h)&&s[e(...h)]===void 0&&(s[e(...h)]=o,n.push(h))}}let r=[],a=t;for(;a;)r.unshift(a),a=s[e(...a)];return r},Yi=(i,t)=>{let e=[0,0],n=1e9;for(let s=0;s<5;s++)for(let r=0;r<5;r++){let a=Math.abs(ba[s]-i)+Math.abs(wa[r]-t);a<n&&(n=a,e=[s,r])}return e},tc=class{constructor(t,e){this.W=t,this.info=e,this.cars=[],this.peds=[],this.cops=[],this.R=12345,this.ev=[]}rnd(){return this.R=this.R*16807%2147483647,this.R/2147483647}fill(t,e,n){let s=["sedan","hatch","suv","van","pickup","hatch","sedan"];for(let r=0;r<t;r++){let a=s[r%7],o=r%5===4,l=Ln("t"+r,o?"sedan":a,o?"#f2c21a":Xi[[1,6,3,2,0,1,6,5,3,7,1,9][r%12]],0,4,0,0,{npc:1,taxi:o,I:this.info[o?"sedan":a],wh:r%3,who:"n"+r%8});this.cars.push(l),this.place(l,n)}for(let r=0;r<e;r++){let a={id:r,tag:"n"+r%8,tint:[.3+this.rnd()*.7,.3+this.rnd()*.6,.3+this.rnd()*.7,r>7?.85:0],sp:0,x:0,y:4.15,z:0,h:0,want:1.05+this.rnd()*.5,st:0,t:0};this.peds.push(a),this.placeP(a,n)}}place(t,e){for(let n=0;n<24;n++){let s=this.rnd()*5|0,r=this.rnd()*5|0,a=this.rnd()*4|0,o=s-ci[a][0],l=r-ci[a][1];if(!au(o,l))continue;let c=25+this.rnd()*45,[h,u]=Ql(s,r,a,c),f=Math.min(...e.map(p=>Math.hypot(p.x-h,p.z-u)));if(!(f<70&&n<20||f>230||this.cars.some(p=>p!==t&&Math.hypot(p.x-h,p.z-u)<14))){Object.assign(t,{x:h,z:u,y:4,h:ru(a),v:7,vx:Ma(ru(a))*7,vz:Sa(ru(a))*7,to:[s,r],d:a,nd:-1,cur:null,stuck:0,free:0});return}}}next(t){let[e,n]=t.to,s=[];for(let r=0;r<4;r++)(r+2)%4!==t.d&&au(e+ci[r][0],n+ci[r][1])&&s.push(r,...r===t.d?[r]:[]);t.nd=s[this.rnd()*s.length|0]}blocked(t,e,n,s){let r=Ma(t.h),a=Sa(t.h),o=99,l=(c,h,u)=>{let f=c-t.x,p=h-t.z,g=f*r+p*a,v=Math.abs(f*a-p*r);g>0&&g<s+u&&v<1.35+u&&(o=Math.min(o,g-u))};for(let c of this.cars)c!==t&&l(c.x,c.z,1.7);for(let c of this.cops)c!==t&&l(c.x,c.z,1.7);for(let c of n)c.t!=="boat"&&Math.abs(c.y-t.y)<3&&l(c.x,c.z,1.7);for(let c of e)c.mode==="foot"&&l(c.x,c.z,.6);for(let c of this.peds)c.st!==9&&l(c.x,c.z,.4);return o}stepCarN(t,e,n,s,r){if(t.crash>0){t.crash-=e;let v=Math.exp(-e*3);t.vx*=v,t.vz*=v,t.x+=t.vx*e,t.z+=t.vz*e,t.v=0;return}let[a,o]=t.to;t.nd<0&&this.next(t);let l,c,h=9.2,[u,f]=ci[t.d];if(!t.cur){let[v,d]=Ql(a,o,t.d,9),m=(v-t.x)*u+(d-t.z)*f,_=5;l=u?t.x+u*_:v,c=f?t.z+f*_:d;let w=ec(n,f?"z":"x"),M=(a===0||a===4||o===0||o===4)&&0;if(w<2&&m<24&&m>-1&&!M){let E=Math.max(0,m-.5);(w===0||m>6)&&(h=Math.min(h,Math.sqrt(2*3.2*E)))}if(m<.6&&(w===2||m<-.6)){let[E,T]=Ql(a,o,t.d,9),x=t.nd,[b,P]=Ql(a,o,x,-9);t.cur={a:[t.x,t.z],b:[b,P],c:x===t.d?[(E+b)/2,(T+P)/2]:f?[E,P]:[b,T],t:0,l:Math.hypot(b-E,P-T)*1.08}}}if(t.cur){let v=t.cur;h=t.nd===t.d?9.2:5.2,v.t+=Math.max(.5,t.v)*e/v.l;let d=Math.min(1,v.t+.32),m=1-d;l=m*m*v.a[0]+2*m*d*v.c[0]+d*d*v.b[0],c=m*m*v.a[1]+2*m*d*v.c[1]+d*d*v.b[1],v.t>=.9&&(t.d=t.nd,t.to=[a+ci[t.d][0],o+ci[t.d][1]],t.cur=null,t.nd=-1)}let p=this.blocked(t,s,r,5+t.v*1.3);p<90&&(h=Math.min(h,Math.max(0,(p-3.6)*1.1))),t.brk=h<t.v-.5?1:0,t.v+=at(h-t.v,-9*e,3.4*e),t.v<.3&&h<.3?t.stuck+=e:t.stuck=0,p<5&&t.stuck>2.5&&t.stuck<2.5+e*1.5&&this.ev.push(["horn",t.x,t.z]);let g=Ws(Math.atan2(l-t.x,c-t.z)-t.h);t.st=at(g,-.6,.6),t.h=Ws(t.h+at(g,-1.6*e,1.6*e)*Math.min(1,t.v*.5)),t.vx=Ma(t.h)*t.v,t.vz=Sa(t.h)*t.v,t.x+=t.vx*e,t.z+=t.vz*e,t.w+=t.v*e/t.I.wr,t.y=4}placeP(t,e){let n=e[this.rnd()*e.length|0];for(let s=0;s<20;s++){let r=at(Math.floor((n.x+200)/100)+(this.rnd()*3|0)-1,0,3),a=this.rnd()*5|0,o=a===4,l=ba[r]+8.1,c=ba[r+1]-8.1,h=o?229:wa[a]+8.1,u=o?231.6:wa[a+1]-8.1;t.box=[l,h,c,u],t.dir=this.rnd()<.5?1:-1,t.u=this.rnd()*4,this.pt(t),t.x=t.tx,t.z=t.tz;let f=Math.min(...e.map(p=>Math.hypot(p.x-t.x,p.z-t.z)));if(f>26&&f<130||s===19){t.st=0,t.y=4.15,t.off=(this.rnd()-.5)*1.2;return}}}pt(t){let[e,n,s,r]=t.box,a=(t.u%4+4)%4,o=a|0,l=a-o;[t.tx,t.tz]=o===0?[e+(s-e)*l,n]:o===1?[s,n+(r-n)*l]:o===2?[s-(s-e)*l,r]:[e,r-(r-n)*l]}stepPed(t,e,n,s,r){if(t.t+=e,t.st===9){t.v3=t.v3||[0,0];let o=Math.exp(-e*3);t.x+=t.v3[0]*e,t.z+=t.v3[1]*e,t.v3[0]*=o,t.v3[1]*=o,t.sp=0,t.t>4.2&&(t.st=1,t.t=0);return}let a=0;for(let o of s){let l=Math.hypot(o.vx,o.vz);if(l<3||Math.abs(o.y-t.y)>2.5)continue;let c=t.x-o.x,h=t.z-o.z,u=Math.hypot(c,h);if(u<1.9){t.st=9,t.t=0,t.v3=[o.vx*.7,o.vz*.7],t.h=Math.atan2(-o.vx,-o.vz),this.ev.push(["hit",t.x,t.z,o.id,o.drv,l]);return}let f=(c*o.vx+h*o.vz)/l;if(f>0&&f<9&&u<10&&Math.abs(c*o.vz-h*o.vx)/l<2.4){a=1;let p=Math.sign(c*o.vz-h*o.vx)||1;t.h=Math.atan2(o.vz*p,-o.vx*p),t.st=2,t.t=0}}if(t.st===2)t.sp+=(4.4-t.sp)*Math.min(1,e*6),t.t>1.1&&(t.st=0);else if(t.st===1)t.sp*=Math.exp(-e*6),t.t>2.4&&(t.st=0);else{let o=null;for(let p of n)p.mode==="foot"&&Math.hypot(p.x-t.x,p.z-t.z)<1.15&&(o=p);let l=(t.box[2]-t.box[0]+t.box[3]-t.box[1])/2;t.u+=t.dir*t.want*e/l*(Math.hypot(t.tx-t.x,t.tz-t.z)<3?1:0),this.pt(t);let c=t.tx-t.x+(t.off||0)*.5,h=t.tz-t.z+(t.off||0)*.5,u=Math.atan2(c,h);o&&(u+=1),t.h=Ws(t.h+at(Ws(u-t.h),-4*e,4*e));let f=Math.hypot(c,h);t.sp+=((f<.3?0:t.want)-t.sp)*Math.min(1,e*4)}if(t.x+=Ma(t.h)*t.sp*e,t.z+=Sa(t.h)*t.sp*e,t.st!==0||t.t%.5<e){let o={x:t.x,z:t.z};this.W.push(o,.3,t.y,1.7,.5)&&(t.x=o.x,t.z=o.z)}t.y=this.W.floor(t.x,t.z,t.y+.3,.5)}stepCop(t,e,n,s,r){let a=t.I,o=s.x-t.x,l=s.z-t.z,c=Math.hypot(o,l),h=s.x,u=s.z;if(t.pt=(t.pt||0)-e,c>45||!this.clear(t,s)){if((t.pt<=0||!t.path)&&(t.path=Ta(Yi(t.x,t.z),Yi(s.x,s.z)),t.pt=1.6,t.path.length>1)){let[d,m]=[Xn(...t.path[0]),Xn(...t.path[1])];(m[0]-d[0])*(t.x-d[0])+(m[1]-d[1])*(t.z-d[1])>0&&t.path.shift()}let v=t.path[0]&&Xn(...t.path[0]);v&&(Math.hypot(v[0]-t.x,v[1]-t.z)<11&&t.path.shift(),h=v[0],u=v[1])}let f=Ws(Math.atan2(h-t.x,u-t.z)-t.h),p=1,g=c<9?Math.max(0,(c-5.5)*1.6):Math.abs(f)>.5?8:27;t.v>g&&(p=t.v>g+3?-1:0),t.rv=t.rv||0,t.rv>0?(t.rv-=e,us(t,a,{t:-1,s:-Math.sign(f),b:0},e,this.W,r)):(us(t,a,{t:p,s:at(f*1.7,-1,1),b:0},e,this.W,r),Math.abs(t.v)<.7&&c>9?(t.sk=(t.sk||0)+e,t.sk>1.1&&(t.sk=0,t.rv=1.1)):t.sk=0)}clear(t,e){return this.W.ray(t.x,t.y+1.3,t.z,e.x,e.y+1.2,e.z,.1)>=.97}step(t,e,n,s,r){this.ev.length=0;for(let a of this.cars){this.stepCarN(a,t,e,n,s),(Math.min(...n.map(l=>Math.hypot(l.x-a.x,l.z-a.z)))>260||a.stuck>25)&&this.place(a,n);for(let l of s){if(Math.abs(l.y-a.y)>2||l.t==="boat")continue;let c=a.x-l.x,h=a.z-l.z,u=Math.hypot(c,h);if(u<3.1&&!(a.crash>0)){let f=(l.vx-a.vx)*c/u+(l.vz-a.vz)*h/u;f>2.5&&(a.crash=3.5,a.vx=l.vx*.6,a.vz=l.vz*.6,this.ev.push(["bump",a.x,a.z,l.id,l.drv,f]))}}}for(let a of this.peds)this.stepPed(a,t,n,s,e),Math.min(...n.map(l=>Math.hypot(l.x-a.x,l.z-a.z)))>150&&this.placeP(a,n);if(r)for(let a of this.cops)this.stepCop(a,t,e,r,s.concat(this.cops,this.cars))}addCop(t){let e=this.cops.length;for(let n=0;n<40;n++){let s=this.rnd()*5|0,r=this.rnd()*5|0,[a,o]=Xn(s,r),l=Math.hypot(a-t.x,o-t.z);if(!(l<60&&n<30||l>170&&n<36)){this.cops.push(Ln("p"+e,"sedan","#e8ebf0",a+3,4,o+3,Math.atan2(t.x-a,t.z-o),{npc:1,cop:1,I:this.info.sedan,wh:0,siren:1,who:"n4"}));return}}}pack(){let t=n=>Math.round(n*20),e=[this.cars.length,this.peds.length,this.cops.length];for(let n of[...this.cars,...this.cops])e.push(t(n.x),t(n.z),Math.round(n.h*1e3),Math.round(n.v*10),n.brk?1:0,Math.round(n.st*100),t(n.y));for(let n of this.peds)e.push(t(n.x),t(n.z),Math.round(n.h*1e3),Math.round(n.sp*100),n.st,t(n.y));return e}apply(t,e){let n=3,[s,r,a]=t;for(;this.cops.length<a;)this.cops.push(Ln("p"+this.cops.length,"sedan","#e8ebf0",0,4,0,0,{npc:1,cop:1,I:this.info.sedan,wh:0,siren:1,who:"n4"}));this.cops.length=a;let o=[...this.cars.slice(0,s),...this.cops],l=(c,h)=>{let u=c.sn||(c.sn=[]);u.length&&Math.hypot(h[0]-u[u.length-1][0],h[1]-u[u.length-1][1])>14&&(u.length=0),h.push(e),u.push(h),u.length>3&&u.shift()};for(let c of o)l(c,[t[n]/20,t[n+1]/20,t[n+2]/1e3]),c.v=t[n+3]/10,c.brk=t[n+4],c.st=t[n+5]/100,c.y=t[n+6]/20,n+=7;for(let c=0;c<r;c++,n+=6){let h=this.peds[c];h&&(l(h,[t[n]/20,t[n+1]/20,t[n+2]/1e3]),h.sp=t[n+3]/100,t[n+4]!==h.st&&(h.st=t[n+4],h.t=0),h.y=t[n+5]/20)}this.iv=this.iv?this.iv*.9+(e-this.la)*.1:.15,this.la=e}interp(t,e){let n=s=>{let r=s.sn;if(!r||!r.length)return;let a=t-Math.max(.13,this.iv*1.4),o=r[0],l=r[r.length-1];for(let f=0;f<r.length-1;f++)if(r[f+1][3]>=a){o=r[f],l=r[f+1];break}else o=r[f+1];let c=l[3]>o[3]?at((a-o[3])/(l[3]-o[3]),0,1.3):0,h=o[0]+(l[0]-o[0])*c,u=o[1]+(l[1]-o[1])*c;s.vx=(l[0]-o[0])/Math.max(.05,l[3]-o[3]),s.vz=(l[1]-o[1])/Math.max(.05,l[3]-o[3]),s.x=h,s.z=u,s.h=Ws(o[2]+Ws(l[2]-o[2])*c)};for(let s of this.cars)n(s),s.w+=s.v*e/s.I.wr;for(let s of this.cops)n(s),s.w+=s.v*e/s.I.wr;for(let s of this.peds)n(s),s.t+=e}};var re=i=>Math.atan2(Math.sin(i),Math.cos(i)),_t=Math.hypot,tn=Math.sin,en=Math.cos,xe={h:"حمود",l:"لولو"},L_=60,D_={h:[.032,.02,.013],l:[.075,.034,.017]};var ou=()=>new Qt,mb=ou(),gb=ou(),N_=new Ye,U_=new Vn,F_=zt(),z_=zt(1,1,1),Ci=(i,t,e,n,s=0,r=0,a=ou())=>a.compose(F_.set(i,t,e),N_.setFromEuler(U_.set(-s,n,-r,"YXZ")),z_),ep=i=>({k:i,tag:i+"1",x:0,y:5,z:0,h:0,vx:0,vy:0,vz:0,sp:0,mode:"foot",act:null,at:0,up:null,ut:0,veh:null,si:0,wet:0,dip:0,air:0,item:null,lk:0,lkp:0,f:80,w:80,e:90,swp:0,seat:null,wt:0}),nc=class{constructor(t){Object.assign(this,t),this.P={h:ep("h"),l:ep("l")},this.A={};for(let e of"hl")this.A[e]={an:null,tag:null,hair:D_[e],pr:[1,0,0,0],mo:[0,0,0,0],bl:2,p:this.P[e]};this.me="h",this.solo=!0,this.host=!0,this.veh=[],this.off=0,this.t=0,this.pose=null,this.hold=null,this.fx=[],this.T0=Date.now(),this.lift={y0:this.W.W.lift[1],y1:this.W.W.lift[3],y:this.W.W.lift[1],t0:0,dir:0},this.pts=this.W.W.pts,this.wanted=null,this.pk=[],this.dyn=[],this.itemT={},this.camYaw=0,this.town=new tc(this.W,this.models.info),this.sel={},this.act={}}now(){return(Date.now()+this.off)/1e3}hour(){return((this.S.off||0)+this.now()/L_)%24}get p(){return this.P[this.me]}get q(){return this.P[this.me==="h"?"l":"h"]}spawn(){let t=this.W.W,e=this.veh;e.length=0;let n=(r,a,o,l,c,h,u,f)=>{let p=Ln(r,a,o,l,c,h,u,{I:this.models.info[a],wh:(r.charCodeAt(1)||0)%3,...f});return e.push(p),p},s=["sedan","hatch","suv","pickup","sedan","van","hatch","sport"];t.park.forEach((r,a)=>{if(a%3!==1)return;let o=a*7%8;n("k"+a,s[o],Xi[[1,6,3,2,1,0,6,5,3,1,9,4][(a*7>>1)%12]],r[0],r[1],r[2],r[3],{own:"x"})}),t.planes.forEach((r,a)=>n("a"+a,"plane",["#e8e8ec","#e86a90","#2a7ab0"][a],r[0],r[1],r[2],r[3])),t.moor.slice(0,4).forEach((r,a)=>n("b"+a,"boat",["#f2f2f0","#1c2f4a","#b01820","#f0a010"][a],r[0],0,r[2],r[3])),this.owned()}owned(){let t=this.W.W.home;(this.S.cars||[]).forEach((e,n)=>{let s="o"+e.id;if(this.veh.some(o=>o.id===s))return;let r=t[n]||[t[1][0]+(n-1)*3.4,t[1][1],t[1][2],t[1][3]],a=Ln(s,e.t,e.c,e.x||r[0],e.y||r[1],e.z||r[2],e.h!==void 0?e.h:r[3],{I:this.models.info[e.t],own:"us",wh:e.id%3});this.veh.push(a)})}getV(t){return this.veh.find(e=>e.id===t)}wear(t){let e=this.S.wear[t.k];t.tag!==e&&(t.tag=e)}busy(t,e,n,s,r){t.mode="busy",t.act=e,t.at=0,t.bd=n,t.item=s||null,t.cb=r,t.sp=t.vx=t.vz=0}sit(t,e,n){t.mode="sit",t.seat={x:e.p[0],y:e.p[1],z:e.p[2],h:e.h,t:e.t,pair:e.pair,tb:e.tb},t.h=e.h,t.act=n||"chair",t.sp=0,t.at=0,t.x=e.p[0],t.z=e.p[2],t.y=e.p[1]}stand(t){if(t.mode==="sit"||t.mode==="bed"){let e=t.seat||t,n=te(t.h);t.mode==="bed"?(t.x=293.4,t.z=168.6+(t.k==="l"?.6:-.3),t.y=7.5,t.h=1.57):(t.x+=n[0]*.55,t.z+=n[2]*.55)}t.mode="foot",t.act=null,t.seat=null,t.vy=0,t.up=null,t.item=null}speedK(t){return t.f<8||t.w<8||t.e<5?.72:1}stepFoot(t,e,n){let s=Math.min(1,_t(e.x,e.z)),r=Kl(this.W,t.x,t.z),a=this.W.ground(t.x,t.z),o=r-this.W.floor(t.x,t.z,Math.min(t.y,r),.5,this.dyn),l=s<.12?0:(e.r?6.1:s<.62?1.45:3.3)*this.speedK(t);if(o>.35&&t.y<r-.3&&(l*=.62),s>.12){let _=Math.atan2(e.x,e.z);t.h=re(t.h+at(re(_-t.h),-9*n,9*n))}let c=1-Math.exp(-n*(t.fly?1.2:9));t.sp+=(l-t.sp)*c;let h=tn(t.h)*t.sp,u=en(t.h)*t.sp;t.vx+=(h-t.vx)*c,t.vz+=(u-t.vz)*c;let f={x:t.x+t.vx*n,z:t.z+t.vz*n},p=t.fly?.25:.5,g=this.W.push(f,.27,t.y,1.7,p,this.dyn);this.pushV(t,f);let v=(f.x-t.x)/Math.max(n,.001),d=(f.z-t.z)/Math.max(n,.001);t.x=f.x,t.z=f.z,g&&(t.sp=Math.min(t.sp,Math.max(0,_t(v,d))+.4));let m=this.W.floor(t.x,t.z,t.y,p,this.dyn);if(t.fly){if(t.vy-=11.5*n,t.y+=t.vy*n,t.vy<=0&&t.y<=m){t.y=m;let _=-t.vy;t.fly=!1,t.vy=0,_>15?this.hurt(t):_>7.5&&this.busy(t,"getup",1.6),this.snd("step",.5,t)}}else t.y-m>.55?(t.fly=!0,t.vy=0,t.jt=9):t.y+=(m-t.y)*(1-Math.exp(-n*18));r-m>1.2&&t.y<r-1.12&&(t.mode="swim",t.fly=!1,t.dip=Math.max(0,r-t.y-1.1),t.wl=r,t.act=null,this.splash(t.x,r,t.z,Math.abs(t.vy)>3?2:1),t.vy=0),t.wet=Math.max(0,t.wet-n/60),o>.15&&t.y<r-.1&&(t.wet=Math.max(t.wet,.5),t.sp>1&&Math.random()<n*5&&this.splash(t.x,r,t.z,.35)),t.stp=(t.stp||0)+t.sp*n,t.stp>(t.sp>2.5?1.25:.72)&&!t.fly&&(t.stp=0,this.snd("step",t.sp>2.5?.28:.16,t))}pushV(t,e){for(let n of[...this.veh,...this.town.cars,...this.town.cops]){let s=e.x-n.x,r=e.z-n.z;if(s*s+r*r>30||Math.abs(n.y-t.y)>1.8)continue;let a=n.I,o=tn(n.h),l=en(n.h),c=s*l-r*o,h=s*o+r*l,u=(n.t==="plane"?1.1:a.W)/2+.24,f=a.L/2+.2;if(Math.abs(c)<u&&Math.abs(h)<f){let p=u-Math.abs(c),g=f-Math.abs(h);if(p<g){let v=p*Math.sign(c||1);e.x+=v*l,e.z-=v*o}else{let v=g*Math.sign(h||1);e.x+=v*o,e.z+=v*l}}}}jump(t){t.mode==="foot"&&!t.fly&&(t.vy=4.6,t.fly=!0,t.jt=0,this.snd("step",.3,t))}hurt(t){this.busy(t,"getup",2.2),this.toast(t.k===this.me?"وقعة قوية! أخذوك عالإسعاف ورجعت، دفعت 60":"الإسعاف أخذ "+xe[t.k]),t.k===this.me&&this.op("money",-60),t.e=Math.min(t.e,40)}stepSwim(t,e,n){let s=Math.min(1,_t(e.x,e.z)),r=this.now(),a=Kl(this.W,t.x,t.z),o=this.W.ground(t.x,t.z),l=s<.12?0:e.r?2.5:1.55;s>.12&&(t.h=re(t.h+at(re(Math.atan2(e.x,e.z)-t.h),-3.4*n,3.4*n))),t.sp+=(l-t.sp)*(1-Math.exp(-n*3));let c={x:t.x+tn(t.h)*t.sp*n,z:t.z+en(t.h)*t.sp*n};this.W.push(c,.32,a-.6-t.dip,1,.3,this.dyn),Math.max(Math.abs(c.x),Math.abs(c.z))<505&&(t.x=c.x,t.z=c.z),t.vx=tn(t.h)*t.sp,t.vz=en(t.h)*t.sp;let h=Math.max(0,a-o-.55);e.d?t.dip=Math.min(h,t.dip+1.5*n):t.dip=Math.max(0,t.dip-1.15*n),t.dip=Math.min(t.dip,h),t.air=t.dip>.45?t.air+n:Math.max(0,t.air-n*4),t.air>24&&(t.dip=Math.max(0,t.dip-4*n),t.nd=1),t.wl=a,t.wet=1;let u=a===0?va(t.x,t.z,Tt.uTime.value)*at(-o/2,0,1):0;t.y=a+u-t.dip,t.sp>.5&&t.dip<.3&&Math.random()<n*7&&this.splash(t.x+tn(t.h)*.6+(Math.random()-.5)*.8,a+u,t.z+en(t.h)*.6+(Math.random()-.5)*.8,.3),t.dip>.5&&Math.random()<n*5&&this.fx.push({t:"b",x:t.x+tn(t.h)*.7,y:t.y,z:t.z+en(t.h)*.7,vx:0,vy:.9,vz:0,l:1.2,s:.035});let f=this.W.floor(t.x,t.z,a+.1,.5,this.dyn);a-f<1.05&&(t.mode="foot",t.y=f,t.vy=0,t.dip=0)}splash(t,e,n,s){let r=Math.round(5+s*12);for(let a=0;a<r;a++){let o=Math.random()*6.28,l=Math.random()*s;this.fx.push({t:"w",x:t+en(o)*.2,y:e,z:n+tn(o)*.2,vx:en(o)*l*1.3,vy:1+Math.random()*2.4*s,vz:tn(o)*l*1.3,l:.7,s:.03+.05*s*Math.random()})}s>.5&&this.snd("splash",Math.min(1,s*.4),{x:t,y:e,z:n}),this.fx.length>260&&this.fx.splice(0,this.fx.length-260)}stepAir(t,e,n){let s=te(t.h);if(t.mode==="dive"){t.h=re(t.h-e.ls*n*1.4);let l=9+at(e.lu,-1,1)*9;t.vy=Math.max(t.vy-9.8*n,-34-at(e.lu,0,1)*9),t.sp+=(l-t.sp)*(1-Math.exp(-n*1.4))}else{t.tw=(t.tw||0)+(e.ls*-1-(t.tw||0))*(1-Math.exp(-n*2.4)),t.h=re(t.h+t.tw*n*.95);let l=e.lu<-.5?1:0;t.vy+=((l?-2.1:-4.3-at(e.lu,0,1)*2.4-Math.abs(t.tw)*1.2)-t.vy)*(1-Math.exp(-n*2.2)),t.sp+=((l?4:7.6+at(e.lu,0,1)*4)-t.sp)*(1-Math.exp(-n*1.6)),t.op=Math.min(1,(t.op||0)+n*1.6)}t.vx=s[0]*t.sp,t.vz=s[2]*t.sp;let r={x:t.x+t.vx*n,z:t.z+t.vz*n};this.W.push(r,.5,t.y,1.8,.2,this.dyn)&&(t.sp*=.4),t.x=r.x,t.z=r.z,t.y+=t.vy*n;let a=this.W.floor(t.x,t.z,t.y+1,.8,this.dyn),o=Kl(this.W,t.x,t.z);if(a<o-1.2&&t.y<o-.5){t.mode="swim",t.dip=t.mode==="dive"?2:.6,t.wl=o,this.splash(t.x,o,t.z,2.4),t.act=null,t.vy=0,t.sp=1,this.land(t,"water");return}if(t.y<=a){t.y=a;let l=-t.vy,c=t.mode;t.mode="foot",t.vy=0,t.fly=!1,t.act=null,c==="dive"?this.hurt(t):(t.sp=2,l>5.6&&this.busy(t,"getup",1.7),this.land(t,"ground"))}}land(t,e){t.k===this.me&&(this.emit("land",{x:t.x,z:t.z,w:e}),t.k===this.me&&this.snd("chute",.4,t))}enter(t,e,n){t.mode="car",t.veh=e.id,t.si=n,t.act=null,t.sp=0,t.fly=!1,n===0?(e.drv=t.k,e.free=0):e.pas[n]=t.k,this.snd("door",.5,e)}exit(t){let e=this.getV(t.veh);if(!e){t.mode="foot",t.veh=null;return}t.si===0?(e.drv=null,e.thr=0,e.free=1):e.pas[t.si]=null;let n=this.models.info[e.t].seats[t.si]||[.4,0,0],s=Math.sign(n[0]);if(t.veh=null,e.t==="plane"&&!e.gnd&&e.y-this.W.floor(e.x,e.z,e.y,1)>12){let a=hs(e,[s*2.2,.2,-.5]);Object.assign(t,{x:a[0],y:a[1]-.5,z:a[2],h:e.h,vy:-2,sp:e.v*.5,mode:"dive",act:null,op:0}),this.emit("jump",{});return}if(e.t==="boat"){let a=null;for(let l of[1.6,2.4,3.2])for(let c=0;c<12;c++){let h=e.x+tn(c/12*6.283)*l,u=e.z+en(c/12*6.283)*l,f=this.W.floor(h,u,2.2,.2);f>.5&&!a&&(a=[h,f,u])}if(a){Object.assign(t,{x:a[0],y:a[1],z:a[2],mode:"foot",vy:0});return}let o=hs(e,[s*1.9,0,0]);Object.assign(t,{x:o[0],y:0,z:o[2],mode:"swim",dip:0,wl:0}),this.splash(o[0],0,o[2],1.6);return}let r=e.t==="plane"?1.5:this.models.info[e.t].W/2+.5;for(let[a,o]of[[s*r,n[2]],[-s*r,n[2]],[0,-this.models.info[e.t].L/2-.7],[s*(r+1),n[2]]]){let l=hs(e,[a,.2,o]),c={x:l[0],z:l[2]},h=this.W.floor(l[0],l[2],e.y+.4,.5,this.dyn);if(!this.W.push(c,.28,e.y+.1,1.6,.5)&&Math.abs(h-e.y)<1.2){Object.assign(t,{x:l[0],y:h,z:l[2]});break}Object.assign(t,{x:c.x,y:e.y+.1,z:c.z})}t.mode="foot",t.h=e.h,t.vy=0,t.sp=0,this.snd("door",.5,e)}drive(t,e,n){let s=this.getV(t.veh);if(!s)return;let r=this.veh.concat(this.town.cars,this.town.cops);if(s.bump=null,s.t==="plane")Kd(s,s.I,{t:e.t,s:e.s,u:e.u},n,this.W,this.dyn),s.imp>9&&this.crash(t,s);else if(s.t==="boat"){if(Qd(s,{t:e.t,s:e.s},n,this.W,Tt.uTime.value),Math.abs(s.v)>4&&Math.random()<n*24){let a=hs(s,[(Math.random()-.5)*1.8,0,-2.6]);this.fx.push({t:"w",x:a[0],y:.05,z:a[2],vx:(Math.random()-.5)*2,vy:1.4+Math.random()*1.6,vz:(Math.random()-.5)*2,l:.7,s:.09})}}else{if(us(s,s.I,e,n,this.W,r,this.dyn),this.W.ground(s.x,s.z)<-.55&&s.y<.1){this.toast("السيارة غرقت! الونش سحبها، 80"),this.op("money",-80);let a=Xn(...Yi(s.x,s.z));Object.assign(s,{x:a[0]+3,z:a[1]+14,y:4.1,vx:0,vz:0,v:0,p:0,r:0})}s.imp>2.2&&(this.snd("crash",at(s.imp/16,.15,1),s),this.shake=Math.max(this.shake||0,at(s.imp/14,.1,.8)),s.bump&&s.bump.cop&&s.imp>3&&this.crime(1,"خبطت سيارة شرطة")),s.skid>.3&&this.snd("skid",s.skid*.5,s,1),!s.fuel&&!s.nf&&(s.nf=1,this.toast("خلص البنزين. اطلب تعبئة من التلفون أو كمّل مشي")),s.fuel&&(s.nf=0)}s.imp>1&&(s.imp=0)}crash(t,e){if(e.dead)return;e.dead=1,this.snd("crash",1,e),this.shake=1;for(let r=0;r<40;r++)this.fx.push({t:"s",x:e.x,y:e.y+1,z:e.z,vx:(Math.random()-.5)*8,vy:Math.random()*5,vz:(Math.random()-.5)*8,l:1.8,s:.8});let n=+e.id[1],s=this.W.W.planes[n];this.fade(()=>{for(let r of"hl"){let a=this.P[r];a.veh===e.id&&(r===this.me||this.bot(r))&&(this.out(a),Object.assign(a,{x:-14+(r==="l"?1:0),y:5.05,z:-277,h:0,mode:"foot",veh:null,vy:0}),this.busy(a,"getup",1.8))}Object.assign(e,{x:s[0],y:s[1],z:s[2],h:s[3],v:0,vx:0,vz:0,p:0,r:0,thr:0,dead:0,drv:null,pas:[null,null,null,null],gnd:!0}),this.sendV(e)}),this.toast("تحطمت الطيارة، الحمد لله عالسلامة. دفعت 150"),this.op("money",-150)}out(t){let e=t.veh&&this.getV(t.veh);if(e){e.drv===t.k&&(e.drv=null);for(let n=0;n<4;n++)e.pas[n]===t.k&&(e.pas[n]=null)}t.veh=null}tp(t,e,n,s,r=0){this.out(t),Object.assign(t,{x:e,y:n===null?this.W.floor(e,s,200,1):n,z:s,h:r,mode:"foot",act:null,seat:null,vy:0,sp:0,fly:!1,up:null,item:null})}bot(t){return this.solo&&t!==this.me}companion(t){let e=this.q,n=this.p,s=this.now();if(e.f=n.f,e.w=n.w,e.e=n.e,this.pose||e.mode==="pose"||e.mode==="busy"||e.mode==="cell")return;let r={x:0,z:0,r:0,d:0,ls:0,lu:0},a=_t(n.x-e.x,n.z-e.z);if(n.mode==="cell")return e.mode!=="foot"&&this.stand(e),this.stepFoot(e,r,t);if(n.mode==="car"){let h=this.getV(n.veh);if(!h||e.mode==="car"&&e.veh===h.id)return;e.mode==="car"&&this.exit(e),(e.mode==="sit"||e.mode==="bed")&&this.stand(e);let u=h.I.seats.findIndex((p,g)=>g>0&&!h.pas[g]);if(u<0)return;let f=_t(h.x-e.x,h.z-e.z);if(f<3.4&&Math.abs(h.y-e.y)<3){this.enter(e,h,u);return}if(f>26&&Math.abs(h.v)<60||(e.wt+=t)>5){e.wt=0,this.enter(e,h,u);return}return this.go(e,h.x,h.z,1,t)}if(e.wt=0,e.mode==="car"){let h=this.getV(e.veh);if((n.mode==="dive"||n.mode==="chute")&&h&&h.t==="plane"){this.exit(e);return}this.exit(e);return}if(n.mode==="dive"||n.mode==="chute"){if(e.mode!=="dive"&&e.mode!=="chute"){if(n.y-this.W.floor(n.x,n.z,n.y,1)<14)return;Object.assign(e,{x:n.x-tn(n.h)*5+en(n.h)*3,y:n.y+3,z:n.z-en(n.h)*5-tn(n.h)*3,h:n.h,mode:n.mode,sp:n.sp,vy:n.vy,op:0,act:null});return}n.mode==="chute"&&e.mode==="dive"&&(e.mode="chute",e.op=0);let h=n.x+en(n.h)*4.5-tn(n.h)*2,u=n.z-tn(n.h)*4.5-en(n.h)*2,f=re(Math.atan2(h-e.x,u-e.z)-e.h);return e.y+=at(n.y+1.5-e.y,-3,3)*t,this.stepAir(e,{ls:_t(h-e.x,u-e.z)>3?-at(f*1.4,-1,1):-at(re(n.h-e.h)*1.2,-1,1),lu:at(_t(h-e.x,u-e.z)*.08-.1,0,1)},t)}if(e.mode==="dive"||e.mode==="chute"){if(a>60){this.tp(e,n.x+1,n.y,n.z);return}let h=re(Math.atan2(n.x-e.x,n.z-e.z)-e.h);return this.stepAir(e,{ls:-at(h,-1,1),lu:0},t)}if(n.mode==="sit"){if(e.mode==="sit")return;let h=this.beside(n.seat);if(h&&a<9){if(_t(h.p[0]-e.x,h.p[2]-e.z)<1.5||(e.wt2=(e.wt2||0)+t)>4){e.wt2=0,this.sit(e,h);return}return this.go(e,h.p[0],h.p[2],0,t,.4)}}else e.mode==="sit"&&this.stand(e);if(n.mode==="bed"){e.mode!=="bed"&&this.bed(e);return}if(e.mode==="bed"&&this.stand(e),n.mode==="wheel"){e.mode!=="wheel"&&(e.mode="wheel",e.cab=n.cab,e.act="chair");return}if(e.mode==="wheel"&&(this.stand(e),e.mode="foot",this.tp(e,n.x+.8,n.y,n.z+.3)),a>55||Math.abs(n.y-e.y)>7&&!n.fly&&n.mode==="foot"){if((e.wt3=(e.wt3||0)+t)>(a>55?0:1.5)){e.wt3=0;let h=te(n.h),u={x:n.x-h[0]*1.6,z:n.z-h[2]*1.6};this.W.push(u,.3,n.y,1.7,.5,this.dyn),this.tp(e,u.x,this.W.floor(u.x,u.z,n.y,.6,this.dyn),u.z,n.h);return}}else e.wt3=0;if(this.hold){e.mode==="foot"?this.slave(e,n,t):e.mode==="swim"&&this.go(e,n.x,n.z,0,t);return}let o=e.k==="l"?1:-1,l=n.x+en(n.h)*1*o-tn(n.h)*.5,c=n.z-tn(n.h)*1*o-en(n.h)*.5;if(this.go(e,l,c,a>5.5?1:0,t,a<2.6&&n.sp<.5?1.6:.35,n),e.mode==="foot"&&e.sp<.3&&n.sp<.3){let h=Math.atan2(n.x-e.x,n.z-e.z);s%14<9&&(e.h=re(e.h+at(re(h-e.h),-2.4*t,2.4*t)))}}go(t,e,n,s,r,a=1,o){let l=e-t.x,c=n-t.z,h=_t(l,c),u=h<a?0:o&&o.sp>.4&&!s?at(o.sp/3.3,.35,1)+(h>1.6?.2:0):h>3?1:.5,f={x:h>.01?l/h*u:0,z:h>.01?c/h*u:0,r:s&&h>6||o&&o.sp>4,d:o&&o.dip>.6?1:0};if(t.sp<.3&&u>.4){if(t.stk=(t.stk||0)+r,t.stk>1.2){this.jump(t),t.stk=0;let p=t.h+(Math.random()-.5)*3;t.dtx=tn(p),t.dtz=en(p),t.dt=.7}}else t.stk=0;t.dt>0&&(t.dt-=r,f.x=t.dtx,f.z=t.dtz),t.mode==="swim"?this.stepSwim(t,f,r):this.stepFoot(t,f,r)}slave(t,e,n){let s=t.k==="l"?1:-1,r=Je(e.h),a=e.x+r[0]*.6*s,o=e.z+r[2]*.6*s,l=1-Math.exp(-n*14),c={x:t.x+(a-t.x)*l,z:t.z+(o-t.z)*l};this.W.push(c,.22,t.y,1.7,.5,this.dyn),t.x=c.x,t.z=c.z,t.h=re(t.h+re(e.h-t.h)*l),t.sp=e.sp;let h=this.W.floor(t.x,t.z,Math.max(t.y,e.y-.2),.55,this.dyn);e.fly?(t.y=e.y,t.fly=!0):(t.fly=!1,t.y+=(h-t.y)*l),_t(a-t.x,o-t.z)>1.3&&this.setHold(null),t.wet=Math.max(t.wet,e.wet-.1)}beside(t){let e=null,n=9;for(let s of this.pts){if(s.t!==t.t&&!(t.t==="seat"&&s.t==="seat"))continue;let r=_t(s.p[0]-t.x,s.p[2]-t.z);r<.1&&Math.abs(s.p[1]-t.y)<.3||r<2.6&&r<n&&Math.abs(s.p[1]-t.y)<.5&&(e=s,n=r)}if(!e&&t.t==="bench"){let s=Je(t.h);return{t:"bench",p:[t.x+s[0]*0,t.y,t.z],h:t.h,off:1}}return e}bed(t){t.mode="bed",t.act="lieside",t.at=0,t.sp=0;let e=this.W.W.bed;t.x=e[0]+(t.k==="l"?.32:0),t.y=7.5,t.z=e[2],t.h=0,t.seat=null}setHold(t){this.hold=t}startPose(t,e,n){let s=iu[t];if(s){this.pose={n:t,o:e,t0:n,D:s,ev:0};for(let r of"hl"){let a=this.P[r];a.mode==="sit"&&this.stand(a),a.mode="pose",a.sp=0,a.fly=!1,a.act=null,a.item=null,a.up=null}this.hold=null}}stepPose(){let t=this.pose;if(!t)return;if(this.now()-t.t0>t.D.dur){let n=t.D.st(t.o,Math.min(t.D.dur,t.n==="dance"?0:t.D.dur));["h","l"].forEach((s,r)=>{let a=this.P[s];t.n==="dance"?(a.x=this.A[s].an?this.A[s].an.J[0]:a.x,a.z=this.A[s].an?this.A[s].an.J[2]:a.z):(a.x=n[r].x,a.z=n[r].z),a.h=n[r].h,a.y=t.o.y,a.mode="foot",a.act=null,a.vy=0}),this.pose=null,this.emit("posed",t.n)}}poseOrigin(t){let e=this.P.h,n=this.P.l,s=Math.atan2(n.x-e.x,n.z-e.z),r=(e.x+n.x)/2,a=(e.z+n.z)/2,o=Math.max(e.y,n.y),l={x:r,z:a};t==="dance"?this.W.push(l,1.4,o,1.8,.5,this.dyn):this.W.push(l,.55,o,1.8,.5,this.dyn);let c=s;return t==="selfie"&&(c=re(this.camYaw+Math.PI)),{x:l.x,y:this.W.floor(l.x,l.z,o,.5,this.dyn),z:l.z,h:c}}stepLift(){let t=this.lift,e=this.now(),n=13;if(t.dir){let l=at((e-t.t0)/n,0,1),c=l*l*(3-2*l);t.y=t.dir>0?Gn(t.y0,t.y1,c):Gn(t.y1,t.y0,c),l>=1&&(t.dir=0,this.snd("ding",.5,{x:50,y:t.y,z:1.3}))}let[s,,r]=this.W.W.lift,a=(l,c,h,u,f,p)=>({x:s+l,z:r+c,hx:h,hz:u,s:0,c:1,y0:t.y+f,y1:t.y+p,t:0});this.dyn=[a(0,0,1.25,1.15,-.3,0),a(-1.25,0,.05,1.15,0,1.1),a(1.25,0,.05,1.15,0,1.1)];let o=t.dir||Math.abs(t.y-t.y0)>.05;o&&this.dyn.push(a(0,1.15,1.25,.05,0,1.1)),(t.dir||Math.abs(t.y-t.y1)>.05)&&this.dyn.push(a(0,-1.15,1.25,.05,0,1.1)),o&&this.dyn.push({x:s,z:r+1.3,hx:1.3,hz:.08,s:0,c:1,y0:t.y0,y1:t.y0+2.4,t:0}),(Math.abs(t.y-t.y1)>.05||t.dir)&&this.dyn.push({x:s,z:r-1.25,hx:1.3,hz:.08,s:0,c:1,y0:t.y1,y1:t.y1+1.1,t:0})}inLift(t){let[e,,n]=this.W.W.lift;return Math.abs(t.x-e)<1.3&&Math.abs(t.z-n)<1.2&&Math.abs(t.y-this.lift.y)<1.2}rideLift(t){this.lift.dir&&this.inLift(t)&&t.mode==="foot"&&(t.y=this.lift.y)}cabA(t){return t/16*6.28319+this.now()*.042}cabP(t){let e=this.W.W.wheel,n=this.cabA(t);return[e[0]+23*en(n),e[1]+23*tn(n),e[2]]}lowCab(){let t=0,e=99;for(let n=0;n<16;n++){let s=this.cabP(n);s[1]<e&&(e=s[1],t=n)}return t}crime(t,e){this.op("crime",t,this.me,e)}};var un={falafel:{n:"سندويشة فلافل",pr:12,f:38,w:-4,item:"sandwich",act:"eat"},pizza:{n:"بيتزا",pr:25,f:55,w:-6,item:"pizza",act:"eat"},kunafa:{n:"كنافة سخنة",pr:15,f:26,w:-4,e:8,item:"kunafa",act:"eat"},cone:{n:"بوظة",pr:8,f:12,w:6,e:4,item:"icecream",act:"eat"},fruit:{n:"عصير فواكه",pr:10,f:10,w:40,item:"cup",act:"drink"},coffee:{n:"قهوة",pr:9,f:0,w:12,e:28,item:"cup",act:"drink"},tea:{n:"شاي بنعنع",pr:5,f:0,w:30,e:10,item:"cup",act:"drink"},water:{n:"مي باردة",pr:3,f:0,w:50,item:"bottle",act:"drink"},meal:{n:"أكلة بيت",pr:0,f:75,w:10,e:10,item:"kunafa",act:"eat"}},ic={fruit:{n:"خضرة أبو كريم",say:"طازة من الصبح",l:["fruit","water"]},spice:{n:"عطارة الزعتر",say:"ريحتها بتجيبك من آخر السوق",l:["tea","coffee"]},sweets:{n:"حلويات المينا",say:"هلأ طلعت من الفرن",l:["kunafa","tea"]},falafel:{n:"فلافل وبيتزا أبو سمير",say:"مقرمشة وسخنة",l:["falafel","pizza","water"]},cafe:{n:"قهوة الكورنيش",say:"قعدتكم على حسابكم، الابتسامة على حسابنا",l:["coffee","tea","kunafa","water"]},icecream:{n:"بوظة الرصيف",say:"أطيب شي قبل الدولاب",l:["cone","water"]}},lu={h1:["كنزة وجينز",0],h2:["كاجوال",180],h3:["رياضي",240],h4:["بدلة رسمية",900],l1:["كنزة وتنورة طويلة",0],l2:["كاجوال",180],l3:["فستان سهرة",650],l4:["طقم أنيق",700]},np=[["البيت",304,148],["السوق",-50,146],["قهوة الكورنيش",18,196],["البرج",50,12],["الساحة والرقص",-50,34],["سوبرماركت",-56,66],["معرض السيارات",112,-120],["الكازية",160,-104],["الشرطة",38,-126],["دولاب الهوا",110,246],["المارينا",146,246],["المطار",-20,-262],["المنارة",-358,226],["قمة الجبل",-345,-14]],fs={food:{n:"توصيل طلبات",d:"ثلاث طلبات من أبو سمير، والسيارة من عنده",pay:240},taxi:{n:"سواقة تاكسي",d:"وصّل ثلاث ركاب بأي سيارة معك",pay:320},fly:{n:"طرد جوي",d:"مرّ بالطيارة من الحلقات وارجع للمطار",pay:700}},Pi=(i,t,e,n=3)=>({at:[i,t,e],r:n}),ve=[{n:"أول صبح",who:"أم سمير، الجارة",say:"صباح الخير يا حلوين! البيت الجديد نوّر فيكم. افطروا منيح، نهاركم طويل.",pay:300,steps:[{t:"انزلوا عالمطبخ",...Pi(300,4.3,160.6,2.6)},{t:"اطبخوا فطور أو خدوا شي من البراد",at:[301.6,4.3,159.4],ev:"eat"}]},{n:"قهوة قبالة البحر",who:"أم سمير",say:"إذا بدكم تعرفوا المدينة، ابدوا من الكورنيش. اطلبوا تاكسي من التلفون.",pay:350,steps:[{t:"روحوا على قهوة الكورنيش (في تاكسي بالتلفون)",...Pi(18,4.18,192,7)},{t:"اشربوا قهوة",at:[18,4.18,188.4],ev:"coffee"},{t:"اقعدوا جنب بعض على مقعد أو كرسي",ev:"sit2"}]},{n:"أول شغل",who:"أبو سمير",say:"الولد اللي بيوصّل طلباتي نايم! بتوصلوا ثلاث طلبات؟ السيارة عليّ والأجرة محرزة.",pay:950,steps:[{t:"روحوا على محل أبو سمير بالسوق",...Pi(-28,4.15,181.5,6),go:"food"},{t:"وصّلوا الطلبات",ev:"job:food",job:"food"}]},{n:"سيارتنا",who:"أبو سمير",say:"بهيك شغل بتستاهلوا سيارة إلكم. المعرض شمال المدينة، وأرخص وحدة بـ 2600.",pay:250,steps:[{t:"روحوا على معرض السيارات",...Pi(116,4.18,-124,10)},{t:"اشتروا أول سيارة",at:[119.2,4.18,-126],ev:"car"},{t:"خدوا لفة بسيارتكم الجديدة لحد المارينا",...Pi(146,4,240,14)}]},{n:"رقصة بالساحة",who:"رسالة بدون اسم",say:"الليلة الكشك بالساحة فاضي، والأضوية شغالة. مين فيكم بيعرف يرقص؟",pay:300,steps:[{t:"روحوا على الكشك بنص الحديقة",...Pi(-50,4.5,-10,5),both:1},{t:"ارقصوا سوا (زر القلب)",at:[-50,4.5,-10],ev:"posed:dance"}]},{n:"فوق المدينة",who:"بياع البوظة",say:"بيقولوا اللي بيوصل لفوق الدولاب وبيتمنى، أمنيته بتصير. بس لازم اثنين.",pay:300,steps:[{t:"اركبوا دولاب الهوا عالرصيف",at:[110,4.15,260.8],ev:"wheel"},{t:"استنوا لتوصلوا لفوق",ev:"top"},{t:"انزلوا، وبوسة على الرصيف (زر القلب)",ev:"posed:kiss"}]},{n:"القفزة",who:"نادي مرسى الورد للمظلات",say:"البرج 80 متر، والمظلة جاهزة. القلب القوي بس.",pay:600,steps:[{t:"ادخلوا البرج واطلعوا بالأسانسير",...Pi(50,84.75,-4,9)},{t:"اقفزوا من طرف المنصة",at:[58.5,84.75,-5],ev:"jump"},{t:"افتحوا المظلة وانزلوا بالسلامة",ev:"land"}]},{n:"امسك حرامي",who:"الضابط ليث",say:"حرامي سرق محل المجوهرات وهرب بسيارة سودا. دورياتنا بعيدة، بتقدروا تلحقوه؟",pay:1400,steps:[{t:"روحوا على محل المجوهرات",...Pi(67,4.18,200,12)},{t:"الحقوا السيارة السودا وخليكم لازقين فيها",ev:"thief",thief:1}]},{n:"على جناح الريح",who:"كابتن سلمى",say:"عندي طيارة صغيرة وطريق بالسما كله حلقات. تعالوا نشوف مين قلبه مع الريح.",pay:1300,steps:[{t:"روحوا على المطار",...Pi(-20,5,-276,14)},{t:"اركبوا الطيارة ومرّوا من الحلقات",ev:"job:fly",job:"fly"}]},{n:"السؤال",who:"أم سمير",say:"أنا شفت كثير ناس بهالمدينة، بس مثلكم ما شفت. القمة وقت الغروب، وخاتم بالجيبة. الباقي عليكم.",pay:2e3,steps:[{t:"اشتروا خاتم من محل المجوهرات",at:[67,4.18,193.6],ev:"ring"},{t:"اطلعوا على قمة الجبل",...Pi(-358,72.86,0,9),both:1},{t:"استنوا الغروب",at:[-361,72.86,0],ev:"sunset"},{t:"هلأ. اطلب إيدها (زر القلب)",at:[-361,72.86,0],ev:"posed:propose"}]}],Ea=[[-90,45,-276],[-230,75,-230],[-300,95,-110],[-250,100,60],[-130,85,190],[30,70,285],[200,80,250],[300,85,110],[290,75,-80],[190,55,-240]],Cr=["معارف","أصحاب","قراب","حبايب","روحين بروح"];var Yn=Math.sin,Dn=Math.cos,qs=(i,t)=>_t(i.x-t.x,i.z-t.z),ds=i=>Math.random()*i|0,cu={hug:"حضن",kiss:"بوسة",cheek:"بوسة عالخد",dance:"رقصة",five:"كفّك",selfie:"سيلفي",propose:"اطلب إيدها"},ip=()=>({v:0,off:0,money:1500,wear:{h:"h1",l:"l1"},own:["h1","l1"],cars:[],cid:1,bag:{},ring:0,wed:0,m:0,s:0,love:0,job:null,need:{h:[80,80,90],l:[80,80,90]}}),sc=class extends nc{constructor(t){super(t),this.S=ip(),this.S.off=7.2-Date.now()/6e4%24,this.sellers=this.pts.filter(e=>e.seller).map((e,n)=>({id:"s"+n,i:n,tag:"n"+[1,3,6,0,7,2,4,5][n%8],x:e.seller[0],y:e.seller[1],z:e.seller[2],h:e.seller[3]*Math.PI/180,t:e.t,tint:[.5+n*.37%1*.4,.4+n*.61%1*.4,.4+n*.83%1*.4,.7]})),this.fwT=0,this.ask_=null,this.seenT=0,this.arr=0,this.shake=0,this.net=null,this.props=[],this.saveT=0}g(t){return t.replace(/\[([^\]/]*)\/([^\]]*)\]/g,(e,n,s)=>this.me==="h"?n:s)}begin(t,e){this.me=t,e&&(this.S={...ip(),...e});let n=this.S;n.job=null,n.m<ve.length&&n.s>0&&!ve[n.m].steps[n.s].at&&(n.s=Math.max(0,n.s-1)),this.spawn();let s=this.W.W.show;["sport","suv","sedan","hatch"].forEach((r,a)=>this.veh.push(Ln("s"+a,r,Xi[[0,3,5,7][a]],...s[a],{I:this.models.info[r],own:"show",wh:a%3})));for(let r of"hl"){let a=this.P[r],o=n.need[r]||[80,80,90];[a.f,a.w,a.e]=o,a.tag=n.wear[r],Object.assign(a,{x:294.6,y:7.5,z:r==="h"?167.6:168.7,h:1.57})}}op(t,...e){this.host||this.solo?this.apply(t,e):this.net.send("o",[t,e])}apply(t,e){let n=this.S,s=this["op_"+t];s&&(s.apply(this,e),n.v++,this.dirty=1,this.syncS())}syncS(){!this.solo&&this.host&&this.net&&this.net.send("s",this.packS())}packS(){return{...this.S,w:this.wanted,need:void 0}}tell(t,e){this.ui.toast(this.g(t)),!this.solo&&this.net&&this.net.send("toast",t)}toast(t){this.ui.toast(this.g(t))}op_money(t){this.S.money=Math.max(0,this.S.money+t)}op_buy(t,e,n,s){let r=this.S;if(!(r.money<n)){if(r.money-=n,t==="wear"&&(r.own.push(e),r.wear[e[0]]=e),t==="car"){let a={id:r.cid++,t:e,c:s},o=this.spot(118,-112);Object.assign(a,{x:o[0],y:o[1],z:o[2],h:o[3]}),r.cars.push(a),this.owned(),this.emitAll("car"),this.tell("مبروك السيارة! مصفوفة برا المعرض")}if(t==="ring"&&(r.ring=1,this.emitAll("ring")),t==="bag"&&(r.bag[e]=(r.bag[e]||0)+(s||1)),t==="fuel"){let a=this.getV(e);a&&(a.fuel=1,this.sendV(a,1))}}}op_bag(t,e){this.S.bag[t]=Math.max(0,(this.S.bag[t]||0)+e)}op_wear(t){this.S.wear[t[0]]=t}op_time(t){let e=this.hour(),n=t-e;n<0&&(n+=24),this.S.off=(this.S.off+n)%24}op_sleep(){this.op_time(7),this.P.h.e=this.P.l.e=100,this.solo||this.net.send("slept",1)}op_love(t){let e=Cr[this.lv()];this.S.love+=t,Cr[this.lv()]!==e&&this.tell("صرتوا: "+Cr[this.lv()])}lv(){let t=this.S.love;return t<5?0:t<15?1:t<35?2:t<80?3:4}op_step(t,e){let n=this.S;if(n.m!==t||n.s!==e)return;let s=ve[t];++n.s>=s.steps.length&&(n.s=0,n.m++,n.money+=s.pay,this.done(t),this.solo||this.net.send("done",t)),this.startStep()}op_job(t){this.setJob(t)}op_jobi(t){let e=this.S.job;if(!(!e||e.i!==t))if(++e.i>=e.L.length){let n=this.now()-e.t0>e.lim,s=Math.round(fs[e.k].pay*(n?.6:1));this.S.money+=s,this.S.job=null,this.tell(n?"خلص الشغل، بس تأخرتوا. +"+s:"شغل نظيف! +"+s),this.emitAll("job:"+e.k),e.k==="food"&&this.dropJobCar()}else this.tell(e.k==="fly"?"":e.k==="taxi"?e.i%2?"الراكب طلع، وصّله":"وصل الراكب. اللي بعده":"وصل الطلب. كمان "+(e.L.length-e.i))}op_nojob(){this.S.job&&this.S.job.k==="food"&&this.dropJobCar(),this.S.job=null}op_wed(){this.S.wed=1}setJob(t){let e=[],n=()=>{let s=ds(4),r=ds(4),a=[-200,-100,0,100][s]+50,o=[-160,-60,40,140,220][ds(5)];return[a+ds(30)-15,4.1,o+(o>200?-7.4:7.4)]};if(t==="food"){let s=[-28,0,180];for(let r=0;r<3;r++){let a;for(let o=0;o<30&&(a=n(),!(_t(a[0]-s[0],a[2]-s[2])>90));o++);e.push(a),s=a}}else if(t==="taxi"){let s=this.P.h;s=[s.x,0,s.z];for(let r=0;r<6;r++){let a;for(let o=0;o<30;o++){a=n();let l=_t(a[0]-s[0],a[2]-s[2]);if(l>(r%2?130:40)&&(r%2||l<260))break}e.push(a),s=a}}else e.push(...Ea.map((s,r)=>s),[-20,5,-286]);this.S.job={k:t,L:e,i:0,t0:this.now(),lim:t==="food"?260:t==="taxi"?420:400},t==="food"&&this.jobCar()}spot(t,e){let n=null,s=1e9;for(let r of this.W.W.park){if(this.veh.some(o=>_t(o.x-r[0],o.z-r[2])<3.4))continue;let a=_t(r[0]-t,r[2]-e);a<s&&(s=a,n=r)}return n||[t,4,e,0]}jobCar(){if(this.getV("j0"))return;let t=this.spot(-28,200),e=Ln("j0","hatch","#f0a010",t[0],t[1],t[2],t[3],{I:this.models.info.hatch,own:"us",wh:0});this.veh.push(e),!this.solo&&this.host&&this.net.send("jc",[t,1])}dropJobCar(){setTimeout(()=>{let e=this.getV("j0");if(e){for(let n of"hl")this.P[n].veh==="j0"&&(n===this.me||this.bot(n))&&this.exit(this.P[n]);this.veh=this.veh.filter(n=>n!==e)}},2500),!this.solo&&this.host&&this.net.send("jc",[0,0])}startStep(){let t=this.S,e=ve[t.m];if(!e)return;let n=e.steps[t.s];n.job&&(!t.job||t.job.k!==n.job)&&this.setJob(n.job),n.thief&&this.spawnThief()}done(t){let e=ve[t];this.ui.done(e,ve[t+1]),this.snd("win",.7),t===9&&(this.fwT=16)}emit(t,e){t==="posed"&&(this.op("love",e==="five"||e==="selfie"?1:e==="propose"?20:2),this.hearts(e),e==="propose"&&(this.op("wed"),this.fwT=14),t="posed:"+e,this.me!=="h"&&!this.solo)||(t==="land"&&e&&e.w==="water"&&this.op("love",0),this.check(t))}emitAll(t){this.check(t)}check(t){let e=this.S,n=ve[e.m];if(!n)return;let s=n.steps[e.s];(s.ev===t||s.ev==="eat"&&t==="coffee")&&this.op("step",e.m,e.s)}hearts(t){let e=this.P.h,n=this.P.l;if(t!=="five")for(let s=0;s<12;s++)this.fx.push({t:"h",x:(e.x+n.x)/2+(Math.random()-.5)*.7,y:e.y+1.5+Math.random()*.4,z:(e.z+n.z)/2+(Math.random()-.5)*.7,vx:0,vy:.5+Math.random()*.5,vz:0,l:1.6+Math.random(),s:.05+Math.random()*.05})}eat(t,e=this.p){let n=un[t],s=()=>{e.f=at(e.f+n.f,0,100),e.w=at(e.w+n.w,0,100),e.e=at(e.e+(n.e||0),0,100),e.item=null,e.k===this.me&&this.emit(t==="coffee"?"coffee":"eat")},r=n.act==="eat"?5.1:3.3;e.mode==="sit"?(e.act=n.act,e.at=0,e.bd=r,e.item=n.item,e.cb=s):e.mode==="foot"?this.busy(e,n.act,r,n.item,s):s(),this.snd(n.act==="eat"?"eat":"sip",.4,e)}buyFood(t){let e=un[t],n=qs(this.p,this.q)<7,s=e.pr*(n?2:1);if(this.S.money<s)return this.toast("المصاري ما بتكفي");this.op("money",-s),this.snd("cash",.5),this.eat(t),n&&(this.solo?this.eat(t,this.q):this.net.send("treat",t))}acts(){let t=this.p,e=this.q,n=[],s=(h,u,f,p)=>n.push({id:h,n:this.g(u),fn:f,big:p});if(this.hl=null,this.pose||t.mode==="busy"||t.mode==="cell")return n;let r=this.S;if(t.mode==="dive")return s("chute","افتح المظلة",()=>{t.mode="chute",t.op=0,this.snd("chute",.8,t)},1),n;if(t.mode==="chute")return n;if(t.mode==="car"){let h=this.getV(t.veh);if(!h)return n;let u=_t(h.vx,h.vz),f=h.t==="plane"&&!h.gnd&&h.y-this.W.floor(h.x,h.z,h.y,1)>25;if((u<5||f)&&s("exit",f?"نط بالمظلة":"انزل",()=>{this.exit(t)},1),t.si===0){if(h.t!=="plane"&&h.t!=="boat"){for(let p of this.pts)if(p.t==="fuel"&&_t(p.p[0]-h.x,p.p[2]-h.z)<5&&h.fuel<.95){let g=Math.ceil((1-h.fuel)*60);s("fuel","عبّي بنزين "+g,()=>{if(r.money<g)return this.toast("المصاري ما بتكفي");h.fuel=1,this.op("money",-g),this.snd("cash",.5)});break}}h.t!=="plane"&&h.t!=="boat"&&s("horn","زمور",()=>{this.snd("horn",.6,h),this.net&&!this.solo&&this.net.send("horn",h.id)})}return n}if(t.mode==="wheel")return this.cabP(t.cab)[1]<14?s("exit","انزلوا من الدولاب",()=>this.offWheel(),1):s("hug","بوسة بالهوا",()=>{this.hearts("kiss"),this.op("love",1)},0),n;if(t.mode==="sit"||t.mode==="bed"){if(s("stand","قوم[/ي]",()=>{this.stand(t)},1),t.mode==="sit"){for(let h in r.bag)if(r.bag[h]>0&&un[h]&&t.act!=="eat"&&t.act!=="drink"){s("b"+h,un[h].n,()=>{this.op("bag",h,-1),this.eat(h)});break}}return n}let a=null,o=3.3;for(let h of this.veh){if(Math.abs(h.y-t.y)>2.6)continue;let u=h.I,f=Dn(h.h),p=Yn(h.h),g=t.x-h.x,v=t.z-h.z,d=Math.abs(g*f-v*p)-(h.t==="plane"?1:u.W/2),m=Math.abs(g*p+v*f)-u.L/2,_=_t(Math.max(0,d),Math.max(0,m)),w=h.t==="boat"?3.2:1.9;_<w&&_<o&&(o=_,a=h)}if(a){let h=a;if(this.hl=h.id,h.own==="show")s("cars","سيارات للبيع",()=>this.ui.cars(),1);else{let u=h.I.seats.findIndex((p,g)=>g?!h.pas[g]:!h.drv),f=h.t==="plane"?"اركب الطيارة":h.t==="boat"?"اركب القارب":h.own==="x"?"خود[/ي] السيارة":"اركب[/ي]";u>=0&&Math.abs(_t(h.vx,h.vz))<4&&s("car",u?"اركب[/ي] جنبه".replace("جنبه","جنب "+xe[e.k]):f,()=>{h.own==="x"&&!u&&(h.own="st",this.town.peds.filter(g=>_t(g.x-t.x,g.z-t.z)<38).length?this.crime(1,"في ناس شافوك وأنت [بتسرق/بتسرقي] سيارة"):this.toast("ما حدا شافك... هالمرة")),this.enter(t,h,u),this.setHold(null)},1)}}if(t.mode==="swim")return n;let l=null,c=9;for(let h of this.pts){if(Math.abs(h.p[1]-t.y)>1.6)continue;let u=_t(h.p[0]-t.x,h.p[2]-t.z),f={sofa:1.5,bench:1.35,seat:1.15,sunbed:1.5,bed:2.2,dance:4,cars:4,summit:5,airport:4,parcel:4,wheel:4,chute:4,cafe:2.6,market:3,fuel:0,exitcar:0,marina:0,lighthouse:6,police:3}[h.t],p=f===void 0?2.2:f;if(u<p&&u/p<c){if("bench seat sofa sunbed".includes(h.t)&&e.mode==="sit"&&e.seat&&h.t!=="bench"&&_t(e.seat.x-h.p[0],e.seat.z-h.p[2])<.2)continue;c=u/p,l=h}}if(l&&this.ptAct(l,s),this.inLift(t)&&!this.lift.dir){let h=this.lift.y<40;s("lift",h?"اطلع لفوق":"انزل لتحت",()=>this.goLift(h?1:-1),1)}return qs(t,e)<2.4&&Math.abs(t.y-e.y)<1&&e.mode==="foot"?s("love","♥",()=>this.ui.love(),2):this.hold&&e.mode==="foot"&&s("hand","اترك الإيد",()=>this.setHold(null)),n}ptAct(t,e){let n=this.p,s=this.S,r=()=>{this.setHold(null),this.sit(n,t)};switch(t.t){case"fruit":case"spice":case"sweets":case"falafel":case"cafe":case"icecream":e("shop",ic[t.t].n,()=>this.ui.shop(t.t),1);break;case"cloth":case"clothes":e("wear","ملابس",()=>this.ui.wear(1),1);break;case"wardrobe":e("wear","الخزانة",()=>this.ui.wear(0),1);break;case"jewel":e("jewel","مجوهرات",()=>this.ui.jewel(),1);break;case"market":e("market","تسوّق",()=>this.ui.market(),1);break;case"cars":e("cars","سيارات للبيع",()=>this.ui.cars(),1);break;case"police":e("police",this.q.mode==="cell"?"ادفع كفالة 100":"مركز الشرطة",()=>{if(this.q.mode==="cell"){if(s.money<100)return this.toast("ما معك 100");this.op("money",-100),this.solo?this.free(this.q):this.net.send("free",1),this.toast("طلع! المرة الجاي [أهدى/أهدى]")}else this.toast(this.wanted?"أنت مطلوب وجاي برجليك؟":"الضابط ليث: كل شي هادي، سوقوا على مهلكم")},1);break;case"sofa":case"bench":case"seat":e("sit","اقعد[/ي]",r,1);break;case"sunbed":e("sit","تمدد[/ي]",r,1);break;case"tv":break;case"fridge":e("fridge","خود[/ي] من البراد",()=>this.ui.fridge(),1);break;case"cook":e("cook","اطبخ[/ي]",()=>{this.busy(n,"talk",4.5,null,()=>{this.eat("meal"),qs(n,this.q)<9&&(this.solo?this.eat("meal",this.q):this.net.send("treat","meal"))}),this.toast("ريحة الأكل عبّت البيت"),this.snd("fry",.5,n)},1);break;case"bed":e("bed","نامو جنب بعض",()=>{this.setHold(null),this.bed(n),this.slT=0,!this.solo&&this.q.mode!=="bed"&&this.net.send("toast",xe[this.me]+" عالسرير وبيستناك تنامو سوا")},1);break;case"shower":e("shower","اغسل[/ي] وجهك",()=>{this.busy(n,"stand",3,null,()=>{n.e=Math.min(100,n.e+12),n.wet=.6});for(let a=0;a<4;a++)setTimeout(()=>this.splash(n.x+Yn(n.h)*.4,n.y+1.5,n.z+Dn(n.h)*.4,.4),a*600)},1);break;case"dance":e("dance","ارقصوا",()=>this.ask("dance"),1);break;case"lift0":!this.lift.dir&&this.lift.y>40&&e("lift","نادي الأسانسير",()=>this.goLift(-1),1);break;case"lift1":!this.lift.dir&&this.lift.y<40&&e("lift","نادي الأسانسير",()=>this.goLift(1),1);break;case"chute":e("jump","اقفز[/ي] بالمظلة",()=>this.leap(t),1);break;case"wheel":e("wheel","اركبوا الدولاب، 10",()=>{s.money<10||(this.op("money",-10),this.setHold(null),n.mode="wheel",n.cab=this.lowCab(),!this.solo&&this.q.mode==="wheel"&&(n.cab=this.q.cab),n.act="chair",n.top=0,this.emit("wheel"))},1);break;case"airport":e("fly","شغل طيران",()=>this.ui.jobs(),1);break;case"parcel":e("fly","شغل طيران",()=>this.ui.jobs(),1);break;case"summit":{let a=this.hour();(a<17.3||a>18.9)&&e("sun","استنوا الغروب",()=>this.fade(()=>this.op("time",17.6)),1);break}case"fountain":e("coin","ارمي ليرة وتمنى",()=>{s.money&&(this.op("money",-1),this.splash(n.x+Yn(n.h)*1.2,4.52,n.z+Dn(n.h)*1.2,.5),this.toast(["وصلت الأمنية","النافورة حفظت السر","المي ضحكت"][ds(3)]))});break;case"lighthouse":break}}offWheel(){let t=()=>{for(let e of"hl"){let n=this.P[e];n.mode==="wheel"&&(e===this.me||this.bot(e))&&this.tp(n,109.6+(e==="l"?.9:0),4.15,258.4,Math.PI)}};this.fade(t)}leap(t){let e=this.p,n=te(e.h);this.setHold(null),((r,a)=>{let o=t.p[1];Object.assign(r,{x:t.p[0]+Yn(t.h)*(2+a),y:o+1.2,z:t.p[2]+Dn(t.h)*(2+a),h:t.h,vy:3,sp:6,mode:"dive",act:null,op:0,fly:!1})})(e,1.6),this.emit("jump"),this.snd("wind",.6,e)}goLift(t){let e=this.now();this.setLift(t,e),this.solo||this.net.send("lift",[t,e])}setLift(t,e){this.lift.dir=t,this.lift.t0=e,this.snd("lift",.5,{x:50,y:this.lift.y,z:1})}ask(t){let e=this.p,n=this.q;if(qs(e,n)>3.2||n.mode!=="foot"||e.mode!=="foot")return this.toast("قرّبوا على بعض أول");if(t==="propose"&&!this.S.ring)return this.toast("الخاتم من محل المجوهرات أول");if(t==="hold"){if(this.hold)return this.setHold(null);this.solo?this.setHold(this.me):(this.net.send("ask","hold"),this.askT=8,this.toast("سألت "+xe[n.k]));return}if(this.solo){let s=this.poseOrigin(t);this.startPose(t,s,this.now()+.05)}else this.net.send("ask",t),this.askT=8,this.toast("سألت "+xe[n.k]+"...")}answer(t,e){if(!e){this.net.send("no",t);return}if(t==="hold"){let r=this.me==="h"?"l":"h";this.setHold(r);return}let n=this.poseOrigin(t),s=this.now()+.35;this.net.send("pose",[t,n,s]),this.startPose(t,n,s)}setHold(t,e){this.hold!==t&&(this.hold=t,!e&&!this.solo&&this.net&&this.net.send("hold",t))}op_crime(t,e,n){let s=this.wanted||(this.wanted={n:0,who:e,t:0});if(s.who=e,s.n=Math.min(3,s.n+t),s.t=0,this.tell((this.solo||e===this.me?"":xe[e]+": ")+n+". الشرطة عم تدوّر"),this.seenT=0,this.town.cops.length<s.n)for(let r=this.town.cops.length;r<s.n;r++)this.town.addCop(this.P[e]);this.syncS()}tgt(t){let e=this.P[t];if(e.mode==="car"){let n=this.getV(e.veh);if(n)return{x:n.x,y:n.y,z:n.z,v:_t(n.vx,n.vz)}}return{x:e.x,y:e.y,z:e.z,v:e.sp}}police(t){let e=this.wanted;if(!e){this.town.cops.length&&(this.clT=(this.clT||0)+t)>4&&(this.town.cops.length=0,this.clT=0);return}this.clT=0;let n=this.tgt(e.who),s=this.P[e.who],r=!1,a=99;for(let o of this.town.cops){let l=_t(o.x-n.x,o.z-n.z);Math.abs(n.y-o.y)<9&&l<75&&(l<14||this.town.clear(o,n))&&(r=!0),Math.abs(n.y-o.y)<4&&(a=Math.min(a,l))}if(r?e.t=0:e.t+=t,e.see=r?1:0,a<9.5&&n.v<1.6&&s.mode!=="cell"){if(this.arr+=t,this.arr>2.4){this.arr=0,this.bust(e);return}}else this.arr=Math.max(0,this.arr-t);e.t>20&&(this.wanted=null,this.tell("ضيّعتوا الشرطة. خليكم هاديين"),this.syncS()),(this.wsT=(this.wsT||0)+t)>1&&(this.wsT=0,this.solo||this.net.send("w",this.wanted))}bust(t){let e=100*t.n;this.op_money(-e),this.wanted=null,this.S.v++;let n=t.who;n===this.me||this.bot(n)?this.jail(this.P[n],e):this.net.send("jail",e),!this.solo&&n===this.me&&this.net.send("toast",xe[n]+" انمسك! تقدر تطلعه بكفالة من المركز"),this.syncS()}jail(t,e){this.setHold(null),this.fade(()=>{this.tp(t,28+(t.k==="l"?.8:0),4.18,-142,0),t.mode="cell",t.act="sleepsit",t.ct=14,this.solo&&this.tp(this.q,38,4.18,-132.5,Math.PI)}),this.ui.big("انمسكت","غرامة "+e+"، وقعدة قصيرة"),this.snd("jail",.6)}free(t){this.tp(t,38,4.18,-133,0),t.act=null}spawnThief(){let[t,e]=Xn(3,3),n=this.models.info.sport,s=Ln("thief","sedan","#14161a",97.1,4,190,0,{I:this.models.info.sedan,npc:1,wh:1,drv:"n"});s.hp=6,s.path=[],this.thief=s}stepThief(t){let e=this.thief;if(!e)return;let n=ve[this.S.m]&&ve[this.S.m].steps[this.S.s];if(!n||!n.thief){this.thief=null;return}let s=["h","l"].map(c=>this.tgt(c)),r=Math.min(...s.map(c=>_t(c.x-e.x,c.z-e.z)));if(!e.path.length){let c=Yi(e.x,e.z),h;for(let u=0;u<12;u++){h=[ds(5),ds(5)];let f=Xn(...h);if(_t(f[0]-s[0].x,f[1]-s[0].z)>130)break}e.path=Ta(c,h),e.path.length>1&&e.path.shift()}let a=Xn(...e.path[0]);_t(a[0]-e.x,a[1]-e.z)<12&&e.path.shift();let o=re(Math.atan2(a[0]-e.x,a[1]-e.z)-e.h),l=Math.abs(o)>.45?7:r>70?9:17.5-(6-e.hp)*1.1;e.rv>0?(e.rv-=t,us(e,e.I,{t:-1,s:-Math.sign(o),b:0},t,this.W,this.veh)):(us(e,e.I,{t:e.v>l+2?-.8:e.v>l?0:1,s:at(o*1.7,-1,1),b:0},t,this.W,this.veh.concat(this.town.cars)),Math.abs(e.v)<.7?(e.sk=(e.sk||0)+t,e.sk>1&&(e.sk=0,e.rv=1)):e.sk=0),r<9&&(e.hp-=t),e.imp>3&&(e.hp-=.8),e.hp<=0&&(this.thief=null,this.tell("وقفتوه! الضابط ليث استلمه"),this.emitAll("thief"))}target(){let t=this.S,e=t.job;if(this.obj=null,this.mark=null,e){let r=e.L[e.i];if(r){this.mark={x:r[0],y:r[1],z:r[2],r:6};let a=Math.max(0,e.lim-(this.now()-e.t0));if(this.obj=[fs[e.k].n,e.k==="fly"?e.i<e.L.length-1?"مرّ من الحلقة "+(e.i+1)+" من "+(e.L.length-1):"انزل بالمطار":e.k==="taxi"?e.i%2?"وصّل الراكب":"خود الراكب":"سلّم الطلب "+(e.i+1)+" من 3",a],e.k==="food"){let o=this.getV("j0");o&&!o.drv&&this.p.veh!=="j0"&&qs(this.p,o)>5&&e.i===0&&(this.mark={x:o.x,y:o.y,z:o.z,r:4},this.obj[1]="سيارة التوصيل الصفرا مستنيتكم")}if(e.k==="fly"){let o=this.p.mode==="car"&&this.getV(this.p.veh);if(!(o&&o.t==="plane")){let l=this.getV("a0");this.mark={x:l.x,y:l.y,z:l.z,r:5},this.obj[1]="اركبوا الطيارة"}}}return}let n=ve[t.m];if(!n)return;let s=n.steps[t.s];this.obj=[n.n,s.t],s.at&&(this.mark={x:s.at[0],y:s.at[1],z:s.at[2],r:s.r||3}),s.thief&&this.thief&&(this.mark={x:this.thief.x,y:this.thief.y,z:this.thief.z,r:4}),s.t.includes("البرج")&&this.p.y<40&&(this.mark={x:50,y:4.15,z:1.3,r:2})}progress(){let t=this.S,e=this.p,n=this.q,s=t.job;if(this.isAuth()){let r=(o,l,c)=>{let h=this.tgt(c);return _t(h.x-o[0],h.z-o[2])<l&&Math.abs(h.y-o[1])<5?h:null};if(s){let o=s.L[s.i];if(s.k==="fly"){let l=this.veh.find(c=>c.t==="plane"&&c.drv);l&&(s.i<s.L.length-1?_t(l.x-o[0],l.y-o[1],l.z-o[2])<15&&(this.op("jobi",s.i),this.snd("ding",.7)):l.gnd&&l.v<6&&Math.abs(l.z+286)<45&&Math.abs(l.x)<230&&this.op("jobi",s.i))}else for(let l of"hl"){let c=r(o,8,l);if(c&&c.v<3&&(s.k==="food"||this.P[l].mode==="car")){this.op("jobi",s.i),this.snd("ding",.6);break}}s&&this.now()-s.t0>s.lim*2.5&&!(ve[t.m]&&ve[t.m].steps[t.s].job)&&(this.op("nojob"),this.tell("الشغل انلغى، طوّلتوا كثير"))}let a=ve[t.m];if(a){let o=a.steps[t.s];if(!o.ev&&o.at){let l=r(o.at,o.r||3,"h"),c=r(o.at,o.r||3,"l");(o.both?l&&c:l||c)&&this.op("step",t.m,t.s)}else if(o.ev==="sunset"){let l=this.hour();l>17.2&&l<19&&this.op("step",t.m,t.s)}else o.ev==="sit2"&&e.mode==="sit"&&n.mode==="sit"&&qs(e,n)<2.8&&this.op("step",t.m,t.s);o.job&&!t.job&&this.startStep(),o.thief&&!this.thief&&this.spawnThief()}}if(e.mode==="wheel"&&this.cabP(e.cab)[1]>51&&!e.top&&(e.top=1,this.emit("top")),this.rings=s&&s.k==="fly"?Ea.map((r,a)=>{let o=Ea[a+1]||[-20,0,-286],l=Ea[a-1]||[-20,0,-286];return{x:r[0],y:r[1],z:r[2],h:Math.atan2(o[0]-l[0],o[2]-l[2]),ok:a<s.i,on:a===s.i}}):null,this.extraP=[],s&&s.k==="taxi"&&!(s.i%2)){let r=s.L[s.i];this.extraP.push({id:"fare",tag:"n"+s.i%8,x:r[0],y:this.W.floor(r[0],r[2],5,.5),z:r[2],h:(r[2]>200,Math.PI),sp:0,act:"wave",idle:"stand"})}ve[t.m]&&ve[t.m].steps[t.s].thief}isAuth(){return this.solo||this.host}update(t,e){this.t+=t;let n=this.p,s=this.q;this.stepLift();let r=t>.034?2:1,a=t/r,o=this.camYaw,l=Yn(o),c=Dn(o),h={x:l*e.y-c*e.x,z:c*e.y+l*e.x,r:e.r,d:e.d,ls:e.x,lu:e.y};for(let u=0;u<r;u++){this.mine(n,e,h,a),this.solo?this.companion(a):this.remote(s,a);for(let f of this.veh)f.drv||(f.free&&(jd(f,f.I,a,this.W),f.free||this.sendV(f)),f.t==="boat"&&su(f,a,Tt.uTime.value),f.t==="plane"&&!f.gnd&&f.y>1&&this.lost(f,a));if(this.isAuth()){let f=this.wanted;this.town.step(a,this.now(),[this.tgtP("h"),this.tgtP("l")],this.veh.filter(p=>p.drv||p.free),f&&this.tgt(f.who)),this.events(this.town.ev),this.stepThief(a)}}this.isAuth()?this.police(t):this.town.interp(this.now(),t);for(let u of"hl"){let f=this.P[u];(u===this.me||this.bot(u))&&(this.rideLift(f),this.clock(f,t)),f.act==="phone"&&u===this.me&&!this.ui.open&&(f.up=null),f.tag=this.S.wear[u]}this.stepPose(),this.needs(t),this.progress(),this.target(),this.sleepy(t),this.fire(t),this.askT>0&&(this.askT-=t)}tgtP(t){let e=this.P[t],n=this.tgt(t);return{x:n.x,y:n.y,z:n.z,mode:e.mode}}mine(t,e,n,s){if(!this.pose){if(this.hold&&this.hold!==this.me&&!this.solo&&t.mode==="foot"){this.slave(t,this.q,s);return}switch(t.mode){case"foot":this.stepFoot(t,n,s);break;case"swim":this.stepSwim(t,n,s),t.nd&&(t.nd=0,this.toast("خلص النفس"));break;case"dive":case"chute":this.stepAir(t,n,s);break;case"car":t.si===0&&this.drive(t,{t:e.t,s:-e.x,b:e.b,u:e.y},s);break}if(t.mode==="car"){let r=this.getV(t.veh);r&&(t.x=r.x,t.y=r.y,t.z=r.z)}}}clock(t,e){if((t.mode==="busy"||t.mode==="sit"&&(t.act==="eat"||t.act==="drink"))&&(t.at+=e,t.at>t.bd)){let n=t.cb;t.cb=null,t.mode==="busy"?(t.mode="foot",t.act=null):t.act="chair",t.item=null,n&&n()}if(t.mode==="cell"&&(t.ct-=e,t.ct<=0&&(this.free(t),t.k===this.me&&this.toast("طلعت. سوق[/ي] على مهلك"))),this.q.mode==="car"&&t.mode==="car"&&t.k!==this.me){let n=this.getV(t.veh);n&&(t.x=n.x,t.y=n.y,t.z=n.z)}}lost(t,e){if(t.v=Math.max(20,t.v),t.p+=(-.5-t.p)*e,t.y-=14*e,t.x+=Yn(t.h)*t.v*e,t.z+=Dn(t.h)*t.v*e,t.y<Math.max(0,this.W.ground(t.x,t.z))+1){let n=this.W.W.planes[+t.id[1]];Object.assign(t,{x:n[0],y:n[1],z:n[2],h:n[3],v:0,vx:0,vz:0,p:0,r:0,thr:0,gnd:!0})}}events(t){for(let e of t)e[0]==="horn"?this.snd("horn",.35,{x:e[1],y:4,z:e[2]}):e[0]==="hit"?(this.snd("thud",.6,{x:e[1],y:4,z:e[2]}),(e[4]==="h"||e[4]==="l")&&(e[5]>5?this.op_crime(1,e[4],"دعستوا واحد! قام الحمد لله"):this.tell("على مهلك، كنت رح تدعسه"))):e[0]==="bump"&&(this.snd("crash",at(e[5]/16,.15,.8),{x:e[1],y:4,z:e[2]}),e[5]>9&&(e[4]==="h"||e[4]==="l")&&Math.random()<.5&&this.op_crime(1,e[4],"حادث وفي شهود"))}needs(t){let e=this.p;if(e.mode==="bed"||this.pose)return;let n=e.sp>4.5?1.8:1;e.f=Math.max(0,e.f-.07*t*n),e.w=Math.max(0,e.w-.09*t*n),e.e=Math.max(0,e.e-(e.mode==="sit"?-.4:.05)*t*n),e.e=Math.min(100,e.e);let s=e.f<12?"f":e.w<12?"w":e.e<10?"e":null;s!==this.nw&&(this.nw=s,s&&this.toast({f:"جوعان[/ة]؟ السوق مليان أكل",w:"عطشان[/ة]، اشرب[/ي] شي",e:"تعبان[/ة]، [ارتاح/ارتاحي] على كنباية أو نام[/ي]"}[s]))}sleepy(t){if(this.p.mode!=="bed"){this.slT=0;return}this.q.mode==="bed"&&(this.slT=(this.slT||0)+t,this.slT>6.5&&!this.slg&&this.isAuth()&&(this.slg=1,this.fade(()=>{this.op("sleep"),this.wake(),this.slg=0},"صباح الخير")))}wake(){let t=this.p;t.e=100,t.mode==="bed"&&this.stand(t),this.slT=0}fire(t){if(this.fwT<=0)return;let e=this.fwT;if(this.fwT-=t,Math.floor(e*1.6)!==Math.floor(this.fwT*1.6)){let n=this.p,s=this.camYaw+(Math.random()-.5)*1.2,r=45+Math.random()*35,a=n.x+Yn(s)*r,o=n.z+Dn(s)*r,l=n.y+24+Math.random()*18,c=[[1,.75,.3],[1,.35,.5],[.5,.8,1],[.7,1,.6],[1,1,.9]][ds(5)];for(let h=0;h<46;h++){let u=Math.random()*2-1,f=Math.random()*6.283,p=11+Math.random()*3,g=Math.sqrt(1-u*u);this.fx.push({t:"f",c,x:a,y:l,z:o,vx:g*Dn(f)*p,vy:u*p,vz:g*Yn(f)*p,l:1.6+Math.random()*.7,s:.28})}this.snd("boom",.5,{x:a,y:l,z:o})}}sendV(t,e){!this.solo&&this.net&&this.net.send("v",this.pv(t))}pv(t){let e=n=>Math.round(n*100)/100;return[t.id,e(t.x),e(t.y),e(t.z),Math.round(t.h*1e3)/1e3,e(t.p),e(t.r),e(t.v),e(t.st),e(t.thr||0),Math.round(t.fuel*1e3)/1e3,t.gnd?1:0,t.own==="st"?1:0,t.t,t.c]}gv(t,e){let n=this.getV(t[0]);if(!n){if(t[0][0]!=="o")return;n=Ln(t[0],t[13],t[14],t[1],t[2],t[3],t[4],{I:this.models.info[t[13]],own:"us"}),this.veh.push(n)}e?n.nt={x:t[1],y:t[2],z:t[3],h:t[4],p:t[5],r:t[6],v:t[7],t:performance.now()/1e3}:Object.assign(n,{x:t[1],y:t[2],z:t[3],h:t[4],p:t[5],r:t[6],v:0,vx:0,vz:0,free:0}),n.st=t[8],n.thr=t[9],n.fuel=t[10],n.gnd=!!t[11],t[12]&&(n.own="st")}snap(){let t=this.p,e=s=>Math.round(s*100)/100,n=t.mode==="car"&&t.si===0?this.getV(t.veh):null;return[t.mode,e(t.x),e(t.y),e(t.z),e(t.h),e(t.sp),t.act,e(t.at),t.veh,t.si,e(t.wet),e(t.dip),t.item,t.up,t.seat,t.fly?1:0,t.cab,e(t.op||0),e(t.tw||0),Math.round(t.f),Math.round(t.w),Math.round(t.e),t.wl||0,n?this.pv(n):0]}got(t){let e=this.q;if(e.n={x:t[1],y:t[2],z:t[3],h:t[4],sp:t[5],t:performance.now()/1e3},!this.pose){if(e.mode!==t[0]||e.veh!==t[8]){if(e.mode==="car"&&this.out(e),t[0]==="car"){let n=this.getV(t[8]);if(n)e.veh=t[8],e.si=t[9],t[9]?n.pas[t[9]]=e.k:(n.drv=e.k,n.free=0),this.snd("door",.4,n);else return}else e.veh=null;(_t(e.x-t[1],e.z-t[3])>6||t[0]!=="foot")&&(e.x=t[1],e.y=t[2],e.z=t[3]),e.mode=t[0],t[15]&&!e.fly&&(e.jt=0)}t[15]&&!e.fly&&(e.jt=0),Object.assign(e,{act:t[6],at:t[7],wet:t[10],dip:t[11],item:t[12],up:t[13],seat:t[14],fly:!!t[15],cab:t[16],op:t[17],tw:t[18],f:t[19],w:t[20],e:t[21],wl:t[22]}),t[23]&&this.gv(t[23],1)}}remote(t,e){let n=t.n;if(this.pose||!n)return;let s=Math.min(.35,performance.now()/1e3-n.t+.03),r=1-Math.exp(-e*11);if(t.mode==="car"){let u=this.getV(t.veh);if(u){if(t.si===0&&u.nt){let f=u.nt,p=Math.min(.35,performance.now()/1e3-f.t+.03),g=f.x+Yn(f.h)*Dn(f.p)*f.v*p,v=f.z+Dn(f.h)*Dn(f.p)*f.v*p,d=f.y+Yn(f.p)*f.v*p*(u.t==="plane"&&!u.gnd?1:0),m=_t(g-u.x,v-u.z)>14,_=m?1:1-Math.exp(-e*10),w=u.x,M=u.z;u.x+=(g-u.x)*_,u.y+=(d-u.y)*_,u.z+=(v-u.z)*_,u.h=re(u.h+re(f.h-u.h)*_),u.p+=(f.p-u.p)*_,u.r+=(f.r-u.r)*_,u.v=f.v,u.vx=Yn(u.h)*f.v,u.vz=Dn(u.h)*f.v,u.I.wr&&(u.w+=f.v*e/u.I.wr),u.pa=(u.pa||0)+e*((u.thr||0)*38+6+f.v*.5)}t.x=u.x,t.y=u.y,t.z=u.z}return}if(this.hold===this.me&&t.mode==="foot"){this.slave(t,this.p,e);return}(t.mode==="busy"||t.act==="eat"||t.act==="drink")&&(t.at+=e);let a=t.mode==="sit"||t.mode==="bed"?0:n.sp,o=n.x+Yn(n.h)*a*s,l=n.z+Dn(n.h)*a*s,c=_t(o-t.x,l-t.z)>8,h=c?1:r;t.x+=(o-t.x)*h,t.y+=(n.y-t.y)*(c?1:1-Math.exp(-e*15)),t.z+=(l-t.z)*h,t.h=re(t.h+re(n.h-t.h)*r),t.sp+=(n.sp-t.sp)*r,this.lift.dir&&this.inLift({...t,y:this.lift.y})&&Math.abs(t.y-this.lift.y)<4&&(t.y=this.lift.y)}online(t){if(t===!this.solo)return;let e=this.q;if(this.solo=!t,this.host=this.me==="h"||this.solo,this.hold=null,this.pose=null,this.p.mode==="pose"&&(this.p.mode="foot"),t)this.out(e),e.mode="foot",e.n=null,e.act=null,this.net.send("hi",[this.S,this.me]),this.ui.toast(xe[e.k]+(e.k==="h"?" دخل المدينة":" دخلت المدينة"));else{this.out(e),e.mode="foot",e.act=null,e.seat=null,e.item=null,e.cb=null,Math.abs(e.y-this.W.floor(e.x,e.z,e.y,1))>2&&this.tp(e,this.p.x+1,null,this.p.z),this.host=!0;for(let n of this.town.cars)n.cur=null;this.me==="l"&&(this.town.cars.forEach(n=>this.town.place(n,[this.P.h,this.P.l])),this.town.peds.forEach(n=>this.town.placeP(n,[this.P.h,this.P.l]))),this.ui.toast(xe[e.k]+(e.k==="h"?" طلع. الكمبيوتر بيلعب مكانه":" طلعت. الكمبيوتر بيلعب مكانها"))}}setS(t){let e=t.w;delete t.w;let n=this.S.need,s=this.S.cars.length;this.S={...t,need:n},this.wanted=e||null,this.owned()}msg(t,e){switch(t){case"p":this.got(e);break;case"t":if(!this.isAuth()){this.town.apply(e[0],this.now()),e[1]?(this.thief||this.spawnThief(),Object.assign(this.thief,{x:e[1][0],y:e[1][1],z:e[1][2],h:e[1][3],v:e[1][4]})):this.thief=null;for(let n of e[2]||[])n[0]==="horn"&&this.snd("horn",.35,{x:n[1],y:4,z:n[2]})}break;case"o":this.host&&this.apply(e[0],e[1]);break;case"s":this.host||this.setS(e);break;case"hi":if(this.me==="h"){if(e[0].v>this.S.v){let n=this.S.need;this.S={...e[0],need:{h:n.h,l:e[0].need.l}},this.owned()}if(this.syncS(),this.S.job&&this.S.job.k==="food"&&this.getV("j0")){let n=this.getV("j0");this.net.send("jc",[[n.x,n.y,n.z,n.h],1])}for(let n of this.veh)!n.drv&&n.own!=="show"&&this.net.send("v",this.pv(n));this.lift.y>40&&this.net.send("lift",[1,0])}else e[0].v<this.S.v;break;case"v":this.gv(e,0);break;case"toast":this.ui.toast(this.g(e));break;case"done":this.done(e);break;case"treat":(this.p.mode==="foot"||this.p.mode==="sit")&&(this.ui.toast(xe[this.q.k]+(this.q.k==="h"?" عزمك على ":" عزمتك على ")+un[e].n),this.eat(e));break;case"horn":{let n=this.getV(e);n&&this.snd("horn",.6,n);break}case"lift":this.setLift(e[0],e[1]);break;case"ask":this.ui.asked(e);break;case"no":this.ui.toast("مش هلأ، قال بعدين");break;case"pose":this.startPose(...e);break;case"hold":this.hold=e;break;case"w":this.wanted=e;break;case"jail":this.jail(this.p,e);break;case"free":this.p.mode==="cell"&&(this.free(this.p),this.ui.toast(xe[this.q.k]+" دفع الكفالة"));break;case"slept":this.fade(()=>this.wake(),"صباح الخير");break;case"gift":this.ui.toast(xe[this.q.k]+" جابلك ورد"),this.p.item="bouquet";break;case"jc":e[1]?this.getV("j0")||this.veh.push(Ln("j0","hatch","#f0a010",...e[0],{I:this.models.info.hatch,own:"us"})):this.dropJobCar();break}}tick(t){if(!this.solo&&this.net&&(this.ntT=(this.ntT||0)+t,this.ntT>(this.net.direct()?.05:.085)&&(this.ntT=0,this.net.send("p",this.snap(),1)),this.nwT=(this.nwT||0)+t,this.isAuth()&&this.nwT>(this.net.direct()?.11:.2))){this.nwT=0;let e=this.thief;this.net.send("t",[this.town.pack(),e?[e.x,e.y,e.z,e.h,e.v].map(n=>Math.round(n*100)/100):0],1)}this.saveT+=t,this.saveT>12&&(this.dirty||this.saveT>60)&&(this.saveT=0,this.dirty=0,this.store())}store(){let t=this.S;this.isAuth()&&(t.cars.forEach(e=>{let n=this.getV("o"+e.id);n&&!(n.y<1)&&Object.assign(e,{x:+n.x.toFixed(1),y:+n.y.toFixed(2),z:+n.z.toFixed(1),h:+n.h.toFixed(2)})}),t.need={h:[this.P.h.f,this.P.h.w,this.P.h.e].map(Math.round),l:[this.P.l.f,this.P.l.w,this.P.l.e].map(Math.round)},t.v++),this.save(this.S,this.isAuth())}taxi(t,e){if(this.S.money<15)return this.toast("المصاري ما بتكفي");if(this.wanted&&this.wanted.who===this.me)return this.toast("ولا تاكسي بيوقف لمطلوب");if(!"foot sit".includes(this.p.mode))return this.toast("انزل[/ي] أول");this.op("money",-15),this.fade(()=>{for(let s of"hl"){let r=this.P[s];if(s!==this.me&&!(this.solo&&qs(this.p,r)<60))continue;let a={x:t+(s==="l"?1.1:0),z:e},o=this.W.floor(a.x,a.z,this.W.ground(a.x,a.z)+.6,.8,this.dyn);this.W.push(a,.35,o,1.7,.5),this.tp(r,a.x,o,a.z,0)}this.solo||this.net.send("ride",[t,e])},"تاكسي")}};var O_=async(i,t,e)=>new Uint8Array(await new Response(new Blob([new Uint8Array(i,t,e)]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());function Pr(i,t,e){let n=t*e,s=new Int16Array(n);for(let r=0;r<e;r++){let a=0;for(let o=0;o<t;o++){let l=r*t+o;a=a+(i[l]|i[n+l]<<8)&65535,s[o*e+r]=a}}return s}function rc(i,t,e){let n=new Uint8Array(t*e);for(let s=0;s<e;s++){let r=0;for(let a=0;a<t;a++)r=r+i[s*t+a]&255,n[a*e+s]=r}return n}function sp(i){let t=Ue*Ue,e=new Float32Array(t),n=0;for(let s=0;s<Ue;s++){let r=0;for(let a=0;a<Ue;a++){let o=s*Ue+a,l=i[o]|i[t+o]<<8;a?r=r+l&65535:(n=n+l&65535,r=n),e[o]=r/100-32}}return e}var B_={palm:420,tree:330,cyp:420,boug:200,lamp:230,signal:200,plant:75,ac:95,dish:120,tank:220,solar:200,bench:90,chair:75,table:85,umbrella:200,lounger:110,planter:110,bin:80,hydrant:80,cone:80},ac=class{async load(t,e=()=>{},n=0){this.level=n;let s=async(z,V)=>{let q=await fetch(t+z);if(!q.ok)throw new Error(z);let G=await q[V]();return e(),G},[r,a,o,l,c,h]=await Promise.all([s("world.json","json"),s("world.bin","arrayBuffer"),Fd(t+"tex.webp",28).then(z=>(e(),z)),Wl(t+"leaf.webp").then(z=>(e(),z)),Wl(t+"signs.webp"),Wl(t+"glight.webp")]);this.W=r;let u=async z=>O_(a,r.dir[z][0],r.dir[z][1]),[f,p,g,v,d,m,_,w,M,E,T,x]=await Promise.all("gtpncuiPNCUI".split("").map(u));e(),this.g=sp(f),this.top=sp(p);let b=new Uint16Array(Ue*Ue*2),P=ia.toHalfFloat;for(let z=0;z<Ue*Ue;z++)b[z*2]=P(this.g[z]),b[z*2+1]=P(this.top[z]);let R=new ki(b,Ue,Ue,bi,_n);R.minFilter=R.magFilter=Ce,R.needsUpdate=!0,Tt.uHM.value=R,h.generateMipmaps=!1,h.minFilter=Ce,Tt.uGL.value=h,Tt.uTex.value=o,Xh.value=c,this.leaf=l;let N=r.nv;this.build(Pr(g,N,4),new Int8Array(rc(v,N,4).buffer),rc(d,N,4),Pr(m,N,2),new Uint16Array(Pr(_,r.ni,1).buffer));let F=Object.values(r.imesh).reduce((z,V)=>z+V[0],0),I=Object.values(r.imesh).reduce((z,V)=>z+V[1],0);return this.insts(Pr(w,F,4),new Int8Array(rc(M,F,4).buffer),rc(E,F,4),Pr(T,F,2),new Uint16Array(Pr(x,I,1).buffer)),this.colliders(),this}geo(t,e,n,s,r,a,o,l,c){let h=new Be;h.setAttribute("pos4",new Ae(t.slice(a*4,(a+o)*4),4)),h.setAttribute("na",new Ae(e.slice(a*4,(a+o)*4),4)),h.setAttribute("col",new Ae(n.slice(a*4,(a+o)*4),4)),h.setAttribute("auv",new Ae(s.slice(a*2,(a+o)*2),2)),h.setIndex(new Ae(r.slice(l,l+c),1));for(let u in h.attributes)h.attributes[u].onUpload(function(){this.array=null});return h}build(t,e,n,s,r){this.group=new Oi,this.ch=[];let a=0,o=0,l={};for(let[c,h,u,f,p,g]of this.W.chunks){let v=c%8*128-448,d=(c>>3)*128-448,m=this.geo(t,e,n,s,r,a,u,o,f);a+=u,o+=f,m.boundingSphere=new ri(zt(0,(p+g)/2,0),Math.hypot(92,(g-p)/2)+6);let _=c+(h?"m":"t"),w=new Me(m,l[_]||(l[_]=Yh(zt(v,0,d),!h)));w.position.set(v,0,d),w.updateMatrixWorld(),w.matrixAutoUpdate=!1,w.renderOrder=h?1:3,w.userData={x:v,z:d,grp:h},this.group.add(w),this.ch.push(w)}}insts(t,e,n,s,r){this.inst=[];let a={},o=0,l=0;for(let g in this.W.imesh){let[v,d]=this.W.imesh[g];a[g]=this.geo(t,e,n,s,r,o,v,l,d),o+=v,l+=d}let c=Yh(zt()),h=Rd(this.leaf),u=new Qt,f=new Ye,p=zt(0,1,0);this.leafM=h;for(let g in this.W.inst){let v=this.W.inst[g],d=g in{palm:1,tree:1,cyp:1,boug:1},m=new Float32Array(v.length*16);v.forEach((_,w)=>{u.compose(zt(_[0],_[1],_[2]),f.setFromAxisAngle(p,_[3]),zt(_[4],_[4],_[4])),u.toArray(m,w*16)});for(let _ of d?[g+"_t","~"+g]:[g]){let w=new vi(a[_],_[0]==="~"?h:c,v.length);w.frustumCulled=!1,w.count=0,w.renderOrder=_[0]==="~"?2:1,w.instanceMatrix.setUsage(li),this.group.add(w),this.inst.push({o:w,a:m,L:v,r:B_[g]||120,k:g,nm:_})}}this.ti=0}cull(t,e,n=1){let s=e||900;for(let r of this.ch){let a=Math.hypot(Math.max(0,Math.abs(r.userData.x-t.x)-64),Math.max(0,Math.abs(r.userData.z-t.z)-64));r.visible=a<(r.userData.grp===2?110*n+Math.max(0,t.y-20)*.5:s)}if(!this.ncu||Math.hypot(t.x-this.ncu.x,t.z-this.ncu.z)>14){this.ncu={x:t.x,z:t.z};for(let r of this.inst){let a=(r.r*n+14)**2,o=r.o.instanceMatrix.array,l=0;for(let c=0;c<r.L.length;c++){let h=r.L[c],u=h[0]-t.x,f=h[2]-t.z;u*u+f*f<a&&(o.set(r.a.subarray(c*16,c*16+16),l*16),l++)}r.o.count=l,r.o.visible=l>0,r.o.instanceMatrix.needsUpdate=!0}}}colliders(){this.cells=new Map,this.boxes=this.W.col.map(t=>{let[e,n,s,r,a,o,l,c]=t;return{x:e,z:n,hx:s,hz:r,s:Math.sin(a),c:Math.cos(a),y0:o,y1:l,t:c,i:0}}),this.stamp=0;for(let t of this.boxes)this.add(t);this.glassP=this.W.glass}add(t){let e=Math.abs(t.hx*t.c)+Math.abs(t.hz*t.s)+.6,n=Math.abs(t.hx*t.s)+Math.abs(t.hz*t.c)+.6;for(let s=Math.floor((t.x-e)/8);s<=Math.floor((t.x+e)/8);s++)for(let r=Math.floor((t.z-n)/8);r<=Math.floor((t.z+n)/8);r++){let a=s*4096+r,o=this.cells.get(a);o||this.cells.set(a,o=[]),o.push(t)}}near(t,e){return this.cells.get(Math.floor(t/8)*4096+Math.floor(e/8))||[]}ground(t,e){let n=at(t+511.5,0,Ue-1.001),s=at(e+511.5,0,Ue-1.001),r=n|0,a=s|0,o=n-r,l=s-a,c=a*Ue+r,h=this.g;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+Ue]*(1-o)+h[c+Ue+1]*o)*l}floor(t,e,n,s=.5,r){let a=this.ground(t,e);a>n+1.6&&(a=a);let o=this.near(t,e);for(let l of o){let c=t-l.x,h=e-l.z,u=c*l.c-h*l.s,f=c*l.s+h*l.c;if(Math.abs(u)>l.hx||Math.abs(f)>l.hz)continue;let p=l.t?l.y0+(l.y1-l.y0)*(f/l.hz*.5+.5):l.y1;p<=n+s+(l.t?.35:0)&&p>a&&(a=p)}if(r)for(let l of r){let c=t-l.x,h=e-l.z,u=c*l.c-h*l.s,f=c*l.s+h*l.c;Math.abs(u)<=l.hx&&Math.abs(f)<=l.hz&&l.y1<=n+s&&l.y1>a&&(a=l.y1)}return a}push(t,e,n,s,r=.5,a){let o=!1,l=c=>{if(c.y1<=n+r||c.y0>=n+s||c.t)return;let h=t.x-c.x,u=t.z-c.z,f=h*c.c-u*c.s,p=h*c.s+u*c.c,g=at(f,-c.hx,c.hx),v=at(p,-c.hz,c.hz),d=f-g,m=p-v,_=Math.hypot(d,m);if(_>=e)return;if(_>1e-5)d*=(e-_)/_,m*=(e-_)/_;else{let M=c.hx+e-Math.abs(f),E=c.hz+e-Math.abs(p);M<E?(d=M*Math.sign(f||1),m=0):(m=E*Math.sign(p||1),d=0)}t.x+=d*c.c+m*c.s,t.z+=-d*c.s+m*c.c,o=!0;let w=Math.hypot(d,m)||1;t.nx=(d*c.c+m*c.s)/w,t.nz=(-d*c.s+m*c.c)/w,t.hit=c};for(let c=0;c<2;c++){for(let h of this.near(t.x,t.z))l(h);if(a)for(let h of a)l(h)}return o}ray(t,e,n,s,r,a,o=.2){let l=Math.hypot(s-t,r-e,a-n),c=Math.max(2,Math.ceil(l/.3));for(let h=1;h<=c;h++){let u=h/c,f=t+(s-t)*u,p=e+(r-e)*u,g=n+(a-n)*u;if(this.ground(f,g)>p-o)return(h-1)/c;for(let v of this.near(f,g)){if(p<v.y0-o||p>(v.t?v.y1-9:v.y1)+o||v.y1-v.y0<1.2&&v.hx*v.hz<2||v.hx<.3&&v.hz<.3)continue;let d=f-v.x,m=g-v.z;if(Math.abs(d*v.c-m*v.s)<v.hx+o&&Math.abs(d*v.s+m*v.c)<v.hz+o)return(h-1)/c}}return 1}roof(t,e,n,s=6){for(let r of this.near(t,n)){if(r.t||r.y0<e+1.2||r.y0>e+s)continue;let a=t-r.x,o=n-r.z;if(Math.abs(a*r.c-o*r.s)<r.hx&&Math.abs(a*r.s+o*r.c)<r.hz)return!0}return!1}probe(t,e,n){if(!this.pi){let a=Tt.uGL.value.image,o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(a,0,0,512,512),this.pi=l.getImageData(0,0,512,512).data}let s=(at((t+512)/2|0,0,511)+at((e+512)/2|0,0,511)*512)*4,r=this.pi;return n[0]=.35+.65*r[s]/255,n[1]=r[s+1]/255*1.6,n[2]=r[s+2]/255*1.6,n}};var oc=class{constructor(){Oa(this,"fo",{x:0,y:0,z:0})}async load(t,e,n){let[s,r]=await Promise.all([fetch(t+"cars.json").then(a=>a.json()),fetch(t+"cars.bin").then(a=>a.arrayBuffer())]);return this.J=s,this.b=r,this.scene=e,this.dyn=n,this.mat=Id(),this.gm=Ld(),this.dm=Dd(),this.B={},this.info=s.info,this}geo(t){let e=this.J.mesh[t],n=this.b;if(!e)throw new Error("mesh "+t);let s=new An(new Int16Array(n,e.o,e.nv*8),8),r=new An(new Uint8Array(n,e.o,e.nv*16),16),a=new An(new Int8Array(n,e.o,e.nv*16),16),o=new Fs,l=Ls;return o.setAttribute("position",new l(s,3,0)),o.setAttribute("mt",new l(r,1,6)),o.setAttribute("nn",new l(a,3,8)),o.setAttribute("cc",new l(r,4,12)),o.setIndex(new Ae(new Uint16Array(n,e.io,e.ni),1)),o}batch(t){let e=this.B[t];if(e)return e;let n=t[0]==="w"?200:60,s=this.geo(t),r=t.endsWith("_g")||t==="p_liftg",a=new vi(s,r?this.gm:this.mat,n);a.frustumCulled=!1,a.renderOrder=r?8:1,a.count=0;let o=(l,c)=>{let h=new ai(new Float32Array(n*c),c);return h.setUsage(li),s.setAttribute(l,h),h};if(a.instanceMatrix.setUsage(li),e=this.B[t]={o:a,C:o("iC",3),F:o("iF",4),L:o("iL",3),max:n,n:0,s:null},this.scene.add(a),!r){let l=e.s=new vi(s,this.dm,n);l.instanceMatrix.setUsage(li),l.frustumCulled=!1,e.sn=0,this.dyn.add(l)}return e}begin(){for(let t in this.B)this.B[t].n=0,this.B[t].sn=0}put(t,e,n,s,r){let a=this.batch(t),o=a.n;if(!(o>=a.max)&&(a.n++,e.toArray(a.o.instanceMatrix.array,o*16),a.C.array.set(n||k_,o*3),a.F.array.set(s||H_,o*4),a.L.array.set(r||V_,o*3),a.s)){let l=e.elements,c=this.fo,h=l[12]-c.x,u=l[14]-c.z;h*h+u*u<500&&Math.abs(l[13]-c.y)<30&&e.toArray(a.s.instanceMatrix.array,a.sn++*16)}}end(){for(let t in this.B){let e=this.B[t];e.o.count=e.n,e.o.visible=e.n>0,e.s&&(e.s.count=e.sn,e.s.visible=e.sn>0,e.sn&&(e.s.instanceMatrix.needsUpdate=!0)),e.n&&(e.o.instanceMatrix.needsUpdate=e.C.needsUpdate=e.F.needsUpdate=e.L.needsUpdate=!0)}}},k_=[1,1,1],H_=[0,0,0,0],V_=[1,0,0];var ke=Math.sin,Jn=Math.cos,hc=()=>new Qt,Re=hc(),pe=hc(),lc=hc(),G_=hc().makeRotationY(Math.PI),Zn=[0,0,0,0],Nn=[1,1,1],Aa=new Ye,jb=new Vn,rp={sofa:[-.08,.55],bench:[-.02,.575],seat:[0,.575],sunbed:[0,.42],toilet:[0,.5]},cc=class{constructor(t,e){this.level=e;let n=this.r=new Bl({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Ps,n.autoClear=!1,n.setClearColor(660512),n.debug.checkShaderErrors=!!window.__test,this.scene=new es,this.cam=new mn(58,2,.12,3200),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.1,1.5,2][e]||1.1),this.cp=zt(0,10,0),this.look=zt(),this.yaw=0,this.pit=.16,this.dist=3.4,this.mx=zt(),this.cut=1,this.t=0,this.np={},this.fov=58,this.shk=0}async load(t,e){this.W=await new ac().load(t,e,this.level),this.scene.add(this.W.group),this.ss=new Vl(this.r,Tt.uHM.value,this.r.extensions.has("EXT_color_buffer_float")||this.r.extensions.has("EXT_color_buffer_half_float")),this.ds=new Gl(this.r,[768,1024,2048][this.level]||768,13),Nd(this.scene),this.sea=Ud(this.scene);let n=this.W.W.pool;this.sea.userData.pool(new _i(n[2]-n[0],n[3]-n[1],24,24),(n[0]+n[2])/2,4.02,(n[1]+n[3])/2),this.sea.userData.pool(new xr(4.35,32),50,4.52,166),this.models=await new oc().load(t,this.scene,this.ds.scene),e(),await Vd(t),e(),this.crowd=new Zl(this.scene,this.ds.scene,48),this.crowd.hi=[4.5,8,12][this.level],this.crowd.mid=[22,32,45][this.level],this.extra()}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}extra(){let t=this.scene,e=(d,m,_,w={})=>{let M=new Me(d,new de({uniforms:{...Tt,...w.u||{}},vertexShader:Ne+m,fragmentShader:Ne+_,transparent:!0,depthWrite:!1,side:Pe,...w.m||{}}));return M.frustumCulled=!1,M.renderOrder=w.r||7,t.add(M),M},n=[],s=[],r=[];for(let[d,m,_,w,M,E]of this.W.W.glass){let T=n.length/3,x=_-d,b=w-m,P=_t(x,b)||1;n.push(d,M,m,_,M,w,_,E,w,d,E,m);for(let R=0;R<4;R++)s.push(-b/P,0,x/P);r.push(T,T+1,T+2,T,T+2,T+3)}let a=new Be;a.setAttribute("position",new ge(n,3)),a.setAttribute("normal",new ge(s,3)),a.setIndex(r),e(a,"varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vP,vN;void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 r=reflect(-V,N);float f=.05+.7*pow(1.-max(dot(N,V),0.),4.);vec3 c=env(r,vP)*f+uSun*pow(max(dot(r,uSunD),0.),300.)*2.;float a=clamp(f+.05,0.,.9);gl_FragColor=vec4(tone(c/a),a);}");let o=this.sig=this.W.W.sig,l=new vi(new xr(.115,12),new de({uniforms:{...Tt},vertexShader:Ne+"attribute vec3 iC;varying vec3 c;varying vec3 vP;void main(){c=iC;vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ne+"varying vec3 c;varying vec3 vP;void main(){gl_FragColor=vec4(tone(fog(c,vP)),1.);}",side:Pe}),300);l.frustumCulled=!1;let c=this.sgC=new ai(new Float32Array(900),3);l.geometry.setAttribute("iC",c),t.add(l),this.sgM=l,this.beam=e(new ta(1,1,1,28,1,!0),"varying vec2 q;varying vec3 vP;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uC;varying vec2 q;varying vec3 vP;void main(){float d=length(uCam-vP);float a=pow(1.-q.y,1.6)*(.55+.2*sin(uTime*2.5))*smoothstep(1.2,4.,d);a+=smoothstep(.05,.0,abs(fract(q.y*3.-uTime*.35)-.5))*.25*(1.-q.y);gl_FragColor=vec4(uC*a,a);}",{u:{uC:{value:zt(1,.72,.2)}},m:{blending:ra}}),this.beam.visible=!1;let h=this.NP=420,u=new Be;for(let[d,m]of[["position",3],["cl",4],["sz",2]]){let _=new Ae(new Float32Array(h*m),m);_.setUsage(li),u.setAttribute(d,_)}let f=new de({uniforms:{...Tt,uPx:{value:400}},transparent:!0,depthWrite:!1,vertexShader:Ne+"attribute vec4 cl;attribute vec2 sz;uniform float uPx;varying vec4 c;varying float k;void main(){c=cl;k=sz.y;vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(sz.x*uPx/max(.1,-q.z),1.,220.);}",fragmentShader:"precision highp float;varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord*2.-1.;float a;if(k>1.5){p.y=-p.y;p.y-=.12;p*=1.25;float q=p.x*p.x+p.y*p.y-.62;a=smoothstep(.06,-.06,q*q*q-p.x*p.x*p.y*p.y*p.y*1.35);}else if(k>.5){float d=length(p);a=smoothstep(1.,.75,d)*(.25+.75*smoothstep(.5,.95,d));}else a=smoothstep(1.,.15,length(p));if(a*c.a<.01)discard;gl_FragColor=vec4(c.rgb,a*c.a);}"});this.pts=new $r(u,f),this.pts.frustumCulled=!1,this.pts.renderOrder=9,t.add(this.pts);let p=this.BX=30,g=this.BZ=26,v=new _i(1,1,p,g);this.blk=new Me(v,new de({uniforms:{...Tt},side:Pe,vertexShader:Ne+"varying vec3 vP,vN;varying vec2 q;void main(){vP=position;vN=normal;q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ne+"varying vec3 vP,vN;varying vec2 q;void main(){vec3 N=normalize(vN);if(N.y<0.)N=-N;vec2 g=abs(fract(q*vec2(9.,8.))-.5);float st=smoothstep(.47,.5,max(g.x,g.y));vec3 a=mix(vec3(.62,.20,.24),vec3(.78,.62,.50),step(.88,q.y));a*=1.-.35*st;vec3 l=light(N,vP,.75,0.,0.,.55)*(.55+.45*N.y);gl_FragColor=vec4(tone(a*l+a*.12*pow(1.-max(dot(N,normalize(uCam-vP)),0.),3.)),1.);}"})),this.blk.frustumCulled=!1,this.blk.visible=!1,t.add(this.blk),this.blk.userData.w=0}actor(t,e,n){let s=t.A[e],r=s.p;if(s.tag!==r.tag){if(jl(r.tag))s.an?s.an.set(r.tag):s.an=new _a(r.tag),s.tag=r.tag;else if(Wi(r.tag).catch(()=>{}),!s.an)return null}let a=s.an,o={x:r.x,y:r.y,z:r.z,h:r.h,sp:r.sp,idle:e==="l"?"stand2":"stand"},l=r.k==="h"?t.P.l:t.P.h;s.crl=null;let c=r.act;switch(r.mode){case"foot":if(r.fly)r.jt+=n,o.act=r.jt<.62?"jump":"air",r.jt<.62&&(o.at=.22+r.jt),o.sp=0;else if(r.sp<.4){let g=_t(l.x-r.x,l.z-r.z);if(g<5){let v=re(Math.atan2(l.x-r.x,l.z-r.z)-r.h);Math.abs(v)<1.7&&(o.lookY=v*.8),o.lookP=at((r.y-l.y+(e==="h"?.08:-.08))/Math.max(1,g),-.3,.3)}}else o.lookY=at(r.tl||0,-.6,.6);r.up&&(o.up=r.up,o.upm="r");break;case"swim":o.act=r.dip>.5?"breast":r.sp>.35?"crawl":"tread",o.rate=r.dip>.5?1:.75+r.sp*.25,o.hip=[r.x,r.y-(o.act==="tread"?.56:o.act==="crawl"?.07:.15),r.z],o.sp=0,r.dip>.5&&(o.q=Qe.qm([],[0,ke(r.h/2),0,Jn(r.h/2)],Qe.qax([1,0,0],at((r.pd0!==void 0?(r.dip-r.pd0)/Math.max(n,.005):0)*.3,-.5,.5)))),r.pd0=r.dip;break;case"dive":o.act="dive",o.hip=[r.x,r.y+.9,r.z],o.sp=0;break;case"chute":o.act="chute",o.sp=0;break;case"car":{let g=t.getV(r.veh);if(!g)break;let v=g.I.seats[r.si]||g.I.seats[0];Ci(g.x,g.y,g.z,g.h,g.p,g.r,Re);let d=zt(v[0],v[1],v[2]).applyMatrix4(Re);if(o.hip=[d.x,d.y,d.z],Aa.setFromRotationMatrix(Re),o.q=[Aa.x,Aa.y,Aa.z,Aa.w],o.act="car",o.sp=0,o.h=g.h,r.si===0)o.lookY=g.st*1.1;else{let m=(t.now()+r.si*3)%11;o.lookY=m<3.4?v[0]>0?-.8:.8:0}break}case"sit":{let g=r.seat||r,v=rp[g.t]||rp.seat,d=te(r.h),m=0;g.t==="bench"&&(m=l.mode==="sit"&&l.seat&&_t(l.seat.x-g.x,l.seat.z-g.z)<.1?e==="l"?.24:-.24:0);let _=Je(r.h);if(o.hip=[g.x+d[0]*v[0]+_[0]*m,g.y+v[1],g.z+d[2]*v[0]+_[2]*m],o.act=g.t==="sunbed"?"lieback":r.act||"chair",o.sp=0,g.t==="sunbed")o.hip=[g.x+d[0]*.1,g.y+.48,g.z+d[2]*.1];else if(l.mode==="sit"&&g.t==="seat"){let w=re(Math.atan2(l.x-r.x,l.z-r.z)-r.h);o.lookY=at(w,-1,1)*.8}r.up&&(o.up=r.up,o.upm="r"),(r.act==="eat"||r.act==="drink")&&(o.act="chair",o.up=r.act,o.upm="r",o.upT=r.at);break}case"bed":o.act="lieside",o.y=8.05,o.sp=0;break;case"wheel":{let g=t.cabP(r.cab);o.hip=[g[0]+(e==="l"?.34:-.34),g[1]-1.42,g[2]-.55],o.h=0,o.act="chair",o.sp=0;let v=t.now()%13;o.lookY=v<5?(e==="l"?-1:1)*.9:0;break}case"busy":o.act=r.act,o.at=r.at,o.sp=0;break;case"cell":o.act="sleepsit",o.sp=0,o.hip=void 0;break;case"pose":{let g=t.pose;if(!g)break;let v=at(t.now()-g.t0,0,g.D.dur),d=g.D.st(g.o,v)[e==="h"?0:1];Object.assign(o,{sp:0},d),r.x=d.x,r.z=d.z,r.y=d.y,r.h=d.h;break}}o.act&&!Ai[o.act]&&(o.act=null),a.update(o,n);for(let g of[0,1])a.curl(g,r.mode==="swim"?.12:.34,.22,.15);s.st=o,s.bl-=n,s.bl<-.14&&(s.bl=1.6+Math.random()*3.6);let h=s.bl<0?ke(-s.bl/.14*Math.PI):0,u=_t(l.x-r.x,l.z-r.z)<3,f=r.mode==="pose"&&t.pose?t.pose.D.mo(at(t.now()-t.pose.t0,0,t.pose.D.dur))[e==="h"?0:1]:r.mode==="bed"?[1,.3,0,0]:[.13,u?.45:.18,0,r.mode==="dive"?.5:0],p=1-Math.exp(-n*9);for(let g=0;g<4;g++)s.mo[g]+=(f[g]-s.mo[g])*p;return s.mc=[Math.max(s.mo[0],h),s.mo[1],s.mo[2],s.mo[3]],(r.act==="eat"||r.act==="drink")&&(s.mc[3]=Math.max(0,ke(r.at*9))*.25),this.W.probe(a.J[0],a.J[2],s.pr),s.pr[3]=r.wet,(r.mode==="wheel"||r.y>20)&&(s.pr[0]=1,s.pr[2]=0,s.pr[1]=r.y>80&&r.y<88?.5:0),s}steer(t,e,n){let s=n.I.sw;if(!s)return;let r=e.an,a=n.t==="plane"?.8:n.st*2.2,o=[0,1].map(u=>{let f=(u?-1:1)*1.15+a,p=ke(f)*.165,g=Jn(f)*.165;return zt(s[0]+p,s[1]+g*.9,s[2]-.05-g*.3).applyMatrix4(Re)}),l=[0,0,1],c=zt(0,1,0).transformDirection(Re),h=zt(0,0,1).transformDirection(Re);for(let u of[0,1]){r.hand(u,[o[u].x-h.x*.06-c.x*.02,o[u].y-h.y*.06-.02,o[u].z-h.z*.06-c.z*.02],1,[0,-1,0]);let f=zt(u?1:-1,.35,.5).transformDirection(Re);r.aim(u,[f.x,f.y,f.z],[h.x,h.y,h.z],1),r.curl(u,.95,.6,.5)}}item(t,e,n){e.an.curl(1,n==="phone"?.55:.7,.55,.6),e.an.finish(),e.fin=1;let s=e.an.grip(1,pe);if(n==="pizza"||n==="kunafa"||n==="sandwich"||n==="ringbox"){let r=e.an.palm(1);s.makeRotationY(e.p.h).setPosition(r.c[0]+r.p[0]*.03,r.c[1]+Math.max(.02,r.p[1]*.03),r.c[2]+r.p[2]*.03)}this.models.put("p_"+n,s,Nn,Zn,e.pr)}people(t,e){let n=this.actor(t,"h",e),s=this.actor(t,"l",e);if(!n||!s)return;n.fin=s.fin=0;let r=t.P.h,a=t.P.l,o=n.an,l=s.an,c=t.now();if(t.pose){let h=at(c-t.pose.t0,0,t.pose.D.dur);if(t.pose.D.post(o,l,h,t.pose.o),t.pose.n==="propose"&&h>1.2&&h<7){let u=o.palm(1);pe.makeRotationY(t.pose.o.h+Math.PI).setPosition(u.c[0]+u.p[0]*.02,u.c[1]+.02,u.c[2]+u.p[2]*.02),this.models.put("p_ringbox",pe,Nn,Zn,n.pr)}if(t.pose.n==="selfie"){o.finish(),n.fin=1;let u=o.palm(1);pe.makeRotationY(t.pose.o.h+Math.PI).setPosition(u.c[0]+u.p[0]*.03,u.c[1]+.03,u.c[2]+u.p[2]*.03),this.models.put("p_phone",pe,Nn,Zn,n.pr)}}else{for(let[f,p]of[[n,r],[s,a]])if(p.mode==="car"&&p.si===0){let g=t.getV(p.veh);g&&(Ci(g.x,g.y,g.z,g.h,g.p,g.r,Re),this.steer(t,f,g))}let h=t.hold&&r.mode==="foot"&&a.mode==="foot"&&_t(r.x-a.x,r.z-a.z)<1.1;this.hw=(this.hw||0)+((h?1:0)-(this.hw||0))*(1-Math.exp(-e*6)),this.hw>.02&&_t(r.x-a.x,r.z-a.z)<1.4&&(o.sw=ke(o.ph*6.283)*.05*at(r.sp,0,1.5),Yd(o,l,r.h,this.hw));let u=r.mode==="sit"&&a.mode==="sit"&&r.seat&&a.seat&&r.seat.t===a.seat.t&&"sofa bench".includes(r.seat.t)&&_t(n.st.hip[0]-s.st.hip[0],n.st.hip[2]-s.st.hip[2])<1.1&&!r.up&&!a.up&&!/eat|drink/.test((r.act||"")+a.act);if(this.sw=(this.sw||0)+((u||r.mode==="wheel"&&a.mode==="wheel"?1:0)-(this.sw||0))*(1-Math.exp(-e*3)),this.sw>.02&&o.J&&_t(o.J[0]-l.J[0],o.J[2]-l.J[2])<1.2){let f=Je(n.st.h),p=(l.J[0]-o.J[0])*f[0]+(l.J[2]-o.J[2])*f[2]>0?1:-1,g=Math.abs((l.J[0]-o.J[0])*f[0]+(l.J[2]-o.J[2])*f[2])-.46;if(g>0&&r.mode==="sit"){let v=Bt(this.sw)*g/2;o.shift([f[0]*v*p,0,f[2]*v*p]),l.shift([-f[0]*v*p,0,-f[2]*v*p])}Jd(o,l,n.st.h,c,Bt(this.sw),p)}r.mode==="bed"&&a.mode==="bed"&&Zd(o,l,c,1)}if(r.mode==="chute"||r.mode==="dive"||a.mode==="chute"){for(let[h,u]of[[n,r],[s,a]])if(u.mode==="chute"){let f=at(u.op||0,.05,1);Ci(u.x,u.y+.15,u.z,u.h,0,(u.tw||0)*.28,pe),pe.scale(zt(f,.5+f*.5,f)),this.models.put("p_canopy",pe,u.k==="h"?[.1,.35,.75]:[.9,.35,.6],Zn,[1,0,0]);for(let p of[0,1]){let g=zt(p?-.24:.24,1.98,.05).applyMatrix4(Ci(u.x,u.y,u.z,u.h,0,0,lc));h.an.hand(p,[g.x,g.y-((u.tw||0)*(p?1:-1)>.2?.2:0),g.z],.9),h.an.curl(p,1,.7,.4)}}}for(let[h,u]of[[n,r],[s,a]]){let f=u.item||(u.up==="phone"||u.act==="phone"?"phone":null);f&&f!=="none"&&!t.pose&&this.item(t,h,f),h.fin||h.an.finish(),u.k===t.me&&this.dist<.5||this.crowd.put({an:h.an,tag:h.tag,hair:h.hair,pr:h.pr,mo:h.mc},this.cam.position)}this.blanket(t,o,l,e)}blanket(t,e,n,s){let r=t.P.h.mode==="bed"||t.P.l.mode==="bed",a=this.blk;if(a.visible=r,!r){a.userData.w=0,Tt.uBed.value.w=0;return}let o=a.userData.w=Math.min(1,a.userData.w+s*.7),l=this.BX,c=this.BZ,h=t.W.W.bed,u=[],f=1.12,p=Gn(.95,-.18,Bt(o));Tt.uBed.value.set(h[0]+.1,7.7,h[2]+p+.06,1);for(let[v,d]of[[e,t.P.h],[n,t.P.l]])if(d.mode==="bed")for(let[m,_]of[[0,.19],[9,.17],[10,.17],[1,.13],[2,.1],[3,.09],[5,.13],[6,.1],[7,.09]])u.push([v.J[m*3],v.J[m*3+1]+_,v.J[m*3+2],_*2.3]);for(let[v,d]of[[e,t.P.h],[n,t.P.l]])for(let[m,_,w]of[[1,2,.11],[2,3,.08],[5,6,.11],[6,7,.08]])if(d.mode==="bed")for(let M of[.33,.66])u.push([Gn(v.J[m*3],v.J[_*3],M),Gn(v.J[m*3+1],v.J[_*3+1],M)+w,Gn(v.J[m*3+2],v.J[_*3+2],M),w*2.6]);let g=a.geometry.attributes.position;for(let v=0;v<=c;v++)for(let d=0;d<=l;d++){let m=h[0]-1.08+d/l*2.16,_=h[2]+p+(f-p)*v/c,w=8.11;for(let E of u){let T=_t(m-E[0],_-E[2])/E[3];if(T<1){let x=1-T*T;w=Math.max(w,8.11+Math.max(0,E[1]-8.13)*x*x*(3-2*x))}}let M=Math.abs(d/l*2-1);M>.9&&(w-=(M-.9)*3.2),v/c>.95&&(w-=(v/c-.95)*3),w+=(ke(m*23+_*7)+ke(_*17-m*9))*.004,g.setXYZ(v*(l+1)+d,m,w,_)}for(let v=0;v<4;v++)for(let d=1;d<c;d++)for(let m=1;m<l;m++){let _=d*(l+1)+m;g.setY(_,g.getY(_)*.4+(g.getY(_-1)+g.getY(_+1)+g.getY(_-l-1)+g.getY(_+l+1))*.15)}g.needsUpdate=!0,a.geometry.computeVertexNormals()}npcs(t,e){let n=this.cam.position,s=t.now(),r=(c,h)=>{let u=this.np[c];if(!u){if(!jl(h))return Wi(h).catch(()=>{}),null;u=this.np[c]={an:new _a(h),tag:h,pr:[1,0,0,0],seen:0}}return u.seen=this.fr,u},a=[[.03,.02,.012],[.1,.06,.03],[.015,.012,.01],[.16,.13,.11],[.05,.03,.02],[.14,.07,.03],[.03,.02,.015],[.22,.15,.08]],o=[70,95,130][this.level],l=(c,h,u,f,p)=>{let g=_t(u.x-n.x,u.z-n.z);if(g>o)return;if(g>6){let m=this.fw;if((u.x-n.x)*m.x+(u.z-n.z)*m.z<-4)return}let v=r(c,h);if(!v)return;let d=g>25&&(this.fr+c.length+c.charCodeAt(1))%2;v.dt=(v.dt||0)+e,d||(v.an.update(u,v.dt),v.dt=0,v.an.curl(0,.35,.2,1),v.an.curl(1,.35,.2,1),v.an.finish()),p?v.pr=p:this.W.probe(u.x,u.z,v.pr),this.crowd.put({an:v.an,tag:h,hair:a[+h[1]],pr:v.pr,tint:f||Zn},n)};for(let c of t.town.peds){let h=c.st===9;l("p"+c.id,c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,sp:h?0:c.sp,idle:"stand",act:h?"getup":c.st===1?"talk":null,at:h?at(c.t-1.9,0,1.9):void 0},c.tint)}for(let c of t.sellers)if(_t(c.x-n.x,c.z-n.z)<45){let u=Math.min(_t(t.P.h.x-c.x,t.P.h.z-c.z),_t(t.P.l.x-c.x,t.P.l.z-c.z));l(c.id,c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,idle:c.i%2?"stand":"stand2",act:u<3.6?"talk":null,lookY:0},c.tint)}for(let c of[...t.town.cars,...t.town.cops]){if(_t(c.x-n.x,c.z-n.z)>22)continue;let h=hs(c,c.I.seats[0]);l("d"+c.id,c.who,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,act:"car",snap:1,hip:h},null)}if(t.extraP)for(let c of t.extraP)l(c.id,c.tag,c,c.tint);if(this.fr%200===0)for(let c in this.np)this.fr-this.np[c].seen>900&&delete this.np[c]}cars(t,e){let n=this.cam.position,s=this.models,r=Tt.uNight.value>.3?1:0,a=t.now(),o=[];for(let d of[...t.veh,...t.town.cars,...t.town.cops,...t.thief?[t.thief]:[]]){let m=d.x-n.x,_=d.z-n.z,w=_t(m,_);if(w>(d.t==="plane"?700:280)||w>12&&m*this.fw.x+_*this.fw.z<-6)continue;let M=d.I;Ci(d.x,d.y,d.z,d.h,d.p,d.r,Re),d.t!=="boat"&&d.t!=="plane"&&d.st;let E=d.pr||(d.pr=[1,0,0]);this.W.probe(d.x,d.z,E),d.t==="plane"&&d.y>9&&(E[0]=1,E[1]=E[2]=0);let T=r&&(d.drv||d.npc)?1:0,x=[T,d.brk?1:0,d.siren&&(d.chase||t.wanted)?1:0,t.hl===d.id?.5:0],b=M.wb&&w>42&&s.J.mesh[d.t+"_l"];if(s.put(b?d.t+"_l":d.t,Re,d.col,x,E),w<140&&s.put(d.t+"_g",Re,d.col,x,E),M.wb&&w<160)for(let P=0;P<4;P++){let R=P%2?-1:1,N=M.wb[P>>1];pe.makeTranslation(R*M.wx,M.wr,N),P<2&&pe.multiply(lc.makeRotationY(d.st)),pe.multiply(lc.makeRotationX(d.w)),R<0&&pe.multiply(G_),pe.premultiply(Re),s.put("wheel"+(d.wh||0),pe,Nn,Zn,E)}if(d.cop&&s.put("lightbar",pe.makeTranslation(0,M.H,-.1).premultiply(Re),Nn,[1,0,1,0],E),d.taxi&&s.put("taxisign",pe.makeTranslation(0,M.H,-.1).premultiply(Re),Nn,[1,0,0,0],E),d.t==="plane"){let P=M.prop;pe.makeTranslation(...P).multiply(lc.makeRotationZ(d.pa||0)).premultiply(Re),s.put("prop",pe,Nn,Zn,E)}T&&M.wb&&w<70&&o.push([d===t.myV?-1:w,d])}o.sort((d,m)=>d[0]-m[0]);for(let d=0;d<4;d++){let m=o[d],_=Tt.uHL.value[d],w=Tt.uHD.value[d];if(m){let M=m[1],E=hs(M,[0,.75,M.I.L/2+.1]);_.set(E[0],E[1],E[2],1),w.set(ke(M.h)*Jn(M.p-.09),ke(M.p-.09),Jn(M.h)*Jn(M.p-.09))}else _.w=0}let l=t.lift,c=t.W.W.lift[0],h=t.W.W.lift[2];_t(c-n.x,h-n.z)<260&&(Re.makeTranslation(c,l.y,h),s.put("p_lift",Re,Nn,Zn,[1,0,.5]),s.put("p_liftg",Re,Nn,Zn,[1,0,0]));let u=t.W.W.wheel;if(_t(u[0]-n.x,u[2]-n.z)<700){Ci(u[0],u[1],u[2],0,0,0,Re),Re.multiply(pe.makeRotationZ(a*.042)),s.put("p_wheel",Re,Nn,[1,0,0,0],[1,.4,0]);for(let d=0;d<16;d++){let m=t.cabP(d);s.put("p_cabin",pe.makeTranslation(...m),[[.8,.1,.15],[.1,.4,.7],[.95,.62,.1],[.15,.55,.35]][d%4],Zn,[1,.5,0])}}if(t.rings)for(let d of t.rings)d.ok||(Ci(d.x,d.y,d.z,d.h,0,0,pe),s.put("p_ring",pe,Nn,[d.on?1.5:.2,0,0,0],[1,0,0]));if(t.props)for(let d of t.props)Ci(d.x,d.y,d.z,d.h||0,0,0,pe),d.s&&pe.scale(zt(d.s,d.s,d.s)),s.put("p_"+d.n,pe,d.c||Nn,Zn,[1,0,.2]);let f=[ec(a,"z"),ec(a,"x")],p=this.sgM.instanceMatrix.array,g=this.sgC.array,v=0;for(let d of this.sig){if(_t(d[0]-n.x,d[2]-n.z)>130||v>296)continue;let m=d[3]*Math.PI/180;Ci(d[0],d[1]-.55,d[2],m,0,0,Re),s.put("p_sigbox",Re,Nn,Zn,[1,0,0]);let _=f[d[4]];for(let w=0;w<3;w++){pe.makeTranslation(0,.3-w*.3,.135).premultiply(Re),pe.toArray(p,v*16);let M=_===2-w;g.set(M?[[4,.18,.1],[4,2.1,.15],[.2,3.4,1.1]][w]:[[.12,.01,.01],[.1,.06,.01],[.01,.09,.04]][w],v*3),v++}}this.sgM.count=v,this.sgM.instanceMatrix.needsUpdate=!0,this.sgC.needsUpdate=!0}parts(t,e){let n=t.fx,s=this.pts.geometry.attributes,r=Tt.uSky.value,a=Tt.uSun.value,o=Tt.uExp.value,l=at((r.x+a.x*.25)*o*.9,.06,1),c=0;for(let u=n.length-1;u>=0;u--){let f=n[u];if(f.l-=e,f.l<=0){n.splice(u,1);continue}f.T===void 0&&(f.T=f.l+e),f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e;let p=f.l/f.T,g;if(f.t==="w")f.vy-=9*e,g=[l*.95,l,l,.75*p,0];else if(f.t==="b")g=[.7*l+.2,.9*l+.1,l,.6,1];else if(f.t==="s")f.s+=e*1.1,f.vx*=.97,f.vz*=.97,f.vy*=.97,g=[l*.45,l*.45,l*.46,.4*p,0];else if(f.t==="d")f.s+=e*.9,g=[l*.62,l*.55,l*.44,.22*p,0];else if(f.t==="h")f.vx+=ke(f.l*5+f.z)*e*.5,g=[1,.25,.42,Math.min(1,p*2),2];else if(f.t==="c")f.vy=Math.max(f.vy-5*e,-1.3),f.vx*=.985,f.vz*=.985,g=[...f.c,Math.min(1,p*3),0];else{f.vy-=3.2*e;let v=Math.pow(.35,e);f.vx*=v,f.vz*=v,g=[...f.c,p,0]}c<this.NP&&(s.position.setXYZ(c,f.x,f.y,f.z),s.cl.setXYZW(c,g[0],g[1],g[2],g[3]),s.sz.setXY(c,f.s*2,g[4]),c++)}let h=this.cam.position;if(_t(h.x-50,h.z-166)<90){let u=this.t;for(let f=0;f<90&&c<this.NP;f++){let p=f*2.39996,g=(u*.9+f*.137)%1,v=.35+g*1.5,d=6.8+g*1.9-g*g*3.9;s.position.setXYZ(c,50+Jn(p)*v,d,166+ke(p)*v),s.cl.setXYZW(c,l,l,l,.5),s.sz.setXY(c,.11,0),c++}}this.pts.geometry.setDrawRange(0,c),s.position.needsUpdate=s.cl.needsUpdate=s.sz.needsUpdate=!0,this.pts.material.uniforms.uPx.value=this.h*this.pr/(2*Math.tan(this.cam.fov*Math.PI/360))}camera(t,e){let n=t.p,s=t.A[t.me],r=this.cam,a,o,l,c=3.3,h=58,u=this.yaw,f=this.pit,p=14,g=.42,v=this.hand>0;this.hand=Math.max(0,(this.hand||0)-e);let d=s.an?s.an.J:[n.x,n.y+1,n.z];a=n.x,o=n.y+1.52,l=n.z;let m=n.veh&&t.getV(n.veh),_=(w,M,E,T,x,b,P,R=3.2)=>{let N=this.cut||t.camK!=="cine"?1:1-Math.exp(-e*R);t.camK="cine";let F=Math.max(.35,this.W.ray(T,x,b,w,M,E,.15));w=T+(w-T)*F,M=x+(M-x)*F,E=b+(E-b)*F,this.cp.lerp(zt(w,M,E),N),this.look.lerp(zt(T,x,b),N),this.fov+=(P-this.fov)*N};if(t.pose){let w=t.pose,M=t.now()-w.t0,E=w.o,T=Je(E.h),x=te(E.h),b=E.y;if(this.side===void 0||this.pn!==w.t0){this.pn=w.t0;let R=this.W.ray(E.x,b+1.4,E.z,E.x+T[0]*3,b+1.5,E.z+T[2]*3),N=this.W.ray(E.x,b+1.4,E.z,E.x-T[0]*3,b+1.5,E.z-T[2]*3);this.side=w.n==="cheek"||w.n==="hug"||w.n==="propose"?N>=R*.8?-1:1:R>=N*.8?1:-1,this.cut=1}let P=this.side;if(w.n==="selfie")_(E.x+x[0]*.98+T[0]*-.05,b+1.68,E.z+x[2]*.98+T[2]*-.05,E.x,b+1.5,E.z,50);else if(w.n==="dance"){let R=E.h+1+M*.16;_(E.x+ke(R)*3.9,b+1.7+ke(M*.3)*.3,E.z+Jn(R)*3.9,(t.A.h.an.J[0]+t.A.l.an.J[0])/2,b+1.05,(t.A.h.an.J[2]+t.A.l.an.J[2])/2,46,5)}else{let R={hug:2.2,kiss:1.75,cheek:2,five:2.8,propose:M>7?2.5:3.1}[w.n]-Math.min(.35,M*.07),N=E.h+(P>0?Math.PI/2:-Math.PI/2)+(w.n==="kiss"?-.18+M*.07:-.25+M*.09)*P,F=w.n==="propose"&&M<7?1.15:w.n==="five"?1.35:1.47;_(E.x+ke(N)*R,b+F+.12,E.z+Jn(N)*R,E.x,b+F,E.z,w.n==="kiss"?34:38,6)}}else if(n.mode==="bed"){let w=t.W.W.bed;_(w[0]+2.1-ke(this.t*.1)*.2,w[1]+1.75,w[2]+1.7,w[0]+.1,w[1]+.62,w[2]-.35,46,1.6)}else{if(t.camK="f",n.mode!=="car"&&(this.lv=null),n.mode==="car"&&m){this.lv!==m.id&&(this.lv=m.id,this.yaw=m.h);let q=m.t==="plane",G=m.t==="boat";a=m.x,o=m.y+(q?1.9:1.35),l=m.z,c=q?11:G?9:m.I.L+1.7;let K=_t(m.vx,m.vz);if(c+=at(K*.035,0,2),h=58+at(K*.38,0,18),g=0,!v&&K>1.2||q&&!v){let X=m.v<-1&&!q?m.h+Math.PI:m.h;this.yaw=re(this.yaw+re(X-this.yaw)*(1-Math.exp(-e*(q?2.4:2.9)))),this.pit+=((q?.12-m.p*.55:.15-m.p*.6)-this.pit)*(1-Math.exp(-e*2))}}else if(n.mode==="swim")o=Math.max(n.y+(n.dip>.5?.2:.75),n.y+.2),c=4,g=0;else if(n.mode==="dive")c=5.5,g=0,h=68,v||(this.yaw+=re(n.h-this.yaw)*(1-Math.exp(-e*2)),this.pit+=(.5-this.pit)*(1-Math.exp(-e*2)));else if(n.mode==="chute")c=9.5,o=n.y+3,g=0,h=64,v||(this.yaw+=re(n.h-this.yaw)*(1-Math.exp(-e*1.7)),this.pit+=(.22-this.pit)*(1-Math.exp(-e*2)));else if(n.mode==="wheel"){let q=t.cabP(n.cab);a=q[0],o=q[1]-.75,l=q[2]-.3,c=2.9,g=0}else n.mode==="sit"?(o=n.y+1.05,c=2.7,g=.2):n.mode==="cell"?c=2.6:(n.sp>4.6&&(h=63,c=3.7),!v&&n.sp>.6&&(this.yaw=re(this.yaw+re(n.h-this.yaw)*(1-Math.exp(-e*.9))*at(1-Math.abs(re(n.h-this.yaw))/2.6,0,1))));n.mode==="foot"&&this.W.roof(n.x,n.y,n.z,4.6)&&(c=Math.min(c,2.5),o+=.04,g=.3),u=this.yaw,f=this.pit,c*=this.zoom||1,this.dist+=(c-this.dist)*(1-Math.exp(-e*4));let M=Jn(f),E=-ke(u)*M,T=-Jn(u)*M,x=ke(f),b=this.tg||(this.tg=zt(a,o,l)),P=n.mode==="car"||this.cut?1:1-Math.exp(-e*22),R=this.cut?1:1-Math.exp(-e*10);b.x+=(a-b.x)*P,b.z+=(l-b.z)*P,b.y+=(o-b.y)*(n.mode==="car"&&m&&m.t==="plane"?1:R);let N=b.x-Jn(u)*g,F=b.z+ke(u)*g,I=this.W.ray(b.x,b.y,b.z,N+E*this.dist,b.y+x*this.dist,F+T*this.dist,.22);n.mode==="car"&&m&&m.t==="plane"&&(I=1),this.kk=I<(this.kk||1)?I:(this.kk||1)+(I-(this.kk||1))*(1-Math.exp(-e*3)),I=Math.max(.12,this.kk),this.cp.set(b.x+(N-b.x+E*this.dist)*I,b.y+x*this.dist*I,b.z+(F-b.z+T*this.dist)*I);let z=this.W.ground(this.cp.x,this.cp.z)+.25;this.cp.y<z&&(this.cp.y=z);let V=n.mode==="swim"?n.wl:0;(n.mode!=="swim"||n.dip<.5)&&this.cp.y<V+.35&&this.W.ground(this.cp.x,this.cp.z)<V-.3&&Math.abs(n.y-V)<12&&(this.cp.y=V+.35),this.look.set(b.x+(N-b.x)*I,b.y,b.z+(F-b.z)*I),this.fov+=(h-this.fov)*(1-Math.exp(-e*4))}if(r.position.copy(this.cp),t.shake>0){t.shake=Math.max(0,t.shake-e*1.6);let w=t.shake*t.shake*.25;r.position.x+=(Math.random()-.5)*w,r.position.y+=(Math.random()-.5)*w}r.lookAt(this.look),m&&m.t==="plane"&&!t.pose&&r.rotateZ(-m.r*-.35),(Math.abs(r.fov-this.fov)>.02||this.ca!==r.aspect)&&(r.fov=this.fov,this.ca=r.aspect,r.updateProjectionMatrix()),r.updateMatrixWorld(),this.fw=r.getWorldDirection(this.fw||zt()),this.cut=0,t.camYaw=Math.atan2(this.fw.x,this.fw.z)}menu(t,e){t.S.off0=1;let n=this.t*.035,s=this.cam;this.fr=(this.fr||0)+1,this.t+=e,Tt.uTime.value=this.t,Jh(17.55),s.position.set(30+ke(n)*120,26+ke(n*.7)*6,330+Jn(n)*26),s.lookAt(20,16,120),(this.cam.fov!==50||this.ca!==s.aspect)&&(s.fov=this.fov=50,this.ca=s.aspect,s.updateProjectionMatrix()),s.updateMatrixWorld(),this.cp.copy(s.position),this.fw=s.getWorldDirection(this.fw||zt()),Tt.uCam.value.copy(s.position),Tt.uUnder.value=0,Tt.uFogD.value=.001,this.W.cull(s.position,900,1),this.models.begin(),this.crowd.begin(),this.cars(t,e),this.models.end(),this.crowd.end(),this.sea.material.uniforms.uO.value.set(s.position.x,0,s.position.z),(!this.msh||this.fr%600===0)&&(this.ss.full(),this.msh=1),this.ds.render(zt(s.position.x,-50,s.position.z));let r=this.r;r.setRenderTarget(null),r.clear(),r.render(this.scene,s)}frame(t,e){this.fr=(this.fr||0)+1,this.t+=e,Tt.uTime.value=this.t,Jh(t.hour()),this.camera(t,e);let n=this.cam.position;Tt.uCam.value.copy(n);let s=t.W.W.pool,r=n.x>s[0]&&n.x<s[2]&&n.z>s[1]&&n.z<s[3]?4.02:0;Tt.uUnder.value=n.y<r-.02&&this.W.ground(n.x,n.z)<r-.3?1:0,Tt.uFogD.value=Tt.uUnder.value?.02:Gn(.00115,9e-4,at(n.y/120,0,1)),this.W.cull(n,[520,900,1300][this.level]+n.y*3,[.62,1,1.3][this.level]),this.models.fo=this.crowd.fo=t.pose?{x:t.pose.o.x,y:t.pose.o.y,z:t.pose.o.z}:{x:t.p.x,y:t.p.y,z:t.p.z},this.models.begin(),this.crowd.begin(),this.people(t,e),this.npcs(t,e),this.cars(t,e),this.models.end(),this.crowd.end(),this.parts(t,e);let a=t.mark;if(this.beam.visible=!!a&&!t.pose,a){let c=_t(a.x-n.x,a.z-n.z),h=at(c*.012,a.r?a.r*.5:.7,4);this.beam.scale.set(h,at(c*.22,5,60),h),this.beam.position.set(a.x,a.y+this.beam.scale.y/2,a.z)}this.sea.material.uniforms.uO.value.set(n.x,0,n.z),this.cut0!==1?(this.ss.full(),this.cut0=1):this.ss.update();let o=t.pose?zt(t.pose.o.x,t.pose.o.y+.8,t.pose.o.z):zt(t.p.x,t.p.y+.5,t.p.z);t.p.mode==="bed"&&(o.y=8),this.ds.span=13,this.ds.render(o);let l=this.r;l.setRenderTarget(null),l.clear(),l.render(this.scene,this.cam)}};var W_="https://uitwqjlrogdzrbtygcaa.supabase.co",q_="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",uc=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(W_,q_,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("hayat-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&(this.send("ping",performance.now()),this.best&&(this.best*=1.01))},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",[e,Date.now()]);return}if(t==="pong"){let n=(performance.now()-e[0])/1e3;if(this.rtt=this.rtt*.6+n*.4,this.me==="l"){let s=e[1]+n*500-Date.now();(this.best===void 0||n<this.best*1.15)&&(this.best=n,this.off=this.off===void 0?s:this.off*.5+s*.5)}return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){if(/^testroom/.test(this.room))return null;try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){if(!/^testroom/.test(this.room))try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};var ue,Ii,pc,ps,ap,hu,fc,Zi,uu={},ie={vol:1,music:1,unlock(){if(ue){ue.state==="suspended"&&ue.resume();return}try{ue=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ii=ue.createGain(),Ii.gain.value=this.vol;let i=ue.createDynamicsCompressor();Ii.connect(i),i.connect(ue.destination),pc=ue.createBuffer(1,ue.sampleRate*2,ue.sampleRate);let t=pc.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;ap=op("lowpass",420),hu=op("bandpass",700);let e=n=>{let s=ue.createOscillator(),r=ue.createBiquadFilter(),a=ue.createGain();return s.type=n,r.type="lowpass",r.frequency.value=400,a.gain.value=0,s.connect(r),r.connect(a),a.connect(Ii),s.start(),{o:s,f:r,g:a}};ps=[e("sawtooth"),e("square")],fc=e("triangle"),fc.f.frequency.value=2200,Zi=ue.createGain(),Zi.gain.value=0,Zi.connect(Ii)},set(i){this.vol=i,Ii&&(Ii.gain.value=i)},play(i,t=.5,e=0){if(!ue||!this.vol)return;let n=ue.currentTime;if(uu[i]&&n-uu[i]<(i==="skid"?.16:i==="crash"?.15:.05))return;uu[i]=n;let s=fu[i];s&&t>.01&&s(n,t,e)},frame(i){if(!ue)return;let t=ue.currentTime,e=.08,n=i.eng;if(n){let s=n.plane?46+n.r*60:n.boat?38+n.r*60:34+n.r*95;ps[0].o.frequency.setTargetAtTime(s,t,e),ps[1].o.frequency.setTargetAtTime(s*.5,t,e),ps[0].f.frequency.setTargetAtTime(240+n.r*900+n.t*500,t,e),ps[0].g.gain.setTargetAtTime(.05+n.t*.05+n.r*.03,t,e),ps[1].g.gain.setTargetAtTime(.05,t,e)}else ps[0].g.gain.setTargetAtTime(0,t,e),ps[1].g.gain.setTargetAtTime(0,t,e);ap.g.gain.setTargetAtTime(i.sea*(.1+.05*Math.sin(t*.7)),t,.3),hu.g.gain.setTargetAtTime(i.wind*.22,t,.2),hu.f.frequency.setTargetAtTime(500+i.wind*900,t,.2),fc.g.gain.setTargetAtTime(i.siren*.05,t,.1),fc.o.frequency.setTargetAtTime(700+330*Math.sin(t*4.2),t,.05),Zi.gain.setTargetAtTime(this.music?i.music*.5:0,t,.8),i.music>0&&this.music&&Y_(t,i.waltz),i.bird&&Math.random()<.004&&fu.bird(t,.05,Math.random()*2-1),i.cricket&&Math.random()<.012&&fu.cricket(t,.02,Math.random()*2-1)}};function op(i,t){let e=ue.createBufferSource(),n=ue.createBiquadFilter(),s=ue.createGain();return e.buffer=pc,e.loop=!0,n.type=i,n.frequency.value=t,s.gain.value=0,e.connect(n),n.connect(s),s.connect(Ii),e.start(),{f:n,g:s}}var cp=(i,t)=>{if(!ue.createStereoPanner)return t||Ii;let e=ue.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,i||0)),e.connect(t||Ii),e},fn=(i,t,e,n,s,r,a,o=1)=>{let l=ue.createBufferSource(),c=ue.createBiquadFilter(),h=ue.createGain();l.buffer=pc,c.type=n,c.Q.value=o,c.frequency.setValueAtTime(s,i),r&&c.frequency.exponentialRampToValueAtTime(r,i+e),h.gain.setValueAtTime(t,i),h.gain.exponentialRampToValueAtTime(5e-4,i+e),l.connect(c),c.connect(h),h.connect(cp(a)),l.start(i,Math.random()),l.stop(i+e+.02)},Se=(i,t,e,n,s,r="sine",a=0,o,l=.005)=>{let c=ue.createOscillator(),h=ue.createGain();c.type=r,c.frequency.setValueAtTime(n,i),s&&c.frequency.exponentialRampToValueAtTime(s,i+e),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(t,i+l),h.gain.exponentialRampToValueAtTime(4e-4,i+e),c.connect(h),h.connect(cp(a,o)),c.start(i),c.stop(i+e+.02)},fu={step:(i,t,e)=>{fn(i,t*.5,.07,"lowpass",900,250,e),Se(i,t*.25,.05,110,60,"sine",e)},splash:(i,t,e)=>{fn(i,t*.5,.5,"bandpass",1500,400,e,.7),fn(i+.06,t*.25,.7,"highpass",2500,1200,e)},door:(i,t,e)=>{fn(i,t*.5,.09,"lowpass",500,120,e),Se(i,t*.4,.1,95,50,"sine",e)},crash:(i,t,e)=>{fn(i,t,.35,"lowpass",2600,200,e),fn(i+.03,t*.4,.5,"highpass",3e3,5e3,e),Se(i,t*.8,.2,90,35,"sine",e)},thud:(i,t,e)=>{Se(i,t,.18,100,40,"sine",e),fn(i,t*.5,.12,"lowpass",700,150,e)},skid:(i,t,e)=>fn(i,t*.22,.22,"bandpass",1150+Math.random()*200,0,e,7),horn:(i,t,e)=>{Se(i,t*.2,.42,392,0,"sawtooth",e),Se(i,t*.2,.42,494,0,"sawtooth",e)},ding:(i,t,e)=>{Se(i,t*.3,.9,1046,0,"sine",e),Se(i+.12,t*.25,1.1,1318,0,"sine",e)},cash:(i,t)=>{Se(i,t*.2,.1,1500,0,"triangle"),Se(i+.07,t*.25,.4,2e3,0,"triangle")},eat:(i,t,e)=>{for(let n=0;n<4;n++)fn(i+1.4+n*.3,t*.4,.08,"bandpass",1800,700,e,2)},sip:(i,t,e)=>fn(i+1,t*.2,.5,"bandpass",2600,3600,e,5),chute:(i,t,e)=>{fn(i,t,.5,"lowpass",500,1800,e),Se(i+.3,t*.6,.25,80,40,"sine",e)},wind:(i,t)=>fn(i,t*.5,1.2,"bandpass",400,1400),lift:(i,t,e)=>{Se(i,t*.2,.5,180,240,"triangle",e)},fry:(i,t,e)=>{for(let n=0;n<26;n++)fn(i+n*.16+Math.random()*.1,t*.16,.12,"highpass",3800,5200,e)},jail:(i,t)=>{Se(i,t*.5,.9,220,215,"square"),fn(i,t*.5,.2,"bandpass",2400,1800,0,6)},win:(i,t)=>[523,659,784,1046].forEach((e,n)=>{Se(i+n*.11,t*.25,.9,e,0,"triangle"),Se(i+n*.11,t*.08,.9,e*2,0,"sine")}),boom:(i,t,e)=>{fn(i+.12,t*.7,1.1,"lowpass",500,60,e);for(let n=0;n<8;n++)fn(i+.5+Math.random()*.8,t*.1,.05,"highpass",4e3,0,e)},bird:(i,t,e)=>{let n=2600+Math.random()*1400;for(let s=0;s<2+Math.random()*3;s++)Se(i+s*.13,t,.1,n,n*(1.2+Math.random()*.3),"sine",e)},cricket:(i,t,e)=>{for(let n=0;n<4;n++)Se(i+n*.05,t,.035,4300,0,"sine",e)},tap:(i,t)=>Se(i,t*.12,.05,700,500,"triangle"),msg:(i,t)=>{Se(i,t*.2,.15,880,0),Se(i+.1,t*.2,.3,1175,0)}},Ji=0,du=0,X_=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,220,246.9]],lp=[440,493.9,523.3,587.3,659.3,783.9,880],dc=3;function Y_(i,t){for(Ji<i&&(Ji=i+.05);Ji<i+.3;){let e=t?.3:.34,n=t?6:8,s=X_[(du/n|0)%4],r=du%n;r===0&&s.forEach(a=>Se(Ji,.045,e*n*1.1,a,0,"sine",0,Zi,.25)),r===0&&Se(Ji,.13,.8,s[0]/2,0,"triangle",0,Zi),Se(Ji,.05,.7,s[r%3]*(r%2?2:1),0,"triangle",-.3,Zi),Math.random()<(t?.62:.42)&&(dc=Math.max(0,Math.min(6,dc+(Math.random()*5|0)-2)),Se(Ji,.075,1.1,lp[dc],0,"triangle",.3,Zi),Se(Ji,.02,.7,lp[dc]*2,0,"sine",.3,Zi)),du++,Ji+=e}}var kt=i=>document.querySelector(i),_s=new URLSearchParams(location.search),vu=_s.has("test");window.__test=vu;var Ie={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},Pa=_s.get("room")||Ie.get("mk_room"),Ze=_s.get("p")||Ie.get("mk_me")||null,mp=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches,ys=_s.has("q")?+_s.get("q"):Ie.get("hayat_g")!==null?+Ie.get("hayat_g"):mp?0:1;Ie.get("hayat_try")!==null&&!_s.has("q")&&(ys=Math.max(0,+Ie.get("hayat_try")-1),Ie.set("hayat_g",ys));var hp=14;_s.has("q")||Ie.set("hayat_try",ys);var _c=()=>Ie.set("hayat_try",null);addEventListener("pagehide",_c);var se=new cc(kt("#c"),ys),Ir=!1,Xs=0,Ys=0,D,qe,vs=!1,gp=0;kt("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),Ie.set("hayat_g",Math.max(0,ys-1)),_c(),window.__diag("hayat","context lost lvl "+ys),D&&D.store(),location.reload()});function xp(){let i=innerWidth,t=innerHeight;Ir=t>i*1.05;let e=kt("#app").style;Xs=Ir?t:i,Ys=Ir?i:t,e.width=Xs+"px",e.height=Ys+"px",e.transformOrigin="0 0",e.transform=Ir?`translateX(${i}px) rotate(90deg)`:"",se.size(Xs,Ys)}addEventListener("resize",xp);var yc=i=>Ir?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY];function J_(){if(!(!mp||vu))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var Js={x:0,y:0,r:0,d:0,t:0,b:0},nn={},Lr=null,Ia=[0,0],Dr=null,gc=[0,0],xc=0,vp=0,_p=0,yp=0,Mp=0,xs=kt("#joy"),Sp=kt("#joy i"),Da=kt("#lz"),Na=kt("#look"),bp=(i,t)=>{let e=(i-Ia[0])/46,n=(t-Ia[1])/46,s=_t(e,n);s>1&&(e/=s,n/=s),Js.x=Math.abs(e)<.1?0:e,Js.y=Math.abs(n)<.1?0:-n,Sp.style.transform=`translate(${e*38}px,${n*38}px)`};Da.addEventListener("pointerdown",i=>{if(Lr!==null)return;ie.unlock(),Lr=i.pointerId;try{Da.setPointerCapture(Lr)}catch{}let[t,e]=yc(i);Ia=[at(t,70,Xs*.42),at(e,90,Ys-66)],xs.style.left=Ia[0]-62+"px",xs.style.top=Ia[1]-62+"px",xs.style.bottom="auto",xs.classList.add("on"),bp(t,e)});Da.addEventListener("pointermove",i=>{i.pointerId===Lr&&bp(...yc(i))});var wp=i=>{i.pointerId===Lr&&(Lr=null,Js.x=Js.y=0,Sp.style.transform="",xs.classList.remove("on"),xs.style.left=xs.style.top=xs.style.bottom="")};Da.addEventListener("pointerup",wp);Da.addEventListener("pointercancel",wp);Na.addEventListener("pointerdown",i=>{if(ie.unlock(),Dr===null){Dr=i.pointerId,gc=yc(i);try{Na.setPointerCapture(Dr)}catch{}}});Na.addEventListener("pointermove",i=>{if(i.pointerId!==Dr)return;let[t,e]=yc(i);se.yaw=re(se.yaw-(t-gc[0])*.0062),se.pit=at(se.pit+(e-gc[1])*.0046,-.55,1.25),se.hand=2.2,gc=[t,e]});var Tp=i=>{i.pointerId===Dr&&(Dr=null)};Na.addEventListener("pointerup",Tp);Na.addEventListener("pointercancel",Tp);addEventListener("wheel",i=>{se.zoom=at((se.zoom||1)*(1+Math.sign(i.deltaY)*.08),.6,1.8)},{passive:!0});var Ua=(i,t)=>{let e=kt(i);e.addEventListener("pointerdown",s=>{s.preventDefault(),ie.unlock();try{e.setPointerCapture(s.pointerId)}catch{}e.classList.add("dn"),t(1)});let n=()=>{e.classList.remove("dn"),t(0)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)};Ua("#bJ",i=>i&&D.jump(D.p));Ua("#bG",i=>vp=i);Ua("#bK",i=>_p=i);Ua("#bH",i=>yp=i);Ua("#bU",i=>Mp=i);kt("#bR").addEventListener("pointerdown",i=>{i.preventDefault(),xc=!xc,kt("#bR").classList.toggle("tg",!!xc)});addEventListener("keydown",i=>{if(!(i.repeat||!D||!vs)){if(nn[i.code]=1,ie.unlock(),i.code==="Space"&&D.p.mode==="foot"&&D.jump(D.p),i.code==="KeyE"||i.code==="Enter"){let t=La.find(e=>e.big===1)||La[0];t&&!Un.open&&t.fn()}if(i.code==="KeyF"&&!Un.open){let t=La.find(e=>e.id==="love");t&&t.fn()}i.code==="Escape"&&Un.close(),i.code==="KeyM"&&Un.map(),i.code==="KeyP"&&Un.phone()}});addEventListener("keyup",i=>{nn[i.code]=0});addEventListener("blur",()=>{for(let i in nn)nn[i]=0});function Ep(){let i=(nn.KeyD||nn.ArrowRight?1:0)-(nn.KeyA||nn.ArrowLeft?1:0),t=(nn.KeyW||nn.ArrowUp?1:0)-(nn.KeyS||nn.ArrowDown?1:0),e={x:Js.x||i,y:Js.y||t,r:xc||nn.ShiftLeft,d:Mp||nn.KeyC,t:vp-_p,b:yp||nn.Space&&D.p.mode==="car"};if(D.p.mode==="car"){let n=D.getV(D.p.veh);n&&n.t==="plane"?(nn.ShiftLeft&&(e.t=1),nn.KeyC&&(e.t=-1)):t&&!Js.y&&(e.t=t)}return Un.block?{x:0,y:0,r:0,d:0,t:0,b:0}:window.__in?{...e,...window.__in}:e}var La=[],up="",Un=window.__ui={open:null,block:0,close(){kt("#pop").innerHTML="",this.open=null,this.block=0,D&&D.p.act==="phone"&&(D.p.act=null),D&&(D.p.up=null)},pop(i,t="",e=""){this.close();let n=document.createElement("div");return n.className="sc "+t,e&&(n.id=e),n.innerHTML=i,kt("#pop").appendChild(n),this.open=n,this.block=1,n.addEventListener("click",s=>{(s.target===n||s.target.closest(".x"))&&(ie.play("tap"),this.close())}),n},sheet(i,t,e,n=""){return this.pop(`<div><div class="hd"><div><h2>${i}</h2><p>${t}</p></div><div class="rw"><span class="mo">${D.S.money} ليرة</span><button class="x">✕</button></div></div>${e}${n}</div>`)},grid(i){return'<div class="gr">'+i.map((t,e)=>`<button class="it ${t.on?"on":""}" data-i="${e}" ${t.off?"disabled":""}><b>${t.n}</b><small>${t.s||""}</small>${t.p!==void 0?`<em>${t.p?t.p+" ليرة":"ببلاش"}</em>`:""}</button>`).join("")+"</div>"},wire(i,t){i.querySelectorAll("[data-i]").forEach(e=>e.addEventListener("click",()=>{ie.play("tap"),t[+e.dataset.i].f()}))},toast(i){if(!i)return;let t=document.createElement("div");t.textContent=i;let e=kt("#ts");for(e.appendChild(t);e.children.length>3;)e.firstChild.remove();setTimeout(()=>t.remove(),2600+i.length*45)},big(i,t,e=3200){let n=kt("#bg");n.children[0].textContent=i,n.children[1].textContent=t||"",n.classList.add("on"),clearTimeout(this.bt),this.bt=setTimeout(()=>n.classList.remove("on"),e)},shop(i){let t=ic[i],e=_t(D.p.x-D.q.x,D.p.z-D.q.z)<7,n=t.l.map(s=>({n:un[s].n,s:e?"لاثنينكم":"إلك",p:un[s].pr*(e?2:1),off:D.S.money<un[s].pr,f:()=>{this.close(),D.buyFood(s)}}));this.wire(this.sheet(t.n,t.say,this.grid(n)),n)},market(){let i=["water","fruit","falafel","kunafa"].map(t=>({n:un[t].n+" للبيت",s:"عندكم "+(D.S.bag[t]||0),p:un[t].pr,off:D.S.money<un[t].pr,f:()=>{D.op("buy","bag",t,un[t].pr,1),ie.play("cash"),setTimeout(()=>this.open&&this.market(),120)}}));i.push({n:"باقة ورد",s:"هدية ل"+xe[D.q.k],p:40,off:D.S.money<40,f:()=>{D.op("money",-40),this.close(),D.p.item="bouquet",D.gift=1,D.toast("قرّب[/ي] من "+xe[D.q.k]+" وقدم[/ي] الورد")}}),this.wire(this.sheet("سوبرماركت الحي","اللي بتشتروه بتلاقوه بالبراد، وبتقدروا تاكلوه وأنتوا قاعدين",this.grid(i)),i)},fridge(){let i=Object.keys(D.S.bag).filter(t=>D.S.bag[t]>0&&un[t]).map(t=>({n:un[t].n,s:"باقي "+D.S.bag[t],f:()=>{D.op("bag",t,-1),this.close(),D.eat(t)}}));i.push({n:"مي باردة",s:"من الحنفية",f:()=>{this.close(),D.eat("water")}},{n:"لقمة سريعة",s:"شي خفيف",f:()=>{this.close(),D.eat("falafel")}}),this.wire(this.sheet("البراد","شو نفسك فيه؟",this.grid(i)),i)},wear(i){let t=[];for(let e in lu){let n=e[0]===Ze,s=D.S.own.includes(e),[r,a]=lu[e];!i&&(!s||!n)||t.push({n:r,s:n?s?"عندك":"إلك":s?"عند "+xe[e[0]]:"هدية ل"+xe[e[0]],p:s?void 0:a,on:D.S.wear[e[0]]===e,off:!s&&D.S.money<a||s&&!n,f:()=>{Wi(e),s?D.op("wear",e):(D.op("buy","wear",e,a),ie.play("cash")),this.close(),D.toast("نعيماً!")}})}this.wire(this.sheet(i?"بوتيك مرسى":"الخزانة",i?"بتلبسوه فوراً، وبيضل بخزانتكم":"غيّر[/ي] ملابسك".replace("[/ي]",Ze==="l"?"ي":""),this.grid(t)),t)},jewel(){let i=D.S,t=[{n:"خاتم بحجر أزرق",s:i.ring?"معكم":"للسؤال الكبير",p:i.ring?void 0:2500,off:i.ring||i.money<2500,f:()=>{D.op("buy","ring","",2500),ie.play("cash"),this.close(),D.toast("الخاتم بالجيبة. لا تحكي لحدا")}}];this.wire(this.sheet("مجوهرات لؤلؤة","خد وقتك، هاي مش شغلة كل يوم",this.grid(t)),t)},cars(i="hatch",t=Xi[0]){let e=["hatch","sedan","van","pickup","suv","sport"],n=e.map(r=>({n:Sn[r].n,s:Sn[r].say+"، "+Math.round(Sn[r].vm*3.6)+" كم/س",p:Sn[r].price,on:r===i,f:()=>this.cars(r,t)})),s=this.sheet("معرض الميناء","اختاروا السيارة واللون",this.grid(n),`<div class="sw">${Xi.map(r=>`<button data-c="${r}" class="${r===t?"on":""}" style="background:${r}" aria-label="لون"></button>`).join("")}</div><button class="go" ${D.S.money<Sn[i].price?"disabled":""}>${D.S.money<Sn[i].price?"ناقصكم "+(Sn[i].price-D.S.money)+" ليرة":"اشتروا "+Sn[i].n}</button>`);this.wire(s,n),s.querySelectorAll("[data-c]").forEach(r=>r.onclick=()=>this.cars(i,r.dataset.c)),s.querySelector(".go").onclick=()=>{D.op("buy","car",i,Sn[i].price,t),ie.play("cash"),this.close()}},jobs(){let i=D.S.job,t=Object.keys(fs).map(r=>({n:fs[r].n,s:fs[r].d,p:fs[r].pay,on:i&&i.k===r,off:!!i,f:()=>{this.close(),D.op("job",r)}})),e=ve[D.S.m]&&ve[D.S.m].steps[D.S.s].job,n=this.sheet("شغل",i?"في شغل ماشي هلأ":"اختاروا شغلة، والأجرة إلكم الاثنين",this.grid(t),i&&!e?'<button class="go s">ألغي الشغل</button>':"");this.wire(n,t);let s=n.querySelector(".go");s&&(s.onclick=()=>{D.op("nojob"),this.close()})},love(){let i=D.S,t=[{n:D.hold?"اتركوا الإيد":"امسك الإيد",f:()=>D.ask("hold")},...["hug","kiss","cheek","dance","five","selfie"].map(n=>({n:cu[n],f:()=>D.ask(n)}))];i.ring&&!i.wed&&t.push({n:Ze==="h"?"اطلب إيدها":"خليه يطلب إيدي",f:()=>D.ask("propose")}),D.gift&&t.push({n:"قدّم الورد",f:()=>{D.gift=0,D.p.item=null,D.op("love",3),D.hearts("x"),D.solo?(D.q.item="bouquet",setTimeout(()=>{D.q.item==="bouquet"&&(D.q.item=null)},4e4)):qe.send("gift",1)}});let e=this.pop("<div>"+this.grid(t)+"</div>","","lvm");e.style.pointerEvents="auto",this.block=0,this.wire(e,t.map(n=>({f:()=>{this.close(),n.f()}})))},asked(i){let t=xe[D.q.k],e=i==="hold"?"مدّ إيده":cu[i],n=this.pop(`<div style="text-align:center"><h2>${t}: ${i==="hold"?"نمسك إيد بعض؟":i==="propose"?"في سؤال مهم...":e+"؟"}</h2><div class="rw"><button class="go">أكيد</button><button class="go s">مش هلأ</button></div></div>`);ie.play("msg");let s=n.querySelectorAll(".go"),r=setTimeout(()=>{this.open===n&&(this.close(),D.answer(i,0))},8e3);s[0].onclick=()=>{clearTimeout(r),this.close(),D.answer(i,1)},s[1].onclick=()=>{clearTimeout(r),this.close(),D.answer(i,0)}},ride(i){let t=this.pop(`<div style="text-align:center"><h2>${xe[D.q.k]} ركب تاكسي</h2><p>بتلحقه بنفس التاكسي؟</p><div class="rw"><button class="go">يلا</button><button class="go s">لا</button></div></div>`),e=t.querySelectorAll(".go");e[0].onclick=()=>{this.close(),"foot sit".includes(D.p.mode)&&D.fade(()=>{let n=D.W.floor(i[0]+1,i[1],D.W.ground(i[0]+1,i[1])+.6,.8);D.tp(D.p,i[0]+1,n,i[1])},"تاكسي")},e[1].onclick=()=>this.close()},phone(){let i=D.S,t=[{n:"تاكسي",s:"15 ليرة لأي مكان",f:()=>this.taxi()},{n:"شغل",s:"توصيل، تاكسي، طيران",f:()=>this.jobs()},{n:"الخريطة",s:"وين أروح",f:()=>this.map()},{n:"الصور",s:"سيلفياتكم",f:()=>this.album()},{n:"القصة",s:i.m>=ve.length?"خلصت، والحياة مكملة":"مهمة "+(i.m+1)+" من "+ve.length,f:()=>this.story()},{n:"سياراتي",s:i.cars.length?i.cars.length+" سيارة، توصل لعندك بـ 30":"لسا ما اشتريتوا",off:!i.cars.length,f:()=>this.garage()},{n:"علاقتكم",s:Cr[D.lv()]+(i.wed?"، ومخطوبين":""),f:()=>{}}];D.p.up=D.p.mode==="foot"||D.p.mode==="sit"?"phone":null;let e=D.p.up,n=this.sheet("التلفون",Ap(D.hour()),this.grid(t));D.p.up=e,this.wire(n,t)},taxi(){let i=np.map(([t,e,n])=>({n:t,s:Math.round(_t(e-D.p.x,n-D.p.z))+" متر",f:()=>{this.close(),D.taxi(e,n)}}));this.wire(this.sheet("تاكسي","لوين؟",this.grid(i)),i)},garage(){let i=D.S.cars.map(t=>({n:Sn[t.t].n,s:"السايق بيجيبها لأقرب موقف",p:30,off:D.S.money<30,f:()=>{this.close();let e=D.getV("o"+t.id);if(!e||e.drv)return D.toast("السيارة مع حدا هلأ");let n=D.spot(D.p.x,D.p.z);D.op("money",-30),Object.assign(e,{x:n[0],y:n[1],z:n[2],h:n[3],v:0,vx:0,vz:0,free:0,fuel:Math.max(.3,e.fuel)}),D.sendV(e),D.way=[n[0],n[2]],D.toast("صارت بموقف قريب، علّمناها عالخريطة")}}));this.wire(this.sheet("سياراتي","",this.grid(i)),i)},story(){let i=D.S;this.sheet("القصة","كل مهمة بتفتح اللي بعدها",'<div class="gr">'+ve.map((t,e)=>`<div class="it ${e===i.m?"on":""}" style="${e>i.m?"opacity:.45":""}"><b>${e>i.m?"...":t.n}</b><small>${e<i.m?"خلصت":e===i.m?t.steps[i.s].t:"لسا"}</small></div>`).join("")+"</div>")},album(){let i=JSON.parse(Ie.get("hayat_pics")||"[]");this.sheet("الصور",i.length?"محفوظة على هالتلفون بس":"لسا ما في صور. زر القلب وبعدين سيلفي",'<div class="al">'+i.map(t=>`<img src="${t}" alt="سيلفي">`).join("")+"</div>")},done(i,t){this.big(i.n,"خلصت المهمة، +"+i.pay+" ليرة",3600),setTimeout(()=>t?this.call(t):this.big("حياتنا","هاي نهاية القصة، والمدينة إلكم",6e3),4200)},call(i){ie.play("msg");let t=this.pop(`<div><p style="margin:0">${i.who}</p><h2>${i.n}</h2><p style="font-size:16.5px;color:var(--txt);margin-top:8px">${i.say}</p><button class="go x" style="width:100%;height:auto">يلا</button></div>`);return this.block=0,t},opts(){let i=["خفيف","متوسط","عالي"].map((e,n)=>({n:e,on:n===ys,f:()=>{Ie.set("hayat_g",n),_c(),D.store(),location.reload()}})),t=[...i,{n:ie.vol?"الصوت شغال":"الصوت مطفي",on:!!ie.vol,f:()=>{ie.set(ie.vol?0:1),Ie.set("hayat_vol",ie.vol),this.opts()}},{n:ie.music?"الموسيقى شغالة":"الموسيقى مطفية",on:!!ie.music,f:()=>{ie.music=ie.music?0:1,Ie.set("hayat_mus",ie.music),this.opts()}},{n:"علقت؟ رجعني للبيت",f:()=>{this.close(),D.fade(()=>{D.wanted&&D.wanted.who===Ze?D.toast("مش وأنت مطلوب"):D.tp(D.p,304,null,146)})}}];this.wire(this.sheet("الإعدادات","الرسم خفيف ومتوسط وعالي. إذا بطّأ التلفون، خليه خفيف",this.grid(t)),t)},map(){let i=this.pop('<canvas></canvas><button class="x">✕</button><div class="tx">اضغطوا على أي مكان لتحطوا علامة</div>',"","mapw"),t=i.querySelector("canvas"),e=Math.min(Ys,Xs),n=Math.min(2,devicePixelRatio||1);t.width=t.height=e*n,t.style.width=t.style.height=e+"px";let s=()=>{this.open===i&&(Rp(t.getContext("2d"),t.width,512,512,t.width/1024,0,1),setTimeout(s,300))};s(),t.addEventListener("click",r=>{let a=t.getBoundingClientRect(),o,l;Ir?(o=(r.clientY-a.top)/a.height,l=1-(r.clientX-a.left)/a.width):(o=(r.clientX-a.left)/a.width,l=(r.clientY-a.top)/a.height),D.way=[o*1024-512,l*1024-512],ie.play("tap")})}},Ap=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return(t+11)%12+1+":"+String(e).padStart(2,"0")+(t<12?" ص":" م")},vc=new Image;vc.src="assets/map.webp";var fp={market:"م",cars:"س",fuel:"ب",police:"ش",cafe:"ق",airport:"ط",wheel:"د",marina:"ر",lift0:"ا",dance:"ح",clothes:"ل",jewel:"خ"};function Z_(i){let t=Yi(D.p.x,D.p.z),e=Yi(i.x,i.z),n=[[D.p.x,D.p.z]];if(_t(i.x-D.p.x,i.z-D.p.z)>60){let s=Ta(t,e).map(a=>Xn(...a));s.length>1&&(s[1][0]-s[0][0])*(D.p.x-s[0][0])+(s[1][1]-s[0][1])*(D.p.z-s[0][1])>0&&s.shift();let r=D.W.W.roads;n.push(...s),i.x<-230&&i.z<130?n.push(...r.mount[0].filter((a,o)=>o%5===0).map(a=>[a[0],a[2]])):i.x<-230&&n.push(...r.cape[0].filter((a,o)=>o%5===0).map(a=>[a[0],a[2]]))}return n.push([i.x,i.z]),n}var pu=null,dp=0;function Rp(i,t,e,n,s,r,a){i.setTransform(1,0,0,1,0,0),i.fillStyle="#1c5a6a",i.fillRect(0,0,t,t),i.translate(t/2,t/2),i.rotate(r),a?i.translate(-t/2,-t/2):i.translate(-(e+512)*s,-(n+512)*s),vc.complete&&vc.width&&i.drawImage(vc,0,0,1024*s,1024*s);let o=p=>(p+512)*s,l=p=>(p+512)*s,c=D.mark||D.way&&{x:D.way[0],z:D.way[1]};c&&(performance.now()-dp>800&&(dp=performance.now(),pu=Z_(c)),pu&&(i.strokeStyle="#ffb84a",i.lineWidth=a?t/180:7,i.lineJoin="round",i.beginPath(),pu.forEach((p,g)=>g?i.lineTo(o(p[0]),l(p[1])):i.moveTo(o(p[0]),l(p[1]))),i.stroke()));let h=(p,g,v,d,m)=>{i.save(),i.translate(o(p),l(g)),i.rotate(-r),i.fillStyle=d,i.beginPath(),i.arc(0,0,v,0,7),i.fill(),i.lineWidth=v*.22,i.strokeStyle="#0c1f26",i.stroke(),m&&(i.fillStyle="#0c1f26",i.font=`800 ${v*1.35}px Changa`,i.textAlign="center",i.textBaseline="middle",i.fillText(m,0,v*.1)),i.restore()},u=a?t/62:11,f={};for(let p of D.pts)fp[p.t]&&!f[p.t]&&(f[p.t]=1,h(p.p[0],p.p[2],u*.8,"#fff8ec",fp[p.t]));h(304,152,u*.8,"#3fc1b8","ب");for(let p of D.town.cops)h(p.x,p.z,u*.6,"#4a7dff");for(let p of D.veh)p.own==="us"&&h(p.x,p.z,u*.5,"#8be37a");D.way&&h(D.way[0],D.way[1],u*.8,"#ff6f7d"),D.mark&&h(D.mark.x,D.mark.z,u*.95,"#ffb84a","!"),h(D.q.x,D.q.z,u*.7,D.q.k==="l"?"#ff8fae":"#6bb8ff"),i.save(),i.translate(o(D.p.x),l(D.p.z)),i.rotate(Math.PI-D.p.h),i.fillStyle="#fff",i.strokeStyle="#0c1f26",i.lineWidth=u*.2,i.beginPath(),i.moveTo(0,-u),i.lineTo(u*.72,u*.8),i.lineTo(0,u*.42),i.lineTo(-u*.72,u*.8),i.closePath(),i.fill(),i.stroke(),i.restore()}var Ca=0,$_='<path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z"/>',ms=(i,t)=>kt(i).classList.toggle("hide",!t);function Cp(i){Ca-=i;let t=D.p,e=t.mode==="car"?D.getV(t.veh):null;if(Ca>0)return;Ca=.1,kt("#hud").classList.toggle("cine",!!D.pose||t.mode==="bed");let n=D.acts();La=n,t.mode==="bed"&&kt("#hud").classList.toggle("cine",D.q.mode==="bed");let s=n.map(h=>h.id+h.n+(h.big||0)).join("|");if(s!==up){up=s;let h=kt("#ac");h.innerHTML="";for(let u of n.slice(0,4)){let f=document.createElement("button");f.textContent=u.n,u.big===1&&(f.className="big"),u.big===2&&(f.className="lv",f.setAttribute("aria-label","لحظات الحب")),f.addEventListener("click",()=>{ie.play("tap");let p=La.find(g=>g.id===u.id);p&&p.fn(),Ca=0}),h.appendChild(f)}}let r=e&&t.si===0,a=t.mode==="foot";ms("#bJ",a),ms("#bR",a||t.mode==="swim"),ms("#bG",r),ms("#bK",r),ms("#bH",r&&e.I.wb&&e.t!=="plane"),ms("#bU",t.mode==="swim"),kt("#ac").classList.toggle("drv",!!r),ms("#sp",!!e),e&&(kt("#kmh").textContent=Math.round(Math.abs(e.v)*3.6),kt("#fu").style.width=(e.t==="plane"?e.thr:e.fuel)*100+"%"),kt("#mo").textContent=D.S.money+" ليرة",kt("#ck").textContent=Ap(D.hour()),[t.f,t.w,t.e].forEach((h,u)=>kt("#n"+u).style.width=h+"%");let o=D.obj;kt("#ob b").textContent=o?o[0]:"",kt("#ob span").textContent=o?o[1]:"";let l=D.mark;kt("#ob em").textContent=o?o[2]!==void 0?Math.floor(o[2]/60)+":"+String(Math.floor(o[2]%60)).padStart(2,"0"):l&&_t(l.x-t.x,l.z-t.z)>12?Math.round(_t(l.x-t.x,l.z-t.z))+" م":"":"";let c=D.wanted;ms("#wl",!!c),c&&(kt("#wl").innerHTML=[0,1,2].map(h=>`<svg viewBox="0 0 24 24" class="${h<c.n?"y":""}">${$_}</svg>`).join("")+`<span>${c.t>2?"اختفوا كمان "+Math.max(0,Math.ceil(20-c.t)):c.who===Ze?"الشرطة شايفتك":"الشرطة ورا "+xe[c.who]}</span>`),kt("#who .dot").classList.toggle("on",!D.solo),kt("#who span:last-child").textContent=D.solo?xe[D.q.k]+" (الكمبيوتر)":xe[D.q.k],D.way&&_t(D.way[0]-t.x,D.way[1]-t.z)<14&&(D.way=null),Rp(kt("#mm").getContext("2d"),224,t.x,t.z,e?.95:1.5,D.camYaw-Math.PI,0)}kt("#mmb").onclick=()=>Un.map();kt("#bP").onclick=()=>{ie.play("tap"),Un.phone()};kt("#bO").onclick=()=>{ie.play("tap"),Un.opts()};var pp=0,Ra=60,gs=0,mu=0,mc=0;function j_(){let i=D.p,t=i.mode==="car"&&D.getV(i.veh),e=se.cp,n=0;if(D.wanted)for(let o of D.town.cops)n=Math.max(n,1-_t(o.x-e.x,o.z-e.z)/130);let s=D.W.ground(e.x,e.z),r=i.mode==="dive"?1:i.mode==="chute"?.35:t?at(_t(t.vx,t.vz)/60,0,.7):e.y>30?.3:.03,a=D.hour();ie.frame({eng:t?{r:at(Math.abs(t.v)/(Sn[t.t].vm||50),0,1)*(t.I.wb&&t.t!=="plane"?.45+.55*(Math.abs(t.v)/11%1):1),t:t.t==="plane"?t.thr:i.si===0?Math.max(0,Ep().t):.3,plane:t.t==="plane",boat:t.t==="boat"}:null,sea:at(1.1-s/6,.12,1)*(e.y<30?1:.2),wind:r,siren:n,music:D.pose&&"dance propose kiss".includes(D.pose.n)?1:i.mode==="wheel"||i.mode==="bed"?.6:t?.35:0,waltz:!!D.pose,bird:a>6&&a<18,cricket:a>19||a<5})}function K_(){let i=D.pose;if(!i||i.n!=="selfie"){mu=0;return}if(!mu&&D.now()-i.t0>2.4){mu=1;try{let t=document.createElement("canvas");t.width=480,t.height=270;let e=kt("#c"),n=Math.min(e.width/16,e.height/9),s=n*16,r=n*9;t.getContext("2d").drawImage(e,(e.width-s)/2,(e.height-r)/2,s,r,0,0,480,270);let a=JSON.parse(Ie.get("hayat_pics")||"[]");a.unshift(t.toDataURL("image/jpeg",.82)),Ie.set("hayat_pics",JSON.stringify(a.slice(0,12)));let o=kt("#fd");o.style.cssText="background:#fff;opacity:.85;transition:none",setTimeout(()=>o.style.cssText="",90),ie.play("ding",.3),D.toast("انحفظت بالصور")}catch{}}}function Pp(i){D.update(i,Ep()),D.tick(i)}function Ip(i){gp=requestAnimationFrame(Ip);let t=Math.min(.1,(i-pp)/1e3||.016);if(pp=i,!vs){D.t+=t,se.menu(D,t);return}mc&&(mc=0,se.size(Xs,Ys)),Pp(Math.min(t,.066)),se.frame(D,Math.min(t,.066)),K_(),Cp(t),j_(),hp>0&&(hp-=t)<=0&&(_c(),window.__diag("hayat",`ok lvl ${ys} fps ${Math.round(Ra)} ${Xs}x${Ys} pr ${se.pr.toFixed(2)}`)),Ra+=(1/Math.max(t,.004)-Ra)*.03,gs=Ra<34?gs+t:Ra>52?gs-t*.5:gs,gs>4&&se.pr>.62?(se.pr=Math.max(.6,se.pr*.87),mc=1,gs=0):gs<-14&&se.pr<se.want&&(se.pr=Math.min(se.want,se.pr*1.08),mc=1,gs=0)}function Lp(i){let t=kt("#menu"),e=Ze&&xe[Ze],n=i||D.S;t.firstElementChild.innerHTML=`<h1>حياتنا</h1><p>${Ze?n.v?`أهلاً ${e}. ${n.m<ve.length?"وقفتوا عند «"+ve[n.m].n+"»":"القصة خلصت، والحياة مكملة"}`:`أهلاً ${e}. مدينة صغيرة على البحر، وبيت جديد إلكم الاثنين`:"مين عم يلعب؟"}</p>${Ze?'<button class="go" id="gs">يلا عالمدينة</button><p id="ps" style="margin-top:9px"></p>':'<div class="rw"><button class="go" data-m="h">حمود</button><button class="go" data-m="l">لولو</button></div>'}`,t.classList.remove("hide");let s=kt("#gs");s&&(s.onclick=Up),t.querySelectorAll("[data-m]").forEach(r=>r.onclick=()=>{Ze=r.dataset.m,Ie.set("mk_me",Ze),Np().then(Lp)}),Dp()}function Dp(){let i=kt("#ps");i&&(i.innerHTML=Pa?`<span class="dot ${qe&&qe.online()?"on":""}"></span>${qe&&qe.online()?xe[Ze==="h"?"l":"h"]+" هون، يلا سوا":xe[Ze==="h"?"l":"h"]+(Ze==="h"?" مش فاتحة اللعبة، الكمبيوتر بيلعب مكانها":" مش فاتح اللعبة، الكمبيوتر بيلعب مكانه")}`:"بدون رابطكم الخاص بتلعب لحالك بس")}var gu={};async function Np(){if(!Ze)return null;let i=null,t=JSON.parse(Ie.get("hayat_save_"+(Pa?"r":"s"))||"null");return Pa&&window.supabase&&!qe&&(qe=new uc(Pa,Ze,{msg:(e,n)=>{if(e==="in"){gu.o=1,xu(),n||qe.send("in",1);return}if(e==="ride"){vs&&Un.ride(n);return}vs&&!D.solo&&D.msg(e,n)},online:e=>{e?vs&&qe.send("in",0):gu.o=0,xu(),Dp()}}),D.net=qe,i=await qe.load("hayat/save")),(!i||t&&t.v>i.v)&&(i=t||i),D.sv=i,i}function xu(){!vs||!qe||D.online(!!(qe.online()&&gu.o))}function Up(){ie.unlock(),J_(),kt("#menu").classList.add("hide"),D.begin(Ze,D.sv),qe&&Ze==="l"&&Object.defineProperty(D,"off",{get:()=>qe.off||0,set(){}}),Wi("h1"),vs=!0,kt("#hud").classList.remove("hide"),se.cut=1,se.yaw=D.p.h,se.pit=.15,qe&&(qe.send("in",0),xu());for(let i=0;i<8;i++)setTimeout(()=>Wi("n"+i).catch(()=>{}),1500+i*500);D.startStep(),setTimeout(()=>Un.toast("العصا للمشي، واسحبوا الشاشة لتلفوا الكاميرا"),9e3),ve[D.S.m]&&!vu&&setTimeout(()=>Un.call(ve[D.S.m]),1500)}async function Q_(){xp();let i=0,t=()=>{i++,kt("#ldb").style.width=Math.min(100,i*11)+"%"};ie.vol=Ie.get("hayat_vol")===null?1:+Ie.get("hayat_vol"),ie.music=Ie.get("hayat_mus")===null?1:+Ie.get("hayat_mus"),await se.load("assets/",t);let e=(r,a="")=>{let o=kt("#fd");o.textContent=a,o.classList.add("on"),setTimeout(()=>{r(),se.cut=1,se.yaw=D.p.h,setTimeout(()=>o.classList.remove("on"),a?700:250)},480)},n=(r,a,o)=>{let l=0,c=0;if(o){let h=se.cp,u=o.x-h.x,f=o.z-h.z;l=_t(u,f,o.y-h.y),c=at(-(u*Math.cos(D.camYaw)-f*Math.sin(D.camYaw))/Math.max(6,l),-1,1)*.7}ie.play(r,a/(1+l*.07),c)};D=window.__g=new sc({W:se.W,models:se.models,crowd:se.crowd,ui:Un,fade:e,snd:n,save:(r,a)=>{Ie.set("hayat_save_"+(Pa?"r":"s"),JSON.stringify(r)),a&&qe&&qe.save("hayat/save",r)}}),D.town.fill(16,20,[D.P.h,D.P.l]),await Promise.all([Wi("h1"),Wi("l1")]),t();let s=await Promise.race([Np(),new Promise(r=>setTimeout(()=>r(null),6e3))]);kt("#ld").style.opacity=0,setTimeout(()=>kt("#ld").remove(),700),Lp(s),window.__view=se,window.__step=(r,a=1)=>{for(let o=0;o<a;o++)Pp(r)},window.__draw=(r=.033)=>{se.frame(D,r),Ca=0,Cp(1)},window.__start=Up,_s.has("noloop")||(gp=requestAnimationFrame(Ip)),window.__ok=1}document.addEventListener("visibilitychange",()=>{document.hidden&&D&&vs&&D.store()});Q_().catch(i=>{console.error(i),window.__diag("hayat-err",String(i&&i.stack||i).slice(0,300)),kt("#ldm").textContent="صار خطأ بفتح اللعبة: "+(i&&i.message||i)});})();
