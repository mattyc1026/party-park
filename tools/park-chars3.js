// Five more Party Park characters: a swooning opossum, an avocado wrestler, a sleepy sloth racer, a magician and a go go flamingo
import {part,M,sph,cyl,cone,tor,cap,box,lathe,tube,shape,starShape,G,at,canvasTex,texM,mesh,PI,THREE,rnd,reseed} from './kit.js';
import {C,mouth,cheeks,PO} from './chars.js';
import {limb,taper,X,soft,dot,hair,star,sw,GOLD,BLK,WH,SHINE,EYED,up} from './park-chars.js';
const S=Math.sin,CO=Math.cos,PINK=M('#ff9fb4',{r:.6});
// closed eyes: a happy arc, or a sleepy one the other way up
const shut=(x,y,z,s,down,turn=.25)=>[-1,1].map(d=>tor(.09*s,.026*s,EYED,[d*x,y,z],[0,d*turn,down?PI:0],1,PI));
const crossed=(x,y,z,s,turn=.25)=>[-1,1].map(d=>at(G(cap(.026*s,.16*s,EYED,[0,0,0],[0,0,.78]),cap(.026*s,.16*s,EYED,[0,0,0],[0,0,-.78])),d*x,y,z,0,d*turn,0));
// a feather boa: small tufts all along a curve
const boa=(pts,r,ms,n=46,sd=5)=>{reseed(sd);const c=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q))),o=[];for(let i=0;i<n;i++){const p=c.getPointAt(i/(n-1));for(let k=0;k<7;k++){const u=rnd()*2-1,a=k*.9+rnd(),w=Math.sqrt(1-u*u),R=r*(.62+rnd()*.35);o.push(sph(r*(.3+rnd()*.2),ms[(i+k)%ms.length],[p.x+CO(a)*w*R,p.y+u*R,p.z+S(a)*w*R]));}o.push(sph(r*.7,ms[0],p.toArray()));}return o;};

