// Pure game rules. step(S, action, rng) mutates S and returns the list of events for the screens to play.
import {B,NODES,START,gateAt,STARS,GATES,setBoard,setShut,canGo,isShut} from './board.js';
import {rules3,DECK3,DUR3,SHOWT3,SHOWN3,broken} from './rules3.js';
import {MGS,earnOf} from './mg/list.js';import {P,onTheme} from './theme.js';import {SPECIAL} from './closet.js';
export const COST=20, MAXI=3;
export const ITEM={dice:{n:'Double Dice',d:'Roll two dice'},key:{n:'Golden Key',d:'Opens a locked gate'}};onTheme(()=>Object.assign(ITEM,P({coaltrap:{n:'Coal Trap',d:'Steals 10 ornaments'},icetrap:{n:'Ice Trap',d:'Freezes a player in place'},warp:{n:'Magic Snowflake',d:'Fly straight to the star'}},{coaltrap:{n:'Banana Peel',d:'Steals 10 tickets'},icetrap:{n:'Bubble Gum Trap',d:'Stops a player in place'},warp:{n:'Magic Pinwheel',d:'Fly straight to the star'}})));
export const WHEEL=[['+5','orn',5,16],['+10','orn',10,14],['Item','item',0,14],['-5','orn',-5,12],['+20','orn',20,5],['-10','orn',-10,10],['All +5','all',5,10],['Item','item',0,8],['+8','orn',8,8],['Star','star',1,3]];
export const BONUS=[['mg','Minigame Champ','Won the most minigames'],['steps','Marathon Runner','Moved the most spaces'],['gifts']];onTheme(()=>BONUS[2]=P(['gifts','Gift Magnet','Found the most gifts'],['gifts','Prize Magnet','Found the most prizes']));
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const wpick=(r,a)=>{let t=0;for(const x of a)t+=x[x.length-1];let v=r()*t;for(const x of a){v-=x[x.length-1];if(v<=0)return x;}return a[0];};
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const G=(S,id)=>gateAt(id[0],id[1]);
export function dist(from,to,key=false){if(from===to)return 0;const q=[[from,0]],s=new Set([from]);while(q.length){const[n,d]=q.shift();for(const m of NODES[n].next){if(s.has(m)||!canGo(n,m,key))continue;if(m===to)return d+1;s.add(m);q.push([m,d+1]);}}return 99;}
export function ahead(from,k){const o=new Set();let f=[from];for(let i=0;i<k;i++){const g=[];for(const n of f)for(const m of NODES[n].next)if(canGo(n,m)&&!o.has(m)&&m!==from){o.add(m);g.push(m);}f=g;}return[...o];}
// everything but walking is stretched by PACE so there is time to take it in
export const PACE=1.28;
export const DUR={oink:1500,pull:1700,pop:2300,again:1500,intro:2900,order:4300,round:1700,turn:1600,roll:2100,orn:900,buy:2400,starmove:3000,gift:3100,item:1300,trap:1400,trapHit:2000,gate:1300,k:5700,train:6200,sleigh:3600,slope:3400,lake:3200,swap:2900,thief:3300,wheel:5800,tree:2900,mgcard:7600,mgres:5800,warp:2300,none:900,say:1900,freeze:2500,yetistar:3400,shop:1900,link:2500,flip:2800,season:4300,erupt:5200,rex:4600,belt:3300,lights:4300,dig:2900,clash:6400,pledge:2300,burn:1700,geyser:3000,house:4200,houses:2600,shake:4400,fall:3000,jump:1700,miss:4300,skip:1900,snap:2300,jack:3100,zap:2600,hook:2600,big:5600,wave:2700,worm:3200,rkt:3000,haunt:2600,guard:3000,hunt:2600,hole:4200,
  river:3400,...DUR3,cannon:3500,spin:3500,caramel:2900,slide:3000,bliz:3600,yeti:4400,aurora:3500,bonus:9750,place:6000,end:600};
// ---- what makes each board its own game
const reshut=S=>setShut(S.br?broken(S):S.thaw?B.season:B.season2);
export const useBoard=S=>{setBoard(S.b);reshut(S);};
let R3={};const mine=()=>R3[B.id];
export const links=S=>S.lk||(B.LINKS||[]).map(l=>({a:l.a,b:l.b,up:S.flip?!l.up:l.up}));
// the space a player really lands on: ladders flip, borders change hands, the tree rearranges itself
export const typ=(S,id)=>{if(S.tt)return S.tt[id];if(B.LINKS)for(const l of links(S))if(l.a===id||l.b===id)return l.up?(l.a===id?'up':'g'):(l.b===id?'dn':'g');if(S.mx&&S.mx[id])return S.mx[id];const t=NODES[id].t;return t==='con'?(S.rg==='f'?'fl':'fr'):t;};
// where stars can be had right now, for how much, and how many you get
export const targets=S=>B.k==='candy'?B.HOUSES.filter(n=>!(S.dud||[]).includes(n)).map(n=>({n,c:12,w:1})):B.k==='ice'?[{n:S.star,c:COST,w:1},{n:B.TOP,c:35,w:2}]:B.k==='realm'?[{n:S.star,c:S.rg==='i'?26:12,w:1},{n:S.star2,c:S.rg==='f'?26:12,w:1}]:B.k==='xmas'?[{n:B.TOP,c:10,w:S.sg?2:1}]:[{n:S.star,c:COST,w:1}];
export const starAt=(S,n)=>B.k==='candy'?null:targets(S).find(t=>t.n===n);
export const price=(q,t)=>q.deal?Math.ceil(t.c/2):t.c;
export const toStar=(S,n,key)=>Math.min(99,...targets(S).map(t=>dist(n,t.n,key)));
// how a roll works for this player: mx is the highest number, plus is added on top
export const riding=(S,p)=>S.pl[p].pos===START&&!!B.RAIL;
export const rollInfo=(S,p)=>{const q=S.pl[p];if(q.slow)return{mx:P(3,[3,5,7][q.sl||0]),k:q.slow};if(B.k==='realm')return NODES[q.pos].rl===S.rg?{mx:10,plus:3,k:S.rg}:{mx:6,k:'l'};if(B.k==='xmas')return{mx:10,plus:2,k:'t'};return q.wu?{mx:10,plus:4,k:'t'}:{mx:10};};
const CLIMB=5,TICKET=10;
export const guessPay=mx=>Math.max(2,Math.round(mx/2));
const SHOWT={...SHOWT3,parade:4100,jackpot:7600,balloons:4450,popcorn:4450,eggs:4450,fleet:4450,shower:4450,bump:3650,purse:4400,trapfl:3450,floors:4000,sneeze:3900,jars:3100,pan:4050,giant:4000,kraken:4000,herd:3850,dactyl:4350,whirl:4050,ghosts:4050,quake:4050,broad:4400,meteor:4400,zerog:4100,warp:3400,ufo:4550,spinr:4000,surge:3600};
const SPT={pig:2300,clov:2300,foam:2300,glove:3700,swap:3700,buzz:2300,even:3500,mag:2300,bub:2300,skate:2300,coup:2600,flip:4300,tip:3200,stink:3300,party:3500,box:4600};
// being shot across the board takes longer than a step
export const FLYT=1150;const flights=L=>B.FLY?L.filter(n=>Object.values(B.FLY).includes(n)).length:0;
export const dur=evs=>evs.reduce((a,e)=>a+(e.t==='spec'?SPT[e.k]*PACE:e.t==='move'?e.path.length*340+80+flights(e.path)*FLYT:(e.t==='big'?SHOWT[e.k]:DUR[e.t]||0)*PACE+(e.ms&&e.t==='card'?e.ms+150:0)+(e.t==='place'&&e.k===1?2600:0)+(e.t==='ball'&&e.l.length>1?1700:0)+(e.t==='train'&&B.rail?1000*PACE:0)),0);

export function newGame(players,turns,rng,board='midway'){
  setBoard(board);setShut(B.season2);const S={b:board,turns,round:1,order:[],cur:0,phase:'order',pl:{},star:0,traps:[],left:0,opts:null,mg:null,mgn:0,bag:{},after:null,skip:0,pot:B.TREE?8:0,ek:null};
  if(B.k==='north')S.tr=P(3,2);if(B.k==='candy')S.dud=[];if(B.k==='ice')S.sn=2;if(B.k==='work')S.flip=0;if(B.k==='dino'){S.sn=3;S.rex=B.REX;}if(B.id==='manor')S.dk=3;if(B.k==='realm'){S.wc=2;S.war=0;S.rg=rng()<.5?'f':'i';}if(B.k==='xmas')dress(S,rng);if(B.id==='cove')S.mx=sunk(S,rng);
  for(const p of players)S.pl[p.id]={id:p.id,n:p.n,ch:p.ch,cpu:!!p.cpu,lv:p.lv||2,orn:10,st:0,items:[],pos:START,steps:0,mg:0,gifts:0,kr:0,slow:0,deal:0,skip:0,wd:0,...(p.ft?{ft:p.ft}:{}),...(SPECIAL[p.sp]?{sp:p.sp}:{})};S.gi=Math.floor(rng()*1e9)+1;
  S.order=shuffle(rng,players.map(p=>p.id));
  const fr=n=>n!==START&&!B.closed.includes(NODES[n].path),far=n=>fr(n)&&dist(START,n)>P(5,11)&&dist(START,n)<P(B.big?34:99,34);
  if(B.k==='candy')S.star=jar(S,rng);else if(B.k==='xmas')S.star=B.TOP;else if(B.k==='realm'){S.star=pick(rng,STARS.filter(n=>fr(n)&&NODES[n].rl==='i'));S.star2=pick(rng,STARS.filter(n=>fr(n)&&NODES[n].rl==='f'&&dist(START,n)>5));}else S.star=pick(rng,STARS.filter(far));mine()?.init(S,rng);
  if(DECK[B.id]){calendar(S,rng);clocks(S);if(B.id==='kitchen')S.hu=0;if(B.id==='cove')S.kg=0;if(B.id==='midway')S.cl=0;}
  return S;}
const add=(S,p,d)=>{const q=S.pl[p],b=q.orn;q.orn=Math.max(0,q.orn+d);return q.orn-b;};
const giveItem=(S,p,k)=>{const q=S.pl[p];if(q.items.length>=MAXI)return false;q.items.push(k);return true;};
const rItem=r=>wpick(r,[['dice',38],['key',GATES.length?22:0],['coaltrap',19],['icetrap',15],['warp',B.k==='xmas'?0:3]])[0];
const others=(S,p)=>S.order.filter(q=>q!==p);
function newStar(S,ev,r,w=1){const f=w===2?'star2':'star',o=S[f];const key=S.order.some(p=>S.pl[p].items.includes('key'));const mine=STARS.filter(n=>B.k!=='realm'||NODES[n].rl===(w===2?'f':'i'));const c=mine.filter(n=>n!==o&&(key||!B.closed.includes(NODES[n].path))&&!S.order.some(p=>S.pl[p].pos===n));const w0=P(0,1)&&NODES[o]?NODES[o]:null,gone=n=>!w0||Math.hypot(NODES[n].x-w0.x,(NODES[n].z-w0.z)*1.2)>21*B.f,nr=P(c.filter(n=>S.order.some(p=>{const d=dist(S.pl[p].pos,n,key);return d>3&&d<17;})),c.filter(n=>gone(n)&&S.order.every(p=>dist(S.pl[p].pos,n,key)>5))),ok=P(nr,nr.filter(n=>S.order.some(p=>dist(S.pl[p].pos,n,key)<30)));S[f]=pick(r,ok.length?ok:nr.length?nr:c.length?c:mine.filter(n=>n!==o));ev.push({t:'starmove',from:o,to:S[f],w});}
// hang the decorations on the tree: which spaces are what, and which tinsel or garland joins the tiers
function dress(S,r){const L=B.IDS.main,rows=Math.max(...L.map(n=>NODES[n].row)),t={},lk=[],used=new Set([START,B.TOP]);const at=k=>L.filter(n=>NODES[n].row===k&&!used.has(n));const link=(k,up)=>{for(const a of shuffle(r,at(k))){const A=NODES[a];const b=at(k+1).map(n=>[Math.abs(NODES[n].x-A.x),n]).sort((x,y)=>x[0]-y[0])[0];if(!b||b[0]>3.4||(B.D.tower?dist(a,b[1])<6:b[1]-a<5||(k<0&&b[1]-a>16))||lk.some(q=>Math.abs(NODES[q.a].x-A.x)<4&&NODES[q.a].row===k))continue;used.add(a);used.add(b[1]);lk.push({a,b:b[1],up});return;}};
  for(let k=-1;k<rows;k++){link(k,true);if(k>=0||B.big)link(k,true);if(k>=0&&(k%2===0||!B.big))link(k,false);}
  const bag=()=>wpick(r,B.id==='space'?[['g',30],['gem',10],['worm',10],['rkt',10],['r',10],['poi',7],['bulb',8],['cane',10],['gift',5],['k',4],['thief',5],['mini',4]]:[['g',42],['r',13],['poi',8],['bulb',9],['cane',11],['gift',6],['k',7],['thief',4],['mini',4]])[0];
  L.forEach(n=>{t[n]=used.has(n)?'g':bag();});low(r,t,used);for(const l of lk){t[l.a]=l.up?'up':'g';t[l.b]=l.up?'g':'dn';}t[B.TOP]='king';S.tt=t;S.lk=lk;}
