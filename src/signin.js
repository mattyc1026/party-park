// the public ID Google knows the game by. HOME turns on sign in from the home screen app
export const CLIENT='610354427903-hsf15r33cnq5ig2lphk271236ralinp9.apps.googleusercontent.com',HOME=true;
export const inApp=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
