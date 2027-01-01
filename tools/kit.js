import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {THREE};
export const PI=Math.PI;
let R,env;
export function init(){R=new THREE.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NoToneMapping;R.outputColorSpace=THREE.LinearSRGBColorSpace;
  const pm=new THREE.PMREMGenerator(R);env=pm.fromScene(new RoomEnvironment(),.04).texture;}
// materials
const mc={};
// an outfit swaps the paint a character is built from: W.map takes a color to another one, or to [color, how it shines]
export const W={map:null,hsl:null,hide:null};
// a piece an outfit may leave off, so that something else can go in its place
export const part=(n,x)=>W.hide&&W.hide.includes(n)?null:x;
const inked=c=>{if(!W.map||typeof c!=='string')return c;if(c.startsWith('hsl(')&&W.hsl){const m=c.match(/-?[\d.]+/g).map(Number);return`hsl(${W.hsl(...m).join(',')})`.replace(/,([\d.]+),([\d.]+)\)/,',$1%,$2%)');}const v=W.map[c.toLowerCase()];return v?Array.isArray(v)?v[0]:v:c;};
export function M(color,o={}){if(W.map&&typeof color==='string'){const v=W.map[color.toLowerCase()];if(Array.isArray(v)){color=v[0];o={...o,...v[1]};}else color=inked(color);if(o.ec)o={...o,ec:inked(o.ec)};}const k=color+JSON.stringify(o);if(mc[k])return mc[k];const {r=.55,m=0,cc=0,e=0,ec,op=1,env:ei=.5}=o;
  const x=new THREE.MeshPhysicalMaterial({color,roughness:r,metalness:m,clearcoat:cc,clearcoatRoughness:.25,envMapIntensity:ei});
  if(e){x.emissive=new THREE.Color(ec||color);x.emissiveIntensity=e;}if(op<1){x.transparent=true;x.opacity=op;}return mc[k]=x;}
