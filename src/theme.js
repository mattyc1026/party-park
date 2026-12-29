// Two whole games in one: Party Park, and the Christmas version. Both use the same rules and the same picture slots
import {CHARS,BIG} from './names.js';
export const LISTS={park:['frog','cat','cactus','drake','djbot','parrot','mermaid','diva','disco','derby','possum','guac','sloth','afro','flam'],xmas:CHARS.slice()};
// the order the start screen shows them in
export const SHELF=['cat','cactus','diva','djbot','drake','mermaid','parrot','guac','afro','sloth','frog','disco','derby','flam','possum'];
export const TH={id:'park',park:true,dir:'p/',name:'Party Park'};
const ALIAS={elf:'duck',santa:'ringmaster',snowman:'cat',reindeer:'parrot',princess:'mermaid',nutcracker:'djbot',krampus:'ringmaster',raccoon:'bandit',penguin:'duck'};
export const EXTRAS={park:['ringmaster','bandit','duck'],xmas:['krampus','raccoon','penguin']};
// which picture row a character is on. Helpers such as the elves have a park stand in
export const rowOf=id=>{let i=CHARS.indexOf(id);if(i>=0)return i;const E=EXTRAS[TH.id];i=E.indexOf(id);if(i>=0)return CHARS.length+i;const a=TH.park?ALIAS[id]:Object.keys(ALIAS).find(k=>ALIAS[k]===id);if(a&&a!==id)return rowOf(a);return 0;};
// the same seat in the other game
export const inTheme=id=>{if(CHARS.includes(id))return id;for(const k in LISTS){const i=LISTS[k].indexOf(id);if(i>=0)return CHARS[i%CHARS.length];}return CHARS[0];};
// picks the Christmas or the park version of anything
export const P=(x,p)=>TH.park?p:x;
export const art=f=>TH.dir+f;
const subs=[];export const onTheme=f=>{subs.push(f);f();};
export function setTheme(id){id=id==='xmas'?'xmas':'park';if(TH.id===id&&TH.on)return false;TH.on=1;TH.id=id;TH.park=id==='park';TH.dir=TH.park?'p/':'a/';TH.name=TH.park?'Party Park':'Christmas Party';CHARS.splice(0,CHARS.length,...LISTS[id]);if(typeof document!=='undefined')document.documentElement.dataset.th=id;subs.forEach(f=>f());return true;}
