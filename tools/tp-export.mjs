// node tools/tp-export.mjs board:midway char:cat:0 tiles props   ->   p/3/*.bin and pictures
import {chromium} from 'playwright-core';import * as esbuild from 'esbuild';import fs from 'fs';import http from 'http';import path from 'path';import zlib from 'zlib';import sharp from 'sharp';
const dir=path.dirname(new URL(import.meta.url).pathname),root=dir+'/..',port=+process.env.PORT||8191,tmp='/tmp/tpx'+port,out=process.env.OUT||root+'/p/3';fs.mkdirSync(tmp,{recursive:true});fs.mkdirSync(out,{recursive:true});
await esbuild.build({entryPoints:[dir+'/tp-export.js'],bundle:true,format:'esm',outfile:tmp+'/b.js',logLevel:'error',nodePaths:[root+'/node_modules']});
fs.writeFileSync(tmp+'/i.html','<!doctype html><body><script type="module" src="b.js"></script>');
const srv=http.createServer((q,r)=>{const f=tmp+q.url.split('?')[0];r.setHeader('content-type',f.endsWith('.js')?'text/javascript':'text/html');fs.createReadStream(f).on('error',()=>{r.statusCode=404;r.end();}).pipe(r);}).listen(port);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--js-flags=--max-old-space-size=8192']});
const p=await b.newPage();p.on('console',m=>/error|THREE|ERR/i.test(m.text())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.message));p.setDefaultTimeout(0);await p.goto(`http://localhost:${port}/i.html`);await p.waitForFunction('window.ready',null,{timeout:60000});
const B=s=>Buffer.from(s,'base64');
// a file is: length of the header, the header, then corners and triangles. Triangles are stored as steps from the one before, which packs much smaller
const delta=u=>{const a=new Uint32Array(u.buffer,u.byteOffset,u.length/4),o=new Uint8Array(a.length*4);let q=0,k=0;for(const x of a){let d=x-q;q=x;d=d<0?-d*2-1:d*2;while(d>127){o[k++]=d&127|128;d>>>=7;}o[k++]=d;}return Buffer.from(o.buffer,0,k);};
// corners stored one column at a time
const cols=(v,w)=>{const n=v.length/w,o=Buffer.alloc(v.length);for(let c=0;c<w;c++)for(let i=0;i<n;i++)o[c*n+i]=v[i*w+c];return o;};
// neighbours first: put the corners in the order the triangles use them
const order=(v,i)=>{const a=new Uint32Array(new Uint8Array(i).buffer),n=v.length/24,m=new Int32Array(n).fill(-1),o=Buffer.alloc(v.length);let k=0;for(let j=0;j<a.length;j++){const x=a[j];if(m[x]<0){m[x]=k;v.copy(o,k*24,x*24,x*24+24);k++;}a[j]=m[x];}return[o.subarray(0,k*24),Buffer.from(a.buffer),k];};
const save=(name,meta,secs)=>{const h=Buffer.from(JSON.stringify(meta)),l=Buffer.alloc(4);l.writeUInt32LE(h.length);const raw=Buffer.concat([l,h,...secs]),z=zlib.gzipSync(raw,{level:9});fs.writeFileSync(`${out}/${name}.bin`,z);console.log(name,(raw.length/1e6).toFixed(2)+'MB ->',(z.length/1e3|0)+'KB');};
const mesh=(x,vk='v',ik='i')=>{const[v,i,n]=order(B(x[vk]),B(x[ik])),d=delta(i);return{v:cols(v,24),i:d,n,ib:d.length};};
const webp=async(b64,f,q=80,o={})=>{await sharp(B(b64),{limitInputPixels:false}).webp({quality:q,effort:6,...o}).toFile(`${out}/${f}`);console.log(f,(fs.statSync(`${out}/${f}`).size/1e3|0)+'KB');};
const one=async(name,x)=>{const m=mesh(x);x.meta.n=m.n;x.meta.ib=m.ib;save(name,x.meta,[m.v,m.i]);if(x.meta.layers)await webp(x.layers,name+'.webp',84);};
for(const job of process.argv.slice(2)){const[k,a,n]=job.split(':'),t=Date.now();try{
  if(k==='board'){const x=JSON.parse(await p.evaluate(a=>tpBoard(a),a)),m=mesh(x),g=mesh(x,'gv','gi');Object.assign(x.meta,{n:m.n,ib:m.ib,gn:g.n,gib:g.ib});save('b_'+a,x.meta,[m.v,m.i,g.v,g.i]);await webp(x.near,`n_${a}.webp`,82);await webp(x.far,`a_${a}.webp`,72);if(x.meta.layers)await webp(x.layers,`l_${a}.webp`,82);}
  if(k==='char'){const x=JSON.parse(await p.evaluate(([a,n])=>tpChar(a,+n),[a,n]));await one(`s_${a}${+n||''}`,x.a);await one(`c_${a}${+n||''}`,x.b);}
  if(k==='tiles')await one('tiles',JSON.parse(await p.evaluate(()=>tpTiles())));if(k==='props')await one('props',JSON.parse(await p.evaluate(()=>tpProps())));}catch(e){console.log('FAILED',job,e.message.slice(0,300));}
  console.log(job,((Date.now()-t)/1000).toFixed(1)+'s');}
await b.close();srv.close();
