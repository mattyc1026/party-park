// Story mode for one: nine boards in order, a boss at the end of each, and a Grand Star to put back together.
// Only fetched when someone opens it. What it shares with the game is handed over in x
import {boss,BOSS} from './boss.js';import {tidyQ} from './closet.js';
const PAY=[30,40,50,60,70,80,90,100,150],TURNS=6;
// who talks: me, ring (the Ringmaster), boss, or anyone in the cast. h: under the spell. p: idle 0, happy 1, upset 2
const L=(w,t,p=0,h=0)=>({w,t,p,h});
const PRO=[L('afro','Welcome to Party Park! Tonight we light up the Grand Star!',1),L('ring','What a lovely star. I think I\'ll take it.',1),L('afro','The Ringmaster! Somebody stop him!',2),L('ring','Too late! I broke it into nine pieces and gave them to nine very nasty friends of mine.',1),L('ring','And everybody here works for me now. Look into my eyes...',1),L('afro','Must... obey... the Ringmaster...',0,1),L('me','They\'re all under his spell. I have to get that star back!')];
export const CH=[
 {b:'midway',n:'Carnival Midway',k:'car',r:['derby','afro','cactus'],free:['derby','afro'],dare:['Finish with 30 tickets',s=>s.q.orn>=30],
  pre:[L('ring','My new helpers will beat you to every star on the Midway.',1),L('derby','Must... win... for the Ringmaster.',0,1),L('me','Hang on, Betty. I\'ll snap you out of it.')],
  face:[L('boss','Vroom vroom! You like my ride? I stole it!',1),L('me','Rascal! Hand over the star piece!'),L('boss','You\'ll have to catch me first!',1)],
  post:[L('boss','My beautiful bumper car...',2),L('derby','Ugh, my head. What happened?'),L('afro','You broke the spell! Count me in. Let\'s go get that star.',1),L('ring','One little piece. You\'ll never make it out of the Toy Box.')]},
 {b:'toys',n:'Toy Box',k:'jack',r:['djbot','cat','diva'],free:['djbot'],dare:['Never get caught by the kid',s=>!s.n.caught],
  pre:[L('djbot','Beep. Stop. The. Hero.',0,1),L('ring','Careful. The toys play rough in here.',1),L('me','They\'re toys. How bad can it be?')],
  face:[L('boss','Ha ha ha! Guess which box I\'m in!',1),L('me','Do I get to hit something?'),L('boss','Only if you\'re quick!',1)],
  post:[L('boss','Okay, okay! That stopped being funny.',2),L('djbot','System restored. Thank you, friend.',1),L('djbot','Next stop: something smells delicious.')]},
 {b:'kitchen',n:'Giant\'s Kitchen',k:'giant',r:['diva','guac','cactus'],free:['diva','guac'],dare:['Never get grabbed by the giant',s=>!s.n.giant],
  pre:[L('diva','Must... serve... the giant.',0,1),L('guac','Please don\'t let him put me on toast.',2,1),L('me','Nobody\'s getting eaten today.')],
  face:[L('boss','Fee fi fo fum! Gus is hungry, and you look yum!',1),L('me','How about something spicy?'),L('boss','Gus eats anything!',1)],
  post:[L('boss','Hot! Hot! Hot! Take the star piece! Gus needs milk!',2),L('diva','You saved my sprinkles, honey.',1),L('guac','El Guaco Loco owes you one, amigo!',1)]},
 {b:'cove',n:'Pirate Cove',k:'kraken',r:['parrot','mermaid','frog'],free:['parrot','mermaid'],dare:['Finish with 2 stars',s=>s.q.st>=2],
  pre:[L('parrot','Squawk! Walk the plank!',0,1),L('mermaid','The sea belongs... to the Ringmaster.',0,1),L('me','Not for long.')],
  face:[L('ring','Kraken, my dear, sink them.',1),L('boss','Grrrblblblb!',1),L('me','That is a very big squid. Man the cannon!')],
  post:[L('boss','Blub...',2),L('mermaid','The water\'s calm again. Thank you!',1),L('parrot','Arr! Me ship be yours, captain.',1)]},
 {b:'dino',n:'Dino Valley',k:'rex',r:['drake','cactus','sloth'],free:['drake','cactus'],dare:['Never get bitten by the T. rex',s=>!s.n.bite],
  pre:[L('cactus','This valley ain\'t big enough for the both of us.',0,1),L('drake','Rawr. Obey. Rawr.',0,1),L('me','Did the ground just shake?')],
  face:[L('boss','Rooooaaaar!',1),L('me','Run now. Talk later.',2)],
  post:[L('boss','Grrr?',2),L('drake','He\'s not so bad. He was just hungry.',1),L('cactus','Much obliged, partner. Let\'s ride.',1)]},
 {b:'manor',n:'Haunted Mansion',k:'ghost',r:['possum','frog','disco'],free:['possum','frog'],dare:['Win 2 minigames',s=>s.q.mg>=2],
  pre:[L('possum','I can\'t go on... the spell... it\'s too much...',2,1),L('frog','Abracadabra. Obey. Ribbit.',0,1),L('me','Why is it always a haunted mansion?')],
  face:[L('boss','Whooo dares enter my castle?',1),L('me','Me. And I brought a light.'),L('boss','A light?! I hate lights!',1)],
  post:[L('boss','So bright! Take the piece and close the curtains.',2),L('possum','I lived! I actually lived! Somebody write this down.',1),L('frog','My magic is back. Let\'s put it to good use.',1)]},
 {b:'temple',n:'Lost Temple',k:'golem',r:['sloth','flam','disco'],free:['sloth'],dare:['Pick up the golden idol',s=>s.n.idol],
  pre:[L('sloth','Must... stop... you... eventually...',0,1),L('ring','That temple has kept its secrets for a thousand years.',1),L('me','Then it\'s about time somebody dropped by.')],
  face:[L('boss','None shall pass.'),L('me','What if I ask nicely?',1),L('boss','Remember the gems, or be squished.',1)],
  post:[L('boss','You... may... pass.',2),L('sloth','Wow. That was fast. Everything\'s fast to me.',1),L('ring','Enough! Nobody has ever beaten my pinball champion.')]},
 {b:'pinball',n:'Pinball Palace',k:'chrome',r:['disco','flam','cat'],free:['disco','flam'],dare:['Win 3 minigames',s=>s.q.mg>=3],
  pre:[L('disco','Get down... for the Ringmaster.',0,1),L('flam','Shake a leg... for the boss.',0,1),L('me','One more after this. Keep it together.')],
  face:[L('boss','Ding ding ding! I\'m unbeatable, baby!',1),L('me','Every machine has a high score.'),L('boss','Not this one!',1)],
  post:[L('boss','Tilt... tilt...',2),L('disco','Groovy! I can feel the beat again!',1),L('flam','Honey, let\'s go get our star.',1)]},
 {b:'space',n:'Space Tower',k:'boss',r:['cat','derby','djbot'],free:['cat'],dare:['Win the board with 3 stars',s=>s.first&&s.q.st>=3],
  pre:[L('ring','So you made it. Look who\'s back on my side.',1),L('cat','Houston... we have... a problem.',0,1),L('derby','Not again...',2,1),L('ring','One last show, and the star is mine forever!',1)],
  face:[L('ring','Ladies and gentlemen! The greatest show in the galaxy!',1),L('me','This show is canceled.'),L('ring','Then let the finale begin!',1)],
  post:[L('ring','Impossible! My beautiful show!',2),L('cat','We did it! The Grand Star is whole again!',1),L('afro','Light it up!',1),L('me','Now let\'s party.',1)]}];
