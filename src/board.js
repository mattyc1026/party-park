// Board layouts shared by the rules, the art baking and the client.
// World units: x right, z toward the viewer, y up. Every board comes in two sizes: small (8 turns) and large (key ends in L).
import {onTheme,P as pickTheme} from './theme.js';
const LIST={xmas:[['north','North Pole Village'],['candy','Gingerbread Valley'],['ice','Frozen Palace'],['work',"Santa's Workshop"],['realm','Fire and Frost'],['xmas','Christmas Tree']],
 park:[['midway','Carnival Midway'],['cove','Pirate Cove'],['manor','Haunted Mansion'],['kitchen',"Giant's Kitchen"],['dino','Dino Valley'],['space','Space Tower'],['pinball','Pinball Palace'],['temple','Lost Temple'],['toys','Toy Box']]};
const NAMES=Object.fromEntries([...LIST.xmas,...LIST.park]);
// the boards of the game being played, in the order the lobby shows them
export const BOARDS=[];onTheme(()=>BOARDS.splice(0,BOARDS.length,...pickTheme(LIST.xmas,LIST.park)));
// the same slot in the other game
export const boardFor=id=>{if(BOARDS.some(b=>b[0]===id))return id;for(const k in LIST){const i=LIST[k].findIndex(b=>b[0]===id);if(i>=0)return BOARDS[i%BOARDS.length][0];}return BOARDS[0][0];};
export const SCALE=1.42;
const DEF={
 // tiers: each step is [where it starts (z), how high it lifts]. Paths ramp up it, the ground breaks into a cliff.
 north:{closed:['shop','lane'],steps:[[4.2,2.1],[-6.4,3]],track:9.55,tree:[2.3,-2.1],
  paths:{
   main:[[0,14.2],[6.5,14.8],[12.5,13.6],[16.6,9.8],[17,4.5],[15.2,-0.5],[12.4,-5.2],[8.2,-9.6],[2.5,-11.9],[-3.5,-13.4],[-10,-14],[-15.4,-11.6],[-17.6,-6.5],[-16.4,-1.2],[-15.2,4],[-16.8,9],[-12.6,13.2],[-6.4,14.6]],
   tree:[[15.2,-0.5],[11.2,-0.6],[8,1],[5,3.6],[0.4,4.9],[-4.4,4],[-8,1.4],[-11.6,0.2],[-16.4,-1.2]],
   hollow:[[15.2,-0.5],[18.8,-4.2],[20,-9.2],[17.4,-13.6],[12.4,-15.6],[7,-15.2],[2.5,-11.9]],
   lake:[[6.5,14.8],[9.6,11.2],[10.6,7.6],[8.6,4.4],[5,3.6]],
   shop:[[-3.5,-13.4],[-7.6,-10.4],[-10.4,-6.8],[-9.4,-2.6],[-8,1.4]],
   lane:[[0.4,4.9],[0,8],[0,11.2],[0,14.2]]},
  // exact hand placed small version
  n:{main:34,tree:9,hollow:7,lake:3,shop:4,lane:2},
  T:{main:'g g r g g train g r g thief g k g shop sleigh r g g slope g r slope g g mini g train r g shop k g wheel g',tree:'g r g globe tree g mini r g',hollow:'g k g g r k g',lake:'g lake g',shop:'g g g g',lane:'g g'},
  stars:[['main',4],['main',12],['main',17],['main',22],['main',28],['tree',2],['tree',5],['hollow',3],['shop',2],['lake',2]],
  // the large version adds a ridge trail across the middle
  big:{paths:{ridge:[[8.2,-9.6],[4.6,-7.6],[0,-7.4],[-3.2,-9.4],[-7.6,-10.4]]},
   spec:[['train',15.4,11.8],['train',-15.2,3.4],['thief',15.9,1.6],['k',13.6,-3.6],['sleigh',5.4,-10.8],['slope',-6.4,-13.9],['slope',-15.4,-11.6],['mini',-17,-3.4],['k',-13.2,12.8],['wheel',-5.2,14.6],['globe',5,3.6],['tree',0.4,4.9],['mini',-6,3],['k',19.6,-6.6],['k',9,-15.6],['lake',10.6,7.4],['thief',-15.7,6.6],['wheel',12.4,-15.6],['mini',2,-7.4],['shop',12.6,-5.4],['shop',-14,12.6],['sleigh',-17.6,-7.4],['k',-1.4,-7.9],['k',10.5,14.2]]}},
 candy:{closed:['shop','lane'],river:2.6,steps:[[8.9,1.9],[-4.2,2.9]],
  paths:{
   main:[[-12,14.2],[-4,14.9],[4,14.3],[11.5,14],[17.2,11.4],[16.9,7.6],[12.2,6.2],[6,6.8],[0,6.9],[-6,5.7],[-9.2,2.2],[-6.4,-1.3],[0,-1.9],[6.4,-1.5],[12.6,-1.9],[17.2,-4.6],[17.6,-9.6],[13,-12.9],[6,-12.4],[-1,-13],[-8,-13.3],[-14.2,-11.8],[-17.6,-7],[-17.2,-1],[-17.8,5],[-17,10.8]],
   river:[[7.2,6.7],[6.9,4.2],[7,1.2],[7.4,-1.5]],
   hollow:[[11.4,-1.8],[11.2,-4.6],[8.6,-7.4],[5.4,-9.2],[2.6,-12.6]],
   shop:[[-5.4,-1.5],[-7.2,-4.6],[-8.6,-8.4],[-8,-13.3]],
   lane:[[-17.3,0.4],[-13.9,2.8],[-13.2,6.6],[-13,10.4],[-12,14.2]]},
  spec:[['caramel',1.6,14.6],['mini',17,7.6],['k',0,6.9],['spin',-9.2,2.2],['river',6.9,4.2],['thief',16.4,-3.8],['wheel',17.4,-10.2],['k',9.6,-12.5],['caramel',-3.6,-13],['mini',-14.2,-11.8],['cannon',-17.5,-5.2],['k',8.6,-7.2],['k',-17.4,8.2],['globe',12.4,13.8],['house',-3.2,6.4],['house',2.8,-1.8],['house',-11.2,-12.6]],
  big:{paths:{hill:[[-14.2,-11.8],[-12.6,-8.2],[-13,-4.2],[-17.2,-1]]},spec:[['caramel',13.6,6.2],['river',7,1.2],['spin',12.6,-12.9],['cannon',4.6,6.8],['k',-13,-5.6],['mini',-1.6,-1.9],['thief',-8.4,14.6],['wheel',-17.7,3.8],['globe',-10.6,-12.7],['house',17.4,-7.2],['shop',4.6,-12.6]]}},
 ice:{closed:['lane'],steps:[[9.1,2.2],[-8.8,2.6]],plate:[.4,-2.6,6.6,6.4,4.6],season:['floe','arch'],
  paths:{
   main:[[11,13.8],[4,14.7],[-3.5,13.6],[-9.5,14.9],[-15.5,12.6],[-18,7.4],[-15.4,1.8],[-17.6,-4],[-17.2,-9.6],[-12,-12.8],[-5.5,-11.8],[0.8,-13.6],[7.5,-12.6],[13.8,-13.8],[18.4,-10.2],[16.4,-4.6],[18.6,0.8],[17.4,7],[15.6,11.4]],
   tree:[[-15.4,1.8],[-11,3.4],[-7,6.2],[-1.5,7.8],[4.6,7.2],[8.8,3.4],[8.8,-1.8],[7,-6.2],[7.5,-12.6]],
   hollow:[[-17.2,-9.6],[-20,-13],[-16.4,-16.4],[-10,-16.6],[-3.4,-17],[0.4,-16.3],[0.8,-13.6]],
   floe:[[4,14.7],[3.6,11.4],[4.6,7.2]],
   arch:[[-12,-12.8],[-12.8,-8.6],[-12.6,-3.6],[-12.9,2.6]],
   spire:[[4.6,7.2],[3.4,3.5],[.4,1.6],[-2.6,.2],[-1.6,-2.4],[1,-3.6],[3.8,-2.6],[5.6,.2],[8.8,3.4]],
   shop:[[-4.6,7.2],[-5.4,3.6],[-8.4,-0.6],[-7.8,-6.6],[-5.5,-11.8]],
   lane:[[18.6,0.8],[13.8,2.6],[12.6,7.4],[11,13.8]]},
  slides:[[[12.6,-13.5],[8.9,-2.4]],[[-1.6,7.8],[-3.4,13.6]],[[-17.4,-5.2],[-8.9,-2.4]]],
  spec:[['yeti',-9.5,14.9],['mini',-18,7.2],['bliz',16.4,-4.8],['aurora',-9,-12.2],['thief',17.4,7],['wheel',3.6,-13.4],['mini',8.9,3.2],['globe',-11,3.4],['k',-19,-14.6],['k',-7,-16.6],['k',18,-9.6],['k',1.6,7.8],['shop',12.4,-13.4],['king',1,-3.6]],
  big:{paths:{pass:[[13.8,-13.8],[12.6,-9.6],[13,-6.4],[16.4,-4.6]]},slides:[[[17.6,3.6],[12.8,5]]],spec:[['yeti',7.4,-7.6],['aurora',-12.8,14.2],['k',-16.6,-2],['mini',-3,-12.8],['wheel',-15.8,3.4],['thief',-13.4,-16.6],['k',12.8,-8],['globe',15.8,10.8],['shop',-15.8,12.8]]}},
 // floors stacked like a doll house. main snakes up, the big slide at the end runs back to the start
 work:{closed:['lift'],make(big){const F=big?6:4,X=16.4,dy=5.3,z=k=>9.4-3.1*k,m=[];for(let k=0;k<F;k++){const d=k%2?-1:1;for(const u of[-1,-.5,0,.5,1])m.push([u*d*X,z(k)+(Math.abs(u)===.5?.45:0),k*dy]);if(k<F-1)m.push([d*(X+2.5),z(k)-1.4,(k+.5)*dy]);}
    const T=F-1,sx=-(X+6.1);m.push([-X-3.6,z(T)+.7,T*dy-.6]);for(let k=T-1;k>0;k--)m.push([sx-(k%2?1.1:0),z(k)+1.6,k*dy-1.2]);m.push([sx+.6,z(0)+2.4,0]);
    const L=(up,k,x,x2)=>[up,k,x,x2];return{F,X,dy,z,paths:{main:m,lift:big?[[5.5,z(1)+.4,dy],[8.4,z(1)-1.4,1.55*dy],[9.4,z(2),2*dy]]:[[-5.5,z(1)+.4,dy],[-9,z(1)-1.5,1.55*dy],[-10.4,z(2)+.4,2*dy]]},
     links:big?[L(1,0,-10.6,-12),L(0,0,3.4,1.2),L(1,1,12,13.6),L(0,1,-3.2,-5.4),L(1,2,-13.4,-11.6),L(0,2,5.2,2.6),L(1,3,2,4.4),L(0,3,-9.6,-12.2),L(1,4,-4.6,-7),L(0,4,8.6,11)]:[L(1,0,-10.6,-12.4),L(0,0,4.2,1.8),L(1,1,11.6,13.2),L(0,1,1.4,3.6),L(1,2,-3.8,-1.6),L(0,2,9.4,6.8)],
     spec:big?[['lever',-3.6,0],['k',9.4,0],['mini',-9.8,1],['shop',5.2,1],['thief',10.4,2],['lever',-4.6,2],['k',-6.6,3],['wheel',10,3],['wrap',-9.8,4],['mini',2.6,4],['globe',14.6,5],['k',-1.4,5],['wrap',14,0],['shop',4.6,5]]:[['lever',-4,0],['k',10.2,0],['mini',-8.2,1],['shop',7,1],['thief',5,2],['wrap',12.6,2],['globe',12.6,3],['k',2,3],['lever',-6.6,3],['wheel',-13.4,1]]};}},
 // a sunken volcano lair in front, an ice castle on the cliff behind it
 realm:{closed:['isle','tun'],rise:7.4,
  paths:{
   main:[[0,14.9],[8,15.1],[14.6,13],[18,8.6],[18,3.8],[17.6,-1.2],[17.2,-6.2],[13.8,-11],[7,-13],[0,-12],[-7,-13.2],[-13.8,-11.2],[-17.2,-6.2],[-17.6,-1.2],[-18,3.8],[-18,8.6],[-14.6,13],[-8,15.1]],
   frost:[[-17.2,-6.2],[-12.2,-6],[-6,-4.6],[0,-5.6],[6,-4.6],[12.2,-6],[17.2,-6.2]],
   lava:[[18,3.8],[13,5.2],[7,7.4],[0,6],[-7,7.4],[-13,5.2],[-18,3.8]],
   isle:[[0,14.9],[0,10.6],[0,6]],
   tun:[[0,-5.6],[0,-8.8],[0,-12]]},
  geys:[[[11.4,5.6],[8.6,-5]],[[-8.6,-13.1],[-10.6,14.6]]],
  spec:[['war',9.6,15],['con',16.6,11],['k',17.9,6.4],['war',4,6.7],['con',-9.6,6.6],['mini',-3,6.6],['con',-17.9,6.2],['thief',-15.8,12],['war',12,-12.2],['con',15.8,-8.6],['wheel',3.6,-12.6],['war',-5.6,-4.7],['con',3,-5.2],['k',-12.4,-12],['globe',-15.6,-9],['con',-12,-6],['shop',15,-6.1],['shop',-14.8,4.6]],
  big:{spec:[['k',5.6,-12.8],['con',-3.6,-12.6],['mini',10.6,-5.6],['k',-4.6,15],['con',4.4,15],['thief',7.6,7.2],['war',-16.9,9.9],['wheel',12.6,13.9]]}},
 // a giant tree. The track rings the foot of it and the trail winds up tier by tier to the star
 xmas:{closed:[],make(big){const R=big?[17.4,14.5,11.6,8.7,5.9]:[13.8,10.8,7.8,4.9],y=k=>3.4+5.9*k,m=[],P=Math.PI,row=[];const ring=R[0]+5;
    for(const a of big?[173,159,145,131,117,103,89,75,61,47,33]:[173,157,141,125,109,93,77,61,45,30])m.push([Math.cos(a*P/180)*ring,Math.sin(a*P/180)*ring,0]);
    R.forEach((q,k)=>{const d=k%2?1:-1,n=6;for(let i=0;i<=n;i++){const a=(d<0?31+i*118/n:149-i*118/n)*P/180;m.push([Math.cos(a)*q,Math.sin(a)*q,y(k)]);}});m.push([0,2.6,y(R.length-1)+3.4]);return{R,y,ring,paths:{main:m}};}},
};
// ---- Party Park. kind says whose rules a board builds on
Object.assign(DEF,{
 // a roller coaster runs straight through the middle. The Ferris wheel links the front of the park to the back
 midway:{kind:'north',closed:['tent','alley'],ramp:3.4,steps:[[10.9,1.3],[-4.4,3.6],[-9.8,2]],track:6.2,
  paths:{
   main:[[0,14.4],[6.4,15],[12.6,13.8],[16.9,10.2],[17.6,5],[14.6,.6],[17.2,-3.8],[17.8,-9],[14,-13],[7.6,-13.6],[1.6,-11.8],[-4.4,-13.4],[-10.8,-13.8],[-16.2,-11],[-17.8,-5.6],[-14.6,-1],[-17.4,3.4],[-17.2,8.8],[-13,13],[-6.6,15]],
   mid:[[14.6,.6],[9.8,1.4],[5,-.2],[0,.8],[-5,-.2],[-9.8,1.2],[-14.6,-1]],
   pier:[[6.4,15],[6.4,10.6],[5.8,5.4],[5,-.2]],
   tent:[[1.6,-11.8],[1.4,-8],[.5,-3.6],[0,.8]],
   alley:[[-5,-.2],[-5.4,4.4],[-6,9.6],[-6.6,15]]},
  geys:[[[-11,14.2],[-7.6,-13.7]]],
  spec:[['train',17.2,9.2],['train',-17.5,3.2],['sleigh',15.8,-11.6],['wheel',-16.6,-10.4],['k',17.5,-5.6],['k',-15.6,11],['mini',9.8,1.4],['mini',-17.8,-5],['thief',3.4,14.9],['globe',-9.6,1.1],['cannon',-3.6,14.8],['spin',6.3,9.4],['shop',10.8,-13.6],['shop',14.6,12.4],['k',-1.6,-12.5]],
  big:{paths:{loop:[[-10.8,-13.8],[-10,-9.4],[-9.6,-4.6],[-9.8,1.2]]},spec:[['wheel',2.6,-12],['k',-9.8,-7],['cannon',17.8,-8],['mini',4.8,-12.8],['thief',-16,1.2],['globe',10.4,14.6],['spin',-13.4,-12.6],['k',-15,-2.4],['mini',1.2,.6],['sleigh',-17.4,7.6]]}},
 // sand bars and reef paths that the tide covers up. Two stars wait on the treasure island
 cove:{kind:'ice',closed:['smug','dock'],ramp:3,plate:[-.2,-1,5.4,5.2,5.4],season:['sand','reef'],swept:[3.4,13.2],
  paths:{
   main:[[10,14.6],[3.4,13.2],[-3.4,14.8],[-10.4,14.2],[-16.2,11.2],[-14.4,6.2],[-18,1.6],[-16.8,-4.2],[-18.2,-9.8],[-13,-13.6],[-6.6,-12.2],[-.6,-14.2],[6,-13],[12.2,-14],[17.6,-10.4],[15.2,-5],[18,0],[15.4,5],[17.6,10.2]],
   bay:[[-14.4,6.2],[-9.4,6.8],[-4,8.6],[1.6,8.4],[6.8,6.2],[9.4,1.6],[8.7,-4],[7,-8.8],[6,-13]],
   spire:[[6.8,6.2],[3.4,4.2],[-.4,2.2],[-3,-.4],[-1.8,-3.2],[1.4,-3.6],[3.6,-1.6],[6.2,.6],[9.4,1.6]],
   sand:[[3.4,13.2],[2.6,10.9],[1.6,8.4]],
   reef:[[-13,-13.6],[-11.6,-9.4],[-10.4,-4.6],[-9.9,1],[-9.4,6.8]],
   smug:[[-4,8.6],[-6.4,4.4],[-7,-1],[-6.6,-6.6],[-6.6,-12.2]],
   dock:[[18,0],[13.9,1.6],[13,6.2],[11.8,10.6],[10,14.6]]},
  slides:[[[13.2,-13.8],[9,-1.4]],[[-2.2,8.6],[-5,14.7]]],
  spec:[['king',-1.8,-3.2],['yeti',-10.4,14.2],['dig',-17.8,1.2],['bliz',15.4,-5.2],['aurora',-7.6,-12.3],['thief',17.2,9.2],['wheel',2.6,-13.8],['mini',9.6,2.2],['globe',-9.4,6.8],['cannon',17.8,-9.6],['k',-18,-9.4],['k',17.9,-.6],['dig',-1.6,-14],['shop',-16.2,11.2],['mini',-17.2,-4.4],['dig',9,-6.6],['k',4.2,7.3]],
  big:{paths:{pass:[[17.6,-10.4],[13.2,-9.6],[12.8,-6.4],[15.2,-5]]},spec:[['cannon',-14.6,5.2],['k',7.4,-13.2],['wheel',-16.6,-1.6],['thief',-14,-13.2],['mini',.6,13.6],['shop',14.8,-13],['dig',16,6.2],['aurora',6.8,14.2],['k',-13.2,12.8],['globe',14.6,-10.2]]}},
 // four or six floors joined by secret passages. When the lights go out nobody knows what is on the floor
 manor:{kind:'work',closed:['lift'],make(big){const F=big?6:4,X=15.4,dy=5.5,z=k=>9.6-3.2*k,m=[];for(let k=0;k<F;k++){const d=k%2?-1:1;for(const u of[-1,-.5,0,.5,1])m.push([u*d*X,z(k)+(Math.abs(u)===.5?-.35:u?0:.35),k*dy]);if(k<F-1)m.push([d*(X+2.6),z(k)-1.4,(k+.5)*dy]);}
    const T=F-1,sx=-(X+6.1);m.push([-X-3.6,z(T)+.7,T*dy-.6]);for(let k=T-1;k>0;k--)m.push([sx-(k%2?1.1:0),z(k)+1.6,k*dy-1.2]);m.push([sx+.6,z(0)+2.4,0]);const L=(up,k,x,x2)=>[up,k,x,x2];
    return{F,X,dy,z,paths:{main:m,lift:big?[[-4.6,z(1)+.4,dy],[-7.6,z(1)-1.4,1.55*dy],[-8.6,z(2),2*dy]]:[[5.2,z(1)+.4,dy],[8.6,z(1)-1.5,1.55*dy],[10,z(2)+.4,2*dy]]},
     links:big?[L(1,0,10.4,12),L(0,0,-6.2,-8.4),L(1,1,-12.4,-10.4),L(0,1,3.4,6),L(1,2,12.6,10.6),L(0,2,-2.4,-5),L(1,3,-10.6,-12.6),L(0,3,6.6,3.8),L(1,4,3.4,6),L(0,4,-9.8,-12)]:[L(1,0,9.8,11.8),L(0,0,-5.4,-3),L(1,1,-11,-12.6),L(0,1,-.6,-3.4),L(1,2,4.4,2),L(0,2,-9.6,-7)],
     spec:big?[['lever',2.4,0],['k',-11,0],['spin',12.6,1],['mini',8.6,1],['shop',-1.6,1],['thief',-10.4,2],['lever',5,2],['k',4.4,3],['globe',-7.6,3],['wheel',12.6,3],['wrap',9.6,4],['mini',-3,4],['spin',-12.6,5],['k',2,5],['wrap',-13.4,0],['shop',8.4,5]]:[['lever',3,0],['k',-10.4,0],['mini',8.6,1],['shop',-6.6,1],['spin',12.8,1],['thief',-3.4,2],['wrap',-12.8,2],['globe',-12.6,3],['k',-2,3],['lever',7,3],['wheel',12.4,3]]};}},
 // you are tiny. The sink floods, the toasters launch and the conveyor belt runs the wrong way
 kitchen:{kind:'candy',closed:['pantry','drawer'],river:2.6,out:[17.4,8.6],belt:'belt',ramp:3.4,steps:[[8.9,2.4],[-3.8,4.4]],
  paths:{
   main:[[-11,14.6],[-4,13.6],[3,15],[10,14.2],[16.6,12.4],[17.8,7.4],[13,5.6],[7,6.6],[.6,5.8],[-5.4,6.8],[-10.2,4.4],[-9.4,.2],[-4,-1.4],[2,-.8],[8.4,-1.6],[14.2,-1],[17.9,-5],[15.6,-10.4],[10,-13],[3.6,-12],[-2.8,-13.4],[-9.2,-12.4],[-14.8,-13],[-18,-8.8],[-15,-4],[-17.9,1.2],[-17.2,6.4],[-17.6,11.4]],
   river:[[7,6.6],[6.6,4.4],[6.8,1.6],[7,-1.4]],
   belt:[[14.2,-1],[12.4,-4.8],[8.4,-6.8],[3.4,-6.6],[-1.4,-8.2],[-2.8,-13.4]],
   pantry:[[-4,-1.4],[-6,-4.8],[-8.6,-8],[-9.2,-12.4]],
   drawer:[[-17.9,1.2],[-14,3],[-13.4,6.6],[-12.6,10.4],[-11,14.6]]},
  spec:[['caramel',0,14.4],['caramel',-12,-12.6],['cannon',17.7,7.6],['cannon',-16,-6],['k',3.6,6.3],['k',-17.6,11],['river',6.6,4.4],['spin',-9.6,1],['thief',12.4,-12],['wheel',17.2,-6.8],['mini',10,14.2],['mini',-15.4,-12.6],['globe',-17,-.8],['house',-5.4,6.8],['house',8.4,-1.6],['house',2.8,-6.6],['house',-6.4,-13],['k',-1,-1.2]],
  big:{spec:[['caramel',13.4,5.7],['river',6.8,1.6],['cannon',3.4,-12.1],['k',11,-1.2],['mini',-17.2,6.4],['thief',-7.6,14],['wheel',-13,14.4],['house',14.9,-10.4],['shop',7,-12.6],['shop',16.8,11.8],['spin',-17.4,-10],['k',7.4,14.8]]}},
 // the volcano keeps swapping which way through the valley is open, and the T. rex goes after whoever is winning
 dino:{kind:'dino',closed:['nest'],ramp:3.3,steps:[[.4,3.8],[-9.4,3]],season:['valley'],season2:['ridge'],swept:[-16.4,4],swept2:[-18,-2.2],rex:[0,-11.6],
  paths:{
   main:[[0,14.6],[-7,15],[-13.6,13.4],[-17.8,9],[-16.2,3.6],[-18.2,-2],[-16.8,-7.6],[-12.6,-12],[-6,-13],[0,-11.6],[6.4,-12.8],[13,-12.4],[17.6,-8.2],[16,-2.8],[18,2.8],[16.4,8.4],[12,13],[6.2,14.9]],
   valley:[[-16.2,3.6],[-10.6,3.2],[-5,5],[0,3.4],[5.4,4.8],[11,3],[18,2.8]],
   ridge:[[-18.2,-2],[-12.4,-2.8],[-6.4,-4.8],[0,-3.8],[6.4,-5],[12.4,-3],[16,-2.8]],
   nest:[[-7,15],[-6.4,10.8],[-1,9.2],[4.6,10.4],[6.2,14.9]]},
  geys:[[[-16.8,-7.6],[17.2,6.4]]],
  spec:[['meat',-10,14.6],['meat',17.4,-7.8],['k',-17.9,8.4],['k',9.8,-12.8],['mini',-9.4,-13],['mini',16.4,-3.6],['wheel',17.4,.6],['caramel',-14.4,-10.4],['caramel',13.6,11.8],['shop',-16.8,5.2],['sleigh',3.4,-12.1],['thief',9.4,14.4],['globe',-18,-4.6],['shop',-3.6,14.9]],
  big:{spec:[['meat',-2.8,-12],['caramel',16.6,-9.6],['k',2.4,14.7],['mini',14.4,-11.8],['wheel',-16.6,2.8],['thief',-12.6,-12],['sleigh',-12.4,13.9],['meat',16.2,8.8],['k',-17,-6.4],['spin',6.6,-12.8]]}},
 // saucers circle the foot of the tower. Jump, climb to the star, and stay out of the black holes
 space:{kind:'xmas',closed:[],make:b=>DEF.xmas.make(b)},
 // the whole board is a pinball machine. A giant steel ball rolls from the back to the front down one lane or two
 pinball:{kind:'pin',closed:['skill','outl'],ramp:3.4,steps:[[-1.2,1.7],[-8.6,3.2]],lanes:[-14.4,-7.4,0,7.4,14.4],
  paths:{
   main:[[0,14.6],[5.4,13.4],[10.4,14.9],[15.6,13.4],[17.9,8.8],[17.6,3.2],[18,-2.4],[17.4,-7.8],[14.2,-12],[8.8,-14],[2.9,-12.6],[-2.9,-12.6],[-8.8,-14],[-14.2,-12],[-17.4,-7.8],[-18,-2.4],[-17.6,3.2],[-17.9,8.8],[-15.6,13.4],[-10.4,14.9],[-5.4,13.4]],
   orbit:[[17.6,3.2],[12.8,4.6],[8.4,2],[4,4.2],[0,6.4],[-4,4.2],[-8.4,2],[-12.8,4.6],[-17.6,3.2]],
   ramp:[[8.8,-14],[8.2,-9.6],[5,-6.2],[0,-4.2],[-5,-6.2],[-8.2,-9.6],[-8.8,-14]],
   skill:[[5.4,13.4],[4.9,10.4],[1.4,9.2],[0,6.4]],
   outl:[[-8.4,2],[-9.4,6.4],[-9,10.6],[-10.4,14.9]]},
  slides:[[[12.2,-13],[12.6,4.6]],[[-12.2,-13],[-12.6,4.6]]],
  spec:[['bump',8.4,2],['bump',-8.4,2],['bump',0,-4.2],['bump',18,-4.6],['bump',-17.6,6],['flip',7.6,14.2],['flip',-7.6,14.2],['plung',17.8,9.6],['plung',-15.6,-10.8],['targ',2.9,-12.6],['targ',-5.8,-13.4],['targ',17.7,.8],['targ',-17.8,.4],['k',5,-6.2],['k',-17.4,-6.4],['k',12.8,14.6],['mini',15.8,-10.6],['mini',-13,14.4],['thief',5.8,-13.4],['wheel',-17.6,9.6],['globe',0,6.4],['shop',16.6,12.4],['shop',-2.6,-12.7]],
  big:{paths:{mid:[[0,-4.2],[-.6,-.6],[.4,2.8],[0,6.4]]},spec:[['bump',4.4,4],['bump',-14.2,-12],['plung',-17.9,3.4],['targ',12.4,4.8],['flip',17.6,-7.4],['k',-4.6,-6.2],['mini',-17.9,-3.2],['thief',-15.4,13.2],['wheel',10.2,-13.8],['globe',18,-1.6],['k',-8.4,-13.9],['gift',4,14.1]]}},
 // two rope bridges over a canyon that wear out, and a golden idol waiting on top of the pyramid
 temple:{kind:'temple',closed:['tomb','cave'],ramp:3.4,steps:[[-1.3,4.4],[-9.8,3.6]],plate:[0,-5.4,5.6,3.7,1.5],bridges:['rope','vines'],canyon:[2.6,2.5],out:[16.6,8.4],idol:[0,-3.4],stone:[2.4,-14],
  paths:{
   main:[[0,14.7],[-6.4,13.4],[-12.4,14.7],[-17,11.4],[-17.9,6],[-16.9,.6],[-18,-4.8],[-16,-10.4],[-10.4,-13.4],[-4,-12.4],[2.4,-14],[8.6,-12.8],[14,-13.7],[18,-9.4],[16.9,-4],[18,1.4],[16.6,7],[17.4,11.8],[11.6,14.5],[5.6,13.4]],
   jungle:[[-17.9,6],[-12.6,7.7],[-7,8.5],[-1,7.5],[5,8.5],[11,7.5],[16.6,7]],
   ruins:[[-18,-4.8],[-12,-6.4],[-6.6,-5.2],[-2.6,-3.4],[2.6,-3.4],[6.6,-5.2],[12,-6.4],[16.9,-4]],
   rope:[[-7,8.5],[-6.6,4.8],[-6.4,1],[-6.4,-2.4],[-6.6,-5.2]],
   vines:[[6.6,-5.2],[6.4,-2],[6,1.4],[5.6,5],[5,8.5]],
   tomb:[[-10.4,-13.4],[-7.9,-10],[-6.6,-5.2]],
   cave:[[11,7.5],[10.8,11],[11.6,14.5]]},
  geys:[[[-12.6,7.7],[-12,-6.4]],[[14,7.2],[12,-6.4]]],
  spec:[['totem',-17.5,3.4],['totem',17.4,-1.4],['dart',-9.6,14.3],['dart',14.6,-13.5],['urn',-16.6,-9],['urn',17,10],['caramel',-1,-12.8],['caramel',14.6,13.4],['k',-17.6,-3.4],['k',8.6,-12.8],['k',-3,8],['mini',-14.8,13.6],['mini',17.8,-7.4],['thief',-7,-13],['wheel',8.4,13.8],['globe',5,-13.4],['shop',-17.6,9],['shop',17.6,3.6]],
  big:{paths:{falls:[[8.6,-12.8],[9.2,-9.6],[12,-6.4]]},spec:[['totem',-12.4,-12.6],['dart',-3.4,13.9],['urn',11.4,-13.2],['caramel',-17.9,7.4],['k',11,14.3],['mini',1.8,-13.8],['thief',17.8,.4],['wheel',-17.2,-6.6],['globe',7.8,8.1],['dart',-9.4,-6],['shop',17.4,-10.4]]}},
 // a bedroom where the toys are awake. The back half is the bed, and the floor is not safe from the vacuum cleaner
 toys:{kind:'toys',closed:['fort','crate'],ramp:3.6,steps:[[-3.6,4.8],[-10.6,1.2]],bed:-3.6,
  paths:{
   main:[[0,14.5],[6,15],[12,13.7],[17,11],[17.9,5.4],[15.4,.8],[17.7,-4.4],[17.4,-9.6],[13,-13.2],[7,-12.2],[1,-13.8],[-5,-12.4],[-11,-13.8],[-16.6,-11],[-17.9,-5.6],[-15.5,-.4],[-17.9,4.6],[-16.8,10.2],[-12,13.9],[-6,15]],
   road:[[15.4,.8],[10.4,3],[5.4,1],[0,2.8],[-5.4,1],[-10.4,2.8],[-15.5,-.4]],
   quilt:[[13,-13.2],[11.4,-9.2],[6.4,-7.4],[1.4,-8.8],[-4,-7.2],[-9.2,-8.8],[-11,-13.8]],
   ladder:[[1.4,-8.8],[.8,-5.2],[-.4,-1.2],[0,2.8]],
   fort:[[0,2.8],[-1.2,6.4],[-4,10],[-6,15]],
   crate:[[6,15],[7,11],[6.6,6.4],[5.4,1]]},
  slides:[[[-14.6,-12.4],[-12.8,1.6]],[[8.8,-8],[10.6,2.8]]],
  spec:[['claw',9,14.6],['claw',-17.8,3.4],['claw',4.2,-12.8],['wind',17.6,8.4],['wind',-8,-13.2],['wind',-3,2],['crank',16.2,-1],['crank',-14.6,12.2],['crank',-1.2,-8],['army',-17.6,-7],['army',7.6,1.6],['cannon',14.4,12.6],['k',17.7,-7],['k',-9,14.6],['k',-2,-13.2],['mini',15.4,-11.6],['mini',-16,-1.6],['thief',10,-12.6],['wheel',-17.6,7.6],['globe',-13.6,-12.6],['shop',17.8,4.4],['shop',-16.9,-9.8],['sleigh',3,14.8]],
  big:{paths:{rug:[[-10.4,2.8],[-11.4,6.6],[-12.6,10],[-12,13.9]]},spec:[['claw',17.5,-3.4],['wind',-5.6,1.2],['crank',12,13.6],['army',5.4,-7.6],['k',13.6,1.8],['mini',6.4,14.9],['thief',-17.9,.8],['cannon',-15,-11.8],['globe',14.6,-12.4],['wheel',-4,-7.4],['sleigh',-3.4,14.8]]}}});
