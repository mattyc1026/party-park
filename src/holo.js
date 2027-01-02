// The boards on the start screen as holograms. Each one is a real 3D shape: a picture of the board, plus how high every spot of it is.
// Swiping turns from one board to the next. Needs h_<board>.webp (picture) and z_<board>.webp (heights)
import {getBoard} from './board.js';import {art,P as X2} from './theme.js';
const BACK={midway:8.5,cove:10.5,manor:3,kitchen:8.5,dino:17,space:13.5,pinball:5.2,temple:15,toys:6.4},SH=[1.27,34*Math.PI/180,3.5]; // half the width in view, how far up the camera is, how far away
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const pic=src=>new Promise((r,e)=>{const i=new Image();i.decoding='async';i.onload=()=>r(i);i.onerror=e;i.src=src;});
const CAM=`uniform float t,Y,E,S,X,A,uy;const float D=${SH[2].toFixed(2)};
vec3 vw(vec3 p){float c=cos(Y),s=sin(Y);p=vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x)*S;p.x+=X;return vec3(p.x,p.y*cos(E)-p.z*sin(E),p.y*sin(E)+p.z*cos(E));}
vec4 cl(vec3 v){float d=D-v.z,f=D/${SH[0].toFixed(2)};return vec4(v.x*f,(v.y+uy)*f*A,d*1.2-1.2,d);}`;
const V1=`#version 300 es
precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec2 b;out vec2 u;out vec3 p,v;out float m,r,wv;uniform float R,Z,px;${CAM}
void main(){u=b;m=a.w;p=a.xyz;r=length(p.xz);wv=R*2.-r;float k=clamp(wv*2.2,0.,1.);k=1.-pow(1.-k,3.);k+=sin(k*3.14159)*.18;p.y*=k;if(Z>0.){float h=fract(sin(dot(b,vec2(91.7,47.3)))*4375.5);p.y+=.012+.05*fract(h+t*(.12+h*.2))*step(.8,h);gl_PointSize=px*(1.+1.4*h);}v=vw(p);gl_Position=cl(v);}`;
const F1=`#version 300 es
precision highp float;in vec2 u;in vec3 p,v;in float m,r,wv;out vec4 o;uniform sampler2D T;uniform float t,O,G,Z,W,Q;
void main(){if(m<.02||wv<0.)discard;const vec3 C=vec3(.25,.86,1.);vec2 q=vec2(.0011+G*.014,0.);
 if(W>0.){o=vec4(C*(.10+.10*sin(p.y*300.-t*5.))*m*O,0.);return;}
 vec3 c=vec3(texture(T,u+q).r,texture(T,u).g,texture(T,u-q).b);float l=dot(c,vec3(.3,.59,.11));
 if(Z>0.){vec2 g=gl_PointCoord-.5;float k=smoothstep(.5,.1,length(g));o=vec4((c+C*.5)*k*m*O*(.20+.20*sin(t*3.+u.x*400.+u.y*230.)),0.);return;}
 c=mix(c*1.24,C*(l*1.25+.05),.20+G*.5);vec3 n=normalize(cross(dFdx(v),dFdy(v)));c+=C*pow(1.-abs(n.z),2.5)*.42;
 float s=(.90+.10*sin(p.y*250.-t*4.))*(.95+.05*sin(gl_FragCoord.y*2.2+t*6.));c*=s*(1.-G*.35*step(.5,fract(p.y*30.+t*7.)));
 float w=r-fract(t*.13)*2.6;c+=C*exp(-w*w*700.)*.5;c+=C*exp(-wv*13.)*1.5;if(Q<1.){float e=r-Q*2.;c+=vec3(1.,.8,.25)*exp(-e*e*160.)*1.4*(1.-Q);}
 float f=m*O*(.965+.035*sin(t*23.)*sin(t*7.1));o=vec4(c*f,f*.94);}`;
