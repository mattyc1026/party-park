import {MGS} from './list.js';import {F} from './ffa.js';import {A} from './arenas.js';import {T} from './team.js';import {S} from './solos.js';import {granny} from './chase.js';import {X} from './more.js';import {K} from './park.js';import {J} from './fresh.js';
const M={...F,...A,...T,...S,granny,...X,...K,...J};export const DEF=Object.fromEntries(MGS.map(m=>[m.id,Object.assign(m,{make:M[m.id]})]));
export {MGS};
