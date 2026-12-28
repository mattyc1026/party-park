// How each Party Park character gets around: six frames of travel, then a second party pose and a second way of standing
import {PO} from './chars.js';import {PARK as _} from './park-chars.js';import {buildChar} from './chars.js';import {X} from './park-chars.js';
import {M,sph,cone,G,at,THREE,PI} from './kit.js';import {rocket} from './park-chars3.js';
const N=i=>(i+.5)/6;const S=Math.sin,C=Math.cos,T=PI*2;
const FL=()=>M('#ffb020',{e:1.6,ec:'#ff7a10'}),FW=()=>M('#fff3b0',{e:1.8,ec:'#ffe060'});
// a normal stride: legs and arms swing against each other
const step=(n,{leg=.6,arm=.5,a=.35,b=.35,lean=.08,roll=.05,yaw=.75,bob=.05,t=.05,f=0,p='idle'}={})=>{const s=S(n*T),c=C(n*T);return{p,po:{a,b,l:-leg*s,k:leg*s,t:t*s,f},x:{ax:[-arm*-s,-arm*s]},yaw,lean,roll:roll*s,y:bob*Math.abs(c)};};
const W={
 // crouch, spring, stretch, tuck, reach, squash
 frog:i=>{const k=[
  {kn:[.56,.8,.36],ft:[.4,.42,.02],y:-.36,lean:.16,ax:-.5,a:.5},{kn:[.34,.52,-.08],ft:[.3,.02,-.3],y:.06,lean:.3,ax:.7,a:.5},{kn:[.3,.5,-.3],ft:[.36,.12,-.72],y:.1,lean:.42,ax:-1.6,a:.7},{kn:[.52,.72,.2],ft:[.46,.3,-.24],y:.12,lean:.1,ax:-1.2,a:1.0},{kn:[.44,.74,.44],ft:[.4,.24,.44],y:.08,lean:-.12,ax:-.8,a:.9},{kn:[.6,.86,.34],ft:[.42,.52,.06],y:-.37,lean:.2,ax:.2,a:.6}][i];return{p:i===2||i===3?'hop':'idle',po:{a:k.a,b:k.a,l:0,k:0,t:0,f:0},x:{kn:[k.kn,k.kn],ft:[k.ft,k.ft],ax:[k.ax,k.ax]},yaw:.8,lean:k.lean,roll:0,y:k.y};},
 // floats along on a jetpack
 cat:i=>{const n=N(i),s=S(n*T);return{p:i%3===1?'hop':'idle',po:{a:.75+.15*s,b:.95-.15*s,l:0,k:0,t:.04*s,f:0},x:{z:[.75+.25*s,.45-.25*s,.18,.1],ax:[.5+.3*s,.5-.3*s]},yaw:.8,lean:.42+.05*s,roll:.06*s,y:.16+.07*s,add:()=>[-1,1].map(d=>[cone(.15,.6+.2*((i+(d>0))%2),FL(),[d*.22,.4-.06*((i+(d>0))%2),-.92],[PI+.5,0,0]),cone(.08,.36,FW(),[d*.22,.47,-.84],[PI+.5,0,0])])};},
 // a slow, wide saddle walk
 cactus:i=>step(N(i),{leg:.62,arm:.3,a:.45,b:.45,lean:-.08,roll:.16,yaw:.6,bob:.05,t:.1}),
 // flies
 drake:i=>{const s=S(N(i)*T);return{p:'hop',po:{a:.8,b:.8,l:.75,k:.6,t:0,f:0},x:{w:-.35+.75*s},yaw:.85,lean:.3,roll:0,y:.14-.09*s};},
 // slides along on stiff legs, arms doing the robot
 djbot:i=>{const h=[[2.2,.2],[1.57,.6],[.5,1.0],[.2,2.2],[.6,1.57],[1.0,.5]][i],s=S(N(i)*T);return{p:'idle',po:{a:h[0],b:h[1],l:.5*s,k:-.5*s,t:.12*Math.sign(s||1),f:0},x:{},yaw:-.75,lean:-.1,roll:0,y:.02};},
 // one good leg and a peg
 parrot:i=>{const n=N(i),s=S(n*T);return{p:'idle',po:{a:.5+.35*Math.max(0,s),b:.5+.45*Math.max(0,-s),l:.7*s,k:-.55*s,t:-.08*s,f:0},x:{ax:[-.4*s,.4*s]},yaw:.7,lean:.1,roll:s>0?.24*s:.07*s,y:.09*Math.max(0,-s)};},
 // swims
 mermaid:i=>{const n=N(i)*T,w=(k)=>.17*S(n-k);return{p:i%3===0?'hop':'idle',po:{a:[2.7,2.2,1.4,.7,1.5,2.2][i],b:[1.4,.7,1.5,2.2,2.7,2.2][i],l:0,k:0,t:0,f:-.62},x:{pts:[[0,.98,0],[.0,.74,.02+w(0)],[0,.5,w(.9)],[0,.26,1.35*w(1.8)],[0,.0,1.9*w(2.7)]]},yaw:.72,lean:.6,roll:0,y:.36+.05*S(n)};},
 // a runway strut
 diva:i=>{const f=step(N(i),{leg:.62,arm:.9,a:.4,b:1.05,lean:.02,roll:.13,yaw:.62,bob:.05,t:-.12});f.x.ax[1]=0;return f;},
 // never stops dancing
 disco:i=>{const h=[[2.6,.3],[2.2,.8],[1.2,1.2],[.3,2.6],[.8,2.2],[1.2,1.2]][i],s=S(N(i)*T);return{p:i===0||i===3?'win':'idle',po:{a:h[0],b:h[1],l:.45*s,k:-.45*s,t:.1*s,f:0},x:{},yaw:.35+.55*C(N(i)*T),lean:.02,roll:.14*s,y:.05*Math.abs(s)};},
 // low and fast on eight wheels
 derby:i=>{const s=S(N(i)*T);return{p:'idle',po:{a:.5,b:.5,l:-.12-.6*s,k:-.12+.6*s,t:.06*s,f:0},x:{ax:[-.9*-s,-.9*s]},yaw:.95,lean:.42,roll:.12*s,y:-.05+.02*Math.abs(s)};},
 // staggers along, sure that every step is her last
 possum:i=>{const s=S(N(i)*T),c=C(N(i)*T);return{p:'idle',po:{a:.95+.35*c,b:.4,l:-.55*s,k:.55*s,t:.1*s,f:-.12},x:{ax:[.35*s,0]},yaw:.6,lean:-.08+.13*c,roll:.21*s,y:.02*Math.abs(c)};},
 // cartwheels
 guac:i=>({p:'hop',po:{a:2.2,b:2.2,l:0,k:0,t:0,f:0},x:{sp:.55},yaw:.28,lean:0,roll:-i/6*T,y:.17,hip:1.13,s:.84}),
 // sound asleep on a rocket scooter
 sloth:i=>{const s=S(N(i)*T);return{p:'idle',po:{a:.32,b:.32,l:-1.15+.06*s,k:-1.15-.06*s,t:0,f:0},x:{sleep:1,ax:[-1.05,-1.05]},yaw:1.0,lean:.02+.03*s,roll:.05*s,y:.03*Math.abs(s),s:.86,ride:i};},
 // a showman's walk
 afro:i=>{const f=step(N(i),{leg:.58,arm:.5,a:.4,b:.8,lean:-.04,roll:.09,yaw:.62,bob:.05,t:.06});f.x.spark=1;return f;},
 // kicks and twirls on those long legs
 flam:i=>{const K=[[null,[[.12,1.0,.42],[.1,1.02,.88]]],[[[-.12,.6,.1],[-.13,.18,.12]],[[.13,.7,.32],[.14,.34,.1]]],[[[-.13,.66,.26],[-.14,.28,.02]],[[.13,.58,.02],[.14,.17,-.06]]],[[[-.12,1.0,.42],[-.1,1.02,.88]],null],[[[-.13,.7,.32],[-.14,.34,.1]],[[.12,.6,.1],[.13,.18,.12]]],[[[-.13,.58,.02],[-.14,.17,-.06]],[[.13,.66,.26],[.14,.28,.02]]]][i],s=S(N(i)*T);return{p:i%3?'idle':'hop',po:{a:i%3?.6:1.5,b:i%3?.6:1.5,l:0,k:0,t:.08*s,f:0},x:{leg:K},yaw:.72+.35*s,lean:-.03,roll:.08*s,y:.03*Math.abs(s)};},
};
const win2={possum:{a:2.0,b:2.9,t:-.14},guac:{a:1.7,b:2.9,t:-.12},sloth:{a:2.0,b:2.9,t:-.12},afro:{a:1.6,b:2.9,t:-.1},flam:{a:1.9,b:2.9,t:-.12},frog:{a:2.0,b:2.9,t:-.16},cat:{a:2.0,b:2.9,t:-.14},cactus:{a:1.2,b:2.9,t:-.16},drake:{a:2.9,b:2.0,t:-.14},djbot:{a:.3,b:2.9,t:-.12},parrot:{a:2.9,b:1.5,t:-.14},mermaid:{a:2.0,b:2.9,t:-.16},diva:{a:.5,b:2.8,t:-.18},disco:{a:.4,b:2.7,t:-.14},derby:{a:2.9,b:1.8,t:-.14}};
export function walkFrame(id,i){let f;
  if(i<6)f=W[id](i);else if(i===6){const w=win2[id];f={p:'win',po:{l:-.12,k:.12,f:-.1,...w},x:id==='drake'?{w:-.25}:id==='flam'?{leg:[[[-.4,.96,.26],[-.8,1.08,.3]],null]}:{},yaw:.2,lean:0,roll:w.t*.5,y:id==='cat'?.12:0,s:id==='sloth'?.82:id==='drake'||id==='djbot'||id==='disco'||id==='guac'?.94:1};}
  else f={p:'idle',po:{...PO.idle,a:.52,b:.52,t:.1,f:-.05},x:id==='drake'?{w:.15}:id==='possum'?{nobrow:1}:id==='sloth'?{sleep:1}:{},yaw:-.22,lean:0,roll:0,y:0};
  const o=PO[f.p];PO[f.p]={...f.po};Object.assign(X,f.x);let c;try{c=buildChar(id,f.p);}finally{PO[f.p]=o;for(const k in X)delete X[k];}
  if(f.add)for(const a of f.add().flat())c.add(a);
  const fit={frog:.97}[id]||1,g=new THREE.Group(),in1=new THREE.Group();c.scale.multiplyScalar((f.s||1)*fit);
  // lean from the hips, so a tilt does not slide the feet away
  const hip=f.hip||(id==='mermaid'?.9:.7);if(f.ride!=null){c.position.set(0,.36,-.12);const b=G(c);c=G(b,rocket(f.ride));c.scale.setScalar(.92);}c.position.y-=hip;in1.add(c);in1.rotation.set(f.lean,0,f.roll);in1.position.y=hip+f.y;g.add(in1);g.rotation.y=f.yaw;return g;}
