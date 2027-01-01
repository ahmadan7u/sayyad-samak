/* key poses drawn by hand: where every limb points. Arms are given in the chest's own space, legs in the hips'. x to his left, y up, z ahead */
import * as THREE from 'three';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=THREE.Quaternion,E=(x=0,y=0,z=0)=>new Q().setFromEuler(new THREE.Euler(x,y,z,'YXZ'));
const frame=(u,n)=>{n=n.clone().addScaledVector(u,-n.dot(u)).normalize();return new THREE.Matrix4().makeBasis(u,n,V().crossVectors(u,n))};
/** spec: {hip:[pitch,yaw,roll], y: how much lower the hips are, z, sp:[each of 3 spine bones pitch], tw: chest turn, neck, head:[..], LA:[upper,fore,(hand)], RA, LL:[thigh,shin,(toe pitch)], RL} */
export function make(rig,s){const P=rig.pose(),I=rig.I;for(const q of P.q)q.identity();P.r.set(s.x||0,-(s.y||0),s.z||0);const hip=E(...(s.hip||[0,0,0]));P.q[I.Hips].copy(hip);const sp=s.sp||0,tw=s.tw||0,sd=s.side||0;for(const b of['Spine','Spine1','Spine2'])P.q[I[b]].copy(E(sp,tw/3,sd/3));P.q[I.Neck].copy(E(...(s.neck||[0,0,0])));P.q[I.Head].copy(E(...(s.head||[0,0,0])));
  const ih=s.wl?hip.clone().invert():null;const limb=(a,b,c,up,lo,n0,flat,par,leg)=>{const u0=rig.off[I[b]].clone().normalize(),f0=rig.off[I[c]].clone().normalize();const U=V(...up).normalize(),L=V(...lo).normalize();if(leg&&ih){/* legs drawn as they stand in the world */U.applyQuaternion(ih);L.applyQuaternion(ih)}let N=V().crossVectors(U,L);if(N.length()<.12)N.copy(flat);N.normalize();const rest=n0||V().crossVectors(u0,f0).normalize();
    const A=new Q().setFromRotationMatrix(frame(U,N).multiply(frame(u0,rest).transpose()));/* how much the hinge is bent at rest */const fr=Math.atan2(V().crossVectors(u0,f0).dot(rest),u0.dot(f0)),fl=Math.atan2(V().crossVectors(U,L).dot(N),U.dot(L));const B=new Q().setFromAxisAngle(rest,fl-fr);const pi=par.clone().invert();P.q[I[a]].copy(pi.multiply(A));P.q[I[b]].copy(B)};
  for(const [S,g] of[['Left',1],['Right',-1]]){const a=s[S[0]+'A'],l=s[S[0]+'L'];const sh=E(0,0,g*(a&&a[3]||0));P.q[I[S+'Shoulder']].copy(sh);if(a){limb(S+'Arm',S+'ForeArm',S+'Hand',[a[0][0]*g,a[0][1],a[0][2]],[a[1][0]*g,a[1][1],a[1][2]],null,V(-1,0,0),sh);if(a[2])P.q[I[S+'Hand']].copy(E(a[2][0],a[2][1]*g,a[2][2]*g))}if(l){limb(S+'UpLeg',S+'Leg',S+'Foot',[l[0][0]*g,l[0][1],l[0][2]],[l[1][0]*g,l[1][1],l[1][2]],V(1,0,0),V(1,0,0),new Q(),1);P.q[I[S+'Foot']].copy(E(l[2]||0,0,0));if(l[3])P.q[I[S+'ToeBase']].copy(E(l[3],0,0))}}
  return P}
