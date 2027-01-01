import * as THREE from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {PX} from './world.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
function bvh(d){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(d.v),3));g.setIndex(new THREE.BufferAttribute(new Uint32Array(d.i),1));return new MeshBVH(g,{maxLeafSize:8,indirect:false})}
const seg=new THREE.Line3(),bx=new THREE.Box3(),t1=V(),t2=V(),t3=V(),ray=new THREE.Ray();
/** things that can be moved: a box or a barrel that stands on the ground. c middle, h half sizes, a turn */
export class Thing{constructor(o){Object.assign(this,{on:true},o);this.cs=Math.cos(this.a||0);this.sn=Math.sin(this.a||0);this.R=Math.hypot(this.h[0],this.h[2])}
  turn(a){this.a=a;this.cs=Math.cos(a);this.sn=Math.sin(a)}
  lx(x,z){return (x-this.c.x)*this.cs-(z-this.c.z)*this.sn}lz(x,z){return (x-this.c.x)*this.sn+(z-this.c.z)*this.cs}
  wx(x,z){return x*this.cs+z*this.sn}wz(x,z){return -x*this.sn+z*this.cs}
  cast(o,d,max){const ox=this.lx(o.x,o.z),oz=this.lz(o.x,o.z),oy=o.y-this.c.y,dx=d.x*this.cs-d.z*this.sn,dz=d.x*this.sn+d.z*this.cs,dy=d.y;let lo=-1e9,hi=1e9,n=null;const sl=(p,v,h,ax)=>{if(Math.abs(v)<1e-9){if(Math.abs(p)>h)hi=-1e9;return}let a=(-h-p)/v,b=(h-p)/v,s=-1;if(a>b){const q=a;a=b;b=q;s=1}if(a>lo){lo=a;n=[ax,s]}if(b<hi)hi=b};
    if(this.k){/* barrel: round */const r=this.h[0]*.95,A=dx*dx+dz*dz,B=ox*dx+oz*dz,C=ox*ox+oz*oz-r*r;if(A<1e-9){if(C>0)return null}else{const D=B*B-A*C;if(D<0)return null;const q=Math.sqrt(D);lo=(-B-q)/A;hi=(-B+q)/A;n=[3,0]}sl(oy,dy,this.h[1],1)}else{sl(ox,dx,this.h[0],0);sl(oy,dy,this.h[1],1);sl(oz,dz,this.h[2],2)}
    if(lo>hi||hi<0||lo>max)return null;const t=lo<0?0:lo;if(!n)return null;const N=V();if(n[0]==3){const x=ox+dx*t,z=oz+dz*t;N.set(this.wx(x,z),0,this.wz(x,z)).normalize()}else if(n[0]==1)N.set(0,n[1],0);else if(n[0]==0)N.set(this.wx(n[1],0),0,this.wz(n[1],0));else N.set(this.wx(0,n[1]),0,this.wz(0,n[1]));return{distance:t,point:V(o.x+d.x*t,o.y+d.y*t,o.z+d.z*t),normal:N,face:{normal:N},thing:this}}
  /** nearest way out for an upright line y0..y1 with radius r */
  out(x,z,y0,y1,r){const X=this.lx(x,z),Z=this.lz(x,z);if(Math.abs(X)>this.R+r||Math.abs(Z)>this.R+r)return null;const a=y0-this.c.y,b=y1-this.c.y,hy=this.h[1];const gap=a>hy?a-hy:b<-hy?b+hy:0;if(Math.abs(gap)>=r)return null;let dx,dz;
    if(this.k){const l=Math.hypot(X,Z)||1e-6,q=Math.max(0,l-this.h[0]*.95);dx=X/l*q;dz=Z/l*q}else{dx=X-Math.max(-this.h[0],Math.min(this.h[0],X));dz=Z-Math.max(-this.h[2],Math.min(this.h[2],Z))}
    const d=Math.hypot(dx,dz,gap);if(d>=r)return null;if(d>1e-5){const k=1/d;return{n:V(this.wx(dx,dz)*k,gap*k,this.wz(dx,dz)*k),dep:r-d}}
    const up=hy-a+r,ex=this.h[0]-Math.abs(X)+r,ez=this.h[2]-Math.abs(Z)+r;if(up<ex&&up<ez)return{n:V(0,1,0),dep:up};if(ex<ez){const s=Math.sign(X)||1;return{n:V(this.wx(s,0),0,this.wz(s,0)),dep:ex}}const s=Math.sign(Z)||1;return{n:V(this.wx(0,s),0,this.wz(0,s)),dep:ez}}}