// 11. an opossum who faints at everything
C.possum=p=>{const q=PO[p],F=M('#8b8896',{r:.95}),F2=M('#6d6a79',{r:.95}),FL=M('#fdf9f4',{r:.95}),D=M('#1f1c26',{r:.75}),TAIL=M('#ff9ea8',{r:.5}),TR=M('#e57f8d',{r:.55}),HAND=M('#ffa9b4',{r:.6}),LIP=M('#d3122f',{r:.2,cc:1}),PEARL=M('#ffffff',{r:.12,cc:1,env:1.2}),dead=p==='lose',brow=(p==='idle')&&!X.nobrow;
  const SQ=canvasTex(1024,1024,(g,w,h)=>{reseed(21);g.fillStyle='#a80a28';g.fillRect(0,0,w,h);const z=32;for(let y=0;y<34;y++)for(let x=0;x<34;x++){const L=34+rnd()*24+(rnd()<.09?28:0);g.fillStyle=`hsl(${348+rnd()*9},88%,${L}%)`;g.beginPath();g.arc(x*z+(y%2?z/2:0),y*z,z*.56,0,7);g.fill();}}),DR=texM(SQ,{r:.22,cc:.9,env:.9});
  const tuft=(x,y,z,rx,rz,m=F,k=1)=>cone(.06*k,.2*k,m,[x,y,z],[rx,0,rz],[1,1,.6],8);
  const sh=(d,r)=>{const g=G(limb([0,0,0],[0,-.3,0],.085,F2),sph(.1,HAND,[0,-.34,.08],[1,.6,1.6]),box(.19,.1,.3,LIP,[0,-.38,.08],[0,0,0],.05));g.position.set(d*.18,.44,.05);g.rotation.x=r;return g;};
  const arm=(d,E,H)=>G(limb([d*.27,1.16,.02],E,.092,F),limb(E,H,.082,F,.07),[.3,.7].map(t=>tuft(E[0]+(H[0]-E[0])*t+d*.05,E[1]+(H[1]-E[1])*t-.05,E[2]+(H[2]-E[2])*t,0,PI-d*.5)),sph(.1,HAND,H,[1,1.05,.8]),[-1,0,1].map(i=>limb(H,[H[0]+i*.075-d*.02,H[1]+(H[1]>E[1]?.14:-.14),H[2]+.03],.03,HAND)));
  const pt=(d,a,z=0)=>[[d*(.3+S(a)*.34),1.16-CO(a)*.34,.05+z],[d*(.3+S(a)*.7),1.16-CO(a)*.68,.1+z*2]];
  const L=X.ax?pt(-1,q.a,X.ax[0]*.2):dead?[[-.36,.96,.3],[-.06,.98,.46]]:pt(-1,p==='idle'?.55:q.a),R=brow?[[.7,1.36,.2],[.33,1.98,.34]]:dead?[[.36,.96,.3],[.08,1.0,.48]]:pt(1,q.b);
  const b=G(sh(-1,q.l),sh(1,q.k),lathe([[0,.3],[.46,.26],[.49,.3],[.4,.42],[.35,.6],[.4,.8],[.4,.92],[.32,1.06],[.3,1.1],[0,1.12]],DR,[0,0,0],[0,0,0],[1,1,.9]),[...Array(17)].map((_,i)=>{const a=i/17*PI*2;return sph(.07,M('#e8274a',{r:.3,cc:.8}),[CO(a)*.47,.28,S(a)*.42]);}),
    // bare furry shoulders and chest
    sph(.32,F,[0,1.13,0],[1,.72,.86]),sph(.22,FL,[0,1.13,.14],[1,.85,.75]),[-2,-1,1,2].map(i=>tuft(i*.12,1.05,.26-Math.abs(i)*.04,PI-.3,-i*.15,Math.abs(i)<2?FL:F)),[...Array(13)].map((_,i)=>{const a=(i-6)*.26;return sph(.042,PEARL,[S(a)*.27,1.24-CO(a)*.05,CO(a)*.27]);}),
    // the long bare tail
    taper([[0,.6,-.3],[-.4,.36,-.42],[-.86,.34,-.3],[-1.12,.72,-.2],[-1.02,1.18,-.18],[-.72,1.3,-.18],[-.62,1.08,-.18],[-.8,.98,-.18]],t=>.115*(1-t*.62),TAIL,40),[...Array(13)].map((_,i)=>{const c=new THREE.CatmullRomCurve3([[0,.6,-.3],[-.4,.36,-.42],[-.86,.34,-.3],[-1.12,.72,-.2],[-1.02,1.18,-.18],[-.72,1.3,-.18],[-.62,1.08,-.18],[-.8,.98,-.18]].map(v=>new THREE.Vector3(...v))),t=.16+i*.06,o=tor(.115*(1-t*.62)+.002,.011,TR,c.getPointAt(t).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),c.getTangentAt(t));return o;}),
    arm(-1,...L),arm(1,...R),dead?[limb([0,1.0,.55],[.02,1.5,.62],.018,M('#3fae4c')),[...Array(6)].map((_,i)=>sph(.075,M('#fff',{r:.7}),[.02+CO(i*1.05)*.08,1.53+S(i*1.05)*.08,.63],[1,1,.5])),sph(.05,GOLD,[.02,1.53,.67])]:null,
    at(G(sph(.43,F,[0,.05,-.08],[1.05,.95,.95]),
      // white face running down into a long pointed snout
      sph(.37,FL,[0,-.02,.08],[1.08,.92,.9]),taper([[0,-.12,.2],[0,-.14,.42],[0,-.17,.64],[0,-.19,.8]],t=>.225*(1-t)**.75+.07,FL,30),sph(.1,M('#ff5f80',{r:.18,cc:1}),[0,-.165,.86],[1.15,.95,.85]),sph(.028,SHINE,[-.035,-.12,.935]),[-1,1].map(d=>sph(.02,D,[d*.045,-.185,.935])),
      // dark stripe up the forehead, big black ears
      sph(.13,F2,[0,.21,.265],[.62,1.35,.4],[-.62,0,0]),[-1,1].map(d=>[sph(.215,D,[d*.36,.4,-.06],[1,1.12,.32],[0,d*.25,d*-.2]),sph(.125,HAND,[d*.35,.36,.005],[1,1.1,.2],[0,d*.25,d*-.2])]),
      [-1,1].map(d=>sph(.155,F2,[d*.205,.055,.315],[1,1.12,.5],[0,d*.45,d*-.25])),dead?crossed(.21,.05,.43,1.0,.45):p==='win'?shut(.21,.04,.43,1.0,0,.45):soft(p,{x:.21,y:.05,z:.395,s:.92,c:'#b06bff',lash:1,turn:.45}),
      // cheek fluff, whiskers, a lipstick grin with little fangs
      [-1,1].map(d=>[[.4,-.12,.02,2.0],[.38,-.24,.05,2.4],[.3,-.33,.08,2.8]].map(([x,y,z,r],i)=>tuft(d*x,y,z,0,-d*r,i%2?F:FL,1.25))),[-1,1].map(d=>[0,1,2].map(i=>limb([d*.12,-.14-i*.03,.66],[d*(.42-i*.03),-.08-i*.09,.6],.008,D))),
      dead?[sph(.07,M('#ff5f80',{r:.4}),[.1,-.3,.66],[.7,1.7,.5],[0,0,.25])]:[taper([[-.15,-.25,.46],[-.09,-.295,.62],[0,-.3,.71],[.09,-.295,.62],[.15,-.25,.46]],()=>.03,LIP,20),up(p)?sph(.085,M('#7c1f28'),[0,-.31,.62],[1.2,.9,1]):null,[-1,1].map(d=>cone(.018,.06,WH,[d*.06,-.325,.68],[PI,0,0]))],
      [-.09,0,.09].map((x,i)=>tuft(x,.47-Math.abs(x),-.08,-.35,-x*4,i%2?F2:F,1.3)),
      part('hat',at(G([-1,0,1].map(i=>[cone(.055,.2-Math.abs(i)*.06,GOLD,[i*.1,.08-Math.abs(i)*.02,0]),sph(.036,M('#ff3d78',{r:.05,cc:1}),[i*.1,.2-Math.abs(i)*.07,0])]),tube([[-.18,-.02,-.03],[0,-.01,.02],[.18,-.02,-.03]],.026,GOLD)),0,.47,.12,-.2,0,0))),0,1.66,.04,q.f*.6+(brow?-.16:0),dead?0:brow?-.4:-.36,q.t+(brow?.14:0)));
  // out cold, flat on her back with a lily
  return dead?at(G(b),1.0,.98,0,0,0,PI/2,.8):at(G(b),.1,0,0,0,0,0,1.02);};

