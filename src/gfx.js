import {ITEMS,BIG,CHARS,POSES,FUN,SPEC} from './names.js';import {TH,rowOf as row,art} from './theme.js';
export const CW=240,CH=250,IS=160,BW=360,BH=260;
export const COLOR={reindeer:'#d98a4b',snowman:'#55b4ff',santa:'#ff4353',mrsclaus:'#ff9ecb',candycane:'#ff7f5e',elf:'#2fcf6d',gingerman:'#ffae34',gingerwoman:'#ff66c8',nutcracker:'#4a72ff',princess:'#a98bff',krampus:'#8b2f4a',frog:'#8a4be8',cat:'#ff9a3d',cactus:'#2fa65a',drake:'#ff5a3d',djbot:'#7f95c9',parrot:'#ff3148',mermaid:'#22c3bd',diva:'#ff5fc0',disco:'#9fb4ff',derby:'#7d2fd0',possum:'#d1255c',guac:'#a5cf2e',sloth:'#2f7bff',afro:'#e8b21a',flam:'#ff8b7a',ringmaster:'#c4122c'};
export const CNAME={reindeer:'Reindeer',snowman:'Snowman',santa:'Santa',mrsclaus:'Mrs. Claus',candycane:'Candy Cane',elf:'Elf',gingerman:'Gingerbread Man',gingerwoman:'Gingerbread Woman',nutcracker:'Nutcracker',princess:'Ice Princess',frog:'Ribbert Croakus',cat:'Major Whiskers',cactus:'Prickly Pete',drake:'Sizzle Puff',djbot:'DJ Megabyte',parrot:'Peg Leg Polly',mermaid:'Coral Reefa',diva:'Donut Diva',disco:'Freddy Boogie',derby:'Bruisin’ Betty',possum:'Swoona Lisa',guac:'El Guaco Loco',sloth:'Slow Mo Joe',afro:'Afro Cadabra',flam:'Flamin’ Go Go'};
export const TEAM=['#ff4757','#2e8bff','#ffb300','#a05cff'];
export const IM={};
const col=(id,p)=>TH.park||CHARS.includes(id)?Math.max(0,POSES.indexOf(p)):(p==='idle'?0:1);
export const ROWS=()=>CHARS.length+3,SLOTS=()=>TH.park?ITEMS.length:48;
// Keeps asking for a picture until it arrives: a failed or stuck download would otherwise leave holes for the whole game.
// The promise is done after the first answer, good or bad; late.f hears about every picture that lands.
export const late={f:null};
export function load(k,src){if(IM[k]?.src0===src)return IM[k].p;const im=new Image();im.decoding='sync';im.src0=src;IM[k]=im;
  im.p=new Promise(done=>{let n=0,tm=0;const go=im.again=()=>{clearTimeout(tm);if(IM[k]!==im)return done();n++;tm=setTimeout(go,Math.min(90000,9000*2**(n-1)));im.src=n>1?src+(src.includes('?')?'&':'?')+'r='+n:src;};
    im.onload=()=>{clearTimeout(tm);n=0;im.decode().catch(()=>{}).then(()=>{done();if(IM[k]===im)late.f?.(k);});};im.onerror=()=>{clearTimeout(tm);done();tm=setTimeout(go,Math.min(8000,700*n));};go();});return im.p;}
