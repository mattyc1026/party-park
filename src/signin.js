// the public ID Google knows the game by. Sign in from the home screen app stays off until Google has the game's address on its list (HOME)
export const CLIENT='610354427903-hsf15r33cnq5ig2lphk271236ralinp9.apps.googleusercontent.com',HOME=false;
export const inApp=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