// 12. an avocado in a wrestling mask, with his pit for a belt
C.guac=p=>{const q=PO[p],SKN=M('#27521f',{r:.8}),SK2=M('#3f7a2c',{r:.75}),RIM=M('#8fc43a',{r:.5,cc:.25}),FLE=M('#e4ec86',{r:.42,cc:.35}),RD=M('#e0243a',{r:.35,cc:.5}),RD2=M('#a81028',{r:.55}),PIT=M('#8a4a1c',{r:.14,cc:1,env:1}),GD=M('#ffbf1f',{r:.25,m:.55,env:1.1}),WT=M('#fff',{r:.8});
  const prof=new THREE.SplineCurve([[0,.26],[.36,.3],[.64,.5],[.72,.82],[.62,1.16],[.46,1.46],[.37,1.72],[.31,1.94],[.17,2.1],[0,2.14]].map(v=>new THREE.Vector2(...v))).getPoints(80).map(v=>[Math.max(0,v.x),v.y]);
  // the cut face of an avocado: skin, a green rim, then the pale flesh
  const cutf=(k,dy,m,z,d)=>shape(s=>{prof.forEach(([r,y],i)=>s[i?'lineTo':'moveTo'](r*k,.98+(y-.98)*(k+dy)));prof.slice().reverse().forEach(([r,y])=>s.lineTo(-r*k,.98+(y-.98)*(k+dy)));},d,m,[0,0,z],[0,0,0],1,.03);
  const bumps=[];reseed(9);for(let i=0;i<90;i++){const j=6+Math.floor(rnd()*66),[r,y]=prof[j],a=PI*.42+rnd()*PI*1.16;bumps.push(sph(.03+rnd()*.022,SK2,[S(a)*r,y,CO(a)*r*.8]));}
  const A=(d,a)=>{const g=G(sph(.15,SK2,[0,0,0]),limb([0,0,0],[0,-.26,0],.115,SK2),sph(.14,SK2,[d*.03,-.17,.03],[1,1.15,1]),limb([0,-.28,0],[0,-.5,0],.1,SK2),cyl(.12,.12,.15,WT,[0,-.46,0]),sph(.155,SK2,[0,-.63,0],[1,.95,.95]),[-1,0,1].map(i=>sph(.056,SK2,[i*.075,-.725,.06])));g.position.set(d*.52,1.24,.02);g.rotation.z=d*a;g.rotation.x=sw(d)+(a>1?-.2:-.18);return g;};
  const L=(d,r)=>{const g=G(limb([0,0,0],[0,-.14,0],.13,SK2),cyl(.165,.15,.28,RD,[0,-.2,0]),tor(.165,.035,GD,[0,-.07,0],[PI/2,0,0]),sph(.165,RD,[0,-.33,.08],[.95,.6,1.5]),box(.29,.055,.48,WT,[0,-.41,.08],[0,0,0],.025),star(.07,GD,[0,-.19,.16],[0,0,0],.03));g.position.set(d*.27,.43,.02);g.rotation.x=r;g.rotation.z=d*(X.sp||0);return g;};
  const zf=.42;
  return at(G(L(-1,q.l),L(1,q.k),lathe(prof,SKN,[0,0,0],[0,0,0],[1,1,.8]),bumps,cutf(1.0,0,SKN,zf-.18,.3),cutf(.93,.015,RIM,zf+.0,.06),cutf(.83,.05,FLE,zf+.045,.05),
    // the pit, sitting in its hollow
    tor(.3,.05,M('#c6d25c',{r:.5}),[0,.8,zf+.09],[0,0,0]),part('pit',sph(.3,PIT,[0,.8,zf+.1],[1,1.04,.72])),part('pit',sph(.062,SHINE,[-.1,.92,zf+.285],[1,1.3,.5])),
    A(-1,q.a),A(1,q.b),
    // short cape tied at the back
    part('cape',shape(s=>{s.moveTo(-.3,.2);s.lineTo(.3,.2);s.quadraticCurveTo(.66,-.3,.95,-.9);s.quadraticCurveTo(.5,-.72,.32,-.95);s.quadraticCurveTo(0,-.75,-.32,-.95);s.quadraticCurveTo(-.5,-.72,-.95,-.9);s.quadraticCurveTo(-.66,-.3,-.3,.2);},.06,RD,[0,1.32,-.52],[.14,0,0],1,.02)),
    // just an eye mask, so the avocado still shows
    at(G(shape(s=>{s.moveTo(0,.075);s.quadraticCurveTo(.12,.16,.3,.13);s.quadraticCurveTo(.42,.15,.5,.27);s.quadraticCurveTo(.47,.02,.36,-.09);s.quadraticCurveTo(.18,-.2,.05,-.08);s.quadraticCurveTo(0,-.04,-.05,-.08);s.quadraticCurveTo(-.18,-.2,-.36,-.09);s.quadraticCurveTo(-.47,.02,-.5,.27);s.quadraticCurveTo(-.42,.15,-.3,.13);s.quadraticCurveTo(-.12,.16,0,.075);},.05,RD,[0,1.66,zf+.1],[0,0,0],1,.02),p==='win'?shut(.165,1.65,zf+.16,1.05,0,.05):p==='lose'?crossed(.165,1.67,zf+.16,1,.05):soft('idle',{x:.165,y:1.665,z:zf+.125,s:.98,c:'#3bbf5a',turn:.08}),star(.075,GD,[0,1.8,zf+.12],[0,0,0],.04),
      up(p)?mouth(p,{y:1.42,z:zf+.12,s:1.1}):p==='lose'?mouth(p,{y:1.47,z:zf+.12,s:.95}):mouth(p,{y:1.4,z:zf+.12,s:1.0}),cheeks(.27,1.47,zf+.09,.9,'#ff9a6a')),0,0,0,0,0,q.t*.3),
    part('stem',cyl(.04,.055,.12,M('#7a4a22',{r:.8}),[0,2.17,0]))),0,0,0,0,0,0,1.06);};