export const KEY={
 // the instant he lets go: chest open, arms wide, one knee up
 open:{hip:[-.12,0,0],sp:-.13,neck:[.10,0,0],head:[.12,0,0],LA:[[.90,.18,-.30],[.72,.62,.10],[.2,0,.2],.18],RA:[[.86,.42,-.18],[.62,.76,.14],[.2,0,.2],.22],LL:[[.10,-.30,.95],[.04,-.90,-.42],.55],RL:[[.10,-.93,-.34],[.03,-.72,-.70],.75]},
 // long glide: arms swept back, legs long
 dive:{hip:[.10,0,0],sp:-.07,neck:[-.22,0,0],head:[-.34,0,0],LA:[[.46,-.66,-.60],[.30,-.70,-.64],[-.1,0,0],0],RA:[[.42,-.70,-.58],[.26,-.74,-.62],[-.1,0,0],0],LL:[[.07,-.985,-.10],[.02,-.97,-.24],.85],RL:[[.07,-.93,.32],[.02,-.90,-.43],.75]},
 tuck:{hip:[.30,0,0],sp:.24,neck:[.22,0,0],head:[.28,0,0],LA:[[.36,-.70,.62],[-.10,-.56,.82],[0,0,0],0],RA:[[.36,-.70,.62],[-.10,-.56,.82],[0,0,0],0],LL:[[.16,-.02,.98],[.03,-.86,-.52],.5],RL:[[.16,.06,.98],[.03,-.84,-.54],.5]},
 twist:{hip:[0,0,0],sp:-.05,neck:[0,.2,0],head:[0,.35,0],LA:[[.30,-.62,.72],[-.75,-.10,.66],[0,0,0],0],RA:[[.30,-.70,.64],[-.72,.10,.68],[0,0,0],0],LL:[[.03,-.98,.10],[-.02,-.98,-.16],.8],RL:[[.05,-.97,-.05],[-.04,-.96,-.28],.8]},
 // the ground is near: legs long, knees soft, arms out for balance
 near:{hip:[.10,0,0],sp:.07,neck:[.02,0,0],head:[.06,0,0],LA:[[.60,-.70,-.18],[.50,-.24,.66],[0,0,0],0],RA:[[.62,-.62,-.32],[.44,-.10,.62],[0,0,0],0],LL:[[.17,-.70,.68],[.03,-.95,-.26],.12],RL:[[.15,-.90,.34],[.03,-.86,-.46],.24]},
 // the landing everybody knows: one knee, one fist, the other arm high behind
 three:{y:.50,z:.02,wl:1,hip:[.70,.14,.06],sp:.15,tw:.16,side:.30,neck:[-.42,-.14,-.10],head:[-.52,-.22,-.10],LA:[[.74,-.02,-.68],[.56,.40,-.72],[.1,0,0],.12],RA:[[.10,-.93,.36],[-.10,-.98,.10],[0,0,0],-.05],LL:[[.44,.24,.87],[-.02,-.995,-.08],0],RL:[[.34,-.80,.30],[.05,-.02,-1],.75,-.75]},
 crouch:{y:.36,z:-.02,hip:[.40,0,0],sp:.14,neck:[-.24,0,0],head:[-.30,0,0],LA:[[.62,-.55,-.55],[.40,-.40,.82],[0,0,0],0],RA:[[.62,-.55,-.55],[.40,-.40,.82],[0,0,0],0],LL:[[.30,-.36,.88],[.04,-.86,-.50],-.10],RL:[[.26,-.58,.77],[.04,-.80,-.60],-.05]},
 // three moments of a swing: falling in with the legs gathered behind, stretched at the bottom, kicked up in front
 sw0:{hip:[.18,0,0],sp:-.10,neck:[-.10,0,0],head:[-.10,0,0],LA:[[.62,-.50,-.60],[.50,-.20,-.30],[0,0,.1],0],RA:[[.10,.97,.10],[.02,.99,.10],[0,0,0],.25],LL:[[.10,-.88,.46],[.03,-.42,-.90],.6],RL:[[.10,-.95,-.10],[.03,-.30,-.95],.7]},
 sw1:{hip:[-.02,0,0],sp:-.09,neck:[0,0,0],head:[.02,0,0],LA:[[.78,-.46,-.42],[.66,-.28,.12],[0,0,.1],0],RA:[[.10,.97,.10],[.02,.99,.10],[0,0,0],.25],LL:[[.07,-.97,.22],[.02,-.98,-.14],.8],RL:[[.07,-.99,-.05],[.02,-.93,-.36],.85]},
 sw2:{hip:[-.30,0,0],sp:.06,neck:[.16,0,0],head:[.18,0,0],LA:[[.84,-.30,-.20],[.62,.10,.62],[0,0,.1],0],RA:[[.10,.97,.10],[.02,.99,.10],[0,0,0],.25],LL:[[.12,-.22,.97],[.03,-.72,.55],.6],RL:[[.10,-.62,.78],[.03,-.94,-.20],.7]},
 // both boots on the wall, knees taking the hit
 wall:{hip:[-.42,0,0],sp:.18,neck:[.16,0,0],head:[.10,0,0],LA:[[.60,-.34,.60],[.24,.30,.90],[-.6,0,0],0],RA:[[.60,-.50,.52],[.30,.10,.92],[-.5,0,0],0],LL:[[.22,.12,.97],[.04,-.62,.60],-.5],RL:[[.20,-.16,.97],[.04,-.70,.52],-.4]},
 // pulled along his own line, then boots first
 zip0:{hip:[.16,0,0],sp:-.10,neck:[-.24,0,0],head:[-.34,0,0],LA:[[.30,.40,.86],[-.20,.55,.80],[0,0,0],.12],RA:[[.12,.62,.78],[.02,.60,.80],[0,0,0],.16],LL:[[.10,-.95,-.28],[.03,-.62,-.78],.7],RL:[[.08,-.985,.10],[.03,-.86,-.50],.7]},
 zip1:{hip:[-.30,0,0],sp:.16,neck:[.16,0,0],head:[.12,0,0],LA:[[.72,-.52,-.46],[.55,-.10,.40],[0,0,0],0],RA:[[.62,-.60,-.50],[.40,-.45,.55],[0,0,0],0],LL:[[.16,.02,.98],[.05,-.82,-.40],-.1],RL:[[.05,-.10,.99],[.02,-.10,.99],-.35]},
 // dragged by the chest: arms and legs come after
 yank:{hip:[.10,0,0],sp:-.13,neck:[-.10,0,0],head:[-.26,.10,0],LA:[[.72,-.10,-.68],[.52,-.10,-.84],[0,0,0],.05],RA:[[.62,.16,-.76],[.44,.06,-.90],[0,0,0],.08],LL:[[.16,-.90,-.40],[.05,-.62,-.78],.7],RL:[[.18,-.985,.02],[.05,-.80,-.60],.6]},
 // guard up, ready to fight
 guard:{y:.06,hip:[.06,-.35,0],sp:.05,tw:.10,neck:[-.04,.16,0],head:[-.02,.14,0],LA:[[.30,-.66,.62],[-.16,.62,.70],[0,0,0],0],RA:[[.34,-.86,.30],[-.22,.62,.64],[0,0,0],0],LL:[[.16,-.93,.32],[.02,-.97,-.22],0],RL:[[.16,-.95,-.20],[.02,-.90,-.42],0]},
};
export const bank=rig=>{const o={};for(const k in KEY)o[k]=make(rig,KEY[k]);return o};