// the projector: a cone of light, rings on the floor and dust drifting up
const V2=`#version 300 es
precision highp float;layout(location=0)in vec3 a;out vec3 q;uniform float M,px;${CAM}
void main(){q=a;vec3 p;if(M<.5)p=vec3(a.x,-.74,a.z);else if(M<1.5){float h=a.y,w=mix(.46,1.0,h);p=vec3(cos(a.x)*w,mix(-.74,-.02,h),sin(a.x)*w*mix(1.,.78,h));}else{float h=fract(a.y+t*(.05+.07*a.z));q.y=h;float w=1.15*sqrt(a.z);p=vec3(cos(a.x+t*.1)*w*mix(.45,1.,min(1.,h*2.4)),-.70+h*1.8,sin(a.x+t*.1)*w*mix(.45,1.,min(1.,h*2.4)));gl_PointSize=px*(1.2+2.*fract(a.z*17.));}gl_Position=cl(vw(p));}`;
const F2=`#version 300 es
precision highp float;in vec3 q;out vec4 o;uniform float M,t,O,g;
void main(){vec3 C=mix(vec3(.2,.8,1.),vec3(1.,.76,.2),g);float k;if(M<.5){float r=length(q.xz),a=atan(q.z,q.x);k=exp(-pow((r-.50)*70.,2.))*1.2+exp(-pow((r-.57)*100.,2.))*.8*step(.35,fract(a*3.82+t*.14))+exp(-pow((r-.65)*34.,2.))*.6*step(.6,fract(a*7.64-t*.09))+.55*exp(-pow(r*2.6,2.))+.22*exp(-pow((r-.5)*5.,2.))+.10*exp(-pow((r-.30)*60.,2.));k*=smoothstep(.98,.75,r);}
 else if(M<1.5)k=(.30*pow(1.-q.y,1.3)+.05)*(.66+.34*sin(q.x*22.+t*1.4)*sin(q.x*9.-t*.7));else{vec2 c=gl_PointCoord-.5;k=smoothstep(.5,0.,length(c))*sin(q.y*3.1416)*.8;}o=vec4(C*k*O,0.);}`;

