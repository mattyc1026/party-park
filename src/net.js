// Room sync. One small interface; Firebase in the real app, a local relay in tests.
import {initializeApp} from 'firebase/app';
import {getDatabase,ref,set,update,push,remove,get,onValue,onChildAdded,onDisconnect,runTransaction,serverTimestamp,goOffline,goOnline,forceWebSockets} from 'firebase/database';
let app,db,offs=0,base='';
const R=p=>ref(db,base+(p?'/'+p:''));
export const net={
  // without this a dropped connection comes back on a much slower kind
  init(){forceWebSockets();app=initializeApp({apiKey:'AIzaSyBkuzir4NYA1nZ6WFcVPhQh4O23IB9kbm0',authDomain:'christmas-party-9c553.firebaseapp.com',projectId:'christmas-party-9c553',appId:'1:610354427903:web:a14dadbbb73724ecf259ca',databaseURL:'https://christmas-party-9c553-default-rtdb.firebaseio.com'});db=getDatabase(app);onValue(ref(db,'.info/serverTimeOffset'),s=>{offs=s.val()||0;});},
  now:()=>Date.now()+offs,
  room(c){base='rooms/'+c;},
  set:(p,v)=>set(R(p),v),update:(p,v)=>update(R(p),v),push:(p,v)=>push(R(p),v),remove:p=>remove(R(p)),
  look:async c=>(await get(ref(db,'rooms/'+c+'/meta'))).val(),
  get:async p=>(await get(R(p))).val(),
  on(p,cb){const r=R(p);const u=onValue(r,s=>cb(s.val()));return u;},
  onAdd(p,cb){return onChildAdded(R(p),s=>cb(s.val(),s.key));},
  tx:async(p,fn)=>{const r=await runTransaction(R(p),fn,{applyLocally:false});return r.committed;},
  online(cb){return onValue(ref(db,'.info/connected'),s=>cb(!!s.val()));},
  onDrop(p){return onDisconnect(R(p)).remove();},
  // drops a connection that has gone quiet and opens a new one
  kick(){goOffline(db);goOnline(db);},
  stamp:()=>serverTimestamp(),
  // what a signed in player has saved. Only they can read or change it
  app:()=>app,save:async u=>(await get(ref(db,'users/'+u))).val(),keep:(u,v)=>update(ref(db,'users/'+u),v),
};