// the lower level: a handful of safe spaces, a perk or two, and trouble everywhere else
const LOWT=['jack','snap','poi','r','k','jack','bulb','r','snap','poi','jack'];
export const GOOD=['g','up','gift','rkt','gem'];
function low(r,t,used){const L=B.LOW,f=L.filter(n=>!used.has(n)),k=B.id==='space'?['gift','rkt','gem',...Array(B.big?3:2).fill('g')]:['gift',...Array(B.big?5:4).fill('g')];while(k.length<f.length)k.push(LOWT[(k.length-(B.big?6:5))%LOWT.length]);let best=null,bs=99;
  for(let i=0;i<60&&bs;i++){const s=shuffle(r,k),m={};f.forEach((n,j)=>m[n]=s[j]);const ok=n=>!m[n]||GOOD.includes(m[n]);let c=0;for(let j=1;j<L.length;j++){if(ok(L[j-1])&&ok(L[j]))c+=2;if(m[L[j]]&&m[L[j]]===m[L[j-1]])c++;}if(c<bs){bs=c;best=m;}}Object.assign(t,best);}
// reached the top without buying: only that player tumbles back down
function fall(S,ev,p,no){const q=S.pl[p];q.pos=START;q.slow=0;S.left=0;ev.push({t:'fall',p,no:no?1:0});}
function shakeTree(S,ev,r){for(const p of S.order){S.pl[p].pos=START;S.pl[p].slow=0;}S.traps=[];S.left=0;dress(S,r);swallow(S);ev.push({t:'shake',tt:S.tt,lk:S.lk});}
const dst=(S,n,p)=>{const d=toStar(S,n,S.pl[p].items.includes('key'));return d<99?d:null;};
// things offered as you walk by
function offer(S,p,n){const q=S.pl[p],t=typ(S,n);let e,o;
  if(t==='shop'&&q.items.length<MAXI){o=[['dice',6],['key',6],['coaltrap',5],['icetrap',7]].filter(([k,c])=>q.orn>=c&&(k!=='key'||(GATES.length&&!q.items.includes('key')))).map(([k,c])=>({k,c}));if(!o.length)return false;e='shop';o.push({k:'stay'});}
  else if(t==='house'&&!S.dud.includes(n)&&q.orn>=price(q,{c:12})){e='house';o=[{k:'knock',c:price(q,{c:12}),odds:B.HOUSES.length-S.dud.length},{k:'stay'}];}
  else if(t==='up'&&S.left>0&&q.orn>=CLIMB){const l=links(S).find(l=>l.a===n);e='climb';o=[{k:'climb',c:CLIMB,to:l.b,d:dst(S,l.b,p)},{k:'stay',d:dst(S,n,p)}];}
  else return false;S.phase='ev';S.ek=e;S.opts=o;S.pas=1;return true;}
function passed(S,ev,r,p,x){const q=S.pl[p],k=S.ek;S.phase='end';S.opts=null;S.ek=null;S.pas=0;
  if(k==='guard'&&x.k!=='stay'){if(x.k==='pay')ev.push({t:'say',p,k:'toll',d:add(S,p,-10)});else if(r()<.5){S.kg=3;q.deal=1;ev.push({t:'guard',k:'won',p,n:S.sk});}else{const f=q.pos;q.pos=B.back(f,10);S.left=0;ev.push({t:'guard',k:'lost',p,n:S.sk,d:add(S,p,-10),from:f,to:q.pos});S.sk=null;return;}S.phase='star';return;}
  if(k==='shop'&&x.k!=='stay'){add(S,p,-x.c);giveItem(S,p,x.k);ev.push({t:'shop',p,k:x.k,c:x.c});}
  if(x.k==='climb'){const f=q.pos;add(S,p,-x.c);q.pos=x.to;S.left=0;ev.push({t:'link',p,from:f,to:x.to,up:1,c:x.c});arrive(S,ev,r,p,f);return;}
  if(x.k==='knock'){const n=q.pos;add(S,p,-x.c);q.deal=0;if(n===S.star){const w=(S.dud.length>1?2:1)+(S.jb||0);S.jb=0;q.st+=w;S.dud=[];S.star=jar(S,r,n);ev.push({t:'house',p,n,win:1,c:x.c,w});}else{S.dud.push(n);S.left=0;q.pos=B.back(n,5);ev.push({t:'house',p,n,win:0,c:x.c,to:q.pos});return;}}
  if(S.left>0)walk(S,ev,r);else land(S,ev,r);}
// which jar the star hides in: one that somebody is going to pass before long
const jar=(S,r,no)=>{const L=B.HOUSES.filter(h=>h!==no),near=P([],L.filter(h=>S.order.some(p=>{const d=dist(S.pl[p].pos,h);return d>2&&d<32;})));return pick(r,near.length?near:L);};
// dropped right on a star by something other than walking
function arrive(S,ev,r,p,from){const q=S.pl[p],t=q.pos!==from&&starAt(S,q.pos);if(!t)return;if(q.orn>=price(q,t)){if(kept(S))return guard(S,q,t.n,t);S.phase='star';S.sk=t.n;}else if(B.k==='xmas')fall(S,ev,p);}
// the coaster track. In Party Park it throws people from further away the faster it gets
export const track=S=>{const z=new Set(B.CROSS);if(P(0,1))for(let i=0;i<Math.min(3,(B.rail?0:1)+(S.cl||0));i++)for(const n of[...z]){for(const m of NODES[n].next)z.add(m);z.add(B.back(n,1));}z.delete(START);for(const t of B.TRAINS)z.delete(t);return[...z];};
const runOver=(S,p,z=track(S))=>others(S,p).filter(o=>z.includes(S.pl[o].pos)).map(o=>{const a=S.pl[o].pos,b=P(B.back(a,3),START);S.pl[o].pos=b;return[o,add(S,o,P(-10,-10-5*Math.min(3,S.cl||0))),a,b];});
// ---- when the board gets to do something. A few times a game, never twice in one turn, and each time hits harder than the last.
// It takes turns between the board's own trick (the coaster, the tide, the steel ball...) and a show from its deck
const MIXERS=new Set(['whirl','ghosts','quake','ufo','spinr','magnet','floors']);
function calendar(S,r){const T=S.turns,n=T<=8?3:T<=10?4:5,a=Math.min(3,T-1),z=T-1,b=r()<.5?1:0;S.cal={};for(let i=0;i<n;i++)S.cal[Math.round(a+(z-a)*i/Math.max(1,n-1))]=(B.id==='space'?i>0&&i>=n-2||i>0&&(i+b)%2:(i+b)%2)?'own':'show';S.mi=0;S.mn=n;}
const due=S=>S.cal?.[S.round],nextOwn=S=>{const k=Object.keys(S.cal||{}).map(Number).filter(x=>x>S.round&&S.cal[x]==='own').sort((a,b)=>a-b)[0];return k?k-S.round:0;};
// the countdown everyone sees
function clocks(S){const d=nextOwn(S);if(B.id==='midway')S.tr=d;if(B.id==='cove'||B.id==='dino')S.sn=d;if(B.id==='manor')S.dk=d;if(B.id==='pinball')S.bt=d;if(B.id==='toys')S.kd=d;if(B.id==='kitchen')S.gd=d;}
// how hard it hits: 1 the first time, twice as hard by the last
const hits=S=>1+(S.mn>1?Math.min(1,(S.mi||0)/(S.mn-1)):0),hard=(S,x)=>Math.round(x*hits(S));
// who the board picks on. Anyone can be next, the leader only a little more often, and never the same player twice in a row
const mark=(S,r)=>{const t=rank(S,S.order)[0],L=S.order.filter(p=>p!==S.lt||S.order.length<2),p=wpick(r,L.map(x=>[x,x===t?3:2]))[0];S.lt=p;return p;};
// the rival an event space lets you go after. It works its way round everybody instead of always offering the leader
const foe=(S,p,ok=()=>true)=>{const L=others(S,p).filter(ok);return L.length?L[((S.rc||0)+S.round)%L.length]:null;};
// things that happen to the whole board as a new turn begins
function boardTurn(S,ev,r){if(DECK[B.id])return parkTurn(S,ev,r);
  S.sg=Math.max(0,(S.sg||0)-1);const nx=S.nx;S.nx=null;if(nx)show(S,ev,r,nx);
  if(B.BELT){const who=S.order.filter(p=>B.BELT.includes(S.pl[p].pos)).map(p=>{const a=S.pl[p].pos,i=B.BELT.indexOf(a)-P(3,6),b=i<0?B.RIVER_OUT:B.BELT[i];S.pl[p].pos=b;return[p,i<0?add(S,p,P(-5,-10)):0,a,b];});if(who.length)ev.push({t:'belt',who});}
  if(B.id==='manor'){if(S.dark){S.dark=0;S.dk=2;ev.push({t:'lights',on:1});}else if(--S.dk<=0){S.dark=1;S.mx=haunt(S,r);const[a,b]=shuffle(r,S.order),x=S.pl[a].pos,y=S.pl[b].pos;S.pl[a].pos=y;S.pl[b].pos=x;ev.push({t:'lights',on:0,mx:S.mx,sw:x===y?null:[a,b,y,x]});}}
  if(B.k==='dino'){if(--S.sn<=0){S.sn=3;const L=S.thaw?B.FLOE2:B.FLOE,out=S.thaw?B.FLOE2_OUT:B.FLOE_OUT;S.thaw=S.thaw?0:1;const who=S.order.filter(p=>L.includes(S.pl[p].pos)).map(p=>{const f=S.pl[p].pos;S.pl[p].pos=out;return[p,add(S,p,P(-8,-15)),f];});S.traps=S.traps.filter(t=>!L.includes(t.n));setShut(S.thaw?B.season:B.season2);ev.push({t:'erupt',thaw:S.thaw,who,to:out});}
    if(P(0,1)){if(!nx)hunt(S,ev,r);}else if(!nx)stalk(S,ev,r,rank(S,S.order)[0],9,null);}
  if(B.k==='north'&&--S.tr<=0){S.tr=P(3,2);ev.push({t:'train',p:null,from:B.TRAINS[0],to:B.TRAINS[1],hit:runOver(S,null),g:0,stay:1,auto:1});S.cl=(S.cl||0)+1;}
  mine()?.turn(S,ev,r);
  if(B.id==='cove'){if(--S.sn<=0)tide(S,ev,r);}
  else if(B.k==='ice'&&--S.sn<=0){S.sn=2;S.thaw=S.thaw?0:1;const who=S.thaw?S.order.filter(p=>B.FLOE.includes(S.pl[p].pos)).map(p=>{const f=S.pl[p].pos;S.pl[p].pos=B.FLOE_OUT;return[p,add(S,p,-6),f];}):[];if(S.thaw)S.traps=S.traps.filter(t=>!B.FLOE.includes(t.n));setShut(S.thaw?B.season:null);ev.push({t:'season',thaw:S.thaw,who,to:B.FLOE_OUT});}
  if(B.k==='realm'&&--S.wc<=0){S.wc=2;S.war+=Math.floor(r()*3)-1;const win=S.war>0?'f':S.war<0?'i':S.rg==='f'?'i':'f',lose=win==='f'?'i':'f',flip=win!==S.rg?1:0;S.rg=win;S.war=0;
    const hit=S.order.filter(p=>NODES[S.pl[p].pos].rl===lose).map(p=>{const a=S.pl[p].pos,b=B.back(a,3);S.pl[p].pos=b;return[p,add(S,p,-4),a,b];});const al=S.order.filter(p=>S.pl[p].al).map(p=>{const w=S.pl[p].al===win;S.pl[p].al=0;return[p,add(S,p,w?10:-3)];});ev.push({t:'clash',win,flip,hit,al});}
  if(DECK[B.id]&&S.round<S.turns)plan(S,r);mine()?.aim?.(S,r);}