export class Holo{
  // list: [[id, name]...]. f.pick(id) when another board faces the player
  constructor(list,at,f){const h=this;h.list=list;h.f=f;h.pos=h.to=at;h.i=at;h.m=new Map();h.t0=performance.now();h.gold=0;h.q=9;h.vt=null;h.still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    const e=h.el=document.createElement('div');e.className='hstage';e.tabIndex=0;const c=h.cv=document.createElement('canvas');e.append(c);
    const arrow=(d,s)=>{const b=document.createElement('div');b.className='har '+s;b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/></svg>';b.onclick=()=>h.go(d);e.append(b);};arrow(-1,'l');arrow(1,'r');
    c.addEventListener('webglcontextlost',x=>{x.preventDefault();h.lost=1;});c.addEventListener('webglcontextrestored',()=>{h.lost=0;h.m.clear();h.init();});
    h.ok=h.init();if(!h.ok){c.remove();h.im=document.createElement('img');h.im.alt='';e.prepend(h.im);h.flat();}
    e.onkeydown=x=>{const d={ArrowLeft:-1,ArrowRight:1}[x.key];if(d){x.preventDefault();h.go(d);}};
    let a=null;e.onpointerdown=x=>{if(x.target.closest('.har'))return;a={x:x.clientX,p:h.pos,l:x.clientX,s:x.timeStamp,v:0};h.hold=1;try{e.setPointerCapture(x.pointerId);}catch{}};
    e.onpointermove=x=>{if(!a)return;const w=e.clientWidth||300,dt=Math.max(1,x.timeStamp-a.s);a.v=a.v*.6-(x.clientX-a.l)/w/dt*400;a.l=x.clientX;a.s=x.timeStamp;h.pos=a.p-(x.clientX-a.x)/w*1.05;};
    const up=()=>{if(!a)return;const b=Math.round(a.p);h.hold=0;h.turn(Math.max(b-1,Math.min(b+1,Math.round(h.pos+a.v*.35))));a=null;h.f.done?.();};e.onpointerup=up;e.onpointercancel=up;e.onlostpointercapture=up;}
  go(d){this.turn(Math.round(this.to)+d);}
  turn(n){const h=this,L=h.list.length;h.to=n;const i=((n%L)+L)%L;if(i!==h.i){h.i=i;h.f.pick(h.list[i][0]);if(!h.ok)h.flat();}h.near();}
  get id(){return this.list[this.i][0];}
  flat(){this.im.src=art(X2('t_','t3_')+this.id+'.webp');}
  vote(id){const h=this;if(id&&id!==h.vt)h.q=0;h.vt=id;}
  init(){const h=this,g=h.g=h.cv.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});if(!g)return false;
    const mk=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())throw new Error(g.getShaderInfoLog(o));g.attachShader(p,o);}g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n);}return{p,u};};
    try{h.p1=mk(V1,F1);h.p2=mk(V2,F2);}catch(e){console.warn(e);return false;}
    const S=[];for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])S.push(x,0,z);const n=56;for(let i=0;i<=n;i++)for(const y of[0,1])S.push(i/n*Math.PI*2,y,0);for(let i=0;i<80;i++)S.push(Math.random()*6.28,Math.random(),Math.random());h.cn=(n+1)*2;
    h.a2=g.createVertexArray();g.bindVertexArray(h.a2);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(S),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);g.bindVertexArray(null);return true;}
  // gets the board in front and its neighbors ready, and lets go of the ones far away
  near(){const h=this,L=h.list.length;if(!h.ok||h.lost)return;for(const[i,o]of h.m){const d=Math.abs(((i-h.i+L+L/2)%L)-L/2);if(d>2&&o.va){h.g.deleteTexture(o.tx);o.bf.forEach(b=>h.g.deleteBuffer(b));h.g.deleteVertexArray(o.va);h.m.delete(i);}}
    const next=()=>{for(const d of[0,1,-1]){const i=(h.i+d+L)%L;if(!h.m.has(i)){const o={b:0};h.m.set(i,o);h.load(h.list[i][0],o).catch(()=>{h.m.delete(i);}).then(()=>{if(!h.dead)next();});return;}}};if(![...h.m.values()].some(o=>!o.va))next();}
  async load(id,o){const h=this,B=getBoard(id),I=B.IMG;const[c,z]=await Promise.all([pic(art(X2('h_','h2_')+id+'.webp')),pic(art(X2('z_','z2_')+id+'.webp'))]);if(h.dead||h.lost)return;const W=z.naturalWidth,H=z.naturalHeight,k=document.createElement('canvas');k.width=W;k.height=H;const q=k.getContext('2d',{willReadFrequently:true});q.drawImage(z,0,0);const px=q.getImageData(0,0,W,H).data;
    const N=B.NODES.filter(n=>n.row!==-9),mm=f=>[Math.min(...N.map(f)),Math.max(...N.map(f))],[xa,xb]=mm(n=>n.x),[za,zb]=mm(n=>n.z),ym=Math.max(...B.NODES.map(n=>n.y)),lo=-7,hi=ym+16,xc=(xa+xb)/2,bk=BACK[id]??7,zc=(za-Math.min(bk,6)+zb)/2,hw=(xb-xa)/2;
    const V=new Float32Array(W*H*6),T=new Float32Array(W*H),se=Math.sin(I.el),ce=Math.cos(I.el),s=1/Math.max(hw+3,(zb-za)/2+4);let y0=9,y1=-9;const Ce=Math.cos(SH[1]),Se=Math.sin(SH[1]);
    for(let j=0,i=0,n=0;j<H;j++)for(let a=0;a<W;a++,i++,n+=6){const y=lo+(hi-lo)*px[i*4]/255,[x,w]=B.unproj((a+.5)/W*I.w,(j+.5)/H*I.h,y);const m=sm(hw+5.6,hw+3,Math.abs(x-xc))*sm(zb+5.4,zb+3,w)*sm(za-bk-(id==='manor'?.3:1.2),za-bk,w)*(y<(id==='space'?-.42:-6.2)||id==='manor'&&y>ym+1&&x<xa+1.4?0:1);const X=(x-xc)*s,Y=(y-Math.max(0,ym*.12))*s,Z=(w-zc)*s;V[n]=X;V[n+1]=Y;V[n+2]=Z;V[n+3]=m;V[n+4]=(a+.5)/W;V[n+5]=(j+.5)/H;T[i]=y*se+w*ce;
      if(m>.5){const v=Y*Ce-Z*Se;if(v<y0)y0=v;if(v>y1)y1=v;}}
    // neighbors that are far apart in depth are not one surface: those gaps only get a faint curtain of light
    const A=[],C=[],D=[];for(let j=0;j<H-1;j++)for(let a=0;a<W-1;a++){const i=j*W+a,e=[i,i+1,i+W,i+W+1];let m=0,u=-1e9,l=1e9;for(const q of e){m=Math.max(m,V[q*6+3]);u=Math.max(u,T[q]);l=Math.min(l,T[q]);}if(m<.03)continue;(u-l>1.15?C:A).push(i,i+W,i+1,i+1,i+W,i+W+1);}
    for(let i=0;i<W*H;i+=23+(i*31%17))if(V[i*6+3]>.3)D.push(i);
    if(h.dead||h.lost)return;const g=h.g,va=g.createVertexArray(),bf=[g.createBuffer(),g.createBuffer()];g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,bf[0]);g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,24,16);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,bf[1]);const E=new Uint32Array(A.length+C.length+D.length);E.set(A);E.set(C,A.length);E.set(D,A.length+C.length);g.bufferData(g.ELEMENT_ARRAY_BUFFER,E,g.STATIC_DRAW);g.bindVertexArray(null);
    const tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE);
    Object.assign(o,{va,bf,tx,a:A.length,c:C.length,d:D.length,y0,y1});}
  // starts drawing again after the start screen has been put together anew
  wake(){const h=this;if(!h.ok||h.dead)return;h.near();if(!h.rf){h.lt=0;h.rf=requestAnimationFrame(t=>h.draw(t));}}
  draw(ts){const h=this;h.rf=0;if(h.dead||!h.cv.isConnected)return;h.rf=requestAnimationFrame(t=>h.draw(t));if(document.hidden||h.lost)return;const g=h.g,c=h.cv,dt=Math.min(.05,(ts-(h.lt||ts))/1000);h.lt=ts;const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    // a phone that can't keep up gets a coarser picture
    if(dt>.036)h.sl=(h.sl||0)+1;else h.sl=Math.max(0,(h.sl||0)-.5);if(h.sl>40&&!h.lo){h.lo=1;h.sl=0;}const dp=h.lo?1:Math.min(2,devicePixelRatio||1),w=Math.round(c.clientWidth*dp),H=Math.round(c.clientHeight*dp);if(!w||!H)return;if(c.width!==w||c.height!==H){c.width=w;c.height=H;}
    if(!h.hold){const d=h.to-h.pos;h.pos+=d*(1-Math.exp(-dt*8));if(Math.abs(d)<.0005)h.pos=h.to;}h.q=Math.min(1,h.q+dt/1.1);h.gold+=((h.vt===h.id?1:0)-h.gold)*(1-Math.exp(-dt*6));
    const t=(ts-h.t0)/1000,L=h.list.length,A=w/H,sw=h.still?0:1,uy=.03,Y=.30*Math.sin(t*.45)*sw,E=SH[1]+.045*Math.sin(t*.31)*sw;g.viewport(0,0,w,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
    const cam=(u,y,S,X)=>{g.uniform1f(u.t,t);g.uniform1f(u.Y,y);g.uniform1f(u.E,E);g.uniform1f(u.S,S);g.uniform1f(u.X,X);g.uniform1f(u.A,A);g.uniform1f(u.uy,uy);};
    // the light behind
    g.disable(g.DEPTH_TEST);const{p,u}=h.p2;g.useProgram(p);cam(u,0,1,0);g.uniform1f(u.O,1);g.uniform1f(u.g,h.gold);g.uniform1f(u.px,dp*1.5);g.bindVertexArray(h.a2);for(const[m,k,a,n]of[[1,g.TRIANGLE_STRIP,4,h.cn],[0,g.TRIANGLE_STRIP,0,4]]){g.uniform1f(u.M,m);g.drawArrays(k,a,n);}
    const p1=h.p1;for(const[i,o]of h.m){if(!o.va)continue;const d=((i-h.pos)%L+L*1.5)%L-L/2,a=Math.abs(d);if(a>.98){o.b=0;continue;}o.b=Math.min(1,o.b+dt/1.25);
      const fit=Math.min(1,(SH[0]/A-uy-.05)/(o.y1*1.16),(SH[0]/A+uy-.03)/(-o.y0*1.22)),S=fit*(1-.28*a),q=p1.u;g.useProgram(p1.p);cam(q,Y-d*1.05,S,d*2.1);g.uniform1f(q.R,o.b);g.uniform1f(q.O,Math.max(0,1-a*1.05));g.uniform1f(q.G,Math.min(1,a*1.4));g.uniform1f(q.Q,i===h.i&&h.vt===h.id?h.q:1);g.uniform1f(q.px,dp*1.15);g.uniform1i(q.T,0);g.bindTexture(g.TEXTURE_2D,o.tx);g.bindVertexArray(o.va);g.enable(g.DEPTH_TEST);
      g.uniform1f(q.Z,0);g.uniform1f(q.W,0);g.drawElements(g.TRIANGLES,o.a,g.UNSIGNED_INT,0);g.depthMask(false);g.uniform1f(q.W,1);g.drawElements(g.TRIANGLES,o.c,g.UNSIGNED_INT,o.a*4);g.uniform1f(q.W,0);g.uniform1f(q.Z,1);g.drawElements(g.POINTS,o.d,g.UNSIGNED_INT,(o.a+o.c)*4);g.depthMask(true);}
    g.disable(g.DEPTH_TEST);g.useProgram(p);g.bindVertexArray(h.a2);g.uniform1f(u.M,2);g.drawArrays(g.POINTS,4+h.cn,80);g.bindVertexArray(null);}
  free(){const h=this;h.dead=1;cancelAnimationFrame(h.rf);h.g?.getExtension('WEBGL_lose_context')?.loseContext();h.el.remove();}
}
