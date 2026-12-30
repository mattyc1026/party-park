// test only: a pretend Google account. window.GOOGLE says who is signing in, or which error comes back
let cb;const K='t_user';const tell=()=>{const u=localStorage.getItem(K);cb(u?JSON.parse(u):null);};
export const start=(app,f)=>{cb=f;setTimeout(tell,150);};
export const signIn=async()=>{await new Promise(r=>setTimeout(r,300));const g=window.GOOGLE||{id:'g_matt',n:'Matthew Cunning'};if(g.code)throw Object.assign(new Error(g.code),{code:g.code});localStorage.setItem(K,JSON.stringify(g));tell();};
export const leave=async()=>{localStorage.removeItem(K);tell();};
export const finish=async h=>{if(h.get('error'))return;return signIn();};