function parkTurn(S,ev,r){const d=due(S);S.sg=Math.max(0,(S.sg||0)-1);const nx=S.nx;S.nx=null;
  if(B.id==='manor'&&S.dark){S.dark=0;ev.push({t:'lights',on:1});}
  if(nx)show(S,ev,r,nx);else if(d==='own')trick(S,ev,r);
  mine()?.turn(S,ev,r,d);
  // quiet turns are when something may be after one player
  if(!d){if(B.BELT){const who=S.order.filter(p=>B.BELT.includes(S.pl[p].pos)).map(p=>{const a=S.pl[p].pos,i=B.BELT.indexOf(a)-6,b=i<0?B.RIVER_OUT:B.BELT[i];S.pl[p].pos=b;return[p,i<0?add(S,p,-10):0,a,b];});if(who.length)ev.push({t:'belt',who});}
    if(B.id==='dino'&&S.round>1)hunt(S,ev,r);if(B.id==='manor'&&S.round>1)follow(S,ev,r);}
  if(B.id==='cove'&&S.kg&&--S.kg===0)ev.push({t:'guard',k:'back',n:S.star});
  if(d)S.mi=(S.mi||0)+1;clocks(S);if(S.cal?.[S.round+1]==='show')plan(S,r);mine()?.aim?.(S,r);}
// the board's own trick
function trick(S,ev,r){
  if(B.id==='midway'){S.cl=Math.round((hits(S)-1)*2);ev.push({t:'train',p:null,from:B.TRAINS[0],to:B.TRAINS[1],hit:runOver(S,null),g:0,stay:1,auto:1});}
  if(B.id==='cove')tide(S,ev,r);
  if(B.id==='kitchen'){show(S,ev,r,{k:'giant'});S.hu=0;}
  if(B.id==='manor'){S.dark=1;S.mx=haunt(S,r);let sw=null;if(!S.mxd&&S.round<S.turns-1&&r()<.5){const[a,b]=shuffle(r,S.order),x=S.pl[a].pos,y=S.pl[b].pos;if(x!==y){S.pl[a].pos=y;S.pl[b].pos=x;sw=[a,b,y,x];S.mxd=1;}}ev.push({t:'lights',on:0,mx:S.mx,sw});}
  if(B.id==='dino'){const L=S.thaw?B.FLOE2:B.FLOE,out=S.thaw?B.FLOE2_OUT:B.FLOE_OUT;S.thaw=S.thaw?0:1;const who=S.order.filter(p=>L.includes(S.pl[p].pos)).map(p=>{const f=S.pl[p].pos;S.pl[p].pos=out;return[p,add(S,p,-hard(S,12)),f];});S.traps=S.traps.filter(t=>!L.includes(t.n));setShut(S.thaw?B.season:B.season2);ev.push({t:'erupt',thaw:S.thaw,who,to:out});}
  if(B.id==='space'){S.bh=S.bh==null?-1:Math.min(S.bh+1,Math.floor(rowsUp()/2));const who=S.order.filter(p=>!riding(S,p)&&ring(S.pl[p].pos)<=S.bh);swallow(S);S.traps=S.traps.filter(t=>S.tt[t.n]!=='void');ev.push({t:'hole',row:S.bh,who:who.map(p=>pull(S,r,p)),tt:S.tt,lk:S.lk});}}
// the ghost picks somebody, stays with them (or whoever they pass it to) for three turns, and then leaves everyone alone for a while
function follow(S,ev,r){if(!S.gh){if(S.round>=(S.gq||2)&&S.round<S.turns)S.gh={p:mark(S,r),n:3},ev.push({t:'haunt',k:'new',p:S.gh.p});return;}
  const g=S.gh,p=g.p,d=add(S,p,-8),e={t:'haunt',k:'take',p,d};if(!d){e.from=S.pl[p].pos;e.to=S.pl[p].pos=clear(S,B.back(e.from,8));}if(--g.n<=0){S.gh=null;S.gq=S.round+4;S.lt=p;e.bye=1;}ev.push(e);}

// ---- the big shows. Every Party Park board has its own deck, and the next one is announced a turn early so there is time to plan
export const DECK={...DECK3,midway:['parade','jackpot','balloons','bump'],cove:['broad','kraken','fleet','whirl'],manor:['trapfl','purse','floors','ghosts'],kitchen:['pan','popcorn','sneeze','jars'],dino:['herd','dactyl','eggs','quake'],space:['meteor','ufo','zerog','warp','shower','surge','spinr']};
const last=S=>rank(S,S.order).at(-1);
// everyone trading places happens once a game at most, and never in the last two turns
function plan(S,r){const ok=k=>!MIXERS.has(k)||!S.mxd&&S.round+1<S.turns-1;let b=(S.db||[]).filter(ok);if(!b.length){b=shuffle(r,DECK[B.id].filter(ok));if(b.at(-1)===S.dl)b.unshift(b.pop());}const k=b.pop();S.db=b;S.dl=k;if(MIXERS.has(k))S.mxd=1;const nx={k};
  const at=S.order.map(p=>S.pl[p].pos);
  {const z=mine()?.zone?.(S,r,k);if(z)nx.z=z;}
  if(k==='meteor'){const rows=[...new Set(B.IDS.main.map(n=>NODES[n].row))].filter(q=>q>=0);nx.row=wpick(r,rows.map(q=>[q,1+3*at.filter(n=>NODES[n].row===q).length]))[0];nx.z=B.IDS.main.filter(n=>(NODES[n].row===nx.row||NODES[n].row===(rows.includes(nx.row+1)?nx.row+1:nx.row-1))&&n!==B.TOP);}
  if(k==='broad'){const z=new Set();for(const n of at)for(const m of shuffle(r,ahead(n,10).filter(m=>m!==START&&!starAt(S,m)&&!B.season.includes(NODES[m].path))).slice(0,6))z.add(m);nx.z=[...z];}
  if(k==='trapfl'){const f=wpick(r,[...Array(B.D.F-1)].map((_,i)=>[i+1,1+3*at.filter(n=>B.floor(n)===i+1).length]))[0];nx.z=NODES.map(n=>n.id).filter(n=>n!==START&&B.floor(n)===f&&B.flat(n));}
  if(k==='pan'){const a=NODES[B.fwd(pick(r,at),6)];nx.z=NODES.filter(n=>n.id!==START&&Math.hypot(n.x-a.x,n.z-a.z)<7.4*Math.min(B.f,1.2)).map(n=>n.id);}
  S.nx=nx;}
// ---- every board has one danger that keeps building until the last turn
// the turn the black hole opens
export const holeAt=S=>Object.keys(S.cal||{}).map(Number).sort((a,b)=>a-b).find(k=>S.cal[k]==='own')??S.turns+1;
const rowsUp=()=>Math.max(...B.IDS.main.map(n=>NODES[n].row));
const swallow=S=>{if(S.bh==null||!S.tt)return;for(const n of B.IDS.main)if(n!==START&&n!==B.TOP&&ring(n)<=S.bh)S.tt[n]='void';S.lk=S.lk.filter(l=>{if(S.tt[l.a]!=='void'&&S.tt[l.b]!=='void')return true;for(const n of[l.a,l.b])if(S.tt[n]!=='void')S.tt[n]='g';return false;});};
// pulled into the hole and thrown out the other side, somewhere on the rings above it
const pull=(S,r,p,d=10)=>{const a=S.pl[p].pos,L=B.IDS.main.filter(n=>ring(n)>S.bh&&ring(n)<=S.bh+2&&n!==B.TOP&&S.tt[n]!=='void'),to=pick(r,L);S.pl[p].pos=to;S.pl[p].slow=0;return[p,add(S,p,-d),a,to];};
// the T. rex picks one player and stays on them until it bites or they have outrun it three times
function hunt(S,ev,r){if(!S.hunt||S.hunt.n<=0){if(S.round<(S.hq||2)||S.round>=S.turns)return;S.hunt={p:mark(S,r),n:3};S.hq=S.round+7;ev.push({t:'hunt',k:'new',p:S.hunt.p});return;}
  const h=S.hunt;h.n--;stalk(S,ev,r,h.p,14,null);if(ev.findLast(e=>e.t==='rex')?.hit.some(x=>x[0]===h.p))S.hunt=null;else if(h.n<=0){S.hunt=null;ev.push({t:'hunt',k:'safe',p:h.p,d:add(S,h.p,15)});}}
