// A room that lives only on this device: the same small interface as net.js, with nothing going over the internet.
// The whole game is one plain object, so it can be put away and picked up again later
const copy=v=>v===undefined?null:v===null||typeof v!=='object'?v:JSON.parse(JSON.stringify(v));
export function localRoom(root={},changed=()=>{}){
  const T=copy(root)||{},subs=new Set(),adds=new Set(),path=p=>p?p.split('/').filter(Boolean):[];
  const at=p=>{let o=T;for(const k of path(p)){if(o==null||typeof o!=='object')return null;o=o[k];}return o??null;};
  const prune=o=>{for(const k in o){if(o[k]&&typeof o[k]==='object'){prune(o[k]);if(!Object.keys(o[k]).length)delete o[k];}else if(o[k]==null)delete o[k];}return o;};
  const put=(p,v)=>{const k=path(p);v=copy(v);if(v&&typeof v==='object')prune(v);if(!k.length){for(const x in T)delete T[x];Object.assign(T,v||{});return;}let o=T;for(const x of k.slice(0,-1))o=o[x]&&typeof o[x]==='object'?o[x]:(o[x]={});if(v==null)delete o[k.at(-1)];else o[k.at(-1)]=v;};
  // listeners hear about it a moment later, the way they would from a server
  let due=0;const tell=()=>{if(due)return;due=1;queueMicrotask(()=>{due=0;for(const s of[...subs]){const v=at(s.p),j=JSON.stringify(v);if(j!==s.j){s.j=j;if(subs.has(s))s.cb(copy(v));}}for(const s of[...adds]){const v=at(s.p)||{};for(const k of Object.keys(v).sort())if(!s.k.has(k)){s.k.add(k);s.cb(copy(v[k]),k);}}changed(T);});};
  let n=0;const ok=()=>Promise.resolve();
  return{now:()=>Date.now(),room(){},look:()=>Promise.resolve(null),kick(){},stamp:()=>Date.now(),onDrop:ok,online(cb){queueMicrotask(()=>cb(true));return()=>{};},
    get:p=>Promise.resolve(copy(at(p))),set(p,v){put(p,v);tell();return ok();},remove(p){put(p,null);tell();return ok();},update(p,v){for(const k in v)put((p?p+'/':'')+k,v[k]);tell();return ok();},push(p,v){put(p+'/'+String(++n).padStart(9,'0'),v);tell();return ok();},
    on(p,cb){const s={p,cb,j:undefined};subs.add(s);queueMicrotask(()=>{if(!subs.has(s))return;const v=at(p);s.j=JSON.stringify(v);cb(copy(v));});return()=>subs.delete(s);},
    onAdd(p,cb){const s={p,cb,k:new Set()};adds.add(s);tell();return()=>adds.delete(s);},
    tx(p,f){const r=f(copy(at(p)));if(r===undefined)return Promise.resolve(false);put(p,r);tell();return Promise.resolve(true);},root:()=>copy(T)};}
