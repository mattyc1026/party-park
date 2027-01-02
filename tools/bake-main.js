import {init,render,THREE,G,PI} from './kit.js';
import {ROSTER,EXTRA,POSES,buildChar} from './chars.js';import {PARK} from './park-chars.js';import './park-chars3.js';window.PARK=PARK;
init();
export function sprite(obj,w,h,span,cy,o={}){const s=new THREE.Scene();s.add(obj);const el=o.el??.2,d=20;const cam=new THREE.OrthographicCamera(-span*w/h/2,span*w/h/2,span/2,-span/2,.1,60);const cx=o.cx||0;
  cam.position.set(cx,cy+Math.sin(el)*d,Math.cos(el)*d);cam.lookAt(cx,cy,0);cam.updateMatrixWorld();const c=render(s,cam,w,h,{size:span*.8,center:[0,cy,0],passes:o.passes||20,sunI:2.7,skyI:1.5,envI:.6,fill:.5,...o});return c;}
// an outfit can be taller or wider than its picture: how much to shrink it (from the feet) so nothing is cut off
const room=(o,w,h,span,cy,m=.05)=>{o.updateMatrixWorld(true);const v=new THREE.Vector3(),C=Math.cos(.2),S=Math.sin(.2),X=span*w/h/2-m,T=span/2-m+cy*C;let k=1;const px=o.position.x,py=o.position.y;o.traverse(q=>{if(!q.isMesh||!q.geometry?.attributes?.position)return;const a=q.geometry.attributes.position,st=Math.max(1,a.count/900|0);for(let i=0;i<a.count;i+=st){v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld);const x=Math.abs(v.x-px),y=(v.y-py)*C-v.z*S;if(x>1e-3)k=Math.min(k,(X-Math.abs(px))/x);if(y>1e-3)k=Math.min(k,(T-py*C)/y);}});return k;};
window.chars=(list,poses,w,h,passes)=>{const c=document.createElement('canvas');c.width=w*poses.length;c.height=h*list.length;const g=c.getContext('2d');list.forEach((id,j)=>poses.forEach((p,i)=>{const o=buildChar(id,p);const big=id==='krampus'||id==='ringmaster';o.rotation.y=-.22;if(p==='hop')o.position.y=.08;o.scale.multiplyScalar(({frog:p==='hop'?.89:.97,djbot:p==='hop'?.92:1,parrot:p==='hop'?.89:1,disco:p==='hop'?.91:1,ringmaster:p==='hop'||p==='win'?.9:1,afro:p==='hop'?.84:p==='win'?.95:1,guac:p==='hop'?.94:1,sloth:p==='hop'?.81:p==='win'?.9:1,possum:p==='hop'?.94:1,flam:p==='hop'?.95:1})[id]||1);if(id==='ringmaster'&&(p==='hop'||p==='win'))o.position.x=-.16;if(window.OUT){const k=room(o,w,h,2.95,1.36);if(k<1){o.scale.multiplyScalar(k);console.log(id,p,k.toFixed(3));}}g.drawImage(sprite(o,w,h,big?3.7:2.95,big?1.6:1.36,{passes}),i*w,j*h);}));return c.toDataURL('image/png');};
import {buildItem,buildBig} from './items.js';import {ITEMS as ITEMS0,BIG} from '../src/names.js';
import {parkItem,parkBig,EXTRA_ITEMS} from './park-items.js';let PK=0;const theItem=n=>PK?parkItem(n):buildItem(n),theBig=n=>PK?parkBig(n):buildBig(n);window.park=v=>{PK=v;return 'x,';};
window.items=(sz,cols,passes)=>{const ITEMS=(PK?ITEMS0:ITEMS0.slice(0,48)).slice(window.IFROM||0);const c=document.createElement('canvas');c.width=sz*cols;c.height=sz*Math.ceil(ITEMS.length/cols);const g=c.getContext('2d');ITEMS.forEach((n,i)=>{const o=theItem(n);o.rotation.y=-.35+(n==='star'||n==='warp'||n==='target'?.2:0);g.drawImage(sprite(o,sz,sz,2.15,.9,{el:.38,passes}),(i%cols)*sz,(i/cols|0)*sz);});return c.toDataURL('image/png');};
window.bigs=(w,h,passes)=>{const c=document.createElement('canvas');c.width=w*BIG.length;c.height=h;const g=c.getContext('2d');BIG.forEach((n,i)=>g.drawImage(sprite(theBig(n),w,h,3.1,1.25,{el:.5,passes}),i*w,0));return c.toDataURL('image/png');};
import {renderBoard} from './boards.js';window.board=(k,p,s,c)=>renderBoard(k,p,s,0,c).toDataURL('image/png');window.yeti=ps=>{const c=document.createElement('canvas');c.width=520;c.height=280;const g=c.getContext('2d');['idle','win'].forEach((p,i)=>{const o=buildChar('yeti',p);o.rotation.y=-.18;g.drawImage(sprite(o,260,280,3.6,1.62,{passes:ps}),i*260,0);});return c.toDataURL('image/png');};
import {bg} from './bgs.js';import {pbg} from './park-bgs.js';window.bg=(k,px,p)=>(PK?pbg:bg)(k,px,p).toDataURL('image/png');
window.chase=passes=>{const MT=PK?'bumper':'mount',L=(PK?[['runner','idle'],['runner','hop'],['runner','win'],['runner','lose'],['bumper','idle'],['bumper','hop'],['bumper','win']]:0)||[['granny','idle'],['granny','hop'],['granny','win'],['granny','lose'],['mount','idle'],['mount','hop'],['mount','win']];const c=document.createElement('canvas');c.width=240*L.length;c.height=250;const g=c.getContext('2d');L.forEach(([k,p],i)=>{const o=buildChar(k,p);o.rotation.y=0;g.drawImage(sprite(o,240,250,k===MT?2.75:2.95,k===MT?1.22:1.36,{passes,el:k===MT?.34:.26}),i*240,0);});return c.toDataURL('image/png');};
import {ptile,PTILES} from './park-scene.js';import {tile} from './scene.js';window.TILES=['g','r','k','up','dn','poi','bulb','cane','gift','thief','mini','fl','fr','king','shop','wet','snap','jack'];
window.tiles=(ps,k=1)=>{const c=document.createElement('canvas');c.width=144*8*k;c.height=120*(PK?4:3)*k;const g=c.getContext('2d');(PK?PTILES:TILES).forEach((t,i)=>g.drawImage(sprite((PK?ptile:tile)({t,x:0,z:0,y:0}),144*k,120*k,120/47,PK?.42:.32,{el:(PK?44:52)*Math.PI/180,passes:ps,sunI:2.1,skyI:1.2,envI:.4,fill:.3,exp:.85}),(i%8)*144*k,(i/8|0)*120*k));return c.toDataURL('image/png');};
window.rulers=ps=>{const c=document.createElement('canvas');c.width=1120;c.height=280;const g=c.getContext('2d');[['dragon','idle'],['dragon','win'],['walrus','idle'],['walrus','win']].forEach(([k,p],i)=>{const o=buildChar(k,p);o.rotation.y=k==='dragon'?.3:-.3;g.drawImage(sprite(o,280,280,3.5,1.45,{passes:ps}),i*280,0);});return c.toDataURL('image/png');};
// the toy train from 48 directions, seen the way the board is: engine, coach, caboose
window.train=ps=>{const n=48,w=164,h=180,k=.8,c=document.createElement('canvas');c.width=w*12;c.height=h*12;const g=c.getContext('2d');['engine','coach','caboose'].forEach((t,j)=>{for(let i=0;i<n;i++){const o=theBig(t);o.scale.multiplyScalar(1.15);o.rotation.y=i/n*Math.PI*2;g.drawImage(sprite(o,w,h,h/47/k,1.05,{el:52*Math.PI/180,passes:ps,sunI:2.2,skyI:1.2,envI:.4,fill:.3,exp:.88}),(i%12)*w,(j*4+(i/12|0))*h);}});return c.toDataURL('image/png');};
window.ROSTER=ROSTER;window.EXTRA=EXTRA;window.POSES=POSES;window.ready=1;