// the Kraken sits on the star. Pay it, fight it, or walk on by
function guard(S,q,n,st){S.phase='ev';S.ek='guard';S.pas=1;S.sk=n;S.opts=[...(q.orn>=price(q,st)+10?[{k:'pay',c:10}]:[]),{k:'fight'},{k:'stay'}];}
const kept=S=>B.id==='cove'&&!S.kg&&P(0,1);
// the nearest space to this one on another level of the mansion
const lvl=(f,a)=>NODES.map(n=>n.id).filter(n=>n!==START&&B.floor(n)===f&&B.flat(n)).sort((x,y)=>Math.hypot(NODES[x].x-a.x,(NODES[x].z-a.z)*.6)-Math.hypot(NODES[y].x-a.x,(NODES[y].z-a.z)*.6))[0];
const clear=(S,n)=>{let i=0;while((starAt(S,n)||n===B.TOP)&&i++<4)n=B.back(n,1);return n;};
// the space straight above or below on the tower
export const ring=n=>{let m=n;while(NODES[m].row===-2&&m<B.TOP)m++;return n===B.TOP||m===B.TOP?rowsUp()+1:NODES[m].row;};
export const rowTo=(n,k)=>{const q=ring(n)+k,L=B.IDS.main.filter(m=>NODES[m].row===q&&m!==B.TOP);if(ring(n)<-1||q<-1||!L.length)return null;return L.sort((a,b)=>Math.abs(NODES[a].x-NODES[n].x)-Math.abs(NODES[b].x-NODES[n].x))[0];};
const onto=(S,n,t)=>{if(S.tt)S.tt[n]=t;else(S.mx??={})[n]=t;};
export const took=(S,n)=>{if(S.tt)S.tt[n]='g';else if(S.mx)delete S.mx[n];};
// scatter prizes on plain spaces, mostly where people are about to walk
function scatter(S,r,c,t){const ok=n=>n!==START&&!starAt(S,n)&&['g','r'].includes(typ(S,n))&&NODES[n].path==='main'&&!S.order.some(p=>S.pl[p].pos===n);const near=shuffle(r,[...new Set(S.order.flatMap(p=>ahead(S.pl[p].pos,12)))].filter(ok)),far=shuffle(r,B.IDS.main.filter(n=>ok(n)&&!near.includes(n)));const o=near.slice(0,c-2).concat(far).slice(0,c);o.forEach(n=>onto(S,n,t));return o;}
function show(S,ev,r,{k,z,row,bets}){const e={t:'big',k,m:[],z:z||[]},mv=(p,to,d=0)=>{const q=S.pl[p],a=q.pos;q.pos=to;e.m.push([p,d?add(S,p,hard(S,d)):0,a,to]);},on=S.order.filter(p=>!riding(S,p)),rnd=(a,b)=>a+Math.floor(r()*(b-a+1));
  const grab=v=>{const p=mark(S,r);v=Math.round(v*(.5+hits(S)/2))-(k==='giant'?Math.min(12,4*(S.hu||0)):0);const L=others(S,p),d=-add(S,p,-v),s=Math.floor(d/L.length);e.o=p;e.d=-d;e.g=Object.fromEntries(L.map(o=>[o,add(S,o,Math.max(1,s))]));const c=B.IDS.main.filter(n=>n!==START&&dist(S.pl[p].pos,n)>8&&!starAt(S,n));mv(p,pick(r,c));};
  const rain=(a,b,n,t)=>{e.g=Object.fromEntries(S.order.map(p=>[p,add(S,p,hard(S,rnd(a,b)))]));const l=last(S);e.o=l;e.g[l]+=add(S,l,8);const i=rItem(r);if(giveItem(S,l,i))e.i=i;e.dr=scatter(S,r,n,t);};
  const turn=()=>{const L=S.order.map(p=>S.pl[p].pos),j=rnd(1,S.order.length-1);S.order.forEach((p,i)=>mv(p,L[(i+j)%L.length]));};
  const own=mine()?.show[k];if(own)own(S,e,r,{mv,z:z||[],grab,rain,lose:(p,d)=>{(e.g??={})[p]=add(S,p,hard(S,d));},scatter:(n,t)=>scatter(S,r,n,t)});
  switch(k){
    case 'parade':for(const p of S.order)mv(p,clear(S,B.fwd(S.pl[p].pos,8)),5);break;
    case 'herd':for(const p of S.order)mv(p,clear(S,B.fwd(S.pl[p].pos,rnd(6,14))));break;
    case 'bump':for(const p of S.order){const n=rnd(5,12);mv(p,clear(S,r()<.55?B.fwd(S.pl[p].pos,n):B.back(S.pl[p].pos,n)));}break;
    case 'sneeze':{const l=last(S);for(const p of S.order)mv(p,clear(S,p===l?B.fwd(S.pl[p].pos,14):B.back(S.pl[p].pos,rnd(6,10))));e.o=l;break;}
    case 'jackpot':{e.b={};e.pot=10;for(const p of S.order){const n=Math.min(S.pl[p].orn,Math.max(0,Math.floor(bets?.[p])||0));if(n){e.b[p]=n;add(S,p,-n);e.pot+=n;}}const L=Object.entries(e.b);if(L.length){e.w=wpick(r,L)[0];add(S,e.w,e.pot);}else e.pot=0;break;}
    case 'balloons':rain(1,4,8,'gift');break;
    case 'popcorn':rain(2,6,7,'gift');break;
    case 'eggs':rain(1,4,8,'gift');break;
    case 'fleet':rain(3,8,7,'chest');break;
    case 'shower':rain(4,9,6,'gem');break;
    case 'kraken':case 'giant':grab(20);break;
    case 'whirl':case 'ghosts':case 'quake':turn();break;
    case 'broad':for(const p of S.order)if(z.includes(S.pl[p].pos))mv(p,clear(S,B.back(S.pl[p].pos,9)),-12);e.dr=shuffle(r,z.filter(n=>['g','r'].includes(typ(S,n))&&NODES[n].path==='main'&&!S.order.some(p=>S.pl[p].pos===n))).slice(0,4);e.dr.forEach(n=>onto(S,n,'chest'));break;
    case 'pan':for(const p of S.order)if(z.includes(S.pl[p].pos))mv(p,clear(S,r()<.6?B.fwd(S.pl[p].pos,rnd(10,16)):B.back(S.pl[p].pos,rnd(8,12))),6);break;
    case 'trapfl':for(const p of S.order)if(z.includes(S.pl[p].pos)){const a=NODES[S.pl[p].pos],f=B.floor(a.id)-1;mv(p,clear(S,lvl(f,a)),-10);}break;
    case 'floors':for(const p of S.order){const a=NODES[S.pl[p].pos],f=(B.floor(a.id)+1)%B.D.F;mv(p,clear(S,lvl(f,a)));}break;
    case 'purse':{const a=mark(S,r),b=pick(r,others(S,a)),x=S.pl[a].orn,y=S.pl[b].orn;S.pl[a].orn=y;S.pl[b].orn=x;e.o=a;e.w=b;e.g={[a]:y-x,[b]:x-y};break;}
    case 'jars':S.dud=[];S.star=jar(S,r);S.jb=1;break;
    case 'dactyl':{const l=last(S);mv(l,B.back(S.star,3),10);e.o=l;break;}
    case 'meteor':for(const p of on)if(z.includes(S.pl[p].pos))mv(p,rowTo(S.pl[p].pos,-2)??START,-10);e.dr=shuffle(r,z.filter(n=>['g','r'].includes(typ(S,n)))).slice(0,3);e.dr.forEach(n=>onto(S,n,'gem'));break;
    case 'zerog':for(const p of on){const n=rowTo(S.pl[p].pos,2)??rowTo(S.pl[p].pos,1);if(n!=null)mv(p,n);}e.g=Object.fromEntries(S.order.filter(p=>!e.m.some(x=>x[0]===p)).map(p=>[p,add(S,p,6)]));break;
    case 'ufo':{const up=p=>dist(S.pl[p].pos,B.TOP),L=S.order.slice().sort((a,b)=>up(a)-up(b)),a=L[0],b=L.at(-1),x=S.pl[a].pos,y=S.pl[b].pos;if(x===y){e.g=Object.fromEntries(S.order.map(p=>[p,add(S,p,5)]));break;}mv(a,y);mv(b,x);e.o=a;e.w=b;break;}
    case 'warp':for(const p of S.order)S.pl[p].wd=3;break;
    case 'surge':S.sg=3;break;
    case 'spinr':{const fix=new Set([START,B.TOP,...S.lk.flatMap(l=>[l.a,l.b])]),rows=[...new Set(B.IDS.main.map(n=>NODES[n].row))].filter(q=>q>=-1);for(const q of rows){const L=B.IDS.main.filter(n=>NODES[n].row===q&&!fix.has(n)),t=shuffle(r,L.map(n=>S.tt[n]));L.forEach((n,i)=>S.tt[n]=t[i]);}for(const p of on){const L=B.IDS.main.filter(n=>NODES[n].row===NODES[S.pl[p].pos].row&&n!==B.TOP),i=L.indexOf(S.pl[p].pos);if(L.length>1)mv(p,L[(i+4)%L.length]);}break;}
  }for(const m of e.m)if(S.pl[m[0]].pos===START&&B.RAIL)S.pl[m[0]].slow=0;ev.push(e);}
// Pirate Cove. High tide swallows the beaches and everybody on them. Low tide leaves treasure lying on the sand
const sunk=(S,r)=>{const o={},L=B.BEACH.concat(B.FLOE).filter(n=>['g','r'].includes(NODES[n].t));shuffle(r,L).slice(0,Math.ceil(L.length*.6)).forEach(n=>o[n]='chest');return o;};
function tide(S,ev,r){S.sn=2;S.thaw=S.thaw?0:1;const wet=S.order.filter(p=>B.BEACH.includes(S.pl[p].pos)||B.FLOE.includes(S.pl[p].pos)),e={t:'season',thaw:S.thaw,who:[],cove:1};
  if(S.thaw){const L=B.SHORE.filter(n=>!starAt(S,n));for(const p of wet){const f=S.pl[p].pos,to=pick(r,L);S.pl[p].pos=to;e.who.push([p,add(S,p,-hard(S,10)),f,to]);}S.traps=S.traps.filter(t=>!B.FLOE.includes(t.n)&&!B.BEACH.includes(t.n));S.mx=Object.fromEntries(B.BEACH.map(n=>[n,'wave']));}
  else{for(const p of wet)e.who.push([p,add(S,p,8),S.pl[p].pos,S.pl[p].pos]);S.mx=sunk(S,r);}
  setShut(S.thaw?B.season:null);ev.push(e);}

// the ghosts shuffle what is on the floor. Secret passages stay where they are
const haunt=(S,r)=>{const fix=new Set([START]);for(const l of B.LINKS){fix.add(l.a);fix.add(l.b);}const ids=NODES.filter(n=>!fix.has(n.id)&&n.path!=='lift').map(n=>n.id),t=shuffle(r,ids.map(i=>typ(S,i)));return Object.fromEntries(ids.map((n,i)=>[n,t[i]]));};
// the T. rex runs along the trail toward somebody and bites whoever it catches first
export const trail=(a,b)=>{const q=[[a]],s=new Set([a]);while(q.length){const p=q.shift(),n=p.at(-1);if(n===b)return p.slice(1);for(const m of NODES)if(!s.has(m.id)&&(m.next.includes(n)||NODES[n].next.includes(m.id))&&!B.closed.includes(m.path)&&!shutNow(m.path)&&B.FLY?.[m.id]!==n&&B.FLY?.[n]!==m.id){s.add(m.id);q.push([...p,m.id]);}}return[];};
const shutNow=p=>isShut(p)||(B.season.includes(p)&&!canGo2(p))||(B.season2.includes(p)&&!canGo2(p)),canGo2=p=>{const e=NODES.find(n=>n.path!==p&&n.next.some(m=>NODES[m].path===p));return!e||canGo(e.id,e.next.find(m=>NODES[m].path===p),true);};
function stalk(S,ev,r,who,n,by){const path=[],full=trail(S.rex,S.pl[who].pos);for(const m of full.slice(0,n)){path.push(m);if(S.order.some(p=>S.pl[p].pos===m&&p!==by))break;}if(path.length)S.rex=path.at(-1);const hit=S.order.filter(p=>p!==by&&S.pl[p].pos===S.rex).map(p=>{const a=S.pl[p].pos,b=B.back(a,P(4,12));S.pl[p].pos=b;return[p,add(S,p,P(-8,-15)),a,b];});if(by)add(S,by,-hit.reduce((a,h)=>a+h[1],0));ev.push({t:'rex',path,hit,o:who,by});}
// walk until a decision, or land
function walk(S,ev,r){const p=S.order[S.cur],q=S.pl[p];let path=[];const flush=()=>{if(path.length){ev.push({t:'move',p,path,left:S.left});path=[];}};
  while(S.left>0){let to;
    if(S.go!=null){to=S.go;S.go=null;}
    else{const nx=NODES[q.pos].next.filter(m=>canGo(q.pos,m,q.items.includes('key')));
      if(nx.length>1){flush();S.phase='junction';S.opts=nx;return;}to=nx[0];}
    const g=gateAt(q.pos,to);if(g){flush();q.items.splice(q.items.indexOf('key'),1);ev.push({t:'gate',p,id:g.id});}
    const was=q.pos;q.pos=to;q.steps++;S.left--;path.push(to);
    if(S.mg0){const m={};for(const o of others(S,p))if(S.pl[o].pos===to&&!S.mg0.includes(o)){S.mg0.push(o);const d=add(S,o,-5);if(d)m[o]=d;}if(Object.keys(m).length){flush();const d=-Object.values(m).reduce((a,x)=>a+x,0);add(S,p,d);ev.push({t:'pull',p,m,d});}}
    if(S.gh?.p===p){const o=others(S,p).find(o=>S.pl[o].pos===to);if(o){S.gh.p=o;flush();ev.push({t:'haunt',k:'pass',p,o});}}
    if(mine()?.step?.(S,ev,p,was,to,flush)){S.phase='end';return;}
    const ti=S.traps.findIndex(t=>t.n===to&&t.k==='icetrap'&&t.by!==p);
    if(ti>=0){const t=S.traps.splice(ti,1)[0];flush();if(q.bb){q.bb=0;ev.push({t:'pop',p,n:to,k:'icetrap'});continue;}S.left=0;ev.push({t:'trapHit',p,n:to,k:'icetrap',by:t.by});S.phase='end';return;}
    const st=starAt(S,to);if(st){if(B.k==='xmas')S.left=0;if(q.orn>=price(q,st)){flush();if(kept(S))return guard(S,q,to,st);S.phase='star';S.sk=to;return;}if(B.k==='xmas'){flush();fall(S,ev,p);S.phase='end';return;}}
    if(S.left>0&&offer(S,p,to)){flush();return;}
  }flush();land(S,ev,r);}
function gift(S,ev,r,p){const q=S.pl[p];q.gifts++;const box=pick(r,['gift_red','gift_green','gift_blue','gift_gold','gift_purple','bag','bag']);const x=r();
  if(x<.02){q.st++;ev.push({t:'gift',p,box,k:'star'});return;}
  if(x<.47&&q.items.length<MAXI){const k=rItem(r);giveItem(S,p,k);ev.push({t:'gift',p,box,k});return;}
  const v=5+Math.floor(r()*8);add(S,p,v);ev.push({t:'gift',p,box,k:'orn',v});}