export class Solid{
  constructor(W){const s=W.solid.map(bvh),r=W.ray.map(bvh);this.P=[{s:s[0],r:r[0],ox:0},{s:s[0],r:r[0],ox:-PX},{s:s[0],r:r[0],ox:PX},{s:s[1],r:r[1],ox:0,sq:1},{s:s[2],r:r[2],ox:0},{s:s[0],r:r[0],ox:-2*PX},{s:s[0],r:r[0],ox:2*PX}];for(const p of this.P){p.b=new THREE.Box3();p.s.getBoundingBox(p.b);p.b.min.x+=p.ox;p.b.max.x+=p.ox;p.b.expandByScalar(1)}
    this.T=[];(W.props||[]).forEach((p,i)=>{if(!p.r)return;for(const ox of(p.r[0]<3?[0,-PX,PX]:[0]))this.T.push(new Thing({i,ox,k:p.k,n:p.n,h:p.h,a:p.a,c:V(p.c[0]+ox,p.c[1],p.c[2]),l:p.l}))})}
  add(o){const t=new Thing(o);this.T.push(t);return t}
  near(p,r=2){return this.P.filter(q=>p.x>q.b.min.x-r&&p.x<q.b.max.x+r&&p.z>q.b.min.z-r&&p.z<q.b.max.z+r)}
  /** first hit of a ray; exact shapes unless soft */
  cast(o,d,max=60,soft=false,things=true){let best=null;for(const q of this.P){ray.origin.copy(o);ray.origin.x-=q.ox;ray.direction.copy(d);const h=(soft?q.s:q.r).raycastFirst(ray,THREE.DoubleSide,0,best?best.distance:max);if(h&&h.distance<=max&&(!best||h.distance<best.distance)){h.point.x+=q.ox;h.normal=h.face.normal.clone();if(h.normal.dot(d)>0)h.normal.negate();h.sq=q.sq;best=h}}
    if(things)for(const t of this.T){if(!t.on)continue;const x=t.c.x-o.x,y=t.c.y-o.y,z=t.c.z-o.z,m=best?best.distance:max,al=x*d.x+y*d.y+z*d.z,R=t.R+t.h[1];if(al<-R||al>m+R||x*x+y*y+z*z-al*al>R*R)continue;const h=t.cast(o,d,m);if(h)best=h}return best}
  /** push an upright capsule out of everything; feet at p. returns contacts */
  capsule(p,r,h,out,lift=0){out.length=0;for(let it=0;it<3;it++){let moved=false;for(const q of this.near(p)){seg.start.set(p.x-q.ox,p.y+lift+r,p.z);seg.end.set(p.x-q.ox,p.y+h-r,p.z);bx.makeEmpty();bx.expandByPoint(seg.start);bx.expandByPoint(seg.end);bx.min.addScalar(-r);bx.max.addScalar(r);
      q.s.shapecast({intersectsBounds:b=>b.intersectsBox(bx),intersectsTriangle:tr=>{const d=tr.closestPointToSegment(seg,t1,t2);if(d<r){const dep=r-d;const n=d>1e-5?t2.sub(t1).multiplyScalar(1/d):tr.getNormal(t2);const fn=tr.getNormal(V());if(n.dot(fn)<-.2)return false;seg.start.addScaledVector(n,dep);seg.end.addScaledVector(n,dep);bx.min.addScaledVector(n,dep);bx.max.addScaledVector(n,dep);out.push({n:n.clone(),p:t1.clone(),dep,fn});moved=true}return false}});
      p.x=seg.start.x+q.ox;p.y=seg.start.y-r-lift;p.z=seg.start.z}
      for(const t of this.T){if(!t.on||Math.abs(t.c.x-p.x)>2.5||Math.abs(t.c.z-p.z)>2.5)continue;const e=t.out(p.x,p.z,p.y+lift+r,p.y+h-r,r);if(e){p.addScaledVector(e.n,e.dep);out.push({n:e.n.clone(),p:V(p.x-e.n.x*r,p.y+.8,p.z-e.n.z*r),dep:e.dep,fn:e.n.clone(),thing:t});moved=true}}
      if(!moved)break}return out}
  /** how far a ball is inside something: adds the push to v */
  ball(c,r,push){let any=false;for(const q of this.near(c,1)){t1.set(c.x-q.ox+push.x,c.y+push.y,c.z+push.z);const h=q.r.closestPointToPoint(t1,{},0,r+.10);if(!h)continue;const g=q.r.geometry,ix=g.index.array,ps=g.attributes.position;const f=h.faceIndex*3;const a=V().fromBufferAttribute(ps,ix[f]),b=V().fromBufferAttribute(ps,ix[f+1]),e=V().fromBufferAttribute(ps,ix[f+2]);const n=b.sub(a).cross(e.sub(a)).normalize();t2.copy(t1).sub(h.point);const s=t2.dot(n);let d=t2.length();
      if(s>=-1e-4){if(d<r){t2.multiplyScalar(d>1e-5?(r-d)/d:0);push.add(t2);any=true}}else if(d<.10){push.addScaledVector(n,d+r);any=true}}
    for(const t of this.T){if(!t.on||Math.abs(t.c.x-c.x)>1.6||Math.abs(t.c.z-c.z)>1.6)continue;const e=t.out(c.x+push.x,c.z+push.z,c.y+push.y,c.y+push.y,r);if(e){push.addScaledVector(e.n,e.dep);any=true}}return any}
}