// Party Park movers: the kraken (two poses) and the T. rex (standing, running, biting)
import {kraken,rex,saucer} from './park-scene.js';
window.kraken=ps=>{const c=document.createElement('canvas');c.width=520;c.height=280;const g=c.getContext('2d');[0,1].forEach(p=>g.drawImage(sprite(kraken(p),260,280,3.6,1.62,{passes:ps}),p*260,0));return c.toDataURL('image/png');};
window.rexs=ps=>{const c=document.createElement('canvas');c.width=960;c.height=320;const g=c.getContext('2d');[0,1,2].forEach(p=>g.drawImage(sprite(rex(p),320,320,3.9,1.75,{passes:ps,el:.5}),p*320,0));return c.toDataURL('image/png');};
window.saucers=ps=>{const n=48,w=164,h=180,k=.8,c=document.createElement('canvas');c.width=w*12;c.height=h*12;const g=c.getContext('2d');[0,1,2].forEach(j=>{for(let i=0;i<n;i++){const o=saucer(j);o.rotation.y=i/n*Math.PI*2;g.drawImage(sprite(o,w,h,h/47/k,1.05,{el:52*Math.PI/180,passes:ps,sunI:2.2,skyI:1.2,envI:.4,fill:.3,exp:.88}),(i%12)*w,(j*4+(i/12|0))*h);}});return c.toDataURL('image/png');};