function land(S,ev,r){const p=S.order[S.cur],q=S.pl[p],n=NODES[q.pos],ty=typ(S,q.pos),own=S.tt?0:S.mx?.[q.pos]===ty&&B.id!=='manor';S.phase='end';if((ty==='shop'||ty==='house')&&S.seen!==q.pos&&offer(S,p,q.pos)){S.seen=q.pos;return;}S.seen=null;
  const ti=S.traps.findIndex(t=>t.n===q.pos&&t.k==='coaltrap'&&t.by!==p);
  if(ti>=0){const t=S.traps.splice(ti,1)[0];const d=-add(S,p,P(-10,-15));if(S.pl[t.by])add(S,t.by,d);ev.push({t:'trapHit',p,n:q.pos,k:'coaltrap',by:t.by,d});}
  if(mine()?.land?.(S,ev,r,p,ty))return;
  switch(ty){
    case 'g':ev.push({t:'orn',p,d:add(S,p,S.dbx?6:3)});if(r()<(B.closed.includes(n.path)?1:.27))gift(S,ev,r,p);break;
    case 'r':{const d=add(S,p,q.clv?10:-3),e={t:'orn',p,d};if(q.clv)e.lck=1;else if(B.TREE){S.pot=Math.min(40,(S.pot||0)-d);e.pot=S.pot;}if(B.id==='kitchen'&&S.gd&&S.hu<3){S.hu++;e.fed=1;}ev.push(e);break;}
    case 'void':{const w=pull(S,r,p,5);ev.push({t:'hole',one:1,row:S.bh,who:[w]});arrive(S,ev,r,p,n.id);break;}
    case 'dig':case 'meat':case 'k':case 'train':case 'sleigh':case 'slope':case 'lake':case 'globe':case 'river':case 'cannon':case 'spin':case 'caramel':case 'slide':case 'bliz':case 'yeti':case 'aurora':case 'worm':case 'rkt':case 'dn':case 'lever':case 'war':case 'gey':case 'poi':case 'bulb':case 'cane':case 'wrap':case 'flip':case 'plung':case 'dart':case 'urn':case 'totem':case 'claw':case 'wind':case 'army':case 'crank':{
      const o=choices(S,p,ty);S.ek=ty;if(o.length===1){resolve(S,ev,r,p,o[0]);break;}S.phase='ev';S.opts=o;break;}
    case 'up':{const l=links(S).find(l=>l.a===q.pos),f=q.pos;q.pos=l.b;ev.push({t:'link',p,from:f,to:l.b,up:1});arrive(S,ev,r,p,f);break;}
    case 'gift':gift(S,ev,r,p);if(own)took(S,n.id);break;
    case 'chest':{q.gifts++;took(S,n.id);if(r()<.22&&q.items.length<MAXI){const k=rItem(r);giveItem(S,p,k);ev.push({t:'gift',p,box:'chest',k});break;}const v=8+Math.floor(r()*8);add(S,p,v);ev.push({t:'gift',p,box:'chest',k:'orn',v});break;}
    case 'gem':took(S,n.id);ev.push({t:'say',p,k:'gem',d:add(S,p,10)});break;
    // out in the surf: ride a wave ahead, or meet a shark
    case 'wave':if(r()<.58){const to=clear(S,B.fwd(q.pos,9));q.pos=to;ev.push({t:'wave',p,ok:1,from:n.id,to,d:add(S,p,8)});arrive(S,ev,r,p,n.id);}else{const to=B.back(q.pos,8);q.pos=to;ev.push({t:'wave',p,ok:0,from:n.id,to,d:add(S,p,-12)});}break;
    case 'snap':q.skip=1;ev.push({t:'snap',p});break;
    case 'jack':q.pos=START;ev.push({t:'jack',p,from:n.id});break;
    case 'fl':ev.push({t:'burn',p,d:add(S,p,-6)});break;
    case 'dark':ev.push({t:'none',p});break;
    case 'fr':q.slow='i';ev.push({t:'freeze',p,o:p});break;
    case 'shop':case 'house':case 'king':ev.push({t:'none',p});break;
    case 'mini':S.phase='mini';ev.push({t:'none',p,x:'mini'});break;
    case 'tree':{const v=S.pot||8;add(S,p,v);S.pot=5;ev.push({t:'tree',p,m:{[p]:v},pot:5});break;}
    case 'wheel':{const w=wpick(r,WHEEL),i=WHEEL.indexOf(w);const e={t:'wheel',p,i,x:w[0]};if(w[1]==='orn')e.d=add(S,p,w[2]);if(w[1]==='all'){e.m={};for(const o of S.order)e.m[o]=add(S,o,w[2]);}if(w[1]==='star')q.st++;if(w[1]==='item'){const k=rItem(r);if(giveItem(S,p,k))e.k=k;else e.d=add(S,p,8);}ev.push(e);break;}
    case 'thief':{const c=others(S,p).filter(o=>S.pl[o].orn>0||S.pl[o].st>0);if(!c.length){ev.push({t:'orn',p,d:add(S,p,5)});break;}S.phase='steal';S.opts=c;break;}
  }}
// Event spaces: what the player may choose, then what the choice does.
// c = price, g = gain, o = the player it hits, d = steps to the star from where it leaves you
const rank=(S,l)=>l.slice().sort((x,y)=>S.pl[y].st-S.pl[x].st||S.pl[y].orn-S.pl[x].orn);
export function choices(S,p,t){const q=S.pl[p],can=c=>q.orn>=c,key=q.items.includes('key');const D=n=>dst(S,n,p);const top=P(rank(S,others(S,p)).sort((x,y)=>riding(S,x)-riding(S,y))[0],foe(S,p,x=>!riding(S,x))??others(S,p)[0]),o=[];const put=(k,x={})=>o.push({k,...x});
  mine()?.choices?.(S,p,t,put);
  switch(t){
    case 'k':if(can(8))put('pay',{c:8});put('face');break;
    case 'train':{const to=B.TRAINS.find(x=>x!==q.pos);put('ride',{to,d:D(to)});put('send',{d:D(q.pos)});break;}
    case 'sleigh':{const n=B.back(S.star,2),now=D(q.pos)??99;if(can(10)&&n!==q.pos&&D(n)!=null&&D(n)<=3&&now-D(n)>=3&&!B.closed.includes(NODES[n].path))put('star',{c:10,to:n,d:D(n)});put('free',{g:4});break;}
    case 'slope':put('go',{d:D(B.SLOPE_END)});put('stay',{d:D(q.pos)});break;
    case 'lake':put('dash',{g:12});put('safe',{c:3});break;
    case 'globe':for(const x of rank(S,others(S,p)))if(S.pl[x].pos!==q.pos)put('swap',{o:x,d:D(S.pl[x].pos)});put('stay',{d:D(q.pos)});break;
    case 'river':put('ride',{d:D(B.RIVER_OUT)});put('drink',{g:6});break;
    case 'cannon':for(const n of[5,10,15]){const to=B.fwd(q.pos,n);put('fire',{n,to,d:D(to)});}break;
    case 'spin':{const i=S.order.indexOf(p),k=S.order.length;const a=S.order[(i+1)%k],b=S.order[(i+k-1)%k];put('next',{o:a,d:D(S.pl[a].pos)});if(b!==a)put('prev',{o:b,d:D(S.pl[b].pos)});put('stay',{d:D(q.pos)});break;}
    case 'caramel':if(can(5))put('free',{c:5});if(can(8)&&!S.pl[top].slow)put('fling',{c:8,o:top});put('stuck');break;
    case 'slide':{const to=B.SLIDE[q.pos];put('go',{to,d:D(to)});put('stay',{d:D(q.pos)});break;}
    case 'bliz':put('blow');if(!S.pl[top].slow)put('freeze',{o:top});break;
    case 'yeti':if(rank(S,S.order)[0]===p)put('lose',{c:Math.min(8,q.orn)});else put('rob',{o:top,g:Math.min(8,S.pl[top].orn)});if(can(5))put('star',{c:5});break;
    case 'dn':{const l=links(S).find(l=>l.b===q.pos);if(can(5))put('hold',{c:5,d:D(q.pos)});put('drop',{to:l.a,d:D(l.a)});break;}
    case 'lever':put('flip');put('oil',{g:5});break;
    case 'war':put('f',{al:'f'});put('i',{al:'i'});break;
    case 'gey':{const to=B.GEY[q.pos];put('go',{to,d:D(to)});put('stay',{d:D(q.pos)});break;}
    case 'poi':case 'wrap':if(can(5))put('free',{c:5});if(can(8)&&!S.pl[top].slow&&!riding(S,top))put('fling',{c:8,o:top});put('stuck');break;
    case 'bulb':put('plug',{g:12});put('skip',{g:3});break;
    case 'cane':{const up=others(S,p).filter(o=>S.pl[o].pos>q.pos).sort((x,y)=>S.pl[y].pos-S.pl[x].pos)[0];if(up)put('pull',{o:up});const to=B.fwd(q.pos,Math.min(6,B.TOP-q.pos));put('swing',{to,d:D(to)});break;}
    case 'worm':put('leap');put('skip',{g:3});break;
    case 'rkt':{const up=rowTo(q.pos,1);if(can(6)&&up!=null)put('blast',{c:6,to:up,d:D(up)});const v=others(S,p).filter(o=>!riding(S,o)).sort((a,b)=>S.pl[b].pos-S.pl[a].pos)[0];if(can(4)&&v)put('aim',{c:4,o:v});put('skip',{g:3});break;}
    case 'dig':if(can(4))put('deep',{c:4});put('sift',{g:3});break;
    case 'meat':for(const x of rank(S,others(S,p)).slice(0,3))put('lure',{o:x});put('calm',{g:4});break;
    case 'aurora':put('orn',{g:8});if(q.items.length<MAXI)put('item');if(!q.deal)put('deal');break;
  }return o;}
