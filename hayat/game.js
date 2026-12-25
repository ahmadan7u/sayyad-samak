(()=>{var e0=Object.defineProperty;var n0=(i,t,e)=>t in i?e0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ho=(i,t,e)=>n0(i,typeof t!="symbol"?t+"":t,e);var md=0,Gh=1,gd=2;var Pa=1,xd=2,Nr=3,gs=0,Qe=1,Pe=2,Ys=0,Dr=1,Ia=2,Wh=3,qh=4,vd=5;var Js=100,_d=101,yd=102,Md=103,Sd=104,bd=200,wd=201,Td=202,Ed=203,Xh=204,Yh=205,Ad=206,Rd=207,Cd=208,Pd=209,Id=210,Ld=211,Nd=212,Dd=213,Ud=214,qo=0,Xo=1,Yo=2,yr=3,Jo=4,Zo=5,$o=6,jo=7,Jh=0,Fd=1,zd=2,Ri=0,Zh=1,$h=2,jh=3,Kh=4,Qh=5,tu=6,eu=7;var nu=300,ji=301,xs=302,La=303,Na=304,Os=1e3,Si=1001,Ko=1002,ue=1003,Rl=1004;var iu=1005;var Le=1006,Od=1007;var Ci=1008;var _n=1009,su=1010,ru=1011,Ur=1012,Cl=1013,Ln=1014,yn=1015,Mn=1016,Pl=1017,Il=1018,Zs=1020,au=35902,ou=35899,lu=1021,cu=1022,hn=1023,wi=1026,Pi=1027,Ll=1028,Nl=1029,Ii=1030,Dl=1031;var Ul=1033,Da=33776,Ua=33777,Fa=33778,za=33779,Fl=35840,zl=35841,Ol=35842,Bl=35843,kl=36196,Hl=37492,Vl=37496,Gl=37488,Wl=37489,Oa=37490,ql=37491,Xl=37808,Yl=37809,Jl=37810,Zl=37811,$l=37812,jl=37813,Kl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,Ba=36285,uc=36286;var sa=2300,Qo=2301,Vo=2302,Nh=2303,Dh=2400,Uh=2401,Fh=2402;var Bd=3200;var hu=0,kd=1,Nn="",Rn="srgb",Bs="srgb-linear",ra="linear",le="srgb";var Go=7680;var Hd=519,Vd=512,Gd=513,Wd=514,ka=515,qd=516,Xd=517,uu=518,fu=519,du=35044,di=35048;var pu="300 es",Wn=2e3,aa=2001;function i0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var s0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(s0.Float16Array=Float16Array);function r0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=Mr("canvas");return i.style.display="block",i}var Lf={},Sr=null;function oa(...i){let t="THREE."+i.shift();Sr?Sr("log",t,...i):console.log(t,...i)}function Jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Jd(i);let t="THREE."+i.shift();if(Sr)Sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Jd(i);let t="THREE."+i.shift();if(Sr)Sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bi(...i){let t=i.join(" ");t in Lf||(Lf[t]=!0,Nt(...i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $d={[qo]:qo,[Yo]:$o,[Jo]:Jo,[yr]:Zo,[Xo]:Xo,[$o]:Yo,[jo]:jo,[Zo]:yr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,tl=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function a0(i,t){return(i%t+t)%t}function lh(i,t,e){return(1-e)*i+e*t}function fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yu=class yu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yu.prototype.isVector2=!0;var yt=yu,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mu=class Mu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mu.prototype.isVector3=!0;var B=Mu,ch=new B,Nf=new Ze,Su=class Su{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],M=s[4],y=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*p+o*M+l*T,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+u*E,r[4]=c*p+h*M+u*T,r[7]=c*g+h*y+u*v,r[2]=f*x+d*_+m*E,r[5]=f*p+d*M+m*T,r[8]=f*g+d*y+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Su.prototype.isMatrix3=!0;var kt=Su,hh=new kt,Df=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var ee=o0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=Mr("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},l0=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var c0=0,fh=new B,vn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Le,a=Ci,o=hn,l=_n,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=vs(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=nu;vn.DEFAULT_ANISOTROPY=1;var bu=class bu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,E=(g+1)/2,T=(h+f)/4,v=(u+x)/4,S=(m+p)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;var fe=bu,nl=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Al=class Al{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,u0)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),os.crossVectors(n,En),os.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),os.crossVectors(n,En)),os.normalize(),uo.crossVectors(En,os),s[0]=os.x,s[4]=uo.x,s[8]=En.x,s[1]=os.y,s[5]=uo.y,s[9]=En.y,s[2]=os.z,s[6]=uo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],M=n[7],y=n[11],E=n[15],T=s[0],v=s[4],S=s[8],P=s[12],R=s[1],L=s[5],U=s[9],I=s[13],D=s[2],H=s[6],z=s[10],k=s[14],Y=s[3],q=s[7],Q=s[11],_t=s[15];return r[0]=a*T+o*R+l*D+c*Y,r[4]=a*v+o*L+l*H+c*q,r[8]=a*S+o*U+l*z+c*Q,r[12]=a*P+o*I+l*k+c*_t,r[1]=h*T+u*R+f*D+d*Y,r[5]=h*v+u*L+f*H+d*q,r[9]=h*S+u*U+f*z+d*Q,r[13]=h*P+u*I+f*k+d*_t,r[2]=m*T+x*R+p*D+g*Y,r[6]=m*v+x*L+p*H+g*q,r[10]=m*S+x*U+p*z+g*Q,r[14]=m*P+x*I+p*k+g*_t,r[3]=_*T+M*R+y*D+E*Y,r[7]=_*v+M*L+y*H+E*q,r[11]=_*S+M*U+y*z+E*Q,r[15]=_*P+M*I+y*k+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*d-c*f,M=o*d-c*u,y=o*f-l*u,E=a*d-c*h,T=a*f-l*h,v=a*u-o*h;return e*(x*_-p*M+g*y)-n*(m*_-p*E+g*T)+s*(m*M-x*E+g*v)-r*(m*y-x*T+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,M=e*l-s*a,y=e*c-r*a,E=n*l-s*o,T=n*c-r*o,v=s*c-r*l,S=h*x-u*m,P=h*p-f*m,R=h*g-d*m,L=u*p-f*x,U=u*g-d*x,I=f*g-d*p,D=_*I-M*U+y*L+E*R-T*P+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return t[0]=(o*I-l*U+c*L)*H,t[1]=(s*U-n*I-r*L)*H,t[2]=(x*v-p*T+g*E)*H,t[3]=(f*T-u*v-d*E)*H,t[4]=(l*R-a*I-c*P)*H,t[5]=(e*I-s*R+r*P)*H,t[6]=(p*y-m*v-g*M)*H,t[7]=(h*v-f*y+d*M)*H,t[8]=(a*U-o*R+c*S)*H,t[9]=(n*R-e*U-r*S)*H,t[10]=(m*T-x*y+g*_)*H,t[11]=(u*y-h*T-d*_)*H,t[12]=(o*P-a*L-l*S)*H,t[13]=(e*L-n*P+s*S)*H,t[14]=(x*M-m*E-p*_)*H,t[15]=(h*E-u*M+f*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,p=a*u,g=o*u,_=l*c,M=l*h,y=l*u,E=n.x,T=n.y,v=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+y)*E,s[2]=(m-M)*E,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+g))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(m+M)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,h=1/o,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Wn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===aa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Wn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===aa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Al.prototype.isMatrix4=!0;var Kt=Al,sr=new B,si=new Kt,h0=new B(0,0,0),u0=new B(1,1,1),os=new B,uo=new B,En=new B,Ff=new Kt,zf=new Ze,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f0=0,Of=new B,rr=new Ze,Vi=new Kt,fo=new B,Zr=new B,d0=new B,p0=new Ze,Bf=new B(1,0,0),kf=new B(0,1,0),Hf=new B(0,0,1),Vf={type:"added"},m0={type:"removed"},ar={type:"childadded",child:null},dh={type:"childremoved",child:null},ph=!0,mh=!0,ci=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new qn,n=new Ze,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new kt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ph,this.matrixWorldAutoUpdate=mh,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Of.copy(t).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Zr,fo,this.up):Vi.lookAt(fo,Zr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Vi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),ar.child=t,this.dispatchEvent(ar),ar.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh=t}};ci.DEFAULT_UP=new B(0,1,0);var Ji=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function gh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=a0(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gh(a,r,t+1/3),this.g=gh(a,r,t),this.b=gh(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=Qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return ee.workingToColorSpace(ln.copy(this),t),Math.round(Yt(ln.r*255,0,255))*65536+Math.round(Yt(ln.g*255,0,255))*256+Math.round(Yt(ln.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Rn){ee.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ns),ri.s===0&&(ri.h=Ns.h),Ns.s===0&&(Ns.h=ri.h);let n=lh(ri.h,Ns.h,e),s=lh(ri.s,Ns.s,e),r=lh(ri.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new se;se.NAMES=Qd;var us=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new B,Gi=new B,xh=new B,Wi=new B,or=new B,lr=new B,Gf=new B,vh=new B,_h=new B,yh=new B,Mh=new fe,Sh=new fe,bh=new fe,ca=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Gi.subVectors(n,e),xh.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Gi),l=ai.dot(xh),c=Gi.dot(Gi),h=Gi.dot(xh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mh.setScalar(0),Sh.setScalar(0),bh.setScalar(0),Mh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,n),bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(bh,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Gi.subVectors(t,e),ai.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ai.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),lr.subVectors(r,n),vh.subVectors(t,n);let l=or.dot(vh),c=lr.dot(vh);if(l<=0&&c<=0)return e.copy(n);_h.subVectors(t,s);let h=or.dot(_h),u=lr.dot(_h);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(or,a);yh.subVectors(t,r);let d=or.dot(yh),m=lr.dot(yh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(lr,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Gf.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Gf,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($r),mo.subVectors(this.max,$r),cr.subVectors(t.a,$r),hr.subVectors(t.b,$r),ur.subVectors(t.c,$r),!wh(x0,cr,hr,ur,mo)))return!1;ls.subVectors(hr,cr),cs.subVectors(ur,hr),Ds.subVectors(cr,ur);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return wh(e,cr,hr,ur,mo)?(go.crossVectors(ls,cs),e=[go.x,go.y,go.z],wh(e,cr,hr,ur,mo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new B,new B,new B,new B,new B,new B,new B,new B],oi=new B,po=new Ei,cr=new B,hr=new B,ur=new B,ls=new B,cs=new B,Ds=new B,$r=new B,mo=new B,go=new B,Us=new B,x0=[1,0,0,0,1,0,0,0,1];function wh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new B,xo=new yt,v0=0,Ce=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=du,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.array)}};var ha=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},_0=new Ei,jr=new B,Th=new B,hi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Th)),this.expandByPoint(jr.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},y0=0,Gn=new Kt,Eh=new ci,fr=new B,An=new Ei,Kr=new Ei,yi=new B,vo=new B,_o=new B,Fe=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i0(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,An.min),_o.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(vo.addVectors(An.min,Kr.min),_o.addVectors(An.max,Kr.max),An.expandByPoint(vo),An.expandByPoint(_o)):(An.expandByPoint(Kr.min),An.expandByPoint(Kr.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yi.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),yi.add(fr)),s=Math.max(s,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,l[P]=new B;let h=new B,u=new B,f=new B,d=new yt,m=new yt,x=new yt,p=new B,g=new B;function _(P,R,L){c[P]=c[R]=c[L]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(U),o[P].add(p),o[R].add(p),o[L].add(p),l[P].add(g),l[R].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){let L=M[P],U=L.start,I=L.count;for(let D=U,H=Math.min(t.count,U+I);D<H;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new B,E=new B,T=new B,v=new B;function S(P){T.fromBufferAttribute(s,P),v.copy(T);let R=o[P];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,R);let U=E.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Ce(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=du,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new B,Hs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?dc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.data.array)}},Ah=new B,M0=new B,S0=new kt,li=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ah.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||S0.getNormalMatrix(t),s=this.coplanarPoint(Ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},b0=0,fs=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Dr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=Yh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new B,Rh=new B,yo=new B,Mo=new B,fa=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rh.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yo),o=Mo.dot(this.direction),l=-Mo.dot(yo),c=Mo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rh).addScaledVector(yo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),E=Math.abs(c),T=Math.abs(h),v,S,P,R,L,U,I,D,H,z,k,Y;if(y>=E&&y>=T?(P=l,U=u,H=m,Y=g,l>=0?(v=c,S=h,R=f,L=d,I=x,D=p,z=_,k=M):(v=h,S=c,R=d,L=f,I=p,D=x,z=M,k=_)):E>=T?(P=c,U=f,H=x,Y=_,c>=0?(v=h,S=l,R=d,L=u,I=p,D=m,z=M,k=g):(v=l,S=h,R=u,L=d,I=m,D=p,z=g,k=M)):(P=h,U=d,H=p,Y=M,h>=0?(v=l,S=c,R=u,L=f,I=m,D=x,z=g,k=_):(v=c,S=l,R=f,L=u,I=x,D=m,z=_,k=g)),P===0)return null;let q=v/P,Q=S/P,_t=1/P,Mt=R-q*U,jt=L-Q*U,j=I-q*H,gt=D-Q*H,bt=z-q*Y,It=k-Q*Y,xt=bt*gt-It*j,Gt=Mt*It-jt*bt,Oe=j*jt-gt*Mt;if(s){if(xt<0||Gt<0||Oe<0)return null}else if((xt<0||Gt<0||Oe<0)&&(xt>0||Gt>0||Oe>0))return null;let Dt=xt+Gt+Oe;if(Dt===0)return null;let ce=_t*(xt*U+Gt*H+Oe*Y);return(Dt>0?ce<0:ce>0)?null:this.at(ce/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sl=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new Kt,Fs=new fa,So=new hi,Xf=new B,bo=new B,wo=new B,To=new B,Yf=new B,Jf=new B,Zf=new B,Eo=new yt,Ao=new yt,Ro=new yt,Ch=new fe,Co=new fe,$f=new B,Po=new B,be=class extends ci{constructor(t=new Fe,e=new sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ch.fromBufferAttribute(a[c],e),o?Co.addScaledVector(Ch,u):Co.addScaledVector(Ch.sub(n),u))}n.add(Co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(So.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(So,Xf)===null||Fs.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(qf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let T=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=Io(this,g,t,n,c,h,u,T,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=Io(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let T=y,v=y+1,S=y+2;s=Io(this,g,t,n,c,h,u,T,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,M=p+1,y=p+2;s=Io(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function w0(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gs,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Io(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,bo),i.getVertexAttribute("position",l,wo),i.getVertexAttribute("position",c,To);let h=w0(i,t,e,n,bo,wo,To,$f);if(h){let u=new B;ca.getBarycoord($f,bo,wo,To,u),s&&(i.getVertexAttribute("uv",o,Eo),i.getVertexAttribute("uv",l,Ao),i.getVertexAttribute("uv",c,Ro),h.uv=new yt().addScaledVector(Eo,u.x).addScaledVector(Ao,u.y).addScaledVector(Ro,u.z)),r&&(i.getVertexAttribute("uv1",o,Eo),i.getVertexAttribute("uv1",l,Ao),i.getVertexAttribute("uv1",c,Ro),h.uv1=new yt().addScaledVector(Eo,u.x).addScaledVector(Ao,u.y).addScaledVector(Ro,u.z)),a&&(i.getVertexAttribute("normal",o,Yf),i.getVertexAttribute("normal",l,Jf),i.getVertexAttribute("normal",c,Zf),h.normal=new B().addScaledVector(Yf,u.x).addScaledVector(Jf,u.y).addScaledVector(Zf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};ca.getNormal(bo,wo,To,f.normal),h.face=f,h.barycoord=u}return h}var $i=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ue,h=ue,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new Kt,jf=new Kt,Lo=[],Kf=new Ei,T0=new Kt,Qr=new be,ta=new hi,ui=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,T0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Kf.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(Kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),ta.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),t.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),jf.multiplyMatrices(n,dr),Qr.matrixWorld=jf,Qr.raycast(t,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,Ll,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new hi,E0=new yt(.5,.5),No=new B,Vs=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-m,E-_).normalize(),s[1].setComponents(c+a,d+h,g+m,E+_).normalize(),s[2].setComponents(c+o,d+u,g+x,E+M).normalize(),s[3].setComponents(c-o,d-u,g-x,E-M).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,E-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,E-y).normalize(),e===Wn)s[5].setComponents(c+l,d+f,g+p,E+y).normalize();else if(e===aa)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=E0.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Kt,rl=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var al=class extends fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},td=new Kt,zh=new fa,Do=new hi,Uo=new B,da=class extends ci{constructor(t=new Fe,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;td.copy(s).invert(),zh.copy(t.ray).applyMatrix4(td);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let p=c.getX(m);Uo.fromBufferAttribute(u,p),ed(Uo,p,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Uo.fromBufferAttribute(u,m),ed(Uo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ed(i,t,e,n,s,r,a){let o=zh.distanceSqToPoint(i);if(o<e){let l=new B;zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pa=class extends vn{constructor(t=[],e=ji,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var fi=class extends vn{constructor(t,e,n=Ln,s,r,a,o=ue,l=ue,c,h=wi,u=1){if(h!==wi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends fi{constructor(t,e=Ln,n=ji,s,r,a=ue,o=ue,l,c=wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tr=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function m(x,p,g,_,M,y,E,T,v,S,P){let R=y/v,L=E/S,U=y/2,I=E/2,D=T/2,H=v+1,z=S+1,k=0,Y=0,q=new B;for(let Q=0;Q<z;Q++){let _t=Q*L-I;for(let Mt=0;Mt<H;Mt++){let jt=Mt*R-U;q[x]=jt*_,q[p]=_t*M,q[g]=D,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[g]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(Mt/v),u.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let _t=0;_t<v;_t++){let Mt=f+_t+H*Q,jt=f+_t+H*(Q+1),j=f+(_t+1)+H*(Q+1),gt=f+(_t+1)+H*Q;l.push(Mt,jt,gt),l.push(jt,j,gt),Y+=6}o.addGroup(d,Y,P),d+=Y,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xa=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function _(){let y=new B,E=new B,T=0,v=(e-t)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,L=R*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,D=I*l+o,H=Math.sin(D),z=Math.cos(D);E.x=L*H,E.y=-R*n+p,E.z=L*z,u.push(E.x,E.y,E.z),y.set(H,v,z).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-R),P.push(m++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=x[P][S],L=x[P+1][S],U=x[P+1][S+1],I=x[P][S+1];(t>0||P!==0)&&(h.push(R,L,I),T+=3),(e>0||P!==r-1)&&(h.push(L,U,I),T+=3)}c.addGroup(g,T,0),g+=T}function M(y){let E=m,T=new yt,v=new B,S=0,P=y===!0?t:e,R=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let L=m;for(let U=0;U<=s;U++){let D=U/s*l+o,H=Math.cos(D),z=Math.sin(D);v.x=P*z,v.y=p*R,v.z=P*H,u.push(v.x,v.y,v.z),f.push(0,R,0),T.x=H*.5+.5,T.y=z*.5*R+.5,d.push(T.x,T.y),m++}for(let U=0;U<s;U++){let I=E+U,D=L+U;y===!0?h.push(D,D+1,I):h.push(D+1,D,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Kt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Yt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ar=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nd=new B,id=new B,Ph=new mu,Ih=new mu,Lh=new mu,ll=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(id.subVectors(s[0],s[1]).add(s[0]),c=id);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Ph.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Ih.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Lh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ih.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ph.calc(l),Ih.calc(l),Lh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function A0(i,t){let e=1-i;return e*e*t}function R0(i,t){return 2*(1-i)*i*t}function C0(i,t){return i*i*t}function na(i,t,e,n){return A0(i,t)+R0(i,e)+C0(i,n)}function P0(i,t){let e=1-i;return e*e*e*t}function I0(i,t){let e=1-i;return 3*e*e*i*t}function L0(i,t){return 3*(1-i)*i*i*t}function N0(i,t){return i*i*i*t}function ia(i,t,e,n,s){return P0(i,t)+I0(i,e)+L0(i,n)+N0(i,s)}var va=class extends Pn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Pn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y),ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Pn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Pn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Pn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Pn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y),na(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(sd(o,l.x,c.x,h.x,u.x),sd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},rd=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ll,CubicBezierCurve:va,CubicBezierCurve3:cl,EllipseCurve:Ar,LineCurve:_a,LineCurve3:hl,QuadraticBezierCurve:ya,QuadraticBezierCurve3:ul,SplineCurve:Ma}),fl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sa=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _a(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ya(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new va(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ar(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rr=class extends Sa{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sa().fromJSON(s))}return this}};function D0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=B0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ba(r,a,e,o,l,c,0),a}function tp(i,t,e,n,s){let r;if(s===$0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ad(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ad(a/n|0,i[a],i[a+1],r);return r&&Cr(r,r.next)&&(Ta(r),r=r.next),r}function Gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(i,t,e,n,s,r,a){if(!i)return;!a&&r&&W0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?F0(i,n,s,r):U0(i)){t.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=z0(Gs(i),t),ba(i,t,e,n,s,r,2)):a===2&&O0(i,t,e,n,s,r):ba(Gs(i),t,e,n,s,r,1);break}}}function U0(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ea(s,o,r,l,a,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function F0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),g=Oh(d,m,t,e,n),_=Oh(x,p,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ea(o,h,l,u,c,f,M.x,M.y)&&Ie(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&ea(o,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ea(o,h,l,u,c,f,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&ea(o,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cr(n,s)&&np(n,e,e.next,s)&&wa(n,s)&&wa(s,n)&&(t.push(n.i,e.i,s.i),Ta(e),Ta(e.next),e=i=s),e=e.next}while(e!==i);return Gs(e)}function O0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Y0(a,o)){let l=ip(a,o);a=Gs(a,a.next),l=Gs(l,l.next),ba(a,t,e,n,s,r,0),ba(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function B0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=tp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(X0(c))}s.sort(k0);for(let r=0;r<s.length;r++)e=H0(s[r],e);return e}function k0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function H0(i,t){let e=V0(i,t);if(!e)return t;let n=ip(e,i);return Gs(n,n.next),Gs(e,e.next)}function V0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cr(i,e))return e;do{if(Cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ep(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);wa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&G0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function G0(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function W0(i,t,e,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q0(s)}function q0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function X0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ep(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ea(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ep(i,t,e,n,s,r,a,o)}function Y0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!J0(i,t)&&(wa(i,t)&&wa(t,i)&&Z0(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Cr(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cr(i,t){return i.x===t.x&&i.y===t.y}function np(i,t,e,n){let s=zo(Ie(i,t,e)),r=zo(Ie(i,t,n)),a=zo(Ie(e,n,i)),o=zo(Ie(e,n,t));return!!(s!==r&&a!==o||s===0&&Fo(i,e,t)||r===0&&Fo(i,n,t)||a===0&&Fo(e,i,n)||o===0&&Fo(e,t,n))}function Fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zo(i){return i>0?1:i<0?-1:0}function J0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&np(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wa(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function Z0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ip(i,t){let e=Bh(i.i,i.x,i.y),n=Bh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ad(i,t,e,n){let s=Bh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kh=class{static triangulate(t,e,n=2){return D0(t,e,n)}},_r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];od(t),ld(n,t);let a=t.length;e.forEach(od);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ld(n,e[l]);let o=kh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function od(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ld(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ai=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-_,0),x.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),T=_+1+c*g;d.push(M,y,T),d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ea=class i extends Fe{constructor(t=new Rr([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;_r.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];_r.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=_r.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],M=_[0]+u,y=_[1]+u,E=_[2]+u;n.push(M,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return j0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function j0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Aa=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=s+P*r;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+v,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],y=h[g][_],E=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&d.push(M,y,T),(g!==n-1||l<Math.PI)&&d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cd(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function K0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var sp={clone:$s,merge:un},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pl=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-n;break;case Fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*n-e;break;case Fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+M*a[l+E]+y*a[u+E];return r}},xl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},vl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,_=u[g],M=u[g+1],y=t*f+m*2,E=h[y],T=h[y+1],v=ng(n,e,_,E,s);r[m]=rp(v,x,M,T,p)}return r}};function rp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function eg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ng(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=rp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=eg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&r0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Qo;var ps=class extends In{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=sa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var Ml=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="number";var Sl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends In{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=sa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="vector";var Wo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(fd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!fd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var wl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new wl,Pr=class{constructor(t){this.manager=t!==void 0?t:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=new WeakMap,Tl=class extends Pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Wo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=mr.get(a);u===void 0&&(u=[],mr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Mr("img");function l(){h(),e&&e(this);let u=mr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Wo.remove(`image:${t}`);let f=mr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ws=class extends Pr{constructor(t){super(t)}load(t,e,n,s){let r=new vn,a=new Tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Bo=new B,ko=new Ze,Mi=new B,qs=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,ko,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Bo,ko,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new B,dd=new yt,pd=new yt,xn=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xs=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,xr=1,Lr=class extends ci{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new xn(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new xn(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new xn(gr,xr,t,e);o.layers=this.layers,this.add(o);let l=new xn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new xn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},El=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",ig=new RegExp("["+xu+"]","g"),vu="[^"+xu+"]",sg="[^"+xu.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",vu),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),cg=new RegExp("^"+rg+ag+og+lg+"$"),hg=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Hh=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(e.objectIndex)||Ho.includes(s)||Ho.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Hh;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y1=new Float32Array(1);var wu=class wu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};wu.prototype.isMatrix2=!0;var Vh=wu;var Yi=ug();function ug(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function fg(i){Math.abs(i)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),i=Yt(i,-65504,65504),Yi.floatView[0]=i;let t=Yi.uint32View[0],e=t>>23&511;return Yi.baseTable[e]+((t&8388607)>>Yi.shiftTable[e])}function dg(i){let t=i>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[t]+(i&1023)]+Yi.exponentTable[t],Yi.floatView[0]}var Ca=class{static toHalfFloat(t){return fg(t)}static fromHalfFloat(t){return dg(t)}};function _u(i,t,e,n){let s=pg(n);switch(e){case lu:return i*t;case Ll:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case cu:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case kl:case Hl:case Gl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Oa:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(i){switch(i){case _n:case su:return{byteLength:1,components:1};case Ur:case ru:case Mn:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case Ln:case Cl:case yn:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Hg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,px=`uniform sampler2D dfgLUT;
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform float backgroundBlurriness;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,zv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:xg,alphahash_pars_fragment:vg,alphamap_fragment:_g,alphamap_pars_fragment:yg,alphatest_fragment:Mg,alphatest_pars_fragment:Sg,aomap_fragment:bg,aomap_pars_fragment:wg,batching_pars_vertex:Tg,batching_vertex:Eg,begin_vertex:Ag,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Pg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:zg,color_pars_vertex:Og,color_vertex:Bg,common:kg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Gg,emissivemap_fragment:Wg,emissivemap_pars_fragment:qg,colorspace_fragment:Xg,colorspace_pars_fragment:Yg,envmap_fragment:Jg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:$g,envmap_pars_vertex:jg,envmap_physical_pars_fragment:lx,envmap_vertex:Kg,fog_vertex:Qg,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:fx,lights_physical_fragment:dx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,lightprobes_pars_fragment:vx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:Sx,map_fragment:bx,map_pars_fragment:wx,map_particle_fragment:Tx,map_particle_pars_fragment:Ex,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Cx,morphcolor_vertex:Px,morphnormal_vertex:Ix,morphtarget_pars_vertex:Lx,morphtarget_vertex:Nx,normal_fragment_begin:Dx,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:zx,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:qx,premultiplied_alpha_fragment:Xx,project_vertex:Yx,dithering_fragment:Jx,dithering_pars_fragment:Zx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:Qx,shadowmap_vertex:tv,shadowmask_pars_fragment:ev,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:uv,uv_pars_fragment:fv,uv_pars_vertex:dv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:_v,cube_vert:yv,cube_frag:Mv,depth_vert:Sv,depth_frag:bv,distance_vert:wv,distance_frag:Tv,equirect_vert:Ev,equirect_frag:Av,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Nv,meshmatcap_vert:Dv,meshmatcap_frag:Uv,meshnormal_vert:Fv,meshnormal_frag:zv,meshphong_vert:Ov,meshphong_frag:Bv,meshphysical_vert:kv,meshphysical_frag:Hv,meshtoon_vert:Vv,meshtoon_frag:Gv,points_vert:Wv,points_frag:qv,shadow_vert:Xv,shadow_frag:Yv,sprite_vert:Jv,sprite_frag:Zv},Ga=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Ys});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Le),new Lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new be(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ji||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,t,e){return new Ga(i,{minFilter:Ci,generateMipmaps:t,type:Mn,colorSpace:Bs,depthBuffer:e})}function zr(i,t,e){return new de({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Qe,blending:Ys,depthTest:!1,depthWrite:!1})}function op(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $v=256,cp=256,jv=512,Au=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fc(6/r),16),$v),o=Math.min(2*a,cp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xc(a,!1,!1),n.texture.minFilter=Le);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fc(s),cp),jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kv(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Ni={basic:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:un([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:un([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new se(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:un([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:un([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:un([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:un([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:un([mt.common,mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:un([mt.lights,mt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Ni.physical={uniforms:un([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var pc={r:0,b:0,g:0},Qv=new Kt,Cp=new kt;Cp.set(-1,0,0,0,1,0,0,0,1);function t_(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let v=T.mapping;(v===ji||v===xs||v===La||v===Na)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=t.get(T)}return T}function p(E){let T=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let S=E.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Au(i)),v.renderTarget=m.fromTexture(T,S,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(E){let T=!1,v=x(E);v===null?M(a,o):v&&v.isColor&&(M(v,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,T){let v=x(T);v&&v.isCubeTexture?(c===void 0&&(c=new be(new Tr(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:$s(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cp),c.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new be(new Ai(2,2),new de({name:"BackgroundMaterial",uniforms:$s(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,T){E.getRGB(pc,gu(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:_,dispose:y}}function e_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,U,I,D,H){let z=!1,k=u(L,D,I,U);r!==k&&(r=k,c(r.object)),z=d(L,D,I,H),z&&m(L,D,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(L,U,I,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,I,D){let H=D.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let k=L.isInstancedMesh===!0?L.id:0,Y=z[k];Y===void 0&&(Y={},z[k]=Y);let q=Y[I.id];q===void 0&&(q={},Y[I.id]=q);let Q=q[H];return Q===void 0&&(Q=f(l()),q[H]=Q),Q}function f(L){let U=[],I=[],D=[];for(let H=0;H<e;H++)U[H]=0,I[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,U,I,D){let H=r.attributes,z=U.attributes,k=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let _t=H[q],Mt=z[q];if(Mt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(L,U,I,D){let H={},z=U.attributes,k=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let _t=z[q];_t===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor));let Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),H[q]=Mt,k++}r.attributes=H,r.attributesNum=k,r.index=D}function x(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function p(L){g(L,0)}function g(L,U){let I=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;I[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),H[L]!==U&&(i.vertexAttribDivisor(L,U),H[L]=U)}function _(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,D=U.length;I<D;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function M(L,U,I,D,H,z,k){k===!0?i.vertexAttribIPointer(L,U,I,H,z):i.vertexAttribPointer(L,U,I,D,H,z)}function y(L,U,I,D){x();let H=D.attributes,z=I.getAttributes(),k=U.defaultAttributeValues;for(let Y in z){let q=z[Y];if(q.location>=0){let Q=H[Y];if(Q===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let _t=Q.normalized,Mt=Q.itemSize,jt=t.get(Q);if(jt===void 0)continue;let j=jt.buffer,gt=jt.type,bt=jt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===Cl;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Oe=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)g(q.location+Dt,xt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)p(q.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Dt=0;Dt<q.locationSize;Dt++)M(q.location+Dt,Mt/q.locationSize,gt,_t,Gt*bt,(Oe+Mt/q.locationSize*Dt)*bt,It)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)g(q.location+xt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let xt=0;xt<q.locationSize;xt++)M(q.location+xt,Mt/q.locationSize,gt,_t,Mt*bt,Mt/q.locationSize*xt*bt,It)}}else if(k!==void 0){let _t=k[Y];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(q.location,_t);break;case 3:i.vertexAttrib3fv(q.location,_t);break;case 4:i.vertexAttrib4fv(q.location,_t);break;default:i.vertexAttrib1fv(q.location,_t)}}}}_()}function E(){P();for(let L in n){let U=n[L];for(let I in U){let D=U[I];for(let H in D){let z=D[H];for(let k in z)h(z[k].object),delete z[k];delete D[H]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let I in U){let D=U[I];for(let H in D){let z=D[H];for(let k in z)h(z[k].object),delete z[k];delete D[H]}}delete n[L.id]}function v(L){for(let U in n){let I=n[U];for(let D in I){let H=I[D];if(H[L.id]===void 0)continue;let z=H[L.id];for(let k in z)h(z[k].object),delete z[k];delete H[L.id]}}}function S(L){for(let U in n){let I=n[U],D=L.isInstancedMesh===!0?L.id:0,H=I[D];if(H!==void 0){for(let z in H){let k=H[z];for(let Y in k)h(k[Y].object),delete k[Y];delete H[z]}delete I[D],Object.keys(I).length===0&&delete n[U]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function n_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function i_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==hn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==_n&&v!==yn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:T}}function s_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new li,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=h(m,f,M,d);for(let E=0;E!==M;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var hp=256,r_=3,a_=20,Pp=256,Ip=16,o_=3,l_=new B,c_=new se,vc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=l_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(c_));let p=new Lr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hp,fc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===xs?this._setSize(t.image.length===0?hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-r_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=u_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ip);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-o_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function h_(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function u_(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function f_(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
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
	`)}function d_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===La||d===Na)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Ga(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===La||d===Na,x=d===ji||d===xs;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new vc(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new vc(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===La?f.mapping=ji:d===Na&&(f.mapping=xs),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function p_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,M=p.count>=65535?ua:ha,y=new M(Math.ceil(_/3)*6,1),E=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,P=0;S<_;S+=3){let R=v[S+0],L=v[S+1],U=v[S+2];E[P++]=R,E[P++]=L,E[P++]=L,E[P++]=U,E[P++]=U,E[P++]=R}}else{g=p.version;for(let v=0,S=0;v<_;v+=3){let P=v+0,R=v+1,L=v+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=L,E[S++]=L,E[S++]=P}}y.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,y)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function g_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v_(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*u),v=new ks(T,y,E,u);v.type=yn,v.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let L=p[R],U=g[R],I=_[R],D=y*E*4*R;for(let H=0;H<L.count;H++){let z=H*S;d===!0&&(s.fromBufferAttribute(L,H),T[D+z+0]=s.x,T[D+z+1]=s.y,T[D+z+2]=s.z,T[D+z+3]=0),m===!0&&(s.fromBufferAttribute(U,H),T[D+z+4]=s.x,T[D+z+5]=s.y,T[D+z+6]=s.z,T[D+z+7]=0),x===!0&&(s.fromBufferAttribute(I,H),T[D+z+8]=s.x,T[D+z+9]=s.y,T[D+z+10]=s.z,T[D+z+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new yt(y,E)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function __(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var y_={[Zh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};function M_(i,t,e,n,s,r){let a=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new be(h,u),d=new Ir(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,M=[],y=!1,E=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(T,v)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,S=a.height;M.length>0&&o===null&&(o=new cn(v,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(v,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new fi(v,S),r===!0&&(c.format=Pi,c.type=Zs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<M.length;R++){let L=M[R];L.setSize&&L.setSize(v,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,v){if(p||T.toneMapping===Ri&&M.length===0)return!1;if(_=v,v!==null){let S=v.width,P=v.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ri,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=g,p=!0;let v=performance.now(),S=(v-E)/1e3;E=v;let P=a,R=o;for(let L=0;L<M.length;L++){let U=M[L];U.enabled!==!1&&(U.render(T,R,P,S),U.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},ee.getTransfer(m)===le&&(u.defines.SRGB_TRANSFER="");let L=y_[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(_),T.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Lp=new vn,Np=new fi(1,1),Dp=new ma(1),Up=new ks,Fp=new il,zp=new pa,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=fp[t];e===void 0&&(e=new Int32Array(t),fp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),Xe(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),Xe(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),Xe(e,n)}}function C_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Np):r=Lp,e.setTexture2D(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fp,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Dp):r=zp,e.setTextureCube(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Up,s)}function H_(i){switch(i){case 5126:return S_;case 35664:return b_;case 35665:return w_;case 35666:return T_;case 35674:return E_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return N_;case 36294:return D_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return k_}}function V_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function q_(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function X_(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y_(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J_(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function j_(i,t){i.uniform3iv(this.addr,t)}function K_(i,t){i.uniform4iv(this.addr,t)}function Q_(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(Np):a=Lp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sy(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fp,r[a])}function ry(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(Dp):a=zp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ay(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Up,r[a])}function oy(i){switch(i){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return q_;case 35674:return X_;case 35675:return Y_;case 35676:return J_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return j_;case 35669:case 35673:return K_;case 5125:return Q_;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}var Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}},Pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function gp(i,t){i.seq.push(t),i.map[t.id]=t}function ly(i,t,e){let n=i.name,s=n.length;for(Tu.lastIndex=0;;){let r=Tu.exec(n),a=Tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gp(e,c===void 0?new Ru(o,i,t):new Cu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Pu(o),gp(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ly(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cy=37297,hy=0;function uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vp=new kt;function fy(i){ee._getMatrix(vp,ee.workingColorSpace,i);let t=`mat3( ${vp.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _p(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(t),o)}else return r}function dy(i,t){let e=fy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var py={[Zh]:"Linear",[$h]:"Reinhard",[jh]:"Cineon",[Kh]:"ACESFilmic",[tu]:"AgX",[eu]:"Neutral",[Qh]:"Custom"};function my(i,t){let e=py[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new B;function gy(){ee.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function vy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _y(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function yp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(yy,My)}function My(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iu(e)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(i){return i.replace(Sy,by)}function by(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wy={[Pa]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Ty(i){return wy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ey={[xs]:"ENVMAP_MODE_REFRACTION"};function Ay(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function Cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[i.combine]||"ENVMAP_BLENDING_NONE"}function Py(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ty(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ay(e),u=Cy(e),f=xy(e),d=vy(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Va).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(x=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?my("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,dy("linearToOutputTexel",e.outputColorSpace),gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=Iu(a),a=yp(a,e),a=Mp(a,e),o=Iu(o),o=yp(o,e),o=Mp(o,e),a=Sp(a),o=Sp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,M=g+p+o,y=xp(s,s.VERTEX_SHADER,_),E=xp(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(E)||"",D=L.trim(),H=U.trim(),z=I.trim(),k=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let q=_p(s,y,"vertex"),Q=_p(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+q+`
`+Q)}else D!==""?Nt("WebGLProgram: Program Info Log:",D):(H===""||z==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:D,vertexShader:{log:H,prefix:x},fragmentShader:{log:z,prefix:p}})}s.deleteShader(y),s.deleteShader(E),v=new Fr(s,m),S=_y(s,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,cy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var Iy=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nu(t),e.set(t,n)),n}},Nu=class{constructor(t){this.id=Iy++,this.code=t,this.usedTimes=0}};function Ly(i){return i===Ii||i===Oa||i===Ba}function Ny(i,t,e,n,s,r){let a=new la,o=new Lu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,R,L,U){let I=R.fog,D=L.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||H,z),Y=f[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,_t=Q!==void 0?Q.length:0,Mt=0;D.morphAttributes.position!==void 0&&(Mt=1),D.morphAttributes.normal!==void 0&&(Mt=2),D.morphAttributes.color!==void 0&&(Mt=3);let jt,j,gt,bt;if(Y){let dt=Ni[Y];jt=dt.vertexShader,j=dt.fragmentShader}else{jt=v.vertexShader,j=v.fragmentShader;let dt=o.getVertexShaderStage(v),qt=o.getFragmentShaderStage(v);o.update(v,dt,qt),gt=dt.id,bt=qt.id}let It=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Oe=L.isBatchedMesh===!0,Dt=!!v.map,ce=!!v.matcap,Te=!!k,Qt=Te&&k.isPMREMTexture===!0,je=!!v.aoMap,Ne=!!v.lightMap,Bn=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,ei=!!v.displacementMap,Ke=!!v.emissiveMap,Tn=!!v.metalnessMap,kn=!!v.roughnessMap,Hn=v.anisotropy>0,O=v.clearcoat>0,Vn=v.diffuseRoughness>0,Ae=v.dispersion>0,Re=v.retroreflectivity>0,ot=v.iridescence>0,Ge=v.sheen>0,Ut=v.transmission>0,Vt=Hn&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,V=O&&!!v.clearcoatRoughnessMap,tt=Vn&&!!v.diffuseRoughnessMap,K=ot&&!!v.iridescenceMap,rt=ot&&!!v.iridescenceThicknessMap,lt=Ge&&!!v.sheenColorMap,Z=Ge&&!!v.sheenRoughnessMap,$=!!v.specularMap,at=!!v.specularColorMap,St=!!v.specularIntensityMap,C=Ut&&!!v.transmissionMap,J=Ut&&!!v.thicknessMap,et=!!v.gradientMap,it=!!v.alphaMap,ut=v.alphaTest>0,ft=!!v.alphaHash,Ft=!!v.extensions,nt=Ri;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Wt=Qt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Rt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:jt,fragmentShader:j,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Oe,batchingColor:Oe&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:ce,envMap:Te,envMapMode:Te&&k.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Wt.length-1:null,envMapSize:Qt?Wt[0].width:null,aoMap:je,lightMap:Ne,bumpMap:Bn,normalMap:Ee,displacementMap:ei,emissiveMap:Ke,normalMapObjectSpace:Ee&&v.normalMapType===kd,normalMapTangentSpace:Ee&&v.normalMapType===hu,packedNormalMap:Ee&&v.normalMapType===hu&&Ly(v.normalMap.format),metalnessMap:Tn,roughnessMap:kn,anisotropy:Hn,anisotropyMap:Vt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Vn,diffuseRoughnessMap:tt,dispersion:Ae,retroreflection:Re,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:Ge,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:$,specularColorMap:at,specularIntensityMap:St,transmission:Ut,transmissionMap:C,thicknessMap:J,gradientMap:et,opaque:v.transparent===!1&&v.blending===Dr&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:ft,combine:v.combine,mapUv:Dt&&d(v.map.channel),aoMapUv:je&&d(v.aoMap.channel),lightMapUv:Ne&&d(v.lightMap.channel),bumpMapUv:Bn&&d(v.bumpMap.channel),normalMapUv:Ee&&d(v.normalMap.channel),displacementMapUv:ei&&d(v.displacementMap.channel),emissiveMapUv:Ke&&d(v.emissiveMap.channel),metalnessMapUv:Tn&&d(v.metalnessMap.channel),roughnessMapUv:kn&&d(v.roughnessMap.channel),anisotropyMapUv:Vt&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(v.sheenRoughnessMap.channel),specularMapUv:$&&d(v.specularMap.channel),specularColorMapUv:at&&d(v.specularColorMap.channel),specularIntensityMapUv:St&&d(v.specularIntensityMap.channel),transmissionMapUv:C&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:it&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ee||Hn),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Dt||it),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===Qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ft&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&v.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],P;if(S){let R=Ni[S];P=sp.clone(R.uniforms)}else P=v.uniforms;return P}function M(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Py(i,S,v,s),c.push(P),h.set(S,P)),P}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function Dy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let M=o(f,d,m,x,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Uy),n.length>1&&n.sort(d||wp),s.length>1&&s.sort(d||wp)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tp,i.set(n,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new se};break;case"SpotLight":e={position:new B,direction:new B,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var By=0;function ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hy(i){let t=new zy,e=Oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Kt,a=new Kt;function o(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,_=0,M=0,y=0,E=0,T=0,v=0,S=0,P=0;c.sort(ky);for(let L=0,U=c.length;L<U;L++){let I=c[L],D=I.color,H=I.intensity,z=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ii?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*H,u+=D.g*H,f+=D.b*H;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=k;let _t=q.getViewportCount();for(let Mt=0;Mt<_t;Mt++)n.sunShadowMatrix[x+Mt]=q.getMatrix(Mt),n.sunShadowCascade[x+Mt]=q._cascadeData[Mt];x+=_t,m++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(D).multiplyScalar(H),Y.distance=z,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[_]=Y;let q=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,q.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=q.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=k,v++}_++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(D).multiplyScalar(H),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=Y,M++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(H),Y.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[y]=Y,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==v||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=v,R.numSpotMaps=S,n.version=By++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Ep(i){let t=new Hy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ep(i),t.set(s,[o])):r>=a.length?(o=new Ep(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`,qy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Xy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ap=new Kt,Ha=new B,Eu=new B;function Yy(i,t,e){let n=new Vs,s=new yt,r=new yt,a=new fe,o=new pl,l=new ml,c={},h=e.maxTextureSize,u={[gs]:Qe,[Qe]:gs,[Pe]:Pe},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Gy,fragmentShader:Wy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let g=this.type;this.render=function(T,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===xd&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ys),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=T.length;D<H;D++){let z=T[D],k=z.shadow;if(k===void 0){Nt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Nr){if(z.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new cn(s.x,s.y,{format:Ii,type:Mn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new fi(s.x,s.y,yn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=wi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ue,k.map.depthTexture.magFilter=ue}else z.isPointLight?(k.map=new Ga(s.x),k.map.depthTexture=new ma(s.x,Ln)):(k.map=new cn(s.x,s.y),k.map.depthTexture=new fi(s.x,s.y,Ln)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=wi,this.type===Pa?(k.map.depthTexture.compareFunction=q?uu:ka,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ue,k.map.depthTexture.magFilter=ue);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);let _t=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Mt=0;Mt<Q;Mt++){let jt=k.getCamera(Mt);if(z.isPointLight){let j=k.camera,gt=k.matrix,bt=z.distance||j.far;bt!==j.far&&(j.far=bt,j.updateProjectionMatrix()),Ha.setFromMatrixPosition(z.matrixWorld),j.position.copy(Ha),Eu.copy(j.position),Eu.add(qy[Mt]),j.up.copy(Xy[Mt]),j.lookAt(Eu),j.updateMatrixWorld(),gt.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Ap.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ap,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(Mt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=k.getFrustum(Mt),y(v,S,jt,z,_t,this.type)}k.isPointLightShadow!==!0&&this.type===Nr&&_(k,S),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,L)};function _(T,v){let S=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new cn(s.x,s.y,{format:Ii,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function M(T,v,S,P){let R=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,I=v.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let H=D[I];H===void 0&&(H=R.clone(),D[I]=H,v.addEventListener("dispose",E)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Nr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=S}return R}function y(T,v,S,P,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Nr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let D=t.update(T),H=T.material;if(Array.isArray(H)){let z=D.groups;for(let k=0,Y=z.length;k<Y;k++){let q=z[k],Q=H[q.materialIndex];if(Q&&Q.visible){let _t=M(T,Q,P,L);T.onBeforeShadow(i,T,v,S,D,_t,q),i.renderBufferDirect(S,null,D,_t,T,q),T.onAfterShadow(i,T,v,S,D,_t,q)}}}else if(H.visible){let z=M(T,H,P,L);T.onBeforeShadow(i,T,v,S,D,z,null),i.renderBufferDirect(S,null,D,z,T,null),T.onAfterShadow(i,T,v,S,D,z,null)}}let I=T.children;for(let D=0,H=I.length;D<H;D++)y(I[D],v,S,P,R,L)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Jy(i,t){function e(){let C=!1,J=new fe,et=null,it=new fe(0,0,0,0);return{setMask:function(ut){et!==ut&&!C&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){C=ut},setClear:function(ut,ft,Ft,nt,Wt){Wt===!0&&(ut*=nt,ft*=nt,Ft*=nt),J.set(ut,ft,Ft,nt),it.equals(J)===!1&&(i.clearColor(ut,ft,Ft,nt),it.copy(J))},reset:function(){C=!1,et=null,it.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,et=null,it=null,ut=null;return{setReversed:function(ft){if(J!==ft){let Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),J=ft;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return J},setTest:function(ft){ft?xt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ft){et!==ft&&!C&&(i.depthMask(ft),et=ft)},setFunc:function(ft){if(J&&(ft=$d[ft]),it!==ft){switch(ft){case qo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ft}},setLocked:function(ft){C=ft},setClear:function(ft){ut!==ft&&(ut=ft,J&&(ft=1-ft),i.clearDepth(ft))},reset:function(){C=!1,et=null,it=null,ut=null,J=!1}}}function s(){let C=!1,J=null,et=null,it=null,ut=null,ft=null,Ft=null,nt=null,Wt=null;return{setTest:function(Rt){C||(Rt?xt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Rt){J!==Rt&&!C&&(i.stencilMask(Rt),J=Rt)},setFunc:function(Rt,dt,qt){(et!==Rt||it!==dt||ut!==qt)&&(i.stencilFunc(Rt,dt,qt),et=Rt,it=dt,ut=qt)},setOp:function(Rt,dt,qt){(ft!==Rt||Ft!==dt||nt!==qt)&&(i.stencilOp(Rt,dt,qt),ft=Rt,Ft=dt,nt=qt)},setLocked:function(Rt){C=Rt},setClear:function(Rt){Wt!==Rt&&(i.clearStencil(Rt),Wt=Rt)},reset:function(){C=!1,J=null,et=null,it=null,ut=null,ft=null,Ft=null,nt=null,Wt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,y=null,E=null,T=null,v=null,S=new se(0,0,0),P=0,R=!1,L=null,U=null,I=null,D=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=Y>=2);let Q=null,_t={},Mt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),j=new fe().fromArray(Mt),gt=new fe().fromArray(jt);function bt(C,J,et,it){let ut=new Uint8Array(4),ft=i.createTexture();i.bindTexture(C,ft),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<et;Ft++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(J+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ft}let It={};It[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(yr),Ee(!1),ei(Gh),xt(i.CULL_FACE),Ne(Ys);function xt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Gt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Oe(C,J){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[C]===J?!1:(i.bindFramebuffer(C,J),f[C]=J,!0)}function Dt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function ce(C,J){let et=m,it=!1;if(C){et=d.get(J),et===void 0&&(et=[],d.set(J,et));let ut=C.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ft=ut.length;ft<Ft;ft++)et[ft]=i.COLOR_ATTACHMENT0+ft;et.length=ut.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function Te(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let Qt={[Js]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};Qt[Md]=i.MIN,Qt[Sd]=i.MAX;let je={[bd]:i.ZERO,[wd]:i.ONE,[Td]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Yh]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Rd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(C,J,et,it,ut,ft,Ft,nt,Wt,Rt){if(C===Ys){p===!0&&(Gt(i.BLEND),p=!1);return}if(p===!1&&(xt(i.BLEND),p=!0),C!==vd){if(C!==g||Rt!==R){if((_!==Js||E!==Js)&&(i.blendEquation(i.FUNC_ADD),_=Js,E=Js),Rt)switch(C){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ia:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}M=null,y=null,T=null,v=null,S.set(0,0,0),P=0,g=C,R=Rt}return}ut=ut||J,ft=ft||et,Ft=Ft||it,(J!==_||ut!==E)&&(i.blendEquationSeparate(Qt[J],Qt[ut]),_=J,E=ut),(et!==M||it!==y||ft!==T||Ft!==v)&&(i.blendFuncSeparate(je[et],je[it],je[ft],je[Ft]),M=et,y=it,T=ft,v=Ft),(nt.equals(S)===!1||Wt!==P)&&(i.blendColor(nt.r,nt.g,nt.b,Wt),S.copy(nt),P=Wt),g=C,R=!1}function Bn(C,J){C.side===Pe?Gt(i.CULL_FACE):xt(i.CULL_FACE);let et=C.side===Qe;J&&(et=!et),Ee(et),C.blending===Dr&&C.transparent===!1?Ne(Ys):Ne(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let it=C.stencilWrite;o.setTest(it),it&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Tn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function ei(C){C!==md?(xt(i.CULL_FACE),C!==U&&(C===Gh?i.cullFace(i.BACK):C===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),U=C}function Ke(C){C!==I&&(k&&i.lineWidth(C),I=C)}function Tn(C,J,et){C?(xt(i.POLYGON_OFFSET_FILL),(D!==J||H!==et)&&(D=J,H=et,a.getReversed()&&(J=-J,et=-et),i.polygonOffset(J,et))):Gt(i.POLYGON_OFFSET_FILL)}function kn(C){C?xt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Hn(C){C===void 0&&(C=i.TEXTURE0+z-1),Q!==C&&(i.activeTexture(C),Q=C)}function O(C,J,et){et===void 0&&(Q===null?et=i.TEXTURE0+z-1:et=Q);let it=_t[et];it===void 0&&(it={type:void 0,texture:void 0},_t[et]=it),(it.type!==C||it.texture!==J)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(C,J||It[C]),it.type=C,it.texture=J)}function Vn(){let C=_t[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function ot(){try{i.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function b(){try{i.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function V(){try{i.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function K(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function rt(C,J){u[C]!==J&&(i.pixelStorei(C,J),u[C]=J)}function lt(C){j.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function Z(C){gt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function $(C,J){let et=c.get(J);et===void 0&&(et=new WeakMap,c.set(J,et));let it=et.get(C);it===void 0&&(it=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,it,it),et.set(C,it))}function at(C,J,et){let ut=c.get(J).get(C);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,_t={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,y=null,E=null,T=null,v=null,S=new se(0,0,0),P=0,R=!1,L=null,U=null,I=null,D=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Oe,getBoundFramebuffer:Dt,drawBuffers:ce,useProgram:Te,setBlending:Ne,setMaterial:Bn,setFlipSided:Ee,setCullFace:ei,setLineWidth:Ke,setPolygonOffset:Tn,setScissorTest:kn,activeTexture:Hn,bindTexture:O,unbindTexture:Vn,compressedTexImage2D:Ae,compressedTexImage3D:Re,texImage2D:V,texImage3D:tt,pixelStorei:rt,getParameter:K,updateUBOMapping:$,uniformBlockBinding:at,texStorage2D:A,texStorage3D:b,texSubImage2D:ot,texSubImage3D:Ge,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Vt,scissor:lt,viewport:Z,reset:St}}function Zy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):Mr("canvas")}function _(A,b,V){let tt=1,K=Vt(A);if((K.width>V||K.height>V)&&(tt=V/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(tt*K.width),lt=Math.floor(tt*K.height);f===void 0&&(f=g(rt,lt));let Z=b?g(rt,lt):f;return Z.width=rt,Z.height=lt,Z.getContext("2d").drawImage(A,0,0,rt,lt),Nt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+lt+")."),Z}else return"data"in A&&Nt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function M(A){return A.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,b,V,tt,K,rt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),V===i.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),V===i.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),V===i.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let $=rt?ra:ee.getTransfer(K);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=$===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),V===i.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,b){let V;return A?b===null||b===Ln||b===Zs?V=i.DEPTH24_STENCIL8:b===yn?V=i.DEPTH32F_STENCIL8:b===Ur&&(V=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ln||b===Zs?V=i.DEPTH_COMPONENT24:b===yn?V=i.DEPTH_COMPONENT32F:b===Ur&&(V=i.DEPTH_COMPONENT16),V}function S(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==ue&&A.minFilter!==Le?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);n.get(A).__ref=b,m.add(b),x.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function L(A){I(A.target)}function U(A){D(A.target)}function I(A){A.removeEventListener("dispose",L),R(A),z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function D(A){A.removeEventListener("dispose",U),R(A),Y(A)}function H(){for(let A of m){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):I(b))}m.clear(),u.clear()}function z(A){let b=n.get(A);if(b.__webglInit===void 0)return;let V=A.source,tt=d.get(V);if(tt){let K=tt[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(A),Object.keys(tt).length===0&&d.delete(V)}n.remove(A)}function k(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let V=A.source,tt=d.get(V);delete tt[b.__cacheKey],a.memory.textures--}function Y(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&I(V),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let rt=0;rt<b.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=A.textures;for(let K=0,rt=tt.length;K<rt;K++){let lt=n.get(tt[K]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(A)}let q=0;function Q(){q=0}function _t(){return q}function Mt(A){q=A}function jt(){let A=q;return A>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function j(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function gt(A,b){let V=n.get(A);if(A.isVideoTexture&&Ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let tt=A.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(V,A,b);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function bt(A,b){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Ne(V,A,b);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function It(A,b){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Ne(V,A,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function xt(A,b){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Bn(V,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Gt={[Os]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},Oe={[ue]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[iu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Od]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Dt={[Vd]:i.NEVER,[fu]:i.ALWAYS,[Gd]:i.LESS,[ka]:i.LEQUAL,[Wd]:i.EQUAL,[uu]:i.GEQUAL,[qd]:i.GREATER,[Xd]:i.NOTEQUAL};function ce(A,b){let V=b.magFilter,tt=b.minFilter;if(b.type===yn&&b.format!==wi&&b.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((V!==ue||tt!==ue&&tt!==Rl)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ue,tt=tt!==ue&&tt!==Le&&b.mipmaps.length>0?Rl:ue),i.texParameteri(A,i.TEXTURE_WRAP_S,Gt[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Gt[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Gt[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Oe[V]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Oe[tt]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ue||b.minFilter!==iu&&b.minFilter!==Ci||b.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Te(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",L),P(b));let tt=b.source,K=d.get(tt);K===void 0&&(K={},d.set(tt,K));let rt=j(b);if(rt!==A.__cacheKey){K[rt]===void 0&&(K[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[rt].usedTimes++;let lt=K[A.__cacheKey];lt!==void 0&&(K[A.__cacheKey].usedTimes--,lt.usedTimes===0&&k(b)),A.__cacheKey=rt,A.__webglTexture=K[rt].texture}return V}function Qt(A,b,V){return Math.floor(Math.floor(A/V)/b)}function je(A,b,V,tt){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,tt,b.data);else{rt.sort((St,C)=>St.start-C.start);let lt=0;for(let St=1;St<rt.length;St++){let C=rt[lt],J=rt[St],et=C.start+C.count,it=Qt(J.start,b.width,4),ut=Qt(C.start,b.width,4);J.start<=et+1&&it===ut&&Qt(J.start+J.count-1,b.width,4)===it?C.count=Math.max(C.count,J.start+J.count-C.start):(++lt,rt[lt]=J)}rt.length=lt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let St=0,C=rt.length;St<C;St++){let J=rt[St],et=Math.floor(J.start/4),it=Math.ceil(J.count/4),ut=et%b.width,ft=Math.floor(et/b.width),Ft=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,ut,ft,Ft,nt,V,tt,b.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Ne(A,b,V){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let K=Te(A,b),rt=b.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+V);let lt=n.get(rt);if(rt.version!==lt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),Wt=b.colorSpace===Nn?null:ee.getPrimaries(b.colorSpace),Rt=b.colorSpace===Nn||nt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=_(b.image,!1,s.maxTextureSize);$=Ut(b,$);let at=r.convert(b.format,b.colorSpace),St=r.convert(b.type),C=T(b.internalFormat,at,St,b.normalized,b.colorSpace,b.isVideoTexture);ce(tt,b);let J,et=b.mipmaps,it=b.isVideoTexture!==!0,ut=lt.__version===void 0||K===!0,ft=rt.dataReady,Ft=S(b,$);if(b.isDepthTexture)C=v(b.format===Pi,b.type),ut&&(it?e.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,at,St,null));else if(b.isDataTexture)if(et.length>0){it&&ut&&e.texStorage2D(i.TEXTURE_2D,Ft,C,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)J=et[nt],it?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,J.width,J.height,at,St,J.data):e.texImage2D(i.TEXTURE_2D,nt,C,J.width,J.height,0,at,St,J.data);b.generateMipmaps=!1}else it?(ut&&e.texStorage2D(i.TEXTURE_2D,Ft,C,$.width,$.height),ft&&je(b,$,at,St)):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,at,St,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,C,et[0].width,et[0].height,$.depth);for(let nt=0,Wt=et.length;nt<Wt;nt++)if(J=et[nt],b.format!==hn)if(at!==null)if(it){if(ft)if(b.layerUpdates.size>0){let Rt=_u(J.width,J.height,b.format,b.type);for(let dt of b.layerUpdates){let qt=J.data.subarray(dt*Rt/J.data.BYTES_PER_ELEMENT,(dt+1)*Rt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,J.width,J.height,1,at,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,J.width,J.height,$.depth,at,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,C,J.width,J.height,$.depth,0,J.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,J.width,J.height,$.depth,at,St,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,C,J.width,J.height,$.depth,0,at,St,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(i.TEXTURE_2D,Ft,C,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)J=et[nt],b.format!==hn?at!==null?it?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,J.width,J.height,at,J.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,C,J.width,J.height,0,J.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,J.width,J.height,at,St,J.data):e.texImage2D(i.TEXTURE_2D,nt,C,J.width,J.height,0,at,St,J.data)}else if(b.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,C,$.width,$.height,$.depth),ft)if(b.layerUpdates.size>0){let nt=_u($.width,$.height,b.format,b.type);for(let Wt of b.layerUpdates){let Rt=$.data.subarray(Wt*nt/$.data.BYTES_PER_ELEMENT,(Wt+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,$.width,$.height,1,at,St,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,at,St,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,at,St,$.data);else if(b.isData3DTexture)it?(ut&&e.texStorage3D(i.TEXTURE_3D,Ft,C,$.width,$.height,$.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,at,St,$.data)):e.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,at,St,$.data);else if(b.isFramebufferTexture){if(ut)if(it)e.texStorage2D(i.TEXTURE_2D,Ft,C,$.width,$.height);else{let nt=$.width,Wt=$.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,C,nt,Wt,0,at,St,null),nt>>=1,Wt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),u.add(b),nt.onpaint=qt=>{let Be=qt.changedElements;for(let ni of u)Be.includes(ni.image)&&(ni.needsUpdate=!0)},nt.requestPaint();return}let Wt;try{Wt=nt.getElementImageDefaultSize($)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;nt.requestPaint();return}let Rt=Math.ceil(Wt.width),dt=Math.ceil(Wt.height);if(Rt===0||dt===0)return;(ut||A.__width!==Rt||A.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Rt,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ut){let nt=Vt(et[0]);e.texStorage2D(i.TEXTURE_2D,Ft,C,nt.width,nt.height)}for(let nt=0,Wt=et.length;nt<Wt;nt++)J=et[nt],it?ft&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,St,J):e.texImage2D(i.TEXTURE_2D,nt,C,at,St,J);b.generateMipmaps=!1}else if(it){if(ut){let nt=Vt($);e.texStorage2D(i.TEXTURE_2D,Ft,C,nt.width,nt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,St,$)}else e.texImage2D(i.TEXTURE_2D,0,C,at,St,$);M(b)&&b.mipmapsAutoUpdate===!0&&y(tt),lt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Bn(A,b,V){if(b.image.length!==6)return;let tt=Te(A,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let rt=n.get(K);if(K.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let lt=ee.getPrimaries(ee.workingColorSpace),Z=b.colorSpace===Nn?null:ee.getPrimaries(b.colorSpace),$=b.colorSpace===Nn||lt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let at=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,C=[];for(let dt=0;dt<6;dt++)!at&&!St?C[dt]=_(b.image[dt],!0,s.maxCubemapSize):C[dt]=St?b.image[dt].image:b.image[dt],C[dt]=Ut(b,C[dt]);let J=C[0],et=r.convert(b.format,b.colorSpace),it=r.convert(b.type),ut=T(b.internalFormat,et,it,b.normalized,b.colorSpace),ft=b.isVideoTexture!==!0,Ft=rt.__version===void 0||tt===!0,nt=K.dataReady,Wt=S(b,J);ce(i.TEXTURE_CUBE_MAP,b);let Rt;if(b.isDepthTexture){if(ut=v(b.format===Pi,b.type),Ft)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,J.width,J.height,0,et,it,null)}else if(at){ft&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ut,J.width,J.height);for(let dt=0;dt<6;dt++){Rt=C[dt].mipmaps;for(let qt=0;qt<Rt.length;qt++){let Be=Rt[qt];b.format!==hn?et!==null?ft?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt,0,0,Be.width,Be.height,et,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt,ut,Be.width,Be.height,0,Be.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt,0,0,Be.width,Be.height,et,it,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt,ut,Be.width,Be.height,0,et,it,Be.data)}}}else{if(Rt=b.mipmaps,ft&&Ft){Rt.length>0&&Wt++;let dt=Vt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ut,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(St){ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,C[dt].width,C[dt].height,et,it,C[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,C[dt].width,C[dt].height,0,et,it,C[dt].data);for(let qt=0;qt<Rt.length;qt++){let ni=Rt[qt].image[dt].image;ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt+1,0,0,ni.width,ni.height,et,it,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt+1,ut,ni.width,ni.height,0,et,it,ni.data)}}else{ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,et,it,C[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,et,it,C[dt]);for(let qt=0;qt<Rt.length;qt++){let Be=Rt[qt];ft?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt+1,0,0,et,it,Be.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,qt+1,ut,et,it,Be.image[dt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),rt.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ee(A,b,V,tt,K,rt){let lt=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),$=T(V.internalFormat,lt,Z,V.normalized,V.colorSpace),at=n.get(b),St=n.get(V);if(St.__renderTarget=b,!at.__hasExternalTextures){let C=Math.max(1,b.width>>rt),J=Math.max(1,b.height>>rt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,$,C,J,b.depth,0,lt,Z,null):e.texImage2D(K,rt,$,C,J,0,lt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ot(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,St.__webglTexture,0,Re(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,St.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ei(A,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let tt=b.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,rt=v(b.stencilBuffer,K),lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(b),rt,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(b),rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,A)}else{let tt=b.textures;for(let K=0;K<tt.length;K++){let rt=tt[K],lt=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),$=T(rt.internalFormat,lt,Z,rt.normalized,rt.colorSpace);ot(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(b),$,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(A,b,V){let tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(b.depthTexture);K.__renderTarget=b;let rt=tt?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||rt.width!==b.width||rt.height!==b.height)&&(rt.width=b.width,rt.height=b.height,b.depthTexture.needsUpdate=!0),tt?xt(b.depthTexture,0):gt(b.depthTexture,0);let lt=K.__webglTexture,Z=Re(b),$=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,at=b.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===wi)ot(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,lt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,lt,0);else if(b.depthTexture.format===Pi)ot(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,lt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(A){let b=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=tt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let tt=0;tt<6;tt++)Ke(b.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?Ke(b.__webglFramebuffer[0],A,0):Ke(b.__webglFramebuffer,A,0);else if(V){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),ei(b.__webglDepthbuffer[tt],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ei(b.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(A,b,V){let tt=n.get(A);b!==void 0&&Ee(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Tn(A)}function Hn(A){let b=A.texture,V=n.get(A),tt=n.get(b);A.addEventListener("dispose",U),P(A);let K=A.textures,rt=A.isWebGLCubeRenderTarget===!0,lt=K.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,a.memory.textures++),rt){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[Z][$]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(lt)for(let Z=0,$=K.length;Z<$;Z++){let at=n.get(K[Z]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let $=K[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let at=r.convert($.format,$.colorSpace),St=r.convert($.type),C=T($.internalFormat,at,St,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),J=Re(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ei(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Ee(V.__webglFramebuffer[Z][$],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Ee(V.__webglFramebuffer[Z],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Z=0,$=K.length;Z<$;Z++){let at=K[Z],St=n.get(at),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,St.__webglTexture),ce(C,at),Ee(V.__webglFramebuffer,A,at,i.COLOR_ATTACHMENT0+Z,C,0),M(at)&&y(C)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),ce(Z,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Ee(V.__webglFramebuffer[$],A,b,i.COLOR_ATTACHMENT0,Z,$);else Ee(V.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Z,0);M(b)?y(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Tn(A)}function O(A){let b=A.textures;for(let V=0,tt=b.length;V<tt;V++){let K=b[V];if(M(K)&&K.mipmapsAutoUpdate===!0){let rt=E(A),lt=n.get(K).__webglTexture;e.bindTexture(rt,lt),y(rt),e.unbindTexture()}}}let Vn=[];function Ae(A){if(A.samples>0){if(ot(A)===!1){let b=A.textures,V=A.width,tt=A.height,K=i.COLOR_BUFFER_BIT,rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(A),Z=b.length>1;if(Z)for(let at=0;at<b.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<b.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let St=n.get(b[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,K,i.NEAREST),l===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Vn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<b.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let St=n.get(b[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Re(A){return Math.min(s.maxSamples,A.samples)}function ot(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ge(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ut(A,b){let V=A.colorSpace,tt=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Bs&&V!==Nn&&(ee.getTransfer(V)===le?(tt!==hn||K!==_n)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",V)),b}function Vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=kn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ot,this.dispose=H}function $y(i,t){function e(n,s=Nn){let r,a=ee.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===hn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Da||n===Ua||n===Fa||n===za)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===zl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Oa||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Hl)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===Yl||n===Jl||n===Zl||n===$l||n===jl||n===Kl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Ba||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:jy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Du,g={},_=e.getContextAttributes(),M=null,y=null,E=[],T=[],v=new yt,S=null,P=null,R=new xn;R.viewport=new fe;let L=new xn;L.viewport=new fe;let U=[R,L],I=new El,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let gt=E[j];return gt===void 0&&(gt=new wr,E[j]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(j){let gt=E[j];return gt===void 0&&(gt=new wr,E[j]=gt),gt.getGripSpace()},this.getHand=function(j){let gt=E[j];return gt===void 0&&(gt=new wr,E[j]=gt),gt.getHandSpace()};function z(j){let gt=T.indexOf(j.inputSource);if(gt===-1)return;let bt=E[gt];bt!==void 0&&(bt.update(j.inputSource,j.frame,c||a),bt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<E.length;j++){let gt=T[j];gt!==null&&(T[j]=null,E[j].disconnect(gt))}D=null,H=null,p.reset();for(let j in g)delete g[j];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?Pi:wi,It=_.stencil?Zs:Ln);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new cn(f.textureWidth,f.textureHeight,{format:hn,type:_n,depthTexture:new fi(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new cn(d.framebufferWidth,d.framebufferHeight,{format:hn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(j){for(let gt=0;gt<j.removed.length;gt++){let bt=j.removed[gt],It=T.indexOf(bt);It>=0&&(T[It]=null,E[It].disconnect(bt))}for(let gt=0;gt<j.added.length;gt++){let bt=j.added[gt],It=T.indexOf(bt);if(It===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=T.length){T.push(bt),It=Gt;break}else if(T[Gt]===null){T[Gt]=bt,It=Gt;break}if(It===-1)break}let xt=E[It];xt&&xt.connect(bt)}}function q(j,gt){gt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(gt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let gt=j.near,bt=j.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),I.near=L.near=R.near=gt,I.far=L.far=R.far=bt,(D!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,H=I.far),I.layers.mask=j.layers.mask|6,R.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let It=j.parent,xt=I.cameras;q(I,It);for(let Gt=0;Gt<xt.length;Gt++)q(xt[Gt],It);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,I,It)};function Q(j,gt,bt){bt===null?j.matrix.copy(gt.matrixWorld):(j.matrix.copy(bt.matrixWorld),j.matrix.invert(),j.matrix.multiply(gt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(gt.projectionMatrix),j.projectionMatrixInverse.copy(gt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=tl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let _t=null;function Mt(j,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let It=!1;bt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let Dt=0;Dt<bt.length;Dt++){let ce=bt[Dt],Te=null;if(d!==null)Te=d.getViewport(ce);else{let je=u.getViewSubImage(f,ce);Te=je.viewport,Dt===0&&(t.setRenderTargetTextures(y,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(y))}let Qt=U[Dt];Qt===void 0&&(Qt=new xn,Qt.layers.enable(Dt),Qt.viewport=new fe,U[Dt]=Qt),Qt.matrix.fromArray(ce.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ce.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Te.x,Te.y,Te.width,Te.height),Dt===0&&(I.matrix.copy(Qt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Dt=u.getDepthInformation(bt[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Dt=0;Dt<bt.length;Dt++){let ce=bt[Dt].camera;if(ce){let Te=g[ce];Te||(Te=new ga,g[ce]=Te);let Qt=u.getCameraImage(ce);Te.sourceTexture=Qt}}}}for(let bt=0;bt<E.length;bt++){let It=T[bt],xt=E[bt];It!==null&&xt!==void 0&&xt.update(It,gt,c||a)}_t&&_t(j,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let jt=new Rp;jt.setAnimationLoop(Mt),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}},Qy=new Kt,Op=new kt;Op.set(-1,0,0,0,1,0,0,0,1);function t1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,gu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Op),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e1(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let M=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,v=y.length;T<v;T++){let S=y[T];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],T,P,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,E){if(f(_,M,y,E)===!0){let T=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let R=v[P],L=x(R,!0);u(R,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,E){let T=_.value,v=M+"_"+y;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let S=E[v],P=!1;for(let R=0;R<T.length;R++)d(T[R],S,R)===!0&&(P=!0);return P}return d(T,E,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let E=M[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,E=16;for(let v=0,S=M.length;v<S;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,L=P.length;R<L;R++){let U=P[R],I=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(M[v])||Array.isArray(U.value),H=y;for(let k=0,Y=I.length;k<Y;k++){let q=I[k],Q=x(q,D),_t=y%E,Mt=_t%Q.boundary,jt=_t+Mt;y+=Mt,jt!==0&&E-jt<Q.storage&&(y+=E-jt),k===0&&(H=y),y+=Q.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((y-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let T=y%E;return T>0&&(y+=E-T),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var n1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function i1(){return Li===null&&(Li=new $i(n1,16,16,Ii,Mn),Li.name="DFG_LUT",Li.minFilter=Le,Li.magFilter=Le,Li.wrapS=Si,Li.wrapT=Si,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var _c=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([Ul,Dl,Nl]),g=new Set([_n,Ln,Ur,Zs,Pl,Il]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,I=null,D=null,H=null;this._outputColorSpace=Rn;let z=0,k=0,Y=null,q=-1,Q=null,_t=new fe,Mt=new fe,jt=null,j=new se(0),gt=0,bt=e.width,It=e.height,xt=1,Gt=null,Oe=null,Dt=new fe(0,0,bt,It),ce=new fe(0,0,bt,It),Te=!1,Qt=new Vs,je=new rl,Ne=!1,Bn=!1,Ee=new Kt,ei=new B,Ke=new fe,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function Hn(){return Y===null?xt:1}let O=n;function Vn(w,F){return e.getContext(w,F)}let Ae,Re,ot,Ge,Ut,Vt,A,b,V,tt,K,rt,lt,Z,$,at,St,C,J,et,it,ut,ft;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),O===null){let F="webgl2";if(O=Vn(F,w),O===null)throw Vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(w){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),zt("WebGLRenderer: "+w.message),w}function Ft(){Ae=new p_(O),Ae.init(),it=new $y(O,Ae),Re=new i_(O,Ae,t,it),ot=new Jy(O,Ae),Re.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),I=O.createFramebuffer(),D=O.createFramebuffer(),H=O.createFramebuffer(),Ge=new x_(O),Ut=new Dy,Vt=new Zy(O,Ae,ot,Ut,Re,it,Ge),A=new d_(R),b=new gg(O),ut=new e_(O,b),V=new m_(O,b,Ge,ut),tt=new __(O,V,b,ut,Ge),C=new v_(O,Re,Vt),$=new s_(Ut),K=new Ny(R,A,Ae,Re,ut,$),rt=new t1(R,Ut),lt=new Fy,Z=new Vy(Ae),St=new t_(R,A,ot,tt,m,l),at=new Yy(R,tt,Re),ft=new e1(O,Ge,Re,ot),J=new n_(O,Ae,Ge),et=new g_(O,Ae,Ge),Ge.programs=K.programs,R.capabilities=Re,R.extensions=Ae,R.properties=Ut,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Ge}x!==_n&&(P=new M_(x,e.width,e.height,o,s,r));let nt=new Uu(R,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(w){w===void 0||w===xt||(xt=w,this.setSize(bt,It,!1))},this.getSize=function(w){return w.set(bt,It)},this.setSize=function(w,F,X=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=w,It=F,e.width=Math.floor(w*xt),e.height=Math.floor(F*xt),X===!0&&(e.style.width=w+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(bt*xt,It*xt).floor()},this.setDrawingBufferSize=function(w,F,X){bt=w,It=F,xt=X,e.width=Math.floor(w*X),e.height=Math.floor(F*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===_n){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_t)},this.getViewport=function(w){return w.copy(Dt)},this.setViewport=function(w,F,X,G){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,F,X,G),ot.viewport(_t.copy(Dt).multiplyScalar(Hn()).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,F,X,G){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,F,X,G),ot.scissor(Mt.copy(ce).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(w){ot.setScissorTest(Te=w)},this.setOpaqueSort=function(w){Gt=w},this.setTransparentSort=function(w){Oe=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,X=!0){let G=0;if(w){let W=!1;if(Y!==null){let ct=Y.texture.format;W=p.has(ct)}if(W){let ct=Y.texture.type,wt=g.has(ct),ht=St.getClearColor(),vt=St.getClearAlpha(),Pt=ht.r,Bt=ht.g,te=ht.b;wt?(_[0]=Pt,_[1]=Bt,_[2]=te,_[3]=vt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Pt,M[1]=Bt,M[2]=te,M[3]=vt,O.clearBufferiv(O.COLOR,0,M))}else G|=O.COLOR_BUFFER_BIT}F&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),P!==null&&P.dispose(),St.dispose(),lt.dispose(),Z.dispose(),Vt.dispose(),Ut.dispose(),A.dispose(),tt.dispose(),V.dispose(),ut.dispose(),ft.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Sf),nt.removeEventListener("sessionend",bf),Ps.stop()};function Wt(w){w.preventDefault(),oa("WebGLRenderer: Context Lost."),L=!0}function Rt(){oa("WebGLRenderer: Context Restored."),L=!1;let w=Ge.autoReset,F=at.enabled,X=at.autoUpdate,G=at.needsUpdate,W=at.type;Ft(),Ge.autoReset=w,at.enabled=F,at.autoUpdate=X,at.needsUpdate=G,at.type=W}function dt(w){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let F=w.target;F.removeEventListener("dispose",qt),Be(F)}function Be(w){ni(w),Ut.remove(w)}function ni(w){let F=Ut.get(w).programs;F!==void 0&&(F.forEach(function(X){K.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,G,W,ct){F===null&&(F=Tn);let wt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ht=Km(w,F,X,G,W);ot.setMaterial(G,wt);let vt=X.index,Pt=1;if(G.wireframe===!0){if(vt=V.getWireframeAttribute(X),vt===void 0)return;Pt=2}let Bt=X.drawRange,te=X.attributes.position,At=Bt.start*Pt,Zt=(Bt.start+Bt.count)*Pt;ct!==null&&(At=Math.max(At,ct.start*Pt),Zt=Math.min(Zt,(ct.start+ct.count)*Pt)),vt!==null?(At=Math.max(At,0),Zt=Math.min(Zt,vt.count)):te!=null&&(At=Math.max(At,0),Zt=Math.min(Zt,te.count));let De=Zt-At;if(De<0||De===1/0)return;ut.setup(W,G,ht,X,vt);let _e,xe=J;if(vt!==null&&(_e=b.get(vt),xe=et,xe.setIndex(_e)),W.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*Hn()),xe.setMode(O.LINES)):xe.setMode(O.TRIANGLES);else if(W.isLine){let rn=G.linewidth;rn===void 0&&(rn=1),ot.setLineWidth(rn*Hn()),W.isLineSegments?xe.setMode(O.LINES):W.isLineLoop?xe.setMode(O.LINE_LOOP):xe.setMode(O.LINE_STRIP)}else W.isPoints?xe.setMode(O.POINTS):W.isSprite&&xe.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rn=W._multiDrawStarts,Tt=W._multiDrawCounts,mn=W._multiDrawCount,ae=vt?b.get(vt).bytesPerElement:1,Is=Ut.get(G).currentProgram.getUniforms();for(let an=0;an<mn;an++)Is.setValue(O,"_gl_DrawID",an),xe.render(rn[an]/ae,Tt[an])}else if(W.isInstancedMesh)xe.renderInstances(At,De,W.count);else if(X.isInstancedBufferGeometry){let rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,rn);xe.renderInstances(At,De,Tt)}else xe.render(At,De)};function Mf(w,F,X,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),Ne===!0&&$.setState(w,X,!1),w.transparent===!0&&w.side===Pe&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,Jr(w,F,G),w.side=gs,w.needsUpdate=!0,Jr(w,F,G),w.side=Pe):Jr(w,F,G)}this.compile=function(w,F,X=null){X===null&&(X=w),U!==null&&U.renderStart(w,F,X),T=Z.get(X),T.init(F),S.push(T),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),w!==X&&w.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Bn=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,Bn),Ne===!0&&$.setGlobalState(this.clippingPlanes,F),U!==null&&at.render(T.state.shadowsArray,X,F);let G=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ct=W.material;if(ct)if(Array.isArray(ct))for(let wt=0;wt<ct.length;wt++){let ht=ct[wt];Mf(ht,X,F,W),G.add(ht)}else Mf(ct,X,F,W),G.add(ct)}),T=S.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,F,X=null){let G=this.compile(w,F,X);return new Promise(W=>{function ct(){if(G.forEach(function(wt){let vt=Ut.get(wt).currentProgram;(vt===void 0||vt.isReady())&&G.delete(wt)}),G.size===0){W(w);return}setTimeout(ct,10)}Ae.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let rh=null;function $m(w){rh&&rh(w)}function Sf(){Ps.stop()}function bf(){Ps.start()}let Ps=new Rp;Ps.setAnimationLoop($m),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(w){rh=w,nt.setAnimationLoop(w),w===null?Ps.stop():Ps.start()},nt.addEventListener("sessionstart",Sf),nt.addEventListener("sessionend",bf),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(w,F);let X=nt.enabled===!0&&nt.isPresenting===!0,G=P!==null&&(Y===null||X)&&P.begin(R,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,F,Y),T=Z.get(w,S.length),T.init(F),T.state.textureUnits=Vt.getTextureUnits(),S.push(T),Ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?je.setFromArrayCamera(F):Qt.setFromProjectionMatrix(Ee,Wn,F.reversedDepth),Bn=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,Bn),E=lt.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&ah(wt,F,-1/0,R.sortObjects)}ah(w,F,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Gt,Oe),kn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,kn&&St.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&$.beginShadows();let W=T.state.shadowsArray;if(at.render(W,w,F),Ne===!0&&$.endShadows(),(G&&P.hasRenderPass())===!1){let wt=E.opaque,ht=E.transmissive;if(T.setupLights(),F.isArrayCamera){let vt=F.cameras;if(ht.length>0)for(let Pt=0,Bt=vt.length;Pt<Bt;Pt++){let te=vt[Pt];Tf(wt,ht,w,te)}kn&&St.render(w);for(let Pt=0,Bt=vt.length;Pt<Bt;Pt++){let te=vt[Pt];wf(E,w,te,te.viewport)}}else ht.length>0&&Tf(wt,ht,w,F),kn&&St.render(w),wf(E,w,F)}Y!==null&&k===0&&(Vt.updateMultisampleRenderTarget(Y),Vt.updateRenderTargetMipmap(Y)),G&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,F),ut.resetDefaultState(),q=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Vt.setTextureUnits(T.state.textureUnits),Ne===!0&&$.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function ah(w,F,X,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let wt=F.isArrayCamera?je:Qt;if(!w.frustumCulled||w.intersectsFrustum(wt)){G&&Ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ee);let ht=tt.update(w),vt=w.material;vt.visible&&E.push(w,ht,vt,X,Ke.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let wt=F.isArrayCamera?je:Qt;if(!w.frustumCulled||w.intersectsFrustum(wt)){let ht=tt.update(w),vt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ke.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ke.copy(ht.boundingSphere.center)),Ke.applyMatrix4(w.matrixWorld).applyMatrix4(Ee)),Array.isArray(vt)){let Pt=ht.groups;for(let Bt=0,te=Pt.length;Bt<te;Bt++){let At=Pt[Bt],Zt=vt[At.materialIndex];Zt&&Zt.visible&&E.push(w,ht,Zt,X,Ke.z,At,F)}}else vt.visible&&E.push(w,ht,vt,X,Ke.z,null,F)}}}let ct=w.children;for(let wt=0,ht=ct.length;wt<ht;wt++)ah(ct[wt],F,X,G)}function wf(w,F,X,G){let{opaque:W,transmissive:ct,transparent:wt}=w;T.setupLightsView(X),Ne===!0&&$.setGlobalState(R.clippingPlanes,X),G&&ot.viewport(_t.copy(G)),W.length>0&&lo(W,F,X),ct.length>0&&lo(ct,F,X),wt.length>0&&lo(wt,F,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Tf(w,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let At=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new cn(1,1,{generateMipmaps:!0,type:At?Mn:_n,minFilter:Ci,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ct=T.state.transmissionRenderTarget[G.id],wt=G.viewport||_t;ct.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),vt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(j),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),kn&&St.render(X);let Bt=R.toneMapping;R.toneMapping=Ri;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Ne===!0&&$.setGlobalState(R.clippingPlanes,G),lo(w,X,G),Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Zt=0,De=F.length;Zt<De;Zt++){let _e=F[Zt],{object:xe,geometry:rn,material:Tt,group:mn}=_e;if(Tt.side===Pe&&xe.layers.test(G.layers)){let ae=Tt.side;Tt.side=Qe,Tt.needsUpdate=!0,Ef(xe,X,G,rn,Tt,mn),Tt.side=ae,Tt.needsUpdate=!0,At=!0}}At===!0&&(Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,vt,Pt),R.setClearColor(j,gt),te!==void 0&&(G.viewport=te),R.toneMapping=Bt}function lo(w,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ct=w.length;W<ct;W++){let wt=w[W],{object:ht,geometry:vt,group:Pt}=wt,Bt=wt.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),ht.layers.test(X.layers)&&Ef(ht,F,X,vt,Bt,Pt)}}function Ef(w,F,X,G,W,ct){U!==null&&W.isNodeMaterial&&U.setObject(w,W),w.onBeforeRender(R,F,X,G,W,ct),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(R,F,X,G,w,ct),W.transparent===!0&&W.side===Pe&&W.forceSinglePass===!1?(W.side=Qe,W.needsUpdate=!0,R.renderBufferDirect(X,F,G,W,w,ct),W.side=gs,W.needsUpdate=!0,R.renderBufferDirect(X,F,G,W,w,ct),W.side=Pe):R.renderBufferDirect(X,F,G,W,w,ct),w.onAfterRender(R,F,X,G,W,ct)}function Af(w){let F=0;for(let X of w)X.texture!==null&&F++;return F}function Jr(w,F,X){F.isScene!==!0&&(F=Tn);let G=Ut.get(w),W=T.state.lights,ct=T.state.shadowsArray,wt=W.state.version,ht=K.getParameters(w,W.state,ct,F,X,T.state.lightProbeGridArray),vt=K.getProgramCacheKey(ht),Pt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Bt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=A.get(w.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",qt),Pt=new Map,G.programs=Pt,G.programVariants=new Map);let te=Pt.get(vt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===wt)return Cf(w,ht),te}else ht.uniforms=K.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,X,ht),w.onBeforeCompile(ht,R),te=K.acquireProgram(ht,vt),Pt.set(vt,te),G.uniforms=ht.uniforms;let At=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=$.uniform),Cf(w,ht),G.needsLights=t0(w),G.lightsStateVersion=wt,G.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Af(T.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function jm(w,F,X,G,W){let ct=Ut.get(w),wt=ct.currentProgram.id+","+G+","+W,ht=ct.programVariants.get(wt);return ht===void 0?(ht=Jr(w,F,X),ct.programVariants.set(wt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=G,ct.toneMapping=W),ht}function Rf(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Cf(w,F){let X=Ut.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Km(w,F,X,G,W){F.isScene!==!0&&(F=Tn),Vt.resetTextureUnits();let ct=F.fog,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,ht=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ee.workingColorSpace,vt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pt=A.get(G.envMap||wt,vt),Bt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,te=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,De=!!X.morphAttributes.color,_e=Ri;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_e=R.toneMapping);let xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rn=xe!==void 0?xe.length:0,Tt=Ut.get(G),mn=T.state.lights;if(Ne===!0&&(Bn===!0||w!==Q)){let Me=w===Q&&G.id===q;$.setState(G,w,Me)}let ae=!1,Is=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==mn.state.version||W.isBatchedMesh&&Tt.batching===!1||!W.isBatchedMesh&&Tt.batching===!0||W.isBatchedMesh&&Tt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Tt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Tt.instancing===!1||!W.isInstancedMesh&&Tt.instancing===!0||W.isSkinnedMesh&&Tt.skinning===!1||!W.isSkinnedMesh&&Tt.skinning===!0||W.isInstancedMesh&&Tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Tt.instancingMorph===!1&&W.morphTexture!==null||Tt.envMap!==Pt||G.fog===!0&&Tt.fog!==ct||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==$.numPlanes||Tt.numIntersection!==$.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==te||Tt.morphTargets!==At||Tt.morphNormals!==Zt||Tt.morphColors!==De||Tt.morphTargetsCount!==rn||Tt.numLightProbeGrids!==Af(T.state.lightProbeGridArray)?ae=!0:(Tt.outputColorSpace!==ht||Tt.toneMapping!==_e)&&(Is=!0):(ae=!0,Tt.__version=G.version);let an=Tt.currentProgram;(ae===!0||Is===!0)&&(an=Is===!0?jm(G,F,W,ht,_e):Jr(G,F,W),U&&G.isNodeMaterial&&U.onUpdateProgram(G,an,Tt));let co=!1,as=!1,Ls=!1,re=an.getUniforms(),Je=Tt.uniforms;if(ot.useProgram(an.program)&&(co=!0,as=!0,Ls=!0),G.id!==q&&(q=G.id,as=!0),co||Q!==w){ot.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",w.projectionMatrix),re.setValue(O,"viewMatrix",w.matrixWorldInverse);let We=re.map.cameraPosition;We!==void 0&&We.setValue(O,ei.setFromMatrixPosition(w.matrixWorld)),Re.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&re.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,as=!0,Ls=!0)}if(Tt.needsLights&&(mn.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",mn.state.sunShadowMap,Vt),mn.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",mn.state.directionalShadowMap,Vt),mn.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",mn.state.spotShadowMap,Vt),mn.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",mn.state.pointShadowMap,Vt)),W.isSkinnedMesh){re.setOptional(O,W,"bindMatrix"),re.setOptional(O,W,"bindMatrixInverse");let Me=W.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),re.setValue(O,"boneTexture",Me.boneTexture,Vt))}W.isBatchedMesh&&(re.setOptional(O,W,"batchingTexture"),re.setValue(O,"batchingTexture",W._matricesTexture,Vt),re.setOptional(O,W,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",W._indirectTexture,Vt),re.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",W._colorsTexture,Vt));let ii=X.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&C.update(W,X,an),(as||Tt.receiveShadow!==W.receiveShadow)&&(Tt.receiveShadow=W.receiveShadow,re.setValue(O,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=i1()),as){if(re.setValue(O,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Qm(Je,Ls),ct&&G.fog===!0&&rt.refreshFogUniforms(Je,ct),rt.refreshMaterialUniforms(Je,G,xt,It,T.state.transmissionRenderTarget[w.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Me=y,We=0;for(let _i of T.state.lightProbeGridArray)_i.texture!==null&&(Me.textures[We]=_i.texture,Me.min[We]=_i.boundingBox.min,Me.max[We]=_i.boundingBox.max,Me.resolution[We]=_i.resolution,Me.intensity[We]=_i.intensity,We++);for(let _i in Me)Me[_i].length=We;Je.probesSH.value=Me.textures,Je.probesMin.value=Me.min,Je.probesMax.value=Me.max,Je.probesResolution.value=Me.resolution,Je.probesIntensity.value=Me.intensity}Fr.upload(O,Rf(Tt),Je,Vt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Fr.upload(O,Rf(Tt),Je,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&re.setValue(O,"center",W.center),re.setValue(O,"modelViewMatrix",W.modelViewMatrix),re.setValue(O,"normalMatrix",W.normalMatrix),re.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Me=G.uniformsGroups;for(let We=0,_i=Me.length;We<_i;We++){let If=Me[We];ft.update(If,an),ft.bind(If,an)}}return an}function Qm(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function t0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,F,X){let G=Ut.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=F,Ut.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let X=Ut.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,X=0){Y=w,z=F,k=X;let G=null,W=!1,ct=!1;if(w){let ht=Ut.get(w);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),_t.copy(w.viewport),Mt.copy(w.scissor),jt=w.scissorTest,ot.viewport(_t),ot.scissor(Mt),ot.setScissorTest(jt),q=-1;return}else if(ht.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(ht.__hasExternalTextures)Vt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(ht.__boundDepthTexture!==Bt){if(Bt!==null&&Ut.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let vt=w.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ct=!0);let Pt=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?G=Pt[F][X]:G=Pt[F],W=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?G=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(Pt)?G=Pt[X]:G=Pt,_t.copy(w.viewport),Mt.copy(w.scissor),jt=w.scissorTest}else _t.copy(Dt).multiplyScalar(xt).round(),Mt.copy(ce).multiplyScalar(xt).round(),jt=Te;if(X!==0&&(G=I),ot.bindFramebuffer(O.FRAMEBUFFER,G)&&ot.drawBuffers(w,G),ot.viewport(_t),ot.scissor(Mt),ot.setScissorTest(jt),W){let ht=Ut.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht.__webglTexture,X)}else if(ct){let ht=F;for(let vt=0;vt<w.textures.length;vt++){let Pt=Ut.get(w.textures[vt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+vt,Pt.__webglTexture,X,ht)}}else if(w!==null&&X!==0){let ht=Ut.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,X)}q=-1};function Pf(w){let F=Ut.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Re.textureFormatReadable(w.format),F.__typeReadable=Re.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,X,G,W,ct,wt,ht=0){if(!(w&&w.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt){let Pt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,vt);try{let Bt=w.textures[ht],te=Bt.format,At=Bt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Zt=Pf(Bt);if(Zt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&X>=0&&X<=w.height-W&&O.readPixels(F,X,G,W,it.convert(te),it.convert(At),ct)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,G,W,ct,wt,ht=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(F>=0&&F<=w.width-G&&X>=0&&X<=w.height-W){let Pt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,vt);let Bt=w.textures[ht],te=Bt.format,At=Bt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Zt=Pf(Bt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(F,X,G,W,it.convert(te),it.convert(At),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zd(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(De),O.deleteSync(_e),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,X=0){let G=Math.pow(2,-X),W=Math.floor(w.image.width*G),ct=Math.floor(w.image.height*G),wt=F!==null?F.x:0,ht=F!==null?F.y:0;Vt.setTexture2D(w,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,wt,ht,W,ct),ot.unbindTexture()},this.copyTextureToTexture=function(w,F,X=null,G=null,W=0,ct=0){let wt,ht,vt,Pt,Bt,te,At,Zt,De,_e=w.isCompressedTexture?w.mipmaps[ct]:w.image;if(X!==null)wt=X.max.x-X.min.x,ht=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Bt=X.min.y,te=X.isBox3?X.min.z:0;else{let re=Math.pow(2,-W);wt=Math.floor(w.width*re),ht=Math.floor(w.height*re),w.isDataArrayTexture?vt=_e.depth:w.isData3DTexture?vt=Math.floor(_e.depth*re):vt=1,Pt=0,Bt=0,te=0}G!==null?(At=G.x,Zt=G.y,De=G.z):(At=0,Zt=0,De=0);let xe=it.convert(F.format),rn=it.convert(F.type),Tt;F.isData3DTexture?(Vt.setTexture3D(F,0),Tt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),Tt=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),Tt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let mn=ot.getParameter(O.UNPACK_ROW_LENGTH),ae=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=ot.getParameter(O.UNPACK_SKIP_PIXELS),an=ot.getParameter(O.UNPACK_SKIP_ROWS),co=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,_e.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,te);let as=w.isDataArrayTexture||w.isData3DTexture,Ls=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let re=Ut.get(w),Je=Ut.get(F),ii=Ut.get(re.__renderTarget),Me=Ut.get(Je.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,ii.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let We=0;We<vt;We++)as&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,W,te+We),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,ct,De+We)),O.blitFramebuffer(Pt,Bt,Pt+wt,Bt+ht,At,Zt,At+wt,Zt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ut.has(w)){let re=Ut.get(w),Je=Ut.get(F);ot.bindFramebuffer(O.READ_FRAMEBUFFER,D),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let ii=0;ii<vt;ii++)as?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,W,te+ii):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,W),Ls?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.__webglTexture,ct,De+ii):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Je.__webglTexture,ct),W!==0?O.blitFramebuffer(Pt,Bt,Pt+wt,Bt+ht,At,Zt,At+wt,Zt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):Ls?O.copyTexSubImage3D(Tt,ct,At,Zt,De+ii,Pt,Bt,wt,ht):O.copyTexSubImage2D(Tt,ct,At,Zt,Pt,Bt,wt,ht);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ls?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Tt,ct,At,Zt,De,wt,ht,vt,xe,rn,_e.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,ct,At,Zt,De,_e.width,_e.height,vt,xe,_e.data):O.texSubImage3D(Tt,ct,At,Zt,De,wt,ht,vt,xe,rn,_e):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ct,At,Zt,wt,ht,xe,rn,_e.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ct,At,Zt,_e.width,_e.height,xe,_e.data):O.texSubImage2D(O.TEXTURE_2D,ct,At,Zt,wt,ht,xe,rn,_e);ot.pixelStorei(O.UNPACK_ROW_LENGTH,mn),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),ot.pixelStorei(O.UNPACK_SKIP_ROWS,an),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,co),ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Tt),ot.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),ot.unbindTexture()},this.resetState=function(){z=0,k=0,Y=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ot=(i=0,t=0,e=0)=>new B(i,t,e),st=(i,t,e)=>i<t?t:i>e?e:i,Yn=(i,t,e)=>i+(t-i)*e,ze=1024,Et={uBed:{value:new fe},uTime:{value:0},uCam:{value:Ot()},uSunD:{value:Ot(.5,.6,.4).normalize()},uSun:{value:Ot(3,2.8,2.4)},uSky:{value:Ot(.5,.6,.8)},uGnd:{value:Ot(.3,.27,.22)},uZen:{value:Ot(.1,.25,.6)},uHor:{value:Ot(.6,.7,.8)},uGlow:{value:Ot(.5,.4,.2)},uFogD:{value:.0011},uNight:{value:0},uExp:{value:.62},uSH:{value:null},uHM:{value:null},uGL:{value:null},uTex:{value:null},uDS:{value:null},uDM:{value:new Kt},uDK:{value:0},uWet:{value:0},uUnder:{value:0},uStar:{value:0},uMoon:{value:0},uSun2:{value:Ot(0,1,0)},uHL:{value:[0,1,2,3].map(()=>new fe(0,-999,0,0))},uHD:{value:[0,1,2,3].map(()=>Ot(0,0,1))}},Ue=`precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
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
`,Bp="int ww=int(pos4.w); if(ww<0) ww+=65536; int lay=ww&255; int f=ww>>8; vec3 p=pos4.xyz/256.;",s1=`attribute vec4 pos4; attribute vec4 col; attribute vec4 na; attribute vec2 auv; uniform vec3 uOrg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
void main(){ ${Bp}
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
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,r1=`uniform sampler2DArray uTex; uniform sampler2D uSg; varying vec3 vP,vN; varying vec2 vU; varying vec3 vC; varying vec3 vL; flat varying float vT; flat varying float vF;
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
 gl_FragColor=vec4(tone(fog(c,vP)),1.); }`,zu={value:null},Ou=(i,t)=>new de({defines:t?{TERRAIN:1}:{},uniforms:{...Et,uOrg:{value:i||Ot()},uSg:zu},vertexShader:Ue+s1,fragmentShader:Ue+r1}),a1=`attribute vec4 pos4; attribute vec4 na; attribute vec2 auv; attribute vec4 col; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ ${Bp} mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); float w=float(f)/127.; vec3 o=vec3(m[3]); q.xyz+=w*vec3(sin(uTime*1.3+o.x+p.y*.6)*.16+sin(uTime*2.9+p.x*2.+o.z)*.05,sin(uTime*2.1+p.x+p.z)*.05,cos(uTime*1.1+o.z+p.y*.5)*.12); vP=q.xyz; vN=normalize(mat3(m)*na.xyz); vU=auv/16384.; vC=vec4(col.rgb/255.*(.82+.36*h21(o.xz)),(na.w+128.)/255.); vG=vec2(1.,1.6)*texture(uGL,(o.xz+512.)/1024.).rg; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,o1=`uniform sampler2D uLf; varying vec3 vP,vN; varying vec2 vU; varying vec4 vC; varying vec2 vG;
void main(){ vec4 t=texture(uLf,vU); vec3 Vv=uCam-vP; float d=length(Vv); Vv/=d; if(t.a<mix(.45,.22,clamp(d/90.,0.,1.))) discard; if(d<2.6&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.6,d)) discard; vec3 N=normalize(vN); vec3 a=t.rgb*t.rgb*vC.rgb; float sv=smoothstep(-2.6,1.2,vP.y-texture(uSH,(vP.xz+512.)/1024.).r); sv=max(sv,.35*vC.a); float nl=max(dot(N,uSunD)*.75+.25,0.); float tr=pow(max(dot(-Vv,uSunD),0.),3.)*.8; vec3 l=mix(uGnd,uSky,N.y*.5+.5)*vC.a*1.05+uSun*sv*(nl*(.45+.55*vC.a)+tr*vec3(.9,1.,.4)*vC.a)+vec3(1.55,.92,.42)*vG.y*uNight*(1.2-vC.a*.6)*smoothstep(9.,2.,vP.y-4.); gl_FragColor=vec4(tone(fog(a*l,vP)),1.); }`,kp=i=>new de({uniforms:{...Et,uLf:{value:i}},vertexShader:Ue+a1,fragmentShader:Ue+o1,side:Pe}),Hp=`attribute float mt; attribute vec3 nn; attribute vec4 cc; attribute vec3 iC; attribute vec4 iF; attribute vec3 iL; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
void main(){ vec3 p=position/1024.; vO=p; mat4 m=instanceMatrix; vec4 q=m*vec4(p,1.); vP=q.xyz; vN=normalize(mat3(m)*nn); vC=cc.rgb/255.; vC*=vC; vI=iC*iC; vX=iF; vPr=iL; vM=int(mt+.5); vLy=cc.a; gl_Position=projectionMatrix*viewMatrix*q; }`,Vp=`uniform sampler2DArray uTex; varying vec3 vP,vN,vC,vO; flat varying vec3 vI; flat varying vec4 vX; flat varying vec3 vPr; flat varying int vM; flat varying float vLy;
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
}`,Gp=()=>new de({uniforms:{...Et},vertexShader:Ue+Hp,fragmentShader:Ue+Vp,side:Pe}),Wp=()=>new de({uniforms:{...Et},vertexShader:Ue+Hp,fragmentShader:Ue+Vp,defines:{GLASS:1},transparent:!0,depthWrite:!1,side:Pe}),qp=()=>new de({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position/1024.,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Pe}),Fu=[[0,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1],[4.7,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.012,.02,.055],[.05,.06,.11],[.02,.01,.01],1.5,1],[5.8,[.5,.28,.16],[.2,.2,.27],[.1,.085,.085],[.08,.14,.32],[.62,.42,.34],[.9,.42,.16],1,.75],[6.9,[2.3,1.45,.8],[.4,.44,.54],[.24,.2,.16],[.12,.27,.56],[.72,.64,.56],[.9,.5,.2],.74,0],[9,[3.2,2.75,2.1],[.58,.7,.9],[.36,.33,.27],[.09,.25,.62],[.55,.7,.86],[.35,.28,.18],.6,0],[12.5,[3.6,3.3,2.8],[.64,.78,1],[.42,.39,.33],[.08,.24,.64],[.52,.7,.9],[.2,.2,.18],.56,0],[15.8,[3.3,2.75,2],[.58,.68,.86],[.38,.34,.27],[.09,.25,.6],[.6,.7,.82],[.4,.3,.18],.6,0],[17.6,[2.7,1.65,.82],[.44,.46,.56],[.28,.22,.17],[.11,.23,.5],[.86,.66,.5],[1.1,.6,.22],.7,0],[18.7,[1.1,.48,.18],[.28,.26,.36],[.15,.11,.11],[.09,.13,.34],[.84,.44,.32],[1.5,.55,.2],.92,.7],[19.5,[.12,.12,.2],[.11,.13,.22],[.055,.05,.07],[.03,.05,.15],[.22,.17,.24],[.35,.14,.12],1.25,1],[20.6,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1],[24,[.1,.15,.28],[.045,.062,.115],[.026,.03,.045],[.01,.016,.042],[.03,.045,.085],[0,0,0],1.5,1]];function Bu(i){i=(i%24+24)%24;let t=0;for(;Fu[t+1][0]<i;)t++;let e=Fu[t],n=Fu[t+1],s=(i-e[0])/(n[0]-e[0]),r=(d,m)=>Et[d].value.set(...e[m].map((x,p)=>Yn(x,n[m][p],s)));r("uSun",1),r("uSky",2),r("uGnd",3),r("uZen",4),r("uHor",5),r("uGlow",6),Et.uExp.value=Yn(e[7],n[7],s),Et.uNight.value=Yn(e[8],n[8],s);let a=i>5.55&&i<19.05,o=(i-5.5)/13.6,l=Math.sin(o*Math.PI)*1.12,c=-1.75+o*3+1.62,h=Math.cos(o*Math.PI),u=Ot(h,Math.sin(o*Math.PI)*1.15,.42).normalize();Et.uSun2.value.copy(u),a?(Et.uSunD.value.copy(u),u.y<.06&&Et.uSunD.value.set(u.x,.06,u.z).normalize()):Et.uSunD.value.set(-.42,.74,.52).normalize(),Et.uStar.value=st((i>12?i-18.9:5.6-i)/1.1,0,1);let f=st(a?(u.y-0)/.09:Et.uStar.value,0,1);Et.uSun.value.multiplyScalar(f)}var Sc=class{constructor(t,e,n){this.r=t;let s={type:n?Mn:_n,format:hn,minFilter:Le,magFilter:Le,depthBuffer:!1,generateMipmaps:!1};this.rt=[0,1].map(()=>new cn(ze,ze,s)),this.i=0,this.row=-1,this.dir=Ot(0,0,0),this.N=32,this.m=new de({uniforms:{uHM:{value:e},d:{value:Ot()}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 u;uniform sampler2D uHM;uniform vec3 d;void main(){float c=length(d.xz);vec2 s=d.xz/c;float k=d.y/c;float h=-50.;float t=1.6;for(int i=0;i<56;i++){float H=texture2D(uHM,u+s*t/1024.).g;h=max(h,H-t*k);t+=1.0+t*.055;}gl_FragColor=vec4(h,0.,0.,1.);}",depthTest:!1,depthWrite:!1}),this.q=new be(new Ai(2,2),this.m),this.q.frustumCulled=!1,this.s=new us,this.s.add(this.q),this.c=new qs}strip(t){let e=this.r,n=this.rt[1-this.i],s=ze/this.N,r=e.getRenderTarget();e.setRenderTarget(n),n.scissorTest=!0;for(let a=0;a<t&&this.row<this.N;a++,this.row++)n.scissor.set(0,this.row*s,ze,s),e.setRenderTarget(n),e.render(this.s,this.c);e.setRenderTarget(r),this.row>=this.N&&(this.i=1-this.i,Et.uSH.value=this.rt[this.i].texture,this.row=-1)}full(){this.dir.copy(Et.uSunD.value),this.m.uniforms.d.value.copy(this.dir),this.row=0,this.strip(99)}update(){if(this.row<0){if(this.dir.angleTo(Et.uSunD.value)<.006)return;if(this.dir.angleTo(Et.uSunD.value)>.15)return this.full();this.dir.copy(Et.uSunD.value),this.m.uniforms.d.value.copy(this.dir),this.row=0}this.strip(1)}},bc=class{constructor(t,e,n){this.r=t,this.span=n;let s=new fi(e,e,Ln);s.compareFunction=ka,s.minFilter=s.magFilter=Le,this.rt=new cn(e,e,{depthTexture:s,depthBuffer:!0,minFilter:ue,magFilter:ue}),this.size=e,this.scene=new us,this.cam=new Ir(-n,n,n,-n,1,120),Et.uDS.value=s}render(t){let e=this.cam,n=Et.uSunD.value;e.position.copy(t).addScaledVector(n,60),e.up.set(0,1,0),e.lookAt(t),e.updateMatrixWorld();let s=2*this.span/this.size,r=Ot().copy(t).applyMatrix4(e.matrixWorldInverse),a=r.x-Math.round(r.x/s)*s;e.updateProjectionMatrix(),Et.uDM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);let o=this.r.getRenderTarget();this.r.setRenderTarget(this.rt),this.r.clear(!0,!0,!1),this.r.render(this.scene,e),this.r.setRenderTarget(o),Et.uDK.value=1}};function Xp(i){let t=new Aa(1,32,20),e=new de({uniforms:{...Et},side:Qe,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Ue+`varying vec3 d; float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=vn2(p)*w;p=p*2.07+vec2(3.1,1.7);w*=.5;}return a;}
  void main(){ vec3 v=normalize(d); if(uUnder>.5){gl_FragColor=vec4(tone(vec3(.015,.16,.22)*(.25+uSky.b)*(1.+max(v.y,0.)*2.)),1.);return;} vec3 c=skyb(v); float s=max(dot(v,uSun2),0.); float up=smoothstep(-.02,.02,uSun2.y+.02); c+=uSun*(smoothstep(.99965,.99985,s)*14.+pow(s,900.)*1.4)*up*(1.-uStar);
   if(uStar>.01&&v.y>0.){ vec3 q=v*170.; vec3 i=floor(q); float h=h21(i.xy+i.z*17.3); vec3 f=fract(q)-.5; c+=vec3(.8,.9,1.)*step(.9955,h)*smoothstep(.34,.0,length(f))*uStar*(.5+.5*sin(uTime*2.+h*900.))*smoothstep(0.,.25,v.y)*.9; float mo=dot(v,normalize(vec3(-.42,.74,.52))); c+=vec3(.75,.78,.72)*smoothstep(.99935,.9995,mo)*uStar*(.75+.25*vn2(v.xy*140.))+vec3(.05,.07,.11)*pow(max(mo,0.),60.)*uStar; }
   if(v.y>.015){ vec2 p=v.xz/(v.y+.09)*1.05+uTime*.0035; float n=fb(p); float k=smoothstep(.50,.80,n)*smoothstep(.015,.2,v.y); float n2=fb(p+uSun2.xz*.14); vec3 cc=mix(uSky*1.25+uHor*.35,uSun*.42+uSky*.9+uGlow*.5,clamp(.5+(n-n2)*3.5,0.,1.)); c=mix(c,cc,k*.86); }
   gl_FragColor=vec4(tone(c),1.); }`}),n=new be(t,e);return n.frustumCulled=!1,n.renderOrder=4,i.add(n),n}var Wa=(i,t,e)=>Math.sin(i*.11+e*.9)*.16+Math.sin(t*.17-e*1.15+i*.05)*.12+Math.sin((i+t)*.31+e*1.7)*.05;function Yp(i){let t=[0,2,4,6,9,12,16,21,27,35,45,58,75,100,135,180,250,360,520,800,1300,2200,4200],e=72,n=[],s=[];for(let c of t)for(let h=0;h<e;h++){let u=h/e*6.28319;n.push(Math.cos(u)*c,0,Math.sin(u)*c)}for(let c=0;c<t.length-1;c++)for(let h=0;h<e;h++){let u=c*e+h,f=c*e+(h+1)%e;s.push(u,f,u+e,f,f+e,u+e)}let r=new Fe;r.setAttribute("position",new he(n,3)),r.setIndex(s);let a=new de({uniforms:{...Et,uO:{value:Ot()}},transparent:!0,side:Pe,vertexShader:Ue+`uniform vec3 uO; varying vec3 vP; float gh(vec2 p){vec2 u=(p+512.)/1024.;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return -14.;return textureLod(uHM,u,0.).r;} void main(){ vec3 p=position+vec3(uO.x,0.,uO.z); float d=length(position.xz); float k=smoothstep(.0,2.2,-gh(p.xz))*smoothstep(520.,120.,d); 
#ifdef POOL
 p=position; p.y+=(sin(p.x*1.7+uTime*1.6)+sin(p.z*2.1-uTime*1.9))*.008;
#else
 p.y=(sin(p.x*.11+uTime*.9)*.16+sin(p.z*.17-uTime*1.15+p.x*.05)*.12+sin((p.x+p.z)*.31+uTime*1.7)*.05)*k;
#endif
 vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:Ue+`varying vec3 vP; vec3 wn(vec2 p){ float t=uTime; vec2 a=p*.55+vec2(t*.55,t*.32),b=p*1.35-vec2(t*.62,-t*.5),c=p*.13+vec2(-t*.12,t*.16); float e=.12; 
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
 vec4 gl=texture(uGL,u); if(uNight>.05&&dist<600.) c+=vec3(1.3,.75,.35)*uNight*pow(max(r.y,0.),.5)*.0; gl_FragColor=vec4(tone(fog(c,vP)),al); }`}),o=new be(r,a);o.frustumCulled=!1,o.renderOrder=6,i.add(o);let l=a.clone();for(let c in Et)l.uniforms[c]=Et[c];return l.defines={POOL:1},o.userData.pool=(c,h,u,f)=>{c.rotateX(-Math.PI/2),c.translate(h,u,f);let d=new be(c,l);return d.renderOrder=6,i.add(d),d},o}async function Jp(i,t,e){let n=await(await fetch(i)).blob(),s=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=s.width,a=document.createElement("canvas");a.width=r,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(r*r*4*t);for(let h=0;h<t;h++)o.clearRect(0,0,r,r),o.drawImage(s,0,h*r,r,r,0,0,r,r),l.set(o.getImageData(0,0,r,r).data,h*r*r*4);s.close&&s.close();let c=new ks(l,r,r,t);return c.format=hn,c.wrapS=c.wrapT=Os,c.minFilter=Ci,c.magFilter=Le,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c.onUpdate=()=>{c.image.data=null},c}var wc=(i,t)=>new Promise((e,n)=>new Ws().load(i,s=>{s.flipY=!1,s.colorSpace=Nn,s.anisotropy=4,s.minFilter=Ci,t&&(s.wrapS=s.wrapT=Os),e(s)},void 0,()=>n(new Error(i))));var Rc=22,Tc=28,ku=90,Qi=(i,t,e)=>i<t?t:i>e?e:i,l1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Pc=["pelvis","thigh_l","calf_l","foot_l","ball_l","thigh_r","calf_r","foot_r","ball_r","spine_01","spine_02","spine_03","clavicle_l","clavicle_r","upperarm_l","lowerarm_l","hand_l","upperarm_r","lowerarm_r","hand_r","neck_01","head"],c1={};Pc.forEach((i,t)=>c1[i]=t);var Kp=[-1,0,1,2,3,0,5,6,7,0,9,10,11,11,12,14,15,13,17,18,11,20],h1=Pc.map((i,t)=>t>=10?1:0),u1=Pc.map((i,t)=>t>=12&&t<=19?1:0),f1=Pc.map((i,t)=>t===13||t>=17&&t<=19?1:0),Ui={},Dn,Hu;var Qp={},Zp={};async function tm(i){Hu=i;let[t,e,n]=await Promise.all([fetch(i+"anim.json").then(s=>s.json()),fetch(i+"anim.bin").then(s=>s.arrayBuffer()),fetch(i+"ch/people.json").then(s=>s.json())]);Dn=n;for(let s in t){let[r,a,o,l]=t[s],c=new Int16Array(e,r,a*91),h=new Float32Array(a*91);for(let u=0;u<h.length;u++)h[u]=u%91<3?c[u]/8e3:c[u]/32767;Ui[s]={n:s,f:a,loop:!!o,ev:l,d:h,dur:(o?a:a-1)/30}}for(let s in Dn){let r=Dn[s],a=r.heads;r.off=Kp.map((o,l)=>o<0?a[l]:[a[l][0]-a[o][0],a[l][1]-a[o][1],a[l][2]-a[o][2]]),r.leg=a[0][1]/Dn.h1.heads[0][1]}return Dn}function ts(i){return Zp[i]||(Zp[i]=(async()=>{let[t,e]=await Promise.all([fetch(Hu+"ch/"+i+".bin").then(n=>{if(!n.ok)throw new Error(i);return n.arrayBuffer()}),new Promise((n,s)=>new Ws().load(Hu+"ch/"+i+".webp",r=>{r.flipY=!1,r.colorSpace=Nn,r.anisotropy=4,r.premultiplyAlpha=!1,n(r)},void 0,()=>s(new Error(i))))]);Dn[i].buf=t,Qp[i]=e})())}var Ic=i=>!!(Dn&&Dn[i]&&Dn[i].buf),Ki=new Float32Array(91),lw=new Float32Array(91),Jn=(i,t,e)=>{let n=t[0],s=t[1],r=t[2],a=t[3],o=e[0],l=e[1],c=e[2],h=e[3];return i[0]=a*o+n*h+s*c-r*l,i[1]=a*l-n*c+s*h+r*o,i[2]=a*c+n*l-s*o+r*h,i[3]=a*h-n*o-s*l-r*c,i},kr=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],a=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*a+n*l-s*o,t[1]+r*o+s*a-e*l,t[2]+r*l+e*o-n*a]},js=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},Fi=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Di=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],_s=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Gu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Vu=(i,t)=>{i=Fi(i),t=Fi(t);let e=Gu(i,t);if(e<-.9999){let a=Fi(Math.abs(i[0])<.9?_s(i,[1,0,0]):_s(i,[0,1,0]));return[a[0],a[1],a[2],0]}let n=_s(i,t),s=1+e,r=Math.hypot(n[0],n[1],n[2],s);return[n[0]/r,n[1]/r,n[2]/r,s/r]},em=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=n<0?-e:e,r=[0,1,2,3].map(o=>i[o]*(1-e)+t[o]*s),a=Math.hypot(...r)||1;return r.map(o=>o/a)},$p=(i,t,e)=>{let n=new Kt().makeBasis(new B(...i),new B(...t),new B(...e)),s=new Ze().setFromRotationMatrix(n);return[s.x,s.y,s.z,s.w]},nm=i=>[-i[0],-i[1],-i[2],i[3]],d1=i=>[0,Math.sin(i/2),0,Math.cos(i/2)];function Ec(i,t,e){let n=t*30;i.loop?(n%=i.f,n<0&&(n+=i.f)):n=Qi(n,0,i.f-1);let s=Math.floor(n),r=n-s,a=i.loop?(s+1)%i.f:Math.min(i.f-1,s+1),o=s*91,l=a*91,c=i.d;for(let h=0;h<91;h++)e[h]=c[o+h]+(c[l+h]-c[o+h])*r}function Ac(i,t,e,n){if(!(e<=0)){if(!n)for(let s=0;s<3;s++)i[s]+=(t[s]-i[s])*e;for(let s=0;s<Rc;s++){if(n&&!n[s])continue;let r=3+s*4,a=i[r]*t[r]+i[r+1]*t[r+1]+i[r+2]*t[r+2]+i[r+3]*t[r+3],o=a<0?-e:e;for(let l=0;l<4;l++)i[r+l]=i[r+l]*(1-e)+t[r+l]*o}}}var qa=class{constructor(t){this.o=new Float32Array(91),this.W=new Float32Array(Tc*4),this.J=new Float32Array(Tc*3),this.B=new Float32Array(Tc*12),this.ph=Math.random(),this.t=Math.random()*9,this.w=[1,0,0,0],this.cur=null,this.cw=0,this.ct=0,this.old=null,this.upw=0,this.upc=null,this.upt=0,this.ly=0,this.lp=0,this.lean=0,this.pit=0,this.f=[.35,.35],this.th=[.2,.2],this.set(t)}set(t){this.tag=t,this.p=Dn[t]}update(t,e){let n=this.o,s=this.w,r=t.sp||0;this.t+=e;let a=[0,0,0,0];if(r<.25)a[0]=1;else if(r<1.6){let y=(r-.25)/1;a[1]=Math.min(1,y),a[0]=1-a[1]}else r<3.4?(a[2]=(r-1.6)/1.8,a[1]=1-a[2]):(a[3]=Math.min(1,(r-3.4)/2),a[2]=1-a[3]);let o=1-Math.exp(-e*9),l=0;for(let y=0;y<4;y++)s[y]+=(a[y]-s[y])*o,l+=s[y];let c=r<1.6?1.18-Qi(r-.8,-.4,.8)*.2:.86-Qi(r-2,0,5)*.035;r>.15&&(this.ph+=(t.back?-1:1)*e/c,this.ph-=Math.floor(this.ph));let h=!0,u=0,f=[Ui[t.idle||"stand"],Ui.walk,Ui.jog,Ui.run];for(let y=0;y<4;y++){let E=s[y]/l;E<.01||(Ec(f[y],y?this.ph*f[y].dur:this.t,Ki),t.idle,u+=E,h?(n.set(Ki),h=!1):Ac(n,Ki,E/u))}let d=t.act||null;if(d!==this.cur&&(this.cur&&this.cw>.05&&(this.old=this.cur,this.ot=this.ct,this.ow=this.cw),this.cur=d,this.cw=0,this.ct=t.at0||0),this.old&&(this.ow-=e*3.4,this.ow<=0?this.old=null:(Ec(Ui[this.old],this.ot+=e,Ki),Ac(n,Ki,Qi(this.ow,0,1)))),d){this.ct=t.at!==void 0?t.at:this.ct+e*(t.rate||1),this.cw=Math.min(1,this.cw+e*(t.snap?60:4.2)),Ec(Ui[d],this.ct,Ki);let y=this.cw*this.cw*(3-2*this.cw);Ac(n,Ki,y)}t.up&&t.up!==this.upn&&(this.upn=t.up,this.upc=Ui[t.up],this.upt=0),this.upt+=e,this.upw+=((t.up?1:0)-this.upw)*(1-Math.exp(-e*6)),this.upw>.02&&this.upc&&(Ec(this.upc,t.upT!==void 0?t.upT:this.upt,Ki),Ac(n,Ki,this.upw,t.upm==="arm"?u1:t.upm==="r"?f1:h1));for(let y=0;y<Rc;y++){let E=3+y*4,T=1/(Math.hypot(n[E],n[E+1],n[E+2],n[E+3])||1);n[E]*=T,n[E+1]*=T,n[E+2]*=T,n[E+3]*=T}let m=d?1-this.cw:1,x=this.h0===void 0||e<=0?0:l1(t.h-this.h0)/e;this.h0=t.h,this.lean+=(Qi(-x*r*.014,-.3,.3)-this.lean)*(1-Math.exp(-e*6)),this.pit+=(Qi(r*.012,0,.12)-this.pit)*o;let p=1-Math.exp(-e*5);this.ly+=(Qi(t.lookY||0,-1.15,1.15)-this.ly)*p,this.lp+=(Qi(t.lookP||0,-.6,.6)-this.lp)*p;let g=(y,E,T)=>{let v=3+y*4,S=Jn([],[n[v],n[v+1],n[v+2],n[v+3]],js(E,T));n[v]=S[0],n[v+1]=S[1],n[v+2]=S[2],n[v+3]=S[3]};g(21,[0,1,0],this.ly*.6),g(20,[0,1,0],this.ly*.3),g(21,[1,0,0],this.lp*.65),g(20,[1,0,0],this.lp*.35),t.bend&&(g(9,[1,0,0],t.bend*.4),g(10,[1,0,0],t.bend*.6));let _=Math.sin(this.t*1.5)*.012;g(11,[1,0,0],_),g(21,[1,0,0],-_);let M=t.q||d1(t.h);!t.q&&(Math.abs(this.lean)>.004||this.pit>.004)&&(M=Jn([],Jn([],M,js([1,0,0],this.pit*m)),js([0,0,1],this.lean*m))),this.rq=M,this.solve(t)}solve(t){let e=this.o,n=this.p.off,s=this.W,r=this.J,a=this.p.leg;for(let o=0;o<Rc;o++){let l=3+o*4,c=Kp[o],h=[e[l],e[l+1],e[l+2],e[l+3]],u,f,d;c<0?(u=this.rq,f=[t.x,t.y,t.z],d=[e[0],e[1]*a,e[2]],t.hip&&(f=t.hip,d=[0,0,0])):(u=s.subarray(c*4,c*4+4),f=[r[c*3],r[c*3+1],r[c*3+2]],d=n[o]);let m=kr(u,d);r[o*3]=f[0]+m[0],r[o*3+1]=f[1]+m[1],r[o*3+2]=f[2]+m[2];let x=Jn([],u,h);s.set(x,o*4)}}j(t){return[this.J[t*3],this.J[t*3+1],this.J[t*3+2]]}at(t,e){let n=kr(this.W.subarray(t*4,t*4+4),e);return[this.J[t*3]+n[0],this.J[t*3+1]+n[1],this.J[t*3+2]+n[2]]}shift(t){for(let e=0;e<Rc;e++)this.J[e*3]+=t[0],this.J[e*3+1]+=t[1],this.J[e*3+2]+=t[2]}limb(t,e,n,s,r,a,o){if(r<=.001)return;let l=this.J,c=this.W,h=this.j(t),u=this.j(e),f=this.j(n);s=[f[0]+(s[0]-f[0])*r,f[1]+(s[1]-f[1])*r,f[2]+(s[2]-f[2])*r];let d=Math.hypot(...Di(u,h)),m=Math.hypot(...Di(f,u)),x=Di(s,h),p=Math.hypot(...x),g=(d+m)*.998;p>g&&(s=[h[0]+x[0]/p*g,h[1]+x[1]/p*g,h[2]+x[2]/p*g],p=g);let _=Fi(Di(s,h)),M=a?a.map((L,U)=>L*r+(u[U]-h[U])*(1-r)*2):Di(u,h),y=Gu(M,_);M=Fi([M[0]-_[0]*y,M[1]-_[1]*y,M[2]-_[2]*y]);let E=Qi((d*d+p*p-m*m)/(2*d*p),-1,1),T=Math.sqrt(1-E*E),v=[h[0]+(_[0]*E+M[0]*T)*d,h[1]+(_[1]*E+M[1]*T)*d,h[2]+(_[2]*E+M[2]*T)*d],S=Vu(Di(u,h),Di(v,h)),P=Vu(Di(f,u),Di(s,v));c.set(Jn([],S,c.subarray(t*4,t*4+4)),t*4),c.set(Jn([],P,c.subarray(e*4,e*4+4)),e*4);let R=n*4;if(o||c.set(Jn([],P,c.subarray(R,R+4)),R),l.set(v,e*3),l.set(s,n*3),o){let L=this.p.off[o],U=kr(c.subarray(R,R+4),L);l.set([s[0]+U[0],s[1]+U[1],s[2]+U[2]],o*3)}}hand(t,e,n=1,s){let r=t?17:14;this.limb(r,r+1,r+2,e,n,s)}foot(t,e,n=1,s){let r=t?5:1;this.limb(r,r+1,r+2,e,n,s,r+3)}aim(t,e,n,s=1){let[,,r,a]=this.p.fing[t],o=(t?19:16)*4,l=Fi(a),c=Fi(_s(l,r)),h=_s(c,l),u=Fi(e),f=Fi(_s(u,n)),d=_s(f,u),m=Jn([],$p(u,d,f),nm($p(l,h,c)));this.W.set(em(this.W.subarray(o,o+4),m,s),o)}palm(t){let e=t?19:16,[,,n,s]=this.p.fing[t],r=this.W.subarray(e*4,e*4+4);return{p:kr(r,n),f:kr(r,s),c:this.at(e,[s[0]*.075+n[0]*.022,s[1]*.075+n[1]*.022,s[2]*.075+n[2]*.022])}}curl(t,e,n,s=1){this.f[t]+=(e-this.f[t])*s,this.th[t]+=(n-this.th[t])*s}finish(){let t=this.W,e=this.J,n=this.p.heads,s=this.B;for(let r=0;r<2;r++){let a=r?19:16,o=22+r*3,[l,c]=this.p.fing[r],h=t.subarray(a*4,a*4+4),u=(d,m)=>[n[d][0]-n[m][0],n[d][1]-n[m][1],n[d][2]-n[m][2]],f=Jn([],h,js(l,this.f[r]*1.25));t.set(f,o*4),e.set(this.at(a,u(o,a)),o*3),t.set(Jn([],f,js(l,this.f[r]*1.5)),o*4+4),e.set(this.at(o,u(o+1,o)),o*3+3),t.set(Jn([],h,js(c,this.th[r]*.9)),o*4+8),e.set(this.at(a,u(o+2,a)),o*3+6)}for(let r=0;r<Tc;r++){let a=t[r*4],o=t[r*4+1],l=t[r*4+2],c=t[r*4+3],h=n[r],u=r*12,f=e[r*3],d=e[r*3+1],m=e[r*3+2],x=1-2*(o*o+l*l),p=2*(a*o-l*c),g=2*(a*l+o*c),_=2*(a*o+l*c),M=1-2*(a*a+l*l),y=2*(o*l-a*c),E=2*(a*l-o*c),T=2*(o*l+a*c),v=1-2*(a*a+o*o);s[u]=x,s[u+1]=p,s[u+2]=g,s[u+3]=f-(x*h[0]+p*h[1]+g*h[2]),s[u+4]=_,s[u+5]=M,s[u+6]=y,s[u+7]=d-(_*h[0]+M*h[1]+y*h[2]),s[u+8]=E,s[u+9]=T,s[u+10]=v,s[u+11]=m-(E*h[0]+T*h[1]+v*h[2])}}grip(t,e,n){let s=this.palm(t),r=new B(...s.p),a=new B(...n||[0,1,0]),o=new B().crossVectors(r,a).normalize();return r.crossVectors(a,o).normalize(),e.makeBasis(r,a,o),e.setPosition(s.c[0]+s.p[0]*.02,s.c[1]+s.p[1]*.02,s.c[2]+s.p[2]*.02),e}},tn={qm:Jn,qr:kr,qax:js,nv:Fi,sb:Di,cr:_s,dt3:Gu,qnl:em,qft:Vu,qinv:nm},im=`precision highp sampler2D; uniform sampler2D uB; attribute float row; attribute float part; attribute vec4 bj; attribute vec4 bw;
vec4 BB(int x){return texelFetch(uB,ivec2(x,int(row+.5)),0);}
void skin(vec3 q,out vec3 wp,out vec3 wn){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){float w=bw[i]; if(w<=0.)continue; int j=int(bj[i]+.5)*3; a+=BB(j)*w; b+=BB(j+1)*w; c+=BB(j+2)*w;} vec4 p=vec4(q,1.); wp=vec3(dot(a,p),dot(b,p),dot(c,p)); wn=vec3(dot(a.xyz,normal),dot(b.xyz,normal),dot(c.xyz,normal)); }
`,p1=im+`varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
#ifdef MORPH
attribute vec3 m0,m1,m2,m3;
#endif
void main(){ vec3 q=position*2.0479375;
#ifdef MORPH
 vec4 w=BB(86); q+=(m0*w.x+m1*w.y+m2*w.z+m3*w.w)*.05;
#endif
 vec3 p,n; skin(q,p,n); vP=p; vN=n; vU=uv; vPt=int(part+.5); vHc=BB(84); vPr=BB(85); vTi=BB(87); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,m1=`uniform sampler2D uT; varying vec2 vU; varying vec3 vP,vN; flat varying int vPt; flat varying vec4 vHc,vPr,vTi;
void main(){ if(uBed.w>0.&&vP.z>uBed.z&&vP.z<uBed.z+1.6&&abs(vP.x-uBed.x)<1.2&&vP.y>uBed.y&&vP.y<uBed.y+1.4) discard; vec4 t=texture(uT,vU); float nr=length(uCam-vP); float cov=1.; if(vPt==6||vPt==5){ float w=max(fwidth(t.a),.02); cov=vPt==5?clamp(t.a*1.15-.12,0.,1.):clamp((t.a-.40)/w+.5,0.,1.); if(cov<.05) discard; } vec3 N=normalize(vN),V=normalize(uCam-vP); if(dot(N,V)<0.&&vPt==6) N=-N; vec3 a=t.rgb*t.rgb; float sv=min(sunV(vP,N*.35),dynS(vP,N)); float nl=dot(N,uSunD),nv=max(dot(N,V),0.); vec3 H=normalize(V+uSunD); float nh=max(dot(N,H),0.); vec3 c; 
 float ao=vPr.x*mix(.72,1.,smoothstep(-.6,.6,N.y+.35)); vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*ao+vec3(1.5,.92,.45)*vPr.y*uNight*(.45+.55*max(N.y,0.))+vec3(1.22,1.02,.78)*vPr.z*(.62+.38*N.y); if(uNight>.05) amb+=head(vP,N);
 amb+=vec3(.05,.055,.075)*uNight;
 if(vPt==0){ vec3 wr=clamp((vec3(nl)+vec3(.36,.22,.16))/vec3(1.36,1.22,1.16),0.,1.); wr*=wr*.35+.65; c=a*(amb+uSun*wr*sv); float f=pow(1.-nv,4.); c+=uSun*sv*(pow(nh,28.)*.085+pow(nh,90.)*.05)*step(0.,nl)+(uSky*ao+vec3(.5,.4,.3)*vPr.z)*f*.10; c+=a*uSun*sv*pow(max(dot(-V,uSunD),0.),3.)*f*.6; c+=vPr.w*(uSky*.25*pow(nv,3.)+uSun*sv*pow(nh,120.)*.5); }
 else if(vPt==6){ float l=t.r; a=vHc.rgb*(.25+1.5*l*l); c=a*(amb+uSun*sv*(max(nl,0.)*.8+.2)); vec3 T=normalize(cross(N,normalize(vec3(N.z,.12,-N.x)))); float th=dot(T,H); float s=pow(sqrt(max(0.,1.-th*th)),70.); c+=(uSun*sv*.30+amb*.10)*s*l*(vHc.rgb*1.4+.12); }
 else if(vPt==4){ c=a*(amb*1.05+uSun*max(nl*.6+.3,0.)*sv)*.95; vec3 r=reflect(-V,N); c+=(uSun*sv+vec3(.8))*pow(max(dot(r,normalize(vec3(.3,.75,.3)+V*.6)),0.),90.)*.35+skyb(vec3(r.x,abs(r.y),r.z))*.035*ao; }
 else if(vPt==5){ c=(a*.4+vHc.rgb*.55)*(amb+uSun*max(nl,0.)*sv); }
 else { if(vPt==1) a=mix(a,(dot(a,vec3(.33)))*vTi.rgb*2.6,vTi.w); c=a*(amb+uSun*max(nl,0.)*sv); float f=pow(1.-nv,3.); c+=a*f*(amb*.9+uSun*sv*.12); if(vPt==3) c+=uSun*sv*pow(nh,40.)*.25+uSky*f*.12*ao; c+=vPr.w*uSky*.12*pow(nv,2.); c*=1.-.35*vPr.w; }
 gl_FragColor=vec4(tone(fog(c,vP)),cov); }`,Cc=class{constructor(t,e,n=48){ho(this,"fo",{x:0,z:0});this.max=n,this.scene=t,this.dyn=e,this.data=new Float32Array(ku*n*4);let s=this.tex=new $i(this.data,ku,n,hn,yn);s.minFilter=s.magFilter=ue,s.needsUpdate=!0,this.B={},this.list=[],this.hi=7,this.mid=32,this.dmat=new de({uniforms:{uB:{value:s}},vertexShader:"precision highp float;"+im+"void main(){vec3 p,n;skin(position*2.0479375,p,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Pe})}geo(t,e,n){let s=Dn[t],[r,a,o,l,c]=s.mesh[e],h=s.buf,u=Hs,f=new Cn(new Int16Array(h,r,a*12),12),d=new Cn(new Uint8Array(h,r,a*24),24),m=new Cn(new Int8Array(h,r,a*24),24),x=new Cn(new Uint16Array(h,r,a*12),12),p=new Xs;if(p.setAttribute("position",new u(f,3,0,!0)),p.setAttribute("part",new u(d,1,6)),p.setAttribute("normal",new u(m,3,8,!0)),p.setAttribute("uv",new u(x,2,6,!0)),p.setAttribute("bj",new u(d,4,16)),p.setAttribute("bw",new u(d,4,20,!0)),e==="hi"&&c){let _=new Cn(new Int8Array(h,c,a*16),16);for(let M=0;M<4;M++)p.setAttribute("m"+M,new u(_,3,M*4,!0))}p.setIndex(new Ce(new Uint16Array(h,o,l),1));let g=new Xn(new Float32Array(n),1);return g.setUsage(di),p.setAttribute("row",g),p.instanceCount=0,{g:p,row:g}}batch(t,e){let n=t+e,s=this.B[n];if(s)return s;let{g:r,row:a}=this.geo(t,e,this.max),o=e==="hi"&&Dn[t].mesh.hi[4],l=new be(r,new de({uniforms:{...Et,uB:{value:this.tex},uT:{value:Qp[t]}},vertexShader:Ue+p1,fragmentShader:Ue+m1,defines:o?{MORPH:1}:{},side:Pe,alphaToCoverage:!0}));return l.frustumCulled=!1,l.renderOrder=1,this.scene.add(l),this.B[n]={g:r,row:a,m:l,n:0}}shadow(t,e){let n="s"+t+e,s=this.B[n];if(s)return s;let{g:r,row:a}=this.geo(t,e,this.max),o=new be(r,this.dmat);return o.frustumCulled=!1,this.dyn.add(o),this.B[n]={g:r,row:a,m:o,n:0}}begin(){this.n=0;for(let t in this.B)this.B[t].n=0}put(t,e){if(this.n>=this.max||!Ic(t.tag))return;let n=this.n++,s=n*ku*4,r=this.data;r.set(t.an.B,s),r.set(t.hair,s+336),r.set(t.pr,s+340),r.set(t.mo||jp,s+344),r.set(t.tint||jp,s+348);let a=t.an.J,o=Math.hypot(a[0]-e.x,a[1]-e.y,a[2]-e.z),l=Dn[t.tag].mesh,c=o<this.hi&&l.hi?"hi":o<this.mid?"mid":"low",h=this.batch(t.tag,c);if(h.row.array[h.n++]=n,Math.hypot(a[0]-this.fo.x,a[2]-this.fo.z)<22){let u=this.shadow(t.tag,o<12?"mid":"low");u.row.array[u.n++]=n}}end(){for(let t in this.B){let e=this.B[t];e.g.instanceCount=e.n,e.m.visible=e.n>0,e.n&&(e.row.needsUpdate=!0)}this.tex.needsUpdate=!0}},jp=[0,0,0,0];var{nv:qu,sb:ys,cr:dw}=tn,Xa=Math.sin,sm=Math.cos,Ht=i=>(i=i<0?0:i>1?1:i,i*i*(3-2*i)),Ct=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Xu=(i,t)=>[(i[0]+t[0])/2,(i[1]+t[1])/2,(i[2]+t[2])/2],es=i=>[-i[0],-i[1],-i[2]];function Sn(i,t,e,n,s,r=1,a,o=.02){s=qu(s);let l=es(n),c=Ct(Ct(e,s,-.085),n,o+.012);i.hand(t,c,r,a),i.aim(t,s,l,r)}function Yu(i,t,e,n,s,r,a,o=1,l,c){r=qu(r),a=qu(a),i.hand(t,Ct(Ct(s,a,-.07),r,-.03),o,l),i.aim(t,a,r,o),e.hand(n,Ct(Ct(s,a,-.092),r,.03),o,c),e.aim(n,a,es(r),o),i.curl(t,1.15*o+.35*(1-o),.75*o+.2,.4),e.curl(n,1.05*o+.35*(1-o),.6*o+.2,.4)}var ne=i=>[Xa(i),0,sm(i)],$e=i=>[sm(i),0,-Xa(i)],Ju={hug:{dur:6,st:(i,t)=>{let e=Ht(t/.8),n=.55-.25*e,s=ne(i.h);return[{x:i.x-s[0]*n/2,y:i.y,z:i.z-s[2]*n/2,h:i.h,idle:"stand",lookY:.55*e,lookP:.22*e,bend:.16*e},{x:i.x+s[0]*n/2,y:i.y,z:i.z+s[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookY:.75*e,lookP:.12*e,bend:.06*e}]},post:(i,t,e,n)=>{let s=Ht(e/1),r=Xa(e*1.7)*.03;for(let a of[0,1]){let o=a?-1:1,l=$e(n.h);Sn(i,a,t.at(10,[-o*(a?.055:.02),a?.13+r:0-r*.5,-.115]),ne(n.h),Ct([0,a?.5:.15,0],l,-o*.8),s,Ct(Ct([0,-.7,0],l,o*1),ne(n.h),.1)),Sn(t,a,i.at(11,[-o*.07,a?.16:.09,-.125]),es(ne(n.h)),Ct([0,a?.35:.1,0],$e(n.h),o*.8),s,Ct(Ct([0,a?.4:-.1,0],l,-o*1),ne(n.h),-.1)),i.curl(a,.22,.1,.2),t.curl(a,.2,.1,.2)}},mo:i=>{let t=Ht((i-.6)/.8);return[[t*.9,.45*t,0,0],[t,.55*t,0,0]]}},kiss:{dur:5.2,st:(i,t)=>{let e=Ht(t/1),n=.6-.24*e,s=ne(i.h);return[{x:i.x-s[0]*n/2,y:i.y,z:i.z-s[2]*n/2,h:i.h,idle:"stand",lookP:.34*e,bend:.16*e},{x:i.x+s[0]*n/2,y:i.y,z:i.z+s[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookP:-.4*e,bend:-.02*e}]},post:(i,t,e,n)=>{let s=Ht((e-.3)/1.1)*(1-Ht((e-4.4)/.7)),r=.3*s,a=ne(n.h);for(let[M,y]of[[i,1],[t,1]])for(let E of[20,21]){let T=M.W.subarray(E*4,E*4+4);M.W.set(tn.qm([],tn.qax(a,r*y*(M===i?1:-1)*(E===21?1:.4)),T),E*4)}let o=M=>{let y=tn.qr(M.W.subarray(80,84),M.p.off[21]);M.J.set([M.J[60]+y[0],M.J[61]+y[1],M.J[62]+y[2]],63)};o(i),o(t);let l=M=>M.at(21,ys(M.p.mouth,M.p.heads[21])),c=l(i),h=l(t),u=ys(h,c),f=-.012,d=ne(n.h),m=[u[0]-d[0]*f,u[1],u[2]-d[2]*f];i.shift([m[0]*.5*s,0,m[2]*.5*s]),t.shift([-m[0]*.5*s,0,-m[2]*.5*s]);let x=m[1];x<0,Wu(t,-x*s);let p=Ht((e-.1)/.9)*(1-Ht((e-4.6)/.6)),g=$e(n.h);Sn(i,0,t.at(9,[-.13,.06,-.03]),Ct(g,ne(n.h),.3),Ct([0,.1,0],ne(n.h),1),p,Ct(Ct([0,-.7,0],g,1),ne(n.h),-.1));let _=t.at(21,[.068,.015,.035]);Sn(i,1,_,es(g),Ct([0,.75,0],ne(n.h),.55),p,Ct(Ct([0,-.8,0],g,-1),ne(n.h),.1)),Sn(t,0,i.at(11,[-.1,.06,.115]),ne(n.h+Math.PI).map(M=>-M).map(M=>-M),[0,1,0],p,Ct([0,-1,0],g,-.8)),Sn(t,1,i.at(20,[.055,-.03,-.05]),Ct(g,ne(n.h),-.6),Ct([0,.3,0],ne(n.h),-1),p,Ct([0,-.4,0],g,1)),i.curl(0,.3,.1,.2),i.curl(1,.22,.3,.2),t.curl(0,.25,.1,.2),t.curl(1,.3,.1,.2)},mo:i=>{let t=Ht((i-.5)/.6)*(1-Ht((i-4.3)/.6)),e=Ht((i-.9)/.4)*(1-Ht((i-4)/.4))*(.75+.25*Xa(i*3)),n=Ht((i-4.4)/.5);return[[t,n*.8,e*.55,0],[t,n*.9,e*.6,0]]}},cheek:{dur:3.6,st:(i,t)=>{let e=Ht(t/.7)*(1-Ht((t-2.8)/.7)),n=ne(i.h),s=$e(i.h),r=.46;return[{x:i.x-n[0]*r/2,y:i.y,z:i.z-n[2]*r/2,h:i.h,idle:"stand",lookY:.6*e,lookP:.05},{x:i.x+n[0]*r/2+s[0]*.02,y:i.y,z:i.z+n[2]*r/2+s[2]*.02,h:i.h+Math.PI,idle:"stand2",lookP:-.12*e,bend:.05*e}]},post:(i,t,e,n)=>{let s=Ht((e-.3)/.7)*(1-Ht((e-2.6)/.6)),r=t.at(21,ys(t.p.mouth,t.p.heads[21])),a=i.at(21,[-.055,-.015,.075]),o=ys(a,r);t.shift([o[0]*s,0,o[2]*s]),Wu(t,o[1]*s);let l=s,c=$e(n.h);Sn(t,0,i.at(11,[-.1,.12,.11]),es(ne(n.h)),[0,1,0],l,Ct([0,-1,0],c,-.8)),Sn(t,1,i.at(14,[.03,.02,.05]),es(ne(n.h)),Ct([0,1,0],c,.3),l,Ct([0,-1,0],c,.8))},mo:i=>{let t=Ht((i-.8)/.3)*(1-Ht((i-2.4)/.3)),e=Ht((i-1.2)/.5);return[[.15,.9*e,0,0],[t,e*.5,t*.8,0]]}},dance:{dur:24,st:(i,t)=>[{x:i.x,y:i.y,z:i.z,h:i.h,act:"danceA",at:t},{x:i.x,y:i.y,z:i.z,h:i.h,act:"danceB",at:t}],post:(i,t,e)=>{let n=i.j(16),s=t.j(19),r=ys(s,n),a=Math.hypot(...r),o=1-Ht((a-.5)/.45);Yu(i,0,t,1,Ct(Xu(n,s),[0,.04,0]),r,[0,1,.2],o);let l=t.at(10,[0,.08,-.13]),c=i.j(19),h=Math.hypot(...ys(l,c)),u=1-Ht((h-.34)/.3),f=tn.qr(t.W.subarray(40,44),[0,0,-1]);Sn(i,1,l,f,tn.qr(t.W.subarray(40,44),[.9,.2,0]),u);let d=i.at(14,[0,.055,-.01]),m=t.j(16),x=Math.hypot(...ys(d,m)),p=1-Ht((x-.3)/.3);Sn(t,0,d,[0,1,0],ys(d,t.j(15)),p),i.curl(1,.25,.1,.3),t.curl(0,.3,.1,.3)},mo:i=>[[0,.6+.2*Xa(i),0,0],[0,.75,0,0]]},propose:{dur:11,st:(i,t)=>{let e=ne(i.h),n=1-.52*Ht((t-7.2)/.9),s=t>7;return[{x:i.x-e[0]*n/2,y:i.y,z:i.z-e[2]*n/2,h:i.h,idle:"stand",act:s?null:"propose",at:Math.min(t,1.7),lookP:s?.1:-.35},{x:i.x+e[0]*n/2,y:i.y,z:i.z+e[2]*n/2,h:i.h+Math.PI,idle:"stand2",lookP:s?.1:.4}]},post:(i,t,e,n)=>{let s=ne(n.h),r=$e(n.h);if(e<7){let a=Ht((e-1.2)/.7),o=Ct(i.j(11),s,.4);i.hand(1,Ct(o,[0,.07,0]),a,[0,-1,0]),i.aim(1,s,[0,1,0],a),i.curl(1,.42,.45,.2);let l=Ht((e-2)/.7)*(1-Ht((e-4.6)/.5));for(let h of[0,1]){let u=h?1:-1;Sn(t,h,t.at(21,[h?-.035:.035,-.055,.115]),es(s),Ct([0,1,0],r,u*.25),l,Ct([0,-1,0],r,u*.4),.01)}let c=Ht((e-4.9)/.7);if(c>0){let h=Ct(Ct(i.j(11),s,.52),[0,.16,0]);t.hand(0,h,c,[0,-1,0]),t.aim(0,es(s),[0,-1,0],c),i.hand(0,Ct(h,[0,-.05,0]),c,[0,-1,0]),i.aim(0,s,[0,1,0],c)}}else{let a=Ht((e-7.4)/.8);Ju.hug.post(i,t,a*1.2+Math.max(0,e-8),n)}},mo:i=>i<7?[[0,.6,0,0],[Ht((i-2)/.5)*.1,.5+.4*Ht((i-4)/1),0,Ht((i-1.8)/.3)*(1-Ht((i-4)/.6))*.5]]:[[.9*Ht((i-7.6)/.6),.8,0,0],[Ht((i-7.6)/.6),.9,0,0]]},five:{dur:1.5,st:(i,t)=>{let e=ne(i.h),n=.95;return[{x:i.x-e[0]*n/2,y:i.y,z:i.z-e[2]*n/2,h:i.h,idle:"stand"},{x:i.x+e[0]*n/2,y:i.y,z:i.z+e[2]*n/2,h:i.h+Math.PI,idle:"stand2"}]},post:(i,t,e,n)=>{let s=ne(n.h),r=$e(n.h),a=Ht(e/.4)*(1-Ht((e-.9)/.5)),o=.16*(1-Ht((e-.3)/.16))+.05*Ht((e-.55)/.3),l=Ct([n.x,i.j(21)[1]-.02,n.z],r,-.04);for(let[c,h]of[[i,1],[t,-1]]){let u=Ct(Ct(l,s,-h*(.02+o)),[0,-.09,0]);c.hand(1,u,a,[0,-1,0]),c.aim(1,[0,1,0],[s[0]*h,0,s[2]*h],a),c.curl(1,.05,.1,.4)}},mo:()=>[[0,.9,0,0],[0,.9,0,0]]},selfie:{dur:3.2,st:(i,t)=>{let e=$e(i.h),n=Ht(t/.6);return[{x:i.x-e[0]*.17,y:i.y,z:i.z-e[2]*.17,h:i.h+.12,idle:"stand",lookY:-.12*n,lookP:-.08},{x:i.x+e[0]*.17,y:i.y,z:i.z+e[2]*.17,h:i.h-.15,idle:"stand2",lookY:.1*n,lookP:-.05}]},post:(i,t,e,n)=>{let s=ne(n.h),r=$e(n.h),a=Ht(e/.7)*(1-Ht((e-2.7)/.5)),o=i.j(21);i.hand(1,Ct(Ct([o[0],o[1]+.1,o[2]],s,.52),r,-.18),a,[0,-1,0]),i.aim(1,[0,1,0],es(s),a),i.curl(1,.55,.5,.3),Sn(i,0,t.at(14,[.05,-.03,-.03]),r,Ct([0,-.7,0],s,.5),a,Ct([0,-.3,0],s,-1));for(let[l,c]of[[21,1]]){let h=t.W.subarray(84,88);t.W.set(tn.qm([],tn.qax(s,.22*a),h),84)}Sn(t,1,i.at(11,[-.03,.02,.15]),s,[0,1,0],a*.9,[0,-1,0]),t.hand(0,Ct(Ct(t.j(21),r,.16),Ct([0,-.08,0],s,.12)),a,[0,-1,0]),t.aim(0,[0,1,0],s,a),t.curl(0,.3,.8,.3)},mo:i=>[[0,.9,0,0],[0,.9,i>1.4?0:.5,0]]}};function Wu(i,t){t>.16&&(t=.16),t<-.1&&(t=-.1);let e=i.at(4,[0,0,0]),n=i.at(8,[0,0,0]),s=i.at(3,[0,0,0]),r=i.at(7,[0,0,0]);i.shift([0,t,0]);let a=Math.max(0,t)*1;i.foot(0,[s[0],s[1]+a*.75,s[2]],1),i.foot(1,[r[0],r[1]+a*.75,r[2]],1)}function rm(i,t,e,n=1,s=0){let r=$e(e),a=ne(e),o=i.j(14),l=t.j(17),c=Xu(o,l),h=i.j(0),u=t.j(0),f=[c[0],(h[1]+u[1])/2-.1,c[2]],d=i.sw||0,m=Ct(f,a,.02+d);Yu(i,0,t,1,m,r,Ct([0,-1,0],a,.35+d),n,Ct([0,-.2,0],a,-1),Ct([0,-.2,0],a,-1))}function am(i,t,e,n,s=1,r=1){let a=$e(e),o=ne(e),l=r,c=(m,x,p)=>{m.W.set(tn.qm([],tn.qax(o,p),m.W.subarray(x*4,x*4+4)),x*4)};for(let[m,x]of[[20,.22],[21,.3]])c(t,m,x*s*l);let h=tn.qr(t.W.subarray(80,84),t.p.off[21]);t.J.set([t.J[60]+h[0],t.J[61]+h[1],t.J[62]+h[2]],63),c(i,21,-.16*s*l);let u=l>0?0:1,f=t.at(l>0?14:17,[l*.05,-.05,.02]);Sn(i,u,f,a.map(m=>m*l),Ct([0,-1,0],o,.35),s,Ct([0,.5,0],o,-1));let d=Ct(Ct(Xu(i.j(0),t.j(0)),o,.3),[0,.16,0]);Yu(i,1-u,t,u?1:0,d,[0,1,0],Ct(a.map(m=>m*l),o,.6),s*.98,[0,-1,0],[0,-.6,0]),i.curl(u,.3,.2,.2)}function om(i,t,e,n=1){let s=t.at(10,[.02,.06,.17]);Sn(i,0,Ct(s,[0,.02,0]),tn.qr(t.W.subarray(40,44),[0,0,1]),tn.qr(t.W.subarray(40,44),[-.2,.25,.9]),n,[0,1,0]);let r=i.palm(0).c;t.hand(0,Ct(r,[0,.05,0]),n*.9),t.curl(0,.5,.3,.3),i.curl(0,.3,.2,.3)}var bn=Math.sin,Zn=Math.cos,Ks=i=>Math.atan2(bn(i),Zn(i)),wn={hatch:{n:"سوسنة",price:2600,vm:22,a:4.2,g:6.5,say:"صغيرة وبتوفر بنزين"},sedan:{n:"نورس",price:5200,vm:25,a:4.8,g:7,say:"هادية ومريحة لاثنين"},pickup:{n:"زيتون",price:6900,vm:24,a:4.8,g:6,say:"قوية عالجبل"},van:{n:"قافلة",price:6100,vm:21,a:4,g:6,say:"واسعة للمشاوير"},suv:{n:"جبل",price:9800,vm:27,a:5.4,g:7,say:"عالية وفخمة"},sport:{n:"برق",price:18500,vm:36,a:7.6,g:8.5,say:"أسرع سيارة بالمدينة"},plane:{n:"طيارة",vm:62},boat:{n:"قارب",vm:19}},ns=["#b01820","#e8e8e6","#1c2f4a","#14161a","#f0a010","#2a7a6a","#8a8f96","#e86a90","#5a3a8a","#3a5a3a"],g1=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function Un(i,t,e,n,s,r,a,o={}){return{id:i,t,c:e,col:g1(e),x:n,y:s,z:r,h:a,v:0,vx:0,vz:0,vy:0,st:0,p:0,r:0,w:0,drv:null,pas:[null,null,null],fuel:1,brk:0,thr:0,imp:0,lights:0,own:null,...o}}var Ms=(i,t)=>{let e=bn(i.h),n=Zn(i.h);return[i.x+t[0]*n+t[2]*e,i.y+t[1],i.z-t[0]*e+t[2]*n]},Lc=(i,t,e)=>{let n=i.W.pool;return t>n[0]&&t<n[2]&&e>n[1]&&e<n[3]?4.02:Math.hypot(t-50,e-166)<4.35?4.52:0};function Ss(i,t,e,n,s,r,a){let o=wn[i.t],l=t.wb[0]-t.wb[1],c=bn(i.h),h=Zn(i.h),u=i.vx*c+i.vz*h,f=i.vx*h-i.vz*c,d=i.air;if(i.st+=(e.s*(.56/(1+Math.abs(u)*.085))-i.st)*(1-Math.exp(-n*(e.s?4.2:7))),i.brk=0,!d){let g=i.fuel>0?e.t:0;g>0?u<-.5?(u=Math.min(0,u+16*n),i.brk=1):u+=g*o.a*Math.max(0,1-u/o.vm)*n:g<0?u>.5?(u=Math.max(0,u+g*17*n),i.brk=1):u+=g*o.a*.6*Math.max(0,1+u/9)*n:u*=Math.exp(-n*.28),i.fuel||(u*=Math.exp(-n*.5)),e.b&&(u*=Math.exp(-n*1.1),i.brk=1),u-=u*Math.abs(u)*9e-4*n*10,u-=9.8*bn(-i.p)*n*.85,Math.abs(u)<.12&&!g&&(u=0);let _=u*Math.tan(i.st)/l;i.h=Ks(i.h+_*n);let M=c*u+h*f,y=h*u-c*f;c=bn(i.h),h=Zn(i.h),u=M*c+y*h,f=M*h-y*c;let E=e.b?1.6:o.g,T=f;f*=Math.exp(-n*E),u+=Math.sign(u)*(Math.abs(T)-Math.abs(f))*.35,i.skid=Math.abs(f)>2.6?Math.min(1,Math.abs(f)/7):0}i.vx=c*u+h*f,i.vz=h*u-c*f,i.x+=i.vx*n,i.z+=i.vz*n,i.v=u,i.imp=0;let m=t.W*.5,x=t.L/2-m,p=(g,_,M)=>{let y=g[0],E=g[1];i.x+=y,i.z+=E;let T=Math.hypot(y,E);if(T<1e-4)return;let v=y/T,S=E/T,P=i.vx*v+i.vz*S;P<0&&(i.imp=Math.max(i.imp,-P),i.vx-=v*P*1.25,i.vz-=S*P*1.25,i.vx*=.985,i.vz*=.985),i.h=Ks(i.h+st((v*h-S*c)*Math.sign(M)*Math.min(.06,T*.5)*(M?1:0),-.05,.05))};for(let g of[x,0,-x]){let _={x:i.x+c*g,z:i.z+h*g},M=_.x,y=_.z;s.push(_,m,i.y,1.2,.42,a)&&p([_.x-M,_.z-y],0,g)}if(r)for(let g of r){if(g===i||Math.abs(g.y-i.y)>2||g.t==="boat")continue;let _=i.x-g.x,M=i.z-g.z;if(_*_+M*M>50)continue;let y=g.I||t,E=y.W*.5,T=Math.max(0,y.L/2-E),v=bn(g.h),S=Zn(g.h);for(let P of[x,0,-x])for(let R of[T,0,-T]){let L=i.x+c*P-g.x-v*R,U=i.z+h*P-g.z-S*R,I=Math.hypot(L,U),D=m+E;if(I<D&&I>.01){let H=D-I,z=(i.vx-(g.vx||0))*L/I+(i.vz-(g.vz||0))*U/I;p([L/I*H,U/I*H],0,P),z<-1&&(i.bump=g,i.bumpV=-z,g.drv||(g.vx=(g.vx||0)-L/I*-z*.35,g.vz=(g.vz||0)-U/I*-z*.35,g.free=1))}}}lm(i,t,n,s),i.w+=u*n/t.wr,e.t&&i.fuel>0&&(i.fuel=Math.max(0,i.fuel-n*Math.abs(u)*22e-6))}function lm(i,t,e,n){let s=bn(i.h),r=Zn(i.h),a=(_,M)=>n.floor(i.x+s*_+r*M,i.z+r*_-s*M,i.y+.15,.5),o=t.wb?t.wb[0]:2,l=t.wb?t.wb[1]:-1.2,c=t.wx||.8,h=a(o,c),u=a(o,-c),f=a(l,c),d=a(l,-c),m=(h+u+f+d)/4,x=Math.atan2((f+d-h-u)/2,o-l),p=Math.atan2((h+f-u-d)/2,c*2);if(i.y>m+.12&&!i.air&&(i.air=i.y>m+.3),i.air||i.vy>0)i.vy-=9.8*e,i.y+=i.vy*e,i.y<=m&&(i.y=m,i.vy<-6&&(i.imp=Math.max(i.imp,-i.vy*.6)),i.vy=0,i.air=!1);else{let _=i.y+(m-i.y)*(1-Math.exp(-e*16));i.y=_,i.vy=0}let g=1-Math.exp(-e*10);i.p+=(st(x,-.6,.6)-i.p)*g,i.r+=(st(p,-.5,.5)-i.r)*g}function cm(i,t,e,n){if(!i.free)return;if(Math.hypot(i.vx,i.vz)<.1){i.free=0,i.vx=i.vz=0,i.v=0;return}let r=Math.exp(-e*2.4);i.vx*=r,i.vz*=r,i.x+=i.vx*e,i.z+=i.vz*e;let a={x:i.x,z:i.z};t.wb&&n.push(a,t.W*.5,i.y,1.2,.42)&&(i.x=a.x,i.z=a.z),t.wb&&lm(i,t,e,n)}function hm(i,t,e,n,s,r){i.thr===void 0&&(i.thr=0),i.thr=st(i.thr+e.t*n*.55,0,1);let a=Math.max(s.floor(i.x,i.z,i.y+.3,.6),-.3),o=i.y<=a+.06,l=i.thr*13,c=i.v*i.v*.0034+.02*i.v+(o?.25*i.v*(e.t<0&&i.thr<.02?1.6:.12):0);if(i.v=Math.max(0,i.v+(l-c-(o?0:9.8*bn(i.p)*.55))*n),i.imp=0,o){i.gnd=!0,i.y=a,i.r+=(0-i.r)*(1-Math.exp(-n*6));let f=i.v>19&&e.u>.15;i.h=Ks(i.h+e.s*n*st(i.v*.12,0,.9)*(1-st(i.v/34,0,.75))),f?(i.p=Math.min(.24,i.p+e.u*n*.55),i.p>.06&&(i.y+=.08)):i.p+=(0-i.p)*(1-Math.exp(-n*4)),i.y>a+.07&&(i.gnd=!1);let d={x:i.x,z:i.z};s.push(d,2.2,i.y,2,.6,r)&&(i.imp=i.v,i.x=d.x,i.z=d.z,i.v*=.3)}else{i.gnd=!1;let f=st((i.v-9)/14,.15,1),d=e.s*-.72;i.r+=(d-i.r)*(1-Math.exp(-n*1.7*f));let m=e.u*.45-(i.v<15?(15-i.v)*.07:0);i.p+=(st(m,-.75,.75)-i.p)*(1-Math.exp(-n*1.5*f)),i.h=Ks(i.h-Math.tan(i.r)*9.8/Math.max(14,i.v)*n*1.25);let x={x:i.x,z:i.z};s.push(x,1.9,i.y,2,.2,r)&&(i.imp=i.v),Math.max(Math.abs(i.x),Math.abs(i.z))>950&&(i.h=Ks(i.h+Ks(Math.atan2(-i.x,-i.z)-i.h)*n*.9)),i.y>420&&(i.p=Math.min(i.p,0))}let h=Zn(i.p),u=bn(i.p)*i.v-(o?0:Math.max(0,16-i.v)*.35);if(i.x+=bn(i.h)*h*i.v*n,i.z+=Zn(i.h)*h*i.v*n,!o){i.y+=u*n;let f=Math.max(s.floor(i.x,i.z,i.y+.8,.6),-.2);i.y<f&&(f<-.1?i.imp=99:(u<-5.5||Math.abs(i.r)>.55||i.p<-.35)&&(i.imp=Math.max(20,i.v)),i.y=f,i.landed=-u)}i.vx=bn(i.h)*i.v,i.vz=Zn(i.h)*i.v,i.pa=(i.pa||0)+n*(i.thr*38+i.v*.5+(i.drv?6:0))}function um(i,t,e,n,s){let r=wn.boat,a=bn(i.h),o=Zn(i.h),l=i.vx*a+i.vz*o,c=i.vx*o-i.vz*a;l+=(t.t>0?t.t*6.2*Math.max(0,1-l/r.vm):t.t*3.2)*e,l*=Math.exp(-e*.32),c*=Math.exp(-e*1.5),i.st+=(t.s-i.st)*(1-Math.exp(-e*4)),i.h=Ks(i.h+i.st*e*st(l*.12,-.35,.85)),a=bn(i.h),o=Zn(i.h),i.vx=a*l+o*c,i.vz=o*l-a*c;let h=i.x+i.vx*e,u=i.z+i.vz*e;i.imp=0,n.ground(h+a*2.4*Math.sign(l||1),u+o*2.4*Math.sign(l||1))>-.75?(i.imp=Math.abs(l),i.vx*=-.3,i.vz*=-.3):(i.x=h,i.z=u);let f={x:i.x,z:i.z};if(n.push(f,1.25,-.3,1.6,.1)){i.x=f.x,i.z=f.z;let d=i.vx*f.nx+i.vz*f.nz;d<0&&(i.vx-=f.nx*d*1.3,i.vz-=f.nz*d*1.3)}i.v=l,Zu(i,e,s)}function Zu(i,t,e){let n=bn(i.h),s=Zn(i.h),r=st(-0,0,1),a=Wa(i.x+n*2,i.z+s*2,e),o=Wa(i.x-n*2,i.z-s*2,e),l=(a+o)/2,c=1-Math.exp(-t*5);i.y+=(l*.8-.02-i.y)*c,i.p+=(Math.atan2(o-a,4)*-1+st(i.v,0,20)*.009-i.p)*c,i.r+=(st(i.st*i.v*-.012,-.3,.3)+bn(e*1.1+i.x)*.02-i.r)*c}var Ya=Math.sin,Ja=Math.cos,Qs=i=>Math.atan2(Ya(i),Ja(i)),Za=[-200,-100,0,100,200],$a=[-160,-60,40,140,220],fm=2.9;var Uc=(i,t)=>{let e=i%22;return t==="z"?e<9?2:e<11?1:0:e>=11&&e<20?2:e>=20?1:0},pi=[[0,1],[1,0],[0,-1],[-1,0]],$u=i=>Math.atan2(pi[i][0],pi[i][1]),ju=(i,t)=>i>=0&&t>=0&&i<5&&t<5,zi=(i,t)=>[Za[i],$a[t]],Nc=(i,t,e,n)=>{let[s,r]=pi[e],a=Za[i]-s*n,o=$a[t]-r*n;return[a-r*fm,o+s*fm]},Ku=(i,t)=>{let e=(o,l)=>o*5+l,n=[i],s={[e(...i)]:null};for(;n.length;){let o=n.shift();if(o[0]===t[0]&&o[1]===t[1])break;for(let[l,c]of pi){let h=[o[0]+l,o[1]+c];ju(...h)&&s[e(...h)]===void 0&&(s[e(...h)]=o,n.push(h))}}let r=[],a=t;for(;a;)r.unshift(a),a=s[e(...a)];return r},Hr=(i,t)=>{let e=[0,0],n=1e9;for(let s=0;s<5;s++)for(let r=0;r<5;r++){let a=Math.abs(Za[s]-i)+Math.abs($a[r]-t);a<n&&(n=a,e=[s,r])}return e},Dc=class{constructor(t,e){this.W=t,this.info=e,this.cars=[],this.peds=[],this.cops=[],this.R=12345,this.ev=[]}rnd(){return this.R=this.R*16807%2147483647,this.R/2147483647}fill(t,e,n){let s=["sedan","hatch","suv","van","pickup","hatch","sedan"];for(let r=0;r<t;r++){let a=s[r%7],o=r%5===4,l=Un("t"+r,o?"sedan":a,o?"#f2c21a":ns[[1,6,3,2,0,1,6,5,3,7,1,9][r%12]],0,4,0,0,{npc:1,taxi:o,I:this.info[o?"sedan":a],wh:r%3,who:"n"+r%8});this.cars.push(l),this.place(l,n)}for(let r=0;r<e;r++){let a={id:r,tag:"n"+r%8,tint:[.3+this.rnd()*.7,.3+this.rnd()*.6,.3+this.rnd()*.7,r>7?.85:0],sp:0,x:0,y:4.15,z:0,h:0,want:1.05+this.rnd()*.5,st:0,t:0};this.peds.push(a),this.placeP(a,n)}}place(t,e){for(let n=0;n<24;n++){let s=this.rnd()*5|0,r=this.rnd()*5|0,a=this.rnd()*4|0,o=s-pi[a][0],l=r-pi[a][1];if(!ju(o,l))continue;let c=25+this.rnd()*45,[h,u]=Nc(s,r,a,c),f=Math.min(...e.map(d=>Math.hypot(d.x-h,d.z-u)));if(!(f<70&&n<20||f>230||this.cars.some(d=>d!==t&&Math.hypot(d.x-h,d.z-u)<14))){Object.assign(t,{x:h,z:u,y:4,h:$u(a),v:7,vx:Ya($u(a))*7,vz:Ja($u(a))*7,to:[s,r],d:a,nd:-1,cur:null,stuck:0,free:0});return}}}next(t){let[e,n]=t.to,s=[];for(let r=0;r<4;r++)(r+2)%4!==t.d&&ju(e+pi[r][0],n+pi[r][1])&&s.push(r,...r===t.d?[r]:[]);t.nd=s[this.rnd()*s.length|0]}blocked(t,e,n,s){let r=Ya(t.h),a=Ja(t.h),o=99,l=(c,h,u)=>{let f=c-t.x,d=h-t.z,m=f*r+d*a,x=Math.abs(f*a-d*r);m>0&&m<s+u&&x<1.35+u&&(o=Math.min(o,m-u))};for(let c of this.cars)c!==t&&l(c.x,c.z,1.7);for(let c of this.cops)c!==t&&l(c.x,c.z,1.7);for(let c of n)c.t!=="boat"&&Math.abs(c.y-t.y)<3&&l(c.x,c.z,1.7);for(let c of e)c.mode==="foot"&&l(c.x,c.z,.6);for(let c of this.peds)c.st!==9&&l(c.x,c.z,.4);return o}stepCarN(t,e,n,s,r){if(t.crash>0){t.crash-=e;let x=Math.exp(-e*3);t.vx*=x,t.vz*=x,t.x+=t.vx*e,t.z+=t.vz*e,t.v=0;return}let[a,o]=t.to;t.nd<0&&this.next(t);let l,c,h=9.2,[u,f]=pi[t.d];if(!t.cur){let[x,p]=Nc(a,o,t.d,9),g=(x-t.x)*u+(p-t.z)*f,_=5;l=u?t.x+u*_:x,c=f?t.z+f*_:p;let M=Uc(n,f?"z":"x"),y=(a===0||a===4||o===0||o===4)&&0;if(M<2&&g<24&&g>-1&&!y){let E=Math.max(0,g-.5);(M===0||g>6)&&(h=Math.min(h,Math.sqrt(2*3.2*E)))}if(g<.6&&(M===2||g<-.6)){let[E,T]=Nc(a,o,t.d,9),v=t.nd,[S,P]=Nc(a,o,v,-9);t.cur={a:[t.x,t.z],b:[S,P],c:v===t.d?[(E+S)/2,(T+P)/2]:f?[E,P]:[S,T],t:0,l:Math.hypot(S-E,P-T)*1.08}}}if(t.cur){let x=t.cur;h=t.nd===t.d?9.2:5.2,x.t+=Math.max(.5,t.v)*e/x.l;let p=Math.min(1,x.t+.32),g=1-p;l=g*g*x.a[0]+2*g*p*x.c[0]+p*p*x.b[0],c=g*g*x.a[1]+2*g*p*x.c[1]+p*p*x.b[1],x.t>=.9&&(t.d=t.nd,t.to=[a+pi[t.d][0],o+pi[t.d][1]],t.cur=null,t.nd=-1)}let d=this.blocked(t,s,r,5+t.v*1.3);d<90&&(h=Math.min(h,Math.max(0,(d-3.6)*1.1))),t.brk=h<t.v-.5?1:0,t.v+=st(h-t.v,-9*e,3.4*e),t.v<.3&&h<.3?t.stuck+=e:t.stuck=0,d<5&&t.stuck>2.5&&t.stuck<2.5+e*1.5&&this.ev.push(["horn",t.x,t.z]);let m=Qs(Math.atan2(l-t.x,c-t.z)-t.h);t.st=st(m,-.6,.6),t.h=Qs(t.h+st(m,-1.6*e,1.6*e)*Math.min(1,t.v*.5)),t.vx=Ya(t.h)*t.v,t.vz=Ja(t.h)*t.v,t.x+=t.vx*e,t.z+=t.vz*e,t.w+=t.v*e/t.I.wr,t.y=4}placeP(t,e){let n=e[this.rnd()*e.length|0];for(let s=0;s<20;s++){let r=st(Math.floor((n.x+200)/100)+(this.rnd()*3|0)-1,0,3),a=this.rnd()*5|0,o=a===4,l=Za[r]+8.1,c=Za[r+1]-8.1,h=o?229:$a[a]+8.1,u=o?231.6:$a[a+1]-8.1;t.box=[l,h,c,u],t.dir=this.rnd()<.5?1:-1,t.u=this.rnd()*4,this.pt(t),t.x=t.tx,t.z=t.tz;let f=Math.min(...e.map(d=>Math.hypot(d.x-t.x,d.z-t.z)));if(f>26&&f<130||s===19){t.st=0,t.y=4.15,t.off=(this.rnd()-.5)*1.2;return}}}pt(t){let[e,n,s,r]=t.box,a=(t.u%4+4)%4,o=a|0,l=a-o;[t.tx,t.tz]=o===0?[e+(s-e)*l,n]:o===1?[s,n+(r-n)*l]:o===2?[s-(s-e)*l,r]:[e,r-(r-n)*l]}stepPed(t,e,n,s,r){if(t.t+=e,t.st===9){t.v3=t.v3||[0,0];let o=Math.exp(-e*3);t.x+=t.v3[0]*e,t.z+=t.v3[1]*e,t.v3[0]*=o,t.v3[1]*=o,t.sp=0,t.t>4.2&&(t.st=1,t.t=0);return}let a=0;for(let o of s){let l=Math.hypot(o.vx,o.vz);if(l<3||Math.abs(o.y-t.y)>2.5)continue;let c=t.x-o.x,h=t.z-o.z,u=Math.hypot(c,h);if(u<1.9){t.st=9,t.t=0,t.v3=[o.vx*.7,o.vz*.7],t.h=Math.atan2(-o.vx,-o.vz),this.ev.push(["hit",t.x,t.z,o.id,o.drv,l]);return}let f=(c*o.vx+h*o.vz)/l;if(f>0&&f<9&&u<10&&Math.abs(c*o.vz-h*o.vx)/l<2.4){a=1;let d=Math.sign(c*o.vz-h*o.vx)||1;t.h=Math.atan2(o.vz*d,-o.vx*d),t.st=2,t.t=0}}if(t.st===2)t.sp+=(4.4-t.sp)*Math.min(1,e*6),t.t>1.1&&(t.st=0);else if(t.st===1)t.sp*=Math.exp(-e*6),t.t>2.4&&(t.st=0);else{let o=null;for(let d of n)d.mode==="foot"&&Math.hypot(d.x-t.x,d.z-t.z)<1.15&&(o=d);let l=(t.box[2]-t.box[0]+t.box[3]-t.box[1])/2;t.u+=t.dir*t.want*e/l*(Math.hypot(t.tx-t.x,t.tz-t.z)<3?1:0),this.pt(t);let c=t.tx-t.x+(t.off||0)*.5,h=t.tz-t.z+(t.off||0)*.5,u=Math.atan2(c,h);o&&(u+=1),t.h=Qs(t.h+st(Qs(u-t.h),-4*e,4*e));let f=Math.hypot(c,h);t.sp+=((f<.3?0:t.want)-t.sp)*Math.min(1,e*4)}if(t.x+=Ya(t.h)*t.sp*e,t.z+=Ja(t.h)*t.sp*e,t.st!==0||t.t%.5<e){let o={x:t.x,z:t.z};this.W.push(o,.3,t.y,1.7,.5)&&(t.x=o.x,t.z=o.z)}t.y=this.W.floor(t.x,t.z,t.y+.3,.5)}stepCop(t,e,n,s,r){let a=t.I,o=s.x-t.x,l=s.z-t.z,c=Math.hypot(o,l),h=s.x,u=s.z;if(t.pt=(t.pt||0)-e,c>45||!this.clear(t,s)){if((t.pt<=0||!t.path)&&(t.path=Ku(Hr(t.x,t.z),Hr(s.x,s.z)),t.pt=1.6,t.path.length>1)){let[p,g]=[zi(...t.path[0]),zi(...t.path[1])];(g[0]-p[0])*(t.x-p[0])+(g[1]-p[1])*(t.z-p[1])>0&&t.path.shift()}let x=t.path[0]&&zi(...t.path[0]);x&&(Math.hypot(x[0]-t.x,x[1]-t.z)<11&&t.path.shift(),h=x[0],u=x[1])}let f=Qs(Math.atan2(h-t.x,u-t.z)-t.h),d=1,m=c<9?Math.max(0,(c-5.5)*1.6):Math.abs(f)>.5?7:18.5;t.v>m&&(d=t.v>m+3?-1:0),t.rv=t.rv||0,t.rv>0?(t.rv-=e,Ss(t,a,{t:-1,s:-Math.sign(f),b:0},e,this.W,r)):(Ss(t,a,{t:d,s:st(f*1.7,-1,1),b:0},e,this.W,r),Math.abs(t.v)<.7&&c>9?(t.sk=(t.sk||0)+e,t.sk>1.1&&(t.sk=0,t.rv=1.1)):t.sk=0)}clear(t,e){return this.W.ray(t.x,t.y+1.3,t.z,e.x,e.y+1.2,e.z,.1)>=.97}step(t,e,n,s,r){this.ev.length=0;for(let a of this.cars){this.stepCarN(a,t,e,n,s),(Math.min(...n.map(l=>Math.hypot(l.x-a.x,l.z-a.z)))>260||a.stuck>25)&&this.place(a,n);for(let l of s){if(Math.abs(l.y-a.y)>2||l.t==="boat")continue;let c=a.x-l.x,h=a.z-l.z,u=Math.hypot(c,h);if(u<3.1&&!(a.crash>0)){let f=(l.vx-a.vx)*c/u+(l.vz-a.vz)*h/u;f>2.5&&(a.crash=3.5,a.vx=l.vx*.6,a.vz=l.vz*.6,this.ev.push(["bump",a.x,a.z,l.id,l.drv,f]))}}}for(let a of this.peds)this.stepPed(a,t,n,s,e),Math.min(...n.map(l=>Math.hypot(l.x-a.x,l.z-a.z)))>150&&this.placeP(a,n);if(r)for(let a of this.cops)this.stepCop(a,t,e,r,s.concat(this.cops,this.cars))}addCop(t){let e=this.cops.length;for(let n=0;n<40;n++){let s=this.rnd()*5|0,r=this.rnd()*5|0,[a,o]=zi(s,r),l=Math.hypot(a-t.x,o-t.z);if(!(l<60&&n<30||l>170&&n<36)){this.cops.push(Un("p"+e,"sedan","#e8ebf0",a+3,4,o+3,Math.atan2(t.x-a,t.z-o),{npc:1,cop:1,I:this.info.sedan,wh:0,siren:1,who:"n4"}));return}}}pack(){let t=n=>Math.round(n*20),e=[this.cars.length,this.peds.length,this.cops.length];for(let n of[...this.cars,...this.cops])e.push(t(n.x),t(n.z),Math.round(n.h*1e3),Math.round(n.v*10),n.brk?1:0,Math.round(n.st*100),t(n.y));for(let n of this.peds)e.push(t(n.x),t(n.z),Math.round(n.h*1e3),Math.round(n.sp*100),n.st,t(n.y));return e}apply(t,e){let n=3,[s,r,a]=t;for(;this.cops.length<a;)this.cops.push(Un("p"+this.cops.length,"sedan","#e8ebf0",0,4,0,0,{npc:1,cop:1,I:this.info.sedan,wh:0,siren:1,who:"n4"}));this.cops.length=a;let o=[...this.cars.slice(0,s),...this.cops],l=(c,h)=>{let u=c.sn||(c.sn=[]);u.length&&Math.hypot(h[0]-u[u.length-1][0],h[1]-u[u.length-1][1])>14&&(u.length=0),h.push(e),u.push(h),u.length>3&&u.shift()};for(let c of o)l(c,[t[n]/20,t[n+1]/20,t[n+2]/1e3]),c.v=t[n+3]/10,c.brk=t[n+4],c.st=t[n+5]/100,c.y=t[n+6]/20,n+=7;for(let c=0;c<r;c++,n+=6){let h=this.peds[c];h&&(l(h,[t[n]/20,t[n+1]/20,t[n+2]/1e3]),h.sp=t[n+3]/100,t[n+4]!==h.st&&(h.st=t[n+4],h.t=0),h.y=t[n+5]/20)}this.iv=this.iv?this.iv*.9+(e-this.la)*.1:.15,this.la=e}interp(t,e){let n=s=>{let r=s.sn;if(!r||!r.length)return;let a=t-Math.max(.13,this.iv*1.4),o=r[0],l=r[r.length-1];for(let f=0;f<r.length-1;f++)if(r[f+1][3]>=a){o=r[f],l=r[f+1];break}else o=r[f+1];let c=l[3]>o[3]?st((a-o[3])/(l[3]-o[3]),0,1.3):0,h=o[0]+(l[0]-o[0])*c,u=o[1]+(l[1]-o[1])*c;s.vx=(l[0]-o[0])/Math.max(.05,l[3]-o[3]),s.vz=(l[1]-o[1])/Math.max(.05,l[3]-o[3]),s.x=h,s.z=u,s.h=Qs(o[2]+Qs(l[2]-o[2])*c)};for(let s of this.cars)n(s),s.w+=s.v*e/s.I.wr;for(let s of this.cops)n(s),s.w+=s.v*e/s.I.wr;for(let s of this.peds)n(s),s.t+=e}};var oe=i=>Math.atan2(Math.sin(i),Math.cos(i)),pt=Math.hypot,en=Math.sin,nn=Math.cos,ye={h:"حمود",l:"لولو"},x1=120,v1={h:[.032,.02,.013],l:[.075,.034,.017]};var Qu=()=>new Kt,qw=Qu(),Xw=Qu(),_1=new Ze,y1=new qn,M1=Ot(),S1=Ot(1,1,1),$n=(i,t,e,n,s=0,r=0,a=Qu())=>a.compose(M1.set(i,t,e),_1.setFromEuler(y1.set(-s,n,-r,"YXZ")),S1),dm=i=>({k:i,tag:i+"1",x:0,y:5,z:0,h:0,vx:0,vy:0,vz:0,sp:0,mode:"foot",act:null,at:0,up:null,ut:0,veh:null,si:0,wet:0,dip:0,air:0,item:null,lk:0,lkp:0,f:80,w:80,e:90,swp:0,seat:null,wt:0}),Fc=class{constructor(t){Object.assign(this,t),this.P={h:dm("h"),l:dm("l")},this.A={};for(let e of"hl")this.A[e]={an:null,tag:null,hair:v1[e],pr:[1,0,0,0],mo:[0,0,0,0],bl:2,p:this.P[e]};this.me="h",this.solo=!0,this.host=!0,this.veh=[],this.off=0,this.t=0,this.pose=null,this.hold=null,this.fx=[],this.T0=Date.now(),this.lift={y0:this.W.W.lift[1],y1:this.W.W.lift[3],y:this.W.W.lift[1],t0:0,dir:0},this.pts=this.W.W.pts,this.wanted=null,this.pk=[],this.dyn=[],this.itemT={},this.camYaw=0,this.town=new Dc(this.W,this.models.info),this.sel={},this.act={}}now(){return(Date.now()+this.off)/1e3}hour(){return((this.S.off||0)+this.now()/x1)%24}get p(){return this.P[this.me]}get q(){return this.P[this.me==="h"?"l":"h"]}spawn(){let t=this.W.W,e=this.veh;e.length=0;let n=(r,a,o,l,c,h,u,f)=>{let d=Un(r,a,o,l,c,h,u,{I:this.models.info[a],wh:(r.charCodeAt(1)||0)%3,...f});return e.push(d),d},s=["sedan","hatch","suv","pickup","sedan","van","hatch","sport"];t.park.forEach((r,a)=>{if(a%3!==1)return;let o=a*7%8;n("k"+a,s[o],ns[[1,6,3,2,1,0,6,5,3,1,9,4][(a*7>>1)%12]],r[0],r[1],r[2],r[3],{own:"x"})}),t.planes.forEach((r,a)=>n("a"+a,"plane",["#e8e8ec","#e86a90","#2a7ab0"][a],r[0],r[1],r[2],r[3])),t.moor.slice(0,4).forEach((r,a)=>n("b"+a,"boat",["#f2f2f0","#1c2f4a","#b01820","#f0a010"][a],r[0],0,r[2],r[3])),this.owned()}owned(){let t=this.W.W.home;(this.S.cars||[]).forEach((e,n)=>{let s="o"+e.id;if(this.veh.some(o=>o.id===s))return;let r=t[n]||[t[1][0]+(n-1)*3.4,t[1][1],t[1][2],t[1][3]],a=Un(s,e.t,e.c,e.x||r[0],e.y||r[1],e.z||r[2],e.h!==void 0?e.h:r[3],{I:this.models.info[e.t],own:"us",wh:e.id%3});this.veh.push(a)})}getV(t){return this.veh.find(e=>e.id===t)}wear(t){let e=this.S.wear[t.k];t.tag!==e&&(t.tag=e)}busy(t,e,n,s,r){t.mode="busy",t.act=e,t.at=0,t.bd=n,t.item=s||null,t.cb=r,t.sp=t.vx=t.vz=0}sit(t,e,n){t.mode="sit",t.seat={x:e.p[0],y:e.p[1],z:e.p[2],h:e.h,t:e.t,pair:e.pair,tb:e.tb},t.h=e.h,t.act=n||"chair",t.sp=0,t.at=0,t.x=e.p[0],t.z=e.p[2],t.y=e.p[1]}stand(t){if(t.mode==="sit"||t.mode==="bed"){let e=t.seat||t,n=ne(t.h);t.mode==="bed"?(t.x=293.4,t.z=168.6+(t.k==="l"?.6:-.3),t.y=7.5,t.h=1.57):(t.x+=n[0]*.55,t.z+=n[2]*.55)}t.mode="foot",t.act=null,t.seat=null,t.vy=0,t.up=null,t.item=null}speedK(t){return t.f<8||t.w<8||t.e<5?.72:1}stepFoot(t,e,n){let s=Math.min(1,pt(e.x,e.z)),r=Lc(this.W,t.x,t.z),a=this.W.ground(t.x,t.z),o=r-this.W.floor(t.x,t.z,Math.min(t.y,r),.5,this.dyn),l=!t.fly&&this.W.roof(t.x,t.y,t.z,4.2),c=s<.12?0:(e.r?l?2.6:5:l?.7+s*1:s<.5?1.3:1.3+(s-.5)*2.8)*this.speedK(t);if(o>.35&&t.y<r-.3&&(c*=.62),s>.12){let M=Math.atan2(e.x,e.z),y=oe(M-t.h);t.h=oe(t.h+st(y*(1-Math.exp(-n*8)),-6*n,6*n)),Math.abs(y)>1.2&&(c*=.45)}let h=1-Math.exp(-n*(t.fly?1.2:7));t.sp+=(c-t.sp)*h;let u=en(t.h)*t.sp,f=nn(t.h)*t.sp;t.vx+=(u-t.vx)*h,t.vz+=(f-t.vz)*h;let d={x:t.x+t.vx*n,z:t.z+t.vz*n},m=t.fly?.25:.5,x=this.W.push(d,.27,t.y,1.7,m,this.dyn);this.pushV(t,d);let p=(d.x-t.x)/Math.max(n,.001),g=(d.z-t.z)/Math.max(n,.001);t.x=d.x,t.z=d.z,x&&(t.sp=Math.min(t.sp,Math.max(0,pt(p,g))+.4));let _=this.W.floor(t.x,t.z,t.y,m,this.dyn);if(t.fly){if(t.vy-=11.5*n,t.y+=t.vy*n,t.vy<=0&&t.y<=_){t.y=_;let M=-t.vy;t.fly=!1,t.vy=0,M>15?this.hurt(t):M>7.5&&this.busy(t,"getup",1.6),this.snd("step",.5,t)}}else t.y-_>.55?(t.fly=!0,t.vy=0,t.jt=9):t.y+=(_-t.y)*(1-Math.exp(-n*18));r-_>1.2&&t.y<r-1.12&&(t.mode="swim",t.fly=!1,t.dip=Math.max(0,r-t.y-1.1),t.wl=r,t.act=null,this.splash(t.x,r,t.z,Math.abs(t.vy)>3?2:1),t.vy=0),t.wet=Math.max(0,t.wet-n/60),o>.15&&t.y<r-.1&&(t.wet=Math.max(t.wet,.5),t.sp>1&&Math.random()<n*5&&this.splash(t.x,r,t.z,.35)),t.stp=(t.stp||0)+t.sp*n,t.stp>(t.sp>2.5?1.25:.72)&&!t.fly&&(t.stp=0,this.snd("step",t.sp>2.5?.28:.16,t))}pushV(t,e){for(let n of[...this.veh,...this.town.cars,...this.town.cops]){let s=e.x-n.x,r=e.z-n.z;if(s*s+r*r>30||Math.abs(n.y-t.y)>1.8)continue;let a=n.I,o=en(n.h),l=nn(n.h),c=s*l-r*o,h=s*o+r*l,u=(n.t==="plane"?1.1:a.W)/2+.24,f=a.L/2+.2;if(Math.abs(c)<u&&Math.abs(h)<f){let d=u-Math.abs(c),m=f-Math.abs(h);if(d<m){let x=d*Math.sign(c||1);e.x+=x*l,e.z-=x*o}else{let x=m*Math.sign(h||1);e.x+=x*o,e.z+=x*l}}}}jump(t){t.mode==="foot"&&!t.fly&&(t.vy=4.6,t.fly=!0,t.jt=0,this.snd("step",.3,t))}hurt(t){this.busy(t,"getup",2.2),this.toast(t.k===this.me?"وقعة قوية! أخذوك عالإسعاف ورجعت، دفعت 60":"الإسعاف أخذ "+ye[t.k]),t.k===this.me&&this.op("money",-60),t.e=Math.min(t.e,40)}stepSwim(t,e,n){let s=Math.min(1,pt(e.x,e.z)),r=this.now(),a=Lc(this.W,t.x,t.z),o=this.W.ground(t.x,t.z),l=s<.12?0:e.r?2.5:1.55;s>.12&&(t.h=oe(t.h+st(oe(Math.atan2(e.x,e.z)-t.h),-3.4*n,3.4*n))),t.sp+=(l-t.sp)*(1-Math.exp(-n*3));let c={x:t.x+en(t.h)*t.sp*n,z:t.z+nn(t.h)*t.sp*n};this.W.push(c,.32,a-.6-t.dip,1,.3,this.dyn),Math.max(Math.abs(c.x),Math.abs(c.z))<505&&(t.x=c.x,t.z=c.z),t.vx=en(t.h)*t.sp,t.vz=nn(t.h)*t.sp;let h=Math.max(0,a-o-.55);e.d?t.dip=Math.min(h,t.dip+1.5*n):t.dip=Math.max(0,t.dip-1.15*n),t.dip=Math.min(t.dip,h),t.air=t.dip>.45?t.air+n:Math.max(0,t.air-n*4),t.air>24&&(t.dip=Math.max(0,t.dip-4*n),t.nd=1),t.wl=a,t.wet=1;let u=a===0?Wa(t.x,t.z,Et.uTime.value)*st(-o/2,0,1):0;t.y=a+u-t.dip,t.sp>.5&&t.dip<.3&&Math.random()<n*7&&this.splash(t.x+en(t.h)*.6+(Math.random()-.5)*.8,a+u,t.z+nn(t.h)*.6+(Math.random()-.5)*.8,.3),t.dip>.5&&Math.random()<n*5&&this.fx.push({t:"b",x:t.x+en(t.h)*.7,y:t.y,z:t.z+nn(t.h)*.7,vx:0,vy:.9,vz:0,l:1.2,s:.035});let f=this.W.floor(t.x,t.z,a+.1,.5,this.dyn);a-f<1.05&&(t.mode="foot",t.y=f,t.vy=0,t.dip=0)}splash(t,e,n,s){let r=Math.round(5+s*12);for(let a=0;a<r;a++){let o=Math.random()*6.28,l=Math.random()*s;this.fx.push({t:"w",x:t+nn(o)*.2,y:e,z:n+en(o)*.2,vx:nn(o)*l*1.3,vy:1+Math.random()*2.4*s,vz:en(o)*l*1.3,l:.7,s:.03+.05*s*Math.random()})}s>.5&&this.snd("splash",Math.min(1,s*.4),{x:t,y:e,z:n}),this.fx.length>260&&this.fx.splice(0,this.fx.length-260)}stepAir(t,e,n){let s=ne(t.h);if(t.mode==="dive"){t.h=oe(t.h-e.ls*n*1.4);let l=9+st(e.lu,-1,1)*9;t.vy=Math.max(t.vy-9.8*n,-34-st(e.lu,0,1)*9),t.sp+=(l-t.sp)*(1-Math.exp(-n*1.4))}else{t.tw=(t.tw||0)+(e.ls*-1-(t.tw||0))*(1-Math.exp(-n*2.4)),t.h=oe(t.h+t.tw*n*.95);let l=e.lu<-.5?1:0;t.vy+=((l?-2.1:-4.3-st(e.lu,0,1)*2.4-Math.abs(t.tw)*1.2)-t.vy)*(1-Math.exp(-n*2.2)),t.sp+=((l?4:7.6+st(e.lu,0,1)*4)-t.sp)*(1-Math.exp(-n*1.6)),t.op=Math.min(1,(t.op||0)+n*1.6)}t.vx=s[0]*t.sp,t.vz=s[2]*t.sp;let r={x:t.x+t.vx*n,z:t.z+t.vz*n};this.W.push(r,.5,t.y,1.8,.2,this.dyn)&&(t.sp*=.4),t.x=r.x,t.z=r.z,t.y+=t.vy*n;let a=this.W.floor(t.x,t.z,t.y+1,.8,this.dyn),o=Lc(this.W,t.x,t.z);if(a<o-1.2&&t.y<o-.5){t.mode="swim",t.dip=t.mode==="dive"?2:.6,t.wl=o,this.splash(t.x,o,t.z,2.4),t.act=null,t.vy=0,t.sp=1,this.land(t,"water");return}if(t.y<=a){t.y=a;let l=-t.vy,c=t.mode;t.mode="foot",t.vy=0,t.fly=!1,t.act=null,c==="dive"?this.hurt(t):(t.sp=2,l>5.6&&this.busy(t,"getup",1.7),this.land(t,"ground"))}}land(t,e){t.k===this.me&&(this.emit("land",{x:t.x,z:t.z,w:e}),t.k===this.me&&this.snd("chute",.4,t))}enter(t,e,n){t.mode="car",t.veh=e.id,t.si=n,t.act=null,t.sp=0,t.fly=!1,n===0?(e.drv=t.k,e.free=0):e.pas[n]=t.k,this.snd("door",.5,e)}exit(t){let e=this.getV(t.veh);if(!e){t.mode="foot",t.veh=null;return}t.si===0?(e.drv=null,e.thr=0,e.free=1):e.pas[t.si]=null;let n=this.models.info[e.t].seats[t.si]||[.4,0,0],s=Math.sign(n[0]);if(t.veh=null,e.t==="plane"&&!e.gnd&&e.y-this.W.floor(e.x,e.z,e.y,1)>12){let a=Ms(e,[s*2.2,.2,-.5]);Object.assign(t,{x:a[0],y:a[1]-.5,z:a[2],h:e.h,vy:-2,sp:e.v*.5,mode:"dive",act:null,op:0}),this.emit("jump",{});return}if(e.t==="boat"){let a=null;for(let l of[1.6,2.4,3.2])for(let c=0;c<12;c++){let h=e.x+en(c/12*6.283)*l,u=e.z+nn(c/12*6.283)*l,f=this.W.floor(h,u,2.2,.2);f>.5&&!a&&(a=[h,f,u])}if(a){Object.assign(t,{x:a[0],y:a[1],z:a[2],mode:"foot",vy:0});return}let o=Ms(e,[s*1.9,0,0]);Object.assign(t,{x:o[0],y:0,z:o[2],mode:"swim",dip:0,wl:0}),this.splash(o[0],0,o[2],1.6);return}let r=e.t==="plane"?1.5:this.models.info[e.t].W/2+.5;for(let[a,o]of[[s*r,n[2]],[-s*r,n[2]],[0,-this.models.info[e.t].L/2-.7],[s*(r+1),n[2]]]){let l=Ms(e,[a,.2,o]),c={x:l[0],z:l[2]},h=this.W.floor(l[0],l[2],e.y+.4,.5,this.dyn);if(!this.W.push(c,.28,e.y+.1,1.6,.5)&&Math.abs(h-e.y)<1.2){Object.assign(t,{x:l[0],y:h,z:l[2]});break}Object.assign(t,{x:c.x,y:e.y+.1,z:c.z})}t.mode="foot",t.h=e.h,t.vy=0,t.sp=0,this.snd("door",.5,e)}drive(t,e,n){let s=this.getV(t.veh);if(!s)return;let r=this.veh.concat(this.town.cars,this.town.cops);if(s.bump=null,s.t==="plane")hm(s,s.I,{t:e.t,s:e.s,u:e.u},n,this.W,this.dyn),s.imp>9&&this.crash(t,s);else if(s.t==="boat"){if(um(s,{t:e.t,s:e.s},n,this.W,Et.uTime.value),Math.abs(s.v)>4&&Math.random()<n*24){let a=Ms(s,[(Math.random()-.5)*1.8,0,-2.6]);this.fx.push({t:"w",x:a[0],y:.05,z:a[2],vx:(Math.random()-.5)*2,vy:1.4+Math.random()*1.6,vz:(Math.random()-.5)*2,l:.7,s:.09})}}else{if(Ss(s,s.I,e,n,this.W,r,this.dyn),this.W.ground(s.x,s.z)<-.55&&s.y<.1){this.toast("السيارة غرقت! الونش سحبها، 80"),this.op("money",-80);let a=zi(...Hr(s.x,s.z));Object.assign(s,{x:a[0]+3,z:a[1]+14,y:4.1,vx:0,vz:0,v:0,p:0,r:0})}s.imp>2.2&&(this.snd("crash",st(s.imp/16,.15,1),s),this.shake=Math.max(this.shake||0,st(s.imp/14,.1,.8)),s.bump&&s.bump.cop&&s.imp>3&&this.crime(1,"خبطت سيارة شرطة")),s.skid>.3&&this.snd("skid",s.skid*.5,s,1),!s.fuel&&!s.nf&&(s.nf=1,this.toast("خلص البنزين. اطلب تعبئة من التلفون أو كمّل مشي")),s.fuel&&(s.nf=0)}s.imp>1&&(s.imp=0)}crash(t,e){if(e.dead)return;e.dead=1,this.snd("crash",1,e),this.shake=1;for(let r=0;r<40;r++)this.fx.push({t:"s",x:e.x,y:e.y+1,z:e.z,vx:(Math.random()-.5)*8,vy:Math.random()*5,vz:(Math.random()-.5)*8,l:1.8,s:.8});let n=+e.id[1],s=this.W.W.planes[n];this.fade(()=>{for(let r of"hl"){let a=this.P[r];a.veh===e.id&&(r===this.me||this.bot(r))&&(this.out(a),Object.assign(a,{x:-14+(r==="l"?1:0),y:5.05,z:-277,h:0,mode:"foot",veh:null,vy:0}),this.busy(a,"getup",1.8))}Object.assign(e,{x:s[0],y:s[1],z:s[2],h:s[3],v:0,vx:0,vz:0,p:0,r:0,thr:0,dead:0,drv:null,pas:[null,null,null,null],gnd:!0}),this.sendV(e)}),this.toast("تحطمت الطيارة، الحمد لله عالسلامة. دفعت 150"),this.op("money",-150)}out(t){let e=t.veh&&this.getV(t.veh);if(e){e.drv===t.k&&(e.drv=null);for(let n=0;n<4;n++)e.pas[n]===t.k&&(e.pas[n]=null)}t.veh=null}tp(t,e,n,s,r=0){this.out(t),Object.assign(t,{x:e,y:n===null?this.W.floor(e,s,200,1):n,z:s,h:r,mode:"foot",act:null,seat:null,vy:0,sp:0,fly:!1,up:null,item:null})}bot(t){return this.solo&&t!==this.me}companion(t){let e=this.q,n=this.p,s=this.now();if(e.f=n.f,e.w=n.w,e.e=n.e,this.pose||e.mode==="pose"||e.mode==="busy"||e.mode==="cell")return;let r={x:0,z:0,r:0,d:0,ls:0,lu:0},a=pt(n.x-e.x,n.z-e.z);if(n.mode==="cell")return e.mode!=="foot"&&this.stand(e),this.stepFoot(e,r,t);if(n.mode==="car"){let h=this.getV(n.veh);if(!h||e.mode==="car"&&e.veh===h.id)return;e.mode==="car"&&this.exit(e),(e.mode==="sit"||e.mode==="bed")&&this.stand(e);let u=h.I.seats.findIndex((d,m)=>m>0&&!h.pas[m]);if(u<0)return;let f=pt(h.x-e.x,h.z-e.z);if(f<3.4&&Math.abs(h.y-e.y)<3){this.enter(e,h,u);return}if(f>26&&Math.abs(h.v)<60||(e.wt+=t)>5){e.wt=0,this.enter(e,h,u);return}return this.go(e,h.x,h.z,1,t)}if(e.wt=0,e.mode==="car"){let h=this.getV(e.veh);if((n.mode==="dive"||n.mode==="chute")&&h&&h.t==="plane"){this.exit(e);return}this.exit(e);return}if(n.mode==="dive"||n.mode==="chute"){if(e.mode!=="dive"&&e.mode!=="chute"){if(n.y-this.W.floor(n.x,n.z,n.y,1)<14)return;Object.assign(e,{x:n.x-en(n.h)*5+nn(n.h)*3,y:n.y+3,z:n.z-nn(n.h)*5-en(n.h)*3,h:n.h,mode:n.mode,sp:n.sp,vy:n.vy,op:0,act:null});return}n.mode==="chute"&&e.mode==="dive"&&(e.mode="chute",e.op=0);let h=n.x+nn(n.h)*4.5-en(n.h)*2,u=n.z-en(n.h)*4.5-nn(n.h)*2,f=oe(Math.atan2(h-e.x,u-e.z)-e.h);return e.y+=st(n.y+1.5-e.y,-3,3)*t,this.stepAir(e,{ls:pt(h-e.x,u-e.z)>3?-st(f*1.4,-1,1):-st(oe(n.h-e.h)*1.2,-1,1),lu:st(pt(h-e.x,u-e.z)*.08-.1,0,1)},t)}if(e.mode==="dive"||e.mode==="chute"){if(a>60){this.tp(e,n.x+1,n.y,n.z);return}let h=oe(Math.atan2(n.x-e.x,n.z-e.z)-e.h);return this.stepAir(e,{ls:-st(h,-1,1),lu:0},t)}if(n.mode==="sit"){if(e.mode==="sit")return;let h=this.beside(n.seat);if(h&&a<9){if(pt(h.p[0]-e.x,h.p[2]-e.z)<1.5||(e.wt2=(e.wt2||0)+t)>4){e.wt2=0,this.sit(e,h);return}return this.go(e,h.p[0],h.p[2],0,t,.4)}}else e.mode==="sit"&&this.stand(e);if(n.mode==="bed"){e.mode!=="bed"&&this.bed(e);return}if(e.mode==="bed"&&this.stand(e),n.mode==="wheel"){e.mode!=="wheel"&&(e.mode="wheel",e.cab=n.cab,e.act="chair");return}if(e.mode==="wheel"&&(this.stand(e),e.mode="foot",this.tp(e,n.x+.8,n.y,n.z+.3)),a>55||Math.abs(n.y-e.y)>7&&!n.fly&&n.mode==="foot"){if((e.wt3=(e.wt3||0)+t)>(a>55?0:1.5)){e.wt3=0;let h=ne(n.h),u={x:n.x-h[0]*1.6,z:n.z-h[2]*1.6};this.W.push(u,.3,n.y,1.7,.5,this.dyn),this.tp(e,u.x,this.W.floor(u.x,u.z,n.y,.6,this.dyn),u.z,n.h);return}}else e.wt3=0;if(this.hold){e.mode==="foot"?this.slave(e,n,t):e.mode==="swim"&&this.go(e,n.x,n.z,0,t);return}let o=e.k==="l"?1:-1,l=n.x+nn(n.h)*1*o-en(n.h)*.5,c=n.z-en(n.h)*1*o-nn(n.h)*.5;if(this.go(e,l,c,a>5.5?1:0,t,a<2.6&&n.sp<.5?1.6:.35,n),e.mode==="foot"&&e.sp<.3&&n.sp<.3){let h=Math.atan2(n.x-e.x,n.z-e.z);s%14<9&&(e.h=oe(e.h+st(oe(h-e.h),-2.4*t,2.4*t)))}}go(t,e,n,s,r,a=1,o){let l=e-t.x,c=n-t.z,h=pt(l,c),u=h<a?0:o&&o.sp>.4&&!s?st(o.sp/3.3,.35,1)+(h>1.6?.2:0):h>3?1:.5,f={x:h>.01?l/h*u:0,z:h>.01?c/h*u:0,r:s&&h>6||o&&o.sp>4,d:o&&o.dip>.6?1:0};if(t.sp<.3&&u>.4){if(t.stk=(t.stk||0)+r,t.stk>1.2){this.jump(t),t.stk=0;let d=t.h+(Math.random()-.5)*3;t.dtx=en(d),t.dtz=nn(d),t.dt=.7}}else t.stk=0;t.dt>0&&(t.dt-=r,f.x=t.dtx,f.z=t.dtz),t.mode==="swim"?this.stepSwim(t,f,r):this.stepFoot(t,f,r)}slave(t,e,n){let s=t.k==="l"?1:-1,r=$e(e.h),a=e.x+r[0]*.6*s,o=e.z+r[2]*.6*s,l=1-Math.exp(-n*14),c={x:t.x+(a-t.x)*l,z:t.z+(o-t.z)*l};this.W.push(c,.22,t.y,1.7,.5,this.dyn),t.x=c.x,t.z=c.z,t.h=oe(t.h+oe(e.h-t.h)*l),t.sp=e.sp;let h=this.W.floor(t.x,t.z,Math.max(t.y,e.y-.2),.55,this.dyn);e.fly?(t.y=e.y,t.fly=!0):(t.fly=!1,t.y+=(h-t.y)*l),pt(a-t.x,o-t.z)>1.3&&this.setHold(null),t.wet=Math.max(t.wet,e.wet-.1)}beside(t){let e=null,n=9;for(let s of this.pts){if(s.t!==t.t&&!(t.t==="seat"&&s.t==="seat"))continue;let r=pt(s.p[0]-t.x,s.p[2]-t.z);r<.1&&Math.abs(s.p[1]-t.y)<.3||r<2.6&&r<n&&Math.abs(s.p[1]-t.y)<.5&&(e=s,n=r)}if(!e&&t.t==="bench"){let s=$e(t.h);return{t:"bench",p:[t.x+s[0]*0,t.y,t.z],h:t.h,off:1}}return e}bed(t){t.mode="bed",t.act="lieside",t.at=0,t.sp=0;let e=this.W.W.bed;t.x=e[0]+(t.k==="l"?.32:0),t.y=7.5,t.z=e[2],t.h=0,t.seat=null}setHold(t){this.hold=t}startPose(t,e,n){let s=Ju[t];if(s){this.pose={n:t,o:e,t0:n,D:s,ev:0};for(let r of"hl"){let a=this.P[r];a.mode==="sit"&&this.stand(a),a.mode="pose",a.sp=0,a.fly=!1,a.act=null,a.item=null,a.up=null}this.hold=null}}stepPose(){let t=this.pose;if(!t)return;if(this.now()-t.t0>t.D.dur){let n=t.D.st(t.o,Math.min(t.D.dur,t.n==="dance"?0:t.D.dur));["h","l"].forEach((s,r)=>{let a=this.P[s];t.n==="dance"?(a.x=this.A[s].an?this.A[s].an.J[0]:a.x,a.z=this.A[s].an?this.A[s].an.J[2]:a.z):(a.x=n[r].x,a.z=n[r].z),a.h=n[r].h,a.y=t.o.y,a.mode="foot",a.act=null,a.vy=0}),this.pose=null,this.emit("posed",t.n)}}poseOrigin(t){let e=this.P.h,n=this.P.l,s=Math.atan2(n.x-e.x,n.z-e.z),r=(e.x+n.x)/2,a=(e.z+n.z)/2,o=Math.max(e.y,n.y),l={x:r,z:a};t==="dance"?this.W.push(l,1.4,o,1.8,.5,this.dyn):this.W.push(l,.55,o,1.8,.5,this.dyn);let c=s;return t==="selfie"&&(c=oe(this.camYaw+Math.PI)),{x:l.x,y:this.W.floor(l.x,l.z,o,.5,this.dyn),z:l.z,h:c}}stepLift(){let t=this.lift,e=this.now(),n=13;if(t.dir){let l=st((e-t.t0)/n,0,1),c=l*l*(3-2*l);t.y=t.dir>0?Yn(t.y0,t.y1,c):Yn(t.y1,t.y0,c),l>=1&&(t.dir=0,this.snd("ding",.5,{x:50,y:t.y,z:1.3}))}let[s,,r]=this.W.W.lift,a=(l,c,h,u,f,d)=>({x:s+l,z:r+c,hx:h,hz:u,s:0,c:1,y0:t.y+f,y1:t.y+d,t:0});this.dyn=[a(0,0,1.25,1.15,-.3,0),a(-1.25,0,.05,1.15,0,1.1),a(1.25,0,.05,1.15,0,1.1)];let o=t.dir||Math.abs(t.y-t.y0)>.05;o&&this.dyn.push(a(0,1.15,1.25,.05,0,1.1)),(t.dir||Math.abs(t.y-t.y1)>.05)&&this.dyn.push(a(0,-1.15,1.25,.05,0,1.1)),o&&this.dyn.push({x:s,z:r+1.3,hx:1.3,hz:.08,s:0,c:1,y0:t.y0,y1:t.y0+2.4,t:0}),(Math.abs(t.y-t.y1)>.05||t.dir)&&this.dyn.push({x:s,z:r-1.25,hx:1.3,hz:.08,s:0,c:1,y0:t.y1,y1:t.y1+1.1,t:0})}inLift(t){let[e,,n]=this.W.W.lift;return Math.abs(t.x-e)<1.3&&Math.abs(t.z-n)<1.2&&Math.abs(t.y-this.lift.y)<1.2}rideLift(t){this.lift.dir&&this.inLift(t)&&t.mode==="foot"&&(t.y=this.lift.y)}cabA(t){return t/16*6.28319+this.now()*.042}cabP(t){let e=this.W.W.wheel,n=this.cabA(t);return[e[0]+23*nn(n),e[1]+23*en(n),e[2]]}lowCab(){let t=0,e=99;for(let n=0;n<16;n++){let s=this.cabP(n);s[1]<e&&(e=s[1],t=n)}return t}crime(t,e){this.op("crime",t,this.me,e)}};var fn={falafel:{n:"سندويشة فلافل",pr:12,f:38,w:-4,item:"sandwich",act:"eat"},pizza:{n:"بيتزا",pr:25,f:55,w:-6,item:"pizza",act:"eat"},kunafa:{n:"كنافة سخنة",pr:15,f:26,w:-4,e:8,item:"kunafa",act:"eat"},cone:{n:"بوظة",pr:8,f:12,w:6,e:4,item:"icecream",act:"eat"},fruit:{n:"عصير فواكه",pr:10,f:10,w:40,item:"cup",act:"drink"},coffee:{n:"قهوة",pr:9,f:0,w:12,e:28,item:"cup",act:"drink"},tea:{n:"شاي بنعنع",pr:5,f:0,w:30,e:10,item:"cup",act:"drink"},water:{n:"مي باردة",pr:3,f:0,w:50,item:"bottle",act:"drink"},meal:{n:"أكلة بيت",pr:0,f:75,w:10,e:10,item:"kunafa",act:"eat"}},zc={fruit:{n:"خضرة أبو كريم",say:"طازة من الصبح",l:["fruit","water"]},spice:{n:"عطارة الزعتر",say:"ريحتها بتجيبك من آخر السوق",l:["tea","coffee"]},sweets:{n:"حلويات المينا",say:"هلأ طلعت من الفرن",l:["kunafa","tea"]},falafel:{n:"فلافل وبيتزا أبو سمير",say:"مقرمشة وسخنة",l:["falafel","pizza","water"]},cafe:{n:"قهوة الكورنيش",say:"قعدتكم على حسابكم، الابتسامة على حسابنا",l:["coffee","tea","kunafa","water"]},icecream:{n:"بوظة الرصيف",say:"أطيب شي قبل الدولاب",l:["cone","water"]}},tf={h1:["كنزة وجينز",0],h2:["كاجوال",180],h3:["رياضي",240],h4:["بدلة رسمية",900],l1:["كنزة وتنورة طويلة",0],l2:["كاجوال",180],l3:["فستان سهرة",650],l4:["طقم أنيق",700]},Vr=[["البيت",304,148],["السوق",-50,146],["القهوة",18,196],["البرج",50,12],["الساحة",-50,34],["سوبرماركت",-56,66],["المعرض",112,-120],["الكازية",160,-104],["الشرطة",38,-126],["الدولاب",110,246],["المارينا",146,246],["المطار",-20,-262],["المنارة",-358,226],["قمة الجبل",-345,-14]],bs={food:{n:"توصيل طلبات",d:"ثلاث طلبات من أبو سمير، والسيارة من عنده",pay:240},taxi:{n:"سواقة تاكسي",d:"وصّل ثلاث ركاب بأي سيارة معك",pay:320},fly:{n:"طرد جوي",d:"مرّ بالطيارة من الحلقات وارجع للمطار",pay:700}},Oi=(i,t,e,n=3)=>({at:[i,t,e],r:n}),pe=[{n:"أول صبح",who:"أم سمير، الجارة",say:"صباح الخير يا حلوين! البيت الجديد نوّر فيكم. افطروا منيح، نهاركم طويل.",pay:300,steps:[{t:"روحوا عالمطبخ، ورا الأسهم",...Oi(300,4.3,160.6,2.6)},{t:"اطبخوا فطور أو خدوا شي من البراد",at:[301.6,4.3,159.4],ev:"eat"}]},{n:"قهوة قبالة البحر",who:"أم سمير",say:"إذا بدكم تعرفوا المدينة، ابدوا من الكورنيش. اطلبوا تاكسي من التلفون.",pay:350,steps:[{t:"روحوا على قهوة الكورنيش",...Oi(18,4.18,192,7)},{t:"اشربوا قهوة",at:[18,4.18,188.4],ev:"coffee"},{t:"اقعدوا جنب بعض على مقعد أو كرسي",ev:"sit2"}]},{n:"أول شغل",who:"أبو سمير",say:"الولد اللي بيوصّل طلباتي نايم! بتوصلوا ثلاث طلبات؟ السيارة عليّ والأجرة محرزة.",pay:950,steps:[{t:"روحوا على محل أبو سمير بالسوق",...Oi(-28,4.15,181.5,6),go:"food"},{t:"وصّلوا الطلبات",ev:"job:food",job:"food"}]},{n:"سيارتنا",who:"أبو سمير",say:"بهيك شغل بتستاهلوا سيارة إلكم. المعرض شمال المدينة، وأرخص وحدة بـ 2600.",pay:250,steps:[{t:"روحوا على معرض السيارات",...Oi(116,4.18,-124,10)},{t:"اشتروا أول سيارة",at:[119.2,4.18,-126],ev:"car"},{t:"خدوا لفة بسيارتكم الجديدة لحد المارينا",...Oi(146,4,240,14)}]},{n:"رقصة بالساحة",who:"رسالة بدون اسم",say:"الليلة الكشك بالساحة فاضي، والأضوية شغالة. مين فيكم بيعرف يرقص؟",pay:300,steps:[{t:"روحوا على الكشك بنص الحديقة",...Oi(-50,4.5,-10,5),both:1},{t:"ارقصوا سوا (زر القلب)",at:[-50,4.5,-10],ev:"posed:dance"}]},{n:"فوق المدينة",who:"بياع البوظة",say:"بيقولوا اللي بيوصل لفوق الدولاب وبيتمنى، أمنيته بتصير. بس لازم اثنين.",pay:300,steps:[{t:"اركبوا دولاب الهوا عالرصيف",at:[110,4.15,260.8],ev:"wheel"},{t:"استنوا لتوصلوا لفوق",ev:"top"},{t:"انزلوا، وبوسة على الرصيف (زر القلب)",ev:"posed:kiss"}]},{n:"القفزة",who:"نادي مرسى الورد للمظلات",say:"البرج 80 متر، والمظلة جاهزة. القلب القوي بس.",pay:600,steps:[{t:"ادخلوا البرج واطلعوا بالأسانسير",...Oi(50,84.75,-4,9)},{t:"اقفزوا من طرف المنصة",at:[58.5,84.75,-5],ev:"jump"},{t:"افتحوا المظلة وانزلوا بالسلامة",ev:"land"}]},{n:"امسك حرامي",who:"الضابط ليث",say:"حرامي سرق محل المجوهرات وهرب بسيارة سودا. دورياتنا بعيدة، بتقدروا تلحقوه؟",pay:1400,steps:[{t:"روحوا على محل المجوهرات",...Oi(67,4.18,200,12)},{t:"الحقوا السيارة السودا وخليكم لازقين فيها",ev:"thief",thief:1}]},{n:"على جناح الريح",who:"كابتن سلمى",say:"عندي طيارة صغيرة وطريق بالسما كله حلقات. تعالوا نشوف مين قلبه مع الريح.",pay:1300,steps:[{t:"روحوا على المطار",...Oi(-20,5,-276,14)},{t:"اركبوا الطيارة ومرّوا من الحلقات",ev:"job:fly",job:"fly"}]},{n:"السؤال",who:"أم سمير",say:"أنا شفت كثير ناس بهالمدينة، بس مثلكم ما شفت. القمة وقت الغروب، وخاتم بالجيبة. الباقي عليكم.",pay:2e3,steps:[{t:"اشتروا خاتم من محل المجوهرات",at:[67,4.18,193.6],ev:"ring"},{t:"اطلعوا على قمة الجبل",...Oi(-358,72.86,0,9),both:1},{t:"استنوا الغروب",at:[-361,72.86,0],ev:"sunset"},{t:"هلأ. اطلب إيدها (زر القلب)",at:[-361,72.86,0],ev:"posed:propose"}]}],ja=[[-90,45,-276],[-230,75,-230],[-300,95,-110],[-250,100,60],[-130,85,190],[30,70,285],[200,80,250],[300,85,110],[290,75,-80],[190,55,-240]],Gr=["معارف","أصحاب","قراب","حبايب","روحين بروح"];var jn=Math.sin,Fn=Math.cos,tr=(i,t)=>pt(i.x-t.x,i.z-t.z),ws=i=>Math.random()*i|0,ef={hug:"حضن",kiss:"بوسة",cheek:"بوسة عالخد",dance:"رقصة",five:"كفّك",selfie:"سيلفي",propose:"اطلب إيدها"},pm=()=>({v:0,off:0,money:1500,wear:{h:"h1",l:"l1"},own:["h1","l1"],cars:[],cid:1,bag:{},ring:0,wed:0,m:0,s:0,love:0,job:null,need:{h:[80,80,90],l:[80,80,90]}}),Oc=class extends Fc{constructor(t){super(t),this.S=pm(),this.S.off=7.2-Date.now()/12e4%24,this.sellers=this.pts.filter(e=>e.seller).map((e,n)=>({id:"s"+n,i:n,tag:"n"+[1,3,6,0,7,2,4,5][n%8],x:e.seller[0],y:e.seller[1],z:e.seller[2],h:e.seller[3]*Math.PI/180,t:e.t,tint:[.5+n*.37%1*.4,.4+n*.61%1*.4,.4+n*.83%1*.4,.7]})),this.fwT=0,this.ask_=null,this.seenT=0,this.arr=0,this.shake=0,this.net=null,this.props=[],this.saveT=0}g(t){return t.replace(/\[([^\]/]*)\/([^\]]*)\]/g,(e,n,s)=>this.me==="h"?n:s)}begin(t,e){this.me=t,e&&(this.S={...pm(),...e});let n=this.S;n.job=null,n.m<pe.length&&n.s>0&&!pe[n.m].steps[n.s].at&&(n.s=Math.max(0,n.s-1)),this.spawn();let s=this.W.W.show;["sport","suv","sedan","hatch"].forEach((r,a)=>this.veh.push(Un("s"+a,r,ns[[0,3,5,7][a]],...s[a],{I:this.models.info[r],own:"show",wh:a%3})));for(let r of"hl"){let a=this.P[r],o=n.need[r]||[80,80,90];[a.f,a.w,a.e]=o,a.tag=n.wear[r],Object.assign(a,n.m===0?{x:r==="h"?294:293.4,y:4.3,z:r==="h"?162.6:163.9,h:1.75}:{x:r==="h"?298.6:300,y:4.15,z:151,h:Math.PI})}}op(t,...e){this.host||this.solo?this.apply(t,e):this.net.send("o",[t,e])}apply(t,e){let n=this.S,s=this["op_"+t];s&&(s.apply(this,e),n.v++,this.dirty=1,this.syncS())}syncS(){!this.solo&&this.host&&this.net&&this.net.send("s",this.packS())}packS(){return{...this.S,w:this.wanted,need:void 0}}tell(t,e){this.ui.toast(this.g(t)),!this.solo&&this.net&&this.net.send("toast",t)}toast(t){this.ui.toast(this.g(t))}op_money(t){this.S.money=Math.max(0,this.S.money+t)}op_buy(t,e,n,s){let r=this.S;if(!(r.money<n)){if(r.money-=n,t==="wear"&&(r.own.push(e),r.wear[e[0]]=e),t==="car"){let a={id:r.cid++,t:e,c:s},o=this.spot(118,-112);Object.assign(a,{x:o[0],y:o[1],z:o[2],h:o[3]}),r.cars.push(a),this.owned(),this.emitAll("car"),this.tell("مبروك السيارة! مصفوفة برا المعرض")}if(t==="ring"&&(r.ring=1,this.emitAll("ring")),t==="bag"&&(r.bag[e]=(r.bag[e]||0)+(s||1)),t==="fuel"){let a=this.getV(e);a&&(a.fuel=1,this.sendV(a,1))}}}op_bag(t,e){this.S.bag[t]=Math.max(0,(this.S.bag[t]||0)+e)}op_wear(t){this.S.wear[t[0]]=t}op_time(t){let e=this.hour(),n=t-e;n<0&&(n+=24),this.S.off=(this.S.off+n)%24}op_sleep(){this.op_time(7),this.P.h.e=this.P.l.e=100,this.solo||this.net.send("slept",1)}op_love(t){let e=Gr[this.lv()];this.S.love+=t,Gr[this.lv()]!==e&&this.tell("صرتوا: "+Gr[this.lv()])}lv(){let t=this.S.love;return t<5?0:t<15?1:t<35?2:t<80?3:4}op_step(t,e){let n=this.S;if(n.m!==t||n.s!==e)return;let s=pe[t];++n.s>=s.steps.length&&(n.s=0,n.m++,n.money+=s.pay,this.done(t),this.solo||this.net.send("done",t)),this.startStep()}op_job(t){this.setJob(t)}op_jobi(t){let e=this.S.job;if(!(!e||e.i!==t))if(++e.i>=e.L.length){let n=this.now()-e.t0>e.lim,s=Math.round(bs[e.k].pay*(n?.6:1));this.S.money+=s,this.S.job=null,this.tell(n?"خلص الشغل، بس تأخرتوا. +"+s:"شغل نظيف! +"+s),this.emitAll("job:"+e.k),e.k==="food"&&this.dropJobCar()}else this.tell(e.k==="fly"?"":e.k==="taxi"?e.i%2?"الراكب طلع، وصّله":"وصل الراكب. اللي بعده":"وصل الطلب. كمان "+(e.L.length-e.i))}op_nojob(){this.S.job&&this.S.job.k==="food"&&this.dropJobCar(),this.S.job=null}op_wed(){this.S.wed=1}setJob(t){let e=[],n=()=>{let s=ws(4),r=ws(4),a=[-200,-100,0,100][s]+50,o=[-160,-60,40,140,220][ws(5)];return[a+ws(30)-15,4.1,o+(o>200?-7.4:7.4)]};if(t==="food"){let s=[-28,0,180];for(let r=0;r<3;r++){let a;for(let o=0;o<30&&(a=n(),!(pt(a[0]-s[0],a[2]-s[2])>90));o++);e.push(a),s=a}}else if(t==="taxi"){let s=this.P.h;s=[s.x,0,s.z];for(let r=0;r<6;r++){let a;for(let o=0;o<30;o++){a=n();let l=pt(a[0]-s[0],a[2]-s[2]);if(l>(r%2?130:40)&&(r%2||l<260))break}e.push(a),s=a}}else e.push(...ja.map((s,r)=>s),[-20,5,-286]);this.S.job={k:t,L:e,i:0,t0:this.now(),lim:t==="food"?420:t==="taxi"?600:500},t==="food"&&this.jobCar()}spot(t,e){let n=null,s=1e9;for(let r of this.W.W.park){if(this.veh.some(o=>pt(o.x-r[0],o.z-r[2])<3.4))continue;let a=pt(r[0]-t,r[2]-e);a<s&&(s=a,n=r)}return n||[t,4,e,0]}jobCar(){if(this.getV("j0"))return;let t=this.spot(-28,200),e=Un("j0","hatch","#f0a010",t[0],t[1],t[2],t[3],{I:this.models.info.hatch,own:"us",wh:0});this.veh.push(e),!this.solo&&this.host&&this.net.send("jc",[t,1])}dropJobCar(){setTimeout(()=>{let e=this.getV("j0");if(e){for(let n of"hl")this.P[n].veh==="j0"&&(n===this.me||this.bot(n))&&this.exit(this.P[n]);this.veh=this.veh.filter(n=>n!==e)}},2500),!this.solo&&this.host&&this.net.send("jc",[0,0])}startStep(){let t=this.S,e=pe[t.m];if(!e)return;let n=e.steps[t.s];n.job&&(!t.job||t.job.k!==n.job)&&this.setJob(n.job),n.thief&&this.spawnThief()}done(t){let e=pe[t];this.ui.done(e,pe[t+1]),this.snd("win",.7),t===9&&(this.fwT=16)}emit(t,e){t==="posed"&&(this.op("love",e==="five"||e==="selfie"?1:e==="propose"?20:2),this.hearts(e),e==="propose"&&(this.op("wed"),this.fwT=14),t="posed:"+e,this.me!=="h"&&!this.solo)||(t==="land"&&e&&e.w==="water"&&this.op("love",0),this.check(t))}emitAll(t){this.check(t)}check(t){let e=this.S,n=pe[e.m];if(!n)return;let s=n.steps[e.s];(s.ev===t||s.ev==="eat"&&t==="coffee")&&this.op("step",e.m,e.s)}hearts(t){let e=this.P.h,n=this.P.l;if(t!=="five")for(let s=0;s<12;s++)this.fx.push({t:"h",x:(e.x+n.x)/2+(Math.random()-.5)*.7,y:e.y+1.5+Math.random()*.4,z:(e.z+n.z)/2+(Math.random()-.5)*.7,vx:0,vy:.5+Math.random()*.5,vz:0,l:1.6+Math.random(),s:.05+Math.random()*.05})}eat(t,e=this.p){let n=fn[t],s=()=>{e.f=st(e.f+n.f,0,100),e.w=st(e.w+n.w,0,100),e.e=st(e.e+(n.e||0),0,100),e.item=null,e.k===this.me&&this.emit(t==="coffee"?"coffee":"eat")},r=n.act==="eat"?5.1:3.3;e.mode==="sit"?(e.act=n.act,e.at=0,e.bd=r,e.item=n.item,e.cb=s):e.mode==="foot"?this.busy(e,n.act,r,n.item,s):s(),this.snd(n.act==="eat"?"eat":"sip",.4,e)}buyFood(t){let e=fn[t],n=tr(this.p,this.q)<7,s=e.pr*(n?2:1);if(this.S.money<s)return this.toast("المصاري ما بتكفي");this.op("money",-s),this.snd("cash",.5),this.eat(t),n&&(this.solo?this.eat(t,this.q):this.net.send("treat",t))}acts(){let t=this.p,e=this.q,n=[],s=(h,u,f,d)=>n.push({id:h,n:this.g(u),fn:f,big:d});if(this.hl=null,this.pose||t.mode==="busy"||t.mode==="cell")return n;let r=this.S;if(t.mode==="dive")return s("chute","افتح المظلة",()=>{t.mode="chute",t.op=0,this.snd("chute",.8,t)},1),n;if(t.mode==="chute")return n;if(t.mode==="car"){let h=this.getV(t.veh);if(!h)return n;let u=pt(h.vx,h.vz),f=h.t==="plane"&&!h.gnd&&h.y-this.W.floor(h.x,h.z,h.y,1)>25;if((u<5||f)&&s("exit",f?"نط بالمظلة":"انزل",()=>{this.exit(t)},1),t.si===0){if(h.t!=="plane"&&h.t!=="boat"){for(let d of this.pts)if(d.t==="fuel"&&pt(d.p[0]-h.x,d.p[2]-h.z)<5&&h.fuel<.95){let m=Math.ceil((1-h.fuel)*60);s("fuel","عبّي بنزين "+m,()=>{if(r.money<m)return this.toast("المصاري ما بتكفي");h.fuel=1,this.op("money",-m),this.snd("cash",.5)});break}}h.t!=="plane"&&h.t!=="boat"&&s("horn","زمور",()=>{this.snd("horn",.6,h),this.net&&!this.solo&&this.net.send("horn",h.id)})}return n}if(t.mode==="wheel")return this.cabP(t.cab)[1]<14?s("exit","انزلوا من الدولاب",()=>this.offWheel(),1):s("hug","بوسة بالهوا",()=>{this.hearts("kiss"),this.op("love",1)},0),n;if(t.mode==="sit"||t.mode==="bed"){if(s("stand","قوم[/ي]",()=>{this.stand(t)},1),t.mode==="sit"){for(let h in r.bag)if(r.bag[h]>0&&fn[h]&&t.act!=="eat"&&t.act!=="drink"){s("b"+h,fn[h].n,()=>{this.op("bag",h,-1),this.eat(h)});break}}return n}let a=null,o=3.3;for(let h of this.veh){if(Math.abs(h.y-t.y)>2.6)continue;let u=h.I,f=Fn(h.h),d=jn(h.h),m=t.x-h.x,x=t.z-h.z,p=Math.abs(m*f-x*d)-(h.t==="plane"?1:u.W/2),g=Math.abs(m*d+x*f)-u.L/2,_=pt(Math.max(0,p),Math.max(0,g)),M=h.t==="boat"?3.2:1.9;_<M&&_<o&&(o=_,a=h)}if(a){let h=a;if(this.hl=h.id,h.own==="show")s("cars","سيارات للبيع",()=>this.ui.cars(),1);else{let u=h.I.seats.findIndex((d,m)=>m?!h.pas[m]:!h.drv),f=h.t==="plane"?"اركب الطيارة":h.t==="boat"?"اركب القارب":h.own==="x"?"خود[/ي] السيارة":"اركب[/ي]";u>=0&&Math.abs(pt(h.vx,h.vz))<4&&s("car",u?"اركب[/ي] جنبه".replace("جنبه","جنب "+ye[e.k]):f,()=>{h.own==="x"&&!u&&(h.own="st",this.town.peds.filter(m=>pt(m.x-t.x,m.z-t.z)<38).length?this.crime(1,"في ناس شافوك وأنت [بتسرق/بتسرقي] سيارة"):this.toast("ما حدا شافك... هالمرة")),this.enter(t,h,u),this.setHold(null)},1)}}if(t.mode==="swim")return n;let l=null,c=9;for(let h of this.pts){if(Math.abs(h.p[1]-t.y)>1.6)continue;let u=pt(h.p[0]-t.x,h.p[2]-t.z),f={sofa:1.5,bench:1.35,seat:1.15,sunbed:1.5,bed:2.2,dance:4,cars:4,summit:5,airport:4,parcel:4,wheel:4,chute:4,cafe:2.6,market:3,fuel:0,exitcar:0,marina:0,lighthouse:6,police:3}[h.t],d=f===void 0?2.2:f;if(u<d&&u/d<c){if("bench seat sofa sunbed".includes(h.t)&&e.mode==="sit"&&e.seat&&h.t!=="bench"&&pt(e.seat.x-h.p[0],e.seat.z-h.p[2])<.2)continue;c=u/d,l=h}}if(l&&this.ptAct(l,s),this.inLift(t)&&!this.lift.dir){let h=this.lift.y<40;s("lift",h?"اطلع لفوق":"انزل لتحت",()=>this.goLift(h?1:-1),1)}return this.mark&&!this.wanted&&!this.S.job&&pt(this.mark.x-t.x,this.mark.z-t.z)>130&&r.money>=15&&t.mode==="foot"&&!a&&s("goal","تاكسي لهناك، 15",()=>{let h=this.mark,u=this.stop(h);this.taxi(u[0],u[1])}),tr(t,e)<2.4&&Math.abs(t.y-e.y)<1&&e.mode==="foot"?s("love","♥",()=>this.ui.love(),2):this.hold&&e.mode==="foot"&&s("hand","اترك الإيد",()=>this.setHold(null)),n}ptAct(t,e){let n=this.p,s=this.S,r=()=>{this.setHold(null),this.sit(n,t)};switch(t.t){case"fruit":case"spice":case"sweets":case"falafel":case"cafe":case"icecream":e("shop",zc[t.t].n,()=>this.ui.shop(t.t),1);break;case"cloth":case"clothes":e("wear","ملابس",()=>this.ui.wear(1),1);break;case"wardrobe":e("wear","الخزانة",()=>this.ui.wear(0),1);break;case"jewel":e("jewel","مجوهرات",()=>this.ui.jewel(),1);break;case"market":e("market","تسوّق",()=>this.ui.market(),1);break;case"cars":e("cars","سيارات للبيع",()=>this.ui.cars(),1);break;case"police":e("police",this.q.mode==="cell"?"ادفع كفالة 100":"مركز الشرطة",()=>{if(this.q.mode==="cell"){if(s.money<100)return this.toast("ما معك 100");this.op("money",-100),this.solo?this.free(this.q):this.net.send("free",1),this.toast("طلع! المرة الجاي [أهدى/أهدى]")}else this.toast(this.wanted?"أنت مطلوب وجاي برجليك؟":"الضابط ليث: كل شي هادي، سوقوا على مهلكم")},1);break;case"sofa":case"bench":case"seat":e("sit","اقعد[/ي]",r,1);break;case"sunbed":e("sit","تمدد[/ي]",r,1);break;case"tv":break;case"fridge":e("fridge","خود[/ي] من البراد",()=>this.ui.fridge(),1);break;case"cook":e("cook","اطبخ[/ي]",()=>{this.busy(n,"talk",4.5,null,()=>{this.eat("meal"),tr(n,this.q)<9&&(this.solo?this.eat("meal",this.q):this.net.send("treat","meal"))}),this.toast("ريحة الأكل عبّت البيت"),this.snd("fry",.5,n)},1);break;case"bed":e("bed","نامو جنب بعض",()=>{this.setHold(null),this.bed(n),this.slT=0,!this.solo&&this.q.mode!=="bed"&&this.net.send("toast",ye[this.me]+" عالسرير وبيستناك تنامو سوا")},1);break;case"shower":e("shower","اغسل[/ي] وجهك",()=>{this.busy(n,"stand",3,null,()=>{n.e=Math.min(100,n.e+12),n.wet=.6});for(let a=0;a<4;a++)setTimeout(()=>this.splash(n.x+jn(n.h)*.4,n.y+1.5,n.z+Fn(n.h)*.4,.4),a*600)},1);break;case"dance":e("dance","ارقصوا",()=>this.ask("dance"),1);break;case"lift0":!this.lift.dir&&this.lift.y>40&&e("lift","نادي الأسانسير",()=>this.goLift(-1),1);break;case"lift1":!this.lift.dir&&this.lift.y<40&&e("lift","نادي الأسانسير",()=>this.goLift(1),1);break;case"chute":e("jump","اقفز[/ي] بالمظلة",()=>this.leap(t),1);break;case"wheel":e("wheel","اركبوا الدولاب، 10",()=>{s.money<10||(this.op("money",-10),this.setHold(null),n.mode="wheel",n.cab=this.lowCab(),!this.solo&&this.q.mode==="wheel"&&(n.cab=this.q.cab),n.act="chair",n.top=0,this.emit("wheel"))},1);break;case"airport":e("fly","شغل طيران",()=>this.ui.jobs(),1);break;case"parcel":e("fly","شغل طيران",()=>this.ui.jobs(),1);break;case"summit":{let a=this.hour();(a<17.3||a>18.9)&&e("sun","استنوا الغروب",()=>this.fade(()=>this.op("time",17.6)),1);break}case"fountain":e("coin","ارمي ليرة وتمنى",()=>{s.money&&(this.op("money",-1),this.splash(n.x+jn(n.h)*1.2,4.52,n.z+Fn(n.h)*1.2,.5),this.toast(["وصلت الأمنية","النافورة حفظت السر","المي ضحكت"][ws(3)]))});break;case"lighthouse":break}}offWheel(){let t=()=>{for(let e of"hl"){let n=this.P[e];n.mode==="wheel"&&(e===this.me||this.bot(e))&&this.tp(n,109.6+(e==="l"?.9:0),4.15,258.4,Math.PI)}};this.fade(t)}leap(t){let e=this.p,n=ne(e.h);this.setHold(null),((r,a)=>{let o=t.p[1];Object.assign(r,{x:t.p[0]+jn(t.h)*(2+a),y:o+1.2,z:t.p[2]+Fn(t.h)*(2+a),h:t.h,vy:3,sp:6,mode:"dive",act:null,op:0,fly:!1})})(e,1.6),this.emit("jump"),this.snd("wind",.6,e)}goLift(t){let e=this.now();this.setLift(t,e),this.solo||this.net.send("lift",[t,e])}setLift(t,e){this.lift.dir=t,this.lift.t0=e,this.snd("lift",.5,{x:50,y:this.lift.y,z:1})}ask(t){let e=this.p,n=this.q;if(tr(e,n)>3.2||n.mode!=="foot"||e.mode!=="foot")return this.toast("قرّبوا على بعض أول");if(t==="propose"&&!this.S.ring)return this.toast("الخاتم من محل المجوهرات أول");if(t==="hold"){if(this.hold)return this.setHold(null);this.solo?this.setHold(this.me):(this.net.send("ask","hold"),this.askT=8,this.toast("سألت "+ye[n.k]));return}if(this.solo){let s=this.poseOrigin(t);this.startPose(t,s,this.now()+.05)}else this.net.send("ask",t),this.askT=8,this.toast("سألت "+ye[n.k]+"...")}answer(t,e){if(!e){this.net.send("no",t);return}if(t==="hold"){let r=this.me==="h"?"l":"h";this.setHold(r);return}let n=this.poseOrigin(t),s=this.now()+.35;this.net.send("pose",[t,n,s]),this.startPose(t,n,s)}stop(t){let e=[t.x,t.z],n=70;for(let s of Vr){let r=pt(s[1]-t.x,s[2]-t.z);r<n&&(n=r,e=[s[1],s[2]])}return e}where(){let t=this.p;if(t.mode==="car"){let s=this.getV(t.veh);if(s&&s.t==="plane"&&!s.gnd)return"بالسما"}if(t.mode==="swim"||this.W.ground(t.x,t.z)<-.3&&t.y<3&&t.mode!=="foot")return"بالبحر";if(t.x>280&&t.z>140&&t.z<206&&t.x<322)return"البيت";let e=null,n=60;for(let s of Vr){let r=pt(s[1]-t.x,s[2]-t.z);r<n&&(n=r,e=s[0])}return e||(t.x<-210?"طريق الجبل":t.z<-170?"طريق المطار":t.x>210?"حي البيت":t.z>226?"الشط":"وسط المدينة")}setHold(t,e){this.hold!==t&&(this.hold=t,!e&&!this.solo&&this.net&&this.net.send("hold",t))}op_crime(t,e,n){let s=this.wanted||(this.wanted={n:0,who:e,t:0});if(s.who=e,s.n=Math.min(3,s.n+t),s.t=0,this.tell((this.solo||e===this.me?"":ye[e]+": ")+n+". الشرطة عم تدوّر"),this.seenT=0,this.town.cops.length<s.n)for(let r=this.town.cops.length;r<s.n;r++)this.town.addCop(this.P[e]);this.syncS()}tgt(t){let e=this.P[t];if(e.mode==="car"){let n=this.getV(e.veh);if(n)return{x:n.x,y:n.y,z:n.z,v:pt(n.vx,n.vz)}}return{x:e.x,y:e.y,z:e.z,v:e.sp}}police(t){let e=this.wanted;if(!e){this.town.cops.length&&(this.clT=(this.clT||0)+t)>4&&(this.town.cops.length=0,this.clT=0);return}this.clT=0;let n=this.tgt(e.who),s=this.P[e.who],r=!1,a=99;for(let o of this.town.cops){let l=pt(o.x-n.x,o.z-n.z);Math.abs(n.y-o.y)<9&&l<75&&(l<14||this.town.clear(o,n))&&(r=!0),Math.abs(n.y-o.y)<4&&(a=Math.min(a,l))}if(r?e.t=0:e.t+=t,e.see=r?1:0,a<9.5&&n.v<1.6&&s.mode!=="cell"){if(this.arr+=t,this.arr>2.4){this.arr=0,this.bust(e);return}}else this.arr=Math.max(0,this.arr-t);e.t>20&&(this.wanted=null,this.tell("ضيّعتوا الشرطة. خليكم هاديين"),this.syncS()),(this.wsT=(this.wsT||0)+t)>1&&(this.wsT=0,this.solo||this.net.send("w",this.wanted))}bust(t){let e=100*t.n;this.op_money(-e),this.wanted=null,this.S.v++;let n=t.who;n===this.me||this.bot(n)?this.jail(this.P[n],e):this.net.send("jail",e),!this.solo&&n===this.me&&this.net.send("toast",ye[n]+" انمسك! تقدر تطلعه بكفالة من المركز"),this.syncS()}jail(t,e){this.setHold(null),this.fade(()=>{this.tp(t,28+(t.k==="l"?.8:0),4.18,-142,0),t.mode="cell",t.act="sleepsit",t.ct=14,this.solo&&this.tp(this.q,38,4.18,-132.5,Math.PI)}),this.ui.big("انمسكت","غرامة "+e+"، وقعدة قصيرة"),this.snd("jail",.6)}free(t){this.tp(t,38,4.18,-133,0),t.act=null}spawnThief(){let[t,e]=zi(3,3),n=this.models.info.sport,s=Un("thief","sedan","#14161a",97.1,4,190,0,{I:this.models.info.sedan,npc:1,wh:1,drv:"n"});s.hp=6,s.path=[],this.thief=s}stepThief(t){let e=this.thief;if(!e)return;let n=pe[this.S.m]&&pe[this.S.m].steps[this.S.s];if(!n||!n.thief){this.thief=null;return}let s=["h","l"].map(c=>this.tgt(c)),r=Math.min(...s.map(c=>pt(c.x-e.x,c.z-e.z)));if(!e.path.length){let c=Hr(e.x,e.z),h;for(let u=0;u<12;u++){h=[ws(5),ws(5)];let f=zi(...h);if(pt(f[0]-s[0].x,f[1]-s[0].z)>130)break}e.path=Ku(c,h),e.path.length>1&&e.path.shift()}let a=zi(...e.path[0]);pt(a[0]-e.x,a[1]-e.z)<12&&e.path.shift();let o=oe(Math.atan2(a[0]-e.x,a[1]-e.z)-e.h),l=Math.abs(o)>.45?6:r>60?7:12.5-(6-e.hp)*.8;e.rv>0?(e.rv-=t,Ss(e,e.I,{t:-1,s:-Math.sign(o),b:0},t,this.W,this.veh)):(Ss(e,e.I,{t:e.v>l+2?-.8:e.v>l?0:1,s:st(o*1.7,-1,1),b:0},t,this.W,this.veh.concat(this.town.cars)),Math.abs(e.v)<.7?(e.sk=(e.sk||0)+t,e.sk>1&&(e.sk=0,e.rv=1)):e.sk=0),r<9&&(e.hp-=t),e.imp>3&&(e.hp-=.8),e.hp<=0&&(this.thief=null,this.tell("وقفتوه! الضابط ليث استلمه"),this.emitAll("thief"))}target(){let t=this.S,e=t.job;if(this.obj=null,this.mark=null,e){let r=e.L[e.i];if(r){this.mark={x:r[0],y:r[1],z:r[2],r:6};let a=Math.max(0,e.lim-(this.now()-e.t0));if(this.obj=[bs[e.k].n,e.k==="fly"?e.i<e.L.length-1?"مرّ من الحلقة "+(e.i+1)+" من "+(e.L.length-1):"انزل بالمطار":e.k==="taxi"?e.i%2?"وصّل الراكب":"خود الراكب":"سلّم الطلب "+(e.i+1)+" من 3",a],e.k==="food"){let o=this.getV("j0");o&&!o.drv&&this.p.veh!=="j0"&&tr(this.p,o)>5&&e.i===0&&(this.mark={x:o.x,y:o.y,z:o.z,r:4},this.obj[1]="سيارة التوصيل الصفرا مستنيتكم")}if(e.k==="fly"){let o=this.p.mode==="car"&&this.getV(this.p.veh);if(!(o&&o.t==="plane")){let l=this.getV("a0");this.mark={x:l.x,y:l.y,z:l.z,r:5},this.obj[1]="اركبوا الطيارة"}}}return}let n=pe[t.m];if(!n)return;let s=n.steps[t.s];this.obj=[n.n,s.t],s.at&&(this.mark={x:s.at[0],y:s.at[1],z:s.at[2],r:s.r||3}),s.thief&&this.thief&&(this.mark={x:this.thief.x,y:this.thief.y,z:this.thief.z,r:4}),s.t.includes("البرج")&&this.p.y<40&&(this.mark={x:50,y:4.15,z:1.3,r:2})}progress(){let t=this.S,e=this.p,n=this.q,s=t.job;if(this.isAuth()){let r=(o,l,c)=>{let h=this.tgt(c);return pt(h.x-o[0],h.z-o[2])<l&&Math.abs(h.y-o[1])<5?h:null};if(s){let o=s.L[s.i];if(s.k==="fly"){let l=this.veh.find(c=>c.t==="plane"&&c.drv);l&&(s.i<s.L.length-1?pt(l.x-o[0],l.y-o[1],l.z-o[2])<15&&(this.op("jobi",s.i),this.snd("ding",.7)):l.gnd&&l.v<6&&Math.abs(l.z+286)<45&&Math.abs(l.x)<230&&this.op("jobi",s.i))}else for(let l of"hl"){let c=r(o,8,l);if(c&&c.v<3&&(s.k==="food"||this.P[l].mode==="car")){this.op("jobi",s.i),this.snd("ding",.6);break}}s&&this.now()-s.t0>s.lim*2.5&&!(pe[t.m]&&pe[t.m].steps[t.s].job)&&(this.op("nojob"),this.tell("الشغل انلغى، طوّلتوا كثير"))}let a=pe[t.m];if(a){let o=a.steps[t.s];if(!o.ev&&o.at){let l=r(o.at,o.r||3,"h"),c=r(o.at,o.r||3,"l");(o.both?l&&c:l||c)&&this.op("step",t.m,t.s)}else if(o.ev==="sunset"){let l=this.hour();l>17.2&&l<19&&this.op("step",t.m,t.s)}else o.ev==="sit2"&&e.mode==="sit"&&n.mode==="sit"&&tr(e,n)<2.8&&this.op("step",t.m,t.s);o.job&&!t.job&&this.startStep(),o.thief&&!this.thief&&this.spawnThief()}}if(e.mode==="wheel"&&this.cabP(e.cab)[1]>51&&!e.top&&(e.top=1,this.emit("top")),this.rings=s&&s.k==="fly"?ja.map((r,a)=>{let o=ja[a+1]||[-20,0,-286],l=ja[a-1]||[-20,0,-286];return{x:r[0],y:r[1],z:r[2],h:Math.atan2(o[0]-l[0],o[2]-l[2]),ok:a<s.i,on:a===s.i}}):null,this.extraP=[],s&&s.k==="taxi"&&!(s.i%2)){let r=s.L[s.i];this.extraP.push({id:"fare",tag:"n"+s.i%8,x:r[0],y:this.W.floor(r[0],r[2],5,.5),z:r[2],h:(r[2]>200,Math.PI),sp:0,act:"wave",idle:"stand"})}pe[t.m]&&pe[t.m].steps[t.s].thief}isAuth(){return this.solo||this.host}update(t,e){this.t+=t;let n=this.p,s=this.q;this.stepLift();let r=t>.034?2:1,a=t/r,o=this.camYaw,l=jn(o),c=Fn(o),h={x:l*e.y-c*e.x,z:c*e.y+l*e.x,r:e.r,d:e.d,ls:e.x,lu:e.y};for(let u=0;u<r;u++){this.mine(n,e,h,a),this.solo?this.companion(a):this.remote(s,a);for(let f of this.veh)f.drv||(f.free&&(cm(f,f.I,a,this.W),f.free||this.sendV(f)),f.t==="boat"&&Zu(f,a,Et.uTime.value),f.t==="plane"&&!f.gnd&&f.y>1&&this.lost(f,a));if(this.isAuth()){let f=this.wanted;this.town.step(a,this.now(),[this.tgtP("h"),this.tgtP("l")],this.veh.filter(d=>d.drv||d.free),f&&this.tgt(f.who)),this.events(this.town.ev),this.stepThief(a)}}this.isAuth()?this.police(t):this.town.interp(this.now(),t);for(let u of"hl"){let f=this.P[u];(u===this.me||this.bot(u))&&(this.rideLift(f),this.clock(f,t)),f.act==="phone"&&u===this.me&&!this.ui.open&&(f.up=null),f.tag=this.S.wear[u]}this.stepPose(),this.needs(t),this.progress(),this.target(),this.sleepy(t),this.fire(t),this.askT>0&&(this.askT-=t)}tgtP(t){let e=this.P[t],n=this.tgt(t);return{x:n.x,y:n.y,z:n.z,mode:e.mode}}mine(t,e,n,s){if(!this.pose){if(this.hold&&this.hold!==this.me&&!this.solo&&t.mode==="foot"){this.slave(t,this.q,s);return}switch(t.mode){case"foot":this.stepFoot(t,n,s);break;case"swim":this.stepSwim(t,n,s),t.nd&&(t.nd=0,this.toast("خلص النفس"));break;case"dive":case"chute":this.stepAir(t,n,s);break;case"car":t.si===0&&this.drive(t,{t:e.t,s:-e.x,b:e.b,u:e.y},s);break}if(t.mode==="car"){let r=this.getV(t.veh);r&&(t.x=r.x,t.y=r.y,t.z=r.z)}}}clock(t,e){if((t.mode==="busy"||t.mode==="sit"&&(t.act==="eat"||t.act==="drink"))&&(t.at+=e,t.at>t.bd)){let n=t.cb;t.cb=null,t.mode==="busy"?(t.mode="foot",t.act=null):t.act="chair",t.item=null,n&&n()}if(t.mode==="cell"&&(t.ct-=e,t.ct<=0&&(this.free(t),t.k===this.me&&this.toast("طلعت. سوق[/ي] على مهلك"))),this.q.mode==="car"&&t.mode==="car"&&t.k!==this.me){let n=this.getV(t.veh);n&&(t.x=n.x,t.y=n.y,t.z=n.z)}}lost(t,e){if(t.v=Math.max(20,t.v),t.p+=(-.5-t.p)*e,t.y-=14*e,t.x+=jn(t.h)*t.v*e,t.z+=Fn(t.h)*t.v*e,t.y<Math.max(0,this.W.ground(t.x,t.z))+1){let n=this.W.W.planes[+t.id[1]];Object.assign(t,{x:n[0],y:n[1],z:n[2],h:n[3],v:0,vx:0,vz:0,p:0,r:0,thr:0,gnd:!0})}}events(t){for(let e of t)e[0]==="horn"?this.snd("horn",.35,{x:e[1],y:4,z:e[2]}):e[0]==="hit"?(this.snd("thud",.6,{x:e[1],y:4,z:e[2]}),(e[4]==="h"||e[4]==="l")&&(e[5]>5?this.op_crime(1,e[4],"دعستوا واحد! قام الحمد لله"):this.tell("على مهلك، كنت رح تدعسه"))):e[0]==="bump"&&(this.snd("crash",st(e[5]/16,.15,.8),{x:e[1],y:4,z:e[2]}),e[5]>9&&(e[4]==="h"||e[4]==="l")&&Math.random()<.5&&this.op_crime(1,e[4],"حادث وفي شهود"))}needs(t){let e=this.p;if(e.mode==="bed"||this.pose)return;let n=e.sp>4.5?1.8:1;e.f=Math.max(0,e.f-.07*t*n),e.w=Math.max(0,e.w-.09*t*n),e.e=Math.max(0,e.e-(e.mode==="sit"?-.4:.05)*t*n),e.e=Math.min(100,e.e);let s=e.f<12?"f":e.w<12?"w":e.e<10?"e":null;s!==this.nw&&(this.nw=s,s&&this.toast({f:"جوعان[/ة]؟ السوق مليان أكل",w:"عطشان[/ة]، اشرب[/ي] شي",e:"تعبان[/ة]، [ارتاح/ارتاحي] على كنباية أو نام[/ي]"}[s]))}sleepy(t){if(this.p.mode!=="bed"){this.slT=0;return}this.q.mode==="bed"&&(this.slT=(this.slT||0)+t,this.slT>6.5&&!this.slg&&this.isAuth()&&(this.slg=1,this.fade(()=>{this.op("sleep"),this.wake(),this.slg=0},"صباح الخير")))}wake(){let t=this.p;t.e=100,t.mode==="bed"&&this.stand(t),this.slT=0}fire(t){if(this.fwT<=0)return;let e=this.fwT;if(this.fwT-=t,Math.floor(e*1.6)!==Math.floor(this.fwT*1.6)){let n=this.p,s=this.camYaw+(Math.random()-.5)*1.2,r=45+Math.random()*35,a=n.x+jn(s)*r,o=n.z+Fn(s)*r,l=n.y+24+Math.random()*18,c=[[1,.75,.3],[1,.35,.5],[.5,.8,1],[.7,1,.6],[1,1,.9]][ws(5)];for(let h=0;h<46;h++){let u=Math.random()*2-1,f=Math.random()*6.283,d=11+Math.random()*3,m=Math.sqrt(1-u*u);this.fx.push({t:"f",c,x:a,y:l,z:o,vx:m*Fn(f)*d,vy:u*d,vz:m*jn(f)*d,l:1.6+Math.random()*.7,s:.28})}this.snd("boom",.5,{x:a,y:l,z:o})}}sendV(t,e){!this.solo&&this.net&&this.net.send("v",this.pv(t))}pv(t){let e=n=>Math.round(n*100)/100;return[t.id,e(t.x),e(t.y),e(t.z),Math.round(t.h*1e3)/1e3,e(t.p),e(t.r),e(t.v),e(t.st),e(t.thr||0),Math.round(t.fuel*1e3)/1e3,t.gnd?1:0,t.own==="st"?1:0,t.t,t.c]}gv(t,e){let n=this.getV(t[0]);if(!n){if(t[0][0]!=="o")return;n=Un(t[0],t[13],t[14],t[1],t[2],t[3],t[4],{I:this.models.info[t[13]],own:"us"}),this.veh.push(n)}e?n.nt={x:t[1],y:t[2],z:t[3],h:t[4],p:t[5],r:t[6],v:t[7],t:performance.now()/1e3}:Object.assign(n,{x:t[1],y:t[2],z:t[3],h:t[4],p:t[5],r:t[6],v:0,vx:0,vz:0,free:0}),n.st=t[8],n.thr=t[9],n.fuel=t[10],n.gnd=!!t[11],t[12]&&(n.own="st")}snap(){let t=this.p,e=s=>Math.round(s*100)/100,n=t.mode==="car"&&t.si===0?this.getV(t.veh):null;return[t.mode,e(t.x),e(t.y),e(t.z),e(t.h),e(t.sp),t.act,e(t.at),t.veh,t.si,e(t.wet),e(t.dip),t.item,t.up,t.seat,t.fly?1:0,t.cab,e(t.op||0),e(t.tw||0),Math.round(t.f),Math.round(t.w),Math.round(t.e),t.wl||0,n?this.pv(n):0]}got(t){let e=this.q;if(e.n={x:t[1],y:t[2],z:t[3],h:t[4],sp:t[5],t:performance.now()/1e3},!this.pose){if(e.mode!==t[0]||e.veh!==t[8]){if(e.mode==="car"&&this.out(e),t[0]==="car"){let n=this.getV(t[8]);if(n)e.veh=t[8],e.si=t[9],t[9]?n.pas[t[9]]=e.k:(n.drv=e.k,n.free=0),this.snd("door",.4,n);else return}else e.veh=null;(pt(e.x-t[1],e.z-t[3])>6||t[0]!=="foot")&&(e.x=t[1],e.y=t[2],e.z=t[3]),e.mode=t[0],t[15]&&!e.fly&&(e.jt=0)}t[15]&&!e.fly&&(e.jt=0),Object.assign(e,{act:t[6],at:t[7],wet:t[10],dip:t[11],item:t[12],up:t[13],seat:t[14],fly:!!t[15],cab:t[16],op:t[17],tw:t[18],f:t[19],w:t[20],e:t[21],wl:t[22]}),t[23]&&this.gv(t[23],1)}}remote(t,e){let n=t.n;if(this.pose||!n)return;let s=Math.min(.35,performance.now()/1e3-n.t+.03),r=1-Math.exp(-e*11);if(t.mode==="car"){let u=this.getV(t.veh);if(u){if(t.si===0&&u.nt){let f=u.nt,d=Math.min(.35,performance.now()/1e3-f.t+.03),m=f.x+jn(f.h)*Fn(f.p)*f.v*d,x=f.z+Fn(f.h)*Fn(f.p)*f.v*d,p=f.y+jn(f.p)*f.v*d*(u.t==="plane"&&!u.gnd?1:0),g=pt(m-u.x,x-u.z)>14,_=g?1:1-Math.exp(-e*10),M=u.x,y=u.z;u.x+=(m-u.x)*_,u.y+=(p-u.y)*_,u.z+=(x-u.z)*_,u.h=oe(u.h+oe(f.h-u.h)*_),u.p+=(f.p-u.p)*_,u.r+=(f.r-u.r)*_,u.v=f.v,u.vx=jn(u.h)*f.v,u.vz=Fn(u.h)*f.v,u.I.wr&&(u.w+=f.v*e/u.I.wr),u.pa=(u.pa||0)+e*((u.thr||0)*38+6+f.v*.5)}t.x=u.x,t.y=u.y,t.z=u.z}return}if(this.hold===this.me&&t.mode==="foot"){this.slave(t,this.p,e);return}(t.mode==="busy"||t.act==="eat"||t.act==="drink")&&(t.at+=e);let a=t.mode==="sit"||t.mode==="bed"?0:n.sp,o=n.x+jn(n.h)*a*s,l=n.z+Fn(n.h)*a*s,c=pt(o-t.x,l-t.z)>8,h=c?1:r;t.x+=(o-t.x)*h,t.y+=(n.y-t.y)*(c?1:1-Math.exp(-e*15)),t.z+=(l-t.z)*h,t.h=oe(t.h+oe(n.h-t.h)*r),t.sp+=(n.sp-t.sp)*r,this.lift.dir&&this.inLift({...t,y:this.lift.y})&&Math.abs(t.y-this.lift.y)<4&&(t.y=this.lift.y)}online(t){if(t===!this.solo)return;let e=this.q;if(this.solo=!t,this.host=this.me==="h"||this.solo,this.hold=null,this.pose=null,this.p.mode==="pose"&&(this.p.mode="foot"),t)this.out(e),e.mode="foot",e.n=null,e.act=null,this.net.send("hi",[this.S,this.me]),this.ui.toast(ye[e.k]+(e.k==="h"?" دخل المدينة":" دخلت المدينة"));else{this.out(e),e.mode="foot",e.act=null,e.seat=null,e.item=null,e.cb=null,Math.abs(e.y-this.W.floor(e.x,e.z,e.y,1))>2&&this.tp(e,this.p.x+1,null,this.p.z),this.host=!0;for(let n of this.town.cars)n.cur=null;this.me==="l"&&(this.town.cars.forEach(n=>this.town.place(n,[this.P.h,this.P.l])),this.town.peds.forEach(n=>this.town.placeP(n,[this.P.h,this.P.l]))),this.ui.toast(ye[e.k]+(e.k==="h"?" طلع. الكمبيوتر بيلعب مكانه":" طلعت. الكمبيوتر بيلعب مكانها"))}}setS(t){let e=t.w;delete t.w;let n=this.S.need,s=this.S.cars.length;this.S={...t,need:n},this.wanted=e||null,this.owned()}msg(t,e){switch(t){case"p":this.got(e);break;case"t":if(!this.isAuth()){this.town.apply(e[0],this.now()),e[1]?(this.thief||this.spawnThief(),Object.assign(this.thief,{x:e[1][0],y:e[1][1],z:e[1][2],h:e[1][3],v:e[1][4]})):this.thief=null;for(let n of e[2]||[])n[0]==="horn"&&this.snd("horn",.35,{x:n[1],y:4,z:n[2]})}break;case"o":this.host&&this.apply(e[0],e[1]);break;case"s":this.host||this.setS(e);break;case"hi":if(this.me==="h"){if(e[0].v>this.S.v){let n=this.S.need;this.S={...e[0],need:{h:n.h,l:e[0].need.l}},this.owned()}if(this.syncS(),this.S.job&&this.S.job.k==="food"&&this.getV("j0")){let n=this.getV("j0");this.net.send("jc",[[n.x,n.y,n.z,n.h],1])}for(let n of this.veh)!n.drv&&n.own!=="show"&&this.net.send("v",this.pv(n));this.lift.y>40&&this.net.send("lift",[1,0])}else e[0].v<this.S.v;break;case"v":this.gv(e,0);break;case"toast":this.ui.toast(this.g(e));break;case"done":this.done(e);break;case"treat":(this.p.mode==="foot"||this.p.mode==="sit")&&(this.ui.toast(ye[this.q.k]+(this.q.k==="h"?" عزمك على ":" عزمتك على ")+fn[e].n),this.eat(e));break;case"horn":{let n=this.getV(e);n&&this.snd("horn",.6,n);break}case"lift":this.setLift(e[0],e[1]);break;case"ask":this.ui.asked(e);break;case"no":this.ui.toast("مش هلأ، قال بعدين");break;case"pose":this.startPose(...e);break;case"hold":this.hold=e;break;case"w":this.wanted=e;break;case"jail":this.jail(this.p,e);break;case"free":this.p.mode==="cell"&&(this.free(this.p),this.ui.toast(ye[this.q.k]+" دفع الكفالة"));break;case"slept":this.fade(()=>this.wake(),"صباح الخير");break;case"gift":this.ui.toast(ye[this.q.k]+" جابلك ورد"),this.p.item="bouquet";break;case"jc":e[1]?this.getV("j0")||this.veh.push(Un("j0","hatch","#f0a010",...e[0],{I:this.models.info.hatch,own:"us"})):this.dropJobCar();break}}tick(t){if(!this.solo&&this.net&&(this.ntT=(this.ntT||0)+t,this.ntT>(this.net.direct()?.05:.085)&&(this.ntT=0,this.net.send("p",this.snap(),1)),this.nwT=(this.nwT||0)+t,this.isAuth()&&this.nwT>(this.net.direct()?.11:.2))){this.nwT=0;let e=this.thief;this.net.send("t",[this.town.pack(),e?[e.x,e.y,e.z,e.h,e.v].map(n=>Math.round(n*100)/100):0],1)}this.saveT+=t,this.saveT>12&&(this.dirty||this.saveT>60)&&(this.saveT=0,this.dirty=0,this.store())}store(){let t=this.S;this.isAuth()&&(t.cars.forEach(e=>{let n=this.getV("o"+e.id);n&&!(n.y<1)&&Object.assign(e,{x:+n.x.toFixed(1),y:+n.y.toFixed(2),z:+n.z.toFixed(1),h:+n.h.toFixed(2)})}),t.need={h:[this.P.h.f,this.P.h.w,this.P.h.e].map(Math.round),l:[this.P.l.f,this.P.l.w,this.P.l.e].map(Math.round)},t.v++),this.save(this.S,this.isAuth())}taxi(t,e){if(this.S.money<15)return this.toast("المصاري ما بتكفي");if(this.wanted&&this.wanted.who===this.me)return this.toast("ولا تاكسي بيوقف لمطلوب");if(!"foot sit".includes(this.p.mode))return this.toast("انزل[/ي] أول");this.op("money",-15),this.fade(()=>{for(let s of"hl"){let r=this.P[s];if(s!==this.me&&!(this.solo&&tr(this.p,r)<60))continue;let a={x:t+(s==="l"?1.1:0),z:e},o=this.W.floor(a.x,a.z,this.W.ground(a.x,a.z)+.6,.8,this.dyn);this.W.push(a,.35,o,1.7,.5),this.tp(r,a.x,o,a.z,0)}this.solo||this.net.send("ride",[t,e])},"تاكسي")}};var b1=async(i,t,e)=>new Uint8Array(await new Response(new Blob([new Uint8Array(i,t,e)]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());function Wr(i,t,e){let n=t*e,s=new Int16Array(n);for(let r=0;r<e;r++){let a=0;for(let o=0;o<t;o++){let l=r*t+o;a=a+(i[l]|i[n+l]<<8)&65535,s[o*e+r]=a}}return s}function Bc(i,t,e){let n=new Uint8Array(t*e);for(let s=0;s<e;s++){let r=0;for(let a=0;a<t;a++)r=r+i[s*t+a]&255,n[a*e+s]=r}return n}function mm(i){let t=ze*ze,e=new Float32Array(t),n=0;for(let s=0;s<ze;s++){let r=0;for(let a=0;a<ze;a++){let o=s*ze+a,l=i[o]|i[t+o]<<8;a?r=r+l&65535:(n=n+l&65535,r=n),e[o]=r/100-32}}return e}var w1={palm:420,tree:330,cyp:420,boug:200,lamp:230,signal:200,plant:75,ac:95,dish:120,tank:220,solar:200,bench:90,chair:75,table:85,umbrella:200,lounger:110,planter:110,bin:80,hydrant:80,cone:80},kc=class{async load(t,e=()=>{},n=0){this.level=n;let s=async(D,H)=>{let z=await fetch(t+D);if(!z.ok)throw new Error(D);let k=await z[H]();return e(),k},[r,a,o,l,c,h]=await Promise.all([s("world.json","json"),s("world.bin","arrayBuffer"),Jp(t+"tex.webp",28).then(D=>(e(),D)),wc(t+"leaf.webp").then(D=>(e(),D)),wc(t+"signs.webp"),wc(t+"glight.webp")]);this.W=r;let u=async D=>b1(a,r.dir[D][0],r.dir[D][1]),[f,d,m,x,p,g,_,M,y,E,T,v]=await Promise.all("gtpncuiPNCUI".split("").map(u));e(),this.g=mm(f),this.top=mm(d);let S=new Uint16Array(ze*ze*2),P=Ca.toHalfFloat;for(let D=0;D<ze*ze;D++)S[D*2]=P(this.g[D]),S[D*2+1]=P(this.top[D]);let R=new $i(S,ze,ze,Ii,Mn);R.minFilter=R.magFilter=Le,R.needsUpdate=!0,Et.uHM.value=R,h.generateMipmaps=!1,h.minFilter=Le,Et.uGL.value=h,Et.uTex.value=o,zu.value=c,this.leaf=l;let L=r.nv;this.build(Wr(m,L,4),new Int8Array(Bc(x,L,4).buffer),Bc(p,L,4),Wr(g,L,2),new Uint16Array(Wr(_,r.ni,1).buffer));let U=Object.values(r.imesh).reduce((D,H)=>D+H[0],0),I=Object.values(r.imesh).reduce((D,H)=>D+H[1],0);return this.insts(Wr(M,U,4),new Int8Array(Bc(y,U,4).buffer),Bc(E,U,4),Wr(T,U,2),new Uint16Array(Wr(v,I,1).buffer)),this.colliders(),this}geo(t,e,n,s,r,a,o,l,c){let h=new Fe;h.setAttribute("pos4",new Ce(t.slice(a*4,(a+o)*4),4)),h.setAttribute("na",new Ce(e.slice(a*4,(a+o)*4),4)),h.setAttribute("col",new Ce(n.slice(a*4,(a+o)*4),4)),h.setAttribute("auv",new Ce(s.slice(a*2,(a+o)*2),2)),h.setIndex(new Ce(r.slice(l,l+c),1));for(let u in h.attributes)h.attributes[u].onUpload(function(){this.array=null});return h}build(t,e,n,s,r){this.group=new Ji,this.ch=[];let a=0,o=0,l={};for(let[c,h,u,f,d,m]of this.W.chunks){let x=c%8*128-448,p=(c>>3)*128-448,g=this.geo(t,e,n,s,r,a,u,o,f);a+=u,o+=f,g.boundingSphere=new hi(Ot(0,(d+m)/2,0),Math.hypot(92,(m-d)/2)+6);let _=c+(h?"m":"t"),M=new be(g,l[_]||(l[_]=Ou(Ot(x,0,p),!h)));M.position.set(x,0,p),M.updateMatrixWorld(),M.matrixAutoUpdate=!1,M.renderOrder=h?1:3,M.userData={x,z:p,grp:h},this.group.add(M),this.ch.push(M)}}insts(t,e,n,s,r){this.inst=[];let a={},o=0,l=0;for(let m in this.W.imesh){let[x,p]=this.W.imesh[m];a[m]=this.geo(t,e,n,s,r,o,x,l,p),o+=x,l+=p}let c=Ou(Ot()),h=kp(this.leaf),u=new Kt,f=new Ze,d=Ot(0,1,0);this.leafM=h;for(let m in this.W.inst){let x=this.W.inst[m],p=m in{palm:1,tree:1,cyp:1,boug:1},g=new Float32Array(x.length*16);x.forEach((_,M)=>{u.compose(Ot(_[0],_[1],_[2]),f.setFromAxisAngle(d,_[3]),Ot(_[4],_[4],_[4])),u.toArray(g,M*16)});for(let _ of p?[m+"_t","~"+m]:[m]){let M=new ui(a[_],_[0]==="~"?h:c,x.length);M.frustumCulled=!1,M.count=0,M.renderOrder=_[0]==="~"?2:1,M.instanceMatrix.setUsage(di),this.group.add(M),this.inst.push({o:M,a:g,L:x,r:w1[m]||120,k:m,nm:_})}}this.ti=0}cull(t,e,n=1){let s=e||900;for(let r of this.ch){let a=Math.hypot(Math.max(0,Math.abs(r.userData.x-t.x)-64),Math.max(0,Math.abs(r.userData.z-t.z)-64));r.visible=a<(r.userData.grp===2?110*n+Math.max(0,t.y-20)*.5:s)}if(!this.ncu||Math.hypot(t.x-this.ncu.x,t.z-this.ncu.z)>14){this.ncu={x:t.x,z:t.z};for(let r of this.inst){let a=(r.r*n+14)**2,o=r.o.instanceMatrix.array,l=0;for(let c=0;c<r.L.length;c++){let h=r.L[c],u=h[0]-t.x,f=h[2]-t.z;u*u+f*f<a&&(o.set(r.a.subarray(c*16,c*16+16),l*16),l++)}r.o.count=l,r.o.visible=l>0,r.o.instanceMatrix.needsUpdate=!0}}}colliders(){this.cells=new Map,this.boxes=this.W.col.map(t=>{let[e,n,s,r,a,o,l,c]=t;return{x:e,z:n,hx:s,hz:r,s:Math.sin(a),c:Math.cos(a),y0:o,y1:l,t:c,i:0}}),this.stamp=0;for(let t of this.boxes)this.add(t);this.glassP=this.W.glass}add(t){let e=Math.abs(t.hx*t.c)+Math.abs(t.hz*t.s)+.6,n=Math.abs(t.hx*t.s)+Math.abs(t.hz*t.c)+.6;for(let s=Math.floor((t.x-e)/8);s<=Math.floor((t.x+e)/8);s++)for(let r=Math.floor((t.z-n)/8);r<=Math.floor((t.z+n)/8);r++){let a=s*4096+r,o=this.cells.get(a);o||this.cells.set(a,o=[]),o.push(t)}}near(t,e){return this.cells.get(Math.floor(t/8)*4096+Math.floor(e/8))||[]}ground(t,e){let n=st(t+511.5,0,ze-1.001),s=st(e+511.5,0,ze-1.001),r=n|0,a=s|0,o=n-r,l=s-a,c=a*ze+r,h=this.g;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+ze]*(1-o)+h[c+ze+1]*o)*l}floor(t,e,n,s=.5,r){let a=this.ground(t,e);a>n+1.6&&(a=a);let o=this.near(t,e);for(let l of o){let c=t-l.x,h=e-l.z,u=c*l.c-h*l.s,f=c*l.s+h*l.c;if(Math.abs(u)>l.hx||Math.abs(f)>l.hz)continue;let d=l.t?l.y0+(l.y1-l.y0)*(f/l.hz*.5+.5):l.y1;d<=n+s+(l.t?.35:0)&&d>a&&(a=d)}if(r)for(let l of r){let c=t-l.x,h=e-l.z,u=c*l.c-h*l.s,f=c*l.s+h*l.c;Math.abs(u)<=l.hx&&Math.abs(f)<=l.hz&&l.y1<=n+s&&l.y1>a&&(a=l.y1)}return a}push(t,e,n,s,r=.5,a){let o=!1,l=c=>{if(c.y1<=n+r||c.y0>=n+s||c.t)return;let h=t.x-c.x,u=t.z-c.z,f=h*c.c-u*c.s,d=h*c.s+u*c.c,m=st(f,-c.hx,c.hx),x=st(d,-c.hz,c.hz),p=f-m,g=d-x,_=Math.hypot(p,g);if(_>=e)return;if(_>1e-5)p*=(e-_)/_,g*=(e-_)/_;else{let y=c.hx+e-Math.abs(f),E=c.hz+e-Math.abs(d);y<E?(p=y*Math.sign(f||1),g=0):(g=E*Math.sign(d||1),p=0)}t.x+=p*c.c+g*c.s,t.z+=-p*c.s+g*c.c,o=!0;let M=Math.hypot(p,g)||1;t.nx=(p*c.c+g*c.s)/M,t.nz=(-p*c.s+g*c.c)/M,t.hit=c};for(let c=0;c<2;c++){for(let h of this.near(t.x,t.z))l(h);if(a)for(let h of a)l(h)}return o}ray(t,e,n,s,r,a,o=.2){let l=Math.hypot(s-t,r-e,a-n),c=Math.max(2,Math.ceil(l/.3));for(let h=1;h<=c;h++){let u=h/c,f=t+(s-t)*u,d=e+(r-e)*u,m=n+(a-n)*u;if(this.ground(f,m)>d-o)return(h-1)/c;for(let x of this.near(f,m)){if(d<x.y0-o||d>(x.t?x.y1-9:x.y1)+o||x.y1-x.y0<1.2&&x.hx*x.hz<2||x.hx<.3&&x.hz<.3)continue;let p=f-x.x,g=m-x.z;if(Math.abs(p*x.c-g*x.s)<x.hx+o&&Math.abs(p*x.s+g*x.c)<x.hz+o)return(h-1)/c}}return 1}roof(t,e,n,s=6){for(let r of this.near(t,n)){if(r.t||r.y0<e+1.2||r.y0>e+s)continue;let a=t-r.x,o=n-r.z;if(Math.abs(a*r.c-o*r.s)<r.hx&&Math.abs(a*r.s+o*r.c)<r.hz)return!0}return!1}probe(t,e,n){if(!this.pi){let a=Et.uGL.value.image,o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(a,0,0,512,512),this.pi=l.getImageData(0,0,512,512).data}let s=(st((t+512)/2|0,0,511)+st((e+512)/2|0,0,511)*512)*4,r=this.pi;return n[0]=.35+.65*r[s]/255,n[1]=r[s+1]/255*1.6,n[2]=r[s+2]/255*1.6,n}};var Hc=class{constructor(){ho(this,"fo",{x:0,y:0,z:0})}async load(t,e,n){let[s,r]=await Promise.all([fetch(t+"cars.json").then(a=>a.json()),fetch(t+"cars.bin").then(a=>a.arrayBuffer())]);return this.J=s,this.b=r,this.scene=e,this.dyn=n,this.mat=Gp(),this.gm=Wp(),this.dm=qp(),this.B={},this.info=s.info,this}geo(t){let e=this.J.mesh[t],n=this.b;if(!e)throw new Error("mesh "+t);let s=new Cn(new Int16Array(n,e.o,e.nv*8),8),r=new Cn(new Uint8Array(n,e.o,e.nv*16),16),a=new Cn(new Int8Array(n,e.o,e.nv*16),16),o=new Xs,l=Hs;return o.setAttribute("position",new l(s,3,0)),o.setAttribute("mt",new l(r,1,6)),o.setAttribute("nn",new l(a,3,8)),o.setAttribute("cc",new l(r,4,12)),o.setIndex(new Ce(new Uint16Array(n,e.io,e.ni),1)),o}batch(t){let e=this.B[t];if(e)return e;let n=t[0]==="w"?200:60,s=this.geo(t),r=t.endsWith("_g")||t==="p_liftg",a=new ui(s,r?this.gm:this.mat,n);a.frustumCulled=!1,a.renderOrder=r?8:1,a.count=0;let o=(l,c)=>{let h=new Xn(new Float32Array(n*c),c);return h.setUsage(di),s.setAttribute(l,h),h};if(a.instanceMatrix.setUsage(di),e=this.B[t]={o:a,C:o("iC",3),F:o("iF",4),L:o("iL",3),max:n,n:0,s:null},this.scene.add(a),!r){let l=e.s=new ui(s,this.dm,n);l.instanceMatrix.setUsage(di),l.frustumCulled=!1,e.sn=0,this.dyn.add(l)}return e}begin(){for(let t in this.B)this.B[t].n=0,this.B[t].sn=0}put(t,e,n,s,r){let a=this.batch(t),o=a.n;if(!(o>=a.max)&&(a.n++,e.toArray(a.o.instanceMatrix.array,o*16),a.C.array.set(n||T1,o*3),a.F.array.set(s||E1,o*4),a.L.array.set(r||A1,o*3),a.s)){let l=e.elements,c=this.fo,h=l[12]-c.x,u=l[14]-c.z;h*h+u*u<500&&Math.abs(l[13]-c.y)<30&&e.toArray(a.s.instanceMatrix.array,a.sn++*16)}}end(){for(let t in this.B){let e=this.B[t];e.o.count=e.n,e.o.visible=e.n>0,e.s&&(e.s.count=e.sn,e.s.visible=e.sn>0,e.sn&&(e.s.instanceMatrix.needsUpdate=!0)),e.n&&(e.o.instanceMatrix.needsUpdate=e.C.needsUpdate=e.F.needsUpdate=e.L.needsUpdate=!0)}}},T1=[1,1,1],E1=[0,0,0,0],A1=[1,0,0];var He=Math.sin,Kn=Math.cos,Wc=()=>new Kt,me=Wc(),ve=Wc(),Vc=Wc(),R1=Wc().makeRotationY(Math.PI),Qn=[0,0,0,0],zn=[1,1,1],Ka=new Ze,ET=new qn,C1=Ot(),P1=Ot(),gm={sofa:[-.08,.55],bench:[-.02,.575],seat:[0,.575],sunbed:[0,.42],toilet:[0,.5]},Gc=class{constructor(t,e){this.level=e;let n=this.r=new _c({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=Bs,n.autoClear=!1,n.setClearColor(660512),n.debug.checkShaderErrors=!!window.__test,this.scene=new us,this.cam=new xn(58,2,.12,3200),this.pr=this.want=Math.min(window.devicePixelRatio||1,[1.1,1.5,2][e]||1.1),this.cp=Ot(0,10,0),this.look=Ot(),this.yaw=0,this.pit=.16,this.dist=3.4,this.mx=Ot(),this.cut=1,this.t=0,this.np={},this.fov=58,this.shk=0}async load(t,e){this.W=await new kc().load(t,e,this.level),this.scene.add(this.W.group),this.ss=new Sc(this.r,Et.uHM.value,this.r.extensions.has("EXT_color_buffer_float")||this.r.extensions.has("EXT_color_buffer_half_float")),this.ds=new bc(this.r,[768,1024,2048][this.level]||768,13),Xp(this.scene),this.sea=Yp(this.scene);let n=this.W.W.pool;this.sea.userData.pool(new Ai(n[2]-n[0],n[3]-n[1],24,24),(n[0]+n[2])/2,4.02,(n[1]+n[3])/2),this.sea.userData.pool(new Er(4.35,32),50,4.52,166),this.models=await new Hc().load(t,this.scene,this.ds.scene),e(),await tm(t),e(),this.crowd=new Cc(this.scene,this.ds.scene,48),this.crowd.hi=[4.5,8,12][this.level],this.crowd.mid=[22,32,45][this.level],this.extra()}setLevel(t){this.level=t,this.want=Math.min(window.devicePixelRatio||1,[1.1,1.5,2][t]),this.pr=Math.min(this.pr,this.want),this.crowd.hi=[4.5,8,12][t],this.crowd.mid=[22,32,45][t]}arrows(t){let e=this.arr;if(!e){let l=new Rr([[0,.95],[.5,.1],[.5,-.55],[0,.3],[-.5,-.55],[-.5,.1]].map(u=>new yt(u[0],u[1]))),c=new Ea(l);c.rotateX(Math.PI/2);let h=this.arr=new ui(c,new de({transparent:!0,depthWrite:!1,side:Pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"attribute float al;varying float v;void main(){v=al;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;varying float v;void main(){gl_FragColor=vec4(1.,.56,.04,v);}"}),16);h.frustumCulled=!1,h.renderOrder=6,c.setAttribute("al",this.arA=new Xn(new Float32Array(16),1)),this.scene.add(h);return}let n=t.path,s=t.p,r=s.mode==="car",a=0,o=r&&t.getV(s.veh);if(n&&n.length>1&&!t.pose&&(s.mode==="foot"||o&&o.I.wb&&o.t!=="plane")){let l=r?5:2.1,c=r?5:1.5,h=r?2.3:.95,u=r?75:26,f=0;for(let p=1;p<n.length;p++)f+=pt(n[p][0]-n[p-1][0],n[p][1]-n[p-1][1]);let d=c-l+((f-c+this.t*(r?5:1.2))%l+l)%l,m=0,x=s.y;for(let p=0;p<n.length-1&&a<16;p++){let g=n[p],_=n[p+1],M=_[0]-g[0],y=_[1]-g[1],E=pt(M,y);for(;d<=m+E&&a<16;){let T=E?(d-m)/E:0,v=g[0]+M*T,S=g[1]+y*T;if(d>u){p=1e9;break}if(d>c*.6){x=this.W.floor(v,S,x+.25,.7),$n(v,x+.07,S,Math.atan2(M,y),0,0,me);let P=this.W.floor(v+M/E*.5,S+y/E*.5,x+.3,.7);Math.abs(P-x)>.1&&$n(v,x+.1,S,Math.atan2(M,y),Math.atan2(P-x,.5),0,me),me.scale(C1.set(h,h,h)),e.setMatrixAt(a,me),this.arA.array[a]=.95*st((u-d)/(u*.4),0,1)*st((d-c*.6)/l,0,1),a++}d+=l}m+=E}}e.count=a,e.visible=a>0,e.instanceMatrix.needsUpdate=!0,this.arA.needsUpdate=!0}toScreen(t,e,n){let s=P1.set(t,e,n).project(this.cam),r=this.fw,a=this.cam.position,o=(t-a.x)*r.x+(e-a.y)*r.y+(n-a.z)*r.z<0;return[o?-s.x:s.x,o?-s.y:s.y,o]}size(t,e){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e}extra(){let t=this.scene,e=(p,g,_,M={})=>{let y=new be(p,new de({uniforms:{...Et,...M.u||{}},vertexShader:Ue+g,fragmentShader:Ue+_,transparent:!0,depthWrite:!1,side:Pe,...M.m||{}}));return y.frustumCulled=!1,y.renderOrder=M.r||7,t.add(y),y},n=[],s=[],r=[];for(let[p,g,_,M,y,E]of this.W.W.glass){let T=n.length/3,v=_-p,S=M-g,P=pt(v,S)||1;n.push(p,y,g,_,y,M,_,E,M,p,E,g);for(let R=0;R<4;R++)s.push(-S/P,0,v/P);r.push(T,T+1,T+2,T,T+2,T+3)}let a=new Fe;a.setAttribute("position",new he(n,3)),a.setAttribute("normal",new he(s,3)),a.setIndex(r),e(a,"varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vP,vN;void main(){vec3 V=normalize(uCam-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 r=reflect(-V,N);float f=.05+.7*pow(1.-max(dot(N,V),0.),4.);vec3 c=env(r,vP)*f+uSun*pow(max(dot(r,uSunD),0.),300.)*2.;float a=clamp(f+.05,0.,.9);gl_FragColor=vec4(tone(c/a),a);}");let o=this.sig=this.W.W.sig,l=new ui(new Er(.115,12),new de({uniforms:{...Et},vertexShader:Ue+"attribute vec3 iC;varying vec3 c;varying vec3 vP;void main(){c=iC;vec4 q=instanceMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ue+"varying vec3 c;varying vec3 vP;void main(){gl_FragColor=vec4(tone(fog(c,vP)),1.);}",side:Pe}),300);l.frustumCulled=!1;let c=this.sgC=new Xn(new Float32Array(900),3);l.geometry.setAttribute("iC",c),t.add(l),this.sgM=l,this.beam=e(new xa(1,1,1,28,1,!0),"varying vec2 q;varying vec3 vP;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uC;varying vec2 q;varying vec3 vP;void main(){float d=length(uCam-vP);float a=pow(1.-q.y,1.6)*(.55+.2*sin(uTime*2.5))*smoothstep(1.2,4.,d);a+=smoothstep(.05,.0,abs(fract(q.y*3.-uTime*.35)-.5))*.25*(1.-q.y);gl_FragColor=vec4(uC*a,a);}",{u:{uC:{value:Ot(1,.72,.2)}},m:{blending:Ia}}),this.beam.visible=!1;let h=this.NP=420,u=new Fe;for(let[p,g]of[["position",3],["cl",4],["sz",2]]){let _=new Ce(new Float32Array(h*g),g);_.setUsage(di),u.setAttribute(p,_)}let f=new de({uniforms:{...Et,uPx:{value:400}},transparent:!0,depthWrite:!1,vertexShader:Ue+"attribute vec4 cl;attribute vec2 sz;uniform float uPx;varying vec4 c;varying float k;void main(){c=cl;k=sz.y;vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(sz.x*uPx/max(.1,-q.z),1.,220.);}",fragmentShader:"precision highp float;varying vec4 c;varying float k;void main(){vec2 p=gl_PointCoord*2.-1.;float a;if(k>1.5){p.y=-p.y;p.y-=.12;p*=1.25;float q=p.x*p.x+p.y*p.y-.62;a=smoothstep(.06,-.06,q*q*q-p.x*p.x*p.y*p.y*p.y*1.35);}else if(k>.5){float d=length(p);a=smoothstep(1.,.75,d)*(.25+.75*smoothstep(.5,.95,d));}else a=smoothstep(1.,.15,length(p));if(a*c.a<.01)discard;gl_FragColor=vec4(c.rgb,a*c.a);}"});this.pts=new da(u,f),this.pts.frustumCulled=!1,this.pts.renderOrder=9,t.add(this.pts);let d=this.BX=30,m=this.BZ=26,x=new Ai(1,1,d,m);this.blk=new be(x,new de({uniforms:{...Et},side:Pe,vertexShader:Ue+"varying vec3 vP,vN;varying vec2 q;void main(){vP=position;vN=normal;q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ue+"varying vec3 vP,vN;varying vec2 q;void main(){vec3 N=normalize(vN);if(N.y<0.)N=-N;vec2 g=abs(fract(q*vec2(9.,8.))-.5);float st=smoothstep(.47,.5,max(g.x,g.y));vec3 a=mix(vec3(.62,.20,.24),vec3(.78,.62,.50),step(.88,q.y));a*=1.-.35*st;vec3 l=light(N,vP,.75,0.,0.,.55)*(.55+.45*N.y);gl_FragColor=vec4(tone(a*l+a*.12*pow(1.-max(dot(N,normalize(uCam-vP)),0.),3.)),1.);}"})),this.blk.frustumCulled=!1,this.blk.visible=!1,t.add(this.blk),this.blk.userData.w=0}actor(t,e,n){let s=t.A[e],r=s.p;if(s.tag!==r.tag){if(Ic(r.tag))s.an?s.an.set(r.tag):s.an=new qa(r.tag),s.tag=r.tag;else if(ts(r.tag).catch(()=>{}),!s.an)return null}let a=s.an,o={x:r.x,y:r.y,z:r.z,h:r.h,sp:r.sp,idle:e==="l"?"stand2":"stand"},l=r.k==="h"?t.P.l:t.P.h;s.crl=null;let c=r.act;switch(r.mode){case"foot":if(r.fly)r.jt+=n,o.act=r.jt<.62?"jump":"air",r.jt<.62&&(o.at=.22+r.jt),o.sp=0;else if(r.sp<.4){let m=pt(l.x-r.x,l.z-r.z);if(m<5){let x=oe(Math.atan2(l.x-r.x,l.z-r.z)-r.h);Math.abs(x)<1.7&&(o.lookY=x*.8),o.lookP=st((r.y-l.y+(e==="h"?.08:-.08))/Math.max(1,m),-.3,.3)}}else o.lookY=st(r.tl||0,-.6,.6);r.up&&(o.up=r.up,o.upm="r");break;case"swim":o.act=r.dip>.5?"breast":r.sp>.35?"crawl":"tread",o.rate=r.dip>.5?1:.75+r.sp*.25,o.hip=[r.x,r.y-(o.act==="tread"?.56:o.act==="crawl"?.07:.15),r.z],o.sp=0,r.dip>.5&&(o.q=tn.qm([],[0,He(r.h/2),0,Kn(r.h/2)],tn.qax([1,0,0],st((r.pd0!==void 0?(r.dip-r.pd0)/Math.max(n,.005):0)*.3,-.5,.5)))),r.pd0=r.dip;break;case"dive":o.act="dive",o.hip=[r.x,r.y+.9,r.z],o.sp=0;break;case"chute":o.act="chute",o.sp=0;break;case"car":{let m=t.getV(r.veh);if(!m)break;let x=m.I.seats[r.si]||m.I.seats[0];$n(m.x,m.y,m.z,m.h,m.p,m.r,me);let p=Ot(x[0],x[1],x[2]).applyMatrix4(me);if(o.hip=[p.x,p.y,p.z],Ka.setFromRotationMatrix(me),o.q=[Ka.x,Ka.y,Ka.z,Ka.w],o.act="car",o.sp=0,o.h=m.h,r.si===0)o.lookY=m.st*1.1;else{let g=(t.now()+r.si*3)%11;o.lookY=g<3.4?x[0]>0?-.8:.8:0}break}case"sit":{let m=r.seat||r,x=gm[m.t]||gm.seat,p=ne(r.h),g=0;m.t==="bench"&&(g=l.mode==="sit"&&l.seat&&pt(l.seat.x-m.x,l.seat.z-m.z)<.1?e==="l"?.24:-.24:0);let _=$e(r.h);if(o.hip=[m.x+p[0]*x[0]+_[0]*g,m.y+x[1],m.z+p[2]*x[0]+_[2]*g],o.act=m.t==="sunbed"?"lieback":r.act||"chair",o.sp=0,m.t==="sunbed")o.hip=[m.x+p[0]*.1,m.y+.48,m.z+p[2]*.1];else if(l.mode==="sit"&&m.t==="seat"){let M=oe(Math.atan2(l.x-r.x,l.z-r.z)-r.h);o.lookY=st(M,-1,1)*.8}r.up&&(o.up=r.up,o.upm="r"),(r.act==="eat"||r.act==="drink")&&(o.act="chair",o.up=r.act,o.upm="r",o.upT=r.at);break}case"bed":o.act="lieside",o.y=8.05,o.sp=0;break;case"wheel":{let m=t.cabP(r.cab);o.hip=[m[0]+(e==="l"?.34:-.34),m[1]-1.42,m[2]-.55],o.h=0,o.act="chair",o.sp=0;let x=t.now()%13;o.lookY=x<5?(e==="l"?-1:1)*.9:0;break}case"busy":o.act=r.act,o.at=r.at,o.sp=0;break;case"cell":o.act="sleepsit",o.sp=0,o.hip=void 0;break;case"pose":{let m=t.pose;if(!m)break;let x=st(t.now()-m.t0,0,m.D.dur),p=m.D.st(m.o,x)[e==="h"?0:1];Object.assign(o,{sp:0},p),r.x=p.x,r.z=p.z,r.y=p.y,r.h=p.h;break}}o.act&&!Ui[o.act]&&(o.act=null),a.update(o,n);for(let m of[0,1])a.curl(m,r.mode==="swim"?.12:.34,.22,.15);s.st=o,s.bl-=n,s.bl<-.14&&(s.bl=1.6+Math.random()*3.6);let h=s.bl<0?He(-s.bl/.14*Math.PI):0,u=pt(l.x-r.x,l.z-r.z)<3,f=r.mode==="pose"&&t.pose?t.pose.D.mo(st(t.now()-t.pose.t0,0,t.pose.D.dur))[e==="h"?0:1]:r.mode==="bed"?[1,.3,0,0]:[.13,u?.45:.18,0,r.mode==="dive"?.5:0],d=1-Math.exp(-n*9);for(let m=0;m<4;m++)s.mo[m]+=(f[m]-s.mo[m])*d;return s.mc=[Math.max(s.mo[0],h),s.mo[1],s.mo[2],s.mo[3]],(r.act==="eat"||r.act==="drink")&&(s.mc[3]=Math.max(0,He(r.at*9))*.25),this.W.probe(a.J[0],a.J[2],s.pr),s.pr[3]=r.wet,(r.mode==="wheel"||r.y>20)&&(s.pr[0]=1,s.pr[2]=0,s.pr[1]=r.y>80&&r.y<88?.5:0),s}steer(t,e,n){let s=n.I.sw;if(!s)return;let r=e.an,a=n.t==="plane"?.8:n.st*2.2,o=[0,1].map(u=>{let f=(u?-1:1)*1.15+a,d=He(f)*.165,m=Kn(f)*.165;return Ot(s[0]+d,s[1]+m*.9,s[2]-.05-m*.3).applyMatrix4(me)}),l=[0,0,1],c=Ot(0,1,0).transformDirection(me),h=Ot(0,0,1).transformDirection(me);for(let u of[0,1]){r.hand(u,[o[u].x-h.x*.06-c.x*.02,o[u].y-h.y*.06-.02,o[u].z-h.z*.06-c.z*.02],1,[0,-1,0]);let f=Ot(u?1:-1,.35,.5).transformDirection(me);r.aim(u,[f.x,f.y,f.z],[h.x,h.y,h.z],1),r.curl(u,.95,.6,.5)}}item(t,e,n){e.an.curl(1,n==="phone"?.55:.7,.55,.6),e.an.finish(),e.fin=1;let s=e.an.grip(1,ve);if(n==="pizza"||n==="kunafa"||n==="sandwich"||n==="ringbox"){let r=e.an.palm(1);s.makeRotationY(e.p.h).setPosition(r.c[0]+r.p[0]*.03,r.c[1]+Math.max(.02,r.p[1]*.03),r.c[2]+r.p[2]*.03)}this.models.put("p_"+n,s,zn,Qn,e.pr)}people(t,e){let n=this.actor(t,"h",e),s=this.actor(t,"l",e);if(!n||!s)return;n.fin=s.fin=0;let r=t.P.h,a=t.P.l,o=n.an,l=s.an,c=t.now();if(t.pose){let h=st(c-t.pose.t0,0,t.pose.D.dur);if(t.pose.D.post(o,l,h,t.pose.o),t.pose.n==="propose"&&h>1.2&&h<7){let u=o.palm(1);ve.makeRotationY(t.pose.o.h+Math.PI).setPosition(u.c[0]+u.p[0]*.02,u.c[1]+.02,u.c[2]+u.p[2]*.02),this.models.put("p_ringbox",ve,zn,Qn,n.pr)}if(t.pose.n==="selfie"){o.finish(),n.fin=1;let u=o.palm(1);ve.makeRotationY(t.pose.o.h+Math.PI).setPosition(u.c[0]+u.p[0]*.03,u.c[1]+.03,u.c[2]+u.p[2]*.03),this.models.put("p_phone",ve,zn,Qn,n.pr)}}else{for(let[f,d]of[[n,r],[s,a]])if(d.mode==="car"&&d.si===0){let m=t.getV(d.veh);m&&($n(m.x,m.y,m.z,m.h,m.p,m.r,me),this.steer(t,f,m))}let h=t.hold&&r.mode==="foot"&&a.mode==="foot"&&pt(r.x-a.x,r.z-a.z)<1.1;this.hw=(this.hw||0)+((h?1:0)-(this.hw||0))*(1-Math.exp(-e*6)),this.hw>.02&&pt(r.x-a.x,r.z-a.z)<1.4&&(o.sw=He(o.ph*6.283)*.05*st(r.sp,0,1.5),rm(o,l,r.h,this.hw));let u=r.mode==="sit"&&a.mode==="sit"&&r.seat&&a.seat&&r.seat.t===a.seat.t&&"sofa bench".includes(r.seat.t)&&pt(n.st.hip[0]-s.st.hip[0],n.st.hip[2]-s.st.hip[2])<1.1&&!r.up&&!a.up&&!/eat|drink/.test((r.act||"")+a.act);if(this.sw=(this.sw||0)+((u||r.mode==="wheel"&&a.mode==="wheel"?1:0)-(this.sw||0))*(1-Math.exp(-e*3)),this.sw>.02&&o.J&&pt(o.J[0]-l.J[0],o.J[2]-l.J[2])<1.2){let f=$e(n.st.h),d=(l.J[0]-o.J[0])*f[0]+(l.J[2]-o.J[2])*f[2]>0?1:-1,m=Math.abs((l.J[0]-o.J[0])*f[0]+(l.J[2]-o.J[2])*f[2])-.46;if(m>0&&r.mode==="sit"){let x=Ht(this.sw)*m/2;o.shift([f[0]*x*d,0,f[2]*x*d]),l.shift([-f[0]*x*d,0,-f[2]*x*d])}am(o,l,n.st.h,c,Ht(this.sw),d)}r.mode==="bed"&&a.mode==="bed"&&om(o,l,c,1)}if(r.mode==="chute"||r.mode==="dive"||a.mode==="chute"){for(let[h,u]of[[n,r],[s,a]])if(u.mode==="chute"){let f=st(u.op||0,.05,1);$n(u.x,u.y+.15,u.z,u.h,0,(u.tw||0)*.28,ve),ve.scale(Ot(f,.5+f*.5,f)),this.models.put("p_canopy",ve,u.k==="h"?[.1,.35,.75]:[.9,.35,.6],Qn,[1,0,0]);for(let d of[0,1]){let m=Ot(d?-.24:.24,1.98,.05).applyMatrix4($n(u.x,u.y,u.z,u.h,0,0,Vc));h.an.hand(d,[m.x,m.y-((u.tw||0)*(d?1:-1)>.2?.2:0),m.z],.9),h.an.curl(d,1,.7,.4)}}}for(let[h,u]of[[n,r],[s,a]]){let f=u.item||(u.up==="phone"||u.act==="phone"?"phone":null);f&&f!=="none"&&!t.pose&&this.item(t,h,f),h.fin||h.an.finish();let d=this.cam.position;(t.pose||pt(h.an.J[0]-d.x,h.an.J[1]+.45-d.y,h.an.J[2]-d.z)>.85)&&this.crowd.put({an:h.an,tag:h.tag,hair:h.hair,pr:h.pr,mo:h.mc},this.cam.position)}this.blanket(t,o,l,e)}blanket(t,e,n,s){let r=t.P.h.mode==="bed"||t.P.l.mode==="bed",a=this.blk;if(a.visible=r,!r){a.userData.w=0,Et.uBed.value.w=0;return}let o=a.userData.w=Math.min(1,a.userData.w+s*.7),l=this.BX,c=this.BZ,h=t.W.W.bed,u=[],f=1.12,d=Yn(.95,-.18,Ht(o));Et.uBed.value.set(h[0]+.1,7.7,h[2]+d+.06,1);for(let[x,p]of[[e,t.P.h],[n,t.P.l]])if(p.mode==="bed")for(let[g,_]of[[0,.19],[9,.17],[10,.17],[1,.13],[2,.1],[3,.09],[5,.13],[6,.1],[7,.09]])u.push([x.J[g*3],x.J[g*3+1]+_,x.J[g*3+2],_*2.3]);for(let[x,p]of[[e,t.P.h],[n,t.P.l]])for(let[g,_,M]of[[1,2,.11],[2,3,.08],[5,6,.11],[6,7,.08]])if(p.mode==="bed")for(let y of[.33,.66])u.push([Yn(x.J[g*3],x.J[_*3],y),Yn(x.J[g*3+1],x.J[_*3+1],y)+M,Yn(x.J[g*3+2],x.J[_*3+2],y),M*2.6]);let m=a.geometry.attributes.position;for(let x=0;x<=c;x++)for(let p=0;p<=l;p++){let g=h[0]-1.08+p/l*2.16,_=h[2]+d+(f-d)*x/c,M=8.11;for(let E of u){let T=pt(g-E[0],_-E[2])/E[3];if(T<1){let v=1-T*T;M=Math.max(M,8.11+Math.max(0,E[1]-8.13)*v*v*(3-2*v))}}let y=Math.abs(p/l*2-1);y>.9&&(M-=(y-.9)*3.2),x/c>.95&&(M-=(x/c-.95)*3),M+=(He(g*23+_*7)+He(_*17-g*9))*.004,m.setXYZ(x*(l+1)+p,g,M,_)}for(let x=0;x<4;x++)for(let p=1;p<c;p++)for(let g=1;g<l;g++){let _=p*(l+1)+g;m.setY(_,m.getY(_)*.4+(m.getY(_-1)+m.getY(_+1)+m.getY(_-l-1)+m.getY(_+l+1))*.15)}m.needsUpdate=!0,a.geometry.computeVertexNormals()}npcs(t,e){let n=this.cam.position,s=t.now(),r=(c,h)=>{let u=this.np[c];if(!u){if(!Ic(h))return ts(h).catch(()=>{}),null;u=this.np[c]={an:new qa(h),tag:h,pr:[1,0,0,0],seen:0}}return u.seen=this.fr,u},a=[[.03,.02,.012],[.1,.06,.03],[.015,.012,.01],[.16,.13,.11],[.05,.03,.02],[.14,.07,.03],[.03,.02,.015],[.22,.15,.08]],o=[70,95,130][this.level],l=(c,h,u,f,d)=>{let m=pt(u.x-n.x,u.z-n.z);if(m>o)return;if(m>6){let g=this.fw;if((u.x-n.x)*g.x+(u.z-n.z)*g.z<-4)return}let x=r(c,h);if(!x)return;let p=m>25&&(this.fr+c.length+c.charCodeAt(1))%2;x.dt=(x.dt||0)+e,p||(x.an.update(u,x.dt),x.dt=0,x.an.curl(0,.35,.2,1),x.an.curl(1,.35,.2,1),x.an.finish()),d?x.pr=d:this.W.probe(u.x,u.z,x.pr),this.crowd.put({an:x.an,tag:h,hair:a[+h[1]],pr:x.pr,tint:f||Qn},n)};for(let c of t.town.peds){let h=c.st===9;l("p"+c.id,c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,sp:h?0:c.sp,idle:"stand",act:h?"getup":c.st===1?"talk":null,at:h?st(c.t-1.9,0,1.9):void 0},c.tint)}for(let c of t.sellers)if(pt(c.x-n.x,c.z-n.z)<45){let u=Math.min(pt(t.P.h.x-c.x,t.P.h.z-c.z),pt(t.P.l.x-c.x,t.P.l.z-c.z));l(c.id,c.tag,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,idle:c.i%2?"stand":"stand2",act:u<3.6?"talk":null,lookY:0},c.tint)}for(let c of[...t.town.cars,...t.town.cops]){if(pt(c.x-n.x,c.z-n.z)>22)continue;let h=Ms(c,c.I.seats[0]);l("d"+c.id,c.who,{x:c.x,y:c.y,z:c.z,h:c.h,sp:0,act:"car",snap:1,hip:h},null)}if(t.extraP)for(let c of t.extraP)l(c.id,c.tag,c,c.tint);if(this.fr%200===0)for(let c in this.np)this.fr-this.np[c].seen>900&&delete this.np[c]}cars(t,e){let n=this.cam.position,s=this.models,r=Et.uNight.value>.3?1:0,a=t.now(),o=[];for(let p of[...t.veh,...t.town.cars,...t.town.cops,...t.thief?[t.thief]:[]]){let g=p.x-n.x,_=p.z-n.z,M=pt(g,_);if(M>(p.t==="plane"?700:280)||M>12&&g*this.fw.x+_*this.fw.z<-6)continue;let y=p.I;$n(p.x,p.y,p.z,p.h,p.p,p.r,me),p.t!=="boat"&&p.t!=="plane"&&p.st;let E=p.pr||(p.pr=[1,0,0]);this.W.probe(p.x,p.z,E),p.t==="plane"&&p.y>9&&(E[0]=1,E[1]=E[2]=0);let T=r&&(p.drv||p.npc)?1:0,v=[T,p.brk?1:0,p.siren&&(p.chase||t.wanted)?1:0,t.hl===p.id?.5:0],S=y.wb&&M>42&&s.J.mesh[p.t+"_l"];if(s.put(S?p.t+"_l":p.t,me,p.col,v,E),M<140&&s.put(p.t+"_g",me,p.col,v,E),y.wb&&M<160)for(let P=0;P<4;P++){let R=P%2?-1:1,L=y.wb[P>>1];ve.makeTranslation(R*y.wx,y.wr,L),P<2&&ve.multiply(Vc.makeRotationY(p.st)),ve.multiply(Vc.makeRotationX(p.w)),R<0&&ve.multiply(R1),ve.premultiply(me),s.put("wheel"+(p.wh||0),ve,zn,Qn,E)}if(p.cop&&s.put("lightbar",ve.makeTranslation(0,y.H,-.1).premultiply(me),zn,[1,0,1,0],E),p.taxi&&s.put("taxisign",ve.makeTranslation(0,y.H,-.1).premultiply(me),zn,[1,0,0,0],E),p.t==="plane"){let P=y.prop;ve.makeTranslation(...P).multiply(Vc.makeRotationZ(p.pa||0)).premultiply(me),s.put("prop",ve,zn,Qn,E)}T&&y.wb&&M<70&&o.push([p===t.myV?-1:M,p])}o.sort((p,g)=>p[0]-g[0]);for(let p=0;p<4;p++){let g=o[p],_=Et.uHL.value[p],M=Et.uHD.value[p];if(g){let y=g[1],E=Ms(y,[0,.75,y.I.L/2+.1]);_.set(E[0],E[1],E[2],1),M.set(He(y.h)*Kn(y.p-.09),He(y.p-.09),Kn(y.h)*Kn(y.p-.09))}else _.w=0}let l=t.lift,c=t.W.W.lift[0],h=t.W.W.lift[2];pt(c-n.x,h-n.z)<260&&(me.makeTranslation(c,l.y,h),s.put("p_lift",me,zn,Qn,[1,0,.5]),s.put("p_liftg",me,zn,Qn,[1,0,0]));let u=t.W.W.wheel;if(pt(u[0]-n.x,u[2]-n.z)<700){$n(u[0],u[1],u[2],0,0,0,me),me.multiply(ve.makeRotationZ(a*.042)),s.put("p_wheel",me,zn,[1,0,0,0],[1,.4,0]);for(let p=0;p<16;p++){let g=t.cabP(p);s.put("p_cabin",ve.makeTranslation(...g),[[.8,.1,.15],[.1,.4,.7],[.95,.62,.1],[.15,.55,.35]][p%4],Qn,[1,.5,0])}}if(t.rings)for(let p of t.rings)p.ok||($n(p.x,p.y,p.z,p.h,0,0,ve),s.put("p_ring",ve,zn,[p.on?1.5:.2,0,0,0],[1,0,0]));if(t.props)for(let p of t.props)$n(p.x,p.y,p.z,p.h||0,0,0,ve),p.s&&ve.scale(Ot(p.s,p.s,p.s)),s.put("p_"+p.n,ve,p.c||zn,Qn,[1,0,.2]);let f=[Uc(a,"z"),Uc(a,"x")],d=this.sgM.instanceMatrix.array,m=this.sgC.array,x=0;for(let p of this.sig){if(pt(p[0]-n.x,p[2]-n.z)>130||x>296)continue;let g=p[3]*Math.PI/180;$n(p[0],p[1]-.55,p[2],g,0,0,me),s.put("p_sigbox",me,zn,Qn,[1,0,0]);let _=f[p[4]];for(let M=0;M<3;M++){ve.makeTranslation(0,.3-M*.3,.135).premultiply(me),ve.toArray(d,x*16);let y=_===2-M;m.set(y?[[4,.18,.1],[4,2.1,.15],[.2,3.4,1.1]][M]:[[.12,.01,.01],[.1,.06,.01],[.01,.09,.04]][M],x*3),x++}}this.sgM.count=x,this.sgM.instanceMatrix.needsUpdate=!0,this.sgC.needsUpdate=!0}parts(t,e){let n=t.fx,s=this.pts.geometry.attributes,r=Et.uSky.value,a=Et.uSun.value,o=Et.uExp.value,l=st((r.x+a.x*.25)*o*.9,.06,1),c=0;for(let u=n.length-1;u>=0;u--){let f=n[u];if(f.l-=e,f.l<=0){n.splice(u,1);continue}f.T===void 0&&(f.T=f.l+e),f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e;let d=f.l/f.T,m;if(f.t==="w")f.vy-=9*e,m=[l*.95,l,l,.75*d,0];else if(f.t==="b")m=[.7*l+.2,.9*l+.1,l,.6,1];else if(f.t==="s")f.s+=e*1.1,f.vx*=.97,f.vz*=.97,f.vy*=.97,m=[l*.45,l*.45,l*.46,.4*d,0];else if(f.t==="d")f.s+=e*.9,m=[l*.62,l*.55,l*.44,.22*d,0];else if(f.t==="h")f.vx+=He(f.l*5+f.z)*e*.5,m=[1,.25,.42,Math.min(1,d*2),2];else if(f.t==="c")f.vy=Math.max(f.vy-5*e,-1.3),f.vx*=.985,f.vz*=.985,m=[...f.c,Math.min(1,d*3),0];else{f.vy-=3.2*e;let x=Math.pow(.35,e);f.vx*=x,f.vz*=x,m=[...f.c,d,0]}c<this.NP&&(s.position.setXYZ(c,f.x,f.y,f.z),s.cl.setXYZW(c,m[0],m[1],m[2],m[3]),s.sz.setXY(c,f.s*2,m[4]),c++)}let h=this.cam.position;if(pt(h.x-50,h.z-166)<90){let u=this.t;for(let f=0;f<90&&c<this.NP;f++){let d=f*2.39996,m=(u*.9+f*.137)%1,x=.35+m*1.5,p=6.8+m*1.9-m*m*3.9;s.position.setXYZ(c,50+Kn(d)*x,p,166+He(d)*x),s.cl.setXYZW(c,l,l,l,.5),s.sz.setXY(c,.11,0),c++}}this.pts.geometry.setDrawRange(0,c),s.position.needsUpdate=s.cl.needsUpdate=s.sz.needsUpdate=!0,this.pts.material.uniforms.uPx.value=this.h*this.pr/(2*Math.tan(this.cam.fov*Math.PI/360))}camera(t,e){let n=t.p,s=t.A[t.me],r=this.cam,a,o,l,c=3.3,h=58,u=this.yaw,f=this.pit,d=14,m=.42,x=this.hand>0;this.hand=Math.max(0,(this.hand||0)-e);let p=s.an?s.an.J:[n.x,n.y+1,n.z];a=n.x,o=n.y+1.52,l=n.z;let g=n.veh&&t.getV(n.veh),_=(M,y,E,T,v,S,P,R=3.2)=>{let L=this.cut||t.camK!=="cine"?1:1-Math.exp(-e*R);t.camK="cine";let U=Math.max(.35,this.W.ray(T,v,S,M,y,E,.15));M=T+(M-T)*U,y=v+(y-v)*U,E=S+(E-S)*U,this.cp.lerp(Ot(M,y,E),L),this.look.lerp(Ot(T,v,S),L),this.fov+=(P-this.fov)*L};if(t.pose){let M=t.pose,y=t.now()-M.t0,E=M.o,T=$e(E.h),v=ne(E.h),S=E.y;if(this.side===void 0||this.pn!==M.t0){this.pn=M.t0;let R=this.W.ray(E.x,S+1.4,E.z,E.x+T[0]*3,S+1.5,E.z+T[2]*3),L=this.W.ray(E.x,S+1.4,E.z,E.x-T[0]*3,S+1.5,E.z-T[2]*3);this.side=M.n==="cheek"||M.n==="hug"||M.n==="propose"?L>=R*.8?-1:1:R>=L*.8?1:-1,this.cut=1}let P=this.side;if(M.n==="selfie")_(E.x+v[0]*.98+T[0]*-.05,S+1.68,E.z+v[2]*.98+T[2]*-.05,E.x,S+1.5,E.z,50);else if(M.n==="dance"){let R=E.h+1+y*.16;_(E.x+He(R)*3.9,S+1.7+He(y*.3)*.3,E.z+Kn(R)*3.9,(t.A.h.an.J[0]+t.A.l.an.J[0])/2,S+1.05,(t.A.h.an.J[2]+t.A.l.an.J[2])/2,46,5)}else{let R={hug:2.2,kiss:1.75,cheek:2,five:2.8,propose:y>7?2.5:3.1}[M.n]-Math.min(.35,y*.07),L=E.h+(P>0?Math.PI/2:-Math.PI/2)+(M.n==="kiss"?-.18+y*.07:-.25+y*.09)*P,U=M.n==="propose"&&y<7?1.15:M.n==="five"?1.35:1.47;_(E.x+He(L)*R,S+U+.12,E.z+Kn(L)*R,E.x,S+U,E.z,M.n==="kiss"?34:38,6)}}else if(n.mode==="bed"){let M=t.W.W.bed;_(M[0]+2.1-He(this.t*.1)*.2,M[1]+1.75,M[2]+1.7,M[0]+.1,M[1]+.62,M[2]-.35,46,1.6)}else{t.camK="f";{let z=1-Math.exp(-e*16),k=(this.ly||0)*z,Y=(this.lp||0)*z;this.yaw=oe(this.yaw+k),this.pit=st(this.pit+Y,-.55,1.25),this.ly=(this.ly||0)-k,this.lp=(this.lp||0)-Y}if(n.mode!=="car"&&(this.lv=null),n.mode==="car"&&g){this.lv!==g.id&&(this.lv=g.id,this.yaw=g.h);let z=g.t==="plane",k=g.t==="boat";a=g.x,o=g.y+(z?1.9:1.35),l=g.z,c=z?11:k?9:g.I.L+1.7;let Y=pt(g.vx,g.vz);if(c+=st(Y*.035,0,2),h=58+st(Y*.38,0,18),m=0,!x&&Y>1.2||z&&!x){let q=g.v<-1&&!z?g.h+Math.PI:g.h;this.yaw=oe(this.yaw+oe(q-this.yaw)*(1-Math.exp(-e*(z?2.4:2.9)))),this.pit+=((z?.12-g.p*.55:.15-g.p*.6)-this.pit)*(1-Math.exp(-e*2))}}else if(n.mode==="swim")o=Math.max(n.y+(n.dip>.5?.2:.75),n.y+.2),c=4,m=0;else if(n.mode==="dive")c=5.5,m=0,h=68,x||(this.yaw+=oe(n.h-this.yaw)*(1-Math.exp(-e*2)),this.pit+=(.5-this.pit)*(1-Math.exp(-e*2)));else if(n.mode==="chute")c=9.5,o=n.y+3,m=0,h=64,x||(this.yaw+=oe(n.h-this.yaw)*(1-Math.exp(-e*1.7)),this.pit+=(.22-this.pit)*(1-Math.exp(-e*2)));else if(n.mode==="wheel"){let z=t.cabP(n.cab);a=z[0],o=z[1]-.75,l=z[2]-.3,c=2.9,m=0}else n.mode==="sit"?(o=n.y+1.05,c=2.7,m=.2):n.mode==="cell"?c=2.6:(n.sp>4&&(h=61,c=3.8),!x&&n.sp>.6&&(this.yaw=oe(this.yaw+oe(n.h-this.yaw)*(1-Math.exp(-e*.55))*st(1-Math.abs(oe(n.h-this.yaw))/1.5,0,1))));n.mode==="foot"&&this.W.roof(n.x,n.y,n.z,4.6)&&(c=Math.min(c,2.5),o+=.04,m=.3),u=this.yaw,f=this.pit,c*=this.zoom||1,this.dist+=(c-this.dist)*(1-Math.exp(-e*4));let y=Kn(f),E=-He(u)*y,T=-Kn(u)*y,v=He(f),S=this.tg||(this.tg=Ot(a,o,l)),P=n.mode==="car"||this.cut?1:1-Math.exp(-e*22),R=this.cut?1:1-Math.exp(-e*10);S.x+=(a-S.x)*P,S.z+=(l-S.z)*P,S.y+=(o-S.y)*(n.mode==="car"&&g&&g.t==="plane"?1:R);let L=S.x-Kn(u)*m,U=S.z+He(u)*m,I=this.W.ray(S.x,S.y,S.z,L+E*this.dist,S.y+v*this.dist,U+T*this.dist,.22);n.mode==="car"&&g&&g.t==="plane"&&(I=1),this.kk=I<(this.kk||1)?I:(this.kk||1)+(I-(this.kk||1))*(1-Math.exp(-e*3)),I=Math.max(.12,this.kk),this.cp.set(S.x+(L-S.x+E*this.dist)*I,S.y+v*this.dist*I,S.z+(U-S.z+T*this.dist)*I);let D=this.W.ground(this.cp.x,this.cp.z)+.25;this.cp.y<D&&(this.cp.y=D);let H=n.mode==="swim"?n.wl:0;(n.mode!=="swim"||n.dip<.5)&&this.cp.y<H+.35&&this.W.ground(this.cp.x,this.cp.z)<H-.3&&Math.abs(n.y-H)<12&&(this.cp.y=H+.35),this.look.set(S.x+(L-S.x)*I,S.y,S.z+(U-S.z)*I),this.fov+=(h-this.fov)*(1-Math.exp(-e*4))}if(r.position.copy(this.cp),t.shake>0){t.shake=Math.max(0,t.shake-e*1.6);let M=t.shake*t.shake*.25;r.position.x+=(Math.random()-.5)*M,r.position.y+=(Math.random()-.5)*M}r.lookAt(this.look),g&&g.t==="plane"&&!t.pose&&r.rotateZ(-g.r*-.35),(Math.abs(r.fov-this.fov)>.02||this.ca!==r.aspect)&&(r.fov=this.fov,this.ca=r.aspect,r.updateProjectionMatrix()),r.updateMatrixWorld(),this.fw=r.getWorldDirection(this.fw||Ot()),this.cut=0,t.camYaw=Math.atan2(this.fw.x,this.fw.z)}menu(t,e){t.S.off0=1;let n=this.t*.035,s=this.cam;this.fr=(this.fr||0)+1,this.t+=e,Et.uTime.value=this.t,Bu(17.55),s.position.set(30+He(n)*120,26+He(n*.7)*6,330+Kn(n)*26),s.lookAt(20,16,120),(this.cam.fov!==50||this.ca!==s.aspect)&&(s.fov=this.fov=50,this.ca=s.aspect,s.updateProjectionMatrix()),s.updateMatrixWorld(),this.cp.copy(s.position),this.fw=s.getWorldDirection(this.fw||Ot()),Et.uCam.value.copy(s.position),Et.uUnder.value=0,Et.uFogD.value=.001,this.W.cull(s.position,900,1),this.models.begin(),this.crowd.begin(),this.cars(t,e),this.models.end(),this.crowd.end(),this.sea.material.uniforms.uO.value.set(s.position.x,0,s.position.z),(!this.msh||this.fr%600===0)&&(this.ss.full(),this.msh=1),this.ds.render(Ot(s.position.x,-50,s.position.z));let r=this.r;r.setRenderTarget(null),r.clear(),r.render(this.scene,s)}frame(t,e){this.fr=(this.fr||0)+1,this.t+=e,Et.uTime.value=this.t,Bu(t.hour()),this.camera(t,e);let n=this.cam.position;Et.uCam.value.copy(n);let s=t.W.W.pool,r=n.x>s[0]&&n.x<s[2]&&n.z>s[1]&&n.z<s[3]?4.02:0;Et.uUnder.value=n.y<r-.02&&this.W.ground(n.x,n.z)<r-.3?1:0,Et.uFogD.value=Et.uUnder.value?.02:Yn(.00115,9e-4,st(n.y/120,0,1)),this.W.cull(n,[520,900,1300][this.level]+n.y*3,[.62,1,1.3][this.level]),this.models.fo=this.crowd.fo=t.pose?{x:t.pose.o.x,y:t.pose.o.y,z:t.pose.o.z}:{x:t.p.x,y:t.p.y,z:t.p.z},this.models.begin(),this.crowd.begin(),this.people(t,e),this.npcs(t,e),this.cars(t,e),this.models.end(),this.crowd.end(),this.parts(t,e),this.arrows(t);let a=t.mark;if(this.beam.visible=!!a&&!t.pose,a){let c=a.x>287&&a.x<305&&a.z>158&&a.z<172,h=pt(a.x-n.x,a.z-n.z),u=c?.34:st(h*.012,a.r?a.r*.5:.7,4);this.beam.scale.set(u,c?2.4:st(h*.22,5,60),u),this.beam.position.set(a.x,a.y+this.beam.scale.y/2,a.z)}this.sea.material.uniforms.uO.value.set(n.x,0,n.z),this.cut0!==1?(this.ss.full(),this.cut0=1):this.ss.update();let o=t.pose?Ot(t.pose.o.x,t.pose.o.y+.8,t.pose.o.z):Ot(t.p.x,t.p.y+.5,t.p.z);t.p.mode==="bed"&&(o.y=8),this.ds.span=13,this.ds.render(o);let l=this.r;l.setRenderTarget(null),l.clear(),l.render(this.scene,this.cam)}};var I1="https://uitwqjlrogdzrbtygcaa.supabase.co",L1="sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu",qc=class{constructor(t,e,n){this.me=e,this.on=n,this.room=t,this.partner=null,this.at=Date.now(),this.cid=Math.random().toString(36).slice(2,8),this.rtt=.2,this.last=0,this.dc=null,this.stat={},this.sb=window.supabase.createClient(I1,L1,{global:{headers:{"x-room":t}},auth:{persistSession:!1},realtime:{params:{eventsPerSecond:60}}});let s=this.ch=this.sb.channel("hayat-"+t,{config:{broadcast:{self:!1,ack:!1},presence:{key:e+"-"+this.cid}}});s.on("broadcast",{event:"m"},({payload:r})=>{r.w!==e&&this.got(r.t,r.x)}),s.on("presence",{event:"sync"},()=>{let r=s.presenceState(),a=null;for(let l in r)for(let c of r[l])c.who&&c.who!==e&&(!a||c.at>a.at)&&(a=c);let o=this.partner;this.partner=a,(!a||o&&o.cid!==a.cid)&&this.drop(),a&&(!o||o.cid!==a.cid)&&e==="h"&&setTimeout(()=>this.rtc(),600),n.online&&n.online(!!a,o,a)}),s.subscribe(r=>{this.ok=r==="SUBSCRIBED",this.ok&&s.track({who:e,at:this.at,cid:this.cid}).catch(()=>{}),n.link&&n.link(this.ok)}),setInterval(()=>{this.partner&&(this.send("ping",performance.now()),this.best&&(this.best*=1.01))},1500)}online(){return!!this.partner}got(t,e){if(this.last=performance.now(),t==="ping"){this.send("pong",[e,Date.now()]);return}if(t==="pong"){let n=(performance.now()-e[0])/1e3;if(this.rtt=this.rtt*.6+n*.4,this.me==="l"){let s=e[1]+n*500-Date.now();(this.best===void 0||n<this.best*1.15)&&(this.best=n,this.off=this.off===void 0?s:this.off*.5+s*.5)}return}if(t==="rtc"){this.sig(e);return}try{this.on.msg(t,e)}catch(n){console.error(n)}}send(t,e,n){if((n||t==="ping"||t==="pong")&&this.dc&&this.dc.readyState==="open")try{this.dc.bufferedAmount<6e4&&this.dc.send(JSON.stringify({t,x:e}));return}catch{}this.ok&&this.ch.send({type:"broadcast",event:"m",payload:{w:this.me,t,x:e}}).catch(()=>{})}direct(){return!!(this.dc&&this.dc.readyState==="open")}peer(){this.drop();let t=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return this.ice=[],t.onicecandidate=e=>{e.candidate&&this.send("rtc",{c:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(t.connectionState)&&this.pc===t&&(this.dc=null,t.connectionState==="failed"&&this.me==="h"&&(this.tries=(this.tries||0)+1)<3&&setTimeout(()=>this.partner&&this.rtc(),4e3))},t.ondatachannel=e=>this.chan(e.channel),t}chan(t){t.onopen=()=>{this.dc=t,this.rtt=.1},t.onclose=()=>{this.dc===t&&(this.dc=null)},t.onmessage=e=>{let n=JSON.parse(e.data);this.got(n.t,n.x)}}async rtc(){if(!(typeof RTCPeerConnection>"u"))try{let t=this.peer();this.chan(t.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await t.setLocalDescription(await t.createOffer()),this.send("rtc",{s:t.localDescription.toJSON()})}catch{}}async sig(t){try{if(t.s){if(t.s.type==="offer"){let e=this.peer();await e.setRemoteDescription(t.s),await e.setLocalDescription(await e.createAnswer()),this.send("rtc",{s:e.localDescription.toJSON()})}else await this.pc.setRemoteDescription(t.s);for(let e of this.ice.splice(0))await this.pc.addIceCandidate(e)}else t.c&&this.pc&&(this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c))}catch{}}drop(){if(this.dc=null,this.pc){try{this.pc.close()}catch{}this.pc=null}}async load(t){if(/^testroom/.test(this.room))return null;try{let{data:e}=await this.sb.from("couple_kv").select("data").eq("room",this.room).eq("path",t).maybeSingle();return e&&e.data}catch{return null}}async save(t,e){if(!/^testroom/.test(this.room))try{await this.sb.from("couple_kv").upsert({room:this.room,path:t,data:e,updated_at:new Date().toISOString()})}catch{}}};var ge,Bi,Jc,Ts,xm,nf,Xc,ss,sf={},ie={vol:1,music:1,unlock(){if(ge){ge.state==="suspended"&&ge.resume();return}try{ge=new(window.AudioContext||window.webkitAudioContext)}catch{return}Bi=ge.createGain(),Bi.gain.value=this.vol;let i=ge.createDynamicsCompressor();Bi.connect(i),i.connect(ge.destination),Jc=ge.createBuffer(1,ge.sampleRate*2,ge.sampleRate);let t=Jc.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;xm=vm("lowpass",420),nf=vm("bandpass",700);let e=n=>{let s=ge.createOscillator(),r=ge.createBiquadFilter(),a=ge.createGain();return s.type=n,r.type="lowpass",r.frequency.value=400,a.gain.value=0,s.connect(r),r.connect(a),a.connect(Bi),s.start(),{o:s,f:r,g:a}};Ts=[e("sawtooth"),e("square")],Xc=e("triangle"),Xc.f.frequency.value=2200,ss=ge.createGain(),ss.gain.value=0,ss.connect(Bi)},set(i){this.vol=i,Bi&&(Bi.gain.value=i)},play(i,t=.5,e=0){if(!ge||!this.vol)return;let n=ge.currentTime;if(sf[i]&&n-sf[i]<(i==="skid"?.16:i==="crash"?.15:.05))return;sf[i]=n;let s=rf[i];s&&t>.01&&s(n,t,e)},frame(i){if(!ge)return;let t=ge.currentTime,e=.08,n=i.eng;if(n){let s=n.plane?46+n.r*60:n.boat?38+n.r*60:34+n.r*95;Ts[0].o.frequency.setTargetAtTime(s,t,e),Ts[1].o.frequency.setTargetAtTime(s*.5,t,e),Ts[0].f.frequency.setTargetAtTime(240+n.r*900+n.t*500,t,e),Ts[0].g.gain.setTargetAtTime(.05+n.t*.05+n.r*.03,t,e),Ts[1].g.gain.setTargetAtTime(.05,t,e)}else Ts[0].g.gain.setTargetAtTime(0,t,e),Ts[1].g.gain.setTargetAtTime(0,t,e);xm.g.gain.setTargetAtTime(i.sea*(.1+.05*Math.sin(t*.7)),t,.3),nf.g.gain.setTargetAtTime(i.wind*.22,t,.2),nf.f.frequency.setTargetAtTime(500+i.wind*900,t,.2),Xc.g.gain.setTargetAtTime(i.siren*.05,t,.1),Xc.o.frequency.setTargetAtTime(700+330*Math.sin(t*4.2),t,.05),ss.gain.setTargetAtTime(this.music?i.music*.5:0,t,.8),i.music>0&&this.music&&D1(t,i.waltz),i.bird&&Math.random()<.004&&rf.bird(t,.05,Math.random()*2-1),i.cricket&&Math.random()<.012&&rf.cricket(t,.02,Math.random()*2-1)}};function vm(i,t){let e=ge.createBufferSource(),n=ge.createBiquadFilter(),s=ge.createGain();return e.buffer=Jc,e.loop=!0,n.type=i,n.frequency.value=t,s.gain.value=0,e.connect(n),n.connect(s),s.connect(Bi),e.start(),{f:n,g:s}}var ym=(i,t)=>{if(!ge.createStereoPanner)return t||Bi;let e=ge.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,i||0)),e.connect(t||Bi),e},dn=(i,t,e,n,s,r,a,o=1)=>{let l=ge.createBufferSource(),c=ge.createBiquadFilter(),h=ge.createGain();l.buffer=Jc,c.type=n,c.Q.value=o,c.frequency.setValueAtTime(s,i),r&&c.frequency.exponentialRampToValueAtTime(r,i+e),h.gain.setValueAtTime(t,i),h.gain.exponentialRampToValueAtTime(5e-4,i+e),l.connect(c),c.connect(h),h.connect(ym(a)),l.start(i,Math.random()),l.stop(i+e+.02)},we=(i,t,e,n,s,r="sine",a=0,o,l=.005)=>{let c=ge.createOscillator(),h=ge.createGain();c.type=r,c.frequency.setValueAtTime(n,i),s&&c.frequency.exponentialRampToValueAtTime(s,i+e),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(t,i+l),h.gain.exponentialRampToValueAtTime(4e-4,i+e),c.connect(h),h.connect(ym(a,o)),c.start(i),c.stop(i+e+.02)},rf={step:(i,t,e)=>{dn(i,t*.5,.07,"lowpass",900,250,e),we(i,t*.25,.05,110,60,"sine",e)},splash:(i,t,e)=>{dn(i,t*.5,.5,"bandpass",1500,400,e,.7),dn(i+.06,t*.25,.7,"highpass",2500,1200,e)},door:(i,t,e)=>{dn(i,t*.5,.09,"lowpass",500,120,e),we(i,t*.4,.1,95,50,"sine",e)},crash:(i,t,e)=>{dn(i,t,.35,"lowpass",2600,200,e),dn(i+.03,t*.4,.5,"highpass",3e3,5e3,e),we(i,t*.8,.2,90,35,"sine",e)},thud:(i,t,e)=>{we(i,t,.18,100,40,"sine",e),dn(i,t*.5,.12,"lowpass",700,150,e)},skid:(i,t,e)=>dn(i,t*.22,.22,"bandpass",1150+Math.random()*200,0,e,7),horn:(i,t,e)=>{we(i,t*.2,.42,392,0,"sawtooth",e),we(i,t*.2,.42,494,0,"sawtooth",e)},ding:(i,t,e)=>{we(i,t*.3,.9,1046,0,"sine",e),we(i+.12,t*.25,1.1,1318,0,"sine",e)},cash:(i,t)=>{we(i,t*.2,.1,1500,0,"triangle"),we(i+.07,t*.25,.4,2e3,0,"triangle")},eat:(i,t,e)=>{for(let n=0;n<4;n++)dn(i+1.4+n*.3,t*.4,.08,"bandpass",1800,700,e,2)},sip:(i,t,e)=>dn(i+1,t*.2,.5,"bandpass",2600,3600,e,5),chute:(i,t,e)=>{dn(i,t,.5,"lowpass",500,1800,e),we(i+.3,t*.6,.25,80,40,"sine",e)},wind:(i,t)=>dn(i,t*.5,1.2,"bandpass",400,1400),lift:(i,t,e)=>{we(i,t*.2,.5,180,240,"triangle",e)},fry:(i,t,e)=>{for(let n=0;n<26;n++)dn(i+n*.16+Math.random()*.1,t*.16,.12,"highpass",3800,5200,e)},jail:(i,t)=>{we(i,t*.5,.9,220,215,"square"),dn(i,t*.5,.2,"bandpass",2400,1800,0,6)},win:(i,t)=>[523,659,784,1046].forEach((e,n)=>{we(i+n*.11,t*.25,.9,e,0,"triangle"),we(i+n*.11,t*.08,.9,e*2,0,"sine")}),boom:(i,t,e)=>{dn(i+.12,t*.7,1.1,"lowpass",500,60,e);for(let n=0;n<8;n++)dn(i+.5+Math.random()*.8,t*.1,.05,"highpass",4e3,0,e)},bird:(i,t,e)=>{let n=2600+Math.random()*1400;for(let s=0;s<2+Math.random()*3;s++)we(i+s*.13,t,.1,n,n*(1.2+Math.random()*.3),"sine",e)},cricket:(i,t,e)=>{for(let n=0;n<4;n++)we(i+n*.05,t,.035,4300,0,"sine",e)},tap:(i,t)=>we(i,t*.12,.05,700,500,"triangle"),msg:(i,t)=>{we(i,t*.2,.15,880,0),we(i+.1,t*.2,.3,1175,0)}},is=0,af=0,N1=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,220,246.9]],_m=[440,493.9,523.3,587.3,659.3,783.9,880],Yc=3;function D1(i,t){for(is<i&&(is=i+.05);is<i+.3;){let e=t?.3:.34,n=t?6:8,s=N1[(af/n|0)%4],r=af%n;r===0&&s.forEach(a=>we(is,.045,e*n*1.1,a,0,"sine",0,ss,.25)),r===0&&we(is,.13,.8,s[0]/2,0,"triangle",0,ss),we(is,.05,.7,s[r%3]*(r%2?2:1),0,"triangle",-.3,ss),Math.random()<(t?.62:.42)&&(Yc=Math.max(0,Math.min(6,Yc+(Math.random()*5|0)-2)),we(is,.075,1.1,_m[Yc],0,"triangle",.3,ss),we(is,.02,.7,_m[Yc]*2,0,"sine",.3,ss)),af++,is+=e}}var U1=[-200,-100,0,100,200],F1=[-160,-60,40,140,220],gi=Math.hypot,mi=[[294.9,167.2],[295.8,162],[295.4,158.75],[287.9,158.75],[288.1,161],[295.6,161.4]],Mm=[[296.3,159.6],[296.3,156.6],[296.5,148.5],[296.5,143.6]],cf=i=>i.x>287&&i.x<305&&i.z>158&&i.z<172,Sm=(i,t)=>{let e=0,n=1e9;return i.forEach((s,r)=>{let a=gi(s[0]-t.x,s[1]-t.z);a<n&&(n=a,e=r)}),e},of=null;function z1(i){if(of)return of;let t=[],e=[],n=(f,d,m,x)=>(t.push({x:f,z:d,y:m,g:x,e:[]}),t.length-1),s=(f,d)=>{let m=gi(t[f].x-t[d].x,t[f].z-t[d].z);t[f].e.push([d,m]),t[d].e.push([f,m]),e.push([f,d,m])};for(let f=0;f<5;f++)for(let d=0;d<5;d++)n(U1[f],F1[d],4,1);for(let f=0;f<5;f++)for(let d=0;d<5;d++)f<4&&s(f*5+d,f*5+d+5),d<4&&s(f*5+d,f*5+d+1);let r=(f,d,m=4)=>{let x=d,p=[];return f.forEach((g,_)=>{if(_%m&&_!==f.length-1)return;let M=n(g[0],g[2],g[1],0);p.push(M),x>=0&&s(x,M),x=M}),p},a=(f,d,m)=>f.reduce((x,p)=>gi(t[p].x-d,t[p].z-m)<gi(t[x].x-d,t[x].z-m)?p:x,f[0]),o=r(i.roads.mount[0],2,3);r(i.roads.cape[0],4);let l=r(i.roads.air[0],10),c=r(i.roads.east[0],23),h=r(i.roads.ring[0],-1);s(a(l,0,-212),h[0]),s(h[h.length-1],a(c,326,140));let u=n(-345,-8,72.8,0);return s(o[o.length-1],u),of={N:t,E:e}}function bm(i,t){let e=null;for(let[n,s,r]of i.E){let a=i.N[n],o=i.N[s],l=o.x-a.x,c=o.z-a.z,h=Math.max(0,Math.min(1,((t.x-a.x)*l+(t.z-a.z)*c)/(r*r||1))),u=a.x+l*h,f=a.z+c*h,d=a.y+(o.y-a.y)*h,m=gi(t.x-u,t.z-f)+Math.max(0,Math.abs(d-(t.y||4))-4)*6;(!e||m<e.d)&&(e={d:m,x:u,z:f,i:n,j:s,k:h,l:r})}return e}function wm(i,t,e,n){let s=[i.x,i.z],r=[t.x,t.z],a=cf(i),o=cf(t),l=a&&i.z<159.4&&i.x<295.3&&i.y>4.5,c=[],h=i;if(a){if(o)return i.y>6.2==t.y>6.2&&!l?[s,r]:[s,...l?t.y>6.2?[mi[2],mi[1]]:mi.slice(3):i.y>6.2?mi.slice(Math.max(1,Sm(mi.slice(0,3),i))):mi.slice(0,5).reverse(),r];l?c.push(...mi.slice(3)):i.y>6.2?c.push(...mi.slice(Math.max(1,Sm(mi.slice(0,3),i)))):i.x<293&&i.z<160.2&&c.push(...mi.slice(4)),c.push(...Mm),h={x:296.5,z:148,y:4}}let u=[r],f=t;if(o&&(u=[...Mm.slice().reverse(),...t.y>6.2?mi.slice().reverse():[],r],f={x:296.5,z:148,y:4},i.x>285&&i.x<322&&i.z>143&&i.z<158))return[s,...u.slice(i.z>149&&Math.abs(i.x-296.3)<3?1:0)];if(!a&&!o&&gi(s[0]-r[0],s[1]-r[1])<34)return[s,r];let d=!a&&i.x>279&&i.x<323&&i.z>145&&i.z<206;d&&(i.z>149&&c.push([296.5,148.5]),c.push([296.5,143.6]),h={x:296.5,z:143.6,y:4});let m=z1(e),x=bm(m,h),p=bm(m,f),g=m.N.map(()=>1e9),_=m.N.map(()=>-1),M=new Set;for(g[x.i]=x.k*x.l,g[x.j]=(1-x.k)*x.l;;){let z=-1;for(let k=0;k<g.length;k++)!M.has(k)&&g[k]<1e9&&(z<0||g[k]<g[z])&&(z=k);if(z<0)break;M.add(z);for(let[k,Y]of m.N[z].e)g[z]+Y<g[k]&&(g[k]=g[z]+Y,_[k]=z)}let y=x.i===p.i&&x.j===p.j,E=g[p.i]+p.k*p.l,T=g[p.j]+(1-p.k)*p.l,v=[];if(!y){let z=E<T?p.i:p.j;for(;z>=0;)v.unshift(z),z=_[z]}let S=n?0:7.4,P=z=>z+(Math.sign(f.x-z)||1)*S,R=z=>z+(Math.sign(f.z-z)||1)*S,L=z=>m.N[z.i].g&&m.N[z.j].g,U=z=>L(z)?m.N[z.i].x===m.N[z.j].x?[P(z.x),z.z]:[z.x,R(z.z)]:[z.x,z.z],I=[U(x),...v.map(z=>m.N[z].g?[P(m.N[z].x),R(m.N[z].z)]:[m.N[z].x,m.N[z].z]),U(p)],D=I;if(!a&&!d&&x.d<11){let z=n?13:11;for(D=I.slice();D.length>1;){let k=D[0],Y=D[1],q=gi(Y[0]-k[0],Y[1]-k[1]);if(z<=q){D[0]=[k[0]+(Y[0]-k[0])*z/(q||1),k[1]+(Y[1]-k[1])*z/(q||1)];break}z-=q,D.shift()}D.length===1&&(D=[])}let H=[s];for(let z of[...c,...D,...u]){let k=H[H.length-1];gi(k[0]-z[0],k[1]-z[1])>.8&&H.push(z)}return H}var lf={x:0,z:0},Zc=(i,t,e,n)=>(lf.x=t,lf.z=e,!i.push(lf,.38,i.floor(t,e,n+.3,.5),1.6)),O1=(i,t,e,n)=>{let s=gi(e[0]-t[0],e[1]-t[1]),r=Math.ceil(s/.5);for(let a=1;a<=r;a++)if(!Zc(i,t[0]+(e[0]-t[0])*a/r,t[1]+(e[1]-t[1])*a/r,n))return a/r;return 0};function Tm(i,t,e){if(!i||cf(e)||i.length<2)return i;let n=e.y,s=0,r=0,a=null,o=0,l=0;for(let L=1;L<i.length&&!a&&s<34;L++){let U=i[L-1],I=i[L],D=gi(I[0]-U[0],I[1]-U[1]);for(let H=.5;H<=D+.49;H+=.5){let z=Math.min(1,H/(D||1)),k=U[0]+(I[0]-U[0])*z,Y=U[1]+(I[1]-U[1])*z;if(s+H>34)break;if(!Zc(t,k,Y,n))r=1,l=s+H;else if(r&&s+H>l+1.4){a=[k,Y],o=L;break}}s+=D}if(!r||!a)return i;let c=42,h=c*2+1,u=(L,U)=>(L+c)*h+U+c,f=e.x,d=e.z,m=Math.round(a[0]-f),x=Math.round(a[1]-d),p=new Float32Array(h*h).fill(1e9),g=new Int32Array(h*h).fill(-1),_=new Uint8Array(h*h),M=Array.from({length:160},()=>[]),y=0,E=0,T=(L,U,I)=>{let D=Math.min(159,Math.round(p[L]+gi(m-U,x-I)));M[D].push([U,I]),D<y&&(y=D)};p[u(0,0)]=0,T(u(0,0),0,0);let v=!1;for(;y<160&&E<5200;){let L=M[y].pop();if(!L){y++;continue}let[U,I]=L,D=u(U,I);if(!(_[D]&1)){if(_[D]|=1,E++,U===m&&I===x){v=!0;break}for(let H=-1;H<2;H++)for(let z=-1;z<2;z++){if(!H&&!z)continue;let k=U+H,Y=I+z;if(Math.abs(k)>c||Math.abs(Y)>c)continue;let q=u(k,Y);if(_[q]&5)continue;if(!(_[q]&2)&&(_[q]|=2,!(k===m&&Y===x)&&!Zc(t,f+k,d+Y,n))){_[q]|=4;continue}let Q=p[D]+(H&&z?1.414:1);Q<p[q]-1e-4&&Zc(t,f+U+H/2,d+I+z/2,n)&&(p[q]=Q,g[q]=D,T(q,k,Y))}}}if(!v)return i;let S=[];for(let L=u(m,x);L>=0;L=g[L])S.unshift([f+Math.floor(L/h)-c,d+L%h-c]);let P=[S[0]],R=0;for(;R<S.length-1;){let L=Math.min(S.length-1,R+14);for(;L>R+1&&O1(t,S[R],S[L],n);)L--;P.push(S[L]),R=L}return[...P,...i.slice(o)]}{let i=window.fetch.bind(window);window.fetch=async(t,e)=>{if(typeof t!="string"||!t.startsWith("assets/"))return i(t,e);for(let n=0;;n++){try{let r=await i(t,e);if(r.ok||n>4)return r}catch(r){if(n>4)throw r}let s=document.getElementById("ldm");s&&(s.textContent="النت بطيء، عم نحاول كمان مرة"),await new Promise(r=>setTimeout(r,500*2**n))}}}var Lt=i=>document.querySelector(i),Cs=new URLSearchParams(location.search),_f=Cs.has("test");window.__test=_f;var Jt={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{}}},io=Cs.get("room")||Jt.get("mk_room"),Ve=Cs.get("p")||Jt.get("mk_me")||null,yf=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer:coarse)").matches;yf&&Jt.get("hayat_v")!=="2"&&(Jt.set("hayat_g",null),Jt.set("hayat_try",null),Jt.set("hayat_v","2"));var ti=Cs.has("q")?+Cs.get("q"):Jt.get("hayat_g")!==null?+Jt.get("hayat_g"):yf?0:1;Jt.get("hayat_try")!==null&&!Cs.has("q")&&(ti=Math.max(0,+Jt.get("hayat_try")-1),Jt.set("hayat_g",ti));var Em=14;Cs.has("q")||Jt.set("hayat_try",ti);var ih=()=>Jt.set("hayat_try",null);addEventListener("pagehide",ih);var $t=new Gc(Lt("#c"),ti),qr=!1,Hi=0,vi=0,N,Ye,Rs=!1,Pm=0;Lt("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),Jt.set("hayat_g",Math.max(0,ti-1)),ih(),window.__diag("hayat","context lost lvl "+ti),N&&N.store(),location.reload()});function Im(){let i=innerWidth,t=innerHeight;qr=t>i*1.05;let e=Lt("#app").style;Hi=qr?t:i,vi=qr?i:t,e.width=Hi+"px",e.height=vi+"px",e.transformOrigin="0 0",e.transform=qr?`translateX(${i}px) rotate(90deg)`:"",$t.size(Hi,vi)}addEventListener("resize",Im);var sh=i=>qr?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY];function B1(){if(!(!yf||_f))try{let i=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen({navigationUI:"hide"});i&&i.then(()=>window.screen.orientation&&window.screen.orientation.lock&&window.screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}var th=+(Jt.get("hayat_sens")||1),eh=0,mf=0,er={x:0,y:0,r:0,d:0,t:0,b:0},sn={},Xr=null,so=[0,0],Yr=null,eo=[0,0],$c=0,gf=0,Lm=0,Nm=0,Dm=0,As=Lt("#joy"),Um=Lt("#joy i"),ro=Lt("#lz"),ao=Lt("#look"),Fm=(i,t)=>{let e=(i-so[0])/56,n=(t-so[1])/56,s=pt(e,n);s>1&&(e/=s,n/=s);let r=pt(e,n),a=r<.14?0:(r-.14)/.86/r;er.x=e*a,er.y=-n*a,Um.style.transform=`translate(${e*38}px,${n*38}px)`};ro.addEventListener("pointerdown",i=>{if(Xr!==null)return;ie.unlock(),Xr=i.pointerId;try{ro.setPointerCapture(Xr)}catch{}let[t,e]=sh(i);so=[st(t,70,Hi*.42),st(e,90,vi-66)],As.style.left=so[0]-62+"px",As.style.top=so[1]-62+"px",As.style.bottom="auto",As.classList.add("on"),Fm(t,e)});ro.addEventListener("pointermove",i=>{i.pointerId===Xr&&Fm(...sh(i))});var zm=i=>{i.pointerId===Xr&&(Xr=null,er.x=er.y=0,Um.style.transform="",As.classList.remove("on"),As.style.left=As.style.top=As.style.bottom="")};ro.addEventListener("pointerup",zm);ro.addEventListener("pointercancel",zm);ao.addEventListener("pointerdown",i=>{if(ie.unlock(),Yr===null){Yr=i.pointerId,eo=sh(i);try{ao.setPointerCapture(Yr)}catch{}}});ao.addEventListener("pointermove",i=>{if(i.pointerId!==Yr)return;let[t,e]=sh(i);$t.ly=($t.ly||0)-(t-eo[0])*.0042*th,$t.lp=($t.lp||0)+(e-eo[1])*.0028*th,eh+=Math.abs(t-eo[0]),$t.hand=3,eo=[t,e]});var Om=i=>{i.pointerId===Yr&&(Yr=null)};ao.addEventListener("pointerup",Om);ao.addEventListener("pointercancel",Om);addEventListener("wheel",i=>{$t.zoom=st(($t.zoom||1)*(1+Math.sign(i.deltaY)*.08),.6,1.8)},{passive:!0});var oo=(i,t)=>{let e=Lt(i);e.addEventListener("pointerdown",s=>{s.preventDefault(),ie.unlock();try{e.setPointerCapture(s.pointerId)}catch{}e.classList.add("dn"),t(1)});let n=()=>{e.classList.remove("dn"),t(0)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)};oo("#bJ",i=>i&&N.jump(N.p));oo("#bG",i=>gf=i);oo("#bK",i=>Lm=i);oo("#bH",i=>Nm=i);oo("#bU",i=>Dm=i);Lt("#bR").addEventListener("pointerdown",i=>{i.preventDefault(),$c=!$c,Lt("#bR").classList.toggle("tg",!!$c)});addEventListener("keydown",i=>{if(!(i.repeat||!N||!Rs)){if(sn[i.code]=1,ie.unlock(),i.code==="Space"&&N.p.mode==="foot"&&N.jump(N.p),i.code==="KeyE"||i.code==="Enter"){let t=nr.find(e=>e.big===1)||nr[0];t&&!pn.open&&t.fn()}if(i.code==="KeyF"&&!pn.open){let t=nr.find(e=>e.id==="love");t&&t.fn()}i.code==="Escape"&&pn.close(),i.code==="KeyM"&&pn.map(),i.code==="KeyP"&&pn.phone()}});addEventListener("keyup",i=>{sn[i.code]=0});addEventListener("blur",()=>{for(let i in sn)sn[i]=0});function Bm(){let i=(sn.KeyD||sn.ArrowRight?1:0)-(sn.KeyA||sn.ArrowLeft?1:0),t=(sn.KeyW||sn.ArrowUp?1:0)-(sn.KeyS||sn.ArrowDown?1:0),e={x:er.x||i,y:er.y||t,r:$c||sn.ShiftLeft,d:Dm||sn.KeyC,t:mf,b:Nm||sn.Space&&N.p.mode==="car"};if(N.p.mode==="car"){e.x=Math.sign(e.x)*Math.abs(e.x)**1.5;let n=N.getV(N.p.veh);n&&n.t==="plane"?(sn.ShiftLeft&&(e.t=1),sn.KeyC&&(e.t=-1)):t&&!er.y&&(e.t=t)}return pn.block?{x:0,y:0,r:0,d:0,t:0,b:0}:window.__in?{...e,...window.__in}:e}var nr=[],Am="",pn=window.__ui={open:null,block:0,close(){Lt("#pop").innerHTML="",this.open=null,this.block=0,N&&N.p.act==="phone"&&(N.p.act=null),N&&(N.p.up=null)},pop(i,t="",e=""){this.close();let n=document.createElement("div");return n.className="sc "+t,e&&(n.id=e),n.innerHTML=i,Lt("#pop").appendChild(n),this.open=n,this.block=1,n.addEventListener("click",s=>{(s.target===n||s.target.closest(".x"))&&(ie.play("tap"),this.close())}),n},sheet(i,t,e,n=""){return this.pop(`<div><div class="hd"><div><h2>${i}</h2><p>${t}</p></div><div class="rw"><span class="mo">${N.S.money} ليرة</span><button class="x">✕</button></div></div>${e}${n}</div>`)},grid(i){return'<div class="gr">'+i.map((t,e)=>`<button class="it ${t.on?"on":""}" data-i="${e}" ${t.off?"disabled":""}><b>${t.n}</b><small>${t.s||""}</small>${t.p!==void 0?`<em>${t.p?t.p+" ليرة":"ببلاش"}</em>`:""}</button>`).join("")+"</div>"},wire(i,t){i.querySelectorAll("[data-i]").forEach(e=>e.addEventListener("click",()=>{ie.play("tap"),t[+e.dataset.i].f()}))},toast(i){if(!i)return;let t=document.createElement("div");t.textContent=i;let e=Lt("#ts");for(e.appendChild(t);e.children.length>3;)e.firstChild.remove();setTimeout(()=>t.remove(),2600+i.length*45)},big(i,t,e=3200){let n=Lt("#bg");n.children[0].textContent=i,n.children[1].textContent=t||"",n.classList.add("on"),clearTimeout(this.bt),this.bt=setTimeout(()=>n.classList.remove("on"),e)},shop(i){let t=zc[i],e=pt(N.p.x-N.q.x,N.p.z-N.q.z)<7,n=t.l.map(s=>({n:fn[s].n,s:e?"لاثنينكم":"إلك",p:fn[s].pr*(e?2:1),off:N.S.money<fn[s].pr,f:()=>{this.close(),N.buyFood(s)}}));this.wire(this.sheet(t.n,t.say,this.grid(n)),n)},market(){let i=["water","fruit","falafel","kunafa"].map(t=>({n:fn[t].n+" للبيت",s:"عندكم "+(N.S.bag[t]||0),p:fn[t].pr,off:N.S.money<fn[t].pr,f:()=>{N.op("buy","bag",t,fn[t].pr,1),ie.play("cash"),setTimeout(()=>this.open&&this.market(),120)}}));i.push({n:"باقة ورد",s:"هدية ل"+ye[N.q.k],p:40,off:N.S.money<40,f:()=>{N.op("money",-40),this.close(),N.p.item="bouquet",N.gift=1,N.toast("قرّب[/ي] من "+ye[N.q.k]+" وقدم[/ي] الورد")}}),this.wire(this.sheet("سوبرماركت الحي","اللي بتشتروه بتلاقوه بالبراد، وبتقدروا تاكلوه وأنتوا قاعدين",this.grid(i)),i)},fridge(){let i=Object.keys(N.S.bag).filter(t=>N.S.bag[t]>0&&fn[t]).map(t=>({n:fn[t].n,s:"باقي "+N.S.bag[t],f:()=>{N.op("bag",t,-1),this.close(),N.eat(t)}}));i.push({n:"مي باردة",s:"من الحنفية",f:()=>{this.close(),N.eat("water")}},{n:"لقمة سريعة",s:"شي خفيف",f:()=>{this.close(),N.eat("falafel")}}),this.wire(this.sheet("البراد","شو نفسك فيه؟",this.grid(i)),i)},wear(i){let t=[];for(let e in tf){let n=e[0]===Ve,s=N.S.own.includes(e),[r,a]=tf[e];!i&&(!s||!n)||t.push({n:r,s:n?s?"عندك":"إلك":s?"عند "+ye[e[0]]:"هدية ل"+ye[e[0]],p:s?void 0:a,on:N.S.wear[e[0]]===e,off:!s&&N.S.money<a||s&&!n,f:()=>{ts(e),s?N.op("wear",e):(N.op("buy","wear",e,a),ie.play("cash")),this.close(),N.toast("نعيماً!")}})}this.wire(this.sheet(i?"بوتيك مرسى":"الخزانة",i?"بتلبسوه فوراً، وبيضل بخزانتكم":"غيّر[/ي] ملابسك".replace("[/ي]",Ve==="l"?"ي":""),this.grid(t)),t)},jewel(){let i=N.S,t=[{n:"خاتم بحجر أزرق",s:i.ring?"معكم":"للسؤال الكبير",p:i.ring?void 0:2500,off:i.ring||i.money<2500,f:()=>{N.op("buy","ring","",2500),ie.play("cash"),this.close(),N.toast("الخاتم بالجيبة. لا تحكي لحدا")}}];this.wire(this.sheet("مجوهرات لؤلؤة","خد وقتك، هاي مش شغلة كل يوم",this.grid(t)),t)},cars(i="hatch",t=ns[0]){let e=["hatch","sedan","van","pickup","suv","sport"],n=e.map(r=>({n:wn[r].n,s:wn[r].say+"، "+Math.round(wn[r].vm*3.6)+" كم/س",p:wn[r].price,on:r===i,f:()=>this.cars(r,t)})),s=this.sheet("معرض الميناء","اختاروا السيارة واللون",this.grid(n),`<div class="sw">${ns.map(r=>`<button data-c="${r}" class="${r===t?"on":""}" style="background:${r}" aria-label="لون"></button>`).join("")}</div><button class="go" ${N.S.money<wn[i].price?"disabled":""}>${N.S.money<wn[i].price?"ناقصكم "+(wn[i].price-N.S.money)+" ليرة":"اشتروا "+wn[i].n}</button>`);this.wire(s,n),s.querySelectorAll("[data-c]").forEach(r=>r.onclick=()=>this.cars(i,r.dataset.c)),s.querySelector(".go").onclick=()=>{N.op("buy","car",i,wn[i].price,t),ie.play("cash"),this.close()}},jobs(){let i=N.S.job,t=Object.keys(bs).map(r=>({n:bs[r].n,s:bs[r].d,p:bs[r].pay,on:i&&i.k===r,off:!!i,f:()=>{this.close(),N.op("job",r)}})),e=pe[N.S.m]&&pe[N.S.m].steps[N.S.s].job,n=this.sheet("شغل",i?"في شغل ماشي هلأ":"اختاروا شغلة، والأجرة إلكم الاثنين",this.grid(t),i&&!e?'<button class="go s">ألغي الشغل</button>':"");this.wire(n,t);let s=n.querySelector(".go");s&&(s.onclick=()=>{N.op("nojob"),this.close()})},love(){let i=N.S,t=[{n:N.hold?"اتركوا الإيد":"امسك الإيد",f:()=>N.ask("hold")},...["hug","kiss","cheek","dance","five","selfie"].map(n=>({n:ef[n],f:()=>N.ask(n)}))];i.ring&&!i.wed&&t.push({n:Ve==="h"?"اطلب إيدها":"خليه يطلب إيدي",f:()=>N.ask("propose")}),N.gift&&t.push({n:"قدّم الورد",f:()=>{N.gift=0,N.p.item=null,N.op("love",3),N.hearts("x"),N.solo?(N.q.item="bouquet",setTimeout(()=>{N.q.item==="bouquet"&&(N.q.item=null)},4e4)):Ye.send("gift",1)}});let e=this.pop("<div>"+this.grid(t)+"</div>","","lvm");e.style.pointerEvents="auto",this.block=0,this.wire(e,t.map(n=>({f:()=>{this.close(),n.f()}})))},asked(i){let t=ye[N.q.k],e=i==="hold"?"مدّ إيده":ef[i],n=this.pop(`<div style="text-align:center"><h2>${t}: ${i==="hold"?"نمسك إيد بعض؟":i==="propose"?"في سؤال مهم...":e+"؟"}</h2><div class="rw"><button class="go">أكيد</button><button class="go s">مش هلأ</button></div></div>`);ie.play("msg");let s=n.querySelectorAll(".go"),r=setTimeout(()=>{this.open===n&&(this.close(),N.answer(i,0))},8e3);s[0].onclick=()=>{clearTimeout(r),this.close(),N.answer(i,1)},s[1].onclick=()=>{clearTimeout(r),this.close(),N.answer(i,0)}},ride(i){let t=this.pop(`<div style="text-align:center"><h2>${ye[N.q.k]} ركب تاكسي</h2><p>بتلحقه بنفس التاكسي؟</p><div class="rw"><button class="go">يلا</button><button class="go s">لا</button></div></div>`),e=t.querySelectorAll(".go");e[0].onclick=()=>{this.close(),"foot sit".includes(N.p.mode)&&N.fade(()=>{let n=N.W.floor(i[0]+1,i[1],N.W.ground(i[0]+1,i[1])+.6,.8);N.tp(N.p,i[0]+1,n,i[1])},"تاكسي")},e[1].onclick=()=>this.close()},phone(){let i=N.S,t=[{n:"تاكسي",s:"15 ليرة لأي مكان",f:()=>this.taxi()},{n:"شغل",s:"توصيل، تاكسي، طيران",f:()=>this.jobs()},{n:"الخريطة",s:"وين أروح",f:()=>this.map()},{n:"الصور",s:"سيلفياتكم",f:()=>this.album()},{n:"القصة",s:i.m>=pe.length?"خلصت، والحياة مكملة":"مهمة "+(i.m+1)+" من "+pe.length,f:()=>this.story()},{n:"سياراتي",s:i.cars.length?i.cars.length+" سيارة، توصل لعندك بـ 30":"لسا ما اشتريتوا",off:!i.cars.length,f:()=>this.garage()},{n:"علاقتكم",s:Gr[N.lv()]+(i.wed?"، ومخطوبين":""),f:()=>{}}];N.p.up=N.p.mode==="foot"||N.p.mode==="sit"?"phone":null;let e=N.p.up,n=this.sheet("التلفون",km(N.hour()),this.grid(t));N.p.up=e,this.wire(n,t)},taxi(){let i=Vr.map(([t,e,n])=>({n:t,s:Math.round(pt(e-N.p.x,n-N.p.z))+" متر",f:()=>{this.close(),N.taxi(e,n)}}));this.wire(this.sheet("تاكسي","لوين؟",this.grid(i)),i)},garage(){let i=N.S.cars.map(t=>({n:wn[t.t].n,s:"السايق بيجيبها لأقرب موقف",p:30,off:N.S.money<30,f:()=>{this.close();let e=N.getV("o"+t.id);if(!e||e.drv)return N.toast("السيارة مع حدا هلأ");let n=N.spot(N.p.x,N.p.z);N.op("money",-30),Object.assign(e,{x:n[0],y:n[1],z:n[2],h:n[3],v:0,vx:0,vz:0,free:0,fuel:Math.max(.3,e.fuel)}),N.sendV(e),N.way=[n[0],n[2]],N.toast("صارت بموقف قريب، علّمناها عالخريطة")}}));this.wire(this.sheet("سياراتي","",this.grid(i)),i)},story(){let i=N.S;this.sheet("القصة","كل مهمة بتفتح اللي بعدها",'<div class="gr">'+pe.map((t,e)=>`<div class="it ${e===i.m?"on":""}" style="${e>i.m?"opacity:.45":""}"><b>${e>i.m?"...":t.n}</b><small>${e<i.m?"خلصت":e===i.m?t.steps[i.s].t:"لسا"}</small></div>`).join("")+"</div>")},album(){let i=JSON.parse(Jt.get("hayat_pics")||"[]");this.sheet("الصور",i.length?"محفوظة على هالتلفون بس":"لسا ما في صور. زر القلب وبعدين سيلفي",'<div class="al">'+i.map(t=>`<img src="${t}" alt="سيلفي">`).join("")+"</div>")},done(i,t){this.big(i.n,"خلصت المهمة، +"+i.pay+" ليرة",3600),setTimeout(()=>t?this.call(t):this.big("حياتنا","هاي نهاية القصة، والمدينة إلكم",6e3),4200)},call(i){ie.play("msg");let t=this.pop(`<div><p style="margin:0">${i.who}</p><h2>${i.n}</h2><p style="font-size:16.5px;color:var(--txt);margin-top:8px">${i.say}</p><button class="go x" style="width:100%;height:auto">يلا</button></div>`);return this.block=0,t},opts(){let i=["خفيف (الأنعم)","متوسط","عالي (لتلفون قوي)"].map((e,n)=>({n:"الرسم "+e,on:n===ti,f:()=>{Jt.set("hayat_g",n),ih(),N.store(),location.reload()}})),t=[...i,...[[.65,"هادية"],[1,"عادية"],[1.6,"سريعة"]].map(([e,n])=>({n:"الكاميرا "+n,on:th===e,f:()=>{th=e,Jt.set("hayat_sens",e),this.opts()}})),{n:"علّمني من جديد",f:()=>{this.close(),Jt.set("hayat_tut",null),Jt.set("hayat_hints",null),On=0,eh=0}},{n:ie.vol?"الصوت شغال":"الصوت مطفي",on:!!ie.vol,f:()=>{ie.set(ie.vol?0:1),Jt.set("hayat_vol",ie.vol),this.opts()}},{n:ie.music?"الموسيقى شغالة":"الموسيقى مطفية",on:!!ie.music,f:()=>{ie.music=ie.music?0:1,Jt.set("hayat_mus",ie.music),this.opts()}},{n:"علقت؟ رجعني للبيت",f:()=>{this.close(),N.fade(()=>{N.wanted&&N.wanted.who===Ve?N.toast("مش وأنت مطلوب"):N.tp(N.p,304,null,146)})}}];this.wire(this.sheet("الإعدادات","الرسم خفيف ومتوسط وعالي. إذا بطّأ التلفون، خليه خفيف",this.grid(t)),t)},map(){let i=this.pop('<canvas></canvas><button class="x">✕</button><div class="tx">السهم الأبيض أنت، والبرتقالي هدفك. اضغطوا على أي مكان لتروحوا عليه</div>',"","mapw"),t=i.querySelector("canvas"),e=Math.min(vi,Hi),n=Math.min(2,devicePixelRatio||1);t.width=t.height=e*n,t.style.width=t.style.height=e+"px";let s=()=>{this.open===i&&(Hm(t.getContext("2d"),t.width,512,512,t.width/1024,0,1),setTimeout(s,300))};s(),t.addEventListener("click",r=>{let a=t.getBoundingClientRect(),o,l;qr?(o=(r.clientY-a.top)/a.height,l=1-(r.clientX-a.left)/a.width):(o=(r.clientX-a.left)/a.width,l=(r.clientY-a.top)/a.height),N.way=[o*1024-512,l*1024-512],ie.play("tap")})}},km=i=>{let t=Math.floor(i),e=Math.floor((i-t)*60);return(t+11)%12+1+":"+String(e).padStart(2,"0")+(t<12?" ص":" م")},jc=new Image;jc.src="assets/map.webp";var hf=null;function Hm(i,t,e,n,s,r,a){i.setTransform(1,0,0,1,0,0),i.fillStyle="#1c5a6a",i.fillRect(0,0,t,t),i.translate(t/2,t/2),i.rotate(r),a?i.translate(-t/2,-t/2):i.translate(-(e+512)*s,-(n+512)*s),jc.complete&&jc.width&&i.drawImage(jc,0,0,1024*s,1024*s);let o=f=>(f+512)*s,l=f=>(f+512)*s;(N.mark||N.way&&{x:N.way[0],z:N.way[1]})&&(hf=N.path,hf&&(i.strokeStyle="#ffb84a",i.lineWidth=a?t/180:7,i.lineJoin="round",i.beginPath(),hf.forEach((f,d)=>d?i.lineTo(o(f[0]),l(f[1])):i.moveTo(o(f[0]),l(f[1]))),i.stroke()));let h=(f,d,m,x,p)=>{i.save(),i.translate(o(f),l(d)),i.rotate(-r),i.fillStyle=x,i.beginPath(),i.arc(0,0,m,0,7),i.fill(),i.lineWidth=m*.22,i.strokeStyle="#0c1f26",i.stroke(),p&&(i.fillStyle="#0c1f26",i.font=`800 ${m*1.35}px Changa`,i.textAlign="center",i.textBaseline="middle",i.fillText(p,0,m*.1)),i.restore()},u=a?t/62:11;if(a){i.font=`800 ${t/34}px Changa`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";for(let[f,d,m]of Vr){let[x,p]={الساحة:[0,-56],الشرطة:[-22,-44],المعرض:[22,-52],الكازية:[34,-12],القهوة:[-14,0],الدولاب:[-6,26],المارينا:[60,2],البرج:[0,-48],سوبرماركت:[0,6]}[f]||[0,0];h(d,m,u*.32,"#fff8ec"),i.lineWidth=t/130,i.strokeStyle="#0c1f26",i.fillStyle="#fff8ec",i.strokeText(f,o(d+x),l(m+p+17)),i.fillText(f,o(d+x),l(m+p+17))}}a||h(304,152,u*.8,"#3fc1b8");for(let f of N.town.cops)h(f.x,f.z,u*.6,"#4a7dff");for(let f of N.veh)f.own==="us"&&h(f.x,f.z,u*.5,"#8be37a");N.way&&h(N.way[0],N.way[1],u*.8,"#ff6f7d"),N.mark&&h(N.mark.x,N.mark.z,u*.95,"#ffb84a","!"),h(N.q.x,N.q.z,u*.7,N.q.k==="l"?"#ff8fae":"#6bb8ff"),i.save(),i.translate(o(N.p.x),l(N.p.z)),i.rotate(Math.PI-N.p.h),i.fillStyle="#fff",i.strokeStyle="#0c1f26",i.lineWidth=u*.2,i.beginPath(),i.moveTo(0,-u),i.lineTo(u*.72,u*.8),i.lineTo(0,u*.42),i.lineTo(-u*.72,u*.8),i.closePath(),i.fill(),i.stroke(),i.restore()}var On=9,Kc=[0,0],nh="",uf=0,ff=()=>JSON.parse(Jt.get("hayat_hints")||"{}"),df={car:["الدائرة الخضرا دعسة، والحمرا بريك","العصا يمين وشمال للستيرنج"],plane:["امسكوا الأخضر لتسرعوا","لما تصيروا سريعين ارفعوا العصا لفوق بتطيروا"],boat:["الأخضر لقدام، والعصا للّف",""],swim:["العصا للسباحة","امسكوا اغطس لتنزلوا تحت المي"],dive:["افتحوا المظلة قبل ما توصلوا الأرض","العصا بتحركك بالهوا"],chute:["العصا يمين وشمال للّف","لتحت لتبطئوا قبل النزول"]},k1=()=>nh.endsWith(".goal")?"goal":"";function Es(i,t,e){let n=i+t+e;n!==nh&&(nh=n,document.querySelectorAll(".pu").forEach(s=>s.classList.remove("pu")),xi("#tut",!!i),xi("#fing",e==="look"),i&&(Lt("#tut").innerHTML=`${i}${t?`<small>${t}</small>`:""}`),e&&e!=="look"&&Lt(e)&&Lt(e).classList.add("pu"))}function rs(i){let t=N.p;if(Lt("#hud").classList.toggle("t1",On<2),pn.open||N.pose){Es("","","");return}if(On===0){Es("اسحب[/ي] العصا وامشي".replace("[/ي]",Ve==="l"?"ي":""),"شوي شوي للمشي، وللآخر لتسرع","#joy"),pt(t.x-Kc[0],t.z-Kc[1])>2&&(On=1,eh=0,ie.play("ding",.4));return}if(On===1){Es(Ve==="l"?"اسحبي إصبعك هون لتلفي الكاميرا":"اسحب إصبعك هون لتلف الكاميرا","على يمين الشاشة، بأي اتجاه","look"),eh>160&&(On=2,ie.play("ding",.4),pe[N.S.m]&&pn.call(pe[N.S.m]),Kc=[N.S.m,N.S.s]);return}if(On===2){if(N.S.m>0||t.mode==="car"){On=9,Jt.set("hayat_tut",1);return}nr.find(a=>a.big===1)?(Es("هذا الزر بيعمل الشي اللي قدامك","كل ما تقرّب من شي، بيطلع هون زره","#ac .big"),(uf+=i)>7&&(On=9,Jt.set("hayat_tut",1))):Es("امشي ورا الأسهم البرتقالية","هي بتوديك للمهمة، والمكتوب فوق بيقلك شو تعمل",""),N.p.mode==="busy"&&(On=9,Jt.set("hayat_tut",1));return}if(nr.find(r=>r.id==="goal")&&!ff().goal){if(Es("المكان بعيد؟ اضغطوا تاكسي","بيوصلكم فوراً لعند المهمة، أو امشوا ورا الأسهم","#ac .goal"),(rs.gt=(rs.gt||0)+i)>9){let r=ff();r.goal=1,Jt.set("hayat_hints",JSON.stringify(r))}return}let n=t.mode==="car"&&t.si===0&&N.getV(t.veh),s=n?n.t==="plane"?"plane":n.t==="boat"?"boat":"car":df[t.mode]?t.mode:"";if(s!==rs.k){rs.k=s,uf=0;let r=ff();rs.on=s&&!r[s],rs.on&&(r[s]=1,Jt.set("hayat_hints",JSON.stringify(r)))}rs.on&&(uf+=i)<6.5?Es(df[s][0],df[s][1],""):Es("","","")}var H1=(i,t)=>{if(!i)return null;for(let e=1;e<i.length;e++){let n=pt(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);if(t<=n){let s=t/n;return[i[e-1][0]+(i[e][0]-i[e-1][0])*s,i[e-1][1]+(i[e][1]-i[e-1][1])*s]}t-=n}return i[i.length-1]},Rm="";function Vm(i){let t=N.p,e=N.mark||N.way&&{x:N.way[0],z:N.way[1],y:N.W.ground(N.way[0],N.way[1])};if(Qc-=i,!e)N.path=null;else if(Qc<=0){Qc=.35;let l=t.mode==="car"&&N.getV(t.veh);N.path=wm(t,e,N.W.W,!!l),t.mode==="foot"&&(N.path=Tm(N.path,N.W,t))}let n=Lt("#tg"),s=e?pt(e.x-t.x,e.z-t.z):0,r=e&&s>5&&!N.pose;if(xi("#tg",r),r){let l=s>40?H1(N.path,t.mode==="car"?32:13):null,[c,h,u]=l?$t.toScreen(l[0],N.W.floor(l[0],l[1],t.y+1,1.5)+1.3,l[1]):$t.toScreen(e.x,e.y+2.3,e.z),f=(c+1)/2*Hi,d=(1-h)/2*vi,m=0,x=265,p=Hi-150,g=78,_=vi*.56;if(u||f<x||f>p||d<g||d>_){let y=Hi/2,E=vi/2,T=f-y,v=u?Math.max(Math.abs(d-E),vi*.2):d-E,S=Math.min((T>0?p-y:y-x)/Math.max(1,Math.abs(T)),(v>0?_-E:E-g)/Math.max(1,Math.abs(v)));f=y+T*S,d=E+v*S,m=Math.atan2(v,T)*57.3-90}n.style.transform=`translate(${f.toFixed(1)}px,${d.toFixed(1)}px)`,n.firstElementChild.style.transform=`rotate(${m.toFixed(0)}deg)`,n.lastElementChild.textContent=s<1e3?Math.round(s)+" م":""}let a=N.obj,o=a?a[0]+a[1]:"";o!==Rm&&(Rm=o,a&&On===9&&!pn.open&&!nh&&pn.big(a[1],a[0],2600))}var Qc=0,no=0,V1='<path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z"/>',xi=(i,t)=>Lt(i).classList.toggle("hide",!t);function Gm(i){no-=i;let t=N.p,e=t.mode==="car"?N.getV(t.veh):null;if(no>0)return;no=.1,Lt("#hud").classList.toggle("cine",!!N.pose||t.mode==="bed");let n=N.acts();nr=n,t.mode==="bed"&&Lt("#hud").classList.toggle("cine",N.q.mode==="bed");let s=n.map(h=>h.id+h.n+(h.big||0)).join("|");if(s!==Am){Am=s;let h=Lt("#ac");h.innerHTML="";for(let u of n.slice(0,4)){let f=document.createElement("button");f.textContent=u.n,u.big===1&&(f.className="big"),u.id==="goal"&&(f.className="goal"),u.id===k1()&&f.classList.add("pu"),u.big===2&&(f.className="lv",f.setAttribute("aria-label","لحظات الحب")),f.addEventListener("click",()=>{ie.play("tap");let d=nr.find(m=>m.id===u.id);d&&d.fn(),no=0}),h.appendChild(f)}}let r=e&&t.si===0,a=t.mode==="foot";xi("#bJ",a),xi("#bR",a||t.mode==="swim"),xi("#bG",r),xi("#bK",r),xi("#bH",r&&e.I.wb&&e.t!=="plane"),xi("#bU",t.mode==="swim"),Lt("#ac").classList.toggle("drv",!!r),xi("#sp",!!e),e&&(Lt("#kmh").textContent=Math.round(Math.abs(e.v)*3.6),Lt("#fu").style.width=(e.t==="plane"?e.thr:e.fuel)*100+"%"),Lt("#mo").textContent=N.S.money+" ليرة",Lt("#ck").innerHTML=`<b>${N.where()}</b>${km(N.hour())}`,[t.f,t.w,t.e].forEach((h,u)=>Lt("#n"+u).style.width=h+"%");let o=N.obj;Lt("#ob b").textContent=o?o[0]:"",Lt("#ob span").textContent=o?o[1]:"";let l=N.mark;Lt("#ob em").textContent=o?o[2]!==void 0?Math.floor(o[2]/60)+":"+String(Math.floor(o[2]%60)).padStart(2,"0"):l&&pt(l.x-t.x,l.z-t.z)>12?Math.round(pt(l.x-t.x,l.z-t.z))+" م":"":"";let c=N.wanted;xi("#wl",!!c),c&&(Lt("#wl").innerHTML=[0,1,2].map(h=>`<svg viewBox="0 0 24 24" class="${h<c.n?"y":""}">${V1}</svg>`).join("")+`<span>${c.t>2?"اختفوا كمان "+Math.max(0,Math.ceil(20-c.t)):c.who===Ve?"الشرطة شايفتك":"الشرطة ورا "+ye[c.who]}</span>`),Lt("#who .dot").classList.toggle("on",!N.solo),Lt("#who span:last-child").textContent=N.solo?ye[N.q.k]+" (الكمبيوتر)":ye[N.q.k],N.way&&pt(N.way[0]-t.x,N.way[1]-t.z)<14&&(N.way=null),Hm(Lt("#mm").getContext("2d"),224,t.x,t.z,e?.95:1.5,N.camYaw-Math.PI,0)}Lt("#mmb").onclick=()=>pn.map();Lt("#bP").onclick=()=>{ie.play("tap"),pn.phone()};Lt("#bO").onclick=()=>{ie.play("tap"),pn.opts()};var Cm=0,Qa=60,ki=0,pf=0,to=0;function G1(){let i=N.p,t=i.mode==="car"&&N.getV(i.veh),e=$t.cp,n=0;if(N.wanted)for(let o of N.town.cops)n=Math.max(n,1-pt(o.x-e.x,o.z-e.z)/130);let s=N.W.ground(e.x,e.z),r=i.mode==="dive"?1:i.mode==="chute"?.35:t?st(pt(t.vx,t.vz)/60,0,.7):e.y>30?.3:.03,a=N.hour();ie.frame({eng:t?{r:st(Math.abs(t.v)/(wn[t.t].vm||50),0,1)*(t.I.wb&&t.t!=="plane"?.45+.55*(Math.abs(t.v)/11%1):1),t:t.t==="plane"?t.thr:i.si===0?Math.max(0,Bm().t):.3,plane:t.t==="plane",boat:t.t==="boat"}:null,sea:st(1.1-s/6,.12,1)*(e.y<30?1:.2),wind:r,siren:n,music:N.pose&&"dance propose kiss".includes(N.pose.n)?1:i.mode==="wheel"||i.mode==="bed"?.6:t?.35:0,waltz:!!N.pose,bird:a>6&&a<18,cricket:a>19||a<5})}function W1(){let i=N.pose;if(!i||i.n!=="selfie"){pf=0;return}if(!pf&&N.now()-i.t0>2.4){pf=1;try{let t=document.createElement("canvas");t.width=480,t.height=270;let e=Lt("#c"),n=Math.min(e.width/16,e.height/9),s=n*16,r=n*9;t.getContext("2d").drawImage(e,(e.width-s)/2,(e.height-r)/2,s,r,0,0,480,270);let a=JSON.parse(Jt.get("hayat_pics")||"[]");a.unshift(t.toDataURL("image/jpeg",.82)),Jt.set("hayat_pics",JSON.stringify(a.slice(0,12)));let o=Lt("#fd");o.style.cssText="background:#fff;opacity:.85;transition:none",setTimeout(()=>o.style.cssText="",90),ie.play("ding",.3),N.toast("انحفظت بالصور")}catch{}}}function Wm(i){mf+=st(gf-Lm-mf,-i*4,i*(gf?1.8:4)),N.update(i,Bm()),N.tick(i)}function qm(i){Pm=requestAnimationFrame(qm);let t=Math.min(.1,(i-Cm)/1e3||.016);if(Cm=i,!Rs){N.t+=t,$t.menu(N,t);return}to&&(to=0,$t.size(Hi,vi)),Wm(Math.min(t,.066)),$t.frame(N,Math.min(t,.066)),W1(),rs(t),Vm(t),Gm(t),G1(),Em>0&&(Em-=t)<=0&&(ih(),window.__diag("hayat",`v2 ok lvl ${ti} fps ${Math.round(Qa)} ${Hi}x${vi} pr ${$t.pr.toFixed(2)}`)),Qa+=(1/Math.max(t,.004)-Qa)*.03,ki=Qa<34?ki+t:Qa>52?ki-t*.5:ki,ki>5&&ti>0&&$t.pr<.95?(ti--,Jt.set("hayat_g",ti),$t.setLevel(ti),$t.pr=.9,to=1,ki=0,N.toast("خففنا الرسم حتى يصير التحكم أنعم")):ki>4&&$t.pr>.62?($t.pr=Math.max(.6,$t.pr*.87),to=1,ki=0):ki<-14&&$t.pr<$t.want&&($t.pr=Math.min($t.want,$t.pr*1.08),to=1,ki=0)}function Xm(i){let t=Lt("#menu"),e=Ve&&ye[Ve],n=i||N.S;t.firstElementChild.innerHTML=`<h1>حياتنا</h1><p>${Ve?n.v?`أهلاً ${e}. ${n.m<pe.length?"وقفتوا عند «"+pe[n.m].n+"»":"القصة خلصت، والحياة مكملة"}`:`أهلاً ${e}. مدينة صغيرة على البحر، وبيت جديد إلكم الاثنين`:"مين عم يلعب؟"}</p>${Ve?'<button class="go" id="gs">يلا عالمدينة</button><p id="ps" style="margin-top:9px"></p>':'<div class="rw"><button class="go" data-m="h">حمود</button><button class="go" data-m="l">لولو</button></div>'}<a class="hm" href="../">كل الألعاب</a>`,t.classList.remove("hide");let s=Lt("#gs");s&&(s.onclick=Zm),t.querySelectorAll("[data-m]").forEach(r=>r.onclick=()=>{Ve=r.dataset.m,Jt.set("mk_me",Ve),Jm().then(Xm)}),Ym()}function Ym(){let i=Lt("#ps");i&&(i.innerHTML=io?`<span class="dot ${Ye&&Ye.online()?"on":""}"></span>${Ye&&Ye.online()?ye[Ve==="h"?"l":"h"]+" هون، يلا سوا":ye[Ve==="h"?"l":"h"]+(Ve==="h"?" مش فاتحة اللعبة، الكمبيوتر بيلعب مكانها":" مش فاتح اللعبة، الكمبيوتر بيلعب مكانه")}`:"بدون رابطكم الخاص بتلعب لحالك بس")}var xf={};async function Jm(){if(!Ve)return null;let i=null,t=JSON.parse(Jt.get("hayat_save_"+(io?"r":"s"))||"null");return io&&window.supabase&&!Ye&&(Ye=new qc(io,Ve,{msg:(e,n)=>{if(e==="in"){xf.o=1,vf(),n||Ye.send("in",1);return}if(e==="ride"){Rs&&pn.ride(n);return}Rs&&!N.solo&&N.msg(e,n)},online:e=>{e?Rs&&Ye.send("in",0):xf.o=0,vf(),Ym()}}),N.net=Ye,i=await Ye.load("hayat/save")),(!i||t&&t.v>i.v)&&(i=t||i),N.sv=i,i}function vf(){!Rs||!Ye||N.online(!!(Ye.online()&&xf.o))}function Zm(){ie.unlock(),B1(),Lt("#menu").classList.add("hide"),N.begin(Ve,N.sv),Ye&&Ve==="l"&&Object.defineProperty(N,"off",{get:()=>Ye.off||0,set(){}}),ts("h1"),Rs=!0,Lt("#hud").classList.remove("hide"),$t.cut=1,$t.yaw=N.p.h,$t.pit=.15,Ye&&(Ye.send("in",0),vf());for(let i=0;i<8;i++)setTimeout(()=>ts("n"+i).catch(()=>{}),1500+i*500);N.startStep(),On=Jt.get("hayat_tut")?9:0,Kc=[N.p.x,N.p.z],pe[N.S.m]&&!_f&&On===9&&setTimeout(()=>pn.call(pe[N.S.m]),1500)}async function q1(){Im();let i=0,t=()=>{i++,Lt("#ldb").style.width=Math.min(100,i*11)+"%"};ie.vol=Jt.get("hayat_vol")===null?1:+Jt.get("hayat_vol"),ie.music=Jt.get("hayat_mus")===null?1:+Jt.get("hayat_mus"),await $t.load("assets/",t);let e=(r,a="")=>{let o=Lt("#fd");o.textContent=a,o.classList.add("on"),setTimeout(()=>{r(),$t.cut=1,$t.yaw=N.p.h,setTimeout(()=>o.classList.remove("on"),a?700:250)},480)},n=(r,a,o)=>{let l=0,c=0;if(o){let h=$t.cp,u=o.x-h.x,f=o.z-h.z;l=pt(u,f,o.y-h.y),c=st(-(u*Math.cos(N.camYaw)-f*Math.sin(N.camYaw))/Math.max(6,l),-1,1)*.7}ie.play(r,a/(1+l*.07),c)};N=window.__g=new Oc({W:$t.W,models:$t.models,crowd:$t.crowd,ui:pn,fade:e,snd:n,save:(r,a)=>{Jt.set("hayat_save_"+(io?"r":"s"),JSON.stringify(r)),a&&Ye&&Ye.save("hayat/save",r)}}),N.town.fill(16,20,[N.P.h,N.P.l]),await Promise.all([ts("h1"),ts("l1")]),t();let s=await Promise.race([Jm(),new Promise(r=>setTimeout(()=>r(null),6e3))]);Lt("#ld").style.opacity=0,setTimeout(()=>Lt("#ld").remove(),700),Xm(s),window.__view=$t,window.__step=(r,a=1)=>{for(let o=0;o<a;o++)Wm(r)},window.__draw=(r=.033)=>{$t.frame(N,r),rs(r),Qc=0,Vm(r),no=0,Gm(1)},window.__start=Zm,Cs.has("noloop")||(Pm=requestAnimationFrame(qm)),window.__ok=1}document.addEventListener("visibilitychange",()=>{document.hidden&&N&&Rs&&N.store()});q1().catch(i=>{console.error(i),window.__diag("hayat-err",String(i&&i.stack||i).slice(0,300)),Lt("#ldm").textContent="صار خطأ بفتح اللعبة: "+(i&&i.message||i)});})();
