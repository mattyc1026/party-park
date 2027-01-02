// Where every Party Park board's paths run. Each board has a shape of its own. World units: x right, z toward the viewer, y up.
// A point is [x,z], sitting on the land, or [x,z,y], held up in the air by a bridge. steps: where the land climbs, and by how much
const P=Math.PI,C=Math.cos,S=Math.sin,sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
// a point on the volcano: how far out from the crater (1 is the foot of it) and which way round (0 is right, 90 is the front)
const cone=(q,a)=>{a*=P/180;return[q*26*C(a),q*(S(a)>0?20.5:21.5)*S(a)];};
const spiral=()=>{const o=[];for(let i=0;i<=30;i++){const t=i/30,a=112-t*850,q=1-.79*t**.94;o.push(cone(q+.035*S(i*1.9)*(t>.04&&t<.9?1:0),a));}return o;};
const SP=spiral();
// a knot: it goes under, over, under, over
const knot=()=>{const f=t=>[9.7*(S(t)+2*S(2*t))+1.1*S(3*t+1),-7.9*(C(t)-2*C(2*t))-3.4+.8*S(4*t)],T0=3.22,n=44,at=t=>f(t).map(x=>+x.toFixed(2)),pts=[];for(let i=0;i<n;i++)pts.push(at(T0+i/n*2*P));
 // where it meets itself, and which pass is the bridge
 const X=[];for(let i=0;i<n;i++)for(let j=i+3;j<n;j++){if(i===0&&j>n-3)continue;const[a,b,c,d]=[pts[i],pts[(i+1)%n],pts[j],pts[(j+1)%n]],q=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(!q)continue;const u=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/q,v=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/q;if(u>=0&&u<1&&v>=0&&v<1)X.push([i+u,j+v]);}
 const hit=X.flat().sort((a,b)=>a-b);hit.filter((_,i)=>i%2).forEach(u=>{const i=Math.floor(u),k=u-i,a=pts[i],b=pts[(i+1)%n],x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k,base=z<-8.4?4.4:0;for(let j=i-3;j<=i+4;j++){const p=pts[(j+n)%n],y=3.9*(1-sm(2.2,10.5,Math.hypot(p[0]-x,p[1]-z)));if(y>.3)p[2]=base+y;}});return pts;};
const KN=knot();
// two ramps that wind up a tower. They meet in the middle of every second deck, swap sides and part again
const tower=big=>{const K=big?8:6,R=[...Array(K)].map((_,k)=>(big?21.4:17.6)-k*(big?2.3:2.45)),y=k=>3.4+4.3*k,ring=R[0]+5.2,A=P/180,o=[],add=(a,r,h,row,next=[])=>{o.push({x:C(a*A)*r,z:S(a*A)*r,y:h,row,next});return o.length;};// ids start at 1, after the saucers
 const n0=big?8:7,low=d=>{let L=[];for(let i=0;i<n0;i++)L.push(add(90+d*(82-i*(71/(n0-1))),ring,0,-1));L.forEach((q,i)=>{if(i<n0-1)o[q-1].next.push(L[i+1]);});return L;},a=low(1),b=low(-1),mid=add(90,ring,0,-1);o[a.at(-1)-1].next.push(mid);o[b.at(-1)-1].next.push(mid);
 let last=mid;const link=q=>{o[last-1].next.push(q);last=q;};link(add(90,(ring+R[0])/2,y(0)*.5,-2));link(add(90,R[0],y(0),0));
 for(let k=0;k<K;k+=2){const from=last,ends=[];for(const d of[1,-1]){let p=from;const go=(an,r,h,row)=>{const q=add(90+d*an,r,h,row);o[q-1].d=d*(k%4?-1:1);o[p-1].next.push(q);p=q;},W=69;const n=Math.max(1,Math.round(R[k]*W*A/3.05));for(let i=1;i<=n;i++)go(W*i/n,R[k],y(k),k);go(W+2,(R[k]+R[k+1])/2,(y(k)+y(k+1))/2,-2);const m=Math.max(1,Math.round(R[k+1]*W*A/3.05));for(let i=m;i>=1;i--)go(W*i/m,R[k+1],y(k+1),k+1);ends.push(p);}
  const q=add(90,R[k+1],y(k+1),k+1);for(const e of ends)o[e-1].next.push(q);last=q;if(k+2<K){link(add(90,(R[k+1]+R[k+2])/2,(y(k+1)+y(k+2))/2,-2));link(add(90,R[k+2],y(k+2),k+2));}}
 link(add(90,2.6,y(K-1)+3.4,-2));return{R,y,ring,tower:o};};
