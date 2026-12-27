import {ITEMS,BIG,CHARS,POSES} from './names.js';import {TH,rowOf as row,art} from './theme.js';
export const CW=240,CH=250,IS=160,BW=360,BH=260;
export const COLOR={reindeer:'#d98a4b',snowman:'#55b4ff',santa:'#ff4353',mrsclaus:'#ff9ecb',candycane:'#ff7f5e',elf:'#2fcf6d',gingerman:'#ffae34',gingerwoman:'#ff66c8',nutcracker:'#4a72ff',princess:'#a98bff',krampus:'#8b2f4a',frog:'#8a4be8',cat:'#ff9a3d',cactus:'#2fa65a',drake:'#ff5a3d',djbot:'#7f95c9',parrot:'#ff3148',mermaid:'#22c3bd',diva:'#ff5fc0',disco:'#9fb4ff',derby:'#7d2fd0',ringmaster:'#c4122c'};
export const CNAME={reindeer:'Reindeer',snowman:'Snowman',santa:'Santa',mrsclaus:'Mrs. Claus',candycane:'Candy Cane',elf:'Elf',gingerman:'Gingerbread Man',gingerwoman:'Gingerbread Woman',nutcracker:'Nutcracker',princess:'Ice Princess',frog:'Ribbert Croakus',cat:'Major Whiskers',cactus:'Prickly Pete',drake:'Sizzle Puff',djbot:'DJ Megabyte',parrot:'Peg Leg Polly',mermaid:'Coral Reefa',diva:'Donut Diva',disco:'Freddy Boogie',derby:'Bruisin’ Betty'};
export const TEAM=['#ff4757','#2e8bff','#ffb300','#a05cff'];
export const IM={};
const col=(id,p)=>TH.park||CHARS.includes(id)?Math.max(0,POSES.indexOf(p)):(p==='idle'?0:1);
export const ROWS=13,SLOTS=()=>TH.park?ITEMS.length:48;
export function load(k,src){if(IM[k]?.src0===src)return IM[k].p;const im=new Image();im.decoding='async';im.src=src;im.src0=src;IM[k]=im;return im.p=im.decode().catch(()=>new Promise(r=>{if(im.complete)r();else im.onload=im.onerror=r;}));}
// puts a picture in the browser's cache without unpacking it into memory
export const warm=src=>{fetch(src).then(r=>r.blob()).catch(()=>{});};
// a soft backdrop: shrunk to a few pixels and smoothed back up once, instead of a live blur
export function soft(c,im){if(!im?.naturalWidth||!c.getContext)return;const s=document.createElement('canvas');s.width=s.height=18;const a=s.getContext('2d');a.drawImage(im,0,0,18,18);c.width=c.height=160;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,160,160);}
// Party Park characters are drawn finer than the Christmas ones, so sizes are read from the picture itself
const sheet=()=>TH.park?'cast2.webp':'chars.webp';
const goods=()=>TH.park?'items2.webp':'items.webp';
export const core=()=>Promise.all([load('chars',art(sheet())),load('items',art(goods()))]);
export function drawChar(g,id,pose,x,y,h,flip,rot=0,al=1){const w=h*CW/CH;g.save();g.globalAlpha*=al;g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);const m=IM.chars,cw=m.naturalWidth/4,ch=m.naturalHeight/ROWS;g.drawImage(m,col(id,pose)*cw,row(id)*ch,cw,ch,-w/2,-h*.955,w,h);g.restore();}
export function drawItem(g,n,x,y,s,rot=0,al=1,sx=1){const i=ITEMS.indexOf(n);if(rot||al!==1||sx!==1){g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(rot);if(sx!==1)g.scale(sx,1);g.drawImage(IM.items,(i%8)*IS,(i/8|0)*IS,IS,IS,-s/2,-s/2,s,s);g.restore();}else g.drawImage(IM.items,(i%8)*IS,(i/8|0)*IS,IS,IS,x-s/2,y-s/2,s,s);}
export function drawBig(g,n,x,y,w,flip){const i=BIG.indexOf(n),h=w*BH/BW;g.save();g.translate(x,y);if(flip)g.scale(-1,1);g.drawImage(IM.big,i*BW,0,BW,BH,-w/2,-h/2,w,h);g.restore();}
const el=(c)=>{const d=document.createElement('div');d.className=c;return d;};
export function domChar(id,pose,h){const d=el('sp');setChar(d,id,pose,h);return d;}
export function setChar(d,id,pose,h){const k=h/CH;d.style.cssText+=`;width:${CW*k}px;height:${h}px;background:url(${art(sheet())}) ${-col(id,pose)*CW*k}px ${-row(id)*h}px/${CW*4*k}px ${ROWS*h}px no-repeat`;}
export function domItem(n,s){const d=el('sp');const i=ITEMS.indexOf(n);d.style.cssText=`width:${s}px;height:${s}px;background:url(${art(goods())}) ${-(i%8)*s}px ${-(i/8|0)*s}px/${8*s}px ${Math.ceil(SLOTS()/8)*s}px no-repeat`;return d;}
export function domBig(n,w){const d=el('sp');const i=BIG.indexOf(n),h=w*BH/BW;d.style.cssText=`width:${w}px;height:${h}px;background:url(${art('big.webp')}) ${-i*w}px 0/${BIG.length*w}px ${h}px no-repeat`;return d;}