function resolve(S,ev,r,p,x){const q=S.pl[p],t=S.ek,from=q.pos;S.phase='end';S.opts=null;S.ek=null;S.left=0;const say=(k,d=0)=>ev.push({t:'say',p,k,d});
  const sweep=(L,out,d)=>others(S,p).filter(o=>L.includes(S.pl[o].pos)).map(o=>{const f=S.pl[o].pos;S.pl[o].pos=out;return[o,add(S,o,d),f];});
  const sum=w=>w.reduce((a,x)=>a-x[1],0);
  if(mine()?.resolve?.(S,ev,r,p,x,t)){if(S.phase==='end')arrive(S,ev,r,p,from);return;}
  switch(t+'.'+x.k){
    case 'dig.deep':{const w=wpick(r,[['chest',40],['item',28],['crab',22],['star',4]])[0],e={t:'dig',p,k:w};add(S,p,-4);if(w==='star')q.st++;else if(w==='crab')e.d=add(S,p,-5);else if(w==='item'){const k=rItem(r);if(giveItem(S,p,k))e.i=k;else{e.k='chest';e.d=add(S,p,10);}}else e.d=add(S,p,10+Math.floor(r()*9));ev.push(e);break;}
    case 'dig.sift':say('sift',add(S,p,3));break;
    case 'worm.leap':{const x0=r(),k=x0<.35?2:x0<.75?1:0,to=k?rowTo(q.pos,k)??rowTo(q.pos,1)??B.back(B.TOP,2):START;q.pos=to;ev.push({t:'worm',p,from,to,k});break;}
    case 'worm.skip':case 'rkt.skip':say('skip',add(S,p,3));break;
    case 'rkt.blast':add(S,p,-6);q.pos=x.to;ev.push({t:'rkt',p,o:p,from,to:x.to,c:6,up:1});break;
    case 'rkt.aim':{add(S,p,-4);const o=S.pl[x.o],a=o.pos,to=rowTo(a,-2)??START,d=add(S,x.o,-12);o.pos=to;if(to===START)o.slow=0;add(S,p,-d);ev.push({t:'rkt',p,o:x.o,from:a,to,c:4,d,g:-d,up:0});break;}
    case 'meat.lure':ev.push({t:'say',p,k:'lure',d:0});if(P(0,1))S.hunt={p:x.o,n:2};stalk(S,ev,r,x.o,10,p);break;
    case 'meat.calm':say('calm',add(S,p,4));break;
    case 'k.pay':say('bribe',add(S,p,-8));break;
    case 'k.face':krampus(S,ev,r,p);break;
    case 'train.ride':case 'train.send':{const to=B.TRAINS.find(n=>n!==from),hit=runOver(S,p);const g=hit.reduce((a,h)=>a-h[1],0);add(S,p,g);const e={t:'train',p,from,to,hit,g};if(x.k==='send')e.stay=1;else q.pos=to;ev.push(e);break;}
    case 'sleigh.star':q.pos=x.to;ev.push({t:'sleigh',p,to:x.to,d:add(S,p,-10)});break;
    case 'sleigh.free':{const c=NODES.filter(m=>m.id!==from&&m.t==='g'&&!B.closed.includes(m.path)&&m.id!==S.star).map(m=>m.id);const to=pick(r,c);q.pos=to;ev.push({t:'sleigh',p,to,d:add(S,p,4)});break;}
    case 'slope.go':{const w=sweep(B.SLOPE,B.SLOPE_END,-6),g=sum(w);q.pos=B.SLOPE_END;add(S,p,g);ev.push({t:'slope',p,who:[[p,0,from],...w],to:B.SLOPE_END,g});break;}
    case 'slope.stay':say('sneak');break;
    case 'lake.safe':say('crawl',add(S,p,-3));break;
    case 'lake.dash':if(r()<.5){say('dash',add(S,p,12));break;}{const w=[[p,add(S,p,-6)],...sweep(B.LAKE,B.LAKE_OUT,-6)];q.pos=B.LAKE_OUT;q.slow='i';ev.push({t:'lake',p,who:w,to:B.LAKE_OUT,ice:1});break;}
    case 'globe.swap':{const o=S.pl[x.o];q.pos=o.pos;o.pos=from;ev.push({t:'swap',p,o:x.o,a:q.pos,b:from});break;}
    case 'river.ride':{const w=sweep(B.RIVER,B.RIVER_OUT,-5),g=sum(w);q.pos=B.RIVER_OUT;add(S,p,g);ev.push({t:'river',p,who:[[p,0],...w],to:B.RIVER_OUT,g});break;}
    case 'river.drink':say('drink',add(S,p,6));break;
    case 'cannon.fire':q.pos=x.to;ev.push({t:'cannon',p,from,to:x.to});break;
    case 'spin.next':case 'spin.prev':{const L=S.order.map(o=>S.pl[o].pos),k=S.order.length,j=x.k==='next'?1:k-1;ev.push({t:'spin',p,m:S.order.map((o,i)=>{const b=L[(i+j)%k];S.pl[o].pos=b;return[o,L[i],b];})});break;}
    case 'caramel.free':say('free',add(S,p,-5));break;
    case 'caramel.fling':add(S,p,-8);S.pl[x.o].slow='c';ev.push({t:'caramel',p:x.o,by:p,c:8});break;
    case 'caramel.stuck':q.slow='c';ev.push({t:'caramel',p});break;
    case 'slide.go':{const hit=others(S,p).filter(o=>S.pl[o].pos===x.to).map(o=>[o,add(S,o,-5)]),g=sum(hit);q.pos=x.to;add(S,p,g);ev.push({t:'slide',p,from,to:x.to,hit,g});break;}
    case 'bliz.blow':ev.push({t:'bliz',p,m:others(S,p).map(o=>{const a=S.pl[o].pos,b=B.back(a,P(4,9));S.pl[o].pos=b;return[o,a,b];})});break;
    case 'bliz.freeze':S.pl[x.o].slow='i';ev.push({t:'freeze',p,o:x.o});break;
    case 'yeti.lose':ev.push({t:'yeti',p,o:p,d:add(S,p,-8),g:0});break;
    case 'yeti.rob':{const d=add(S,x.o,-8);add(S,p,-d);ev.push({t:'yeti',p,o:x.o,d,g:-d});break;}
    case 'yeti.star':ev.push({t:'yetistar',p,d:add(S,p,-5)});newStar(S,ev,r);break;
    case 'aurora.orn':case 'aurora.item':case 'aurora.deal':{const l=rank(S,S.order).at(-1),m={};if(x.k==='orn')m[p]=add(S,p,8);m[l]=(m[l]||0)+add(S,l,5);ev.push({t:'aurora',p,o:l,m});if(x.k==='item'){const k=rItem(r);giveItem(S,p,k);ev.push({t:'gift',p,box:'gift_blue',k});}if(x.k==='deal'){q.deal=1;say('deal');}break;}
    case 'dn.hold':say('hold',add(S,p,-5));break;
    case 'dn.drop':q.pos=x.to;ev.push({t:'link',p,from,to:x.to,up:0});break;
    case 'lever.flip':S.flip=S.flip?0:1;ev.push({t:'flip',p,f:S.flip});break;
    case 'lever.oil':say('oil',add(S,p,5));break;
    case 'war.f':case 'war.i':S.war+=x.k==='f'?2:-2;q.al=x.k;ev.push({t:'pledge',p,k:x.k,war:S.war});break;
    case 'gey.go':q.pos=x.to;ev.push({t:'geyser',p,from,to:x.to});break;
    case 'poi.free':case 'wrap.free':say('free',add(S,p,-5));break;
    case 'poi.fling':case 'wrap.fling':add(S,p,-8);S.pl[x.o].slow=t==='poi'?'p':'w';ev.push({t:'caramel',p:x.o,by:p,c:8,k:S.pl[x.o].slow});break;
    case 'poi.stuck':case 'wrap.stuck':q.slow=t==='poi'?'p':'w';ev.push({t:'caramel',p,k:q.slow});break;
    case 'bulb.plug':if(r()<.6)ev.push({t:'zap',p,ok:1,d:add(S,p,12)});else ev.push({t:'zap',p,ok:0,d:add(S,p,-6)});break;
    case 'bulb.skip':say('skip',add(S,p,3));break;
    case 'cane.pull':{const o=S.pl[x.o],a=o.pos;o.pos=from;ev.push({t:'hook',p,o:x.o,a,b:from});break;}
    case 'cane.swing':q.pos=x.to;ev.push({t:'cannon',p,from,to:x.to,k:'cane'});break;
    default:ev.push({t:'none',p});
  }if(S.phase==='end')arrive(S,ev,r,p,from);}
function krampus(S,ev,r,p){const q=S.pl[p];q.kr++;const o=wpick(r,[['lose',30],['half',13],['share',15],['start',12],['star',q.st>0?9:0],['items',q.items.length?14:0],['all',9],['nice',9]])[0];const e={t:'k',p,o,m:{}};
  if(o==='lose')e.m[p]=add(S,p,-10);
  if(o==='half')e.m[p]=add(S,p,-Math.floor(q.orn/2));
  if(o==='share'){const k=others(S,p),v=Math.min(3,Math.floor(q.orn/k.length));if(v<1)e.m[p]=add(S,p,-q.orn);else{e.m[p]=add(S,p,-v*k.length);for(const x of k)e.m[x]=add(S,x,v);}}
  if(o==='start'){e.from=q.pos;q.pos=START;}
  if(o==='star')q.st--;
  if(o==='items')q.items=[];
  if(o==='all')for(const x of S.order)e.m[x]=add(S,x,-5);
  if(o==='nice')e.m[p]=add(S,p,10);
  ev.push(e);}
function startMg(S,ev,r,after){const n=S.order.length;let type='ffa';
  if(n>=3){const x=r();if(n%2===0&&n>=4)type=x<.52?'ffa':x<.78?'team':'solo';else type=x<.68?'ffa':'solo';}
  let bag=S.bag[type];if(!bag||!bag.length){const L=MGS.filter(m=>m.type===type&&(m.sec==null?P(!m.park,!m.cut):m.sec<(S.sx||0))),old=shuffle(r,L.filter(m=>!m.park&&(m.sec==null||!P(0,1))).map(m=>m.id));bag=old;
    // Party Park: the new games turn up every other time, starting with the ones that belong to this board. Secret ones are in there as soon as anybody playing has unlocked them
    if(P(0,1)){const nw=L.filter(m=>m.park),own=shuffle(r,nw.filter(m=>m.home===B.id).map(m=>m.id)),rest=shuffle(r,nw.filter(m=>m.home!==B.id).map(m=>m.id)),sc=shuffle(r,L.filter(m=>m.sec!=null).map(m=>m.id)),q=[],o=[];for(let n=own.concat(rest);sc.length||n.length;){if(sc.length)q.push(sc.shift());if(n.length)q.push(n.shift());}while(q.length||old.length){if(q.length)o.push(q.shift());if(old.length)o.push(old.pop());}bag=o.reverse();}S.bag[type]=bag;}
  const id=bag.pop(),o=shuffle(r,S.order);S.mgn++;
  const mg={id,type,n:S.mgn,seed:Math.floor(r()*1e9),sides:null,solo:null};
  if(type==='team'){mg.sides=[];for(let i=0;i<n;i+=2)mg.sides.push([o[i],o[i+1]]);}
  if(type==='solo'){mg.solo=o[0];mg.sides=[[o[0]],o.slice(1)];}
  S.mg=mg;S.phase='mg';S.after=after;ev.push({t:'mgcard',mg});}
export function rankMg(mg,def,sc,order){ // -> {win:[pid], pay:{pid:ornaments}}
  const v=p=>Number.isFinite(sc[p])?sc[p]:-1e6,pay={},win=[];for(const p of order)pay[p]=0;
  if(mg.type==='ffa'){const u=[...new Set(order.map(v))].sort((a,b)=>b-a),n=order.length;const zero=u[0]<=(def.floor??0);
    for(const p of order){const k=u.indexOf(v(p));if(zero)continue;if(k===0){pay[p]=10;win.push(p);}else if(k===1&&n>=4)pay[p]=5;else if(k===2&&n>=5)pay[p]=2;else if(def.pay&&k===u.length-1&&n>=3)pay[p]=-3;}}
  else if(mg.type==='team'){const t=mg.sides.map(s=>s.reduce((a,p)=>a+Math.max(v(p),-50),0)),m=Math.max(...t);mg.sides.forEach((s,i)=>s.forEach(p=>{if(t[i]===m&&m>(def.floor??0)){pay[p]=10;win.push(p);}else if(def.pay)pay[p]=-3;}));}
  else{const o=mg.sides[1],[a,L]=earnOf(def,sc[mg.solo],o.map(p=>sc[p])),m=Math.max(a,...L);pay[mg.solo]=a;o.forEach((p,i)=>pay[p]=L[i]);if(m>0)win.push(...[mg.solo,...o].filter(p=>pay[p]===m));}
  return{win,pay};}
// who an item would work on. Some have nobody to work on right now, and then they can't be used yet
const closest=(S,p)=>others(S,p).filter(o=>!riding(S,o)).sort((a,b)=>toStar(S,S.pl[a].pos)-toStar(S,S.pl[b].pos))[0],richest=(S,p)=>others(S,p).sort((a,b)=>S.pl[b].orn-S.pl[a].orn)[0];
export const ready=(S,p,k)=>k==='swap'?closest(S,p)!=null&&toStar(S,S.pl[closest(S,p)].pos)<toStar(S,S.pl[p].pos):k==='even'?S.pl[richest(S,p)]?.orn>S.pl[p].orn+1:k==='glove'?others(S,p).some(o=>S.pl[o].orn>0||S.pl[o].items.length&&S.pl[p].items.length<MAXI):true;
// the items only the arcade sells. One comes along per player, and it is gone once used
function special(S,ev,r,p){const q=S.pl[p],k=q.sp,e={t:'spec',p,k},O=others(S,p);q.sp=0;S.used=1;
  if(k==='mag')q.mt=3;
  if(k==='pig')q.pgy=4;
  if(k==='clov')q.clv=1;
  if(k==='foam')q.fin=1;
  if(k==='buzz')S.phase='mini',S.buz=1;
  if(k==='glove'){const L=q.items.length<MAXI?O.filter(o=>S.pl[o].items.length):[];if(L.length){const o=e.o=pick(r,L),I=S.pl[o].items,x=e.g=I.splice(Math.floor(r()*I.length),1)[0];giveItem(S,p,x);}else{const o=e.o=richest(S,p);e.v=-add(S,o,-10);e.d=add(S,p,e.v);}}
  if(k==='swap'){const o=e.o=closest(S,p),a=q.pos,b=S.pl[o].pos;q.pos=b;S.pl[o].pos=a;e.a=b;e.b=a;}
  if(k==='even'){const o=e.o=richest(S,p),n=Math.ceil((q.orn+S.pl[o].orn)/2)-q.orn;e.v=-add(S,o,-n);e.d=add(S,p,e.v);}
  if(k==='bub')q.bb=1;
  if(k==='skate')S.rt=p;
  if(k==='coup')q.deal=1;
  if(k==='flip'){e.ok=r()<.5?1:0;e.d=add(S,p,e.ok?q.orn:-Math.ceil(q.orn/2));}
  if(k==='tip'){e.m={};let n=0;for(const o of O){const d=add(S,o,-4);if(d){e.m[o]=d;n-=d;}}e.d=add(S,p,n);}
  if(k==='stink'){e.o=O;for(const o of O){S.pl[o].slow='s';S.pl[o].sl=0;}}
  if(k==='party'){const L=S.order.filter(x=>!riding(S,x)),at=L.map(x=>S.pl[x].pos);let b=at,m=-1;for(let i=0;i<40&&m<L.length;i++){const c=shuffle(r,at),n=c.filter((x,j)=>x!==at[j]).length;if(n>m){m=n;b=c;}}e.m={};L.forEach((x,j)=>{e.m[x]=[at[j],b[j]];S.pl[x].pos=b[j];});}
  if(k==='box'){const w=wpick(r,[['star',7],['big',20],['mid',30],['items',26],['skunk',17]]);let o=w[0];if(o==='items'&&q.items.length>=MAXI)o='big';e.o=o;if(o==='star')q.st++;if(o==='big')e.d=add(S,p,25);if(o==='mid')e.d=add(S,p,12);if(o==='skunk')e.d=add(S,p,-5);if(o==='items'){e.g=[];for(let i=0;i<2&&q.items.length<MAXI;i++){const x=rItem(r);giveItem(S,p,x);e.g.push(x);}}}
  ev.push(e);}