// what the rivals say as the board goes by
const TALK={star:['That star is mine!','For the Ringmaster!','Too slow!'],bad:['Ow!','Hey!','No fair!'],good:['Ha ha!','Look at that!'],near:['Give up yet?','You can\'t win.','Right behind you!']};
export function quest(x){
  const{H,btn,ico,esc,sfx,domChar,avatar,CNAME}=x,wait=ms=>new Promise(r=>setTimeout(r,ms));let Q=tidyQ(x.load()),sheet=null,dead=false,busy=false,lv0=x.level();
  const el=H('','scr');el.id='qst';const beat=i=>(Q.c[i]?.m||0)&1,next=()=>{for(let i=0;i<9;i++)if(!beat(i))return i;return 9;},medals=i=>[1,2,4].map(b=>(Q.c[i]?.m||0)&b);
  const sub=c=>c===x.who()?x.shelf().find(k=>k!==x.who()&&!CH.some(q=>q.r.includes(k)&&q.r.includes(c)))||'afro':c;
  // ---- the map
  const top=H('','atop'),bk=btn('<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>','b ab',()=>{if(sheet)shut();else if(!busy)x.exit();}),mb=document.createElement('button');bk.setAttribute('aria-label','Back');mb.className='q who';mb.onclick=()=>{if(!busy)pick();};const pc=H('','aw qpc');top.append(bk,mb,pc);
  const sc=H('','asc qsc'),mp=H('','qmp');sc.append(mp);el.append(H('','qsky'),sc,top);const N=[],me=H('','qme');
  const grand=H('','qgr');mp.append(grand);for(let i=8;i>=0;i--){const c=CH[i],d=H('','qn '+(i%2?'r':'l'));const im=document.createElement('img');im.alt='';im.decoding='async';im.src='p/is_'+c.b+'.webp';const cr=H('','qcr');d.append(im,cr,H(`<b>${i+1}</b><span>${esc(c.n)}</span>`,'qnm'),H('','qmd'),H('','lock'));d.setAttribute('role','button');d.setAttribute('aria-label',c.n);d.onclick=()=>{if(busy)return;x.unlock();if(i>next()){d.classList.remove('nope');d.offsetWidth;d.classList.add('nope');sfx('bad');return;}sfx('tap');ask(i);};mp.append(d);N[i]=d;}
  const path=document.createElementNS('http://www.w3.org/2000/svg','svg');path.setAttribute('class','qpa');mp.prepend(path);
  const wires=()=>{const w=mp.offsetWidth,h=mp.offsetHeight;path.setAttribute('viewBox',`0 0 ${w} ${h}`);const P=[...N.map(d=>[d.offsetLeft+d.offsetWidth/2,d.offsetTop+d.offsetHeight*.45]),[grand.offsetLeft+grand.offsetWidth/2,grand.offsetTop+grand.offsetHeight*.6]];let s='';const n=next();for(let i=0;i<9;i++){const[a,b]=P[i],[c,d]=P[i+1],m=(b+d)/2;s+=`<path d="M${a} ${b}C${a} ${m} ${c} ${m} ${c} ${d}" class="${i<n?'on':''}"/>`;}path.innerHTML=s;};
  // the star, in nine pieces
  const star=(d,z,n=[...Array(9)].filter((_,i)=>beat(i)).length,fresh)=>{d.innerHTML='';d.style.setProperty('--z',z+'px');d.append(H('','gs dim'));for(let i=0;i<9;i++)if(beat(i)){const p=H('','gs');p.style.setProperty('--a',i*40+'deg');if(i===fresh)p.classList.add('new');d.append(p);}d.classList.toggle('full',n===9);};
  function draw(){const n=next();N.forEach((d,i)=>{d.classList.toggle('shut',i>n);d.classList.toggle('now',i===n);const m=d.querySelector('.qmd');m.innerHTML='';if(i<n)for(const b of medals(i)){const s=ico('star',26);if(!b)s.classList.add('no');m.append(s);}const c=d.querySelector('.qcr');c.innerHTML='';if(i<n)for(const f of CH[i].free.map(sub)){const s=domChar(f,'idle',74);c.append(s);}});const at=N[Math.min(n,8)];me.innerHTML='';me.append(domChar(x.who(),n>8?'win':'idle',104));at.append(me);
    mb.innerHTML='';mb.append(avatar(x.who(),38),H(esc(CNAME[x.who()]),'n'),H('<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>','v'));pc.innerHTML='';pc.append(H(`<span>${n} / 9</span>`),(()=>{const s=H('','qgs');star(s,30);return s;})());star(grand,Math.min(230,innerWidth*.5));wires();}
  const see=(i,smooth)=>{const d=N[Math.min(i,8)];sc.scrollTo({top:d.offsetTop+d.offsetHeight/2-sc.clientHeight/2-20,behavior:smooth?'smooth':'auto'});};
  const shut=()=>{sheet?.remove();sheet=null;},modal=(s,b)=>{shut();const o=H('','amo');document.documentElement.dataset.bd=b;o.append(s);o.onclick=e=>{if(e.target===o)shut();};el.append(o);sheet=o;};
  function pick(){sfx('tap');const s=H('','sheet sign am apk'),show=()=>{const c=x.who();s.innerHTML='';s.append(H(`<h2>${esc(CNAME[c])}</h2>`));const g=H('','afc'),z=Math.min(84,innerHeight*.12,(Math.min(innerWidth,470)-78)/5-10);for(const k of x.shelf()){const b=document.createElement('button');b.className='q'+(k===c?' on':'');b.setAttribute('aria-label',CNAME[k]);b.append(domChar(k,k===c?'win':'idle',z));b.onclick=()=>{sfx('good');x.setWho(k);draw();show();};g.append(b);}s.append(g);const f=x.fits(c,x.closet().w[c]||0,n=>{x.putOn(c,n);x.wear();draw();show();},Math.min(84,innerHeight*.13));if(f)s.append(f);s.append(btn('Done','g',shut));};show();modal(s,CH[Math.min(next(),8)].b);}
  // one chapter: who is waiting there, what there is to earn, how hard
  function ask(i){const c=CH[i],s=H('','sheet sign am qas'),kept=x.kept(),go=kept?.i===i?kept:null;let it=null,lv=go?go.lv:Q.c[i]?Math.min(3,Math.max(1,Q.c[i].l+1)):lv0;
    const hd=H('','qhd'),fc=H('','bsf');fc.style.backgroundImage=`url(p/bs_${c.k}.webp)`;hd.append(fc,H(`<b>${i+1}</b><h2>${esc(c.n)}</h2><p>${esc(BOSS[c.k])}</p>`));s.append(hd);const g=H('','qgo');[['Beat '+BOSS[c.k],1],['Win the board',2],[c.dare[0],4]].forEach(([t,b])=>{const d=H('');const z=ico('star',26);if(!((Q.c[i]?.m||0)&b))z.classList.add('no');d.append(z,H(esc(t)));g.append(d);});s.append(g);
    const sg=H('','seg');['Easy','Medium','Hard'].forEach((n,k)=>{const b=btn(n,lv===k+1?'on':'',()=>{lv=k+1;lv0=lv;x.level(lv);sg.querySelectorAll('button').forEach((e,j)=>e.classList.toggle('on',j===k));});sg.append(b);});if(!go){s.append(sg);let old=null;const show=()=>{const b=x.bag(it,k=>{it=k;show();});if(!b)return;if(old)old.replaceWith(b);else s.append(b);old=b;};show();}
    const w=H('','row');w.append(btn('Back','b',shut));if(go)w.append(btn('Start Over','',()=>{x.drop();ask(i);}),btn('Continue','g',()=>{shut();play(i,go.lv,go);}));else w.append(btn('Play','g',()=>{shut();play(i,lv,null,it);}));s.append(w);modal(s,c.b);}
  // ---- scenes
  const face=(l,c)=>{const p=['idle','win','lose'][l.p];if(l.w==='boss'){const d=H('','bsf');d.style.backgroundImage=`url(p/bs_${c.k}.webp)`;d.style.backgroundPosition=l.p*50+'% 0';return[d,BOSS[c.k]];}if(l.w==='ring')return[domChar('ringmaster',p,300),'The Ringmaster'];const k=l.w==='me'?x.who():sub(l.w);const d=domChar(k,p,250);if(l.h){const o=H('','hyp');o.append(d);return[o,CNAME[k]];}return[d,l.w==='me'?x.name():CNAME[k]];};
  // lines one at a time, over whatever is behind. Tap to hurry one along, or skip the lot
  function scene(lines,c,{bg,cam,song}={}){return new Promise(done=>{const o=H('','qsn'),L0=H('','ql'),R0=H('','qr'),bx=H('','qb sign'),nm=H('','qw'),tx=H('','qt');if(bg){o.classList.add('bg');o.style.setProperty('--im',`url(m2_${c.b}.webp)`);const im=H('','qim');im.style.backgroundImage=`url(p/m2_${c.b}.webp)`;o.append(im);}bx.append(nm,tx,H('','qa'));const sk=btn('Skip','q qsk',()=>end());o.append(L0,R0,bx,sk);document.documentElement.dataset.bd=c.b;x.stage().append(o);let i=-1,tm=0,full='',over=false;
    const end=()=>{if(over)return;over=true;clearInterval(tm);o.classList.add('out');setTimeout(()=>o.remove(),350);done();};const say=()=>{i++;if(i>=lines.length)return end();const l=lines[i],[f,n]=face(l,c),left=l.w==='me',side=left?L0:R0;L0.classList.toggle('dm',!left);R0.classList.toggle('dm',left);side.innerHTML='';side.append(f);side.classList.remove('in');side.offsetWidth;side.classList.add('in');side.classList.toggle('big',l.w==='boss');nm.textContent=n;bx.classList.toggle('lf',left);
      // someone standing in for the character being played has lines of their own
      full=l.w===x.who()&&c.r.includes(l.w)&&lines!==PRO?l.h?'Must... obey... the Ringmaster...':['Phew! I\'m me again. Thank you!','Lead the way. I\'m coming with you!'][i%2]:l.t;tx.textContent='';let k=0;clearInterval(tm);tm=setInterval(()=>{k++;tx.textContent=full.slice(0,k);if(k%4===1)sfx('tick');if(k>=full.length)clearInterval(tm);},24);sfx(l.w==='boss'||l.w==='ring'?l.p===2?'lose':'bad':'card');cam?.(i);};
    o.onclick=e=>{if(e.target===sk)return;if(tx.textContent.length<full.length){clearInterval(tm);tx.textContent=full;}else{sfx('tap');say();}};say();});}
  // ---- a whole chapter
  async function play(i,lv,kept,it){if(busy)return;busy=true;const c=CH[i];el.hidden=true;x.music(false);
    if(!Q.s&&!kept){await scene(PRO,CH[0],{bg:1});Q.s=1;x.save(Q);}
    const seen={n:{}},my=x.meId,riv=c.r.map(sub);let ls=0;
    const S=await x.board({i,lv,it,b:c.b,turns:TURNS,riv,kept,seen,
      intro:async V=>{const cams=V?.sights||[];await scene(c.pre,c,{cam:k=>{const p=cams.length?cams[(k*3+1)%cams.length]:null;if(p)V.look(p[0],p[1],V.near*.8);}});},
      on(e,V){const m=e.p===my,n=seen.n;if(e.t==='caught'&&m)n.caught=1;if(e.t==='big'&&e.k==='giant'&&e.o===my)n.giant=1;if(e.t==='rex'&&e.hit?.some(h=>h[0]===my))n.bite=1;if(e.t==='idol'&&m)n.idol=1;
        const bad=['trapHit','thief','rex','hole','jack','caught','boulder','miss'].includes(e.t),k=e.t==='buy'&&!m?'star':bad&&e.p!==my?'bad':e.t==='gift'&&!m?'good':e.t==='turn'&&!m&&Math.random()<.3?'near':null;if(!k||!e.p||Date.now()-ls<5000||V.fast||(V.sp||1)<1)return;ls=Date.now();const p=V.P[e.p];if(!p)return;setTimeout(()=>{const d=H(esc(TALK[k][Math.random()*TALK[k].length|0]),'spk');p.d.append(d);setTimeout(()=>d.remove(),2300);},k==='near'?500:900);}});
    if(dead)return;if(!S){busy=false;back(i);return;}
    const q=S.pl[my],first=S.rank[0]===my,dare=c.dare[1]({q,first,n:seen.n,S});x.boardDone();
    // stars from the board are extra hearts in the fight
    const hearts=3+Math.min(q.st,5);await tally(c,S,q,hearts,first,dare);await scene(c.face,c,{bg:1});let won=false;
    for(;;){const r=await x.fight(d=>boss(d,c.k,{lv,hearts}),{b:c.b,k:c.k,hearts,name:BOSS[c.k]});if(dead)return;if(r){won=true;break;}const g=r===null?'quit':await lost(c);if(g!=='again')break;}
    if(!won){x.drop();x.left();busy=false;back(i);return;}
    const o=Q.c[i]||{l:0,m:0},m=1|(first?2:0)|(dare?4:0),nu=[1,2,4].filter(b=>m&b&&!(o.m&b)).length,pay=lv>o.l?PAY[i]*(lv-o.l)+(nu-(o.l?0:1))*15:nu*15||lv*8,newP=!(o.m&1);Q.c[i]={l:Math.max(o.l,lv),m:o.m|m};x.save(Q);x.tokens(pay);x.drop();
    await scene(c.post,c,{bg:1});await prize(c,i,m,pay,newP);x.left();if(newP&&i===8)await finale();busy=false;back(newP?i+1:i,newP);}
  const over=(cls)=>{const o=H('','ov solid qov '+cls);x.over().append(o);return o;},bye=o=>{o.classList.add('out');setTimeout(()=>o.remove(),420);};
  const tap=(o,b)=>new Promise(r=>{b.onclick=()=>{x.unlock();sfx('tap');bye(o);r();};});
  // the stars won on the board turn into hearts
  async function tally(c,S,q,hearts,first,dare){const o=over('');o.append(H(esc(c.n),'tag'),H(`<h1 class="gold popin">${first?'You won the board!':esc(S.pl[S.rank[0]].n)+' won the board'}</h1>`));const w=H('','qhs');for(let i=0;i<hearts;i++){const h=H('<svg viewBox="0 0 48 46"><path d="M24 44C-6 22 6 2 16 3c5 0 8 5 8 7 0-2 3-7 8-7 10-1 22 19-8 41z" fill="#ff3b5e" stroke="#3a0a24" stroke-width="3"/></svg>','');if(i>=3){h.className='st';h.append(ico('star',46));}h.style.animationDelay=.3+i*.22+'s';w.append(h);}o.append(w);const g=H('','qgo');for(const[t,b]of[['Win the board',first],[c.dare[0],dare]]){const d=H(''),z=ico('star',30);if(!b)z.classList.add('no');d.append(z,H(esc(t)));g.append(d);}o.append(g);sfx(first?'win':'go');for(let i=3;i<hearts;i++)setTimeout(()=>sfx('star'),700+i*220);const b=btn('Fight '+BOSS[c.k],'g',()=>{});o.append(b);await tap(o,b);}
  function lost(c){return new Promise(r=>{const o=over('');const f=H('','bsf');f.style.backgroundImage=`url(p/bs_${c.k}.webp)`;f.style.backgroundPosition='50% 0';o.append(f,H(`<h1 class="popin">${esc(BOSS[c.k])} wins!</h1>`));sfx('lose');const w=H('','row');w.append(btn('Back to Map','b',()=>{bye(o);r('map');}),btn('Try Again','g',()=>{bye(o);r('again');}));o.append(w);});}
  async function prize(c,i,m,pay,fresh){const o=over('');o.append(H(fresh?'Star piece '+(i+1)+' of 9':esc(c.n),'tag'));const s=H('','qgr');star(s,Math.min(300,innerWidth*.7,innerHeight*.42),undefined,fresh?i:-1);o.append(s);const g=H('','qmd big');[1,2,4].forEach((b,k)=>{const z=ico('star',46);if(!(m&b))z.classList.add('no');else z.style.animationDelay=.6+k*.25+'s';g.append(z);});o.append(g,(()=>{const d=H('<span>+'+pay+'</span>','tk0 qtk');const t=document.createElement('i');t.className='tok';t.style.width=t.style.height='40px';d.append(t);return d;})());x.view().conf(o,60);sfx('win');setTimeout(()=>sfx('star'),600);const b=btn('Continue','g',()=>{});o.append(b);await tap(o,b);}
  // everyone back together under the star
  async function finale(){const o=over('qfin');const s=H('','qgr');star(s,Math.min(340,innerWidth*.62,innerHeight*.4));o.append(s,H('<h1 class="gold popin">The Grand Star shines again!</h1>'));const g=H('','qcw');for(const k of x.shelf()){const d=domChar(k,'win',Math.min(112,innerWidth*.2));d.style.animationDelay=Math.random()*-1+'s';g.append(d);}o.append(g);x.view().conf(o,120);x.song('midway');for(let i=0;i<6;i++)setTimeout(()=>sfx(i%2?'boom':'star'),i*450);const b=btn('Continue','g',()=>{});o.append(b);await tap(o,b);x.music(false);}
  async function back(i,fresh){el.hidden=false;x.music(true);draw();see(Math.min(i,8));if(fresh&&i<9){const d=N[i];d.classList.add('open');sfx('gift');await wait(900);d.classList.remove('open');}}
  const rs=()=>draw();addEventListener('resize',rs);x.stage().append(el);draw();see(next());setTimeout(()=>!dead&&draw(),400);x.music(true);
  return{el,get Q(){return Q;},set(q){Q=tidyQ(q);x.save(Q);draw();see(next());},reload(){if(busy)return;Q=tidyQ(x.load());draw();see(next());},stop(){dead=true;removeEventListener('resize',rs);shut();el.remove();document.querySelectorAll('.qsn,.qov').forEach(d=>d.remove());},play,ask,scene,CH,busy:()=>busy};}
