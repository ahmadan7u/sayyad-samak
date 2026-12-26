(()=>{var j0=Object.defineProperty;var K0=(i,t,e)=>t in i?j0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Uo=(i,t,e)=>K0(i,typeof t!="symbol"?t+"":t,e);var jd=0,_u=1,Kd=2;var no=1,Qd=2,sa=3,Us=0,sn=1,Ne=2,mr=0,ra=1,io=2,Mu=3,bu=4,Ql=5;var gr=100,tp=101,ep=102,np=103,ip=104,sp=200,tc=201,rp=202,ec=203,Su=204,wu=205,ap=206,op=207,lp=208,cp=209,hp=210,up=211,fp=212,dp=213,pp=214,gl=0,xl=1,vl=2,qr=3,yl=4,_l=5,Ml=6,bl=7,Tu=0,mp=1,gp=2,Hi=0,Eu=1,Au=2,Ru=3,Cu=4,Pu=5,Iu=6,Lu=7;var Nu=300,ds=301,Fs=302,so=303,ro=304,Cs=1e3,Ui=1001,Sl=1002,me=1003,nc=1004;var Du=1005;var ye=1006,xp=1007;var Vi=1008;var Sn=1009,zu=1010,Uu=1011,aa=1012,ic=1013,On=1014,wn=1015,Tn=1016,sc=1017,rc=1018,xr=1020,Fu=35902,Ou=35899,Bu=1021,ku=1022,pn=1023,Oi=1026,Gi=1027,oa=1028,ac=1029,Wi=1030,oc=1031;var lc=1033,ao=33776,oo=33777,lo=33778,co=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37488,xc=37489,ho=37490,vc=37491,yc=37808,_c=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Tc=37814,Ec=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Lc=37821,Nc=36492,Dc=36494,zc=36495,Uc=36283,Fc=36284,uo=36285,Oc=36286;var Ia=2300,wl=2301,dl=2302,hu=2303,uu=2400,fu=2401,du=2402;var vp=3200;var Hu=0,yp=1,Bn="",Nn="srgb",or="srgb-linear",La="linear",ue="srgb";var pl=7680;var _p=519,Mp=512,bp=513,Sp=514,fo=515,wp=516,Tp=517,Vu=518,Gu=519,Wu=35044,ei=35048;var qu="300 es",Kn=2e3,Na=2001;function Q0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tg.Float16Array=Float16Array);function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=Xr("canvas");return i.style.display="block",i}var pd={},Yr=null;function Da(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function Ap(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Ap(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Ap(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fi(...i){let t=i.join(" ");t in pd||(pd[t]=!0,Ut(...i))}function Rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cp={[gl]:gl,[vl]:Ml,[yl]:yl,[qr]:_l,[xl]:xl,[Ml]:vl,[bl]:bl,[_l]:qr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,Tl=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function ng(i,t){return(i%t+t)%t}function Bh(i,t,e){return(1-e)*i+e*t}function Bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ip(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ju=class ju{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ju.prototype.isVector2=!0;var St=ju,je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ku=class Ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ku.prototype.isVector3=!0;var k=Ku,kh=new k,md=new je,Qu=class Qu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],y=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*x+o*_+l*T,r[3]=a*p+o*y+l*S,r[6]=a*g+o*M+l*v,r[1]=c*x+h*_+u*T,r[4]=c*p+h*y+u*S,r[7]=c*g+h*M+u*v,r[2]=f*x+d*_+m*T,r[5]=f*p+d*y+m*S,r[8]=f*g+d*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qu.prototype.isMatrix3=!0;var Vt=Qu,Hh=new Vt,gd=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:t,whitePoint:n,transfer:La,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var se=ig();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Xr("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sg=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vh(s[a].image)):r.push(Vh(s[a]))}else r=Vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var rg=0,Gh=new k,bn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=ye,a=Vi,o=pn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Os(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Nu;bn.DEFAULT_ANISOTROPY=1;var tf=class tf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,T=(g+1)/2,S=(h+f)/4,v=(u+x)/4,b=(m+p)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tf.prototype.isVector4=!0;var pe=tf,Al=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kl=class Kl{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),a=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,og)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ts.crossVectors(n,In),Ts.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ts.crossVectors(n,In)),Ts.normalize(),Fo.crossVectors(In,Ts),s[0]=Ts.x,s[4]=Fo.x,s[8]=In.x,s[1]=Ts.y,s[5]=Fo.y,s[9]=In.y,s[2]=Ts.z,s[6]=Fo.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],y=n[7],M=n[11],T=n[15],S=s[0],v=s[4],b=s[8],P=s[12],R=s[1],L=s[5],D=s[9],I=s[13],z=s[2],H=s[6],U=s[10],B=s[14],Y=s[3],q=s[7],Q=s[11],mt=s[15];return r[0]=a*S+o*R+l*z+c*Y,r[4]=a*v+o*L+l*H+c*q,r[8]=a*b+o*D+l*U+c*Q,r[12]=a*P+o*I+l*B+c*mt,r[1]=h*S+u*R+f*z+d*Y,r[5]=h*v+u*L+f*H+d*q,r[9]=h*b+u*D+f*U+d*Q,r[13]=h*P+u*I+f*B+d*mt,r[2]=m*S+x*R+p*z+g*Y,r[6]=m*v+x*L+p*H+g*q,r[10]=m*b+x*D+p*U+g*Q,r[14]=m*P+x*I+p*B+g*mt,r[3]=_*S+y*R+M*z+T*Y,r[7]=_*v+y*L+M*H+T*q,r[11]=_*b+y*D+M*U+T*Q,r[15]=_*P+y*I+M*B+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*d-c*f,y=o*d-c*u,M=o*f-l*u,T=a*d-c*h,S=a*f-l*h,v=a*u-o*h;return e*(x*_-p*y+g*M)-n*(m*_-p*T+g*S)+s*(m*y-x*T+g*v)-r*(m*M-x*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,y=e*l-s*a,M=e*c-r*a,T=n*l-s*o,S=n*c-r*o,v=s*c-r*l,b=h*x-u*m,P=h*p-f*m,R=h*g-d*m,L=u*p-f*x,D=u*g-d*x,I=f*g-d*p,z=_*I-y*D+M*L+T*R-S*P+v*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*I-l*D+c*L)*H,t[1]=(s*D-n*I-r*L)*H,t[2]=(x*v-p*S+g*T)*H,t[3]=(f*S-u*v-d*T)*H,t[4]=(l*R-a*I-c*P)*H,t[5]=(e*I-s*R+r*P)*H,t[6]=(p*M-m*v-g*y)*H,t[7]=(h*v-f*M+d*y)*H,t[8]=(a*D-o*R+c*b)*H,t[9]=(n*R-e*D-r*b)*H,t[10]=(m*S-x*M+g*_)*H,t[11]=(u*M-h*S-d*_)*H,t[12]=(o*P-a*L-l*b)*H,t[13]=(e*L-n*P+s*b)*H,t[14]=(x*y-m*T-p*_)*H,t[15]=(h*T-u*y+f*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,p=a*u,g=o*u,_=l*c,y=l*h,M=l*u,T=n.x,S=n.y,v=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+M)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+g))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(m+y)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Kn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Na)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Kn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Na)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Kl.prototype.isMatrix4=!0;var ee=Kl,Cr=new k,di=new ee,ag=new k(0,0,0),og=new k(1,1,1),Ts=new k,Fo=new k,In=new k,vd=new ee,yd=new je,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lg=0,_d=new k,Pr=new je,rs=new ee,Oo=new k,ba=new k,cg=new k,hg=new je,Md=new k(1,0,0),bd=new k(0,1,0),Sd=new k(0,0,1),wd={type:"added"},ug={type:"removed"},Ir={type:"childadded",child:null},Wh={type:"childremoved",child:null},qh=!0,Xh=!0,vi=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Qn,n=new je,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Vt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ba,Oo,this.up):rs.lookAt(Oo,ba,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(rs),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ug),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=t}};vi.DEFAULT_UP=new k(0,1,0);var us=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Yh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=ng(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yh(a,r,t+1/3),this.g=Yh(a,r,t),this.b=Yh(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=Lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return se.workingToColorSpace(fn.copy(this),t),Math.round($t(fn.r*255,0,255))*65536+Math.round($t(fn.g*255,0,255))*256+Math.round($t(fn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Nn){se.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(nr),pi.s===0&&(pi.h=nr.h),nr.s===0&&(nr.h=pi.h);let n=Bh(pi.h,nr.h,e),s=Bh(pi.s,nr.s,e),r=Bh(pi.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new oe;oe.NAMES=Lp;var Ps=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new k,as=new k,Jh=new k,os=new k,Lr=new k,Nr=new k,Td=new k,Zh=new k,$h=new k,jh=new k,Kh=new pe,Qh=new pe,tu=new pe,Ua=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),as.subVectors(n,e),Jh.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(as),l=mi.dot(Jh),c=as.dot(as),h=as.dot(Jh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),Kh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kh,r.x),a.addScaledVector(Qh,r.y),a.addScaledVector(tu,r.z),a}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),as.subVectors(t,e),mi.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),mi.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,n),Nr.subVectors(r,n),Zh.subVectors(t,n);let l=Lr.dot(Zh),c=Nr.dot(Zh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,s);let h=Lr.dot($h),u=Nr.dot($h);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Lr,a);jh.subVectors(t,r);let d=Lr.dot(jh),m=Nr.dot(jh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Nr,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Td.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Td,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Lr,a).addScaledVector(Nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sa),ko.subVectors(this.max,Sa),Dr.subVectors(t.a,Sa),zr.subVectors(t.b,Sa),Ur.subVectors(t.c,Sa),!eu(dg,Dr,zr,Ur,ko)))return!1;Es.subVectors(zr,Dr),As.subVectors(Ur,zr),ir.subVectors(Dr,Ur);let e=[0,-Es.z,Es.y,0,-As.z,As.y,0,-ir.z,ir.y,Es.z,0,-Es.x,As.z,0,-As.x,ir.z,0,-ir.x,-Es.y,Es.x,0,-As.y,As.x,0,-ir.y,ir.x,0];return eu(e,Dr,zr,Ur,ko)?(Ho.crossVectors(Es,As),e=[Ho.x,Ho.y,Ho.z],eu(e,Dr,zr,Ur,ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new k,new k,new k,new k,new k,new k,new k,new k],gi=new k,Bo=new ki,Dr=new k,zr=new k,Ur=new k,Es=new k,As=new k,ir=new k,Sa=new k,ko=new k,Ho=new k,sr=new k,dg=[1,0,0,0,1,0,0,0,1];function eu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new k,Vo=new St,pg=0,be=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.array)}};var Fa=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oa=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},mg=new ki,wa=new k,nu=new k,yi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(nu)),this.expandByPoint(wa.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gg=0,jn=new ee,iu=new vi,Fr=new k,Ln=new ki,Ta=new ki,Di=new k,Go=new k,Wo=new k,Le=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Q0(t)?Oa:Fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,Ln.min),Wo.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(Wo)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Go.addVectors(Ln.min,Ta.min),Wo.addVectors(Ln.max,Ta.max),Ln.expandByPoint(Go),Ln.expandByPoint(Wo)):(Ln.expandByPoint(Ta.min),Ln.expandByPoint(Ta.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(t,c),Di.add(Fr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new k,l[P]=new k;let h=new k,u=new k,f=new k,d=new St,m=new St,x=new St,p=new k,g=new k;function _(P,R,L){c[P]=c[R]=c[L]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(D),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),o[P].add(p),o[R].add(p),o[L].add(p),l[P].add(g),l[R].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,R=y.length;P<R;++P){let L=y[P],D=L.start,I=L.count;for(let z=D,H=Math.min(t.count,D+I);z<H;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new k,T=new k,S=new k,v=new k;function b(P){S.fromBufferAttribute(s,P),v.copy(S);let R=o[P];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,R);let D=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new be(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wu,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new k,cr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.data.array)}},su=new k,xg=new k,vg=new Vt,xi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=su.subVectors(n,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vg.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yg=0,Is=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=ra,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=wu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new k,ru=new k,qo=new k,Xo=new k,Ba=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ru.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Xo.dot(this.direction),l=-Xo.dot(qo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ru).addScaledVector(qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,b,P,R,L,D,I,z,H,U,B,Y;if(M>=T&&M>=S?(P=l,D=u,H=m,Y=g,l>=0?(v=c,b=h,R=f,L=d,I=x,z=p,U=_,B=y):(v=h,b=c,R=d,L=f,I=p,z=x,U=y,B=_)):T>=S?(P=c,D=f,H=x,Y=_,c>=0?(v=h,b=l,R=d,L=u,I=p,z=m,U=y,B=g):(v=l,b=h,R=u,L=d,I=m,z=p,U=g,B=y)):(P=h,D=d,H=p,Y=y,h>=0?(v=l,b=c,R=u,L=f,I=m,z=x,U=g,B=_):(v=c,b=l,R=f,L=u,I=x,z=m,U=_,B=g)),P===0)return null;let q=v/P,Q=b/P,mt=1/P,Mt=R-q*D,qt=L-Q*D,$=I-q*H,gt=z-Q*H,bt=U-q*Y,It=B-Q*Y,ot=bt*gt-It*$,Xt=Mt*It-qt*bt,Be=$*qt-gt*Mt;if(s){if(ot<0||Xt<0||Be<0)return null}else if((ot<0||Xt<0||Be<0)&&(ot>0||Xt>0||Be>0))return null;let Ft=ot+Xt+Be;if(Ft===0)return null;let de=mt*(ot*D+Xt*H+Be*Y);return(Ft>0?de<0:de>0)?null:this.at(de/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cl=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new ee,rr=new Ba,Yo=new yi,Rd=new k,Jo=new k,Zo=new k,$o=new k,Cd=new k,Pd=new k,Id=new k,jo=new St,Ko=new St,Qo=new St,au=new pe,tl=new pe,Ld=new k,el=new k,Ee=class extends vi{constructor(t=new Le,e=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){tl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(au.fromBufferAttribute(a[c],e),o?tl.addScaledVector(au,u):tl.addScaledVector(au.sub(n),u))}n.add(tl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Yo.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Yo,Rd)===null||rr.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=y;M<T;M+=3){let S=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=nl(this,g,t,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=nl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=y;M<T;M+=3){let S=M,v=M+1,b=M+2;s=nl(this,g,t,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,y=p+1,M=p+2;s=nl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function _g(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Us,o),l===null)return null;el.copy(o),el.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:i}}function nl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jo),i.getVertexAttribute("position",l,Zo),i.getVertexAttribute("position",c,$o);let h=_g(i,t,e,n,Jo,Zo,$o,Ld);if(h){let u=new k;Ua.getBarycoord(Ld,Jo,Zo,$o,u),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",l,Ko),i.getVertexAttribute("uv",c,Qo),h.uv=new St().addScaledVector(jo,u.x).addScaledVector(Ko,u.y).addScaledVector(Qo,u.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",l,Ko),i.getVertexAttribute("uv1",c,Qo),h.uv1=new St().addScaledVector(jo,u.x).addScaledVector(Ko,u.y).addScaledVector(Qo,u.z)),a&&(i.getVertexAttribute("normal",o,Cd),i.getVertexAttribute("normal",l,Pd),i.getVertexAttribute("normal",c,Id),h.normal=new k().addScaledVector(Cd,u.x).addScaledVector(Pd,u.y).addScaledVector(Id,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Ua.getNormal(Jo,Zo,$o,f.normal),h.face=f,h.barycoord=u}return h}var _i=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=me,h=me,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new ee,Nd=new ee,il=[],Dd=new ki,Mg=new ee,Ea=new Ee,Aa=new yi,ti=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Dd.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(Dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Aa.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Nd.multiplyMatrices(n,Or),Ea.matrixWorld=Nd,Ea.raycast(t,il);for(let a=0,o=il.length;a<o;a++){let l=il[a];l.instanceId=r,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(s*this.count),s,this.count,oa,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ar=new yi,bg=new St(.5,.5),sl=new k,hr=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-m,T-_).normalize(),s[1].setComponents(c+a,d+h,g+m,T+_).normalize(),s[2].setComponents(c+o,d+u,g+x,T+y).normalize(),s[3].setComponents(c-o,d-u,g-x,T-y).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,g-p,T-M).normalize();else if(s[4].setComponents(c-l,d-f,g-p,T-M).normalize(),e===Kn)s[5].setComponents(c+l,d+f,g+p,T+M).normalize();else if(e===Na)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=bg.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new ee,Pl=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hr),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Il=class extends Is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new ee,pu=new Ba,rl=new yi,al=new k,$r=class extends vi{constructor(t=new Le,e=new Il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Ud.copy(s).invert(),pu.copy(t.ray).applyMatrix4(Ud);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let p=c.getX(m);al.fromBufferAttribute(u,p),Fd(al,p,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)al.fromBufferAttribute(u,m),Fd(al,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fd(i,t,e,n,s,r,a){let o=pu.distanceSqToPoint(i);if(o<e){let l=new k;pu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends bn{constructor(t=[],e=ds,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends bn{constructor(t,e,n=On,s,r,a,o=me,l=me,c,h=Oi,u=1){if(h!==Oi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends Mi{constructor(t,e=On,n=ds,s,r,a=me,o=me,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ls=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function m(x,p,g,_,y,M,T,S,v,b,P){let R=M/v,L=T/b,D=M/2,I=T/2,z=S/2,H=v+1,U=b+1,B=0,Y=0,q=new k;for(let Q=0;Q<U;Q++){let mt=Q*L-I;for(let Mt=0;Mt<H;Mt++){let qt=Mt*R-D;q[x]=qt*_,q[p]=mt*y,q[g]=z,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(Mt/v),u.push(1-Q/b),B+=1}}for(let Q=0;Q<b;Q++)for(let mt=0;mt<v;mt++){let Mt=f+mt+H*Q,qt=f+mt+H*(Q+1),$=f+(mt+1)+H*(Q+1),gt=f+(mt+1)+H*Q;l.push(Mt,qt,gt),l.push(qt,$,gt),Y+=6}o.addGroup(d,Y,P),d+=Y,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jr=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ga=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function _(){let M=new k,T=new k,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,L=R*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,z=I*l+o,H=Math.sin(z),U=Math.cos(z);T.x=L*H,T.y=-R*n+p,T.z=L*U,u.push(T.x,T.y,T.z),M.set(H,v,U).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-R),P.push(m++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=x[P][b],L=x[P+1][b],D=x[P+1][b+1],I=x[P][b+1];(t>0||P!==0)&&(h.push(R,L,I),S+=3),(e>0||P!==r-1)&&(h.push(L,D,I),S+=3)}c.addGroup(g,S,0),g+=S}function y(M){let T=m,S=new St,v=new k,b=0,P=M===!0?t:e,R=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let z=D/s*l+o,H=Math.cos(z),U=Math.sin(z);v.x=P*U,v.y=p*R,v.z=P*H,u.push(v.x,v.y,v.z),f.push(0,R,0),S.x=H*.5+.5,S.y=U*.5*R+.5,d.push(S.x,S.y),m++}for(let D=0;D<s;D++){let I=T+D,z=L+D;M===!0?h.push(z,z+1,I):h.push(z+1,z,I),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new ee;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Kr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Od=new k,Bd=new k,ou=new Xu,lu=new Xu,cu=new Xu,Nl=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bd.subVectors(s[0],s[1]).add(s[0]),c=Bd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),ou.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),lu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),cu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),cu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ou.calc(l),lu.calc(l),cu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sg(i,t){let e=1-i;return e*e*t}function wg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Ca(i,t,e,n){return Sg(i,t)+wg(i,e)+Tg(i,n)}function Eg(i,t){let e=1-i;return e*e*e*t}function Ag(i,t){let e=1-i;return 3*e*e*i*t}function Rg(i,t){return 3*(1-i)*i*i*t}function Cg(i,t){return i*i*i*t}function Pa(i,t,e,n,s){return Eg(i,t)+Ag(i,e)+Rg(i,n)+Cg(i,s)}var Wa=class extends Un{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pa(t,s.x,r.x,a.x,o.x),Pa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Un{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pa(t,s.x,r.x,a.x,o.x),Pa(t,s.y,r.y,a.y,o.y),Pa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Un{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Un{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Un{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,s.x,r.x,a.x),Ca(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Un{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,s.x,r.x,a.x),Ca(t,s.y,r.y,a.y),Ca(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,l.x,c.x,h.x,u.x),kd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Hd=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Nl,CubicBezierCurve:Wa,CubicBezierCurve3:Dl,EllipseCurve:Kr,LineCurve:qa,LineCurve3:zl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ul,SplineCurve:Ya}),Fl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wa(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Kr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends Ja{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}};function Pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Np(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=zg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Za(r,a,e,o,l,c,0),a}function Np(i,t,e,n,s){let r;if(s===Xg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vd(a/n|0,i[a],i[a+1],r);return r&&ta(r,r.next)&&(ja(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||De(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lg(i,n,s,r):Ig(i)){t.push(l.i,i.i,c.i),ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ng(ur(i),t),Za(i,t,e,n,s,r,2)):a===2&&Dg(i,t,e,n,s,r):Za(ur(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ra(s,o,r,l,a,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),g=mu(d,m,t,e,n),_=mu(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ra(o,h,l,u,c,f,y.x,y.y)&&De(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ra(o,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ra(o,h,l,u,c,f,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ra(o,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ng(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ta(n,s)&&zp(n,e,e.next,s)&&$a(n,s)&&$a(s,n)&&(t.push(n.i,e.i,s.i),ja(e),ja(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function Dg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gg(a,o)){let l=Up(a,o);a=ur(a,a.next),l=ur(l,l.next),Za(a,t,e,n,s,r,0),Za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function zg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Np(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vg(c))}s.sort(Ug);for(let r=0;r<s.length;r++)e=Fg(s[r],e);return e}function Ug(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fg(i,t){let e=Og(i,t);if(!e)return t;let n=Up(e,i);return ur(n,n.next),ur(e,e.next)}function Og(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ta(i,e))return e;do{if(ta(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$a(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Bg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Bg(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=mu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hg(s)}function Hg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function mu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ra(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Dp(i,t,e,n,s,r,a,o)}function Gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&($a(i,t)&&$a(t,i)&&qg(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||ta(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ta(i,t){return i.x===t.x&&i.y===t.y}function zp(i,t,e,n){let s=ll(De(i,t,e)),r=ll(De(i,t,n)),a=ll(De(e,n,i)),o=ll(De(e,n,t));return!!(s!==r&&a!==o||s===0&&ol(i,e,t)||r===0&&ol(i,n,t)||a===0&&ol(e,i,n)||o===0&&ol(e,t,n))}function ol(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ll(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $a(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function qg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Up(i,t){let e=gu(i.i,i.x,i.y),n=gu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vd(i,t,e,n){let s=gu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xu=class{static triangulate(t,e,n=2){return Pg(t,e,n)}},Wr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gd(t),Wd(n,t);let a=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Wd(n,e[l]);let o=xu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bi=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),S=_+1+c*g;d.push(y,M,S),d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ka=class i extends Le{constructor(t=new Qr([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Wr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];Wr.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=Wr.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],y=_[0]+u,M=_[1]+u,T=_[2]+u;n.push(y,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Yg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Yg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Qa=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,f=new k,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let P=b/e,R=s+P*r;u.x=-S*Math.cos(R),u.y=T,u.z=S*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+v,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],T=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&d.push(y,M,S),(g!==n-1||l<Math.PI)&&d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qd(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Fp={clone:vr,merge:mn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ol=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bl=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fu:r=t,o=2*e-n;break;case du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:a=t,l=2*n-e;break;case du:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+y*a[l+T]+M*a[u+T];return r}},Vl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Gl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends Ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,_=u[g],y=u[g+1],M=t*f+m*2,T=h[M],S=h[M+1],v=Kg(n,e,_,T,s);r[m]=Op(v,x,y,S,p)}return r}};function Op(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Op(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),cl(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;cl(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;cl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&eg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=wl;var Ds=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ia;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Xl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="number";var Yl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Fn{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ia;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var ml={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Jd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Jd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new Zl,ea=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new WeakMap,$l=class extends ea{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ml.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=kr.get(a);u===void 0&&(u=[],kr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Xr("img");function l(){h(),e&&e(this);let u=kr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}kr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ml.remove(`image:${t}`);let f=kr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ml.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var fr=class extends ea{constructor(t){super(t)}load(t,e,n,s){let r=new bn,a=new $l(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var hl=new k,ul=new je,zi=new k,dr=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hl,ul,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(hl,ul,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new k,Zd=new St,$d=new St,dn=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,$d),e.subVectors($d,Zd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var na=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pr=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hr=-90,Vr=1,ia=class extends vi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Hr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new dn(Hr,Vr,t,e);r.layers=this.layers,this.add(r);let a=new dn(Hr,Vr,t,e);a.layers=this.layers,this.add(a);let o=new dn(Hr,Vr,t,e);o.layers=this.layers,this.add(o);let l=new dn(Hr,Vr,t,e);l.layers=this.layers,this.add(l);let c=new dn(Hr,Vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",Qg=new RegExp("["+Ju+"]","g"),Zu="[^"+Ju+"]",tx="[^"+Ju.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",Zu),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ax=["material","materials","bones","map"],fl=["__proto__","constructor","prototype"],vu=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(fl.includes(n)||fl.includes(e.objectIndex)||fl.includes(s)||fl.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=vu;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var ef=class ef{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ef.prototype.isMatrix2=!0;var yu=ef;var hs=ox();function ox(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function lx(i){Math.abs(i)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),i=$t(i,-65504,65504),hs.floatView[0]=i;let t=hs.uint32View[0],e=t>>23&511;return hs.baseTable[e]+((t&8388607)>>hs.shiftTable[e])}function cx(i){let t=i>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[t]+(i&1023)]+hs.exponentTable[t],hs.floatView[0]}var eo=class{static toHalfFloat(t){return lx(t)}static fromHalfFloat(t){return cx(t)}};function $u(i,t,e,n){let s=hx(n);switch(e){case Bu:return i*t;case oa:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case ku:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:case ho:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Dc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hx(i){switch(i){case Sn:case zu:return{byteLength:1,components:1};case aa:case Uu:case Tn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case On:case ic:case wn:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function om(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sv=`#ifdef USE_ANISOTROPY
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
#endif`,rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cv=`PhysicalMaterial material;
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
#endif`,hv=`uniform sampler2D dfgLUT;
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
}`,uv=`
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ev=`#if defined( USE_MORPHCOLORS )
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
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`#ifdef USE_MORPHTARGETS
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
#endif`,Cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#define LAMBERT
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
}`,Cy=`#define LAMBERT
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
}`,Py=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Ny=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Uy=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,ky=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:vx,aomap_fragment:yx,aomap_pars_fragment:_x,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ex,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Ix,color_fragment:Lx,color_pars_fragment:Nx,color_pars_vertex:Dx,color_vertex:zx,common:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:kx,emissivemap_pars_fragment:Hx,colorspace_fragment:Vx,colorspace_pars_fragment:Gx,envmap_fragment:Wx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Xx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:sv,envmap_vertex:Jx,fog_vertex:Zx,fog_pars_vertex:$x,fog_fragment:jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:tv,lights_lambert_fragment:ev,lights_lambert_pars_fragment:nv,lights_pars_begin:iv,lights_toon_fragment:rv,lights_toon_pars_fragment:av,lights_phong_fragment:ov,lights_phong_pars_fragment:lv,lights_physical_fragment:cv,lights_physical_pars_fragment:hv,lights_fragment_begin:uv,lights_fragment_maps:fv,lights_fragment_end:dv,lightprobes_pars_fragment:pv,logdepthbuf_fragment:mv,logdepthbuf_pars_fragment:gv,logdepthbuf_pars_vertex:xv,logdepthbuf_vertex:vv,map_fragment:yv,map_pars_fragment:_v,map_particle_fragment:Mv,map_particle_pars_fragment:bv,metalnessmap_fragment:Sv,metalnessmap_pars_fragment:wv,morphinstance_vertex:Tv,morphcolor_vertex:Ev,morphnormal_vertex:Av,morphtarget_pars_vertex:Rv,morphtarget_vertex:Cv,normal_fragment_begin:Pv,normal_fragment_maps:Iv,normal_pars_fragment:Lv,normal_pars_vertex:Nv,normal_vertex:Dv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Uv,clearcoat_normal_fragment_maps:Fv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Bv,opaque_fragment:kv,packing:Hv,premultiplied_alpha_fragment:Vv,project_vertex:Gv,dithering_fragment:Wv,dithering_pars_fragment:qv,roughnessmap_fragment:Xv,roughnessmap_pars_fragment:Yv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:Zv,shadowmap_vertex:$v,shadowmask_pars_fragment:jv,skinbase_vertex:Kv,skinning_pars_vertex:Qv,skinning_vertex:ty,skinnormal_vertex:ey,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:ay,transmission_pars_fragment:oy,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:hy,worldpos_vertex:uy,background_vert:fy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:vy,depth_frag:yy,distance_vert:_y,distance_frag:My,equirect_vert:by,equirect_frag:Sy,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ey,meshbasic_frag:Ay,meshlambert_vert:Ry,meshlambert_frag:Cy,meshmatcap_vert:Py,meshmatcap_frag:Iy,meshnormal_vert:Ly,meshnormal_frag:Ny,meshphong_vert:Dy,meshphong_frag:zy,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:Hy,shadow_vert:Vy,shadow_frag:Gy,sprite_vert:Wy,sprite_frag:qy},go=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:mr});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=ye),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Ee(new Ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ds||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(i,t,e){return new go(i,{minFilter:Vi,generateMipmaps:t,type:Tn,colorSpace:or,depthBuffer:e})}function ca(i,t,e){return new fe({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:sn,blending:mr,depthTest:!1,depthWrite:!1})}function kp(i){return ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hp(i){return ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xy=256,Vp=256,Yy=512,rf=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bc(6/r),16),Xy),o=Math.min(2*a,Vp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wc(a,!1,!1),n.texture.minFilter=ye);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bc(s),Vp),Yy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jy(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Xi={basic:{uniforms:mn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:mn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:mn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:mn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:mn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:mn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:mn([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:mn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:mn([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:mn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:mn([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:mn([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:mn([yt.lights,yt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Xi.physical={uniforms:mn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Hc={r:0,b:0,g:0},Zy=new ee,lm=new Vt;lm.set(-1,0,0,0,1,0,0,0,1);function $y(i,t,e,n,s,r){let a=new oe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===ds||v===Fs||v===so||v===ro)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=t.get(S)}return S}function p(T){let S=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let b=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new rf(i)),v.renderTarget=m.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(T){let S=!1,v=x(T);v===null?y(a,o):v&&v.isColor&&(y(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new Ee(new Ls(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:vr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lm),c.material.toneMapped=se.getTransfer(v.colorSpace)!==ue,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ee(new bi(2,2),new fe({name:"BackgroundMaterial",uniforms:vr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,S){T.getRGB(Hc,Yu(i)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:g,addToRenderList:_,dispose:M}}function jy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,D,I,z,H){let U=!1,B=u(L,z,I,D);r!==B&&(r=B,c(r.object)),U=d(L,z,I,H),U&&m(L,z,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(L,D,I,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,D,I,z){let H=z.wireframe===!0,U=n[D.id];U===void 0&&(U={},n[D.id]=U);let B=L.isInstancedMesh===!0?L.id:0,Y=U[B];Y===void 0&&(Y={},U[B]=Y);let q=Y[I.id];q===void 0&&(q={},Y[I.id]=q);let Q=q[H];return Q===void 0&&(Q=f(l()),q[H]=Q),Q}function f(L){let D=[],I=[],z=[];for(let H=0;H<e;H++)D[H]=0,I[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:z,object:L,attributes:{},index:null}}function d(L,D,I,z){let H=r.attributes,U=D.attributes,B=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let mt=H[q],Mt=U[q];if(Mt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),mt===void 0||mt.attribute!==Mt||Mt&&mt.data!==Mt.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function m(L,D,I,z){let H={},U=D.attributes,B=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let mt=U[q];mt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(mt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(mt=L.instanceColor));let Mt={};Mt.attribute=mt,mt&&mt.data&&(Mt.data=mt.data),H[q]=Mt,B++}r.attributes=H,r.attributesNum=B,r.index=z}function x(){let L=r.newAttributes;for(let D=0,I=L.length;D<I;D++)L[D]=0}function p(L){g(L,0)}function g(L,D){let I=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;I[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),H[L]!==D&&(i.vertexAttribDivisor(L,D),H[L]=D)}function _(){let L=r.newAttributes,D=r.enabledAttributes;for(let I=0,z=D.length;I<z;I++)D[I]!==L[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function y(L,D,I,z,H,U,B){B===!0?i.vertexAttribIPointer(L,D,I,H,U):i.vertexAttribPointer(L,D,I,z,H,U)}function M(L,D,I,z){x();let H=z.attributes,U=I.getAttributes(),B=D.defaultAttributeValues;for(let Y in U){let q=U[Y];if(q.location>=0){let Q=H[Y];if(Q===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let mt=Q.normalized,Mt=Q.itemSize,qt=t.get(Q);if(qt===void 0)continue;let $=qt.buffer,gt=qt.type,bt=qt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===ic;if(Q.isInterleavedBufferAttribute){let ot=Q.data,Xt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Be=Q.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ft=0;Ft<q.locationSize;Ft++)g(q.location+Ft,ot.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<q.locationSize;Ft++)p(q.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ft=0;Ft<q.locationSize;Ft++)y(q.location+Ft,Mt/q.locationSize,gt,mt,Xt*bt,(Be+Mt/q.locationSize*Ft)*bt,It)}else{if(Q.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)g(q.location+ot,Q.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ot=0;ot<q.locationSize;ot++)p(q.location+ot);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ot=0;ot<q.locationSize;ot++)y(q.location+ot,Mt/q.locationSize,gt,mt,Mt*bt,Mt/q.locationSize*ot*bt,It)}}else if(B!==void 0){let mt=B[Y];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(q.location,mt);break;case 3:i.vertexAttrib3fv(q.location,mt);break;case 4:i.vertexAttrib4fv(q.location,mt);break;default:i.vertexAttrib1fv(q.location,mt)}}}}_()}function T(){P();for(let L in n){let D=n[L];for(let I in D){let z=D[I];for(let H in z){let U=z[H];for(let B in U)h(U[B].object),delete U[B];delete z[H]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let I in D){let z=D[I];for(let H in z){let U=z[H];for(let B in U)h(U[B].object),delete U[B];delete z[H]}}delete n[L.id]}function v(L){for(let D in n){let I=n[D];for(let z in I){let H=I[z];if(H[L.id]===void 0)continue;let U=H[L.id];for(let B in U)h(U[B].object),delete U[B];delete H[L.id]}}}function b(L){for(let D in n){let I=n[D],z=L.isInstancedMesh===!0?L.id:0,H=I[z];if(H!==void 0){for(let U in H){let B=H[U];for(let Y in B)h(B[Y].object),delete B[Y];delete H[U]}delete I[z],Object.keys(I).length===0&&delete n[D]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Ky(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==pn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Sn&&v!==wn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:S}}function t1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;l.value=M,M=h(m,f,y,d);for(let T=0;T!==y;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Gp=256,e1=3,n1=20,cm=256,hm=16,i1=3,s1=new k,r1=new oe,qc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=s1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(r1));let p=new ia(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gp,Bc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Fs?this._setSize(t.image.length===0?Gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),n=Math.log2(t)-e1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a1(),this._integrationMaterial=o1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-i1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=l1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function a1(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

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
	`)}function o1(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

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
	`)}function l1(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n1}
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
	`)}function c1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===so||d===ro)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new go(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===so||d===ro,x=d===ds||d===Fs;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new qc(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new qc(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===so?f.mapping=ds:d===ro&&(f.mapping=Fs),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function h1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,y=p.count>=65535?Oa:Fa,M=new y(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,P=0;b<_;b+=3){let R=v[b+0],L=v[b+1],D=v[b+2];T[P++]=R,T[P++]=L,T[P++]=L,T[P++]=D,T[P++]=D,T[P++]=R}}else{g=p.version;for(let v=0,b=0;v<_;v+=3){let P=v+0,R=v+1,L=v+2;T[b++]=P,T[b++]=R,T[b++]=R,T[b++]=L,T[b++]=L,T[b++]=P}}M.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function f1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*u),v=new lr(S,M,T,u);v.type=wn,v.needsUpdate=!0;let b=y*4;for(let R=0;R<u;R++){let L=p[R],D=g[R],I=_[R],z=M*T*4*R;for(let H=0;H<L.count;H++){let U=H*b;d===!0&&(s.fromBufferAttribute(L,H),S[z+U+0]=s.x,S[z+U+1]=s.y,S[z+U+2]=s.z,S[z+U+3]=0),m===!0&&(s.fromBufferAttribute(D,H),S[z+U+4]=s.x,S[z+U+5]=s.y,S[z+U+6]=s.z,S[z+U+7]=0),x===!0&&(s.fromBufferAttribute(I,H),S[z+U+8]=s.x,S[z+U+9]=s.y,S[z+U+10]=s.z,S[z+U+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new St(M,T)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function m1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var g1={[Eu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Iu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function x1(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ee(h,u),d=new na(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,y=[],M=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let b=0;b<y.length;b++){let P=y[b];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,b=a.height;y.length>0&&o===null&&(o=new Ke(v,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(v,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&y.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Mi(v,b),r===!0&&(c.format=Gi,c.type=xr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<y.length;R++){let L=y[R];L.setSize&&L.setSize(v,b),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,v){if(p||S.toneMapping===Hi&&y.length===0)return!1;if(_=v,v!==null){let b=v.width,P=v.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,p=!0;let v=performance.now(),b=(v-T)/1e3;T=v;let P=a,R=o;for(let L=0;L<y.length;L++){let D=y[L];D.enabled!==!1&&(D.render(S,R,P,b),D.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},se.getTransfer(m)===ue&&(u.defines.SRGB_TRANSFER="");let L=g1[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var um=new bn,fm=new Mi(1,1),dm=new Ha(1),pm=new lr,mm=new Rl,gm=new ka,Wp=[],qp=[],Xp=new Float32Array(16),Yp=new Float32Array(9),Jp=new Float32Array(4);function ha(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yc(i,t){let e=qp[t];e===void 0&&(e=new Int32Array(t),qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Jp.set(n),i.uniformMatrix2fv(this.addr,!1,Jp),Ye(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Yp.set(n),i.uniformMatrix3fv(this.addr,!1,Yp),Ye(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Xp.set(n),i.uniformMatrix4fv(this.addr,!1,Xp),Ye(e,n)}}function T1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Jc(i){return i.version===0&&(i.compareFunction=Gu,i.needsUpdate=!0),i}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jc(fm):r=um,e.setTexture2D(t||r,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mm,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jc(dm):r=gm,e.setTextureCube(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pm,s)}function F1(i){switch(i){case 5126:return v1;case 35664:return y1;case 35665:return _1;case 35666:return M1;case 35674:return b1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return U1}}function O1(i,t){i.uniform1fv(this.addr,t)}function B1(i,t){let e=ha(t,this.size,2);i.uniform2fv(this.addr,e)}function k1(i,t){let e=ha(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=ha(t,this.size,4);i.uniform4fv(this.addr,e)}function V1(i,t){let e=ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G1(i,t){let e=ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W1(i,t){let e=ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function X1(i,t){i.uniform2iv(this.addr,t)}function Y1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function Z1(i,t){i.uniform1uiv(this.addr,t)}function $1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function K1(i,t){i.uniform4uiv(this.addr,t)}function Q1(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jc(fm):a=um;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t_(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mm,r[a])}function e_(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jc(dm):a=gm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pm,r[a])}function i_(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return k1;case 35666:return H1;case 35674:return V1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return q1;case 35667:case 35671:return X1;case 35668:case 35672:return Y1;case 35669:case 35673:return J1;case 5125:return Z1;case 36294:return $1;case 36295:return j1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var af=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F1(e.type)}},of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nf=/(\w+)(\])?(\[|\.)?/g;function Zp(i,t){i.seq.push(t),i.map[t.id]=t}function s_(i,t,e){let n=i.name,s=n.length;for(nf.lastIndex=0;;){let r=nf.exec(n),a=nf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zp(e,c===void 0?new af(o,i,t):new of(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lf(o),Zp(e,u)),e=u}}}var la=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r_=37297,a_=0;function o_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jp=new Vt;function l_(i){se._getMatrix(jp,se.workingColorSpace,i);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case La:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o_(i.getShaderSource(t),o)}else return r}function c_(i,t){let e=l_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h_={[Eu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[Cu]:"ACESFilmic",[Iu]:"AgX",[Lu]:"Neutral",[Pu]:"Custom"};function u_(i,t){let e=h_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new k;function f_(){se.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function p_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mo(i){return i!==""}function Qp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(i){return i.replace(g_,x_)}function x_(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cf(e)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(i){return i.replace(v_,y_)}function y_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var __={[no]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function M_(i){return __[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[Fs]:"ENVMAP_MODE_REFRACTION"};function S_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[Tu]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};function T_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function E_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S_(e),u=T_(e),f=d_(e),d=p_(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(mo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(x=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=cf(a),a=Qp(a,e),a=tm(a,e),o=cf(o),o=Qp(o,e),o=tm(o,e),a=em(a),o=em(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,y=g+p+o,M=$p(s,s.VERTEX_SHADER,_),T=$p(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(T)||"",z=L.trim(),H=D.trim(),U=I.trim(),B=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let q=Kp(s,M,"vertex"),Q=Kp(s,T,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+q+`
`+Q)}else z!==""?Ut("WebGLProgram: Program Info Log:",z):(H===""||U==="")&&(Y=!1);Y&&(R.diagnostics={runnable:B,programLog:z,vertexShader:{log:H,prefix:x},fragmentShader:{log:U,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new la(s,m),b=m_(s,m)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,r_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var A_=0,hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uf(t),e.set(t,n)),n}},uf=class{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}};function R_(i){return i===Wi||i===ho||i===uo}function C_(i,t,e,n,s,r){let a=new za,o=new hf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,P,R,L,D){let I=R.fog,z=L.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||H,U),Y=f[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Ut("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=Q!==void 0?Q.length:0,Mt=0;z.morphAttributes.position!==void 0&&(Mt=1),z.morphAttributes.normal!==void 0&&(Mt=2),z.morphAttributes.color!==void 0&&(Mt=3);let qt,$,gt,bt;if(Y){let vt=Xi[Y];qt=vt.vertexShader,$=vt.fragmentShader}else{qt=v.vertexShader,$=v.fragmentShader;let vt=o.getVertexShaderStage(v),Jt=o.getFragmentShaderStage(v);o.update(v,vt,Jt),gt=vt.id,bt=Jt.id}let It=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Xt=L.isInstancedMesh===!0,Be=L.isBatchedMesh===!0,Ft=!!v.map,de=!!v.matcap,Re=!!B,ne=Re&&B.isPMREMTexture===!0,en=!!v.aoMap,Ue=!!v.lightMap,Yn=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,hi=!!v.displacementMap,nn=!!v.emissiveMap,Pn=!!v.metalnessMap,Jn=!!v.roughnessMap,Zn=v.anisotropy>0,O=v.clearcoat>0,$n=v.diffuseRoughness>0,Pe=v.dispersion>0,Ie=v.retroreflectivity>0,ht=v.iridescence>0,We=v.sheen>0,Ot=v.transmission>0,Gt=Zn&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,V=O&&!!v.clearcoatRoughnessMap,et=$n&&!!v.diffuseRoughnessMap,K=ht&&!!v.iridescenceMap,lt=ht&&!!v.iridescenceThicknessMap,ut=We&&!!v.sheenColorMap,Z=We&&!!v.sheenRoughnessMap,j=!!v.specularMap,ct=!!v.specularColorMap,wt=!!v.specularIntensityMap,N=Ot&&!!v.transmissionMap,J=Ot&&!!v.thicknessMap,nt=!!v.gradientMap,rt=!!v.alphaMap,pt=v.alphaTest>0,xt=!!v.alphaHash,Bt=!!v.extensions,it=Hi;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(it=i.toneMapping);let Yt=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Rt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:qt,fragmentShader:$,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Be,batchingColor:Be&&L._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&L.instanceColor!==null,instancingMorph:Xt&&L.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ft,matcap:de,envMap:Re,envMapMode:Re&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Yt.length-1:null,envMapSize:ne?Yt[0].width:null,aoMap:en,lightMap:Ue,bumpMap:Yn,normalMap:Ce,displacementMap:hi,emissiveMap:nn,normalMapObjectSpace:Ce&&v.normalMapType===yp,normalMapTangentSpace:Ce&&v.normalMapType===Hu,packedNormalMap:Ce&&v.normalMapType===Hu&&R_(v.normalMap.format),metalnessMap:Pn,roughnessMap:Jn,anisotropy:Zn,anisotropyMap:Gt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:$n,diffuseRoughnessMap:et,dispersion:Pe,retroreflection:Ie,iridescence:ht,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:We,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ct,specularIntensityMap:wt,transmission:Ot,transmissionMap:N,thicknessMap:J,gradientMap:nt,opaque:v.transparent===!1&&v.blending===ra&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:xt,combine:v.combine,mapUv:Ft&&d(v.map.channel),aoMapUv:en&&d(v.aoMap.channel),lightMapUv:Ue&&d(v.lightMap.channel),bumpMapUv:Yn&&d(v.bumpMap.channel),normalMapUv:Ce&&d(v.normalMap.channel),displacementMapUv:hi&&d(v.displacementMap.channel),emissiveMapUv:nn&&d(v.emissiveMap.channel),metalnessMapUv:Pn&&d(v.metalnessMap.channel),roughnessMapUv:Jn&&d(v.roughnessMap.channel),anisotropyMapUv:Gt&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(v.sheenRoughnessMap.channel),specularMapUv:j&&d(v.specularMap.channel),specularColorMapUv:ct&&d(v.specularColorMap.channel),specularIntensityMapUv:wt&&d(v.specularIntensityMap.channel),transmissionMapUv:N&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:rt&&d(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ce||Zn),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ft||rt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:nn&&v.emissiveMap.isVideoTexture===!0&&se.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ne,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&v.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=f[v.type],P;if(b){let R=Xi[b];P=Fp.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new E_(i,b,v,s),c.push(P),h.set(b,P)),P}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function P_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function im(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,m,x,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||I_),n.length>1&&n.sort(d||im),s.length>1&&s.sort(d||im)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function L_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sm,i.set(n,[a])):s>=r.length?(a=new sm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new oe};break;case"SpotLight":e={position:new k,direction:new k,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function D_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F_(i){let t=new N_,e=D_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ee,a=new ee;function o(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,_=0,y=0,M=0,T=0,S=0,v=0,b=0,P=0;c.sort(U_);for(let L=0,D=c.length;L<D;L++){let I=c[L],z=I.color,H=I.intensity,U=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wi?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=B;let mt=q.getViewportCount();for(let Mt=0;Mt<mt;Mt++)n.sunShadowMatrix[x+Mt]=q.getMatrix(Mt),n.sunShadowCascade[x+Mt]=q._cascadeData[Mt];x+=mt,m++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(z).multiplyScalar(H),Y.distance=U,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[_]=Y;let q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=q.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=B,v++}_++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(z).multiplyScalar(H),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=Y,y++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(H),Y.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[M]=Y,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=b,n.version=z_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function rm(i){let t=new F_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rm(i),t.set(s,[o])):r>=a.length?(o=new rm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`,H_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],V_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],am=new ee,po=new k,sf=new k;function G_(i,t,e){let n=new hr,s=new St,r=new St,a=new pe,o=new Bl,l=new kl,c={},h=e.maxTextureSize,u={[Us]:sn,[sn]:Us,[Ne]:Ne},f=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:B_,fragmentShader:k_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Le;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let g=this.type;this.render=function(S,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Qd&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(mr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=S.length;z<H;z++){let U=S[z],B=U.shadow;if(B===void 0){Ut("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===sa){if(U.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ke(s.x,s.y,{format:Wi,type:Tn,minFilter:ye,magFilter:ye,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Mi(s.x,s.y,wn),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Oi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=me,B.map.depthTexture.magFilter=me}else U.isPointLight?(B.map=new go(s.x),B.map.depthTexture=new Ha(s.x,On)):(B.map=new Ke(s.x,s.y),B.map.depthTexture=new Mi(s.x,s.y,On)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Oi,this.type===no?(B.map.depthTexture.compareFunction=q?Vu:fo,B.map.depthTexture.minFilter=ye,B.map.depthTexture.magFilter=ye):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=me,B.map.depthTexture.magFilter=me);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,b);let mt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Mt=0;Mt<Q;Mt++){let qt=B.getCamera(Mt);if(U.isPointLight){let $=B.camera,gt=B.matrix,bt=U.distance||$.far;bt!==$.far&&($.far=bt,$.updateProjectionMatrix()),po.setFromMatrixPosition(U.matrixWorld),$.position.copy(po),sf.copy($.position),sf.add(H_[Mt]),$.up.copy(V_[Mt]),$.lookAt(sf),$.updateMatrixWorld(),gt.makeTranslation(-po.x,-po.y,-po.z),am.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(am,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(Mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}n=B.getFrustum(Mt),M(v,b,qt,U,mt,this.type)}B.isPointLightShadow!==!0&&this.type===sa&&_(B,b),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,L)};function _(S,v){let b=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(s.x,s.y,{format:Wi,type:Tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,d,x,null)}function y(S,v,b,P){let R=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=R.uuid,I=v.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let H=z[I];H===void 0&&(H=R.clone(),z[I]=H,v.addEventListener("dispose",T)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,P===sa?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=b}return R}function M(S,v,b,P,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===sa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let z=t.update(S),H=S.material;if(Array.isArray(H)){let U=z.groups;for(let B=0,Y=U.length;B<Y;B++){let q=U[B],Q=H[q.materialIndex];if(Q&&Q.visible){let mt=y(S,Q,P,L);S.onBeforeShadow(i,S,v,b,z,mt,q),i.renderBufferDirect(b,null,z,mt,S,q),S.onAfterShadow(i,S,v,b,z,mt,q)}}}else if(H.visible){let U=y(S,H,P,L);S.onBeforeShadow(i,S,v,b,z,U,null),i.renderBufferDirect(b,null,z,U,S,null),S.onAfterShadow(i,S,v,b,z,U,null)}}let I=S.children;for(let z=0,H=I.length;z<H;z++)M(I[z],v,b,P,R,L)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function W_(i,t){function e(){let N=!1,J=new pe,nt=null,rt=new pe(0,0,0,0);return{setMask:function(pt){nt!==pt&&!N&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){N=pt},setClear:function(pt,xt,Bt,it,Yt){Yt===!0&&(pt*=it,xt*=it,Bt*=it),J.set(pt,xt,Bt,it),rt.equals(J)===!1&&(i.clearColor(pt,xt,Bt,it),rt.copy(J))},reset:function(){N=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,nt=null,rt=null,pt=null;return{setReversed:function(xt){if(J!==xt){let Bt=t.get("EXT_clip_control");xt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),J=xt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(xt){xt?ot(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(xt){nt!==xt&&!N&&(i.depthMask(xt),nt=xt)},setFunc:function(xt){if(J&&(xt=Cp[xt]),rt!==xt){switch(xt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=xt}},setLocked:function(xt){N=xt},setClear:function(xt){pt!==xt&&(pt=xt,J&&(xt=1-xt),i.clearDepth(xt))},reset:function(){N=!1,nt=null,rt=null,pt=null,J=!1}}}function s(){let N=!1,J=null,nt=null,rt=null,pt=null,xt=null,Bt=null,it=null,Yt=null;return{setTest:function(Rt){N||(Rt?ot(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Rt){J!==Rt&&!N&&(i.stencilMask(Rt),J=Rt)},setFunc:function(Rt,vt,Jt){(nt!==Rt||rt!==vt||pt!==Jt)&&(i.stencilFunc(Rt,vt,Jt),nt=Rt,rt=vt,pt=Jt)},setOp:function(Rt,vt,Jt){(xt!==Rt||Bt!==vt||it!==Jt)&&(i.stencilOp(Rt,vt,Jt),xt=Rt,Bt=vt,it=Jt)},setLocked:function(Rt){N=Rt},setClear:function(Rt){Yt!==Rt&&(i.clearStencil(Rt),Yt=Rt)},reset:function(){N=!1,J=null,nt=null,rt=null,pt=null,xt=null,Bt=null,it=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,T=null,S=null,v=null,b=new oe(0,0,0),P=0,R=!1,L=null,D=null,I=null,z=null,H=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Y>=2);let Q=null,mt={},Mt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),$=new pe().fromArray(Mt),gt=new pe().fromArray(qt);function bt(N,J,nt,rt){let pt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(N,xt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<nt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(J+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return xt}let It={};It[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(qr),Ce(!1),hi(_u),ot(i.CULL_FACE),Ue(mr);function ot(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Xt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Be(N,J){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[N]===J?!1:(i.bindFramebuffer(N,J),f[N]=J,!0)}function Ft(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function de(N,J){let nt=m,rt=!1;if(N){nt=d.get(J),nt===void 0&&(nt=[],d.set(J,nt));let pt=N.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Bt=pt.length;xt<Bt;xt++)nt[xt]=i.COLOR_ATTACHMENT0+xt;nt.length=pt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function Re(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let ne={[gr]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};ne[np]=i.MIN,ne[ip]=i.MAX;let en={[sp]:i.ZERO,[tc]:i.ONE,[rp]:i.SRC_COLOR,[Su]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[ec]:i.ONE_MINUS_SRC_COLOR,[wu]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(N,J,nt,rt,pt,xt,Bt,it,Yt,Rt){if(N===mr){p===!0&&(Xt(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),N!==Ql){if(N!==g||Rt!==R){if((_!==gr||T!==gr)&&(i.blendEquation(i.FUNC_ADD),_=gr,T=gr),Rt)switch(N){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",N);break}else switch(N){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mu:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",N);break}y=null,M=null,S=null,v=null,b.set(0,0,0),P=0,g=N,R=Rt}return}pt=pt||J,xt=xt||nt,Bt=Bt||rt,(J!==_||pt!==T)&&(i.blendEquationSeparate(ne[J],ne[pt]),_=J,T=pt),(nt!==y||rt!==M||xt!==S||Bt!==v)&&(i.blendFuncSeparate(en[nt],en[rt],en[xt],en[Bt]),y=nt,M=rt,S=xt,v=Bt),(it.equals(b)===!1||Yt!==P)&&(i.blendColor(it.r,it.g,it.b,Yt),b.copy(it),P=Yt),g=N,R=!1}function Yn(N,J){N.side===Ne?Xt(i.CULL_FACE):ot(i.CULL_FACE);let nt=N.side===sn;J&&(nt=!nt),Ce(nt),N.blending===ra&&N.transparent===!1?Ue(mr):Ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;o.setTest(rt),rt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Pn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function hi(N){N!==jd?(ot(i.CULL_FACE),N!==D&&(N===_u?i.cullFace(i.BACK):N===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),D=N}function nn(N){N!==I&&(B&&i.lineWidth(N),I=N)}function Pn(N,J,nt){N?(ot(i.POLYGON_OFFSET_FILL),(z!==J||H!==nt)&&(z=J,H=nt,a.getReversed()&&(J=-J,nt=-nt),i.polygonOffset(J,nt))):Xt(i.POLYGON_OFFSET_FILL)}function Jn(N){N?ot(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function Zn(N){N===void 0&&(N=i.TEXTURE0+U-1),Q!==N&&(i.activeTexture(N),Q=N)}function O(N,J,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+U-1:nt=Q);let rt=mt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},mt[nt]=rt),(rt.type!==N||rt.texture!==J)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(N,J||It[N]),rt.type=N,rt.texture=J)}function $n(){let N=mt[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function ht(){try{i.texSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function We(){try{i.texSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function A(){try{i.texStorage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function V(){try{i.texImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function et(){try{i.texImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function K(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function lt(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function ut(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function Z(N){gt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function j(N,J){let nt=c.get(J);nt===void 0&&(nt=new WeakMap,c.set(J,nt));let rt=nt.get(N);rt===void 0&&(rt=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,rt,rt),nt.set(N,rt))}function ct(N,J,nt){let pt=c.get(J).get(N);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,mt={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,T=null,S=null,v=null,b=new oe(0,0,0),P=0,R=!1,L=null,D=null,I=null,z=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Xt,bindFramebuffer:Be,getBoundFramebuffer:Ft,drawBuffers:de,useProgram:Re,setBlending:Ue,setMaterial:Yn,setFlipSided:Ce,setCullFace:hi,setLineWidth:nn,setPolygonOffset:Pn,setScissorTest:Jn,activeTexture:Zn,bindTexture:O,unbindTexture:$n,compressedTexImage2D:Pe,compressedTexImage3D:Ie,texImage2D:V,texImage3D:et,pixelStorei:lt,getParameter:K,updateUBOMapping:j,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:w,texSubImage2D:ht,texSubImage3D:We,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Gt,scissor:ut,viewport:Z,reset:wt}}function q_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return p?new OffscreenCanvas(A,w):Xr("canvas")}function _(A,w,V){let et=1,K=Gt(A);if((K.width>V||K.height>V)&&(et=V/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(et*K.width),ut=Math.floor(et*K.height);f===void 0&&(f=g(lt,ut));let Z=w?g(lt,ut):f;return Z.width=lt,Z.height=ut,Z.getContext("2d").drawImage(A,0,0,lt,ut),Ut("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+ut+")."),Z}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function y(A){return A.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,w,V,et,K,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),V===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),V===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),V===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let j=lt?La:se.getTransfer(K);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=j===ue?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),V===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,w){let V;return A?w===null||w===On||w===xr?V=i.DEPTH24_STENCIL8:w===wn?V=i.DEPTH32F_STENCIL8:w===aa&&(V=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===On||w===xr?V=i.DEPTH_COMPONENT24:w===wn?V=i.DEPTH_COMPONENT32F:w===aa&&(V=i.DEPTH_COMPONENT16),V}function b(A,w){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==me&&A.minFilter!==ye?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function P(A){let w=new WeakRef(A);n.get(A).__ref=w,m.add(w),x.register(A,w,w)}function R(A){let w=n.get(A).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function L(A){I(A.target)}function D(A){z(A.target)}function I(A){A.removeEventListener("dispose",L),R(A),U(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",D),R(A),Y(A)}function H(){for(let A of m){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):I(w))}m.clear(),u.clear()}function U(A){let w=n.get(A);if(w.__webglInit===void 0)return;let V=A.source,et=d.get(V);if(et){let K=et[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(A),Object.keys(et).length===0&&d.delete(V)}n.remove(A)}function B(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let V=A.source,et=d.get(V);delete et[w.__cacheKey],a.memory.textures--}function Y(A){let w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&I(V),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let lt=0;lt<w.__webglFramebuffer[K].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[K][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=A.textures;for(let K=0,lt=et.length;K<lt;K++){let ut=n.get(et[K]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[K])}n.remove(A)}let q=0;function Q(){q=0}function mt(){return q}function Mt(A){q=A}function qt(){let A=q;return A>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function gt(A,w){let V=n.get(A);if(A.isVideoTexture&&We(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let et=A.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(V,A,w);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function bt(A,w){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Ue(V,A,w);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function It(A,w){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Ue(V,A,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function ot(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Yn(V,A,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Xt={[Cs]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},Be={[me]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[Du]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[xp]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Ft={[Mp]:i.NEVER,[Gu]:i.ALWAYS,[bp]:i.LESS,[fo]:i.LEQUAL,[Sp]:i.EQUAL,[Vu]:i.GEQUAL,[wp]:i.GREATER,[Tp]:i.NOTEQUAL};function de(A,w){let V=w.magFilter,et=w.minFilter;if(w.type===wn&&w.format!==Oi&&w.format!==Gi&&t.has("OES_texture_float_linear")===!1&&((V!==me||et!==me&&et!==nc)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=me,et=et!==me&&et!==ye&&w.mipmaps.length>0?nc:me),i.texParameteri(A,i.TEXTURE_WRAP_S,Xt[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Xt[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Xt[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Be[V]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Be[et]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===me||w.minFilter!==Du&&w.minFilter!==Vi||w.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Re(A,w){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",L),P(w));let et=w.source,K=d.get(et);K===void 0&&(K={},d.set(et,K));let lt=$(w);if(lt!==A.__cacheKey){K[lt]===void 0&&(K[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[lt].usedTimes++;let ut=K[A.__cacheKey];ut!==void 0&&(K[A.__cacheKey].usedTimes--,ut.usedTimes===0&&B(w)),A.__cacheKey=lt,A.__webglTexture=K[lt].texture}return V}function ne(A,w,V){return Math.floor(Math.floor(A/V)/w)}function en(A,w,V,et){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,et,w.data);else{lt.sort((wt,N)=>wt.start-N.start);let ut=0;for(let wt=1;wt<lt.length;wt++){let N=lt[ut],J=lt[wt],nt=N.start+N.count,rt=ne(J.start,w.width,4),pt=ne(N.start,w.width,4);J.start<=nt+1&&rt===pt&&ne(J.start+J.count-1,w.width,4)===rt?N.count=Math.max(N.count,J.start+J.count-N.start):(++ut,lt[ut]=J)}lt.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let wt=0,N=lt.length;wt<N;wt++){let J=lt[wt],nt=Math.floor(J.start/4),rt=Math.ceil(J.count/4),pt=nt%w.width,xt=Math.floor(nt/w.width),Bt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,pt,xt,Bt,it,V,et,w.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Ue(A,w,V){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let K=Re(A,w),lt=w.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+V);let ut=n.get(lt);if(lt.version!==ut.__version||K===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=se.getPrimaries(se.workingColorSpace),Yt=w.colorSpace===Bn?null:se.getPrimaries(w.colorSpace),Rt=w.colorSpace===Bn||it===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,s.maxTextureSize);j=Ot(w,j);let ct=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),N=S(w.internalFormat,ct,wt,w.normalized,w.colorSpace,w.isVideoTexture);de(et,w);let J,nt=w.mipmaps,rt=w.isVideoTexture!==!0,pt=ut.__version===void 0||K===!0,xt=lt.dataReady,Bt=b(w,j);if(w.isDepthTexture)N=v(w.format===Gi,w.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,ct,wt,null));else if(w.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Bt,N,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)J=nt[it],rt?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ct,wt,J.data):e.texImage2D(i.TEXTURE_2D,it,N,J.width,J.height,0,ct,wt,J.data);w.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Bt,N,j.width,j.height),xt&&en(w,j,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,ct,wt,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,N,nt[0].width,nt[0].height,j.depth);for(let it=0,Yt=nt.length;it<Yt;it++)if(J=nt[it],w.format!==pn)if(ct!==null)if(rt){if(xt)if(w.layerUpdates.size>0){let Rt=$u(J.width,J.height,w.format,w.type);for(let vt of w.layerUpdates){let Jt=J.data.subarray(vt*Rt/J.data.BYTES_PER_ELEMENT,(vt+1)*Rt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,J.width,J.height,1,ct,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,ct,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,N,J.width,J.height,j.depth,0,J.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,ct,wt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,N,J.width,J.height,j.depth,0,ct,wt,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Bt,N,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)J=nt[it],w.format!==pn?ct!==null?rt?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ct,J.data):e.compressedTexImage2D(i.TEXTURE_2D,it,N,J.width,J.height,0,J.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ct,wt,J.data):e.texImage2D(i.TEXTURE_2D,it,N,J.width,J.height,0,ct,wt,J.data)}else if(w.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,N,j.width,j.height,j.depth),xt)if(w.layerUpdates.size>0){let it=$u(j.width,j.height,w.format,w.type);for(let Yt of w.layerUpdates){let Rt=j.data.subarray(Yt*it/j.data.BYTES_PER_ELEMENT,(Yt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,j.width,j.height,1,ct,wt,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ct,wt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,ct,wt,j.data);else if(w.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Bt,N,j.width,j.height,j.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ct,wt,j.data)):e.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,ct,wt,j.data);else if(w.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Bt,N,j.width,j.height);else{let it=j.width,Yt=j.height;for(let Rt=0;Rt<Bt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,N,it,Yt,0,ct,wt,null),it>>=1,Yt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),u.add(w),it.onpaint=Jt=>{let ke=Jt.changedElements;for(let ui of u)ke.includes(ui.image)&&(ui.needsUpdate=!0)},it.requestPaint();return}let Yt;try{Yt=it.getElementImageDefaultSize(j)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;it.requestPaint();return}let Rt=Math.ceil(Yt.width),vt=Math.ceil(Yt.height);if(Rt===0||vt===0)return;(pt||A.__width!==Rt||A.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let it=Gt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,N,it.width,it.height)}for(let it=0,Yt=nt.length;it<Yt;it++)J=nt[it],rt?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,wt,J):e.texImage2D(i.TEXTURE_2D,it,N,ct,wt,J);w.generateMipmaps=!1}else if(rt){if(pt){let it=Gt(j);e.texStorage2D(i.TEXTURE_2D,Bt,N,it.width,it.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,j)}else e.texImage2D(i.TEXTURE_2D,0,N,ct,wt,j);y(w)&&w.mipmapsAutoUpdate===!0&&M(et),ut.__version=lt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Yn(A,w,V){if(w.image.length!==6)return;let et=Re(A,w),K=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let lt=n.get(K);if(K.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let ut=se.getPrimaries(se.workingColorSpace),Z=w.colorSpace===Bn?null:se.getPrimaries(w.colorSpace),j=w.colorSpace===Bn||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ct=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let vt=0;vt<6;vt++)!ct&&!wt?N[vt]=_(w.image[vt],!0,s.maxCubemapSize):N[vt]=wt?w.image[vt].image:w.image[vt],N[vt]=Ot(w,N[vt]);let J=N[0],nt=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),pt=S(w.internalFormat,nt,rt,w.normalized,w.colorSpace),xt=w.isVideoTexture!==!0,Bt=lt.__version===void 0||et===!0,it=K.dataReady,Yt=b(w,J);de(i.TEXTURE_CUBE_MAP,w);let Rt;if(w.isDepthTexture){if(pt=v(w.format===Gi,w.type),Bt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,J.width,J.height,0,nt,rt,null)}else if(ct){xt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,J.width,J.height);for(let vt=0;vt<6;vt++){Rt=N[vt].mipmaps;for(let Jt=0;Jt<Rt.length;Jt++){let ke=Rt[Jt];w.format!==pn?nt!==null?xt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,0,0,ke.width,ke.height,nt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,pt,ke.width,ke.height,0,ke.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,0,0,ke.width,ke.height,nt,rt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt,pt,ke.width,ke.height,0,nt,rt,ke.data)}}}else{if(Rt=w.mipmaps,xt&&Bt){Rt.length>0&&Yt++;let vt=Gt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,N[vt].width,N[vt].height,nt,rt,N[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,N[vt].width,N[vt].height,0,nt,rt,N[vt].data);for(let Jt=0;Jt<Rt.length;Jt++){let ui=Rt[Jt].image[vt].image;xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,0,0,ui.width,ui.height,nt,rt,ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,pt,ui.width,ui.height,0,nt,rt,ui.data)}}else{xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,rt,N[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,nt,rt,N[vt]);for(let Jt=0;Jt<Rt.length;Jt++){let ke=Rt[Jt];xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,0,0,nt,rt,ke.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Jt+1,pt,nt,rt,ke.image[vt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=K.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Ce(A,w,V,et,K,lt){let ut=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),j=S(V.internalFormat,ut,Z,V.normalized,V.colorSpace),ct=n.get(w),wt=n.get(V);if(wt.__renderTarget=w,!ct.__hasExternalTextures){let N=Math.max(1,w.width>>lt),J=Math.max(1,w.height>>lt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,j,N,J,w.depth,0,ut,Z,null):e.texImage2D(K,lt,j,N,J,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,wt.__webglTexture,0,Ie(w)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,K,wt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hi(A,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let et=w.depthTexture,K=et&&et.isDepthTexture?et.type:null,lt=v(w.stencilBuffer,K),ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),lt,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),lt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,lt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let et=w.textures;for(let K=0;K<et.length;K++){let lt=et[K],ut=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),j=S(lt.internalFormat,ut,Z,lt.normalized,lt.colorSpace);ht(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),j,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nn(A,w,V){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(w.depthTexture);K.__renderTarget=w;let lt=et?w.depthTexture.image[0]:w.depthTexture.image;(!K.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),et?ot(w.depthTexture,0):gt(w.depthTexture,0);let ut=K.__webglTexture,Z=Ie(w),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ct=w.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Oi)ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,ut,0);else if(w.depthTexture.format===Gi)ht(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,j,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,j,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(A){let w=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=et}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)nn(w.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?nn(w.__webglFramebuffer[0],A,0):nn(w.__webglFramebuffer,A,0);else if(V){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),hi(w.__webglDepthbuffer[et],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),hi(w.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jn(A,w,V){let et=n.get(A);w!==void 0&&Ce(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pn(A)}function Zn(A){let w=A.texture,V=n.get(A),et=n.get(w);A.addEventListener("dispose",D),P(A);let K=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ut=K.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),lt){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let j=0;j<w.mipmaps.length;j++)V.__webglFramebuffer[Z][j]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,j=K.length;Z<j;Z++){let ct=n.get(K[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let j=K[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ct=r.convert(j.format,j.colorSpace),wt=r.convert(j.type),N=S(j.internalFormat,ct,wt,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=Ie(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),hi(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),de(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ce(V.__webglFramebuffer[Z][j],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Ce(V.__webglFramebuffer[Z],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,j=K.length;Z<j;Z++){let ct=K[Z],wt=n.get(ct),N=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(N=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,wt.__webglTexture),de(N,ct),Ce(V.__webglFramebuffer,A,ct,i.COLOR_ATTACHMENT0+Z,N,0),y(ct)&&M(N)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),de(Z,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ce(V.__webglFramebuffer[j],A,w,i.COLOR_ATTACHMENT0,Z,j);else Ce(V.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,Z,0);y(w)?M(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Pn(A)}function O(A){let w=A.textures;for(let V=0,et=w.length;V<et;V++){let K=w[V];if(y(K)&&K.mipmapsAutoUpdate===!0){let lt=T(A),ut=n.get(K).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}let $n=[];function Pe(A){if(A.samples>0){if(ht(A)===!1){let w=A.textures,V=A.width,et=A.height,K=i.COLOR_BUFFER_BIT,lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),Z=w.length>1;if(Z)for(let ct=0;ct<w.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<w.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(w[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,K,i.NEAREST),l===!0&&($n.length=0,$n.push(i.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&$n.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<w.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(w[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function We(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Ot(A,w){let V=A.colorSpace,et=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==or&&V!==Bn&&(se.getTransfer(V)===ue?(et!==pn||K!==Sn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",V)),w}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=Q,this.getTextureUnits=mt,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=ot,this.rebindTextures=Jn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ht,this.dispose=H}function X_(i,t){function e(n,s=Bn){let r,a=se.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===ku)return i.RGB;if(n===pn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===ao||n===oo||n===lo||n===co)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===ho||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Dc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===uo||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:Y_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new ff,g={},_=e.getContextAttributes(),y=null,M=null,T=[],S=[],v=new St,b=null,P=null,R=new dn;R.viewport=new pe;let L=new dn;L.viewport=new pe;let D=[R,L],I=new jl,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=T[$];return gt===void 0&&(gt=new Zr,T[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=T[$];return gt===void 0&&(gt=new Zr,T[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=T[$];return gt===void 0&&(gt=new Zr,T[$]=gt),gt.getHandSpace()};function U($){let gt=S.indexOf($.inputSource);if(gt===-1)return;let bt=T[gt];bt!==void 0&&(bt.update($.inputSource,$.frame,c||a),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<T.length;$++){let gt=S[$];gt!==null&&(S[$]=null,T[$].disconnect(gt))}z=null,H=null,p.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?Gi:Oi,It=_.stencil?xr:On);let Xt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ke(f.textureWidth,f.textureHeight,{format:pn,type:Sn,depthTexture:new Mi(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ke(d.framebufferWidth,d.framebufferHeight,{format:pn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let gt=0;gt<$.removed.length;gt++){let bt=$.removed[gt],It=S.indexOf(bt);It>=0&&(S[It]=null,T[It].disconnect(bt))}for(let gt=0;gt<$.added.length;gt++){let bt=$.added[gt],It=S.indexOf(bt);if(It===-1){for(let Xt=0;Xt<T.length;Xt++)if(Xt>=S.length){S.push(bt),It=Xt;break}else if(S[Xt]===null){S[Xt]=bt,It=Xt;break}if(It===-1)break}let ot=T[It];ot&&ot.connect(bt)}}function q($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let gt=$.near,bt=$.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),I.near=L.near=R.near=gt,I.far=L.far=R.far=bt,(z!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,H=I.far),I.layers.mask=$.layers.mask|6,R.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let It=$.parent,ot=I.cameras;q(I,It);for(let Xt=0;Xt<ot.length;Xt++)q(ot[Xt],It);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Q($,I,It)};function Q($,gt,bt){bt===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function($){return g[$]};let mt=null;function Mt($,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;bt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let Ft=0;Ft<bt.length;Ft++){let de=bt[Ft],Re=null;if(d!==null)Re=d.getViewport(de);else{let en=u.getViewSubImage(f,de);Re=en.viewport,Ft===0&&(t.setRenderTargetTextures(M,en.colorTexture,en.depthStencilTexture),t.setRenderTarget(M))}let ne=D[Ft];ne===void 0&&(ne=new dn,ne.layers.enable(Ft),ne.viewport=new pe,D[Ft]=ne),ne.matrix.fromArray(de.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(de.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Re.x,Re.y,Re.width,Re.height),Ft===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(ne)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ft=u.getDepthInformation(bt[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ft=0;Ft<bt.length;Ft++){let de=bt[Ft].camera;if(de){let Re=g[de];Re||(Re=new Va,g[de]=Re);let ne=u.getCameraImage(de);Re.sourceTexture=ne}}}}for(let bt=0;bt<T.length;bt++){let It=S[bt],ot=T[bt];It!==null&&ot!==void 0&&ot.update(It,gt,c||a)}mt&&mt($,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let qt=new om;qt.setAnimationLoop(Mt),this.setAnimationLoop=function($){mt=$},this.dispose=function(){}}},Z_=new ee,xm=new Vt;xm.set(-1,0,0,0,1,0,0,0,1);function $_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Yu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],S,P,T);else h(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,T){if(f(_,y,M,T)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let R=v[P],L=x(R,!0);u(R,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,T){let S=_.value,v=y+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let b=T[v],P=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(P=!0);return P}return d(S,T,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let T=y[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,T=16;for(let v=0,b=y.length;v<b;v++){let P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,L=P.length;R<L;R++){let D=P[R],I=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(y[v])||Array.isArray(D.value),H=M;for(let B=0,Y=I.length;B<Y;B++){let q=I[B],Q=x(q,z),mt=M%T,Mt=mt%Q.boundary,qt=mt+Mt;M+=Mt,qt!==0&&T-qt<Q.storage&&(M+=T-qt),B===0&&(H=M),M+=Q.storage}let U=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new U((M-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let S=M%T;return S>0&&(M+=T-S),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var K_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Q_(){return qi===null&&(qi=new _i(K_,16,16,Wi,Tn),qi.name="DFG_LUT",qi.minFilter=ye,qi.magFilter=ye,qi.wrapS=Ui,qi.wrapT=Ui,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Xc=class{constructor(t={}){let{canvas:e=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([lc,oc,ac]),g=new Set([Sn,On,aa,xr,sc,rc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,I=null,z=null,H=null;this._outputColorSpace=Nn;let U=0,B=0,Y=null,q=-1,Q=null,mt=new pe,Mt=new pe,qt=null,$=new oe(0),gt=0,bt=e.width,It=e.height,ot=1,Xt=null,Be=null,Ft=new pe(0,0,bt,It),de=new pe(0,0,bt,It),Re=!1,ne=new hr,en=new Pl,Ue=!1,Yn=!1,Ce=new ee,hi=new k,nn=new pe,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function Zn(){return Y===null?ot:1}let O=n;function $n(E,F){return e.getContext(E,F)}let Pe,Ie,ht,We,Ot,Gt,A,w,V,et,K,lt,ut,Z,j,ct,wt,N,J,nt,rt,pt,xt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){let F="webgl2";if(O=$n(F,E),O===null)throw $n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(E){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),kt("WebGLRenderer: "+E.message),E}function Bt(){Pe=new h1(O),Pe.init(),rt=new X_(O,Pe),Ie=new Qy(O,Pe,t,rt),ht=new W_(O,Pe),Ie.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),I=O.createFramebuffer(),z=O.createFramebuffer(),H=O.createFramebuffer(),We=new d1(O),Ot=new P_,Gt=new q_(O,Pe,ht,Ot,Ie,rt,We),A=new c1(R),w=new fx(O),pt=new jy(O,w),V=new u1(O,w,We,pt),et=new m1(O,V,w,pt,We),N=new p1(O,Ie,Gt),j=new t1(Ot),K=new C_(R,A,Pe,Ie,pt,j),lt=new $_(R,Ot),ut=new L_,Z=new O_(Pe),wt=new $y(R,A,ht,et,m,l),ct=new G_(R,et,Ie),xt=new j_(O,We,Ie,ht),J=new Ky(O,Pe,We),nt=new f1(O,Pe,We),We.programs=K.programs,R.capabilities=Ie,R.extensions=Pe,R.properties=Ot,R.renderLists=ut,R.shadowMap=ct,R.state=ht,R.info=We}x!==Sn&&(P=new x1(x,e.width,e.height,o,s,r));let it=new df(R,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(E){E===void 0||E===ot||(ot=E,this.setSize(bt,It,!1))},this.getSize=function(E){return E.set(bt,It)},this.setSize=function(E,F,X=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,It=F,e.width=Math.floor(E*ot),e.height=Math.floor(F*ot),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(bt*ot,It*ot).floor()},this.setDrawingBufferSize=function(E,F,X){bt=E,It=F,ot=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===Sn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(mt)},this.getViewport=function(E){return E.copy(Ft)},this.setViewport=function(E,F,X,G){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,F,X,G),ht.viewport(mt.copy(Ft).multiplyScalar(Zn()).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,F,X,G){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,F,X,G),ht.scissor(Mt.copy(de).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(E){ht.setScissorTest(Re=E)},this.setOpaqueSort=function(E){Xt=E},this.setTransparentSort=function(E){Be=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let G=0;if(E){let W=!1;if(Y!==null){let ft=Y.texture.format;W=p.has(ft)}if(W){let ft=Y.texture.type,Tt=g.has(ft),dt=wt.getClearColor(),_t=wt.getClearAlpha(),Lt=dt.r,Ht=dt.g,ie=dt.b;Tt?(_[0]=Lt,_[1]=Ht,_[2]=ie,_[3]=_t,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Lt,y[1]=Ht,y[2]=ie,y[3]=_t,O.clearBufferiv(O.COLOR,0,y))}else G|=O.COLOR_BUFFER_BIT}F&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P!==null&&P.dispose(),wt.dispose(),ut.dispose(),Z.dispose(),Gt.dispose(),Ot.dispose(),A.dispose(),et.dispose(),V.dispose(),pt.dispose(),xt.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",sd),it.removeEventListener("sessionend",rd),Qs.stop()};function Yt(E){E.preventDefault(),Da("WebGLRenderer: Context Lost."),L=!0}function Rt(){Da("WebGLRenderer: Context Restored."),L=!1;let E=We.autoReset,F=ct.enabled,X=ct.autoUpdate,G=ct.needsUpdate,W=ct.type;Bt(),We.autoReset=E,ct.enabled=F,ct.autoUpdate=X,ct.needsUpdate=G,ct.type=W}function vt(E){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Jt(E){let F=E.target;F.removeEventListener("dispose",Jt),ke(F)}function ke(E){ui(E),Ot.remove(E)}function ui(E){let F=Ot.get(E).programs;F!==void 0&&(F.forEach(function(X){K.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,G,W,ft){F===null&&(F=Pn);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=J0(E,F,X,G,W);ht.setMaterial(G,Tt);let _t=X.index,Lt=1;if(G.wireframe===!0){if(_t=V.getWireframeAttribute(X),_t===void 0)return;Lt=2}let Ht=X.drawRange,ie=X.attributes.position,At=Ht.start*Lt,Qt=(Ht.start+Ht.count)*Lt;ft!==null&&(At=Math.max(At,ft.start*Lt),Qt=Math.min(Qt,(ft.start+ft.count)*Lt)),_t!==null?(At=Math.max(At,0),Qt=Math.min(Qt,_t.count)):ie!=null&&(At=Math.max(At,0),Qt=Math.min(Qt,ie.count));let Fe=Qt-At;if(Fe<0||Fe===1/0)return;pt.setup(W,G,dt,X,_t);let Me,ve=J;if(_t!==null&&(Me=w.get(_t),ve=nt,ve.setIndex(Me)),W.isMesh)G.wireframe===!0?(ht.setLineWidth(G.wireframeLinewidth*Zn()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(W.isLine){let cn=G.linewidth;cn===void 0&&(cn=1),ht.setLineWidth(cn*Zn()),W.isLineSegments?ve.setMode(O.LINES):W.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else W.isPoints?ve.setMode(O.POINTS):W.isSprite&&ve.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let cn=W._multiDrawStarts,Et=W._multiDrawCounts,_n=W._multiDrawCount,he=_t?w.get(_t).bytesPerElement:1,tr=Ot.get(G).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)tr.setValue(O,"_gl_DrawID",hn),ve.render(cn[hn]/he,Et[hn])}else if(W.isInstancedMesh)ve.renderInstances(At,Fe,W.count);else if(X.isInstancedBufferGeometry){let cn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,cn);ve.renderInstances(At,Fe,Et)}else ve.render(At,Fe)};function id(E,F,X,G){D!==null&&E.isNodeMaterial&&D.setObject(G,E),Ue===!0&&j.setState(E,X,!1),E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,Ma(E,F,G),E.side=Us,E.needsUpdate=!0,Ma(E,F,G),E.side=Ne):Ma(E,F,G)}this.compile=function(E,F,X=null){X===null&&(X=E),D!==null&&D.renderStart(E,F,X),S=Z.get(X),S.init(F),b.push(S),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==X&&E.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Yn=this.localClippingEnabled,Ue=j.init(this.clippingPlanes,Yn),Ue===!0&&j.setGlobalState(this.clippingPlanes,F),D!==null&&ct.render(S.state.shadowsArray,X,F);let G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let dt=ft[Tt];id(dt,X,F,W),G.add(dt)}else id(ft,X,F,W),G.add(ft)}),S=b.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(E,F,X=null){let G=this.compile(E,F,X);return new Promise(W=>{function ft(){if(G.forEach(function(Tt){let _t=Ot.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&G.delete(Tt)}),G.size===0){W(E);return}setTimeout(ft,10)}Pe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Uh=null;function X0(E){Uh&&Uh(E)}function sd(){Qs.stop()}function rd(){Qs.start()}let Qs=new om;Qs.setAnimationLoop(X0),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(E){Uh=E,it.setAnimationLoop(E),E===null?Qs.stop():Qs.start()},it.addEventListener("sessionstart",sd),it.addEventListener("sessionend",rd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,F);let X=it.enabled===!0&&it.isPresenting===!0,G=P!==null&&(Y===null||X)&&P.begin(R,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,Y),S=Z.get(E,b.length),S.init(F),S.state.textureUnits=Gt.getTextureUnits(),b.push(S),Ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?en.setFromArrayCamera(F):ne.setFromProjectionMatrix(Ce,Kn,F.reversedDepth),Yn=this.localClippingEnabled,Ue=j.init(this.clippingPlanes,Yn),T=ut.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&Fh(Tt,F,-1/0,R.sortObjects)}Fh(E,F,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Xt,Be),Jn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Jn&&wt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&j.beginShadows();let W=S.state.shadowsArray;if(ct.render(W,E,F),Ue===!0&&j.endShadows(),(G&&P.hasRenderPass())===!1){let Tt=T.opaque,dt=T.transmissive;if(S.setupLights(),F.isArrayCamera){let _t=F.cameras;if(dt.length>0)for(let Lt=0,Ht=_t.length;Lt<Ht;Lt++){let ie=_t[Lt];od(Tt,dt,E,ie)}Jn&&wt.render(E);for(let Lt=0,Ht=_t.length;Lt<Ht;Lt++){let ie=_t[Lt];ad(T,E,ie,ie.viewport)}}else dt.length>0&&od(Tt,dt,E,F),Jn&&wt.render(E),ad(T,E,F)}Y!==null&&B===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),G&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),pt.resetDefaultState(),q=-1,Q=null,b.pop(),b.length>0?(S=b[b.length-1],Gt.setTextureUnits(S.state.textureUnits),Ue===!0&&j.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,D!==null&&D.renderEnd()};function Fh(E,F,X,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Tt=F.isArrayCamera?en:ne;if(!E.frustumCulled||E.intersectsFrustum(Tt)){G&&nn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);let dt=et.update(E),_t=E.material;_t.visible&&T.push(E,dt,_t,X,nn.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=F.isArrayCamera?en:ne;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let dt=et.update(E),_t=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),nn.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),nn.copy(dt.boundingSphere.center)),nn.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(_t)){let Lt=dt.groups;for(let Ht=0,ie=Lt.length;Ht<ie;Ht++){let At=Lt[Ht],Qt=_t[At.materialIndex];Qt&&Qt.visible&&T.push(E,dt,Qt,X,nn.z,At,F)}}else _t.visible&&T.push(E,dt,_t,X,nn.z,null,F)}}}let ft=E.children;for(let Tt=0,dt=ft.length;Tt<dt;Tt++)Fh(ft[Tt],F,X,G)}function ad(E,F,X,G){let{opaque:W,transmissive:ft,transparent:Tt}=E;S.setupLightsView(X),Ue===!0&&j.setGlobalState(R.clippingPlanes,X),G&&ht.viewport(mt.copy(G)),W.length>0&&Do(W,F,X),ft.length>0&&Do(ft,F,X),Tt.length>0&&Do(Tt,F,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function od(E,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let At=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Ke(1,1,{generateMipmaps:!0,type:At?Tn:Sn,minFilter:Vi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let ft=S.state.transmissionRenderTarget[G.id],Tt=G.viewport||mt;ft.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),_t=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor($),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Jn&&wt.render(X);let Ht=R.toneMapping;R.toneMapping=Hi;let ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Ue===!0&&j.setGlobalState(R.clippingPlanes,G),Do(E,X,G),Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Qt=0,Fe=F.length;Qt<Fe;Qt++){let Me=F[Qt],{object:ve,geometry:cn,material:Et,group:_n}=Me;if(Et.side===Ne&&ve.layers.test(G.layers)){let he=Et.side;Et.side=sn,Et.needsUpdate=!0,ld(ve,X,G,cn,Et,_n),Et.side=he,Et.needsUpdate=!0,At=!0}}At===!0&&(Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft))}R.setRenderTarget(dt,_t,Lt),R.setClearColor($,gt),ie!==void 0&&(G.viewport=ie),R.toneMapping=Ht}function Do(E,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ft=E.length;W<ft;W++){let Tt=E[W],{object:dt,geometry:_t,group:Lt}=Tt,Ht=Tt.material;Ht.allowOverride===!0&&G!==null&&(Ht=G),dt.layers.test(X.layers)&&ld(dt,F,X,_t,Ht,Lt)}}function ld(E,F,X,G,W,ft){D!==null&&W.isNodeMaterial&&D.setObject(E,W),E.onBeforeRender(R,F,X,G,W,ft),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,F,X,G,E,ft),W.transparent===!0&&W.side===Ne&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,R.renderBufferDirect(X,F,G,W,E,ft),W.side=Us,W.needsUpdate=!0,R.renderBufferDirect(X,F,G,W,E,ft),W.side=Ne):R.renderBufferDirect(X,F,G,W,E,ft),E.onAfterRender(R,F,X,G,W,ft)}function cd(E){let F=0;for(let X of E)X.texture!==null&&F++;return F}function Ma(E,F,X){F.isScene!==!0&&(F=Pn);let G=Ot.get(E),W=S.state.lights,ft=S.state.shadowsArray,Tt=W.state.version,dt=K.getParameters(E,W.state,ft,F,X,S.state.lightProbeGridArray),_t=K.getProgramCacheKey(dt),Lt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=A.get(E.envMap||G.environment,Ht),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",Jt),Lt=new Map,G.programs=Lt,G.programVariants=new Map);let ie=Lt.get(_t);if(ie!==void 0){if(G.currentProgram===ie&&G.lightsStateVersion===Tt)return ud(E,dt),ie}else dt.uniforms=K.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,X,dt),E.onBeforeCompile(dt,R),ie=K.acquireProgram(dt,_t),Lt.set(_t,ie),G.uniforms=dt.uniforms;let At=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=j.uniform),ud(E,dt),G.needsLights=$0(E),G.lightsStateVersion=Tt,G.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=cd(S.state.lightProbeGridArray),G.currentProgram=ie,G.uniformsList=null,ie}function Y0(E,F,X,G,W){let ft=Ot.get(E),Tt=ft.currentProgram.id+","+G+","+W,dt=ft.programVariants.get(Tt);return dt===void 0?(dt=Ma(E,F,X),ft.programVariants.set(Tt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=G,ft.toneMapping=W),dt}function hd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=la.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ud(E,F){let X=Ot.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function J0(E,F,X,G,W){F.isScene!==!0&&(F=Pn),Gt.resetTextureUnits();let ft=F.fog,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,dt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Lt=A.get(G.envMap||Tt,_t),Ht=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,Fe=!!X.morphAttributes.color,Me=Hi;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Me=R.toneMapping);let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,cn=ve!==void 0?ve.length:0,Et=Ot.get(G),_n=S.state.lights;if(Ue===!0&&(Yn===!0||E!==Q)){let we=E===Q&&G.id===q;j.setState(G,E,we)}let he=!1,tr=!1;G.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==_n.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Lt||G.fog===!0&&Et.fog!==ft||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==j.numPlanes||Et.numIntersection!==j.numIntersection)||Et.vertexAlphas!==Ht||Et.vertexTangents!==ie||Et.morphTargets!==At||Et.morphNormals!==Qt||Et.morphColors!==Fe||Et.morphTargetsCount!==cn||Et.numLightProbeGrids!==cd(S.state.lightProbeGridArray)?he=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==Me)&&(tr=!0):(he=!0,Et.__version=G.version);let hn=Et.currentProgram;(he===!0||tr===!0)&&(hn=tr===!0?Y0(G,F,W,dt,Me):Ma(G,F,W),D&&G.isNodeMaterial&&D.onUpdateProgram(G,hn,Et));let zo=!1,ws=!1,er=!1,le=hn.getUniforms(),$e=Et.uniforms;if(ht.useProgram(hn.program)&&(zo=!0,ws=!0,er=!0),G.id!==q&&(q=G.id,ws=!0),zo||Q!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",E.projectionMatrix),le.setValue(O,"viewMatrix",E.matrixWorldInverse);let qe=le.map.cameraPosition;qe!==void 0&&qe.setValue(O,hi.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,ws=!0,er=!0)}if(Et.needsLights&&(_n.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",_n.state.sunShadowMap,Gt),_n.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",_n.state.directionalShadowMap,Gt),_n.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",_n.state.spotShadowMap,Gt),_n.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",_n.state.pointShadowMap,Gt)),W.isSkinnedMesh){le.setOptional(O,W,"bindMatrix"),le.setOptional(O,W,"bindMatrixInverse");let we=W.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),le.setValue(O,"boneTexture",we.boneTexture,Gt))}W.isBatchedMesh&&(le.setOptional(O,W,"batchingTexture"),le.setValue(O,"batchingTexture",W._matricesTexture,Gt),le.setOptional(O,W,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",W._indirectTexture,Gt),le.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",W._colorsTexture,Gt));let fi=X.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&N.update(W,X,hn),(ws||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,le.setValue(O,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&($e.envMapIntensity.value=F.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Q_()),ws){if(le.setValue(O,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Z0($e,er),ft&&G.fog===!0&&lt.refreshFogUniforms($e,ft),lt.refreshMaterialUniforms($e,G,ot,It,S.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let we=M,qe=0;for(let Ni of S.state.lightProbeGridArray)Ni.texture!==null&&(we.textures[qe]=Ni.texture,we.min[qe]=Ni.boundingBox.min,we.max[qe]=Ni.boundingBox.max,we.resolution[qe]=Ni.resolution,we.intensity[qe]=Ni.intensity,qe++);for(let Ni in we)we[Ni].length=qe;$e.probesSH.value=we.textures,$e.probesMin.value=we.min,$e.probesMax.value=we.max,$e.probesResolution.value=we.resolution,$e.probesIntensity.value=we.intensity}la.upload(O,hd(Et),$e,Gt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(la.upload(O,hd(Et),$e,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(O,"center",W.center),le.setValue(O,"modelViewMatrix",W.modelViewMatrix),le.setValue(O,"normalMatrix",W.normalMatrix),le.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let we=G.uniformsGroups;for(let qe=0,Ni=we.length;qe<Ni;qe++){let dd=we[qe];xt.update(dd,hn),xt.bind(dd,hn)}}return hn}function Z0(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function $0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,F,X){let G=Ot.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=F,Ot.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let X=Ot.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){Y=E,U=F,B=X;let G=null,W=!1,ft=!1;if(E){let dt=Ot.get(E);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),mt.copy(E.viewport),Mt.copy(E.scissor),qt=E.scissorTest,ht.viewport(mt),ht.scissor(Mt),ht.setScissorTest(qt),q=-1;return}else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(dt.__hasExternalTextures)Gt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ht=E.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&Ot.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}let _t=E.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Lt=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[F])?G=Lt[F][X]:G=Lt[F],W=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?G=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?G=Lt[X]:G=Lt,mt.copy(E.viewport),Mt.copy(E.scissor),qt=E.scissorTest}else mt.copy(Ft).multiplyScalar(ot).round(),Mt.copy(de).multiplyScalar(ot).round(),qt=Re;if(X!==0&&(G=I),ht.bindFramebuffer(O.FRAMEBUFFER,G)&&ht.drawBuffers(E,G),ht.viewport(mt),ht.scissor(Mt),ht.setScissorTest(qt),W){let dt=Ot.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,X)}else if(ft){let dt=F;for(let _t=0;_t<E.textures.length;_t++){let Lt=Ot.get(E.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,Lt.__webglTexture,X,dt)}}else if(E!==null&&X!==0){let dt=Ot.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,X)}q=-1};function fd(E){let F=Ot.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ie.textureFormatReadable(E.format),F.__typeReadable=Ie.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,G,W,ft,Tt,dt=0){if(!(E&&E.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Lt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,_t);try{let Ht=E.textures[dt],ie=Ht.format,At=Ht.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Qt=fd(Ht);if(Qt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&X>=0&&X<=E.height-W&&O.readPixels(F,X,G,W,rt.convert(ie),rt.convert(At),ft)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,G,W,ft,Tt,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(F>=0&&F<=E.width-G&&X>=0&&X<=E.height-W){let Lt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,_t);let Ht=E.textures[dt],ie=Ht.format,At=Ht.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Qt=fd(Ht);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(F,X,G,W,rt.convert(ie),rt.convert(At),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Rp(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Fe),O.deleteSync(Me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){let G=Math.pow(2,-X),W=Math.floor(E.image.width*G),ft=Math.floor(E.image.height*G),Tt=F!==null?F.x:0,dt=F!==null?F.y:0;Gt.setTexture2D(E,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Tt,dt,W,ft),ht.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,G=null,W=0,ft=0){let Tt,dt,_t,Lt,Ht,ie,At,Qt,Fe,Me=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(X!==null)Tt=X.max.x-X.min.x,dt=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Lt=X.min.x,Ht=X.min.y,ie=X.isBox3?X.min.z:0;else{let le=Math.pow(2,-W);Tt=Math.floor(E.width*le),dt=Math.floor(E.height*le),E.isDataArrayTexture?_t=Me.depth:E.isData3DTexture?_t=Math.floor(Me.depth*le):_t=1,Lt=0,Ht=0,ie=0}G!==null?(At=G.x,Qt=G.y,Fe=G.z):(At=0,Qt=0,Fe=0);let ve=rt.convert(F.format),cn=rt.convert(F.type),Et;F.isData3DTexture?(Gt.setTexture3D(F,0),Et=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Et=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Et=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=ht.getParameter(O.UNPACK_ROW_LENGTH),he=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),tr=ht.getParameter(O.UNPACK_SKIP_PIXELS),hn=ht.getParameter(O.UNPACK_SKIP_ROWS),zo=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,ie);let ws=E.isDataArrayTexture||E.isData3DTexture,er=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let le=Ot.get(E),$e=Ot.get(F),fi=Ot.get(le.__renderTarget),we=Ot.get($e.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,fi.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let qe=0;qe<_t;qe++)ws&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,W,ie+qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(F).__webglTexture,ft,Fe+qe)),O.blitFramebuffer(Lt,Ht,Lt+Tt,Ht+dt,At,Qt,At+Tt,Qt+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Ot.has(E)){let le=Ot.get(E),$e=Ot.get(F);ht.bindFramebuffer(O.READ_FRAMEBUFFER,z),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let fi=0;fi<_t;fi++)ws?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,W,ie+fi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,W),er?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.__webglTexture,ft,Fe+fi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$e.__webglTexture,ft),W!==0?O.blitFramebuffer(Lt,Ht,Lt+Tt,Ht+dt,At,Qt,At+Tt,Qt+dt,O.COLOR_BUFFER_BIT,O.NEAREST):er?O.copyTexSubImage3D(Et,ft,At,Qt,Fe+fi,Lt,Ht,Tt,dt):O.copyTexSubImage2D(Et,ft,At,Qt,Lt,Ht,Tt,dt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else er?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Et,ft,At,Qt,Fe,Tt,dt,_t,ve,cn,Me.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,ft,At,Qt,Fe,Me.width,Me.height,_t,ve,Me.data):O.texSubImage3D(Et,ft,At,Qt,Fe,Tt,dt,_t,ve,cn,Me):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,At,Qt,Tt,dt,ve,cn,Me.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,At,Qt,Me.width,Me.height,ve,Me.data):O.texSubImage2D(O.TEXTURE_2D,ft,At,Qt,Tt,dt,ve,cn,Me);ht.pixelStorei(O.UNPACK_ROW_LENGTH,_n),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,tr),ht.pixelStorei(O.UNPACK_SKIP_ROWS,hn),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,zo),ft===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),ht.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){U=0,B=0,Y=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Dt=(i=0,t=0,e=0)=>new k(i,t,e),tt=(i,t,e)=>i<t?t:i>e?e:i,ni=(i,t,e)=>i+(t-i)*e,Oe=1024,tM=(()=>{let i=new Uint8Array(65536),t=1;for(let n=0;n<65536;n++)t=t*16807%2147483647,i[n]=t/2147483647*256;let e=new _i(i,256,256,oa);return e.wrapS=e.wrapT=Cs,e.minFilter=e.magFilter=ye,e.needsUpdate=!0,e})(),at={uNs:{value:tM},uQ:{value:1},uRes:{value:new St(1,1)},uRf:{value:null},uRk:{value:0},uPool:{value:new pe},uBed:{value:new pe},uTime:{value:0},uCam:{value:Dt()},uSunD:{value:Dt(.5,.6,.4).normalize()},uSun:{value:Dt(3,2.8,2.4)},uSky:{value:Dt(.5,.6,.8)},uGnd:{value:Dt(.3,.27,.22)},uZen:{value:Dt(.1,.25,.6)},uHor:{value:Dt(.6,.7,.8)},uGlow:{value:Dt(.5,.4,.2)},uFogD:{value:.0011},uNight:{value:0},uExp:{value:.62},uSH:{value:null},uHM:{value:null},uGL:{value:null},uTex:{value:null},uDS:{value:null},uDM:{value:new ee},uDK:{value:0},uWet:{value:0},uUnder:{value:0},uStar:{value:0},uMoon:{value:0},uSun2:{value:Dt(0,1,0)},uHL:{value:[0,1,2,3].map(()=>new pe(0,-999,0,0))},uHD:{value:[0,1,2,3].map(()=>Dt(0,0,1))}},eM=(()=>{try{return localStorage.getItem("hayat_q")==="0"}catch{return!1}})(),kn=`precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
${eM?"const float uQ=0.; uniform float uWet,uRk;":"uniform float uQ,uWet,uRk;"} uniform vec2 uRes; uniform vec4 uPool; uniform sampler2D uRf; uniform float uTime,uFogD,uNight,uExp,uDK,uUnder,uStar,uMoon; uniform vec4 uBed; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow,uSun2; uniform sampler2D uSH,uHM,uGL,uNs; uniform sampler2DShadow uDS; uniform mat4 uDM; uniform vec4 uHL[4]; uniform vec3 uHD[4];
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return textureLod(uNs,(i+f+.5)/256.,0.).r;}
vec3 skyb(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.));float s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSun2.x,max(uSun2.y,.02)*.7,uSun2.z))),0.);return c+uGlow*(pow(s,5.)*.5+pow(s,60.)*.7)*(1.-y*.8);}
vec3 fog(vec3 c,vec3 P){vec3 v=P-uCam;float d=length(v);float f=1.-exp(-pow(d*uFogD,1.4));c=mix(c,skyb(vec3(v.x,max(v.y,0.)*.3,v.z)/max(d,.01)),f);if(uUnder>.5){float u=1.-exp(-d*.075);c=mix(c*vec3(.45,.85,.95),vec3(.015,.16,.22)*(.25+uSky.b),u);}return c;}
vec3 tone(vec3 c){return c;}
float dynS(vec3 P,vec3 N){if(uDK<.5)return 1.;vec3 q=(uDM*vec4(P+N*.035,1.)).xyz;if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;vec3 z=q-vec3(0.,0.,.0018);float s=texture(uDS,z);if(uQ>.5){float o=.0011;s=(s+texture(uDS,z+vec3(o,o*.4,0.))+texture(uDS,z+vec3(-o*.4,o,0.))+texture(uDS,z+vec3(-o,-o*.4,0.))+texture(uDS,z+vec3(o*.4,-o,0.)))*.2;}vec2 e=abs(q.xy-.5)*2.;return mix(s,1.,smoothstep(.8,1.,max(e.x,e.y)));}
float sunV(vec3 P,vec3 N){vec2 uv=(P.xz+N.xz*.75+512.)/1024.;if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return 1.;float h=texture(uSH,uv).r;return smoothstep(-.35,.55,P.y-h);}
vec3 head(vec3 P,vec3 N){vec3 o=vec3(0.);for(int i=0;i<4;i++){vec4 L=uHL[i];if(L.w<=0.)continue;vec3 v=P-L.xyz;float d=length(v);if(d>34.)continue;v/=max(d,.01);float c=dot(v,uHD[i]);float a=smoothstep(.72,.95,c)*(1.-d/34.);o+=vec3(1.,.93,.78)*L.w*a*a*(.25+.75*max(dot(N,-v),0.))*5./(1.+d*.18);}return o;}
vec3 light(vec3 N,vec3 P,float ao,float sv,float ln,float la){vec3 l=mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*(max(dot(N,uSunD),0.)*sv);l+=vec3(1.55,.92,.42)*ln*uNight+vec3(1.25,1.0,.72)*la;if(uNight>.05)l+=head(P,N);return l;}
vec3 env(vec3 r,vec3 P){vec3 s=skyb(vec3(r.x,max(r.y,0.),r.z));float t=smoothstep(-.10,.06,r.y);vec3 g=mix(uGnd,uSky,.35)*.38;float b=smoothstep(.0,.03,r.y)*(1.-smoothstep(.05,.24,r.y+.09*h21(floor(vec2(atan(r.x,r.z)*9.,1.)))));vec3 c=mix(g,s,t);return mix(c,mix(uGnd,uSky,.5)*.55,b*.55);}
`,ii=kn.replace("vec3 tone(vec3 c){return c;}","vec3 tone(vec3 c){c*=uExp*1.08;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.13);c=mix(c,c*c*(3.-2.*c),.15);c*=mix(vec3(.96,.995,1.06),vec3(1.035,1.,.95),smoothstep(.12,.72,l));vec2 q=gl_FragCoord.xy/uRes-.5;return clamp(c*(1.-dot(q,q)*.42),0.,1.);}"),vm=`vec3 cityR(vec3 P,vec3 r){vec3 s=skyb(vec3(r.x,abs(r.y),r.z));float t=1.1;for(int i=0;i<14;i++){vec3 q=P+r*t;vec2 u=(q.xz+512.)/1024.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.||q.y>90.)break;float h=textureLod(uHM,u,0.).g;if(q.y<h-.3){float w=smoothstep(.45,.85,vn2(vec2(q.x+q.z,q.y*1.4)*.42));vec3 b=mix(uGnd,uSky,.5)*(.34+.22*h21(floor(q.xz/14.)))*vec3(1.05,.96,.84);b+=vec3(1.5,.9,.42)*w*uNight*.4;return mix(b,s,max(1.-exp(-t*uFogD*3.),1.-smoothstep(0.,t*.16+.3,h-.3-q.y)));}t*=1.37;}return s;}
vec4 mirR(vec2 off){if(uRk<.5)return vec4(0.);return texture(uRf,gl_FragCoord.xy/uRes+off);}
float caus(vec3 P){vec2 a=P.xz*.9+vec2(uTime*.32,-uTime*.21),b=P.zx*1.25+vec2(-uTime*.27,uTime*.24);float k=1.-abs(vn2(a)-vn2(b));k*=k;k*=k;k*=k;return k*k;}
`,ym="int ww=int(pos4.w); if(ww<0) ww+=65536; int lay=ww&255; int f=ww>>8; vec3 p=pos4.xyz/256.;",nM=`attribute vec4 pos4; attribute vec4 col; attribute vec4 na; attribute vec2 auv; uniform vec3 uOrg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
void main(){ ${ym}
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
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,iM=vm+`uniform sampler2DArray uTex; uniform sampler2D uSg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
float lm(vec3 c){return dot(c,vec3(.35,.5,.15));}
void main(){ int f=int(vF+.5); int t=int(vT+.5); vec3 dpx=dFdx(vP),dpy=dFdy(vP); vec2 bu=vU; float bl=vT,hh=0.; vec3 N=normalize(vN),Vv=uCam-vP; float dist=length(Vv); Vv/=dist; vec3 a; float gl=0.;
#ifdef TERRAIN
 vec2 tu=vP.xz*.25; vec3 w=vC; float gw=max(0.,1.-w.r-w.g-w.b); a=vec3(0.); vec3 q; if(gw>.02){q=texture(uTex,vec3(tu,7.)).rgb;a+=q*q*gw*vec3(.86,.80,.80);} if(w.r>.02){q=texture(uTex,vec3(tu,8.)).rgb;a+=q*q*w.r;} if(w.g>.02){vec2 ru=abs(N.y)>.6?tu*.6:abs(N.x)>abs(N.z)?vP.zy*.15:vP.xy*.15;q=texture(uTex,vec3(ru,9.)).rgb;a+=q*q*w.g;} if(w.b>.02){q=texture(uTex,vec3(tu,10.)).rgb;a+=q*q*w.b;} a/=max(gw+w.r+w.g+w.b,.01);
 { float m=vn2(vP.xz*.045)*.6+vn2(vP.xz*.21)*.4; a*=.72+.56*m; a=mix(a,a*vec3(1.12,1.0,.72),gw*vn2(vP.xz*.012)); } bu=tu; bl=7.; hh=w.r>.5?1.:w.g>.5?2.:w.b>.5?3.:0.; bl+=hh; if(bl>8.5&&bl<9.5) bu=abs(N.y)>.6?tu*.6:abs(N.x)>abs(N.z)?vP.zy*.15:vP.xy*.15; float wetS=smoothstep(.55,.05,vP.y-sin(uTime*.5)*.1)*w.r; a*=1.-.45*wetS; f|=1;
#else
 vec4 tx=texture(uTex,vec3(vU,vT));
 if((f&16)>0){ vec4 s=texture(uSg,vU); a=s.rgb*s.rgb; } else { vec3 t2=tx.rgb*tx.rgb; if(t==4) t2=mix(t2,vec3(.72,.70,.66),(f&2)>0?.86:.45); if(t==14&&(f&2)==0) t2*=.74; if(t==7) t2*=vec3(.86,.80,.80); a=t2*vC; gl=clamp((1.-tx.a)*2.,0.,1.); }
 if(t==7||t==8||t==10||t==9){ float m=vn2(vP.xz*.045)*.6+vn2(vP.xz*.21)*.4; a*=.72+.56*m; }
#endif
 // خامة بارزة ولمعة لكل مادة
 vec2 dux=dFdx(bu),duy=dFdy(bu); int bt=int(bl+.5); vec3 NG=N; float gls=0.,kb=bt==5||bt==16||bt==21||bt==11||bt==9?1.:bt==3||bt==8||bt==12||bt==10?.8:bt==0||bt==1||bt==7||bt==26||bt==25?.6:bt==4||bt==6||bt==15||bt==17||bt==13||bt==20||bt==19?.42:0.;
 float bf=smoothstep(34.,12.,dist)*kb*(1.-gl); if(uQ>.5&&bf>.01&&(f&16)==0){ float ld=max(0.,log2(max(length(dux),length(duy))*512.)-.3),e=max(1./512.,exp2(ld)/700.); float h0=lm(textureLod(uTex,vec3(bu,bl),ld).rgb),hx=lm(textureLod(uTex,vec3(bu+vec2(e,0.),bl),ld).rgb)-h0,hy=lm(textureLod(uTex,vec3(bu+vec2(0.,e),bl),ld).rgb)-h0; vec3 p2=cross(dpy,NG),p1=cross(NG,dpx),T=p2*dux.x+p1*duy.x,B=p2*dux.y+p1*duy.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); N=normalize(NG-(T*hx+B*hy)*iv*bf*3.4*min(1.,.004/e+.35)); gls=h0; }
 float pd=0.; if(uQ>.5&&uWet>.02&&(f&2)==0&&NG.y>.95&&dist<90.&&(bt<=1||bt==3||bt==21||bt==2)){ float m=vn2(vP.xz*.21+3.)*.6+vn2(vP.xz*.83)*.4; pd=smoothstep(.725-.12*uWet,.775-.12*uWet,m+(bt==3||bt==21?-.05-.10*gls:0.)); float dm=smoothstep(.42-.1*uWet,.8,m)*uWet; a*=1.-.38*dm-.30*pd; gls=max(gls,dm); N=normalize(mix(N,NG,pd)); }
 vec3 L=vL; if((f&1)>0){ vec4 g=texture(uGL,(vP.xz+512.)/1024.); L=vec3(g.r*vL.x,g.g*1.6,g.b*1.6); }
 float sv=(f&2)>0?0.:1.; if(sv>0.&&dot(N,uSunD)>0.) sv=min(sunV(vP,N),dynS(vP,N)); vec3 l=light(N,vP,L.x,sv,L.y,L.z); if((f&2)>0){ l=l*1.12+vec3(.13,.12,.10)*L.x; l*=mix(1.,.6,1.-dynS(vP,N)); } vec3 c=a*l;
 if(t==22||t==23) c+=a*a*uSun*max(dot(-N,uSunD),0.)*.75*sunV(vP,vec3(0.)); if((f&32)>0){ vec3 r=reflect(-Vv,N); float fr=.04+.5*pow(1.-max(dot(N,Vv),0.),4.); c+=(((f&2)>0)?vec3(.55,.48,.38)*(L.z+.1):skyb(vec3(r.x,abs(r.y),r.z))*L.x)*fr*.7; }
 { vec3 Hh=normalize(Vv+uSunD); float nh=max(dot(N,Hh),0.),g=t==14||t==13||t==20?.75:clamp(gls*.9,.12,.8),pw=mix(10.,130.,g*g),fv=pow(1.-max(dot(Vv,Hh),0.),5.); c+=uSun*sv*step(0.,dot(NG,uSunD))*pow(nh,pw)*(pw+8.)*.040*(.04+.96*fv)*(.35+g)*min(1.,dot(N,uSunD)*4.+.2); }
 #ifdef TERRAIN
 if(vP.y<-.12&&uQ>.5)
 #else
 if(uQ>.5&&vP.y<3.9&&vP.x>uPool.x-.3&&vP.x<uPool.z+.3&&vP.z>uPool.y-.3&&vP.z<uPool.w+.3)
 #endif
 { float dp=max(0.,(vP.y<1.?0.:4.)-vP.y); c+=a*uSun*caus(vP)*1.5*smoothstep(0.,.5,dp)*exp(-dp*.22)*max(NG.y,.15); }
 vec4 mr=vec4(0.); float mk=0.; if(pd>.01){ vec3 r=reflect(-Vv,NG); r.xz+=(vec2(vn2(vP.xz*7.+uTime*.6),vn2(vP.zx*7.-uTime*.5))-.5)*.02; float fr=.05+.95*pow(1.-max(dot(NG,Vv),0.),4.); mk=pd*clamp(fr*1.5+.10,0.,.92); c=mix(c,cityR(vP,r)+uSun*sv*pow(max(dot(r,uSunD),0.),500.)*5.,mk); mr=mirR((vec2(vn2(vP.xz*9.),vn2(vP.zx*9.))-.5)*.006); }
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
 vec3 oc=tone(fog(c,vP)); oc=mix(oc,mr.rgb,mr.a*min(1.,mk*1.15)); gl_FragColor=vec4(oc,1.); }`,mf={value:null},gf=(i,t)=>new fe({defines:t?{TERRAIN:1}:{},uniforms:{...at,uOrg:{value:i||Dt()},uSg:mf},vertexShader:kn+nM,fragmentShader:ii+iM}),sM=`attribute vec4 pos4; attribute vec4 na; attribute vec2 auv; attribute vec4 col; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ ${ym} mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); float w=float(f)/127.; vec3 o=vec3(m[3]); q.xyz+=w*vec3(sin(uTime*1.3+o.x+p.y*.6)*.16+sin(uTime*2.9+p.x*2.+o.z)*.05,sin(uTime*2.1+p.x+p.z)*.05,cos(uTime*1.1+o.z+p.y*.5)*.12); vP=q.xyz; vN=normalize(mat3(m)*na.xyz); vU=auv/16384.; vC=vec4(col.rgb/255.*(.82+.36*h21(o.xz)),(na.w+128.)/255.); vG=vec2(1.,1.6)*texture(uGL,(o.xz+512.)/1024.).rg; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,rM=`uniform sampler2D uLf; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ vec4 t=texture(uLf,vU); vec3 Vv=uCam-vP; float d=length(Vv); Vv/=d; if(t.a<mix(.45,.22,clamp(d/90.,0.,1.))) discard; if(d<2.6&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.6,d)) discard; vec3 N=normalize(vN); vec3 a=t.rgb*t.rgb*vC.rgb; float sv=smoothstep(-2.6,1.2,vP.y-texture(uSH,(vP.xz+512.)/1024.).r); sv=max(sv,.35*vC.a); float nl=max(dot(N,uSunD)*.75+.25,0.); float tr=pow(max(dot(-Vv,uSunD),0.),3.)*.8; vec3 l=mix(uGnd,uSky,N.y*.5+.5)*vC.a*1.05+uSun*sv*(nl*(.45+.55*vC.a)+tr*vec3(.9,1.,.4)*vC.a)+vec3(1.55,.92,.42)*vG.y*uNight*(1.2-vC.a*.6)*smoothstep(9.,2.,vP.y-4.); gl_FragColor=vec4(tone(fog(a*l,vP)),1.); }`,_m=i=>new fe({uniforms:{...at,uLf:{value:i}},vertexShader:kn+sM,fragmentShader:ii+rM,side:Ne}),Mm=`attribute float mt; attribute vec3 nn; attribute vec4 cc; attribute vec3 iC; attribute vec4 iF; attribute vec3 iL; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
void main(){ vec3 p=position/1024.; vO=p; mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); vP=q.xyz; vN=normalize(mat3(m)*nn); vC=cc.rgb/255.; vC*=vC; vI=iC*iC; vX=iF; vPr=iL; vM=int(mt+.5); vLy=cc.a; gl_Position=projectionMatrix*viewMatrix*q; }`,bm=`uniform sampler2DArray uTex; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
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
}`,Sm=()=>new fe({uniforms:{...at},vertexShader:kn+Mm,fragmentShader:ii+bm,side:Ne}),wm=()=>new fe({uniforms:{...at},vertexShader:kn+Mm,fragmentShader:ii+bm,defines:{GLASS:1},transparent:!0,depthWrite:!1,side:Ne});function jc(i,t,e,n,s){let r=1<<Math.ceil(Math.log2(t*2+2)),a=new Int32Array(r).fill(-1),o=new Int32Array(t*4),l=new Int32Array(t).fill(-1),c=[],h=u=>{if(l[u]>=0)return l[u];let f=Math.round(e(u,0)/s),d=Math.round(e(u,1)/s),m=Math.round(e(u,2)/s),x=n(u),p=(Math.imul(f,73856093)^Math.imul(d,19349663)^Math.imul(m,83492791)^Math.imul(x,-1640531535))&r-1;for(;;){let g=a[p];if(g<0)return a[p]=u,o[u*4]=f,o[u*4+1]=d,o[u*4+2]=m,o[u*4+3]=x,l[u]=u;if(o[g*4]===f&&o[g*4+1]===d&&o[g*4+2]===m&&o[g*4+3]===x)return l[u]=g;p=p+1&r-1}};for(let u=0;u<i.length;u+=3){let f=h(i[u]),d=h(i[u+1]),m=h(i[u+2]);f!==d&&d!==m&&f!==m&&c.push(f,d,m)}return new Uint16Array(c)}var Tm=()=>new fe({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position/1024.,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Ne}),pf=[[0,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1],[4.7,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.012,.02,.055],[.05,.06,.11],[.02,.01,.01],1.5,1],[5.8,[.6,.28,.12],[.2,.2,.27],[.1,.085,.085],[.08,.14,.32],[.7,.42,.3],[1.1,.48,.16],1,.75],[6.9,[3.1,1.62,.66],[.38,.41,.53],[.25,.19,.13],[.13,.26,.52],[.94,.68,.46],[1.35,.68,.25],.72,0],[8.3,[3.6,2.45,1.4],[.46,.53,.7],[.32,.27,.2],[.1,.25,.56],[.82,.72,.6],[.95,.55,.25],.62,0],[10,[3.5,2.9,2.1],[.55,.66,.86],[.36,.33,.27],[.09,.25,.62],[.6,.72,.84],[.45,.33,.19],.59,0],[12.5,[3.6,3.3,2.8],[.64,.78,1],[.42,.39,.33],[.08,.24,.64],[.52,.7,.9],[.2,.2,.18],.56,0],[15.4,[3.5,2.65,1.65],[.52,.6,.78],[.36,.31,.23],[.09,.25,.6],[.74,.72,.7],[.7,.45,.22],.6,0],[17.4,[3.3,1.75,.7],[.38,.39,.5],[.26,.19,.13],[.13,.23,.46],[1,.68,.43],[1.5,.74,.25],.7,0],[18.7,[1.1,.48,.18],[.28,.26,.36],[.15,.11,.11],[.09,.13,.34],[.84,.44,.32],[1.5,.55,.2],.92,.7],[19.5,[.12,.12,.2],[.11,.13,.22],[.055,.05,.07],[.03,.05,.15],[.22,.17,.24],[.35,.14,.12],1.25,1],[20.6,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1],[24,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1]];function xf(i){i=(i%24+24)%24;let t=0;for(;pf[t+1][0]<i;)t++;let e=pf[t],n=pf[t+1],s=(i-e[0])/(n[0]-e[0]),r=(d,m)=>at[d].value.set(...e[m].map((x,p)=>ni(x,n[m][p],s)));r("uSun",1),r("uSky",2),r("uGnd",3),r("uZen",4),r("uHor",5),r("uGlow",6),at.uExp.value=ni(e[7],n[7],s),at.uNight.value=ni(e[8],n[8],s);{let d=1-at.uNight.value;at.uExp.value*=1-.09*d,at.uSun.value.multiplyScalar(1-.06*d),at.uSky.value.multiplyScalar(1+(.62+.1*tt((i-7.5)/2.5,0,1)*tt((16.5-i)/2,0,1))*d),at.uGnd.value.multiplyScalar(1+.6*d)}let a=i>5.55&&i<19.05,o=(i-5.5)/13.6,l=Math.sin(o*Math.PI)*1.12,c=-1.75+o*3+1.62,h=Math.cos(o*Math.PI),u=Dt(h,Math.sin(o*Math.PI)*1.15,.42).normalize();at.uSun2.value.copy(u),a?(at.uSunD.value.copy(u),u.y<.06&&at.uSunD.value.set(u.x,.06,u.z).normalize()):at.uSunD.value.set(-.42,.74,.52).normalize(),at.uStar.value=tt((i>12?i-18.9:5.6-i)/1.1,0,1);let f=tt(a?(u.y-0)/.09:at.uStar.value,0,1);at.uSun.value.multiplyScalar(f),at.uWet.value=Math.max(1-tt((i-7.4)/3.2,0,1),tt((i-17)/1.6,0,1)),at.uFogK=1+1.15*Math.max(tt(1-Math.abs(i-7)/2.4,0,1),tt(1-Math.abs(i-17.7)/2.2,0,1))}var Zc=class{constructor(t,e,n){this.r=t;let s={type:n?Tn:Sn,format:pn,minFilter:ye,magFilter:ye,depthBuffer:!1,generateMipmaps:!1};this.rt=[0,1].map(()=>new Ke(Oe,Oe,s)),this.i=0,this.row=-1,this.dir=Dt(0,0,0),this.N=32,this.m=new fe({uniforms:{uHM:{value:e},d:{value:Dt()}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 u;uniform sampler2D uHM;uniform vec3 d;void main(){float c=length(d.xz);vec2 s=d.xz/c;float k=d.y/c;float h=-50.;float t=1.6;for(int i=0;i<56;i++){float H=texture2D(uHM,u+s*t/1024.).g;h=max(h,H-t*k);t+=1.0+t*.055;}gl_FragColor=vec4(h,0.,0.,1.);}",depthTest:!1,depthWrite:!1}),this.q=new Ee(new bi(2,2),this.m),this.q.frustumCulled=!1,this.s=new Ps,this.s.add(this.q),this.c=new dr}strip(t){let e=this.r,n=this.rt[1-this.i],s=Oe/this.N,r=e.getRenderTarget();e.setRenderTarget(n),n.scissorTest=!0;for(let a=0;a<t&&this.row<this.N;a++,this.row++)n.scissor.set(0,this.row*s,Oe,s),e.setRenderTarget(n),e.render(this.s,this.c);e.setRenderTarget(r),this.row>=this.N&&(this.i=1-this.i,at.uSH.value=this.rt[this.i].texture,this.row=-1)}full(){this.dir.copy(at.uSunD.value),this.m.uniforms.d.value.copy(this.dir),this.row=0,this.strip(99)}update(){if(this.row<0){if(this.dir.angleTo(at.uSunD.value)<.006)return;if(this.dir.angleTo(at.uSunD.value)>.15)return this.full();this.dir.copy(at.uSunD.value),this.m.uniforms.d.value.copy(this.dir),this.row=0}this.strip(1)}},$c=class{constructor(t,e,n){this.r=t,this.span=n;let s=new Mi(e,e,On);s.compareFunction=fo,s.minFilter=s.magFilter=ye,this.rt=new Ke(e,e,{depthTexture:s,depthBuffer:!0,minFilter:me,magFilter:me}),this.size=e,this.scene=new Ps,this.cam=new na(-n,n,n,-n,1,120),at.uDS.value=s}render(t){let e=this.cam,n=at.uSunD.value;e.position.copy(t).addScaledVector(n,60),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld();let s=2*this.span/this.size,r=Dt().copy(t).applyMatrix4(e.matrixWorldInverse),a=r.x-Math.round(r.x/s)*s;e.updateProjectionMatrix(),at.uDM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);let o=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.r.clear(!0,!0,!1),this.r.render(this.scene,e),this.r.setRenderTarget(o),at.uDK.value=1}};function Em(i){let t=new Qa(1,32,20),e=new fe({uniforms:{...at},side:sn,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:ii+`varying vec3 d; float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=vn2(p)*w;p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
  void main(){ vec3 v=normalize(d); if(uUnder>.5){gl_FragColor=vec4(tone(vec3(.015,.16,.22)*(.25+uSky.b)*(1.+max(v.y,0.)*2.)),1.);return;} vec3 c=skyb(v); float s=max(dot(v,uSun2),0.); float up=smoothstep(-.02,.02,uSun2.y+.02); c+=uSun*(smoothstep(.99965,.99985,s)*14.+pow(s,900.)*1.4)*up*(1.-uStar);
   if(uStar>.01&&v.y>0.){ vec3 q=v*170.; vec3 i=floor(q); float h=h21(i.xy+i.z*17.3); vec3 f=fract(q)-.5; c+=vec3(.8,.9,1.)*step(.9955,h)*smoothstep(.34,.0,length(f))*uStar*(.5+.5*sin(uTime*2.+h*900.))*smoothstep(0.,.25,v.y)*.9; float mo=dot(v,normalize(vec3(-.42,.74,.52))); c+=vec3(.75,.78,.72)*smoothstep(.99935,.9995,mo)*uStar*(.75+.25*vn2(v.xy*140.))+vec3(.05,.07,.11)*pow(max(mo,0.),60.)*uStar; }
   if(v.y>.015){ vec2 p=v.xz/(v.y+.09)*1.05+uTime*.0035; float n=fb(p); float k=smoothstep(.50,.80,n)*smoothstep(.015,.2,v.y); float n2=fb(p+uSun2.xz*.14); vec3 cc=mix(uSky*1.25+uHor*.35,uSun*.42+uSky*.9+uGlow*.5,clamp(.5+(n-n2)*3.5,0.,1.)); c=mix(c,cc,k*.86); }
   gl_FragColor=vec4(tone(c),1.); }`}),n=new Ee(t,e);return n.frustumCulled=!1,n.renderOrder=4,i.add(n),n}var xo=(i,t,e)=>Math.sin(i*.11+e*.9)*.16+Math.sin(t*.17-e*1.15+i*.05)*.12+Math.sin((i+t)*.31+e*1.7)*.05;function Am(i){let t=[0,2,4,6,9,12,16,21,27,35,45,58,75,100,135,180,250,360,520,800,1300,2200,4200],e=72,n=[],s=[];for(let c of t)for(let h=0;h<e;h++){let u=h/e*6.28319;n.push(Math.cos(u)*c,0,Math.sin(u)*c)}for(let c=0;c<t.length-1;c++)for(let h=0;h<e;h++){let u=c*e+h,f=c*e+(h+1)%e;s.push(u,f,u+e,f,f+e,u+e)}let r=new Le;r.setAttribute("position",new ae(n,3)),r.setIndex(s);let a=new fe({uniforms:{...at,uO:{value:Dt()}},transparent:!0,side:Ne,vertexShader:kn+`uniform vec3 uO; varying vec3 vP; float gh(vec2 p){vec2 u=(p+512.)/1024.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return -14.;return textureLod(uHM,u,0.).r;} void main(){ vec3 p=position+vec3(uO.x,0.,uO.z); float d=length(position.xz); float k=smoothstep(.0,2.2,-gh(p.xz))*smoothstep(520.,120.,d); 
#ifdef POOL
 p=position; p.y+=(sin(p.x*1.7+uTime*1.6)+sin(p.z*2.1-uTime*1.9))*.008;
#else
 p.y=(sin(p.x*.11+uTime*.9)*.16+sin(p.z*.17-uTime*1.15+p.x*.05)*.12+sin((p.x+p.z)*.31+uTime*1.7)*.05)*k;
#endif
 vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:ii+vm+`varying vec3 vP; vec3 wn(vec2 p){ float t=uTime; vec2 a=p*.55+vec2(t*.55,t*.32),b=p*1.35-vec2(t*.62,-t*.5),c=p*.13+vec2(-t*.12,t*.16); float e=.12; 
   #define HH(q) (vn2(q)) 
   vec2 g=vec2(HH(a+vec2(e,0.))-HH(a-vec2(e,0.)),HH(a+vec2(0.,e))-HH(a-vec2(0.,e)))*.55+vec2(HH(b+vec2(e,0.))-HH(b-vec2(e,0.)),HH(b+vec2(0.,e))-HH(b-vec2(0.,e)))*.38+vec2(HH(c+vec2(e,0.))-HH(c-vec2(e,0.)),HH(c+vec2(0.,e))-HH(c-vec2(0.,e)))*.8; return vec3(-g.x,1.,-g.y);} 
   void main(){ vec3 Vv=uCam-vP; float dist=length(Vv); Vv/=dist; vec3 N=wn(vP.xz); N.xz*=mix(1.,.28,smoothstep(20.,400.,dist))*.95; N=normalize(N); vec2 u=(vP.xz+512.)/1024.; float gd=-14.; if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.) gd=texture(uHM,u).r; float dep=max(vP.y-gd,0.); if(uUnder>.5){ float f=pow(1.-abs(dot(N,Vv)),2.); gl_FragColor=vec4(tone(mix(skyb(vec3(0.,1.,0.))*.9,vec3(.02,.18,.24),clamp(f*1.6,0.,1.))),.85); return; }
   float fr=.02+.98*pow(1.-max(dot(N,Vv),0.),5.); vec3 r=reflect(-Vv,N); r.y=abs(r.y); vec3 sk=uQ>.5&&dist<420.&&fr>.05?cityR(vP,normalize(vec3(r.x,max(r.y,.02),r.z))):skyb(r); float sh=u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.?smoothstep(-.35,.8,vP.y-texture(uSH,u).r):1.; vec3 dl=uSky*.8+uSun*.22*max(uSunD.y,0.)*sh; 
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
 vec4 gl=texture(uGL,u); if(uNight>.05&&dist<600.) c+=vec3(1.3,.75,.35)*uNight*pow(max(r.y,0.),.5)*.0; gl_FragColor=vec4(tone(fog(c,vP)),al); }`}),o=new Ee(r,a);o.frustumCulled=!1,o.renderOrder=6,i.add(o);let l=a.clone();for(let c in at)l.uniforms[c]=at[c];return l.defines={POOL:1},o.userData.pool=(c,h,u,f)=>{c.rotateX(-Math.PI/2),c.translate(h,u,f);let d=new Ee(c,l);return d.renderOrder=6,i.add(d),d},o}async function Rm(i,t,e){let n=await(await fetch(i)).blob(),s=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=s.width,a=document.createElement("canvas");a.width=r,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(r*r*4*t);for(let h=0;h<t;h++)o.clearRect(0,0,r,r),o.drawImage(s,0,h*r,r,r,0,0,r,r),l.set(o.getImageData(0,0,r,r).data,h*r*r*4);s.close&&s.close();let c=new lr(l,r,r,t);return c.format=pn,c.wrapS=c.wrapT=Cs,c.minFilter=Vi,c.magFilter=ye,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c.onUpdate=()=>{c.image.data=null},c}var Kc=(i,t)=>new Promise((e,n)=>new fr().load(i,s=>{s.flipY=!1,s.colorSpace=Bn,s.anisotropy=4,s.minFilter=Vi,t&&(s.wrapS=s.wrapT=Cs),e(s)},void 0,()=>n(new Error(i))));var En=Math.sin,si=Math.cos,yr=i=>Math.atan2(En(i),si(i)),Qe={hatch:{n:"سوسنة",price:2600,vm:22,a:4.2,g:6.5,say:"صغيرة وبتوفر بنزين"},sedan:{n:"نورس",price:5200,vm:25,a:4.8,g:7,say:"هادية ومريحة لاثنين"},mini:{n:"لوزة",price:3400,vm:20,a:4.4,g:7.5,say:"بتصف وين ما كان"},teal:{n:"مينا",price:4300,vm:24,a:4.4,g:6.6,say:"قديمة وأصيلة"},three:{n:"نسمة",price:5900,vm:26,a:5.2,g:7.4,say:"خفيفة وعصرية"},pickup:{n:"زيتون",price:6900,vm:25,a:4.9,g:6.6,say:"عائلية، صندوقها كبير"},van:{n:"قافلة",price:6100,vm:21,a:4,g:6,say:"واسعة للمشاوير"},suv:{n:"جبل",price:9800,vm:27,a:5.4,g:7,say:"عالية وقوية عالجبل"},lux:{n:"ليل",price:12500,vm:30,a:5.8,g:7.2,say:"فخمة وهادية"},coupe:{n:"شهاب",price:14800,vm:33,a:6.6,g:8,say:"بابين وسريعة"},sport:{n:"برق",price:18500,vm:36,a:7.6,g:8.5,say:"أسرع سيارة بالمدينة"},plane:{n:"طيارة",vm:62},boat:{n:"قارب",vm:19}},Si=["#b01820","#e8e8e6","#1c2f4a","#14161a","#f0a010","#2a7a6a","#8a8f96","#e86a90","#5a3a8a","#3a5a3a"],aM=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function An(i,t,e,n,s,r,a,o={}){return{id:i,t,c:e,col:aM(e),x:n,y:s,z:r,h:a,v:0,vx:0,vz:0,vy:0,st:0,p:0,r:0,w:0,drv:null,pas:[null,null,null],fuel:1,brk:0,thr:0,imp:0,lights:0,own:null,...o}}var Yi=(i,t)=>{let e=En(i.h),n=si(i.h);return[i.x+t[0]*n+t[2]*e,i.y+t[1],i.z-t[0]*e+t[2]*n]},Qc=(i,t,e)=>{let n=i.W.pool;return t>n[0]&&t<n[2]&&e>n[1]&&e<n[3]?4.02:Math.hypot(t-50,e-166)<4.35?4.52:0};function Bs(i,t,e,n,s,r,a){let o=Qe[i.t],l=t.wb[0]-t.wb[1],c=En(i.h),h=si(i.h),u=i.vx*c+i.vz*h,f=i.vx*h-i.vz*c,d=i.air;if(i.st+=(e.s*(.56/(1+Math.abs(u)*.085))-i.st)*(1-Math.exp(-n*(e.s?4.2:7))),i.brk=0,!d){let g=i.fuel>0?e.t:0;g>0?u<-.5?(u=Math.min(0,u+16*n),i.brk=1):u+=g*o.a*Math.max(0,1-u/o.vm)*n:g<0?u>.5?(u=Math.max(0,u+g*17*n),i.brk=1):u+=g*o.a*.6*Math.max(0,1+u/9)*n:u*=Math.exp(-n*.28),i.fuel||(u*=Math.exp(-n*.5)),e.b&&(u*=Math.exp(-n*1.1),i.brk=1),u-=u*Math.abs(u)*9e-4*n*10,u-=9.8*En(-i.p)*n*.85,Math.abs(u)<.12&&!g&&(u=0);let _=u*Math.tan(i.st)/l;i.h=yr(i.h+_*n);let y=c*u+h*f,M=h*u-c*f;c=En(i.h),h=si(i.h),u=y*c+M*h,f=y*h-M*c;let T=e.b?1.6:o.g,S=f;f*=Math.exp(-n*T),u+=Math.sign(u)*(Math.abs(S)-Math.abs(f))*.35,i.skid=Math.abs(f)>2.6?Math.min(1,Math.abs(f)/7):0}i.vx=c*u+h*f,i.vz=h*u-c*f,i.x+=i.vx*n,i.z+=i.vz*n,i.v=u,i.imp=0;let m=t.W*.5,x=t.L/2-m,p=(g,_,y)=>{let M=g[0],T=g[1];i.x+=M,i.z+=T;let S=Math.hypot(M,T);if(S<1e-4)return;let v=M/S,b=T/S,P=i.vx*v+i.vz*b;P<0&&(i.imp=Math.max(i.imp,-P),i.vx-=v*P*1.25,i.vz-=b*P*1.25,i.vx*=.985,i.vz*=.985),i.h=yr(i.h+tt((v*h-b*c)*Math.sign(y)*Math.min(.06,S*.5)*(y?1:0),-.05,.05))};for(let g of[x,0,-x]){let _={x:i.x+c*g,z:i.z+h*g},y=_.x,M=_.z;s.push(_,m,i.y,1.2,.3,a)&&p([_.x-y,_.z-M],0,g)}if(r)for(let g of r){if(g===i||Math.abs(g.y-i.y)>2||g.t==="boat")continue;let _=i.x-g.x,y=i.z-g.z;if(_*_+y*y>50)continue;let M=g.I||t,T=M.W*.5,S=Math.max(0,M.L/2-T),v=En(g.h),b=si(g.h);for(let P of[x,0,-x])for(let R of[S,0,-S]){let L=i.x+c*P-g.x-v*R,D=i.z+h*P-g.z-b*R,I=Math.hypot(L,D),z=m+T;if(I<z&&I>.01){let H=z-I,U=(i.vx-(g.vx||0))*L/I+(i.vz-(g.vz||0))*D/I;p([L/I*H,D/I*H],0,P),U<-1&&(i.bump=g,i.bumpV=-U,g.drv||(g.vx=(g.vx||0)-L/I*-U*.35,g.vz=(g.vz||0)-D/I*-U*.35,g.free=1))}}}Cm(i,t,n,s),i.w+=u*n/t.wr,e.t&&i.fuel>0&&(i.fuel=Math.max(0,i.fuel-n*Math.abs(u)*22e-6))}function Cm(i,t,e,n){let s=En(i.h),r=si(i.h),a=(_,y)=>n.floor(i.x+s*_+r*y,i.z+r*_-s*y,i.y+.1,.2),o=t.wb?t.wb[0]:2,l=t.wb?t.wb[1]:-1.2,c=t.wx||.8,h=a(o,c),u=a(o,-c),f=a(l,c),d=a(l,-c),m=(h+u+f+d)/4,x=Math.atan2((f+d-h-u)/2,o-l),p=Math.atan2((h+f-u-d)/2,c*2);if(i.y>m+.12&&!i.air&&(i.air=i.y>m+.3),i.air||i.vy>0)i.vy-=9.8*e,i.y+=i.vy*e,i.y<=m&&(i.y=m,i.vy<-6&&(i.imp=Math.max(i.imp,-i.vy*.6)),i.vy=0,i.air=!1);else{let _=i.y+(m-i.y)*(1-Math.exp(-e*16));i.y=_,i.vy=0}let g=1-Math.exp(-e*10);i.p+=(tt(x,-.6,.6)-i.p)*g,i.r+=(tt(p,-.5,.5)-i.r)*g}function Pm(i,t,e,n){if(!i.free)return;if(Math.hypot(i.vx,i.vz)<.1){i.free=0,i.vx=i.vz=0,i.v=0;return}let r=Math.exp(-e*2.4);i.vx*=r,i.vz*=r,i.x+=i.vx*e,i.z+=i.vz*e;let a={x:i.x,z:i.z};t.wb&&n.push(a,t.W*.5,i.y,1.2,.3)&&(i.x=a.x,i.z=a.z),t.wb&&Cm(i,t,e,n)}function Im(i,t,e,n,s,r){i.thr===void 0&&(i.thr=0),e.th!==void 0&&!e.t&&(i.thr+=tt(e.th-i.thr,-n*1.1,n*.8),e.th||(e.t=-1)),i.thr=tt(i.thr+e.t*n*.55,0,1);let a=Math.max(s.floor(i.x,i.z,i.y+.3,.6),-.3),o=i.y<=a+.06,l=i.thr*13,c=i.v*i.v*.0034+.02*i.v+(o?.25*i.v*(e.t<0&&i.thr<.02?1.6:.12):0);if(i.v=Math.max(0,i.v+(l-c-(o?0:9.8*En(i.p)*.55))*n),i.imp=0,o){i.gnd=!0,i.y=a,i.r+=(0-i.r)*(1-Math.exp(-n*6));let f=i.v>19&&e.u>.15;i.h=yr(i.h+e.s*n*tt(i.v*.12,0,.9)*(1-tt(i.v/34,0,.75))),f?(i.p=Math.min(.24,i.p+e.u*n*.55),i.p>.06&&(i.y+=.08)):i.p+=(0-i.p)*(1-Math.exp(-n*4)),i.y>a+.07&&(i.gnd=!1);let d={x:i.x,z:i.z};s.push(d,2.2,i.y,2,.6,r)&&(i.imp=i.v,i.x=d.x,i.z=d.z,i.v*=.3)}else{i.gnd=!1;let f=tt((i.v-9)/14,.15,1),d=e.s*-.72;i.r+=(d-i.r)*(1-Math.exp(-n*1.7*f));let m=e.u*.45-(i.v<15?(15-i.v)*.07:0);i.p+=(tt(m,-.75,.75)-i.p)*(1-Math.exp(-n*1.5*f)),i.h=yr(i.h-Math.tan(i.r)*9.8/Math.max(14,i.v)*n*1.25);let x={x:i.x,z:i.z};s.push(x,1.9,i.y,2,.2,r)&&(i.imp=i.v),Math.max(Math.abs(i.x),Math.abs(i.z))>950&&(i.h=yr(i.h+yr(Math.atan2(-i.x,-i.z)-i.h)*n*.9)),i.y>420&&(i.p=Math.min(i.p,0))}let h=si(i.p),u=En(i.p)*i.v-(o?0:Math.max(0,16-i.v)*.35);if(i.x+=En(i.h)*h*i.v*n,i.z+=si(i.h)*h*i.v*n,!o){i.y+=u*n;let f=Math.max(s.floor(i.x,i.z,i.y+.8,.6),-.2);i.y<f&&(f<-.1?i.imp=99:(u<-5.5||Math.abs(i.r)>.55||i.p<-.35)&&(i.imp=Math.max(20,i.v)),i.y=f,i.landed=-u)}i.vx=En(i.h)*i.v,i.vz=si(i.h)*i.v,i.pa=(i.pa||0)+n*(i.thr*38+i.v*.5+(i.drv?6:0))}function Lm(i,t,e,n,s){let r=Qe.boat,a=En(i.h),o=si(i.h),l=i.vx*a+i.vz*o,c=i.vx*o-i.vz*a;l+=(t.t>0?t.t*6.2*Math.max(0,1-l/r.vm):t.t*3.2)*e,l*=Math.exp(-e*.32),c*=Math.exp(-e*1.5),i.st+=(t.s-i.st)*(1-Math.exp(-e*4)),i.h=yr(i.h+i.st*e*tt(l*.12,-.35,.85)),a=En(i.h),o=si(i.h),i.vx=a*l+o*c,i.vz=o*l-a*c;let h=i.x+i.vx*e,u=i.z+i.vz*e;i.imp=0,n.ground(h+a*2.4*Math.sign(l||1),u+o*2.4*Math.sign(l||1))>-.75?(i.imp=Math.abs(l),i.vx*=-.3,i.vz*=-.3):(i.x=h,i.z=u);let f={x:i.x,z:i.z};if(n.push(f,1.25,-.3,1.6,.1)){i.x=f.x,i.z=f.z;let d=i.vx*f.nx+i.vz*f.nz;d<0&&(i.vx-=f.nx*d*1.3,i.vz-=f.nz*d*1.3)}i.v=l,vf(i,e,s)}function vf(i,t,e){let n=En(i.h),s=si(i.h),r=tt(-0,0,1),a=xo(i.x+n*2,i.z+s*2,e),o=xo(i.x-n*2,i.z-s*2,e),l=(a+o)/2,c=1-Math.exp(-t*5);i.y+=(l*.8-.02-i.y)*c,i.p+=(Math.atan2(o-a,4)*-1+tt(i.v,0,20)*.009-i.p)*c,i.r+=(tt(i.st*i.v*-.012,-.3,.3)+En(e*1.1+i.x)*.02-i.r)*c}var vo=[-200,-100,0,100,200],_r=[-160,-60,40,140,220],Nm=Math.sin,Dm=Math.cos,Um=i=>()=>(i=i*16807%2147483647)/2147483647,zm=5.02;function Fm(i,t,e){let n=Um(777),s=["sedan","hatch","suv","three","teal","van","pickup","lux","mini","hatch","coupe"],r=[1,6,3,2,6,0,1,5,3,6,9,4,1],a=[],o=0,l=(h,u,f,d)=>{let m=s[n()*s.length|0],x=Si[r[n()*r.length|0]];e.some(p=>Math.hypot(p.x-h,p.z-f)<5)||a.push(An("r"+o++,m,x,h,u,f,d,{I:t[m],wh:n()*3|0,own:"x",pk:1}))},c=(h,u,f)=>{for(let d=u+19,m=0;d<f-18;d+=6.1)m<=0&&(m=n()<.3?1+(n()*4|0):-(1+(n()*5|0))),m>0?(h(d+n()*.5),m--):(m++,m===0&&(m=0))};for(let h=0;h<5;h++)for(let u=0;u<4;u++)for(let f of[1,-1])h===0&&f<0||h===4&&f>0||c(d=>l(vo[h]+f*zm,4,d,f>0?Math.PI:0),_r[u],_r[u+1]);for(let h=0;h<5;h++)for(let u=0;u<4;u++)for(let f of[1,-1])h===0&&f<0||c(d=>l(d,4,_r[h]+f*zm,f>0?Math.PI/2:-Math.PI/2),vo[u],vo[u+1]);return i.W.park.forEach((h,u)=>{u%3===2&&l(h[0],h[1],h[2],h[3])}),a}function Om(i,t){let e=Um(4242),n=[],s=0,r=()=>[.25+e()*.75,.25+e()*.7,.25+e()*.75,.8],a=h=>{n.push({id:"m"+s,tag:"n"+(s*5+(e()*3|0))%8,tint:r(),ph:e()*40,...h}),s++};t.forEach((h,u)=>{if(!(h.p[0]>250)&&h.t==="bench"&&u%3===0){h.occ=1;let d=[Dm(h.h),-Nm(h.h)],m=e()<.6;for(let x of m?[.3,-.3]:[.2])a({k:"sit",st:"bench",x:h.p[0]+d[0]*x,y:h.p[1],z:h.p[2]+d[1]*x,h:h.h,tk:m?-Math.sign(x):0})}});let o={};t.forEach(h=>{if(h.t==="seat"&&h.p[0]<250){let u=h.tb.join();(o[u]=o[u]||[]).push(h)}}),Object.values(o).forEach((h,u)=>{let f=h[0].p;(f[2]<203?!(f[0]>28&&f[2]>193):u%2)||h.forEach((d,m)=>{d.occ=1,a({k:"sit",st:"seat",x:d.p[0],y:d.p[1],z:d.p[2],h:d.h,tk:m%2?2:3})})});let l=(h,u)=>{let f={x:h,z:u};return!i.push(f,.45,4.16,1.7,.4)&&Math.abs(i.floor(h,u,5,.5)-4.16)<.12},c=(h,u,f)=>{let d=e(),m=.5,x=[Nm(f),Dm(f)],p=[[h+x[0]*m,u+x[1]*m,f+Math.PI],[h-x[0]*m,u-x[1]*m,f]];p.every(g=>l(g[0],g[1]))&&(d<.3?a({k:"phone",x:h,y:4.16,z:u,h:f+1.57}):(p.forEach((g,_)=>a({k:"talk",x:g[0],y:4.16,z:g[1],h:g[2]+(e()-.5)*.3,tk:_})),d>.75&&l(h+x[1]*.85,u-x[0]*.85)&&a({k:"listen",x:h+x[1]*.85,y:4.16,z:u-x[0]*.85,h:Math.atan2(-x[1],x[0])})))};for(let h=0;h<5;h++)for(let u=0;u<4;u++)for(let f of[1,-1])for(let d=0;d<2;d++)e()<.85&&!(h===0&&f<0)&&!(h===4&&f>0)&&c(vo[h]+f*10.1,_r[u]+18+e()*(_r[u+1]-_r[u]-36),e()*6.28);for(let h=0;h<5;h++)for(let u=0;u<4;u++)for(let f of[1,-1])for(let d=0;d<2;d++)e()<.85&&!(h===0&&f<0)&&c(vo[u]+18+e()*64,_r[h]+f*10.1,e()*6.28);for(let h=0;h<14;h++)c(-50+(h%2?1:-1)*(2.2+e()*2.6),149+h*4.3,e()*6.28);for(let h=0;h<6;h++)c(-88+h*14,180,e()*6.28);for(let h=0;h<7;h++)c(-90+e()*80,-48+e()*76,e()*6.28);for(let h=0;h<6;h++)c(14+e()*70,150+e()*56,e()*6.28);return n}var ks=i=>i>6.4&&i<23.2;var sh=22,th=28,eh=90,Hs=(i,t,e)=>i<t?t:i>e?e:i,oM=i=>Math.atan2(Math.sin(i),Math.cos(i)),ah=["pelvis","thigh_l","calf_l","foot_l","ball_l","thigh_r","calf_r","foot_r","ball_r","spine_01","spine_02","spine_03","clavicle_l","clavicle_r","upperarm_l","lowerarm_l","hand_l","upperarm_r","lowerarm_r","hand_r","neck_01","head"],lM={};ah.forEach((i,t)=>lM[i]=t);var Gm=[-1,0,1,2,3,0,5,6,7,0,9,10,11,11,12,14,15,13,17,18,11,20],cM=ah.map((i,t)=>t>=10?1:0),hM=ah.map((i,t)=>t>=12&&t<=19?1:0),uM=ah.map((i,t)=>t===13||t>=17&&t<=19?1:0),$i={},Hn,yf;var Wm={},Bm={};async function qm(i){yf=i;let[t,e,n]=await Promise.all([fetch(i+"anim.json").then(s=>s.json()),fetch(i+"anim.bin").then(s=>s.arrayBuffer()),fetch(i+"ch/people.json?v=5").then(s=>s.json())]);Hn=n;for(let s in t){let[r,a,o,l]=t[s],c=new Int16Array(e,r,a*91),h=new Float32Array(a*91);for(let u=0;u<h.length;u++)h[u]=u%91<3?c[u]/8e3:c[u]/32767;$i[s]={n:s,f:a,loop:!!o,ev:l,d:h,dur:(o?a:a-1)/30}}for(let s in Hn){let r=Hn[s],a=r.heads;r.off=Gm.map((o,l)=>o<0?a[l]:[a[l][0]-a[o][0],a[l][1]-a[o][1],a[l][2]-a[o][2]]),r.leg=a[0][1]/Hn.h1.heads[0][1]}return Hn}function Vn(i){return Bm[i]||(Bm[i]=(async()=>{let[t,e]=await Promise.all([fetch(yf+"ch/"+i+".bin?v=5").then(n=>{if(!n.ok)throw new Error(i);return n.arrayBuffer()}),new Promise((n,s)=>new fr().load(yf+"ch/"+i+".webp",r=>{r.flipY=!1,r.colorSpace=Bn,r.anisotropy=4,r.premultiplyAlpha=!1,n(r)},void 0,()=>s(new Error(i))))]);Hn[i].buf=t,Wm[i]=e})())}var oh=i=>!!(Hn&&Hn[i]&&Hn[i].buf),Ji=new Float32Array(91),_2=new Float32Array(91),ri=(i,t,e)=>{let n=t[0],s=t[1],r=t[2],a=t[3],o=e[0],l=e[1],c=e[2],h=e[3];return i[0]=a*o+n*h+s*c-r*l,i[1]=a*l-n*c+s*h+r*o,i[2]=a*c+n*l-s*o+r*h,i[3]=a*h-n*o-s*l-r*c,i},fa=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],a=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*a+n*l-s*o,t[1]+r*o+s*a-e*l,t[2]+r*l+e*o-n*a]},Mr=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},ji=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Zi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Vs=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Mf=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],_f=(i,t)=>{i=ji(i),t=ji(t);let e=Mf(i,t);if(e<-.9999){let a=ji(Math.abs(i[0])<.9?Vs(i,[1,0,0]):Vs(i,[0,1,0]));return[a[0],a[1],a[2],0]}let n=Vs(i,t),s=1+e,r=Math.hypot(n[0],n[1],n[2],s);return[n[0]/r,n[1]/r,n[2]/r,s/r]},Xm=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=n<0?-e:e,r=[0,1,2,3].map(o=>i[o]*(1-e)+t[o]*s),a=Math.hypot(...r)||1;return r.map(o=>o/a)},km=(i,t,e)=>{let n=new ee().makeBasis(new k(...i),new k(...t),new k(...e)),s=new je().setFromRotationMatrix(n);return[s.x,s.y,s.z,s.w]},Ym=i=>[-i[0],-i[1],-i[2],i[3]],fM=i=>[0,Math.sin(i/2),0,Math.cos(i/2)];function nh(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Hs(n,0,i.f-1);let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let h=0;h<91;h++)e[h]=c[o+h]+(c[l+h]-c[o+h])*r}function ih(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<sh;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}var Hm=[1,5,14,17];function dM(i,t,e){if(!i.mean){let n=i.mean={};for(let s of Hm){let r=[0,0,0,0],a=3+s*4;for(let l=0;l<i.f;l++){let c=l*91+a,h=i.d,u=h[c]*h[a]+h[c+1]*h[a+1]+h[c+2]*h[a+2]+h[c+3]*h[a+3]<0?-1:1;for(let f=0;f<4;f++)r[f]+=h[c+f]*u}let o=Math.hypot(...r);n[s]=r.map(l=>l/o)}}for(let n of Hm){let s=3+n*4,r=i.mean[n],a=r[0]*t[s]+r[1]*t[s+1]+r[2]*t[s+2]+r[3]*t[s+3]<0?-1:1,o=0;for(let l=0;l<4;l++)t[s+l]=r[l]*a*(1-e)+t[s+l]*e,o+=t[s+l]**2;o=Math.sqrt(o)||1;for(let l=0;l<4;l++)t[s+l]/=o}}var yo=class{constructor(t){this.o=new Float32Array(91),this.W=new Float32Array(th*4),this.J=new Float32Array(th*3),this.B=new Float32Array(th*12),this.ph=Math.random(),this.t=Math.random()*9,this.w=[1,0,0,0],this.cur=null,this.cw=0,this.ct=0,this.old=null,this.upw=0,this.upc=null,this.upt=0,this.ly=0,this.lp=0,this.lean=0,this.pit=0,this.f=[.35,.35],this.th=[.2,.2],this.set(t)}set(t){this.tag=t,this.p=Hn[t]}update(t,e){let n=this.o,s=this.w,r=t.sp||0;this.t+=e;let a=[0,0,0,0];r<.12?a[0]=1:r<1.95?(a[1]=Math.min(1,(r-.12)/.4),a[0]=1-a[1]):r<3.2?(a[2]=Math.min(1,(r-1.95)/.6),a[1]=1-a[2]):(a[3]=Math.min(1,(r-3.2)/.9),a[2]=1-a[3]);let o=1-Math.exp(-e*9),l=0;for(let v=0;v<4;v++)s[v]+=(a[v]-s[v])*o,l+=s[v];let c=s[1]+s[2]+s[3],h=c>.02?(s[1]*1.4+s[2]*2.32+s[3]*2.52)/c*this.p.leg:1.4,u=c>.02?(s[1]*1.34+s[2]*3+s[3]*3.65)/c:1.3,f=Hs(Math.sqrt(r/u),.55,r>4.8?1.36:1.24);this.am=f,r>.05&&(this.ph+=(t.back?-1:1)*e*r/(h*f),this.ph-=Math.floor(this.ph));let d=!0,m=0,x=[$i[t.idle||"stand"],$i.walk,$i.jog,$i.run];for(let v=0;v<4;v++){let b=s[v]/l;b<.01||(nh(x[v],v?this.ph*x[v].dur:this.t,Ji),v&&dM(x[v],Ji,f),m+=b,d?(n.set(Ji),d=!1):ih(n,Ji,b/m))}let p=t.act||null;if(p!==this.cur&&(this.cur&&this.cw>.05&&(this.old=this.cur,this.ot=this.ct,this.ow=this.cw),this.cur=p,this.cw=0,this.ct=t.at0||0),this.old&&(this.ow-=e*3.4,this.ow<=0?this.old=null:(nh($i[this.old],this.ot+=e,Ji),ih(n,Ji,Hs(this.ow,0,1)))),p){this.ct=t.at!==void 0?t.at:this.ct+e*(t.rate||1),this.cw=Math.min(1,this.cw+e*(t.snap?60:4.2)),nh($i[p],this.ct,Ji);let v=this.cw*this.cw*(3-2*this.cw);ih(n,Ji,v)}t.up&&t.up!==this.upn&&(this.upn=t.up,this.upc=$i[t.up],this.upt=0),this.upt+=e,this.upw+=((t.up?1:0)-this.upw)*(1-Math.exp(-e*6)),this.upw>.02&&this.upc&&(nh(this.upc,t.upT!==void 0?t.upT:this.upt,Ji),ih(n,Ji,this.upw,t.upm==="arm"?hM:t.upm==="r"?uM:cM));for(let v=0;v<sh;v++){let b=3+v*4,P=1/(Math.hypot(n[b],n[b+1],n[b+2],n[b+3])||1);n[b]*=P,n[b+1]*=P,n[b+2]*=P,n[b+3]*=P}let g=p?1-this.cw:1,_=this.h0===void 0||e<=0?0:oM(t.h-this.h0)/e;this.h0=t.h,this.lean+=(Hs(-_*r*.014,-.3,.3)-this.lean)*(1-Math.exp(-e*6)),this.pit+=(Hs(r*.012,0,.12)-this.pit)*o;let y=1-Math.exp(-e*5);this.ly+=(Hs(t.lookY||0,-1.15,1.15)-this.ly)*y,this.lp+=(Hs(t.lookP||0,-.6,.6)-this.lp)*y;let M=(v,b,P)=>{let R=3+v*4,L=ri([],[n[R],n[R+1],n[R+2],n[R+3]],Mr(b,P));n[R]=L[0],n[R+1]=L[1],n[R+2]=L[2],n[R+3]=L[3]};M(21,[0,1,0],this.ly*.6),M(20,[0,1,0],this.ly*.3),M(21,[1,0,0],this.lp*.65),M(20,[1,0,0],this.lp*.35),t.bend&&(M(9,[1,0,0],t.bend*.4),M(10,[1,0,0],t.bend*.6));let T=Math.sin(this.t*1.5)*.012;M(11,[1,0,0],T),M(21,[1,0,0],-T);let S=t.q||fM(t.h);!t.q&&(Math.abs(this.lean)>.004||this.pit>.004)&&(S=ri([],ri([],S,Mr([1,0,0],this.pit*g)),Mr([0,0,1],this.lean*g))),this.rq=S,this.solve(t)}solve(t){let e=this.o,n=this.p.off,s=this.W,r=this.J,a=this.p.leg;for(let o=0;o<sh;o++){let l=3+o*4,c=Gm[o],h=[e[l],e[l+1],e[l+2],e[l+3]],u,f,d;c<0?(u=this.rq,f=[t.x,t.y,t.z],d=[e[0],e[1]*a,e[2]],t.hip&&(f=t.hip,d=[0,0,0])):(u=s.subarray(c*4,c*4+4),f=[r[c*3],r[c*3+1],r[c*3+2]],d=n[o]);let m=fa(u,d);r[o*3]=f[0]+m[0],r[o*3+1]=f[1]+m[1],r[o*3+2]=f[2]+m[2];let x=ri([],u,h);s.set(x,o*4)}}j(t){return[this.J[t*3],this.J[t*3+1],this.J[t*3+2]]}at(t,e){let n=fa(this.W.subarray(t*4,t*4+4),e);return[this.J[t*3]+n[0],this.J[t*3+1]+n[1],this.J[t*3+2]+n[2]]}shift(t){for(let e=0;e<sh;e++)this.J[e*3]+=t[0],this.J[e*3+1]+=t[1],this.J[e*3+2]+=t[2]}limb(t,e,n,s,r,a,o){if(r<=.001)return;let l=this.J,c=this.W,h=this.j(t),u=this.j(e),f=this.j(n);s=[f[0]+(s[0]-f[0])*r,f[1]+(s[1]-f[1])*r,f[2]+(s[2]-f[2])*r];let d=Math.hypot(...Zi(u,h)),m=Math.hypot(...Zi(f,u)),x=Zi(s,h),p=Math.hypot(...x),g=(d+m)*.998;p>g&&(s=[h[0]+x[0]/p*g,h[1]+x[1]/p*g,h[2]+x[2]/p*g],p=g);let _=ji(Zi(s,h)),y=a?a.map((L,D)=>L*r+(u[D]-h[D])*(1-r)*2):Zi(u,h),M=Mf(y,_);y=ji([y[0]-_[0]*M,y[1]-_[1]*M,y[2]-_[2]*M]);let T=Hs((d*d+p*p-m*m)/(2*d*p),-1,1),S=Math.sqrt(1-T*T),v=[h[0]+(_[0]*T+y[0]*S)*d,h[1]+(_[1]*T+y[1]*S)*d,h[2]+(_[2]*T+y[2]*S)*d],b=_f(Zi(u,h),Zi(v,h)),P=_f(Zi(f,u),Zi(s,v));c.set(ri([],b,c.subarray(t*4,t*4+4)),t*4),c.set(ri([],P,c.subarray(e*4,e*4+4)),e*4);let R=n*4;if(o||c.set(ri([],P,c.subarray(R,R+4)),R),l.set(v,e*3),l.set(s,n*3),o){let L=this.p.off[o],D=fa(c.subarray(R,R+4),L);l.set([s[0]+D[0],s[1]+D[1],s[2]+D[2]],o*3)}}hand(t,e,n=1,s){let r=t?17:14;this.limb(r,r+1,r+2,e,n,s)}foot(t,e,n=1,s){let r=t?5:1;this.limb(r,r+1,r+2,e,n,s,r+3)}aim(t,e,n,s=1){let[,,r,a]=this.p.fing[t],o=(t?19:16)*4,l=ji(a),c=ji(Vs(l,r)),h=Vs(c,l),u=ji(e),f=ji(Vs(u,n)),d=Vs(f,u),m=ri([],km(u,d,f),Ym(km(l,h,c)));this.W.set(Xm(this.W.subarray(o,o+4),m,s),o)}palm(t){let e=t?19:16,[,,n,s]=this.p.fing[t],r=this.W.subarray(e*4,e*4+4);return{p:fa(r,n),f:fa(r,s),c:this.at(e,[s[0]*.075+n[0]*.022,s[1]*.075+n[1]*.022,s[2]*.075+n[2]*.022])}}curl(t,e,n,s=1){this.f[t]+=(e-this.f[t])*s,this.th[t]+=(n-this.th[t])*s}finish(){let t=this.W,e=this.J,n=this.p.heads,s=this.B;for(let r=0;r<2;r++){let a=r?19:16,o=22+r*3,[l,c]=this.p.fing[r],h=t.subarray(a*4,a*4+4),u=(d,m)=>[n[d][0]-n[m][0],n[d][1]-n[m][1],n[d][2]-n[m][2]],f=ri([],h,Mr(l,this.f[r]*1.25));t.set(f,o*4),e.set(this.at(a,u(o,a)),o*3),t.set(ri([],f,Mr(l,this.f[r]*1.5)),o*4+4),e.set(this.at(o,u(o+1,o)),o*3+3),t.set(ri([],h,Mr(c,this.th[r]*.9)),o*4+8),e.set(this.at(a,u(o+2,a)),o*3+6)}for(let r=0;r<th;r++){let a=t[r*4],o=t[r*4+1],l=t[r*4+2],c=t[r*4+3],h=n[r],u=r*12,f=e[r*3],d=e[r*3+1],m=e[r*3+2],x=1-2*(o*o+l*l),p=2*(a*o-l*c),g=2*(a*l+o*c),_=2*(a*o+l*c),y=1-2*(a*a+l*l),M=2*(o*l-a*c),T=2*(a*l-o*c),S=2*(o*l+a*c),v=1-2*(a*a+o*o);s[u]=x,s[u+1]=p,s[u+2]=g,s[u+3]=f-(x*h[0]+p*h[1]+g*h[2]),s[u+4]=_,s[u+5]=y,s[u+6]=M,s[u+7]=d-(_*h[0]+y*h[1]+M*h[2]),s[u+8]=T,s[u+9]=S,s[u+10]=v,s[u+11]=m-(T*h[0]+S*h[1]+v*h[2])}}grip(t,e,n){let s=this.palm(t),r=new k(...s.p),a=new k(...n||[0,1,0]),o=new k().crossVectors(r,a).normalize();return r.crossVectors(a,o).normalize(),e.makeBasis(r,a,o),e.setPosition(s.c[0]+s.p[0]*.02,s.c[1]+s.p[1]*.02,s.c[2]+s.p[2]*.02),e}},rn={qm:ri,qr:fa,qax:Mr,nv:ji,sb:Zi,cr:Vs,dt3:Mf,qnl:Xm,qft:_f,qinv:Ym},Jm=`precision highp sampler2D; uniform sampler2D uB; attribute float row; attribute float part; attribute vec4 bj; attribute vec4 bw;
vec4 BB(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(vec3 q,out vec3 wp,out vec3 wn){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<=0.)continue; int j=int(bj[i]+.5)*3; a+=BB(j)*w; b+=BB(j+1)*w; c+=BB(j+2)*w;} vec4 p=vec4(q,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal)); }
`,pM=Jm+`varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
#ifdef MORPH
attribute vec3 m0,m1,m2,m3;
#endif
void main(){ vec3 q=position*2.0479375;
#ifdef MORPH
 vec4 w=BB(86); q+=(m0*w.x+m1*w.y+m2*w.z+m3*w.w)*.05;
#endif
 vec3 p,n; skin(q,p,n); vP=p; vN=n; vU=uv; vPt=int(part+.5); vHc=BB(84); vPr=BB(85); vTi=BB(87); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,mM=`uniform sampler2D uT; varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
void main(){ if(uBed.w>0.&&vP.z>uBed.z&&vP.z<uBed.z+1.6&&abs(vP.x-uBed.x)<1.2&&vP.y>uBed.y&&vP.y<uBed.y+1.4) discard; vec4 t=texture(uT,vU); float nr=length(uCam-vP); float cov=1.; if(vPt==6||vPt==5){ float w=max(fwidth(t.a),.02); cov=vPt==5?clamp(t.a*1.15-.12,0.,1.):clamp((t.a-.40)/w+.5,0.,1.); if(cov<.05) discard; } vec3 N=normalize(vN),V=normalize(uCam-vP); if(dot(N,V)<0.&&vPt==6) N=-N; vec3 a=t.rgb*t.rgb; float sv=min(sunV(vP,N*.35),dynS(vP,N)); float nl=dot(N,uSunD),nv=max(dot(N,V),0.); vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.); vec3 c; 
 float ao=vPr.x*mix(.72,1.,smoothstep(-.6,.6,N.y+.35)); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao+vec3(1.5,.92,.45)*vPr.y*uNight*(.45+.55*max(N.y,0.))+vec3(1.22,1.02,.78)*vPr.z*(.62+.38*N.y); if(uNight>.05) amb+=head(vP,N);
 amb+=vec3(.05,.055,.075)*uNight;
 if(vPt==0){ vec3 wr=clamp((vec3(nl)+vec3(.36,.22,.16))/vec3(1.36,1.22,1.16),0.,1.); wr*=wr*.35+.65; c=a*(amb*1.18+uSun*wr*sv); float f=pow(1.-nv,4.); c+=uSun*sv*(pow(nh,28.)*.085+pow(nh,90.)*.05)*step(0.,nl)+(uSky*ao+vec3(.5,.4,.3)*vPr.z)*f*.10; c+=a*uSun*sv*pow(max(dot(-V,uSunD),0.),3.)*f*.6; c+=uSun*sunV(vP,vec3(0.))*pow(1.-nv,3.)*pow(max(dot(-V,uSunD),0.),1.5)*vec3(1.,.55,.4)*.7; c+=vPr.w*(uSky*.25*pow(nv,3.)+uSun*sv*pow(nh,120.)*.5); }
 else if(vPt==6){ float l=t.r; a=vHc.rgb*(.25+1.5*l*l); c=a*(amb+uSun*sv*(max(nl,0.)*.8+.2)); vec3 T=normalize(cross(N,normalize(vec3(N.z,.12,-N.x)))); float th=dot(T,H); float s=pow(sqrt(max(0.,1.-th*th)),70.); c+=(uSun*sv*.30+amb*.10)*s*l*(vHc.rgb*1.4+.12); }
 else if(vPt==4){ c=a*(amb*1.05+uSun*max(nl*.6+.3,0.)*sv)*.95; vec3 r=reflect(-V,N); c+=(uSun*sv+vec3(.8))*pow(max(dot(r,normalize(vec3(.3,.75,.3)+V*.6)),0.),90.)*.35+skyb(vec3(r.x,abs(r.y),r.z))*.035*ao; }
 else if(vPt==5){ c=(a*.4+vHc.rgb*.55)*(amb+uSun*max(nl,0.)*sv); }
 else { if(vPt==1) a=mix(a,(dot(a,vec3(.33)))*vTi.rgb*2.6,vTi.w); c=a*(amb+uSun*max(nl,0.)*sv); float f=pow(1.-nv,3.); c+=a*f*(amb*.9+uSun*sv*.12); c+=uSun*sunV(vP,vec3(0.))*pow(1.-nv,2.6)*max(dot(-V,uSunD)*.7+.3,0.)*(.05+a*.8)*.6; if(vPt==3) c+=uSun*sv*pow(nh,40.)*.25+uSky*f*.12*ao; c+=vPr.w*uSky*.12*pow(nv,2.); c*=1.-.35*vPr.w; }
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }`,rh=class{constructor(t,e,n=48){Uo(this,"fo",{x:0,z:0});this.max=n,this.scene=t,this.dyn=e,this.data=new Float32Array(eh*n*4);let s=this.tex=new _i(this.data,eh,n,pn,wn);s.minFilter=s.magFilter=me,s.needsUpdate=!0,this.B={},this.list=[],this.hi=7,this.hh=7,this.mid=32,this.dmat=new fe({uniforms:{uB:{value:s}},vertexShader:"precision highp float;"+Jm+"void main(){vec3 p,n;skin(position*2.0479375,p,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Ne})}geo(t,e,n){let s=Hn[t],[r,a,o,l,c]=s.mesh[e],h=s.buf,u=cr,f=new Dn(new Int16Array(h,r,a*12),12),d=new Dn(new Uint8Array(h,r,a*24),24),m=new Dn(new Int8Array(h,r,a*24),24),x=new Dn(new Uint16Array(h,r,a*12),12),p=new pr;if(p.setAttribute("position",new u(f,3,0,!0)),p.setAttribute("part",new u(d,1,6)),p.setAttribute("normal",new u(m,3,8,!0)),p.setAttribute("uv",new u(x,2,6,!0)),p.setAttribute("bj",new u(d,4,16)),p.setAttribute("bw",new u(d,4,20,!0)),e==="hi"&&c){let _=new Dn(new Int8Array(h,c,a*16),16);for(let y=0;y<4;y++)p.setAttribute("m"+y,new u(_,3,y*4,!0))}p.setIndex(new be(new Uint16Array(h,o,l),1));let g=new zn(new Float32Array(n),1);return g.setUsage(ei),p.setAttribute("row",g),p.instanceCount=0,{g:p,row:g}}batch(t,e){let n=t+e,s=this.B[n];if(s)return s;let{g:r,row:a}=this.geo(t,e,this.max),o=e==="hi"&&Hn[t].mesh.hi[4],l=new Ee(r,new fe({uniforms:{...at,uB:{value:this.tex},uT:{value:Wm[t]}},vertexShader:kn+pM,fragmentShader:ii+mM,defines:o?{MORPH:1}:{},side:Ne,alphaToCoverage:!0}));return l.frustumCulled=!1,l.renderOrder=1,this.scene.add(l),this.B[n]={g:r,row:a,m:l,n:0}}shadow(t,e){let n="s"+t+e,s=this.B[n];if(s)return s;let{g:r,row:a}=this.geo(t,e,this.max),o=new Ee(r,this.dmat);return o.frustumCulled=!1,this.dyn.add(o),this.B[n]={g:r,row:a,m:o,n:0}}begin(){this.n=0;for(let t in this.B)this.B[t].n=0}put(t,e){if(this.n>=this.max||!oh(t.tag))return;let n=this.n++,s=n*eh*4,r=this.data;r.set(t.an.B,s),r.set(t.hair,s+336),r.set(t.pr,s+340),r.set(t.mo||Vm,s+344),r.set(t.tint||Vm,s+348);let a=t.an.J,o=Math.hypot(a[0]-e.x,a[1]-e.y,a[2]-e.z),l=Hn[t.tag].mesh,c=o<this.hi&&l.hi?"hi":o<this.mid?"mid":"low";c==="hi"&&o>this.hh&&l.mh&&(c="mh");let h=this.batch(t.tag,c);if(h.row.array[h.n++]=n,Math.hypot(a[0]-this.fo.x,a[2]-this.fo.z)<22){let u=this.shadow(t.tag,o<12?"mid":"low");u.row.array[u.n++]=n}}end(){for(let t in this.B){let e=this.B[t];e.g.instanceCount=e.n,e.m.visible=e.n>0,e.n&&(e.row.clearUpdateRanges(),e.row.addUpdateRange(0,e.n),e.row.needsUpdate=!0)}this.n&&this.upload()}upload(){let t=this.r,e=this.tex,n=t&&t.properties.get(e).__webglTexture;if(!n){e.needsUpdate=!0;return}let s=t.getContext();t.state.bindTexture(s.TEXTURE_2D,n),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texSubImage2D(s.TEXTURE_2D,0,0,0,eh,this.n,s.RGBA,s.FLOAT,this.data,0)}},Vm=[0,0,0,0];var{nv:Sf,sb:Gs,cr:T2}=rn,br=Math.sin,wf=Math.cos,Pt=i=>(i=i<0?0:i>1?1:i,i*i*(3-2*i)),Ct=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Tf=(i,t)=>[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2],ps=i=>[-i[0],-i[1],-i[2]];function gn(i,t,e,n,s,r=1,a,o=.02){s=Sf(s);let l=ps(n),c=Ct(Ct(e,s,-.085),n,o+.012);i.hand(t,c,r,a),i.aim(t,s,l,r)}function Ef(i,t,e,n,s,r,a,o=1,l,c){r=Sf(r),a=Sf(a),i.hand(t,Ct(Ct(s,a,-.07),r,-.03),o,l),i.aim(t,a,r,o),e.hand(n,Ct(Ct(s,a,-.092),r,.03),o,c),e.aim(n,a,ps(r),o),i.curl(t,1.15*o+.35*(1-o),.75*o+.2,.4),e.curl(n,1.05*o+.35*(1-o),.6*o+.2,.4)}var jt=i=>[br(i),0,wf(i)],Ve=i=>[wf(i),0,-br(i)],lh={hug:{dur:6,st:(i,t)=>{let e=Pt(t/.8),n=.55-.25*e,s=jt(i.h);return[{x:i.x-s[0]*n/2,y:i.y,z:i.z-s[2]*n/2,h:i.h,idle:"stand",lookY:.55*e,lookP:.22*e,bend:.16*e},{x:i.x+s[0]*n/2,y:i.y,z:i.z+s[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookY:.75*e,lookP:.12*e,bend:.06*e}]},post:(i,t,e,n)=>{let s=Pt(e/1),r=br(e*1.7)*.03;for(let a of[0,1]){let o=a?-1:1,l=Ve(n.h);gn(i,a,t.at(10,[-o*(a?.055:.02),a?.13+r:0-r*.5,-.115]),jt(n.h),Ct([0,a?.5:.15,0],l,-o*.8),s,Ct(Ct([0,-.7,0],l,o*1),jt(n.h),.1)),gn(t,a,i.at(11,[-o*.07,a?.16:.09,-.125]),ps(jt(n.h)),Ct([0,a?.35:.1,0],Ve(n.h),o*.8),s,Ct(Ct([0,a?.4:-.1,0],l,-o*1),jt(n.h),-.1)),i.curl(a,.22,.1,.2),t.curl(a,.2,.1,.2)}},mo:i=>{let t=Pt((i-.6)/.8);return[[t*.9,.45*t,0,0],[t,.55*t,0,0]]}},kiss:{dur:5.2,st:(i,t)=>{let e=Pt(t/1),n=.6-.24*e,s=jt(i.h);return[{x:i.x-s[0]*n/2,y:i.y,z:i.z-s[2]*n/2,h:i.h,idle:"stand",lookP:.34*e,bend:.16*e},{x:i.x+s[0]*n/2,y:i.y,z:i.z+s[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookP:-.4*e,bend:-.02*e}]},post:(i,t,e,n)=>{let s=Pt((e-.3)/1.1)*(1-Pt((e-4.4)/.7)),r=.3*s,a=jt(n.h);for(let[y,M]of[[i,1],[t,1]])for(let T of[20,21]){let S=y.W.subarray(T*4,T*4+4);y.W.set(rn.qm([],rn.qax(a,r*M*(y===i?1:-1)*(T===21?1:.4)),S),T*4)}let o=y=>{let M=rn.qr(y.W.subarray(80,84),y.p.off[21]);y.J.set([y.J[60]+M[0],y.J[61]+M[1],y.J[62]+M[2]],63)};o(i),o(t);let l=y=>y.at(21,Gs(y.p.mouth,y.p.heads[21])),c=l(i),h=l(t),u=Gs(h,c),f=-.012,d=jt(n.h),m=[u[0]-d[0]*f,u[1],u[2]-d[2]*f];i.shift([m[0]*.5*s,0,m[2]*.5*s]),t.shift([-m[0]*.5*s,0,-m[2]*.5*s]);let x=m[1];x<0,bf(t,-x*s);let p=Pt((e-.1)/.9)*(1-Pt((e-4.6)/.6)),g=Ve(n.h);gn(i,0,t.at(9,[-.13,.06,-.03]),Ct(g,jt(n.h),.3),Ct([0,.1,0],jt(n.h),1),p,Ct(Ct([0,-.7,0],g,1),jt(n.h),-.1));let _=t.at(21,[.068,.015,.035]);gn(i,1,_,ps(g),Ct([0,.75,0],jt(n.h),.55),p,Ct(Ct([0,-.8,0],g,-1),jt(n.h),.1)),gn(t,0,i.at(11,[-.1,.06,.115]),jt(n.h+Math.PI).map(y=>-y).map(y=>-y),[0,1,0],p,Ct([0,-1,0],g,-.8)),gn(t,1,i.at(20,[.055,-.03,-.05]),Ct(g,jt(n.h),-.6),Ct([0,.3,0],jt(n.h),-1),p,Ct([0,-.4,0],g,1)),i.curl(0,.3,.1,.2),i.curl(1,.22,.3,.2),t.curl(0,.25,.1,.2),t.curl(1,.3,.1,.2)},mo:i=>{let t=Pt((i-.5)/.6)*(1-Pt((i-4.3)/.6)),e=Pt((i-.9)/.4)*(1-Pt((i-4)/.4))*(.75+.25*br(i*3)),n=Pt((i-4.4)/.5);return[[t,n*.8,e*.55,0],[t,n*.9,e*.6,0]]}},cheek:{dur:3.6,st:(i,t)=>{let e=Pt(t/.7)*(1-Pt((t-2.8)/.7)),n=jt(i.h),s=Ve(i.h),r=.46;return[{x:i.x-n[0]*r/2,y:i.y,z:i.z-n[2]*r/2,h:i.h,idle:"stand",lookY:.6*e,lookP:.05},{x:i.x+n[0]*r/2+s[0]*.02,y:i.y,z:i.z+n[2]*r/2+s[2]*.02,h:i.h+Math.PI,idle:"stand2",lookP:-.12*e,bend:.05*e}]},post:(i,t,e,n)=>{let s=Pt((e-.3)/.7)*(1-Pt((e-2.6)/.6)),r=t.at(21,Gs(t.p.mouth,t.p.heads[21])),a=i.at(21,[-.055,-.015,.075]),o=Gs(a,r);t.shift([o[0]*s,0,o[2]*s]),bf(t,o[1]*s);let l=s,c=Ve(n.h);gn(t,0,i.at(11,[-.1,.12,.11]),ps(jt(n.h)),[0,1,0],l,Ct([0,-1,0],c,-.8)),gn(t,1,i.at(14,[.03,.02,.05]),ps(jt(n.h)),Ct([0,1,0],c,.3),l,Ct([0,-1,0],c,.8))},mo:i=>{let t=Pt((i-.8)/.3)*(1-Pt((i-2.4)/.3)),e=Pt((i-1.2)/.5);return[[.15,.9*e,0,0],[t,e*.5,t*.8,0]]}},dance:{dur:24,st:(i,t)=>[{x:i.x,y:i.y,z:i.z,h:i.h,act:"danceA",at:t},{x:i.x,y:i.y,z:i.z,h:i.h,act:"danceB",at:t}],post:(i,t,e)=>{let n=i.j(16),s=t.j(19),r=Gs(s,n),a=Math.hypot(...r),o=1-Pt((a-.5)/.45);Ef(i,0,t,1,Ct(Tf(n,s),[0,.04,0]),r,[0,1,.2],o);let l=t.at(10,[0,.08,-.13]),c=i.j(19),h=Math.hypot(...Gs(l,c)),u=1-Pt((h-.34)/.3),f=rn.qr(t.W.subarray(40,44),[0,0,-1]);gn(i,1,l,f,rn.qr(t.W.subarray(40,44),[.9,.2,0]),u);let d=i.at(14,[0,.055,-.01]),m=t.j(16),x=Math.hypot(...Gs(d,m)),p=1-Pt((x-.3)/.3);gn(t,0,d,[0,1,0],Gs(d,t.j(15)),p),i.curl(1,.25,.1,.3),t.curl(0,.3,.1,.3)},mo:i=>[[0,.6+.2*br(i),0,0],[0,.75,0,0]]},propose:{dur:11,st:(i,t)=>{let e=jt(i.h),n=1-.52*Pt((t-7.2)/.9),s=t>7;return[{x:i.x-e[0]*n/2,y:i.y,z:i.z-e[2]*n/2,h:i.h,idle:"stand",act:s?null:"propose",at:Math.min(t,1.7),lookP:s?.1:-.35},{x:i.x+e[0]*n/2,y:i.y,z:i.z+e[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookP:s?.1:.4}]},post:(i,t,e,n)=>{let s=jt(n.h),r=Ve(n.h);if(e<7){let a=Pt((e-1.2)/.7),o=Ct(i.j(11),s,.4);i.hand(1,Ct(o,[0,.07,0]),a,[0,-1,0]),i.aim(1,s,[0,1,0],a),i.curl(1,.42,.45,.2);let l=Pt((e-2)/.7)*(1-Pt((e-4.6)/.5));for(let h of[0,1]){let u=h?1:-1;gn(t,h,t.at(21,[h?-.035:.035,-.055,.115]),ps(s),Ct([0,1,0],r,u*.25),l,Ct([0,-1,0],r,u*.4),.01)}let c=Pt((e-4.9)/.7);if(c>0){let h=Ct(Ct(i.j(11),s,.52),[0,.16,0]);t.hand(0,h,c,[0,-1,0]),t.aim(0,ps(s),[0,-1,0],c),i.hand(0,Ct(h,[0,-.05,0]),c,[0,-1,0]),i.aim(0,s,[0,1,0],c)}}else{let a=Pt((e-7.4)/.8);lh.hug.post(i,t,a*1.2+Math.max(0,e-8),n)}},mo:i=>i<7?[[0,.6,0,0],[Pt((i-2)/.5)*.1,.5+.4*Pt((i-4)/1),0,Pt((i-1.8)/.3)*(1-Pt((i-4)/.6))*.5]]:[[.9*Pt((i-7.6)/.6),.8,0,0],[Pt((i-7.6)/.6),.9,0,0]]},shower:{dur:17,st:(i,t)=>{let e=jt(i.h),n=Pt((t-12)/1),s=.6-.28*n;return[{x:i.x,y:i.y,z:i.z-e[2]*s/2,h:i.h,idle:"stand",lookP:t<6?.22:.34*(1-n)+.2*n,lookY:.5*n,bend:.14*n+(t>6&&t<12?.1:0)},{x:i.x,y:i.y,z:i.z+e[2]*s/2,h:i.h+Math.PI,idle:"stand2",lookP:t<6?.18:-.12,lookY:.7*n}]},post:(i,t,e,n)=>{let s=Pt((e-.6)/.7)*(1-Pt((e-5.5)/.6)),r=Pt((e-6.3)/.7)*(1-Pt((e-11.4)/.6)),a=jt(n.h),o=Ve(n.h),l=(c,h,u,f)=>{for(let d of[0,1]){let m=(d?-1:1)*f,x=br(e*6+d*2.2)*.022,p=wf(e*6+d*2.2)*.02;gn(c,d,h.at(21,[-m*f*.088,.115+x,0+p]),Ct([0,1,0],a,f*.8),Ct([0,.25,0],o,m),u,Ct([0,-.9,0],o,m*.7),.015),c.curl(d,.35+.25*br(e*7+d),.2,.3)}};s>.01&&l(i,t,s,1),r>.01&&l(t,i,r,-1),e>12&&lh.hug.post(i,t,e-12,n)},mo:i=>{let t=Pt((i-1)/.5)*(1-Pt((i-5.8)/.5)),e=Pt((i-6.6)/.5)*(1-Pt((i-11.8)/.5)),n=Pt((i-12.6)/.6);return[[Math.max(e,n*.9),.6,0,0],[Math.max(t,n),.7,0,0]]}},five:{dur:1.5,st:(i,t)=>{let e=jt(i.h),n=.95;return[{x:i.x-e[0]*n/2,y:i.y,z:i.z-e[2]*n/2,h:i.h,idle:"stand"},{x:i.x+e[0]*n/2,y:i.y,z:i.z+e[2]*n/2,h:i.h+Math.PI,idle:"stand2"}]},post:(i,t,e,n)=>{let s=jt(n.h),r=Ve(n.h),a=Pt(e/.4)*(1-Pt((e-.9)/.5)),o=.16*(1-Pt((e-.3)/.16))+.05*Pt((e-.55)/.3),l=Ct([n.x,i.j(21)[1]-.02,n.z],r,-.04);for(let[c,h]of[[i,1],[t,-1]]){let u=Ct(Ct(l,s,-h*(.02+o)),[0,-.09,0]);c.hand(1,u,a,[0,-1,0]),c.aim(1,[0,1,0],[s[0]*h,0,s[2]*h],a),c.curl(1,.05,.1,.4)}},mo:()=>[[0,.9,0,0],[0,.9,0,0]]},selfie:{dur:3.2,st:(i,t)=>{let e=Ve(i.h),n=Pt(t/.6);return[{x:i.x-e[0]*.17,y:i.y,z:i.z-e[2]*.17,h:i.h+.12,idle:"stand",lookY:-.12*n,lookP:-.08},{x:i.x+e[0]*.17,y:i.y,z:i.z+e[2]*.17,h:i.h-.15,idle:"stand2",lookY:.1*n,lookP:-.05}]},post:(i,t,e,n)=>{let s=jt(n.h),r=Ve(n.h),a=Pt(e/.7)*(1-Pt((e-2.7)/.5)),o=i.j(21);i.hand(1,Ct(Ct([o[0],o[1]+.1,o[2]],s,.52),r,-.18),a,[0,-1,0]),i.aim(1,[0,1,0],ps(s),a),i.curl(1,.55,.5,.3),gn(i,0,t.at(14,[.05,-.03,-.03]),r,Ct([0,-.7,0],s,.5),a,Ct([0,-.3,0],s,-1));for(let[l,c]of[[21,1]]){let h=t.W.subarray(84,88);t.W.set(rn.qm([],rn.qax(s,.22*a),h),84)}gn(t,1,i.at(11,[-.03,.02,.15]),s,[0,1,0],a*.9,[0,-1,0]),t.hand(0,Ct(Ct(t.j(21),r,.16),Ct([0,-.08,0],s,.12)),a,[0,-1,0]),t.aim(0,[0,1,0],s,a),t.curl(0,.3,.8,.3)},mo:i=>[[0,.9,0,0],[0,.9,i>1.4?0:.5,0]]}};function bf(i,t){t>.16&&(t=.16),t<-.1&&(t=-.1);let e=i.at(4,[0,0,0]),n=i.at(8,[0,0,0]),s=i.at(3,[0,0,0]),r=i.at(7,[0,0,0]);i.shift([0,t,0]);let a=Math.max(0,t)*1;i.foot(0,[s[0],s[1]+a*.75,s[2]],1),i.foot(1,[r[0],r[1]+a*.75,r[2]],1)}function Zm(i,t,e,n=1,s=0){let r=Ve(e),a=jt(e),o=i.j(14),l=t.j(17),c=Tf(o,l),h=i.j(0),u=t.j(0),f=[c[0],(h[1]+u[1])/2-.1,c[2]],d=i.sw||0,m=Ct(f,a,.02+d);Ef(i,0,t,1,m,r,Ct([0,-1,0],a,.35+d),n,Ct([0,-.2,0],a,-1),Ct([0,-.2,0],a,-1))}function $m(i,t,e,n,s=1,r=1){let a=Ve(e),o=jt(e),l=r,c=(m,x,p)=>{m.W.set(rn.qm([],rn.qax(o,p),m.W.subarray(x*4,x*4+4)),x*4)};for(let[m,x]of[[20,.22],[21,.3]])c(t,m,x*s*l);let h=rn.qr(t.W.subarray(80,84),t.p.off[21]);t.J.set([t.J[60]+h[0],t.J[61]+h[1],t.J[62]+h[2]],63),c(i,21,-.16*s*l);let u=l>0?0:1,f=t.at(l>0?14:17,[l*.05,-.05,.02]);gn(i,u,f,a.map(m=>m*l),Ct([0,-1,0],o,.35),s,Ct([0,.5,0],o,-1));let d=Ct(Ct(Tf(i.j(0),t.j(0)),o,.3),[0,.16,0]);Ef(i,1-u,t,u?1:0,d,[0,1,0],Ct(a.map(m=>m*l),o,.6),s*.98,[0,-1,0],[0,-.6,0]),i.curl(u,.3,.2,.2)}function jm(i,t,e,n=1){let s=t.at(10,[.02,.06,.17]);gn(i,0,Ct(s,[0,.02,0]),rn.qr(t.W.subarray(40,44),[0,0,1]),rn.qr(t.W.subarray(40,44),[-.2,.25,.9]),n,[0,1,0]);let r=i.palm(0).c;t.hand(0,Ct(r,[0,.05,0]),n*.9),t.curl(0,.5,.3,.3),i.curl(0,.3,.2,.3)}var wi=Math.sin,Ti=Math.cos,ms=i=>Math.atan2(wi(i),Ti(i)),_o=[-200,-100,0,100,200],Mo=[-160,-60,40,140,220],Km=2.9;var uh=(i,t)=>{let e=i%22;return t==="z"?e<9?2:e<11?1:0:e>=11&&e<20?2:e>=20?1:0},Ei=[[0,1],[1,0],[0,-1],[-1,0]],Af=i=>Math.atan2(Ei[i][0],Ei[i][1]),Rf=(i,t)=>i>=0&&t>=0&&i<5&&t<5,Ki=(i,t)=>[_o[i],Mo[t]],ch=(i,t,e,n)=>{let[s,r]=Ei[e],a=_o[i]-s*n,o=Mo[t]-r*n;return[a-r*Km,o+s*Km]},Cf=(i,t)=>{let e=(o,l)=>o*5+l,n=[i],s={[e(...i)]:null};for(;n.length;){let o=n.shift();if(o[0]===t[0]&&o[1]===t[1])break;for(let[l,c]of Ei){let h=[o[0]+l,o[1]+c];Rf(...h)&&s[e(...h)]===void 0&&(s[e(...h)]=o,n.push(h))}}let r=[],a=t;for(;a;)r.unshift(a),a=s[e(...a)];return r},da=(i,t)=>{let e=[0,0],n=1e9;for(let s=0;s<5;s++)for(let r=0;r<5;r++){let a=Math.abs(_o[s]-i)+Math.abs(Mo[r]-t);a<n&&(n=a,e=[s,r])}return e},hh=class{constructor(t,e){this.W=t,this.info=e,this.cars=[],this.peds=[],this.cops=[],this.R=12345,this.ev=[]}rnd(){return this.R=this.R*16807%2147483647,this.R/2147483647}fill(t,e,n){let s=["sedan","hatch","suv","van","pickup","three","lux","teal","mini","coupe","hatch"];for(let r=0;r<t;r++){let a=s[r%11],o=r%5===4,l=An("t"+r,o?"sedan":a,o?"#f2c21a":Si[[1,6,3,2,0,1,6,5,3,7,1,9][r%12]],0,4,0,0,{npc:1,taxi:o,I:this.info[o?"sedan":a],wh:r%3,who:"n"+r%8});this.cars.push(l),this.place(l,n)}for(let r=0;r<e;r++){let a={id:r,tag:"n"+r%8,tint:[.3+this.rnd()*.7,.3+this.rnd()*.6,.3+this.rnd()*.7,r>7?.85:0],sp:0,x:0,y:4.15,z:0,h:0,want:r===9||r===12||r===14?2.7:1.05+this.rnd()*.5,st:0,t:0};a.mate=r>=e-8?this.peds[r-e+8]:null,a.mate&&(a.mate.pal=a),this.peds.push(a),this.placeP(a,n)}}place(t,e){for(let n=0;n<24;n++){let s=this.rnd()*5|0,r=this.rnd()*5|0,a=this.rnd()*4|0,o=s-Ei[a][0],l=r-Ei[a][1];if(!Rf(o,l))continue;let c=25+this.rnd()*45,[h,u]=ch(s,r,a,c),f=Math.min(...e.map(d=>Math.hypot(d.x-h,d.z-u)));if(!(f<70&&n<20||f>230||this.cars.some(d=>d!==t&&Math.hypot(d.x-h,d.z-u)<14))){Object.assign(t,{x:h,z:u,y:4,h:Af(a),v:7,vx:wi(Af(a))*7,vz:Ti(Af(a))*7,to:[s,r],d:a,nd:-1,cur:null,stuck:0,free:0});return}}}next(t){let[e,n]=t.to,s=[];for(let r=0;r<4;r++)(r+2)%4!==t.d&&Rf(e+Ei[r][0],n+Ei[r][1])&&s.push(r,...r===t.d?[r]:[]);t.nd=s[this.rnd()*s.length|0]}blocked(t,e,n,s){let r=wi(t.h),a=Ti(t.h),o=99,l=(c,h,u,f=u)=>{let d=c-t.x,m=h-t.z,x=d*r+m*a,p=Math.abs(d*a-m*r);x>0&&x<s+u&&p<1.35+f&&(o=Math.min(o,x-u))};for(let c of this.cars)c!==t&&l(c.x,c.z,1.7);for(let c of this.cops)c!==t&&l(c.x,c.z,1.7);for(let c of n)c.t!=="boat"&&Math.abs(c.y-t.y)<3&&l(c.x,c.z,1.7,c.drv?1.3:.6);for(let c of e)c.mode==="foot"&&l(c.x,c.z,.6);for(let c of this.peds)c.st!==9&&l(c.x,c.z,.4);return o}stepCarN(t,e,n,s,r){if(t.crash>0){t.crash-=e;let x=Math.exp(-e*3);t.vx*=x,t.vz*=x,t.x+=t.vx*e,t.z+=t.vz*e,t.v=0;return}let[a,o]=t.to;t.nd<0&&this.next(t);let l,c,h=9.2,[u,f]=Ei[t.d];if(!t.cur){let[x,p]=ch(a,o,t.d,9),g=(x-t.x)*u+(p-t.z)*f,_=5;l=u?t.x+u*_:x,c=f?t.z+f*_:p;let y=uh(n,f?"z":"x"),M=(a===0||a===4||o===0||o===4)&&0;if(y<2&&g<24&&g>-1&&!M){let T=Math.max(0,g-.5);(y===0||g>6)&&(h=Math.min(h,Math.sqrt(2*3.2*T)))}if(g<.6&&(y===2||g<-.6)){let[T,S]=ch(a,o,t.d,9),v=t.nd,[b,P]=ch(a,o,v,-9);t.cur={a:[t.x,t.z],b:[b,P],c:v===t.d?[(T+b)/2,(S+P)/2]:f?[T,P]:[b,S],t:0,l:Math.hypot(b-T,P-S)*1.08}}}if(t.cur){let x=t.cur;h=t.nd===t.d?9.2:5.2,x.t+=Math.max(.5,t.v)*e/x.l;let p=Math.min(1,x.t+.32),g=1-p;l=g*g*x.a[0]+2*g*p*x.c[0]+p*p*x.b[0],c=g*g*x.a[1]+2*g*p*x.c[1]+p*p*x.b[1],x.t>=.9&&(t.d=t.nd,t.to=[a+Ei[t.d][0],o+Ei[t.d][1]],t.cur=null,t.nd=-1)}let d=this.blocked(t,s,r,5+t.v*1.3);d<90&&(h=Math.min(h,Math.max(0,(d-3.6)*1.1))),t.brk=h<t.v-.5?1:0,t.v+=tt(h-t.v,-9*e,3.4*e),t.v<.3&&h<.3?t.stuck+=e:t.stuck=0,d<5&&t.stuck>2.5&&t.stuck<2.5+e*1.5&&this.ev.push(["horn",t.x,t.z]);let m=ms(Math.atan2(l-t.x,c-t.z)-t.h);t.st=tt(m,-.6,.6),t.h=ms(t.h+tt(m,-1.6*e,1.6*e)*Math.min(1,t.v*.5)),t.vx=wi(t.h)*t.v,t.vz=Ti(t.h)*t.v,t.x+=t.vx*e,t.z+=t.vz*e,t.w+=t.v*e/t.I.wr,t.y=4}placeP(t,e){if(t.mate){let s=t.mate;t.x=s.x+Ti(s.h)*.66,t.z=s.z-wi(s.h)*.66,t.y=s.y,t.h=s.h,t.st=0,t.box=s.box,t.u=s.u,t.dir=s.dir;return}let n=e[this.rnd()*e.length|0];for(let s=0;s<20;s++){let r=tt(Math.floor((n.x+200)/100)+(this.rnd()*3|0)-1,0,3),a=this.rnd()*5|0,o=a===4,l=_o[r]+8.1,c=_o[r+1]-8.1,h=o?229:Mo[a]+8.1,u=o?231.6:Mo[a+1]-8.1;t.box=[l,h,c,u],t.dir=this.rnd()<.5?1:-1,t.u=this.rnd()*4,this.pt(t),t.x=t.tx,t.z=t.tz;let f=Math.min(...e.map(d=>Math.hypot(d.x-t.x,d.z-t.z)));if(f>20&&f<95||s===19){t.st=0,t.y=4.15,t.off=(this.rnd()-.5)*1.2;return}}}pt(t){let[e,n,s,r]=t.box,a=(t.u%4+4)%4,o=a|0,l=a-o;[t.tx,t.tz]=o===0?[e+(s-e)*l,n]:o===1?[s,n+(r-n)*l]:o===2?[s-(s-e)*l,r]:[e,r-(r-n)*l]}stepPed(t,e,n,s,r){if(t.t+=e,t.st===9){t.v3=t.v3||[0,0];let o=Math.exp(-e*3);t.x+=t.v3[0]*e,t.z+=t.v3[1]*e,t.v3[0]*=o,t.v3[1]*=o,t.sp=0,t.t>4.2&&(t.st=1,t.t=0);return}let a=0;for(let o of s){let l=Math.hypot(o.vx,o.vz);if(l<3||Math.abs(o.y-t.y)>2.5)continue;let c=t.x-o.x,h=t.z-o.z,u=Math.hypot(c,h);if(u<1.9){t.st=9,t.t=0,t.v3=[o.vx*.7,o.vz*.7],t.h=Math.atan2(-o.vx,-o.vz),this.ev.push(["hit",t.x,t.z,o.id,o.drv,l]);return}let f=(c*o.vx+h*o.vz)/l;if(f>0&&f<9&&u<10&&Math.abs(c*o.vz-h*o.vx)/l<2.4){a=1;let d=Math.sign(c*o.vz-h*o.vx)||1;t.h=Math.atan2(o.vz*d,-o.vx*d),t.st=2,t.t=0}}if(t.st===2)t.sp+=(4.4-t.sp)*Math.min(1,e*6),t.t>1.1&&(t.st=0);else if(t.st===1)t.sp*=Math.exp(-e*6),t.t>2.4&&(t.st=0);else if(t.mate&&t.mate.st===0){let o=t.mate,l=o.x+Ti(o.h)*.66,c=o.z-wi(o.h)*.66,h=l-t.x,u=c-t.z,f=Math.hypot(h,u),d=h*wi(o.h)+u*Ti(o.h);f>30&&(t.x=l,t.z=c);let m=f>1.3?Math.atan2(h,u):o.h;if(t.h=ms(t.h+tt(ms(m-t.h),-4*e,4*e)),t.sp+=(tt(o.sp+(f>1.3?f*.5:d*1.4),0,2.4)-t.sp)*Math.min(1,e*4),f<1.3){let x=h*Ti(o.h)-u*wi(o.h);t.x+=Ti(o.h)*x*e*1.5,t.z-=wi(o.h)*x*e*1.5}}else{let o=null;for(let d of n)d.mode==="foot"&&Math.hypot(d.x-t.x,d.z-t.z)<1.15&&(o=d);let l=(t.box[2]-t.box[0]+t.box[3]-t.box[1])/2;t.u+=t.dir*t.want*e/l*(Math.hypot(t.tx-t.x,t.tz-t.z)<3?1:0),this.pt(t);let c=t.tx-t.x+(t.off||0)*.5,h=t.tz-t.z+(t.off||0)*.5,u=Math.atan2(c,h);o&&(u+=1),t.h=ms(t.h+tt(ms(u-t.h),-4*e,4*e));let f=Math.hypot(c,h);t.sp+=((f<.3?0:t.want)-t.sp)*Math.min(1,e*4)}if(t.x+=wi(t.h)*t.sp*e,t.z+=Ti(t.h)*t.sp*e,t.st!==0||t.t%.5<e){let o={x:t.x,z:t.z};this.W.push(o,.3,t.y,1.7,.5)&&(t.x=o.x,t.z=o.z)}t.y=this.W.floor(t.x,t.z,t.y+.3,.5)}stepCop(t,e,n,s,r){let a=t.I,o=s.x-t.x,l=s.z-t.z,c=Math.hypot(o,l),h=s.x,u=s.z;if(t.pt=(t.pt||0)-e,c>45||!this.clear(t,s)){if((t.pt<=0||!t.path)&&(t.path=Cf(da(t.x,t.z),da(s.x,s.z)),t.pt=1.6,t.path.length>1)){let[p,g]=[Ki(...t.path[0]),Ki(...t.path[1])];(g[0]-p[0])*(t.x-p[0])+(g[1]-p[1])*(t.z-p[1])>0&&t.path.shift()}let x=t.path[0]&&Ki(...t.path[0]);x&&(Math.hypot(x[0]-t.x,x[1]-t.z)<11&&t.path.shift(),h=x[0],u=x[1])}let f=ms(Math.atan2(h-t.x,u-t.z)-t.h),d=1,m=c<9?Math.max(0,(c-5.5)*1.6):Math.abs(f)>.5?7:18.5;t.v>m&&(d=t.v>m+3?-1:0),t.rv=t.rv||0,t.rv>0?(t.rv-=e,Bs(t,a,{t:-1,s:-Math.sign(f),b:0},e,this.W,r)):(Bs(t,a,{t:d,s:tt(f*1.7,-1,1),b:0},e,this.W,r),Math.abs(t.v)<.7&&c>9?(t.sk=(t.sk||0)+e,t.sk>1.1&&(t.sk=0,t.rv=1.1)):t.sk=0)}clear(t,e){return this.W.ray(t.x,t.y+1.3,t.z,e.x,e.y+1.2,e.z,.1)>=.97}step(t,e,n,s,r){this.ev.length=0;for(let a of this.cars){this.stepCarN(a,t,e,n,s),(Math.min(...n.map(l=>Math.hypot(l.x-a.x,l.z-a.z)))>260||a.stuck>25)&&this.place(a,n);for(let l of s){if(Math.abs(l.y-a.y)>2||l.t==="boat")continue;let c=a.x-l.x,h=a.z-l.z,u=Math.hypot(c,h);if(u<3.1&&!(a.crash>0)&&(l.drv||Math.abs(c*Ti(a.h)-h*wi(a.h))<1.8)){let f=(l.vx-a.vx)*c/u+(l.vz-a.vz)*h/u;f>2.5&&(a.crash=3.5,a.vx=l.vx*.6,a.vz=l.vz*.6,this.ev.push(["bump",a.x,a.z,l.id,l.drv,f]))}}}for(let a of this.peds)this.stepPed(a,t,n,s,e),Math.min(...n.map(l=>Math.hypot(l.x-a.x,l.z-a.z)))>115&&this.placeP(a,n);if(r)for(let a of this.cops)this.stepCop(a,t,e,r,s.concat(this.cops,this.cars))}addCop(t){let e=this.cops.length;for(let n=0;n<40;n++){let s=this.rnd()*5|0,r=this.rnd()*5|0,[a,o]=Ki(s,r),l=Math.hypot(a-t.x,o-t.z);if(!(l<60&&n<30||l>170&&n<36)){this.cops.push(An("p"+e,"sedan","#e8ebf0",a+3,4,o+3,Math.atan2(t.x-a,t.z-o),{npc:1,cop:1,I:this.info.sedan,wh:0,siren:1,who:"n4"}));return}}}pack(){let t=n=>Math.round(n*20),e=[this.cars.length,this.peds.length,this.cops.length];for(let n of[...this.cars,...this.cops])e.push(t(n.x),t(n.z),Math.round(n.h*1e3),Math.round(n.v*10),n.brk?1:0,Math.round(n.st*100),t(n.y));for(let n of this.peds)e.push(t(n.x),t(n.z),Math.round(n.h*1e3),Math.round(n.sp*100),n.st,t(n.y));return e}apply(t,e){let n=3,[s,r,a]=t;for(;this.cops.length<a;)this.cops.push(An("p"+this.cops.length,"sedan","#e8ebf0",0,4,0,0,{npc:1,cop:1,I:this.info.sedan,wh:0,siren:1,who:"n4"}));this.cops.length=a;let o=[...this.cars.slice(0,s),...this.cops],l=(c,h)=>{let u=c.sn||(c.sn=[]);u.length&&Math.hypot(h[0]-u[u.length-1][0],h[1]-u[u.length-1][1])>14&&(u.length=0),h.push(e),u.push(h),u.length>3&&u.shift()};for(let c of o)l(c,[t[n]/20,t[n+1]/20,t[n+2]/1e3]),c.v=t[n+3]/10,c.brk=t[n+4],c.st=t[n+5]/100,c.y=t[n+6]/20,n+=7;for(let c=0;c<r;c++,n+=6){let h=this.peds[c];h&&(l(h,[t[n]/20,t[n+1]/20,t[n+2]/1e3]),h.sp=t[n+3]/100,t[n+4]!==h.st&&(h.st=t[n+4],h.t=0),h.y=t[n+5]/20)}this.iv=this.iv?this.iv*.9+(e-this.la)*.1:.15,this.la=e}interp(t,e){let n=s=>{let r=s.sn;if(!r||!r.length)return;let a=t-Math.max(.13,this.iv*1.4),o=r[0],l=r[r.length-1];for(let f=0;f<r.length-1;f++)if(r[f+1][3]>=a){o=r[f],l=r[f+1];break}else o=r[f+1];let c=l[3]>o[3]?tt((a-o[3])/(l[3]-o[3]),0,1.3):0,h=o[0]+(l[0]-o[0])*c,u=o[1]+(l[1]-o[1])*c;s.vx=(l[0]-o[0])/Math.max(.05,l[3]-o[3]),s.vz=(l[1]-o[1])/Math.max(.05,l[3]-o[3]),s.x=h,s.z=u,s.h=ms(o[2]+ms(l[2]-o[2])*c)};for(let s of this.cars)n(s),s.w+=s.v*e/s.I.wr;for(let s of this.cops)n(s),s.w+=s.v*e/s.I.wr;for(let s of this.peds)n(s),s.t+=e}};var re=i=>Math.atan2(Math.sin(i),Math.cos(i)),st=Math.hypot,an=Math.sin,on=Math.cos,Se={h:"حمود",l:"لولو"},gM=120,xM={h:[.032,.02,.013],l:[.075,.034,.017]};var Pf=()=>new ee,eT=Pf(),nT=Pf(),vM=new je,yM=new Qn,_M=Dt(),MM=Dt(1,1,1),Cn=(i,t,e,n,s=0,r=0,a=Pf())=>a.compose(_M.set(i,t,e),vM.setFromEuler(yM.set(-s,n,-r,"YXZ")),MM),Qm=i=>({k:i,tag:i+"1",x:0,y:5,z:0,h:0,vx:0,vy:0,vz:0,sp:0,mode:"foot",act:null,at:0,up:null,ut:0,veh:null,si:0,wet:0,dip:0,air:0,item:null,lk:0,lkp:0,f:80,w:80,e:90,swp:0,seat:null,wt:0}),fh=class{constructor(t){Object.assign(this,t),this.P={h:Qm("h"),l:Qm("l")},this.A={};for(let e of"hl")this.A[e]={an:null,tag:null,hair:xM[e],pr:[1,0,0,0],mo:[0,0,0,0],bl:2,p:this.P[e]};this.me="h",this.solo=!0,this.host=!0,this.veh=[],this.off=0,this.t=0,this.pose=null,this.hold=null,this.fx=[],this.T0=Date.now(),this.lift={y0:this.W.W.lift[1],y1:this.W.W.lift[3],y:this.W.W.lift[1],t0:0,dir:0},this.pts=this.W.W.pts,this.wanted=null,this.pk=[],this.dyn=[],this.itemT={},this.camYaw=0,this.town=new hh(this.W,this.models.info),this.sel={},this.act={}}now(){return(Date.now()+this.off)/1e3}hour(){return((this.S.off||0)+this.now()/gM)%24}get p(){return this.P[this.me]}get q(){return this.P[this.me==="h"?"l":"h"]}spawn(){let t=this.W.W,e=this.veh;e.length=0;let n=(r,a,o,l,c,h,u,f)=>{let d=An(r,a,o,l,c,h,u,{I:this.models.info[a],wh:(r.charCodeAt(1)||0)%3,...f});return e.push(d),d},s=["three","hatch","suv","pickup","sedan","lux","coupe","sport"];t.park.forEach((r,a)=>{if(a%3!==1)return;let o=a*7%8;n("k"+a,s[o],Si[[1,6,3,2,1,0,6,5,3,1,9,4][(a*7>>1)%12]],r[0],r[1],r[2],r[3],{own:"x"})});for(let r of Fm(this.W,this.models.info,e))e.push(r);t.planes.forEach((r,a)=>n("a"+a,"plane",["#e8e8ec","#e86a90","#2a7ab0"][a],r[0],r[1],r[2],r[3])),t.moor.slice(0,4).forEach((r,a)=>n("b"+a,"boat",["#f2f2f0","#1c2f4a","#b01820","#f0a010"][a],r[0],0,r[2],r[3])),this.owned()}owned(){let t=this.W.W.home;(this.S.cars||[]).forEach((e,n)=>{let s="o"+e.id;if(this.veh.some(o=>o.id===s))return;let r=t[n]||[t[1][0]+(n-1)*3.4,t[1][1],t[1][2],t[1][3]],a=An(s,e.t,e.c,e.x||r[0],e.y||r[1],e.z||r[2],e.h!==void 0?e.h:r[3],{I:this.models.info[e.t],own:"us",wh:e.id%3});this.veh.push(a)})}getV(t){return this.veh.find(e=>e.id===t)}wear(t){let e=this.S.wear[t.k];t.tag!==e&&(t.tag=e)}busy(t,e,n,s,r){t.mode="busy",t.act=e,t.at=0,t.bd=n,t.item=s||null,t.cb=r,t.sp=t.vx=t.vz=0}sit(t,e,n){t.mode="sit",t.seat={x:e.p[0],y:e.p[1],z:e.p[2],h:e.h,t:e.t,pair:e.pair,tb:e.tb},t.h=e.h,t.act=n||"chair",t.sp=0,t.at=0,t.x=e.p[0],t.z=e.p[2],t.y=e.p[1]}stand(t){if(t.mode==="sit"||t.mode==="bed"){let e=t.seat||t,n=jt(t.h);t.mode==="bed"?(t.x=293.4,t.z=168.6+(t.k==="l"?.6:-.3),t.y=7.5,t.h=1.57):(t.x+=n[0]*.55,t.z+=n[2]*.55)}t.mode="foot",t.act=null,t.seat=null,t.vy=0,t.up=null,t.item=null}speedK(t){return t.f<8||t.w<8||t.e<5?.72:1}stepFoot(t,e,n){let s=Math.min(1,st(e.x,e.z)),r=Qc(this.W,t.x,t.z),a=this.W.ground(t.x,t.z),o=r-this.W.floor(t.x,t.z,Math.min(t.y,r),.5,this.dyn),l=!t.fly&&this.W.roof(t.x,t.y,t.z,4.2),c=s<.12?0:(e.r?l?3.1:6.5:(l?.6:.7)+s*(l?.9:1.15))*this.speedK(t)*(e.bst||1);if(o>.35&&t.y<r-.3&&(c*=.62),s>.12){let y=Math.atan2(e.x,e.z),M=re(y-t.h);t.h=re(t.h+tt(M*(1-Math.exp(-n*8)),-6*n,6*n)),Math.abs(M)>1.2&&(c*=.45)}let h=1-Math.exp(-n*(t.fly?1.2:7));t.sp+=(c-t.sp)*h;let u=an(t.h)*t.sp,f=on(t.h)*t.sp;t.vx+=(u-t.vx)*h,t.vz+=(f-t.vz)*h;let d={x:t.x+t.vx*n,z:t.z+t.vz*n},m=t.fly?.25:.5,x=this.W.push(d,.27,t.y,1.7,m,this.dyn);this.pushV(t,d);let p=(d.x-t.x)/Math.max(n,.001),g=(d.z-t.z)/Math.max(n,.001);t.x=d.x,t.z=d.z,x&&(t.sp=Math.min(t.sp,Math.max(0,st(p,g))+.4));let _=this.W.floor(t.x,t.z,t.y,m,this.dyn);if(t.fly){if(t.vy-=11.5*n,t.y+=t.vy*n,t.vy<=0&&t.y<=_){t.y=_;let y=-t.vy;t.fly=!1,t.vy=0,y>15?this.hurt(t):y>7.5&&this.busy(t,"getup",1.6),this.snd("step",.5,t)}}else t.y-_>.55?(t.fly=!0,t.vy=0,t.jt=9):t.y+=(_-t.y)*(1-Math.exp(-n*18));r-_>1.2&&t.y<r-1.12&&(t.mode="swim",t.fly=!1,t.dip=Math.max(0,r-t.y-1.1),t.wl=r,t.act=null,this.splash(t.x,r,t.z,Math.abs(t.vy)>3?2:1),t.vy=0),t.wet=Math.max(0,t.wet-n/60),o>.15&&t.y<r-.1&&(t.wet=Math.max(t.wet,.5),t.sp>1&&Math.random()<n*5&&this.splash(t.x,r,t.z,.35)),t.stp=(t.stp||0)+t.sp*n,t.stp>(t.sp>5?1.7:t.sp>2.5?1.25:.72)&&!t.fly&&(t.stp=0,this.snd("step",t.sp>2.5?.28:.16,t))}pushV(t,e){let n=(s,r)=>{let a=e.x-s,o=e.z-r,l=a*a+o*o;if(l<.2&&l>1e-6){let c=Math.sqrt(l);e.x=s+a/c*.447,e.z=r+o/c*.447}};for(let s of this.town.peds)s.st!==9&&Math.abs(s.y-t.y)<1.5&&n(s.x,s.z);if(ks(this.hour()))for(let s of this.folk)s.k!=="sit"&&n(s.x,s.z);if(this.soc)for(let s of this.soc.cast)Math.abs(s.y-t.y)<1.5&&n(s.x,s.z);for(let s of[...this.veh,...this.town.cars,...this.town.cops]){let r=e.x-s.x,a=e.z-s.z;if(r*r+a*a>30||Math.abs(s.y-t.y)>1.8)continue;let o=s.I,l=an(s.h),c=on(s.h),h=r*c-a*l,u=r*l+a*c,f=(s.t==="plane"?1.1:o.W)/2+.24,d=o.L/2+.2;if(Math.abs(h)<f&&Math.abs(u)<d){let m=f-Math.abs(h),x=d-Math.abs(u);if(m<x){let p=m*Math.sign(h||1);e.x+=p*c,e.z-=p*l}else{let p=x*Math.sign(u||1);e.x+=p*l,e.z+=p*c}}}}jump(t){t.mode==="foot"&&!t.fly&&(t.vy=4.6,t.fly=!0,t.jt=0,this.snd("step",.3,t))}hurt(t){this.busy(t,"getup",2.2),this.toast(t.k===this.me?"وقعة قوية! أخذوك عالإسعاف ورجعت، دفعت 60":"الإسعاف أخذ "+Se[t.k]),t.k===this.me&&this.op("money",-60),t.e=Math.min(t.e,40)}stepSwim(t,e,n){let s=Math.min(1,st(e.x,e.z)),r=this.now(),a=Qc(this.W,t.x,t.z),o=this.W.ground(t.x,t.z),l=s<.12?0:e.r?2.5:1.55;s>.12&&(t.h=re(t.h+tt(re(Math.atan2(e.x,e.z)-t.h),-3.4*n,3.4*n))),t.sp+=(l-t.sp)*(1-Math.exp(-n*3));let c={x:t.x+an(t.h)*t.sp*n,z:t.z+on(t.h)*t.sp*n};this.W.push(c,.32,a-.6-t.dip,1,.3,this.dyn),Math.max(Math.abs(c.x),Math.abs(c.z))<505&&(t.x=c.x,t.z=c.z),t.vx=an(t.h)*t.sp,t.vz=on(t.h)*t.sp;let h=Math.max(0,a-o-.55);e.d?t.dip=Math.min(h,t.dip+1.5*n):t.dip=Math.max(0,t.dip-1.15*n),t.dip=Math.min(t.dip,h),t.air=t.dip>.45?t.air+n:Math.max(0,t.air-n*4),t.air>24&&(t.dip=Math.max(0,t.dip-4*n),t.nd=1),t.wl=a,t.wet=1;let u=a===0?xo(t.x,t.z,at.uTime.value)*tt(-o/2,0,1):0;t.y=a+u-t.dip,t.sp>.5&&t.dip<.3&&Math.random()<n*7&&this.splash(t.x+an(t.h)*.6+(Math.random()-.5)*.8,a+u,t.z+on(t.h)*.6+(Math.random()-.5)*.8,.3),t.dip>.5&&Math.random()<n*5&&this.fx.push({t:"b",x:t.x+an(t.h)*.7,y:t.y,z:t.z+on(t.h)*.7,vx:0,vy:.9,vz:0,l:1.2,s:.035});let f=this.W.floor(t.x,t.z,a+.1,.5,this.dyn);a-f<1.05&&(t.mode="foot",t.y=f,t.vy=0,t.dip=0)}splash(t,e,n,s){let r=Math.round(5+s*12);for(let a=0;a<r;a++){let o=Math.random()*6.28,l=Math.random()*s;this.fx.push({t:"w",x:t+on(o)*.2,y:e,z:n+an(o)*.2,vx:on(o)*l*1.3,vy:1+Math.random()*2.4*s,vz:an(o)*l*1.3,l:.7,s:.03+.05*s*Math.random()})}s>.5&&this.snd("splash",Math.min(1,s*.4),{x:t,y:e,z:n}),this.fx.length>260&&this.fx.splice(0,this.fx.length-260)}stepAir(t,e,n){let s=jt(t.h);if(t.mode==="dive"){t.h=re(t.h-e.ls*n*1.4);let l=9+tt(e.lu,-1,1)*9;t.vy=Math.max(t.vy-9.8*n,-34-tt(e.lu,0,1)*9),t.sp+=(l-t.sp)*(1-Math.exp(-n*1.4))}else{t.tw=(t.tw||0)+(e.ls*-1-(t.tw||0))*(1-Math.exp(-n*2.4)),t.h=re(t.h+t.tw*n*.95);let l=e.lu<-.5?1:0;t.vy+=((l?-2.1:-4.3-tt(e.lu,0,1)*2.4-Math.abs(t.tw)*1.2)-t.vy)*(1-Math.exp(-n*2.2)),t.sp+=((l?4:7.6+tt(e.lu,0,1)*4)-t.sp)*(1-Math.exp(-n*1.6)),t.op=Math.min(1,(t.op||0)+n*1.6)}t.vx=s[0]*t.sp,t.vz=s[2]*t.sp;let r={x:t.x+t.vx*n,z:t.z+t.vz*n};this.W.push(r,.5,t.y,1.8,.2,this.dyn)&&(t.sp*=.4),t.x=r.x,t.z=r.z,t.y+=t.vy*n;let a=this.W.floor(t.x,t.z,t.y+1,.8,this.dyn),o=Qc(this.W,t.x,t.z);if(a<o-1.2&&t.y<o-.5){t.mode="swim",t.dip=t.mode==="dive"?2:.6,t.wl=o,this.splash(t.x,o,t.z,2.4),t.act=null,t.vy=0,t.sp=1,this.land(t,"water");return}if(t.y<=a){t.y=a;let l=-t.vy,c=t.mode;t.mode="foot",t.vy=0,t.fly=!1,t.act=null,c==="dive"?this.hurt(t):(t.sp=2,l>5.6&&this.busy(t,"getup",1.7),this.land(t,"ground"))}}land(t,e){t.k===this.me&&(this.emit("land",{x:t.x,z:t.z,w:e}),t.k===this.me&&this.snd("chute",.4,t))}enter(t,e,n){e.used=1,e.pk=0,t.mode="car",t.veh=e.id,t.si=n,t.act=null,t.sp=0,t.fly=!1,n===0?(e.drv=t.k,e.free=0):e.pas[n]=t.k,this.snd("door",.5,e)}exit(t){let e=this.getV(t.veh);if(!e){t.mode="foot",t.veh=null;return}t.si===0?(e.drv=null,e.thr=0,e.free=1):e.pas[t.si]=null;let n=this.models.info[e.t].seats[t.si]||[.4,0,0],s=Math.sign(n[0])||1;if(t.veh=null,e.t==="plane"&&!e.gnd&&e.y-this.W.floor(e.x,e.z,e.y,1)>12){let a=Yi(e,[s*2.2,.2,-.5]);Object.assign(t,{x:a[0],y:a[1]-.5,z:a[2],h:e.h,vy:-2,sp:e.v*.5,mode:"dive",act:null,op:0}),this.emit("jump",{});return}if(e.t==="boat"){let a=null;for(let l of[1.6,2.4,3.2])for(let c=0;c<12;c++){let h=e.x+an(c/12*6.283)*l,u=e.z+on(c/12*6.283)*l,f=this.W.floor(h,u,2.2,.2);f>.5&&!a&&(a=[h,f,u])}if(a){Object.assign(t,{x:a[0],y:a[1],z:a[2],mode:"foot",vy:0});return}let o=Yi(e,[s*1.9,0,0]);Object.assign(t,{x:o[0],y:0,z:o[2],mode:"swim",dip:0,wl:0}),this.splash(o[0],0,o[2],1.6);return}let r=e.t==="plane"?1.5:this.models.info[e.t].W/2+.5;for(let[a,o]of[[s*r,n[2]],[-s*r,n[2]],[0,-this.models.info[e.t].L/2-.7],[s*(r+1),n[2]]]){let l=Yi(e,[a,.2,o]),c={x:l[0],z:l[2]},h=this.W.floor(l[0],l[2],e.y+.4,.5,this.dyn);if(!this.W.push(c,.28,e.y+.1,1.6,.5)&&Math.abs(h-e.y)<1.2){Object.assign(t,{x:l[0],y:h,z:l[2]});break}Object.assign(t,{x:c.x,y:e.y+.1,z:c.z})}t.mode="foot",t.h=e.h,t.vy=0,t.sp=0,this.snd("door",.5,e)}drive(t,e,n){let s=this.getV(t.veh);if(!s)return;let r=this.veh.concat(this.town.cars,this.town.cops);if(s.bump=null,s.t==="plane")Im(s,s.I,{t:e.t,s:e.s,u:e.u,th:e.th},n,this.W,this.dyn),s.imp>9&&this.crash(t,s);else if(s.t==="boat"){if(Lm(s,{t:e.t,s:e.s},n,this.W,at.uTime.value),Math.abs(s.v)>4&&Math.random()<n*24){let a=Yi(s,[(Math.random()-.5)*1.8,0,-2.6]);this.fx.push({t:"w",x:a[0],y:.05,z:a[2],vx:(Math.random()-.5)*2,vy:1.4+Math.random()*1.6,vz:(Math.random()-.5)*2,l:.7,s:.09})}}else{if(Bs(s,s.I,e,n,this.W,r,this.dyn),this.W.ground(s.x,s.z)<-.55&&s.y<.1){this.toast("السيارة غرقت! الونش سحبها، 80"),this.op("money",-80);let a=Ki(...da(s.x,s.z));Object.assign(s,{x:a[0]+3,z:a[1]+14,y:4.1,vx:0,vz:0,v:0,p:0,r:0})}s.imp>2.2&&(this.snd("crash",tt(s.imp/16,.15,1),s),this.shake=Math.max(this.shake||0,tt(s.imp/14,.1,.8)),s.bump&&s.bump.cop&&s.imp>3&&this.crime(1,"خبطت سيارة شرطة")),s.skid>.3&&this.snd("skid",s.skid*.5,s,1),!s.fuel&&!s.nf&&(s.nf=1,this.toast("خلص البنزين. اطلب تعبئة من التلفون أو كمّل مشي")),s.fuel&&(s.nf=0)}s.imp>1&&(s.imp=0)}crash(t,e){if(e.dead)return;e.dead=1,this.snd("crash",1,e),this.shake=1;for(let r=0;r<40;r++)this.fx.push({t:"s",x:e.x,y:e.y+1,z:e.z,vx:(Math.random()-.5)*8,vy:Math.random()*5,vz:(Math.random()-.5)*8,l:1.8,s:.8});let n=+e.id[1],s=this.W.W.planes[n];this.fade(()=>{for(let r of"hl"){let a=this.P[r];a.veh===e.id&&(r===this.me||this.bot(r))&&(this.out(a),Object.assign(a,{x:-14+(r==="l"?1:0),y:5.05,z:-277,h:0,mode:"foot",veh:null,vy:0}),this.busy(a,"getup",1.8))}Object.assign(e,{x:s[0],y:s[1],z:s[2],h:s[3],v:0,vx:0,vz:0,p:0,r:0,thr:0,dead:0,drv:null,pas:[null,null,null,null],gnd:!0}),this.sendV(e)}),this.toast("تحطمت الطيارة، الحمد لله عالسلامة. دفعت 150"),this.op("money",-150)}out(t){let e=t.veh&&this.getV(t.veh);if(e){e.drv===t.k&&(e.drv=null);for(let n=0;n<4;n++)e.pas[n]===t.k&&(e.pas[n]=null)}t.veh=null}tp(t,e,n,s,r=0){this.out(t),Object.assign(t,{x:e,y:n===null?this.W.floor(e,s,200,1):n,z:s,h:r,mode:"foot",act:null,seat:null,vy:0,sp:0,fly:!1,up:null,item:null})}bot(t){return this.solo&&t!==this.me}companion(t){let e=this.q,n=this.p,s=this.now();if(e.f=n.f,e.w=n.w,e.e=n.e,this.pose||e.mode==="pose"||e.mode==="busy"||e.mode==="cell")return;let r={x:0,z:0,r:0,d:0,ls:0,lu:0},a=st(n.x-e.x,n.z-e.z);if(n.mode==="cell")return e.mode!=="foot"&&this.stand(e),this.stepFoot(e,r,t);if(n.mode==="car"){let h=this.getV(n.veh);if(!h||e.mode==="car"&&e.veh===h.id)return;e.mode==="car"&&this.exit(e),(e.mode==="sit"||e.mode==="bed")&&this.stand(e);let u=h.I.seats.findIndex((d,m)=>m>0&&!h.pas[m]);if(u<0)return;let f=st(h.x-e.x,h.z-e.z);if(f<3.4&&Math.abs(h.y-e.y)<3){this.enter(e,h,u);return}if(f>26&&Math.abs(h.v)<60||(e.wt+=t)>5){e.wt=0,this.enter(e,h,u);return}return this.go(e,h.x,h.z,1,t)}if(e.wt=0,e.mode==="car"){let h=this.getV(e.veh);if((n.mode==="dive"||n.mode==="chute")&&h&&h.t==="plane"){this.exit(e);return}this.exit(e);return}if(n.mode==="dive"||n.mode==="chute"){if(e.mode!=="dive"&&e.mode!=="chute"){if(n.y-this.W.floor(n.x,n.z,n.y,1)<14)return;Object.assign(e,{x:n.x-an(n.h)*5+on(n.h)*3,y:n.y+3,z:n.z-on(n.h)*5-an(n.h)*3,h:n.h,mode:n.mode,sp:n.sp,vy:n.vy,op:0,act:null});return}n.mode==="chute"&&e.mode==="dive"&&(e.mode="chute",e.op=0);let h=n.x+on(n.h)*4.5-an(n.h)*2,u=n.z-an(n.h)*4.5-on(n.h)*2,f=re(Math.atan2(h-e.x,u-e.z)-e.h);return e.y+=tt(n.y+1.5-e.y,-3,3)*t,this.stepAir(e,{ls:st(h-e.x,u-e.z)>3?-tt(f*1.4,-1,1):-tt(re(n.h-e.h)*1.2,-1,1),lu:tt(st(h-e.x,u-e.z)*.08-.1,0,1)},t)}if(e.mode==="dive"||e.mode==="chute"){if(a>60){this.tp(e,n.x+1,n.y,n.z);return}let h=re(Math.atan2(n.x-e.x,n.z-e.z)-e.h);return this.stepAir(e,{ls:-tt(h,-1,1),lu:0},t)}if(n.mode==="sit"){if(e.mode==="sit")return;let h=this.beside(n.seat);if(h&&a<9){if(st(h.p[0]-e.x,h.p[2]-e.z)<1.5||(e.wt2=(e.wt2||0)+t)>4){e.wt2=0,this.sit(e,h);return}return this.go(e,h.p[0],h.p[2],0,t,.4)}}else e.mode==="sit"&&this.stand(e);if(n.mode==="bed"){e.mode!=="bed"&&this.bed(e);return}if(e.mode==="bed"&&this.stand(e),n.mode==="wheel"){e.mode!=="wheel"&&(e.mode="wheel",e.cab=n.cab,e.act="chair");return}if(e.mode==="wheel"&&(this.stand(e),e.mode="foot",this.tp(e,n.x+.8,n.y,n.z+.3)),a>55||Math.abs(n.y-e.y)>7&&!n.fly&&n.mode==="foot"){if((e.wt3=(e.wt3||0)+t)>(a>55?0:1.5)){e.wt3=0;let h=jt(n.h),u={x:n.x-h[0]*1.6,z:n.z-h[2]*1.6};this.W.push(u,.3,n.y,1.7,.5,this.dyn),this.tp(e,u.x,this.W.floor(u.x,u.z,n.y,.6,this.dyn),u.z,n.h);return}}else e.wt3=0;if(this.hold){e.mode==="foot"?this.slave(e,n,t):e.mode==="swim"&&this.go(e,n.x,n.z,0,t);return}let o=e.k==="l"?1:-1,l=n.x+on(n.h)*1*o-an(n.h)*.5,c=n.z-an(n.h)*1*o-on(n.h)*.5;if(this.go(e,l,c,a>5.5?1:0,t,a<2.6&&n.sp<.5?1.6:.35,n),e.mode==="foot"&&e.sp<.3&&n.sp<.3){let h=Math.atan2(n.x-e.x,n.z-e.z);s%14<9&&(e.h=re(e.h+tt(re(h-e.h),-2.4*t,2.4*t)))}}go(t,e,n,s,r,a=1,o){let l=e-t.x,c=n-t.z,h=st(l,c),u=h<a?0:o&&o.sp>.4&&!s?tt((o.sp-.7)/1.15,.15,1)+(h>1.6?.3:0):h>3?1:.5,f={x:h>.01?l/h*u:0,z:h>.01?c/h*u:0,r:s&&h>6||o&&o.sp>3,d:o&&o.dip>.6?1:0,bst:o&&o.sp>3?1+tt((h-1.5)*.08,0,.28):1};if(t.sp<.3&&u>.4){if(t.stk=(t.stk||0)+r,t.stk>1.2){this.jump(t),t.stk=0;let d=t.h+(Math.random()-.5)*3;t.dtx=an(d),t.dtz=on(d),t.dt=.7}}else t.stk=0;t.dt>0&&(t.dt-=r,f.x=t.dtx,f.z=t.dtz),t.mode==="swim"?this.stepSwim(t,f,r):this.stepFoot(t,f,r)}slave(t,e,n){let s=t.k==="l"?1:-1,r=Ve(e.h),a=e.x+r[0]*.6*s,o=e.z+r[2]*.6*s,l=1-Math.exp(-n*14),c={x:t.x+(a-t.x)*l,z:t.z+(o-t.z)*l};this.W.push(c,.22,t.y,1.7,.5,this.dyn),t.x=c.x,t.z=c.z,t.h=re(t.h+re(e.h-t.h)*l),t.sp=e.sp;let h=this.W.floor(t.x,t.z,Math.max(t.y,e.y-.2),.55,this.dyn);e.fly?(t.y=e.y,t.fly=!0):(t.fly=!1,t.y+=(h-t.y)*l),st(a-t.x,o-t.z)>1.3&&this.setHold(null),t.wet=Math.max(t.wet,e.wet-.1)}beside(t){let e=null,n=9;for(let s of this.pts){if(s.occ&&ks(this.hour())||s.t!==t.t&&!(t.t==="seat"&&s.t==="seat"))continue;let r=st(s.p[0]-t.x,s.p[2]-t.z);r<.1&&Math.abs(s.p[1]-t.y)<.3||r<2.6&&r<n&&Math.abs(s.p[1]-t.y)<.5&&(e=s,n=r)}if(!e&&t.t==="bench"){let s=Ve(t.h);return{t:"bench",p:[t.x+s[0]*0,t.y,t.z],h:t.h,off:1}}return e}bed(t){t.mode="bed",t.act="lieside",t.at=0,t.sp=0;let e=this.W.W.bed;t.x=e[0]+(t.k==="l"?.32:0),t.y=7.5,t.z=e[2],t.h=0,t.seat=null}setHold(t){this.hold=t}startPose(t,e,n){let s=lh[t];if(s){this.pose={n:t,o:e,t0:n,D:s,ev:0};for(let r of"hl"){let a=this.P[r];a.mode==="sit"&&this.stand(a),a.mode="pose",a.sp=0,a.fly=!1,a.act=null,a.item=null,a.up=null}this.hold=null}}stepPose(){let t=this.pose;if(!t)return;if(this.now()-t.t0>t.D.dur){let n=t.D.st(t.o,Math.min(t.D.dur,t.n==="dance"?0:t.D.dur));["h","l"].forEach((s,r)=>{let a=this.P[s];t.n==="dance"?(a.x=this.A[s].an?this.A[s].an.J[0]:a.x,a.z=this.A[s].an?this.A[s].an.J[2]:a.z):(a.x=n[r].x,a.z=n[r].z),a.h=n[r].h,a.y=t.o.y,a.mode="foot",a.act=null,a.vy=0}),this.pose=null,this.emit("posed",t.n)}}poseOrigin(t){let e=this.P.h,n=this.P.l,s=Math.atan2(n.x-e.x,n.z-e.z),r=(e.x+n.x)/2,a=(e.z+n.z)/2,o=Math.max(e.y,n.y),l={x:r,z:a};t==="dance"?this.W.push(l,1.4,o,1.8,.5,this.dyn):this.W.push(l,.55,o,1.8,.5,this.dyn);let c=s;return t==="selfie"&&(c=re(this.camYaw+Math.PI)),{x:l.x,y:this.W.floor(l.x,l.z,o,.5,this.dyn),z:l.z,h:c}}stepLift(){let t=this.lift,e=this.now(),n=13;if(t.dir){let l=tt((e-t.t0)/n,0,1),c=l*l*(3-2*l);t.y=t.dir>0?ni(t.y0,t.y1,c):ni(t.y1,t.y0,c),l>=1&&(t.dir=0,this.snd("ding",.5,{x:50,y:t.y,z:1.3}))}let[s,,r]=this.W.W.lift,a=(l,c,h,u,f,d)=>({x:s+l,z:r+c,hx:h,hz:u,s:0,c:1,y0:t.y+f,y1:t.y+d,t:0});this.dyn=[a(0,0,1.25,1.15,-.3,0),a(-1.25,0,.05,1.15,0,1.1),a(1.25,0,.05,1.15,0,1.1)];let o=t.dir||Math.abs(t.y-t.y0)>.05;o&&this.dyn.push(a(0,1.15,1.25,.05,0,1.1)),(t.dir||Math.abs(t.y-t.y1)>.05)&&this.dyn.push(a(0,-1.15,1.25,.05,0,1.1)),o&&this.dyn.push({x:s,z:r+1.3,hx:1.3,hz:.08,s:0,c:1,y0:t.y0,y1:t.y0+2.4,t:0}),(Math.abs(t.y-t.y1)>.05||t.dir)&&this.dyn.push({x:s,z:r-1.25,hx:1.3,hz:.08,s:0,c:1,y0:t.y1,y1:t.y1+1.1,t:0})}inLift(t){let[e,,n]=this.W.W.lift;return Math.abs(t.x-e)<1.3&&Math.abs(t.z-n)<1.2&&Math.abs(t.y-this.lift.y)<1.2}rideLift(t){this.lift.dir&&this.inLift(t)&&t.mode==="foot"&&(t.y=this.lift.y)}cabA(t){return t/16*6.28319+this.now()*.042}cabP(t){let e=this.W.W.wheel,n=this.cabA(t);return[e[0]+23*on(n),e[1]+23*an(n),e[2]]}lowCab(){let t=0,e=99;for(let n=0;n<16;n++){let s=this.cabP(n);s[1]<e&&(e=s[1],t=n)}return t}crime(t,e){this.op("crime",t,this.me,e)}};var dh=class{constructor(){Uo(this,"fo",{x:0,y:0,z:0})}async load(t,e,n){let[s,r]=await Promise.all([fetch(t+"cars.json?v=5").then(a=>a.json()),fetch(t+"cars.bin?v=5").then(a=>a.arrayBuffer())]);return this.J=s,this.b=r,this.scene=e,this.dyn=n,this.mat=Sm(),this.gm=wm(),this.dm=Tm(),this.B={},this.info=s.info,this}geo(t){let e=t.endsWith("~"),n=e?t.slice(0,-1):t,s=this.J.mesh[n],r=this.b;if(!s)throw new Error("mesh "+n);let a=new Dn(new Int16Array(r,s.o,s.nv*8),8),o=new Dn(new Uint8Array(r,s.o,s.nv*16),16),l=new Dn(new Int8Array(r,s.o,s.nv*16),16),c=new pr,h=cr;c.setAttribute("position",new h(a,3,0)),c.setAttribute("mt",new h(o,1,6)),c.setAttribute("nn",new h(l,3,8)),c.setAttribute("cc",new h(o,4,12));let u=new Uint16Array(r,s.io,s.ni);if(e){let f=new Int16Array(r,s.o,s.nv*8),d=new Uint8Array(r,s.o,s.nv*16),m=new Int8Array(r,s.o,s.nv*16);u=jc(u,s.nv,(x,p)=>f[x*8+p],x=>d[x*16+6]*64+(Math.round(m[x*16+8]/90)+1)*9+(Math.round(m[x*16+9]/90)+1)*3+Math.round(m[x*16+10]/90)+1,t==="plane~"?150:420)}return c.setIndex(new be(u,1)),c}batch(t){let e=this.B[t];if(e)return e;let n=t[0]==="w"?200:t.endsWith("_f")?90:60,s=this.geo(t),r=t.endsWith("_g")||t==="p_liftg",a=new ti(s,r?this.gm:this.mat,n);a.frustumCulled=!1,a.renderOrder=r?8:1,a.count=0;let o=(l,c)=>{let h=new zn(new Float32Array(n*c),c);return h.setUsage(ei),s.setAttribute(l,h),h};if(a.instanceMatrix.setUsage(ei),e=this.B[t]={o:a,C:o("iC",3),F:o("iF",4),L:o("iL",3),max:n,n:0,s:null},this.scene.add(a),!r){let l=e.s=new ti(s,this.dm,n);l.instanceMatrix.setUsage(ei),l.frustumCulled=!1,e.sn=0,this.dyn.add(l)}return e}begin(){for(let t in this.B)this.B[t].n=0,this.B[t].sn=0}shade(t,e){let n=this.batch(t),s=e.elements,r=this.fo,a=s[12]-r.x,o=s[14]-r.z;n.s&&n.sn<n.max&&a*a+o*o<500&&Math.abs(s[13]-r.y)<30&&e.toArray(n.s.instanceMatrix.array,n.sn++*16)}put(t,e,n,s,r,a){let o=this.batch(t),l=o.n;l>=o.max||(o.n++,e.toArray(o.o.instanceMatrix.array,l*16),o.C.array.set(n||bM,l*3),o.F.array.set(s||SM,l*4),o.L.array.set(r||wM,l*3),o.s&&!a&&this.shade(t,e))}end(){for(let t in this.B){let e=this.B[t];e.o.count=e.n,e.o.visible=e.n>0,e.s&&(e.s.count=e.sn,e.s.visible=e.sn>0,e.sn&&Sr(e.s.instanceMatrix,e.sn)),e.n&&(Sr(e.o.instanceMatrix,e.n),Sr(e.C,e.n),Sr(e.F,e.n),Sr(e.L,e.n))}}},Sr=(i,t)=>{i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0},bM=[1,1,1],SM=[0,0,0,0],wM=[1,0,0];var TM=async(i,t,e)=>new Uint8Array(await new Response(new Blob([new Uint8Array(i,t,e)]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());function pa(i,t,e){let n=t*e,s=new Int16Array(n);for(let r=0;r<e;r++){let a=0;for(let o=0;o<t;o++){let l=r*t+o;a=a+(i[l]|i[n+l]<<8)&65535,s[o*e+r]=a}}return s}function ph(i,t,e){let n=new Uint8Array(t*e);for(let s=0;s<e;s++){let r=0;for(let a=0;a<t;a++)r=r+i[s*t+a]&255,n[a*e+s]=r}return n}function t0(i){let t=Oe*Oe,e=new Float32Array(t),n=0;for(let s=0;s<Oe;s++){let r=0;for(let a=0;a<Oe;a++){let o=s*Oe+a,l=i[o]|i[t+o]<<8;a?r=r+l&65535:(n=n+l&65535,r=n),e[o]=r/100-32}}return e}var EM={palm:420,tree:330,cyp:420,boug:200,lamp:230,signal:200,plant:52,ac:80,dish:100,tank:170,solar:200,bench:90,chair:75,table:85,umbrella:200,lounger:110,planter:110,bin:80,hydrant:80,cone:80},_e={x:304.32,y:7.56,z:168.4};function AM(i){let t=i.pts,e=i.inst,n=7.5;for(let[r,a]of[[289.75,0],[291.45,1]])e.chair.push([r,n,172.95,0,1]),t.push({t:"seat",p:[r,n,172.95],h:0,pair:a,tb:[290.6,8.27,173.3],bal:1}),i.col.push([r,172.8,.2,.2,0,n,n+.5,0]);e.table.push([290.6,n,173.35,0,.72]),i.col.push([290.6,173.35,.28,.28,0,n,n+.6,0]),e.plant.push([293.1,n,173.7,.6,.8],[287.95,n,173.7,2,.8]);let s=t.find(r=>r.t==="shower");s.p=[302.95,n,_e.z],s.h=1.571,i.col.push([_e.x,_e.z,.62,.82,0,n,n+.75,0])}var mh=class{async load(t,e=()=>{},n=0){this.level=n;let s=async(z,H)=>{let U=await fetch(t+z);if(!U.ok)throw new Error(z);let B=await U[H]();return e(),B},[r,a,o,l,c,h]=await Promise.all([s("world.json","json"),s("world.bin","arrayBuffer"),Rm(t+"tex.webp",28).then(z=>(e(),z)),Kc(t+"leaf.webp").then(z=>(e(),z)),Kc(t+"signs.webp"),Kc(t+"glight.webp")]);this.W=r,AM(r);let u=async z=>TM(a,r.dir[z][0],r.dir[z][1]),[f,d,m,x,p,g,_,y,M,T,S,v]=await Promise.all("gtpncuiPNCUI".split("").map(u));e(),this.g=t0(f),this.top=t0(d);let b=new Uint16Array(Oe*Oe*2),P=eo.toHalfFloat;for(let z=0;z<Oe*Oe;z++)b[z*2]=P(this.g[z]),b[z*2+1]=P(this.top[z]);let R=new _i(b,Oe,Oe,Wi,Tn);R.minFilter=R.magFilter=ye,R.needsUpdate=!0,at.uHM.value=R,h.generateMipmaps=!1,h.minFilter=ye,at.uGL.value=h,at.uTex.value=o,mf.value=c,this.leaf=l;let L=r.nv;this.build(pa(m,L,4),new Int8Array(ph(x,L,4).buffer),ph(p,L,4),pa(g,L,2),new Uint16Array(pa(_,r.ni,1).buffer));let D=Object.values(r.imesh).reduce((z,H)=>z+H[0],0),I=Object.values(r.imesh).reduce((z,H)=>z+H[1],0);return this.insts(pa(y,D,4),new Int8Array(ph(M,D,4).buffer),ph(T,D,4),pa(S,D,2),new Uint16Array(pa(v,I,1).buffer)),this.colliders(),this}geo(t,e,n,s,r,a,o,l,c,h){let u=new Le;u.setAttribute("pos4",new be(t.slice(a*4,(a+o)*4),4)),u.setAttribute("na",new be(e.slice(a*4,(a+o)*4),4)),u.setAttribute("col",new be(n.slice(a*4,(a+o)*4),4)),u.setAttribute("auv",new be(s.slice(a*2,(a+o)*2),2));let f=r.slice(l,l+c);if(u.setIndex(new be(f,1)),h){let d=jc(f,o,(m,x)=>t[(a+m)*4+x],m=>{let x=(a+m)*4;return(t[x+3]&65535)*64+(Math.round(e[x]/90)+1)*9+(Math.round(e[x+1]/90)+1)*3+Math.round(e[x+2]/90)+1},h);d.length<c*.8&&(u.userData.f=new be(d,1)),u.userData.n=u.index}for(let d in u.attributes)u.attributes[d].onUpload(function(){this.array=null});return u}build(t,e,n,s,r){this.group=new us,this.ch=[];let a=0,o=0,l={};for(let[c,h,u,f,d,m]of this.W.chunks){let x=c%8*128-448,p=(c>>3)*128-448,g=this.geo(t,e,n,s,r,a,u,o,f,h===2&&!this.level?100:0);a+=u,o+=f,g.boundingSphere=new yi(Dt(0,(d+m)/2,0),Math.hypot(92,(m-d)/2)+6);let _=c+(h?"m":"t"),y=new Ee(g,l[_]||(l[_]=gf(Dt(x,0,p),!h)));y.position.set(x,0,p),y.updateMatrixWorld(),y.matrixAutoUpdate=!1,y.renderOrder=h?1:3,y.userData={x,z:p,grp:h},this.group.add(y),this.ch.push(y)}}insts(t,e,n,s,r){this.inst=[];let a={},o=0,l=0;for(let m in this.W.imesh){let[x,p]=this.W.imesh[m];a[m]=this.geo(t,e,n,s,r,o,x,l,p),o+=x,l+=p}let c=gf(Dt()),h=_m(this.leaf),u=new ee,f=new je,d=Dt(0,1,0);this.leafM=h;for(let m in this.W.inst){let x=this.W.inst[m],p=m in{palm:1,tree:1,cyp:1,boug:1},g=new Float32Array(x.length*16);x.forEach((_,y)=>{u.compose(Dt(_[0],_[1],_[2]),f.setFromAxisAngle(d,_[3]),Dt(_[4],_[4],_[4])),u.toArray(g,y*16)});for(let _ of p?[m+"_t","~"+m]:[m]){let y=new ti(a[_],_[0]==="~"?h:c,x.length);y.frustumCulled=!1,y.count=0,y.renderOrder=_[0]==="~"?2:1,y.instanceMatrix.setUsage(ei),this.group.add(y),this.inst.push({o:y,a:g,L:x,r:EM[m]||120,k:m,nm:_})}}this.ti=0}cull(t,e,n=1,s,r=1.3){let a=e||900;for(let c of this.ch){let h=Math.hypot(Math.max(0,Math.abs(c.userData.x-t.x)-64),Math.max(0,Math.abs(c.userData.z-t.z)-64));c.visible=h<(c.userData.grp===2?110*n+Math.max(0,t.y-20)*.5:a);let u=c.geometry.userData;if(u.f){let f=h>26?u.f:u.n;c.geometry.index!==f&&c.geometry.setIndex(f)}}let o=s?Math.atan2(s.x,s.z):0,l=this.ncu?Math.abs(Math.atan2(Math.sin(o-this.ncu.a),Math.cos(o-this.ncu.a))):9;if(!this.ncu||l>.22||Math.hypot(t.x-this.ncu.x,t.z-this.ncu.z)>10){let c=!s||Math.abs(s.y)>.5,h=Math.sin(o),u=Math.cos(o),f=Math.tan(Math.min(1.45,Math.atan(r)+.26));this.ncu={x:t.x,z:t.z,a:o};for(let d of this.inst){let m=(d.r*n+14)**2,x=d.o.instanceMatrix.array,p=0;for(let g=0;g<d.L.length;g++){let _=d.L[g],y=_[0]-t.x,M=_[2]-t.z,T=y*y+M*M;T<m&&(c||T<900||Math.abs(y*u-M*h)<f*(y*h+M*u)+12)&&(x.set(d.a.subarray(g*16,g*16+16),p*16),p++)}d.o.count=p,d.o.visible=p>0,p&&Sr(d.o.instanceMatrix,p)}}}colliders(){this.cells=new Map,this.boxes=this.W.col.map(t=>{let[e,n,s,r,a,o,l,c]=t;return{x:e,z:n,hx:s,hz:r,s:Math.sin(a),c:Math.cos(a),y0:o,y1:l,t:c,i:0}}),this.stamp=0;for(let t of this.boxes)this.add(t);this.glassP=this.W.glass}add(t){let e=Math.abs(t.hx*t.c)+Math.abs(t.hz*t.s)+.6,n=Math.abs(t.hx*t.s)+Math.abs(t.hz*t.c)+.6;for(let s=Math.floor((t.x-e)/8);s<=Math.floor((t.x+e)/8);s++)for(let r=Math.floor((t.z-n)/8);r<=Math.floor((t.z+n)/8);r++){let a=s*4096+r,o=this.cells.get(a);o||this.cells.set(a,o=[]),o.push(t)}}near(t,e){return this.cells.get(Math.floor(t/8)*4096+Math.floor(e/8))||[]}ground(t,e){let n=tt(t+511.5,0,Oe-1.001),s=tt(e+511.5,0,Oe-1.001),r=n|0,a=s|0,o=n-r,l=s-a,c=a*Oe+r,h=this.g;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+Oe]*(1-o)+h[c+Oe+1]*o)*l}floor(t,e,n,s=.5,r){let a=this.ground(t,e);a>n+1.6&&(a=a);let o=this.near(t,e);for(let l of o){let c=t-l.x,h=e-l.z,u=c*l.c-h*l.s,f=c*l.s+h*l.c;if(Math.abs(u)>l.hx||Math.abs(f)>l.hz)continue;let d=l.t?l.y0+(l.y1-l.y0)*(f/l.hz*.5+.5):l.y1;d<=n+s+(l.t?.35:0)&&d>a&&(a=d)}if(r)for(let l of r){let c=t-l.x,h=e-l.z,u=c*l.c-h*l.s,f=c*l.s+h*l.c;Math.abs(u)<=l.hx&&Math.abs(f)<=l.hz&&l.y1<=n+s&&l.y1>a&&(a=l.y1)}return a}push(t,e,n,s,r=.5,a){let o=!1,l=c=>{if(c.y1<=n+r||c.y0>=n+s||c.t)return;let h=t.x-c.x,u=t.z-c.z,f=h*c.c-u*c.s,d=h*c.s+u*c.c,m=tt(f,-c.hx,c.hx),x=tt(d,-c.hz,c.hz),p=f-m,g=d-x,_=Math.hypot(p,g);if(_>=e)return;if(_>1e-5)p*=(e-_)/_,g*=(e-_)/_;else{let M=c.hx+e-Math.abs(f),T=c.hz+e-Math.abs(d);M<T?(p=M*Math.sign(f||1),g=0):(g=T*Math.sign(d||1),p=0)}t.x+=p*c.c+g*c.s,t.z+=-p*c.s+g*c.c,o=!0;let y=Math.hypot(p,g)||1;t.nx=(p*c.c+g*c.s)/y,t.nz=(-p*c.s+g*c.c)/y,t.hit=c};for(let c=0;c<2;c++){for(let h of this.near(t.x,t.z))l(h);if(a)for(let h of a)l(h)}return o}ray(t,e,n,s,r,a,o=.2){let l=Math.hypot(s-t,r-e,a-n),c=Math.max(2,Math.ceil(l/.3));for(let h=1;h<=c;h++){let u=h/c,f=t+(s-t)*u,d=e+(r-e)*u,m=n+(a-n)*u;if(this.ground(f,m)>d-o)return(h-1)/c;for(let x of this.near(f,m)){if(d<x.y0-o||d>(x.t?x.y1-9:x.y1)+o||x.y1-x.y0<1.2&&x.hx*x.hz<2||x.hx<.3&&x.hz<.3)continue;let p=f-x.x,g=m-x.z;if(Math.abs(p*x.c-g*x.s)<x.hx+o&&Math.abs(p*x.s+g*x.c)<x.hz+o)return(h-1)/c}}return 1}roof(t,e,n,s=6){for(let r of this.near(t,n)){if(r.t||r.y0<e+1.2||r.y0>e+s)continue;let a=t-r.x,o=n-r.z;if(Math.abs(a*r.c-o*r.s)<r.hx&&Math.abs(a*r.s+o*r.c)<r.hz)return!0}return!1}probe(t,e,n){if(!this.pi){let a=at.uGL.value.image,o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(a,0,0,512,512),this.pi=l.getImageData(0,0,512,512).data}let s=(tt((t+512)/2|0,0,511)+tt((e+512)/2|0,0,511)*512)*4,r=this.pi;return n[0]=.35+.65*r[s]/255,n[1]=r[s+1]/255*1.6,n[2]=r[s+2]/255*1.6,n}};var wr=Math.hypot,Rn=i=>i[Math.random()*i.length|0],RM={um:{n:"أم سمير",tag:"n9",at:[297.4,151.6],h:2.6,r:"جارتكم، باب بيتكم",tint:null},najib:{n:"العم نجيب",tag:"n8",at:[139,236],h:2.2,r:"صياد، عند المارينا"},layla:{n:"ليلى",tag:"n5",at:[-43,22],h:1.2,r:"رسامة، بالساحة",tint:[.9,.55,.3,.6]},tareq:{n:"طارق",tag:"n2",at:[32,227.6],h:3.14,r:"عازف عود، عالكورنيش"},salma:{n:"كابتن سلمى",tag:"n7",at:[-27,-280],h:.5,r:"بالمطار"},laith:{n:"الضابط ليث",tag:"n4",at:[42,-131],h:3.1,r:"بمركز الشرطة"},dana:{n:"دانا",tag:"n6",at:[13,199],h:2.6,r:"طالبة، جوا القهوة",tint:[.35,.55,.75,.7]},karim:{n:"كريم",tag:"n0",at:[-60,69],h:0,r:"بالسوبرماركت",tint:[.8,.75,.4,.6]}},e0=[{id:"kunafa",n:"كنافة أم سمير",steps:[{who:"um",say:"يا هلا بالجيران! سمير ابني راجع من السفر اليوم، ونفسي أستقبله بكنافة. بس رجلي ما بتساعدني للسوق.",o:[["خليها علينا","الله يرضى عليكم. اشتروها من السوبرماركت وجيبوها معكم.",0,1],["قدي صارله مسافر؟","سبع سنين، وكل سنة بيقول السنة الجاي. جيبوا الكنافة من السوبرماركت وتعالوا.",0,1]]},{who:"um",need:"kunafa",wait:"لسا ما جبتوا الكنافة؟ السوبرماركت عندو طازة، بتنحط بالشنطة.",say:"ريحتها بتجنن! والله انكم أحسن من أولادي. خدوا، هدول إلكم ولا تقولوا لأ.",o:[["سمير وصل؟",'بالطريق! قال لي "يما، جاي وما معي ترجعة".',60,2],["ما بدنا مصاري يا خالتي","طيب خدوا بركة. وكل ما تعوزوا شي، بابي مفتوح.",0,5]]},{who:"um",say:"وصل سمير! أول شي سأل عنه مين جاب الكنافة. قلت له جيراننا، الحبايب.",o:[["الحمد لله عالسلامة","الله يسلمكم. ويا رب أشوف فرحتكم أنتو كمان.",40,3]]}]},{id:"letter",n:"أغنية ما انسمعت",steps:[{who:"tareq",say:"بعزف هون كل مسا، وفي وحدة كانت توقف وتسمع، بتشتغل عالطيارات. من شهر ما عادت إجت.",o:[["ليش ما بتروح لعندها؟","لأني بعرف أعزف، ما بعرف أحكي. وصّلولها هالورقة؟ اسمها سلمى، بالمطار.",0,1],["شو اسمها؟","سلمى. إذا مريتوا بالمطار، أعطوها هالورقة. ولا تقرأوها!",0,1]]},{who:"salma",say:"ورقة من طارق؟ يا الله... كاتب لي نوتة، بلا ولا كلمة. كنت أطير فوق الكورنيش بس لأسمعه.",o:[["ليش بطلتي تيجي؟","فكرته ما بيعرف إني موجودة. قولوا له الليلة جاي، وعالأرض هالمرة.",0,2],["هو مستنيكي","إذا هيك، قولوا له يعزفها من الأول. جاي.",0,2]]},{who:"tareq",say:"قالت جاي؟ عن جد؟ طيب قولولي، بعزف لها شي فرح ولا شي هادي؟",o:[["شي هادي، من قلبك","هادي إذن. وأنتو أول ناس بتسمعوه، الموسيقى عليّ اليوم.",80,4],["شي بيرقّص","هاها، حاضر! وأنتو بتفتحوا الرقص، وعد.",80,4]]}]},{id:"paint",n:"لوحة لاثنين",steps:[{who:"layla",say:"وقفوا لحظة! صارلي أسبوع بدوّر عوجوه لمسابقة البلدية، وأنتو الاثنين لقطة. بس بدي ضو الغروب.",o:[["بنرجعلك وقت الغروب","بين الخمسة والسبعة المسا. وتعالوا سوا، اللوحة لاثنين.",0,1],["شو اسم اللوحة؟","«حياتنا». تعالوا سوا بين الخمسة والسبعة المسا.",0,1]]},{who:"layla",need:"sunset2",wait:"بدي ياكم الاثنين، وبين الخمسة والسبعة المسا. الضو هو نص اللوحة.",say:"هيك تماماً. لا تتحركوا... خلص! شوفوا، حتى الألوان استحت منكم.",o:[["بتجنن!","هاي نسختكم. والأصلية رايحة عالمسابقة.",0,6],["أنا هيك شكلي؟","أحلى شوي بالحقيقة. لا تقولوا لحدا إني قلت هيك.",0,6]]},{who:"layla",say:"فازت! لوحتكم معلقة بالبلدية، والناس بتسأل مين هدول الاثنين. نص الجايزة إلكم.",o:[["مبروك يا فنانة","مبروك إلنا كلنا.",350,3]]}]},{id:"sea",n:"سر العم نجيب",steps:[{who:"najib",say:"شايفين هالبحر؟ من أربعين سنة طلبت إيد مرتي بنصه، بقارب صغير. وقع الخاتم بالمي، ولليوم بتضحك علي.",o:[["وشو عملتوا؟","تجوزنا بلا خاتم! بس عيد جوازنا بكرا، وبدي أفاجئها. اسألوا الضابط ليث، عنده صندوق المفقودات.",0,2],["لساتك بتدور عليه؟","كل يوم بنزّل الشبكة وبقول يمكن. اسألوا الضابط ليث، الصيادين بيسلموه اللي بيلاقوه.",0,2]]},{who:"laith",say:"خاتم نجيب؟! يا رجل... في واحد بالصندوق إله عشر سنين، محفور جواته حرف نون وحرف سين.",o:[["هاد هو! مرته سعاد","والله العظيم؟ خدوه. وقولوا له الشرطة كمان بتعرف تفرّح.",0,2]]},{who:"najib",say:"هاد... هاد هو. أربعين سنة والبحر مخبيه. شوفوا إيدي كيف بترجف.",o:[["روح لبّسها ياه","رايح! وأنتو، لا تستنوا أربعين سنة. قولوا لبعض كل يوم.",150,5],["احكيلنا عن سعاد","بتضحك عليّ من أربعين سنة، وأنا كل يوم بعمل شي حتى تضحك. هاد هو السر.",150,5]]}]},{id:"shy",n:"الطالبة والكتاب",steps:[{who:"dana",say:"ممكن سؤال غريب؟ في شب بيشتغل بالسوبرماركت، رجّعلي كتاب نسيته، ولقيت جواته وردة مجففة. شو معناها؟",o:[["معناها معجب فيكي","يعني مش صدفة؟ طيب... اسألوه أنتو. اسمه كريم. وبلا ما تجيبوا سيرتي!",0,1],["يمكن بالغلط","هيك قلت كمان. بس ممكن تسألوه؟ اسمه كريم، بالسوبرماركت.",0,1]]},{who:"karim",say:"الوردة؟ يا فضيحتي. كنت ناوي أحكي معها، وبدل الحكي حطيت وردة وهربت.",o:[["هي عند القهوة هلأ","هلأ؟! طيب... قولوا لها الكتاب الثاني عليّ، والقهوة كمان.",0,2],["الحكي أسهل من الهرب","قولها لرجليّ! خبروها إني عازمها عقهوة، بكرا، إذا بدها.",0,2]]},{who:"dana",say:"عازمني عقهوة؟ أنا أصلاً كل يوم بالقهوة. قولولي بصراحة، كيف عرفتوا إنكم لبعض؟",o:[["من الضحك","حلوة. رح أشوف إذا بيضحكني.",0,4],["من السكوت المريح","هاد أحلى جواب سمعته. شكراً، عن جد.",0,4]]}]}],gh={m:["صباح الورد","صباح الخير","صباح النور","يسعد صباحكم"],d:["مرحبا","يعطيكم العافية","أهلين","كيفكم؟"],e:["مسا الخير","مسا النور","يسعد مساكم"],n:["لسا سهرانين؟","تصبحوا على خير","الجو حلو الليلة"]},gs={kiss:["الله يخليكم لبعض","ما أحلاهم!","عقبالنا","يا عيني عالحب"],horn:["طيب طيب، شفناك!","على مهلك يا زلمة","شو هالزمور؟","الدنيا مش طايرة"],near:["انتبه!","يا ساتر!","شوي شوي!","كنت رح تدعسني!"],hit:["آخ! شوف قدامك","رجلي!","اتصلوا بالشرطة!"],bump:["سيارتي!","مين علّمك السواقة؟","لا حول ولا قوة"],pj:["نازلين بالبيجاما؟ هاها","حلوة البيجاما!","نسيتوا تغيّروا؟"],robe:["الحمّام من هناك!","نعيماً!","شو هالموضة الجديدة؟"],swim:["البحر من هون!","المي باردة اليوم؟"],want:["هدول المطلوبين!","أنا ما شفت شي...","الشرطة عم تدوّر عليكم"],run:["وين طايرين؟","ما حدا لاحقكم!","يلا يلا، نشيط!"],wet:["سبحتوا بملابسكم؟","رح تبردوا!"],push:["لو سمحت","عفواً","انتبه شوي"]},CM=[["سمعتوا؟ سمير رجع من السفر","أخيراً! أمه ما نامت من الفرحة"],["الكنافة عند المينا أطيب","لأ، أمي بتعملها أحسن"],["جربت الدولاب الجديد؟","وصلت لفوق وغمضت عيوني"],["في عازف عود عالكورنيش بالليل","بعرفه، بيبكّيني كل مرة"],["بدي أشتري سيارة","خود «سوسنة»، ما بتخرب"],["شفت لوحة ليلى؟","اللي بالبلدية؟ بتجنن"],["بكرا عطلة، عالبحر؟","أكيد، أنا بجيب البطيخ"],["ابني بدو يصير طيار","خليه يزور كابتن سلمى"],["الإيجار غلي","كل شي غلي، بس البحر ببلاش"],["نط من البرج مبارح!","مين؟ هداك المجنون بالمظلة؟"],["شو طابخين اليوم؟","مقلوبة، وأنتو معزومين"],["الضابط ليث وقّفني","أكيد كنت مسرع"]],n0=["المدينة صغيرة، كل الناس بتعرف بعض","إذا بدكم أحلى غروب، اطلعوا عالجبل","أنا هون من عشرين سنة، وكل يوم البحر غير","السوق أهدى الصبح، وأحلى المسا","أبو سمير بدو ناس توصّل طلبات، بيدفع منيح","بتلاقوا سيارات منيحة بالمعرض شمال المدينة","ركبتوا الدولاب بالليل؟ الأضوية بتجنن","أنتو جداد بالحي؟ نوّرتوا","لا تسرعوا قدام المركز، ليث واقف هناك","الله يديم المحبة بينكم"],xh=class{constructor(t){this.g=t,this.b=[],this.cd={},this.gc=0;let e=t.W;this.cast=Object.entries(RM).map(([n,s])=>{let[r,a]=s.at,o=e.floor(r,a,5.3,.5);for(let l=0;l<40;l++){let c={x:r,z:a};if(!e.push(c,.5,o,1.7,.4)&&Math.abs(e.floor(r,a,5.3,.5)-o)<.3)break;r=s.at[0]+Math.sin(l*2.4)*l*.16,a=s.at[1]+Math.cos(l*2.4)*l*.16}return{id:n,...s,x:r,z:a,y:e.floor(r,a,5.3,.5),h0:s.h}})}say(t,e,n="",s=3.2){if(!e)return;let r=this.g.t;if(n&&this.cd[n]>r)return;n&&(this.cd[n]=r+7);let a=this.b.find(o=>o.o===t);if(a){a.t=e,a.l=s;return}this.b.length>3&&this.b.shift(),this.b.push({o:t,t:e,l:s})}tale(t){let e=this.g.S.tales||{};for(let n of e0){let s=e[n.id]||0,r=n.steps[s];if(r&&r.who===t){if(r.who!==n.steps[0].who&&!s)continue;return[n,r,s]}}return null}ok(t){let e=this.g;if(!t)return!0;if(t==="sunset2"){let n=e.hour();return n>17&&n<19.2&&wr(e.p.x-e.q.x,e.p.z-e.q.z)<7}return(e.S.bag[t]||0)>0}hello(t){let e=this.g,n=(e.S.wear[t.k]||"")[1],s=e.hour();return e.wanted?Rn(gs.want):n==="5"?Rn(gs.pj):n==="7"?Rn(gs.robe):n==="8"&&t.z<225?Rn(gs.swim):t.wet>.5?Rn(gs.wet):t.sp>4.5?Rn(gs.run):Rn(s<5||s>21.5?gh.n:s<11?gh.m:s<16.5?gh.d:gh.e)}near(t,e){let n=this.g,s=null,r=e,a=(o,l)=>{let c=wr(o.x-t.x,o.z-t.z);c<r&&Math.abs(o.y-t.y)<1.5&&(r=c,s=[o,l])};for(let o of this.cast)a(o,"c");if(s)return s;for(let o of n.town.peds)o.st!==9&&a(o,"p");if(n.awk)for(let o of n.folk)a(o,"m");return s}acts(t,e){let n=this.g,s=this.near(n.p,2.3);if(!s||n.p.mode!=="foot")return;let[r,a]=s;if(!(e&&a!=="c"))if(a==="c"){let o=this.tale(r.id);t("talk","احكي مع "+r.n,()=>this.meet(r),o?1:0)}else t("talk","سلّم[/ي]",()=>{let o=this.hello(n.p);this.say(r,Math.random()<.5?o:n.g(Rn(n0)),"",4.2),this.face(r)})}face(t){let e=this.g,n=e.p;t.fc=e.t+4,t.fh=Math.atan2(n.x-t.x,n.z-t.z),t.box&&e.isAuth()&&(t.st=1,t.t=-1.5,t.h=t.fh)}meet(t){let e=this.g;this.cur=t,this.face(t),t.fc=e.t+60;let n=this.tale(t.id),s=()=>{t.fc=e.t+1.5};if(!n){e.ui.talk(t.n,t.r,Rn([this.hello(e.p),Rn(n0)]),[["يسعد يومك",()=>s()]]);return}let[r,a,o]=n;if(!this.ok(a.need)){e.ui.talk(t.n,r.n,a.wait,[["حاضر",s]]);return}e.ui.talk(t.n,r.n,a.say,a.o.map(([l,c,h,u])=>[l,()=>{e.op("tale",r.id,o,h,u,a.need==="kunafa"?"kunafa":""),e.ui.talk(t.n,r.n,c,[[o+1<r.steps.length?"تمام":"مع السلامة",s]]),o+1>=r.steps.length&&(e.snd("win",.5),e.hearts("x"))}]))}list(){let t=this.g.S.tales||{};return e0.map(e=>{let n=t[e.id]||0,s=e.steps[n],r=s&&this.cast.find(a=>a.id===s.who);return{t:e,i:n,done:!s,c:r}})}crowd(t,e,n,s,r=2){let a=this.g,o=[];for(let l of[...a.town.peds,...a.awk?a.folk:[],...this.cast]){let c=wr(l.x-e,l.z-n);c<s&&o.push([c,l])}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,r))this.say(l,Rn(gs[t])),this.face(l)}update(t){let e=this.g,n=e.p;this.cur&&!e.ui.open&&(this.cur=null);for(let s of this.b)s.l-=t;this.b=this.b.filter(s=>s.l>0&&wr(s.o.x-n.x,s.o.z-n.z)<26);for(let s of e.town.peds)s.st===2&&s.ls!==2&&wr(s.x-n.x,s.z-n.z)<18&&this.say(s,Rn(gs.near),"near"),s.st===9&&s.ls!==9&&this.say(s,Rn(gs.hit)),s.ls=s.st;if(!((this.gc-=t)>0)){if(this.gc=.4,e.pose){this.po!==e.pose.t0&&e.now()-e.pose.t0>1.6&&"kiss hug dance propose cheek".includes(e.pose.n)&&(this.po=e.pose.t0,this.crowd("kiss",n.x,n.z,11));return}if(n.mode==="foot"){if((this.cd.hi||0)<e.t){let s=this.near(n,3.4);if(s&&s[0]!==this.last){let r=s[0],a=s[1]==="c"&&this.tale(r.id);this.last=r,this.cd.hi=e.t+5+Math.random()*5,this.say(r,a?Rn(["لو سمحتوا، دقيقة؟","تعالوا، بدي أحكيلكم شي","يا جماعة، بتساعدوني؟"]):this.hello(n)),r.fc=e.t+3,r.fh=Math.atan2(n.x-r.x,n.z-r.z)}}if((this.cd.ov||0)<e.t&&e.awk){let s=e.folk.find(r=>(r.k==="talk"&&r.tk===0||r.k==="sit"&&r.tk===1)&&wr(r.x-n.x,r.z-n.z)<7);if(s){let r=e.folk.find(a=>a!==s&&a.k===s.k&&wr(a.x-s.x,a.z-s.z)<1.8);if(r){this.cd.ov=e.t+12;let[a,o]=Rn(CM);this.say(s,a,"",3),this.next=[e.t+2.6,r,o]}}}this.next&&this.next[0]<e.t&&(this.say(this.next[1],this.next[2],"",3),this.next=null)}}}};var xn={falafel:{n:"سندويشة فلافل",pr:12,f:38,w:-4,item:"sandwich",act:"eat"},pizza:{n:"بيتزا",pr:25,f:55,w:-6,item:"pizza",act:"eat"},kunafa:{n:"كنافة سخنة",pr:15,f:26,w:-4,e:8,item:"kunafa",act:"eat"},cone:{n:"بوظة",pr:8,f:12,w:6,e:4,item:"icecream",act:"eat"},fruit:{n:"عصير فواكه",pr:10,f:10,w:40,item:"cup",act:"drink"},coffee:{n:"قهوة",pr:9,f:0,w:12,e:28,item:"cup",act:"drink"},tea:{n:"شاي بنعنع",pr:5,f:0,w:30,e:10,item:"cup",act:"drink"},water:{n:"مي باردة",pr:3,f:0,w:50,item:"bottle",act:"drink"},meal:{n:"أكلة بيت",pr:0,f:75,w:10,e:10,item:"kunafa",act:"eat"}},vh={fruit:{n:"خضرة أبو كريم",say:"طازة من الصبح",l:["fruit","water"]},spice:{n:"عطارة الزعتر",say:"ريحتها بتجيبك من آخر السوق",l:["tea","coffee"]},sweets:{n:"حلويات المينا",say:"هلأ طلعت من الفرن",l:["kunafa","tea"]},falafel:{n:"فلافل وبيتزا أبو سمير",say:"مقرمشة وسخنة",l:["falafel","pizza","water"]},cafe:{n:"قهوة الكورنيش",say:"قعدتكم على حسابكم، الابتسامة على حسابنا",l:["coffee","tea","kunafa","water"]},icecream:{n:"بوظة الرصيف",say:"أطيب شي قبل الدولاب",l:["cone","water"]}},If={h1:["كنزة وجينز",0],h2:["كاجوال",180],h3:["رياضي",240],h4:["بدلة رسمية",900],h5:["بيجاما مخططة",0],h6:["صيفي: بولو وشورت",220],h7:["روب حمّام",0],h8:["شورت سباحة",0],l1:["كنزة وتنورة طويلة",0],l2:["كاجوال",180],l3:["فستان سهرة",650],l4:["طقم أنيق",700],l5:["بيجاما زهرية",0],l6:["فستان صيفي مورّد",260],l7:["روب حمّام",0],l8:["طقم سباحة",0]},ma=[["البيت",304,148],["السوق",-50,146],["القهوة",18,196],["البرج",50,12],["الساحة",-50,34],["سوبرماركت",-56,66],["المعرض",112,-120],["الكازية",160,-104],["الشرطة",38,-126],["الدولاب",110,246],["المارينا",146,246],["المطار",-20,-262],["المنارة",-358,226],["قمة الجبل",-345,-14]],Ws={food:{n:"توصيل طلبات",d:"ثلاث طلبات من أبو سمير، والسيارة من عنده",pay:240},taxi:{n:"سواقة تاكسي",d:"وصّل ثلاث ركاب بأي سيارة معك",pay:320},fly:{n:"طرد جوي",d:"مرّ بالطيارة من الحلقات وارجع للمطار",pay:700}},Qi=(i,t,e,n=3)=>({at:[i,t,e],r:n}),ge=[{n:"أول صبح",who:"أم سمير، الجارة",say:"صباح الخير يا حلوين! البيت الجديد نوّر فيكم. افطروا منيح، نهاركم طويل.",pay:300,steps:[{t:"روحوا عالمطبخ، ورا الأسهم",...Qi(300,4.3,160.6,2.6)},{t:"اطبخوا فطور أو خدوا شي من البراد",at:[301.6,4.3,159.4],ev:"eat"}]},{n:"قهوة قبالة البحر",who:"أم سمير",say:"إذا بدكم تعرفوا المدينة، ابدوا من الكورنيش. اطلبوا تاكسي من التلفون.",pay:350,steps:[{t:"روحوا على قهوة الكورنيش",...Qi(18,4.18,192,7)},{t:"اشربوا قهوة",at:[18,4.18,188.4],ev:"coffee"},{t:"اقعدوا جنب بعض على مقعد أو كرسي",ev:"sit2"}]},{n:"أول شغل",who:"أبو سمير",say:"الولد اللي بيوصّل طلباتي نايم! بتوصلوا ثلاث طلبات؟ السيارة عليّ والأجرة محرزة.",pay:950,steps:[{t:"روحوا على محل أبو سمير بالسوق",...Qi(-28,4.15,181.5,6),go:"food"},{t:"وصّلوا الطلبات",ev:"job:food",job:"food"}]},{n:"سيارتنا",who:"أبو سمير",say:"بهيك شغل بتستاهلوا سيارة إلكم. المعرض شمال المدينة، وأرخص وحدة بـ 2600.",pay:250,steps:[{t:"روحوا على معرض السيارات",...Qi(116,4.18,-124,10)},{t:"اشتروا أول سيارة",at:[119.2,4.18,-126],ev:"car"},{t:"خدوا لفة بسيارتكم الجديدة لحد المارينا",...Qi(146,4,240,14)}]},{n:"رقصة بالساحة",who:"رسالة بدون اسم",say:"الليلة الكشك بالساحة فاضي، والأضوية شغالة. مين فيكم بيعرف يرقص؟",pay:300,steps:[{t:"روحوا على الكشك بنص الحديقة",...Qi(-50,4.5,-10,5),both:1},{t:"ارقصوا سوا (زر القلب)",at:[-50,4.5,-10],ev:"posed:dance"}]},{n:"فوق المدينة",who:"بياع البوظة",say:"بيقولوا اللي بيوصل لفوق الدولاب وبيتمنى، أمنيته بتصير. بس لازم اثنين.",pay:300,steps:[{t:"اركبوا دولاب الهوا عالرصيف",at:[110,4.15,260.8],ev:"wheel"},{t:"استنوا لتوصلوا لفوق",ev:"top"},{t:"انزلوا، وبوسة على الرصيف (زر القلب)",ev:"posed:kiss"}]},{n:"القفزة",who:"نادي مرسى الورد للمظلات",say:"البرج 80 متر، والمظلة جاهزة. القلب القوي بس.",pay:600,steps:[{t:"ادخلوا البرج واطلعوا بالأسانسير",...Qi(50,84.75,-4,9)},{t:"اقفزوا من طرف المنصة",at:[58.5,84.75,-5],ev:"jump"},{t:"افتحوا المظلة وانزلوا بالسلامة",ev:"land"}]},{n:"امسك حرامي",who:"الضابط ليث",say:"حرامي سرق محل المجوهرات وهرب بسيارة سودا. دورياتنا بعيدة، بتقدروا تلحقوه؟",pay:1400,steps:[{t:"روحوا على محل المجوهرات",...Qi(67,4.18,200,12)},{t:"الحقوا السيارة السودا وخليكم لازقين فيها",ev:"thief",thief:1}]},{n:"على جناح الريح",who:"كابتن سلمى",say:"عندي طيارة صغيرة وطريق بالسما كله حلقات. تعالوا نشوف مين قلبه مع الريح.",pay:1300,steps:[{t:"روحوا على المطار",...Qi(-20,5,-276,14)},{t:"اركبوا الطيارة ومرّوا من الحلقات",ev:"job:fly",job:"fly"}]},{n:"السؤال",who:"أم سمير",say:"أنا شفت كثير ناس بهالمدينة، بس مثلكم ما شفت. القمة وقت الغروب، وخاتم بالجيبة. الباقي عليكم.",pay:2e3,steps:[{t:"اشتروا خاتم من محل المجوهرات",at:[67,4.18,193.6],ev:"ring"},{t:"اطلعوا على قمة الجبل",...Qi(-358,72.86,0,9),both:1},{t:"استنوا الغروب",at:[-361,72.86,0],ev:"sunset"},{t:"هلأ. اطلب إيدها (زر القلب)",at:[-361,72.86,0],ev:"posed:propose"}]}],bo=[[-90,45,-276],[-230,75,-230],[-300,95,-110],[-250,100,60],[-130,85,190],[30,70,285],[200,80,250],[300,85,110],[290,75,-80],[190,55,-240]],ga=["معارف","أصحاب","قراب","حبايب","روحين بروح"];var Ai=Math.sin,ai=Math.cos,xs=(i,t)=>st(i.x-t.x,i.z-t.z),qs=i=>Math.random()*i|0,Lf={hug:"حضن",kiss:"بوسة",cheek:"بوسة عالخد",dance:"رقصة",five:"كفّك",selfie:"سيلفي",propose:"اطلب إيدها",shower:"ناخد دش سوا"},i0=()=>({v:0,off:0,money:1500,wear:{h:"h1",l:"l1"},own:["h1","l1"],cars:[],cid:1,bag:{},ring:0,wed:0,m:0,s:0,love:0,job:null,need:{h:[80,80,90],l:[80,80,90]}}),yh=class extends fh{constructor(t){super(t),this.folk=Om(this.W,this.pts),this.awk=!0,this.soc=new xh(this),this.S=i0(),this.S.off=7.2-Date.now()/12e4%24,this.sellers=this.pts.filter(e=>e.seller).map((e,n)=>({id:"s"+n,i:n,tag:"n"+[1,3,6,0,7,2,4,5][n%8],x:e.seller[0],y:e.seller[1],z:e.seller[2],h:e.seller[3]*Math.PI/180,t:e.t,tint:[.5+n*.37%1*.4,.4+n*.61%1*.4,.4+n*.83%1*.4,.7]})),this.fwT=0,this.ask_=null,this.seenT=0,this.arr=0,this.shake=0,this.net=null,this.props=[],this.saveT=0}g(t){return t.replace(/\[([^\]/]*)\/([^\]]*)\]/g,(e,n,s)=>this.me==="h"?n:s)}begin(t,e){this.me=t,e&&(this.S={...i0(),...e});let n=this.S;n.job=null,n.m<ge.length&&n.s>0&&!ge[n.m].steps[n.s].at&&(n.s=Math.max(0,n.s-1)),this.spawn();let s=this.W.W.show;["sport","suv","coupe","hatch"].forEach((r,a)=>this.veh.push(An("s"+a,r,Si[[0,3,5,7][a]],...s[a],{I:this.models.info[r],own:"show",wh:a%3})));for(let r of"hl"){let a=this.P[r],o=n.need[r]||[80,80,90];[a.f,a.w,a.e]=o,a.tag=n.wear[r],Object.assign(a,n.m===0?{x:r==="h"?294:293.4,y:4.3,z:r==="h"?162.6:163.9,h:1.75}:{x:r==="h"?298.6:300,y:4.15,z:151,h:Math.PI})}}op(t,...e){this.host||this.solo?this.apply(t,e):this.net.send("o",[t,e])}apply(t,e){let n=this.S,s=this["op_"+t];s&&(s.apply(this,e),n.v++,this.dirty=1,this.syncS())}syncS(){!this.solo&&this.host&&this.net&&this.net.send("s",this.packS())}packS(){return{...this.S,w:this.wanted,need:void 0}}tell(t,e){this.ui.toast(this.g(t)),!this.solo&&this.net&&this.net.send("toast",t)}toast(t){this.ui.toast(this.g(t))}op_money(t){this.S.money=Math.max(0,this.S.money+t)}op_buy(t,e,n,s){let r=this.S;if(!(r.money<n)){if(r.money-=n,t==="wear"&&(r.own.push(e),r.wear[e[0]]=e),t==="car"){let a={id:r.cid++,t:e,c:s},o=this.spot(118,-112);Object.assign(a,{x:o[0],y:o[1],z:o[2],h:o[3]}),r.cars.push(a),this.owned(),this.emitAll("car"),this.tell("مبروك السيارة! مصفوفة برا المعرض")}if(t==="ring"&&(r.ring=1,this.emitAll("ring")),t==="bag"&&(r.bag[e]=(r.bag[e]||0)+(s||1)),t==="fuel"){let a=this.getV(e);a&&(a.fuel=1,this.sendV(a,1))}}}op_bag(t,e){this.S.bag[t]=Math.max(0,(this.S.bag[t]||0)+e)}op_wear(t){this.S.wear[t[0]]=t,this.S.day&&delete this.S.day[t[0]]}op_dress(t,e){let n=this.S,s=n.day||(n.day={});e?(s[t]||(s[t]=n.wear[t]),n.wear[t]=t+e):s[t]&&(n.wear[t]=s[t],delete s[t])}dress(t,e){if(e){if(Vn(t.k+e).catch(()=>{}),this.S.wear[t.k]===t.k+e)return}else if(!(this.S.day&&this.S.day[t.k]))return;this.op("dress",t.k,e||0)}mineK(){return this.solo?[this.p,this.q]:[this.p]}bed(t){super.bed(t),(t.k===this.me||this.bot(t.k))&&this.dress(t,5)}stand(t){let e=t.mode==="bed";super.stand(t),e&&(t.k===this.me||this.bot(t.k))&&this.dress(t,0)}atHome(t){return t.x>286.5&&t.x<305.5&&t.z>157.5&&t.z<174.6&&t.y>4}poseOrigin(t){return t==="shower"?{x:_e.x,y:_e.y,z:_e.z,h:0}:super.poseOrigin(t)}startPose(t,e,n){if(t!=="shower")return super.startPose(t,e,n);this.setHold(null,1),this.fade(()=>{for(let s of this.mineK())this.dress(s,8),Vn(s.k+7).catch(()=>{});super.startPose(t,e,n+.6)}),this.snd("splash",.3,_e)}dry(t){t.x=302.7,t.z=_e.z+(t.k==="l"?.5:-.5),t.y=7.5,t.h=-1.57,t.wet=.7,t.e=Math.min(100,t.e+25),this.dress(t,7)}shower1(){let t=this.p;this.setHold(null),Vn(t.k+7).catch(()=>{}),this.fade(()=>{this.dress(t,8),t.x=_e.x,t.y=_e.y,t.z=_e.z,t.h=-1.57,this.busy(t,"stand",8,null,()=>{this.dry(t),this.toast("نعيماً!")}),t.shw=1})}steam(t){let e=this.pose&&this.pose.n==="shower"&&this.now()>this.pose.t0,n=["h","l"].some(r=>{let a=this.P[r];return a.mode==="busy"&&st(a.x-_e.x,a.z-_e.z)<.4}),s=e||n;if(this.stm=(this.stm||0)+((s?1:0)-(this.stm||0))*(1-Math.exp(-t*(s?.9:.5))),!!s){for(let r of this.mineK())st(r.x-_e.x,r.z-_e.z)<1&&(r.wet=Math.min(1,r.wet+t*.4));for(let r=0,a=Math.min(5,t*90+Math.random())|0;r<a;r++)this.fx.push({t:"w",x:_e.x+.12+(Math.random()-.5)*.3,y:9.72,z:_e.z+(Math.random()-.5)*.36,vx:(Math.random()-.6)*.5,vy:-2.6,vz:(Math.random()-.5)*.6,l:.42,s:.02});Math.random()<t*9&&this.fx.push({t:"m",x:_e.x+(Math.random()-.5)*.8,y:7.8+Math.random()*1.2,z:_e.z+(Math.random()-.5)*1.1,vx:-.05,vy:.22,vz:0,l:3.2,s:.22}),this.shT=(this.shT||0)-t,this.shT<=0&&(this.shT=1.1,this.snd("shower",.35,{x:_e.x,y:9,z:_e.z}))}}op_tale(t,e,n,s,r){let a=this.S,o=a.tales||(a.tales={});(o[t]||0)===e&&(o[t]=e+1,a.money+=n||0,r&&(a.bag[r]=Math.max(0,(a.bag[r]||0)-1)),s&&this.op_love(s))}op_time(t){let e=this.hour(),n=t-e;n<0&&(n+=24),this.S.off=(this.S.off+n)%24}op_sleep(){this.op_time(7),this.P.h.e=this.P.l.e=100,this.solo||this.net.send("slept",1)}op_love(t){let e=ga[this.lv()];this.S.love+=t,ga[this.lv()]!==e&&this.tell("صرتوا: "+ga[this.lv()])}lv(){let t=this.S.love;return t<5?0:t<15?1:t<35?2:t<80?3:4}op_step(t,e){let n=this.S;if(n.m!==t||n.s!==e)return;let s=ge[t];++n.s>=s.steps.length&&(n.s=0,n.m++,n.money+=s.pay,this.done(t),this.solo||this.net.send("done",t)),this.startStep()}op_job(t){this.setJob(t)}op_jobi(t){let e=this.S.job;if(!(!e||e.i!==t))if(++e.i>=e.L.length){let n=this.now()-e.t0>e.lim,s=Math.round(Ws[e.k].pay*(n?.6:1));this.S.money+=s,this.S.job=null,this.tell(n?"خلص الشغل، بس تأخرتوا. +"+s:"شغل نظيف! +"+s),this.emitAll("job:"+e.k),e.k==="food"&&this.dropJobCar()}else this.tell(e.k==="fly"?"":e.k==="taxi"?e.i%2?"الراكب طلع، وصّله":"وصل الراكب. اللي بعده":"وصل الطلب. كمان "+(e.L.length-e.i))}op_nojob(){this.S.job&&this.S.job.k==="food"&&this.dropJobCar(),this.S.job=null}op_wed(){this.S.wed=1}setJob(t){let e=[],n=()=>{let s=qs(4),r=qs(4),a=[-200,-100,0,100][s]+50,o=[-160,-60,40,140,220][qs(5)];return[a+qs(30)-15,4.1,o+(o>200?-7.4:7.4)]};if(t==="food"){let s=[-28,0,180];for(let r=0;r<3;r++){let a;for(let o=0;o<30&&(a=n(),!(st(a[0]-s[0],a[2]-s[2])>90));o++);e.push(a),s=a}}else if(t==="taxi"){let s=this.P.h;s=[s.x,0,s.z];for(let r=0;r<6;r++){let a;for(let o=0;o<30;o++){a=n();let l=st(a[0]-s[0],a[2]-s[2]);if(l>(r%2?130:40)&&(r%2||l<260))break}e.push(a),s=a}}else e.push(...bo.map((s,r)=>s),[-20,5,-286]);this.S.job={k:t,L:e,i:0,t0:this.now(),lim:t==="food"?420:t==="taxi"?600:500},t==="food"&&this.jobCar()}spot(t,e){let n=null,s=1e9;for(let r of this.W.W.park){if(this.veh.some(o=>st(o.x-r[0],o.z-r[2])<3.4))continue;let a=st(r[0]-t,r[2]-e);a<s&&(s=a,n=r)}return n||[t,4,e,0]}jobCar(){if(this.getV("j0"))return;let t=this.spot(-28,200),e=An("j0","hatch","#f0a010",t[0],t[1],t[2],t[3],{I:this.models.info.hatch,own:"us",wh:0});this.veh.push(e),!this.solo&&this.host&&this.net.send("jc",[t,1])}dropJobCar(){setTimeout(()=>{let e=this.getV("j0");if(e){for(let n of"hl")this.P[n].veh==="j0"&&(n===this.me||this.bot(n))&&this.exit(this.P[n]);this.veh=this.veh.filter(n=>n!==e)}},2500),!this.solo&&this.host&&this.net.send("jc",[0,0])}startStep(){let t=this.S,e=ge[t.m];if(!e)return;let n=e.steps[t.s];n.job&&(!t.job||t.job.k!==n.job)&&this.setJob(n.job),n.thief&&this.spawnThief()}done(t){let e=ge[t];this.ui.done(e,ge[t+1]),this.snd("win",.7),t===9&&(this.fwT=16)}emit(t,e){if(t==="posed"){if(this.op("love",e==="five"||e==="selfie"?1:e==="propose"?20:2),this.hearts(e),e==="propose"&&(this.op("wed"),this.fwT=14),e==="shower"){let n=this.mineK();for(let s of n)this.dress(s,7);this.fade(()=>{for(let s of n)this.dry(s)}),this.toast("نعيماً لاثنينكم!")}if(t="posed:"+e,this.me!=="h"&&!this.solo)return}t==="land"&&e&&e.w==="water"&&this.op("love",0),this.check(t)}emitAll(t){this.check(t)}check(t){let e=this.S,n=ge[e.m];if(!n)return;let s=n.steps[e.s];(s.ev===t||s.ev==="eat"&&t==="coffee")&&this.op("step",e.m,e.s)}hearts(t){let e=this.P.h,n=this.P.l;if(t!=="five")for(let s=0;s<12;s++)this.fx.push({t:"h",x:(e.x+n.x)/2+(Math.random()-.5)*.7,y:e.y+1.5+Math.random()*.4,z:(e.z+n.z)/2+(Math.random()-.5)*.7,vx:0,vy:.5+Math.random()*.5,vz:0,l:1.6+Math.random(),s:.05+Math.random()*.05})}eat(t,e=this.p){let n=xn[t],s=()=>{e.f=tt(e.f+n.f,0,100),e.w=tt(e.w+n.w,0,100),e.e=tt(e.e+(n.e||0),0,100),e.item=null,e.k===this.me&&this.emit(t==="coffee"?"coffee":"eat")},r=n.act==="eat"?5.1:3.3;e.mode==="sit"?(e.act=n.act,e.at=0,e.bd=r,e.item=n.item,e.cb=s):e.mode==="foot"?this.busy(e,n.act,r,n.item,s):s(),this.snd(n.act==="eat"?"eat":"sip",.4,e)}buyFood(t){let e=xn[t],n=xs(this.p,this.q)<7,s=e.pr*(n?2:1);if(this.S.money<s)return this.toast("المصاري ما بتكفي");this.op("money",-s),this.snd("cash",.5),this.eat(t),n&&(this.solo?this.eat(t,this.q):this.net.send("treat",t))}acts(){let t=this.p,e=this.q,n=[],s=(u,f,d,m)=>n.push({id:u,n:this.g(f),fn:d,big:m});if(this.hl=null,this.pose||t.mode==="busy"||t.mode==="cell")return n;let r=this.S;if(t.mode==="dive")return s("chute","افتح المظلة",()=>{t.mode="chute",t.op=0,this.snd("chute",.8,t)},1),n;if(t.mode==="chute")return n;if(t.mode==="car"){let u=this.getV(t.veh);if(!u)return n;let f=st(u.vx,u.vz),d=u.t==="plane"&&!u.gnd&&u.y-this.W.floor(u.x,u.z,u.y,1)>25;if((f<5||d)&&s("exit",d?"نط بالمظلة":"انزل",()=>{this.exit(t)},1),t.si===0){if(u.t!=="plane"&&u.t!=="boat"){for(let m of this.pts)if(m.t==="fuel"&&st(m.p[0]-u.x,m.p[2]-u.z)<5&&u.fuel<.95){let x=Math.ceil((1-u.fuel)*60);s("fuel","عبّي بنزين "+x,()=>{if(r.money<x)return this.toast("المصاري ما بتكفي");u.fuel=1,this.op("money",-x),this.snd("cash",.5)});break}}u.t!=="plane"&&u.t!=="boat"&&s("horn","زمور",()=>{this.snd("horn",.6,u),this.soc.crowd("horn",u.x,u.z,15),this.net&&!this.solo&&this.net.send("horn",u.id)})}return n}if(t.mode==="wheel")return this.cabP(t.cab)[1]<14?s("exit","انزلوا من الدولاب",()=>this.offWheel(),1):s("hug","بوسة بالهوا",()=>{this.hearts("kiss"),this.op("love",1)},0),n;if(t.mode==="sit"||t.mode==="bed"){if(s("stand","قوم[/ي]",()=>{this.stand(t)},1),t.mode==="sit"){for(let u in r.bag)if(r.bag[u]>0&&xn[u]&&t.act!=="eat"&&t.act!=="drink"){s("b"+u,xn[u].n,()=>{this.op("bag",u,-1),this.eat(u)});break}}return n}let a=null,o=3.3;for(let u of this.veh){if(Math.abs(u.y-t.y)>2.6)continue;let f=u.I,d=ai(u.h),m=Ai(u.h),x=t.x-u.x,p=t.z-u.z,g=Math.abs(x*d-p*m)-(u.t==="plane"?1:f.W/2),_=Math.abs(x*m+p*d)-f.L/2,y=st(Math.max(0,g),Math.max(0,_)),M=u.t==="boat"?3.2:1.9;y<M&&y<o&&(o=y,a=u)}if(a){let u=a;if(this.hl=u.id,u.own==="show")s("cars","سيارات للبيع",()=>this.ui.cars(),1);else{let f=u.I.seats.findIndex((m,x)=>x?!u.pas[x]:!u.drv),d=u.t==="plane"?"اركب الطيارة":u.t==="boat"?"اركب القارب":u.own==="x"?"خود[/ي] السيارة":"اركب[/ي]";f>=0&&Math.abs(st(u.vx,u.vz))<4&&s("car",f?"اركب[/ي] جنبه".replace("جنبه","جنب "+Se[e.k]):d,()=>{u.own==="x"&&!f&&(u.own="st",this.town.peds.filter(x=>st(x.x-t.x,x.z-t.z)<38).length?this.crime(1,"في ناس شافوك وأنت [بتسرق/بتسرقي] سيارة"):this.toast("ما حدا شافك... هالمرة")),this.enter(t,u,f),this.setHold(null)},1)}}if(t.mode==="swim")return n;let l=null,c=9,h=ks(this.hour());for(let u of this.pts){if(Math.abs(u.p[1]-t.y)>1.6||u.occ&&h)continue;let f=st(u.p[0]-t.x,u.p[2]-t.z),d={sofa:1.5,bench:1.35,seat:1.15,sunbed:1.5,bed:2.2,dance:4,cars:4,summit:5,airport:4,parcel:4,wheel:4,chute:4,cafe:2.6,market:3,fuel:0,exitcar:0,marina:0,lighthouse:6,police:3}[u.t],m=d===void 0?2.2:d;if(f<m&&f/m<c){if("bench seat sofa sunbed".includes(u.t)&&e.mode==="sit"&&e.seat&&u.t!=="bench"&&st(e.seat.x-u.p[0],e.seat.z-u.p[2])<.2)continue;c=f/m,l=u}}if(l&&this.ptAct(l,s),this.soc.acts(s,!!a),this.inLift(t)&&!this.lift.dir){let u=this.lift.y<40;s("lift",u?"اطلع لفوق":"انزل لتحت",()=>this.goLift(u?1:-1),1)}return this.mark&&!this.wanted&&!this.S.job&&st(this.mark.x-t.x,this.mark.z-t.z)>130&&r.money>=15&&t.mode==="foot"&&!a&&s("goal","تاكسي لهناك، 15",()=>{let u=this.mark,f=this.stop(u);this.taxi(f[0],f[1])}),xs(t,e)<2.4&&Math.abs(t.y-e.y)<1&&e.mode==="foot"?s("love","♥",()=>this.ui.love(),2):this.hold&&e.mode==="foot"&&s("hand","اترك الإيد",()=>this.setHold(null)),n}ptAct(t,e){let n=this.p,s=this.S,r=()=>{this.setHold(null),this.sit(n,t)};switch(t.t){case"fruit":case"spice":case"sweets":case"falafel":case"cafe":case"icecream":e("shop",vh[t.t].n,()=>this.ui.shop(t.t),1);break;case"cloth":case"clothes":e("wear","ملابس",()=>this.ui.wear(1),1);break;case"wardrobe":e("wear","الخزانة",()=>this.ui.wear(0),1);break;case"jewel":e("jewel","مجوهرات",()=>this.ui.jewel(),1);break;case"market":e("market","تسوّق",()=>this.ui.market(),1);break;case"cars":e("cars","سيارات للبيع",()=>this.ui.cars(),1);break;case"police":e("police",this.q.mode==="cell"?"ادفع كفالة 100":"مركز الشرطة",()=>{if(this.q.mode==="cell"){if(s.money<100)return this.toast("ما معك 100");this.op("money",-100),this.solo?this.free(this.q):this.net.send("free",1),this.toast("طلع! المرة الجاي [أهدى/أهدى]")}else this.toast(this.wanted?"أنت مطلوب وجاي برجليك؟":"الضابط ليث: كل شي هادي، سوقوا على مهلكم")},1);break;case"sofa":case"bench":case"seat":e("sit",t.bal?"اقعد[/ي] قبال البحر":"اقعد[/ي]",r,1);break;case"sunbed":e("sit","تمدد[/ي]",r,1);break;case"tv":break;case"fridge":e("fridge","خود[/ي] من البراد",()=>this.ui.fridge(),1);break;case"cook":e("cook","اطبخ[/ي]",()=>{this.busy(n,"talk",4.5,null,()=>{this.eat("meal"),xs(n,this.q)<9&&(this.solo?this.eat("meal",this.q):this.net.send("treat","meal"))}),this.toast("ريحة الأكل عبّت البيت"),this.snd("fry",.5,n)},1);break;case"bed":e("bed","نامو جنب بعض",()=>{this.setHold(null),this.fade(()=>{this.bed(n),this.slT=0}),!this.solo&&this.q.mode!=="bed"&&this.net.send("toast",Se[this.me]+" عالسرير وبيستناك تنامو سوا")},1);break;case"shower":xs(n,this.q)<4&&this.q.mode==="foot"&&Math.abs(n.y-this.q.y)<1&&e("shw2","دش سوا",()=>{this.solo&&this.tp(this.q,n.x-.8,n.y,n.z),this.ask("shower")},1),e("shower","دش لحالك",()=>this.shower1(),xs(n,this.q)<4?0:1);break;case"dance":e("dance","ارقصوا",()=>this.ask("dance"),1);break;case"lift0":!this.lift.dir&&this.lift.y>40&&e("lift","نادي الأسانسير",()=>this.goLift(-1),1);break;case"lift1":!this.lift.dir&&this.lift.y<40&&e("lift","نادي الأسانسير",()=>this.goLift(1),1);break;case"chute":e("jump","اقفز[/ي] بالمظلة",()=>this.leap(t),1);break;case"wheel":e("wheel","اركبوا الدولاب، 10",()=>{s.money<10||(this.op("money",-10),this.setHold(null),n.mode="wheel",n.cab=this.lowCab(),!this.solo&&this.q.mode==="wheel"&&(n.cab=this.q.cab),n.act="chair",n.top=0,this.emit("wheel"))},1);break;case"airport":e("fly","شغل طيران",()=>this.ui.jobs(),1);break;case"parcel":e("fly","شغل طيران",()=>this.ui.jobs(),1);break;case"summit":{let a=this.hour();(a<17.3||a>18.9)&&e("sun","استنوا الغروب",()=>this.fade(()=>this.op("time",17.6)),1);break}case"fountain":e("coin","ارمي ليرة وتمنى",()=>{s.money&&(this.op("money",-1),this.splash(n.x+Ai(n.h)*1.2,4.52,n.z+ai(n.h)*1.2,.5),this.toast(["وصلت الأمنية","النافورة حفظت السر","المي ضحكت"][qs(3)]))});break;case"lighthouse":break}}offWheel(){let t=()=>{for(let e of"hl"){let n=this.P[e];n.mode==="wheel"&&(e===this.me||this.bot(e))&&this.tp(n,109.6+(e==="l"?.9:0),4.15,258.4,Math.PI)}};this.fade(t)}leap(t){let e=this.p,n=jt(e.h);this.setHold(null),((r,a)=>{let o=t.p[1];Object.assign(r,{x:t.p[0]+Ai(t.h)*(2+a),y:o+1.2,z:t.p[2]+ai(t.h)*(2+a),h:t.h,vy:3,sp:6,mode:"dive",act:null,op:0,fly:!1})})(e,1.6),this.emit("jump"),this.snd("wind",.6,e)}goLift(t){let e=this.now();this.setLift(t,e),this.solo||this.net.send("lift",[t,e])}setLift(t,e){this.lift.dir=t,this.lift.t0=e,this.snd("lift",.5,{x:50,y:this.lift.y,z:1})}ask(t){let e=this.p,n=this.q;if(xs(e,n)>3.2||n.mode!=="foot"||e.mode!=="foot")return this.toast("قرّبوا على بعض أول");if(t==="propose"&&!this.S.ring)return this.toast("الخاتم من محل المجوهرات أول");if(t==="hold"){if(this.hold)return this.setHold(null);this.solo?this.setHold(this.me):(this.net.send("ask","hold"),this.askT=8,this.toast("سألت "+Se[n.k]));return}if(this.solo){let s=this.poseOrigin(t);this.startPose(t,s,this.now()+.05)}else this.net.send("ask",t),this.askT=8,this.toast("سألت "+Se[n.k]+"...")}answer(t,e){if(!e){this.net.send("no",t);return}if(t==="hold"){let r=this.me==="h"?"l":"h";this.setHold(r);return}let n=this.poseOrigin(t),s=this.now()+.35;this.net.send("pose",[t,n,s]),this.startPose(t,n,s)}stop(t){let e=[t.x,t.z],n=70;for(let s of ma){let r=st(s[1]-t.x,s[2]-t.z);r<n&&(n=r,e=[s[1],s[2]])}return e}where(){let t=this.p;if(t.mode==="car"){let s=this.getV(t.veh);if(s&&s.t==="plane"&&!s.gnd)return"بالسما"}if(t.mode==="swim"||this.W.ground(t.x,t.z)<-.3&&t.y<3&&t.mode!=="foot")return"بالبحر";if(t.x>280&&t.z>140&&t.z<206&&t.x<322)return"البيت";let e=null,n=60;for(let s of ma){let r=st(s[1]-t.x,s[2]-t.z);r<n&&(n=r,e=s[0])}return e||(t.x<-210?"طريق الجبل":t.z<-170?"طريق المطار":t.x>210?"حي البيت":t.z>226?"الشط":"وسط المدينة")}setHold(t,e){this.hold!==t&&(this.hold=t,!e&&!this.solo&&this.net&&this.net.send("hold",t))}op_crime(t,e,n){let s=this.wanted||(this.wanted={n:0,who:e,t:0});if(s.who=e,s.n=Math.min(3,s.n+t),s.t=0,this.tell((this.solo||e===this.me?"":Se[e]+": ")+n+". الشرطة عم تدوّر"),this.seenT=0,this.town.cops.length<s.n)for(let r=this.town.cops.length;r<s.n;r++)this.town.addCop(this.P[e]);this.syncS()}tgt(t){let e=this.P[t];if(e.mode==="car"){let n=this.getV(e.veh);if(n)return{x:n.x,y:n.y,z:n.z,v:st(n.vx,n.vz)}}return{x:e.x,y:e.y,z:e.z,v:e.sp}}police(t){let e=this.wanted;if(!e){this.town.cops.length&&(this.clT=(this.clT||0)+t)>4&&(this.town.cops.length=0,this.clT=0);return}this.clT=0;let n=this.tgt(e.who),s=this.P[e.who],r=!1,a=99;for(let o of this.town.cops){let l=st(o.x-n.x,o.z-n.z);Math.abs(n.y-o.y)<9&&l<75&&(l<14||this.town.clear(o,n))&&(r=!0),Math.abs(n.y-o.y)<4&&(a=Math.min(a,l))}if(r?e.t=0:e.t+=t,e.see=r?1:0,a<9.5&&n.v<1.6&&s.mode!=="cell"){if(this.arr+=t,this.arr>2.4){this.arr=0,this.bust(e);return}}else this.arr=Math.max(0,this.arr-t);e.t>20&&(this.wanted=null,this.tell("ضيّعتوا الشرطة. خليكم هاديين"),this.syncS()),(this.wsT=(this.wsT||0)+t)>1&&(this.wsT=0,this.solo||this.net.send("w",this.wanted))}bust(t){let e=100*t.n;this.op_money(-e),this.wanted=null,this.S.v++;let n=t.who;n===this.me||this.bot(n)?this.jail(this.P[n],e):this.net.send("jail",e),!this.solo&&n===this.me&&this.net.send("toast",Se[n]+" انمسك! تقدر تطلعه بكفالة من المركز"),this.syncS()}jail(t,e){this.setHold(null),this.fade(()=>{this.tp(t,28+(t.k==="l"?.8:0),4.18,-142,0),t.mode="cell",t.act="sleepsit",t.ct=14,this.solo&&this.tp(this.q,38,4.18,-132.5,Math.PI)}),this.ui.big("انمسكت","غرامة "+e+"، وقعدة قصيرة"),this.snd("jail",.6)}free(t){this.tp(t,38,4.18,-133,0),t.act=null}spawnThief(){let[t,e]=Ki(3,3),n=this.models.info.sport,s=An("thief","sedan","#14161a",97.1,4,190,0,{I:this.models.info.sedan,npc:1,wh:1,drv:"n"});s.hp=6,s.path=[],this.thief=s}stepThief(t){let e=this.thief;if(!e)return;let n=ge[this.S.m]&&ge[this.S.m].steps[this.S.s];if(!n||!n.thief){this.thief=null;return}let s=["h","l"].map(c=>this.tgt(c)),r=Math.min(...s.map(c=>st(c.x-e.x,c.z-e.z)));if(!e.path.length){let c=da(e.x,e.z),h;for(let u=0;u<12;u++){h=[qs(5),qs(5)];let f=Ki(...h);if(st(f[0]-s[0].x,f[1]-s[0].z)>130)break}e.path=Cf(c,h),e.path.length>1&&e.path.shift()}let a=Ki(...e.path[0]);st(a[0]-e.x,a[1]-e.z)<12&&e.path.shift();let o=re(Math.atan2(a[0]-e.x,a[1]-e.z)-e.h),l=Math.abs(o)>.45?6:r>60?7:12.5-(6-e.hp)*.8;e.rv>0?(e.rv-=t,Bs(e,e.I,{t:-1,s:-Math.sign(o),b:0},t,this.W,this.veh)):(Bs(e,e.I,{t:e.v>l+2?-.8:e.v>l?0:1,s:tt(o*1.7,-1,1),b:0},t,this.W,this.veh.concat(this.town.cars)),Math.abs(e.v)<.7?(e.sk=(e.sk||0)+t,e.sk>1&&(e.sk=0,e.rv=1)):e.sk=0),r<9&&(e.hp-=t),e.imp>3&&(e.hp-=.8),e.hp<=0&&(this.thief=null,this.tell("وقفتوه! الضابط ليث استلمه"),this.emitAll("thief"))}target(){let t=this.S,e=t.job;if(this.obj=null,this.mark=null,e){let r=e.L[e.i];if(r){this.mark={x:r[0],y:r[1],z:r[2],r:6};let a=Math.max(0,e.lim-(this.now()-e.t0));if(this.obj=[Ws[e.k].n,e.k==="fly"?e.i<e.L.length-1?"مرّ من الحلقة "+(e.i+1)+" من "+(e.L.length-1):"انزل بالمطار":e.k==="taxi"?e.i%2?"وصّل الراكب":"خود الراكب":"سلّم الطلب "+(e.i+1)+" من 3",a],e.k==="food"){let o=this.getV("j0");o&&!o.drv&&this.p.veh!=="j0"&&xs(this.p,o)>5&&e.i===0&&(this.mark={x:o.x,y:o.y,z:o.z,r:4},this.obj[1]="سيارة التوصيل الصفرا مستنيتكم")}if(e.k==="fly"){let o=this.p.mode==="car"&&this.getV(this.p.veh);if(!(o&&o.t==="plane")){let l=this.getV("a0");this.mark={x:l.x,y:l.y,z:l.z,r:5},this.obj[1]="اركبوا الطيارة"}}}return}let n=ge[t.m];if(!n)return;let s=n.steps[t.s];this.obj=[n.n,s.t],s.at&&(this.mark={x:s.at[0],y:s.at[1],z:s.at[2],r:s.r||3}),s.thief&&this.thief&&(this.mark={x:this.thief.x,y:this.thief.y,z:this.thief.z,r:4}),s.t.includes("البرج")&&this.p.y<40&&(this.mark={x:50,y:4.15,z:1.3,r:2})}progress(){let t=this.S,e=this.p,n=this.q,s=t.job;if(this.isAuth()){let r=(o,l,c)=>{let h=this.tgt(c);return st(h.x-o[0],h.z-o[2])<l&&Math.abs(h.y-o[1])<5?h:null};if(s){let o=s.L[s.i];if(s.k==="fly"){let l=this.veh.find(c=>c.t==="plane"&&c.drv);l&&(s.i<s.L.length-1?st(l.x-o[0],l.y-o[1],l.z-o[2])<15&&(this.op("jobi",s.i),this.snd("ding",.7)):l.gnd&&l.v<6&&Math.abs(l.z+286)<45&&Math.abs(l.x)<230&&this.op("jobi",s.i))}else for(let l of"hl"){let c=r(o,8,l);if(c&&c.v<3&&(s.k==="food"||this.P[l].mode==="car")){this.op("jobi",s.i),this.snd("ding",.6);break}}s&&this.now()-s.t0>s.lim*2.5&&!(ge[t.m]&&ge[t.m].steps[t.s].job)&&(this.op("nojob"),this.tell("الشغل انلغى، طوّلتوا كثير"))}let a=ge[t.m];if(a){let o=a.steps[t.s];if(!o.ev&&o.at){let l=r(o.at,o.r||3,"h"),c=r(o.at,o.r||3,"l");(o.both?l&&c:l||c)&&this.op("step",t.m,t.s)}else if(o.ev==="sunset"){let l=this.hour();l>17.2&&l<19&&this.op("step",t.m,t.s)}else o.ev==="sit2"&&e.mode==="sit"&&n.mode==="sit"&&xs(e,n)<2.8&&this.op("step",t.m,t.s);o.job&&!t.job&&this.startStep(),o.thief&&!this.thief&&this.spawnThief()}}if(e.mode==="wheel"&&this.cabP(e.cab)[1]>51&&!e.top&&(e.top=1,this.emit("top")),this.rings=s&&s.k==="fly"?bo.map((r,a)=>{let o=bo[a+1]||[-20,0,-286],l=bo[a-1]||[-20,0,-286];return{x:r[0],y:r[1],z:r[2],h:Math.atan2(o[0]-l[0],o[2]-l[2]),ok:a<s.i,on:a===s.i}}):null,this.extraP=[],s&&s.k==="taxi"&&!(s.i%2)){let r=s.L[s.i];this.extraP.push({id:"fare",tag:"n"+s.i%8,x:r[0],y:this.W.floor(r[0],r[2],5,.5),z:r[2],h:(r[2]>200,Math.PI),sp:0,act:"wave",idle:"stand"})}ge[t.m]&&ge[t.m].steps[t.s].thief}isAuth(){return this.solo||this.host}update(t,e){this.t+=t;let n=this.p,s=this.q;this.stepLift();let r=t>.034?2:1,a=t/r,o=this.camYaw,l=Ai(o),c=ai(o),h={x:l*e.y-c*e.x,z:c*e.y+l*e.x,r:e.r,d:e.d,ls:e.x,lu:e.y};for(let u=0;u<r;u++){this.mine(n,e,h,a),this.solo?this.companion(a):this.remote(s,a);for(let f of this.veh)f.drv||(f.free&&(Pm(f,f.I,a,this.W),f.free||this.sendV(f)),f.t==="boat"&&vf(f,a,at.uTime.value),f.t==="plane"&&!f.gnd&&f.y>1&&this.lost(f,a));if(this.isAuth()&&u===r-1){let f=this.wanted,d=t;this.town.step(d,this.now(),[this.tgtP("h"),this.tgtP("l")],this.veh.filter(m=>m.drv||m.free||m.used),f&&this.tgt(f.who)),this.events(this.town.ev),this.stepThief(d)}}this.isAuth()?this.police(t):this.town.interp(this.now(),t);for(let u of"hl"){let f=this.P[u];(u===this.me||this.bot(u))&&(this.rideLift(f),this.clock(f,t)),f.act==="phone"&&u===this.me&&!this.ui.open&&(f.up=null),f.tag=this.S.wear[u]}if(this.stepPose(),this.needs(t),this.progress(),this.target(),this.sleepy(t),this.fire(t),this.steam(t),this.awk=ks(this.hour()),this.soc.update(t),this.S.day&&(this.hmT=(this.hmT||0)+t)>.7){this.hmT=0;for(let u of this.mineK())this.S.day[u.k]&&u.mode!=="pose"&&u.mode!=="bed"&&!this.atHome(u)&&this.dress(u,0)}this.askT>0&&(this.askT-=t)}tgtP(t){let e=this.P[t],n=this.tgt(t);return{x:n.x,y:n.y,z:n.z,mode:e.mode}}mine(t,e,n,s){if(!this.pose){if(this.hold&&this.hold!==this.me&&!this.solo&&t.mode==="foot"){this.slave(t,this.q,s);return}switch(t.mode){case"foot":this.stepFoot(t,n,s);break;case"swim":this.stepSwim(t,n,s),t.nd&&(t.nd=0,this.toast("خلص النفس"));break;case"dive":case"chute":this.stepAir(t,n,s);break;case"car":t.si===0&&this.drive(t,{t:e.t,s:-e.x,b:e.b,u:e.y,th:e.th},s);break}if(t.mode==="car"){let r=this.getV(t.veh);r&&(t.x=r.x,t.y=r.y,t.z=r.z)}}}clock(t,e){if((t.mode==="busy"||t.mode==="sit"&&(t.act==="eat"||t.act==="drink"))&&(t.at+=e,t.at>t.bd)){let n=t.cb;t.cb=null,t.mode==="busy"?(t.mode="foot",t.act=null):t.act="chair",t.item=null,n&&n()}if(t.mode==="cell"&&(t.ct-=e,t.ct<=0&&(this.free(t),t.k===this.me&&this.toast("طلعت. سوق[/ي] على مهلك"))),this.q.mode==="car"&&t.mode==="car"&&t.k!==this.me){let n=this.getV(t.veh);n&&(t.x=n.x,t.y=n.y,t.z=n.z)}}lost(t,e){if(t.v=Math.max(20,t.v),t.p+=(-.5-t.p)*e,t.y-=14*e,t.x+=Ai(t.h)*t.v*e,t.z+=ai(t.h)*t.v*e,t.y<Math.max(0,this.W.ground(t.x,t.z))+1){let n=this.W.W.planes[+t.id[1]];Object.assign(t,{x:n[0],y:n[1],z:n[2],h:n[3],v:0,vx:0,vz:0,p:0,r:0,thr:0,gnd:!0})}}events(t){for(let e of t)e[0]==="horn"?this.snd("horn",.35,{x:e[1],y:4,z:e[2]}):e[0]==="hit"?(this.snd("thud",.6,{x:e[1],y:4,z:e[2]}),(e[4]==="h"||e[4]==="l")&&(e[5]>5?this.op_crime(1,e[4],"دعستوا واحد! قام الحمد لله"):this.tell("على مهلك، كنت رح تدعسه"))):e[0]==="bump"&&(this.snd("crash",tt(e[5]/16,.15,.8),{x:e[1],y:4,z:e[2]}),e[5]>5&&(e[4]==="h"||e[4]==="l")&&this.soc.crowd("bump",e[1],e[2],16,1),e[5]>9&&(e[4]==="h"||e[4]==="l")&&Math.random()<.5&&this.op_crime(1,e[4],"حادث وفي شهود"))}needs(t){let e=this.p;if(e.mode==="bed"||this.pose)return;let n=e.sp>4.5?1.8:1;e.f=Math.max(0,e.f-.07*t*n),e.w=Math.max(0,e.w-.09*t*n),e.e=Math.max(0,e.e-(e.mode==="sit"?-.4:.05)*t*n),e.e=Math.min(100,e.e);let s=e.f<12?"f":e.w<12?"w":e.e<10?"e":null;s!==this.nw&&(this.nw=s,s&&this.toast({f:"جوعان[/ة]؟ السوق مليان أكل",w:"عطشان[/ة]، اشرب[/ي] شي",e:"تعبان[/ة]، [ارتاح/ارتاحي] على كنباية أو نام[/ي]"}[s]))}sleepy(t){if(this.p.mode!=="bed"){this.slT=0;return}this.q.mode==="bed"&&(this.slT=(this.slT||0)+t,this.slT>6.5&&!this.slg&&this.isAuth()&&(this.slg=1,this.fade(()=>{this.op("sleep"),this.wake(),this.slg=0},"صباح الخير")))}wake(){let t=this.p;t.e=100,t.mode==="bed"&&this.stand(t),this.slT=0}fire(t){if(this.fwT<=0)return;let e=this.fwT;if(this.fwT-=t,Math.floor(e*1.6)!==Math.floor(this.fwT*1.6)){let n=this.p,s=this.camYaw+(Math.random()-.5)*1.2,r=45+Math.random()*35,a=n.x+Ai(s)*r,o=n.z+ai(s)*r,l=n.y+24+Math.random()*18,c=[[1,.75,.3],[1,.35,.5],[.5,.8,1],[.7,1,.6],[1,1,.9]][qs(5)];for(let h=0;h<46;h++){let u=Math.random()*2-1,f=Math.random()*6.283,d=11+Math.random()*3,m=Math.sqrt(1-u*u);this.fx.push({t:"f",c,x:a,y:l,z:o,vx:m*ai(f)*d,vy:u*d,vz:m*Ai(f)*d,l:1.6+Math.random()*.7,s:.28})}this.snd("boom",.5,{x:a,y:l,z:o})}}sendV(t,e){!this.solo&&this.net&&this.net.send("v",this.pv(t))}pv(t){let e=n=>Math.round(n*100)/100;return[t.id,e(t.x),e(t.y),e(t.z),Math.round(t.h*1e3)/1e3,e(t.p),e(t.r),e(t.v),e(t.st),e(t.thr||0),Math.round(t.fuel*1e3)/1e3,t.gnd?1:0,t.own==="st"?1:0,t.t,t.c]}gv(t,e){let n=this.getV(t[0]);if(!n){if(t[0][0]!=="o")return;n=An(t[0],t[13],t[14],t[1],t[2],t[3],t[4],{I:this.models.info[t[13]],own:"us"}),this.veh.push(n)}e?n.nt={x:t[1],y:t[2],z:t[3],h:t[4],p:t[5],r:t[6],v:t[7],t:performance.now()/1e3}:Object.assign(n,{x:t[1],y:t[2],z:t[3],h:t[4],p:t[5],r:t[6],v:0,vx:0,vz:0,free:0}),n.st=t[8],n.thr=t[9],n.fuel=t[10],n.gnd=!!t[11],t[12]&&(n.own="st")}snap(){let t=this.p,e=s=>Math.round(s*100)/100,n=t.mode==="car"&&t.si===0?this.getV(t.veh):null;return[t.mode,e(t.x),e(t.y),e(t.z),e(t.h),e(t.sp),t.act,e(t.at),t.veh,t.si,e(t.wet),e(t.dip),t.item,t.up,t.seat,t.fly?1:0,t.cab,e(t.op||0),e(t.tw||0),Math.round(t.f),Math.round(t.w),Math.round(t.e),t.wl||0,n?this.pv(n):0]}got(t){let e=this.q;if(e.n={x:t[1],y:t[2],z:t[3],h:t[4],sp:t[5],t:performance.now()/1e3},!this.pose){if(e.mode!==t[0]||e.veh!==t[8]){if(e.mode==="car"&&this.out(e),t[0]==="car"){let n=this.getV(t[8]);if(n)e.veh=t[8],e.si=t[9],t[9]?n.pas[t[9]]=e.k:(n.drv=e.k,n.free=0),this.snd("door",.4,n);else return}else e.veh=null;(st(e.x-t[1],e.z-t[3])>6||t[0]!=="foot")&&(e.x=t[1],e.y=t[2],e.z=t[3]),e.mode=t[0],t[15]&&!e.fly&&(e.jt=0)}t[15]&&!e.fly&&(e.jt=0),Object.assign(e,{act:t[6],at:t[7],wet:t[10],dip:t[11],item:t[12],up:t[13],seat:t[14],fly:!!t[15],cab:t[16],op:t[17],tw:t[18],f:t[19],w:t[20],e:t[21],wl:t[22]}),t[23]&&this.gv(t[23],1)}}remote(t,e){let n=t.n;if(this.pose||!n)return;let s=Math.min(.35,performance.now()/1e3-n.t+.03),r=1-Math.exp(-e*11);if(t.mode==="car"){let u=this.getV(t.veh);if(u){if(t.si===0&&u.nt){let f=u.nt,d=Math.min(.35,performance.now()/1e3-f.t+.03),m=f.x+Ai(f.h)*ai(f.p)*f.v*d,x=f.z+ai(f.h)*ai(f.p)*f.v*d,p=f.y+Ai(f.p)*f.v*d*(u.t==="plane"&&!u.gnd?1:0),g=st(m-u.x,x-u.z)>14,_=g?1:1-Math.exp(-e*10),y=u.x,M=u.z;u.x+=(m-u.x)*_,u.y+=(p-u.y)*_,u.z+=(x-u.z)*_,u.h=re(u.h+re(f.h-u.h)*_),u.p+=(f.p-u.p)*_,u.r+=(f.r-u.r)*_,u.v=f.v,u.vx=Ai(u.h)*f.v,u.vz=ai(u.h)*f.v,u.I.wr&&(u.w+=f.v*e/u.I.wr),u.pa=(u.pa||0)+e*((u.thr||0)*38+6+f.v*.5)}t.x=u.x,t.y=u.y,t.z=u.z}return}if(this.hold===this.me&&t.mode==="foot"){this.slave(t,this.p,e);return}(t.mode==="busy"||t.act==="eat"||t.act==="drink")&&(t.at+=e);let a=t.mode==="sit"||t.mode==="bed"?0:n.sp,o=n.x+Ai(n.h)*a*s,l=n.z+ai(n.h)*a*s,c=st(o-t.x,l-t.z)>8,h=c?1:r;t.x+=(o-t.x)*h,t.y+=(n.y-t.y)*(c?1:1-Math.exp(-e*15)),t.z+=(l-t.z)*h,t.h=re(t.h+re(n.h-t.h)*r),t.sp+=(n.sp-t.sp)*r,this.lift.dir&&this.inLift({...t,y:this.lift.y})&&Math.abs(t.y-this.lift.y)<4&&(t.y=this.lift.y)}online(t){if(t===!this.solo)return;let e=this.q;if(this.solo=!t,this.host=this.me==="h"||this.solo,this.hold=null,this.pose=null,this.p.mode==="pose"&&(this.p.mode="foot"),t)this.out(e),e.mode="foot",e.n=null,e.act=null,this.net.send("hi",[this.S,this.me]),this.ui.toast(Se[e.k]+(e.k==="h"?" دخل المدينة":" دخلت المدينة"));else{this.out(e),e.mode="foot",e.act=null,e.seat=null,e.item=null,e.cb=null,Math.abs(e.y-this.W.floor(e.x,e.z,e.y,1))>2&&this.tp(e,this.p.x+1,null,this.p.z),this.host=!0;for(let n of this.town.cars)n.cur=null;this.me==="l"&&(this.town.cars.forEach(n=>this.town.place(n,[this.P.h,this.P.l])),this.town.peds.forEach(n=>this.town.placeP(n,[this.P.h,this.P.l]))),this.ui.toast(Se[e.k]+(e.k==="h"?" طلع. الكمبيوتر بيلعب مكانه":" طلعت. الكمبيوتر بيلعب مكانها"))}}setS(t){let e=t.w;delete t.w;let n=this.S.need,s=this.S.cars.length;this.S={...t,need:n},this.wanted=e||null,this.owned()}msg(t,e){switch(t){case"p":this.got(e);break;case"t":if(!this.isAuth()){this.town.apply(e[0],this.now()),e[1]?(this.thief||this.spawnThief(),Object.assign(this.thief,{x:e[1][0],y:e[1][1],z:e[1][2],h:e[1][3],v:e[1][4]})):this.thief=null;for(let n of e[2]||[])n[0]==="horn"&&this.snd("horn",.35,{x:n[1],y:4,z:n[2]})}break;case"o":this.host&&this.apply(e[0],e[1]);break;case"s":this.host||this.setS(e);break;case"hi":if(this.me==="h"){if(e[0].v>this.S.v){let n=this.S.need;this.S={...e[0],need:{h:n.h,l:e[0].need.l}},this.owned()}if(this.syncS(),this.S.job&&this.S.job.k==="food"&&this.getV("j0")){let n=this.getV("j0");this.net.send("jc",[[n.x,n.y,n.z,n.h],1])}for(let n of this.veh)!n.drv&&n.own!=="show"&&this.net.send("v",this.pv(n));this.lift.y>40&&this.net.send("lift",[1,0])}else e[0].v<this.S.v;break;case"v":this.gv(e,0);break;case"toast":this.ui.toast(this.g(e));break;case"done":this.done(e);break;case"treat":(this.p.mode==="foot"||this.p.mode==="sit")&&(this.ui.toast(Se[this.q.k]+(this.q.k==="h"?" عزمك على ":" عزمتك على ")+xn[e].n),this.eat(e));break;case"horn":{let n=this.getV(e);n&&this.snd("horn",.6,n);break}case"lift":this.setLift(e[0],e[1]);break;case"ask":this.ui.asked(e);break;case"no":this.ui.toast("مش هلأ، قال بعدين");break;case"pose":this.startPose(...e);break;case"hold":this.hold=e;break;case"w":this.wanted=e;break;case"jail":this.jail(this.p,e);break;case"free":this.p.mode==="cell"&&(this.free(this.p),this.ui.toast(Se[this.q.k]+" دفع الكفالة"));break;case"slept":this.fade(()=>this.wake(),"صباح الخير");break;case"gift":this.ui.toast(Se[this.q.k]+" جابلك ورد"),this.p.item="bouquet";break;case"jc":e[1]?this.getV("j0")||this.veh.push(An("j0","hatch","#f0a010",...e[0],{I:this.models.info.hatch,own:"us"})):this.dropJobCar();break}}tick(t){if(!this.solo&&this.net&&(this.ntT=(this.ntT||0)+t,this.ntT>(this.net.direct()?.05:.085)&&(this.ntT=0,this.net.send("p",this.snap(),1)),this.nwT=(this.nwT||0)+t,this.isAuth()&&this.nwT>(this.net.direct()?.11:.2))){this.nwT=0;let e=this.thief;this.net.send("t",[this.town.pack(),e?[e.x,e.y,e.z,e.h,e.v].map(n=>Math.round(n*100)/100):0],1)}this.saveT+=t,this.saveT>12&&(this.dirty||this.saveT>60)&&(this.saveT=0,this.dirty=0,this.store())}store(){let t=this.S;this.isAuth()&&(t.cars.forEach(e=>{let n=this.getV("o"+e.id);n&&!(n.y<1)&&Object.assign(e,{x:+n.x.toFixed(1),y:+n.y.toFixed(2),z:+n.z.toFixed(1),h:+n.h.toFixed(2)})}),t.need={h:[this.P.h.f,this.P.h.w,this.P.h.e].map(Math.round),l:[this.P.l.f,this.P.l.w,this.P.l.e].map(Math.round)},t.v++),this.save(this.S,this.isAuth())}taxi(t,e){if(this.S.money<15)return this.toast("المصاري ما بتكفي");if(this.wanted&&this.wanted.who===this.me)return this.toast("ولا تاكسي بيوقف لمطلوب");if(!"foot sit".includes(this.p.mode))return this.toast("انزل[/ي] أول");this.op("money",-15),this.fade(()=>{for(let s of"hl"){let r=this.P[s];if(s!==this.me&&!(this.solo&&xs(this.p,r)<60))continue;let a={x:t+(s==="l"?1.1:0),z:e},o=this.W.floor(a.x,a.z,this.W.ground(a.x,a.z)+.6,.8,this.dyn);this.W.push(a,.35,o,1.7,.5),this.tp(r,a.x,o,a.z,0)}this.solo||this.net.send("ride",[t,e])},"تاكسي")}};var ze=Math.sin,Gn=Math.cos,vs=()=>new ee,te=vs(),ce=vs(),Xs=vs(),Nf=vs(),Df=vs(),PM=vs(),IM=vs().makeRotationY(Math.PI),Wn=[0,0,0,0],vn=[1,1,1],So=new je,LM=new Qn,s0=Dt(),NM=Dt(),zf={sofa:[-.08,.55],bench:[-.02,.575],seat:[0,.575],sunbed:[0,.42],toilet:[0,.5]},_h=class{constructor(t,e){this.level=e,this.q=e?2:1;let n=this.r=new Xc({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=or,n.autoClear=!1,n.setClearColor(660512),n.debug.checkShaderErrors=!!window.__test,this.scene=new Ps,this.cam=new dn(58,2,.12,3200),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.1,1.5,2][e]||1.1),this.cp=Dt(0,10,0),this.look=Dt(),this.yaw=0,this.pit=.16,this.dist=3.4,this.mx=Dt(),this.cut=1,this.t=0,this.np={},this.fov=58,this.shk=0}async load(t,e){this.W=await new mh().load(t,e,this.level),this.scene.add(this.W.group),this.ss=new Zc(this.r,at.uHM.value,this.r.extensions.has("EXT_color_buffer_float")||this.r.extensions.has("EXT_color_buffer_half_float")),this.ds=new $c(this.r,[768,1024,2048][this.level]||768,13),Em(this.scene),this.sea=Am(this.scene);let n=this.W.W.pool;at.uPool.value.set(...n),this.sea.userData.pool(new bi(n[2]-n[0],n[3]-n[1],24,24),(n[0]+n[2])/2,4.02,(n[1]+n[3])/2),this.sea.userData.pool(new jr(4.35,32),50,4.52,166),this.models=await new dh().load(t,this.scene,this.ds.scene),e(),await qm(t),e(),this.crowd=new rh(this.scene,this.ds.scene,48),this.crowd.r=this.r,this.crowd.hh=[1.9,5,9][this.level],this.crowd.hi=[4.5,8,12][this.level],this.crowd.mid=[22,32,45][this.level],this.extra()}setQ(t){this.q=t,at.uQ.value=t?1:0}setLevel(t){this.level=t,this.want=Math.min(window.devicePixelRatio||1,[1.1,1.5,2][t]),this.pr=Math.min(this.pr,this.want),this.crowd.hi=[4.5,8,12][t],this.crowd.mid=[17,32,45][t],this.crowd.hh=[1.9,5,9][t]}arrows(t){let e=this.arr;if(!e){let l=new Qr([[0,.95],[.5,.1],[.5,-.55],[0,.3],[-.5,-.55],[-.5,.1]].map(u=>new St(u[0],u[1]))),c=new Ka(l);c.rotateX(Math.PI/2);let h=this.arr=new ti(c,new fe({transparent:!0,depthWrite:!1,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"attribute float al;varying float v;void main(){v=al;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;varying float v;void main(){gl_FragColor=vec4(1.,.56,.04,v);}"}),16);h.frustumCulled=!1,h.renderOrder=6,c.setAttribute("al",this.arA=new zn(new Float32Array(16),1)),this.scene.add(h);return}let n=t.path,s=t.p,r=s.mode==="car",a=0,o=r&&t.getV(s.veh);if(n&&n.length>1&&!t.pose&&(s.mode==="foot"||o&&o.I.wb&&o.t!=="plane")){let l=r?5:2.1,c=r?5:1.5,h=r?2.3:.95,u=r?75:26,f=0;for(let p=1;p<n.length;p++)f+=st(n[p][0]-n[p-1][0],n[p][1]-n[p-1][1]);let d=c-l+((f-c+this.t*(r?5:1.2))%l+l)%l,m=0,x=s.y;for(let p=0;p<n.length-1&&a<16;p++){let g=n[p],_=n[p+1],y=_[0]-g[0],M=_[1]-g[1],T=st(y,M);for(;d<=m+T&&a<16;){let S=T?(d-m)/T:0,v=g[0]+y*S,b=g[1]+M*S;if(d>u){p=1e9;break}if(d>c*.6){x=this.W.floor(v,b,x+.25,.7),Cn(v,x+.07,b,Math.atan2(y,M),0,0,te);let P=this.W.floor(v+y/T*.5,b+M/T*.5,x+.3,.7);Math.abs(P-x)>.1&&Cn(v,x+.1,b,Math.atan2(y,M),Math.atan2(P-x,.5),0,te),te.scale(s0.set(h,h,h)),e.setMatrixAt(a,te),this.arA.array[a]=.95*tt((u-d)/(u*.4),0,1)*tt((d-c*.6)/l,0,1),a++}d+=l}m+=T}}e.count=a,e.visible=a>0,e.instanceMatrix.needsUpdate=!0,this.arA.needsUpdate=!0}off(t,e,n){let s=this.fw,r=this.cam.position,a=t-r.x,o=e-r.z;if(Math.abs(s.y)>.6)return!1;let l=Math.hypot(s.x,s.z)||1,c=(a*s.x+o*s.z)/l;return Math.abs(a*s.z-o*s.x)/l>this.cw*Math.max(0,c)+n*1.6||c<-n}toScreen(t,e,n){let s=NM.set(t,e,n).project(this.cam),r=this.fw,a=this.cam.position,o=(t-a.x)*r.x+(e-a.y)*r.y+(n-a.z)*r.z<0;return[o?-s.x:s.x,o?-s.y:s.y,o]}mirror(){let t=this.q>1&&at.uWet.value>.05&&this.cam.position.y>4.2&&this.cam.position.y<26&&!at.uUnder.value;if(at.uRk.value=t?1:0,!t)return;let e=this.r,n=Math.round(this.w*this.pr*.5),s=Math.round(this.h*this.pr*.5);(!this.rf||this.rf.width!==n||this.rf.height!==s)&&(this.rf&&this.rf.dispose(),this.rf=new Ke(n,s,{minFilter:ye,magFilter:ye}),at.uRf.value=this.rf.texture,this.rc=new dn,this.rc.matrixAutoUpdate=this.rc.matrixWorldAutoUpdate=!1,this.rc.layers.set(1),this.rm=vs().set(1,0,0,0,0,-1,0,8.06,0,0,1,0,0,0,0,1));let r=this.rc;for(let o in this.models.B)this.models.B[o].o.layers.enable(1);for(let o in this.crowd.B)o[0]!=="s"&&this.crowd.B[o].m.layers.enable(1);r.matrixWorld.multiplyMatrices(this.rm,this.cam.matrixWorld),r.projectionMatrix.copy(this.cam.projectionMatrix),r.projectionMatrixInverse.copy(this.cam.projectionMatrixInverse),r.matrixWorldInverse.copy(r.matrixWorld).invert(),at.uRk.value=0;let a=at.uRf.value;at.uRf.value=null,e.setRenderTarget(this.rf),e.setClearColor(0,0),e.clear(),e.render(this.scene,r),e.setRenderTarget(null),e.setClearColor(660512,1),at.uRf.value=a,at.uRk.value=1}glow(t,e,n,s,r,a,o,l=0){if(this.gn>=200)return;let c=this.gl.geometry.attributes,h=this.gn++;c.position.setXYZ(h,t,e,n),c.cl.setXYZW(h,r,a,o,l),c.sz.setX(h,s)}glows(t,e){let n=this.cam.position,s=at.uNight.value,r=this.fw;if(s>.1)for(let c of t.W.W.lamps){let h=c[0]-n.x,u=c[2]-n.z,f=st(h,u);if(f>170||h*r.x+u*r.z<-2)continue;let d=s*tt((170-f)/50,0,1);this.glow(c[0],c[1]-.1,c[2],2.6,.62*d,.36*d,.13*d)}let a=at.uSun2.value,o=0;if(a.y>-.02&&!at.uUnder.value){if(this.syt=(this.syt||0)-e,this.syt<=0){this.syt=.15;let c=Math.max(a.y,.03);this.svt=this.W.ray(n.x,n.y,n.z,n.x+a.x*170,n.y+c*170,n.z+a.z*170,.05)>=.99&&!this.W.roof(n.x,n.y,n.z,5)?1:0}o=this.svt}if(this.sv=(this.sv||0)+(o-(this.sv||0))*(1-Math.exp(-e*5)),this.sv>.01){let c=at.uGlow.value,h=this.sv*tt(.35+(1-a.y)*.65,0,1),u=Dt(n.x+a.x*500,n.y+a.y*500,n.z+a.z*500);this.glow(u.x,u.y,u.z,620,.55*h,(.34+.06*a.y)*h,.16*h,1)}let l=this.gl.geometry;l.setDrawRange(0,this.gn);for(let c in l.attributes)l.attributes[c].needsUpdate=!0;this.gl.visible=this.gn>0,this.gl.material.uniforms.uPx.value=this.h*this.pr/(2*Math.tan(this.cam.fov*Math.PI/360))}size(t,e){this.w=t,this.h=e,at.uRes.value.set(Math.floor(t*this.pr),Math.floor(e*this.pr)),this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}extra(){let t=this.scene,e=(p,g,_,y={})=>{let M=new Ee(p,new fe({uniforms:{...at,...y.u||{}},vertexShader:kn+g,fragmentShader:ii+_,transparent:!0,depthWrite:!1,side:Ne,...y.m||{}}));return M.frustumCulled=!1,M.renderOrder=y.r||7,t.add(M),M},n=[],s=[],r=[];for(let[p,g,_,y,M,T]of this.W.W.glass){let S=n.length/3,v=_-p,b=y-g,P=st(v,b)||1;n.push(p,M,g,_,M,y,_,T,y,p,T,g);for(let R=0;R<4;R++)s.push(-b/P,0,v/P);r.push(S,S+1,S+2,S,S+2,S+3)}let a=new Le;a.setAttribute("position",new ae(n,3)),a.setAttribute("normal",new ae(s,3)),a.setIndex(r),e(a,"varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vP,vN;void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 r=reflect(-V,N);float f=.05+.7*pow(1.-max(dot(N,V),0.),4.);vec3 c=env(r,vP)*f+uSun*pow(max(dot(r,uSunD),0.),300.)*2.;float a=clamp(f+.05,0.,.9);gl_FragColor=vec4(tone(c/a),a);}");let o=this.sig=this.W.W.sig,l=new ti(new jr(.115,12),new fe({uniforms:{...at},vertexShader:kn+"attribute vec3 iC;varying vec3 c;varying vec3 vP;void main(){c=iC;vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:ii+"varying vec3 c;varying vec3 vP;void main(){gl_FragColor=vec4(tone(fog(c,vP)),1.);}",side:Ne}),300);l.frustumCulled=!1;let c=this.sgC=new zn(new Float32Array(900),3);l.geometry.setAttribute("iC",c),t.add(l),this.sgM=l,this.beam=e(new Ga(1,1,1,28,1,!0),"varying vec2 q;varying vec3 vP;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uC;varying vec2 q;varying vec3 vP;void main(){float d=length(uCam-vP);float a=pow(1.-q.y,1.6)*(.55+.2*sin(uTime*2.5))*smoothstep(1.2,4.,d);a+=smoothstep(.05,.0,abs(fract(q.y*3.-uTime*.35)-.5))*.25*(1.-q.y);gl_FragColor=vec4(uC*a,a);}",{u:{uC:{value:Dt(1,.72,.2)}},m:{blending:io}}),this.beam.visible=!1,this.blb=[0,1].map(p=>{let g=new bi(1,1);g.rotateX(-Math.PI/2);let _=new zn(new Float32Array(90),1);g.setAttribute("al",_);let y=new ti(g,new fe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute float al;varying float v;varying vec2 q;void main(){v=al;q=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;varying float v;varying vec2 q;void main(){"+(p?"vec2 e=max(abs(q)-vec2(.62,.78),0.)/vec2(.38,.22);float d=length(e);":"float d=length(q);")+"float s=1.-smoothstep(0.,1.,d);gl_FragColor=vec4(0.,0.,.01,v*s);}"}),90);return y.frustumCulled=!1,y.renderOrder=4,y.count=0,y.userData.a=_,t.add(y),y});{let p=new Le;for(let[g,_]of[["position",3],["cl",4],["sz",1]]){let y=new be(new Float32Array(200*_),_);y.setUsage(ei),p.setAttribute(g,y)}this.gl=new $r(p,new fe({uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:Ql,blendSrc:tc,blendDst:ec,vertexShader:"attribute vec4 cl;attribute float sz;uniform float uPx;varying vec4 c;void main(){c=cl;vec4 q=viewMatrix*vec4(position,1.);if(cl.a<.5)q.xyz*=1.-min(.6/max(.7,-q.z),.5);gl_Position=projectionMatrix*q;gl_PointSize=clamp(sz*uPx/max(.3,-q.z),1.,1000.);}",fragmentShader:"precision highp float;varying vec4 c;void main(){float d=length(gl_PointCoord*2.-1.);float a=max(0.,1.-d);a=a*a*(.45+.55*a)+(c.a<.5?pow(a,9.)*.9:pow(a,14.)*.6);gl_FragColor=vec4(c.rgb*a,1.);}"})),this.gl.frustumCulled=!1,this.gl.renderOrder=10,t.add(this.gl),this.gn=0}{let p=_e.x,g=_e.z,_=7.5,y=[[p,_+.03,g,1.2,.06,1.6,.85,.86,.86],[p+.56,8.6,g,.03,2.2,.03,.55,.57,.6],[p+.4,9.72,g,.34,.03,.03,.55,.57,.6],[p+.16,9.7,g,.3,.035,.34,.62,.64,.67],[p+.55,8.55,g,.08,.06,.22,.55,.57,.6],[p+.52,8.75,g+.5,.14,.03,.34,.5,.52,.55],[p+.52,8.86,g+.42,.07,.19,.07,.15,.45,.5],[p+.52,8.84,g+.56,.07,.15,.07,.85,.5,.45],[p-.6,8.55,g-.8,.035,2,.035,.2,.21,.22],[p-.6,8.55,g+.8,.035,2,.035,.2,.21,.22],[p,9.55,g-.8,1.2,.035,.035,.2,.21,.22],[p,9.55,g+.8,1.2,.035,.035,.2,.21,.22],[p-.6,9.55,g,.035,.035,1.6,.2,.21,.22],[304.86,9.05,166.5,.05,.05,1,.45,.46,.48],[304.8,8.62,166.28,.05,.85,.38,.22,.38,.55],[304.8,8.62,166.74,.05,.85,.38,.86,.72,.68],[303,_+.015,g,.55,.03,.9,.3,.46,.5]],M=[],T=[],S=[],v=[];for(let[H,U,B,Y,q,Q,mt,Mt,qt]of y){let $=new Ls(Y,q,Q),gt=M.length/3,bt=$.attributes.position,It=$.attributes.normal;for(let ot=0;ot<bt.count;ot++)M.push(bt.getX(ot)+H,bt.getY(ot)+U,bt.getZ(ot)+B),T.push(It.getX(ot),It.getY(ot),It.getZ(ot)),S.push(mt*mt,Mt*Mt,qt*qt);for(let ot of $.index.array)v.push(ot+gt)}let b=new Le;b.setAttribute("position",new ae(M,3)),b.setAttribute("normal",new ae(T,3)),b.setAttribute("cl",new ae(S,3)),b.setIndex(v);let P=e(b,"attribute vec3 cl;varying vec3 vP,vN,vC;void main(){vP=position;vN=normal;vC=cl;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vP,vN,vC;void main(){vec3 N=normalize(vN);vec3 l=light(N,vP,.75,0.,0.,.6)*(.6+.4*N.y);gl_FragColor=vec4(tone(vC*l),1.);}",{m:{transparent:!1,depthWrite:!0},r:1}),R=[],L=[],D=[];for(let[H,U,B,Y]of[[p-.6,g-.8,p-.6,g+.8],[p-.6,g-.8,p+.6,g-.8],[p-.6,g+.8,p+.6,g+.8]]){let q=R.length/3,Q=B-H,mt=Y-U,Mt=st(Q,mt);R.push(H,7.56,U,B,7.56,Y,B,9.55,Y,H,9.55,U);for(let qt=0;qt<4;qt++)L.push(-mt/Mt,0,Q/Mt);D.push(q,q+1,q+2,q,q+2,q+3)}let I=new Le;I.setAttribute("position",new ae(R,3)),I.setAttribute("normal",new ae(L,3)),I.setIndex(D),this.shU={value:0};let z=e(I,"varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","uniform float uSt;varying vec3 vP,vN;void main(){vec3 l=light(vec3(0.,1.,0.),vP,.75,0.,0.,.6);float n=vn2(vP.zy*vec2(3.,2.5)+vP.x)*.6+vn2(vP.zy*9.+vP.x)*.25;float lo=smoothstep(9.05,8.35,vP.y+n*.25);float dr=smoothstep(.72,.8,vn2(vec2((vP.z+vP.x)*26.,vP.y*2.2)));float a=.12+uSt*(.20+.16*n+.42*lo)-dr*uSt*.10;gl_FragColor=vec4(tone(vec3(.72,.80,.82)*l*(.75+.25*n)),clamp(a,0.,.93));}",{u:{uSt:this.shU}});this.shw=[P,z]}let h=this.NP=420,u=new Le;for(let[p,g]of[["position",3],["cl",4],["sz",2]]){let _=new be(new Float32Array(h*g),g);_.setUsage(ei),u.setAttribute(p,_)}let f=new fe({uniforms:{...at,uPx:{value:400}},transparent:!0,depthWrite:!1,vertexShader:kn+"attribute vec4 cl;attribute vec2 sz;uniform float uPx;varying vec4 c;varying float k;void main(){c=cl;k=sz.y;vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(sz.x*uPx/max(.1,-q.z),1.,220.);}",fragmentShader:"precision highp float;varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord*2.-1.;float a;if(k>1.5){p.y=-p.y;p.y-=.12;p*=1.25;float q=p.x*p.x+p.y*p.y-.62;a=smoothstep(.06,-.06,q*q*q-p.x*p.x*p.y*p.y*p.y*1.35);}else if(k>.5){float d=length(p);a=smoothstep(1.,.75,d)*(.25+.75*smoothstep(.5,.95,d));}else a=smoothstep(1.,.15,length(p));if(a*c.a<.01)discard;gl_FragColor=vec4(c.rgb,a*c.a);}"});this.pts=new $r(u,f),this.pts.frustumCulled=!1,this.pts.renderOrder=9,t.add(this.pts);let d=this.BX=30,m=this.BZ=26,x=new bi(1,1,d,m);this.blk=new Ee(x,new fe({uniforms:{...at},side:Ne,vertexShader:kn+"varying vec3 vP,vN;varying vec2 q;void main(){vP=position;vN=normal;q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:ii+"varying vec3 vP,vN;varying vec2 q;void main(){vec3 N=normalize(vN);if(N.y<0.)N=-N;vec2 g=abs(fract(q*vec2(9.,8.))-.5);float st=smoothstep(.47,.5,max(g.x,g.y));vec3 a=mix(vec3(.62,.20,.24),vec3(.78,.62,.50),step(.88,q.y));a*=1.-.35*st;vec3 l=light(N,vP,.75,0.,0.,.55)*(.55+.45*N.y);gl_FragColor=vec4(tone(a*l+a*.12*pow(1.-max(dot(N,normalize(uCam-vP)),0.),3.)),1.);}"})),this.blk.frustumCulled=!1,this.blk.visible=!1,t.add(this.blk),this.blk.userData.w=0}actor(t,e,n){let s=t.A[e],r=s.p;if(s.tag!==r.tag){if(oh(r.tag))s.an?s.an.set(r.tag):s.an=new yo(r.tag),s.tag=r.tag;else if(Vn(r.tag).catch(()=>{}),!s.an)return null}let a=s.an,o={x:r.x,y:r.y,z:r.z,h:r.h,sp:r.sp,idle:e==="l"?"stand2":"stand"},l=r.k==="h"?t.P.l:t.P.h;s.crl=null;let c=r.act;switch(r.mode){case"foot":if(r.fly)r.jt+=n,o.act=r.jt<.62?"jump":"air",r.jt<.62&&(o.at=.22+r.jt),o.sp=0;else if(r.sp<.4){let m=st(l.x-r.x,l.z-r.z);if(m<5){let x=re(Math.atan2(l.x-r.x,l.z-r.z)-r.h);Math.abs(x)<1.7&&(o.lookY=x*.8),o.lookP=tt((r.y-l.y+(e==="h"?.08:-.08))/Math.max(1,m),-.3,.3)}}else o.lookY=tt(r.tl||0,-.6,.6);r.up&&(o.up=r.up,o.upm="r");break;case"swim":o.act=r.dip>.5?"breast":r.sp>.35?"crawl":"tread",o.rate=r.dip>.5?1:.75+r.sp*.25,o.hip=[r.x,r.y-(o.act==="tread"?.56:o.act==="crawl"?.07:.15),r.z],o.sp=0,r.dip>.5&&(o.q=rn.qm([],[0,ze(r.h/2),0,Gn(r.h/2)],rn.qax([1,0,0],tt((r.pd0!==void 0?(r.dip-r.pd0)/Math.max(n,.005):0)*.3,-.5,.5)))),r.pd0=r.dip;break;case"dive":o.act="dive",o.hip=[r.x,r.y+.9,r.z],o.sp=0;break;case"chute":o.act="chute",o.sp=0;break;case"car":{let m=t.getV(r.veh);if(!m)break;let x=m.I.seats[r.si]||m.I.seats[0];Cn(m.x,m.y,m.z,m.h,m.p,m.r,te),m.bo&&te.multiply(m.bo);let p=Dt(x[0],x[1],x[2]).applyMatrix4(te);if(o.hip=[p.x,p.y,p.z],So.setFromRotationMatrix(te),o.q=[So.x,So.y,So.z,So.w],o.act="car",o.sp=0,o.h=m.h,r.si===0)o.lookY=m.st*1.1;else{let g=(t.now()+r.si*3)%11;o.lookY=g<3.4?x[0]>0?-.8:.8:0}break}case"sit":{let m=r.seat||r,x=zf[m.t]||zf.seat,p=jt(r.h),g=0;m.t==="bench"&&(g=l.mode==="sit"&&l.seat&&st(l.seat.x-m.x,l.seat.z-m.z)<.1?e==="l"?.24:-.24:0);let _=Ve(r.h);if(o.hip=[m.x+p[0]*x[0]+_[0]*g,m.y+x[1],m.z+p[2]*x[0]+_[2]*g],o.act=m.t==="sunbed"?"lieback":r.act||"chair",o.sp=0,m.t==="sunbed")o.hip=[m.x+p[0]*.1,m.y+.48,m.z+p[2]*.1];else if(l.mode==="sit"&&m.t==="seat"){let y=re(Math.atan2(l.x-r.x,l.z-r.z)-r.h);o.lookY=tt(y,-1,1)*.8}r.up&&(o.up=r.up,o.upm="r"),(r.act==="eat"||r.act==="drink")&&(o.act="chair",o.up=r.act,o.upm="r",o.upT=r.at);break}case"bed":o.act="lieside",o.y=8.05,o.sp=0;break;case"wheel":{let m=t.cabP(r.cab);o.hip=[m[0]+(e==="l"?.34:-.34),m[1]-1.42,m[2]-.55],o.h=0,o.act="chair",o.sp=0;let x=t.now()%13;o.lookY=x<5?(e==="l"?-1:1)*.9:0;break}case"busy":o.act=r.act,o.at=r.at,o.sp=0;break;case"cell":o.act="sleepsit",o.sp=0,o.hip=void 0;break;case"pose":{let m=t.pose;if(!m)break;let x=tt(t.now()-m.t0,0,m.D.dur),p=m.D.st(m.o,x)[e==="h"?0:1];Object.assign(o,{sp:0},p),r.x=p.x,r.z=p.z,r.y=p.y,r.h=p.h;break}}o.act&&!$i[o.act]&&(o.act=null),a.update(o,n);for(let m of[0,1])a.curl(m,r.mode==="swim"?.12:.34,.22,.15);s.st=o,s.bl-=n,s.bl<-.14&&(s.bl=1.6+Math.random()*3.6);let h=s.bl<0?ze(-s.bl/.14*Math.PI):0,u=st(l.x-r.x,l.z-r.z)<3,f=r.mode==="pose"&&t.pose?t.pose.D.mo(tt(t.now()-t.pose.t0,0,t.pose.D.dur))[e==="h"?0:1]:r.mode==="bed"?[1,.3,0,0]:[.13,u?.45:.18,0,r.mode==="dive"?.5:0],d=1-Math.exp(-n*9);for(let m=0;m<4;m++)s.mo[m]+=(f[m]-s.mo[m])*d;return s.mc=[Math.max(s.mo[0],h),s.mo[1],s.mo[2],s.mo[3]],(r.act==="eat"||r.act==="drink")&&(s.mc[3]=Math.max(0,ze(r.at*9))*.25),this.W.probe(a.J[0],a.J[2],s.pr),s.pr[3]=r.wet,(r.mode==="wheel"||r.y>20)&&(s.pr[0]=1,s.pr[2]=0,s.pr[1]=r.y>80&&r.y<88?.5:0),s}legs(t,e,n){if(e.t==="plane"||e.t==="boat")return;Cn(e.x,e.y,e.z,e.h,e.p,e.r,Xs),e.bo&&Xs.multiply(e.bo);let s=Dt(0,1,.25).transformDirection(Xs),r=Math.max(.31,n[1]-.27),a=n[2]+(n[2]<e.I.seats[0][2]-.3?.46:.64);for(let o of[0,1]){let l=Dt(n[0]+(o?-.1:.1),r,a).applyMatrix4(Xs);t.foot(o,[l.x,l.y,l.z],1,[s.x,s.y,s.z])}}steer(t,e,n){let s=n.I.sw;if(!s)return;let r=e.an,a=n.t==="plane"?.8:n.st*2.2,o=[0,1].map(u=>{let f=(u?-1:1)*1.15+a,d=ze(f)*.165,m=Gn(f)*.165;return Dt(s[0]+d,s[1]+m*.9,s[2]-.05-m*.3).applyMatrix4(te)}),l=[0,0,1],c=Dt(0,1,0).transformDirection(te),h=Dt(0,0,1).transformDirection(te);for(let u of[0,1]){r.hand(u,[o[u].x-h.x*.06-c.x*.02,o[u].y-h.y*.06-.02,o[u].z-h.z*.06-c.z*.02],1,[0,-1,0]);let f=Dt(u?1:-1,.35,.5).transformDirection(te);r.aim(u,[f.x,f.y,f.z],[h.x,h.y,h.z],1),r.curl(u,.95,.6,.5)}}item(t,e,n){e.an.curl(1,n==="phone"?.55:.7,.55,.6),e.an.finish(),e.fin=1;let s=e.an.grip(1,ce);if(n==="pizza"||n==="kunafa"||n==="sandwich"||n==="ringbox"){let r=e.an.palm(1);s.makeRotationY(e.p.h).setPosition(r.c[0]+r.p[0]*.03,r.c[1]+Math.max(.02,r.p[1]*.03),r.c[2]+r.p[2]*.03)}this.models.put("p_"+n,s,vn,Wn,e.pr)}people(t,e){let n=this.actor(t,"h",e),s=this.actor(t,"l",e);if(!n||!s)return;n.fin=s.fin=0;let r=t.P.h,a=t.P.l,o=n.an,l=s.an,c=t.now();if(t.pose){let h=tt(c-t.pose.t0,0,t.pose.D.dur);if(t.pose.D.post(o,l,h,t.pose.o),t.pose.n==="propose"&&h>1.2&&h<7){let u=o.palm(1);ce.makeRotationY(t.pose.o.h+Math.PI).setPosition(u.c[0]+u.p[0]*.02,u.c[1]+.02,u.c[2]+u.p[2]*.02),this.models.put("p_ringbox",ce,vn,Wn,n.pr)}if(t.pose.n==="selfie"){o.finish(),n.fin=1;let u=o.palm(1);ce.makeRotationY(t.pose.o.h+Math.PI).setPosition(u.c[0]+u.p[0]*.03,u.c[1]+.03,u.c[2]+u.p[2]*.03),this.models.put("p_phone",ce,vn,Wn,n.pr)}}else{for(let[f,d]of[[n,r],[s,a]])if(d.mode==="car"){let m=t.getV(d.veh);m&&this.legs(f.an,m,m.I.seats[d.si]||m.I.seats[0]),m&&d.si===0&&(Cn(m.x,m.y,m.z,m.h,m.p,m.r,te),m.bo&&te.multiply(m.bo),this.steer(t,f,m))}let h=t.hold&&r.mode==="foot"&&a.mode==="foot"&&st(r.x-a.x,r.z-a.z)<1.1;this.hw=(this.hw||0)+((h?1:0)-(this.hw||0))*(1-Math.exp(-e*6)),this.hw>.02&&st(r.x-a.x,r.z-a.z)<1.4&&(o.sw=ze(o.ph*6.283)*.05*tt(r.sp,0,1.5),Zm(o,l,r.h,this.hw));let u=r.mode==="sit"&&a.mode==="sit"&&r.seat&&a.seat&&r.seat.t===a.seat.t&&"sofa bench".includes(r.seat.t)&&st(n.st.hip[0]-s.st.hip[0],n.st.hip[2]-s.st.hip[2])<1.1&&!r.up&&!a.up&&!/eat|drink/.test((r.act||"")+a.act);if(this.sw=(this.sw||0)+((u||r.mode==="wheel"&&a.mode==="wheel"?1:0)-(this.sw||0))*(1-Math.exp(-e*3)),this.sw>.02&&o.J&&st(o.J[0]-l.J[0],o.J[2]-l.J[2])<1.2){let f=Ve(n.st.h),d=(l.J[0]-o.J[0])*f[0]+(l.J[2]-o.J[2])*f[2]>0?1:-1,m=Math.abs((l.J[0]-o.J[0])*f[0]+(l.J[2]-o.J[2])*f[2])-.46;if(m>0&&r.mode==="sit"){let x=Pt(this.sw)*m/2;o.shift([f[0]*x*d,0,f[2]*x*d]),l.shift([-f[0]*x*d,0,-f[2]*x*d])}$m(o,l,n.st.h,c,Pt(this.sw),d)}r.mode==="bed"&&a.mode==="bed"&&jm(o,l,c,1)}if(r.mode==="chute"||r.mode==="dive"||a.mode==="chute"){for(let[h,u]of[[n,r],[s,a]])if(u.mode==="chute"){let f=tt(u.op||0,.05,1);Cn(u.x,u.y+.15,u.z,u.h,0,(u.tw||0)*.28,ce),ce.scale(Dt(f,.5+f*.5,f)),this.models.put("p_canopy",ce,u.k==="h"?[.1,.35,.75]:[.9,.35,.6],Wn,[1,0,0]);for(let d of[0,1]){let m=Dt(d?-.24:.24,1.98,.05).applyMatrix4(Cn(u.x,u.y,u.z,u.h,0,0,Xs));h.an.hand(d,[m.x,m.y-((u.tw||0)*(d?1:-1)>.2?.2:0),m.z],.9),h.an.curl(d,1,.7,.4)}}}for(let[h,u]of[[n,r],[s,a]]){let f=u.item||(u.up==="phone"||u.act==="phone"?"phone":null);f&&f!=="none"&&!t.pose&&this.item(t,h,f),h.fin||h.an.finish();let d=this.cam.position;(t.pose||st(h.an.J[0]-d.x,h.an.J[1]+.45-d.y,h.an.J[2]-d.z)>.85)&&(this.crowd.put({an:h.an,tag:h.tag,hair:h.hair,pr:h.pr,mo:h.mc},this.cam.position),u.mode==="foot"&&!u.fly&&this.blob(0,u.x,u.y,u.z,u.h,0,0,.8,.85,.55))}this.blanket(t,o,l,e)}blanket(t,e,n,s){let r=t.P.h.mode==="bed"||t.P.l.mode==="bed",a=this.blk;if(a.visible=r,!r){a.userData.w=0,at.uBed.value.w=0;return}let o=a.userData.w=Math.min(1,a.userData.w+s*.7),l=this.BX,c=this.BZ,h=t.W.W.bed,u=[],f=1.12,d=ni(.95,-.18,Pt(o));at.uBed.value.set(h[0]+.1,7.7,h[2]+d+.06,1);for(let[x,p]of[[e,t.P.h],[n,t.P.l]])if(p.mode==="bed")for(let[g,_]of[[0,.19],[9,.17],[10,.17],[1,.13],[2,.1],[3,.09],[5,.13],[6,.1],[7,.09]])u.push([x.J[g*3],x.J[g*3+1]+_,x.J[g*3+2],_*2.3]);for(let[x,p]of[[e,t.P.h],[n,t.P.l]])for(let[g,_,y]of[[1,2,.11],[2,3,.08],[5,6,.11],[6,7,.08]])if(p.mode==="bed")for(let M of[.33,.66])u.push([ni(x.J[g*3],x.J[_*3],M),ni(x.J[g*3+1],x.J[_*3+1],M)+y,ni(x.J[g*3+2],x.J[_*3+2],M),y*2.6]);let m=a.geometry.attributes.position;for(let x=0;x<=c;x++)for(let p=0;p<=l;p++){let g=h[0]-1.08+p/l*2.16,_=h[2]+d+(f-d)*x/c,y=8.11;for(let T of u){let S=st(g-T[0],_-T[2])/T[3];if(S<1){let v=1-S*S;y=Math.max(y,8.11+Math.max(0,T[1]-8.13)*v*v*(3-2*v))}}let M=Math.abs(p/l*2-1);M>.9&&(y-=(M-.9)*3.2),x/c>.95&&(y-=(x/c-.95)*3),y+=(ze(g*23+_*7)+ze(_*17-g*9))*.004,m.setXYZ(x*(l+1)+p,g,y,_)}for(let x=0;x<4;x++)for(let p=1;p<c;p++)for(let g=1;g<l;g++){let _=p*(l+1)+g;m.setY(_,m.getY(_)*.4+(m.getY(_-1)+m.getY(_+1)+m.getY(_-l-1)+m.getY(_+l+1))*.15)}m.needsUpdate=!0,a.geometry.computeVertexNormals()}npcs(t,e){let n=this.cam.position,s=t.now(),r=(c,h)=>{let u=this.np[c];if(!u){if(!oh(h))return Vn(h).catch(()=>{}),null;u=this.np[c]={an:new yo(h),tag:h,pr:[1,0,0,0],seen:0}}return u.seen=this.fr,u},a=[[.03,.02,.012],[.1,.06,.03],[.015,.012,.01],[.16,.13,.11],[.05,.03,.02],[.14,.07,.03],[.03,.02,.015],[.22,.15,.08],[.42,.41,.4],[.34,.33,.33]],o=[70,95,130][this.level],l=(c,h,u,f,d)=>{let m=st(u.x-n.x,u.z-n.z);if(m>o||m>6&&this.off(u.x,u.z,2.5))return;let x=r(c,h);if(!x)return;m<30&&!u.hip&&this.blob(0,u.x,u.y,u.z,u.h,0,0,.8,.85,.5*tt((30-m)/8,0,1));let p=c[0]==="m"?m>7?3:1:m>25?this.level?2:3:m>11&&!this.level?2:1,g=p>1&&x.dt!==void 0&&(this.fr+(+c.slice(1)||0))%p;x.dt=(x.dt||0)+e,g||(x.an.update(u,x.dt),x.dt=0,x.an.curl(0,.35,.2,1),x.an.curl(1,u.ph?.6:.35,.2,1),u.v&&this.legs(x.an,u.v,u.v.I.seats[0]),x.an.finish()),u.ph&&m<22&&this.models.put("p_phone",x.an.grip(1,ce),vn,Wn,x.pr),d?x.pr=d:this.W.probe(u.x,u.z,x.pr),this.crowd.put({an:x.an,tag:h,hair:a[+h[1]],pr:x.pr,tint:f||Wn},n)};for(let c of t.town.peds){let h=c.st===9,u=c.mate||c.pal,f=!h&&!u&&c.id%7===3,d=c.mate?1:-1,m=(s+c.id*3)%9;f&&(this.phoneAt=1),l("p"+c.id,c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,up:f?"phone":u&&!h&&(c.mate?m<4:m>5)?"talk":null,upm:f?"r":"arm",lookY:c.fc>t.t?tt(re(c.fh-c.h),-1.1,1.1):u&&m<6.5?d*.9:0,lookP:f?.35:0,ph:f,sp:h?0:c.sp,idle:"stand",act:h?"getup":c.st===1?"talk":null,at:h?tt(c.t-1.9,0,1.9):void 0},c.tint)}if(ks(t.hour())){let c=[];for(let h of t.folk){let u=st(h.x-n.x,h.z-n.z);if(u<48&&!(h.k==="sit"&&[t.P.h,t.P.l].some(f=>f.mode==="sit"&&st(f.x-h.x,f.z-h.z)<.5))){let f=this.fw;(u<5||(h.x-n.x)*f.x+(h.z-n.z)*f.z>-2)&&c.push([u,h])}}c.sort((h,u)=>h[0]-u[0]);for(let[,h]of c.slice(0,[13,17,22][this.level])){let u=(s+h.ph)%11,f={x:h.x,y:h.y,z:h.z,h:h.h,sp:0,idle:+h.id.slice(1)%2?"stand":"stand2"};if(h.k==="sit"){let d=zf[h.st],m=jt(h.h);f.hip=[h.x+m[0]*d[0],h.y+d[1],h.z+m[2]*d[0]],f.act=h.tk&&u<6?"sittalk":"chair",h.st==="bench"?f.lookY=h.tk*(u<7?.9:.1):f.lookY=0}else h.k==="phone"?(f.up="phone",f.upm="r",f.lookP=.35,f.ph=1):f.act=h.k==="talk"&&(s+(h.tk?7:0)+100)%14<7?"talk":"listen";h.fc>t.t&&(f.lookY=tt(re(h.fh-h.h),-1.1,1.1),h.k!=="sit"&&h.k!=="phone"&&(f.act="talk")),l(h.id,h.tag,f,h.tint)}}for(let c of t.soc.cast){let h=c.fc>t.t;c.h+=re((h?c.fh:c.h0)-c.h)*Math.min(1,e*4),st(c.x-n.x,c.z-n.z)<60&&l("c"+c.tag[1],c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,idle:"stand2",act:h?"talk":(s+c.x)%17<3?"wave":null},c.tint)}{let c=t.hour();if(c>18.4&&c<23.2&&st(57-n.x,158-n.z)<60){let h=s%24,u=this.W.floor(57,158,5,.5);l("x1","n0",{x:57,y:u,z:158,h:.6,sp:0,act:"danceA",at:h},[.3,.35,.5,.7]),l("x2","n5",{x:57,y:u,z:158,h:.6,sp:0,act:"danceB",at:h},[.8,.3,.4,.7])}}for(let c of t.sellers)if(st(c.x-n.x,c.z-n.z)<45){let u=Math.min(st(t.P.h.x-c.x,t.P.h.z-c.z),st(t.P.l.x-c.x,t.P.l.z-c.z));l(c.id,c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,idle:c.i%2?"stand":"stand2",act:u<3.6?"talk":null,lookY:0},c.tint)}for(let c of[...t.town.cars,...t.town.cops]){if(st(c.x-n.x,c.z-n.z)>22)continue;let h=Yi(c,c.I.seats[0]);l("d"+c.id,c.who,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,act:"car",snap:1,hip:h,v:c},null)}if(t.extraP)for(let c of t.extraP)l(c.id,c.tag,c,c.tint);if(this.fr%200===0)for(let c in this.np)this.fr-this.np[c].seen>900&&delete this.np[c]}sway(t,e,n){if(t.pk||e>60)return 0;t.bo||(t.bo=vs(),t.b=[0,0,0,0,t.v,t.h]);let s=t.b,r=Math.max(n,.008),a=tt((t.v-s[4])/r,-14,10),o=tt(re(t.h-s[5])/r,-2,2),l=tt(o*t.v,-9,9);s[4]=t.v,s[5]=t.h;let c=Math.max(1,Math.ceil(n/.012)),h=n/c,u=tt(Math.abs(t.v)/20,0,1)*.0016*ze(this.t*23+t.x);for(let m=0;m<c;m++)s[1]+=((-a*.0068-s[0])*70-s[1]*9.5)*h,s[0]+=s[1]*h,s[3]+=((l*.0095-s[2])*60-s[3]*8.5)*h,s[2]+=s[3]*h;s[0]=tt(s[0],-.06,.08),s[2]=tt(s[2],-.09,.09),t.bo.makeRotationFromEuler(LM.set(s[0]+u,0,s[2]));let f=t.bo.elements,d=.32;return f[12]=-f[4]*d,f[13]=d-f[5]*d+u*2,f[14]=-f[6]*d,1}carGlow(t,e,n,s){if(n>130||!e.wb||t.t==="plane")return;let r=t.brk?1:0;if(!s&&!r&&!(t.siren&&t.chase))return;let a=this.cam.position,o=ze(t.h)*(a.x-t.x)+Gn(t.h)*(a.z-t.z)>0;for(let l of[1,-1]){let c=Yi(t,[l*e.W*.37,e.H*.47,(o?1:-1)*(e.L/2+.04)]);if(o)s&&this.glow(c[0],c[1],c[2],1.9,.75,.68,.5);else{let h=s*.35+r*.6;h&&this.glow(c[0],c[1],c[2],.75+r*.55,h,h*.1,h*.05)}}if(t.siren&&t.cop){let l=this.t*2.6%1<.5,c=Yi(t,[l?.35:-.35,e.H+.1,-.1]);this.glow(c[0],c[1],c[2],2.4,l?.9:.1,.12,l?.1:.95)}}blob(t,e,n,s,r,a,o,l,c,h){let u=this.blb[t];u.count>=90||h<=0||(Cn(e,n+.035,s,r,a,o,Nf),Nf.scale(s0.set(l,1,c)),u.setMatrixAt(u.count,Nf),u.userData.a.array[u.count++]=h)}cars(t,e){let n=this.cam.position,s=this.models,r=at.uNight.value>.3?1:0,a=t.now(),o=[];for(let p of[...t.veh,...t.town.cars,...t.town.cops,...t.thief?[t.thief]:[]]){let g=p.x-n.x,_=p.z-n.z,y=st(g,_);if(y>(p.t==="plane"?700:p.pk?[120,190,280][this.level]:[230,280,280][this.level])||y>12&&this.off(p.x,p.z,p.t==="plane"?9:5))continue;let M=p.I;Cn(p.x,p.y,p.z,p.h,p.p,p.r,te),p.t!=="boat"&&p.t!=="plane"&&p.st;let T=p.pr||(p.pr=[1,0,0]);this.W.probe(p.x,p.z,T),p.t==="plane"&&p.y>9&&(T[0]=1,T[1]=T[2]=0);let S=r&&(p.drv||p.npc)?1:0,v=[S,p.brk?1:0,p.siren&&(p.chase||t.wanted)?1:0,t.hl===p.id?.5:0],b=M.wb&&p.t!=="plane"?this.sway(p,y,e):0;b&&(Df.copy(te),te.multiply(p.bo)),M.wb&&y<75&&this.blob(1,p.x,p.y,p.z,p.h,p.p,p.r,M.W*1.24,M.L*1.13,.72*tt((75-y)/25,0,1));let P=M.wb&&y>(p===t.myV?30:[9,24,42][this.level])&&s.J.mesh[p.t+"_l"];if(P&&y>[27,55,90][this.level]&&s.J.mesh[p.t+"_f"]){s.put(p.t+"_f",te,p.col,v,T),b&&te.copy(Df),p.cop&&s.put("lightbar",ce.makeTranslation(0,M.H,-.1).premultiply(te),vn,[1,0,1,0],T),p.taxi&&s.put("taxisign",ce.makeTranslation(0,M.H,-.1).premultiply(te),vn,[1,0,0,0],T),S&&y<70&&o.push([p===t.myV?-1:y,p]),this.carGlow(p,M,y,S);continue}{let D=M.wb&&s.J.mesh[p.t+"_l"];s.put(P?p.t+"_l":p.t==="plane"&&y>60?"plane~":p.t,te,p.col,v,T,!!D),D&&y<40&&s.shade(p.t+"_l",te)}y<140&&s.put(p.t+"_g",te,p.col,v,T);let L=b?PM.copy(te):te;if(b&&te.copy(Df),M.wb&&y<(p.t==="plane"?160:[95,130,160][this.level]))for(let D=0;D<4;D++){let I=D%2?-1:1,z=M.wb[D>>1];ce.makeTranslation(I*M.wx,M.wr,z),D<2&&ce.multiply(Xs.makeRotationY(p.st)),ce.multiply(Xs.makeRotationX(p.w)),I<0&&ce.multiply(IM),ce.premultiply(te),s.put((P?"wl_":"w_")+M.wh,ce,vn,Wn,T,1),y<40&&s.shade("wl_"+M.wh,ce)}if(p.cop&&s.put("lightbar",ce.makeTranslation(0,M.H,-.1).premultiply(L),vn,[1,0,1,0],T),p.taxi&&s.put("taxisign",ce.makeTranslation(0,M.H,-.1).premultiply(L),vn,[1,0,0,0],T),p.t==="plane"){let D=M.prop;ce.makeTranslation(...D).multiply(Xs.makeRotationZ(p.pa||0)).premultiply(te),s.put("prop",ce,vn,Wn,T)}S&&M.wb&&y<70&&o.push([p===t.myV?-1:y,p]),this.carGlow(p,M,y,S)}o.sort((p,g)=>p[0]-g[0]);for(let p=0;p<4;p++){let g=o[p],_=at.uHL.value[p],y=at.uHD.value[p];if(g){let M=g[1],T=Yi(M,[0,.75,M.I.L/2+.1]);_.set(T[0],T[1],T[2],1),y.set(ze(M.h)*Gn(M.p-.09),ze(M.p-.09),Gn(M.h)*Gn(M.p-.09))}else _.w=0}let l=t.lift,c=t.W.W.lift[0],h=t.W.W.lift[2];st(c-n.x,h-n.z)<260&&(te.makeTranslation(c,l.y,h),s.put("p_lift",te,vn,Wn,[1,0,.5]),s.put("p_liftg",te,vn,Wn,[1,0,0]));let u=t.W.W.wheel;if(st(u[0]-n.x,u[2]-n.z)<700){Cn(u[0],u[1],u[2],0,0,0,te),te.multiply(ce.makeRotationZ(a*.042)),s.put(this.level<2&&st(u[0]-n.x,u[2]-n.z)>60?"p_wheel~":"p_wheel",te,vn,[1,0,0,0],[1,.4,0]);for(let p=0;p<16;p++){let g=t.cabP(p);s.put(this.level<2&&st(g[0]-n.x,g[1]-n.y,g[2]-n.z)>40?"p_cabin~":"p_cabin",ce.makeTranslation(...g),[[.8,.1,.15],[.1,.4,.7],[.95,.62,.1],[.15,.55,.35]][p%4],Wn,[1,.5,0])}}if(t.rings)for(let p of t.rings)p.ok||(Cn(p.x,p.y,p.z,p.h,0,0,ce),s.put("p_ring",ce,vn,[p.on?1.5:.2,0,0,0],[1,0,0]));if(t.props)for(let p of t.props)Cn(p.x,p.y,p.z,p.h||0,0,0,ce),p.s&&ce.scale(Dt(p.s,p.s,p.s)),s.put("p_"+p.n,ce,p.c||vn,Wn,[1,0,.2]);let f=[uh(a,"z"),uh(a,"x")],d=this.sgM.instanceMatrix.array,m=this.sgC.array,x=0;for(let p of this.sig){if(this.off(p[0],p[2],3)||st(p[0]-n.x,p[2]-n.z)>[100,130,130][this.level]||x>296)continue;let g=p[3]*Math.PI/180;Cn(p[0],p[1]-.55,p[2],g,0,0,te),s.put("p_sigbox",te,vn,Wn,[1,0,0]);let _=f[p[4]];for(let y=0;y<3;y++){ce.makeTranslation(0,.3-y*.3,.135).premultiply(te),ce.toArray(d,x*16);let M=_===2-y;if(M){let T=ce.elements,S=[[.55,.06,.03],[.5,.3,.05],[.05,.5,.2]][y],v=.35+.65*at.uNight.value;this.glow(T[12],T[13],T[14],.95,S[0]*v,S[1]*v,S[2]*v)}m.set(M?[[4,.18,.1],[4,2.1,.15],[.2,3.4,1.1]][y]:[[.12,.01,.01],[.1,.06,.01],[.01,.09,.04]][y],x*3),x++}}this.sgM.count=x,this.sgM.instanceMatrix.needsUpdate=!0,this.sgC.needsUpdate=!0}parts(t,e){let n=t.fx,s=this.pts.geometry.attributes,r=at.uSky.value,a=at.uSun.value,o=at.uExp.value,l=tt((r.x+a.x*.25)*o*.9,.06,1),c=0;for(let u=n.length-1;u>=0;u--){let f=n[u];if(f.l-=e,f.l<=0){n.splice(u,1);continue}f.T===void 0&&(f.T=f.l+e),f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e;let d=f.l/f.T,m;if(f.t==="w")f.vy-=9*e,m=[l*.95,l,l,.75*d,0];else if(f.t==="b")m=[.7*l+.2,.9*l+.1,l,.6,1];else if(f.t==="s")f.s+=e*1.1,f.vx*=.97,f.vz*=.97,f.vy*=.97,m=[l*.45,l*.45,l*.46,.4*d,0];else if(f.t==="m")f.s+=e*.22,m=[l*.5+.3,l*.5+.32,l*.5+.33,.2*Math.sin(d*3.1),0];else if(f.t==="d")f.s+=e*.9,m=[l*.62,l*.55,l*.44,.22*d,0];else if(f.t==="h")f.vx+=ze(f.l*5+f.z)*e*.5,m=[1,.25,.42,Math.min(1,d*2),2];else if(f.t==="c")f.vy=Math.max(f.vy-5*e,-1.3),f.vx*=.985,f.vz*=.985,m=[...f.c,Math.min(1,d*3),0];else{f.vy-=3.2*e;let x=Math.pow(.35,e);f.vx*=x,f.vz*=x,m=[...f.c,d,0]}c<this.NP&&(s.position.setXYZ(c,f.x,f.y,f.z),s.cl.setXYZW(c,m[0],m[1],m[2],m[3]),s.sz.setXY(c,f.s*2,m[4]),c++)}let h=this.cam.position;if(st(h.x-50,h.z-166)<90){let u=this.t;for(let f=0;f<90&&c<this.NP;f++){let d=f*2.39996,m=(u*.9+f*.137)%1,x=.35+m*1.5,p=6.8+m*1.9-m*m*3.9;s.position.setXYZ(c,50+Gn(d)*x,p,166+ze(d)*x),s.cl.setXYZW(c,l,l,l,.5),s.sz.setXY(c,.11,0),c++}}this.pts.geometry.setDrawRange(0,c),s.position.needsUpdate=s.cl.needsUpdate=s.sz.needsUpdate=!0,this.pts.material.uniforms.uPx.value=this.h*this.pr/(2*Math.tan(this.cam.fov*Math.PI/360))}camera(t,e){let n=t.p,s=t.A[t.me],r=this.cam,a,o,l,c=3.3,h=58,u=this.yaw,f=this.pit,d=14,m=.42,x=this.hand>0;this.hand=Math.max(0,(this.hand||0)-e);let p=s.an?s.an.J:[n.x,n.y+1,n.z];a=n.x,o=n.y+1.52,l=n.z;let g=n.veh&&t.getV(n.veh),_=(y,M,T,S,v,b,P,R=3.2)=>{let L=this.cut||t.camK!=="cine"?1:1-Math.exp(-e*R);t.camK="cine";let D=Math.max(.35,this.W.ray(S,v,b,y,M,T,.15));y=S+(y-S)*D,M=v+(M-v)*D,T=b+(T-b)*D,this.cp.lerp(Dt(y,M,T),L),this.look.lerp(Dt(S,v,b),L),this.fov+=(P-this.fov)*L};if(t.pose){let y=t.pose,M=t.now()-y.t0,T=y.o,S=Ve(T.h),v=jt(T.h),b=T.y;if(this.side===void 0||this.pn!==y.t0){this.pn=y.t0;let R=this.W.ray(T.x,b+1.4,T.z,T.x+S[0]*3,b+1.5,T.z+S[2]*3),L=this.W.ray(T.x,b+1.4,T.z,T.x-S[0]*3,b+1.5,T.z-S[2]*3);this.side=y.n==="cheek"||y.n==="hug"||y.n==="propose"?L>=R*.8?-1:1:R>=L*.8?1:-1,this.cut=1}let P=this.side;if(y.n==="selfie")_(T.x+v[0]*.98+S[0]*-.05,b+1.68,T.z+v[2]*.98+S[2]*-.05,T.x,b+1.5,T.z,50);else if(y.n==="dance"){let R=T.h+1+M*.16;_(T.x+ze(R)*3.9,b+1.7+ze(M*.3)*.3,T.z+Gn(R)*3.9,(t.A.h.an.J[0]+t.A.l.an.J[0])/2,b+1.05,(t.A.h.an.J[2]+t.A.l.an.J[2])/2,46,5)}else if(y.n==="shower")_(301.75+ze(M*.12)*.25,9.25,167+M*.05,T.x-.1,8.98,T.z,40,3);else{let R={hug:2.2,kiss:1.75,cheek:2,five:2.8,propose:M>7?2.5:3.1}[y.n]-Math.min(.35,M*.07),L=T.h+(P>0?Math.PI/2:-Math.PI/2)+(y.n==="kiss"?-.18+M*.07:-.25+M*.09)*P,D=y.n==="propose"&&M<7?1.15:y.n==="five"?1.35:1.47;_(T.x+ze(L)*R,b+D+.12,T.z+Gn(L)*R,T.x,b+D,T.z,y.n==="kiss"?34:38,6)}}else if(t.soc.cur){let y=t.soc.cur,M=Math.atan2(n.x-y.x,n.z-y.z),T=Ve(M),S=jt(M),v=this.ts||1;if(this.tc!==y){this.tc=y;let b=P=>this.W.ray(y.x,y.y+1.5,y.z,y.x+S[0]*1.9+T[0]*P,y.y+1.65,y.z+S[2]*1.9+T[2]*P,.15);this.ts=b(.95)>=b(-.95)?1:-1}_(y.x+S[0]*1.75+T[0]*1.25*v,y.y+1.6,y.z+S[2]*1.75+T[2]*1.25*v,y.x,y.y+1.04,y.z,46,5)}else if(n.mode==="bed"){let y=t.W.W.bed;_(y[0]+2.1-ze(this.t*.1)*.2,y[1]+1.75,y[2]+1.7,y[0]+.1,y[1]+.62,y[2]-.35,46,1.6)}else{t.camK="f";{let U=1-Math.exp(-e*16),B=(this.ly||0)*U,Y=(this.lp||0)*U;this.yaw=re(this.yaw+B),this.pit=tt(this.pit+Y,-.55,1.25),this.ly=(this.ly||0)-B,this.lp=(this.lp||0)-Y}if(n.mode!=="car"&&(this.lv=null),n.mode==="car"&&g){this.lv!==g.id&&(this.lv=g.id,this.yaw=g.h);let U=g.t==="plane",B=g.t==="boat";a=g.x,o=g.y+(U?1.9:1.35),l=g.z,c=U?11:B?9:g.I.L+1.7;let Y=st(g.vx,g.vz);if(c+=tt(Y*.035,0,2),h=58+tt(Y*.38,0,18),m=0,!x&&Y>1.2||U&&!x){let q=g.v<-1&&!U?g.h+Math.PI:g.h;this.yaw=re(this.yaw+re(q-this.yaw)*(1-Math.exp(-e*(U?2.4:2.9)))),this.pit+=((U?.12-g.p*.55:.15-g.p*.6)-this.pit)*(1-Math.exp(-e*2))}}else if(n.mode==="swim")o=Math.max(n.y+(n.dip>.5?.2:.75),n.y+.2),c=4,m=0;else if(n.mode==="dive")c=5.5,m=0,h=68,x||(this.yaw+=re(n.h-this.yaw)*(1-Math.exp(-e*2)),this.pit+=(.5-this.pit)*(1-Math.exp(-e*2)));else if(n.mode==="chute")c=9.5,o=n.y+3,m=0,h=64,x||(this.yaw+=re(n.h-this.yaw)*(1-Math.exp(-e*1.7)),this.pit+=(.22-this.pit)*(1-Math.exp(-e*2)));else if(n.mode==="wheel"){let U=t.cabP(n.cab);a=U[0],o=U[1]-.75,l=U[2]-.3,c=2.9,m=0}else n.mode==="sit"?(o=n.y+1.05,c=2.7,m=.2):n.mode==="cell"?c=2.6:(n.sp>4&&(h=61+tt(n.sp-5,0,1.6)*3,c=3.9),!x&&n.sp>.6&&(this.yaw=re(this.yaw+re(n.h-this.yaw)*(1-Math.exp(-e*.55))*tt(1-Math.abs(re(n.h-this.yaw))/1.5,0,1))));n.mode==="foot"&&this.W.roof(n.x,n.y,n.z,4.6)&&(c=Math.min(c,2.5),o+=.04,m=.3),u=this.yaw,f=this.pit,c*=this.zoom||1,this.dist+=(c-this.dist)*(1-Math.exp(-e*4));let M=Gn(f),T=-ze(u)*M,S=-Gn(u)*M,v=ze(f),b=this.tg||(this.tg=Dt(a,o,l)),P=n.mode==="car"||this.cut?1:1-Math.exp(-e*22),R=this.cut?1:1-Math.exp(-e*10);b.x+=(a-b.x)*P,b.z+=(l-b.z)*P,b.y+=(o-b.y)*(n.mode==="car"&&g&&g.t==="plane"?1:R);let L=b.x-Gn(u)*m,D=b.z+ze(u)*m,I=this.W.ray(b.x,b.y,b.z,L+T*this.dist,b.y+v*this.dist,D+S*this.dist,.22);n.mode==="car"&&g&&g.t==="plane"&&(I=1),this.kk=I<(this.kk||1)?I:(this.kk||1)+(I-(this.kk||1))*(1-Math.exp(-e*3)),I=Math.max(.12,this.kk),this.cp.set(b.x+(L-b.x+T*this.dist)*I,b.y+v*this.dist*I,b.z+(D-b.z+S*this.dist)*I);let z=this.W.ground(this.cp.x,this.cp.z)+.25;this.cp.y<z&&(this.cp.y=z);let H=n.mode==="swim"?n.wl:0;(n.mode!=="swim"||n.dip<.5)&&this.cp.y<H+.35&&this.W.ground(this.cp.x,this.cp.z)<H-.3&&Math.abs(n.y-H)<12&&(this.cp.y=H+.35),this.look.set(b.x+(L-b.x)*I,b.y,b.z+(D-b.z)*I),this.fov+=(h-this.fov)*(1-Math.exp(-e*4))}if(r.position.copy(this.cp),t.shake>0){t.shake=Math.max(0,t.shake-e*1.6);let y=t.shake*t.shake*.25;r.position.x+=(Math.random()-.5)*y,r.position.y+=(Math.random()-.5)*y}r.lookAt(this.look),g&&g.t==="plane"&&!t.pose&&r.rotateZ(-g.r*-.35),(Math.abs(r.fov-this.fov)>.02||this.ca!==r.aspect)&&(r.fov=this.fov,this.ca=r.aspect,r.updateProjectionMatrix()),r.updateMatrixWorld(),this.fw=r.getWorldDirection(this.fw||Dt()),this.cw=Math.tan(r.fov*Math.PI/360)*r.aspect,this.cut=0,t.camYaw=Math.atan2(this.fw.x,this.fw.z)}menu(t,e){t.S.off0=1;let n=this.t*.035,s=this.cam;this.fr=(this.fr||0)+1,this.t+=e,at.uTime.value=this.t,xf(17.55),s.position.set(30+ze(n)*120,26+ze(n*.7)*6,330+Gn(n)*26),s.lookAt(20,16,120),(this.cam.fov!==50||this.ca!==s.aspect)&&(s.fov=this.fov=50,this.ca=s.aspect,s.updateProjectionMatrix()),s.updateMatrixWorld(),this.cp.copy(s.position),this.fw=s.getWorldDirection(this.fw||Dt()),this.cw=1e3,at.uCam.value.copy(s.position),at.uUnder.value=0,at.uFogD.value=.001,this.W.cull(s.position,900,1),this.models.begin(),this.crowd.begin(),this.cars(t,e),this.models.end(),this.crowd.end(),this.sea.material.uniforms.uO.value.set(s.position.x,0,s.position.z),(!this.msh||this.fr%600===0)&&(this.ss.full(),this.msh=1),this.ds.render(Dt(s.position.x,-50,s.position.z));let r=this.r;r.setRenderTarget(null),r.clear(),r.render(this.scene,s)}frame(t,e){this.fr=(this.fr||0)+1,this.t+=e,at.uTime.value=this.t,xf(t.hour()),this.camera(t,e);let n=this.cam.position;at.uCam.value.copy(n);let s=t.W.W.pool,r=n.x>s[0]&&n.x<s[2]&&n.z>s[1]&&n.z<s[3]?4.02:0;at.uUnder.value=n.y<r-.02&&this.W.ground(n.x,n.z)<r-.3?1:0,at.uFogD.value=at.uUnder.value?.02:ni(.0013,9e-4,tt(n.y/120,0,1))*at.uFogK,this.gn=0,this.fw&&this.W.cull(n,[520,900,1300][this.level]+n.y*3,[.62,1,1.3][this.level],this.fw,Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect),this.models.fo=this.crowd.fo=t.pose?{x:t.pose.o.x,y:t.pose.o.y,z:t.pose.o.z}:{x:t.p.x,y:t.p.y,z:t.p.z},this.models.begin(),this.crowd.begin();for(let c of this.blb)c.count=0;this.people(t,e),this.npcs(t,e),this.cars(t,e),this.models.end(),this.crowd.end();for(let c of this.blb)c.visible=c.count>0,c.instanceMatrix.needsUpdate=c.userData.a.needsUpdate=!0;this.shU.value=t.stm||0;{let c=st(n.x-_e.x,n.z-_e.z)<45&&n.y>6;for(let h of this.shw)h.visible=c}this.parts(t,e),this.glows(t,e),this.arrows(t);let a=t.mark;if(this.beam.visible=!!a&&!t.pose,a){let c=a.x>287&&a.x<305&&a.z>158&&a.z<172,h=st(a.x-n.x,a.z-n.z),u=c?.34:tt(h*.012,a.r?a.r*.5:.7,4);this.beam.scale.set(u,c?2.4:tt(h*.22,5,60),u),this.beam.position.set(a.x,a.y+this.beam.scale.y/2,a.z)}this.sea.material.uniforms.uO.value.set(n.x,0,n.z),this.cut0!==1?(this.ss.full(),this.cut0=1):this.ss.update();let o=t.pose?Dt(t.pose.o.x,t.pose.o.y+.8,t.pose.o.z):Dt(t.p.x,t.p.y+.5,t.p.z);t.p.mode==="bed"&&(o.y=8),this.ds.span=13,this.ds.render(o);let l=this.r;this.mirror(),l.setRenderTarget(null),l.clear(),l.render(this.scene,this.cam)}};var DM="https://uitwqjlrogdzrbtygcaa.supabase.co",zM="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",Mh=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(DM,zM,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("hayat-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&(this.send("ping",performance.now()),this.best&&(this.best*=1.01))},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",[e,Date.now()]);return}if(t==="pong"){let n=(performance.now()-e[0])/1e3;if(this.rtt=this.rtt*.6+n*.4,this.me==="l"){let s=e[1]+n*500-Date.now();(this.best===void 0||n<this.best*1.15)&&(this.best=n,this.off=this.off===void 0?s:this.off*.5+s*.5)}return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){if(/^testroom/.test(this.room))return null;try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){if(!/^testroom/.test(this.room))try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};var xe,ts,wh,Ys,r0,Uf,bh,_s,Ff={},Kt={vol:1,music:1,unlock(){if(xe){xe.state==="suspended"&&xe.resume();return}try{xe=new(window.AudioContext||window.webkitAudioContext)}catch{return}ts=xe.createGain(),ts.gain.value=this.vol;let i=xe.createDynamicsCompressor();ts.connect(i),i.connect(xe.destination),wh=xe.createBuffer(1,xe.sampleRate*2,xe.sampleRate);let t=wh.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;r0=a0("lowpass",420),Uf=a0("bandpass",700);let e=n=>{let s=xe.createOscillator(),r=xe.createBiquadFilter(),a=xe.createGain();return s.type=n,r.type="lowpass",r.frequency.value=400,a.gain.value=0,s.connect(r),r.connect(a),a.connect(ts),s.start(),{o:s,f:r,g:a}};Ys=[e("sawtooth"),e("square")],bh=e("triangle"),bh.f.frequency.value=2200,_s=xe.createGain(),_s.gain.value=0,_s.connect(ts)},set(i){this.vol=i,ts&&(ts.gain.value=i)},play(i,t=.5,e=0){if(!xe||!this.vol)return;let n=xe.currentTime;if(Ff[i]&&n-Ff[i]<(i==="skid"?.16:i==="crash"?.15:.05))return;Ff[i]=n;let s=Of[i];s&&t>.01&&s(n,t,e)},frame(i){if(!xe)return;let t=xe.currentTime,e=.08,n=i.eng;if(n){let s=n.plane?46+n.r*60:n.boat?38+n.r*60:34+n.r*95;Ys[0].o.frequency.setTargetAtTime(s,t,e),Ys[1].o.frequency.setTargetAtTime(s*.5,t,e),Ys[0].f.frequency.setTargetAtTime(240+n.r*900+n.t*500,t,e),Ys[0].g.gain.setTargetAtTime(.05+n.t*.05+n.r*.03,t,e),Ys[1].g.gain.setTargetAtTime(.05,t,e)}else Ys[0].g.gain.setTargetAtTime(0,t,e),Ys[1].g.gain.setTargetAtTime(0,t,e);r0.g.gain.setTargetAtTime(i.sea*(.1+.05*Math.sin(t*.7)),t,.3),Uf.g.gain.setTargetAtTime(i.wind*.22,t,.2),Uf.f.frequency.setTargetAtTime(500+i.wind*900,t,.2),bh.g.gain.setTargetAtTime(i.siren*.05,t,.1),bh.o.frequency.setTargetAtTime(700+330*Math.sin(t*4.2),t,.05),_s.gain.setTargetAtTime(this.music?i.music*.5:0,t,.8),i.music>0&&this.music&&FM(t,i.waltz),i.bird&&Math.random()<.004&&Of.bird(t,.05,Math.random()*2-1),i.cricket&&Math.random()<.012&&Of.cricket(t,.02,Math.random()*2-1)}};function a0(i,t){let e=xe.createBufferSource(),n=xe.createBiquadFilter(),s=xe.createGain();return e.buffer=wh,e.loop=!0,n.type=i,n.frequency.value=t,s.gain.value=0,e.connect(n),n.connect(s),s.connect(ts),e.start(),{f:n,g:s}}var l0=(i,t)=>{if(!xe.createStereoPanner)return t||ts;let e=xe.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,i||0)),e.connect(t||ts),e},tn=(i,t,e,n,s,r,a,o=1)=>{let l=xe.createBufferSource(),c=xe.createBiquadFilter(),h=xe.createGain();l.buffer=wh,c.type=n,c.Q.value=o,c.frequency.setValueAtTime(s,i),r&&c.frequency.exponentialRampToValueAtTime(r,i+e),h.gain.setValueAtTime(t,i),h.gain.exponentialRampToValueAtTime(5e-4,i+e),l.connect(c),c.connect(h),h.connect(l0(a)),l.start(i,Math.random()),l.stop(i+e+.02)},Ae=(i,t,e,n,s,r="sine",a=0,o,l=.005)=>{let c=xe.createOscillator(),h=xe.createGain();c.type=r,c.frequency.setValueAtTime(n,i),s&&c.frequency.exponentialRampToValueAtTime(s,i+e),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(t,i+l),h.gain.exponentialRampToValueAtTime(4e-4,i+e),c.connect(h),h.connect(l0(a,o)),c.start(i),c.stop(i+e+.02)},Of={shower:(i,t,e)=>{tn(i,t*.35,1.5,"bandpass",3200,2900,e,.4),tn(i+.2,t*.2,1.3,"highpass",5200,5200,e)},step:(i,t,e)=>{tn(i,t*.5,.07,"lowpass",900,250,e),Ae(i,t*.25,.05,110,60,"sine",e)},splash:(i,t,e)=>{tn(i,t*.5,.5,"bandpass",1500,400,e,.7),tn(i+.06,t*.25,.7,"highpass",2500,1200,e)},door:(i,t,e)=>{tn(i,t*.5,.09,"lowpass",500,120,e),Ae(i,t*.4,.1,95,50,"sine",e)},crash:(i,t,e)=>{tn(i,t,.35,"lowpass",2600,200,e),tn(i+.03,t*.4,.5,"highpass",3e3,5e3,e),Ae(i,t*.8,.2,90,35,"sine",e)},thud:(i,t,e)=>{Ae(i,t,.18,100,40,"sine",e),tn(i,t*.5,.12,"lowpass",700,150,e)},skid:(i,t,e)=>tn(i,t*.22,.22,"bandpass",1150+Math.random()*200,0,e,7),horn:(i,t,e)=>{Ae(i,t*.2,.42,392,0,"sawtooth",e),Ae(i,t*.2,.42,494,0,"sawtooth",e)},ding:(i,t,e)=>{Ae(i,t*.3,.9,1046,0,"sine",e),Ae(i+.12,t*.25,1.1,1318,0,"sine",e)},cash:(i,t)=>{Ae(i,t*.2,.1,1500,0,"triangle"),Ae(i+.07,t*.25,.4,2e3,0,"triangle")},eat:(i,t,e)=>{for(let n=0;n<4;n++)tn(i+1.4+n*.3,t*.4,.08,"bandpass",1800,700,e,2)},sip:(i,t,e)=>tn(i+1,t*.2,.5,"bandpass",2600,3600,e,5),chute:(i,t,e)=>{tn(i,t,.5,"lowpass",500,1800,e),Ae(i+.3,t*.6,.25,80,40,"sine",e)},wind:(i,t)=>tn(i,t*.5,1.2,"bandpass",400,1400),lift:(i,t,e)=>{Ae(i,t*.2,.5,180,240,"triangle",e)},fry:(i,t,e)=>{for(let n=0;n<26;n++)tn(i+n*.16+Math.random()*.1,t*.16,.12,"highpass",3800,5200,e)},jail:(i,t)=>{Ae(i,t*.5,.9,220,215,"square"),tn(i,t*.5,.2,"bandpass",2400,1800,0,6)},win:(i,t)=>[523,659,784,1046].forEach((e,n)=>{Ae(i+n*.11,t*.25,.9,e,0,"triangle"),Ae(i+n*.11,t*.08,.9,e*2,0,"sine")}),boom:(i,t,e)=>{tn(i+.12,t*.7,1.1,"lowpass",500,60,e);for(let n=0;n<8;n++)tn(i+.5+Math.random()*.8,t*.1,.05,"highpass",4e3,0,e)},bird:(i,t,e)=>{let n=2600+Math.random()*1400;for(let s=0;s<2+Math.random()*3;s++)Ae(i+s*.13,t,.1,n,n*(1.2+Math.random()*.3),"sine",e)},cricket:(i,t,e)=>{for(let n=0;n<4;n++)Ae(i+n*.05,t,.035,4300,0,"sine",e)},tap:(i,t)=>Ae(i,t*.12,.05,700,500,"triangle"),msg:(i,t)=>{Ae(i,t*.2,.15,880,0),Ae(i+.1,t*.2,.3,1175,0)}},ys=0,Bf=0,UM=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,220,246.9]],o0=[440,493.9,523.3,587.3,659.3,783.9,880],Sh=3;function FM(i,t){for(ys<i&&(ys=i+.05);ys<i+.3;){let e=t?.3:.34,n=t?6:8,s=UM[(Bf/n|0)%4],r=Bf%n;r===0&&s.forEach(a=>Ae(ys,.045,e*n*1.1,a,0,"sine",0,_s,.25)),r===0&&Ae(ys,.13,.8,s[0]/2,0,"triangle",0,_s),Ae(ys,.05,.7,s[r%3]*(r%2?2:1),0,"triangle",-.3,_s),Math.random()<(t?.62:.42)&&(Sh=Math.max(0,Math.min(6,Sh+(Math.random()*5|0)-2)),Ae(ys,.075,1.1,o0[Sh],0,"triangle",.3,_s),Ae(ys,.02,.7,o0[Sh]*2,0,"sine",.3,_s)),Bf++,ys+=e}}var OM=[-200,-100,0,100,200],BM=[-160,-60,40,140,220],Ci=Math.hypot,Ri=[[294.9,167.2],[295.8,162],[295.4,158.75],[287.9,158.75],[288.1,161],[295.6,161.4]],c0=[[296.3,159.6],[296.3,156.6],[296.5,148.5],[296.5,143.6]],Vf=i=>i.x>287&&i.x<305&&i.z>158&&i.z<172,h0=(i,t)=>{let e=0,n=1e9;return i.forEach((s,r)=>{let a=Ci(s[0]-t.x,s[1]-t.z);a<n&&(n=a,e=r)}),e},kf=null;function kM(i){if(kf)return kf;let t=[],e=[],n=(f,d,m,x)=>(t.push({x:f,z:d,y:m,g:x,e:[]}),t.length-1),s=(f,d)=>{let m=Ci(t[f].x-t[d].x,t[f].z-t[d].z);t[f].e.push([d,m]),t[d].e.push([f,m]),e.push([f,d,m])};for(let f=0;f<5;f++)for(let d=0;d<5;d++)n(OM[f],BM[d],4,1);for(let f=0;f<5;f++)for(let d=0;d<5;d++)f<4&&s(f*5+d,f*5+d+5),d<4&&s(f*5+d,f*5+d+1);let r=(f,d,m=4)=>{let x=d,p=[];return f.forEach((g,_)=>{if(_%m&&_!==f.length-1)return;let y=n(g[0],g[2],g[1],0);p.push(y),x>=0&&s(x,y),x=y}),p},a=(f,d,m)=>f.reduce((x,p)=>Ci(t[p].x-d,t[p].z-m)<Ci(t[x].x-d,t[x].z-m)?p:x,f[0]),o=r(i.roads.mount[0],2,3);r(i.roads.cape[0],4);let l=r(i.roads.air[0],10),c=r(i.roads.east[0],23),h=r(i.roads.ring[0],-1);s(a(l,0,-212),h[0]),s(h[h.length-1],a(c,326,140));let u=n(-345,-8,72.8,0);return s(o[o.length-1],u),kf={N:t,E:e}}function u0(i,t){let e=null;for(let[n,s,r]of i.E){let a=i.N[n],o=i.N[s],l=o.x-a.x,c=o.z-a.z,h=Math.max(0,Math.min(1,((t.x-a.x)*l+(t.z-a.z)*c)/(r*r||1))),u=a.x+l*h,f=a.z+c*h,d=a.y+(o.y-a.y)*h,m=Ci(t.x-u,t.z-f)+Math.max(0,Math.abs(d-(t.y||4))-4)*6;(!e||m<e.d)&&(e={d:m,x:u,z:f,i:n,j:s,k:h,l:r})}return e}function f0(i,t,e,n){let s=[i.x,i.z],r=[t.x,t.z],a=Vf(i),o=Vf(t),l=a&&i.z<159.4&&i.x<295.3&&i.y>4.5,c=[],h=i;if(a){if(o)return i.y>6.2==t.y>6.2&&!l?[s,r]:[s,...l?t.y>6.2?[Ri[2],Ri[1]]:Ri.slice(3):i.y>6.2?Ri.slice(Math.max(1,h0(Ri.slice(0,3),i))):Ri.slice(0,5).reverse(),r];l?c.push(...Ri.slice(3)):i.y>6.2?c.push(...Ri.slice(Math.max(1,h0(Ri.slice(0,3),i)))):i.x<293&&i.z<160.2&&c.push(...Ri.slice(4)),c.push(...c0),h={x:296.5,z:148,y:4}}let u=[r],f=t;if(o&&(u=[...c0.slice().reverse(),...t.y>6.2?Ri.slice().reverse():[],r],f={x:296.5,z:148,y:4},i.x>285&&i.x<322&&i.z>143&&i.z<158))return[s,...u.slice(i.z>149&&Math.abs(i.x-296.3)<3?1:0)];if(!a&&!o&&Ci(s[0]-r[0],s[1]-r[1])<34)return[s,r];let d=!a&&i.x>279&&i.x<323&&i.z>145&&i.z<206;d&&(i.z>149&&c.push([296.5,148.5]),c.push([296.5,143.6]),h={x:296.5,z:143.6,y:4});let m=kM(e),x=u0(m,h),p=u0(m,f),g=m.N.map(()=>1e9),_=m.N.map(()=>-1),y=new Set;for(g[x.i]=x.k*x.l,g[x.j]=(1-x.k)*x.l;;){let U=-1;for(let B=0;B<g.length;B++)!y.has(B)&&g[B]<1e9&&(U<0||g[B]<g[U])&&(U=B);if(U<0)break;y.add(U);for(let[B,Y]of m.N[U].e)g[U]+Y<g[B]&&(g[B]=g[U]+Y,_[B]=U)}let M=x.i===p.i&&x.j===p.j,T=g[p.i]+p.k*p.l,S=g[p.j]+(1-p.k)*p.l,v=[];if(!M){let U=T<S?p.i:p.j;for(;U>=0;)v.unshift(U),U=_[U]}let b=n?0:7.4,P=U=>U+(Math.sign(f.x-U)||1)*b,R=U=>U+(Math.sign(f.z-U)||1)*b,L=U=>m.N[U.i].g&&m.N[U.j].g,D=U=>L(U)?m.N[U.i].x===m.N[U.j].x?[P(U.x),U.z]:[U.x,R(U.z)]:[U.x,U.z],I=[D(x),...v.map(U=>m.N[U].g?[P(m.N[U].x),R(m.N[U].z)]:[m.N[U].x,m.N[U].z]),D(p)],z=I;if(!a&&!d&&x.d<11){let U=n?13:11;for(z=I.slice();z.length>1;){let B=z[0],Y=z[1],q=Ci(Y[0]-B[0],Y[1]-B[1]);if(U<=q){z[0]=[B[0]+(Y[0]-B[0])*U/(q||1),B[1]+(Y[1]-B[1])*U/(q||1)];break}U-=q,z.shift()}z.length===1&&(z=[])}let H=[s];for(let U of[...c,...z,...u]){let B=H[H.length-1];Ci(B[0]-U[0],B[1]-U[1])>.8&&H.push(U)}return H}var Hf={x:0,z:0},Th=(i,t,e,n)=>(Hf.x=t,Hf.z=e,!i.push(Hf,.38,i.floor(t,e,n+.3,.5),1.6)),HM=(i,t,e,n)=>{let s=Ci(e[0]-t[0],e[1]-t[1]),r=Math.ceil(s/.5);for(let a=1;a<=r;a++)if(!Th(i,t[0]+(e[0]-t[0])*a/r,t[1]+(e[1]-t[1])*a/r,n))return a/r;return 0};function d0(i,t,e){if(!i||Vf(e)||i.length<2)return i;let n=e.y,s=0,r=0,a=null,o=0,l=0;for(let L=1;L<i.length&&!a&&s<34;L++){let D=i[L-1],I=i[L],z=Ci(I[0]-D[0],I[1]-D[1]);for(let H=.5;H<=z+.49;H+=.5){let U=Math.min(1,H/(z||1)),B=D[0]+(I[0]-D[0])*U,Y=D[1]+(I[1]-D[1])*U;if(s+H>34)break;if(!Th(t,B,Y,n))r=1,l=s+H;else if(r&&s+H>l+1.4){a=[B,Y],o=L;break}}s+=z}if(!r||!a)return i;let c=42,h=c*2+1,u=(L,D)=>(L+c)*h+D+c,f=e.x,d=e.z,m=Math.round(a[0]-f),x=Math.round(a[1]-d),p=new Float32Array(h*h).fill(1e9),g=new Int32Array(h*h).fill(-1),_=new Uint8Array(h*h),y=Array.from({length:160},()=>[]),M=0,T=0,S=(L,D,I)=>{let z=Math.min(159,Math.round(p[L]+Ci(m-D,x-I)));y[z].push([D,I]),z<M&&(M=z)};p[u(0,0)]=0,S(u(0,0),0,0);let v=!1;for(;M<160&&T<5200;){let L=y[M].pop();if(!L){M++;continue}let[D,I]=L,z=u(D,I);if(!(_[z]&1)){if(_[z]|=1,T++,D===m&&I===x){v=!0;break}for(let H=-1;H<2;H++)for(let U=-1;U<2;U++){if(!H&&!U)continue;let B=D+H,Y=I+U;if(Math.abs(B)>c||Math.abs(Y)>c)continue;let q=u(B,Y);if(_[q]&5)continue;if(!(_[q]&2)&&(_[q]|=2,!(B===m&&Y===x)&&!Th(t,f+B,d+Y,n))){_[q]|=4;continue}let Q=p[z]+(H&&U?1.414:1);Q<p[q]-1e-4&&Th(t,f+D+H/2,d+I+U/2,n)&&(p[q]=Q,g[q]=z,S(q,B,Y))}}}if(!v)return i;let b=[];for(let L=u(m,x);L>=0;L=g[L])b.unshift([f+Math.floor(L/h)-c,d+L%h-c]);let P=[b[0]],R=0;for(;R<b.length-1;){let L=Math.min(b.length-1,R+14);for(;L>R+1&&HM(t,b[R],b[L],n);)L--;P.push(b[L]),R=L}return[...P,...i.slice(o)]}{let i=window.fetch.bind(window);window.fetch=async(t,e)=>{if(typeof t!="string"||!t.startsWith("assets/"))return i(t,e);for(let n=0;;n++){try{let r=await i(t,e);if(r.ok||n>4)return r}catch(r){if(n>4)throw r}let s=document.getElementById("ldm");s&&(s.textContent="النت بطيء، عم نحاول كمان مرة"),await new Promise(r=>setTimeout(r,500*2**n))}}}var zt=i=>document.querySelector(i),Ks=new URLSearchParams(location.search),Co=Ks.has("test");window.__test=Co;var Wt={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},Ao=Ks.get("room")||Wt.get("mk_room"),Ge=Ks.get("p")||Wt.get("mk_me")||null,td=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches;td&&Wt.get("hayat_v")!=="5"&&(Wt.set("hayat_g",null),Wt.set("hayat_q",null),Wt.set("hayat_try",null),Wt.set("hayat_v","5"));var Xn=Ks.has("q")?+Ks.get("q"):Wt.get("hayat_g")!==null?+Wt.get("hayat_g"):td?0:1;Wt.get("hayat_try")!==null&&!Ks.has("q")&&(Xn=Math.max(0,+Wt.get("hayat_try")-1),Wt.set("hayat_g",Xn));var p0=14;Ks.has("q")||Wt.set("hayat_try",Xn);var Dh=()=>Wt.set("hayat_try",null);addEventListener("pagehide",Dh);var Nt=new _h(zt("#c"),Xn),va=!1,Li=0,oi=0,C,Ze,$s=!1,w0=0;zt("#c").addEventListener("webglcontextlost",i=>{i.preventDefault();let t=document.hidden;t||(Wt.set("hayat_g",Math.max(0,Xn-1)),Xn===0&&Wt.set("hayat_q",0)),Dh(),window.__diag("hayat",`v5 context lost lvl ${Xn} q ${Nt.q} hidden ${t} after ${Math.round(Ph)}s`),C&&C.store(),t?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()});function T0(){let i=innerWidth,t=innerHeight;va=t>i*1.05;let e=zt("#app").style;Li=va?t:i,oi=va?i:t,e.width=Li+"px",e.height=oi+"px",e.transformOrigin="0 0",e.transform=va?`translateX(${i}px) rotate(90deg)`:"",Nt.size(Li,oi)}addEventListener("resize",T0);var is=i=>va?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY];function VM(){if(!(!td||Co))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var Ih=+(Wt.get("hayat_sens")||1),Lh=0,Zf=0,li={x:0,y:0,r:0,d:0,t:0,b:0},Je={},Er=null,Ro=[0,0],ya=null,To=[0,0],Eh=0,$f=0,E0=0,A0=0,R0=0,ci=zt("#joy"),ed=zt("#joy i"),Po=zt("#lz"),Io=zt("#look"),C0=(i,t)=>{let e=(i-Ro[0])/56,n=(t-Ro[1])/56,s=st(e,n);s>1&&(e/=s,n/=s);let r=st(e,n),a=r<.14?0:(r-.14)/.86/r;li.x=e*a,li.y=-n*a,ed.style.transform=`translate(${e*38}px,${n*38}px)`};Po.addEventListener("pointerdown",i=>{if(Er!==null)return;Kt.unlock(),Er=i.pointerId;try{Po.setPointerCapture(Er)}catch{}let[t,e]=is(i);Ro=[tt(t,70,Li*.42),tt(e,90,oi-66)],ci.style.left=Ro[0]-62+"px",ci.style.top=Ro[1]-62+"px",ci.style.bottom="auto",ci.classList.add("on"),C0(t,e)});Po.addEventListener("pointermove",i=>{i.pointerId===Er&&C0(...is(i))});var P0=i=>{i.pointerId===Er&&(Er=null,li.x=li.y=0,ed.style.transform="",ci.classList.remove("on"),ci.style.left=ci.style.top=ci.style.bottom="")};Po.addEventListener("pointerup",P0);Po.addEventListener("pointercancel",P0);Io.addEventListener("pointerdown",i=>{if(Kt.unlock(),ya===null){ya=i.pointerId,To=is(i);try{Io.setPointerCapture(ya)}catch{}}});Io.addEventListener("pointermove",i=>{if(i.pointerId!==ya)return;let[t,e]=is(i);Nt.ly=(Nt.ly||0)-(t-To[0])*.0042*Ih,Nt.lp=(Nt.lp||0)+(e-To[1])*.0028*Ih,Lh+=Math.abs(t-To[0]),Nt.hand=3,To=[t,e]});var I0=i=>{i.pointerId===ya&&(ya=null)};Io.addEventListener("pointerup",I0);Io.addEventListener("pointercancel",I0);addEventListener("wheel",i=>{Nt.zoom=tt((Nt.zoom||1)*(1+Math.sign(i.deltaY)*.08),.6,1.8)},{passive:!0});var ss=zt("#wz"),m0=zt("#wz svg"),Lo=zt("#lvr"),GM=zt("#lvr i"),js=null,bs=0,ns=0,xa=[0,0],Ss=0,Ii=null,_a=null,jf=115,WM=()=>{let i=ss.getBoundingClientRect();return is({clientX:i.left+i.width/2,clientY:i.top+i.height/2})},zh=()=>ss.classList.contains("pl"),nd=()=>{zh()?(m0.style.transform=`translateY(${(ns*15).toFixed(1)}px) rotate(${(bs*45).toFixed(1)}deg) scale(${(1+ns*.06).toFixed(3)})`,li.x=bs,li.y=ns):(m0.style.transform=`rotate(${Ss.toFixed(1)}deg)`,li.x=Ss/jf,li.y=0)};ss.addEventListener("pointerdown",i=>{if(js===null){i.preventDefault(),Kt.unlock(),js=i.pointerId;try{ss.setPointerCapture(js)}catch{}xa=is(i),ss.classList.add("on")}});ss.addEventListener("pointermove",i=>{if(i.pointerId!==js)return;let t=is(i),e=t[0]-xa[0],n=t[1]-xa[1];if(zh())bs=tt(bs+e/62,-1,1),ns=tt(ns+n/55,-1,1);else{let s=WM(),r=xa[0]-s[0],a=xa[1]-s[1],o=t[0]-s[0],l=t[1]-s[1],c=Math.min(st(r,a),st(o,l));Ss=tt(Ss+(c>24?Math.atan2(r*l-a*o,r*o+a*l)*57.3:e*1.4),-jf,jf)}xa=t,nd()});var L0=i=>{i.pointerId===js&&(js=null,ss.classList.remove("on"))};ss.addEventListener("pointerup",L0);ss.addEventListener("pointercancel",L0);function qM(i){if(js!==null||!(Ss||bs||ns))return;let t=Math.exp(-i*9);Ss*=t,bs*=t,ns*=t,Math.abs(Ss)<.5&&(Ss=0),st(bs,ns)<.01&&(bs=ns=0),nd()}var N0=i=>{let t=Lo.getBoundingClientRect(),e=is({clientX:t.left,clientY:t.top})[1],n=is({clientX:t.right,clientY:t.bottom})[1],s=Math.min(e,n),r=Math.abs(n-e);Ii=tt(1-(is(i)[1]-s-18)/(r-36),0,1),Ii<.05&&(Ii=0),Ii>.95&&(Ii=1)};Lo.addEventListener("pointerdown",i=>{i.preventDefault(),Kt.unlock(),_a=i.pointerId;try{Lo.setPointerCapture(_a)}catch{}N0(i)});Lo.addEventListener("pointermove",i=>{i.pointerId===_a&&N0(i)});for(let i of["pointerup","pointercancel"])Lo.addEventListener(i,t=>{t.pointerId===_a&&(_a=null)});var No=(i,t)=>{let e=zt(i);e.addEventListener("pointerdown",s=>{s.preventDefault(),Kt.unlock();try{e.setPointerCapture(s.pointerId)}catch{}e.classList.add("dn"),t(1)});let n=()=>{e.classList.remove("dn"),t(0)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)};No("#bJ",i=>i&&C.jump(C.p));No("#bG",i=>$f=i);No("#bK",i=>E0=i);No("#bH",i=>A0=i);No("#bU",i=>R0=i);zt("#bR").addEventListener("pointerdown",i=>{i.preventDefault(),Eh=!Eh,zt("#bR").classList.toggle("tg",!!Eh)});addEventListener("keydown",i=>{if(!(i.repeat||!C||!$s)){if(Je[i.code]=1,Kt.unlock(),i.code==="Space"&&C.p.mode==="foot"&&C.jump(C.p),i.code==="KeyE"||i.code==="Enter"){let t=Ar.find(e=>e.big===1)||Ar[0];t&&!ln.open&&t.fn()}if(i.code==="KeyF"&&!ln.open){let t=Ar.find(e=>e.id==="love");t&&t.fn()}i.code==="Escape"&&ln.close(),i.code==="KeyM"&&ln.map(),i.code==="KeyP"&&ln.phone()}});addEventListener("keyup",i=>{Je[i.code]=0});addEventListener("blur",()=>{for(let i in Je)Je[i]=0});function D0(){let i=(Je.KeyD||Je.ArrowRight?1:0)-(Je.KeyA||Je.ArrowLeft?1:0),t=(Je.KeyW||Je.ArrowUp?1:0)-(Je.KeyS||Je.ArrowDown?1:0),e={x:li.x||i,y:li.y||t,r:Eh||Je.ShiftLeft,d:R0||Je.KeyC,t:Zf,b:A0||Je.Space&&C.p.mode==="car"};if(C.p.mode==="car"){let n=C.getV(C.p.veh);n&&n.t==="plane"?(li.y||(e.y=-t),Je.ShiftLeft&&(e.t=1),Je.KeyC&&(e.t=-1),Je.ShiftLeft||Je.KeyC?Ii=null:Ii!==null&&(e.th=Ii)):t&&!li.y&&(e.t=t)}return ln.block?{x:0,y:0,r:0,d:0,t:0,b:0}:window.__in?{...e,...window.__in}:e}var g0=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ar=[],x0="",ln=window.__ui={open:null,block:0,close(){zt("#pop").innerHTML="",this.open=null,this.block=0,C&&C.p.act==="phone"&&(C.p.act=null),C&&(C.p.up=null)},pop(i,t="",e=""){this.close();let n=document.createElement("div");return n.className="sc "+t,e&&(n.id=e),n.innerHTML=i,zt("#pop").appendChild(n),this.open=n,this.block=1,n.addEventListener("click",s=>{(s.target===n||s.target.closest(".x"))&&(Kt.play("tap"),this.close())}),n},sheet(i,t,e,n=""){return this.pop(`<div><div class="hd"><div><h2>${i}</h2><p>${t}</p></div><div class="rw"><span class="mo">${C.S.money} ليرة</span><button class="x">✕</button></div></div>${e}${n}</div>`)},grid(i){return'<div class="gr">'+i.map((t,e)=>`<button class="it ${t.on?"on":""}" data-i="${e}" ${t.off?"disabled":""}><b>${t.n}</b><small>${t.s||""}</small>${t.p!==void 0?`<em>${t.p?t.p+" ليرة":"ببلاش"}</em>`:""}</button>`).join("")+"</div>"},wire(i,t){i.querySelectorAll("[data-i]").forEach(e=>e.addEventListener("click",()=>{Kt.play("tap"),t[+e.dataset.i].f()}))},toast(i){if(!i)return;let t=document.createElement("div");t.textContent=i;let e=zt("#ts");for(e.appendChild(t);e.children.length>3;)e.firstChild.remove();setTimeout(()=>t.remove(),2600+i.length*45)},big(i,t,e=3200){let n=zt("#bg");n.children[0].textContent=i,n.children[1].textContent=t||"",n.classList.add("on"),clearTimeout(this.bt),this.bt=setTimeout(()=>n.classList.remove("on"),e)},shop(i){let t=vh[i],e=st(C.p.x-C.q.x,C.p.z-C.q.z)<7,n=t.l.map(s=>({n:xn[s].n,s:e?"لاثنينكم":"إلك",p:xn[s].pr*(e?2:1),off:C.S.money<xn[s].pr,f:()=>{this.close(),C.buyFood(s)}}));this.wire(this.sheet(t.n,t.say,this.grid(n)),n)},market(){let i=["water","fruit","falafel","kunafa"].map(t=>({n:xn[t].n+" للبيت",s:"عندكم "+(C.S.bag[t]||0),p:xn[t].pr,off:C.S.money<xn[t].pr,f:()=>{C.op("buy","bag",t,xn[t].pr,1),Kt.play("cash"),setTimeout(()=>this.open&&this.market(),120)}}));i.push({n:"باقة ورد",s:"هدية ل"+Se[C.q.k],p:40,off:C.S.money<40,f:()=>{C.op("money",-40),this.close(),C.p.item="bouquet",C.gift=1,C.toast("قرّب[/ي] من "+Se[C.q.k]+" وقدم[/ي] الورد")}}),this.wire(this.sheet("سوبرماركت الحي","اللي بتشتروه بتلاقوه بالبراد، وبتقدروا تاكلوه وأنتوا قاعدين",this.grid(i)),i)},fridge(){let i=Object.keys(C.S.bag).filter(t=>C.S.bag[t]>0&&xn[t]).map(t=>({n:xn[t].n,s:"باقي "+C.S.bag[t],f:()=>{C.op("bag",t,-1),this.close(),C.eat(t)}}));i.push({n:"مي باردة",s:"من الحنفية",f:()=>{this.close(),C.eat("water")}},{n:"لقمة سريعة",s:"شي خفيف",f:()=>{this.close(),C.eat("falafel")}}),this.wire(this.sheet("البراد","شو نفسك فيه؟",this.grid(i)),i)},wear(i){let t=[];for(let e in If){let n=e[0]===Ge,[s,r]=If[e],a=!r||C.S.own.includes(e);!i&&(!a||!n)||t.push({n:s,s:n?a?"عندك":"إلك":a?"عند "+Se[e[0]]:"هدية ل"+Se[e[0]],p:a?void 0:r,on:C.S.wear[e[0]]===e,off:!a&&C.S.money<r||a&&!n,f:()=>{Vn(e),a?C.op("wear",e):(C.op("buy","wear",e,r),Kt.play("cash")),this.close(),C.toast("نعيماً!")}})}this.wire(this.sheet(i?"بوتيك مرسى":"الخزانة",i?"بتلبسوه فوراً، وبيضل بخزانتكم":"غيّر[/ي] ملابسك".replace("[/ي]",Ge==="l"?"ي":""),this.grid(t)),t)},jewel(){let i=C.S,t=[{n:"خاتم بحجر أزرق",s:i.ring?"معكم":"للسؤال الكبير",p:i.ring?void 0:2500,off:i.ring||i.money<2500,f:()=>{C.op("buy","ring","",2500),Kt.play("cash"),this.close(),C.toast("الخاتم بالجيبة. لا تحكي لحدا")}}];this.wire(this.sheet("مجوهرات لؤلؤة","خد وقتك، هاي مش شغلة كل يوم",this.grid(t)),t)},cars(i="hatch",t=Si[0]){let e=Object.keys(Qe).filter(r=>Qe[r].price).sort((r,a)=>Qe[r].price-Qe[a].price),n=e.map(r=>({n:Qe[r].n,s:Qe[r].say+"، "+Math.round(Qe[r].vm*3.6)+" كم/س",p:Qe[r].price,on:r===i,f:()=>this.cars(r,t)})),s=this.sheet("معرض الميناء","اختاروا السيارة واللون",this.grid(n),`<div class="sw">${Si.map(r=>`<button data-c="${r}" class="${r===t?"on":""}" style="background:${r}" aria-label="لون"></button>`).join("")}</div><button class="go" ${C.S.money<Qe[i].price?"disabled":""}>${C.S.money<Qe[i].price?"ناقصكم "+(Qe[i].price-C.S.money)+" ليرة":"اشتروا "+Qe[i].n}</button>`);this.wire(s,n),s.querySelectorAll("[data-c]").forEach(r=>r.onclick=()=>this.cars(i,r.dataset.c)),s.querySelector(".go").onclick=()=>{C.op("buy","car",i,Qe[i].price,t),Kt.play("cash"),this.close()}},talk(i,t,e,n){let s=this.pop(`<div><p style="margin:0">${t}</p><h2>${i}</h2><p class="tx">${C.g(e)}</p><div class="rw">${n.map((r,a)=>`<button class="go ${a?"s":""}" data-o="${a}">${C.g(r[0])}</button>`).join("")}</div></div>`,"","tlk");return Kt.play("tap",.4),s.querySelectorAll("[data-o]").forEach(r=>r.onclick=()=>{Kt.play("tap"),this.close(),n[+r.dataset.o][1]()}),s},tales(){let i=C.soc.list(),t=i.map(({t:e,i:n,done:s,c:r})=>({n:e.n,s:s?"خلصت، وصرتوا أصحاب":(n?"كمّلوا مع ":"ابدوا مع ")+r.n+"، "+r.r,on:n>0&&!s,off:s,f:()=>{this.close(),C.way=[r.x,r.z],C.toast("علّمنا "+r.n+" عالخريطة")}}));this.wire(this.sheet("حكايات الحي","ناس المدينة وقصصهم. اضغطوا على حكاية لتعرفوا وين صاحبها",this.grid(t)),t)},jobs(){let i=C.S.job,t=Object.keys(Ws).map(r=>({n:Ws[r].n,s:Ws[r].d,p:Ws[r].pay,on:i&&i.k===r,off:!!i,f:()=>{this.close(),C.op("job",r)}})),e=ge[C.S.m]&&ge[C.S.m].steps[C.S.s].job,n=this.sheet("شغل",i?"في شغل ماشي هلأ":"اختاروا شغلة، والأجرة إلكم الاثنين",this.grid(t),i&&!e?'<button class="go s">ألغي الشغل</button>':"");this.wire(n,t);let s=n.querySelector(".go");s&&(s.onclick=()=>{C.op("nojob"),this.close()})},love(){let i=C.S,t=[{n:C.hold?"اتركوا الإيد":"امسك الإيد",f:()=>C.ask("hold")},...["hug","kiss","cheek","dance","five","selfie"].map(n=>({n:Lf[n],f:()=>C.ask(n)}))];i.ring&&!i.wed&&t.push({n:Ge==="h"?"اطلب إيدها":"خليه يطلب إيدي",f:()=>C.ask("propose")}),C.gift&&t.push({n:"قدّم الورد",f:()=>{C.gift=0,C.p.item=null,C.op("love",3),C.hearts("x"),C.solo?(C.q.item="bouquet",setTimeout(()=>{C.q.item==="bouquet"&&(C.q.item=null)},4e4)):Ze.send("gift",1)}});let e=this.pop("<div>"+this.grid(t)+"</div>","","lvm");e.style.pointerEvents="auto",this.block=0,this.wire(e,t.map(n=>({f:()=>{this.close(),n.f()}})))},asked(i){let t=Se[C.q.k],e=i==="hold"?"مدّ إيده":Lf[i],n=this.pop(`<div style="text-align:center"><h2>${t}: ${i==="hold"?"نمسك إيد بعض؟":i==="propose"?"في سؤال مهم...":e+"؟"}</h2><div class="rw"><button class="go">أكيد</button><button class="go s">مش هلأ</button></div></div>`);Kt.play("msg");let s=n.querySelectorAll(".go"),r=setTimeout(()=>{this.open===n&&(this.close(),C.answer(i,0))},8e3);s[0].onclick=()=>{clearTimeout(r),this.close(),C.answer(i,1)},s[1].onclick=()=>{clearTimeout(r),this.close(),C.answer(i,0)}},ride(i){let t=this.pop(`<div style="text-align:center"><h2>${Se[C.q.k]} ركب تاكسي</h2><p>بتلحقه بنفس التاكسي؟</p><div class="rw"><button class="go">يلا</button><button class="go s">لا</button></div></div>`),e=t.querySelectorAll(".go");e[0].onclick=()=>{this.close(),"foot sit".includes(C.p.mode)&&C.fade(()=>{let n=C.W.floor(i[0]+1,i[1],C.W.ground(i[0]+1,i[1])+.6,.8);C.tp(C.p,i[0]+1,n,i[1])},"تاكسي")},e[1].onclick=()=>this.close()},phone(){let i=C.S,t=[{n:"تاكسي",s:"15 ليرة لأي مكان",f:()=>this.taxi()},{n:"شغل",s:"توصيل، تاكسي، طيران",f:()=>this.jobs()},{n:"الخريطة",s:"وين أروح",f:()=>this.map()},{n:"الصور",s:"سيلفياتكم",f:()=>this.album()},{n:"القصة",s:i.m>=ge.length?"خلصت، والحياة مكملة":"مهمة "+(i.m+1)+" من "+ge.length,f:()=>this.story()},{n:"حكايات الحي",s:C.soc.list().filter(s=>s.done).length+" من "+C.soc.list().length+" خلصت",f:()=>this.tales()},{n:"سياراتي",s:i.cars.length?i.cars.length+" سيارة، توصل لعندك بـ 30":"لسا ما اشتريتوا",off:!i.cars.length,f:()=>this.garage()},{n:"علاقتكم",s:ga[C.lv()]+(i.wed?"، ومخطوبين":""),f:()=>{}}];C.p.up=C.p.mode==="foot"||C.p.mode==="sit"?"phone":null;let e=C.p.up,n=this.sheet("التلفون",z0(C.hour()),this.grid(t));C.p.up=e,this.wire(n,t)},taxi(){let i=ma.map(([t,e,n])=>({n:t,s:Math.round(st(e-C.p.x,n-C.p.z))+" متر",f:()=>{this.close(),C.taxi(e,n)}}));this.wire(this.sheet("تاكسي","لوين؟",this.grid(i)),i)},garage(){let i=C.S.cars.map(t=>({n:Qe[t.t].n,s:"السايق بيجيبها لأقرب موقف",p:30,off:C.S.money<30,f:()=>{this.close();let e=C.getV("o"+t.id);if(!e||e.drv)return C.toast("السيارة مع حدا هلأ");let n=C.spot(C.p.x,C.p.z);C.op("money",-30),Object.assign(e,{x:n[0],y:n[1],z:n[2],h:n[3],v:0,vx:0,vz:0,free:0,fuel:Math.max(.3,e.fuel)}),C.sendV(e),C.way=[n[0],n[2]],C.toast("صارت بموقف قريب، علّمناها عالخريطة")}}));this.wire(this.sheet("سياراتي","",this.grid(i)),i)},story(){let i=C.S;this.sheet("القصة","كل مهمة بتفتح اللي بعدها",'<div class="gr">'+ge.map((t,e)=>`<div class="it ${e===i.m?"on":""}" style="${e>i.m?"opacity:.45":""}"><b>${e>i.m?"...":t.n}</b><small>${e<i.m?"خلصت":e===i.m?t.steps[i.s].t:"لسا"}</small></div>`).join("")+"</div>")},album(){let i=JSON.parse(Wt.get("hayat_pics")||"[]");this.sheet("الصور",i.length?"محفوظة على هالتلفون بس":"لسا ما في صور. زر القلب وبعدين سيلفي",'<div class="al">'+i.map(t=>`<img src="${t}" alt="سيلفي">`).join("")+"</div>")},done(i,t){this.big(i.n,"خلصت المهمة، +"+i.pay+" ليرة",3600),setTimeout(()=>t?this.call(t):this.big("حياتنا","هاي نهاية القصة، والمدينة إلكم",6e3),4200)},call(i){Kt.play("msg");let t=this.pop(`<div><p style="margin:0">${i.who}</p><h2>${i.n}</h2><p style="font-size:16.5px;color:var(--txt);margin-top:8px">${i.say}</p><button class="go x" style="width:100%;height:auto">يلا</button></div>`);return this.block=0,t},opts(){let i=["خفيف (الأنعم)","متوسط","عالي (لتلفون قوي)"].map((e,n)=>({n:"الرسم "+e,on:n===Xn,f:()=>{Wt.set("hayat_g",n),Dh(),C.store(),location.reload()}})),t=[...i,...[[.65,"هادية"],[1,"عادية"],[1.6,"سريعة"]].map(([e,n])=>({n:"الكاميرا "+n,on:Ih===e,f:()=>{Ih=e,Wt.set("hayat_sens",e),this.opts()}})),{n:"علّمني من جديد",f:()=>{this.close(),Wt.set("hayat_tut",null),Wt.set("hayat_hints",null),qn=0,Lh=0}},{n:Kt.vol?"الصوت شغال":"الصوت مطفي",on:!!Kt.vol,f:()=>{Kt.set(Kt.vol?0:1),Wt.set("hayat_vol",Kt.vol),this.opts()}},{n:Kt.music?"الموسيقى شغالة":"الموسيقى مطفية",on:!!Kt.music,f:()=>{Kt.music=Kt.music?0:1,Wt.set("hayat_mus",Kt.music),this.opts()}},{n:"علقت؟ رجعني للبيت",f:()=>{this.close(),C.fade(()=>{C.wanted&&C.wanted.who===Ge?C.toast("مش وأنت مطلوب"):C.tp(C.p,304,null,146)})}}];this.wire(this.sheet("الإعدادات","الرسم خفيف ومتوسط وعالي. إذا بطّأ التلفون، خليه خفيف",this.grid(t),'<a class="cr" href="CREDITS.txt" target="_blank" rel="noopener">مجسمات السيارات: Daniel Zhabotinsky، Dogan Ulus، Eric Chadwick (CC BY 4.0، معدّلة)</a>'),t)},map(){let i=this.pop('<canvas></canvas><button class="x">✕</button><div class="tx">السهم الأبيض أنت، والبرتقالي هدفك. اضغطوا على أي مكان لتروحوا عليه</div>',"","mapw"),t=i.querySelector("canvas"),e=Math.min(oi,Li),n=Math.min(2,devicePixelRatio||1);t.width=t.height=e*n,t.style.width=t.style.height=e+"px";let s=()=>{this.open===i&&(U0(t.getContext("2d"),t.width,512,512,t.width/1024,0,1),setTimeout(s,300))};s(),t.addEventListener("click",r=>{let a=t.getBoundingClientRect(),o,l;va?(o=(r.clientY-a.top)/a.height,l=1-(r.clientX-a.left)/a.width):(o=(r.clientX-a.left)/a.width,l=(r.clientY-a.top)/a.height),C.way=[o*1024-512,l*1024-512],Kt.play("tap")})}},z0=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return(t+11)%12+1+":"+String(e).padStart(2,"0")+(t<12?" ص":" م")},Ah=new Image;Ah.src="assets/map.webp";var Gf=null;function U0(i,t,e,n,s,r,a){i.setTransform(1,0,0,1,0,0),i.fillStyle="#1c5a6a",i.fillRect(0,0,t,t),i.translate(t/2,t/2),i.rotate(r),a?i.translate(-t/2,-t/2):i.translate(-(e+512)*s,-(n+512)*s),Ah.complete&&Ah.width&&i.drawImage(Ah,0,0,1024*s,1024*s);let o=f=>(f+512)*s,l=f=>(f+512)*s;(C.mark||C.way&&{x:C.way[0],z:C.way[1]})&&(Gf=C.path,Gf&&(i.strokeStyle="#ffb84a",i.lineWidth=a?t/180:7,i.lineJoin="round",i.beginPath(),Gf.forEach((f,d)=>d?i.lineTo(o(f[0]),l(f[1])):i.moveTo(o(f[0]),l(f[1]))),i.stroke()));let h=(f,d,m,x,p)=>{i.save(),i.translate(o(f),l(d)),i.rotate(-r),i.fillStyle=x,i.beginPath(),i.arc(0,0,m,0,7),i.fill(),i.lineWidth=m*.22,i.strokeStyle="#0c1f26",i.stroke(),p&&(i.fillStyle="#0c1f26",i.font=`800 ${m*1.35}px Changa`,i.textAlign="center",i.textBaseline="middle",i.fillText(p,0,m*.1)),i.restore()},u=a?t/62:11;if(a){i.font=`800 ${t/34}px Changa`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";for(let[f,d,m]of ma){let[x,p]={الساحة:[0,-56],الشرطة:[-22,-44],المعرض:[22,-52],الكازية:[34,-12],القهوة:[-14,0],الدولاب:[-6,26],المارينا:[60,2],البرج:[0,-48],سوبرماركت:[0,6]}[f]||[0,0];h(d,m,u*.32,"#fff8ec"),i.lineWidth=t/130,i.strokeStyle="#0c1f26",i.fillStyle="#fff8ec",i.strokeText(f,o(d+x),l(m+p+17)),i.fillText(f,o(d+x),l(m+p+17))}}a||h(304,152,u*.8,"#3fc1b8");for(let f of C.town.cops)h(f.x,f.z,u*.6,"#4a7dff");for(let f of C.veh)f.own==="us"&&h(f.x,f.z,u*.5,"#8be37a");C.way&&h(C.way[0],C.way[1],u*.8,"#ff6f7d"),C.mark&&h(C.mark.x,C.mark.z,u*.95,"#ffb84a","!"),h(C.q.x,C.q.z,u*.7,C.q.k==="l"?"#ff8fae":"#6bb8ff"),i.save(),i.translate(o(C.p.x),l(C.p.z)),i.rotate(Math.PI-C.p.h),i.fillStyle="#fff",i.strokeStyle="#0c1f26",i.lineWidth=u*.2,i.beginPath(),i.moveTo(0,-u),i.lineTo(u*.72,u*.8),i.lineTo(0,u*.42),i.lineTo(-u*.72,u*.8),i.closePath(),i.fill(),i.stroke(),i.restore()}var qn=9,Rh=[0,0],Nh="",Wf=0,qf=()=>JSON.parse(Wt.get("hayat_hints")||"{}"),Xf={car:["لف الدركسون بإصبعك، والبنزين والبريك عاليمين","لما توقف، ضلك ضاغط بريك بترجع لورا"],plane:["ارفعوا عتلة السرعة للآخر","لما تسرعوا اسحبوا المقود لتحت، لعندكم، بترتفع الطيارة"],boat:["البنزين لقدام، والدركسون للّف",""],swim:["العصا للسباحة","امسكوا اغطس لتنزلوا تحت المي"],dive:["افتحوا المظلة قبل ما توصلوا الأرض","العصا بتحركك بالهوا"],chute:["العصا يمين وشمال للّف","لتحت لتبطئوا قبل النزول"]},XM=()=>Nh.endsWith(".goal")?"goal":"";function Js(i,t,e){let n=i+t+e;n!==Nh&&(Nh=n,document.querySelectorAll(".pu").forEach(s=>s.classList.remove("pu")),yn("#tut",!!i),yn("#fing",e==="look"),i&&(zt("#tut").innerHTML=`${i}${t?`<small>${t}</small>`:""}`),e&&e!=="look"&&zt(e)&&zt(e).classList.add("pu"))}function Ms(i){let t=C.p;if(zt("#hud").classList.toggle("t1",qn<2),ln.open||C.pose){Js("","","");return}if(qn===0){Js("اسحب[/ي] العصا وامشي".replace("[/ي]",Ge==="l"?"ي":""),"شوي شوي للمشي، وللآخر لتسرع","#joy"),st(t.x-Rh[0],t.z-Rh[1])>2&&(qn=1,Lh=0,Kt.play("ding",.4));return}if(qn===1){Js(Ge==="l"?"اسحبي إصبعك هون لتلفي الكاميرا":"اسحب إصبعك هون لتلف الكاميرا","على يمين الشاشة، بأي اتجاه","look"),Lh>160&&(qn=2,Kt.play("ding",.4),ge[C.S.m]&&ln.call(ge[C.S.m]),Rh=[C.S.m,C.S.s]);return}if(qn===2){if(C.S.m>0||t.mode==="car"){qn=9,Wt.set("hayat_tut",1);return}Ar.find(a=>a.big===1)?(Js("هذا الزر بيعمل الشي اللي قدامك","كل ما تقرّب من شي، بيطلع هون زره","#ac .big"),(Wf+=i)>7&&(qn=9,Wt.set("hayat_tut",1))):Js("امشي ورا الأسهم البرتقالية","هي بتوديك للمهمة، والمكتوب فوق بيقلك شو تعمل",""),C.p.mode==="busy"&&(qn=9,Wt.set("hayat_tut",1));return}if(Ar.find(r=>r.id==="goal")&&!qf().goal){if(Js("المكان بعيد؟ اضغطوا تاكسي","بيوصلكم فوراً لعند المهمة، أو امشوا ورا الأسهم","#ac .goal"),(Ms.gt=(Ms.gt||0)+i)>9){let r=qf();r.goal=1,Wt.set("hayat_hints",JSON.stringify(r))}return}let n=t.mode==="car"&&t.si===0&&C.getV(t.veh),s=n?n.t==="plane"?"plane":n.t==="boat"?"boat":"car":Xf[t.mode]?t.mode:"";if(s!==Ms.k){Ms.k=s,Wf=0;let r=qf();Ms.on=s&&!r[s],Ms.on&&(r[s]=1,Wt.set("hayat_hints",JSON.stringify(r)))}Ms.on&&(Wf+=i)<6.5?Js(Xf[s][0],Xf[s][1],""):Js("","","")}var YM=(i,t)=>{if(!i)return null;for(let e=1;e<i.length;e++){let n=st(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);if(t<=n){let s=t/n;return[i[e-1][0]+(i[e][0]-i[e-1][0])*s,i[e-1][1]+(i[e][1]-i[e-1][1])*s]}t-=n}return i[i.length-1]},v0="";function F0(i){let t=C.p,e=C.mark||C.way&&{x:C.way[0],z:C.way[1],y:C.W.ground(C.way[0],C.way[1])};if(Ch-=i,!e)C.path=null;else if(Ch<=0){Ch=.35;let l=t.mode==="car"&&C.getV(t.veh);C.path=f0(t,e,C.W.W,!!l),t.mode==="foot"&&(C.path=d0(C.path,C.W,t))}let n=zt("#tg"),s=e?st(e.x-t.x,e.z-t.z):0,r=e&&s>5&&!C.pose;if(yn("#tg",r),r){let l=s>40?YM(C.path,t.mode==="car"?32:13):null,[c,h,u]=l?Nt.toScreen(l[0],C.W.floor(l[0],l[1],t.y+1,1.5)+1.3,l[1]):Nt.toScreen(e.x,e.y+2.3,e.z),f=(c+1)/2*Li,d=(1-h)/2*oi,m=0,x=265,p=Li-150,g=78,_=oi*.56;if(u||f<x||f>p||d<g||d>_){let M=Li/2,T=oi/2,S=f-M,v=u?Math.max(Math.abs(d-T),oi*.2):d-T,b=Math.min((S>0?p-M:M-x)/Math.max(1,Math.abs(S)),(v>0?_-T:T-g)/Math.max(1,Math.abs(v)));f=M+S*b,d=T+v*b,m=Math.atan2(v,S)*57.3-90}n.style.transform=`translate(${f.toFixed(1)}px,${d.toFixed(1)}px)`,n.firstElementChild.style.transform=`rotate(${m.toFixed(0)}deg)`,n.lastElementChild.textContent=s<1e3?Math.round(s)+" م":""}let a=C.obj,o=a?a[0]+a[1]:"";o!==v0&&(v0=o,a&&qn===9&&!ln.open&&!Nh&&ln.big(a[1],a[0],2600))}var y0=!1,Ch=0,Eo=0,_0=0,M0={},es=(i,t)=>{M0[i]!==t&&(M0[i]=t,zt(i).innerHTML=t)},JM='<path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z"/>',yn=(i,t)=>zt(i).classList.toggle("hide",!t);function O0(i){Eo-=i;let t=C.p,e=t.mode==="car"?C.getV(t.veh):null;if(Eo>0)return;Eo=Co?.1:.14,_0++,zt("#hud").classList.toggle("cine",!!C.pose||t.mode==="bed");let n=C.acts();Ar=n,t.mode==="bed"&&zt("#hud").classList.toggle("cine",C.q.mode==="bed");let s=n.map(u=>u.id+u.n+(u.big||0)).join("|");if(s!==x0){x0=s;let u=zt("#ac");u.innerHTML="";for(let f of n.slice(0,4)){let d=document.createElement("button");d.textContent=f.n,f.big===1&&(d.className="big"),f.id==="goal"&&(d.className="goal"),f.id===XM()&&d.classList.add("pu"),f.big===2&&(d.className="lv",d.setAttribute("aria-label","لحظات الحب")),d.addEventListener("click",()=>{Kt.play("tap");let m=Ar.find(x=>x.id===f.id);m&&m.fn(),Eo=0}),u.appendChild(d)}}let r=e&&t.si===0,a=t.mode==="foot",o=r&&e.t==="plane";(!!r!==y0||!!o!==zh())&&(y0=!!r,ss.classList.toggle("pl",!!o),js=_a=null,Ss=bs=ns=0,Ii=null,Er=null,ci.classList.remove("on"),ci.style.left=ci.style.top=ci.style.bottom="",ed.style.transform="",nd()),yn("#wz",r),yn("#lvr",o),yn("#joy",!r&&!e),yn("#lz",!r&&!e),yn("#hz",!!e&&e.t==="plane"),yn("#bJ",a),yn("#bR",a||t.mode==="swim"),yn("#bG",r&&!o),yn("#bK",r&&!o),zt("#ac").classList.toggle("pln",!!o),yn("#bH",r&&e.I.wb&&e.t!=="plane"),yn("#bU",t.mode==="swim"),zt("#ac").classList.toggle("drv",!!r),yn("#sp",!!e),e&&(e.t==="plane"?es("#hal","ارتفاع "+Math.max(0,Math.round(e.y-Math.max(0,C.W.ground(e.x,e.z))))+" م"):es("#hal",""),es("#rv",e.v<-.6?" رجوع":""),zt("#kmh").textContent=Math.round(Math.abs(e.v)*3.6),zt("#fu").style.width=(e.t==="plane"?e.thr:e.fuel)*100+"%"),es("#mo",C.S.money+" ليرة"),es("#ck",`<b>${C.where()}</b>${z0(C.hour())}`),[t.f,t.w,t.e].forEach((u,f)=>zt("#n"+f).style.width=u+"%");let l=C.obj;es("#ob b",l?g0(l[0]):""),es("#ob span",l?g0(l[1]):"");let c=C.mark;es("#ob em",l?l[2]!==void 0?Math.floor(l[2]/60)+":"+String(Math.floor(l[2]%60)).padStart(2,"0"):c&&st(c.x-t.x,c.z-t.z)>12?Math.round(st(c.x-t.x,c.z-t.z))+" م":"":"");let h=C.wanted;yn("#wl",!!h),h&&es("#wl",[0,1,2].map(u=>`<svg viewBox="0 0 24 24" class="${u<h.n?"y":""}">${JM}</svg>`).join("")+`<span>${h.t>2?"اختفوا كمان "+Math.max(0,Math.ceil(20-h.t)):h.who===Ge?"الشرطة شايفتك":"الشرطة ورا "+Se[h.who]}</span>`),zt("#who .dot").classList.toggle("on",!C.solo),es("#who span:last-child",C.solo?Se[C.q.k]+" (الكمبيوتر)":Se[C.q.k]),C.way&&st(C.way[0]-t.x,C.way[1]-t.z)<14&&(C.way=null),(Co||_0%2)&&U0(zt("#mm").getContext("2d"),224,t.x,t.z,e?.95:1.5,C.camYaw-Math.PI,0)}zt("#mmb").onclick=()=>ln.map();zt("#bP").onclick=()=>{Kt.play("tap"),ln.phone()};zt("#bO").onclick=()=>{Kt.play("tap"),ln.opts()};var b0=0,Zs=0,S0=2,Ph=0,Tr=60,Pi=0,Yf=0,wo=0;function ZM(){let i=C.p,t=i.mode==="car"&&C.getV(i.veh),e=Nt.cp,n=0;if(C.wanted)for(let o of C.town.cops)n=Math.max(n,1-st(o.x-e.x,o.z-e.z)/130);let s=C.W.ground(e.x,e.z),r=i.mode==="dive"?1:i.mode==="chute"?.35:t?tt(st(t.vx,t.vz)/60,0,.7):e.y>30?.3:.03,a=C.hour();Kt.frame({eng:t?{r:tt(Math.abs(t.v)/(Qe[t.t].vm||50),0,1)*(t.I.wb&&t.t!=="plane"?.45+.55*(Math.abs(t.v)/11%1):1),t:t.t==="plane"?t.thr:i.si===0?Math.max(0,D0().t):.3,plane:t.t==="plane",boat:t.t==="boat"}:null,sea:tt(1.1-s/6,.12,1)*(e.y<30?1:.2),wind:r,siren:n,music:C.pose&&"dance propose kiss".includes(C.pose.n)?1:i.mode==="wheel"||i.mode==="bed"?.6:t?.35:0,waltz:!!C.pose,bird:a>6&&a<18,cricket:a>19||a<5})}function $M(){let i=C.pose;if(!i||i.n!=="selfie"){Yf=0;return}if(!Yf&&C.now()-i.t0>2.4){Yf=1;try{let t=document.createElement("canvas");t.width=480,t.height=270;let e=zt("#c"),n=Math.min(e.width/16,e.height/9),s=n*16,r=n*9;t.getContext("2d").drawImage(e,(e.width-s)/2,(e.height-r)/2,s,r,0,0,480,270);let a=JSON.parse(Wt.get("hayat_pics")||"[]");a.unshift(t.toDataURL("image/jpeg",.82)),Wt.set("hayat_pics",JSON.stringify(a.slice(0,12)));let o=zt("#fd");o.style.cssText="background:#fff;opacity:.85;transition:none",setTimeout(()=>o.style.cssText="",90),Kt.play("ding",.3),C.toast("انحفظت بالصور")}catch{}}}var Jf=[];function jM(){let i=[],t=C.p;if(!C.pose&&!ln.open){for(let e of C.soc.b)i.push([e.o,e.t,0]);for(let e of C.soc.cast)st(e.x-t.x,e.z-t.z)<38&&!i.some(n=>n[0]===e)&&C.soc.tale(e.id)&&i.push([e,"!",1])}for(;Jf.length<Math.min(6,i.length);){let e=document.createElement("div");e.className="bb",zt("#bbs").appendChild(e),Jf.push(e)}Jf.forEach((e,n)=>{let s=i[n];if(!s){e.hidden||(e.hidden=!0);return}let r=s[0],[a,o,l]=Nt.toScreen(r.x,r.y+(r.k==="sit"?1.55:1.98),r.z),c=l||Math.abs(a)>1.05||Math.abs(o)>1.1;if(e.hidden!==c&&(e.hidden=c),c)return;e.t!==s[1]&&(e.t=s[1],e.textContent=s[1],e.className=s[2]?"bb ex":"bb");let h=st(r.x-Nt.cp.x,r.z-Nt.cp.z);e.style.transform=`translate(${((a+1)/2*Li).toFixed(1)}px,${((1-o)/2*oi).toFixed(1)}px) translate(-50%,-100%) scale(${tt(1.25-h*.03,.6,1).toFixed(2)})`})}function B0(i){if(jM(),qM(i),!zh())return;let t=C.getV(C.p.veh);t&&(GM.style.bottom=((Ii===null?t.thr||0:Ii)*154).toFixed(0)+"px",zt("#hz i").style.transform=`translateY(${(t.p*70).toFixed(1)}px) rotate(${(t.r*57.3).toFixed(1)}deg)`)}function k0(i){Zf+=tt($f-E0-Zf,-i*4,i*($f?1.8:4)),C.update(i,D0()),C.tick(i)}function H0(i){w0=requestAnimationFrame(H0);let t=Math.min(.1,(i-b0)/1e3||.016);if(b0=i,!$s){C.t+=t,Nt.menu(C,t);return}wo&&(wo=0,Nt.size(Li,oi)),k0(Math.min(t,.066)),Nt.frame(C,Math.min(t,.066)),$M(),Ms(t),F0(t),O0(t),B0(t),ZM(),p0>0&&(p0-=t)<=0&&(Dh(),window.__diag("hayat",`v5 ok lvl ${Xn} q ${Nt.q} fps ${Math.round(Tr)} ${Li}x${oi} pr ${Nt.pr.toFixed(2)}`)),Tr+=(1/Math.max(t,.004)-Tr)*.03,Ph+=t,Pi=Ph<7?0:Tr<28?Pi+t:Tr>39?Pi-t:Pi*.995,Zs=Ph<10||document.hidden?0:Tr<31?Math.min(0,Zs)-t:Tr>53?Math.max(0,Zs)+t:Zs*.99,Zs<-3&&Nt.q>0?(Nt.setQ(Nt.q-1),Wt.set("hayat_q",Nt.q),S0=Nt.q,Zs=0,Pi=0):Zs>9&&Nt.q<S0&&(Nt.setQ(Nt.q+1),Wt.set("hayat_q",Nt.q),Zs=0),Pi>5&&Xn>0&&Nt.pr<.95?(Xn--,Wt.set("hayat_g",Xn),Nt.setLevel(Xn),Nt.pr=.9,wo=1,Pi=0,C.toast("خففنا الرسم حتى يصير التحكم أنعم")):Pi>4&&Nt.pr>.82?(Nt.pr=Math.max(.8,Nt.pr*.9),wo=1,Pi=0):Pi<-8&&Nt.pr<Nt.want&&(Nt.pr=Math.min(Nt.want,Nt.pr*1.08),wo=1,Pi=0)}function V0(i){let t=zt("#menu"),e=Ge&&Se[Ge],n=i||C.S;t.firstElementChild.innerHTML=`<h1>حياتنا</h1><p>${Ge?n.v?`أهلاً ${e}. ${n.m<ge.length?"وقفتوا عند «"+ge[n.m].n+"»":"القصة خلصت، والحياة مكملة"}`:`أهلاً ${e}. مدينة صغيرة على البحر، وبيت جديد إلكم الاثنين`:"مين عم يلعب؟"}</p>${Ge?'<button class="go" id="gs">يلا عالمدينة</button><p id="ps" style="margin-top:9px"></p>':'<div class="rw"><button class="go" data-m="h">حمود</button><button class="go" data-m="l">لولو</button></div>'}<a class="hm" href="../">كل الألعاب</a>`,t.classList.remove("hide");let s=zt("#gs");s&&(s.onclick=q0),t.querySelectorAll("[data-m]").forEach(r=>r.onclick=()=>{Ge=r.dataset.m,Wt.set("mk_me",Ge),W0().then(V0)}),G0()}function G0(){let i=zt("#ps");i&&(i.innerHTML=Ao?`<span class="dot ${Ze&&Ze.online()?"on":""}"></span>${Ze&&Ze.online()?Se[Ge==="h"?"l":"h"]+" هون، يلا سوا":Se[Ge==="h"?"l":"h"]+(Ge==="h"?" مش فاتحة اللعبة، الكمبيوتر بيلعب مكانها":" مش فاتح اللعبة، الكمبيوتر بيلعب مكانه")}`:"بدون رابطكم الخاص بتلعب لحالك بس")}var Kf={};async function W0(){if(!Ge)return null;let i=null,t=JSON.parse(Wt.get("hayat_save_"+(Ao?"r":"s"))||"null");return Ao&&window.supabase&&!Ze&&(Ze=new Mh(Ao,Ge,{msg:(e,n)=>{if(e==="in"){Kf.o=1,Qf(),n||Ze.send("in",1);return}if(e==="ride"){$s&&ln.ride(n);return}$s&&!C.solo&&C.msg(e,n)},online:e=>{e?$s&&Ze.send("in",0):Kf.o=0,Qf(),G0()}}),C.net=Ze,i=await Ze.load("hayat/save")),(!i||t&&t.v>i.v)&&(i=t||i),C.sv=i,i}function Qf(){!$s||!Ze||C.online(!!(Ze.online()&&Kf.o))}function q0(){Kt.unlock(),VM(),zt("#menu").classList.add("hide"),C.begin(Ge,C.sv),Ze&&Ge==="l"&&Object.defineProperty(C,"off",{get:()=>Ze.off||0,set(){}}),Vn("h1"),$s=!0,zt("#hud").classList.remove("hide"),Nt.cut=1,Nt.yaw=C.p.h,Nt.pit=.15,Ze&&(Ze.send("in",0),Qf());for(let i=0;i<10;i++)setTimeout(()=>Vn("n"+i).catch(()=>{}),1500+i*500);C.startStep(),qn=Wt.get("hayat_tut")?9:0,Rh=[C.p.x,C.p.z],ge[C.S.m]&&!Co&&qn===9&&setTimeout(()=>ln.call(ge[C.S.m]),1500)}async function KM(){T0();{let r=Wt.get("hayat_q");r!==null&&Nt.setQ(+r)}let i=0,t=()=>{i++,zt("#ldb").style.width=Math.min(100,i*11)+"%"};Kt.vol=Wt.get("hayat_vol")===null?1:+Wt.get("hayat_vol"),Kt.music=Wt.get("hayat_mus")===null?1:+Wt.get("hayat_mus"),await Nt.load("assets/",t);let e=(r,a="")=>{let o=zt("#fd");o.textContent=a,o.classList.add("on"),setTimeout(()=>{r(),Nt.cut=1,Nt.yaw=C.p.h,setTimeout(()=>o.classList.remove("on"),a?700:250)},480)},n=(r,a,o)=>{let l=0,c=0;if(o){let h=Nt.cp,u=o.x-h.x,f=o.z-h.z;l=st(u,f,o.y-h.y),c=tt(-(u*Math.cos(C.camYaw)-f*Math.sin(C.camYaw))/Math.max(6,l),-1,1)*.7}Kt.play(r,a/(1+l*.07),c)};C=window.__g=new yh({W:Nt.W,models:Nt.models,crowd:Nt.crowd,ui:ln,fade:e,snd:n,save:(r,a)=>{Wt.set("hayat_save_"+(Ao?"r":"s"),JSON.stringify(r)),a&&Ze&&Ze.save("hayat/save",r)}}),C.town.fill(22,32,[C.P.h,C.P.l]),await Promise.all([Vn("h1"),Vn("l1")]),t();let s=await Promise.race([W0(),new Promise(r=>setTimeout(()=>r(null),6e3))]);zt("#ld").style.opacity=0,setTimeout(()=>zt("#ld").remove(),700),V0(s),window.__view=Nt,window.__step=(r,a=1)=>{for(let o=0;o<a;o++)k0(r)},window.__draw=(r=.033)=>{Nt.frame(C,r),Ms(r),Ch=0,F0(r),Eo=0,O0(1),B0(r)},window.__start=q0,Ks.has("noloop")||(w0=requestAnimationFrame(H0)),window.__ok=1}document.addEventListener("visibilitychange",()=>{document.hidden&&C&&$s&&C.store()});KM().catch(i=>{console.error(i),window.__diag("hayat-err",String(i&&i.stack||i).slice(0,300)),zt("#ldm").textContent="صار خطأ بفتح اللعبة: "+(i&&i.message||i)});})();
