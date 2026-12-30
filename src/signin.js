// the public ID Google knows the game by. Sign in from the home screen app stays off until this is filled in
export const CLIENT='';
export const inApp=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