function cr(p0,p1,p2,p3,t){const a=t*t,b=a*t;return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*a+(-p0+3*p1-3*p2+p3)*b);}
function sample(pts,closed){const out=[];const n=pts.length;const seg=closed?n:n-1;
  for(let i=0;i<seg;i++)for(let k=0;k<40;k++){const g=j=>closed?pts[(j+n)%n]:pts[Math.max(0,Math.min(n-1,j))];const t=k/40;
    out.push([0,1,2].map(q=>cr(g(i-1)[q]||0,g(i)[q]||0,g(i+1)[q]||0,g(i+2)[q]||0,t)));}
  const e=closed?pts[0]:pts[n-1];out.push([e[0],e[1],e[2]||0]);return out;}
const gap3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],(a[2]||0)-(b[2]||0));
const len=p=>{let s=0;for(let i=1;i<p.length;i++)s+=gap3(p[i],p[i-1]);return s;};
function even(poly,n){const d=[0];for(let i=1;i<poly.length;i++)d.push(d[i-1]+gap3(poly[i],poly[i-1]));
  const L=d[d.length-1],o=[];let j=0;for(let k=0;k<n;k++){const s=L*k/(n-1);while(j<d.length-2&&d[j+1]<s)j++;const t=(s-d[j])/((d[j+1]-d[j])||1);
    o.push([0,1,2].map(q=>(poly[j][q]||0)+((poly[j+1][q]||0)-(poly[j][q]||0))*t));}return o;}
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};

