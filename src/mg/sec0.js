// What the thirty secret minigames share. They only load once somebody has unlocked one
import {IM} from '../gfx.js';import {sfx,bell,N} from '../audio.js';import {U} from './park.js';import {cl,hyp,PI2} from './core.js';import {P as Px} from '../theme.js';
export const SEC=['car_r','car_b','car_y','car_g','car_p','pin','bball','curl','soccer','glove','fly','wasp','dial','coin','rock','ship','lander','city','hrock','hpaper','hscis','marble','stone','tramp'];
export const pic=(c,n,x,y,s,r=0,a=1,sx=1)=>{const i=SEC.indexOf(n),im=IM.sec,g=c.g;if(!im?.naturalWidth)return;const z=im.naturalWidth/6;g.save();g.globalAlpha*=a;g.translate(x,y);if(r)g.rotate(r);if(sx!==1)g.scale(sx,1);g.drawImage(im,(i%6)*z,(i/6|0)*z,z,z,-s/2,-s/2,s,s);g.restore();};
// takes points away without going below zero
export const less=(c,n,x,y,txt)=>c.add(-Math.min(n,Math.max(0,c.sc)),x,y,txt);
export const myCh=c=>c.pl[c.me]?.ch||c.pl[c.order[0]].ch;
export const checks=(g,a,b,n=10)=>{const z=1000/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*z,j*z,z+1,z+1);}};
// a chunky block with a lit top edge and a dark foot
export const tile=(c,x,y,w,h,col,dk,r=18,lift=10)=>{c.rr(x,y+lift,w,h,r,dk);c.rr(x,y,w,h,r,col);const g=c.g;g.save();g.globalAlpha*=.32;c.rr(x+w*.07,y+h*.07,w*.86,h*.26,Math.min(r,h*.13),'#fff');g.restore();};
export const line=(g,P,col,w,cap='round')=>{if(P.length<2)return;g.strokeStyle=col;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.stroke();};
export const poly=(g,P,col,s,w=6)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.closePath();if(col){g.fillStyle=col;g.fill();}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineJoin='round';g.stroke();}};
export const lerp=(a,b,k)=>a+(b-a)*k,PI=Math.PI;export const glow=(g,x,y,r,col,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.save();g.globalAlpha*=a;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore();};
export const ding=(i,v=.22)=>bell(N([60,62,64,67,69,72,74,76,79,81,84,86,88][Math.min(12,Math.max(0,Math.round(i)||0))]),v);
export {cl,hyp,PI2,sfx,U,Px};