// the coaster's rails, from the left edge to the tunnel on the right
export const LOOP={x:21.6,r:3.1,lean:3.2,hump:-24.5,mouth:26.2};
const coaster=()=>{const o=[],{x:X,r,hump:H,lean:l}=LOOP;for(let x=-38;x<X;x+=.4){const h=Math.abs(x-H)<7.1?4.45*(.5+.5*C(P*(x-H)/7.1)):0;o.push([x,h,13.4+.6*sm(15,20.5,x)]);}for(let i=0;i<=48;i++){const a=i/48*2*P;o.push([X+r*S(a),r-r*C(a),14-1.2*i/48-l*(.5-.5*C(a))]);}for(let x=X+.4;x<=30;x+=.4)o.push([x,0,12.8]);return o;};
export const MAPS={
 // saucers circle the foot of the tower. Jump, climb either ramp to the star, and stay out of the black holes
 space:{kind:'xmas',closed:[],make:tower},
 // a big figure 8. One half of the trail crosses over the other on a bridge. The coaster comes in over a hump, runs straight across
 // the front, and ends in a loop. It meets six spaces: the top and the bottom of the hump, three on the straight, and the top of the loop
 midway:{kind:'north',v2:1,closed:['tent','alley'],ramp:3,steps:[[7.6,1.5],[-5.6,3.3],[-13,1.6]],track:13.4,pins:[[-24.5,13.4],[-17.4,13.4],[-7.4,13.4],[8,13.4],[16.2,13.4],[21.6,10.2]],rail:coaster,
  paths:{
   main:[[12,18.8],[15.4,19],[19.6,19.4],[24,18.9,1.4],[28,16.6,2.8],[29.8,12.8,4.1],[29,9,5.1],[25.6,7.8,5.8],[21.6,10.2,6.2],[19.6,6.6,5.7],[20.8,2.2,5],[24.2,-.8,4.4],[27.2,-4.2,3.8],[26.4,-8.4],[23.4,-11.4],[24.2,-14.8],[18.4,-17.8],[11.2,-15.8],[7.2,-10.4],[3.6,-4.6],[0,1.4],[-4,7.4],[-7.4,13.4],[-11.4,18.4],[-15.6,19.2],[-19.8,18.7,1.5],[-23,16.7,3.2],[-24.5,13.4,4.45],[-27.6,11,3.4],[-28.4,7.2,2.3],[-26.4,3.2],[-22.6,0],[-24.6,-6],[-25.2,-12],[-19,-17.6],[-11.8,-16],[-7.4,-10.4],[-3.8,-4.6,5.2],[0,1.4,5.6],[3.8,7.2,3.4],[8,13.4,null]],
   pier:[[15.4,19],[15.8,16.2],[16.2,13.4],[13,8.4],[17.2,3.6],[13.2,-1],[17.4,-5.8],[14.2,-10.6],[16.4,-13.4],[20.2,-13.4],[24.2,-14.8]],
   mid:[[-15.6,19.2],[-16.6,16.3],[-17.4,13.4],[-13.6,8],[-18.6,2.2],[-13.8,-2],[-17.6,-7],[-14.2,-11.2],[-11.8,-16]],
   tent:[[11.2,-15.8],[5.4,-18.6],[0,-16.8],[-5,-19.6],[-10.6,-20.4],[-15.4,-17]],
   alley:[[-11.4,18.4],[-6,20.2],[-.4,18.2],[6,20.4],[12,18.8]]},
  geys:[[[-9.4,16.4],[-21.6,-15.6]]],
  spec:[['train',26.4,-8.4],['train',-26.4,3.2]],fill:{sleigh:3,wheel:3,k:5,mini:5,thief:3,globe:2,cannon:4,spin:3,shop:4},
  big:{fill:{sleigh:3,wheel:4,k:6,mini:6,thief:4,globe:3,cannon:5,spin:4,shop:5}}},
 // six islands with water all round them, joined by docks and rope bridges. Skull Rock in the middle gets crossed twice, low and then high
 cove:{kind:'ice',v2:1,count:{smug:1},closed:['smug','dock'],ramp:2.6,plates:[[1.6,-2.2,5.6,4.3,4.8],[20.4,-11,7.6,7.4,1.9],[-19.2,-8.2,7.8,7.6,1.9]],season:['sand','reef'],
  isle:[[-17,14,8.2,5.2],[17.4,13.6,8.2,5.6],[2.6,-17,7.6,3],[.4,2,7.4,8],[-19.2,-8.2,7.6,7.4],[20.4,-11,7.4,7.2]],
  paths:{
   main:[[-8.8,16.4],[-15,18.8],[-22,17.2],[-24.4,11.6],[-18.6,9.4],[-20.8,3.4,.7],[-22.4,-2.4],[-25.2,-8.4],[-20.6,-14],[-13.8,-12.8],[-13.4,-6],[-11.6,.2,1.2],[-7.4,3.4],[-5,-1.4],[-5,-6],[-3.4,-10],[-4,-13.2,.6],[-3.4,-17.6],[3.2,-19.4],[9.2,-17],[14,-15.2,1.6],[19.6,-17],[25.2,-12.2],[23.8,-5.6],[17.4,-5.2],[11.6,-4,4.4],[6,-3.2],[1.6,-2],[2,3.6],[1,9],[5.6,12,.6],[10.8,10],[18,8.6],[24.6,11.8],[22,17.4],[14.6,18.8],[7.6,17],[1.6,18.8,.6],[-3.6,17.8,.6]],
   sand:[[-18.6,9.4],[-12.6,8.6],[-7.4,11],[-2.6,10.4],[1,9]],
   reef:[[23.8,-5.6],[26.4,-.6],[23.6,4.4],[20.6,9.2]],
   smug:[[-3.4,-10],[-1.2,-7.4],[1.6,-2]],
   dock:[[10.8,10],[11.8,14],[11,17.6]]},
  slides:[[[17.4,-5.2],[10.8,10]]],
  spec:[['king',1.6,-2]],fill:{yeti:2,dig:5,bliz:2,aurora:2,thief:2,wheel:2,mini:4,globe:2,cannon:3,k:4,shop:3},
  big:{fill:{yeti:2,dig:6,bliz:2,aurora:3,thief:3,wheel:3,mini:5,globe:2,cannon:4,k:5,shop:4}}},
 // a crooked hallway through a house with three levels. The ballroom is in the middle, and secret passages run between the levels
 manor:{kind:'work',v2:1,sharp:1.9,closed:['lift'],ramp:1.5,steps:[[8.6,3.2],[-7.4,3.6]],F:3,
  paths:{
   main:[[0,19],[-7.6,19],[-7.6,13.2],[-16.4,13.2],[-16.4,19],[-25,19],[-25,3.6],[-17.4,3.6],[-17.4,-3],[-25,-3],[-25,-17.6],[-16.6,-17.6],[-16.6,-11.2],[-9.6,-11.2],[-9.6,-18.4],[1,-18.4],[1,-12],[9.4,-12],[9.4,-18],[24.6,-18],[24.6,-11.2],[17.4,-11.2],[17.4,-3],[25,-3],[25,3.8],[17,3.8],[17,12],[25,12],[25,19],[8.6,19],[8.6,13.6],[0,13.6]],
   hall:[[-17.4,3.6],[-10,3.6],[-10,-3.4],[-2.4,-3.4],[-2.4,3.8],[5,3.8],[5,-3.4],[11,-3.4],[11,2.4],[17,3.8]],
   lift:[[0,13.6],[-2.4,9],[-2.4,3.8]]},
  links:[[1,[-20,19],[-21.4,3.6]],[0,[-12.4,13.2],[-13.4,3.6]],[1,[21,-3],[21,-11.2]],[0,[-25,-5.6],[-25,-12.6]],[1,[-6.4,-3.4],[-6.4,-18.4]],[0,[21,12],[21,3.8]]],
  spec:[],fill:{lever:3,k:5,mini:5,shop:4,spin:3,thief:3,wrap:3,globe:2,wheel:3},
  big:{fill:{lever:4,k:6,mini:6,shop:5,spin:4,thief:4,wrap:4,globe:3,wheel:4}}},
 // one long trip: along the top shelf, back across the counter, past the sink and down to the floor. A giant toaster throws you back up
 kitchen:{kind:'candy',v2:1,fly:'end',closed:['pantry','drawer'],belt:'belt',ramp:3.2,steps:[[9.9,3],[-2.7,2.6],[-11.8,4]],river:4.4,sink:[11.4,4.3,8.2,3.1],out:[21.6,5.2],
  paths:{
   main:[[-24,-17],[-17,-15.4],[-10,-18.6],[-3,-15.6],[4,-18.6],[11,-15.4],[18,-18.4],[25,-15.6],[25.8,-9.6],[20.6,-5.2],[14,-7.8],[7.4,-4.4],[.6,-7.8],[-6,-4.4],[-12.8,-7.8],[-19.4,-4.6],[-25.4,-5.4],[-25.8,.6],[-20.4,5],[-13.6,2.2],[-7,5.8],[-1,3.4],[1.2,-.4],[7.4,-1.2],[14,-.6],[20,1.4],[25.4,4.4],[25,10.6],[19.6,14.2],[13,18.4],[6.4,14.4],[-.4,18.6],[-7,14.2],[-13.4,18.4],[-18.4,14.8],[-22.6,17.8]],
   river:[[7.4,-1.2],[7.4,3.4],[11.4,5.2],[15.8,4.4],[20,1.4]],
   belt:[[-7,5.8],[-6.6,9.4],[-9.6,12],[-7,14.2]],
   pantry:[[-10,-18.6],[-11.6,-12.6],[-12.8,-7.8]],
   drawer:[[-1,3.4],[.6,9],[-1.6,13.6],[-.4,18.6]]},
  spec:[],fill:{caramel:3,cannon:3,k:4,spin:2,thief:2,wheel:2,mini:4,globe:2,house:6,shop:2},
  big:{fill:{caramel:4,cannon:4,k:5,spin:3,thief:3,wheel:2,mini:5,globe:3,house:6,shop:4}}},
 // the trail winds round and round a volcano, all the way up to the crater, which shoots you back out
 dino:{kind:'dino',v2:1,fly:'end',closed:['nest'],ramp:3,hill:(x,z)=>{const q=Math.hypot(x/26,z/(z>0?20.5:21.5));return 8.4*(1-Math.min(1,Math.max(.13,q)))*(1-.12*S(q*P));},season:['valley'],season2:['ridge'],rexAt:.3,
  paths:{main:SP,
   valley:[cone(.89,12),cone(.79,11),cone(.72,1),cone(.64,12),cone(.55,3)],
   ridge:[cone(.7,-186),cone(.61,-187),cone(.54,-201),cone(.46,-184),cone(.38,-192)],
   nest:[cone(.63,-262),cone(.53,-261),cone(.42,-277),cone(.31,-270)],
   jungle:[SP[0],[-17.4,19.6],[-24.6,16.4],[-27.4,10],[-25.4,3.6],[-25.4,-3.4],[-21.4,-8.4],[-16.8,-8]]},
  geys:[[[-21,-12],[24,7]]],
  spec:[],fill:{meat:4,k:4,mini:4,wheel:3,caramel:3,shop:3,sleigh:2,thief:3,globe:2,spin:2},
  big:{fill:{meat:4,k:5,mini:5,wheel:3,caramel:4,shop:4,sleigh:3,thief:3,globe:2,spin:2}}},
 // a plunger shoots you up the side to the top of the machine. From there you pick your own way back down
 pinball:{kind:'pin',v2:1,fly:'start',closed:['skill'],ramp:3.2,hill:(x,z)=>.15*(21-Math.max(-21,Math.min(21,z))),steps:[[-6,1.2]],lanes:[-21,-11,-1,9,18.6],
  paths:{
   main:[[25.4,18.4],[24.8,-13.4],[21,-18],[14.6,-19.4],[8,-17.6],[2,-19],[1.6,-13],[8,-9.6],[5,-4.4],[-2.4,-7.6],[-8.6,-5],[-6.4,1],[.4,-.4],[6.6,2.4],[4.4,8],[-2.4,6],[-7.4,10],[-2.6,14.4],[3.6,13.4],[3.4,19],[10.4,20.4],[17.8,19.2]],
   orbit:[[2,-19],[-5,-20.4],[-12.6,-18.8],[-19.6,-19],[-25,-14],[-22.6,-7.4],[-25.8,-1],[-22.6,5.4],[-25.4,11.8],[-21,17.6],[-14,19.6],[-7,18.6],[-1.4,20.2],[3.4,19]],
   ramp:[[14.6,-19.4],[13.6,-13.6,8.8],[17.6,-8.4,8.6],[13,-3,7.6],[18.4,2,6.4],[13,7,5],[17.8,12.2,2.6],[17.8,19.2]],
   skill:[[-12.6,-18.8],[-14.6,-12.4],[-16.8,-6],[-13.6,0],[-16.8,6],[-14.4,12.6],[-14,19.6]],
   bank:[[-8.6,-5],[-11.6,-8],[-15.6,-9]]},
  spec:[],fill:{bump:6,flip:4,plung:3,targ:5,k:4,mini:4,thief:2,wheel:2,globe:2,shop:2},
  big:{fill:{bump:7,flip:5,plung:4,targ:6,k:5,mini:5,thief:3,wheel:3,globe:2,shop:4}}},
 // a stone maze on both sides of a canyon, with rope bridges that wear out and a golden idol on the far side
 temple:{kind:'temple',v2:1,sharp:1.7,closed:['tomb','cave'],ramp:1.5,steps:[[-2.6,3.8],[-14.8,2.6]],bridges:['rope','vines'],canyon:[1.2,2.9],out:[25,8],idol:[0,-7],stone:[0,-18.6],gap:3.15,
  paths:{
   main:[[0,19.4],[-8.6,19.4],[-8.6,13.6],[-17,13.6],[-17,19.4],[-25.4,19.4],[-25.4,-6.6],[-17,-6.6],[-17,-12.6],[-25.4,-12.6],[-25.4,-19],[-8.6,-19],[-8.6,-13],[0,-13],[0,-19],[17,-19],[17,-12.8],[25.4,-12.8],[25.4,7.8],[17,7.8],[17,13.6],[25.4,13.6],[25.4,19.4],[8.6,19.4],[8.6,13.6],[0,13.6]],
   jungle:[[-25.4,7.8],[-8.6,7.8],[-4.2,7.8],[8.6,7.8],[17,7.8]],
   ruins:[[-17,-6.6],[-8.6,-6.6],[0,-7],[8.6,-6.6],[25.4,-6.6]],
   rope:[[-8.6,7.8],[-8.6,1.2],[-8.6,-6.6]],
   vines:[[8.6,-6.6],[8.6,1.2],[8.6,7.8]],
   tomb:[[-8.6,-13],[-8.6,-6.6]],
   cave:[[8.6,7.8],[8.6,13.6]],
   nook:[[17,-12.8],[17,-6.6]]},
  geys:[[[-21,7.8],[-21,-12.6]],[[21,13.6],[12.6,-19]]],
  spec:[],fill:{totem:3,dart:3,urn:3,caramel:2,k:4,mini:4,thief:2,wheel:2,globe:2,shop:3},
  big:{fill:{totem:4,dart:4,urn:4,caramel:3,k:5,mini:5,thief:3,wheel:3,globe:2,shop:4}}},
 // a toy race track all tied up in a knot. It crosses over itself three times
 toys:{kind:'toys',v2:1,count:{road:7},closed:['fort','crate'],ramp:3,steps:[[-8.4,4.4]],bed:-8.4,
  paths:{main:KN,
   quilt:[[22.6,-2.6],[18.4,-5.6],[20,-10.4],[14.8,-11.2],[13.6,-15.6],[14,-20]],
   road:[[-11,-19.4],[-12.4,-14.6],[-17.6,-12.8],[-15.6,-7.8],[-19.6,-5],[-15.6,-3.6],[-16,0]],
   ladder:[[-3.4,-11.6],[-.4,-8.4],[1.2,-4.6],[5,-3],[10.8,-3.6]],
   fort:[[4,19.6],[3,14.8],[-.6,12.4],[3,8.8],[1,5]],
   crate:[[-2,4],[-4.4,8.8],[-7.6,11.4],[-10.8,13]]},
  spec:[],fill:{claw:3,wind:3,crank:3,army:3,cannon:3,k:4,mini:4,thief:2,wheel:2,globe:2,shop:3,sleigh:2},
  big:{fill:{claw:4,wind:4,crank:4,army:4,cannon:3,k:5,mini:5,thief:3,wheel:3,globe:2,shop:4,sleigh:2}}}};