function nextTurn(S,ev,r){S.mg0=null;S.rt=0;S.cur++;S.opts=null;S.left=0;S.go=null;S.pas=0;S.seen=null;S.sk=null;
  if(S.cur>=S.order.length){startMg(S,ev,r,'round');return;}
  begin(S,ev);}
// a caught or broke player sits this one out
function begin(S,ev){const p=S.order[S.cur],q=S.pl[p];if(q.skip){q.skip=0;S.phase='end';ev.push({t:'skip',p});return;}S.phase='turn';S.snk=0;if(q.pgy){q.pgy--;ev.push({t:'oink',p,n:q.pgy,d:add(S,p,5)});}ev.push({t:'turn',p});mine()?.begin?.(S,p);}
// leap off the train at angle a. Nothing beside it means a new ticket, or a lost turn for anyone who can't pay
function jump(S,ev,r,p,a){const q=S.pl[p],n=B.hop(a);q.slow=0;S.left=0;S.used=0;S.dbl=0;S.ek=null;S.seen=null;S.phase='end';
  if(n==null){if(q.orn>=TICKET)ev.push({t:'miss',p,x:a,d:add(S,p,-TICKET)});else{q.skip=1;ev.push({t:'miss',p,x:a,d:0});}return;}
  q.pos=n;q.steps++;ev.push({t:'jump',p,x:a,n});const i=S.traps.findIndex(t=>t.n===n&&t.k==='icetrap'&&t.by!==p);if(i>=0){const t=S.traps.splice(i,1)[0];if(q.bb){q.bb=0;ev.push({t:'pop',p,n,k:'icetrap'});return land(S,ev,r);}ev.push({t:'trapHit',p,n,k:'icetrap',by:t.by});return;}land(S,ev,r);}

export function step(S,a,r){useBoard(S);const ev=P(0,1)||S.order.some(x=>S.pl[x].bb||S.pl[x].sp)?tale(S):[];const p=S.order[S.cur],q=S.pl[p];
  if(S.phase==='ev'&&a.a==='ev'&&S.opts?.[a.i])ev.fee=S.opts[a.i];if(S.phase==='mg'||S.phase==='bet')ev.brd=1;
  switch(S.phase){
    case 'order':ev.push({t:'intro'},{t:'order',o:S.order.slice()},...(B.k==='candy'?[{t:'houses'}]:B.k==='realm'?[{t:'starmove',to:S.star,w:1},{t:'starmove',to:S.star2,w:2}]:[{t:'starmove',to:S.star,w:1}]),{t:'round',n:1},{t:'turn',p:S.order[0]});S.cur=0;S.phase='turn';return ev;
    case 'turn':
      if(riding(S,p)){if(a.a!=='jump'||!Number.isFinite(a.x))return null;jump(S,ev,r,p,a.x);return ev;}
      if(a.a==='spec'){if(!q.sp||S.used||!ready(S,p,q.sp))return null;special(S,ev,r,p);return ev;}
      if(a.a==='item'){const i=q.items.indexOf(a.k);if(i<0||S.used||a.k==='key')return null;
        if(a.k==='coaltrap'||a.k==='icetrap'){if(!ahead(q.pos,6).includes(a.n)||S.traps.some(t=>t.n===a.n)||starAt(S,a.n))return null;q.items.splice(i,1);S.traps.push({n:a.n,k:a.k,by:p});ev.push({t:'trap',p,n:a.n,k:a.k});S.used=1;return ev;}
        q.items.splice(i,1);S.used=1;
        if(a.k==='dice'){S.dbl=1;ev.push({t:'item',p,k:'dice'});return ev;}
        if(a.k==='warp'){const T=targets(S).map(t=>[dist(q.pos,t.n,true),t]).sort((x,y)=>x[0]-y[0])[0][1],f=q.pos;ev.push({t:'warp',p,from:f,to:T.n});q.pos=T.n;S.used=0;S.left=0;S.phase='end';if(B.k==='candy'){if(offer(S,p,T.n))S.seen=T.n;}else arrive(S,ev,r,p,f);return ev;}
        return null;}
      if(a.a!=='roll')return null;
      {const ri=rollInfo(S,p);if(q.slow&&q.slow!=='s'&&P(0,1)&&(q.sl||0)<2)q.sl=(q.sl||0)+1;else{q.slow=0;q.sl=0;}S.ek=null;S.seen=null;const d=[1+Math.floor(r()*ri.mx)];if(S.dbl||q.wd)d.push(1+Math.floor(r()*10));q.wd=Math.max(0,(q.wd||0)-1);if(q.wu&&ri.plus)q.wu--;if(q.mt){q.mt--;S.mg0=[];}S.left=d.reduce((x,y)=>x+y)+(ri.plus||0);S.dbl=0;S.used=0;
      // everyone who guessed a number on the dice while they waited. Fewer numbers to pick from pays less
      const g={};for(const x in a.gs||{})if(x!==p&&S.pl[x]&&d.includes(a.gs[x]))g[x]=add(S,x,guessPay(ri.mx));S.rc=(S.rc||0)+1;ev.push({t:'roll',p,d,...(ri.plus?{x:ri.plus}:{}),...(Object.keys(g).length?{g}:{})});if(S.snk){S.snk=0;if(S.left>6){S.left=0;const f=q.pos;q.pos=START;S.phase='end';ev.push({t:'caught',p,from:f,to:START,d:add(S,p,-10)});return ev;}}walk(S,ev,r);return ev;}
    case 'junction':if(a.a!=='dir'||!S.opts.includes(a.to))return null;S.go=a.to;S.opts=null;walk(S,ev,r);return ev;
    case 'star':{if(a.a!=='buy')return null;const T=starAt(S,S.sk??q.pos);S.sk=null;
      if(a.y&&T){const c=price(q,T);add(S,p,-c);q.deal=0;q.st+=T.w;ev.push({t:'buy',p,c,n:T.n,w:T.w});if(B.k==='xmas'){shakeTree(S,ev,r);S.phase='end';return ev;}if(T.n===B.TOP){S.left=0;q.pos=START;ev.push({t:'slide',p,from:T.n,to:START,k:'top'});S.phase='end';return ev;}newStar(S,ev,r,T.n===S.star2?2:1);}
      else{if(B.k==='xmas'){fall(S,ev,p,1);S.phase='end';return ev;}ev.push({t:'none',p});}
      if(S.left>0)walk(S,ev,r);else land(S,ev,r);return ev;}
    case 'steal':{if(a.a!=='steal')return null;if(!S.opts.includes(a.o))return null;const o=S.pl[a.o];S.opts=null;S.phase='end';
      if(a.w==='star'){if(q.orn<30||o.st<1){S.phase='steal';S.opts=others(S,p).filter(x=>S.pl[x].orn>0||S.pl[x].st>0);return null;}add(S,p,-30);o.st--;q.st++;ev.push({t:'thief',p,o:a.o,w:'star'});}
      else{const v=Math.min(o.orn,5+Math.floor(r()*8));add(S,a.o,-v);add(S,p,v);ev.push({t:'thief',p,o:a.o,w:'orn',v});}return ev;}
    case 'ev':{if(a.a!=='ev'||!S.opts[a.i])return null;if(S.ek==='kid'){mine().kid(S,ev,p,S.opts[a.i]);return ev;}if(S.pas)passed(S,ev,r,p,S.opts[a.i]);else resolve(S,ev,r,p,S.opts[a.i]);return ev;}
    case 'mini':startMg(S,ev,r,S.buz?'buzz':'turn');S.buz=0;return ev;
    case 'end':if(S.rt===p&&S.cur<S.order.length){S.rt=0;if(q.skip){q.skip=0;ev.push({t:'skip',p});return ev;}S.opts=null;S.left=0;S.go=null;S.pas=0;S.seen=null;S.sk=null;S.mg0=null;S.phase='turn';S.snk=0;S.used=1;ev.push({t:'again',p});return ev;}nextTurn(S,ev,r);return ev;
    case 'mg':{if(a.a!=='mgdone')return null;const def=MGS.find(m=>m.id===S.mg.id),{win,pay}=rankMg(S.mg,def,a.sc||{},S.order);const m={},ff=win.filter(x=>S.pl[x].fin&&pay[x]>0);for(const x of S.order)m[x]=add(S,x,pay[x]*(ff.includes(x)?2:1));for(const w of win)S.pl[w].mg++;for(const x of ff)S.pl[x].fin=0;
      ev.push({t:'mgres',mg:S.mg,sc:a.sc||{},win,m,...(ff.length?{ff}:{})});const af=S.after;S.mg=null;S.after=null;
      if(af==='turn'){S.phase='end';return ev;}if(af==='buzz'){S.phase='turn';ev.push({t:'again',p,z:1});return ev;}
      S.round++;if(S.round>S.turns){S.round=S.turns;S.phase='final';return ev;}
      S.cur=0;S.left=0;ev.push({t:'round',n:S.round});
      // the Jackpot stops for everyone to bet before the board does anything else
      if(S.nx?.k==='jackpot'&&S.order.some(x=>S.pl[x].orn>0)){S.nx=null;S.phase='bet';S.bets={at:0};return ev;}
      boardTurn(S,ev,r);begin(S,ev);return ev;}
    case 'bet':{if(a.a!=='bet'&&a.a!=='go')return null;const bets={};for(const x of S.order)bets[x]=S.pl[x].cpu?cpuBet(S,x,r):a.b?.[x]||0;S.bets=null;S.nx={k:'jackpot',bets};boardTurn(S,ev,r);begin(S,ev);return ev;}
    case 'final':{mine()?.over?.(S,ev);for(const[k,n,d]of BONUS){const mx=Math.max(...S.order.map(x=>S.pl[x][k]));if(mx<1)continue;const w=S.order.filter(x=>S.pl[x][k]===mx);for(const x of w)S.pl[x].st++;ev.push({t:'bonus',k,n,d,w,v:mx});}
      endNow(S);S.ended=0;ev.push(...(S.quest?[{t:'end'}]:placing(S)));return ev;}
  }return null;}
