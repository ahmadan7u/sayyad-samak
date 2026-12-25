(()=>{var sm=0,Qh=1,rm=2;var Fa=1,om=2,So=3,An=0,_n=1,Ot=2,yr=0,Ei=1,li=2,ef=3,tf=4,am=5;var Mr=100,lm=101,cm=102,um=103,hm=104,fm=200,dm=201,pm=202,mm=203,nf=204,sf=205,gm=206,xm=207,vm=208,_m=209,ym=210,Mm=211,Sm=212,bm=213,wm=214,nc=0,ic=1,sc=2,Ls=3,rc=4,oc=5,ac=6,lc=7,rf=0,Tm=1,Em=2,Xi=0,of=1,af=2,lf=3,cf=4,uf=5,hf=6,ff=7,kh="attached",Am="detached",df=300,xs=301,Bs=302,Oa=303,Ba=304,yi=1e3,si=1001,to=1002,Dt=1003,bo=1004;var za=1005;var Ft=1006,Uc=1007;var $n=1008;var Hn=1009,pf=1010,mf=1011,wo=1012,Fc=1013,jn=1014,Un=1015,Ai=1016,Oc=1017,Bc=1018,Sr=1020,gf=35902,xf=35899,vf=1021,_f=1022,ci=1023,Bi=1026,qi=1027,zc=1028,kc=1029,zs=1030,Hc=1031;var Gc=1033,ka=33776,Ha=33777,Ga=33778,Va=33779,Vc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,Zc=37496,Jc=37488,$c=37489,Wa=37490,jc=37491,Qc=37808,eu=37809,tu=37810,nu=37811,iu=37812,su=37813,ru=37814,ou=37815,au=37816,lu=37817,cu=37818,uu=37819,hu=37820,fu=37821,du=36492,pu=36494,mu=36495,gu=36283,xu=36284,Xa=36285,vu=36286,Rm=2200,Cm=2201,Pm=2202,ar=2300,lr=2301,ec=2302,Hh=2303,sr=2400,rr=2401,la=2402,_u=2500,Im=2501,yf=0,qa=1,To=2,Lm=3200;var yu=0,Nm=1,vs="",cn="srgb",xn="srgb-linear",ca="linear",Lt="srgb";var tc=7680;var Dm=519,Um=512,Fm=513,Om=514,Ya=515,Bm=516,zm=517,Mf=518,Sf=519,bf=35044,wf=35048;var Tf="300 es",ri=2e3,no=2001;function O0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var B0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B0.Float16Array=Float16Array);function z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function km(){let i=io("canvas");return i.style.display="block",i}var ap={},so=null;function ua(...i){let e="THREE."+i.shift();so?so("log",e,...i):console.log(e,...i)}function Hm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Hm(i);let e="THREE."+i.shift();if(so)so("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Hm(i);let e="THREE."+i.shift();if(so)so("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){let e=i.join(" ");e in ap||(ap[e]=!0,We(...i))}function Gm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vm={[nc]:nc,[sc]:ac,[rc]:rc,[Ls]:oc,[ic]:ic,[ac]:sc,[lc]:lc,[oc]:Ls},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lp=1234567,sa=Math.PI/180,cr=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function k0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function H0(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function G0(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function V0(i,e=1){return e-Math.abs(Ef(i,e*2)-e)}function W0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function q0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Y0(i,e){return i+Math.random()*(e-i)}function K0(i){return i*(.5-Math.random())}function Z0(i){i!==void 0&&(lp=i);let e=lp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J0(i){return i*sa}function $0(i){return i*cr}function j0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Q0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ex(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Su={DEG2RAD:sa,RAD2DEG:cr,generateUUID:Ri,clamp:ut,euclideanModulo:Ef,mapLinear:k0,inverseLerp:H0,lerp:ra,damp:G0,pingpong:V0,smoothstep:W0,smootherstep:X0,randInt:q0,randFloat:Y0,randFloatSpread:K0,seededRandom:Z0,degToRad:J0,radToDeg:$0,isPowerOfTwo:j0,ceilPowerOfTwo:Q0,floorPowerOfTwo:Ka,setQuaternionFromProperEuler:ex,normalize:Rf,denormalize:Af},Df=class Df{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Df.prototype.isVector2=!0;var se=Df,Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==m){let x=l*f+c*d+u*m+h*v;x<0&&(f=-f,d=-d,m=-m,v=-v,x=-x);let g=1-a;if(x<.9995){let y=Math.acos(x),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uf=class Uf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uf.prototype.isVector3=!0;var L=Uf,uh=new L,cp=new Zt,Ff=class Ff{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=s[0],x=s[3],g=s[6],y=s[1],S=s[4],M=s[7],w=s[2],b=s[5],p=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*x+a*S+l*b,r[6]=o*g+a*M+l*p,r[1]=c*v+u*y+h*w,r[4]=c*x+u*S+h*b,r[7]=c*g+u*M+h*p,r[2]=f*v+d*y+m*w,r[5]=f*x+d*S+m*b,r[8]=f*g+d*M+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ff.prototype.isMatrix3=!0;var st=Ff,hh=new st,up=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tx(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:up,fromXYZ:hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:up,fromXYZ:hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var gt=tx();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fr===void 0&&(Fr=io("canvas")),Fr.width=e.width,Fr.height=e.height;let s=Fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nx=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fh(s[o].image)):r.push(fh(s[o]))}else r=fh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var ix=0,dh=new L,sn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=Ft,o=$n,a=ci,l=Hn,c=i.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Ri(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=df;sn.DEFAULT_ANISOTROPY=1;var Of=class Of{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,w=(g+1)/2,b=(u+f)/4,p=(h+v)/4,_=(m+x)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=p/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-m)*(x-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Of.prototype.isVector4=!0;var ht=Of,uc=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Dc=class Dc{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,m,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,v,x)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,v,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,v=c*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sx,e,rx)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),As.crossVectors(n,qn),As.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),As.crossVectors(n,qn)),As.normalize(),_l.crossVectors(qn,As),s[0]=As.x,s[4]=_l.x,s[8]=qn.x,s[1]=As.y,s[5]=_l.y,s[9]=qn.y,s[2]=As.z,s[6]=_l.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],x=n[10],g=n[14],y=n[3],S=n[7],M=n[11],w=n[15],b=s[0],p=s[4],_=s[8],C=s[12],A=s[1],P=s[5],U=s[9],I=s[13],O=s[2],G=s[6],V=s[10],D=s[14],Y=s[3],z=s[7],Z=s[11],fe=s[15];return r[0]=o*b+a*A+l*O+c*Y,r[4]=o*p+a*P+l*G+c*z,r[8]=o*_+a*U+l*V+c*Z,r[12]=o*C+a*I+l*D+c*fe,r[1]=u*b+h*A+f*O+d*Y,r[5]=u*p+h*P+f*G+d*z,r[9]=u*_+h*U+f*V+d*Z,r[13]=u*C+h*I+f*D+d*fe,r[2]=m*b+v*A+x*O+g*Y,r[6]=m*p+v*P+x*G+g*z,r[10]=m*_+v*U+x*V+g*Z,r[14]=m*C+v*I+x*D+g*fe,r[3]=y*b+S*A+M*O+w*Y,r[7]=y*p+S*P+M*G+w*z,r[11]=y*_+S*U+M*V+w*Z,r[15]=y*C+S*I+M*D+w*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],x=e[11],g=e[15],y=l*d-c*f,S=a*d-c*h,M=a*f-l*h,w=o*d-c*u,b=o*f-l*u,p=o*h-a*u;return t*(v*y-x*S+g*M)-n*(m*y-x*w+g*b)+s*(m*S-v*w+g*p)-r*(m*M-v*b+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],x=e[14],g=e[15],y=t*a-n*o,S=t*l-s*o,M=t*c-r*o,w=n*l-s*a,b=n*c-r*a,p=s*c-r*l,_=u*v-h*m,C=u*x-f*m,A=u*g-d*m,P=h*x-f*v,U=h*g-d*v,I=f*g-d*x,O=y*I-S*U+M*P+w*A-b*C+p*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(a*I-l*U+c*P)*G,e[1]=(s*U-n*I-r*P)*G,e[2]=(v*p-x*b+g*w)*G,e[3]=(f*b-h*p-d*w)*G,e[4]=(l*A-o*I-c*C)*G,e[5]=(t*I-s*A+r*C)*G,e[6]=(x*M-m*p-g*S)*G,e[7]=(u*p-f*M+d*S)*G,e[8]=(o*U-a*A+c*_)*G,e[9]=(n*A-t*U-r*_)*G,e[10]=(m*b-v*M+g*y)*G,e[11]=(h*M-u*b-d*y)*G,e[12]=(a*C-o*P-l*_)*G,e[13]=(t*P-n*C+s*_)*G,e[14]=(v*S-m*w-x*y)*G,e[15]=(u*w-h*S+f*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,v=o*u,x=o*h,g=a*h,y=l*c,S=l*u,M=l*h,w=n.x,b=n.y,p=n.z;return s[0]=(1-(v+g))*w,s[1]=(d+M)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(m+S)*p,s[9]=(x-y)*p,s[10]=(1-(f+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,u=1/a,h=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===ri)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===no)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===ri)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===no)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Dc.prototype.isMatrix4=!0;var $e=Dc,Or=new L,gi=new $e,sx=new L(0,0,0),rx=new L(1,1,1),As=new L,_l=new L,qn=new L,fp=new $e,dp=new Zt,as=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ox=0,pp=new L,Br=new Zt,es=new $e,yl=new L,Wo=new L,ax=new L,lx=new Zt,mp=new L(1,0,0),gp=new L(0,1,0),xp=new L(0,0,1),vp={type:"added"},cx={type:"removed"},zr={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,Wt=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new as,n=new Zt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new st}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(mp,e)}rotateY(e){return this.rotateOnAxis(gp,e)}rotateZ(e){return this.rotateOnAxis(xp,e)}translateOnAxis(e,t){return pp.copy(e).applyQuaternion(this.quaternion),this.position.add(pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mp,e)}translateY(e){return this.translateOnAxis(gp,e)}translateZ(e){return this.translateOnAxis(xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yl.copy(e):yl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Wo,yl,this.up):es.lookAt(yl,Wo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(es),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),zr.child=e,this.dispatchEvent(zr),zr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=e}};Wt.DEFAULT_UP=new L(0,1,0);var nn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Ef(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xh(o,r,e+1/3),this.g=xh(o,r,e),this.b=xh(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Wm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return gt.workingToColorSpace(Tn.copy(this),e),Math.round(ut(Tn.r*255,0,255))*65536+Math.round(ut(Tn.g*255,0,255))*256+Math.round(ut(Tn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=cn){gt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Qs),xi.s===0&&(xi.h=Qs.h),Qs.s===0&&(Qs.h=xi.h);let n=ra(xi.h,Qs.h,t),s=ra(xi.s,Qs.s,t),r=ra(xi.l,Qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ve;Ve.NAMES=Wm;var ur=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new L,ts=new L,vh=new L,ns=new L,kr=new L,Hr=new L,_p=new L,_h=new L,yh=new L,Mh=new L,Sh=new ht,bh=new ht,wh=new ht,ao=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),ts.subVectors(n,t),vh.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(ts),l=vi.dot(vh),c=ts.dot(ts),u=ts.dot(vh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sh.setScalar(0),bh.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(e,t),bh.fromBufferAttribute(e,n),wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sh,r.x),o.addScaledVector(bh,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),ts.subVectors(e,t),vi.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),vi.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),Hr.subVectors(r,n),_h.subVectors(e,n);let l=kr.dot(_h),c=Hr.dot(_h);if(l<=0&&c<=0)return t.copy(n);yh.subVectors(e,s);let u=kr.dot(yh),h=Hr.dot(yh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(kr,o);Mh.subVectors(e,r);let d=kr.dot(Mh),m=Hr.dot(Mh);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Hr,a);let x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return _p.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(_p,a);let g=1/(x+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(kr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ml.copy(n.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xo),Sl.subVectors(this.max,Xo),Gr.subVectors(e.a,Xo),Vr.subVectors(e.b,Xo),Wr.subVectors(e.c,Xo),!Th(hx,Gr,Vr,Wr,Sl)))return!1;Rs.subVectors(Vr,Gr),Cs.subVectors(Wr,Vr),er.subVectors(Gr,Wr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-er.z,er.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,er.z,0,-er.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-er.y,er.x,0];return Th(t,Gr,Vr,Wr,Sl)?(bl.crossVectors(Rs,Cs),t=[bl.x,bl.y,bl.z],Th(t,Gr,Vr,Wr,Sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new L,new L,new L,new L,new L,new L,new L,new L],_i=new L,Ml=new Zn,Gr=new L,Vr=new L,Wr=new L,Rs=new L,Cs=new L,er=new L,Xo=new L,Sl=new L,bl=new L,tr=new L,hx=[1,0,0,0,1,0,0,0,1];function Th(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),u=n.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var an=new L,wl=new se,fx=0,Tt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.array)}};var lo=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dx=new Zn,qo=new L,Eh=new L,vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(Eh)),this.expandByPoint(qo.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},px=0,ii=new $e,Ah=new Wt,Xr=new L,Yn=new Zn,Yo=new Zn,Ui=new L,Tl=new L,El=new L,Mt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O0(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,Yn.min),El.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tl.addVectors(Yn.min,Yo.min),El.addVectors(Yn.max,Yo.max),Yn.expandByPoint(Tl),Yn.expandByPoint(El)):(Yn.expandByPoint(Yo.min),Yn.expandByPoint(Yo.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ui));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ui.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(e,c),Ui.add(Xr)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;let u=new L,h=new L,f=new L,d=new se,m=new se,v=new se,x=new L,g=new L;function y(C,A,P){c[C]=c[A]=c[P]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),h.sub(u),f.sub(u),m.sub(d),v.sub(d);let U=1/(m.x*v.y-v.x*m.y);isFinite(U)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(U),a[C].add(x),a[A].add(x),a[P].add(x),l[C].add(g),l[A].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,A=S.length;C<A;++C){let P=S[C],U=P.start,I=P.count;for(let O=U,G=Math.min(e.count,U+I);O<G;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new L,w=new L,b=new L,p=new L;function _(C){b.fromBufferAttribute(s,C),p.copy(b);let A=a[C];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),w.crossVectors(p,A);let U=w.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,A=n.count;C<A;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new Tt(f,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bf,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new L,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Mu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Af(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.data.array)}},Rh=new L,mx=new L,gx=new st,Kn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rh.subVectors(n,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gx.getNormalMatrix(e),s=this.coplanarPoint(Rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xx=0,Nn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Ei,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Ko=new L,Yr=new L,Kr=new L,Zr=new se,Zo=new se,Xm=new $e,Al=new L,Jo=new L,Rl=new L,Mp=new se,Ch=new se,Sp=new se,Us=class extends Wt{constructor(e=new ls){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hr(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Ds(n,3,0,!1)),qr.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Xm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Cl(Al.set(-.5,-.5,0),Kr,o,Yr,s,r),Cl(Jo.set(.5,-.5,0),Kr,o,Yr,s,r),Cl(Rl.set(.5,.5,0),Kr,o,Yr,s,r),Mp.set(0,0),Ch.set(1,0),Sp.set(1,1);let a=e.ray.intersectTriangle(Al,Jo,Rl,!1,Ko);if(a===null&&(Cl(Jo.set(-.5,.5,0),Kr,o,Yr,s,r),Ch.set(0,1),a=e.ray.intersectTriangle(Al,Rl,Jo,!1,Ko),a===null))return;let l=e.ray.origin.distanceTo(Ko);l<e.near||l>e.far||t.push({distance:l,point:Ko.clone(),uv:ao.getInterpolation(Ko,Al,Jo,Rl,Mp,Ch,Sp,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cl(i,e,t,n,s,r){Zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zo.x=r*Zr.x-s*Zr.y,Zo.y=s*Zr.x+r*Zr.y):Zo.copy(Zr),i.copy(e),i.x+=Zo.x,i.y+=Zo.y,i.applyMatrix4(Xm)}var ss=new L,Ph=new L,Pl=new L,Il=new L,fr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Il.copy(this.origin).sub(Ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pl),a=Il.dot(this.direction),l=-Il.dot(Pl),c=Il.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ph).addScaledVector(Pl,f),d}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,x=t.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u),p,_,C,A,P,U,I,O,G,V,D,Y;if(M>=w&&M>=b?(C=l,U=h,G=m,Y=g,l>=0?(p=c,_=u,A=f,P=d,I=v,O=x,V=y,D=S):(p=u,_=c,A=d,P=f,I=x,O=v,V=S,D=y)):w>=b?(C=c,U=f,G=v,Y=y,c>=0?(p=u,_=l,A=d,P=h,I=x,O=m,V=S,D=g):(p=l,_=u,A=h,P=d,I=m,O=x,V=g,D=S)):(C=u,U=d,G=x,Y=S,u>=0?(p=l,_=c,A=h,P=f,I=m,O=v,V=g,D=y):(p=c,_=l,A=f,P=h,I=v,O=m,V=y,D=g)),C===0)return null;let z=p/C,Z=_/C,fe=1/C,ve=A-z*U,Ye=P-Z*U,k=I-z*G,ee=O-Z*G,re=V-z*Y,ue=D-Z*Y,ne=re*ee-ue*k,xe=ve*ue-Ye*re,ot=k*Ye-ee*ve;if(s){if(ne<0||xe<0||ot<0)return null}else if((ne<0||xe<0||ot<0)&&(ne>0||xe>0||ot>0))return null;let De=ne+xe+ot;if(De===0)return null;let Xe=fe*(ne*U+xe*G+ot*Y);return(De>0?Xe<0:Xe>0)?null:this.at(Xe/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bp=new $e,nr=new fr,Ll=new vn,wp=new L,Nl=new L,Dl=new L,Ul=new L,Tp=new L,Ep=new L,Ap=new L,Fl=new se,Ol=new se,Bl=new se,Ih=new ht,zl=new ht,Rp=new L,kl=new L,nt=class extends Wt{constructor(e=new Mt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){zl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Ih.fromBufferAttribute(o[c],t),a?zl.addScaledVector(Ih,h):zl.addScaledVector(Ih.sub(n),h))}n.add(zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(Ll.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ll,wp)===null||nr.origin.distanceToSquared(wp)>(e.far-e.near)**2))&&(bp.copy(r).invert(),nr.copy(e.ray).applyMatrix4(bp),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let x=f[m],g=o[x.materialIndex],y=Math.max(x.start,d.start),S=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=y,w=S;M<w;M+=3){let b=a.getX(M),p=a.getX(M+1),_=a.getX(M+2);s=Hl(this,g,e,n,c,u,h,b,p,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,g=v;x<g;x+=3){let y=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);s=Hl(this,o,e,n,c,u,h,y,S,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let x=f[m],g=o[x.materialIndex],y=Math.max(x.start,d.start),S=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let M=y,w=S;M<w;M+=3){let b=M,p=M+1,_=M+2;s=Hl(this,g,e,n,c,u,h,b,p,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=m,g=v;x<g;x+=3){let y=x,S=x+1,M=x+2;s=Hl(this,o,e,n,c,u,h,y,S,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function vx(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===An,a),l===null)return null;kl.copy(a),kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);return c<t.near||c>t.far?null:{distance:c,point:kl.clone(),object:i}}function Hl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Nl),i.getVertexAttribute("position",l,Dl),i.getVertexAttribute("position",c,Ul);let u=vx(i,e,t,n,Nl,Dl,Ul,Rp);if(u){let h=new L;ao.getBarycoord(Rp,Nl,Dl,Ul,h),s&&(i.getVertexAttribute("uv",a,Fl),i.getVertexAttribute("uv",l,Ol),i.getVertexAttribute("uv",c,Bl),u.uv=new se().addScaledVector(Fl,h.x).addScaledVector(Ol,h.y).addScaledVector(Bl,h.z)),r&&(i.getVertexAttribute("uv1",a,Fl),i.getVertexAttribute("uv1",l,Ol),i.getVertexAttribute("uv1",c,Bl),u.uv1=new se().addScaledVector(Fl,h.x).addScaledVector(Ol,h.y).addScaledVector(Bl,h.z)),o&&(i.getVertexAttribute("normal",a,Tp),i.getVertexAttribute("normal",l,Ep),i.getVertexAttribute("normal",c,Ap),u.normal=new L().addScaledVector(Tp,h.x).addScaledVector(Ep,h.y).addScaledVector(Ap,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ao.getNormal(Nl,Dl,Ul,f.normal),u.face=f,u.barycoord=h}return u}var $o=new ht,Cp=new ht,Pp=new ht,Ip=new ht,jo=new ht,Gl=new L,Lh=new vn,Lp=new $e,Nh=new fr,fa=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gl),this.boundingBox.expandByPoint(Gl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gl),this.boundingSphere.expandByPoint(Gl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),e.ray.intersectsSphere(Lh)!==!1&&(Lp.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(Lp),!(this.boundingBox!==null&&Nh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(jo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,jo),n.x=jo.x,n.y=jo.y,n.z=jo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Am?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Cp.fromBufferAttribute(s.attributes.skinIndex,e),Pp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Pp.getComponent(r);if(o!==0){let a=Cp.getComponent(r);Ip.copy($o).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Ip,o)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}},uo=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,u=Dt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new $e,_x=new $e,dr=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_x;Np.multiplyMatrices(a,t[r]),Np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fs(t,e,e,ci,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(We("Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ai=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new $e,Dp=new $e,Vl=[],Up=new Zn,yx=new $e,Qo=new nt,ea=new vn,Si=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Up.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),ea.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Dp.multiplyMatrices(n,Jr),Qo.matrixWorld=Dp,Qo.raycast(e,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,zc,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new vn,Mx=new se(.5,.5),Wl=new L,zi=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],x=r[10],g=r[11],y=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-m,w-y).normalize(),s[1].setComponents(c+o,d+u,g+m,w+y).normalize(),s[2].setComponents(c+a,d+h,g+v,w+S).normalize(),s[3].setComponents(c-a,d-h,g-v,w-S).normalize(),n)s[4].setComponents(l,f,x,M).normalize(),s[5].setComponents(c-l,d-f,g-x,w-M).normalize();else if(s[4].setComponents(c-l,d-f,g-x,w-M).normalize(),t===ri)s[5].setComponents(c+l,d+f,g+x,w+M).normalize();else if(t===no)s[5].setComponents(l,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Mx.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wl.x=s.normal.x>0?e.max.x:e.min.x,Wl.y=s.normal.y>0?e.max.y:e.min.y,Wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fp=new $e,fc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(Fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ho=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dc=new L,pc=new L,Op=new $e,ta=new fr,Xl=new vn,Dh=new L,Bp=new L,pr=class extends Wt{constructor(e=new Mt,t=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dc.distanceTo(pc);e.setAttribute("lineDistance",new at(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;Op.copy(s).invert(),ta.copy(e.ray).applyMatrix4(Op);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){let g=u.getX(v),y=u.getX(v+1),S=ql(this,e,ta,l,g,y,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(m-1),x=u.getX(d),g=ql(this,e,ta,l,v,x,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){let g=ql(this,e,ta,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=ql(this,e,ta,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ql(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(dc.fromBufferAttribute(a,s),pc.fromBufferAttribute(a,r),t.distanceSqToSegment(dc,pc,Dh,Bp)>n)return;Dh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dh);if(!(c<e.near||c>e.far))return{distance:c,point:Bp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zp=new L,kp=new L,da=class extends pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zp.fromBufferAttribute(t,s),kp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zp.distanceTo(kp);e.setAttribute("lineDistance",new at(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fo=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hp=new $e,Gh=new fr,Yl=new vn,Kl=new L,cs=class extends Wt{constructor(e=new Mt,t=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;Hp.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(Hp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let x=c.getX(m);Kl.fromBufferAttribute(h,x),Gp(Kl,x,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Kl.fromBufferAttribute(h,m),Gp(Kl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gp(i,e,t,n,s,r,o){let a=Gh.distanceSqToPoint(i);if(a<t){let l=new L;Gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ma=class extends sn{constructor(e=[],t=xs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends sn{constructor(e,t,n=jn,s,r,o,a=Dt,l=Dt,c,u=Bi,h=1){if(u!==Bi&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends bi{constructor(e,t=jn,n=xs,s,r,o=Dt,a=Dt,l,c=Bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function m(v,x,g,y,S,M,w,b,p,_,C){let A=M/p,P=w/_,U=M/2,I=w/2,O=b/2,G=p+1,V=_+1,D=0,Y=0,z=new L;for(let Z=0;Z<V;Z++){let fe=Z*P-I;for(let ve=0;ve<G;ve++){let Ye=ve*A-U;z[v]=Ye*y,z[x]=fe*S,z[g]=O,c.push(z.x,z.y,z.z),z[v]=0,z[x]=0,z[g]=b>0?1:-1,u.push(z.x,z.y,z.z),h.push(ve/p),h.push(1-Z/_),D+=1}}for(let Z=0;Z<_;Z++)for(let fe=0;fe<p;fe++){let ve=f+fe+G*Z,Ye=f+fe+G*(Z+1),k=f+(fe+1)+G*(Z+1),ee=f+(fe+1)+G*Z;l.push(ve,Ye,ee),l.push(Ye,k,ee),Y+=6}a.addGroup(d,Y,C),d+=Y,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,v=[],x=n/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){let M=new L,w=new L,b=0,p=(t-e)/n;for(let _=0;_<=r;_++){let C=[],A=_/r,P=A*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,O=I*l+a,G=Math.sin(O),V=Math.cos(O);w.x=P*G,w.y=-A*n+x,w.z=P*V,h.push(w.x,w.y,w.z),M.set(G,p,V).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-A),C.push(m++)}v.push(C)}for(let _=0;_<s;_++)for(let C=0;C<r;C++){let A=v[C][_],P=v[C+1][_],U=v[C+1][_+1],I=v[C][_+1];(e>0||C!==0)&&(u.push(A,P,I),b+=3),(t>0||C!==r-1)&&(u.push(P,U,I),b+=3)}c.addGroup(g,b,0),g+=b}function S(M){let w=m,b=new se,p=new L,_=0,C=M===!0?e:t,A=M===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,x*A,0),f.push(0,A,0),d.push(.5,.5),m++;let P=m;for(let U=0;U<=s;U++){let O=U/s*l+a,G=Math.cos(O),V=Math.sin(O);p.x=C*V,p.y=x*A,p.z=C*G,h.push(p.x,p.y,p.z),f.push(0,A,0),b.x=G*.5+.5,b.y=V*.5*A+.5,d.push(b.x,b.y),m++}for(let U=0;U<s;U++){let I=w+U,O=P+U;M===!0?u.push(O,O+1,I):u.push(O+1,O,I),_+=3}c.addGroup(g,_,M===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class i extends wi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mc=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new L,M=new L,w=new L;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],M),d(t[b+2],w),l(S,M,w,y)}function l(y,S,M,w){let b=w+1,p=[];for(let _=0;_<=b;_++){p[_]=[];let C=y.clone().lerp(M,_/b),A=S.clone().lerp(M,_/b),P=b-_;for(let U=0;U<=P;U++)U===0&&_===b?p[_][U]=C:p[_][U]=C.clone().lerp(A,U/P)}for(let _=0;_<b;_++)for(let C=0;C<2*(b-_)-1;C++){let A=Math.floor(C/2);C%2===0?(f(p[_][A+1]),f(p[_+1][A]),f(p[_][A])):(f(p[_][A+1]),f(p[_+1][A+1]),f(p[_+1][A]))}}function c(y){let S=new L;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let y=new L;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=x(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(M,1-w)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],w=o[y+4],b=Math.max(S,M,w),p=Math.min(S,M,w);b>.9&&p<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function m(){let y=new L,S=new L,M=new L,w=new L,b=new se,p=new se,_=new se;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),w.copy(y).add(S).add(M).divideScalar(3);let P=x(w);v(b,A+0,y,P),v(p,A+2,S,P),v(_,A+4,M,P)}}function v(y,S,M,w){w<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new $e;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},po=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends po{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Vp=new L,Wp=new L,Uh=new Cf,Fh=new Cf,Oh=new Cf,xc=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Wp.subVectors(s[0],s[1]).add(s[0]),c=Wp);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Vp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Uh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,x),Fh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,x),Oh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,x)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Fh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Oh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Uh.calc(l),Fh.calc(l),Oh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Sx(i,e){let t=1-i;return t*t*e}function bx(i,e){return 2*(1-i)*i*e}function wx(i,e){return i*i*e}function oa(i,e,t,n){return Sx(i,e)+bx(i,t)+wx(i,n)}function Tx(i,e){let t=1-i;return t*t*t*e}function Ex(i,e){let t=1-i;return 3*t*t*i*e}function Ax(i,e){return 3*(1-i)*i*i*e}function Rx(i,e){return i*i*i*e}function aa(i,e,t,n,s){return Tx(i,e)+Ex(i,t)+Ax(i,n)+Rx(i,s)}var _a=class extends Jn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends Jn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y),aa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Jn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Jn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Jn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y),oa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Xp(a,l.x,c.x,u.x,h.x),Xp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:xc,CubicBezierCurve:_a,CubicBezierCurve3:vc,EllipseCurve:po,LineCurve:ya,LineCurve3:_c,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:yc,SplineCurve:mr}),Mc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sa=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new _a(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new po(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mo=class extends Sa{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sa().fromJSON(s))}return this}};function Cx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Dx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ba(r,o,t,a,l,c,0),o}function qm(i,e,t,n,s){let r;if(s===Xx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qp(o/n|0,i[o],i[o+1],r);return r&&go(r,r.next)&&(Ta(r),r=r.next),r}function gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(go(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ix(i,n,s,r):Px(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lx(gr(i),e),ba(i,e,t,n,s,r,2)):o===2&&Nx(i,e,t,n,s,r):ba(gr(i),e,t,n,s,r,1);break}}}function Px(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&na(s,a,r,l,o,c,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ix(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),v=Math.max(a,l,c),x=Math.max(u,h,f),g=Wh(d,m,e,t,n),y=Wh(v,x,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=x&&S!==s&&S!==o&&na(a,u,l,h,c,f,S.x,S.y)&&Kt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&na(a,u,l,h,c,f,M.x,M.y)&&Kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=x&&S!==s&&S!==o&&na(a,u,l,h,c,f,S.x,S.y)&&Kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&na(a,u,l,h,c,f,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Lx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!go(n,s)&&Km(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return gr(t)}function Nx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gx(o,a)){let l=Zm(o,a);o=gr(o,o.next),l=gr(l,l.next),ba(o,e,t,n,s,r,0),ba(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=qm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hx(c))}s.sort(Ux);for(let r=0;r<s.length;r++)t=Fx(s[r],t);return t}function Ux(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fx(i,e){let t=Ox(i,e);if(!t)return e;let n=Zm(t,i);return gr(n,n.next),gr(t,t.next)}function Ox(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(go(i,t))return t;do{if(go(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ym(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Bx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Bx(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function zx(i,e,t,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kx(s)}function kx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ym(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function na(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ym(i,e,t,n,s,r,o,a)}function Gx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vx(i,e)&&(wa(i,e)&&wa(e,i)&&Wx(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||go(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function go(i,e){return i.x===e.x&&i.y===e.y}function Km(i,e,t,n){let s=Jl(Kt(i,e,t)),r=Jl(Kt(i,e,n)),o=Jl(Kt(t,n,i)),a=Jl(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Zl(i,t,e)||r===0&&Zl(i,n,e)||o===0&&Zl(t,i,n)||a===0&&Zl(t,e,n))}function Zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jl(i){return i>0?1:i<0?-1:0}function Vx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Km(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function Wx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zm(i,e){let t=Xh(i.i,i.x,i.y),n=Xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qp(i,e,t,n){let s=Xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qh=class{static triangulate(e,t,n=2){return Cx(e,t,n)}},or=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yp(e),Kp(n,e);let o=e.length;t.forEach(Yp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Kp(n,t[l]);let a=qh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Kp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ea=class i extends Mt{constructor(e=new mo([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:qx,S,M=!1,w,b,p,_;if(g){S=g.getSpacedPoints(u),M=!0,f=!1;let $=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,$),b=new L,p=new L,_=new L}f||(x=0,d=0,m=0,v=0);let C=a.extractPoints(c),A=C.shape,P=C.holes;!or.isClockWise(A)&&(A=A.reverse());for(let $=0,oe=P.length;$<oe;$++){let ie=P[$];or.isClockWise(ie)&&(P[$]=ie.reverse())}function I($){let ie=10000000000000001e-36,pe=$[0];for(let de=1;de<=$.length;de++){let qe=de%$.length,ze=$[qe],lt=ze.x-pe.x,dt=ze.y-pe.y,Ct=lt*lt+dt*dt,B=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(pe.x),Math.abs(pe.y)),rn=ie*B*B;if(Ct<=rn){$.splice(qe,1),de--;continue}pe=ze}}I(A),P.forEach(I);let O=P.length,G=A;for(let $=0;$<O;$++){let oe=P[$];A=A.concat(oe)}function V($,oe,ie){return oe||Qe("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(oe,ie)}let D=A.length;function Y($,oe,ie){let pe,de,qe,ze=$.x-oe.x,lt=$.y-oe.y,dt=ie.x-$.x,Ct=ie.y-$.y,B=ze*ze+lt*lt,rn=ze*Ct-lt*dt;if(Math.abs(rn)>Number.EPSILON){let vt=Math.sqrt(B),kt=Math.sqrt(dt*dt+Ct*Ct),_e=oe.x-lt/vt,jt=oe.y+ze/vt,je=ie.x-Ct/kt,rt=ie.y+dt/kt,R=((je-_e)*Ct-(rt-jt)*dt)/(ze*Ct-lt*dt);pe=_e+ze*R-$.x,de=jt+lt*R-$.y;let T=pe*pe+de*de;if(T<=2)return new se(pe,de);qe=Math.sqrt(T/2)}else{let vt=!1;ze>Number.EPSILON?dt>Number.EPSILON&&(vt=!0):ze<-Number.EPSILON?dt<-Number.EPSILON&&(vt=!0):Math.sign(lt)===Math.sign(Ct)&&(vt=!0),vt?(pe=-lt,de=ze,qe=Math.sqrt(B)):(pe=ze,de=lt,qe=Math.sqrt(B/2))}return new se(pe/qe,de/qe)}let z=[];for(let $=0,oe=G.length,ie=oe-1,pe=$+1;$<oe;$++,ie++,pe++)ie===oe&&(ie=0),pe===oe&&(pe=0),z[$]=Y(G[$],G[ie],G[pe]);let Z=[],fe,ve=z.concat();for(let $=0,oe=O;$<oe;$++){let ie=P[$];fe=[];for(let pe=0,de=ie.length,qe=de-1,ze=pe+1;pe<de;pe++,qe++,ze++)qe===de&&(qe=0),ze===de&&(ze=0),fe[pe]=Y(ie[pe],ie[qe],ie[ze]);Z.push(fe),ve=ve.concat(fe)}let Ye;if(x===0)Ye=or.triangulateShape(G,P);else{let $=[],oe=[];for(let ie=0;ie<x;ie++){let pe=ie/x,de=d*Math.cos(pe*Math.PI/2),qe=m*Math.sin(pe*Math.PI/2)+v;for(let ze=0,lt=G.length;ze<lt;ze++){let dt=V(G[ze],z[ze],qe);xe(dt.x,dt.y,-de),pe===0&&$.push(dt)}for(let ze=0,lt=O;ze<lt;ze++){let dt=P[ze];fe=Z[ze];let Ct=[];for(let B=0,rn=dt.length;B<rn;B++){let vt=V(dt[B],fe[B],qe);xe(vt.x,vt.y,-de),pe===0&&Ct.push(vt)}pe===0&&oe.push(Ct)}}Ye=or.triangulateShape($,oe)}let k=Ye.length,ee=m+v;for(let $=0;$<D;$++){let oe=f?V(A[$],ve[$],ee):A[$];M?(p.copy(w.normals[0]).multiplyScalar(oe.x),b.copy(w.binormals[0]).multiplyScalar(oe.y),_.copy(S[0]).add(p).add(b),xe(_.x,_.y,_.z)):xe(oe.x,oe.y,0)}for(let $=1;$<=u;$++)for(let oe=0;oe<D;oe++){let ie=f?V(A[oe],ve[oe],ee):A[oe];M?(p.copy(w.normals[$]).multiplyScalar(ie.x),b.copy(w.binormals[$]).multiplyScalar(ie.y),_.copy(S[$]).add(p).add(b),xe(_.x,_.y,_.z)):xe(ie.x,ie.y,h/u*$)}for(let $=x-1;$>=0;$--){let oe=$/x,ie=d*Math.cos(oe*Math.PI/2),pe=m*Math.sin(oe*Math.PI/2)+v;for(let de=0,qe=G.length;de<qe;de++){let ze=V(G[de],z[de],pe);xe(ze.x,ze.y,h+ie)}for(let de=0,qe=P.length;de<qe;de++){let ze=P[de];fe=Z[de];for(let lt=0,dt=ze.length;lt<dt;lt++){let Ct=V(ze[lt],fe[lt],pe);M?xe(Ct.x,Ct.y+S[u-1].y,S[u-1].x+ie):xe(Ct.x,Ct.y,h+ie)}}}re(),ue();function re(){let $=s.length/3;if(f){let oe=0,ie=D*oe;for(let pe=0;pe<k;pe++){let de=Ye[pe];ot(de[2]+ie,de[1]+ie,de[0]+ie)}oe=u+x*2,ie=D*oe;for(let pe=0;pe<k;pe++){let de=Ye[pe];ot(de[0]+ie,de[1]+ie,de[2]+ie)}}else{for(let oe=0;oe<k;oe++){let ie=Ye[oe];ot(ie[2],ie[1],ie[0])}for(let oe=0;oe<k;oe++){let ie=Ye[oe];ot(ie[0]+D*u,ie[1]+D*u,ie[2]+D*u)}}n.addGroup($,s.length/3-$,0)}function ue(){let $=s.length/3,oe=0;ne(G,oe),oe+=G.length;for(let ie=0,pe=P.length;ie<pe;ie++){let de=P[ie];ne(de,oe),oe+=de.length}n.addGroup($,s.length/3-$,1)}function ne($,oe){let ie=$.length;for(;--ie>=0;){let pe=ie,de=ie-1;de<0&&(de=$.length-1);for(let qe=0,ze=u+x*2;qe<ze;qe++){let lt=D*qe,dt=D*(qe+1),Ct=oe+pe+lt,B=oe+de+lt,rn=oe+de+dt,vt=oe+pe+dt;De(Ct,B,rn,vt)}}}function xe($,oe,ie){l.push($),l.push(oe),l.push(ie)}function ot($,oe,ie){Xe($),Xe(oe),Xe(ie);let pe=s.length/3,de=y.generateTopUV(n,s,pe-3,pe-2,pe-1);et(de[0]),et(de[1]),et(de[2])}function De($,oe,ie,pe){Xe($),Xe(oe),Xe(pe),Xe(oe),Xe(ie),Xe(pe);let de=s.length/3,qe=y.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);et(qe[0]),et(qe[1]),et(qe[3]),et(qe[1]),et(qe[2]),et(qe[3])}function Xe($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function et($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vh[s.type]().fromJSON(s)),new i(n,e.options)}},qx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(f,1-m),new se(v,1-g)]:[new se(a,1-l),new se(u,1-h),new se(d,1-m),new se(x,1-g)]}};function Yx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Aa=class i extends mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},us=class i extends Mt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,f=new se,d=new L,m=new L,v=new L,x=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:x=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-x,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:x=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=t;y++){let S=n+y*u*s,M=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*M,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);let p=l[3*b+0]*M,_=l[3*b+1],C=l[3*b+0]*w;c.push(p,_,C)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let M=S+y*e.length,w=M,b=M+e.length,p=M+e.length+1,_=M+1;r.push(w,b,_),r.push(p,_,b)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var un=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],v=[],x=[];for(let g=0;g<u;g++){let y=g*f-o;for(let S=0;S<c;S++){let M=S*h-r;m.push(M,-y,0),v.push(0,0,1),x.push(S/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let S=y+c*g,M=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;d.push(S,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hs=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){let y=[],S=g/n,M=o+S*a,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w),p=0;g===0&&o===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let C=_/t,A=s+C*r;h.x=-b*Math.cos(A),h.y=w,h.z=b*Math.sin(A),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),x.push(C+p,1-S),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let S=u[g][y+1],M=u[g][y],w=u[g+1][y],b=u[g+1][y+1];(g!==0||o>0)&&d.push(S,M,b),(g!==n-1||l<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xr=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new L,d=new L,m=new L;for(let v=0;v<=n;v++){let x=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(x))*Math.cos(y),d.y=(e+t*Math.cos(x))*Math.sin(y),d.z=t*Math.sin(x),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let x=1;x<=s;x++){let g=(s+1)*v+x-1,y=(s+1)*(v-1)+x-1,S=(s+1)*(v-1)+x,M=(s+1)*v+x;l.push(g,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zp(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function Zp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Jm={clone:br,merge:Rn},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sc=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vr=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends vr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bc=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $x(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function jx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sr,endingEnd:sr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rr:r=e,a=2*t-n;break;case la:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rr:o=e,l=2*n-t;break;case la:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,x=v*m,g=-f*x+2*f*v-f*m,y=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*x+(1.5+d)*v+.5*m,M=d*x-d*v;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+y*o[c+w]+S*o[l+w]+M*o[h+w];return r}},Ra=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ec=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ac=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),v=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*v+o[l+x]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],x=o[l+m],g=d*f+m*2,y=h[g],S=h[g+1],M=e*f+m*2,w=u[M],b=u[M+1],p=ev(n,t,y,w,s);r[m]=$m(p,v,S,b,x)}return r}};function $m(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ev(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$m(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Qx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ia(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return ec;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ia(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ia(this.settings)&&(jp(this.settings.inTangents,e),jp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&z0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=lr;var fs=class extends kn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ar;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var ds=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ds.prototype.ValueTypeName="number";var Rc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ti=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends kn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ar;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="vector";var Vi=class{constructor(e="",t=-1,n=[],s=_u){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(nv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=$x(l);l=Jp(l,1,u),c=Jp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ds(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Ca;case"quaternion":return Ti;case"bool":case"boolean":return fs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tv(i.type);if(i.times===void 0){let n=[],s=[];jx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ia(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Qp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Qp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new Cc,Wi=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},Yh=class extends Error{constructor(e,t){super(e),this.response=t}},xo=class extends Wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=rs[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,x=new ReadableStream({start(g){y();function y(){h.read().then(({done:S,value:M})=>{if(S)g.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let b=0,p=u.length;b<p;b++){let _=u[b];_.onProgress&&_.onProgress(w)}g.enqueue(M),y()}},S=>{g.error(S)})}}});return new Response(x)}else throw new Yh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Oi.add(`file:${e}`,c);let u=rs[e];delete rs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=rs[e];if(u===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $r=new WeakMap,Pc=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=$r.get(o);h===void 0&&(h=[],$r.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=io("img");function l(){u(),t&&t(this);let h=$r.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}$r.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Oi.remove(`image:${e}`);let f=$r.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}$r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Pa=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new Pc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vo=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Bh=new $e,em=new L,tm=new L,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;em.setFromMatrixPosition(e.matrixWorld),t.position.copy(em),tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===no||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$l=new L,jl=new Zt,Fi=new L,_r=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,jl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,jl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($l,jl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,jl,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new L,nm=new se,im=new se,tn=class extends _r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,nm,im),t.subVectors(im,nm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kh=class extends _o{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ia=class extends vo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zh=class extends _o{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends vo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ms=class extends _r{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends _o{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Da=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zh=new WeakMap,Ua=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{zh.has(o)===!0?(s&&s(zh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zh.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jr=-90,Qr=1,yo=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(jr,Qr,e,t);s.layers=this.layers,this.add(s);let r=new tn(jr,Qr,e,t);r.layers=this.layers,this.add(r);let o=new tn(jr,Qr,e,t);o.layers=this.layers,this.add(o);let a=new tn(jr,Qr,e,t);a.layers=this.layers,this.add(a);let l=new tn(jr,Qr,e,t);l.layers=this.layers,this.add(l);let c=new tn(jr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ic=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Zt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Zt.multiplyQuaternionsFlat(e,o,e,t,e,n),Zt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},If="\\[\\]\\.:\\/",iv=new RegExp("["+If+"]","g"),Lf="[^"+If+"]",sv="[^"+If.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",Lf),ov=/(WCOD+)?/.source.replace("WCOD",sv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),cv=new RegExp("^"+rv+ov+av+lv+"$"),uv=["material","materials","bones","map"],Ql=["__proto__","constructor","prototype"],$h=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ql.includes(n)||Ql.includes(t.objectIndex)||Ql.includes(s)||Ql.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=$h;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:sr,endingEnd:sr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Cm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Im:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case _u:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Pm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Rm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=rr,s.endingEnd=rr):(e?s.endingStart=this.zeroSlopeAtStart?rr:sr:s.endingStart=la,t?s.endingEnd=this.zeroSlopeAtEnd?rr:sr:s.endingEnd=la),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},hv=new Float32Array(1),Mo=class extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==r;++h){let f=s[h],d=f.name,m=u.get(d);if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;m=new Lc(Ut.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;h.delete(f),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ra(new Float32Array(2),new Float32Array(2),1,hv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Vi.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=_u),l!==void 0){let h=l.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Nc(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Vi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Bf=class Bf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bf.prototype.isMatrix2=!0;var jh=Bf;function Nf(i,e,t,n){let s=fv(n);switch(t){case vf:return i*e;case zc:return i*e/s.components*s.byteLength;case kc:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case Hc:return i*e*2/s.components*s.byteLength;case _f:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case Gc:return i*e*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case Kc:case Jc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zc:case Wa:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case du:case pu:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xa:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fv(i){switch(i){case Hn:case pf:return{byteLength:1,components:1};case wo:case mf:case Ai:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case jn:case Fc:case Un:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pv(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],x=f[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let x=f[m];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gv=`#ifdef USE_ALPHAHASH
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
#endif`,xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mv=`#ifdef USE_AOMAP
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
#endif`,Sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bv=`#ifdef USE_BATCHING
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
#endif`,wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rv=`#ifdef USE_IRIDESCENCE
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
#endif`,Cv=`#ifdef USE_BUMPMAP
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bv=`#define PI 3.141592653589793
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
} // validated`,zv=`vec3 transformedNormal = objectNormal;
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
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Zv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o_=`#ifdef USE_ANISOTROPY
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,f_=`uniform sampler2D dfgLUT;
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
}`,d_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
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
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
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
#endif`,I_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform float backgroundBlurriness;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Hy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:mv,alphahash_pars_fragment:gv,alphamap_fragment:xv,alphamap_pars_fragment:vv,alphatest_fragment:_v,alphatest_pars_fragment:yv,aomap_fragment:Mv,aomap_pars_fragment:Sv,batching_pars_vertex:bv,batching_vertex:wv,begin_vertex:Tv,beginnormal_vertex:Ev,bsdfs:Av,iridescence_fragment:Rv,bumpmap_pars_fragment:Cv,clipping_planes_fragment:Pv,clipping_planes_pars_fragment:Iv,clipping_planes_pars_vertex:Lv,clipping_planes_vertex:Nv,color_fragment:Dv,color_pars_fragment:Uv,color_pars_vertex:Fv,color_vertex:Ov,common:Bv,defaultnormal_vertex:zv,displacementmap_pars_vertex:kv,displacementmap_vertex:Hv,emissivemap_fragment:Gv,emissivemap_pars_fragment:Vv,colorspace_fragment:Wv,colorspace_pars_fragment:Xv,envmap_fragment:qv,envmap_common_pars_fragment:Yv,envmap_pars_fragment:Kv,envmap_pars_vertex:Zv,envmap_physical_pars_fragment:o_,envmap_vertex:Jv,fog_vertex:$v,fog_pars_vertex:jv,fog_fragment:Qv,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:f_,lights_fragment_begin:d_,lights_fragment_maps:p_,lights_fragment_end:m_,lightprobes_pars_fragment:g_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:v_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:y_,map_fragment:M_,map_pars_fragment:S_,map_particle_fragment:b_,map_particle_pars_fragment:w_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:E_,morphinstance_vertex:A_,morphcolor_vertex:R_,morphnormal_vertex:C_,morphtarget_pars_vertex:P_,morphtarget_vertex:I_,normal_fragment_begin:L_,normal_fragment_maps:N_,normal_pars_fragment:D_,normal_pars_vertex:U_,normal_vertex:F_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:z_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:H_,opaque_fragment:G_,packing:V_,premultiplied_alpha_fragment:W_,project_vertex:X_,dithering_fragment:q_,dithering_pars_fragment:Y_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:J_,shadowmap_pars_vertex:$_,shadowmap_vertex:j_,shadowmask_pars_fragment:Q_,skinbase_vertex:ey,skinning_pars_vertex:ty,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:uy,uv_pars_vertex:hy,uv_vertex:fy,worldpos_vertex:dy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:xy,cube_vert:vy,cube_frag:_y,depth_vert:yy,depth_frag:My,distance_vert:Sy,distance_frag:by,equirect_vert:wy,equirect_frag:Ty,linedashed_vert:Ey,linedashed_frag:Ay,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Py,meshlambert_frag:Iy,meshmatcap_vert:Ly,meshmatcap_frag:Ny,meshnormal_vert:Dy,meshnormal_frag:Uy,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:zy,meshtoon_vert:ky,meshtoon_frag:Hy,points_vert:Gy,points_frag:Vy,shadow_vert:Wy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy},$a=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:yr});r.uniforms.tEquirect.value=t;let o=new nt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Ft),new yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Tu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yo(1,10,null),this._boxMesh=new nt(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xs||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eu(i,e,t){return new $a(i,{minFilter:$n,generateMipmaps:e,type:Ai,colorSpace:xn,depthBuffer:t})}function Ao(i,e,t){return new wt({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:_n,blending:yr,depthTest:!1,depthWrite:!1})}function Qm(i){return Ao(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eg(i){return Ao(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ky=256,tg=256,Zy=512,Hf=class{constructor(e){this._cubeMapGenerator=new Tu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ka(6/r),16),Ky),a=Math.min(2*o,tg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Eu(o,!1,!1),n.texture.minFilter=Ft);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jy());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xs||e.mapping===Bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ka(s),tg),Zy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jy(){return Ao("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ki={basic:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Rn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Rn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Rn([Le.points,Le.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Rn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Rn([Le.common,Le.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Rn([Le.sprite,Le.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Rn([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Rn([Le.lights,Le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ki.physical={uniforms:Rn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var bu={r:0,b:0,g:0},$y=new $e,Mg=new st;Mg.set(-1,0,0,0,1,0,0,0,1);function jy(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,m=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let p=b.mapping;(p===xs||p===Bs||p===Oa||p===Ba)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(w):b=e.get(b)}return b}function x(w){let b=w.background,p=d.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(w,p));let _=w.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==_){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Hf(i)),p.renderTarget=m.fromTexture(b,_,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(w){let b=!1,p=v(w);p===null?S(o,a):p&&p.isColor&&(S(p,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let p=v(b);p&&p.isCubeTexture?(c===void 0&&(c=new nt(new ki(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:br(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mg),c.material.toneMapped=gt.getTransfer(p.colorSpace)!==Lt,(u!==p||h!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new nt(new un(2,2),new wt({name:"BackgroundMaterial",uniforms:br(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=gt.getTransfer(p.colorSpace)!==Lt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(bu,Pf(i)),t.buffers.color.setClear(bu.r,bu.g,bu.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:g,addToRenderList:y,dispose:M}}function Qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,U,I,O,G){let V=!1,D=h(P,O,I,U);r!==D&&(r=D,c(r.object)),V=d(P,O,I,G),V&&m(P,O,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(P,U,I,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,I,O){let G=O.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let D=P.isInstancedMesh===!0?P.id:0,Y=V[D];Y===void 0&&(Y={},V[D]=Y);let z=Y[I.id];z===void 0&&(z={},Y[I.id]=z);let Z=z[G];return Z===void 0&&(Z=f(l()),z[G]=Z),Z}function f(P){let U=[],I=[],O=[];for(let G=0;G<t;G++)U[G]=0,I[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:O,object:P,attributes:{},index:null}}function d(P,U,I,O){let G=r.attributes,V=U.attributes,D=0,Y=I.getAttributes();for(let z in Y)if(Y[z].location>=0){let fe=G[z],ve=V[z];if(ve===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),fe===void 0||fe.attribute!==ve||ve&&fe.data!==ve.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function m(P,U,I,O){let G={},V=U.attributes,D=0,Y=I.getAttributes();for(let z in Y)if(Y[z].location>=0){let fe=V[z];fe===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor));let ve={};ve.attribute=fe,fe&&fe.data&&(ve.data=fe.data),G[z]=ve,D++}r.attributes=G,r.attributesNum=D,r.index=O}function v(){let P=r.newAttributes;for(let U=0,I=P.length;U<I;U++)P[U]=0}function x(P){g(P,0)}function g(P,U){let I=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;I[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),G[P]!==U&&(i.vertexAttribDivisor(P,U),G[P]=U)}function y(){let P=r.newAttributes,U=r.enabledAttributes;for(let I=0,O=U.length;I<O;I++)U[I]!==P[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function S(P,U,I,O,G,V,D){D===!0?i.vertexAttribIPointer(P,U,I,G,V):i.vertexAttribPointer(P,U,I,O,G,V)}function M(P,U,I,O){v();let G=O.attributes,V=I.getAttributes(),D=U.defaultAttributeValues;for(let Y in V){let z=V[Y];if(z.location>=0){let Z=G[Y];if(Z===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let fe=Z.normalized,ve=Z.itemSize,Ye=e.get(Z);if(Ye===void 0)continue;let k=Ye.buffer,ee=Ye.type,re=Ye.bytesPerElement,ue=ee===i.INT||ee===i.UNSIGNED_INT||Z.gpuType===Fc;if(Z.isInterleavedBufferAttribute){let ne=Z.data,xe=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ot=Z.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let De=0;De<z.locationSize;De++)g(z.location+De,ne.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let De=0;De<z.locationSize;De++)x(z.location+De);i.bindBuffer(i.ARRAY_BUFFER,k);for(let De=0;De<z.locationSize;De++)S(z.location+De,ve/z.locationSize,ee,fe,xe*re,(ot+ve/z.locationSize*De)*re,ue)}else{if(Z.isInstancedBufferAttribute){for(let ne=0;ne<z.locationSize;ne++)g(z.location+ne,Z.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ne=0;ne<z.locationSize;ne++)x(z.location+ne);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ne=0;ne<z.locationSize;ne++)S(z.location+ne,ve/z.locationSize,ee,fe,ve*re,ve/z.locationSize*ne*re,ue)}}else if(D!==void 0){let fe=D[Y];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(z.location,fe);break;case 3:i.vertexAttrib3fv(z.location,fe);break;case 4:i.vertexAttrib4fv(z.location,fe);break;default:i.vertexAttrib1fv(z.location,fe)}}}}y()}function w(){C();for(let P in n){let U=n[P];for(let I in U){let O=U[I];for(let G in O){let V=O[G];for(let D in V)u(V[D].object),delete V[D];delete O[G]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let I in U){let O=U[I];for(let G in O){let V=O[G];for(let D in V)u(V[D].object),delete V[D];delete O[G]}}delete n[P.id]}function p(P){for(let U in n){let I=n[U];for(let O in I){let G=I[O];if(G[P.id]===void 0)continue;let V=G[P.id];for(let D in V)u(V[D].object),delete V[D];delete G[P.id]}}}function _(P){for(let U in n){let I=n[U],O=P.isInstancedMesh===!0?P.id:0,G=I[O];if(G!==void 0){for(let V in G){let D=G[V];for(let Y in D)u(D[Y].object),delete D[Y];delete G[V]}delete I[O],Object.keys(I).length===0&&delete n[U]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function eM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ci&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Hn&&p!==Un&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function nM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,x=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let y=r?0:n,S=y*4,M=g.clippingState||null;l.value=M,M=u(m,f,S,d);for(let w=0;w!==S;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,x=null;if(v!==0){if(x=l.value,m!==!0||x===null){let g=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,M=d;S!==v;++S,M+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}var ng=256,iM=3,sM=20,Sg=256,bg=16,rM=3,oM=new L,aM=new Ve,Au=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=oM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(aM));let x=new yo(n,s,u);return x.position.copy(a),x.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ng,Ka(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Bs?this._setSize(e.image.length===0?ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),n=Math.log2(e)-iM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lM(),this._integrationMaterial=cM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-rM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function lM(){return Ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function cM(){return Ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bg}},`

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
	`)}function uM(){return Ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sM}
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
	`)}function hM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Oa||d===Ba)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new $a(m.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Oa||d===Ba,v=d===xs||d===Bs;if(m||v){let x=t.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Au(i)),x=m?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let y=f.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Au(i)),x=m?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function a(f,d){return d===Oa?f.mapping=xs:d===Ba&&(f.mapping=Bs),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function fM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function dM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let x in v)e.update(v[x],i.ARRAY_BUFFER)}function h(m){let v=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let y=v!==null?v.count:x.count-1,S=x.count>=65535?co:lo,M=new S(Math.ceil(y/3)*6,1),w=M.array;if(v!==null){let p=v.array;g=v.version;for(let _=0,C=0;_<y;_+=3){let A=p[_+0],P=p[_+1],U=p[_+2];w[C++]=A,w[C++]=P,w[C++]=P,w[C++]=U,w[C++]=U,w[C++]=A}}else{g=x.version;for(let p=0,_=0;p<y;p+=3){let C=p+0,A=p+1,P=p+2;w[_++]=C,w[_++]=A,w[_++]=A,w[_++]=P,w[_++]=P,w[_++]=C}}M.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function f(m){let v=r.get(m);if(v){let x=m.index;x!==null&&v.version<x.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function pM(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let x=0;x<d;x++)v+=f[x];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gM(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let C=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*w*4*h),p=new Ns(b,M,w,h);p.type=Un,p.needsUpdate=!0;let _=S*4;for(let A=0;A<h;A++){let P=x[A],U=g[A],I=y[A],O=M*w*4*A;for(let G=0;G<P.count;G++){let V=G*_;d===!0&&(s.fromBufferAttribute(P,G),b[O+V+0]=s.x,b[O+V+1]=s.y,b[O+V+2]=s.z,b[O+V+3]=0),m===!0&&(s.fromBufferAttribute(U,G),b[O+V+4]=s.x,b[O+V+5]=s.y,b[O+V+6]=s.z,b[O+V+7]=0),v===!0&&(s.fromBufferAttribute(I,G),b[O+V+8]=s.x,b[O+V+9]=s.y,b[O+V+10]=s.z,b[O+V+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:p,size:new se(M,w)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xM(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var vM={[of]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[lf]:"CINEON_TONE_MAPPING",[cf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[ff]:"NEUTRAL_TONE_MAPPING",[uf]:"CUSTOM_TONE_MAPPING"};function _M(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Mt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let h=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nt(u,h),d=new ms(-1,1,1,-1,0,1),m=null,v=null,x=!1,g,y=null,S=[],M=!1,w=performance.now();this.setSize=function(b,p){o.setSize(b,p),a!==null&&a.setSize(b,p),l!==null&&l.setSize(b,p);for(let _=0;_<S.length;_++){let C=S[_];C.setSize&&C.setSize(b,p)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let p=o.width,_=o.height;S.length>0&&a===null&&(a=new mn(p,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new mn(p,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new bi(p,_),r===!0&&(c.format=qi,c.type=Sr)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<S.length;A++){let P=S[A];P.setSize&&P.setSize(p,_),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,p){if(x||b.toneMapping===Xi&&S.length===0)return!1;if(y=p,p!==null){let _=p.width,C=p.height;(o.width!==_||o.height!==C)&&this.setSize(_,C)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Xi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,x=!0;let p=performance.now(),_=(p-w)/1e3;w=p;let C=o,A=a;for(let P=0;P<S.length;P++){let U=S[P];U.enabled!==!1&&(U.render(b,A,C,_),U.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,h.defines={},gt.getTransfer(m)===Lt&&(h.defines.SRGB_TRANSFER="");let P=vM[v];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(f,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var wg=new sn,Tg=new bi(1,1),Eg=new ga(1),Ag=new Ns,Rg=new hc,Cg=new ma,ig=[],sg=[],rg=new Float32Array(16),og=new Float32Array(9),ag=new Float32Array(4);function Ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ig[s];if(r===void 0&&(r=new Float32Array(s),ig[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cu(i,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function wM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;ag.set(n),i.uniformMatrix2fv(this.addr,!1,ag),fn(t,n)}}function TM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;og.set(n),i.uniformMatrix3fv(this.addr,!1,og),fn(t,n)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;rg.set(n),i.uniformMatrix4fv(this.addr,!1,rg),fn(t,n)}}function AM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function IM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Pu(i){return i.version===0&&(i.compareFunction=Sf,i.needsUpdate=!0),i}function UM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pu(Tg):r=wg,t.setTexture2D(e||r,s)}function FM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rg,s)}function OM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pu(Eg):r=Cg,t.setTextureCube(e||r,s)}function BM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ag,s)}function zM(i){switch(i){case 5126:return yM;case 35664:return MM;case 35665:return SM;case 35666:return bM;case 35674:return wM;case 35675:return TM;case 35676:return EM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return PM;case 5125:return IM;case 36294:return LM;case 36295:return NM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return BM}}function kM(i,e){i.uniform1fv(this.addr,e)}function HM(i,e){let t=Ro(e,this.size,2);i.uniform2fv(this.addr,t)}function GM(i,e){let t=Ro(e,this.size,3);i.uniform3fv(this.addr,t)}function VM(i,e){let t=Ro(e,this.size,4);i.uniform4fv(this.addr,t)}function WM(i,e){let t=Ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function XM(i,e){let t=Ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qM(i,e){let t=Ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function YM(i,e){i.uniform1iv(this.addr,e)}function KM(i,e){i.uniform2iv(this.addr,e)}function ZM(i,e){i.uniform3iv(this.addr,e)}function JM(i,e){i.uniform4iv(this.addr,e)}function $M(i,e){i.uniform1uiv(this.addr,e)}function jM(i,e){i.uniform2uiv(this.addr,e)}function QM(i,e){i.uniform3uiv(this.addr,e)}function e1(i,e){i.uniform4uiv(this.addr,e)}function t1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pu(Tg):o=wg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function n1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rg,r[o])}function i1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pu(Eg):o=Cg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function s1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ag,r[o])}function r1(i){switch(i){case 5126:return kM;case 35664:return HM;case 35665:return GM;case 35666:return VM;case 35674:return WM;case 35675:return XM;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return KM;case 35668:case 35672:return ZM;case 35669:case 35673:return JM;case 5125:return $M;case 36294:return jM;case 36295:return QM;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}var Gf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}},Vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}},Wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zf=/(\w+)(\])?(\[|\.)?/g;function lg(i,e){i.seq.push(e),i.map[e.id]=e}function o1(i,e,t){let n=i.name,s=n.length;for(zf.lastIndex=0;;){let r=zf.exec(n),o=zf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lg(t,c===void 0?new Gf(a,i,e):new Vf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Wf(a),lg(t,h)),t=h}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);o1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function cg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a1=37297,l1=0;function c1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ug=new st;function u1(i){gt._getMatrix(ug,gt.workingColorSpace,i);let e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+c1(i.getShaderSource(e),a)}else return r}function h1(i,e){let t=u1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f1={[of]:"Linear",[af]:"Reinhard",[lf]:"Cineon",[cf]:"ACESFilmic",[hf]:"AgX",[ff]:"Neutral",[uf]:"Custom"};function d1(i,e){let t=f1[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wu=new L;function p1(){gt.getLuminanceCoefficients(wu);let i=wu.x.toFixed(4),e=wu.y.toFixed(4),t=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function g1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ja(i){return i!==""}function fg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(i){return i.replace(v1,_1)}function _1(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xf(t)}var y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(i){return i.replace(y1,M1)}function M1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mg(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S1={[Fa]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function b1(i){return S1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w1={[Bs]:"ENVMAP_MODE_REFRACTION"};function T1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E1={[rf]:"ENVMAP_BLENDING_MULTIPLY",[Tm]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};function A1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E1[i.combine]||"ENVMAP_BLENDING_NONE"}function R1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=b1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=T1(t),h=A1(t),f=m1(t),d=g1(r),m=s.createProgram(),v,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ja).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ja).join(`
`),x.length>0&&(x+=`
`)):(v=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),x=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?mt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?d1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),p1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=Xf(o),o=fg(o,t),o=dg(o,t),a=Xf(a),a=fg(a,t),a=dg(a,t),o=pg(o),a=pg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+v+o,S=g+x+a,M=cg(s,s.VERTEX_SHADER,y),w=cg(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(w)||"",O=P.trim(),G=U.trim(),V=I.trim(),D=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,w);else{let z=hg(s,M,"vertex"),Z=hg(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+z+`
`+Z)}else O!==""?We("WebGLProgram: Program Info Log:",O):(G===""||V==="")&&(Y=!1);Y&&(A.diagnostics={runnable:D,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:V,prefix:x}})}s.deleteShader(M),s.deleteShader(w),p=new Eo(s,m),_=x1(s,m)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,a1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var C1=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yf(e),t.set(e,n)),n}},Yf=class{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}};function P1(i){return i===zs||i===Wa||i===Xa}function I1(i,e,t,n,s,r){let o=new ha,a=new qf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,_,C,A,P,U){let I=A.fog,O=P.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=e.get(p.envMap||G,V),Y=f[p.type],z=n.precision;p.precision!==null&&(z=n.getMaxPrecision(p.precision),z!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,fe=Z!==void 0?Z.length:0,ve=0;O.morphAttributes.position!==void 0&&(ve=1),O.morphAttributes.normal!==void 0&&(ve=2),O.morphAttributes.color!==void 0&&(ve=3);let Ye,k,ee,re;if(Y){let Ie=Ki[Y];Ye=Ie.vertexShader,k=Ie.fragmentShader}else{Ye=p.vertexShader,k=p.fragmentShader;let Ie=a.getVertexShaderStage(p),pt=a.getFragmentShaderStage(p);a.update(p,Ie,pt),ee=Ie.id,re=pt.id}let ue=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),xe=P.isInstancedMesh===!0,ot=P.isBatchedMesh===!0,De=!!p.map,Xe=!!p.matcap,et=!!D,$=et&&D.isPMREMTexture===!0,oe=!!p.aoMap,ie=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,de=!!p.normalMap,qe=!!p.displacementMap,ze=!!p.emissiveMap,lt=!!p.metalnessMap,dt=!!p.roughnessMap,Ct=p.anisotropy>0,B=p.clearcoat>0,rn=p.diffuseRoughness>0,vt=p.dispersion>0,kt=p.retroreflectivity>0,_e=p.iridescence>0,jt=p.sheen>0,je=p.transmission>0,rt=Ct&&!!p.anisotropyMap,R=B&&!!p.clearcoatMap,T=B&&!!p.clearcoatNormalMap,W=B&&!!p.clearcoatRoughnessMap,ae=rn&&!!p.diffuseRoughnessMap,te=_e&&!!p.iridescenceMap,ye=_e&&!!p.iridescenceThicknessMap,be=jt&&!!p.sheenColorMap,j=jt&&!!p.sheenRoughnessMap,Q=!!p.specularMap,Me=!!p.specularColorMap,Ue=!!p.specularIntensityMap,N=je&&!!p.transmissionMap,J=je&&!!p.thicknessMap,le=!!p.gradientMap,ge=!!p.alphaMap,Ae=p.alphaTest>0,Pe=!!p.alphaHash,tt=!!p.extensions,ce=Xi;p.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ct=$?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ge={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:Ye,fragmentShader:k,defines:p.defines,customVertexShaderID:ee,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:ot,batchingColor:ot&&P._colorsTexture!==null,instancing:xe,instancingColor:xe&&P.instanceColor!==null,instancingMorph:xe&&P.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:De,matcap:Xe,envMap:et,envMapMode:et&&D.mapping,envMapPMREM:$,envMapMaxLod:$?ct.length-1:null,envMapSize:$?ct[0].width:null,aoMap:oe,lightMap:ie,bumpMap:pe,normalMap:de,displacementMap:qe,emissiveMap:ze,normalMapObjectSpace:de&&p.normalMapType===Nm,normalMapTangentSpace:de&&p.normalMapType===yu,packedNormalMap:de&&p.normalMapType===yu&&P1(p.normalMap.format),metalnessMap:lt,roughnessMap:dt,anisotropy:Ct,anisotropyMap:rt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:rn,diffuseRoughnessMap:ae,dispersion:vt,retroreflection:kt,iridescence:_e,iridescenceMap:te,iridescenceThicknessMap:ye,sheen:jt,sheenColorMap:be,sheenRoughnessMap:j,specularMap:Q,specularColorMap:Me,specularIntensityMap:Ue,transmission:je,transmissionMap:N,thicknessMap:J,gradientMap:le,opaque:p.transparent===!1&&p.blending===Ei&&p.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Pe,combine:p.combine,mapUv:De&&d(p.map.channel),aoMapUv:oe&&d(p.aoMap.channel),lightMapUv:ie&&d(p.lightMap.channel),bumpMapUv:pe&&d(p.bumpMap.channel),normalMapUv:de&&d(p.normalMap.channel),displacementMapUv:qe&&d(p.displacementMap.channel),emissiveMapUv:ze&&d(p.emissiveMap.channel),metalnessMapUv:lt&&d(p.metalnessMap.channel),roughnessMapUv:dt&&d(p.roughnessMap.channel),anisotropyMapUv:rt&&d(p.anisotropyMap.channel),clearcoatMapUv:R&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:Me&&d(p.specularColorMap.channel),specularIntensityMapUv:Ue&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:J&&d(p.thicknessMap.channel),alphaMapUv:ge&&d(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(de||Ct),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(De||ge),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&de===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ve,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:De&&p.map.isVideoTexture===!0&&gt.getTransfer(p.map.colorSpace)===Lt,decodeVideoTextureEmissive:ze&&p.emissiveMap.isVideoTexture===!0&&gt.getTransfer(p.emissiveMap.colorSpace)===Lt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ot,flipSided:p.side===_n,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:tt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&p.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function v(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)_.push(C),_.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(x(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function x(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let _=f[p.type],C;if(_){let A=Ki[_];C=Jm.clone(A.uniforms)}else C=p.uniforms;return C}function S(p,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new R1(i,_,p,s),c.push(C),u.set(_,C)),C}function M(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function L1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,x,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:x,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=x,y.group=g),e++,y}function l(f,d,m,v,x,g,y){y.reversedDepth===!0&&(x=-x);let S=a(f,d,m,v,x,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(f,d,m,v,x,g){let y=a(f,d,m,v,x,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||N1),n.length>1&&n.sort(d||gg),s.length>1&&s.sort(d||gg)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function D1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xg,i.set(n,[o])):s>=r.length?(o=new xg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function F1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O1=0;function B1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z1(i){let e=new U1,t=F1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new $e,o=new $e;function a(c){let u=0,h=0,f=0,d=0,m=0,v=0,x=0,g=0,y=0,S=0,M=0,w=0,b=0,p=0,_=0,C=0;c.sort(B1);for(let P=0,U=c.length;P<U;P++){let I=c[P],O=I.color,G=I.intensity,V=I.distance,D=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zs?D=I.shadow.map.texture:D=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*G,h+=O.g*G,f+=O.b*G;else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=D;let fe=z.getViewportCount();for(let ve=0;ve<fe;ve++)n.sunShadowMatrix[v+ve]=z.getMatrix(ve),n.sunShadowCascade[v+ve]=z._cascadeData[ve];v+=fe,m++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.directionalShadow[x]=Z,n.directionalShadowMap[x]=D,n.directionalShadowMatrix[x]=I.shadow.matrix,w++}n.directional[x]=Y,x++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(O).multiplyScalar(G),Y.distance=V,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[y]=Y;let z=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,z.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=z.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=D,p++}y++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(O).multiplyScalar(G),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Y,S++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let z=I.shadow,Z=t.get(I);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(G),Y.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[M]=Y,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==x||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==p||A.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=x,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=x,A.pointLength=g,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=p,A.numSpotMaps=_,n.version=O1++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0,x=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function vg(i){let e=new z1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function k1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vg(i),e.set(s,[a])):r>=o.length?(a=new vg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`,V1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],W1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],_g=new $e,Za=new L,kf=new L;function X1(i,e,t){let n=new zi,s=new se,r=new se,o=new ht,a=new bc,l=new wc,c={},u=t.maxTextureSize,h={[An]:_n,[_n]:An,[Ot]:Ot},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:H1,fragmentShader:G1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let g=this.type;this.render=function(b,p,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===om&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(yr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=b.length;O<G;O++){let V=b[O],D=V.shadow;if(D===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Y=D.getFrameExtents();s.multiply(Y),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,D.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||I===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===So){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new mn(s.x,s.y,{format:zs,type:Ai,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new bi(s.x,s.y,Un),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=Bi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Dt,D.map.depthTexture.magFilter=Dt}else V.isPointLight?(D.map=new $a(s.x),D.map.depthTexture=new ga(s.x,jn)):(D.map=new mn(s.x,s.y),D.map.depthTexture=new bi(s.x,s.y,jn)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=Bi,this.type===Fa?(D.map.depthTexture.compareFunction=z?Mf:Ya,D.map.depthTexture.minFilter=Ft,D.map.depthTexture.magFilter=Ft):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Dt,D.map.depthTexture.magFilter=Dt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();V.isPointLight!==!0&&D.updateMatrices(V,_);let fe=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:_.layers;for(let ve=0;ve<Z;ve++){let Ye=D.getCamera(ve);if(V.isPointLight){let k=D.camera,ee=D.matrix,re=V.distance||k.far;re!==k.far&&(k.far=re,k.updateProjectionMatrix()),Za.setFromMatrixPosition(V.matrixWorld),k.position.copy(Za),kf.copy(k.position),kf.add(V1[ve]),k.up.copy(W1[ve]),k.lookAt(kf),k.updateMatrixWorld(),ee.makeTranslation(-Za.x,-Za.y,-Za.z),_g.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),D._frustum.setFromProjectionMatrix(_g,k.coordinateSystem,k.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(D.map),i.clear());let k=D.getViewport(ve);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),U.viewport(o)}n=D.getFrustum(ve),M(p,_,Ye,V,fe,this.type)}D.isPointLightShadow!==!0&&this.type===So&&y(D,_),D.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(C,A,P)};function y(b,p){let _=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:zs,type:Ai}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,_,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,_,d,v,null)}function S(b,p,_,C){let A=null,P=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=A.uuid,I=p.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let G=O[I];G===void 0&&(G=A.clone(),O[I]=G,p.addEventListener("dispose",w)),A=G}if(A.visible=p.visible,A.wireframe=p.wireframe,C===So?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:h[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=_}return A}function M(b,p,_,C,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===So)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let O=e.update(b),G=b.material;if(Array.isArray(G)){let V=O.groups;for(let D=0,Y=V.length;D<Y;D++){let z=V[D],Z=G[z.materialIndex];if(Z&&Z.visible){let fe=S(b,Z,C,P);b.onBeforeShadow(i,b,p,_,O,fe,z),i.renderBufferDirect(_,null,O,fe,b,z),b.onAfterShadow(i,b,p,_,O,fe,z)}}}else if(G.visible){let V=S(b,G,C,P);b.onBeforeShadow(i,b,p,_,O,V,null),i.renderBufferDirect(_,null,O,V,b,null),b.onAfterShadow(i,b,p,_,O,V,null)}}let I=b.children;for(let O=0,G=I.length;O<G;O++)M(I[O],p,_,C,A,P)}function w(b){b.target.removeEventListener("dispose",w);for(let _ in c){let C=c[_],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function q1(i,e){function t(){let N=!1,J=new ht,le=null,ge=new ht(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!N&&(i.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Pe,tt,ce,ct){ct===!0&&(Ae*=ce,Pe*=ce,tt*=ce),J.set(Ae,Pe,tt,ce),ge.equals(J)===!1&&(i.clearColor(Ae,Pe,tt,ce),ge.copy(J))},reset:function(){N=!1,le=null,ge.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,le=null,ge=null,Ae=null;return{setReversed:function(Pe){if(J!==Pe){let tt=e.get("EXT_clip_control");Pe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),J=Pe;let ce=Ae;Ae=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(Pe){Pe?ne(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Pe){le!==Pe&&!N&&(i.depthMask(Pe),le=Pe)},setFunc:function(Pe){if(J&&(Pe=Vm[Pe]),ge!==Pe){switch(Pe){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Pe}},setLocked:function(Pe){N=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,J&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){N=!1,le=null,ge=null,Ae=null,J=!1}}}function s(){let N=!1,J=null,le=null,ge=null,Ae=null,Pe=null,tt=null,ce=null,ct=null;return{setTest:function(Ge){N||(Ge?ne(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Ge){J!==Ge&&!N&&(i.stencilMask(Ge),J=Ge)},setFunc:function(Ge,Ie,pt){(le!==Ge||ge!==Ie||Ae!==pt)&&(i.stencilFunc(Ge,Ie,pt),le=Ge,ge=Ie,Ae=pt)},setOp:function(Ge,Ie,pt){(Pe!==Ge||tt!==Ie||ce!==pt)&&(i.stencilOp(Ge,Ie,pt),Pe=Ge,tt=Ie,ce=pt)},setLocked:function(Ge){N=Ge},setClear:function(Ge){ct!==Ge&&(i.clearStencil(Ge),ct=Ge)},reset:function(){N=!1,J=null,le=null,ge=null,Ae=null,Pe=null,tt=null,ce=null,ct=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],v=null,x=!1,g=null,y=null,S=null,M=null,w=null,b=null,p=null,_=new Ve(0,0,0),C=0,A=!1,P=null,U=null,I=null,O=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Y=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=Y>=2);let Z=null,fe={},ve=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),k=new ht().fromArray(ve),ee=new ht().fromArray(Ye);function re(N,J,le,ge){let Ae=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(N,Pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<le;tt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(J+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Pe}let ue={};ue[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Ls),de(!1),qe(Qh),ne(i.CULL_FACE),ie(yr);function ne(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function xe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ot(N,J){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[N]===J?!1:(i.bindFramebuffer(N,J),f[N]=J,!0)}function De(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Xe(N,J){let le=m,ge=!1;if(N){le=d.get(J),le===void 0&&(le=[],d.set(J,le));let Ae=N.textures;if(le.length!==Ae.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,tt=Ae.length;Pe<tt;Pe++)le[Pe]=i.COLOR_ATTACHMENT0+Pe;le.length=Ae.length,ge=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ge=!0);ge&&i.drawBuffers(le)}function et(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let $={[Mr]:i.FUNC_ADD,[lm]:i.FUNC_SUBTRACT,[cm]:i.FUNC_REVERSE_SUBTRACT};$[um]=i.MIN,$[hm]=i.MAX;let oe={[fm]:i.ZERO,[dm]:i.ONE,[pm]:i.SRC_COLOR,[nf]:i.SRC_ALPHA,[ym]:i.SRC_ALPHA_SATURATE,[vm]:i.DST_COLOR,[gm]:i.DST_ALPHA,[mm]:i.ONE_MINUS_SRC_COLOR,[sf]:i.ONE_MINUS_SRC_ALPHA,[_m]:i.ONE_MINUS_DST_COLOR,[xm]:i.ONE_MINUS_DST_ALPHA,[Mm]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[wm]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(N,J,le,ge,Ae,Pe,tt,ce,ct,Ge){if(N===yr){x===!0&&(xe(i.BLEND),x=!1);return}if(x===!1&&(ne(i.BLEND),x=!0),N!==am){if(N!==g||Ge!==A){if((y!==Mr||w!==Mr)&&(i.blendEquation(i.FUNC_ADD),y=Mr,w=Mr),Ge)switch(N){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ef:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}S=null,M=null,b=null,p=null,_.set(0,0,0),C=0,g=N,A=Ge}return}Ae=Ae||J,Pe=Pe||le,tt=tt||ge,(J!==y||Ae!==w)&&(i.blendEquationSeparate($[J],$[Ae]),y=J,w=Ae),(le!==S||ge!==M||Pe!==b||tt!==p)&&(i.blendFuncSeparate(oe[le],oe[ge],oe[Pe],oe[tt]),S=le,M=ge,b=Pe,p=tt),(ce.equals(_)===!1||ct!==C)&&(i.blendColor(ce.r,ce.g,ce.b,ct),_.copy(ce),C=ct),g=N,A=!1}function pe(N,J){N.side===Ot?xe(i.CULL_FACE):ne(i.CULL_FACE);let le=N.side===_n;J&&(le=!le),de(le),N.blending===Ei&&N.transparent===!1?ie(yr):ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ge=N.stencilWrite;a.setTest(ge),ge&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function qe(N){N!==sm?(ne(i.CULL_FACE),N!==U&&(N===Qh?i.cullFace(i.BACK):N===rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),U=N}function ze(N){N!==I&&(D&&i.lineWidth(N),I=N)}function lt(N,J,le){N?(ne(i.POLYGON_OFFSET_FILL),(O!==J||G!==le)&&(O=J,G=le,o.getReversed()&&(J=-J,le=-le),i.polygonOffset(J,le))):xe(i.POLYGON_OFFSET_FILL)}function dt(N){N?ne(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=i.TEXTURE0+V-1),Z!==N&&(i.activeTexture(N),Z=N)}function B(N,J,le){le===void 0&&(Z===null?le=i.TEXTURE0+V-1:le=Z);let ge=fe[le];ge===void 0&&(ge={type:void 0,texture:void 0},fe[le]=ge),(ge.type!==N||ge.texture!==J)&&(Z!==le&&(i.activeTexture(le),Z=le),i.bindTexture(N,J||ue[N]),ge.type=N,ge.texture=J)}function rn(){let N=fe[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function _e(){try{i.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function jt(){try{i.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function je(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ae(){try{i.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function ye(N,J){h[N]!==J&&(i.pixelStorei(N,J),h[N]=J)}function be(N){k.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function j(N){ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ee.copy(N))}function Q(N,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let ge=le.get(N);ge===void 0&&(ge=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,ge,ge),le.set(N,ge))}function Me(N,J,le){let Ae=c.get(J).get(N);l[Ae]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,le),l[Ae]=le)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,fe={},f={},l={},d=new WeakMap,m=[],v=null,x=!1,g=null,y=null,S=null,M=null,w=null,b=null,p=null,_=new Ve(0,0,0),C=0,A=!1,P=null,U=null,I=null,O=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:xe,bindFramebuffer:ot,getBoundFramebuffer:De,drawBuffers:Xe,useProgram:et,setBlending:ie,setMaterial:pe,setFlipSided:de,setCullFace:qe,setLineWidth:ze,setPolygonOffset:lt,setScissorTest:dt,activeTexture:Ct,bindTexture:B,unbindTexture:rn,compressedTexImage2D:vt,compressedTexImage3D:kt,texImage2D:W,texImage3D:ae,pixelStorei:ye,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:Me,texStorage2D:R,texStorage3D:T,texSubImage2D:_e,texSubImage3D:jt,compressedTexSubImage2D:je,compressedTexSubImage3D:rt,scissor:be,viewport:j,reset:Ue}}function Y1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return x?new OffscreenCanvas(R,T):io("canvas")}function y(R,T,W){let ae=1,te=rt(R);if((te.width>W||te.height>W)&&(ae=W/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ye=Math.floor(ae*te.width),be=Math.floor(ae*te.height);f===void 0&&(f=g(ye,be));let j=T?g(ye,be):f;return j.width=ye,j.height=be,j.getContext("2d").drawImage(R,0,0,ye,be),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ye+"x"+be+")."),j}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function S(R){return R.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,T,W,ae,te,ye=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;ae&&(be=e.get("EXT_texture_norm16"),be||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&be&&(j=be.R16_EXT),W===i.SHORT&&be&&(j=be.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),T===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&be&&(j=be.RG16_EXT),W===i.SHORT&&be&&(j=be.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&be&&(j=be.RGB16_EXT),W===i.SHORT&&be&&(j=be.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let Q=ye?ca:gt.getTransfer(te);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===Lt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&be&&(j=be.RGBA16_EXT),W===i.SHORT&&be&&(j=be.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(R,T){let W;return R?T===null||T===jn||T===Sr?W=i.DEPTH24_STENCIL8:T===Un?W=i.DEPTH32F_STENCIL8:T===wo&&(W=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===Sr?W=i.DEPTH_COMPONENT24:T===Un?W=i.DEPTH_COMPONENT32F:T===wo&&(W=i.DEPTH_COMPONENT16),W}function _(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Ft?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,m.add(T),v.register(R,T,T)}function A(R){let T=n.get(R).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function P(R){I(R.target)}function U(R){O(R.target)}function I(R){R.removeEventListener("dispose",P),A(R),V(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function O(R){R.removeEventListener("dispose",U),A(R),Y(R)}function G(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):I(T))}m.clear(),h.clear()}function V(R){let T=n.get(R);if(T.__webglInit===void 0)return;let W=R.source,ae=d.get(W);if(ae){let te=ae[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&D(R),Object.keys(ae).length===0&&d.delete(W)}n.remove(R)}function D(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let W=R.source,ae=d.get(W);delete ae[T.__cacheKey],o.memory.textures--}function Y(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&I(W),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ye=0;ye<T.__webglFramebuffer[te].length;ye++)i.deleteFramebuffer(T.__webglFramebuffer[te][ye]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ae=R.textures;for(let te=0,ye=ae.length;te<ye;te++){let be=n.get(ae[te]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(ae[te])}n.remove(R)}let z=0;function Z(){z=0}function fe(){return z}function ve(R){z=R}function Ye(){let R=z;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function k(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ee(R,T){let W=n.get(R);if(R.isVideoTexture&&jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ae=R.image;if(ae===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function re(R,T){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ie(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function ue(R,T){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ie(W,R,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function ne(R,T){let W=n.get(R);if(R.version>0&&W.__version!==R.version){pe(W,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let xe={[yi]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},ot={[Dt]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[za]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},De={[Um]:i.NEVER,[Sf]:i.ALWAYS,[Fm]:i.LESS,[Ya]:i.LEQUAL,[Om]:i.EQUAL,[Mf]:i.GEQUAL,[Bm]:i.GREATER,[zm]:i.NOTEQUAL};function Xe(R,T){let W=T.magFilter,ae=T.minFilter;if(T.type===Un&&T.format!==Bi&&T.format!==qi&&e.has("OES_texture_float_linear")===!1&&((W!==Dt||ae!==Dt&&ae!==bo)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Dt,ae=ae!==Dt&&ae!==Ft&&T.mipmaps.length>0?bo:Dt),i.texParameteri(R,i.TEXTURE_WRAP_S,xe[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,xe[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,xe[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ot[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ot[ae]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dt||T.minFilter!==za&&T.minFilter!==$n||T.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function et(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",P),C(T));let ae=T.source,te=d.get(ae);te===void 0&&(te={},d.set(ae,te));let ye=k(T);if(ye!==R.__cacheKey){te[ye]===void 0&&(te[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[ye].usedTimes++;let be=te[R.__cacheKey];be!==void 0&&(te[R.__cacheKey].usedTimes--,be.usedTimes===0&&D(T)),R.__cacheKey=ye,R.__webglTexture=te[ye].texture}return W}function $(R,T,W){return Math.floor(Math.floor(R/W)/T)}function oe(R,T,W,ae){let ye=R.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,ae,T.data);else{ye.sort((Ue,N)=>Ue.start-N.start);let be=0;for(let Ue=1;Ue<ye.length;Ue++){let N=ye[be],J=ye[Ue],le=N.start+N.count,ge=$(J.start,T.width,4),Ae=$(N.start,T.width,4);J.start<=le+1&&ge===Ae&&$(J.start+J.count-1,T.width,4)===ge?N.count=Math.max(N.count,J.start+J.count-N.start):(++be,ye[be]=J)}ye.length=be+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ue=0,N=ye.length;Ue<N;Ue++){let J=ye[Ue],le=Math.floor(J.start/4),ge=Math.ceil(J.count/4),Ae=le%T.width,Pe=Math.floor(le/T.width),tt=ge,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Pe,tt,ce,W,ae,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ie(R,T,W){let ae=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=i.TEXTURE_3D);let te=et(R,T),ye=T.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+W);let be=n.get(ye);if(ye.version!==be.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=gt.getPrimaries(gt.workingColorSpace),ct=T.colorSpace===vs?null:gt.getPrimaries(T.colorSpace),Ge=T.colorSpace===vs||ce===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,s.maxTextureSize);Q=je(T,Q);let Me=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type),N=b(T.internalFormat,Me,Ue,T.normalized,T.colorSpace,T.isVideoTexture);Xe(ae,T);let J,le=T.mipmaps,ge=T.isVideoTexture!==!0,Ae=be.__version===void 0||te===!0,Pe=ye.dataReady,tt=_(T,Q);if(T.isDepthTexture)N=p(T.format===qi,T.type),Ae&&(ge?t.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,Me,Ue,null));else if(T.isDataTexture)if(le.length>0){ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,tt,N,le[0].width,le[0].height);for(let ce=0,ct=le.length;ce<ct;ce++)J=le[ce],ge?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Me,Ue,J.data):t.texImage2D(i.TEXTURE_2D,ce,N,J.width,J.height,0,Me,Ue,J.data);T.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(i.TEXTURE_2D,tt,N,Q.width,Q.height),Pe&&oe(T,Q,Me,Ue)):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,Me,Ue,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,N,le[0].width,le[0].height,Q.depth);for(let ce=0,ct=le.length;ce<ct;ce++)if(J=le[ce],T.format!==ci)if(Me!==null)if(ge){if(Pe)if(T.layerUpdates.size>0){let Ge=Nf(J.width,J.height,T.format,T.type);for(let Ie of T.layerUpdates){let pt=J.data.subarray(Ie*Ge/J.data.BYTES_PER_ELEMENT,(Ie+1)*Ge/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ie,J.width,J.height,1,Me,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Me,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,N,J.width,J.height,Q.depth,0,J.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Me,Ue,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,N,J.width,J.height,Q.depth,0,Me,Ue,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,tt,N,le[0].width,le[0].height);for(let ce=0,ct=le.length;ce<ct;ce++)J=le[ce],T.format!==ci?Me!==null?ge?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Me,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,N,J.width,J.height,0,J.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Me,Ue,J.data):t.texImage2D(i.TEXTURE_2D,ce,N,J.width,J.height,0,Me,Ue,J.data)}else if(T.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,N,Q.width,Q.height,Q.depth),Pe)if(T.layerUpdates.size>0){let ce=Nf(Q.width,Q.height,T.format,T.type);for(let ct of T.layerUpdates){let Ge=Q.data.subarray(ct*ce/Q.data.BYTES_PER_ELEMENT,(ct+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,Q.width,Q.height,1,Me,Ue,Ge)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Me,Ue,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,Me,Ue,Q.data);else if(T.isData3DTexture)ge?(Ae&&t.texStorage3D(i.TEXTURE_3D,tt,N,Q.width,Q.height,Q.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Me,Ue,Q.data)):t.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,Me,Ue,Q.data);else if(T.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(i.TEXTURE_2D,tt,N,Q.width,Q.height);else{let ce=Q.width,ct=Q.height;for(let Ge=0;Ge<tt;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,N,ce,ct,0,Me,Ue,null),ce>>=1,ct>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),h.add(T),ce.onpaint=pt=>{let on=pt.changedElements;for(let pi of h)on.includes(pi.image)&&(pi.needsUpdate=!0)},ce.requestPaint();return}let ct;try{ct=ce.getElementImageDefaultSize(Q)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;ce.requestPaint();return}let Ge=Math.ceil(ct.width),Ie=Math.ceil(ct.height);if(Ge===0||Ie===0)return;(Ae||R.__width!==Ge||R.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ge,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ge&&Ae){let ce=rt(le[0]);t.texStorage2D(i.TEXTURE_2D,tt,N,ce.width,ce.height)}for(let ce=0,ct=le.length;ce<ct;ce++)J=le[ce],ge?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Me,Ue,J):t.texImage2D(i.TEXTURE_2D,ce,N,Me,Ue,J);T.generateMipmaps=!1}else if(ge){if(Ae){let ce=rt(Q);t.texStorage2D(i.TEXTURE_2D,tt,N,ce.width,ce.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ue,Q)}else t.texImage2D(i.TEXTURE_2D,0,N,Me,Ue,Q);S(T)&&T.mipmapsAutoUpdate===!0&&M(ae),be.__version=ye.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function pe(R,T,W){if(T.image.length!==6)return;let ae=et(R,T),te=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ye=n.get(te);if(te.version!==ye.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let be=gt.getPrimaries(gt.workingColorSpace),j=T.colorSpace===vs?null:gt.getPrimaries(T.colorSpace),Q=T.colorSpace===vs||be===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Me=T.isCompressedTexture||T.image[0].isCompressedTexture,Ue=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Ie=0;Ie<6;Ie++)!Me&&!Ue?N[Ie]=y(T.image[Ie],!0,s.maxCubemapSize):N[Ie]=Ue?T.image[Ie].image:T.image[Ie],N[Ie]=je(T,N[Ie]);let J=N[0],le=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),Ae=b(T.internalFormat,le,ge,T.normalized,T.colorSpace),Pe=T.isVideoTexture!==!0,tt=ye.__version===void 0||ae===!0,ce=te.dataReady,ct=_(T,J);Xe(i.TEXTURE_CUBE_MAP,T);let Ge;if(T.isDepthTexture){if(Ae=p(T.format===qi,T.type),tt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,J.width,J.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,J.width,J.height,0,le,ge,null)}else if(Me){Pe&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ae,J.width,J.height);for(let Ie=0;Ie<6;Ie++){Ge=N[Ie].mipmaps;for(let pt=0;pt<Ge.length;pt++){let on=Ge[pt];T.format!==ci?le!==null?Pe?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt,0,0,on.width,on.height,le,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt,Ae,on.width,on.height,0,on.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt,0,0,on.width,on.height,le,ge,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt,Ae,on.width,on.height,0,le,ge,on.data)}}}else{if(Ge=T.mipmaps,Pe&&tt){Ge.length>0&&ct++;let Ie=rt(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ae,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ue){Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,N[Ie].width,N[Ie].height,le,ge,N[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,N[Ie].width,N[Ie].height,0,le,ge,N[Ie].data);for(let pt=0;pt<Ge.length;pt++){let pi=Ge[pt].image[Ie].image;Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt+1,0,0,pi.width,pi.height,le,ge,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt+1,Ae,pi.width,pi.height,0,le,ge,pi.data)}}else{Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,le,ge,N[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,le,ge,N[Ie]);for(let pt=0;pt<Ge.length;pt++){let on=Ge[pt];Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt+1,0,0,le,ge,on.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,pt+1,Ae,le,ge,on.image[Ie])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=te.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function de(R,T,W,ae,te,ye){let be=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=b(W.internalFormat,be,j,W.normalized,W.colorSpace),Me=n.get(T),Ue=n.get(W);if(Ue.__renderTarget=T,!Me.__hasExternalTextures){let N=Math.max(1,T.width>>ye),J=Math.max(1,T.height>>ye);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ye,Q,N,J,T.depth,0,be,j,null):t.texImage2D(te,ye,Q,N,J,0,be,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,Ue.__webglTexture,0,kt(T)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,Ue.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ae=T.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,ye=p(T.stencilBuffer,te),be=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(T),ye,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(T),ye,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ye,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{let ae=T.textures;for(let te=0;te<ae.length;te++){let ye=ae[te],be=r.convert(ye.format,ye.colorSpace),j=r.convert(ye.type),Q=b(ye.internalFormat,be,j,ye.normalized,ye.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(T),Q,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,T,W){let ae=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(T.depthTexture);te.__renderTarget=T;let ye=ae?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),ae?ne(T.depthTexture,0):ee(T.depthTexture,0);let be=te.__webglTexture,j=kt(T),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Me=T.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,Q,be,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Me,Q,be,0);else if(T.depthTexture.format===qi)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,Q,be,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Me,Q,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(R){let T=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=ae}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)ze(T.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],R,0):ze(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=i.createRenderbuffer(),qe(T.__webglDepthbuffer[ae],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),qe(T.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(R,T,W){let ae=n.get(R);T!==void 0&&de(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&lt(R)}function Ct(R){let T=R.texture,W=n.get(R),ae=n.get(T);R.addEventListener("dispose",U),C(R);let te=R.textures,ye=R.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=T.version,o.memory.textures++),ye){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(be)for(let j=0,Q=te.length;j<Q;j++){let Me=n.get(te[j]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_e(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let Q=te[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let Me=r.convert(Q.format,Q.colorSpace),Ue=r.convert(Q.type),N=b(Q.internalFormat,Me,Ue,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),J=kt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)de(W.__webglFramebuffer[j][Q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else de(W.__webglFramebuffer[j],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(be){for(let j=0,Q=te.length;j<Q;j++){let Me=te[j],Ue=n.get(Me),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ue.__webglTexture),Xe(N,Me),de(W.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+j,N,0),S(Me)&&M(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),Xe(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)de(W.__webglFramebuffer[Q],R,T,i.COLOR_ATTACHMENT0,j,Q);else de(W.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,j,0);S(T)?M(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&lt(R)}function B(R){let T=R.textures;for(let W=0,ae=T.length;W<ae;W++){let te=T[W];if(S(te)&&te.mipmapsAutoUpdate===!0){let ye=w(R),be=n.get(te).__webglTexture;t.bindTexture(ye,be),M(ye),t.unbindTexture()}}}let rn=[];function vt(R){if(R.samples>0){if(_e(R)===!1){let T=R.textures,W=R.width,ae=R.height,te=i.COLOR_BUFFER_BIT,ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),j=T.length>1;if(j)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Ue=n.get(T[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,te,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rn.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Ue=n.get(T[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function kt(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function jt(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function je(R,T){let W=R.colorSpace,ae=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==xn&&W!==vs&&(gt.getTransfer(W)===Lt?(ae!==ci||te!==Hn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),T}function rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=Z,this.getTextureUnits=fe,this.setTextureUnits=ve,this.setTexture2D=ee,this.setTexture2DArray=re,this.setTexture3D=ue,this.setTextureCube=ne,this.rebindTextures=dt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=G}function K1(i,e){function t(n,s=vs){let r,o=gt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===vf)return i.ALPHA;if(n===_f)return i.RGB;if(n===ci)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===ka||n===Ha||n===Ga||n===Va)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Kc||n===Zc||n===Jc||n===$c||n===Wa||n===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===Kc)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qc||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===iu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ou)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===au)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fu)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===du||n===pu||n===mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===du)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===xu||n===Xa||n===vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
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

}`,Kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:Z1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new Kf,g={},y=t.getContextAttributes(),S=null,M=null,w=[],b=[],p=new se,_=null,C=null,A=new tn;A.viewport=new ht;let P=new tn;P.viewport=new ht;let U=[A,P],I=new Ic,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ee=w[k];return ee===void 0&&(ee=new oo,w[k]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(k){let ee=w[k];return ee===void 0&&(ee=new oo,w[k]=ee),ee.getGripSpace()},this.getHand=function(k){let ee=w[k];return ee===void 0&&(ee=new oo,w[k]=ee),ee.getHandSpace()};function V(k){let ee=b.indexOf(k.inputSource);if(ee===-1)return;let re=w[ee];re!==void 0&&(re.update(k.inputSource,k.frame,c||o),re.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Y);for(let k=0;k<w.length;k++){let ee=b[k];ee!==null&&(b[k]=null,w[k].disconnect(ee))}O=null,G=null,x.reset();for(let k in g)delete g[k];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,M=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?qi:Bi,ue=y.stencil?Sr:jn);let xe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new mn(f.textureWidth,f.textureHeight,{format:ci,type:Hn,depthTexture:new bi(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new mn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(k){for(let ee=0;ee<k.removed.length;ee++){let re=k.removed[ee],ue=b.indexOf(re);ue>=0&&(b[ue]=null,w[ue].disconnect(re))}for(let ee=0;ee<k.added.length;ee++){let re=k.added[ee],ue=b.indexOf(re);if(ue===-1){for(let xe=0;xe<w.length;xe++)if(xe>=b.length){b.push(re),ue=xe;break}else if(b[xe]===null){b[xe]=re,ue=xe;break}if(ue===-1)break}let ne=w[ue];ne&&ne.connect(re)}}function z(k,ee){ee===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ee.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ee=k.near,re=k.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(re=x.depthFar)),I.near=P.near=A.near=ee,I.far=P.far=A.far=re,(O!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,G=I.far),I.layers.mask=k.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let ue=k.parent,ne=I.cameras;z(I,ue);for(let xe=0;xe<ne.length;xe++)z(ne[xe],ue);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),Z(k,I,ue)};function Z(k,ee,re){re===null?k.matrix.copy(ee.matrixWorld):(k.matrix.copy(re.matrixWorld),k.matrix.invert(),k.matrix.multiply(ee.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ee.projectionMatrix),k.projectionMatrixInverse.copy(ee.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=cr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(k){return g[k]};let fe=null;function ve(k,ee){if(u=ee.getViewerPose(c||o),m=ee,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ue=!1;re.length!==I.cameras.length&&(I.cameras.length=0,ue=!0);for(let De=0;De<re.length;De++){let Xe=re[De],et=null;if(d!==null)et=d.getViewport(Xe);else{let oe=h.getViewSubImage(f,Xe);et=oe.viewport,De===0&&(e.setRenderTargetTextures(M,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(M))}let $=U[De];$===void 0&&($=new tn,$.layers.enable(De),$.viewport=new ht,U[De]=$),$.matrix.fromArray(Xe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Xe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(et.x,et.y,et.width,et.height),De===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ue===!0&&I.cameras.push($)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let De=h.getDepthInformation(re[0]);De&&De.isValid&&De.texture&&x.init(De,s.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<re.length;De++){let Xe=re[De].camera;if(Xe){let et=g[Xe];et||(et=new xa,g[Xe]=et);let $=h.getCameraImage(Xe);et.sourceTexture=$}}}}for(let re=0;re<w.length;re++){let ue=b[re],ne=w[re];ue!==null&&ne!==void 0&&ne.update(ue,ee,c||o)}fe&&fe(k,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let Ye=new yg;Ye.setAnimationLoop(ve),this.setAnimationLoop=function(k){fe=k},this.dispose=function(){}}},$1=new $e,Pg=new st;Pg.set(-1,0,0,0,1,0,0,0,1);function j1(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Pf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),h(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&d(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,y,S):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===_n&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===_n&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,M=y.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Pg),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=S*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function h(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let y=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q1(i,e,t,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",x));let w=S.program;n.updateUBOMapping(y,w);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let S=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,p=M.length;b<p;b++){let _=M[b];if(Array.isArray(_))for(let C=0,A=_.length;C<A;C++)u(_[C],b,C,w);else u(_,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,M,w){if(f(y,S,M,w)===!0){let b=y.__offset,p=y.value;if(Array.isArray(p)){let _=0;for(let C=0;C<p.length;C++){let A=p[C],P=v(A,!0);h(A,y.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function h(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,w){let b=y.value,p=S+"_"+M;if(Array.isArray(b)){w[p]===void 0&&(w[p]=[]);let _=w[p],C=!1;for(let A=0;A<b.length;A++)d(b[A],_,A)===!0&&(C=!0);return C}return d(b,w,p)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let w=S[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let S=y.uniforms,M=0,w=16;for(let p=0,_=S.length;p<_;p++){let C=Array.isArray(S[p])?S[p]:[S[p]];for(let A=0,P=C.length;A<P;A++){let U=C[A],I=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(S[p])||Array.isArray(U.value),G=M;for(let D=0,Y=I.length;D<Y;D++){let z=I[D],Z=v(z,O),fe=M%w,ve=fe%Z.boundary,Ye=fe+ve;M+=ve,Ye!==0&&w-Ye<Z.storage&&(M+=w-Ye),D===0&&(G=M),M+=Z.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let b=M%w;return b>0&&(M+=w-b),y.__size=M,y.__cache={},this}function v(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(y){let S=y.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var eS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function tS(){return Yi===null&&(Yi=new Fs(eS,16,16,zs,Ai),Yi.name="DFG_LUT",Yi.minFilter=Ft,Yi.magFilter=Ft,Yi.wrapS=si,Yi.wrapT=si,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Ru=class{constructor(e={}){let{canvas:t=km(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,x=new Set([Gc,Hc,kc]),g=new Set([Hn,jn,wo,Sr,Oc,Bc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,p=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,I=null,O=null,G=null;this._outputColorSpace=cn;let V=0,D=0,Y=null,z=-1,Z=null,fe=new ht,ve=new ht,Ye=null,k=new Ve(0),ee=0,re=t.width,ue=t.height,ne=1,xe=null,ot=null,De=new ht(0,0,re,ue),Xe=new ht(0,0,re,ue),et=!1,$=new zi,oe=new fc,ie=!1,pe=!1,de=new $e,qe=new L,ze=new ht,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Ct(){return Y===null?ne:1}let B=n;function rn(E,F){return t.getContext(E,F)}let vt,kt,_e,jt,je,rt,R,T,W,ae,te,ye,be,j,Q,Me,Ue,N,J,le,ge,Ae,Pe;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),B===null){let F="webgl2";if(B=rn(F,E),B===null)throw rn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(E){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Qe("WebGLRenderer: "+E.message),E}function tt(){vt=new fM(B),vt.init(),ge=new K1(B,vt),kt=new tM(B,vt,e,ge),_e=new q1(B,vt),kt.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),I=B.createFramebuffer(),O=B.createFramebuffer(),G=B.createFramebuffer(),jt=new mM(B),je=new L1,rt=new Y1(B,vt,_e,je,kt,ge,jt),R=new hM(A),T=new pv(B),Ae=new Qy(B,T),W=new dM(B,T,jt,Ae),ae=new xM(B,W,T,Ae,jt),N=new gM(B,kt,rt),Q=new nM(je),te=new I1(A,R,vt,kt,Ae,Q),ye=new j1(A,je),be=new D1,j=new k1(vt),Ue=new jy(A,R,_e,ae,m,l),Me=new X1(A,ae,kt),Pe=new Q1(B,jt,kt,_e),J=new eM(B,vt,jt),le=new pM(B,vt,jt),jt.programs=te.programs,A.capabilities=kt,A.extensions=vt,A.properties=je,A.renderLists=be,A.shadowMap=Me,A.state=_e,A.info=jt}v!==Hn&&(C=new _M(v,t.width,t.height,a,s,r));let ce=new Zf(A,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E===void 0||E===ne||(ne=E,this.setSize(re,ue,!1))},this.getSize=function(E){return E.set(re,ue)},this.setSize=function(E,F,K=!0){if(ce.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,ue=F,t.width=Math.floor(E*ne),t.height=Math.floor(F*ne),K===!0&&(t.style.width=E+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(re*ne,ue*ne).floor()},this.setDrawingBufferSize=function(E,F,K){re=E,ue=F,ne=K,t.width=Math.floor(E*K),t.height=Math.floor(F*K),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===Hn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(fe)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,F,K,X){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,F,K,X),_e.viewport(fe.copy(De).multiplyScalar(Ct()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,F,K,X){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,F,K,X),_e.scissor(ve.copy(Xe).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){_e.setScissorTest(et=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,K=!0){let X=0;if(E){let q=!1;if(Y!==null){let we=Y.texture.format;q=x.has(we)}if(q){let we=Y.texture.type,Fe=g.has(we),Te=Ue.getClearColor(),Ne=Ue.getClearAlpha(),Ze=Te.r,it=Te.g,St=Te.b;Fe?(y[0]=Ze,y[1]=it,y[2]=St,y[3]=Ne,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=Ze,S[1]=it,S[2]=St,S[3]=Ne,B.clearBufferiv(B.COLOR,0,S))}else X|=B.COLOR_BUFFER_BIT}F&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),C!==null&&C.dispose(),Ue.dispose(),be.dispose(),j.dispose(),rt.dispose(),je.dispose(),R.dispose(),ae.dispose(),W.dispose(),Ae.dispose(),Pe.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",$d),ce.removeEventListener("sessionend",jd),Js.stop()};function ct(E){E.preventDefault(),ua("WebGLRenderer: Context Lost."),P=!0}function Ge(){ua("WebGLRenderer: Context Restored."),P=!1;let E=jt.autoReset,F=Me.enabled,K=Me.autoUpdate,X=Me.needsUpdate,q=Me.type;tt(),jt.autoReset=E,Me.enabled=F,Me.autoUpdate=K,Me.needsUpdate=X,Me.type=q}function Ie(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){let F=E.target;F.removeEventListener("dispose",pt),on(F)}function on(E){pi(E),je.remove(E)}function pi(E){let F=je.get(E).programs;F!==void 0&&(F.forEach(function(K){te.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,X,q,we){F===null&&(F=lt);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=D0(E,F,K,X,q);_e.setMaterial(X,Fe);let Ne=K.index,Ze=1;if(X.wireframe===!0){if(Ne=W.getWireframeAttribute(K),Ne===void 0)return;Ze=2}let it=K.drawRange,St=K.attributes.position,ke=it.start*Ze,_t=(it.start+it.count)*Ze;we!==null&&(ke=Math.max(ke,we.start*Ze),_t=Math.min(_t,(we.start+we.count)*Ze)),Ne!==null?(ke=Math.max(ke,0),_t=Math.min(_t,Ne.count)):St!=null&&(ke=Math.max(ke,0),_t=Math.min(_t,St.count));let Qt=_t-ke;if(Qt<0||Qt===1/0)return;Ae.setup(q,X,Te,K,Ne);let Vt,Ht=J;if(Ne!==null&&(Vt=T.get(Ne),Ht=le,Ht.setIndex(Vt)),q.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*Ct()),Ht.setMode(B.LINES)):Ht.setMode(B.TRIANGLES);else if(q.isLine){let Sn=X.linewidth;Sn===void 0&&(Sn=1),_e.setLineWidth(Sn*Ct()),q.isLineSegments?Ht.setMode(B.LINES):q.isLineLoop?Ht.setMode(B.LINE_LOOP):Ht.setMode(B.LINE_STRIP)}else q.isPoints?Ht.setMode(B.POINTS):q.isSprite&&Ht.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Sn=q._multiDrawStarts,Oe=q._multiDrawCounts,In=q._multiDrawCount,Pt=Ne?T.get(Ne).bytesPerElement:1,$s=je.get(X).currentProgram.getUniforms();for(let bn=0;bn<In;bn++)$s.setValue(B,"_gl_DrawID",bn),Ht.render(Sn[bn]/Pt,Oe[bn])}else if(q.isInstancedMesh)Ht.renderInstances(ke,Qt,q.count);else if(K.isInstancedBufferGeometry){let Sn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Oe=Math.min(K.instanceCount,Sn);Ht.renderInstances(ke,Qt,Oe)}else Ht.render(ke,Qt)};function Jd(E,F,K,X){U!==null&&E.isNodeMaterial&&U.setObject(X,E),ie===!0&&Q.setState(E,K,!1),E.transparent===!0&&E.side===Ot&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,Vo(E,F,X),E.side=An,E.needsUpdate=!0,Vo(E,F,X),E.side=Ot):Vo(E,F,X)}this.compile=function(E,F,K=null){K===null&&(K=E),U!==null&&U.renderStart(E,F,K),b=j.get(K),b.init(F),_.push(b),K.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),pe=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,pe),ie===!0&&Q.setGlobalState(this.clippingPlanes,F),U!==null&&Me.render(b.state.shadowsArray,K,F);let X=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let Te=we[Fe];Jd(Te,K,F,q),X.add(Te)}else Jd(we,K,F,q),X.add(we)}),b=_.pop(),U!==null&&U.renderEnd(),X},this.compileAsync=function(E,F,K=null){let X=this.compile(E,F,K);return new Promise(q=>{function we(){if(X.forEach(function(Fe){let Ne=je.get(Fe).currentProgram;(Ne===void 0||Ne.isReady())&&X.delete(Fe)}),X.size===0){q(E);return}setTimeout(we,10)}vt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let lh=null;function L0(E){lh&&lh(E)}function $d(){Js.stop()}function jd(){Js.start()}let Js=new yg;Js.setAnimationLoop(L0),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(E){lh=E,ce.setAnimationLoop(E),E===null?Js.stop():Js.start()},ce.addEventListener("sessionstart",$d),ce.addEventListener("sessionend",jd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,F);let K=ce.enabled===!0&&ce.isPresenting===!0,X=C!==null&&(Y===null||K)&&C.begin(A,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,F,Y),b=j.get(E,_.length),b.init(F),b.state.textureUnits=rt.getTextureUnits(),_.push(b),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?oe.setFromArrayCamera(F):$.setFromProjectionMatrix(de,ri,F.reversedDepth),pe=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,pe),w=be.get(E,p.length),w.init(),p.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&ch(Fe,F,-1/0,A.sortObjects)}ch(E,F,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(xe,ot),dt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,dt&&Ue.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Q.beginShadows();let q=b.state.shadowsArray;if(Me.render(q,E,F),ie===!0&&Q.endShadows(),(X&&C.hasRenderPass())===!1){let Fe=w.opaque,Te=w.transmissive;if(b.setupLights(),F.isArrayCamera){let Ne=F.cameras;if(Te.length>0)for(let Ze=0,it=Ne.length;Ze<it;Ze++){let St=Ne[Ze];ep(Fe,Te,E,St)}dt&&Ue.render(E);for(let Ze=0,it=Ne.length;Ze<it;Ze++){let St=Ne[Ze];Qd(w,E,St,St.viewport)}}else Te.length>0&&ep(Fe,Te,E,F),dt&&Ue.render(E),Qd(w,E,F)}Y!==null&&D===0&&(rt.updateMultisampleRenderTarget(Y),rt.updateRenderTargetMipmap(Y)),X&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,F),Ae.resetDefaultState(),z=-1,Z=null,_.pop(),_.length>0?(b=_[_.length-1],rt.setTextureUnits(b.state.textureUnits),ie===!0&&Q.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,U!==null&&U.renderEnd()};function ch(E,F,K,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Fe=F.isArrayCamera?oe:$;if(!E.frustumCulled||E.intersectsFrustum(Fe)){X&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);let Te=ae.update(E),Ne=E.material;Ne.visible&&w.push(E,Te,Ne,K,ze.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Fe=F.isArrayCamera?oe:$;if(!E.frustumCulled||E.intersectsFrustum(Fe)){let Te=ae.update(E),Ne=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ze.copy(Te.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(Ne)){let Ze=Te.groups;for(let it=0,St=Ze.length;it<St;it++){let ke=Ze[it],_t=Ne[ke.materialIndex];_t&&_t.visible&&w.push(E,Te,_t,K,ze.z,ke,F)}}else Ne.visible&&w.push(E,Te,Ne,K,ze.z,null,F)}}}let we=E.children;for(let Fe=0,Te=we.length;Fe<Te;Fe++)ch(we[Fe],F,K,X)}function Qd(E,F,K,X){let{opaque:q,transmissive:we,transparent:Fe}=E;b.setupLightsView(K),ie===!0&&Q.setGlobalState(A.clippingPlanes,K),X&&_e.viewport(fe.copy(X)),q.length>0&&xl(q,F,K),we.length>0&&xl(we,F,K),Fe.length>0&&xl(Fe,F,K),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ep(E,F,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let ke=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new mn(1,1,{generateMipmaps:!0,type:ke?Ai:Hn,minFilter:$n,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let we=b.state.transmissionRenderTarget[X.id],Fe=X.viewport||fe;we.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let Te=A.getRenderTarget(),Ne=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(k),ee=A.getClearAlpha(),ee<1&&A.setClearColor(16777215,.5),A.clear(),dt&&Ue.render(K);let it=A.toneMapping;A.toneMapping=Xi;let St=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),ie===!0&&Q.setGlobalState(A.clippingPlanes,X),xl(E,K,X),rt.updateMultisampleRenderTarget(we),rt.updateRenderTargetMipmap(we),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let _t=0,Qt=F.length;_t<Qt;_t++){let Vt=F[_t],{object:Ht,geometry:Sn,material:Oe,group:In}=Vt;if(Oe.side===Ot&&Ht.layers.test(X.layers)){let Pt=Oe.side;Oe.side=_n,Oe.needsUpdate=!0,tp(Ht,K,X,Sn,Oe,In),Oe.side=Pt,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(rt.updateMultisampleRenderTarget(we),rt.updateRenderTargetMipmap(we))}A.setRenderTarget(Te,Ne,Ze),A.setClearColor(k,ee),St!==void 0&&(X.viewport=St),A.toneMapping=it}function xl(E,F,K){let X=F.isScene===!0?F.overrideMaterial:null;for(let q=0,we=E.length;q<we;q++){let Fe=E[q],{object:Te,geometry:Ne,group:Ze}=Fe,it=Fe.material;it.allowOverride===!0&&X!==null&&(it=X),Te.layers.test(K.layers)&&tp(Te,F,K,Ne,it,Ze)}}function tp(E,F,K,X,q,we){U!==null&&q.isNodeMaterial&&U.setObject(E,q),E.onBeforeRender(A,F,K,X,q,we),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,F,K,X,E,we),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,A.renderBufferDirect(K,F,X,q,E,we),q.side=An,q.needsUpdate=!0,A.renderBufferDirect(K,F,X,q,E,we),q.side=Ot):A.renderBufferDirect(K,F,X,q,E,we),E.onAfterRender(A,F,K,X,q,we)}function np(E){let F=0;for(let K of E)K.texture!==null&&F++;return F}function Vo(E,F,K){F.isScene!==!0&&(F=lt);let X=je.get(E),q=b.state.lights,we=b.state.shadowsArray,Fe=q.state.version,Te=te.getParameters(E,q.state,we,F,K,b.state.lightProbeGridArray),Ne=te.getProgramCacheKey(Te),Ze=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=R.get(E.envMap||X.environment,it),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ze===void 0&&(E.addEventListener("dispose",pt),Ze=new Map,X.programs=Ze,X.programVariants=new Map);let St=Ze.get(Ne);if(St!==void 0){if(X.currentProgram===St&&X.lightsStateVersion===Fe)return sp(E,Te),St}else Te.uniforms=te.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,K,Te),E.onBeforeCompile(Te,A),St=te.acquireProgram(Te,Ne),Ze.set(Ne,St),X.uniforms=Te.uniforms;let ke=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=Q.uniform),sp(E,Te),X.needsLights=F0(E),X.lightsStateVersion=Fe,X.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.sunLights.value=q.state.sun,ke.sunLightShadows.value=q.state.sunShadow,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.sunShadowMatrix.value=q.state.sunShadowMatrix,ke.sunShadowCascade.value=q.state.sunShadowCascade,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=np(b.state.lightProbeGridArray),X.currentProgram=St,X.uniformsList=null,St}function N0(E,F,K,X,q){let we=je.get(E),Fe=we.currentProgram.id+","+X+","+q,Te=we.programVariants.get(Fe);return Te===void 0?(Te=Vo(E,F,K),we.programVariants.set(Fe,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=X,we.toneMapping=q),Te}function ip(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Eo.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function sp(E,F){let K=je.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function D0(E,F,K,X,q){F.isScene!==!0&&(F=lt),rt.resetTextureUnits();let we=F.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Te=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:gt.workingColorSpace,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ze=R.get(X.envMap||Fe,Ne),it=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,St=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!K.morphAttributes.position,_t=!!K.morphAttributes.normal,Qt=!!K.morphAttributes.color,Vt=Xi;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Vt=A.toneMapping);let Ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Sn=Ht!==void 0?Ht.length:0,Oe=je.get(X),In=b.state.lights;if(ie===!0&&(pe===!0||E!==Z)){let Xt=E===Z&&X.id===z;Q.setState(X,E,Xt)}let Pt=!1,$s=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==In.state.version||q.isBatchedMesh&&Oe.batching===!1||!q.isBatchedMesh&&Oe.batching===!0||q.isBatchedMesh&&Oe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Oe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Oe.instancing===!1||!q.isInstancedMesh&&Oe.instancing===!0||q.isSkinnedMesh&&Oe.skinning===!1||!q.isSkinnedMesh&&Oe.skinning===!0||q.isInstancedMesh&&Oe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Oe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Oe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Oe.instancingMorph===!1&&q.morphTexture!==null||Oe.envMap!==Ze||X.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Q.numPlanes||Oe.numIntersection!==Q.numIntersection)||Oe.vertexAlphas!==it||Oe.vertexTangents!==St||Oe.morphTargets!==ke||Oe.morphNormals!==_t||Oe.morphColors!==Qt||Oe.morphTargetsCount!==Sn||Oe.numLightProbeGrids!==np(b.state.lightProbeGridArray)?Pt=!0:(Oe.outputColorSpace!==Te||Oe.toneMapping!==Vt)&&($s=!0):(Pt=!0,Oe.__version=X.version);let bn=Oe.currentProgram;(Pt===!0||$s===!0)&&(bn=$s===!0?N0(X,F,q,Te,Vt):Vo(X,F,q),U&&X.isNodeMaterial&&U.onUpdateProgram(X,bn,Oe));let vl=!1,Es=!1,js=!1,At=bn.getUniforms(),pn=Oe.uniforms;if(_e.useProgram(bn.program)&&(vl=!0,Es=!0,js=!0),X.id!==z&&(z=X.id,Es=!0),vl||Z!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),At.setValue(B,"projectionMatrix",E.projectionMatrix),At.setValue(B,"viewMatrix",E.matrixWorldInverse);let ln=At.map.cameraPosition;ln!==void 0&&ln.setValue(B,qe.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&At.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&At.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,Es=!0,js=!0)}if(Oe.needsLights&&(In.state.sunShadowMap.length>0&&At.setValue(B,"sunShadowMap",In.state.sunShadowMap,rt),In.state.directionalShadowMap.length>0&&At.setValue(B,"directionalShadowMap",In.state.directionalShadowMap,rt),In.state.spotShadowMap.length>0&&At.setValue(B,"spotShadowMap",In.state.spotShadowMap,rt),In.state.pointShadowMap.length>0&&At.setValue(B,"pointShadowMap",In.state.pointShadowMap,rt)),q.isSkinnedMesh){At.setOptional(B,q,"bindMatrix"),At.setOptional(B,q,"bindMatrixInverse");let Xt=q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),At.setValue(B,"boneTexture",Xt.boneTexture,rt))}q.isBatchedMesh&&(At.setOptional(B,q,"batchingTexture"),At.setValue(B,"batchingTexture",q._matricesTexture,rt),At.setOptional(B,q,"batchingIdTexture"),At.setValue(B,"batchingIdTexture",q._indirectTexture,rt),At.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&At.setValue(B,"batchingColorTexture",q._colorsTexture,rt));let mi=K.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&N.update(q,K,bn),(Es||Oe.receiveShadow!==q.receiveShadow)&&(Oe.receiveShadow=q.receiveShadow,At.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(pn.envMapIntensity.value=F.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=tS()),Es){if(At.setValue(B,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&U0(pn,js),we&&X.fog===!0&&ye.refreshFogUniforms(pn,we),ye.refreshMaterialUniforms(pn,X,ne,ue,b.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Xt=M,ln=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Xt.textures[ln]=Di.texture,Xt.min[ln]=Di.boundingBox.min,Xt.max[ln]=Di.boundingBox.max,Xt.resolution[ln]=Di.resolution,Xt.intensity[ln]=Di.intensity,ln++);for(let Di in Xt)Xt[Di].length=ln;pn.probesSH.value=Xt.textures,pn.probesMin.value=Xt.min,pn.probesMax.value=Xt.max,pn.probesResolution.value=Xt.resolution,pn.probesIntensity.value=Xt.intensity}Eo.upload(B,ip(Oe),pn,rt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Eo.upload(B,ip(Oe),pn,rt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&At.setValue(B,"center",q.center),At.setValue(B,"modelViewMatrix",q.modelViewMatrix),At.setValue(B,"normalMatrix",q.normalMatrix),At.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Xt=X.uniformsGroups;for(let ln=0,Di=Xt.length;ln<Di;ln++){let op=Xt[ln];Pe.update(op,bn),Pe.bind(op,bn)}}return bn}function U0(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function F0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,F,K){let X=je.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),je.get(E.texture).__webglTexture=F,je.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let K=je.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){Y=E,V=F,D=K;let X=null,q=!1,we=!1;if(E){let Te=je.get(E);if(Te.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),fe.copy(E.viewport),ve.copy(E.scissor),Ye=E.scissorTest,_e.viewport(fe),_e.scissor(ve),_e.setScissorTest(Ye),z=-1;return}else if(Te.__webglFramebuffer===void 0)rt.setupRenderTarget(E);else if(Te.__hasExternalTextures)rt.rebindTextures(E,je.get(E.texture).__webglTexture,je.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(Te.__boundDepthTexture!==it){if(it!==null&&je.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(we=!0);let Ze=je.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?X=Ze[F][K]:X=Ze[F],q=!0):E.samples>0&&rt.useMultisampledRTT(E)===!1?X=je.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?X=Ze[K]:X=Ze,fe.copy(E.viewport),ve.copy(E.scissor),Ye=E.scissorTest}else fe.copy(De).multiplyScalar(ne).round(),ve.copy(Xe).multiplyScalar(ne).round(),Ye=et;if(K!==0&&(X=I),_e.bindFramebuffer(B.FRAMEBUFFER,X)&&_e.drawBuffers(E,X),_e.viewport(fe),_e.scissor(ve),_e.setScissorTest(Ye),q){let Te=je.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,K)}else if(we){let Te=F;for(let Ne=0;Ne<E.textures.length;Ne++){let Ze=je.get(E.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,Ze.__webglTexture,K,Te)}}else if(E!==null&&K!==0){let Te=je.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,K)}z=-1};function rp(E){let F=je.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=kt.textureFormatReadable(E.format),F.__typeReadable=kt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,K,X,q,we,Fe,Te=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ze=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);try{let it=E.textures[Te],St=it.format,ke=it.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let _t=rp(it);if(_t.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&K>=0&&K<=E.height-q&&B.readPixels(F,K,X,q,ge.convert(St),ge.convert(ke),we)}finally{_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,X,q,we,Fe,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(F>=0&&F<=E.width-X&&K>=0&&K<=E.height-q){let Ze=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);let it=E.textures[Te],St=it.format,ke=it.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let _t=rp(it);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(F,K,X,q,ge.convert(St),ge.convert(ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ze);let Vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Gm(B,Vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Qt),B.deleteSync(Vt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,K=0){let X=Math.pow(2,-K),q=Math.floor(E.image.width*X),we=Math.floor(E.image.height*X),Fe=F!==null?F.x:0,Te=F!==null?F.y:0;rt.setTexture2D(E,0),_e.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Fe,Te,q,we),_e.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,X=null,q=0,we=0){let Fe,Te,Ne,Ze,it,St,ke,_t,Qt,Vt=E.isCompressedTexture?E.mipmaps[we]:E.image;if(K!==null)Fe=K.max.x-K.min.x,Te=K.max.y-K.min.y,Ne=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,it=K.min.y,St=K.isBox3?K.min.z:0;else{let At=Math.pow(2,-q);Fe=Math.floor(E.width*At),Te=Math.floor(E.height*At),E.isDataArrayTexture?Ne=Vt.depth:E.isData3DTexture?Ne=Math.floor(Vt.depth*At):Ne=1,Ze=0,it=0,St=0}X!==null?(ke=X.x,_t=X.y,Qt=X.z):(ke=0,_t=0,Qt=0);let Ht=ge.convert(F.format),Sn=ge.convert(F.type),Oe;F.isData3DTexture?(rt.setTexture3D(F,0),Oe=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(rt.setTexture2DArray(F,0),Oe=B.TEXTURE_2D_ARRAY):(rt.setTexture2D(F,0),Oe=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let In=_e.getParameter(B.UNPACK_ROW_LENGTH),Pt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),$s=_e.getParameter(B.UNPACK_SKIP_PIXELS),bn=_e.getParameter(B.UNPACK_SKIP_ROWS),vl=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,Vt.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Ze),_e.pixelStorei(B.UNPACK_SKIP_ROWS,it),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,St);let Es=E.isDataArrayTexture||E.isData3DTexture,js=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let At=je.get(E),pn=je.get(F),mi=je.get(At.__renderTarget),Xt=je.get(pn.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,mi.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ln=0;ln<Ne;ln++)Es&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(E).__webglTexture,q,St+ln),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(F).__webglTexture,we,Qt+ln)),B.blitFramebuffer(Ze,it,Ze+Fe,it+Te,ke,_t,ke+Fe,_t+Te,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||je.has(E)){let At=je.get(E),pn=je.get(F);_e.bindFramebuffer(B.READ_FRAMEBUFFER,O),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let mi=0;mi<Ne;mi++)Es?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.__webglTexture,q,St+mi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,q),js?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pn.__webglTexture,we,Qt+mi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pn.__webglTexture,we),q!==0?B.blitFramebuffer(Ze,it,Ze+Fe,it+Te,ke,_t,ke+Fe,_t+Te,B.COLOR_BUFFER_BIT,B.NEAREST):js?B.copyTexSubImage3D(Oe,we,ke,_t,Qt+mi,Ze,it,Fe,Te):B.copyTexSubImage2D(Oe,we,ke,_t,Ze,it,Fe,Te);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else js?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Oe,we,ke,_t,Qt,Fe,Te,Ne,Ht,Sn,Vt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,we,ke,_t,Qt,Vt.width,Vt.height,Ne,Ht,Vt.data):B.texSubImage3D(Oe,we,ke,_t,Qt,Fe,Te,Ne,Ht,Sn,Vt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,ke,_t,Fe,Te,Ht,Sn,Vt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,ke,_t,Vt.width,Vt.height,Ht,Vt.data):B.texSubImage2D(B.TEXTURE_2D,we,ke,_t,Fe,Te,Ht,Sn,Vt);_e.pixelStorei(B.UNPACK_ROW_LENGTH,In),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,$s),_e.pixelStorei(B.UNPACK_SKIP_ROWS,bn),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,vl),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),_e.unbindTexture()},this.initRenderTarget=function(E){je.get(E).__webglFramebuffer===void 0&&rt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?rt.setTextureCube(E,0):E.isData3DTexture?rt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?rt.setTexture2DArray(E,0):rt.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){V=0,D=0,Y=null,_e.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Qn=(i,e,t)=>new L(i,e,t),Ig=7.5,Re={uTime:{value:0},uCam:{value:Qn(0,0,0)},uLH:{value:new ht(0,-99,0,0)},uLL:{value:new ht(0,-99,0,0)},uRH:{value:0},uRL:{value:0},uSunD:{value:Qn(.72,.5,.48).normalize()},uSun:{value:Qn(0,0,0)},uSky:{value:Qn(0,0,0)},uGnd:{value:Qn(0,0,0)},uZen:{value:Qn(0,0,0)},uHor:{value:Qn(0,0,0)},uGlow:{value:Qn(0,0,0)},uFogD:{value:.008},uDay:{value:0},uExp:{value:1},uWarm:{value:new Float32Array(7)},uBurn:{value:0},uTex:{value:null},uLM:{value:null},uHM:{value:null},uX0:{value:-179.25},uGust:{value:0},uNr:{value:null},uSM:{value:null},uSMm:{value:new $e},uShK:{value:0},uCA:{value:[0,1].map(()=>new ht(0,-99,0,0))},uCB:{value:[0,1].map(()=>new ht(0,-98,0,0))},uRef:{value:null},uRefM:{value:new $e},uRefK:{value:0},uMir:{value:0}},Ci=`precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform sampler2DShadow uSM; uniform mat4 uSMm; uniform float uShK,uMir; uniform vec4 uCA[2],uCB[2];
uniform float uTime,uRH,uRL,uFogD,uDay,uExp,uGust; uniform vec3 uCam,uSunD,uSun,uSky,uGnd,uZen,uHor,uGlow; uniform vec4 uLH,uLL; uniform float uWarm[7];
`,Lg=`float hash(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }`,Gn=`
const vec3 CH=vec3(1.0,.56,.20), CL=vec3(.30,.78,1.0);
float hash(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 lan(vec4 L,vec3 c,vec3 N,vec3 P){ vec3 v=L.xyz-P; float d=length(v); float a=clamp(1.-d/15.,0.,1.); return c*(L.w*a*a*(clamp(dot(N,v)/max(d,.01),0.,1.)*.88+.12)*1.75/(.80+.105*d*d)); }
vec3 lit(vec3 N,vec3 P,float ao,float sun,float warm){ return mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*sun+vec3(1.25,.62,.22)*warm+(lan(uLH,CH,N,P)+lan(uLL,CL,N,P))*(.35+.65*ao); }
// ظل ناعم من القمر/الشمس (خريطة ظل حوالين اللاعب)
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float shad(vec3 P,vec3 N){ if(uShK<.01||uMir>.5) return 1.; vec3 q=(uSMm*vec4(P+N*.05,1.)).xyz; vec2 e=abs(q.xy-.5)*2.; float f=smoothstep(1.,.8,max(e.x,e.y)); if(f<=0.||q.z>=1.) return 1.;
 float a=ign(gl_FragCoord.xy)*6.283,s=0.; vec2 r=vec2(cos(a),sin(a))*.0016; q.z-=.0012; s+=texture(uSM,vec3(q.xy+r,q.z)); s+=texture(uSM,vec3(q.xy-r,q.z)); r=vec2(-r.y,r.x)*.55; s+=texture(uSM,vec3(q.xy+r,q.z)); s+=texture(uSM,vec3(q.xy-r,q.z)); return mix(1.,s*.25,f*uShK); }
// ظل القنديل: كل شخص كبسولة بتحجب الضو، وكل ما بعد الظل بينعم
float cap(vec3 P,vec3 L,vec3 A,vec3 B){ vec3 d1=L-P,d2=B-A,r=P-A; float a=dot(d1,d1),e=dot(d2,d2),f=dot(d2,r),c=dot(d1,r),b=dot(d1,d2),s=clamp((b*f-c*e)/max(a*e-b*b,1e-4),0.,1.),t=clamp((b*s+f)/e,0.,1.); s=clamp((b*t-c)/a,0.,1.); float w=.05+.09*s*sqrt(a); return smoothstep(-w,w,distance(r+d1*s,d2*t)-.15); }
vec2 lsh(vec3 P){
#ifdef LO
 return vec2(1.);
#else
 vec2 k=vec2(1.); if(uMir>.5) return k; vec3 v=uLH.xyz-P,w=uLL.xyz-P; if(dot(v,v)<130.) k.x=cap(P,uLH.xyz,uCA[0].xyz,uCB[0].xyz)*cap(P,uLH.xyz,uCA[1].xyz,uCB[1].xyz); if(dot(w,w)<130.) k.y=cap(P,uLL.xyz,uCA[0].xyz,uCB[0].xyz)*cap(P,uLL.xyz,uCA[1].xyz,uCB[1].xyz); return k*.82+.18;
#endif
}
// لمعة حسب خشونة السطح
float spc(vec3 N,vec3 V,vec3 L,float ro){ vec3 H=normalize(V+L); float a=ro*ro,n=min(2./(a*a+1e-4),900.); float f=.04+.96*pow(1.-max(dot(V,H),0.),5.); return pow(max(dot(N,H),0.),n)*(n+8.)*.04*f*step(0.,dot(N,L)); }
vec3 lans(vec4 L,vec3 c,vec3 N,vec3 V,vec3 P,float ro){ vec3 v=L.xyz-P; float d=length(v),a=clamp(1.-d/15.,0.,1.); return c*(L.w*a*a*3./(.75+.13*d*d)*min(spc(N,V,v/max(d,.01),ro),3.)); }
vec3 surf(vec3 alb,vec3 Ng,vec3 N,vec3 P,float ao,float sun,float warm,float ro){ vec3 V=normalize(uCam-P); vec2 k=lsh(P); float sh=shad(P,Ng),nl=clamp(dot(N,uSunD)+.04,0.,1.)/max(dot(Ng,uSunD)+.04,.22); sun*=min(nl,2.2)*sh; vec3 l=lan(uLH,CH,N,P)*k.x+lan(uLL,CL,N,P)*k.y; l/=1.+.34*max(l.r,max(l.g,l.b));
 vec3 c=alb*(mix(uGnd,uSky,N.y*.5+.5)*ao+uSun*sun+vec3(1.25,.62,.22)*warm*(.55+.45*clamp(dot(N,Ng)*2.-.9,0.,1.2))+l*(.35+.65*ao));
 vec3 S=uSun*min(spc(N,V,uSunD,ro),4.)*sun+(lans(uLH,CH,N,V,P,ro)*k.x+lans(uLL,CL,N,V,P,ro)*k.y); float fr=pow(1.-max(dot(N,V),0.),5.)*(1.-ro)*(1.-ro); return c+(S+fr*mix(uHor,uSky,.5)*1.4)*ao; }
// ضو القنديل وهو بيضوّي الغبار بالهوا
float insc(vec4 L,vec3 rd,float d){ vec3 q=uCam-L.xyz; float b=dot(rd,q),s=inversesqrt(max(dot(q,q)-b*b,0.)+.05); return L.w*s*(atan((d+b)*s)-atan(b*s)); }
float caus(vec2 p){ float v=abs(vn(vec3(p*1.25,uTime*.55))-.5)+abs(vn(vec3(p*1.9+7.,-uTime*.6))-.5); return pow(1.-min(v*2.1,1.),4.); }
vec3 skyc(vec3 d){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2)); float s=max(dot(normalize(vec3(d.x,d.y*.6,d.z)),normalize(vec3(uSunD.x,.06,uSunD.z))),0.); return c+uGlow*(pow(s,6.)*.45+pow(s,40.)*.6)*(1.-y); }
vec3 fog(vec3 c,vec3 P){ vec3 v=P-uCam; float d=length(v); vec3 rd=v/max(d,.01); float y0=max(uCam.y,0.),y1=max(P.y,0.),dy=y1-y0; float h=abs(dy)<.5?exp(-.5*(y0+y1)*.055):(exp(-y0*.055)-exp(-y1*.055))/(.055*dy); // كثافة الضباب متكاملة على طول النظر
 float f=1.-exp(-pow(d*uFogD,1.3)*(.22+1.05*h)); c=mix(c,skyc(vec3(rd.x,max(rd.y,0.)*.4,rd.z)),f);
#ifndef LO
 if(uMir<.5) c+=(CH*insc(uLH,rd,d)+CL*insc(uLL,rd,d))*.011*(1.-uDay*.8);
#endif
 return c; }
vec3 tone(vec3 c){ c*=uExp; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); return mix(c,c*c*(3.-2.*c),.28); }`,nS=`attribute vec2 auv; attribute vec4 col; attribute vec4 mis; attribute float lay;
varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec3 vM; varying float vE; flat varying float vL;
void main(){ vec3 p=position/128.; vec3 n=normal; float w=mis.w<127.5?mis.w/100.:0.;
#ifdef MODEL
 p=(modelMatrix*vec4(p,1.)).xyz; n=mat3(modelMatrix)*n;
#endif
#ifdef USE_INSTANCING
 mat4 m=instanceMatrix; p=(m*vec4(p,1.)).xyz; n=mat3(m)*n;
#endif
 p+=w*(.05+.10*uGust)*vec3(sin(uTime*1.7+p.x*.9+p.z*.5),sin(uTime*2.3+p.x*1.7)*.5,cos(uTime*1.4+p.z*1.1));
 vP=p; vN=n; vU=auv/1024.; vC=vec4(col.rgb/100.,col.a/255.); int r=int(mis.z+.5); float W=mis.y/255.; vM=vec3(mis.x/255.,W*W*1.6*uWarm[r],uWarm[r]); vE=mis.w>127.5?(mis.w-128.)/127.:0.; vL=lay;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,iS="float rough(float l,float h){ float r=l<.5?.80:l<1.5?.86:l<2.5?.74:l<3.5?.50:l<4.5?.95:l<5.5?.92:l<6.5?.60:l<7.5?.92:l<10.5?.62:l<11.5?.95:.26; return clamp(r+(.5-h)*.22,.16,1.); }",sS=iS+`uniform sampler2DArray uTex,uNr; uniform float uBurn; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec3 vM; varying float vE; flat varying float vL;
void main(){
#if CLS>0
 float n=vn(vP*2.3)*.65+vn(vP*6.1)*.35; vec3 edge=vec3(0.); float hint=0.;
 #if CLS==1
  float k=uRH-distance(vP,uLH.xyz)-n*1.5; edge=vec3(1.6,.75,.2)*smoothstep(1.1,0.,k);
 #elif CLS==2
  float k=uRL-distance(vP,uLL.xyz)-n*1.5; edge=vec3(.3,1.1,1.6)*smoothstep(1.3,0.,k);
 #else
  float k=n-uBurn*1.1; edge=vec3(.4,1.3,1.8)*smoothstep(.12,0.,k)*step(.01,uBurn);
 #endif
 if(k<0.){
 #if CLS<3
  vec3 c=floor(vP*7.); float h=hash(c+floor(uTime*.7+hash(c.zxy)*9.)); vec3 q=fract(vP*7.)-.5; float dd=distance(vP,uCam); if(h<.965||dot(q,q)>.05||dd>46.) discard;
  gl_FragColor=vec4(CLS==1?vec3(1.,.68,.3):vec3(.5,.85,1.),1.); return;
 #else
  discard;
 #endif
 }
#endif
 vec4 t=texture(uTex,vec3(vU,vL)); 
#ifdef LEAF
#ifdef A2C
 float cov=clamp((t.a-.42)/max(fwidth(t.a),.001)+.5,0.,1.); if(cov<.05) discard;
#else
 if(t.a<.42) discard;
#endif
 float nr_=distance(vP,uCam); if(nr_<4.2&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(1.4,4.2,nr_)) discard;
#endif
 vec3 alb=t.rgb*t.rgb*vC.rgb; vec3 N=normalize(vN);
#if CLS!=0
 if(!gl_FrontFacing) N=-N;
#endif
 float sun=vM.x;
#ifdef LEAF
 // الورق بينوّر من ورا
 vec3 V=normalize(uCam-vP); alb*=1.35; float sh=shad(vP,N); float tr=pow(max(0.,dot(V,-uSunD)),3.); vec3 c=alb*(mix(uGnd,uSky,N.y*.35+.65)*vC.a+uSun*(sun*sh*.9+tr*.9*vM.x*sh)*vec3(1.05,1.1,.7)+vec3(1.25,.62,.22)*vM.y+lan(uLH,CH,N,vP)*.65+lan(uLL,CL,N,vP)*.65+(lan(uLH,CH,-N,vP)+lan(uLL,CL,-N,vP))*vec3(.35,.45,.12));
#else
 vec3 nt=texture(uNr,vec3(vU,vL)).rgb; vec3 Nd=N;
 if(uMir<.5){ vec3 d1=dFdx(vP),d2=dFdy(vP); vec2 u1=dFdx(vU),u2=dFdy(vU); vec3 p2=cross(d2,N),p1=cross(N,d1),T=p2*u1.x+p1*u2.x,B=p2*u1.y+p1*u2.y; float im=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); vec2 n2=(nt.xy*2.-1.)*1.25; Nd=normalize(N+(T*n2.x+B*n2.y)*im); }
 float ro=rough(vL,nt.z),up=clamp(N.y,0.,1.),stn=step(vL,3.5);
 // عتق: بقع كبيرة، سيلان مي عالحيطان، وطحلب بالزوايا الرطبة
 float mc=texture(uNr,vec3(vP.xz*.031+vP.y*.017,2.)).z; alb*=mix(1.,.70+.58*mc,stn);
#ifndef LO
 float sk=texture(uNr,vec3((vP.x+vP.z)*.21,vP.y*.022,1.)).z; alb*=mix(vec3(1.),mix(vec3(.62,.57,.50),vec3(1.05),smoothstep(.25,.6,sk)),stn*(1.-up)*.75);
#endif
 float ms=stn*smoothstep(.62,.18,vC.a+mc*.30-.12+nt.z*.12); alb=mix(alb,alb*vec3(.55,.62,.36),ms*.8);
 float ao=pow(vC.a,1.25)*(.62+.38*smoothstep(.0,.55,nt.z));
 if(vP.y<1.1&&vL<3.5){ float wt=smoothstep(1.1,.35,vP.y+mc*.3); alb*=1.-.45*wt; ro=mix(ro,.22,wt); }
 vec3 c=surf(alb,N,Nd,vP,ao,sun,vM.y,ro);
 if(vL<3.5&&vP.y<2.6&&vP.y>-.5&&abs(N.y)<.6&&uMir<.5) c+=.42*alb*caus(vec2(vP.x+vP.z,vP.y*2.2+vP.x*.2)*1.7)*(uSun*.9+uSky*.5+lan(uLH,CH,N,vP)*.5+lan(uLL,CL,N,vP)*.5)*smoothstep(2.6,.3,vP.y);
#endif
 if(vE>0.){ float on=clamp(vM.z,0.,1.)*(1.-uDay*.75); c=mix(alb*.10+alb*(uSky*.6+uSun*vM.x*.5),vC.rgb*vec3(1.5,1.05,.6)*(.75+.35*vn(vec3(vU*3.,uTime*.4))),vE*max(on,step(.99,vE)*(1.-uDay*.8))); }
#if CLS>0
 c+=edge;
 #if CLS==1
 c=mix(c,c*vec3(1.25,1.0,.72)+vec3(.05,.025,.0),.7);
 #elif CLS==2
 c=c*vec3(.7,1.1,1.3)+vec3(.02,.10,.15)*(1.+sin(uTime*2.+vP.x*2.+vP.y*3.)*.4);
 #endif
#endif
 
#ifdef A2C
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }
#else
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }
#endif
`,Lu=[];function _s(i=0,e=!1,t={},n=!1){let s=new wt({uniforms:{...Re,...t},vertexShader:Ci+nS,fragmentShader:Ci+Gn+sS,defines:{CLS:i,...e?{LEAF:1}:{},...n?{MODEL:1}:{}},side:e||i?Ot:An});return s.leaf=e,Lu.push(s),s}var rS=`uniform sampler2DArray uTex,uNr; uniform sampler2D uLM,uHM; varying vec3 vP,vN;
void main(){ vec3 N=normalize(vN); vec2 q=(vP.xz-UX0)/EXT; vec4 lm=texture2D(uLM,q); vec4 hm=texture2D(uHM,q);
 float s=1.-N.y; float hu=vn(vec3(vP.xz*.11,1.)); float hu2=vn(vec3(vP.xz*.9,4.))*.75+texture(uNr,vec3(vP.xz*.083,2.)).z*.25;
 vec3 gr=texture(uTex,vec3(vP.xz*.32,5.)).rgb, di=texture(uTex,vec3(vP.xz*.27,4.)).rgb; gr*=gr; di*=di;
 gr*=mix(vec3(1.22,1.02,.70),vec3(.86,.96,.78),hu); vec3 ng=texture(uNr,vec3(vP.xz*.32,5.)).rgb,nd=texture(uNr,vec3(vP.xz*.27,4.)).rgb,np=texture(uNr,vec3(vP.xz*.36,3.)).rgb;
 float dry=smoothstep(.40,.72,hu*.6+hu2*.42+(nd.z-ng.z)*.16); vec3 a=mix(gr*1.1,di,dry*.8); vec3 nn=mix(ng,nd,dry*.8); float ro=.94;
 vec3 pa=texture(uTex,vec3(vP.xz*.36,3.)).rgb; pa*=pa; float pm=smoothstep(.32,.62,hm.r+(hu2-.5)*.35),pk=pm*smoothstep(.30,.50,hu2*.40+hm.r*.38+(np.z-.6)*.28); a=mix(a,di*1.05,pm*.9); nn=mix(nn,nd,pm); a=mix(a,pa,pk); nn=mix(nn,np,pk); ro=mix(ro,.52+(.5-np.z)*.2,pk);
 vec3 sa=vec3(.52,.43,.30)*(.8+.35*hu2); float be=smoothstep(.55,1.5,vP.y+hu2*.6); a=mix(sa,a,be); nn=mix(vec3(.5,.5,.6),nn,be);
 vec3 Ng=normalize(cross(dFdx(vP),dFdy(vP))); float st=smoothstep(.16,.34,max(s,.8*(1.-abs(Ng.y)))+(hu2-.5)*.08); vec2 w=abs(Ng.x)>abs(Ng.z)?vP.zy:vP.xy; vec3 rk=texture(uTex,vec3(w*.3,2.)).rgb; vec3 ms=texture(uTex,vec3(w*.42,0.)).rgb; float tk=smoothstep(.3,.7,hm.g); rk=mix(rk,ms,tk); a=mix(a,rk*rk*1.05,st); vec3 n0=mix(texture(uNr,vec3(w*.3,2.)).rgb,texture(uNr,vec3(w*.42,0.)).rgb,tk); ro=mix(ro,.78,st);
 vec3 Nd=N; vec2 g1=(nn.xy*2.-1.)*(1.-st),g2=(n0.xy*2.-1.)*st*1.3; if(uMir<.5) Nd=normalize(N+vec3(g1.x,0.,g1.y)+(abs(Ng.x)>abs(Ng.z)?vec3(0.,g2.y,g2.x):vec3(g2.x,g2.y,0.))); float hh=mix(nn.z,n0.z,st);
 a*=.72+.56*texture(uNr,vec3(vP.xz*.019,1.)).z; float wt=smoothstep(1.25,.35,vP.y+hu2*.35); a*=1.-.42*wt; ro=mix(ro,.24,wt);
 if(vP.y<.35) a*=mix(.45,1.,smoothstep(-.4,.35,vP.y));
 float W=lm.b*lm.b*1.6*uWarm[int(hm.b*10.+.5)];
 vec3 c=surf(a,N,Nd,vP,pow(lm.r,1.2)*(.6+.4*smoothstep(0.,.5,hh)),lm.g,W,ro); gl_FragColor=vec4(tone(fog(c,vP)),1.); }`,oS=`uniform sampler2D uHM,uRef; uniform sampler2DArray uTex; uniform mat4 uRefM; uniform float uRefK; varying vec3 vP;
float wn(vec2 p){ return vn(vec3(p,uTime*.22)); }
void main(){ vec2 p=vP.xz; vec2 e=vec2(.14,0.); vec2 a=p*.55+uTime*vec2(.22,.10), b=p*1.7-uTime*vec2(.16,.30); float d=distance(vP,uCam); float at=1./(1.+d*.02);
 float h0=wn(a)*.8+wn(b)*.28, hx=wn(a+e.xy)*.8+wn(b+e.xy*2.)*.28, hz=wn(a+e.yx)*.8+wn(b+e.yx*2.)*.28; vec3 N=normalize(vec3((h0-hx)*1.5*at,1.,(h0-hz)*1.5*at));
 vec3 V=normalize(uCam-vP); float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); R.y=abs(R.y);
 vec2 q=(p-UX0)/EXT; float dep=8.; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) dep=6.-texture2D(uHM,q).a*8.; 
 vec3 deep=mix(vec3(.004,.016,.035),vec3(.01,.10,.14),uDay), sh=mix(vec3(.02,.07,.09),vec3(.10,.38,.36),uDay); vec3 c=mix(sh,deep,smoothstep(.0,3.2,dep))*(uSky*2.5+uSun*.4);
 if(dep>0.&&dep<3.4){ vec2 bp=p-V.xz/max(V.y,.25)*dep*.55+N.xz*.35*dep; vec3 bt=texture(uTex,vec3(bp*.27,4.)).rgb; bt*=bt; float cs=caus(bp*.75); vec3 bl=mix(uGnd,uSky,.8)*1.2+uSun*(.45+2.4*cs)+(lan(uLH,CH,vec3(0.,1.,0.),vP)+lan(uLL,CL,vec3(0.,1.,0.),vP))*(.35+1.3*cs); c=mix(c,bt*bl*exp(-dep*vec3(1.25,.55,.42)),smoothstep(3.4,.6,dep)*.92); } // القاع وشبكة الضو فوقه
 c+=lan(uLH,CH,N,vP)*.05+lan(uLL,CL,N,vP)*.05;
 c=mix(c,skyc(R),fr*.9); vec3 S=normalize(vec3(uSunD.x,mix(.42,.16,uDay),uSunD.z)); float g=pow(max(dot(reflect(-V,N),S),0.),240.)*3.+pow(max(dot(reflect(-V,N),S),0.),28.)*.12; c+=uSun*g*mix(2.0,.9,uDay);
 for(int i=0;i<2;i++){ vec4 L=i==0?uLH:uLL; vec3 Ld=normalize(L.xyz-vP); c+=(i==0?CH:CL)*L.w*pow(max(dot(R,Ld),0.),60.)*1.2*clamp(1.-distance(L.xyz,vP)/26.,0.,1.); }
 float f=smoothstep(.75,.0,dep+(h0-.5)*.9+sin(uTime*.8+dep*5.)*.12); c=mix(c,(uSky*1.6+uSun*.5+vec3(.02))*.9,f*.6*step(-.6,dep));
 vec3 o=tone(fog(c,vP)); if(uRefK>.01&&d<140.){ vec4 rp=uRefM*vec4(vP,1.); vec2 ru=rp.xy/rp.w+N.xz*vec2(.10,.16)*(.35+.65*clamp(1.-d*.02,0.,1.)); vec4 rf=texture2D(uRef,clamp(ru,.002,.998)); float ff=.05+.95*pow(1.-max(dot(normalize(vec3(N.x*.5,1.,N.z*.5)),V),0.),3.2); o=mix(o,rf.rgb,ff*.86*uRefK*(1.-f*.7)*smoothstep(140.,60.,d)); o+=tone(uSun*g*mix(.8,.22,uDay))*.6; }
 gl_FragColor=vec4(o,1.); }`,aS=`varying vec3 vP; void main(){ vec3 d=normalize(vP); vec3 c=skyc(d); 
 float n=1.-smoothstep(.15,.75,uDay); if(d.y>-.02&&n>0.){ vec3 q=d*120.; vec3 i=floor(q); float h=hash(i); vec3 f=fract(q)-.5; float s=step(.991,h)*smoothstep(.2+.2*fract(h*91.),.0,length(f))*(.55+.45*sin(uTime*(1.+h*3.)+h*600.)); c+=vec3(.8,.88,1.)*s*n*1.2*smoothstep(0.,.25,d.y);
  float b=abs(dot(d,normalize(vec3(.5,.35,-.75)))); float mf=vn(d*9.)*.5+vn(d*23.+3.)*.3+vn(d*61.)*.2; float mw=smoothstep(.30,.0,b)*smoothstep(.30,.85,mf); c+=vec3(.13,.15,.26)*mw*n*smoothstep(.02,.45,d.y); }
 vec3 M=normalize(vec3(uSunD.x,.42,uSunD.z)); float m=dot(d,M); float dn=1.-smoothstep(.5,.8,uDay); vec3 t=d-M; float cr=smoothstep(.99905,.99925,m)*(1.-smoothstep(.99905,.99925,dot(d,normalize(M+vec3(-.018,.014,.012))))*.93); c+=vec3(.95,.93,.82)*1.6*cr*dn+vec3(.25,.33,.55)*pow(max(m,0.),90.)*.35*dn;
 vec3 S=normalize(vec3(uSunD.x,mix(-.09,.13,uDay),uSunD.z)); float su=dot(d,S); c+=vec3(1.6,1.0,.55)*3.*smoothstep(.9990,.9994,su)*smoothstep(.6,.9,uDay)+vec3(1.,.55,.25)*pow(max(su,0.),60.)*.5*smoothstep(.45,1.,uDay);
 float cl=vn(vec3(d.xz/(d.y+.16)*1.7+uTime*.01,2.))*.6+vn(vec3(d.xz/(d.y+.16)*4.2-uTime*.012,7.))*.4; cl=smoothstep(.52,.86,cl)*smoothstep(.02,.22,d.y); vec3 cc=mix(uHor*1.2+uSun*.10,uHor*1.1+uGlow*.9+uSun*.18,max(dot(d,S),0.)); c=mix(c,cc,cl*.55);
 if(uMir<.5) c+=(CH*insc(uLH,d,60.)+CL*insc(uLL,d,60.))*.011*(1.-uDay*.8);
 gl_FragColor=vec4(tone(c),1.); }`;async function Ng(i,e){let t=async(y,S)=>{let M=await fetch(i+y+(window.__v?"?v="+window.__v:""));if(!M.ok)throw new Error(y+" "+M.status);return M[S]()},n=async y=>{let S=await t(y,"blob");if(window.createImageBitmap)try{return await createImageBitmap(S,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}return new Promise((M,w)=>{let b=new Image;b.onload=()=>M(b),b.onerror=w,b.src=URL.createObjectURL(S)})},s=0,r=y=>y.then(S=>(e&&e(++s/4),S)),[o,a,l,c,u]=await Promise.all([r(t("world.json","json")),r(t("world.bin","arrayBuffer")),r(n("tex.webp")),r(n("light.webp")),n("nrm.webp")]),h=document.createElement("canvas");h.width=512;let f=h.getContext("2d",{willReadFrequently:!0}),d=new Uint8Array(512*512*4*13);h.height=512;for(let y=0;y<13;y++)f.clearRect(0,0,512,512),f.drawImage(l,0,y*512,512,512,0,0,512,512),d.set(f.getImageData(0,0,512,512).data,y*512*512*4);let m=new Ns(d,512,512,13);m.wrapS=m.wrapT=yi,m.minFilter=$n,m.magFilter=Ft,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0,Re.uTex.value=m;let v=new Uint8Array(512*512*4*13);{let y=document.createElement("canvas");y.width=1536,y.height=512;let S=y.getContext("2d",{willReadFrequently:!0});for(let M=0;M<13;M++){S.drawImage(u,0,M*512,1536,512,0,0,1536,512);let w=S.getImageData(0,0,1536,512).data,b=M*1048576;for(let p=0;p<512;p++)for(let _=0,C=p*6144;_<512;_++,b+=4)v[b]=w[C+_*4],v[b+1]=w[C+(_+512)*4],v[b+2]=w[C+(_+1024)*4],v[b+3]=255}}let x=new Ns(v,512,512,13);x.wrapS=x.wrapT=yi,x.minFilter=$n,x.magFilter=Ft,x.generateMipmaps=!0,x.anisotropy=2,x.needsUpdate=!0,Re.uNr.value=x;let g=new sn(c);return g.flipY=!1,g.minFilter=g.magFilter=Ft,g.generateMipmaps=!1,g.needsUpdate=!0,Re.uLM.value=g,{J:o,buf:a}}var lS=[[0,92,1],[0,30,.9],[-92,6,1.25],[48,-56,1],[-64,-74,1.1],[102,6,1],[0,-108,1]],Jf=(i,e)=>{let t=0,n=1e9;return lS.forEach((s,r)=>{let o=Math.hypot(i-s[0],e-s[1])/s[2];o<n&&(n=o,t=r)}),t};function Dg(i,e,t){let{N:n,CS:s,X0:r,nv:o,ni:a}=e,l=(s*(n-1)).toFixed(3),c=`#define UX0 vec2(${r.toFixed(3)})
#define EXT ${l}
`,u=new Int16Array(t,0,o*12),h=new Uint8Array(t,0,o*24),f=new Int8Array(t,0,o*24),d=o*24,m=new Float32Array(n*n),v=new Int16Array(t.slice(d,d+n*n*2));for(let k=0;k<n*n;k++)m[k]=v[k]/256;d+=n*n*2;let x=new Uint8Array(t,d,n*n);d+=n*n;let g=new Uint8Array(t,d,n*n);d+=n*n;let y=new Uint16Array(t.slice(d,d+a*2)),S={J:e,H:m,N:n,CS:s,X0:r,msk:x,groups:{},ghosts:[],trees:{}},M=new Uint8Array(n*n*4);for(let k=0;k<n;k++)for(let ee=0;ee<n;ee++){let re=k*n+ee;M[re*4]=x[re],M[re*4+1]=g[re],M[re*4+2]=Math.round(Jf(r+ee*s,r+k*s)*25.5),M[re*4+3]=Math.max(0,Math.min(255,(m[re]+6)/8*255))}let w=new Fs(M,n,n);w.minFilter=w.magFilter=Ft,w.needsUpdate=!0,Re.uHM.value=w;let b=(k,ee,re,ue)=>{let ne=new Int16Array(ee*3),xe=new Int8Array(ee*3),ot=new Int16Array(ee*2),De=new Uint8Array(ee),Xe=new Uint8Array(ee*4),et=new Uint8Array(ee*4);for(let ie=0;ie<ee;ie++){let pe=(k+ie)*12,de=(k+ie)*24;ne[ie*3]=u[pe],ne[ie*3+1]=u[pe+1],ne[ie*3+2]=u[pe+2],xe[ie*3]=f[de+8],xe[ie*3+1]=f[de+9],xe[ie*3+2]=f[de+10],De[ie]=h[de+11],ot[ie*2]=u[pe+6],ot[ie*2+1]=u[pe+7];for(let qe=0;qe<4;qe++)Xe[ie*4+qe]=h[de+16+qe],et[ie*4+qe]=h[de+20+qe]}let $=new Mt,oe=(ie,pe,de,qe)=>$.setAttribute(ie,new Tt(pe,de,qe));return oe("position",ne,3),oe("normal",xe,3,!0),oe("auv",ot,2),oe("lay",De,1),oe("col",Xe,4),oe("mis",et,4),$.setIndex(new Tt(y.slice(re,re+ue),1)),$},p=_s(0),_=_s(0,!0),C=_s(1),A=_s(2);for(let k of e.groups){let[ee,re]=k.k.split(":"),ue=b(k.v[0],k.v[1],k.i[0],k.i[1]),ne=k.b,xe=new vn(Qn((ne[0]+ne[3])/2,(ne[1]+ne[4])/2,(ne[2]+ne[5])/2),Math.hypot(ne[3]-ne[0],ne[4]-ne[1],ne[5]-ne[2])/2+.3);if(ue.boundingSphere=xe,ue.boundingBox=null,ee==="tree"){S.trees[re]=ue,P(ue);continue}if(ee==="solid"){P(ue);let Xe=new nt(ue,[p,_]);Xe.matrixAutoUpdate=!1,i.add(Xe),(S.solids||(S.solids=[])).push(Xe);continue}let ot=ee==="past"?C:ee==="secret"?A:_s(3,!1,{uBurn:{value:0}}),De=new nt(ue,ot);De.matrixAutoUpdate=!1,i.add(De),S.groups[k.k]=De,S.ghosts.push({m:De,t:ee,name:re,c:xe.center,r:xe.radius})}function P(k){let ee=k.index.array,re=k.attributes.lay.array,ue=[],ne=[];for(let xe=0;xe<ee.length;xe+=3){let ot=re[ee[xe]];(ot>=8&&ot<=10?ne:ue).push(ee[xe],ee[xe+1],ee[xe+2])}k.setIndex(new Tt(new Uint16Array(ue.concat(ne)),1)),k.clearGroups(),ue.length&&k.addGroup(0,ue.length,0),ne.length&&k.addGroup(ue.length,ne.length,1)}let U=new wt({uniforms:Re,vertexShader:Ci+"varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:Ci+c+Gn+rS});Lu.push(U);let I=24,O=(k,ee)=>m[Math.max(0,Math.min(n-1,ee))*n+Math.max(0,Math.min(n-1,k))];for(let k=0;k<n-1;k+=I)for(let ee=0;ee<n-1;ee+=I){let re=Math.min(I,n-1-ee),ue=Math.min(I,n-1-k),ne=[],xe=[],ot=[],De=-99,Xe=99;for(let oe=0;oe<=ue;oe++)for(let ie=0;ie<=re;ie++){let pe=ee+ie,de=k+oe,qe=O(pe,de);De=Math.max(De,qe),Xe=Math.min(Xe,qe),ne.push(r+pe*s,qe,r+de*s);let ze=O(pe-1,de)-O(pe+1,de),lt=O(pe,de-1)-O(pe,de+1),dt=Math.hypot(ze,2*s,lt);xe.push(ze/dt,2*s/dt,lt/dt)}if(De<-2.2)continue;for(let oe=0;oe<ue;oe++)for(let ie=0;ie<re;ie++){let pe=oe*(re+1)+ie;Math.max(ne[pe*3+1],ne[pe*3+4],ne[(pe+re+1)*3+1],ne[(pe+re+2)*3+1])<-2.4||ot.push(pe,pe+re+1,pe+1,pe+1,pe+re+1,pe+re+2)}let et=new Mt;et.setAttribute("position",new at(ne,3)),et.setAttribute("normal",new at(xe,3)),et.setIndex(ot),et.computeBoundingSphere();let $=new nt(et,U);$.matrixAutoUpdate=!1,i.add($)}let G=new un(1400,1400,1,1).rotateX(-Math.PI/2),V=new nt(G,new wt({uniforms:Re,vertexShader:Ci+"varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:Ci+c+Gn+oS}));V.renderOrder=5,i.add(V),S.water=V;let D=new nt(new hs(500,24,16),new wt({uniforms:Re,side:_n,depthWrite:!1,vertexShader:Ci+"varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+uCam,1.); gl_Position=p.xyww; }",fragmentShader:Ci+Gn+aS,depthFunc:Ls}));D.frustumCulled=!1,D.renderOrder=9,i.add(D);let Y=e.trees.map((k,ee)=>({k:k[0]===1?"cyp0":ee%2?"olive1":"olive2",m:new $e().compose(Qn(k[1],k[2],k[3]),new Zt().setFromAxisAngle(Qn(0,1,0),k[5]),Qn(k[4],k[4],k[4])),p:Qn(k[1],k[2]+2.4*k[4],k[3]),r:(k[0]===1?4.6:3.2)*k[4]})),z={};for(let k of["olive1","olive2","cyp0"])for(let ee of[0,1]){let re=new Si(S.trees[k+"_"+ee],[p,_],Y.length);re.frustumCulled=!1,re.count=0,i.add(re),z[k+"_"+ee]=re}S.IM=z;let Z=new zi,fe=new $e,ve=new vn,Ye=0;return S.lod=34,S.updateTrees=(k,ee,re)=>{if(Ye-=ee,!(Ye>0&&!re)){Ye=.12,fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(fe);for(let ue in z)z[ue].count=0;for(let ue of Y){let ne=ue.p.distanceTo(k.position);if(ne>S.far||(ve.center.copy(ue.p),ve.radius=ue.r+4+ne*.06,!Z.intersectsSphere(ve)))continue;let xe=z[ue.k+(ne<S.lod?"_0":"_1")];xe.setMatrixAt(xe.count++,ue.m)}for(let ue in z)z[ue].instanceMatrix.needsUpdate=!0,z[ue].visible=z[ue].count>0}},S.far=170,S.groundY=(k,ee)=>{let re=Math.max(0,Math.min(n-1.001,(k-r)/s)),ue=Math.max(0,Math.min(n-1.001,(ee-r)/s)),ne=re|0,xe=ue|0,ot=re-ne,De=ue-xe,Xe=xe*n+ne,et=m[Xe],$=m[Xe+1],oe=m[Xe+n],ie=m[Xe+n+1];return ot+De<1?et+($-et)*ot+(oe-et)*De:ie+(oe-ie)*(1-ot)+($-ie)*(1-De)},S}function Ug(i,e,t){let n=new Mt,s=[],r=[],o=Math.random;for(let x=0;x<5;x++){let g=x/5*6.28+o(),y=.04+o()*.12,S=Math.cos(g)*y,M=Math.sin(g)*y,w=.22+o()*.26,b=.022,p=(o()-.5)*.22,_=(o()-.5)*.22;s.push(S-b,0,M,S+b,0,M,S+p,w,M+_),r.push(0,0,1)}n.setAttribute("position",new at(s,3)),n.setAttribute("tip",new at(r,1));let a=new Da;a.index=null,a.attributes=n.attributes;let l=new ai(new Float32Array(t*4),4),c=new ai(new Float32Array(t*4),4);a.setAttribute("off",l),a.setAttribute("ex",c),a.instanceCount=0;let u=new nt(a,new wt({uniforms:Re,side:Ot,defines:{},vertexShader:Ci+`#define UX0 vec2(${e.X0.toFixed(3)})
#define EXT ${(e.CS*(e.N-1)).toFixed(3)}
uniform sampler2D uLM; attribute float tip; attribute vec4 off,ex; varying vec3 vP; varying float vT; varying vec4 vX; varying vec3 vl;
  void main(){ vec3 p=position; float d=distance(off.xz,uCam.xz); float s=off.w*smoothstep(26.,17.,d); float c=cos(ex.x),n=sin(ex.x); p.xz=mat2(c,n,-n,c)*p.xz; p*=s; p.y*=ex.y; p.xz+=tip*(.06+.16*uGust)*vec2(sin(uTime*2.+off.x*.7+off.z),cos(uTime*1.6+off.z*.8)); vP=p+off.xyz; vT=tip; vX=ex; vl=texture2D(uLM,(off.xz-UX0)/EXT).rgb; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:Ci+Gn+"varying vec3 vP; varying float vT; varying vec4 vX; varying vec3 vl; void main(){ vec3 a=mix(vec3(.045,.06,.018),mix(vec3(.20,.24,.08),vec3(.34,.28,.12),vX.z),vT); if(vX.w>.5&&vT>.62) a=vX.w>1.5?vec3(.75,.62,.72):vec3(.78,.05,.04); vec2 k=lsh(vP); float sh=shad(vP,vec3(0.,1.,0.)),tr=pow(max(0.,dot(normalize(uCam-vP),-uSunD)),2.); vec3 c=a*(mix(uGnd,uSky,.5+.5*vT)*mix(.4,1.,vT)*vl.r+uSun*vl.g*sh*(.8+1.6*tr*vT)+(lan(uLH,CH,vec3(0.,1.,0.),vP)*k.x+lan(uLL,CL,vec3(0.,1.,0.),vP)*k.y)*mix(.35,1.,vT)); gl_FragColor=vec4(tone(fog(c,vP)),1.); }"}));u.frustumCulled=!1,i.add(u);let h=1e9,f=1e9,d=.72,m=Math.ceil(26/d),v=(x,g,y)=>{let S=Math.sin(x*127.1+g*311.7+y*74.7)*43758.5453;return S-Math.floor(S)};return{m:u,up(x,g,y){if(Math.hypot(x.x-h,x.z-f)<2.2)return;h=x.x,f=x.z;let S=0,M=Math.round(h/d),w=Math.round(f/d),b=[];for(let p=-m;p<=m;p++)for(let _=-m;_<=m;_++)_*_+p*p<m*m&&b.push([_,p]);b.sort((p,_)=>p[0]**2+p[1]**2-_[0]**2-_[1]**2);for(let[p,_]of b){if(S>=t)break;let C=M+p,A=w+_,P=(C+v(C,A,1))*d,U=(A+v(C,A,2))*d,I=e.groundY(P,U);if(I<1.7||Math.hypot(P,U-30)<15.8)continue;let O=Math.round((P-e.X0)/e.CS),G=Math.round((U-e.X0)/e.CS),V=G*e.N+O;if(e.msk[V]>60||Math.hypot(e.groundY(P+.5,U)-I,e.groundY(P,U+.5)-I)>.38||y(P,I,U)||Math.sin(P*.21)*Math.cos(U*.17)+Math.sin(P*.05+U*.07)<-.75)continue;let z=v(C,A,5),Z=z>.955?Math.sin(P*.09+U*.13)>.2?2:1:0;l.setXYZW(S,P,I-.02,U,(.8+v(C,A,3)*.9)*(Z?1.15:1)),c.setXYZW(S,v(C,A,4)*6.28,1,v(C,A,6),Z),S++}a.instanceCount=S,l.needsUpdate=c.needsUpdate=!0}}}var Iu=[{t:0,zen:[.01,.02,.062],hor:[.035,.07,.155],glow:[.02,.03,.06],sun:[.36,.49,.8],sky:[.07,.108,.215],gnd:[.034,.042,.07],fog:.0075,ex:1.5},{t:.35,zen:[.02,.04,.125],hor:[.1,.115,.235],glow:[.1,.06,.12],sun:[.36,.45,.72],sky:[.095,.128,.255],gnd:[.055,.06,.1],fog:.0072,ex:1.42},{t:.65,zen:[.05,.085,.22],hor:[.36,.22,.3],glow:[.55,.2,.16],sun:[.55,.42,.5],sky:[.165,.175,.3],gnd:[.1,.085,.11],fog:.0066,ex:1.25},{t:1,zen:[.13,.27,.56],hor:[.74,.43,.27],glow:[.8,.36,.12],sun:[3.3,1.95,.95],sky:[.32,.39,.58],gnd:[.23,.18,.14],fog:.0026,ex:.7}];function $f(i){Re.uDay.value=i;let e=0;for(;e<Iu.length-2&&i>Iu[e+1].t;)e++;let t=Iu[e],n=Iu[e+1],s=Math.max(0,Math.min(1,(i-t.t)/(n.t-t.t))),r=(o,a)=>a.value.set(...t[o].map((l,c)=>l+(n[o][c]-l)*s));r("zen",Re.uZen),r("hor",Re.uHor),r("glow",Re.uGlow),r("sun",Re.uSun),r("sky",Re.uSky),r("gnd",Re.uGnd),Re.uFogD.value=t.fog+(n.fog-t.fog)*s,Re.uExp.value=t.ex+(n.ex-t.ex)*s}var ei=Ci;var Nu=class{constructor(e,t){this.W=e,this.G=new Map,this.L={h:null,l:null,rh:0,rl:0},this.gone=new Set,this.st=0;let n=8;this.C=n,this.items=[];for(let s of e.J.col)this.add(s)}add(e){let t,n;e.length===5?(t={cyl:1,x:e[0],z:e[1],r:e[2],y0:e[3],y1:e[4]},n=e[2]):(t={x:e[0],y:e[1],z:e[2],hx:e[3],hy:e[4],hz:e[5],c:Math.cos(e[6]),s:Math.sin(e[6]),k:e[7],act:e[8]||0,yaw:e[6]},n=Math.hypot(e[3],e[5])),t.q=-1,this.items.push(t);let s=this.C,r=this.G;for(let o=Math.floor((t.x-n-1)/s);o<=Math.floor((t.x+n+1)/s);o++)for(let a=Math.floor((t.z-n-1)/s);a<=Math.floor((t.z+n+1)/s);a++){let l=o*1e3+a;r.has(l)?r.get(l).push(t):r.set(l,[t])}return t}near(e,t){let n=this.G.get(Math.floor(e/this.C)*1e3+Math.floor(t/this.C))||[],s=this.dyn;if(!s||this.nodyn)return n;let r=null;for(let o of s)Math.abs(o.x-e)<1.6&&Math.abs(o.z-t)<1.6&&(r||(r=n.slice())).push(o);return r||n}live(e,t,n,s){let r=e.act;if(!r)return!0;let o=this.L;return r==="past"?o.rh>0&&Math.hypot(t-o.h.x,n+.2-o.h.y,s-o.h.z)<o.rh-.5:r==="secret"?o.rl>0&&Math.hypot(t-o.l.x,n+.2-o.l.y,s-o.l.z)<o.rl-.5:!this.gone.has(r)}ground(e,t,n,s=.16){let r=this.W.groundY(e,t),o=null,a=this.W.disc;a&&Math.hypot(e-a[0],t-a[1])<a[2]&&a[3]<n+.6&&a[3]>r&&(r=a[3]);for(let l of this.near(e,t)){if(l.cyl){Math.hypot(e-l.x,t-l.z)<l.r+s*.5&&l.y1<=n+.55&&l.y1>r&&(r=l.y1,o=l);continue}let c=e-l.x,u=t-l.z,h=c*l.c-u*l.s,f=c*l.s+u*l.c;if(Math.abs(h)>l.hx+s||Math.abs(f)>l.hz+s)continue;let d=l.y+l.hy+l.k*Math.max(-l.hx,Math.min(l.hx,h));d<=n+.55&&d>r&&this.live(l,e,d,t)&&(r=d,o=l)}return this.on=o,r}push(e,t){let n=!1;for(let s=0;s<2;s++)for(let r of this.near(e.x,e.z)){if(r.cyl){if(r.y1<=e.y+.5||r.y0>e.y+1.5)continue;let S=e.x-r.x,M=e.z-r.z,w=Math.hypot(S,M),b=r.r+t;if(w<b){let p=w>1e-4?(b-w)/w:0;e.x+=S*p,e.z+=M*p,n=!0}continue}let o=e.x-r.x,a=e.z-r.z,l=o*r.c-a*r.s,c=o*r.s+a*r.c,u=Math.max(-r.hx,Math.min(r.hx,l)),h=Math.max(-r.hz,Math.min(r.hz,c)),f=l-u,d=c-h,m=f*f+d*d;if(m>=t*t)continue;let v=r.y+r.hy+r.k*u,x=r.y-r.hy+r.k*u;if(v<=e.y+.5||x>e.y+1.5||!this.live(r,e.x,e.y+.8,e.z))continue;let g,y;if(m>1e-8){let S=Math.sqrt(m),M=t/S;g=u+f*M,y=h+d*M}else{let S=r.hx-Math.abs(l),M=r.hz-Math.abs(c);S<M?(g=(l<0?-1:1)*(r.hx+t),y=c):(y=(c<0?-1:1)*(r.hz+t),g=l)}e.x=r.x+g*r.c+y*r.s,e.z=r.z-g*r.s+y*r.c,n=!0}return n}solid(e,t,n,s=.12){if(t<this.W.groundY(e,n)+s)return!0;for(let r of this.near(e,n)){if(r.cyl){if(Math.hypot(e-r.x,n-r.z)<r.r+s&&t>r.y0&&t<r.y1)return!0;continue}if(r.act)continue;let o=e-r.x,a=n-r.z,l=o*r.c-a*r.s,c=o*r.s+a*r.c;if(Math.abs(l)<r.hx+s&&Math.abs(c)<r.hz+s&&t<r.y+r.hy+r.k*l+s&&t>r.y-r.hy+r.k*l-s)return!0}return!1}};var cS=new Float64Array(1),eE=new Int32Array(cS.buffer);function jf(i,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===To||e===qa){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===To)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Fg(i){let e=new Map,t=new Map,n=i.clone();return Og(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Og(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Og(i.children[n],e.children[n],t)}var Du=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Uu(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uu(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _d(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);o=gs.resolveURL(c,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gg){try{o[xt.KHR_BINARY_GLTF]=new yd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ad(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case xt.KHR_MATERIALS_UNLIT:o[h]=new id;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Md(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[h]=new Sd;break;case xt.KHR_MESH_QUANTIZATION:o[h]=new bd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function uS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nd=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ve(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Na(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new La(u),c.distance=h;break;case"spot":c=new Ia(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},id=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,cn))}return Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,cn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],xn),Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,cn)),Promise.all(s)}},pd=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},vd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Uu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},_d=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ui.TRIANGLES&&c.mode!==ui.TRIANGLE_STRIP&&c.mode!==ui.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let v=new $e,x=new L,g=new Zt,y=new L(1,1,1),S=new Si(m.geometry,m.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),S.setMatrixAt(w,v.compose(x,g,y));let M=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];S.instanceColor=new ai(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let p=S.geometry;M=new Mt,M.name=p.name;for(let _ in p.attributes)M.setAttribute(_,p.attributes[_]);for(let _ in p.morphAttributes)M.morphAttributes[_]=p.morphAttributes[_];p.index!==null&&M.setIndex(p.index),M.morphTargetsRelative=p.morphTargetsRelative;for(let _ of p.groups)M.addGroup(_.start,_.count,_.materialIndex);p.boundingBox!==null&&(M.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(M.boundingSphere=p.boundingSphere.clone()),M.drawRange.start=p.drawRange.start,M.drawRange.count=p.drawRange.count,M.userData=Object.assign({},p.userData),S.geometry=M}let b=l[w];M.setAttribute(w,new ai(b.array,b.itemSize,b.normalized))}Wt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Gg="glTF",ja=12,Bg={JSON:1313821514,BIN:5130562},yd=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ja,r=new DataView(e,ja),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Bg.JSON){let c=new Uint8Array(e,ja+o,a);this.content=n.decode(c)}else if(l===Bg.BIN){let c=ja+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Td[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Td[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Co[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],x=l[m];x!==void 0&&(v.normalized=x)}h(d)},a,c,xn,f)})})}},Sd=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bd=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Fu=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,v=m-c,x=-2*d+3*f,g=d-f,y=1-x,S=g-f+h;for(let M=0;M!==a;M++){let w=o[v+M+a],b=o[v+M+l]*u,p=o[m+M+a],_=o[m+M]*u;r[M]=y*w+S*b+x*p+g*_}return r}},hS=new Zt,wd=class extends Fu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return hS.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zg={9728:Dt,9729:Ft,9984:bo,9985:Uc,9986:za,9987:$n},kg={33071:si,33648:to,10497:yi},Qf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fS={CUBICSPLINE:void 0,LINEAR:lr,STEP:ar},ed={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),i.DefaultMaterial}function Tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function mS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gS(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+td(t.attributes):e=i.indices+":"+td(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+td(i.targets[n]);return e}function td(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ed(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vS=new $e,Ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Pa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Tr(r,a,s),Zi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qf[s.type],a=Co[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qf[s.type],c=Co[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,x;if(d&&d!==h){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(y);S||(v=new c(a,g*d,s.count*d/u),S=new hr(v,d/u),t.cache.add(y,S)),x=new Ds(S,l,f%d/u,m)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),x=new Tt(v,l,m);if(s.sparse!==void 0){let g=Qf.SCALAR,y=Co[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new y(o[1],S,s.sparse.count*g),b=new c(o[2],M,s.sparse.count*l);a!==null&&(x=new Tt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let p=0,_=w.length;p<_;p++){let C=w[p];if(x.setX(C,b[p*l]),l>=2&&x.setY(C,b[p*l+1]),l>=3&&x.setZ(C,b[p*l+2]),l>=4&&x.setW(C,b[p*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=zg[f.magFilter]||Ft,u.minFilter=zg[f.minFilter]||$n,u.wrapS=kg[f.wrapS]||yi,u.wrapT=kg[f.wrapT]||yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Dt&&u.minFilter!==Ft,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(x){let g=new sn(x);g.needsUpdate=!0,d(g)}),t.load(gs.resolveURL(f,r.path),v,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Zi(f,o),f.userData.mimeType=o.mimeType||xS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new fo,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ho,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let h=s[xt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,cn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);let u=r.alphaMode||ed.OPAQUE;if(u===ed.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ed.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==En&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){let h=r.emissiveFactor;a.emissive=new Ve().setRGB(h[0],h[1],h[2],xn)}return r.emissiveTexture!==void 0&&o!==En&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,cn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Zi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Tr(s,h,r),h})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Hg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=gS(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Hg(new Mt,c,t),c.mode===ui.TRIANGLE_STRIP?f=f.then(d=>jf(d,qa)):c.mode===ui.TRIANGLE_FAN&&(f=f.then(d=>jf(d,To))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?dS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],x=o[d],g,y=c[d];if(x.mode===ui.TRIANGLES||x.mode===ui.TRIANGLE_STRIP||x.mode===ui.TRIANGLE_FAN||x.mode===void 0){let S=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&M?new fa(v,y):new nt(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(x.mode===ui.LINES)g=new da(v,y);else if(x.mode===ui.LINE_STRIP)g=new pr(v,y);else if(x.mode===ui.LINE_LOOP)g=new pa(v,y);else if(x.mode===ui.POINTS)g=new cs(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(g.geometry.morphAttributes).length>0&&mS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Zi(g,r),x.extensions&&Tr(s,g,x),t.assignFinalMaterial(g),h.push(g)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Tr(s,h[0],r),h[0];let f=new nn;r.extensions&&Tr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Su.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new dr(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],v=d.target,x=v.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],x=h[4],g=[];for(let S=0,M=f.length;S<M;S++){let w=f[S],b=d[S],p=m[S],_=v[S],C=x[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,b,p,_,C);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}let y=new Vi(r,void 0,g);return Zi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vS)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new L().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new uo:c.length>1?u=new nn:c.length===1?u=c[0]:u=new Wt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Zi(u,r),r.extensions&&Tr(n,u,r),r.matrix!==void 0){let h=new $e;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nn;n.name&&(r.name=s.createUniqueName(n.name)),Zi(r,n),n.extensions&&Tr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Fg(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Nn||f instanceof sn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ks[r.path]){case ks.weights:u=ds;break;case ks.rotation:u=Ti;break;case ks.translation:case ks.scale:u=Gi;break;default:n.itemSize===1?u=ds:u=Gi;break}let h=s.interpolation!==void 0?fS[s.interpolation]:lr,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let v=new u(l[d]+"."+ks[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ed(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ti?wd:Fu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _S(i,e,t){let n=e.attributes,s=new Zn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Ed(Co[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Ed(Co[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Hg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Td[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Zi(i,e),_S(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?pS(i,e.targets,t):i})}var yS=/^(pelvis|thigh_|calf_|foot_|ball_|spine_01)/,Vg=new L(0,1,0),Ou=new Zt,Po=new Zt,Bu=new L,Wg=new L,Xg=new L,Pi=new L,Yg=`#include <common>
#include <skinning_pars_vertex>
varying vec3 vP,vN; varying vec2 vU; void main(){
#include <skinbase_vertex>
 vec3 objectNormal=normal;
#include <skinnormal_vertex>
 vec3 transformed=position;
#include <skinning_vertex>
 vN=normalize(mat3(modelMatrix)*objectNormal); vP=(modelMatrix*vec4(transformed,1.)).xyz; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,MS=`uniform sampler2D map; varying vec3 vP,vN; varying vec2 vU; uniform float uSelf;
void main(){ vec4 t=texture2D(map,vU);
#ifdef CUT
 if(t.a<.45) discard;
#endif
 vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(uCam-vP); vec3 a=t.rgb*t.rgb; float sk=smoothstep(.10,.30,a.r-a.b)*smoothstep(.12,.3,a.r)*step(a.b*.8,a.g); // جلد
 float sh=shad(vP+uSunD*.05,N),nl=clamp(dot(N,uSunD)*.9+.1,0.,1.); vec3 wr=vec3(clamp(dot(N,uSunD)*.6+.4,0.,1.),nl,nl);
 vec3 L=mix(uGnd,uSky,N.y*.5+.5)*1.1+uSun*mix(vec3(nl),wr,sk*.7)*sh*.9; vec3 l1=lan(uLH,CH,N,vP),l2=lan(uLL,CL,N,vP); L+=min(l1,vec3(1.3))*.6+min(l2,vec3(1.3))*.6;
 float ro=mix(.72,.46,sk); vec3 c=a*L+(lans(uLH,CH,N,V,vP,ro)+lans(uLL,CL,N,V,vP,ro))*.22+uSun*min(spc(N,V,uSunD,ro),1.2)*nl*sh*.4;
 float r=pow(1.-max(dot(N,V),0.),3.); c+=r*(uSky*.8+uGlow*.4+uSun*.30*clamp(dot(N,uSunD)+.2,0.,1.)*sh)*.6;
 c+=sk*a*vec3(1.,.25,.12)*(lan(uLH,CH,-N,vP)*.12+uSun*pow(max(dot(-V,uSunD),0.),3.)*r*.8); // الضو بيخترق طرف الجلد
  gl_FragColor=vec4(tone(fog(c,vP)),1.); }`,SS=`uniform sampler2D map; uniform vec3 uCol; uniform float uA; varying vec3 vP,vN; varying vec2 vU;
void main(){ if(texture2D(map,vU).a<.45) discard; vec3 t=texture2D(map,vU).rgb; vec3 V=normalize(uCam-vP); float r=pow(1.-abs(dot(normalize(vN),V)),1.6); float n=vn(vP*4.+vec3(0.,-uTime*.6,0.)); float a=uA*(.30+.75*r)*(.6+.6*n); gl_FragColor=vec4(uCol*(.30+dot(t,vec3(.5))+r*1.1),clamp(a,0.,1.)); }`,Rd={};async function Kg(i){let e=new Du,[t,n]=await Promise.all(["hamoud","lulu"].map(s=>e.loadAsync(i+s+".glb"+(window.__v?"?v="+window.__v:""))));Rd.h=t,Rd.l=n,qg(t),qg(n)}function qg(i){let e=Zg(i.scene),t=new Mo(e),n=i.animations.find(w=>w.name==="walk"),s=n.duration,r=t.clipAction(n),o={};e.traverse(w=>{w.isBone&&(o[w.name]=w)}),r.play();let a=w=>{r.time=w%1*s*.999,t.update(0),e.updateMatrixWorld(!0)},l=w=>new L().setFromMatrixPosition(o[w].matrixWorld),c=()=>Math.min(l("foot_l").y,l("foot_r").y),u=0,h=0,f=1e9;for(let w=0;w<24;w++){a(w/24);let b=l("foot_l").distanceTo(l("foot_r"));b>h&&(h=b,u=w/24),f=Math.min(f,c())}let d=w=>{a(w);let b={};for(let p in o)b[p]=[o[p].position.clone(),o[p].quaternion.clone()];return b},m=d(u),v=d(u+.5);t.stopAllAction();for(let w in o)o[w].position.copy(m[w][0]).lerp(v[w][0],.5),o[w].quaternion.copy(m[w][1]).slerp(v[w][1],.5);e.updateMatrixWorld(!0);let x=f-c(),g=o.pelvis,y=l("pelvis");y.y+=x,g.position.copy(g.parent.worldToLocal(y)),e.updateMatrixWorld(!0);let S=3.6,M=[];for(let w in o){let b=o[w].quaternion,p=[],_=/spine|clavicle/.test(w)?.014:0;for(let A=0;A<=8;A++){let P=new Zt().setFromAxisAngle(new L(1,0,0),_*Math.sin(A/8*6.2832));p.push(...b.clone().multiply(P).toArray())}let C=[...Array(9)].map((A,P)=>P/8*S);M.push(new Ti(w+".quaternion",C,p))}M.push(new Gi("pelvis.position",[0,S],[...g.position.toArray(),...g.position.toArray()])),i.animations=i.animations.filter(w=>w.name!=="idle"),i.animations.unshift(new Vi("idle",S,M))}var bS=(i,e)=>new wt({uniforms:{...Re,map:{value:i}},vertexShader:Yg,fragmentShader:ei+Gn+MS,defines:e?{CUT:1}:{},side:e?Ot:An}),wS=(i,e)=>new wt({uniforms:{...Re,map:{value:i},uCol:{value:new Ve(...e)},uA:{value:1}},vertexShader:Yg,fragmentShader:ei+Gn+SS,transparent:!0,depthWrite:!1,blending:li});function Zg(i){let e=new Map,t=i.clone(!0),n=[],s=[];return i.traverse(r=>n.push(r)),t.traverse(r=>s.push(r)),n.forEach((r,o)=>e.set(r,s[o])),s.forEach((r,o)=>{r.isSkinnedMesh&&(r.skeleton=new dr(n[o].skeleton.bones.map(a=>e.get(a)),n[o].skeleton.boneInverses),r.bindMatrix.copy(n[o].bindMatrix),r.bindMatrixInverse.copy(n[o].bindMatrixInverse),r.frustumCulled=!1)}),t}var Io=class{constructor(e,t,n){let s=Rd[t];this.who=t,this.o=Zg(s.scene),this.b={},this.o.traverse(r=>{if(r.isBone&&(this.b[r.name]=r),r.isMesh){let o=r.material;r.material=n?this.gm=wS(o.map,n):bS(o.map,o.name==="cut"),r.frustumCulled=!1,n&&(r.renderOrder=7)}}),e.add(this.o),this.mx=new Mo(this.o),this.A={},this.w={},this.ph=Math.random(),this.t=Math.random()*3,this.saved=[],this.arm=n?0:1,this.reach=0,this.sit=0,this.kneel=0,this.dn=0,this.air=0,this.fr=0,this.fly=0,this.lookY=0;for(let r of s.animations){let o=a=>{let l=new Vi(r.name+(a?"L":"U"),r.duration,r.tracks.filter(u=>yS.test(u.name)===a)),c=this.mx.clipAction(l);return c.play(),c.setEffectiveWeight(0),c};this.A[r.name]={L:o(!0),U:o(!1),d:r.duration}}}set(e,t,n){let s=this.A[e];if(s)for(let r of["L","U"])s[r].enabled=t>.004,s[r].setEffectiveWeight(t),s[r].time=Math.max(0,Math.min(s.d-.001,n))}update(e,t){for(let[w,b]of this.saved)w.quaternion.copy(b);this.saved.length=0,this.pp&&(this.b.pelvis.position.copy(this.pp),this.pp=null);let n=(w,b,p)=>this[w]+=(b-this[w])*(1-Math.exp(-p*e));n("air",t.air?1:0,t.air?14:10),n("dn",t.down?1:0,t.down?7:4),n("sit",t.sit?1:0,6),n("kneel",t.kneel?1:0,8),n("arm",t.lamp??1,7),n("reach",t.reach?1:0,8);let s=t.v||0,r={},o=Math.min(1,s/.8),a=Math.max(0,Math.min(1,(s-1.5)/1.4));r.idle=1-o,r.walk=o*(1-a),r.run=o*a;let l=0,c=1-Math.exp(-11*e);for(let w of["idle","walk","run"]){let b=this.w[w]=(this.w[w]||0)+(r[w]-(this.w[w]||0))*c;l+=b}this.t+=e;let u=s<1.6?s/1.26/1.133:s/3.57/.733;this.ph=(this.ph+e*u)%1;let h=this.dn,f=this.air*(1-h),d=this.kneel*(1-h)*(1-f),m=this.sit*(1-h),v=Math.max(0,1-h-f-d);for(let w in this.A){let b=(this.w[w]||0)/(l||1)*v,p=w==="idle"?this.t%this.A[w].d:this.ph*this.A[w].d;w==="jump"&&(b=f,p=.42*this.A[w].d),w==="fall"&&(b=h,p=this.A[w].d*Math.min(1,.35+h*.65)),w==="duck"&&(b=d,p=.5*this.A[w].d),w==="win"&&t.win&&(b=1,p=this.t%this.A[w].d),this.set(w,b,p)}this.mx.update(0),this.o.updateMatrixWorld(!0);let x=this.o.rotation.y,g=Math.sin(x),y=Math.cos(x),S=(w,b,p,_)=>w.set(g*b-y*p,_,y*b+g*p).normalize();if(m>.02){let w=this.b.pelvis;this.pp=w.position.clone(),Bu.set(0,-(t.sitH??.4)*m,0),w.parent.updateMatrixWorld(),Ou.setFromRotationMatrix(w.parent.matrixWorld).invert(),w.position.add(Bu.applyQuaternion(Ou)),this.o.updateMatrixWorld(!0);for(let b of["l","r"]){let p=b==="l"?-.12:.12;this.aim("thigh_"+b,"calf_"+b,S(Pi,1,p,-.05),m),this.aim("calf_"+b,"foot_"+b,S(Pi,.12,p*.3,-1),m)}}if(n("fly",t.fly?1:0,6),this.fly>.02){let w=this.fly*(1-h),b=Math.sin(this.t*2.2)*.06+(t.flap||0)*.7;this.aim("upperarm_l","lowerarm_l",S(Pi,.1,-1,.12-b),w*(1-this.reach)),this.aim("lowerarm_l","hand_l",S(Pi,.02,-1,-.02-b*1.2),w*(1-this.reach));for(let p of["l","r"]){let _=p==="l"?-.1:.1,C=Math.sin(this.t*2.6+(p==="l"?0:1.8))*.1;this.aim("thigh_"+p,"calf_"+p,S(Pi,-.25+C-(t.pitch||0)*.9,_,-1+(t.pitch||0)*.55),w),this.aim("calf_"+p,"foot_"+p,S(Pi,-.55-(t.pitch||0)*.9,_*.5,-.85+(t.pitch||0)*.55),w)}}let M=this.arm*(1-h*.9);if(M>.01){let w=Math.sin(this.ph*6.28)*.06*o;this.aim("upperarm_r","lowerarm_r",S(Pi,.62,.5,-.55+w),M),this.aim("lowerarm_r","hand_r",S(Pi,.86,.1,.42+w*2+(t.flare?.5:0)),M)}this.reach>.01&&(t.reach&&(this.rp||(this.rp=new L)).copy(t.reach),this.bp("upperarm_l",Xg),Pi.copy(this.rp).sub(Xg).normalize(),this.aim("upperarm_l","lowerarm_l",Pi,this.reach),this.aim("lowerarm_l","hand_l",Pi,this.reach)),this.lookY+=(Math.max(-1,Math.min(1,t.look||0))-this.lookY)*(1-Math.exp(-6*e)),Math.abs(this.lookY)>.03&&!t.down&&(this.twist("neck_01",Vg,this.lookY*.4),this.twist("head",Vg,this.lookY*.45))}bp(e,t){return t.setFromMatrixPosition(this.b[e].matrixWorld)}aim(e,t,n,s){let r=this.b[e];this.bp(e,Bu),this.bp(t,Wg).sub(Bu).normalize(),Po.setFromUnitVectors(Wg,n),Ou.identity(),Po.copy(Ou.slerp(Po,s)),this.rot(r,Po)}twist(e,t,n){Po.setFromAxisAngle(t,n),this.rot(this.b[e],Po)}rot(e,t){this.saved.push([e,e.quaternion.clone()]);let n=new Zt;n.setFromRotationMatrix(e.parent.matrixWorld);let s=n.clone().invert();e.quaternion.premultiply(n).premultiply(t).premultiply(s),e.updateWorldMatrix(!1,!0)}},$t=7,Er=9,zu=class{constructor(e,t){this.who=t;let n=$t*Er;this.p=new Float32Array(n*3),this.q=new Float32Array(n*3),this.first=!0,this.L=t==="h"?.118:.112,this.Wd=t==="h"?.4:.36;let s=this.g=new Mt,r=[],o=[];for(let l=0;l<Er;l++)for(let c=0;c<$t;c++)r.push(c/($t-1),l/(Er-1));for(let l=0;l<Er-1;l++)for(let c=0;c<$t-1;c++){let u=l*$t+c;o.push(u,u+$t,u+1,u+1,u+$t,u+$t+1)}s.setAttribute("position",new Tt(new Float32Array(n*3),3).setUsage(wf)),s.setAttribute("normal",new Tt(new Float32Array(n*3),3)),s.setAttribute("uv",new at(r,2)),s.setIndex(o);let a=t==="h"?[.15,.075,.03]:[.21,.014,.03];this.m=new nt(s,new wt({side:Ot,uniforms:{...Re,uC:{value:new Ve(...a)}},vertexShader:"varying vec3 vP,vN; varying vec2 vU; void main(){ vP=position; vN=normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:ei+Gn+`uniform sampler2DArray uTex; uniform vec3 uC; varying vec3 vP,vN; varying vec2 vU;
    void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 a=uC*(.8+.4*vn(vec3(vU*vec2(90.,160.),1.))); float hem=step(.74,vU.y)*step(vU.y,.975); vec3 t=texture(uTex,vec3(vU.x*2.,(vU.y-.74)/.235*.44+.02,11.)).rgb; a=mix(a,t*t*1.3,hem); float sd=step(vU.x,.05)+step(.95,vU.x); a=mix(a,vec3(.62,.33,.08),clamp(sd,0.,1.)*(1.-hem)); if(!gl_FrontFacing) a*=.55; vec3 V=normalize(uCam-vP); float th=vn(vec3(vU*vec2(150.,260.),3.)); N=normalize(N+(vec3(vn(vP*38.),vn(vP*38.+9.),vn(vP*38.+19.))-.5)*.30); float sh=shad(vP+uSunD*.05,N),nl=clamp(dot(N,uSunD)*.9+.1,0.,1.),bk=clamp(-dot(N,uSunD),0.,1.);
     vec3 L=mix(uGnd,uSky,N.y*.5+.5)*1.1+uSun*(nl*.75+bk*vec3(.75,.42,.25)*.6)*sh+(lan(uLH,CH,-N,vP)+lan(uLL,CL,-N,vP))*vec3(.55,.35,.22)*.16+min(lan(uLH,CH,N,vP),vec3(.7))*.5+min(lan(uLL,CL,N,vP),vec3(.7))*.5; vec3 c=a*L*(.86+.28*th)+pow(1.-abs(dot(N,V)),3.)*(uSky*.35+uSun*.18*sh); gl_FragColor=vec4(tone(fog(c,vP)),1.); }`})),this.m.frustumCulled=!1,e.add(this.m)}update(e,t,n,s){let r=this.p,o=this.q,a=t.o,l=a.rotation.y,c=Math.sin(l),u=Math.cos(l),h=t.bp("upperarm_l",new L),f=t.bp("upperarm_r",new L),d=t.bp("neck_01",new L),m=t.bp("pelvis",new L),v=t.bp("spine_03",new L),x=[];for(let V=0;V<$t;V++){let D=V/($t-1)*2-1,Y=Math.abs(D),z=D<0?h:f;x.push([d.x+(z.x-d.x)*Y*.92-c*(.115-.05*Y),d.y-.015-Y*Y*.02+(z.y+.055-d.y)*Y*.5,d.z+(z.z-d.z)*Y*.92-u*(.115-.05*Y)])}let g=$t*Er;if(this.first||Math.hypot(r[0]-x[0][0],r[1]-x[0][1],r[2]-x[0][2])>2){this.first=!1;for(let V=0;V<Er;V++)for(let D=0;D<$t;D++){let Y=(V*$t+D)*3;r[Y]=o[Y]=x[D][0]-c*V*.02,r[Y+1]=o[Y+1]=x[D][1]-V*this.L,r[Y+2]=o[Y+2]=x[D][2]-u*V*.02}}let S=Math.min(3,Math.max(1,Math.round(e*60))),M=Math.min(e,.05)/S,w=Re.uTime.value,b=t.fly||0,p=v.x-m.x,_=v.y-m.y,C=v.z-m.z,A=Math.hypot(p,_,C)||1,P=(p*c+C*u)/A,U=-c*_/A,I=P,O=-u*_/A,G=7.5*(1-b*.8);for(let V=0;V<S;V++){for(let D=$t*3;D<g*3;D+=3){let Y=Math.sin(w*2.1+r[D]*1.3+r[D+1]*2)*.5+.5,z=s*Y,Z=(r[D]-o[D])*.965,fe=(r[D+1]-o[D+1])*.965,ve=(r[D+2]-o[D+2])*.965;o[D]=r[D],o[D+1]=r[D+1],o[D+2]=r[D+2],r[D]+=Z+-z*1.6*M*M,r[D+1]+=fe-G*M*M,r[D+2]+=ve+(-z*1+Math.cos(w*3+D)*.3*s)*M*M}for(let D=0;D<$t;D++)r[D*3]=x[D][0],r[D*3+1]=x[D][1],r[D*3+2]=x[D][2];for(let D=0;D<4;D++){let Y=(z,Z,fe,ve)=>{z*=3,Z*=3;let Ye=r[Z]-r[z],k=r[Z+1]-r[z+1],ee=r[Z+2]-r[z+2],re=Math.hypot(Ye,k,ee)||1e-6,ue=(re-fe)/re;r[z]+=Ye*ue*ve,r[z+1]+=k*ue*ve,r[z+2]+=ee*ue*ve,r[Z]-=Ye*ue*(1-ve),r[Z+1]-=k*ue*(1-ve),r[Z+2]-=ee*ue*(1-ve)};for(let z=1;z<Er;z++)for(let Z=0;Z<$t;Z++){let fe=z*$t+Z;Y(fe-$t,fe,this.L,z===1?0:.5),Z&&Y(fe-1,fe,this.Wd*(1+z*.055)/($t-1)*(1.12+b*.55),.5)}for(let z=$t*3;z<g*3;z+=3){if(b>.4){let xe=.17+.05*Math.sin(w*9+z)-((r[z]-m.x)*U+(r[z+1]-m.y)*I+(r[z+2]-m.z)*O);xe>0&&(r[z]+=U*xe*.7,r[z+1]+=I*xe*.7,r[z+2]+=O*xe*.7);let ot=z/3%$t/($t-1)*2-1,De=Math.floor(z/3/$t),Xe=f.x-h.x,et=f.z-h.z,$=Math.hypot(Xe,et)||1,oe=ot*.0016*De*b;r[z]+=Xe/$*oe,r[z+2]+=et/$*oe;continue}let Z=r[z+1],fe=Math.max(0,Math.min(1,(Z-m.y)/Math.max(.1,v.y-m.y))),ve=m.x+(v.x-m.x)*fe,Ye=m.z+(v.z-m.z)*fe,k=Z<m.y?.2:.19,ee=r[z]-ve,re=r[z+2]-Ye,ue=-(ee*c+re*u);if(ue<k){let xe=k-ue;r[z]-=c*xe*.8,r[z+2]-=u*xe*.8}let ne=a.position.y+.06;r[z+1]<ne&&(r[z+1]=ne)}}}this.g.attributes.position.array.set(r),this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}};function Jg(i,e){let t=new nn,n=new wt({uniforms:Re,vertexShader:"varying vec3 vN,vP; void main(){ vN=normalize(mat3(modelMatrix)*normal); vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:ei+Gn+"varying vec3 vN,vP; void main(){ vec3 N=normalize(vN),V=normalize(uCam-vP); float f=pow(1.-max(dot(N,V),0.),2.); vec3 c=vec3(.38,.22,.08)*(uSky*1.4+uSun*max(dot(N,uSunD),0.)+.10)+vec3(.9,.6,.25)*f*.35; gl_FragColor=vec4(tone(c),1.); }"}),s=e==="h"?[1,.62,.22]:[.45,.85,1],r=new wt({uniforms:{uC:{value:new Ve(...s)},uI:{value:1},uTime:Re.uTime},vertexShader:"varying vec3 vN,vP,vW; void main(){ vN=normalize(mat3(modelMatrix)*normal); vP=position; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:"precision highp float; uniform vec3 uC; uniform float uI,uTime; varying vec3 vN,vP,vW; void main(){ vec3 V=normalize(cameraPosition-vW); float k=pow(max(dot(normalize(vN),V),0.),1.5); vec3 c=mix(uC*.7,mix(uC,vec3(1.),.75)*1.25,k*(.85+.15*sin(uTime*11.+vP.y*20.))); gl_FragColor=vec4(mix(vec3(.05,.05,.07),c,clamp(uI,0.,1.)),1.); }"}),o=(f,d,m=8)=>{let v=new nt(new us(f.map(x=>new se(...x)),m),d);return t.add(v),v};o([[0,-.3],[.075,-.3],[.085,-.275],[.06,-.262]],n),o([[.05,-.262],[.075,-.22],[.078,-.15],[.055,-.1]],r),o([[.065,-.105],[.078,-.09],[.05,-.05],[.014,-.03],[.014,-.012],[0,-.01]],n);for(let f=0;f<4;f++){let d=new nt(new wi(.0045,.0045,.17,4),n),m=f*Math.PI/2+.4;d.position.set(Math.cos(m)*.078,-.185,Math.sin(m)*.078),t.add(d)}let a=new nt(new xr(.03,.005,5,12),n);a.position.y=.012,t.add(a);let l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),u=c.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,255,255,.9)"),u.addColorStop(.18,"rgba(255,255,255,.32)"),u.addColorStop(.5,"rgba(255,255,255,.07)"),u.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=u,c.fillRect(0,0,64,64);let h=new Us(new ls({map:new Os(l),color:new Ve(...s),blending:li,transparent:!0,depthWrite:!1}));return h.position.y=-.18,h.scale.setScalar(1.3),h.renderOrder=8,t.add(h),i.add(t),t.userData={glass:r,s:h,sw:0,sv:0},t.up=(f,d,m,v)=>{t.position.copy(d);let x=t.userData;x.sv+=(-x.sw*38-x.sv*3-v*.9)*f,x.sw=Math.max(-.6,Math.min(.6,x.sw+x.sv*f)),t.rotation.set(x.sw,0,x.sw*.4),r.uniforms.uI.value=m,h.material.opacity=Math.min(1,m*.75),h.scale.setScalar(.7+Math.min(1.6,m)*.75)},t}var Hs=[{from:"سالم، حارس المنارة",p:[-15.5,65.5],t:[["نجمة،","اليوم استلمت المنارة."],["من فوق ببيّن","شبّاكك،"],["بس إنتي","ما بتبيّني."],["كل ليلة رح أضوّيلك:","طويلة، طويلة، قصيرة."],["يعني","أنا هون."]]},{from:"نجمة، بيت الميناء",p:[-12.6,24.6],t:[["شفت الضو","يا سالم."],["رديت عليك","بقنديل إمي."],["شفته؟","ولا أنا عم بلوّح"],["للبحر","زي المجنونة؟"]]},{from:"سالم",p:[-57,30.6],t:[["شفته.","نزلت الدرج كله ركض،"],["وبالنص تذكرت","إنه بيني وبينك"],["وادي وقلعة","وبلد كاملة."],["طلعت","ورديت كمان مرة."]]},{from:"نجمة",p:[47.6,-66.2],t:[["إمي بتسأل ليش قنديلنا","بيخلص زيته قبل الجيران."],["قلتلها:","بقرأ."],["قالت: إقرأي","بصوت واطي،"],["الجزيرة كلها","شايفة."]]},{from:"سالم",p:[-49.5,-65.5],t:[["البحر الليلة","مش مليح."],["في ناس لسا برّا،","نازل أجيبهم."],["إذا تأخرت","لا تطفي القنديل."],["بعرف أرجع","ع ضوّك."]]},{from:"نجمة",p:[112.5,15.5],t:[["ليلتها ضوّيت","لحد الصبح."],["بس الصبح","ما إجا."],["الناس نامت","والبيوت سكتت،"],["وأنا","لسا عم بضوّي."]]},{from:"بدون اسم",p:[1.7,-87.5],t:[["رجعت","وما لقيت ضوّك."],["لفّيت الجزيرة كلها","أدوّر عليك،"],["لحد ما نسيت","شكلي."],["صاروا يقولوا عني:","الليل."],["لو حدا بس","يرد عليّ."]]}],Gs={title:"أنا هون",sub:"لعبة لاثنين، وكل واحد من مطرحه",intro:["بهالجزيرة","الشمس ما طلعت من زمان.","اللي بيصحى فيها بيصحى لحاله،","ومعه قنديل."],o:{h0:"لولو بالجهة التانية. وقّف بقنديلك على حافة الجسر المكسور",l0:"حمود بالجهة التانية. استنيه يضوّي الجسر واقطعي لعنده",t0:"العتمة سادّة البوابة. قنديل لولو بيحرقها، خليها توقف جنبها",meet:"اقربوا من بعض",hub:"اطلعوا سوا من البوابة للساحة",free:i=>`اجمعوا الجمرات الأربع: ${i} من 4. ابدوا من وين ما بدكم`,mill1:"لولو تسحب ذراع الخزان وتضل ماسكة، وحمود يضوّي أول كسر بالقناة",mill2:"الحوض تعبّى! لولو عالذراع الثاني، وحمود عند الكسر الثاني",town:"باب الخان إله أربع حجار. الرموز وترتيبها مخبّايين على لوحات بالبلدة: لولو بتشوف الرمز، وحمود بيشوف الرقم",val:"حمود يوقف جنب العازف ويقول الرموز بالترتيب، ولولو تدقّ الحجار",cas:"اطلعوا القلعة: حجار حمود الصفرا وحجار لولو الزرقا، وضلّكم قراب",cas2:"كل واحد عند موقد، وطوّلوا على زر القنديل بنفس اللحظة",ember:"الجمرة صحيت! خدوها سوا",door:"معكم الأربع جمرات. افتحوا باب المنارة، بآخر الطريق لفوق",climb:"اطلعوا الدرج. لما يهبّ الليل، لازقوا ببعض",night:"الليل واقف قدامكم. ولا مرة حدا ردّ عليه",done:"الجزيرة إلكم. "}};function Ar(i,e,t,n,s){if(i.save(),i.translate(t,n),i.scale(s/50,s/50),i.lineWidth=7,i.lineCap=i.lineJoin="round",i.beginPath(),e===0&&(i.arc(0,0,34,.75,5.1),i.quadraticCurveTo(-14,-6,24.9,23.2)),e===1&&(i.moveTo(-40,0),i.quadraticCurveTo(-8,-34,24,0),i.lineTo(42,-20),i.lineTo(42,20),i.lineTo(24,0),i.quadraticCurveTo(-8,34,-40,0),i.moveTo(-20,-5),i.arc(-21,-5,2,0,7)),e===2){i.moveTo(0,42),i.quadraticCurveTo(4,0,0,-40);for(let[r,o]of[[-22,1],[-8,-1],[8,1],[20,-1]])i.moveTo(1,r+8),i.quadraticCurveTo(o*10,r-14,o*32,r-12),i.quadraticCurveTo(o*24,r+8,1,r+8)}if(e===3&&(i.arc(0,-22,17,Math.PI/2,Math.PI*2.5),i.lineTo(0,40),i.moveTo(0,38),i.lineTo(17,38),i.moveTo(0,22),i.lineTo(13,22)),e===4){for(let r=0;r<16;r++){let o=r*Math.PI/8-Math.PI/2,a=r%2?19:41;r?i.lineTo(Math.cos(o)*a,Math.sin(o)*a):i.moveTo(Math.cos(o)*a,Math.sin(o)*a)}i.closePath()}e===5&&(i.moveTo(-40,14),i.lineTo(40,14),i.quadraticCurveTo(30,38,12,38),i.lineTo(-14,38),i.quadraticCurveTo(-32,38,-40,14),i.moveTo(0,14),i.lineTo(0,-40),i.quadraticCurveTo(34,-20,30,2),i.lineTo(0,2)),i.stroke(),i.restore()}var Qa=(i,e,t)=>new L(i,e,t),Lo=null;function Fn(i,e,t=[1,1,1],n=1,s=1,r=1,o=.75){let a=i.index?i.toNonIndexed():i,l=a.attributes.position.count,c=a.attributes.position.array,u=a.attributes.uv.array,h=new Float32Array(l*3),f=new Float32Array(l*2),d=new Float32Array(l).fill(e),m=new Float32Array(l*4),v=new Float32Array(l*4);for(let S=0;S<l;S++){for(let M=0;M<3;M++)h[S*3+M]=c[S*3+M]*128;f[S*2]=u[S*2]*1024*n,f[S*2+1]=u[S*2+1]*1024*n,m.set([t[0]*100,t[1]*100,t[2]*100,r*255],S*4),v.set([o*200,70,s,0],S*4)}let x=new Mt,g=(S,M,w)=>x.setAttribute(S,new Tt(M,w));g("position",h,3),x.setAttribute("normal",a.attributes.normal),g("auv",f,2),g("lay",d,1),g("col",m,4),g("mis",v,4),Lo||(Lo=_s(0,!1,{},!0),Lo.side=Ot);let y=new nt(x,Lo);return y.frustumCulled=!1,y}function $g(i){i.updateMatrixWorld(!0);let e=new $e().copy(i.matrixWorld).invert(),t=[];if(i.traverse(f=>{f.isMesh&&f.material===Lo&&t.push(f)}),t.length<2)return;let n=["position","normal","auv","lay","col","mis"],s={},r=0;for(let f of t)r+=f.geometry.attributes.position.count;for(let f of n)s[f]=new Float32Array(r*t[0].geometry.attributes[f].itemSize);let o=0,a=new $e,l=new st,c=new L;for(let f of t){a.multiplyMatrices(e,f.matrixWorld),l.getNormalMatrix(a);let d=f.geometry.attributes,m=d.position.count;for(let v=0;v<m;v++)c.fromBufferAttribute(d.position,v).divideScalar(128).applyMatrix4(a).multiplyScalar(128),s.position.set([c.x,c.y,c.z],(o+v)*3),c.fromBufferAttribute(d.normal,v).applyMatrix3(l).normalize(),s.normal.set([c.x,c.y,c.z],(o+v)*3);for(let v of["auv","lay","col","mis"])s[v].set(d[v].array,o*d[v].itemSize);o+=m,f.removeFromParent(),f.geometry.dispose()}let u=new Mt;for(let f of n)u.setAttribute(f,new Tt(s[f],t[0].geometry.attributes[f].itemSize));let h=new nt(u,Lo);h.frustumCulled=!1,i.add(h)}var Cn=(i,e,t=0,n=0,s=0,r)=>(e.position.set(t,n,s),r&&e.rotation.set(...r),i.add(e),e),Rr=(i,e,t)=>new ki(i,e,t),TS=(i,e=14)=>new us(i.map(t=>new se(...t)),e),Qg="varying vec3 vP,vN; varying vec2 vU; void main(){ vU=uv; vN=normalize(mat3(modelMatrix)*normal); vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Vs=(i,e={},t={})=>new wt({uniforms:{...Re,...e},vertexShader:Qg,fragmentShader:ei+Gn+`varying vec3 vP,vN; varying vec2 vU; ${i}`,transparent:!0,depthWrite:!1,blending:li,side:Ot,...t}),ES="uniform float uSc,uSeed,uDie; varying vec3 vP,vN; varying float vH; "+Lg+" void main(){ vec3 p=position; float h=clamp(p.y/2.2,0.,1.); vH=h; float t=uTime*1.3+uSeed; float a=atan(p.x,p.z); float r=1.+(vn(vec3(a*2.2,p.y*1.6-t*1.4,uSeed))-.5)*(1.2-h*.8); p.xz*=r; p.x+=sin(t+p.y*1.4)*.14*(1.-h*.5); p.z+=cos(t*.8+p.y*1.7)*.12; p.y+=uDie*h*1.4; p.xz*=1.-uDie*.5; vN=normalize(mat3(modelMatrix)*normal); vP=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",AS=Gn+"uniform float uDie,uSeed,uHit,uBig; varying vec3 vP,vN; varying float vH; void main(){ vec3 V=normalize(uCam-vP); float f=1.-abs(dot(normalize(vN),V)); float n=vn(vP*(3.2/uBig)+vec3(0.,-uTime*.9,uSeed)); float a=smoothstep(1.02,.35,f)*(.55+.6*n)*smoothstep(-.02,.22,vH+n*.12); a*=1.-uDie; vec3 c=vec3(.006,.008,.02)+pow(f,2.2)*vec3(.10,.13,.30)*(.4+n)*(1.+uBig*.05)+uHit*vec3(1.1,.85,.6)*pow(n,2.)*.8+uDie*vec3(1.,.7,.35)*n; gl_FragColor=vec4(tone(c),clamp(a*1.25,0.,.96)); }";function Pd(i,e,t=1){let n={uSc:{value:1},uSeed:{value:e},uDie:{value:0},uHit:{value:0},uBig:{value:t}},s=TS(new mr([[.62,0],[.5,.25],[.4,.7],[.36,1.15],[.4,1.42],[.33,1.58],[.15,1.68],[.19,1.82],[.2,1.98],[.14,2.12],[0,2.2]].map(o=>new se(...o))).getPoints(t>1?40:18).map(o=>[Math.max(0,o.x),o.y]),t>1?40:20),r=new nt(s,new wt({uniforms:{...Re,...n},vertexShader:ei+ES,fragmentShader:ei+AS,transparent:!0,depthWrite:!1}));return r.scale.setScalar(t),r.frustumCulled=!1,r.renderOrder=6,i.add(r),r.u=n,r}function Pr(i,e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,.4)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Us(new ls({map:new Os(t),color:new Ve(...i),blending:li,transparent:!0,depthWrite:!1}));return r.scale.setScalar(e),r.renderOrder=8,r}var RS="void main(){ vec3 V=normalize(uCam-vP); float f=max(dot(normalize(vN),V),0.); float n=vn(vP*9.+vec3(0.,-uTime*1.5,0.)); gl_FragColor=vec4(mix(vec3(1.,.28,.05),vec3(1.,.9,.6),pow(f,1.6)*(.6+.6*n)),1.); }";function jg(i){let e=new nn,t=new nt(new Aa(.2,2),Vs(RS,{},{transparent:!1,depthWrite:!0,blending:Ei,side:An}));e.add(t);let n=Pr([1,.55,.2],2.6);return e.add(n),e.up=s=>{t.scale.setScalar(1+.08*Math.sin(s*5)),n.material.opacity=.7+.15*Math.sin(s*7)},e.visible=!1,i.add(e),e}function Cr(i,e=256,t=256){let n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d");i(s,e,t);let r=new Os(n);return r.anisotropy=4,r}function Cd(i,e){return new wt({uniforms:{...Re,map:{value:i},uRead:{value:1},uOn:{value:1}},vertexShader:Qg,fragmentShader:ei+Gn+`uniform sampler2D map; uniform float uRead,uOn; varying vec3 vP,vN; varying vec2 vU; void main(){ float d=distance(vP,${e==="h"?"uLH":"uLL"}.xyz); float R=${e==="h"?"uRH":"uRL"}; float k=smoothstep(R-1.,R-4.,d)*step(.1,R); vec2 u=vU; if(uRead<.5){ u+=(vec2(vn(vec3(vU*7.,uTime*1.1)),vn(vec3(vU*7.+9.,uTime*1.3)))-.5)*.75; } float a=texture2D(map,u).a; if(uRead<.5) a*=.55; vec3 c=${e==="h"?"vec3(1.,.62,.22)":"vec3(.35,.85,1.)"}; gl_FragColor=vec4(c*(1.2+.25*sin(uTime*2.)),a*k*uOn); }`,transparent:!0,depthWrite:!1,blending:li,side:Ot})}function e0(i,e,t){let n=e.J.mark,s={},r=(p,_,C,A=0)=>{let P=new nn;return P.position.set(p,_,C),P.rotation.y=A,i.add(P),P},o=(p,_,C,A,P)=>{let U=new nn,I=new mo;I.moveTo(0,0),I.lineTo(p,0),P?(I.lineTo(p,_),I.quadraticCurveTo(p*.28,_-.25,0,_-p*1.15)):(I.lineTo(p,_),I.lineTo(0,_)),I.lineTo(0,0);let O=new Ea(I,{depth:.14,bevelEnabled:!1}),G=O.attributes.uv,V=Fn(O,6,[1.5,1.1,.8],.5,A);Cn(U,V,0,0,-.07);for(let D of[.5,1.7,2.7])for(let Y of[-1,1])Cn(U,Fn(Rr(p*.94,.13,.03),6,[.25,.22,.22],.4,A),p/2,D,Y*.085);for(let D=0;D<3;D++)for(let Y=0;Y<4;Y++)for(let z of[-1,1])Cn(U,Fn(new hs(.035,6,4),1,[.75,.5,.2],.2,A),p*(.2+D*.3),.95+Y*.5,z*.085);return $g(U),C<0&&(U.scale.x=-1),U},a=(p,_,C,A,P,U,I)=>{let O=r(p,_,C,A),G=o(P/2,U,1,I,!0),V=o(P/2,U,-1,I,!0);return G.position.x=-P/2,V.position.x=P/2,O.add(G,V),O.open=0,O.set=D=>{G.rotation.y=-D*1.75,V.rotation.y=D*1.75},O.a=G,O};s.khan=a(n.khan[0],n.khan[1],n.khan[2],Math.PI/2,3,4,3),s.ldoor=a(n.ldoor[0],n.ldoor[1]+.02,n.ldoor[2],0,3.4,5,6),s.dots=n.dials.map(([p,_,C],A)=>{let P=4-A,U=new nt(new un(.62,.31),new En({transparent:!0,depthWrite:!1,map:Cr((I,O,G)=>{I.setTransform(1,0,0,2,0,-G/2);for(let V=0;V<P;V++){let D=O/2+(V-(P-1)/2)*50;I.fillStyle="rgba(30,18,10,.9)",I.beginPath(),I.arc(D,G/2,23,0,7),I.fill(),I.fillStyle="#ffc067",I.beginPath(),I.arc(D,G/2,16,0,7),I.fill()}})}));return U.position.set(p-.37,_+.72,C),U.rotation.y=-Math.PI/2,U.rotation.order="YXZ",i.add(U),U}),s.dials=n.dials.map(([p,_,C])=>{let A=r(p,_+1.2,C),P=Cn(A,Fn(new wi(.36,.4,.62,6),0,[1.1,1.05,.98],.5,3),0,.31,0),U=[];for(let I=0;I<6;I++){let O=Cr((D,Y,z)=>{D.strokeStyle="rgba(40,26,14,.95)",Ar(D,I,Y/2,z/2,78)}),G=I*Math.PI/3+Math.PI/6,V=new nt(new un(.34,.46),new En({map:O,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));V.position.set(Math.sin(G)*.345,.31,Math.cos(G)*.345),V.rotation.y=G,A.add(V)}return A.cur=0,A.top=Cn(A,Pr([1,.6,.25],.9),0,.75,0),A.top.material.opacity=0,A}),s.glyphs=n.glyphs.map(([p,_,C,A])=>{let P=r(p,_,C,A),U=(I,O,G)=>{let V=new nt(new un(G,G));return V.position.set(I,O,.06),P.add(V),V};return P.sym=U(0,-.12,1.15),P.num=U(0,.6,.55),P}),s.setGlyphs=p=>p.forEach((_,C)=>{let A=s.glyphs[C];A.sym.material=Cd(Cr((P,U,I)=>{P.strokeStyle="#fff",P.shadowColor="#fff",P.shadowBlur=14,Ar(P,_.s,U/2,I/2,92)}),"l"),A.num.material=Cd(Cr((P,U,I)=>{P.fillStyle="#fff",P.shadowColor="#fff",P.shadowBlur=14;for(let O=0;O<=_.n;O++)P.beginPath(),P.arc(U/2+(O-_.n/2)*52,I/2,17,0,7),P.fill()}),"h")}),s.stones=n.stones.map(([p,_,C,A,P],U)=>{let I=r(p,_,C,A),O=G=>{let V=new nt(new un(.85,.85),Cd(Cr((D,Y,z)=>{D.strokeStyle="#fff",D.shadowColor="#fff",D.shadowBlur=14,Ar(D,U,Y/2,z/2,92)}),"l"));return V.position.set(0,1.55,G*.345),G<0&&(V.rotation.y=Math.PI),I.add(V),V};return I.f=[O(1),O(-1)],I.gl=Cn(I,Pr([.5,.85,1],3),0,1.5,0),I.gl.material.opacity=0,I.hit=0,I}),s.note=new Us(new ls({transparent:!0,depthWrite:!1,blending:li,opacity:0})),s.noteT=[0,1,2,3,4].map(p=>Cr((_,C,A)=>{_.strokeStyle="#ffd08a",_.shadowColor="#ff9a3c",_.shadowBlur=18,Ar(_,p,C/2,A/2,88)})),s.note.scale.setScalar(1.3),s.note.renderOrder=8,i.add(s.note),s.gh={};let l=(p,_,C,A,P,U,I)=>{let O=new Io(i,_,[1,.62,.26]);return O.o.position.set(C,A,P),O.o.rotation.y=U,O.S=I,O.o.traverse(G=>{G.isMesh&&(G.material.uniforms.uA.value=0)}),O.al=0,O.o.visible=!1,s.gh[p]=O,O};l("oud","h",n.oud[0],n.oud[1]+.02,n.oud[2],.8,{v:0,sit:1,sitH:.42,lamp:0});let c=new nn,u=new nt(new hs(.24,14,10),Vs("uniform float uA2; void main(){ vec3 V=normalize(uCam-vP); float r=pow(1.-abs(dot(normalize(vN),V)),1.4); gl_FragColor=vec4(vec3(1.,.55,.2)*(.4+r),uA2*.8); }",{uA2:{value:0}}));u.scale.set(1,1.25,.55);let h=new nt(Rr(.05,.6,.03),u.material);h.position.y=.5,c.add(u,h),c.position.set(-.05,.72,.3),c.rotation.z=-1.15,s.gh.oud.o.add(c),s.oudm=u.material,Cn(r(n.oud[0],n.oud[1],n.oud[2],.8),Fn(Rr(.9,.45,.6),0,[1,1,1],.4,4),0,.22,-.1),l("najma","l",1.6,2.12,86,-Math.PI/2,{v:0,lamp:1}),l("salem","h",-1.6,2.12,86,Math.PI/2,{v:0,lamp:1});let[f,d,m,v]=n.aq,x=Math.cos(m),g=Math.sin(m),y=(p,_,C=.62)=>{let A=new un(_-p,C,1,1).rotateX(-Math.PI/2),P=new nt(A,Vs(`uniform float uF; void main(){ float x=vU.x*${(_-p).toFixed(1)}; if(vU.x>uF) discard; float n=vn(vec3(x*2.-uTime*5.,vU.y*4.,uTime)); float e=smoothstep(.0,.2,vU.y)*smoothstep(1.,.8,vU.y); vec3 c=mix(vec3(.03,.14,.20),vec3(.35,.75,.85),pow(n,2.)*1.3)*(uSky*2.2+.25)+lan(uLH,CH,vec3(0.,1.,0.),vP)*.4+lan(uLL,CL,vec3(0.,1.,0.),vP)*.4; gl_FragColor=vec4(tone(c),.9*e); }`,{uF:{value:0}},{blending:Ei}));return P.position.set(f+x*(p+_)/2,v+.16,d+g*(p+_)/2),P.rotation.y=-m,i.add(P),P.material.uniforms.uF};s.w0=y(-3,20),s.w1=y(20,37.4);let S=(p,_)=>{let C=new nt(new un(p[2],p[3]).rotateX(-Math.PI/2),Vs("void main(){ float n=vn(vec3(vP.xz*1.6,uTime*.7)); vec3 c=mix(vec3(.02,.09,.13),skyc(vec3(.2,.6,.2)),.45+.3*n)+lan(uLL,CL,vec3(0.,1.,0.),vP)*.12+lan(uLH,CH,vec3(0.,1.,0.),vP)*.12; gl_FragColor=vec4(tone(c),.93); }",{},{blending:Ei}));return C.position.set(p[0],p[5]-_,p[1]),C.rotation.y=p[4],i.add(C),C};S(n.cis,.1),s.basin=S(n.basin,.5),s.basinY=n.basin[5],s.fall=new nt(new un(.7,5.6,1,8),Vs("uniform float uF; void main(){ float n=vn(vec3(vU.x*7.,vU.y*5.+uTime*6.,1.)); gl_FragColor=vec4(tone((uSky*2.+.2)*(.5+n)),uF*(.35+.6*n)*smoothstep(0.,.25,vU.x)*smoothstep(1.,.75,vU.x)); }",{uF:{value:0}},{blending:Ei})),s.fall.position.set(f+x*37.6,v-2.6,d+g*37.6),s.fall.rotation.y=Math.PI/2-m,i.add(s.fall);let M=s.wheel=r(n.wheel[0],n.wheel[1]+.3,n.wheel[2],-m),w=new nn;M.add(w),M.r=w;for(let p of[-.45,.45]){Cn(w,Fn(new xr(2.5,.1,6,28),6,[1.4,1.1,.8],2,2),0,0,p);for(let _=0;_<4;_++)Cn(w,Fn(Rr(5,.13,.1),6,[1.4,1.1,.8],1,2),0,0,p,[0,0,_*Math.PI/4])}for(let p=0;p<12;p++){let _=p*Math.PI/6;Cn(w,Fn(Rr(.55,.06,.95),6,[1.7,1.3,.9],.5,2),Math.cos(_)*2.35,Math.sin(_)*2.35,0,[0,0,_+.4])}$g(w),Cn(M,Fn(new wi(.14,.14,2.4,8).rotateX(Math.PI/2),6,[1.2,.9,.7],1,2)),s.lev=["leverA","leverB"].map(p=>{let _=r(n[p][0],n[p][1],n[p][2],-m);Cn(_,Fn(Rr(.34,.5,.34),0,[1,1,1],.3,2),0,.25,0);let C=new nn;return C.position.y=.5,_.add(C),Cn(C,Fn(Rr(.08,1,.08),6,[1.6,1.2,.8],.5,2),0,.45,0),Cn(C,Fn(new hs(.09,8,6),1,[.8,.5,.2],.3,2),0,.98,0),_.a=C,_}),s.em={mill:n.ember_mill,town:n.ember_town,val:n.ember_val,cas:n.ember_cas},s.emb={},Object.keys(s.em).forEach((p,_)=>{let C=s.emb[p]=jg(i);C.home=Qa(...s.em[p]),C.bas=Qa(...n.basins[_]),C.position.copy(C.home)}),s.sock=n.sockets.map(p=>{let _=jg(i);return _.position.set(...p),_.scale.setScalar(.7),_}),s.beam={};for(let p in s.em){let _=new nt(new wi(.5,1.3,90,12,1,!0),Vs("uniform float uA3; void main(){ vec3 V=normalize(uCam-vP); float f=pow(abs(dot(normalize(vN),V)),2.); gl_FragColor=vec4(vec3(1.,.52,.18),f*.17*uA3*pow(1.-vU.y,1.4)*(.8+.3*vn(vec3(vP.y*.2-uTime*.6,1.,2.)))); }",{uA3:{value:0}}));_.position.set(s.em[p][0],s.em[p][1]+44,s.em[p][2]),_.renderOrder=7,_.frustumCulled=!1,i.add(_),s.beam[p]=_}{let p=new nt(new wi(.6,1.5,90,12,1,!0),s.beam.mill.material.clone());p.material.uniforms={...Re,uA3:{value:0}},p.position.set(0,62,-95.5),p.renderOrder=7,p.frustumCulled=!1,i.add(p),s.beam.door=p}s.lens=Cn(i,Pr([1,.8,.5],9),n.lens[0],n.lens[1],n.lens[2]),s.lens.material.opacity=0,s.ray=new nn,s.ray.position.set(...n.lens);for(let p of[0,Math.PI]){let _=new nt(new va(9,120,18,1,!0).translate(0,-60,0).rotateX(-Math.PI/2),Vs("uniform float uA3; void main(){ vec3 V=normalize(uCam-vP); float f=pow(abs(dot(normalize(vN),V)),1.5); gl_FragColor=vec4(vec3(1.,.78,.45),f*.22*uA3*pow(vU.y,2.)); }",{uA3:{value:0}}));_.rotation.y=p,_.frustumCulled=!1,_.renderOrder=8,s.ray.add(_)}i.add(s.ray),s.setRay=p=>{s.ray.visible=p>.01,s.ray.children.forEach(_=>_.material.uniforms.uA3.value=p),s.lens.material.opacity=p},s.br=["br1","br2"].map(p=>{let _=Pr([1,.6,.25],3.4);return Cn(i,_,n[p][0],n[p][1]+1.7,n[p][2]),_.material.opacity=0,_}),s.night=Pd(i,7.7,22),s.night.position.set(0,-2,-152),s.night.visible=!1,s.nl=Pr([.65,.75,1],1),s.nl.position.set(6.4,29,-144),s.nl.visible=!1,i.add(s.nl),s.paper=[];let b=Cr((p,_,C)=>{p.fillStyle="#ecd9b0",p.fillRect(16,10,_-32,C-20),p.fillStyle="rgba(80,50,24,.55)";for(let A=0;A<7;A++)p.fillRect(44,44+A*27,_-88-A%3*24,5);p.strokeStyle="rgba(120,80,40,.8)",p.lineWidth=5,p.beginPath();for(let A=0;A<=12;A++)p.lineTo(_/2+(A%2?7:-7),10+A*(C-20)/12);p.stroke()});return s.addPaper=(p,_,C)=>{let A=r(p,_+.95,C),P=new nt(new un(.42,.55),new En({map:b,transparent:!0,side:Ot,alphaTest:.3}));A.add(P);let U=Pr([1,.85,.55],1.5);return U.material.opacity=.4,A.add(U),A.b=_+.95,s.paper.push(A),A},s.far=[...s.dials,...s.dots,...s.glyphs,...s.stones,...s.lev,s.khan,s.ldoor,s.wheel],s}var ku=class{constructor(e){let t=this.n=40,n=this.g=new Mt,s=[],r=[];for(let o=0;o<t;o++)if(r.push(o/(t-1),0,o/(t-1),1),o<t-1){let a=o*2;s.push(a,a+1,a+2,a+1,a+3,a+2)}n.setAttribute("position",new Tt(new Float32Array(t*6),3)),n.setAttribute("uv",new at(r,2)),n.setIndex(s),this.m=new nt(n,Vs("uniform float uLen,uA4; void main(){ float s=vU.x*uLen; float e=min(s,uLen-s); float far=smoothstep(7.,1.5,e)+.0; float a=(uLen<16.?1.:far)*smoothstep(0.,.35,e); float w=1.-abs(vU.y*2.-1.); float p=.55+.45*sin(s*1.6-uTime*4.); vec3 c=mix(vec3(1.,.6,.22),vec3(.35,.82,1.),vU.x); gl_FragColor=vec4(c*1.5,a*uA4*pow(w,1.5)*(.35+.65*p*p)); }",{uLen:{value:1},uA4:{value:.8}},{depthTest:!1})),this.m.frustumCulled=!1,this.m.renderOrder=10,e.add(this.m)}up(e,t,n,s){if(this.m.visible=s,!s)return;let r=this.n,o=this.g.attributes.position.array,a=t.clone().sub(e),l=a.length();this.m.material.uniforms.uLen.value=l;let c=Math.min(1.1,l*.1),u=Re.uTime.value,h=Qa(0,0,0),f=Qa(0,0,0),d=Qa(0,0,0),m=a.clone().normalize();for(let v=0;v<r;v++){let x=v/(r-1);l>16&&(x=x<.5?x*2*8/l*1:1-(1-x)*2*8/l),h.copy(e).addScaledVector(a,x),h.y+=-Math.sin(Math.min(1,x*l/8/2*(l>16?1:0)+(l>16?0:x))*Math.PI)*c*(l>16?.3:1)+Math.sin(x*l*.9-u*2.2)*.05,f.copy(n).sub(h),d.crossVectors(m,f).normalize().multiplyScalar(.022+f.length()*.0016),o.set([h.x+d.x,h.y+d.y,h.z+d.z,h.x-d.x,h.y-d.y,h.z-d.z],v*6);let g=this.g.attributes.uv.array;g[v*4]=g[v*4+2]=x}this.g.attributes.position.needsUpdate=!0,this.g.attributes.uv.needsUpdate=!0}};function t0(i,e){let t=new Mt,n=new Float32Array(e*3),s=new Float32Array(e);for(let o=0;o<e;o++)n[o*3]=Math.random()*40,n[o*3+1]=Math.random()*9,n[o*3+2]=Math.random()*40,s[o]=Math.random();t.setAttribute("position",new Tt(n,3)),t.setAttribute("sd",new Tt(s,1));let r=new cs(t,new wt({uniforms:{...Re,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:li,vertexShader:ei+"uniform float uPx; attribute float sd; varying float vA; void main(){ vec3 q=position+vec3(sin(uTime*.35+sd*40.)*1.6-uGust*uTime*0.,sin(uTime*.5+sd*70.)*.7,cos(uTime*.3+sd*55.)*1.6); vec3 b=vec3(uCam.x-20.,uCam.y-4.,uCam.z-20.); q.xz=b.xz+mod(q.xz-b.xz,40.); q.y=b.y+mod(q.y-b.y,9.); vA=pow(max(0.,sin(uTime*(.7+sd)+sd*90.)),3.)*(1.-uDay*.9); vec4 v=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; float d=-v.z; vA*=smoothstep(20.,9.,d)*smoothstep(.6,2.,d); gl_PointSize=min(14.,uPx*(26.+20.*sd)/max(d,1.)); }",fragmentShader:"precision highp float; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d); gl_FragColor=vec4(vec3(1.,.86,.42)*1.2,a*a*vA); }"}));return r.frustumCulled=!1,r.renderOrder=9,i.add(r),r}function n0(i){let e=new nt(new un(1.5,1.5).rotateX(-Math.PI/2),new wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uK:{value:1}},vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; uniform float uK; varying vec2 v; void main(){ gl_FragColor=vec4(0.,0.,.01,smoothstep(.5,.05,length(v))*.62*uK); }"}));return e.renderOrder=2,i.add(e),e}var CS="https://uitwqjlrogdzrbtygcaa.supabase.co",PS="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",el=class{constructor(e){this.d={},this.gen=1,this.me=e,this.on=null,this.out=null,this.dirty=!1}get(e,t=null){let n=this.d[e];return n?n[0]:t}has(e){return!!this.get(e)}set(e,t){let n=this.d[e],s=n?n[0]:null;return JSON.stringify(s)===JSON.stringify(t)?!1:(this.d[e]=[t,(n?n[1]:0)+1,this.me],e[0]!=="_"&&(this.dirty=!0),this.on&&this.on(e,t,s,!1),this.out&&this.out({g:this.gen,d:{[e]:this.d[e]}}),!0)}merge(e,t){if(!(!e||!e.d)&&!((e.g||1)<this.gen)){(e.g||1)>this.gen&&(this.gen=e.g,this.d={},this.dirty=!0,this.onreset&&this.onreset());for(let n in e.d){let s=e.d[n],r=this.d[n];if(!r||s[1]>r[1]||s[1]===r[1]&&s[2]>r[2]){let o=r?r[0]:null;this.d[n]=s,n[0]!=="_"&&(this.dirty=!0),JSON.stringify(o)!==JSON.stringify(s[0])&&this.on&&this.on(n,s[0],o,!0,t)}}}}full(){return{g:this.gen,d:this.d}}save(){let e={};for(let t in this.d)t[0]!=="_"&&(e[t]=this.d[t]);return{g:this.gen,d:e}}reset(){this.gen++,this.d={},this.dirty=!0,this.onreset&&this.onreset(),this.out&&this.out(this.full())}},Hu=class{constructor(e,t,n){this.me=t,this.on=n,this.room=e,this.partner=null,this.at=Date.now(),this.last=0,this.cid=Math.random().toString(36).slice(2,8),this.sb=window.supabase.createClient(CS,PS,{global:{headers:{"x-room":e}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:40}}});let s=this.ch=this.sb.channel("hon-"+e,{config:{broadcast:{self:!1,ack:!1},presence:{key:t+"-"+this.cid}}});for(let r of["p","kv","ev"])s.on("broadcast",{event:r},({payload:o})=>{if(o.w!==t){this.last=performance.now();try{n[r](o.x)}catch(a){console.error(a)}}});s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),o=null;for(let l in r)for(let c of r[l])c.who&&c.who!==t&&(o=c);let a=!!this.partner;this.partner=o,n.online&&n.online(!!o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:t,at:this.at}).catch(()=>{})})}online(){return!!this.partner}send(e,t){this.ok&&this.ch.send({type:"broadcast",event:e,payload:{w:this.me,x:t}}).catch(()=>{})}async load(){try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path","hon/save").maybeSingle();return e&&e.data}catch{return null}}async save(e){try{let t=e(),n=await this.load();n&&t.merge(n);let s=t.save();await this.sb.from("couple_kv").upsert({room:this.room,path:"hon/save",data:s,updated_at:new Date().toISOString()})}catch{}}};var He=null,Ws,No,ys,ti={},Do={},hi={day:0,inten:0,on:!0},Rt=()=>He.currentTime,Ld=i=>440*2**((i-69)/12);function IS(i,e=2.6,t=.5){let n=He.sampleRate,s=n*e|0,r=He.createBuffer(1,s,n),o=r.getChannelData(0),a=Math.max(2,Math.round(n/i)),l=new Float32Array(a),c=0;for(let v=0;v<a;v++){let x=Math.random()*2-1;c=c+(x-c)*t,l[v]=c}let u=Math.round(a*.18),h=l.slice();for(let v=0;v<a;v++)l[v]=h[v]-h[(v+u)%a]*.8;let f=0,d=.9965-40/(i*60);for(let v=0;v<s;v++){let x=l[f],g=l[(f+1)%a];o[v]=x,l[f]=(x*.55+g*.45)*d,f=(f+1)%a}let m=0;for(let v=0;v<s;v++)m=Math.max(m,Math.abs(o[v]));for(let v=0;v<s;v++)o[v]*=Math.min(1,(s-v)/3e3)/m;return r}function i0(i,e){let t=He.createBuffer(1,He.sampleRate*i,He.sampleRate),n=t.getChannelData(0),s=0;for(let o=0;o<n.length;o++){let a=Math.random()*2-1;s+=(a-s)*e,n[o]=s*(e<.1?4:1)}let r=4e3;for(let o=0;o<r;o++)n[o]=n[o]*o/r+n[n.length-r+o]*(1-o/r);return t}function Gu(i,e,t,n,s){let r=He.createBufferSource();r.buffer=i,r.loop=!0;let o=He.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let a=He.createGain();return a.gain.value=s,r.connect(o).connect(a).connect(Ws),r.start(),{g:a,fl:o}}function Nd(i,e,t,n,s,r){let o=He.createGain();return o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(s,i+e),o.gain.setValueAtTime(s,i+e+t),o.gain.linearRampToValueAtTime(0,i+e+t+n),o.connect(r||Ws),o}function Vn(i,e,t,n,s,r,o,a,l){let c=He.createOscillator();return c.type=i,c.frequency.setValueAtTime(e,t),a&&c.frequency.exponentialRampToValueAtTime(a,t+n+s+r),c.connect(Nd(t,n,s,r,o,l)),c.start(t),c.stop(t+n+s+r+.05),c}function yn(i,e,t,n,s,r,o,a){let l=He.createBufferSource();l.buffer=Do.white;let c=He.createBiquadFilter();c.type=s,c.Q.value=o,c.frequency.setValueAtTime(r,i),a&&c.frequency.exponentialRampToValueAtTime(a,i+e+t),l.connect(c).connect(Nd(i,e,0,t,n)),l.start(i,Math.random()),l.stop(i+e+t+.1)}function On(i,e,t=.5,n){let s=Math.round(i);Do[s]||(Do[s]=IS(Ld(s)));let r=He.createBufferSource();r.buffer=Do[s],r.playbackRate.value=2**((i-s)/12);let o=He.createGain();o.gain.value=t,r.connect(o),o.connect(n||ys),r.start(e)}function Id(i,e,t,n){for(let s of i)for(let r of[-.06,.05]){let o=He.createOscillator(),a=He.createBiquadFilter();o.type="sawtooth",o.frequency.value=Ld(s+r),a.type="lowpass",a.frequency.setValueAtTime(260,e),a.frequency.linearRampToValueAtTime(620+hi.day*700,e+t*.5),a.frequency.linearRampToValueAtTime(240,e+t),o.connect(a).connect(Nd(e,t*.35,t*.2,t*.45,n,ys)),o.start(e),o.stop(e+t+.1)}}var LS=[50,51,54,55,57,58,60,62,63,66,67,69,70,72,74],NS=[50,52,53,55,57,58,60,62,64,65,67,69,70,72,74],s0=[[[7,2],[7,2],[4,1],[5,1],[4,2]],[[4,2],[4,2],[2,1],[3,.5],[2,.5],[1,1],[0,3]],[[7,1],[8,.5],[7,.5],[6,1],[5,1],[4,3]],[[0,1],[2,1],[3,1],[4,2],[5,.5],[4,.5],[3,1],[2,2]],[[9,2],[9,2],[7,1],[8,1],[7,1],[5,1],[4,3]],[[4,.5],[5,.5],[4,.5],[3,.5],[2,1],[1,1],[0,4]]],r0=[[38,45,50],[39,46,50],[38,45,54],[43,50,58],[38,45,50]],tl=0,nl=0,DS=0;function US(){if(!(!He||He.state!=="running"))for(tl<Rt()&&(tl=Rt()+.3);tl<Rt()+2.5;){let i=hi.day>.8?NS:LS,e=hi.day>.8?.4:.5-hi.inten*.1,t=s0[(nl*5+(nl>>2))%s0.length],n=tl,s=0;for(let[,r]of t)s+=r;if(Id(r0[nl%r0.length],n,s*e+1.5,.012+hi.day*.006),nl%3!==2||hi.day>.8)for(let[r,o]of t){if(On(i[r],n,.3),o>=2){let a=i[r];for(let l=1;l<o*3;l++)Math.random()<.35&&On(a,n+l*e/3,.09)}Math.random()<.2&&On(i[r]-12,n,.22),n+=o*e}tl+=s*e+(hi.day>.8?.4:1.6+Math.random()*2.4),nl++}}var Je={S:hi,get ctx(){return He},unlock(){if(He){He.state==="suspended"&&He.resume();return}try{He=new(window.AudioContext||window.webkitAudioContext)}catch{return}let i=He.createDynamicsCompressor();i.connect(He.destination),Ws=He.createGain(),Ws.gain.value=.8,Ws.connect(i),Do.white=i0(2,1);let e=He.sampleRate*2.8|0,t=He.createBuffer(2,e,He.sampleRate);for(let r=0;r<2;r++){let o=t.getChannelData(r),a=0;for(let l=0;l<e;l++)a+=(Math.random()*2-1-a)*(.5-.4*l/e),o[l]=a*(1-l/e)**2.6}No=He.createConvolver(),No.buffer=t;let n=He.createGain();n.gain.value=.9,No.connect(n).connect(Ws),ys=He.createGain(),ys.gain.value=.75,ys.connect(Ws),ys.connect(No);let s=i0(6,.02);ti.sea=Gu(s,"lowpass",420,.3,.12),ti.wind=Gu(s,"bandpass",380,.8,.05),ti.tense=Gu(s,"lowpass",90,2,0),DS=setInterval(()=>{if(US(),hi.day<.8&&Math.random()<.5){let r=Rt()+Math.random();for(let o=0;o<4;o++)Vn("sine",4300+Math.random()*60,r+o*.07,.008,.02,.02,.006)}else if(hi.day>=.8&&Math.random()<.5){let r=Rt()+Math.random(),o=2200+Math.random()*1400;for(let a=0;a<3;a++)Vn("sine",o,r+a*.13,.01,.02,.07,.014,o*(1.2+Math.random()*.3))}},900)},mute(i){hi.on=!i,He&&Ws.gain.linearRampToValueAtTime(i?0:.8,Rt()+.2)},tick(i,e,t){if(!He)return;let n=Rt();ti.sea.g.gain.setTargetAtTime(.03+.2*i,n,.5),ti.sea.fl.frequency.setTargetAtTime(330+170*Math.sin(n*.55),n,.3),ti.wind.g.gain.setTargetAtTime(.02+.22*e,n,.25),ti.wind.fl.frequency.setTargetAtTime(300+260*e+80*Math.sin(n*.4),n,.3),ti.tense.g.gain.setTargetAtTime(.5*t,n,.3),hi.inten=t},step(i){if(!He)return;let e=Rt();yn(e,.004,.06,.05,"bandpass",i?900:480,1.1,i?400:200)},land(){if(!He)return;let i=Rt();Vn("sine",95,i,.004,0,.12,.25,50),yn(i,.004,.1,.1,"lowpass",700,.7)},flare(i,e){if(!He)return;let t=Rt();Vn("triangle",i==="h"?294:440,t,.03,e?.3:.02,.35,.1,0,No),yn(t,.03,.3,.05,"bandpass",1200,1,2600)},burn(){He&&yn(Rt(),.1,.5,.12,"bandpass",2600,.8,900)},stone(i){if(!He)return;let e=Rt(),t=Ld([62,66,69,70,74][i]);Vn("sine",t,e,.004,0,1.6,.22,0,ys),Vn("sine",t*2.76,e,.003,0,.5,.06,0,ys),Vn("sine",t*5.4,e,.002,0,.18,.03,0,ys)},oudn(i){He&&(On([62,66,69,70,74][i],Rt(),.8),On([50,54,57,58,62][i],Rt()+.01,.35))},gear(){if(!He)return;let i=Rt();for(let e=0;e<3;e++)yn(i+e*.08,.003,.05,.16,"lowpass",1200,1),Vn("square",90-e*8,i+e*.08,.003,0,.05,.05)},door(){if(!He)return;let i=Rt();yn(i,.3,2.2,.3,"lowpass",260,1.2,120),Vn("sawtooth",48,i,.3,1.2,.9,.1,38)},ok(){if(!He)return;let i=Rt();[62,66,69,74].forEach((e,t)=>On(e,i+t*.11,.5))},no(){if(!He)return;let i=Rt();On(51,i,.5),On(50,i+.16,.5)},ember(){if(!He)return;let i=Rt();[50,57,62,66,69,74,78,81].forEach((e,t)=>On(e,i+t*.09,.45)),Id([50,57,62,66],i,6,.05),yn(i,.5,1.6,.1,"bandpass",600,.8,3e3)},paper(){if(!He)return;let i=Rt();yn(i,.02,.12,.16,"highpass",2400,.6),yn(i+.13,.02,.2,.12,"highpass",1900,.6)},down(){if(!He)return;let i=Rt();Vn("sine",220,i,.02,.1,.9,.22,55),yn(i,.05,.9,.2,"lowpass",900,.8,100)},up(){if(!He)return;let i=Rt();[57,62,66].forEach((e,t)=>On(e,i+t*.09,.4))},gust(){if(!He)return;let i=Rt();yn(i,1.6,1.2,.5,"bandpass",160,.7,700),Vn("sine",52,i,1.4,.3,1,.35,40)},whisper(){if(!He)return;let i=Rt();yn(i,.3,.7,.05,"bandpass",1500,5,700)},night(i){if(!He)return;let e=Rt();Vn("sine",73.4,e,.08,i?.7:.05,.5,.4,0,No),Vn("sine",146.8,e,.08,i?.7:.05,.5,.16)},flap(i){if(!He)return;let e=Rt();yn(e,.03,.28,.2,"bandpass",260+i*30,.8,900),yn(e+.04,.02,.16,.08,"highpass",1500,.7)},crash(){if(!He)return;let i=Rt();yn(i,.003,.22,.3,"highpass",1800,.8),[940,1310,1720].forEach((e,t)=>Vn("triangle",e,i+t*.03,.002,0,.14,.06))},scrape(){He&&yn(Rt(),.03,.14,.09,"lowpass",340,1.4,220)},fly(i){if(!He)return;let e=Rt();ti.fly||(ti.fly=Gu(Do.white,"bandpass",500,.7,0)),ti.fly.g.gain.setTargetAtTime(i*.16,e,.15),ti.fly.fl.frequency.setTargetAtTime(320+i*900,e,.2)},hand(){if(!He)return;let i=Rt();On(62,i,.4),On(69,i+.09,.4)},jump(){He&&yn(Rt(),.02,.12,.05,"bandpass",700,1,1300)},ui(){He&&On(74,Rt(),.2)},final(){if(!He)return;let i=Rt()+.2,e=[[62,0],[62,1],[69,2],[74,3],[74,4],[78,5],[76,6],[74,6.5],[73,7],[74,8]];for(let[t,n]of e)On(t,i+n*.6,.6),On(t-12,i+n*.6,.3);Id([38,50,57,62,66],i,9,.06)}};var Ir=1,Dd=13,o0=1.7,Vu=class{constructor(e,t,n){this.PH=t,this.W=n,this.path=null,this.job=null,this.age=0,this.fade=0,this.o=new Wt;let s=new un(1.1,1.1).rotateX(Math.PI/2);this.u={uG:{value:0},uK:{value:new Ve(1,.75,.35)}},this.m=new Si(s,new wt({uniforms:{...this.u,uTime:Re.uTime},transparent:!0,depthWrite:!1,side:Ot,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,vertexShader:"varying float vI; varying vec2 v; void main(){ vI=float(gl_InstanceID); v=position.xz; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying float vI; varying vec2 v; uniform float uG,uTime; uniform vec3 uK; void main(){ vec2 p=vec2(abs(v.x),v.y); float d=max(abs(p.y-.20+p.x*.85)*.76-.085,p.x-.36); float a=1.-smoothstep(-.012,.012,d), b=1.-smoothstep(.02,.10,d); float w=.5+.5*cos(uTime*4.2-vI*.75); gl_FragColor=vec4(mix(vec3(.03,.04,.10),mix(uK,vec3(1.),.05+.25*w),a),uG*max(a,b*.6)*(.75+.25*w)*(1.-vI/${Dd+4}.)); }`}),Dd),this.m.frustumCulled=!1,this.m.renderOrder=5,this.m.count=0,e.add(this.m)}ok(e,t,n){let{PH:s,W:r}=this,o=s.ground(e,t,n),a=s.on;if(o-n>.5||o<.4)return null;let l={x:e,y:o,z:t};if(s.push(l,.33),Math.abs(l.x-e)+Math.abs(l.z-t)>.06)return null;if(!a){let u=(r.groundY(e+.45,t)-r.groundY(e-.45,t))/.9,h=(r.groundY(e,t+.45)-r.groundY(e,t-.45))/.9;if(u*u+h*h>1)return null}return o}start(e,t,n){let s=[Math.hypot(e.x-t[0],e.z-t[2])*o0,0,0,e.y,0,null];this.job={sx:e.x,sz:e.z,t:[...t],r:n,open:[s],best:new Map,n:0,near:s,nd:1e9}}put(e){let t=this.job.open;t.push(e);let n=t.length-1;for(;n;){let s=n-1>>1;if(t[s][0]<=t[n][0])break;let r=t[n];t[n]=t[s],t[s]=r,n=s}}pop(){let e=this.job.open,t=e[0],n=e.pop();if(e.length){e[0]=n;let s=0;for(;;){let r=2*s+1,o=s;if(r<e.length&&e[r][0]<e[o][0]&&(o=r),r+1<e.length&&e[r+1][0]<e[o][0]&&(o=r+1),o===s)break;let a=e[s];e[s]=e[o],e[o]=a,s=o}}return t}work(e,t=14e3){this.job&&(this.PH.nodyn=!0,this.work_(e,t),this.PH.nodyn=!1)}work_(e,t){let n=this.job,s=performance.now(),r=0;for(;n.open.length&&n.n<t;){if((++r&7)===0&&performance.now()-s>e)return;n.n++;let l=this.pop(),c=n.sx+l[1]*Ir,u=n.sz+l[2]*Ir,h=Math.hypot(c-n.t[0],u-n.t[2]),f=h+Math.abs(l[3]-n.t[1])*.8;if(f<n.nd&&(n.nd=f,n.near=l),h<n.r&&Math.abs(l[3]-n.t[1])<3.2){n.hit=1,n.near=l;break}for(let d=-1;d<2;d++)for(let m=-1;m<2;m++){if(!d&&!m)continue;let v=l[1]+d,x=l[2]+m,g=n.sx+v*Ir,y=n.sz+x*Ir,S=this.ok((g+c)/2,(y+u)/2,l[3]);if(S===null)continue;let M=this.ok(g,y,S);if(M===null)continue;let w=l[4]+Math.hypot(d,m)*Ir+(l[3]-M>.6?4:0),b=(v+500)*1e6+(x+500)*100+Math.round(M/2.5),p=n.best.get(b);p!==void 0&&p<=w||(n.best.set(b,w),this.put([w+Math.hypot(g-n.t[0],y-n.t[2])*o0,v,x,M,w,l]))}}let o=[],a=n.near;for(;a;)o.unshift([n.sx+a[1]*Ir,a[3],n.sz+a[2]*Ir]),a=a[5];this.path=o,this.hit=!!n.hit,this.tried=n.n,this.job=null}up(e,t,n,s,r,o){this.age+=e;let a=this.T;o&&n&&(!a||Math.hypot(a[0]-n[0],a[2]-n[2])>1.5||Math.abs(a[1]-n[1])>2)&&(this.T=[...n],this.path=null,this.job=null,this.age=99);let l=0,c=1e9,u=this.path;if(u)for(let m=0;m<u.length;m++){let v=Math.hypot(u[m][0]-t.x,u[m][2]-t.z)+Math.abs(u[m][1]-t.y)*.5;v<c&&(c=v,l=m)}o&&n&&!this.job&&t.gr&&(this.age>7||c>3.5&&this.age>1)&&(this.age=0,this.start(t,n,s)),this.work(2.2);let h=o&&n&&this.path&&c<7;if(this.fade+=((h?1:0)-this.fade)*Math.min(1,e*5),this.u.uG.value=this.fade,this.m.visible=this.fade>.02,!this.m.visible||!this.path)return;this.u.uK.value.setRGB(...r);let f=0,d=l+1;for(;d<this.path.length-1&&f<Dd;d++){let m=this.path[Math.max(0,d-1)],v=this.path[d],x=this.path[d+1];if(Math.hypot(v[0]-t.x,v[2]-t.z)<1.2)continue;let y=(m[0]+v[0]*2+x[0])/4,S=(m[2]+v[2]*2+x[2])/4,M=this.PH.ground(y,S,v[1]+.3)+.13,w=x[1],b=Math.hypot(x[0]-m[0],x[2]-m[2])||1;this.o.position.set(y,M,S),this.o.rotation.set(-Math.atan2(w-m[1],b),Math.atan2(x[0]-m[0],x[2]-m[2]),0,"YXZ"),this.o.updateMatrix(),this.m.setMatrixAt(f++,this.o.matrix)}this.m.count=f,this.m.instanceMatrix.needsUpdate=!0}};var Wu=class{constructor(e,t,n,s){this.PH=n,this.W=s,this.L=t.map(([l,c,u,h,f,d],m)=>{let v=l?f*.82:f,x=l?f*.3:f/2,g={i:m,k:l,x:c,y:u,z:h,s:f,h:v,r:x,yaw:d,home:[c,u,h,d],vx:0,vz:0,vy:0,w:0,tx:0,tz:0,off:0,st:0,sent:0};return g.c=l?{cyl:1,x:c,z:h,r:x,y0:u,y1:u+v}:{x:c,y:u+v/2,z:h,hx:f/2,hy:v/2,hz:f/2,c:Math.cos(d),s:Math.sin(d),k:0,act:0,yaw:d},g.c.dyn=g,g}),n.dyn=this.L.map(l=>l.c);let r=_s(0),o=Fn(new ki(1,1,1).translate(0,.5,0),6,[1.25,1,.74],.55,1,.8,.35),a=Fn(new us([[.12,0],[.27,.22],[.3,.42],[.2,.66],[.12,.74],[.16,.82],[.1,.8]].map(l=>new se(...l)),12),1,[.95,.52,.32],.7,1,.85,.35);this.m=[o,a].map(l=>l.geometry||l).map((l,c)=>{let u=this.L.filter(f=>f.k===c),h=new Si(l,r,u.length);return u.forEach((f,d)=>{f.j=d}),h.frustumCulled=!1,e.add(h),h}),this.o3=new Wt,this.dirty=!0}sync(e){let t=e.c;if(t.x=e.x,t.z=e.z,e.off){t.x=9999;return}e.k?(t.y0=e.y,t.y1=e.y+e.h):(t.y=e.y+e.h/2,t.yaw=e.yaw,t.c=Math.cos(e.yaw),t.s=Math.sin(e.yaw))}reset(){for(let e of this.L)[e.x,e.y,e.z,e.yaw]=e.home,e.vx=e.vz=e.vy=e.off=0,this.sync(e);this.dirty=!0}net(e,t){let n=this.L[e];if(n){if(!t){n.off||(n.off=1,this.sync(n),this.dirty=!0,this.onbreak&&this.onbreak(n));return}FS(t[0]-n.x,t[1]-n.y,t[2]-n.z)>.03&&([n.x,n.y,n.z,n.yaw]=t,n.vx=n.vz=0,this.sync(n),this.dirty=!0)}}up(e,t,n){for(let s of this.L){if(s.off)continue;let r=!1;for(let v of t){if(v.down||v.sit>=0)continue;let x=s.x-v.x,g=s.z-v.z,y=Math.hypot(x,g)||1e-4;if(y>s.r*(s.k?1:1.35)+.42||v.y>s.y+s.h-.15||v.y+1.5<s.y)continue;let S=(v.wx*x+v.wz*g)/y;if(S<.4)continue;if(s.k&&S>5){s.off=1,this.sync(s),this.dirty=!0,this.onbreak&&this.onbreak(s),n(s.i,0);break}let M=s.k?.75:.62,w=1-Math.exp(-9*e);s.vx+=(x/y*S*M-s.vx)*w,s.vz+=(g/y*S*M-s.vz)*w,s.w+=(v.wx*g-v.wz*x)/y*.5*e,r=!0,v.shove=.25}if(s.off)continue;let o=Math.hypot(s.vx,s.vz),a=this.gr(s);if(o<.02&&!r&&Math.abs(a-s.y)<.02){s.mv&&(s.mv=!1,n(s.i,this.pack(s))),s.vx=s.vz=0;continue}let l={x:s.x+s.vx*e,y:s.y,z:s.z+s.vz*e},c=l.x,u=l.z,h=s.c.x;s.c.x=9999,this.PH.push(l,s.r);let f=this.PH.ground(l.x,l.z,s.y,.1);s.c.x=h,f-s.y>.3?s.vx=s.vz=0:(Math.hypot(l.x-c,l.z-u)>.002&&(s.vx*=.6,s.vz*=.6),s.x=l.x,s.z=l.z);let d=this.gr(s);d<s.y-.03?(s.vy-=12*e,s.y=Math.max(d,s.y+s.vy*e)):(s.y+=(d-s.y)*Math.min(1,e*14),s.vy<-4&&s.k&&(s.off=1,this.onbreak&&this.onbreak(s),n(s.i,0)),s.vy=0),s.y<-.4&&(s.y=-.4+Math.sin(Re.uTime.value)*.02,s.vy=0);let m=Math.exp(-(r?.5:s.k?3:6)*e);s.vx*=m,s.vz*=m,s.yaw+=s.w*e*6,s.w*=Math.exp(-7*e),this.sync(s),this.dirty=!0,s.mv=!0,s.st+=e,s.st>.14&&(s.st=0,n(s.i,this.pack(s))),r&&o>.3&&(this.rub=.2)}this.rub>0&&(this.rub-=e)}gr(e){let t=e.c.x;e.c.x=9999;let n=this.PH.ground(e.x,e.z,e.y,.1);return e.c.x=t,n}pack(e){return[e.x,e.y,e.z,e.yaw].map(t=>Math.round(t*100)/100)}draw(){if(this.dirty){this.dirty=!1;for(let e of this.L)this.o3.position.set(e.x,e.off?-50:e.y-.03,e.z),this.o3.rotation.set(0,e.yaw,0),this.o3.scale.setScalar(e.s),this.o3.updateMatrix(),this.m[e.k].setMatrixAt(e.j,this.o3.matrix);for(let e of this.m)e.instanceMatrix.needsUpdate=!0}}},FS=Math.hypot,Xu=class{constructor(e,t=90){this.n=t,this.i=0,this.v=new Float32Array(t*3),this.l=new Float32Array(t),this.g=new Mt,this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),this.z=new Float32Array(t),this.g.setAttribute("position",new Tt(this.p,3)),this.g.setAttribute("c",new Tt(this.c,4)),this.g.setAttribute("s",new Tt(this.s,1)),this.u={uPx:{value:1}},this.m=new cs(this.g,new wt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 c; attribute float s; varying vec4 vC; uniform float uPx; void main(){ vC=c; vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(90.,uPx*340.*s/max(.4,-v.z)); }",fragmentShader:"precision highp float; varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(.5,.1,d)); }"})),this.m.frustumCulled=!1,this.m.renderOrder=7,e.add(this.m)}add(e,t,n,s,r,o,a,l,c,u,h){let f=this.i=(this.i+1)%this.n;this.p.set([e,t,n],f*3),this.v.set([s,r,o],f*3),this.c.set([...l,c],f*4),this.s[f]=a,this.l[f]=u,this.z[f]=h}puff(e,t,n,s,r=1,o=[.55,.5,.42]){for(let a=0;a<s;a++){let l=a/s*6.28+Math.random(),c=(.8+Math.random())*r;this.add(e,t+.08,n,Math.cos(l)*c,.3+Math.random()*.4,Math.sin(l)*c,.16,o,.32,.8,0)}}shards(e,t,n,s){for(let r=0;r<s;r++)this.add(e,t+.3,n,(Math.random()-.5)*4,1.5+Math.random()*2.5,(Math.random()-.5)*4,.05+Math.random()*.06,[.55,.3,.18],1,1,9);this.puff(e,t,n,6,.7,[.6,.42,.3])}up(e){let t=!1;for(let n=0;n<this.n;n++){if(this.l[n]<=0){this.c[n*4+3]=0;continue}t=!0,this.l[n]-=e;let s=n*3,r=this.z[n];this.v[s+1]-=r*e;for(let o=0;o<3;o++)r||(this.v[s+o]*=Math.exp(-2.5*e)),this.p[s+o]+=this.v[s+o]*e;r||(this.s[n]+=e*.35),this.c[n*4+3]*=Math.exp(-(r?1:3)*e)}if(this.m.visible=t,t)for(let n of["position","c","s"])this.g.attributes[n].needsUpdate=!0}};var Xs=L,OS="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",qu=(i,e)=>new wt({uniforms:e,vertexShader:OS,fragmentShader:"precision highp float; varying vec2 v;"+i,depthTest:!1,depthWrite:!1}),Yu=class{constructor(e,t){this.ren=e,this.scene=t,this.k=-1,this.q=-1,this.fr=0,this.cast=[],this.solids=[],this.hide=[],this.quad=new nt(new Mt().setAttribute("position",new at([-1,-1,0,3,-1,0,-1,3,0],3)),null),this.quad.frustumCulled=!1,this.qs=new ur,this.qs.add(this.quad),this.qc=new _r,this.lc=new ms(-15,15,15,-15,1,140),this.lc.layers.set(2),this.mc=new tn,this.dm=new En({side:Ot,colorWrite:!1});let n=ei+`attribute vec2 auv; attribute vec4 mis; attribute float lay; varying vec2 vU; flat varying float vL; void main(){ vec3 p=position/128.; float w=mis.w<127.5?mis.w/100.:0.;
#ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;
#endif
 p+=w*(.05+.10*uGust)*vec3(sin(uTime*1.7+p.x*.9+p.z*.5),sin(uTime*2.3+p.x*1.7)*.5,cos(uTime*1.4+p.z*1.1)); vU=auv/1024.; vL=lay; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,s=o=>new wt({uniforms:Re,vertexShader:n,fragmentShader:"precision highp float; precision highp sampler2DArray; uniform sampler2DArray uTex; varying vec2 vU; flat varying float vL; void main(){ "+(o?"if(texture(uTex,vec3(vU,vL)).a<.42) discard; ":"")+"gl_FragColor=vec4(1.); }",side:Ot,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4});this.dw=s(!1),this.dl=s(!0);let r=()=>({value:null});this.bright=qu("uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.); vec3 s=texture2D(t,v+o*d).rgb; float m=max(s.r,max(s.g,s.b)); c+=s*s*smoothstep(.74,1.,m); } gl_FragColor=vec4(c*.25,1.); }",{t:r(),d:{value:new se}}),this.blur=qu("uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }",{t:r(),d:{value:new se}}),this.rays=qu("uniform sampler2D t; uniform vec3 s; void main(){ vec2 d=(s.xy-v)/14.; vec2 p=v; vec3 c=vec3(0.); float w=1.; for(int i=0;i<14;i++){ p+=d; c+=texture2D(t,p).rgb*w; w*=.91; } gl_FragColor=vec4(texture2D(t,v).rgb+c*vec3(1.1,.86,.62)*.055*s.z*smoothstep(1.1,.0,distance(v,s.xy)),1.); }",{t:r(),s:{value:new Xs}}),this.fin=qu("uniform sampler2D t,b0,b1,b2; uniform float uT,uD; void main(){ vec3 c=texture2D(t,v).rgb; vec3 g=texture2D(b0,v).rgb*.30+texture2D(b1,v).rgb*.42+texture2D(b2,v).rgb*.55; g*=mix(vec3(1.),vec3(.62,.50,.40),uD); c=1.-(1.-c)*(1.-clamp(g,0.,1.)*.62); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.05); c+=mix(vec3(-.012,-.002,.020),vec3(.022,.006,-.018),smoothstep(.1,.75,l))*(1.-l*.5); vec2 q=v-.5; c*=1.-dot(q,q)*.62; float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); c+=(n-.5)*.022; gl_FragColor=vec4(c,1.); }",{t:r(),b0:r(),b1:r(),b2:r(),uT:{value:0},uD:Re.uDay}),this.sm=this.rt=this.mr=null}set(e,t){let n=[512,1024,2048][t];if(this.stage=e,this.q=t,this.A2C=e>0,!this.sm||this.sm.width!==n){this.sm&&this.sm.dispose();let s=new bi(n,n,jn);s.compareFunction=Ya,s.minFilter=s.magFilter=Ft,this.sm=new mn(n,n,{depthTexture:s,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),Re.uSM.value=s,this.ren.initRenderTarget(this.sm)}Re.uShK.value=0,Re.uRefK.value=0;for(let s of Lu){let r=e<1,o=s.leaf&&e>0;(!!s.defines.LO!==r||!!s.defines.A2C!==o)&&(r?s.defines.LO=1:delete s.defines.LO,o?s.defines.A2C=1:delete s.defines.A2C,s.alphaToCoverage=o,s.needsUpdate=!0)}e<1?this.free():this.size()}free(){for(let e of["rt","mr"])this[e]&&(this[e].dispose(),this[e]=null);this.b&&(this.b.forEach(e=>e.forEach(t=>t.dispose())),this.b=null)}size(){if(this.stage<1)return;let e=this.ren.domElement,t=e.width,n=e.height;if(this.rt&&this.rt.width===t&&this.rt.height===n&&!!this.mr==this.stage>2)return;this.free();let s={minFilter:Ft,magFilter:Ft,generateMipmaps:!1,depthBuffer:!1};if(this.rt=new mn(t,n,{...s,depthBuffer:!0,samples:4}),this.b=[4,8,16].map(r=>[0,1].map(()=>new mn(Math.max(2,t/r|0),Math.max(2,n/r|0),s))),this.stage>2){let r=[.4,.5,.6][this.q];this.mr=new mn(t*r|0,n*r|0,{...s,depthBuffer:!0}),Re.uRef.value=this.mr.texture}}draw(e,t){this.quad.material=e,this.ren.setRenderTarget(t),this.ren.render(this.qs,this.qc)}shadow(e){let{lc:t,ren:n}=this,s=Re.uSunD.value,r=this.sm.width,o=this.q?17:12;t.left=t.bottom=-o,t.right=t.top=o,t.updateProjectionMatrix(),t.position.copy(e).addScaledVector(s,60),t.up.set(0,1,0),t.lookAt(e),t.updateMatrixWorld();let a=2*o/r,l=this.o_||(this.o_=new Xs);l.set(0,0,0).applyMatrix4(t.matrixWorldInverse);let c=Math.round(l.x/a)*a-l.x,u=Math.round(l.y/a)*a-l.y;t.translateX(-c),t.translateY(-u),t.updateMatrixWorld();let h=this.cast.concat(this.solids),f=h.map(d=>d.material);h.forEach((d,m)=>{d.layers.enable(2),d.material=d.dk===1?this.dm:d.dk===2?[this.dw,this.dl]:this.dw}),n.setRenderTarget(this.sm),n.clear(),n.render(this.scene,t),h.forEach((d,m)=>{d.material=f[m]}),Re.uSMm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),Re.uShK.value=1}mirror(e,t){let n=this.mc,s=e.position.y,r=this.t_||(this.t_=new Xs),o=this.p_||(this.p_=new Kn),a=this.c_||(this.c_=new ht),l=this.q_||(this.q_=new ht);e.getWorldDirection(r),n.position.set(e.position.x,-s,e.position.z),n.up.set(0,-1,0).applyQuaternion(e.quaternion),n.up.set(0,1,0),r.y*=-1,r.add(n.position),n.lookAt(r),n.projectionMatrix.copy(e.projectionMatrix),n.updateMatrixWorld(),Re.uRefM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),o.setFromNormalAndCoplanarPoint(new Xs(0,1,0),new Xs(0,-.05,0)).applyMatrix4(n.matrixWorldInverse),a.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let c=n.projectionMatrix,u=c.elements;l.x=(Math.sign(a.x)+u[8])/u[0],l.y=(Math.sign(a.y)+u[9])/u[5],l.z=-1,l.w=(1+u[10])/u[14],a.multiplyScalar(2/a.dot(l)),u[2]=a.x,u[6]=a.y,u[10]=a.z+1,u[14]=a.w,n.projectionMatrixInverse.copy(c).invert();let h=this.hide.concat(t).filter(m=>m&&m.visible);h.forEach(m=>{m.visible=!1});let f=Re.uCam.value,d=f.y;f.y=-d,Re.uMir.value=1,this.ren.setRenderTarget(this.mr),this.ren.clear(),this.ren.render(this.scene,n),Re.uMir.value=0,f.y=d,h.forEach(m=>{m.visible=!0})}render(e,t,n,s){let r=this.ren;if(this.fr++,this.stage<1){r.setRenderTarget(null),r.render(this.scene,e);return}let o=r.info.autoReset;r.info.autoReset=!1,r.info.reset(),this.stage>1&&this.shadow(t),this.stage>2&&(s?((this.fr&1||this.q>1||Re.uRefK.value<.01)&&this.mirror(e,n),Re.uRefK.value=1):Re.uRefK.value=0),r.setRenderTarget(this.rt),r.clear(),r.render(this.scene,e);let a=this.b;this.bright.uniforms.t.value=this.rt.texture,this.bright.uniforms.d.value.set(1/this.rt.width,1/this.rt.height),this.draw(this.bright,a[0][0]);let l=Re.uSunD.value,c=.42+(.13-.42)*Re.uDay.value,u=this.s_||(this.s_=new Xs);u.set(l.x,c,l.z).normalize().multiplyScalar(400).add(e.position);let h=this.f_||(this.f_=new Xs);e.getWorldDirection(h);let f=h.dot(this.n_||(this.n_=new Xs().set(l.x,c,l.z).normalize()));u.project(e);let d=a[0][0];if(f>.25){let m=this.rays.uniforms;m.t.value=d.texture,m.s.value.set(u.x*.5+.5,u.y*.5+.5,Math.min(1,(f-.25)*2)*(.25+.95*Re.uDay.value)),this.draw(this.rays,a[0][1]),d=a[0][1]}for(let m=0;m<3;m++){let[v,x]=a[m],g=this.blur.uniforms,y=d===x?v:x;g.t.value=d.texture,g.d.value.set(1/x.width,0),this.draw(this.blur,y);let S=y===x?v:x;g.t.value=y.texture,g.d.value.set(0,1/x.height),this.draw(this.blur,S),this.fin.uniforms["b"+m].value=S.texture,d=S,m<2}this.fin.uniforms.t.value=this.rt.texture,this.fin.uniforms.uT.value=this.fr%64,this.draw(this.fin,null),r.info.autoReset=o}};var Se=i=>document.querySelector(i),Pn=(i=0,e=0,t=0)=>new L(i,e,t),ll=new URLSearchParams(location.search),$u=ll.has("test"),Bt={g(i){try{return localStorage.getItem(i)}catch{return null}},s(i,e){try{e==null?localStorage.removeItem(i):localStorage.setItem(i,e)}catch{}}},Ni={h:"حمود",l:"لولو"},Yt={h:"l",l:"h"},qt=(i,e,t)=>Math.max(e,Math.min(t,i)),ft=Math.hypot,Ys=(i,e)=>{let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},ih=(i,e)=>{try{window.__diag&&window.__diag(i,e)}catch{}},ni,gn,yt,Gt,Et,Ee,Ms,Qu,ul,H,en=null,zt=null,he="h",Ke,Wn=!1,Xn=0,Ji=1,Li=null,Mn=3,me={},It={x:0,y:0,jump:0,act:!1,lamp:!1},Ce={yaw:0,pitch:.24,d:5,dragT:0,gx:0,gy:0,dip:0,roll:0,fk:0,bob:0,sens:1,p:Pn(),l:Pn(),k:0},Ks=0,Lr=0,a0=0,bt=null,BS=!1,Ud=new Float32Array(7).fill(.4),zS=null;var $i={t:0,near:0,hand:0,res:0},Nr=["mill","town","val","cas"],y0={mill:2,town:3,val:4,cas:5},Ss=()=>Nr.filter(i=>H.has("e_"+i)).length,Bn=()=>me[Yt[he]],gl=()=>zt==="solo"||he==="h"||!en||!en.online(),eh=i=>{let e=Math.sin(H.gen*13.37+i*7.77)*43758.5453;return e-Math.floor(e)};function M0(){let i=[0,1,2,3,4,5],e=[0,1,2,3];for(let t=5;t>0;t--){let n=Math.floor(eh(t)*(t+1));[i[t],i[n]]=[i[n],i[t]]}for(let t=3;t>0;t--){let n=Math.floor(eh(t+20)*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.map((t,n)=>({s:i[n],n:t}))}var sh=i=>{let e=[],t=-1;for(let n=0;n<3+i;n++){let s=Math.floor(eh(50+i*10+n)*5);s===t&&(s=(s+1)%5),e.push(t=s)}return e},qd=i=>{let e=2+i,t=[];for(let n=0;n<e*2;n++)t.push(eh(100+i*10+n)>.5?"L":"S");for(let n of[0,e])t.slice(n,n+e).every(s=>s==="S")&&(t[n]="L");return{h:t.slice(0,e).join(""),l:t.slice(e).join("")}},Dr=null;function kS(i){return{w:i,x:0,y:0,z:0,yaw:0,vx:0,vy:0,vz:0,spd:0,gr:!0,air:0,lamp:1,flare:!1,ft:0,down:!1,dt:0,inv:0,sit:-1,hold:0,hand:!1,kneel:!1,safe:null,fly:!1,fe:8,flp:0,ft2:0,wx:0,wz:0,shove:0,bank:0,pit:0,st:0,stepT:0,t:null,fol:!0,stuck:0,path:null}}var l0;function zn(i,e=3200){let t=Se("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(l0),l0=setTimeout(()=>t.classList.remove("on"),e)}var Ii=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}};function ko(i,e,t=4200){let n=Se("#banner");n.innerHTML="";let s=document.createElement("b");s.textContent=i;let r=document.createElement("span");r.textContent=e||"",n.append(s,r),n.classList.add("on"),setTimeout(()=>n.classList.remove("on"),t)}var bs=!1;function S0(i,e){let t=Hs[i],n=Se("#letter");Se("#lfrom").textContent=t.from;let s=Se("#lr"),r=Se("#ll");s.innerHTML=r.innerHTML="";for(let[o,a]of t.t){let l=document.createElement("p"),c=document.createElement("p");l.textContent=o,c.textContent=a,s.append(l),r.append(c)}n.className="on "+(e||zt==="solo"?"both":he==="h"?"rh":"lf"),Se("#lnote").textContent=e||zt==="solo"?"":`نص الرسالة عندك، ونصها عند ${Ni[Yt[he]]}. اقروها لبعض`,bs=!0,Je.paper()}function rh(){Se("#letter").className="",bs=!1,Je.paper()}function HS(i,e,t,n,s){if(!(s||!Wn)){if((i==="t0"||i==="t1"||i==="t2")&&(Je.burn(),zn("العتمة راحت")),i==="met"&&e&&(ko(Gs.title,"سالم ونجمة تركوا إلكم القناديل، والعبايات اللي بتطير",5200),Je.ok(),Ii(60)),(i==="mill"||i==="val"||i==="cas")&&e&&(Je.ok(),zn(i==="mill"?"الدولاب دار!":i==="val"?"العازف ارتاح":"المواقد ولعت"),Ii([40,60,40])),i==="khan"&&e&&(Je.door(),Ii(120),zn("باب الخان انفتح")),i==="door"&&e&&(Je.door(),Ii(200),ko("المنارة","ضلّكم جنب بعض")),i.startsWith("e_")&&e){Je.ember(),Ii([60,40,120]);let r=Ss();ko(["","الجمرة الأولى","الجمرة الثانية","الجمرة الثالثة","الجمرة الأخيرة"][r],["","في شبابيك ضوّت","الليل خفّ شوي","الأفق عم يحمرّ","المنارة بتستناكم"][r]),ob(i.slice(2))}i[0]==="d"&&i.length===2&&Je.gear(),i[0]==="_"&&i[1]==="o"&&i[2]!=="k"&&n&&ji.net(+i.slice(2),e),i==="_note"&&e&&YS(e[0]),i==="vr"&&e>0&&e<3&&(Je.ok(),zn(`${e} من 3. كمان لحن، أطول شوي`)),i==="_vbad"&&e&&(Je.no(),zn("مش هيك اللحن. اسمعوه كمان مرة")),i==="_gust"&&e&&jS(),i==="top"&&e&&ab(),i==="nr"&&e&&(Je.ok(),Ii(80),e<2&&zn("رد عليكم. كمان مرة")),i==="_nbad"&&e&&(Je.no(),zn("ما فهم. جربوا كمان مرة")),i==="end"&&e&&lb(),i[0]==="L"&&e&&!+t&&(zt==="on"||!n)&&S0(+i.slice(1)),i[0]==="s"&&i[1]<="9"&&e&&Je.up(),(i==="w_h"||i==="w_l")&&R0()}}var ji=null,ws=null,c0=0,GS=6,VS=14,fl=8,dl=i=>H.has("met")&&!i.down&&!i.hold&&!(H.has("door")&&!H.has("end")&&ft(i.x-Ke.stair[5],i.z-Ke.stair[6])<18&&i.y>Ke.stair[4]+5);function WS(i,e,t,n,s){if(i.fe<1||i.vy>3.4)return!1;i.fly||(i.fly=!0,i.ft2=0),i.fe-=1,i.flp=1,i.vy=Math.min(5.2,Math.max(i.vy,0)+4.7);let r=n>.08?e:Math.sin(i.yaw),o=n>.08?t:Math.cos(i.yaw),a=n>.08?1.9:.9;return i.vx+=r*a,i.vz+=o*a,ws&&i.y-Et.ground(i.x,i.z,i.y)<2.5&&ws.puff(i.x,Et.ground(i.x,i.z,i.y),i.z,7,1.5),i.w===he&&(Je.flap(fl-i.fe),Ii(18),Nt.flew++),!0}function cl(i,e,t,n,s,r){i.wx=e*n*3.4,i.wz=t*n*3.4,i.flp=Math.max(0,i.flp-s*2.6);let o=i.gr,a=i.vy;i.gr&&(i.fly=!1,i.fe=Math.min(fl,i.fe+s*9)),r&&!i.gr&&i.air>.12&&dl(i)&&WS(i,e,t,n,s)&&(r=!1),i.fly&&(i.down||!dl(i))&&(i.fly=!1),i.fly&&(i.ft2+=s);let l=i.down,c=i.sit>=0,u=i.hold;(l||c||u)&&(n=0);let h=me[Yt[i.w]].hand||i.hand?1.15:1,f=(n<.6?n/.6*1.6:1.6+(n-.6)/.4*1.8)*h*(i.fly?2.25:1),d=n>.08?e*f:0,m=n>.08?t*f:0,v=i.fly?n>.08?1.7:.7:i.gr?n>.08?8:13:3.8,x=1-Math.exp(-v*s);if(i.vx+=(d-i.vx)*x,i.vz+=(m-i.vz)*x,n>.08){let p=Math.atan2(e,t);i.yaw+=Ys(p,i.yaw)*(1-Math.exp(-(i.fly?3.2:8.5)*s))}i.fly&&(i.wx=i.vx,i.wz=i.vz),r&&(i.gr||i.air<.12)&&!l&&!u&&i.vy<=.1&&(c&&(i.sit=-1),i.vy=GS,i.gr=!1,i.air=1,i.w===he&&Je.jump());let g=i.x,y=i.z;i.x+=i.vx*s,i.z+=i.vz*s,Et.push(i,.3);let S=Et.ground(i.x,i.z,i.y),M=Et.on,w=Gt.groundY(i.x,i.z),b=ft(i.x,i.z-30)<15.6;if(!M&&!b&&i.y<w+.4){let _=(Gt.groundY(i.x+.45,i.z)-Gt.groundY(i.x-.45,i.z))/.9,C=(Gt.groundY(i.x,i.z+.45)-Gt.groundY(i.x,i.z-.45))/(2*.45),A=ft(_,C);if(A>1.05){let P=(i.x-g)*_+(i.z-y)*C;P>0&&(i.x-=_/A/A*P*1.02,i.z-=C/A/A*P*1.02),i.x-=_/A*s*2.6,i.z-=C/A*s*2.6,Et.push(i,.3),S=Et.ground(i.x,i.z,i.y),M=Et.on}}if(S-i.y>.56&&i.gr&&(i.x=g,i.z=y,S=Et.ground(g,y,i.y)),i.gr&&i.y-S<.5&&i.vy<=0)i.y+=(S-i.y)*Math.min(1,s*22),Math.abs(i.y-S)<.015&&(i.y=S),i.vy=0,i.air=0,S>i.y+.3&&(i.y=S-.3);else{if(i.fly){i.vy-=(i.vy>0?8.5:5)*s;let p=It.jh&&i.w===he?-.75:-1.9;i.vy<p&&(i.vy+=(p-i.vy)*Math.min(1,s*4))}else i.vy-=VS*s;i.y+=i.vy*s,i.air+=s,i.gr=!1,i.y<=S&&i.vy<=0&&((i.vy<-4||i.ft2>.6)&&(i.w===he&&(Je.land(),Ce.dip=Math.min(.22,.05-i.vy*.02),Ii(15)),ws&&ws.puff(i.x,S,i.z,8,1)),i.ft2=0,i.fly=!1,i.y=S,i.vy=0,i.gr=!0,i.air=0)}if(i.spd=ft(i.vx,i.vz),i.gr&&!l&&!(M&&M.act)&&i.y>1&&(i.st+=s)>.4&&(i.st=0,i.safe=[i.x,i.y,i.z]),i.y<-.55){let p=i.safe||b0(i.w);i.x=p[0],i.y=p[1],i.z=p[2],i.vx=i.vy=i.vz=0,i.gr=!0,i.w===he&&(w0(),zn("المي باردة! رجّعناك للبر"))}}var b0=i=>{let e=Ke["spawn_"+i];return[e[0],e[1],e[2]]};function w0(){let i=Se("#fade");i.classList.add("on"),setTimeout(()=>i.classList.remove("on"),250)}var Ts=(i,e)=>ft(i.x-e.x,i.y-e.y,i.z-e.z),ju=(i,e)=>ft(i.x-e[0],i.y-e[1],i.z-e[2]);function XS(i,e,t){let n=ft(e.x-i.x,e.z-i.z),s=Ts(i,e);if(i.fol&&dl(i)&&(e.fly&&!e.gr||i.fly)&&i.sit<0){i.fe=fl;let c=qt((n-1.8)/3,0,1)*(e.fly?1:.6),u=e.fly?i.y<e.y-.1&&i.vy<.4:i.y<e.y-.4&&i.vy<.2;if(s<26)return cl(i,n>.1?(e.x-i.x)/n:0,n>.1?(e.z-i.z)/n:0,c,t,u)}if(!i.fol||!H.has("met")||i.down||i.hold||i.sit>=0)return cl(i,0,0,0,t,!1);if(s>26&&e.gr){let c=e.x-Math.sin(e.yaw)*2.2,u=e.z-Math.cos(e.yaw)*2.2,h=Et.ground(c,u,e.y+.3);Math.abs(h-e.y)<.6&&!Et.solid(c,h+.7,u)&&(i.x=c,i.y=h,i.z=u,i.vx=i.vz=i.vy=0)}if(n<(e.down?1.3:2.6))return cl(i,0,0,0,t,!1);let r=i.spd,o=e.down?1:qt((n-1.6)/2.5,.3,1);r<.7?i.stuck+=t:i.stuck=0;let a=(e.x-i.x)/n,l=(e.z-i.z)/n;if(i.stuck>.9){let c=Math.sin(Ks*1.3)>0?1.1:-1.1,u=Math.cos(c),h=Math.sin(c);[a,l]=[a*u-l*h,a*h+l*u]}cl(i,a,l,o,t,i.stuck>.5&&Math.random()<.1||e.y-i.y>.5&&n<4&&Math.random()<.06)}var T0=[[13,5.6,26.4,-2],[-13.2,5.6,33.5,1.1]];function Yd(i){let e=[],t=me[Yt[i.w]],n=(s,r,o,a,l,c,u)=>{let h=ft(i.x-s,(i.y+.9-r)*.7,i.z-o);h<a&&e.push({d:h,label:l,fn:c,hold:u})};if(i.down)return null;if(Hs.forEach((s,r)=>{!H.has("L"+r)&&s.pos&&n(s.pos.x,s.pos.y+.9,s.pos.z,1.7,"اقرأ",()=>H.set("L"+r,1))}),H.has("met")){for(let[s,r]of[["A",Ke.leverA],["B",Ke.leverB]])H.has("mill")||n(r[0],r[1]+.9,r[2],1.6,"اسحب",()=>{i.hold=s},!0);H.has("khan")||Ke.dials.forEach((s,r)=>n(s[0],s[1]+.9,s[2],1.55,"لفّ",()=>{H.set("d"+r,(H.get("d"+r,r%6)+1)%6)})),H.has("val")||Ke.stones.forEach((s,r)=>n(s[0],s[1]+.9,s[2],1.9,"دقّ",()=>qS(r)));for(let s of Nr)if(H.has(s==="town"?"khan":s)&&!H.has("e_"+s)){let r=Ee.em[s];n(r[0],r[1]-.3,r[2],2.4,"خدوها",()=>{if(Ts(i,t)>4||t.down)return zn(`الجمرة بتنشال باثنين. استنى ${Ni[Yt[i.w]]}`);H.set("e_"+s,1)})}Ss()===4&&!H.has("door")&&n(Ke.ldoor[0],Ke.ldoor[1]+.9,Ke.ldoor[2],3.2,"افتح",()=>{if(Ts(i,t)>6)return zn("الباب ما بينفتح إلا باثنين");H.set("door",1)}),T0.forEach((s,r)=>{i.sit<0&&n(s[0],s[1]+.4,s[2],1.6,"اقعد",()=>{i.sit=r})})}return i.sit>=0?{label:"قوم",fn:()=>{i.sit=-1},d:0}:(e.sort((s,r)=>s.d-r.d),e[0]||null)}function qS(i){if(H.set("_note",[i,Math.random()]),H.has("val"))return;let e=H.get("vr",0),t=sh(e),n=H.get("_vi",[]).slice();n.push(i);let s=n.length;n[s-1]!==t[s-1]?(H.set("_vi",[]),H.set("_vbad",Math.random())):s===t.length?(H.set("_vi",[]),H.set("vr",e+1),e+1>=3&&H.set("val",1)):H.set("_vi",n)}function YS(i){Je.stone(i),Ee&&(Ee.stones[i].hit=1)}function Bo(i,e){i.down||(e&&!i.flare?(Nt.lamp=1,i.flare=!0,i.ft=0,Je.flare(i.w,!1)):!e&&i.flare&&(i.flare=!1,KS(i.w,i.ft>.38?"L":"S")))}var u0={h:0,l:0};function KS(i,e){if(!H.has("top")||H.has("end")||bt)return;let t=H.get("nr",0),n="_e_"+i;if(H.get("_ok_"+i,-1)>=t)return;let s=t>=2?"LLS":qd(t)[i],r=(Ks-u0[i]>4.5?"":H.get(n,""))+e;u0[i]=Ks,s.startsWith(r)?r===s?(H.set(n,""),H.set("_ok_"+i,t),H.get("_ok_"+Yt[i],-1)>=t?(H.set("nr",t+1),t+1>=3&&H.set("end",1)):i===he&&zn(`وصلت إشارتك. دور ${Ni[Yt[i]]}`)):H.set(n,r):(H.set(n,""),H.set("_nbad",Math.random()))}var ZS=[[16,-20],[36,-57],[54,-46.5],[-41,-53],[-62,-69],[-72,-83],[-69,27],[-101,1],[111,14],[91,13],[-8,-50],[-1,-77]],Qi=[];function JS(i){if(!H.has("met"))return;let e=gl();Qi.forEach((t,n)=>{if(H.has("s"+n)){t.die=Math.min(1,t.die+i*.7);return}t.die=0;let r=null,o=1e9;for(let c of["h","l"]){let u=me[c],h=ft(u.x-t.x,u.z-t.z);!u.down&&Math.abs(u.y-t.y)<3.5&&h<o&&(o=h,r=u)}let a=Zs(me.h)&&ft(me.h.x-t.x,me.h.z-t.z,me.h.y-t.y)<6.2,l=Zs(me.l)&&ft(me.l.x-t.x,me.l.z-t.z,me.l.y-t.y)<6.2;if(t.lit+=(((a?1:0)+(l?1:0))/2-t.lit)*Math.min(1,i*5),t.net&&!e)t.x+=(t.net[0]-t.x)*Math.min(1,i*8),t.z+=(t.net[1]-t.z)*Math.min(1,i*8),t.hp=t.net[2];else{let c=a&&l;if(t.hp=qt(t.hp+(c?-i/2.4:i/5),0,1),t.hp<=0){H.set("s"+n,1);return}let u=t.hx,h=t.hz,f=1,d=ft(t.x-t.hx,t.z-t.hz);r&&o<13&&d<20&&r.inv<=0&&!bt?(u=r.x,h=r.z,f=c?.2:a||l?.9:1.8):(u+=Math.sin(Ks*.25+n*2)*4,h+=Math.cos(Ks*.21+n)*4);let m=ft(u-t.x,h-t.z);if(m>.5){t.x+=(u-t.x)/m*f*i,t.z+=(h-t.z)/m*f*i;let v={x:t.x,y:t.y,z:t.z};Et.push(v,.35),t.x=v.x,t.z=v.z}}t.y=Et.ground(t.x,t.z,t.y+.6);for(let c of Go()){let u=me[c];!u.down&&u.inv<=0&&!bt&&Math.abs(u.y-t.y)<1.6&&ft(u.x-t.x,u.z-t.z)<.85&&E0(u)}o<9&&Ks-t.wh>5&&(t.wh=Ks,r&&r.w===he&&Je.whisper())})}var Zs=i=>i.lamp>.5&&!i.down,Go=()=>zt==="solo"?["h","l"]:[he];function E0(i){i.down||(i.down=!0,i.dt=0,i.rv=0,i.hold=0,i.hand=!1,i.flare=!1,i.sit=-1,(i.w===he||zt==="solo")&&(Je.down(),Ii([100,60,200])),i.w===he&&(zn(`قنديلك انطفى. ${Ni[Yt[i.w]]} لازم ييجي يضوّيه`.replace("ييجي",i.w==="h"?"تيجي":"ييجي").replace("يضوّيه",i.w==="h"?"تضوّيه":"يضوّيه")),zt==="solo"&&setTimeout(()=>{me[he].down&&!Bn().down&&!Bn().fol&&nh()},1200)))}function $S(i){for(let e of Go()){let t=me[e],n=me[Yt[e]];if(t.inv>0&&(t.inv-=i),!!t.down&&(t.dt+=i,!n.down&&Ts(t,n)<2?(t.rv+=i,n.kneel=!0,t.rv>2&&(t.down=!1,t.inv=4,n.kneel=!1,Je.up(),$i.res++,H.set("n_res",H.get("n_res",0)+1))):t.rv=Math.max(0,t.rv-i),n.down&&t.dt>3||zt==="on"&&!en.online()&&t.dt>6)){t.down=!1,t.inv=5;let s=t.safe;s&&(t.x=s[0],t.y=s[1],t.z=s[2]),e===he&&(w0(),zn("القناديل رجعت لحالها. ضلّكم قراب من بعض"))}}}var Be={bas:0,wh:0,burn:{t0:0,t1:0,t2:0},br:0,f0:0,f1:0,wsp:0};function hl(i){let e=Ke.stair,t=ft(i.x-e[5],i.z-e[6]);return i.y>e[4]+.8&&i.y<e[4]+e[3]-.4&&t<8.2}var di=-1,Fd=0;function jS(){di=0,Je.gust(),me[he]&&hl(me[he])&&zn("الليل جاي! لازقوا ببعض",2200)}function QS(i){let e=me.h,t=me.l,n=Ts(e,t);!H.has("met")&&n<3.4&&H.set("met",1);for(let l of["t0","t1","t2"]){if(H.has(l)){Be.burn[l]=Math.min(1,Be.burn[l]+i*.8);continue}let c=Ke.thorns[l],u=Zs(t)&&ft(t.x-c[0],t.y+1-c[1]-1,t.z-c[2])<4.6;Be.burn[l]=qt(Be.burn[l]+(u?i*.5:-i),0,.85),u&&t.w===he&&Be.burn[l]>.02&&Be.burn[l]<.06&&Je.burn(),Be.burn[l]>=.84&&H.set(l,1)}if(H.has("met")){let l=(c,u)=>{!H.has(c)&&u(e)&&u(t)&&H.set(c,1)};l("t0",c=>c.gr&&c.z<67&&c.y>1),l("t1",c=>c.gr&&c.y>18.5&&c.x<-74&&c.x>-114&&Math.abs(c.z)<24),l("t2",c=>c.gr&&ft(c.x+66,c.z+78)<13&&c.y<8)}let s=e.hold==="A"||t.hold==="A",r=e.hold==="B"||t.hold==="B",o=Zs(e)&&ju(e,Ke.gap1)<5.6,a=Zs(e)&&ju(e,Ke.gap2)<5.6;if(H.has("mill"))Be.f0=Be.f1=1,Be.bas=1,Be.wh=1;else{Be.f0=qt(Be.f0+(s?i*.8:-i),0,o?1:12/23),s&&o&&Be.f0>.98?Be.bas=Math.min(1,Be.bas+i/6):Be.bas=Math.max(0,Be.bas-i/70);let l=r&&Be.bas>.02;Be.f1=qt(Be.f1+(l?i*.9:-i),0,a?1:5/17.4),l&&(Be.bas=Math.max(0,Be.bas-i/16)),l&&a&&Be.f1>.98?(Be.wh+=i/4,Be.wh>=1&&H.set("mill",1)):Be.wh=Math.max(0,Be.wh-i/8)}if(!H.has("khan")&&H.has("met")&&Dr.every(l=>H.get("d"+(3-l.n),(3-l.n)%6)===l.s)&&H.set("khan",1),!H.has("cas")&&H.has("met")){let l=(u,h)=>ju(u,h)<2.3&&u.flare,c=l(e,Ke.br1)&&l(t,Ke.br2)||l(e,Ke.br2)&&l(t,Ke.br1);Be.br=qt(Be.br+(c?i/1.6:-i),0,1),Be.br>=1&&H.set("cas",1)}if(H.has("door")&&!H.has("top")){let l=Ke.gal[1];e.y>l-.3&&t.y>l-.3&&e.gr&&t.gr?H.set("top",1):gl()&&(hl(e)||hl(t))&&(Fd+=i,Fd>9.5&&(Fd=0,H.set("_gust",H.get("_gust",0)+1)))}if(di>=0){let l=di;if(di+=i,l<2.6&&di>=2.6)for(let c of Go())hl(me[c])&&n>2.9&&!me[c].down&&!bt&&E0(me[c]);di>4.4&&(di=-1)}if(H.has("top")&&!H.has("end")){let l=H.get("nr",0);H.get("_ok_h",-1)>=l&&H.get("_ok_l",-1)>=l&&(H.set("nr",l+1),l+1>=3&&H.set("end",1))}if((e.hand||t.hand)&&($i.hand+=i,n>(e.fly||t.fly?5.5:3.6)||e.down||t.down))for(let l of Go())me[l].hand=!1;n<8&&($i.near+=i),$i.t+=i}var th=null,Ur=new Map,Ku=8.5,h0={mill:"الطاحونة",town:"البلدة",val:"الوادي",cas:"القلعة"};function oh(){let i=me[he],e=he==="h",t=Bn(),n=Jf(i.x,i.z),s=(u,h,f,d)=>({t:u,at:h,lab:f,r:2,...d});if(H.has("end")){let u=null,h=1e9;return Hs.forEach((f,d)=>{if(!H.has("L"+d)&&f.pos){let m=ft(i.x-f.pos.x,i.z-f.pos.z);m<h&&(h=m,u=f.pos)}}),s(Gs.o.done+ib(),u&&[u.x,u.y,u.z],"رسالة")}if(H.has("top"))return s(H.get("nr",0)>=2?"آخر رد: طويلة، طويلة، قصيرة":e?"هدول ومضات لولو. احكيلها إياهم، واسألها عن ومضاتك":"هدول ومضات حمود. احكيله إياهم، واسأليه عن ومضاتك",null);if(H.has("door")){let u=Ke.stair;if(i.y<u[4]+.6)return s("اطلعوا درج المنارة سوا",[u[5]+u[2]*Math.sin(u[0]),u[4],u[6]+u[2]*Math.cos(u[0])],"الدرج",{r:1.6});let h=u[0]+Math.min(1,(i.y-u[4])/u[3]+.09)*u[1]*6.2832;return s("كمّلوا لفوق. لما يهبّ الليل، لازقوا ببعض",[u[5]+u[2]*Math.sin(h),Math.min(u[4]+u[3],i.y+1.4),u[6]+u[2]*Math.cos(h)],"لفوق",{nt:1})}if(Ss()===4)return s("معكم الأربع جمرات. افتحوا باب المنارة",Ke.ldoor,"باب المنارة",{r:2.5});if(!H.has("met"))return e?t.x<4.2?s("خليك واقف. لولو جاية لعندك",[t.x,t.y,t.z],"لولو",{nt:1}):i.x>-2.5?s(zt==="solo"?"قنديلك ماسك الجسر. اضغط «بدّل» فوق، واقطع بلولو":"خليك واقف هون، قنديلك ماسك الجسر للولو",null):s("امشي لنص الجسر. قنديلك بيرجّعه",[0,2.15,86],"الجسر",{r:1}):i.x<8&&ft(t.x,t.z-86)>3.5?s(zt==="solo"?"لازم قنديل حمود. اضغط «بدّل» فوق، ووقّفه بنص الجسر":"استني حمود ييجي عالجسر ويضوّيه",null):i.x<8?s("الجسر رجع! اقطعي لعند حمود",[t.x,t.y,t.z],"حمود",{r:1}):s("روحي لحافة الجسر المكسور",[6.6,2.15,86],"الجسر",{r:1});let r=(u,h)=>s(e?`العتمة سادّة ${h}. لولو بتحرقها، رافقها`:`العتمة سادّة ${h}. قرّبي قنديلك منها واستني`,Ke.thorns[u],"العتمة",{r:3,bar:Be.burn[u]>.02?[Be.burn[u]/.84,"عم تنحرق"]:null});if(!H.has("t0"))return r("t0","البوابة");let o=Nr.find(u=>y0[u]===n&&!H.has("e_"+u))||Nr.find(u=>!H.has("e_"+u)),a=(u,h)=>s(`روحوا سوا عال${h0[o].slice(2)}. معكم ${Ss()} من 4 جمرات`,i.z>47?[0,5.1,42]:u,h0[o],i.z>47?{}:h);if(H.has(o==="town"?"khan":o)){let u=Ee.em[o];return s("الجمرة صحيت! وقفوا جنبها سوا وخدوها",[u[0],u[1]-1.2,u[2]],"الجمرة",{r:2})}if(o==="mill"){if(!H.has("t1"))return i.x>-62?a(Ke.thorns.t1,{r:3}):r("t1","الطلعة");(Be.st?Be.bas<.28:Be.bas>=.97)&&(Be.st=Be.st?0:1);let u=Be.st,h=Math.round(Be.bas*100),f=e?t.hold:i.hold,d=u?[Be.wh,"الدولاب"]:[Be.bas,`الحوض ${h}%`];return e?s(u?"الحوض تعبّى. وقّف قنديلك عند الكسر الثاني بالقناة":"وقّف قنديلك عند أول كسر بالقناة، والمي بتمشي",u?Ke.gap2:Ke.gap1,u?"الكسر الثاني":"الكسر الأول",{r:2.5,bar:d}):s(f?"ضلّي ماسكة الذراع":u?"الحوض تعبّى. اسحبي الذراع الثاني وضلّي ماسكة":"اسحبي ذراع الخزان وضلّي ماسكة",u?Ke.leverB:Ke.leverA,"الذراع",{bar:d})}if(o==="town"){if(n!==3&&i.y<7)return a([36,Ku,-50]);let u=-1,h=1e9;if(Ke.glyphs.forEach((v,x)=>{if(Ur.has(x))return;let g=ft(i.x-v[0],i.z-v[2])+Math.abs(i.y-v[1])*1.5;g<h&&(h=g,u=x)}),u<0)return s(e?"شفت اللوحات الأربع. احكوا لبعض، وركّبوا الرموز عالحجار. النقاط هي الترتيب":"شفتي اللوحات الأربع. احكوا لبعض، وركّبوا الرموز عالحجار. النقاط هي الترتيب",[47.2,Ku,-59],"باب الخان",{notes:1});let f=Ke.glyphs[u],d=Ur.size,m=(e?"عند كل لوحة بتشوف نقاط، ولولو بتشوف رمز":"عند كل لوحة بتشوفي رمز، وحمود بيشوف نقاط")+`. معك ${d} من 4`;return f[1]>12&&(i.y<13||ft(i.x-f[0],i.z-f[2])>9)?u===1?s("لوحة عالسطح. الدرج بيرجع بقنديل حمود، اطلعوا قراب",[40.6,Ku,-67.6],"الدرج",{r:1.4,notes:1}):s("لوحة عالسطح. درجات لولو الزرقا بتطلّعكم بالنط، قراب من بعض",[62.6,Ku,-32.9],"الدرجات",{r:1.4,notes:1}):s(m,[f[0]+Math.sin(f[3])*1.6,f[1]-1.2,f[2]+Math.cos(f[3])*1.6],"لوحة",{r:f[1]>12?2.6:1.4,notes:1})}if(o==="val"){if(!H.has("t2"))return n===4||ft(i.x+30,i.z+43)<16?r("t2","مدخل الوادي"):a(Ke.thorns.t2,{r:3.5});let u=H.get("vr",0),h=sh(u).length,f=H.get("_vi",[]).length,d=f?[f/h,`${f} من ${h}`]:null;return e?s(Ee.oudOn?"احكي للولو الرموز اللي فوق العازف، بالترتيب":"وقّف جنب العازف بنص الساحة",Ke.oud,"العازف",{r:3.6,bar:d}):s("حمود بيحكيلك الرموز، وانتي دقّي حجارها بالترتيب",[Ke.oud[0],Ke.oud[1],Ke.oud[2]],"الحجار",{r:6,bar:d})}if(i.y<15)return a([106,17,17]);if(i.y>29.5){let u=e?Ke.br1:Ke.br2;return s(ft(i.x-u[0],i.z-u[2])<2.3?e?"طوّل على زر القنديل بنفس اللحظة مع لولو":"طوّلي على زر القنديل بنفس اللحظة مع حمود":e?"روح لموقدك":"روحي لموقدك",u,"موقدك",{r:2,nt:1,bar:Be.br>.02?[Be.br,""]:null})}let l=i.y<17.4?0:Ke.plats.findIndex(u=>u[1]>i.y+.3);if(l<0)return s("اطلعوا الدرج لسطح القلعة",[97,30,11],"السطح",{nt:1});let c=Ke.plats[l];return s(c[3]==="past"?"الحجر الأصفر بيرجع لما حمود يقرّب. نطّوا وضلّكم قراب":c[3]==="secret"?"الحجر الأزرق بيبيّن لما لولو تقرّب. نطّوا وضلّكم قراب":"اطلعوا القلعة: نطّوا حجر حجر، أو طيروا",[c[0],c[1],c[2]],l?"نطّ لهون":"أول حجر",{r:2.3,nt:l>0})}var A0=()=>oh().t,Uo=Pn(),f0="";function eb(i){let e=me[he],t=oh(),n=t.at,s=n?ft(e.x-n[0],e.z-n[2]):0,r=!!n&&!bt&&!bs&&!e.down,o=he==="h"?[1,.68,.28]:[.42,.85,1];th.up(i,e,n,t.r,o,r&&!t.nt&&s>3.5);let a=Se("#mk"),l=r&&s>Math.min(2.2,t.r+.4);if(a.classList.toggle("on",l),!l)return;let c=document.body.clientWidth,u=document.body.clientHeight;Uo.set(n[0],n[1]+(s>12?2.2:1.5),n[2]).applyMatrix4(yt.matrixWorldInverse);let h=Uo.z>-.2,f,d;h?(f=Uo.x>0?9:-9,d=-.2):(Uo.applyMatrix4(yt.projectionMatrix),f=Uo.x,d=Uo.y);let m=1-124/c,v=qt(f,-m,m),x=qt(d,-.12,.5),g=Math.abs(f)>m||h,y=(v*.5+.5)*c,S=Math.max((.5-x*.5)*u,t.notes&&y>c*.5?168:0);a.style.transform=`translate(${y}px,${S}px) translate(-50%,-100%)`,a.lastElementChild.style.transform=g?`rotate(${v>0?-90:90}deg)`:"";let M=`${t.lab} ${Math.round(s)} م`;M!==f0&&(f0=M,a.firstElementChild.textContent=M)}var d0="";function tb(i){let e=Se("#gb"),t=!!i.bar&&!bt;e.classList.toggle("on",t),t&&(e.querySelector("span").textContent=i.bar[1],e.querySelector("i").style.width=qt(i.bar[0],0,1)*100+"%");let n=Se("#nt"),s=!!i.notes&&!bt;if(n.classList.toggle("on",s),!s)return;let r=he+zt+H.gen+[...Ur].join();r!==d0&&(d0=r,n.innerHTML="",Ke.glyphs.forEach((o,a)=>{let l=document.createElement("div"),c=Ur.get(a)||"";if(l.append("لوحة "+"أبجد"[a]),c.includes("l")){let h=document.createElement("canvas");h.width=h.height=60;let f=h.getContext("2d");f.strokeStyle="#7fd4f2",Ar(f,Dr[a].s,30,30,30),l.append(h)}let u=document.createElement("b");u.textContent=c.includes("h")?"•".repeat(Dr[a].n+1):c?"":"؟",l.append(u),n.append(l)}))}var Nt={flew:0,i:+(Bt.g("hon_tut")||0),look:0,lamp:0,w:0,t:0,el:""};function nb(i){let e=me[he],t=[["حرّك إبهامك الشمال: قليل بتمشي، ولآخره بتركض","#joy",()=>Nt.w>3],["اسحب إصبعك على يمين الشاشة لتشوف حواليك","",()=>Nt.look>80||Nt.t>14],["اضغط زر القنديل: بيقوى ضوّك","#blamp",()=>Nt.lamp||Nt.t>14],["امشي على الأسهم المضوية، بتوصّلك للمطلوب","",()=>Nt.t>6]];!bt&&!Se("#banner").classList.contains("on")&&(Nt.w+=e.spd*i,Nt.t+=i);let n=t[Nt.i],s=Se("#tut"),r="",o="";if(n&&!bt&&!bs&&!Se("#banner").classList.contains("on")&&(n[2]()&&Nt.t>1?(Nt.i++,Nt.t=0,Nt.look=Nt.lamp=Nt.w=0,Bt.s("hon_tut",Nt.i),Je.ui()):(r=he==="l"?n[0].replace("حرّك","حرّكي").replace("اسحب ","اسحبي ").replace("اضغط","اضغطي").replace(/^امشي/,"امشي"):n[0],o=n[1])),!n&&!bt&&!bs&&!Bt.g("hon_fly")&&dl(e)&&!Se("#banner").classList.contains("on")?Nt.flew>=3?(Bt.s("hon_fly",1),Je.ok()):(r=e.gr?"صرتوا تطيروا! اضغط نط، وضلّك تضغط وانت بالهوا":"كمان! كل ضغطة بترفعك وبتدفعك. طوّل على الزر بتنزل عالهدا",he==="l"&&(r=r.replace("اضغط نط، وضلّك تضغط وانت","اضغطي نط، وضلّك تضغطي وانتي").replace("طوّل","طوّلي").replace("بتنزل ","بتنزلي ")),o="#bjump"):!n&&!Nt.sh&&(Nt.st>0?(r="ظل قريب! وقفوا الاثنين جنبه، بقنديلين بيتحرر. لا تخلّوه يلمسكم",(Nt.st-=i)<=0&&(Nt.sh=1,Bt.s("hon_sh",1))):!Bt.g("hon_sh")&&H.has("met")&&!bt&&Qi.some((a,l)=>!H.has("s"+l)&&ft(a.x-e.x,a.z-e.z)<12)&&(Nt.st=7)),r!==Nt.tx&&(Nt.tx=r,r&&(s.textContent=r),s.classList.toggle("on",!!r)),o!==Nt.el&&(document.querySelectorAll(".pu").forEach(a=>a.classList.remove("pu")),o&&Se(o).classList.add("pu"),Nt.el=o),H.has("t0")&&!H.has("khan"))for(let a of Go()){let l=me[a];Zs(l)&&Ke.glyphs.forEach((c,u)=>{if(ft(l.x-c[0],l.y+1.2-c[1],l.z-c[2])<4.6&&Math.sin(c[3])*(l.x-c[0])+Math.cos(c[3])*(l.z-c[2])>.2){let h=Ur.get(u)||"";h.includes(a)||(Ur.set(u,h+a),Je.ui())}})}}var ib=()=>{let i=Hs.filter((e,t)=>!H.has("L"+t)).length;return i?i===1?"ضل رسالة وحدة ما قريتوها":i===2?"ضل رسالتين ما قريتوهم":`ضل ${i} رسايل ما قريتوها`:"اقعدوا وين ما بدكم"};function ah(i,e,t={}){bt={t:0,dur:e,keys:i,on:t,done:!1},document.body.classList.add("cine");for(let n of Go())me[n].hold=0,me[n].flare=!1;It.x=It.y=0}function Kd(){if(!bt)return;let i=bt;bt=null,document.body.classList.remove("cine"),Se("#cap").classList.remove("on"),i.on.end&&i.on.end()}var sb=i=>{let e=Se("#cap");if(!i)return e.classList.remove("on");e.textContent!==i?(e.classList.remove("on"),setTimeout(()=>{e.textContent=i,e.classList.add("on")},220)):e.classList.add("on")};function rb(i){let e=bt;e.t+=i;let t=e.keys,n=0;for(;n<t.length-2&&e.t>t[n+1][0];)n++;let s=t[n],r=t[Math.min(n+1,t.length-1)],o=qt((e.t-s[0])/Math.max(.01,r[0]-s[0]),0,1),a=s[3]?o:o*o*(3-2*o);if(Ce.p.set(...s[1]).lerp(Pn(...r[1]),a),Ce.l.set(...s[2]).lerp(Pn(...r[2]),a),e.on.caps){let l="";for(let[c,u,h]of e.on.caps)e.t>=c&&e.t<u&&(l=h);sb(l)}e.on.tick&&e.on.tick(e.t,i),e.t>=e.dur&&Kd()}function p0(){let i=he,e=i==="h"?-1:1;ah([[0,[0,60,150],[0,26,-60]],[6,[0,26,118],[0,14,-40]],[9.5,[e*14,7,104],[e*20,3,90]],[13,[e*25.5,3.9,96.5],[e*21,3,91]]],13,{caps:[[.6,3,Gs.intro[0]],[3,6,Gs.intro[1]],[6.2,9,Gs.intro[2]],[9.2,12.6,Gs.intro[3]]],end:()=>{H.set("i_"+i,1),ko(Ni[i],i==="h"?"قنديلك بيرجّع اللي راح":"قنديلك بيكشف المخبّى")}})}function ob(i){let e=Ee.emb[i],t=e.bas;bt||ah([[0,[t.x*1.5,9.2,30+(t.z-30)*1.5+2],[t.x,7.6,t.z]],[3,[t.x*1.9,11,30+(t.z-30)*1.9+3],[0,14,-30]],[6,[t.x*2.1,13,30+(t.z-30)*2.1+3],[0,26,-80]]],6.2)}function ab(){let i=Ke.gal;Je.gust(),ah([[0,[6.5,i[1]+1.2,i[2]-1],[1,i[1]-14,-150]],[3.4,[6.8,i[1]+1.5,i[2]-4],[0,i[1]+1,-150]],[8,[-2.5,i[1]+2.4,i[2]-6.6],[0,i[1]-3,-150]]],8,{caps:[[.5,3.4,"هاد هو. الليل كله."],[3.6,7.6,"من سنين وهو يضوّي ومحدا بيرد."]],end:()=>{Ce.yaw=Math.PI,Ce.pitch=.02,ko("ردّوا عليه","اضغطوا القنديل: قصيرة أو طويلة")}})}function lb(){rh(),Je.final();let i=Ke.gal,e=0,t=0;ah([[0,[4,i[1]+2.2,i[2]-3],[0,i[1]-2,-150]],[5,[1,i[1]+3,i[2]-5.5],[0,i[1]-2,-150]],[5.01,[26,44,-80],[0,32,-113]],[13,[60,52,-30],[0,28,-113]],[14,[70,40,80],[-10,8,-20]],[22,[-20,34,120],[0,6,-20]],[27,[6.5,4.6,93],[0,3.2,86]],[36,[3.4,3.9,90.2],[0,3.3,86]],[41,[2.6,5.6,93.5],[0,7,40]]],41,{caps:[[.4,3,"أنا هون."],[3.2,5.8,"أنا هون."],[7,12.5,"وطلعت الشمس."],[23.5,28,"سالم ما كان ضايع."],[28.2,32.5,"كان بس يستنى حدا يرد عليه."],[33,40,"أنا هون."]],tick:n=>{n>26&&!e&&(e=1),Ee.gh.salem.S.show=Ee.gh.najma.S.show=n>24},end:()=>{Ee.gh.salem.S.show=Ee.gh.najma.S.show=!0,H.has("w_"+he)?C0():(Se("#wish").classList.add("on"),Se("#wt").textContent=`اكتب لـ${Ni[Yt[he]]} سطر واحد`.replace("اكتب",he==="h"?"اكتب":"اكتبي"))}})}function R0(){let i=H.get("w_"+he),e=H.get("w_"+Yt[he]),t=Se("#wish");i&&(e||zt==="solo")?(t.classList.remove("on"),H.has("end")&&!bt&&C0()):i&&(Se("#wform").style.display="none",Se("#wt").textContent=`بنستنى سطر ${Ni[Yt[he]]}…`)}function C0(){let i=Se("#cred"),e=Math.round(H.get("n_t",$i.t)/60);Se("#cw").innerHTML="";for(let t of["h","l"]){let n=H.get("w_"+t);if(!n)continue;let s=document.createElement("p");s.className=t;let r=document.createElement("small");r.textContent=Ni[t];let o=document.createElement("q");o.textContent=n,s.append(r,o),Se("#cw").append(s)}Se("#cs").textContent=`${e} دقيقة سوا · ${H.get("n_res",0)} مرات ضوّيتوا قنديل بعض · ${Qi.filter((t,n)=>H.has("s"+n)).length} ظلال رجعوا ناس · ${Hs.filter((t,n)=>H.has("L"+n)).length} رسايل من 7`,i.classList.add("on")}function cb(){let i=Math.sin(Ce.yaw),e=Math.cos(Ce.yaw),t=It.x,n=It.y,s=Math.min(1,ft(t,n));return s<.05?[0,0,0]:(t/=ft(It.x,It.y),n/=ft(It.x,It.y),[i*n-e*t,e*n+i*t,s])}var m0=0,g0=0,il=0;function P0(i){Ks+=i,Re.uTime.value+=i;let e=me[he];bt&&rb(i);for(let t of["h","l"])me[t].kneel=!1;if(!BS){il=Math.max(0,il-i),It.jump&&(il=.22,It.jump=0);let[t,n,s]=bt||bs?[0,0,0]:cb();s>.3&&e.sit>=0&&(e.sit=-1);let r=e.vy;cl(e,t,n,s,i,il>0&&!bt),e.vy>r+1&&(il=0),e.shove>0&&(e.shove-=i),ji&&(ji.up(i,zt==="solo"?[e,Bn()]:[e],(o,a)=>H.set("_o"+o,a)),ji.rub>0&&(c0-=i)<=0&&(c0=.16,Je.scrape()));{let o=Bn(),a=e.x-o.x,l=e.z-o.z,c=ft(a,l);if(H.has("met")&&!e.hand&&!o.hand&&!e.down&&!o.down&&e.gr&&e.sit<0&&o.sit<0&&!e.hold&&e.y<17&&c<.62&&c>.01&&Math.abs(e.y-o.y)<1){let u=Math.min(1,i*8)*(.62-c);e.x+=a/c*u,e.z+=l/c*u,Et.push(e,.3)}}if(e.hand||Bn().hand){let o=Bn(),a=ft(o.x-e.x,o.z-e.z);if(a>1.5&&a<5){let l=(a-1.5)*Math.min(1,i*3)*.5;e.x+=(o.x-e.x)/a*l,e.z+=(o.z-e.z)/a*l,Et.push(e,.3)}}if(zt==="solo"?XS(Bn(),e,i):db(Bn(),i),e.sit>=0){let o=T0[e.sit],a=Bn().sit===e.sit&&he==="l"?.8:-.2,l=Math.cos(o[3]),c=Math.sin(o[3]);e.x=o[0]+l*a+c*.1,e.z=o[2]-c*a+l*.1,e.y=o[1]-.5,e.yaw=o[3],e.vx=e.vz=0}e.hold&&!It.act&&!(zt==="solo"&&e.latch)&&(e.hold=0);for(let o of["h","l"]){let a=me[o];a.flare&&(a.ft+=i),a.lamp+=((a.down?0:1)-a.lamp)*Math.min(1,i*5)}ub(),QS(i),JS(i),$S(i),nb(i)}en&&(m0-=i)<=0&&(m0=.083,hb()),(g0-=i)<=0&&(g0=8,Ho())}function ub(){let i=Et.L;for(let e of["h","l"]){let t=me[e],n=Zs(t);i[e]={x:t.x,y:t.y+1.2,z:t.z},i["r"+e]=n?Ig*(t.flare?1.12:1):0}for(let e of["t0","t1","t2"])H.has(e)?Et.gone.add("thorn:"+e):Et.gone.delete("thorn:"+e);for(let e of["khan","door"])H.has(e)?Et.gone.add("g:"+e):Et.gone.delete("g:"+e)}function hb(){let i=me[he],e=n=>Math.round(n*100)/100,t=[e(i.x),e(i.y),e(i.z),e(i.yaw),e(i.vx),e(i.vz),(i.gr?1:0)|(i.down?2:0)|(i.flare?4:0)|(i.hand?8:0)|(i.fly?16:0)|(i.flp>.7?32:0),i.sit,i.hold||0];gl()&&t.push(Qi.map(n=>[e(n.x),e(n.z),e(n.hp)]).flat()),en.send("p",t)}function fb(i){let e=me[Yt[he]];e.t={x:i[0],y:i[1],z:i[2],yaw:i[3],vx:i[4],vz:i[5],at:performance.now()},(!e.seen||ft(e.x-i[0],e.z-i[2])>7)&&(e.x=i[0],e.y=i[1],e.z=i[2],e.seen=!0);let t=i[6],n=!!(t&4);e.gr=!!(t&1),e.down=!!(t&2),n!==e.flare&&(e.flare=n,n&&(e.ft=0,Je.flare(e.w))),e.hand=!!(t&8),e.fly=!!(t&16),t&32&&(e.flp=1),e.sit=i[7],e.hold=i[8]||0,i[9]&&!gl()&&Qi.forEach((s,r)=>{s.net=i[9].slice(r*3,r*3+3)})}function db(i,e){let t=i.t;if(!t)return;let n=Math.min(.25,(performance.now()-t.at)/1e3),s=1-Math.exp(-12*e),r=t.x+t.vx*n,o=t.z+t.vz*n,a=i.x,l=i.z;i.x+=(r-i.x)*s,i.z+=(o-i.z)*s,i.y+=(t.y-i.y)*s,i.yaw+=Ys(t.yaw,i.yaw)*s,i.flp=Math.max(0,i.flp-e*2.6),i.vx=t.vx,i.vz=t.vz,i.spd=i.spd*.8+Math.min(6,ft(i.x-a,i.z-l)/Math.max(e,.001))*.2}function Ho(){if(!Wn)return;let i=me[he];if(i.safe&&H.set("p_"+he,i.safe.map(t=>Math.round(t*10)/10)),zt==="solo"&&Bn().safe&&H.set("p_"+Yt[he],Bn().safe.map(t=>Math.round(t*10)/10)),gl()&&!H.has("end")&&H.set("n_t",Math.round(H.get("n_t",0)+$i.t-($i.sv||0))),$i.sv=$i.t,!H.dirty)return;H.dirty=!1;let e=H.save();Bt.s(zt==="solo"?"hon_solo":"hon_on",JSON.stringify(e)),en&&zt==="on"&&en.save(()=>H)}var dn=Pn(),sl=Pn(),rl=Pn(),Od=0,Zu=0,Bd=0,pl=0,ol=0,Ju=0,al=0,zd=0,qs=0,Fo=0;function kd(i){let e=me[he];for(let o of["h","l"]){let a=me[o],l=a.a,c=me[Yt[o]];l.o.position.set(a.x,a.y,a.z),l.o.rotation.order="YXZ",l.o.rotation.y=a.yaw;{let d=a.fly&&!a.gr?1:0,m=Math.min(1,a.spd/7.6),v=d*(m*.95+.12-a.flp*.25),x=Ys(Math.atan2(a.vx,a.vz),a.yaw),g=d*qt(-Ys(a.yaw,a.yw0??a.yaw)/Math.max(i,.01)*.28,-.6,.6),y=Math.min(1,i*5);a.yw0=a.yaw,a.pit+=(v-a.pit)*y,a.bank+=(g-a.bank)*y,l.o.rotation.x=a.pit,l.o.rotation.z=a.bank,l.o.position.y+=(1-Math.cos(a.pit))*.95;let S=Math.sin(a.pit)*.95;l.o.position.x-=Math.sin(a.yaw)*S,l.o.position.z-=Math.cos(a.yaw)*S}let u=null;if(a.hold){let d=Ke["lever"+a.hold];u=Pn(d[0],d[1]+1.3,d[2]),a.yaw+=Ys(Math.atan2(d[0]-a.x,d[2]-a.z),a.yaw)*.2}else a.hand||c.hand?u=Pn((a.x+c.x)/2,(a.y+c.y)/2+.85,(a.z+c.z)/2):a.kneel&&c.down?u=Pn(c.x,c.y+.5,c.z):a.shove>0&&a.gr&&(u=Pn(a.x+Math.sin(a.yaw)*.7+Math.cos(a.yaw)*.15,a.y+.95,a.z+Math.cos(a.yaw)*.7-Math.sin(a.yaw)*.15));let h=qt(Ys(Math.atan2(c.x-a.x,c.z-a.z),a.yaw),-1,1)*(Ts(a,c)<6&&a.spd<.5?1:0);l.update(i,{v:a.sit>=0||a.fly&&!a.gr?0:a.spd,fly:a.fly&&!a.gr,flap:a.flp,pitch:a.pit,air:!a.gr&&!a.fly&&a.y-Et.ground(a.x,a.z,a.y)>.25,down:a.down,sit:a.sit>=0,kneel:a.kneel,reach:u,look:h,flare:a.flare}),l.o.updateMatrixWorld(!0),l.bp("hold_r",o==="h"?sl:rl);let f=o==="h"?sl:rl;a.lan.up(i,f,a.lamp*(a.flare?1.9:1),a.spd*.5),f.y-=.2,a.cape.update(i,l,null,1+Fo*4+(a.fly?a.spd*.35:0)),a.bl.position.set(a.x,Et.ground(a.x,a.z,a.y+.1)+.02,a.z),a.bl.material.uniforms.uK.value=qt(1-(a.y-a.bl.position.y)*.4,0,1)*(Mn>1?.6:1),o===he&&a.gr&&a.spd>.6&&!a.down&&(a.stepT+=i*a.spd,a.stepT>(a.spd>2.4?1.35:.72)&&(a.stepT=0,Je.step(a.y<2.2||ft(a.x,a.z-30)<16)))}let t=1+.05*Math.sin(Re.uTime.value*11)+.04*Math.sin(Re.uTime.value*17.3),n=o=>o.lamp*(o.flare?1.7:1)*t;Re.uLH.value.set(sl.x,sl.y,sl.z,n(me.h)),Re.uLL.value.set(rl.x,rl.y,rl.z,n(me.l)),Re.uRH.value+=(Et.L.rh-Re.uRH.value)*Math.min(1,i*8),Re.uRL.value+=(Et.L.rl-Re.uRL.value)*Math.min(1,i*8),["h","l"].forEach((o,a)=>{let l=me[o].a;l.bp("head",dn),Re.uCB.value[a].set(dn.x,dn.y,dn.z,0),l.bp("foot_l",dn);let c=dn.x,u=dn.y,h=dn.z;l.bp("foot_r",dn),Re.uCA.value[a].set((c+dn.x)/2,(u+dn.y)/2+.16,(h+dn.z)/2,0)}),bt&&H.has("end")&&bt.t>13.95&&(Re.uLH.value.set(0,3.4,86,1.1),Re.uRH.value=10),a0=H.has("end")?bt&&bt.t<5?.58:1:H.has("top")?.58:Ss()*.13,Lr+=qt(a0-Lr,-i*.5,i*(H.has("end")?.07:.05)),$f(Lr),Je.S.day=Lr,Ud.forEach((o,a)=>{let l=Nr.find(u=>y0[u]===a),c=a===0?.8:a===1?.55+Ss()*.11:a===6?Ss()===4?1:.35:H.has("e_"+l)?1.05:.38;Ud[a]+=(c-o)*Math.min(1,i*.8),Re.uWarm.value[a]=Ud[a]});let s=di>=0?di<2.6?di/2.6:1-(di-2.6)/1.8:0;Fo+=(s-Fo)*Math.min(1,i*6),Re.uGust.value=Fo,Se("#gust").style.opacity=Fo*(me[he]&&hl(me[he])?.85:.3),ji.draw(),ws.u.uPx.value=ni.domElement.height/390,ws.up(i),Je.fly(e.fly&&!e.gr?qt(ft(e.spd,e.vy)/8,.1,1):0),pb(i),mb(i),eb(i),Gt.updateTrees(yt,i),Ms&&Ms.up(yt.position,0,(o,a,l)=>Et.solid(o,a+.25,l,.05)),ul.up(Pn(me.h.x,me.h.y+1.05,me.h.z),Pn(me.l.x,me.l.y+1,me.l.z),yt.position,H.has("met")&&Ts(me.h,me.l)>3&&!bt&&(zt==="solo"||!!me[Yt[he]].seen)),ul.m.visible&&(ul.m.material.uniforms.uA4.value=.75);let r=0;Qi.forEach((o,a)=>{H.has("s"+a)||(r=Math.max(r,1-ft(e.x-o.x,e.z-o.z)/13))}),(di>=0||H.has("top")&&!H.has("end"))&&(r=Math.max(r,.6)),Je.tick(qt(1-(Gt.groundY(e.x,e.z)-2)/10,.1,1)*qt(ft(e.x,e.z)/110,.35,1),qt(e.y/30,.05,.6)+Fo*.6,H.has("met")?r:0),(pl-=i)<=0&&(pl=.12,gb())}function pb(i){let e=Re.uTime.value,t=(u,h,f,d)=>{u[h]+=(f-u[h])*Math.min(1,i*d)};for(let u of Gt.ghosts)if(u.t==="thorn")u.m.material.uniforms.uBurn.value=Be.burn[u.name],u.m.visible=Be.burn[u.name]<1;else{let h=Math.min(u.c.distanceTo(yt.position),999)-u.r;u.m.visible=h<52}Ee.khan.open+=((H.has("khan")?1:0)-Ee.khan.open)*Math.min(1,i*1.2),Ee.khan.set(Ee.khan.open),Ee.ldoor.open+=((H.has("door")?1:0)-Ee.ldoor.open)*Math.min(1,i*.9),Ee.ldoor.set(Ee.ldoor.open),Ee.dials.forEach((u,h)=>{let f=H.get("d"+h,h%6),d=-Math.PI/2-(f*Math.PI/3+Math.PI/6);u.cur+=Ys(d,u.cur)*Math.min(1,i*7),u.rotation.y=u.cur,t(u.top.material,"opacity",H.has("khan")?.9:0,3)}),Ee.glyphs.forEach(u=>{u.sym.material.uniforms.uRead.value=he==="l"?1:0,u.num.material.uniforms.uRead.value=he==="h"?1:0}),Ee.stones.forEach(u=>{u.hit=Math.max(0,u.hit-i*1.4),u.gl.material.opacity=u.hit*.9,u.f.forEach(h=>h.material.uniforms.uRead.value=he==="l"?1:0)});for(let u of Ee.far)u.visible=ft(u.position.x-yt.position.x,u.position.z-yt.position.z)<62;let n=Ee.gh.oud,s=Zs(me.h)&&ju(me.h,Ke.oud)<6.2&&H.has("t2"),r=!H.has("e_val")&&(s||H.has("val"))?1:0;if(Ee.oudOn=s&&!H.has("val"),Ee.oudOn){ol-=i;let u=sh(H.get("vr",0));if(ol<=0)if(Ju>=u.length)Ju=0,ol=2.4,Ee.note.material.opacity=0;else{let h=u[Ju++];ol=.95,(he==="h"||zt==="solo")&&Je.oudn(h),Ee.note.material.map=Ee.noteT[h],Ee.note.material.needsUpdate=!0,Ee.note.position.set(Ke.oud[0],Ke.oud[1]+2.1,Ke.oud[2]),Ee.note.material.opacity=he==="h"?1:0}Ee.note.position.y+=i*.35,Ee.note.material.opacity=Math.max(0,Ee.note.material.opacity-i*.85)}else ol=.8,Ju=0,Ee.note.material.opacity=0;n.S.want=r;for(let u in Ee.gh){let h=Ee.gh[u],f=u==="oud"?r:h.S.show?1:0;h.al+=(f-h.al)*Math.min(1,i*1.6),h.o.visible=h.al>.01,h.o.visible&&(h.update(i,h.S),h.o.traverse(d=>{d.isMesh&&d.material.uniforms.uA&&(d.material.uniforms.uA.value=h.al)}))}Ee.oudm.uniforms.uA2.value=n.al,Ee.w0.value=Be.f0,Ee.w1.value=Be.f1,Ee.basin.position.y=Ee.basinY-.75+.62*Be.bas,Ee.fall.material.uniforms.uF.value+=((Be.f1>.97?1:0)-Ee.fall.material.uniforms.uF.value)*Math.min(1,i*3),Be.wsp+=((Be.f1>.97?1.3:0)-Be.wsp)*Math.min(1,i*.9),Ee.wheel.r.rotation.z-=Be.wsp*i,["A","B"].forEach((u,h)=>{let f=me.h.hold===u||me.l.hold===u,d=Ee.lev[h].a;d.rotation.z+=((f?.75:-.6)-d.rotation.z)*Math.min(1,i*6)});let o=Ss();Nr.forEach((u,h)=>{let f=Ee.emb[u],d=H.has("e_"+u),m=H.has(u==="town"?"khan":u);f.visible=m&&!(H.has("door")&&d),d?(f.position.lerp(f.bas,Math.min(1,i*1.5)),f.position.distanceTo(f.bas)>40&&!bt&&f.position.copy(f.bas)):(f.position.copy(f.home),f.position.y+=Math.sin(e*1.7)*.12),f.up(e+h);let v=Ee.beam[u].material.uniforms.uA3;v.value+=((H.has("met")&&!d?1:0)-v.value)*Math.min(1,i),Ee.beam[u].visible=v.value>.02,Ee.sock[h].visible=H.has("door")||!1,Ee.sock[h].up(e+h)});{let u=Ee.beam.door.material.uniforms.uA3;u.value+=((o===4&&!H.has("door")?1.3:0)-u.value)*Math.min(1,i),Ee.beam.door.visible=u.value>.02}Ee.br.forEach((u,h)=>t(u.material,"opacity",H.has("cas")?.95:Be.br*.8,5));let a=H.has("end")?1:0;Ee.rk=(Ee.rk||0)+(a-(Ee.rk||0))*Math.min(1,i*.8),Ee.setRay(Ee.rk*(1-Lr*.6)),Ee.ray.rotation.y+=i*.35,Qi.forEach((u,h)=>{let f=u.m;f.visible=H.has("met")&&u.die<1&&ft(u.x-yt.position.x,u.z-yt.position.z)<60,f.position.set(u.x,u.y+.12+Math.sin(e*1.4+h)*.08,u.z),f.u.uDie.value=u.die,f.u.uHit.value=u.lit*(1.1-u.hp+.15),f.visible&&f.scale.setScalar(1)});let l=H.has("top")&&!(H.has("end")&&qs<=.01)?1:0,c=H.has("end");if(qs=qt(qs+(l&&!c?i/3:-i/6),0,1),Ee.night.visible=qs>.01,Ee.nl.visible=qs>.3,Ee.night.visible){Ee.night.position.y=-26+26*Math.min(1,qs*1.1),Ee.night.u.uDie.value=c?1-qs:0;let u=.12;if(H.has("top")&&!c&&!bt){let h=H.get("nr",0);al+=i;let f=h>=2?"":qd(h)[Yt[he]],d=.8,m=!1,v=-1;for(let x=0;x<f.length;x++){let g=f[x]==="L"?1.05:.28;al>=d&&al<d+g&&(m=!0,v=x),d+=g+.5}m?(u=1,zd!==v&&(zd=v,Je.night(f[v]==="L"))):al>d+2.2&&(al=0,zd=-1)}c&&(u=1),Ee.nl.scale.setScalar(4+u*20),Ee.nl.material.opacity=.25+u*.75}Ee.paper.forEach((u,h)=>{u.visible=!H.has("L"+h),u.rotation.y=e*.8,u.position.y=u.b+Math.sin(e*1.5+h)*.07})}function mb(i){let e=me[he];if(bt)yt.position.copy(Ce.p),yt.lookAt(Ce.l),Ce.k=0;else{let t=1-Math.exp(-16*i),n=Ce.gx*t,s=Ce.gy*t;if(Ce.gx-=n,Ce.gy-=s,Ce.yaw-=n,Ce.pitch=qt(Ce.pitch+s,-.5,1.05),Ce.dragT-=i,Ce.dragT<=0&&e.spd>1&&It.y>.25){let b=Ys(e.yaw,Ce.yaw);Math.abs(b)<1.35&&(Ce.yaw+=Math.sin(b)*.5*i)}me[he].sit>=0&&Ce.dragT<=0&&(Ce.yaw+=i*.04),Ce.fk+=((e.fly&&!e.gr?.35+.65*Math.min(1,e.spd/7.5):0)-Ce.fk)*Math.min(1,i*2.6),Ce.dip+=(0-Ce.dip)*Math.min(1,i*7),Ce.roll+=(Ce.fk*e.bank*.16-Ce.roll)*Math.min(1,i*4),e.gr&&e.spd>.6&&(Ce.bob+=i*e.spd*2.3);let r=(yt.aspect>1.6?56:64)+Ce.fk*12;Math.abs(r-yt.fov)>.05&&(yt.fov=r,yt.updateProjectionMatrix());let o=(e.down?.7:1.55)-Ce.dip+Math.sin(Ce.bob)*.018*Math.min(1,e.spd/3),a=e.x,l=e.y+o,c=e.z,u=Math.cos(Ce.pitch),h=-Math.sin(Ce.yaw)*u,f=Math.sin(Ce.pitch),d=-Math.cos(Ce.yaw)*u,m=-Math.cos(Ce.yaw)*.42,v=Math.sin(Ce.yaw)*.42;Ce.sy=Ce.sy===void 0||Math.abs(Ce.sy-l)>5?l:Ce.sy+(l-Ce.sy)*Math.min(1,i*9);let x=H.has("top")&&!H.has("end")&&e.y>30?6:Ce.d+Ce.fk*2.6,g=.5;for(let b=.5;b<=x&&!Et.solid(a+m*Math.min(1,b)+h*b,Ce.sy+f*b,c+v*Math.min(1,b)+d*b,.22);b+=.22)g=b;Ce.cd=Ce.cd===void 0?g:g<Ce.cd?Ce.cd+(g-Ce.cd)*Math.min(1,i*18):Ce.cd+(g-Ce.cd)*Math.min(1,i*3.5);let y=Ce.cd,S=a+m*Math.min(1,y)+h*y,M=Math.max(Ce.sy+f*y,.25),w=c+v*Math.min(1,y)+d*y;Ce.k=Math.min(1,Ce.k+i*1.2),yt.position.set(S,M,w),dn.set(a+m,Ce.sy+.05,c+v),yt.lookAt(dn.x-h*6,dn.y-f*6,dn.z-d*6),Math.abs(Ce.roll)>.002&&yt.rotateZ(Ce.roll),me[he].a.o.visible=y>.75,me[he].cape.m.visible=y>.75}yt.updateMatrixWorld(),Re.uCam.value.copy(yt.position)}var x0="";function gb(){let i=me[he],e=Bn(),t=bt||bs?null:Yd(i);zS=t,Se("#bact").classList.toggle("on",!!t),t&&(Se("#bact span").textContent=i.hold?"ماسك":t.label);let s=oh(),r=s.t;if(tb(s),r!==x0){x0=r;let h=Se("#obj");h.classList.remove("on"),setTimeout(()=>{h.textContent=r,h.classList.add("on")},260)}let o=Ts(i,e),a=zt==="solo"||en&&en.online();Se("#bhand").classList.toggle("on",H.has("met")&&o<2.6&&!i.down&&!e.down&&!bt);{let h=Se("#bjump"),f=dl(i),d=f&&(!i.gr||i.fe<fl-.1);h.classList.toggle("fl",d),h.style.setProperty("--e",Math.round(i.fe/fl*100)),Se("#jl").textContent=f&&!i.gr?"طير":"نط"}Se("#bhand").classList.toggle("held",i.hand||e.hand),Se("#pn").textContent=Ni[Yt[he]],Se("#pd").textContent=a?e.down?"قنديلها مطفي".replace("ها",he==="h"?"ها":"ه"):o>12?Math.round(o)+" م":"جنبك":"مش موجود"+(he==="h"?"ة":""),Se("#pdot").className=a?e.down?"dn":"ok":"",Se("#pt").classList.toggle(he==="h"?"l":"h",!0),Se("#bswap").style.display=Se("#bfol").style.display=zt==="solo"?"":"none",zt==="solo"&&(Se("#bfol span").textContent=e.fol?"استنى":"تعال"),Se("#rv").classList.toggle("on",i.down||e.down&&o<2),Se("#rvf").style.width=qt((i.down?i.rv||0:e.rv||0)/2*100,0,100)+"%";let l=Se("#sig"),c=H.has("top")&&!H.has("end")&&!bt;if(l.classList.toggle("on",c),c){let h=H.get("nr",0),f=h>=2?3:2+h,d=H.get("_e_"+he,""),m=H.get("_ok_"+he,-1)>=h,v="";for(let x=0;x<f;x++)v+=`<i class="${m?"f L":x<d.length?"f "+d[x]:""}"></i>`;l._h!==v&&(l._h=v,l.innerHTML=v)}let u=zt==="on"&&Wn&&!en.online();Se("#wait").classList.toggle("on",u&&!bs)}function nh(){if(zt!=="solo"||bt)return;let i=me[he];i.latch=!!i.hold,i.flare&&(i.flare=!1),he=Yt[he];let e=me[he];e.latch=!1,e.fol=!0,e.hold&&(e.hold=0),Ce.yaw=e.yaw,Ce.sy=void 0,Ce.cd=void 0,Je.ui(),pl=0,document.body.dataset.me=he,me.h.a.o.visible=me.l.a.o.visible=me.h.cape.m.visible=me.l.cape.m.visible=!0}function Hd(){for(let i of["h","l"]){let e=me[i],t=H.get("p_"+i)||b0(i);e.x=t[0],e.y=t[1],e.z=t[2],e.yaw=i==="h"?2.2:-2.2,e.vx=e.vy=e.vz=0,e.gr=!0,e.safe=[...t],e.down=!1,e.sit=-1,e.hold=0,e.hand=!1,e.fol=!0}Ce.yaw=me[he].yaw,Ce.sy=Ce.cd=void 0}function v0(){Dr=M0(),Ee.setGlyphs(Dr);for(let i of["t0","t1","t2"])Be.burn[i]=H.has(i)?1:0;Be.bas=Be.wh=Be.f0=Be.f1=0,Lr=H.has("end")?1:H.has("top")?.58:Ss()*.13,Qi.forEach((i,e)=>{i.x=i.hx,i.z=i.hz,i.hp=1,i.die=H.has("s"+e)?1:0,i.y=Et.ground(i.x,i.z,40),i.net=null}),qs=H.has("top")&&!H.has("end")?1:0,H.has("end")?Ee.gh.salem.S.show=Ee.gh.najma.S.show=!0:Ee.gh.salem.S.show=Ee.gh.najma.S.show=!1;for(let i of Nr)H.has("e_"+i)&&Ee.emb[i].position.copy(Ee.emb[i].bas);Ur.clear(),Be.st=0,ji.reset();for(let i of["h","l"])me[i].fly=!1;Se("#wform").style.display="",Se("#wish").classList.remove("on"),Se("#cred").classList.remove("on")}async function Gd(i){zt=i,Se("#menu").classList.remove("on"),Se("#loadb").classList.add("on"),H=new el(he),H.on=HS,H.onreset=()=>{Wn&&(v0(),Hd(),p0())};let e=Bt.g(i==="solo"?"hon_solo":"hon_on");if(e)try{H.merge(JSON.parse(e),!0)}catch{}if(i==="on"){en||(en=new Hu(Bt.g("mk_room"),he,{p:fb,kv:n=>{H.merge(n)},ev:n=>{n==="full"&&en.send("kv",H.full()),n==="unhand"&&(me[he].hand=me[Yt[he]].hand=!1)},online:(n,s)=>{n&&!s&&(en.send("kv",H.full()),Wn&&(zn(`${Ni[Yt[he]]} ${he==="h"?"وصلت":"وصل"}`),Je.hand())),n||(me[Yt[he]].seen=!1,me[Yt[he]].hold=0,me[Yt[he]].flare=!1)}})),H.out=n=>en.send("kv",n);let t=await Promise.race([en.load(),new Promise(n=>setTimeout(n,5e3,null))]);t&&H.merge(t,!0),setInterval(()=>{en.online()&&en.send("kv",H.full())},5e3)}v0(),Hd(),Wn=!0,document.body.classList.add("play"),document.body.dataset.me=he,Se("#loadb").classList.remove("on"),!H.has("i_"+he)&&!H.has("met")?p0():ko(Gs.title,A0()),H.has("end")&&!H.has("w_"+he)&&Se("#wish").classList.add("on"),ih("hon",`start ${i} ${he} lvl${Xn}`)}function ml(){let i=innerWidth,e=innerHeight,t=e>i&&matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("turn",t);let n=t?e:i,s=t?i:e;document.body.style.setProperty("--iw",i+"px"),document.body.style.width=n+"px",document.body.style.height=s+"px",Ce.turn=t,document.documentElement.style.setProperty("--s",qt(s/400,.72,1.25)),ni&&(ni.setPixelRatio(Ji),ni.setSize(n,s,!1),Li&&Li.size(),yt.aspect=n/s,yt.fov=n/s>1.6?56:64,yt.updateProjectionMatrix(),Qu&&(Qu.material.uniforms.uPx.value=s*Ji/390))}var xb=[{px:1,g:650,far:130,lod:20},{px:1.4,g:1500,far:170,lod:32},{px:2,g:2600,far:200,lod:46}];function Zd(i){Xn=qt(i,0,2);let e=xb[Xn];Ji=Math.min(e.px,devicePixelRatio||1),Gt.far=e.far,Gt.lod=e.lod,Ms&&(gn.remove(Ms.m),Ms.m.geometry.dispose()),Ms=Ug(gn,Gt,e.g),Li&&(Li.hide=[Ms.m,Qu,ws.m,ul.m,th.m],Li.set(Mn,Xn)),ml(),document.querySelectorAll("[data-g]").forEach(t=>t.classList.toggle("sel",+t.dataset.g===Xn))}var Oo=Pn();function Vd(){let i=Wn?me[he]:null;if(i){yt.getWorldDirection(Oo);let s=Xn?9:6;Oo.set(i.x+Oo.x*s,i.y,i.z+Oo.z*s)}else Oo.copy(yt.position);let e=yt.position,t=Gt.groundY,n=e.y<26&&!(i&&t(i.x,i.z)>9&&e.y>12&&!1);if(n){n=!1,yt.getWorldDirection(dn);let s=Math.atan2(dn.x,dn.z);for(let r=-2;r<3&&!n;r++)for(let o of[6,16,30,48])if(t(e.x+Math.sin(s+r*.3)*o,e.z+Math.cos(s+r*.3)*o)<-.2){n=!0;break}}Li.render(yt,Oo,Gt.water,n)}var Wd=0;function fi(i){if(requestAnimationFrame(fi),!ni||document.hidden)return;let e=(i-Wd)/1e3;Wd=i;let t=Math.min(.05,e);if(Wn){let n=Math.min(e,.15);for(;n>0;){let s=Math.min(n,.03333333333333333);P0(s),n-=s}kd(t)}else vb(t);if(Vd(),Od++,Zu+=e,Zu>3){let n=Od/Zu;Se("#fps").textContent=Math.round(n),n>54&&!fi.dn&&Wn&&Mn===3&&Ji<Math.min(1.7,devicePixelRatio||1)?(fi.up=(fi.up||0)+1)>=2&&(fi.up=0,Ji=Math.min(1.7,devicePixelRatio,Ji*1.15),ml()):fi.up=0,n<29&&e<1?++Bd>=(n<21?1:2)&&(Bd=0,fi.dn=1,Mn>1||Mn>0&&Ji<.8?(Mn=Math.max(Mn>1?1:0,Mn-(n<18?2:1)),Bt.s("hon_fx",Mn),Li.set(Mn,Xn)):Ji>.62?(Ji*=.84,ml()):Xn>0&&Zd(Xn-1)):Bd=0,!fi.sent&&Wn&&$i.t>15&&(fi.sent=1,ih("hon-fps",Math.round(n)+" px"+Ji.toFixed(2)+" l"+Xn+" fx"+Mn)),Od=Zu=0}}var _0=0;function vb(i){Re.uTime.value+=i,_0+=i*.02,$f(.18),Re.uWarm.value.fill(.9);let e=Math.sin(_0)*.5;yt.position.set(Math.sin(e)*34-2,12.5,82+Math.cos(e)*44),yt.lookAt(0,10,20),yt.updateMatrixWorld(),Re.uCam.value.copy(yt.position),Gt.updateTrees(yt,i),Ms&&Ms.up(yt.position,0,(t,n,s)=>Et.solid(t,n+.25,s));for(let t of Gt.ghosts)t.t!=="thorn"&&(t.m.visible=!1);for(let t in Ee.beam)Ee.beam[t].visible=!1}async function _b(){let i=Se("#lbar");Xn=ll.has("q")?+ll.get("q"):Bt.g("hon_g")!==null?+Bt.g("hon_g"):/Android|iPhone|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches?0:2;let e=Bt.g("hon_try");Mn=ll.has("fx")?+ll.get("fx"):Bt.g("hon_fx")!==null?+Bt.g("hon_fx"):3,e!==null&&(Xn=0,Mn=Math.max(0,Math.min(Mn,2)-1),Bt.s("hon_fx",Mn)),Bt.s("hon_try",1),ni=new Ru({canvas:Se("#c"),antialias:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:$u}),ni.outputColorSpace=xn,ni.debug.checkShaderErrors=$u,Se("#c").addEventListener("webglcontextlost",s=>{s.preventDefault(),Bt.s("hon_g",0),Bt.s("hon_fx",Math.max(0,Mn-2)),Ho(),Se("#err").classList.add("on"),ih("hon-err","context lost l"+Xn)}),gn=new ur,yt=new tn(56,2,.12,900);let[{J:t,buf:n}]=await Promise.all([Ng("./assets/",s=>{i.style.width=s*80+"%"}),Kg("./assets/").then(()=>{i.style.width="90%"})]);Ke=t.mark,t.col.push([Ke.khan[0],Ke.khan[1]+2,Ke.khan[2],.25,2.4,1.7,0,0,"g:khan"],[0,19.5,-95.5,1.8,2.8,.3,0,0,"g:door"]),Gt=Dg(gn,t,n),Gt.disc=Ke.hubdisc,Et=new Nu(Gt),Ee=e0(gn,Gt),ul=new ku(gn),th=new Vu(gn,Et,Gt),ji=new Wu(gn,Ke.dyn,Et,Gt),ji.onbreak=s=>{ws.shards(s.x,s.y,s.z,16),Je.crash(),Ii(25)},ws=new Xu(gn),Qu=t0(gn,150);for(let s of["h","l"]){let r=me[s]=kS(s);r.a=new Io(gn,s),r.cape=new zu(gn,s),r.lan=Jg(gn,s),r.bl=n0(gn)}Hs.forEach(s=>{let r=Et.ground(s.p[0],s.p[1],60),o=Et.ground(s.p[0],s.p[1],Gt.groundY(s.p[0],s.p[1])+.3);s.pos=Pn(s.p[0],o,s.p[1]),Ee.addPaper(s.p[0],o,s.p[1])}),Qi=ZS.map(([s,r],o)=>({x:s,z:r,hx:s,hz:r,y:Gt.groundY(s,r),hp:1,lit:0,die:0,wh:0,m:Pd(gn,o*3.1)})),Li=new Yu(ni,gn);{let s=(r,o)=>{r.dk=o,Li.cast.push(r)};for(let r of["h","l"])me[r].a.o.traverse(o=>{o.isMesh&&s(o,1)}),s(me[r].cape.m,1);ji.m.forEach(r=>s(r,0));for(let r in Gt.IM)s(Gt.IM[r],2);(Gt.solids||[]).forEach(r=>{r.dk=2,Li.solids.push(r)})}H=new el(he),Dr=M0(),Zd(Xn),i.style.width="100%",ni.compile(gn,yt),Hd(),Bt.s("hon_try",null),Se("#load").classList.remove("on"),yb(),$u||requestAnimationFrame(s=>{Wd=s,fi(s)}),window.__hon={draw:Vd,get fx(){return Li},P:me,S:()=>H,K:Ke,W:Gt,PH:Et,PR:Ee,Z:Be,SH:Qi,inp:It,view:Ce,tick:P0,visuals:kd,begin:Gd,swap:nh,cam:yt,ren:ni,scene:gn,setMe:s=>{he=s},get me(){return he},get cs(){return bt},endScene:Kd,acts:Yd,act:s=>zo(s),lamp:s=>Bo(me[he],s),hand:()=>Xd(),closeLetter:rh,goal:oh,get guide(){return th},tut:Nt,things:ji,tune:sh,patt:qd,get PM(){return Dr},objective:A0,get net(){return en},get mode(){return zt},shot:(s=45)=>{for(let r=0;r<s;r++)kd(1/30);return Vd(),Se("#c").toDataURL("image/jpeg",.88)},info:()=>[ni.info.render.calls,ni.info.render.triangles],ready:1,wish:s=>I0(s),day:s=>{Lr=s}}}function yb(){let i=Bt.g("mk_room"),e=Bt.g("mk_me");/^[hl]$/.test(e||"")&&(he=e),Se("#menu").classList.add("on"),Se("#bon").disabled=!i||!e,Se("#nokey").style.display=i&&e?"none":"",Se("#hello").textContent=i&&e?`أهلين ${Ni[he]}`:"";let t=Bt.g("hon_on")||Bt.g("hon_solo");Se("#breset").style.display=t?"":"none"}function zo(i){It.act=i;let e=me[he];if(i){if(bs)return rh();let t=Yd(e);t&&!bt&&(t.fn(),t.hold||(It.act=!1),pl=0)}else e&&(e.hold=e.latch?e.hold:0)}function Xd(){let i=me[he],e=Bn();i.hand||e.hand?(i.hand=!1,zt==="solo"?e.hand=!1:en.send("ev","unhand")):Ts(i,e)<2.8&&(i.hand=!0,Je.hand(),Ii(30))}function I0(i){i=String(i||"").trim().slice(0,140),i&&(H.set("w_"+he,i),Ho(),R0())}function Mb(){let i=g=>Ce.turn?[g.clientY,innerWidth-g.clientX]:[g.clientX,g.clientY],e=Se("#joy"),t=Se("#knob"),n=null,s=null,r=null,o=null,a=60,l=Se("#zone");l.addEventListener("pointerdown",g=>{Je.unlock();let[y,S]=i(g),M=document.body.clientWidth;y<M*.45&&n===null?(n=g.pointerId,s=[y,S],e.style.left=y-65+"px",e.style.top=S-65+"px",e.style.bottom="auto",e.classList.add("on")):r===null&&(r=g.pointerId,o=[y,S]);try{l.setPointerCapture(g.pointerId)}catch{}}),l.addEventListener("pointermove",g=>{let[y,S]=i(g);if(g.pointerId===n){let M=y-s[0],w=S-s[1],b=ft(M,w);b>a*1.5&&(s[0]+=M*(1-a*1.5/b),s[1]+=w*(1-a*1.5/b),e.style.left=s[0]-65+"px",e.style.top=s[1]-65+"px",M=y-s[0],w=S-s[1],b=ft(M,w));let p=Math.min(1,b/a),_=p<.12?0:Math.pow((p-.12)/.88,1.25);b>0&&(It.x=M/b*_,It.y=-w/b*_,t.style.transform=`translate(${M/b*p*a}px,${w/b*p*a}px)`)}else g.pointerId===r&&(Ce.gx+=(y-o[0])*.004*Ce.sens,Ce.gy+=(S-o[1])*.0028*Ce.sens,Nt.look+=Math.abs(y-o[0]),o=[y,S],Ce.dragT=2.2)});let c=g=>{g.pointerId===n&&(n=null,It.x=It.y=0,t.style.transform="",e.classList.remove("on")),g.pointerId===r&&(r=null)};l.addEventListener("pointerup",c),l.addEventListener("pointercancel",c);let u=(g,y,S)=>{let M=Se(g),w=!1;M.addEventListener("pointerdown",p=>{p.preventDefault(),Je.unlock(),w=!0,M.classList.add("dn");try{M.setPointerCapture(p.pointerId)}catch{}y()});let b=()=>{w&&(w=!1,M.classList.remove("dn"),S&&S())};M.addEventListener("pointerup",b),M.addEventListener("pointercancel",b),M.addEventListener("contextmenu",p=>p.preventDefault())};u("#bjump",()=>{It.jump=1,It.jh=!0},()=>{It.jh=!1}),u("#blamp",()=>Bo(me[he],!0),()=>Bo(me[he],!1)),u("#bact",()=>zo(!0),()=>zo(!1)),u("#bhand",Xd),u("#bswap",nh),u("#bfol",()=>{let g=Bn();g.fol=!g.fol,pl=0,Je.ui()});let h={},f=()=>{It.x=(h.KeyD||h.ArrowRight?1:0)-(h.KeyA||h.ArrowLeft?1:0),It.y=(h.KeyW||h.ArrowUp?1:0)-(h.KeyS||h.ArrowDown?1:0)};addEventListener("keydown",g=>{!Wn||g.repeat||/INPUT|TEXTAREA/.test(g.target.tagName)||(h[g.code]=1,f(),g.code==="Space"&&(It.jump=1,It.jh=!0,g.preventDefault()),g.code==="KeyE"&&zo(!0),g.code==="KeyF"&&Bo(me[he],!0),g.code==="KeyH"&&Xd(),g.code==="Tab"&&(nh(),g.preventDefault()))}),addEventListener("keyup",g=>{h[g.code]=0,g.code==="Space"&&(It.jh=!1),Wn&&(/Arrow|Key[WASD]/.test(g.code)&&f(),g.code==="KeyE"&&zo(!1),g.code==="KeyF"&&Bo(me[he],!1))}),addEventListener("blur",()=>{It.x=It.y=0,It.jh=!1;for(let g in h)h[g]=0;Wn&&(Bo(me[he],!1),zo(!1))}),addEventListener("resize",ml),document.addEventListener("visibilitychange",()=>{document.hidden?(Wn&&(Ho(),en&&en.save(()=>H)),Je.ctx&&Je.ctx.suspend()):Je.ctx&&Je.ctx.resume()});let d=(g,y)=>Se(g).addEventListener("click",()=>{Je.unlock(),Je.ui(),y()}),m=()=>{try{!$u&&/Mobile|Android/i.test(navigator.userAgent)&&document.documentElement.requestFullscreen().then(()=>screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}};d("#bon",()=>{m(),Gd("on")}),d("#bsolo",()=>{m(),Gd("solo")}),d("#lclose",rh),d("#bmenu",()=>{Se("#pause").classList.add("on"),Sb()}),d("#bres",()=>Se("#pause").classList.remove("on")),d("#skip",()=>{bt&&!H.has("end")&&Kd()}),d("#credx",()=>Se("#cred").classList.remove("on")),d("#wsend",()=>I0(Se("#wi").value)),d("#bmute",()=>{let g=Je.S.on;Je.mute(g),Se("#bmute").textContent=g?"شغّل الصوت":"سكّر الصوت"}),d("#bout",()=>{Ho(),location.reload()});let v=0;d("#bnew",()=>{if(!v){v=1,Se("#bnew").textContent="متأكد؟ بتنمسح كل اللعبة",setTimeout(()=>{v=0,Se("#bnew").textContent="من الأول"},4e3);return}Se("#pause").classList.remove("on"),H.reset(),Ho()});let x=g=>{Ce.sens=+g,Bt.s("hon_cam",g),document.querySelectorAll("[data-cam]").forEach(y=>y.classList.toggle("sel",y.dataset.cam===String(g)))};x(Bt.g("hon_cam")||"1"),document.querySelectorAll("[data-cam]").forEach(g=>g.addEventListener("click",()=>x(g.dataset.cam))),document.querySelectorAll("[data-g]").forEach(g=>g.addEventListener("click",()=>{Bt.s("hon_g",g.dataset.g),Mn=3,Bt.s("hon_fx",3),fi.dn=fi.up=0,Zd(+g.dataset.g)}))}function Sb(){let i=Se("#lets");i.innerHTML="",Hs.forEach((e,t)=>{let n=document.createElement("button");n.textContent=H.has("L"+t)?e.from:"…",n.disabled=!H.has("L"+t),n.onclick=()=>{Se("#pause").classList.remove("on"),S0(t,H.has("end"))},i.append(n)})}Mb();ml();_b().catch(i=>{console.error(i),ih("hon-err",i.message),Se("#lmsg").textContent="ما قدرنا نفتح اللعبة: "+i.message});})();