// travelling frames, drawn a little smaller so that nothing gets cut off
import {walkFrame} from './walk.js';
window.walk=(list,w,h,passes,fr=[0,1,2,3,4,5,6,7])=>{const c=document.createElement('canvas');c.width=w*fr.length;c.height=h*list.length;const g=c.getContext('2d');list.forEach((id,j)=>{const F=fr.map(f=>walkFrame(id,f)),k=window.OUT?Math.min(...F.map(o=>room(o,w,h,3.4,1.46))):1;F.forEach((o,i)=>{if(k<1)o.scale.multiplyScalar(k);g.drawImage(sprite(o,w,h,3.4,1.46,{passes}),i*w,j*h);});});return c.toDataURL('image/png');};

// the pieces of the three newest boards
import {FUNB,kid} from './park-fun.js';import {FUN} from '../src/names.js';
window.fun=(sz,passes)=>{const c=document.createElement('canvas');c.width=sz*6;c.height=sz*4;const g=c.getContext('2d');FUN.forEach((n,i)=>{const o=FUNB[n](),h=G(o);h.rotation.y=['dart','ball','eclipse','magnet','bulbon','bulboff','flipper'].includes(n)?0:-.3;const r=['ball','boulder'].includes(n);g.drawImage(sprite(h,sz,sz,n==='flipper'?2.1:2.25,r?.95:n==='jackbox'?1.0:1.0,{el:r?.5:.34,passes}),(i%6)*sz,(i/6|0)*sz);});return c.toDataURL('image/png');};
window.kidp=(sz,passes)=>{const h=G(kid());h.rotation.y=-.12;const c=sprite(h,sz,sz,4.5,.9,{el:.3,passes});return c.toDataURL('image/png');};
import {cut} from './park-boards3.js';window.cutBridge=k=>{cut.on=k||'';return'x,';};

// what the start screen's holograms are made from: a picture of a board, and then how high every spot of it is
window.holoC=(k,p,s,hz)=>renderBoard(k,p,s,hz).toDataURL('image/png');window.holoH=()=>window.HZ.toDataURL('image/png');
import './arcade-art.js';
import './outfits.js';
import './shop-art.js';
import './boss-art.js';
import './secret-art.js';