// ---- cards. Whatever an event did to each player is worked out from the state itself, so a card can never leave anything out
// row: [player, tickets before, after, stars before, after, space before, after, items gained, items lost, stuck with]
const SHOWN={...SHOWN3,spec:1,trapHit:1,link:1,train:1,sleigh:1,swap:1,caramel:1,freeze:1,cannon:1,spin:1,slide:1,bliz:1,yeti:1,aurora:1,river:1,flip:1,dig:1,geyser:1,house:1,wave:1,worm:1,rkt:1,zap:1,hook:1,jack:1,snap:1,skip:1,miss:1,fall:1,shake:1,haunt:1,guard:1,hunt:1,rex:1,hole:1,belt:1,erupt:1,season:1,lights:1,big:1,thief:1,k:1};
const HOLD={buy:1};
const shot=S=>Object.fromEntries(S.order.map(p=>{const q=S.pl[p];return[p,[q.orn,q.st,q.pos,q.items.slice(),q.slow,q.skip,q.sl]];}));
const less=(a,b)=>{const c=b.slice();return a.filter(k=>{const i=c.indexOf(k);if(i>=0){c.splice(i,1);return false;}return true;});};
// a bubble gives back whatever something bad just took: tickets, a star, an item, a place on the board or the next turn.
// What someone chose to pay is not bad luck, and neither are red spaces
const CALM=new Set(['orn','buy','shop','move','roll','gate','jump','slide','fall','shake','warp','end','round','turn','starmove','mgres','trap','item','season','bonus','again','tree','pop','oink']),SELF=new Set(['jack','caught','hole','hunt','rex','wave','haunt','miss']);
function shield(S,ev,e,was){const by=S.order[S.cur>=S.order.length?0:S.cur],now=shot(S);if(CALM.has(e.t)||(e.t==='big'&&e.k==='jackpot'))return;
  for(const p of S.order){const q=S.pl[p];if(!q.bb)continue;const a=was[p],b=now[p],own=!ev.brd&&p===by,x={t:'pop',p};if(own&&(e.t==='spec'||e.t==='thief'))continue;
    const d=a[0]-b[0]-(own?ev.fee?.c||0:0);if(own&&ev.fee?.c&&d<=0)ev.fee={...ev.fee,c:0};if(d>0){q.orn+=d;x.d=d;}
    if(b[1]<a[1]){x.st=a[1]-b[1];q.st=a[1];}
    if(!own){const l=less(a[3],b[3]);if(l.length){q.items.push(...l.slice(0,MAXI-q.items.length));x.g=l;}}
    if(b[4]&&b[4]!==a[4]){q.slow=a[4];q.sl=a[6];x.sl=1;}
    if(b[5]&&!a[5]){q.skip=0;x.sk=1;}
    if(b[2]!==a[2]&&(!own||SELF.has(e.t)||(ev.fee&&ev.fee.d==null))&&toStar(S,b[2])>toStar(S,a[2])+2){q.pos=a[2];x.to=a[2];}
    if(x.d||x.st||x.g||x.sl||x.sk||x.to!=null){q.bb=0;Array.prototype.push.call(ev,x);}}}
function tale(S){const ev=[],park=P(0,1);let was=shot(S);Object.defineProperty(ev,'push',{value(...L){for(const e of L){Array.prototype.push.call(ev,e);if(e.t==='card'||HOLD[e.t])continue;if(S.order.some(p=>S.pl[p].bb))shield(S,ev,e,was);const now=shot(S);let on=park&&(SHOWN[e.t]||(e.t==='starmove'&&ev.some(x=>x.t==='buy')));if(e.t==='rex'&&!e.path.length&&!e.hit.length)on=0;
    if(on){const rows=[];for(const p of S.order){const a=was[p],b=now[p],g=less(b[3],a[3]),l=less(a[3],b[3]);if(a[0]!==b[0]||a[1]!==b[1]||a[2]!==b[2]||g.length||l.length||a[4]!==b[4])rows.push([p,a[0],b[0],a[1],b[1],a[2],b[2],g,l,a[4]!==b[4]?b[4]||0:0]);}
      const{m,z,dr,tt,lk,who,path,hit,a:_,g:__,...x}=e;Array.prototype.push.call(ev,{t:'card',k:e.t==='big'?e.k:e.t,x,rows,by:S.order[S.cur>=S.order.length?0:S.cur],ms:e.t==='link'||e.one?3200:rows.length>2?6000:rows.length?5000:3800});}
    was=now;}return ev.length;}});return ev;}
R3=rules3({foe,hard,mark,add,pick,wpick,shuffle,rank,others,clear,giveItem,rItem,typ,starAt,dst,trail,reshut,gift,arrive,last,ahead,toStar});
export const needs=S=>({turn:1,junction:1,star:1,steal:1,ev:1}[S.phase]?S.order[S.cur]:null);
export const AUTO={order:'go',mini:'go',end:'go',final:'go'};
// computer choices. lv 1 easy, 2 medium, 3 hard. Dice are always fair.
const value=(from,n)=>{let v=0,c=n;for(let i=0;i<6;i++){const t=NODES[c].t;if(c===B.TOP)break;v+=t==='g'?1:t==='r'?-1.2:t==='k'?-2.5:t==='tree'||t==='thief'?1.5:0;c=NODES[c].next[0];}return v;};
// how much a computer player puts on the Jackpot. Every ticket in is one more chance at the pot
const cpuBet=(S,p,r)=>{const q=S.pl[p],n=q.orn,lv=q.lv||2;if(!n)return 0;if(lv===1)return Math.floor(n*r()*.6);const spare=Math.max(0,n-COST),low=rank(S,S.order).indexOf(p)>=S.order.length/2;
  if(lv===2)return Math.min(n,Math.max(spare?Math.min(spare,4+Math.floor(r()*12)):0,r()<.75?3+Math.floor(r()*8):0));
  return n<COST?(low&&r()<.5?n:Math.min(n,5+Math.floor(r()*6))):Math.min(spare,low?25:15)||5;};
export function cpu(S,r){useBoard(S);const p=S.order[S.cur],q=S.pl[p],lv=q.cpu?(q.lv===3&&r()<.18?2:q.lv||2):2,odds=[.35,.7,.9][lv-1];
  if(S.phase==='turn'&&riding(S,p)){const L=B.LOW,V={up:13,gift:9,rkt:8,gem:11,worm:4,g:4,bulb:3,r:-3,poi:-6,k:-7,snap:-9,jack:-11},v=i=>L[i]==null?-14:(V[S.tt[L[i]]]??0)+i*.55-(S.traps.some(t=>t.n===L[i]&&t.by!==p)?8:0);
    const s=L.map((n,i)=>[lv===1?r():v(i)*.6+(v(i-1)+v(i+1))*.2+r()*(lv===3?1:5),n]).sort((x,y)=>y[0]-x[0])[0][1];return{a:'jump',x:B.ang(s)+(r()*2-1)*[3,1.5,.8][lv-1]*B.GAPA};}
  if(S.phase==='turn'){if(!S.used&&q.items.length){if(q.items.includes('warp')&&q.orn>=Math.min(...targets(S).map(t=>price(q,t)))&&(lv>1||r()<.4))return{a:'item',k:'warp'};if(q.items.includes('dice')&&!q.wd&&!S.snk&&r()<odds)return{a:'item',k:'dice'};
      for(const k of['coaltrap','icetrap'])if(q.items.includes(k)&&r()<odds*.9){const c=ahead(q.pos,6).filter(n=>!starAt(S,n)&&!S.traps.some(t=>t.n===n));if(!c.length)continue;let n=pick(r,c);if(lv===3){const hits=n=>others(S,p).filter(o=>{const d=dist(S.pl[o].pos,n);return d>0&&d<=10;}).length;n=c.slice().sort((x,y)=>hits(y)-hits(x))[0];}return{a:'item',k,n};}}return{a:'roll'};}
  if(S.phase==='junction'&&S.br&&lv>1){const bad=S.opts.filter(n=>{const b=B.bridge(n);return b&&S.br[b.k]<=0;});if(bad.length&&bad.length<S.opts.length&&r()<odds-.2)return{a:'dir',to:S.opts.find(n=>!bad.includes(n))};if(lv===3&&!S.id.p&&S.left){const n=S.opts.find(n=>dist(n,S.id.n)<S.left);if(n!=null)return{a:'dir',to:n};}}
  if(S.phase==='ev'&&S.ek==='kid')return{a:'ev',i:r()<(lv===1?.5:q.slow?.9:q.wu?.1:.4)?1:0};
  if(S.phase==='junction'){const key=q.items.includes('key');const d=S.opts.map(n=>[toStar(S,n,key),n]).sort((x,y)=>x[0]-y[0]);if(lv===1)return{a:'dir',to:pick(r,S.opts)};
    if(lv===3){if(q.orn>=12)return{a:'dir',to:d[0][1]};return{a:'dir',to:S.opts.slice().sort((x,y)=>value(q.pos,y)-value(q.pos,x))[0]};}
    return{a:'dir',to:r()<(q.orn>=14?.92:.6)?d[0][1]:pick(r,S.opts)};}
  if(S.phase==='star')return{a:'buy',y:true};
  if(S.phase==='ev'){if(lv===1)return{a:'ev',i:Math.floor(r()*S.opts.length)};const key=q.items.includes('key'),now=toStar(S,q.pos,key),rich=q.orn>=Math.min(...targets(S).map(t=>price(q,t)))-4;const near=others(S,p).filter(o=>S.pl[o].orn>=COST&&toStar(S,S.pl[o].pos)<9).length,cnt=L=>others(S,p).filter(o=>(L||[]).includes(S.pl[o].pos)).length;
    const f=x=>{let v=(x.g||0)-(x.c||0);if(x.d!=null&&x.k!=='stay'&&x.k!=='send')v+=Math.max(-14,Math.min(20,now-x.d))*(rich?.8:.3)+(x.d===0&&rich?12:0);const k=S.ek+'.'+x.k;
      if(x.o&&S.ek==='cane')v+=(S.pl[x.o].pos-q.pos)*.6;if(B.k==='xmas'&&x.d===0&&q.orn<price(q,targets(S)[0]))v-=25;
      return v+({...mine()?.val,'guard.pay':34,'guard.fight':14-(q.orn>=price(q,targets(S)[0])+10?4:0),'dig.deep':7,'worm.leap':NODES[q.pos].row<1?9:6,'rkt.aim':6+(x.o?Math.max(0,NODES[S.pl[x.o].pos].row)*2:0),'rkt.blast':4,'meat.lure':8+(x.o?S.pl[x.o].orn*.15:0),'shop.dice':10,'shop.key':B.closed.length?6:0,'shop.coaltrap':9,'shop.icetrap':6,'shop.stay':q.orn>24?0:4,'house.knock':x.odds===1?30:x.odds===2?18:12,'climb.climb':2,'dn.drop':2,'lever.flip':links(S).reduce((a,l)=>a+(dist(q.pos,l.up?l.b:l.a)<9?5:0),0),'war.f':S.war*2+(NODES[q.pos].rl==='f'?3:0),'war.i':-S.war*2+(NODES[q.pos].rl==='i'?3:0),'gey.go':B.k!=='realm'?0:S.rg!==NODES[q.pos].rl?5:-4,'poi.stuck':-5,'wrap.stuck':-5,'poi.fling':5,'wrap.fling':5,'bulb.plug':-7.2,'k.face':-7-q.orn*.12-q.st*2,'lake.dash':-9,'caramel.stuck':rich&&now<4?-1:-5,'caramel.fling':near?7:4,'bliz.blow':2+near*5,'bliz.freeze':4+near*3,'yeti.star':near&&now>9?14:0,'aurora.item':7,'aurora.deal':now<25?8.5:5,'slope.go':cnt(B.SLOPE)*6,'river.ride':cnt(B.RIVER)*5,'train.ride':cnt(B.CROSS)*10,'train.send':cnt(B.CROSS)*10}[k]||0);};
    let L=S.opts.map((x,i)=>[f(x)+r()*(lv===3?2:9),i]).sort((a,b)=>b[0]-a[0]);return{a:'ev',i:L[0][1]};}
  if(S.phase==='steal'){const s=S.opts.filter(o=>S.pl[o].st>0);const c=S.opts.filter(o=>S.pl[o].orn>0);if(lv===1)return{a:'steal',o:pick(r,c.length?c:S.opts),w:'orn'};if(q.orn>=30&&s.length)return{a:'steal',o:s.sort((x,y)=>S.pl[y].st-S.pl[x].st)[0],w:'star'};return c.length?{a:'steal',o:c.sort((x,y)=>S.pl[y].orn-S.pl[x].orn)[0],w:'orn'}:{a:'steal',o:S.opts[0],w:'orn'};}
}
// 3rd, then 2nd, then the winner
export const placing=S=>[3,2,1].filter(k=>S.rank[k-1]).map(k=>({t:'place',k,p:S.rank[k-1]})).concat({t:'end'});
export function endNow(S){S.rank=S.order.slice().sort((x,y)=>S.pl[y].st-S.pl[x].st||S.pl[y].orn-S.pl[x].orn);S.phase='over';S.mg=null;S.opts=null;S.ended=1;return S;}
