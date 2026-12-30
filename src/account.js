// Google sign in. Kept out of the main file and fetched once the home screen is up, so nobody waits on it
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,GoogleAuthProvider,OAuthProvider,signInWithPopup,signInWithCredential,signOut,onAuthStateChanged} from 'firebase/auth';
import {CLIENT,inApp} from './signin.js';
let auth;const K='cp_go';
export const start=(app,cb)=>{auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver});onAuthStateChanged(auth,u=>cb(u?{id:u.uid,n:u.displayName||''}:null));};
const rnd=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function signIn(){
  if(!inApp()){const g=new GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,g);}
  // saved to a home screen: a separate Google window can get stuck there, so the whole page goes to Google and comes back
  const raw=rnd(),state=rnd();localStorage.setItem(K,JSON.stringify({raw,state}));
  location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:CLIENT,redirect_uri:new URL('./',location.origin+location.pathname).href,response_type:'id_token',scope:'openid email profile',nonce:await sha(raw),state,prompt:'select_account'});}
// back from Google. Only an answer to the question this device asked counts
export async function finish(h){const s=JSON.parse(localStorage.getItem(K)||'null');localStorage.removeItem(K);if(!s||h.get('state')!==s.state)throw new Error('state');if(h.get('error'))return;await signInWithCredential(auth,new OAuthProvider('google.com').credential({idToken:h.get('id_token'),rawNonce:s.raw}));}
export const leave=()=>signOut(auth);
