// The rules of Pinball Palace, Lost Temple and Toy Box. Everything here plugs into the engine through the helpers it hands over
import {B,NODES,START} from './board.js';
export const DECK3={pinball:['multi','tilt','dbl','magnet','coins'],temple:['monkeys','eclipse','cavein','flood'],toys:['blocks','puppy','vacuum','toyrain','cars']};
export const DUR3={ball:4700,bounce:3600,target:2700,plunge:3200,smack:3200,idol:2600,boulder:5000,bridge:3600,dart:2900,urn:3300,kid:3300,caught:3300,claw:3700,windup:2100,army:2900,crank:3300};
export const SHOWT3={multi:4400,tilt:4000,dbl:3200,magnet:4200,coins:4450,monkeys:4600,eclipse:3300,cavein:4100,flood:4100,blocks:4300,puppy:4100,vacuum:4300,toyrain:4450,cars:4000};
export const SHOWN3={ball:1,bounce:1,target:1,plunge:1,smack:1,idol:1,boulder:1,bridge:1,dart:1,urn:1,caught:1,claw:1,army:1,crank:1};
// how many times each rope bridge holds before it goes
export const HOLDS=1,JACKPOT=30,TARGETS=3,QUIET=6,IDOLPAY=6;
export const broken=S=>S.br?B.BRIDGES.filter(b=>S.br[b.k]<0).map(b=>b.k):[];
export function rules3(h){const{add,pick,wpick,shuffle,rank,others,clear,giveItem,rItem,typ,starAt,dst,trail,reshut,gift,arrive,last}=h;
  const late=S=>S.round>S.turns/2,mainish=n=>NODES[n].path==='main';
  const pinball={
    init(S){S.tg=0;S.dbx=0;},
    // the lane the ball is about to take. In the second half there are two of them
    aim(S,r){if(S.bt!==1){S.bz=null;return;}const at=S.order.map(p=>S.pl[p].pos),L=B.LANES.map((_,i)=>[i,1+2*at.filter(n=>B.lane(i).includes(n)).length]),l=[wpick(r,L)[0]];if(late(S))l.push(wpick(r,L.filter(x=>x[0]!==l[0]))[0]);S.bz={l,z:[...new Set(l.flatMap(i=>B.lane(i)))]};},
    turn(S,ev,r,d){if(S.dbx)S.dbx--;if(d==='own'){const l=S.bz?.l||[0],e={t:'ball',l,hit:[]};for(const i of l){const z=B.lane(i),to=B.foot(i);for(const p of S.order)if(z.includes(S.pl[p].pos)&&!e.hit.some(x=>x[0]===p)){const a=S.pl[p].pos;S.pl[p].pos=clear(S,to);e.hit.push([p,add(S,p,-h.hard(S,10)),a,S.pl[p].pos,i]);}}S.bz=null;ev.push(e);}},
    choices(S,p,t,put){const q=S.pl[p],can=c=>q.orn>=c,D=n=>dst(S,n,p);
      if(t==='flip'){for(const[k,d]of[['l',-1],['r',1]])put(k,{to:B.up(d),d:D(B.up(d))});const o=h.foe(S,p,o=>S.pl[o].pos!==START);if(o&&can(8))put('smack',{c:8,o});}
      if(t==='plung'){for(const[k,n]of[['soft',4],['half',9],['full',16]]){const to=clear(S,B.fwd(q.pos,n));put(k,{n,to,d:D(to)});}}},
    resolve(S,ev,r,p,x,t){const q=S.pl[p],from=q.pos;
      if(t==='flip'){if(x.k==='smack'){const o=S.pl[x.o],a=o.pos;add(S,p,-x.c);o.pos=START;ev.push({t:'smack',p,o:x.o,c:x.c,from:a,to:START});}else{q.pos=clear(S,x.to);ev.push({t:'plunge',p,from,to:q.pos,k:'flip'});}return true;}
      if(t==='plung'){const bad=x.k==='full'&&r()<.35;q.pos=bad?START:x.to;ev.push({t:'plunge',p,from,to:q.pos,k:x.k,bad:bad?1:0,d:bad?add(S,p,-5):0});return true;}},
    land(S,ev,r,p,t){const q=S.pl[p];
      if(t==='bump'){const path=[],k=2+Math.floor(r()*3);let n=q.pos;for(let i=0;i<k;i++){const c=2+Math.floor(r()*5);n=clear(S,r()<.62?B.fwd(n,c):B.back(n,c));path.push(n);}const from=q.pos;q.pos=n;ev.push({t:'bounce',p,path,from,d:add(S,p,4*k)});arrive(S,ev,r,p,from);return true;}
      if(t==='targ'){S.tg=(S.tg||0)+1;if(S.tg>=TARGETS){S.tg=0;ev.push({t:'target',p,n:TARGETS,win:1,d:add(S,p,JACKPOT)});}else ev.push({t:'target',p,n:S.tg,win:0,d:add(S,p,4)});return true;}},
    show:{multi(S,e,r,x){for(const p of S.order)if(x.z.includes(S.pl[p].pos))x.mv(p,clear(S,B.back(S.pl[p].pos,8)),-10);},
      tilt(S,e,r,x){const d=r()<.5?-1:1;e.dir=d;for(const p of S.order){const n=NODES[S.pl[p].pos];if(n.x*d>=6*B.f)continue;const X=Math.max(9*B.f,Math.abs(n.x))*d,to=B.IDS.main.filter(m=>m!==START).sort((a,b)=>Math.hypot(NODES[a].x-X,NODES[a].z-n.z)-Math.hypot(NODES[b].x-X,NODES[b].z-n.z))[0];x.mv(p,clear(S,to));}},
      dbl(S){S.dbx=3;},magnet(S,e,r,x){const L=S.order.filter(p=>S.pl[p].pos!==START),o=pick(r,L.length?L:S.order),to=S.pl[o].pos;e.o=o;for(const p of S.order)if(S.pl[p].pos!==to)x.mv(p,to);},
      coins(S,e,r,x){x.rain(3,8,8,'gift');}},
    zone(S,r,k){return k==='multi'?spread(S,r,6,10):null;},busy:S=>S.bt===1,
    val:{'flip.smack':9,'flip.l':3,'flip.r':3,'plung.soft':1,'plung.half':2,'plung.full':-1}};
  const drop=(S)=>{S.id={n:B.ALTAR,p:null};};
  // the boulder rolls toward whoever has the idol and flattens everybody in between
  const roll=(S,ev,who,n,by)=>{const full=trail(S.bo,S.pl[who].pos),path=full.slice(0,n),hit=[];let got=0;const on=new Set([S.bo,...path]);for(const p of S.order)if(p!==by&&S.pl[p].pos!==START&&on.has(S.pl[p].pos)){const a=S.pl[p].pos,own=p===S.id.p;hit.push([p,add(S,p,-h.hard(S,own?15:10)),a,S.pl[p].pos=own?START:clear(S,B.back(a,6))]);if(own)got=1;}
    if(by)add(S,by,-hit.reduce((a,x)=>a+x[1],0));const e={t:'boulder',path,hit,o:who,from:S.bo,got};if(by)e.by=by;S.bo=got||path.length===full.length?B.STONE:path.at(-1)??S.bo;e.end=S.bo;if(got)drop(S);ev.push(e);};
  const temple={
    init(S){S.br=Object.fromEntries(B.BRIDGES.map(b=>[b.k,HOLDS]));drop(S);S.bo=B.STONE;reshut(S);},
    turn(S,ev,r,d){for(const b of B.BRIDGES)if(S.br[b.k]<0&&++S.br[b.k]===0){S.br[b.k]=HOLDS;reshut(S);ev.push({t:'bridge',k:'fix',b:b.k});}
      if(S.id.p){const p=S.id.p;ev.push({t:'say',p,k:'idolpay',d:add(S,p,IDOLPAY)});}
      if(d==='own'){const on=S.order.filter(p=>S.pl[p].pos!==START),p=S.id.p||(on.length?h.mark(S,r):null);if(p)roll(S,ev,p,13+Math.floor(10*S.round/S.turns));}},
    // called for every space a player steps on. true means the walk is over
    step(S,ev,p,from,to,flush){const b=B.bridge(to);
      if(b&&!b.ids.includes(from)){if(S.br[b.k]<=0){flush();S.br[b.k]=-2;reshut(S);const who=S.order.filter(q=>b.ids.includes(S.pl[q].pos)).map(q=>{const a=S.pl[q].pos;S.pl[q].pos=B.WASH;return[q,add(S,q,-8),a,B.WASH];});S.traps=S.traps.filter(t=>!b.ids.includes(t.n));S.left=0;ev.push({t:'bridge',k:'snap',p,b:b.k,who});return true;}S.br[b.k]--;}
      if(!S.id.p&&S.id.n===to){S.id={n:null,p};flush();ev.push({t:'idol',k:'take',p});}
      else if(S.id.p&&S.id.p!==p&&to!==START&&S.pl[S.id.p].pos===to){const o=S.id.p;S.id.p=p;flush();ev.push({t:'idol',k:'steal',p,o});}return false;},
    choices(S,p,t,put){const q=S.pl[p];if(t==='dart'){put('press');put('over',{g:3});}if(t==='urn')for(const k of['a','b','c'])put(k);if(t==='totem'){for(const o of rank(S,others(S,p)).filter(o=>S.pl[o].pos!==START).slice(0,3))put('roll',{o});put('pray',{g:5});}},
    resolve(S,ev,r,p,x,t){const q=S.pl[p];
      if(t==='dart'){if(x.k==='over'){ev.push({t:'say',p,k:'skip',d:add(S,p,3)});return true;}const m=others(S,p).filter(o=>S.pl[o].pos!==START&&Math.hypot(NODES[S.pl[o].pos].x-NODES[q.pos].x,NODES[S.pl[o].pos].z-NODES[q.pos].z)<17*B.f).map(o=>[o,add(S,o,-7)]),g=-m.reduce((a,x)=>a+x[1],0);ev.push({t:'dart',p,m,d:add(S,p,g)});return true;}
      if(t==='urn'){const L=shuffle(r,['gold','item','snake']),k=L['abc'.indexOf(x.k)],e={t:'urn',p,L,i:'abc'.indexOf(x.k),k};if(k==='item'){const i=rItem(r);if(giveItem(S,p,i))e.i2=i;else{e.k='gold';e.L[e.i]='gold';}}if(e.k==='gold')e.d=add(S,p,15);if(e.k==='snake')e.d=add(S,p,-10);ev.push(e);return true;}
      if(t==='totem'){if(x.k==='pray')ev.push({t:'say',p,k:'pray',d:add(S,p,5)});else roll(S,ev,x.o,22,p);return true;}},
    show:{monkeys(S,e,r,x){for(const p of S.order)x.lose(p,-6);e.dr=x.scatter(9,'gift');},eclipse(S){for(const p of S.order)S.pl[p].deal=1;},
      cavein(S,e,r,x){for(const p of S.order)if(x.z.includes(S.pl[p].pos))x.mv(p,clear(S,B.back(S.pl[p].pos,9)),-10);},
      flood(S,e,r,x){for(const p of S.order)if(S.pl[p].pos!==START&&B.wet(S.pl[p].pos)&&S.pl[p].pos!==B.WASH)x.mv(p,B.WASH,-8);}},
    zone(S,r,k){return k==='cavein'?spread(S,r,7,10):k==='flood'?NODES.filter(n=>n.id!==START&&n.id!==B.WASH&&B.wet(n.id)).map(n=>n.id):null;},busy:()=>false,
    over(S,ev){if(S.id?.p){const p=S.id.p;S.pl[p].st++;ev.push({t:'bonus',k:'idol',n:'Idol Keeper',d:'Held the golden idol at the end',w:[p],v:1});}},
    val:{'dart.press':3,'urn.a':5,'urn.b':5,'urn.c':5,'totem.roll':8}};
  const toys={
    init(S){S.kid=0;},
    turn(S,ev,r,d){if(S.kid){S.kid=0;ev.push({t:'kid',k:'out'});}if(d==='own'){S.kid=1;ev.push({t:'kid',k:'in'});}},
    // while the kid is in the room every player picks: hold still, or sneak and hope for a small roll
    begin(S,p){if(!S.kid)return false;S.phase='ev';S.ek='kid';S.opts=[{k:'still',g:QUIET},{k:'sneak'}];return true;},
    kid(S,ev,p,x){S.opts=null;S.ek=null;if(x.k==='still'){S.phase='end';ev.push({t:'say',p,k:'still',d:add(S,p,QUIET)});}else{S.phase='turn';S.snk=1;ev.push({t:'say',p,k:'tiptoe',d:0});}},
    choices(S,p,t,put){const q=S.pl[p],can=c=>q.orn>=c;const top=h.foe(S,p,o=>S.pl[o].pos!==START)??h.others(S,p)[0];
      if(t==='claw'){if(can(6)&&S.pl[top].pos!==START)put('grab',{c:6,o:top});if(can(3))put('prize',{c:3});put('skip',{g:3});}
      if(t==='wind'){put('key');if(can(6)&&!S.pl[top].slow)put('yarn',{c:6,o:top});}
      if(t==='army'){put('raid');put('guard',{g:6});}if(t==='crank'){put('turn');put('skip',{g:3});}},
    resolve(S,ev,r,p,x,t){const q=S.pl[p],from=q.pos,say=(k,d)=>ev.push({t:'say',p,k,d});if(x.k==='skip'){say('skip',add(S,p,3));return true;}
      if(t==='claw'){add(S,p,-x.c);if(x.k==='grab'){const o=S.pl[x.o],a=o.pos,L=B.IDS.main.filter(n=>n!==START&&!starAt(S,n)&&h.toStar(S,n)>12),to=pick(r,L.length?L:[START]);o.pos=to;ev.push({t:'claw',k:'grab',p,o:x.o,c:x.c,from:a,to});}else{const e={t:'claw',k:'prize',p,c:x.c,win:0};if(r()<.65){e.win=1;const i=rItem(r);if(giveItem(S,p,i))e.i=i;else e.d=add(S,p,12);}ev.push(e);}return true;}
      if(t==='wind'){if(x.k==='key'){q.wu=3;ev.push({t:'windup',p});}else{add(S,p,-x.c);S.pl[x.o].slow='w';S.pl[x.o].sl=0;ev.push({t:'caramel',p:x.o,by:p,c:x.c,k:'w'});}return true;}
      if(t==='army'){if(x.k==='guard')say('guard',add(S,p,6));else{const m=others(S,p).map(o=>[o,add(S,o,-4)]);ev.push({t:'army',p,m,d:add(S,p,-m.reduce((a,x)=>a+x[1],0))});}return true;}
      if(t==='crank'){const v=r(),k=v<.5?'far':v<.78?'gift':'boo';if(k==='gift'){ev.push({t:'crank',p,k,from,to:from});gift(S,ev,r,p);}else{q.pos=clear(S,k==='far'?B.fwd(from,12):B.back(from,6));ev.push({t:'crank',p,k,from,to:q.pos});}return true;}},
    show:{blocks(S,e,r,x){for(const p of S.order)if(x.z.includes(S.pl[p].pos))x.mv(p,clear(S,B.back(S.pl[p].pos,8)),-10);e.dr=x.scatter(4,'gift');},puppy(S,e,r,x){x.grab(20);},
      vacuum(S,e,r,x){for(const p of S.order)if(S.pl[p].pos!==START&&!B.onBed(S.pl[p].pos))x.mv(p,clear(S,B.back(S.pl[p].pos,6)),-10);S.traps=S.traps.filter(t=>B.onBed(t.n));},
      toyrain(S,e,r,x){x.rain(2,6,8,'gift');},cars(S,e,r,x){const L=S.order.map(p=>[p,5+Math.floor(r()*11)]);L.sort((a,b)=>b[1]-a[1]);e.o=L[0][0];for(const[p,n]of L)x.mv(p,clear(S,B.fwd(S.pl[p].pos,n)),p===e.o?12:0);}},
    zone(S,r,k){return k==='blocks'?spread(S,r,6,10):k==='vacuum'?NODES.filter(n=>n.id!==START&&!B.onBed(n.id)&&!B.closed.includes(n.path)).map(n=>n.id):null;},busy:S=>!S.kid&&S.kd<=1,
    val:{'claw.grab':9,'claw.prize':5,'wind.key':8,'wind.yarn':7,'army.raid':9,'crank.turn':5}};
  // spaces near where people are about to walk
  const spread=(S,r,k,far)=>{const z=new Set();for(const p of S.order){z.add(S.pl[p].pos);for(const m of shuffle(r,h.ahead(S.pl[p].pos,far)).slice(0,k))z.add(m);}return[...z].filter(m=>m!==START&&!starAt(S,m)&&m!==B.ALTAR&&!B.bridge?.(m));};
  return{pinball,temple,toys};}
