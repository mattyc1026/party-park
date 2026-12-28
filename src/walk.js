// Party Park: how each character travels. f picks the frame, z is the height off the ground, r a tilt, e the pace within one space
const S=Math.sin,PI=Math.PI,lin=k=>k,cyc=(k,i,n)=>Math.floor((i+k)*n)%6,ab=x=>Math.abs(S(x));
export const WALK={
  frog:{ms:300,gap:33,f:k=>k<.1?0:k<.24?1:k<.52?2:k<.74?3:k<.92?4:5,z:k=>k<.1||k>.92?0:120*S((k-.1)/.82*PI),e:k=>k<.1?0:k>.92?1:(k-.1)/.82,fx:'puff',sfx:'hop'},
  cat:{f:(k,i)=>cyc(k,i,3),z:(k,i)=>44+9*S((i+k)*3),r:(k,i)=>.05*S((i+k)*3),fly:1,fx:'jet',sfx:'jet'},
  cactus:{f:(k,i)=>cyc(k,i,5),z:(k,i)=>5*ab((i+k)*PI*1.7),r:(k,i)=>.05*S((i+k)*PI*1.7),fx:'puff',sfx:'clop'},
  drake:{f:(k,i)=>cyc(k,i,9),z:(k,i)=>66+12*S((i+k)*9),fly:1,fx:'ember',sfx:'flap'},
  djbot:{f:(k,i)=>cyc(k,i,3),z:()=>0,r:(k,i)=>.03*S((i+k)*3),fx:'note',sfx:'glide'},
  parrot:{f:(k,i)=>cyc(k,i,6),z:k=>k>.45?24*S((k-.45)/.55*PI):0,r:k=>k<.45?.09:-.05,e:k=>k<.45?k*.6:.27+(k-.45)/.55*.73,fx:'puff',sfx:'peg'},
  mermaid:{f:(k,i)=>cyc(k,i,6),z:(k,i)=>30+15*S((i+k)*4),r:(k,i)=>-.1*S((i+k)*4+1),fly:1,fx:'bub',sfx:'swim'},
  diva:{f:(k,i)=>cyc(k,i,6),z:(k,i)=>4*ab((i+k)*PI*2),r:(k,i)=>.06*S((i+k)*PI*2),fx:'spr',sfx:'heel'},
  disco:{f:(k,i)=>cyc(k,i,6),z:(k,i)=>15*ab((i+k)*PI*2),r:(k,i)=>.08*S((i+k)*PI*2),fx:'glit',sfx:'groove'},
  possum:{f:(k,i)=>cyc(k,i,4.5),z:(k,i)=>3*ab((i+k)*PI*1.5),r:(k,i)=>.11*S((i+k)*PI*1.5),e:k=>k-.07*S(k*PI*2),fx:'heart',sfx:'sigh'},
  guac:{f:(k,i)=>cyc(k,i,6),z:(k,i)=>-13+8*ab((i+k)*PI*2),fx:'puff',sfx:'tumble'},
  sloth:{f:(k,i)=>cyc(k,i,6),z:(k,i)=>2*ab((i+k)*9),r:(k,i)=>-.03+.02*S((i+k)*7),fx:'zzz',sfx:'putt'},
  // gone in one puff of smoke, back in another
  afro:{f:k=>k<.45?6:k<.72?6:7,z:k=>k<.4?26*k:k>.6?22*(1-k):0,e:k=>k<.5?0:1,o:k=>k<.28?1:k<.44?(.44-k)/.16:k<.56?0:k<.72?(k-.56)/.16:1,fx:'smoke',sfx:'poof'},
  flam:{f:(k,i)=>cyc(k,i,5),z:(k,i)=>9*ab((i+k)*PI*1.7),r:(k,i)=>.05*S((i+k)*PI*1.7),fx:'feather',sfx:'kick'},
  derby:{f:(k,i)=>cyc(k,i,3.6),z:()=>0,r:()=>.07,fx:'spk',sfx:'skate'},
};
for(const k in WALK){const w=WALK[k];w.e??=lin;w.ms??=333;w.gap??=0;w.r??=()=>0;}