// meshes
export function mesh(g,m,p=[0,0,0],rot=[0,0,0],s=1){const x=new THREE.Mesh(g,typeof m==='string'?M(m):m);x.position.set(...p);x.rotation.set(...rot);if(Array.isArray(s))x.scale.set(...s);else x.scale.setScalar(s);x.castShadow=x.receiveShadow=true;return x;}
export const sph=(r,m,p,s,rot)=>mesh(new THREE.SphereGeometry(r,40,28),m,p,rot,s);
export const cyl=(a,b,h,m,p,rot,s,seg=40)=>mesh(new THREE.CylinderGeometry(a,b,h,seg),m,p,rot,s);
export const cone=(r,h,m,p,rot,s,seg=36)=>mesh(new THREE.ConeGeometry(r,h,seg),m,p,rot,s);
export const tor=(R,r,m,p,rot,s,arc=PI*2)=>mesh(new THREE.TorusGeometry(R,r,18,48,arc),m,p,rot,s);
export const cap=(r,l,m,p,rot,s)=>mesh(new THREE.CapsuleGeometry(r,l,10,24),m,p,rot,s);
export const box=(w,h,d,m,p,rot,rr=.05,s)=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(rr,w/2.01,h/2.01,d/2.01)),m,p,rot,s);
export const lathe=(pts,m,p,rot,s)=>mesh(new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(...q)),48),m,p,rot,s);
export const tube=(pts,r,m,p,rot,s,closed=false)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)),closed),64,r,12,closed),m,p,rot,s);
export function shape(fn,d,m,p,rot,s,bev=.03){const sh=new THREE.Shape();fn(sh);const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:32});g.translate(0,0,-d/2);return mesh(g,m,p,rot,s);}
export function starShape(R=1,r=.5,n=5){return s=>{for(let i=0;i<n*2;i++){const a=i*PI/n+PI/2,q=i%2?r:R;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}s.closePath();};}
export const G=(...c)=>{const g=new THREE.Group();c.flat(9).forEach(x=>x&&g.add(x));return g;};
export const at=(o,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.multiplyScalar(s);return o;};
export function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g2=c.getContext('2d',{willReadFrequently:true});if(W.map)for(const k of['fillStyle','strokeStyle']){const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,k);Object.defineProperty(g2,k,{get(){return d.get.call(this);},set(v){d.set.call(this,inked(v));}});}if(W.map)for(const k of['createLinearGradient','createRadialGradient']){const f=g2[k].bind(g2);g2[k]=(...a)=>{const q=f(...a),s=q.addColorStop.bind(q);q.addColorStop=(o,c)=>s(o,inked(c));return q;};}fn(g2,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
export function texM(t,o={}){return new THREE.MeshPhysicalMaterial({map:t,roughness:o.r??.6,clearcoat:o.cc??0,envMapIntensity:o.env??.4,transparent:!!o.tr,emissive:new THREE.Color(o.e?'#fff':'#000'),emissiveMap:o.e?t:null,emissiveIntensity:o.e||0});}
export function stripes(a='#e0202c',b='#fff',n=8,slant=1){const t=canvasTex(256,256,(g)=>{g.fillStyle=b;g.fillRect(0,0,256,256);g.fillStyle=a;const w=256/n;for(let i=-n*2;i<n*2;i+=2){g.beginPath();g.moveTo(0,i*w);g.lineTo(256,(i+slant*2)*w);g.lineTo(256,(i+1+slant*2)*w);g.lineTo(0,(i+1)*w);g.fill();}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
let seed=7;export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};export const reseed=s=>{seed=s;};
// progressive render: soft sun, sky occlusion and antialiasing averaged over many passes
const FS=(frag,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+frag,depthTest:false,depthWrite:false});
export function render(scene,cam,w,h,o={}){
  const {passes=24,sun=[-.55,1,.6],sunC='#ffe2c4',sunI=2.6,sky='#a9c4ff',skyI=1.7,size=3,center=[0,1,0],shadow=2048,envI=.55,soft=.09,bg=null,fill=0,sat=1.12,exp=1}=o;
  R.setPixelRatio(1);R.setSize(w,h,false);
  scene.environment=env;scene.environmentIntensity=envI;scene.background=bg?new THREE.Color(bg):null;
  const mk=(c,i)=>{const l=new THREE.DirectionalLight(c,i);l.castShadow=true;l.shadow.mapSize.set(shadow,shadow);const k=l.shadow.camera;k.left=k.bottom=-size;k.right=k.top=size;k.near=.1;k.far=size*8;l.shadow.bias=-.0004;l.shadow.normalBias=.012*size/3;l.target.position.set(...center);scene.add(l,l.target);return l;};
  const S=mk(sunC,sunI),K=mk(sky,skyI);let F;if(fill){F=new THREE.HemisphereLight('#cfe0ff','#8a7aa8',fill);scene.add(F);}
  const opt={type:THREE.HalfFloatType,colorSpace:THREE.LinearSRGBColorSpace,samples:0};
  const A=new THREE.WebGLRenderTarget(w,h,{...opt}),B=new THREE.WebGLRenderTarget(w,h,{type:THREE.FloatType,depthBuffer:false});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
  const add=FS('uniform sampler2D t;uniform float k;void main(){gl_FragColor=texture2D(t,v)*k;}',{t:{value:A.texture},k:{value:1/passes}});add.blending=THREE.CustomBlending;add.blendSrc=add.blendDst=THREE.OneFactor;add.blendSrcAlpha=add.blendDstAlpha=THREE.OneFactor;add.transparent=true;
  R.setRenderTarget(B);R.setClearColor(0,0);R.clear();
  const sd=new THREE.Vector3(...sun).normalize();const c0=new THREE.Vector3(...center);
  for(let i=0;i<passes;i++){
    const h1=(i+.5)/passes,h2=(i*.61803398875)%1,h3=(i*.7548776662)%1,h4=(i*.569840291)%1;
    const j=new THREE.Vector3(h2-.5,h3-.5,h4-.5).multiplyScalar(soft*2);S.position.copy(sd).add(j).normalize().multiplyScalar(size*4).add(c0);
    const rr=Math.sqrt(h1)*.97,th=h2*PI*2;K.position.set(rr*Math.cos(th),Math.sqrt(1-rr*rr)+.02,rr*Math.sin(th)).multiplyScalar(size*4).add(c0);
    cam.setViewOffset(w,h,h3-.5,h4-.5,w,h);cam.updateProjectionMatrix();
    R.setRenderTarget(A);R.setClearColor(0,0);R.clear();R.render(scene,cam);
    q.material=add;R.autoClear=false;R.setRenderTarget(B);R.render(qs,qc);R.autoClear=true;
  }
  cam.clearViewOffset();
  q.material=FS(`uniform sampler2D t;
   vec3 tm(vec3 x){x*=${exp.toFixed(3)};vec3 y=(x*(2.35*x+.06))/(x*(2.2*x+.62)+.13);return clamp(y,0.,1.);}
   void main(){vec4 c=texture2D(t,v);float a=clamp(c.a,0.,1.);vec3 x=a>0.001?c.rgb/a:vec3(0.);x=tm(x);float l=dot(x,vec3(.3,.59,.11));x=clamp(mix(vec3(l),x,${sat.toFixed(3)}),0.,1.);
   x=mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));gl_FragColor=vec4(x*a,a);}`,{t:{value:B.texture}});
  q.material.blending=THREE.NoBlending;R.setRenderTarget(null);R.setClearColor(0,0);R.clear();R.render(qs,qc);
  const out=document.createElement('canvas');out.width=w;out.height=h;out.getContext('2d').drawImage(R.domElement,0,0);
  A.dispose();B.dispose();S.shadow.map?.dispose();K.shadow.map?.dispose();scene.remove(S,S.target,K,K.target);if(F)scene.remove(F);
  return out;
}
// how high every spot of a picture is: red and green hold the height between lo and hi in 16 bits
export function heights(scene,cam,w,h,lo,hi){R.setPixelRatio(1);R.setSize(w,h,false);const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{lo:{value:lo},hi:{value:hi}},vertexShader:'varying float y;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;y=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float y;uniform float lo,hi;void main(){float v=clamp((y-lo)/(hi-lo),0.,1.)*65535.;gl_FragColor=vec4(floor(v/256.)/255.,mod(v,256.)/255.,0.,1.);}'});
  const bg=scene.background,fog=scene.fog;scene.background=null;scene.fog=null;scene.overrideMaterial=m;const rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.UnsignedByteType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});cam.clearViewOffset();cam.updateProjectionMatrix();R.setRenderTarget(rt);R.setClearColor(0,1);R.clear();R.render(scene,cam);const px=new Uint8Array(w*h*4);R.readRenderTargetPixels(rt,0,0,w,h,px);R.setRenderTarget(null);scene.overrideMaterial=null;scene.background=bg;scene.fog=fog;rt.dispose();
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h);for(let j=0;j<h;j++)im.data.set(px.subarray((h-1-j)*w*4,(h-j)*w*4),j*w*4);g.putImageData(im,0,0);return c;}