// Phones can drop a picture they already unpacked, most of all when the screen turns: look at one dot that must be solid
let dot=null;export function solid(im,x,y){try{if(!dot){const c=document.createElement('canvas');c.width=c.height=1;dot=c.getContext('2d',{willReadFrequently:true});}dot.clearRect(0,0,1,1);dot.drawImage(im,x,y,4,4,0,0,1,1);return dot.getImageData(0,0,1,1).data[3]>40;}catch{return false;}}
const DOTS={chars:m=>[m.naturalWidth/8,m.naturalHeight/ROWS()*.6],tiles:m=>[m.naturalWidth/16,50*m.naturalWidth/1152]};
export function check(k){const im=IM[k];if(!im?.complete||!im.naturalWidth)return;if(!solid(im,...DOTS[k](im))&&(im.bad=(im.bad||0)+1)<9)im.again();}
addEventListener('resize',()=>{for(const t of[250,1200])setTimeout(()=>{check('chars');check('tiles');},t);});
// puts a picture in the browser's cache without unpacking it into memory
export const warm=src=>{fetch(src).then(r=>r.blob()).catch(()=>{});};
// a soft backdrop: shrunk to a few pixels and smoothed back up once, instead of a live blur
export function soft(c,im){if(!im?.naturalWidth||!c.getContext)return;const s=document.createElement('canvas');s.width=s.height=18;const a=s.getContext('2d');a.drawImage(im,0,0,18,18);c.width=c.height=160;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,160,160);}
// Party Park characters are drawn finer than the Christmas ones, so sizes are read from the picture itself
const sheet=()=>TH.park?'cast7.webp':'chars.webp';
// ---- outfits. FIT says what each character has on right now, on every screen. 'cat:2' asks for one outfit no matter who is wearing what
const FIT={};const fitFile=(c,n)=>art('f_'+c+n+'.webp'),split=id=>{const i=id.indexOf(':');return i<0?[id,TH.park?FIT[id]||0:0]:[id.slice(0,i),+id.slice(i+1)];};
export function dress(m,now){for(const k in FIT)if(!m[k])delete FIT[k];for(const k in m)if(m[k]){FIT[k]=m[k];if(TH.park)load('c_'+k,fitFile(k,m[k]));}}
export const dressed=c=>FIT[c]||0;
const outfit=id=>{const n=TH.park&&FIT[id],m=n&&IM['c_'+id];return m&&m.complete&&m.naturalWidth&&m.src0===fitFile(id,n)?m:null;};
const goods=()=>TH.park?'items2.webp':'items.webp';
export const core=()=>Promise.all([load('chars',art(sheet())),load('items',art(goods()))]);
export function drawChar(g,id,pose,x,y,h,flip,rot=0,al=1){const w=h*CW/CH;g.save();g.globalAlpha*=al;g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);const o=outfit(id),m=o||IM.chars,cw=m.naturalWidth/4,ch=m.naturalHeight/(o?1:ROWS());g.drawImage(m,col(id,pose)*cw,o?0:row(id)*ch,cw,ch,-w/2,-h*.955,w,h);g.restore();}
export function drawItem(g,n,x,y,s,rot=0,al=1,sx=1){const i=ITEMS.indexOf(n);if(rot||al!==1||sx!==1){g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(rot);if(sx!==1)g.scale(sx,1);g.drawImage(IM.items,(i%8)*IS,(i/8|0)*IS,IS,IS,-s/2,-s/2,s,s);g.restore();}else g.drawImage(IM.items,(i%8)*IS,(i/8|0)*IS,IS,IS,x-s/2,y-s/2,s,s);}
export function drawBig(g,n,x,y,w,flip){const i=BIG.indexOf(n),h=w*BH/BW;g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(IM.big,i*BW,0,BW,BH,-w/2,-h/2,w,h);g.restore();}
const el=(c)=>{const d=document.createElement('div');d.className=c;return d;};
export function domChar(id,pose,h){const d=el('sp');setChar(d,id,pose,h);return d;}
export function setChar(d,id,pose,h){const k=h/CH,[c,n]=split(id);if(n){d.style.cssText+=`;width:${CW*k}px;height:${h}px;background:url(${fitFile(c,n)}) ${-col(c,pose)*CW*k}px 0/${CW*4*k}px ${h}px no-repeat`;return;}id=c;d.style.cssText+=`;width:${CW*k}px;height:${h}px;background:url(${art(sheet())}) ${-col(id,pose)*CW*k}px ${-row(id)*h}px/${CW*4*k}px ${ROWS()*h}px no-repeat`;}
export function domItem(n,s){const d=el('sp'),f=FUN.indexOf(n),z=SPEC.indexOf(n);if(z>=0){d.style.cssText=`width:${s}px;height:${s}px;background:url(p/spec.webp) ${-(z%5)*s}px ${-(z/5|0)*s}px/${5*s}px ${2*s}px no-repeat`;return d;}if(n==='kid'){d.style.cssText=`width:${s}px;height:${s}px;background:url(${art('kid.webp')}) 0 0/100% 100% no-repeat`;return d;}if(f>=0){d.style.cssText=`width:${s}px;height:${s}px;background:url(${art('fun2.webp')}) ${-(f%6)*s}px ${-(f/6|0)*s}px/${6*s}px ${4*s}px no-repeat`;return d;}const i=ITEMS.indexOf(n);d.style.cssText=`width:${s}px;height:${s}px;background:url(${art(goods())}) ${-(i%8)*s}px ${-(i/8|0)*s}px/${8*s}px ${Math.ceil(SLOTS()/8)*s}px no-repeat`;return d;}
export function domBig(n,w){const d=el('sp');const i=BIG.indexOf(n),h=w*BH/BW;d.style.cssText=`width:${w}px;height:${h}px;background:url(${art('big.webp')}) ${-i*w}px 0/${BIG.length*w}px ${h}px no-repeat`;return d;}

// travelling frames of the Party Park characters: 0 to 5 are one stride, 6 is a second party pose, 7 a second way of standing.
// They are drawn at 3.4 units a frame instead of 2.95, so they are shown that much bigger to match.
const WK=3.4/2.95,WF=.0705,CF=.045;
const wf=ch=>FIT[ch]?'g_'+ch+FIT[ch]+'.webp':({possum:'w2_',guac:'w2_',sloth:'w2_',cactus:'w3_'}[ch]||'w_')+ch+'.webp';
export const loadWalk=ch=>TH.park?load('w_'+ch,art(wf(ch))):0;
export const hasWalk=ch=>{const m=IM['w_'+ch];return TH.park&&!!m?.complete&&!!m.naturalWidth;};
export function setWalk(d,ch,f,h){const H=h*WK,W=H*.96,w=h*CW/CH;d.style.cssText+=`;width:${W}px;height:${H}px;margin-left:${(w-W)/2}px;margin-bottom:${h*CF-H*WF}px;background:url(${art(wf(ch))}) ${-(f%4)*W}px ${-(f>>2)*H}px/${W*4}px ${H*2}px no-repeat`;}
export function drawWalk(g,ch,f,x,y,h,flip,rot=0,al=1){const m=IM['w_'+ch],cw=m.naturalWidth/4,k=m.naturalHeight/2,H=h*WK,W=H*.96;g.save();g.globalAlpha*=al;g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);g.drawImage(m,(f%4)*cw,(f>>2)*k,cw,k,-W/2,-H*(1-WF),W,H);g.restore();}