function make(key){
  const big=key.endsWith('L'),id=big?key.slice(0,-1):key,D0=DEF[id],kd=D0.kind||id,mk=D0.make?.(big),D={...D0,...mk},f=big&&!mk?SCALE:1,N=[],ids={},exact=!big&&D.T;
  const B={key,id,big,f,k:kd,name:NAMES[id],NODES:N,IDS:ids,D,season:D.season||[],season2:D.season2||[]};
  // height of the land at x,z. w is how wide the step is: wide for a path, narrow for a cliff
  const land=(x,z,w)=>{x/=f;z/=f;let y=0;for(const[e,h]of D.steps||[])y+=h*sm(e+w,e-w,z);if(D.rise)y+=D.rise*sm(1.4+w,1.4-w,z);if(D.plate){const[a,b,c,d,h]=D.plate,q=Math.hypot((x-a)/c,(z-b)/d);y+=h*(1-sm(1-w*.09,1+w*.09,q));}return y*f;};
  B.land=mk?null:land;
  const sc=p=>p.map(([x,z,y])=>[x*f,z*f,y||0]);const P={...D.paths,...(big?D.big?.paths:{})};
  const GAP=3.02;const node=(p,path,i)=>{N.push({id:N.length,x:p[0],z:p[1],y:mk?p[2]:land(p[0],p[1],D.ramp||(D.rise?3.4:2.6)),path,i,next:[]});return N.length-1;};
  {const poly=sample(sc(P.main),!mk||kd==='work'),n=exact?D.n.main:Math.round(len(poly)/GAP);const open=kd==='xmas';const pos=open?even(poly,n):even(poly,n+1).slice(0,n);
   const tr=open?[node([0,D.ring+2.9,0],'main',-1)]:[];ids.main=tr.concat(pos.map((p,i)=>node(p,'main',i)));const m=ids.main.length;ids.main.forEach((q,i)=>N[q].next.push(ids.main[(i+1)%m]));}
  const near=(x,z,list=N.map(n=>n.id),y)=>{let b=-1,bd=1e9;for(const n of list){const d=Math.hypot(N[n].x-x,N[n].z-z,y==null?0:N[n].y-y);if(d<bd){bd=d;b=n;}}return b;};
  for(const k of Object.keys(P)){if(k==='main')continue;const pts=sc(P[k]);const a=pts[0],b=pts[pts.length-1];const all=N.map(n=>n.id),from=near(a[0],a[1],all,mk?a[2]:null),to=near(b[0],b[1],all,mk?b[2]:null);
    pts[0]=[N[from].x,N[from].z,mk?N[from].y:0];pts[pts.length-1]=[N[to].x,N[to].z,mk?N[to].y:0];const poly=sample(pts,false);const n=exact?D.n[k]:Math.max(1,Math.round(len(poly)/GAP)-1);
    const pos=even(poly,n+2).slice(1,-1);ids[k]=pos.map((p,i)=>node(p,k,i));
    N[from].next.push(ids[k][0]);ids[k].forEach((q,i)=>N[q].next.push(i+1<ids[k].length?ids[k][i+1]:to));B[k+'Out']=to;}
  if(id==='manor')for(const n of N)if(n.path==='main'&&Math.abs(n.x)<D.X+.3)n.y=Math.round(n.y/D.dy)*D.dy;
  B.START=ids.main[0];
  const SL={},side=[...D.closed,...B.season,...B.season2,...(D.bridges||[])];
  if(exact)for(const k in D.T)D.T[k].split(' ').forEach((t,i)=>{N[ids[k][i]].t=t;});
  else{
    const spec=(big?(D.spec||[]).concat(D.big?.spec||[]):D.spec)||[],used=new Set([B.START]);const open=t=>N.filter(n=>!used.has(n.id)&&!side.includes(n.path)).map(n=>n.id);
    if(D.links){B.LINKS=D.links.map(([up,k,x,x2])=>{const fl=q=>open().filter(n=>Math.abs(N[n].y-q*D.dy)<.5);const a=near(x,D.z(k),fl(k));used.add(a);const b=near(x2,D.z(k+1),fl(k+1));used.add(b);N[a].t=N[b].t='g';return{a,b,up:!!up};});}
    if(D.geys){B.GEY={};for(const[a,b]of D.geys){const p=near(a[0]*f,a[1]*f,open());used.add(p);const q=near(b[0]*f,b[1]*f,open());used.add(q);N[p].t=N[q].t='gey';B.GEY[p]=q;B.GEY[q]=p;}}
    for(const[a,b]of(D.slides||[]).concat(big?D.big?.slides||[]:[])){const s=near(a[0]*f,a[1]*f,open()),e=near(b[0]*f,b[1]*f);N[s].t='slide';used.add(s);SL[s]=e;used.add(e);N[e].t='g';}
    for(const[t,x,z]of spec){const n=D.dy?near(x,D.z(z),open().filter(n=>Math.abs(N[n].y-z*D.dy)<.5)):near(x*f,z*f,open());N[n].t=t;used.add(n);}
    let c=0;for(const k in ids)ids[k].forEach((q,i)=>{const n=N[q];if(n.t)return;c++;n.t=side.includes(k)?'g':(c%5===3?'r':'g');});N[B.START].t='g';}
  B.SLIDE=SL;
  B.GATES=D.closed.map((k,i)=>({id:i,to:ids[k][0]}));B.closed=D.closed;
  const G=(a,b)=>B.GATES.find(g=>g.to===b&&N[a].path!==N[b].path);B.gateAt=G;
  const pre={};N.forEach(n=>n.next.forEach(m=>(pre[m]??=[]).push(n.id)));
  const wall=(a,b)=>G(a,b)||(N[a].path!==N[b].path&&B.season.concat(B.season2).includes(N[b].path));
  B.back=(n,k)=>{for(let i=0;i<k;i++){if(n===B.START&&kd==='xmas')return n;const p=pre[n]||[];n=p.find(q=>N[q].path===N[n].path)??p.find(q=>!wall(q,n))??p[0]??n;}return n;};
  B.fwd=(n,k)=>{for(let i=0;i<k;i++)n=N[n].next.find(m=>!wall(n,m))??N[n].next[0];return n;};
  if(exact)B.STARS=D.stars.map(([p,i])=>ids[p][i]);
  else{B.STARS=[];for(const k in ids){let last=-9;ids[k].forEach((q,i)=>{if(N[q].t!=='g'||N[q].next.length>1||B.season.includes(k)||B.season2.includes(k)||(D.bridges||[]).includes(k)||(B.LINKS||[]).some(l=>l.a===q||l.b===q)||i-last<(k==='main'?5:3)||(k==='main'&&(i<4||i>ids[k].length-2)))return;if(B.STARS.some(s=>Math.hypot(N[s].x-N[q].x,N[s].z-N[q].z,N[s].y-N[q].y)<5))return;last=i;B.STARS.push(q);});}}
  const ty=t=>N.filter(n=>n.t===t).map(n=>n.id);
  // places the moving events use
  if(kd==='north'){B.TRACK_Z=D.track*f;B.TRACK_Y=land(0,B.TRACK_Z,.5);B.TRAINS=ty('train');B.CROSS=N.filter(n=>Math.abs(n.z-B.TRACK_Z)<1.75).map(n=>n.id);if(D.tree){B.LAKE=ids.lake;B.LAKE_OUT=near(6.5*f,14.8*f,ids.main);B.TREE=[D.tree[0]*f,D.tree[1]*f];B.TREE_Y=land(B.TREE[0],B.TREE[1]+2.5,.5);
    const s=N.filter(n=>n.t==='slope'&&n.path==='main').map(n=>n.i).sort((a,b)=>a-b);const a=exact?17:s[0]-1,b=s[s.length-1]+1;B.SLOPE=ids.main.filter((_,i)=>i>=a&&i<=b);B.SLOPE_END=ids.main[b+1];}}
  if(kd==='candy'){B.RIVER=ids.river;B.RIVER_OUT=near((D.out||[17.1])[0]*f,(D.out||[0,9.6])[1]*f,ids.main);if(D.belt){B.BELT=ids[D.belt],B.beltOut=B[D.belt+'Out'];}B.RIVER_Z=D.river*f;B.RIVER_Y=land(0,B.RIVER_Z,.5);B.HOUSES=ty('house');}
  if(kd==='ice'){B.TOP=ty('king')[0];}
  // the beaches of Pirate Cove that the tide covers, and the high ground above it
  if(id==='cove'){const lo=n=>{const x=n.x/f,z=n.z/f;return z>9.4||(x<-13&&z>-7.5)||(x>14.4&&z>3.2);};B.BEACH=ids.main.filter(q=>q!==B.START&&lo(N[q]));B.SHORE=ids.main.filter(q=>q!==B.START&&!lo(N[q])&&N[q].t!=='shop');}
  if(D.dy)B.floor=n=>Math.max(0,Math.min(D.F-1,Math.round(N[n].y/D.dy)));
  // where the tide or the lava washes people out to
  if(B.season.length){const w=D.swept||[4,14.7];B.FLOE=B.season.flatMap(k=>ids[k]);B.FLOE_OUT=near(w[0]*f,w[1]*f,ids.main);if(D.season2){B.FLOE2=B.season2.flatMap(k=>ids[k]);B.FLOE2_OUT=near(D.swept2[0]*f,D.swept2[1]*f,ids.main);}}
  if(kd==='pin'){B.LANES=D.lanes.map(x=>x*f);B.lane=i=>N.filter(n=>n.id!==B.START&&Math.abs(n.x-B.LANES[i])<2.05*Math.min(f,1.2)).map(n=>n.id);B.foot=i=>near(B.LANES[i],15*f,ids.main.filter(q=>q!==B.START));B.up=d=>near(d*18*f,-3.4*f,ids.main);}
  if(kd==='temple'){for(const k of D.bridges){const L=ids[k];N[L[L.length>>1]].t='gift';}B.BRIDGES=D.bridges.map(k=>({k,ids:ids[k],from:N.find(n=>n.next.includes(ids[k][0])).id}));B.WASH=near(D.out[0]*f,D.out[1]*f,ids.main);const M=ids.ruins.slice().sort((a,b)=>Math.abs(N[a].x)-Math.abs(N[b].x))[0];B.ALTAR=M;N[M].t='g';B.STARS=B.STARS.filter(q=>q!==M);B.STONE=near(D.stone[0]*f,D.stone[1]*f,ids.main);B.bridge=n=>B.BRIDGES.find(b=>b.ids.includes(n));B.wet=n=>{const z=N[n].z/f;return z>-2.6&&z<9.2;};}
  // the part of the picture a bridge covers
  if(kd==='temple')B.patch=k=>{const L=B.BRIDGES.find(b=>b.k===k).ids.map(n=>N[n]),x0=Math.min(...L.map(n=>n.px))-105,x1=Math.max(...L.map(n=>n.px))+105,y0=Math.min(...L.map(n=>n.py))-62,y1=Math.max(...L.map(n=>n.py))+62;return[x0,y0,x1-x0,y1-y0].map(Math.round);};
  if(kd==='toys')B.onBed=n=>N[n].z<D.bed*f;
  if(D.rex)B.REX=near(D.rex[0]*f,D.rex[1]*f,ids.main);
  if(kd==='realm'){for(const n of N)n.rl=n.z/f<1.4?'i':'f';B.EDGE=1.4*f;}
  if(kd==='xmas'){B.TOP=ids.main.at(-1);B.RAIL=D.ring+2.9;B.WALL=-15.5;N[B.TOP].t='king';const L=ids.main;for(const q of L){const n=N[q];n.row=n.y<.4?-1:D.R.findIndex((_,k)=>Math.abs(n.y-D.y(k))<.7);if(n.row<0&&n.y>=.4)n.row=-2;}B.STARS=[B.TOP];
    // everybody starts on the train that runs round the tree. The angle of a car comes straight from the shared clock
    N[B.START].row=-9;const w=2*Math.PI,V=13,LOW=B.LOW=L.filter(q=>N[q].row===-1),an=q=>Math.atan2(N[q].z,N[q].x),gap=Math.abs(an(LOW[1])-an(LOW[2])),nm=a=>((a%w)+w)%w;B.GAPA=gap;B.ang=an;
    B.cars=n=>{const c=Math.max(2,Math.ceil(n/2)),o=[[0,0]];for(let i=0;i<c;i++)o.push([1,3.3+3.15*i]);o.push([2,3.3+3.15*c-.2]);return o;};
    B.carAt=(t,o)=>nm(2.5-(t/1000*V%(w*B.RAIL))/B.RAIL+o/B.RAIL);
    B.seat=i=>3.3+3.15*(i>>1)+(i%2?.78:-.78);
    // how long until a seat reaches an angle
    B.till=(t,i,a)=>nm(B.carAt(t,B.seat(i))-a)*B.RAIL/V*1000;
    // the space beside the train at an angle, if there is one
    B.hop=a=>{let b=null,d=gap*.75;for(const q of LOW){let e=Math.abs(nm(a-an(q)));e=Math.min(e,w-e);if(e<d){d=e;b=q;}}return b;};}
  // spaces next to a water slide step aside, so the slide never lies over them
  if(id==='cove')for(const[a,b]of Object.entries(B.SLIDE)){const p=N[a],q=N[b],vx=q.x-p.x,vz=q.z-p.z,L=vx*vx+vz*vz;for(const n of N){if(n===p||n===q)continue;const u=((n.x-p.x)*vx+(n.z-p.z)*vz)/L,x=n.x-p.x-vx*u;if(u>0&&u<1&&Math.hypot(x,n.z-p.z-vz*u)<2.1)n.x=p.x+vx*u+Math.sign(x)*2.1;}}
  // the picture. Christmas boards are 47 px per unit, seen from 52 degrees up with no perspective. The Party Park boards are seen
  // through a real camera: lower down, with near things bigger than far ones. D is how far away it stands
  const S=47,park=LIST.park.some(b=>b[0]===id),el=(id==='space'?46:park?44:52)*Math.PI/180,se=Math.sin(el),ce=Math.cos(el),DD=park?(id==='space'?92:58)*(big?1.36:1):0,up=park?.42:.32;
  const pr=(x,z,y)=>{const k=DD?DD/(DD-y*se-z*ce):1;return[x*S*k,(z*se-y*ce)*S*k,k];};
  const NN=N.filter(n=>n.row!==-9),Q=NN.map(n=>pr(n.x,n.z,n.y)),X=Q.map(q=>q[0]),Y=Q.map(q=>q[1]);const mx=kd==='work'?235:kd==='xmas'?300:park?215:195,mt=park?({midway:640,cove:560,manor:600,kitchen:560,dino:700,space:560,pinball:640,temple:650,toys:600})[id]*(big&&id!=='space'&&id!=='manor'?1.25:1):kd==='xmas'?500:kd==='work'?300:kd==='realm'?430:310,mb=kd==='xmas'?300:kd==='work'?230:park?205:175;
  const x0=Math.min(...X)-mx,x1=Math.max(...X)+mx,y0=Math.min(...Y)-mt,y1=Math.max(...Y)+mb;const hw=Math.max(-x0,x1);const ev=q=>Math.round(q/20)*20;B.IMG={w:ev(kd==='work'?x1-x0:hw*2),h:ev(y1-y0),S,cx:Math.round(kd==='work'?-x0:ev(hw*2)/2),cy:Math.round(-y0),el,D:DD};
  B.proj=(x,z,y=0)=>{const p=pr(x,z,y);return[B.IMG.cx+p[0],B.IMG.cy+p[1],p[2]];};
  // the other way: which spot at height y is behind a dot of the picture
  B.unproj=(px,py,y=0)=>{const u=(px-B.IMG.cx)/S,v=(B.IMG.cy-py)/S;if(!DD)return[u,(y*ce-v)/se];const t=(y-DD*se)/(ce*v-se*DD);return[u*t,DD*ce-(ce*DD+se*v)*t,t>0];};
  for(const n of N){const p=B.proj(n.x,n.z,n.y+up);n.px=p[0];n.py=p[1];n.k=p[2];n.ky=DD?(B.proj(n.x,n.z+.1,n.y+up)[1]-B.proj(n.x,n.z-.1,n.y+up)[1])/(.2*S*se):1;}
  // how big things look at any spot of the picture: taken from the spaces around it, so high ground and low ground both come out right
  if(DD)B.ps=(x,y)=>{let a=0,b=0;for(const n of NN){const dx=n.px-x,dy=(n.py-y)*1.5,w=1/(dx*dx*.35+dy*dy+400)**2;a+=w;b+=w*n.k;}return b/a;};else B.ps=()=>1;
  // where the volcano's mouth, the pirate ship and the kid's place are on the picture
  if(id==='dino'){const c=(big?1.25:.92)*1.4,z=Math.min(...N.map(n=>n.z))-1.2-7.4*c;B.VZ=z;B.VS=c;B.VENT=B.proj(0,z,land(0,z,1)+5*c);}
  const zn=Math.min(...N.map(n=>n.z));if(id==='cove'){const k=B.proj(0,zn-7,0)[2],p=B.proj(-B.IMG.w/94/k*.52,zn-7,2.5);B.SHIP=[p[0],p[1]];}
  if(id==='toys')B.KID=[B.IMG.w/2,B.proj(0,zn-2.4,land(0,zn-2.4,1)+.2)[1]-(big?66:52),big?600:510];
  return B;}
const cache={};export const getBoard=k=>cache[k]||(cache[k]=make(DEF[String(k).replace(/L$/,'')]?k:'north'));
// the board in play. Everything that imports these sees the current one.
export let B,NODES,IDS,START,GATES,STARS,IMG,gateAt,proj;
let shut=[];export const setShut=l=>{shut=l||[];};export const isShut=p=>shut.includes(p);
// can you step from a to b right now?
export const canGo=(a,b,key)=>(key||!gateAt(a,b))&&!(shut.length&&NODES[a].path!==NODES[b].path&&shut.includes(NODES[b].path));
export function setBoard(k){if(B&&B.key===(k||'midway'))return B;B=getBoard(k||'midway');({NODES,IDS,START,GATES,STARS,IMG,gateAt,proj}=B);return B;}
export const boardKey=(b,turns)=>(DEF[b]?b:'north')+(turns===8?'':'L');
setBoard('midway');