// 13. a sloth who has never once been awake for a race
const rocket=n=>{const R=M('#ff3b3b',{r:.18,cc:1}),W=M('#ffffff',{r:.25,cc:.8}),B=M('#2a62e8',{r:.2,cc:1}),Y=M('#ffd23f',{r:.2,cc:.8}),D=M('#23263a',{r:.5}),FI=M('#ffb020',{e:1.6,ec:'#ff7a10'}),FJ=M('#fff3b0',{e:1.8,ec:'#ffe060'});
  return G(cap(.25,1.05,W,[0,.5,0],[PI/2,0,0]),mesh(new THREE.SphereGeometry(.26,36,24,0,PI*2,0,PI/2),R,[0,.5,.5],[PI/2,0,0],[1,1.8,1]),[-.28,.18].map(z=>tor(.255,.035,B,[0,.5,z])),star(.13,Y,[.255,.52,-.05],[0,PI/2,0],.04),star(.13,Y,[-.255,.52,-.05],[0,PI/2,0],.04),[-1,1].map(d=>shape(s=>{s.moveTo(0,0);s.lineTo(.3,-.05);s.lineTo(.4,-.35);s.lineTo(0,-.42);s.closePath();},.05,R,[d*.2,.52,-.42],[PI/2,0,d>0?0:PI],1,.02)),shape(s=>{s.moveTo(0,0);s.lineTo(.12,.36);s.lineTo(-.18,.36);s.lineTo(-.34,0);s.closePath();},.05,R,[0,.7,-.45],[0,PI/2,0],1,.02),
    cyl(.17,.22,.16,D,[0,.5,-.86],[PI/2,0,0]),cone(.19,.55+.16*(n%2),FI,[0,.5,-1.2-.08*(n%2)],[-PI/2,0,0]),cone(.1,.34,FJ,[0,.5,-1.08],[-PI/2,0,0]),[.42,-.5].map(z=>[cyl(.17,.17,.12,D,[0,.17,z],[0,0,PI/2]),cyl(.09,.09,.135,Y,[0,.17,z],[0,0,PI/2])]),limb([0,.68,.55],[0,1.02,.5],.035,D),limb([-.3,1.02,.46],[.3,1.02,.46],.04,D),[-1,1].map(d=>sph(.06,R,[d*.31,1.02,.46])));};
