// The arcade tower: ten floors of nine machines, what each one pays, and what every door asks for
export const FLOORS=[
 ['midway','Carnival Midway','popper toss catch heave bell stomp golf twirl coaster'],
 ['toys','Toy Box','march hook bubble toys memory tug slotcar grab tornado'],
 ['kitchen','Giant\'s Kitchen','cookies pancake cocoa tray slice mouth share light trace'],
 ['cove','Pirate Cove','juggle fish slalom row ducks kraken dig pilot flap'],
 ['dino','Dino Valley','dash street maze egg stampede hide chimney timber hoard'],
 ['manor','Haunted Mansion','sneak spot naughty doodle granny mop oddone crowd musical'],
 ['temple','Lost Temple','bridge trapeze jump hurdles frost chase fling keepaway thinice'],
 ['pinball','Pinball Palace','bulb pinball wrap wires carol cups plinko conductor count'],
 ['space','Space Tower','clock rocket gravity hockey ufo cannon soda freezetag colors'],
 ['high','High Rollers','launch auction hill paint snowfight breaker lights quiz hotcake']].map(([k,n,l])=>({k,n,g:l.split(' ')}));
export const N=FLOORS.length;
// the room behind the door on the roof: thirty more, in the order they unlock. The game list carries the same numbers
export const ROOM='snake hilo wanted circle goalie sum bricks stones jam darts lasso rps marble bowl merge laser flip traffic knots coins lift curl safe blocks lander rocks oneline meteor hills zombie'.split(' ');
// tokens for beating a machine the first time on Easy. Medium pays twice that and Hard three times
export const PRIZE=[10,15,20,25,30,40,50,60,75,100,100],MINBET=[5,5,10,10,15,20,25,30,40,50,50],START=50;
// what a bet pays on top of itself, and how many floors a lost one costs: nothing low down, more and more near the top
export const ODDS=[0,.5,1,2],DROP=[0,0,0,0,0,1,1,1,2,2,0];
export const floorOf=id=>{const f=FLOORS.findIndex(f=>f.g.includes(id));return f<0&&ROOM.includes(id)?N:f;};
// tokens won in the tower: the best each machine has been beaten, so playing one again never adds to it. The secret room pays too, but only the tower counts
export const won=t=>Object.entries(t||{}).reduce((a,[id,k])=>{const f=floorOf(id);return f<0||f>=N?a:a+PRIZE[f]*k;},0);
const r5=x=>Math.round(x/5)*5,sum=n=>PRIZE.slice(0,n).reduce((a,x)=>a+x*9,0);
// doors ask for about 7 machines out of 9 on Easy on every floor below. The secret room asks for every machine in the tower, on anything,
// and its own 30 machines go from a full tower on Easy (the first one) to a full tower on Hard (the last one)
export const DOOR=[0,...PRIZE.slice(1,N).map((_,i)=>r5(.7*sum(i+1)))],EASY=sum(N),SECRET=[...Array(30)].map((_,i)=>Math.round(EASY+2*EASY*i/29));
export const beaten=(t,f)=>(FLOORS[f]?.g||ROOM).filter(id=>t?.[id]).length;
export const lit=t=>FLOORS.reduce((a,_,f)=>a+beaten(t,f),0);
// how many of the secret ones somebody has
export const secrets=s=>{if(!s?.t||lit(s.t)<N*9)return 0;const v=won(s.t);return SECRET.filter(x=>v>=x).length;};
export const open=(t,f,i)=>i<3+2*beaten(t,f);
// ---- one player's climb: w tokens, t best level per machine, p floors opened, at the highest floor they can stand on right now, go a game under way
export const fresh=()=>({w:START,t:{},p:1,at:1});
export const freePay=(f,lv)=>Math.max(1,Math.round(MINBET[f]*[0,.4,.7,1][lv]));
const doors=s=>{const v=won(s.t);while(s.p<N&&v>=DOOR[s.p])s.p++;};
// what can be put on a machine: least, most, and whether it can be played for nothing. Machines already beaten always can, so nobody gets stuck
export const stakes=(s,id)=>{const f=floorOf(id),lo=MINBET[f],free=!!s.t[id]||!Object.keys(s.t).length&&s.w<lo;return{lo,hi:Math.min(s.w,lo*10),free,can:s.w>=lo||free};};
export const begin=(s,id,lv,bet)=>{s.w-=bet;s.go={id,lv,bet};return s;};
export function settle(s,win){const{id,lv,bet}=s.go;delete s.go;const f=floorOf(id),was=s.t[id]||0,p0=s.p,at0=s.at,b0=beaten(s.t,f),r={id,lv,bet,f,win,prize:0,pay:0,was,at0,p0,s0:secrets(s)};
  if(win){if(lv>was){r.prize=PRIZE[f]*(lv-was);s.t[id]=lv;}r.pay=bet?bet+Math.ceil(bet*ODDS[lv]):r.prize?0:freePay(f,lv);s.w+=r.pay+r.prize;doors(s);if(s.p>p0&&at0===p0)s.at=s.p;else if(bet&&f+1===at0&&at0<s.p)s.at++;}
  else if(bet&&DROP[f])s.at=Math.max(1,s.at-DROP[f]);
  r.at=s.at;r.p=s.p;r.s=secrets(s);r.lit=f<N&&beaten(s.t,f)>b0?FLOORS[f].g.map((_,i)=>i).filter(i=>open(s.t,f,i)&&!(i<3+2*b0)):[];return r;}
// saves from two places become one: the best of both
export const merge=(a,b)=>{if(!a||!b)return a||b||null;const s={w:Math.max(a.w||0,b.w||0),t:{...a.t},p:1,at:1};for(const k in b.t||{})s.t[k]=Math.max(s.t[k]||0,b.t[k]);doors(s);s.at=Math.min(s.p,Math.max(a.at||1,b.at||1));return s;};
// anything read back from a save, made whole. A game cut off by closing the app costs the bet, never a floor
export const tidy=a=>{if(!a||typeof a!=='object')return fresh();const s={w:Math.max(0,Math.floor(a.w)||0),t:{},p:1,at:1};for(const k in a.t||{})if(floorOf(k)>=0&&a.t[k]>=1)s.t[k]=Math.min(3,a.t[k]|0);doors(s);s.p=Math.max(s.p,Math.min(N,a.p|0||1));s.at=Math.max(1,Math.min(s.p,a.at|0||1));return s;};