C.sloth=p=>{const q=PO[p],F=M('#a5835f',{r:.95}),F2=M('#8a6a49',{r:.95}),CR=M('#fbeed3',{r:.95}),MK=M('#5a3a24',{r:.9}),BL=M('#2468e8',{r:.4,cc:.4}),YE=M('#ffd23f',{r:.35,cc:.4}),CL=M('#fff6e2',{r:.25,cc:.7}),NS=M('#2a1a14',{r:.15,cc:1}),zz=X.sleep;
  const CK=canvasTex(256,256,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#16161f':'#fff';g.fillRect(i*32,j*32,32,32);}}),CM=texM(CK,{r:.5});
  const shag=(x,y,z,rx,rz,m=F2,k=1)=>cone(.055*k,.22*k,m,[x,y,z],[rx,0,rz],[1,1,.55],8);
  // very long shaggy arms that end in three big hooks
  const A=(d,a)=>{const g=G(sph(.16,F,[0,0,0]),limb([0,0,0],[0,-.45,0],.125,F),limb([0,-.45,0],[0,-.86,0],.115,F),[...Array(9)].map((_,i)=>[-1,1].map(e=>shag(e*.1,-.14-i*.085,.02,PI,e*-.35,i%2?F:F2,.95))),sph(.135,F,[0,-.9,0],[1.05,.9,.95]),[-1,0,1].map(i=>taper([[i*.08,-.96,.05],[i*.095,-1.1,.11],[i*.09,-1.21,.09],[i*.08,-1.28,.0]],t=>.043*(1-t*.75),CL,14)));g.position.set(d*.37,1.24,0);g.rotation.z=d*a;g.rotation.x=sw(d)+(a>1?-.2:-.12);return g;};
  const L=(d,r)=>{const g=G(limb([0,.04,0],[0,-.22,0],.16,BL),tor(.16,.032,YE,[0,-.22,0],[PI/2,0,0]),limb([0,-.24,0],[0,-.32,0],.125,F),sph(.15,F,[0,-.4,.06],[1,.62,1.35]),[-1,0,1].map(i=>taper([[i*.085,-.41,.2],[i*.09,-.39,.33],[i*.085,-.47,.4]],t=>.038*(1-t*.7),CL,10)));g.position.set(d*.22,.5,0);g.rotation.x=r;return g;};
  const num=canvasTex(256,256,g=>{g.fillStyle='#fff';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.strokeStyle='#ff3b3b';g.lineWidth=14;g.stroke();g.fillStyle='#173f9c';g.font='900 170px Arial,sans-serif';g.textAlign='center';g.fillText('0',128,188);});const pl=new THREE.Mesh(new THREE.CircleGeometry(.19,40),texM(num,{r:.6}));pl.position.set(0,.93,.43);pl.rotation.x=-.02;
  const flag=at(G(limb([0,0,0],[0,.95,0],.025,M('#c98542')),mesh(new THREE.BoxGeometry(.62,.42,.02),CM,[.33,.73,0])),0,0,0,0,0,0);
  // the face: round and pale, dark streaks running out from the eyes, a big nose and a permanent smile
  const FT=canvasTex(2048,1024,(g,w,h)=>{g.fillStyle='#fbeed3';g.fillRect(0,0,w,h);const at2=(az,el)=>[w*(.25+az/(PI*2)),h*(.5-el/PI)];for(const d of[-1,1]){g.fillStyle='#5a3a24';const P=[[.2,.2,48],[.33,.18,66],[.47,.12,74],[.62,.02,66],[.78,-.1,52],[.93,-.22,36],[1.06,-.32,20]];for(let i=0;i<P.length-1;i++)for(let k=0;k<=12;k++){const u=k/12,L=P[i],R=P[i+1],[x,y]=at2(d*(L[0]+(R[0]-L[0])*u),L[1]+(R[1]-L[1])*u);g.beginPath();g.arc(x,y,L[2]+(R[2]-L[2])*u,0,7);g.fill();}}});
  const eye=zz||p==='lose'?[-1,1].map(d=>tor(.075,.022,CR,[d*.2,.03,.455],[0,d*.4,PI],1,PI)):p==='win'?[-1,1].map(d=>tor(.08,.024,CR,[d*.2,.0,.455],[0,d*.4,0],1,PI)):[-1,1].map(d=>[sph(.096,CR,[d*.2,.03,.405],[1,1.05,.5],[0,d*.4,0]),sph(.08,NS,[d*.198,.028,.44],[1,1.06,.45],[0,d*.4,0]),sph(.028,SHINE,[d*.198-.024,.055,.482])]);
  const ar=A(1,q.b);if(p==='win'){const f=G(flag);f.position.set(0,-.95,.04);f.rotation.z=PI+.55;f.scale.setScalar(.82);ar.add(f);}
  return G(L(-1,q.l),L(1,q.k),sph(.43,BL,[0,.86,0],[1,1.12,.92]),box(.12,.62,.1,WH,[-.24,.88,.345],[-.04,-.4,0],.04),box(.12,.62,.1,WH,[.24,.88,.345],[-.04,.4,0],.04),tor(.39,.05,YE,[0,.58,0],[PI/2,0,0],[1.02,.95,1.2]),part('num',pl),sph(.34,F,[0,1.22,0],[1,.6,.9]),[...Array(14)].map((_,i)=>{const a=(i-6.5)*.27;return shag(S(a)*.31,1.13,CO(a)*.31,PI-CO(a)*.35,S(a)*-.35,i%2?CR:F,1.05);}),A(-1,q.a),ar,
    at(G(sph(.5,F,[0,0,-.08],[1.06,.96,.88]),sph(.42,texM(FT,{r:.95}),[0,-.05,.12],[1.06,.9,.84]),
      eye,
      sph(.17,CR,[0,-.13,.42],[1.25,.85,.6]),sph(.115,NS,[0,-.075,.515],[1.35,.85,.7]),sph(.03,SHINE,[-.045,-.04,.59]),
      zz?sph(.06,M('#7c1f28'),[.03,-.25,.5],[1,1.15,.5]):up(p)?mouth(p,{y:-.235,z:.505,s:1.0}):p==='lose'?mouth(p,{y:-.22,z:.505,s:.95}):tube([[-.2,-.17,.44],[-.11,-.25,.49],[0,-.265,.505],[.11,-.25,.49],[.2,-.17,.44]],.017,MK),
      // a shaggy bowl cut and driving goggles pushed up on top
      [...Array(17)].map((_,i)=>{const a=(i-8)*.2;return shag(S(a)*.44,.3-Math.abs(S(a))*.12,CO(a)*.36-.02,PI-.5*CO(a),S(a)*-.5,i%2?F:F2,1.35);}),[...Array(12)].map((_,i)=>{const a=i/12*PI*2;return shag(S(a)*.28,.46,CO(a)*.24-.08,CO(a)*1.1+PI,-S(a)*1.1,i%2?F:F2,1.3);}),
      part('specs',at(G(tor(.13,.042,M('#23263a',{r:.4}),[-.15,0,0]),tor(.13,.042,M('#23263a',{r:.4}),[.15,0,0]),[-1,1].map(d=>sph(.12,M('#ffb52e',{r:.05,cc:1,env:1.5}),[d*.15,0,-.01],[1,1,.35])),[-1,1].map(d=>limb([d*.27,0,-.02],[d*.44,-.07,-.3],.035,M('#ff3b3b',{r:.5})))),0,.42,.28,-.75,0,0))),0,1.68,.03,q.f*.6+(zz?.3:p==='idle'?.04:0),0,q.t+(zz?.22:p==='idle'?.12:0)));};
export {rocket};

// 14. a magician with a rabbit living in his hair
C.afro=p=>{const q=PO[p],SK=M('#6b3f28',{r:.5,cc:.2}),SKH=M('#7d4c32',{r:.5}),PU=M('#5a21b5',{r:.75}),PD=M('#3a1180',{r:.6}),GD=GOLD,WT=M('#fff',{r:.55}),SV=[M('#d9dce6',{r:.95}),M('#c3c7d6',{r:.95}),M('#eceef4',{r:.95})],GV=M('#ffffff',{r:.5}),mad=p==='lose';
  const A=(d,a)=>{const g=G(sph(.15,PU,[0,0,0]),limb([0,0,0],[0,-.5,0],.118,PU,.135),cyl(.15,.155,.11,GD,[0,-.47,0]),cyl(.128,.128,.05,WT,[0,-.54,0]),sph(.12,GV,[0,-.65,0],[1,1.1,.85]),[-1,0,1].map(i=>limb([i*.05,-.7,.01],[i*.075,-.81,.03],.036,GV)),limb([d*-.08,-.63,.05],[d*-.13,-.7,.1],.036,GV));if(d>0)g.add(at(G(limb([0,-.3,0],[0,.34,0],.032,BLK),limb([0,.3,0],[0,.42,0],.034,WT),limb([0,-.32,0],[0,-.42,0],.034,WT),a>1||X.spark?[star(.13,M('#ffe27a',{e:1.2,ec:'#ffc020'}),[0,.56,0],[0,0,0],.04)]:null),0,-.72,.1,0,0,a>1?PI:-PI*.62));g.position.set(d*.38,1.3,0);g.rotation.z=d*a;g.rotation.x=sw(d)+(a>1?-.2:-.2);return g;};
  const L=(d,r)=>{const g=G(limb([0,0,0],[0,-.46,0],.135,PD,.15),box(.035,.5,.03,GD,[d*.135,-.24,.02],[0,0,0],.012),box(.24,.17,.46,M('#1c1a22',{r:.12,cc:1}),[0,-.57,.09],[0,0,0],.08),box(.25,.05,.47,GD,[0,-.65,.09],[0,0,0],.02));g.position.set(d*.17,.7,0);g.rotation.x=r;return g;};
  reseed(33);const fro=[];for(let i=0;i<120;i++){const y=1-(i+.5)/120*2,a=i*2.39996,r=Math.sqrt(1-y*y);const x=CO(a)*r,z=S(a)*r;if(z>.5&&y<.34&&Math.abs(x)<.62)continue;fro.push(sph(.17+rnd()*.05,SV[i%3],[x*.62,.2+y*.52,z*.52-.13]));}
  const bun=at(G(sph(.2,WT,[0,0,0],[1.05,.95,.9]),[-1,1].map(d=>[taper([[d*.08,.12,-.02],[d*.1,.3,-.03],[d*(mad?.26:.14),mad?.36:.46,-.02]],t=>.062*(S(t*2.6+.5)),WT,14,.55),taper([[d*.08,.15,.015],[d*.1,.3,.01],[d*(mad?.23:.13),mad?.34:.41,.012]],t=>.032*(S(t*2.6+.5)),PINK,12,.5)]),[-1,1].map(d=>[sph(.035,EYED,[d*.08,.02,.165],[1,1.2,.5]),sph(.012,SHINE,[d*.07,.035,.185]),limb([d*.03,.065,.185],[d*.13,.105,.15],.016,EYED)]),sph(.026,PINK,[0,-.035,.195]),limb([-.035,-.085,.18],[.035,-.085,.18],.01,EYED),[-1,1].map(d=>sph(.065,WT,[d*.16,-.12,.12]))),.1,.8,.12,.05,-.05,-.12,1.12);
  return at(G(L(-1,q.l),L(1,q.k),lathe([[0,.64],[.36,.62],[.37,.68],[.33,.88],[.36,1.12],[.36,1.3],[.22,1.42],[0,1.44]],PU,[0,0,0],[0,0,0],[1,1,.78]),
    // shirt front, lapels, bow tie, tails
    shape(s=>{s.moveTo(-.15,.3);s.lineTo(.15,.3);s.lineTo(0,-.2);s.closePath();},.08,WT,[0,1.1,.245],[-.05,0,0],1,.02),[-1,1].map(d=>shape(s=>{s.moveTo(d*.06,.32);s.lineTo(d*.23,.2);s.lineTo(d*.2,.08);s.lineTo(d*.25,.04);s.lineTo(d*.02,-.24);s.closePath();},.04,GD,[0,1.1,.285],[-.04,d*.15,0],1,.012)),[0,1].map(i=>sph(.03,GD,[0,.86-i*.1,.29])),
    [-1,1].map(d=>shape(s=>{s.moveTo(0,0);s.quadraticCurveTo(d*.08,.1,d*.17,.09);s.lineTo(d*.17,-.09);s.quadraticCurveTo(d*.08,-.1,0,0);},.05,M('#e0243a',{r:.35,cc:.5}),[0,1.42,.24],[0,0,0],1,.015)),sph(.045,M('#e0243a',{r:.35,cc:.5}),[0,1.42,.27]),[-1,1].map(d=>shape(s=>{s.moveTo(-.14,0);s.lineTo(.14,0);s.lineTo(d*.08,-.5);s.lineTo(d*.02,-.5);s.closePath();},.04,PU,[d*.17,.72,-.24],[.2,0,0],1,.02)),
    box(.13,.09,.02,M('#e0243a',{r:.6}),[-.21,1.2,.28],[0,-.25,.1],.02),A(-1,q.a),A(1,q.b),cyl(.09,.1,.14,SK,[0,1.46,0]),
    at(G(fro,part('bun',bun),sph(.38,SK,[0,0,0],[.98,1.05,.92]),[-1,1].map(d=>sph(.08,SK,[d*.37,-.03,.03],[.5,1,.8])),mad||p==='idle'||p==='hop'?soft(p,{x:.155,y:.03,z:.325,s:.92,c:'#a0622a',turn:.28}):shut(.155,.01,.355,.95,0),
      [-1,1].map(d=>limb([d*.075,.19-(mad?-.03:0),.345],[d*.24,.205-(mad?.05:0),.29],.03,SV[1])),sph(.068,SKH,[0,-.08,.365],[1.1,.85,.8]),
      // mustache and goatee
      [-1,1].map(d=>taper([[d*.01,-.155,.365],[d*.1,-.165,.355],[d*.18,-.15,.31],[d*.215,-.1,.285]],t=>.034*(1-t)+.007,SV[0],12)),up(p)?mouth(p,{y:-.235,z:.335,s:.75}):mouth(p,{y:-.215,z:.345,s:.62}),taper([[0,-.32,.29],[0,-.42,.31],[.0,-.52,.33]],t=>.075*(1-t)+.012,SV[2],12),tor(.052,.014,GD,[-.39,-.13,.05],[0,PI/2,0])),0,1.76,.02,q.f*.5,0,q.t)),0,0,0,0,0,0,.905);};

// 15. a flamingo in go go boots
C.flam=p=>{const q=PO[p],PK=M('#ff6f9c',{r:.7}),PD=M('#ff3f7f',{r:.7}),PL=M('#ffa8c2',{r:.75}),WB=M('#ffffff',{r:.08,cc:1,env:1}),LG=M('#ff8a6b',{r:.5}),BK=M('#fff0dc',{r:.3,cc:.8}),BT=M('#23202b',{r:.15,cc:1}),NE=[M('#c8ff2e',{r:1,e:.18}),M('#8dff3a',{r:1,e:.18}),M('#f2ff6a',{r:1,e:.18})],TQ=M('#25d3d0',{r:.2,cc:.8}),lose=p==='lose';
  const st=X.leg||{idle:[null,[[.16,.62,.36],[.04,.44,-.06]]],hop:[[[-.24,.66,.3],[-.3,.4,-.02]],[[.3,.64,.26],[.36,.3,.34]]],win:[null,[[.4,.96,.26],[.8,1.08,.3]]],lose:[[[-.22,.64,.2],[-.28,.25,-.02]],[[.22,.64,.2],[.28,.25,-.02]]]}[p];
  const L=(d,j)=>{const h=[d*.13,1.0,0],[k,f]=j||[[d*.14,.6,.05],[d*.16,.16,.02]];const dir=new THREE.Vector3(f[0]-k[0],f[1]-k[1],f[2]-k[2]).normalize(),bt=G(cyl(.115,.085,.4,WB,[0,.14,0]),tor(.113,.024,TQ,[0,.33,0],[PI/2,0,0]),box(.19,.16,.36,WB,[0,-.09,.08],[0,0,0],.07),box(.2,.07,.37,TQ,[0,-.17,.08],[0,0,0],.02),box(.13,.14,.1,WB,[0,-.13,-.07],[0,0,0],.02));bt.position.set(...f);bt.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),dir);return G(limb(h,k,.062,LG),sph(.075,LG,k),limb(k,f,.055,LG),bt);};
  const A=(d,a)=>{const g=G([[.16,.82,.3,PD],[.05,.86,.02,PK],[-.06,.76,-.24,PL]].map(([x,l,r,m],i)=>at(sph(1,m,[0,-l*.5,0],[.13,l*.56,.07]),d*x*.6,-.02,-.05+i*.03,0,0,d*r)),sph(.17,PK,[0,-.08,0],[.9,1.2,.8]));g.position.set(d*.34,1.36,0);g.rotation.z=d*Math.max(a,.36);g.rotation.x=sw(d)+(a>1?-.2:-.1);return g;};
  const nk=lose?[[0,1.45,.12],[.18,1.66,.2],[.14,1.86,.32],[.02,1.92,.42]]:[[0,1.42,.1],[.17,1.62,.2],[.1,1.84,.1],[-.03,2.02,.08]],hd=lose?[.02,1.86,.44]:[-.03,2.14,.1];
  return at(G(L(-1,st[0]),L(1,st[1]),sph(.4,PK,[0,1.22,0],[1.02,.92,1.08]),[...Array(26)].map((_,i)=>{const a=i/26*PI*2;return at(sph(1,[PL,PK,PD][i%3],[0,-.13,0],[.1,.22,.05]),S(a)*.33,1.1,CO(a)*.35,-CO(a)*.75,0,S(a)*.75);}),
    [-2,-1,0,1,2].map(i=>at(sph(1,[PD,PK,PL][Math.abs(i)],[0,.26,0],[.1,.34,.06]),i*.09,1.26,-.38,-.75,0,-i*.32)),
    [TQ,M('#ffd23f',{r:.3}),TQ].map((m,i)=>[...Array(18)].map((_,k)=>{const a=k/18*PI*2;return k%3===i?sph(.05,m,[S(a)*.415,1.12,CO(a)*.44]):null;})),A(-1,q.a),A(1,q.b),taper(nk,t=>.115-.025*t,PK,26),
    part('boa',boa([[-.5,.74,.36],[-.42,1.1,.4],[-.34,1.42,.22],[-.12,1.55,-.12],[.2,1.54,-.1],[.36,1.4,.22],[.4,1.08,.42],[.52,.66,.38]],.12,NE,36,11)),
    at(G(sph(.31,PK,[0,0,0],[1,.96,.95]),taper([[0,-.03,.24],[0,-.05,.42],[0,-.13,.56],[0,-.26,.6]],t=>.125*(1-t)**.6+.03,BK,22),taper([[0,-.11,.525],[0,-.19,.6],[0,-.3,.6]],t=>.082*(1-t)**.6+.022,BT,14),up(p)?at(taper([[0,-.1,.26],[0,-.2,.36],[0,-.27,.42]],t=>.075*(1-t)+.02,BK,12),0,-.02,0):null,
      [-1,1].map(d=>sph(.135,TQ,[d*.172,.125,.185],[1,.8,.45],[0,d*.45,0])),p==='win'?shut(.17,.04,.27,.95,0,.45):soft(p,{x:.168,y:.055,z:.255,s:.9,c:'#ff9a2e',lash:1,turn:.45}),cheeks(.225,-.1,.19,.8,'#ff4f7a'),
      // sixties hairband, daisy and hoops
      part('band',[mesh(new THREE.TorusGeometry(.32,.045,14,48,PI*1.05),TQ,[0,.02,-.02],[-.12,0,-.08],1),at(G([...Array(8)].map((_,i)=>sph(.07,WH,[CO(i*.785)*.105,S(i*.785)*.105,0],[1,1,.45])),sph(.065,M('#ffc21f',{r:.4}),[0,0,.03])),.26,.22,.08,0,.7,0)]),[-1,1].map(d=>tor(.09,.018,GOLD,[d*.31,-.2,.02],[0,.5*d,0])),
      part('crest',[0,1,2].map(i=>taper([[0,.27,-.02-i*.05],[.02+i*.05,.42,-.05-i*.03],[.1+i*.08,.46-i*.03,-.05]],t=>.045*(1-t)+.012,PD,10)))),...hd,q.f*.7+(lose?.35:.04),0,q.t-(lose?.25:0))),0,.08,0,0,0,0,.97);};
