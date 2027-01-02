// Party Park: says in plain words what just happened, why, and what it did to each player
import {B,NODES,START} from './board.js';import {ITEM,holeAt,ring} from './engine.js';import {SPECIAL} from './closet.js';
const at=x=>x&&typeof x==='object'?x[B.id]??x._:x;
// {p} the player it is about, {o} the other one, {b} whoever set it. {p's} is "your" or "Sizzle Puff's"
const T={
 ball:e=>e.l.length>1?['Multiball!','Two steel balls came through.']:['The steel ball!','The steel ball came through.'],
 bounce:()=>['Bumpers!','{p} bounced off the bumpers.'],target:e=>e.win?['Jackpot!','{p} lit the last target and won the jackpot.']:['Target hit!','{p} lit up target '+e.n+' of 3.'],
 plunge:e=>e.bad?['Tilt!','{p} pulled too hard and tilted the table.']:e.k==='flip'?['Flippers!','{p} got launched by a flipper.']:['The plunger!','{p} got launched.'],smack:()=>['Flippers!','{p} flipped {o} back to the start.'],
 spec:e=>[SPECIAL[e.k][0]+'!',{mag:'{p} switched on the magnet for 3 turns.',bub:'{p} got inside a bubble.',skate:'{p} got a second roll this turn.',coup:'{p} got half off the next star.',flip:e.ok?'{p} flipped the coin and doubled up.':'{p} flipped the coin and lost half.',tip:'Everyone tipped {p}.',pig:'{p} got a Piggy Bank that pays for 4 turns.',clov:'Red spaces pay {p} from now on.',foam:'{p} is playing the next minigame for double.',buzz:'{p} hit the buzzer. It\'s showtime!',glove:'{p} got a hand in {o}\'s pocket.',swap:'{p} and {o} traded places.',even:'{p} and {o} split their tickets down the middle.',stink:'{p} stunk up the whole board.',party:'Everyone swapped places.',box:{star:'{p} found a star inside.',items:'{p} found items inside.',skunk:'{p} found a skunk inside.'}[e.o]||'{p} found tickets inside.'}[e.k]],
 multi:()=>['Multiball!','Balls bounced all over the table.'],tilt:()=>['Tilt!','The whole table tipped.'],dbl:()=>['Double tickets!','Plus spaces pay double for 3 turns.'],magnet:()=>['Magnet!','The magnet pulled everyone to {o}.'],coins:()=>['Prize drop!','Everyone caught tickets.'],
 idol:e=>e.k==='steal'?['Idol stolen!','{p} took the golden idol from {o}.']:['The golden idol!','{p} picked up the golden idol.'],
 boulder:e=>['The boulder!',(e.by?'{b} rolled the boulder at {o}.':'The boulder came through, chasing {o}.')+(e.got?' The idol is back on the pyramid.':'')],
 bridge:e=>e.k==='fix'?['Bridge fixed!','The rope bridge is back up.']:['The bridge snapped!','The rope bridge broke under {p}.'],
 dart:e=>['Darts!',e.m0?'{p} set off the darts.':'{p} set off the darts.'],urn:e=>['The urns!',{gold:'{p} found gold.',item:'{p} found an item.',snake:'{p} found snakes.'}[e.k]],
 monkeys:()=>['Monkeys!','Monkeys took tickets from everyone.'],eclipse:()=>['Eclipse!','Everyone gets their next star for half price.'],cavein:()=>['Cave in!','The ground caved in.'],flood:()=>['Flood!','The river flooded.'],
 caught:()=>['Caught!','The kid saw {p} move.'],claw:e=>e.k==='grab'?['The claw!','{p} used the claw on {o}.']:['The claw!',e.win?'{p} won a prize.':'{p} dropped the prize.'],
 army:()=>['Toy soldiers!','{p} sent the soldiers after everyone.'],crank:e=>['Jack in the box!',{far:'{p} got launched ahead.',gift:'{p} got a present.',boo:'{p} got scared back.'}[e.k]],
 blocks:()=>['Falling blocks!','The block tower fell over.'],puppy:()=>['The puppy!','The puppy ran off with {o}.'],vacuum:()=>['Vacuum cleaner!','The vacuum came through.'],toyrain:()=>['Toy box!','Everyone caught tickets.'],cars:()=>['Car race!','{o} won the race.'],
 trapHit:e=>e.k==='coaltrap'?['Banana Peel!','{p} stepped on a Banana Peel that {b} left there. {b} got the tickets.']:['Bubble Gum Trap!','{p} got stuck in Bubble Gum that {b} left there.'],
 link:e=>e.up?[{manor:'Secret passage!',_:'Beamed up!'},{manor:'{p} took a secret passage to the floor above.',_:'{p} rode a light beam up to a higher ring.'}]:[{manor:'Trapdoor!',_:'Down the tube!'},{manor:'{p} fell through a trapdoor to the floor below.',_:'{p} slid down a tube to a lower ring.'}],
 train:e=>['Runaway coaster!',e.p?(e.stay?'{p} sent the runaway coaster through.':'{p} rode the runaway coaster to the other station.'):'The runaway coaster came through.'],
 sleigh:()=>['Balloon ride!','{p} floated off in a balloon.'],
 swap:()=>[{manor:'The Haunted Mirror!',temple:'The Moon Mirror!',toys:'The Dress Up Trunk!',_:'The Crystal Ball!'},'{p} traded places with {o}.'],
 caramel:e=>[{space:'Alien slime!',manor:'Cobwebs!',dino:'Tar pit!',temple:'Quicksand!',toys:'Yarn!',_:'Stuck in syrup!'},e.by?'{b} threw it at {p}.':'{p} got stuck in it.'],
 freeze:()=>['Stuck in a bubble!','{p2} got trapped in a bubble.'],
 cannon:e=>e.k?['Tractor beam!','{p} rode the tractor beam up.']:[{kitchen:'The Toaster!',toys:'The Toy Cannon!',cove:"The Ship's Cannon!",_:'Human Cannonball!'},'{p} got launched ahead.'],
 spin:()=>[{manor:'Ghost parade!',kitchen:'The Blender!',dino:'Dust devil!',_:'Tilt and Twirl!'},'{p} spun it, and everybody moved to the next player\'s space.'],
 slide:e=>e.k==='top'?['Down the treasure slide!','{p} bought the big treasure and slid back to the start.']:[{pinball:'The ramp!',toys:'Race track!',_:'Water slide!'},{pinball:'{p} took the ramp.',toys:'{p} raced down the track.',_:'{p} took the slide.'}[B.id]||'{p} took the slide.'+(e.g?' It knocked tickets out of whoever was at the bottom.':'')],
 bliz:()=>['Storm at sea!','{p} called up a storm that blew everyone else back.'],
 yeti:e=>e.o===e.p?['The Kraken!','The Kraken took tickets from {p}.']:['The Kraken!','The Kraken stole from {o} and gave it to {p}.'],
 aurora:()=>['Pirate feast!','{p} found the feast.'],
 river:()=>['The sink!','{p} pulled the plug and rode the water out, along with everyone in the sink.'],
 flip:()=>['Everything flipped!','{p} pulled the lever and flipped every passage and trapdoor.'],
 dig:e=>['Buried treasure!',{chest:'{p} dug up a chest.',item:'{p} dug up an item.',crab:'{p} dug up an angry crab.',star:'{p} dug up a star!'}[e.k]],
 geyser:()=>[{midway:'Ferris wheel!',temple:'Vine swing!',_:'Geyser!'},{temple:'{p} swung across on a vine.',midway:'{p} rode the wheel over the top.',_:'{p} rode the geyser across.'}],
 house:e=>e.win?['The star was in there!','{p} opened the right cookie jar.']:['Empty jar!','{p} opened a jar with no star in it.'],
 wave:e=>e.ok?["Surf's up!",'{p} caught a good wave.']:['Shark!','{p} met a shark.'],
 worm:e=>['Wormhole!',['The wormhole threw {p} back to the start.','The wormhole dropped {p} at another spot up the tower.','The wormhole dropped {p} at another spot up the tower.'][e.k]],
 rkt:e=>e.up?['Blast off!','{p} fired a rocket and rode it up a ring.']:['Rocket strike!','{p} fired a rocket at {o}, knocked {o2} down and took the tickets.'],
 zap:e=>e.ok?['Laser grid!','{p} dove through clean and grabbed the prize.']:['Laser grid!','{p} dove through and got zapped.'],
 hook:()=>['Tractor beam!','{p} beamed {o} down to the same space.'],
 jack:()=>['Launched!','{p} hit a bad space and got thrown back to the start.'],
 snap:()=>['Caught!','{p} got caught. {p} will miss the next turn.'],
 skip:()=>['Turn skipped','{p} is sitting this turn out.'],
 miss:e=>['Missed the jump!','{p} jumped off with nothing underneath.'+(e.d?'':' With no tickets to pay, {p} will miss a turn.')],
 fall:e=>['Back down!',e.no?'{p} passed on the star and fell back to the start.':'{p} reached the star without enough tickets and fell back to the start.'],
 shake:()=>['Star bought!','{b0} bought the star, and everyone went back to the start.'],
 starmove:()=>['Star bought!','{b0} bought the star. It moved to a new space.'],
 thief:e=>['Stolen!',e.w==='star'?'{p} paid 30 tickets and stole a star from {o}.':'{p} sent the raccoon to rob {o}.'],
 k:e=>['The ringmaster!',{lose:'{p} landed on his space and lost 10 tickets.',half:'{p} landed on his space and lost half of everything.',share:'{p} landed on his space and had to share with everyone.',start:'{p} landed on his space and got sent back to the start.',star:'{p} landed on his space and lost a star.',items:'{p} landed on his space and lost every item.',all:'{p} landed on his space, so everyone had to pay 5 tickets.',nice:'{p} landed on his space, but he was in a good mood and paid 10 tickets.'}[e.o]],
 // the six dangers
 haunt:e=>({new:['A ghost is loose!','The ghost is following {p}.'],take:['Haunted!',e.bye?'The ghost stole from {p} one last time and floated away.':e.d?'The ghost stole tickets from {p}.':'{p} had no tickets left, so the ghost dragged {p2} back.'],pass:['Passed it on!','{p} walked past {o}, so the ghost follows {o} now.']}[e.k]),
 guard:e=>({won:['The Kraken is beaten!','{p} fought the Kraken and won. The star is half price for {p2}.'],lost:['The Kraken wins!','{p} fought the Kraken for the star and got thrown off.'],back:['The Kraken is back!','The Kraken came back to the star.']}[e.k]),
 hunt:e=>({new:['The T. rex is hunting!','The T. rex is after {p}.'],safe:['Outran it!','{p} got away from the T. rex.']}[e.k]),
 rex:e=>e.any?['Chomp!',e.by?'{b} set the T. rex on {o}, and it bit.':'The T. rex came through, chasing {o}.']:['Missed!','The T. rex chased {o} and missed.'],
 hole:e=>e.one?['Into the black hole!','{p} landed in the black hole.']:['The black hole!','The black hole swallowed part of the tower.'],
 // things that happen to the whole board
 belt:()=>['Conveyor belt!','The conveyor belt moved.'],
 erupt:()=>['Volcano!','The volcano erupted.'],
 season:e=>e.thaw?['High tide!','The tide came in.']:['Low tide!','The tide went out and left treasure chests on the beach.'],
 lights:e=>e.on?['Lights on!','The lights came back on.']:['Lights out!','The lights went out'+(e.sw?', and two players got swapped in the dark.':'.')],
 parade:()=>['The parade!','The parade came through.'],
 herd:()=>['Stampede!','The dinosaurs came through.'],
 bump:()=>['Bumper cars!','Everyone got bumped.'],
 sneeze:()=>['The giant sneezed!','The giant blew everyone around.'],
 jackpot:e=>['Jackpot draw!',e.w?'{w} won the whole pot.':'Nobody placed a bet.'],
 balloons:()=>['Balloon drop!','Everyone caught tickets.'],
 popcorn:()=>['Popcorn!','Everyone caught tickets.'],
 eggs:()=>['Egg drop!','Everyone caught tickets.'],
 fleet:()=>['Treasure ship!','Everyone caught tickets.'],
 shower:()=>['Star shower!','Everyone caught tickets.'],
 kraken:()=>['The Kraken!','The Kraken grabbed {o} and shook out some tickets.'],
 giant:()=>['The giant got hungry!','The giant grabbed {o} and shook out some tickets.'],
 whirl:()=>['Whirlpool!','The whirlpool mixed everybody up.'],
 ghosts:()=>['Ghost ball!','The ghosts mixed everybody up.'],
 quake:()=>['Earthquake!','The earthquake mixed everybody up.'],
 broad:()=>['Pirate attack!','The pirates fired their cannons.'],
 pan:()=>['The pan flipped!','The pan flipped over.'],
 trapfl:()=>['The floor gave way!','Part of the floor fell in.'],
 floors:()=>['The mansion moved!','The floors traded places.'],
 purse:()=>['Ghost thieves!','The ghosts swapped tickets between {o} and {w}.'],
 jars:()=>['Fresh cookie jars!','The cookie jars got filled back up.'],
 dactyl:()=>['Pterodactyl!','The pterodactyl carried {o} close to the star.'],
 meteor:()=>['Meteor shower!','The meteors came through.'],
 zerog:()=>['Zero gravity!','Everyone floated up.'],
 warp:()=>['Warp speed!','Everybody rolls two dice for 3 turns.'],
 ufo:e=>e.o?['Alien abduction!','The aliens swapped {o} and {w}.']:['Alien visit!','The aliens left tickets.'],
 surge:()=>['Star surge!','The star counts as 2 stars for 3 turns.'],
 spinr:()=>['Spinning rings!','The rings spun around.'],
};
// spaces between two spots: ahead is plus, back is minus
// counted on the whole map, so a path the tide or the lava just closed doesn't turn a step back into a long way ahead
const steps=(a,b)=>{if(a===b)return 0;const q=[[a,0]],s=new Set([a]);while(q.length){const[n,d]=q.shift();for(const m of NODES[n].next){if(s.has(m))continue;if(m===b)return d+1;s.add(m);q.push([m,d+1]);}}return 99;};
const gap=(a,b)=>{const f=steps(a,b),k=steps(b,a);return f>=99&&k>=99?0:f<=k?f:-k;};
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
// what the card shows. me is the player on this screen, nm gives a name
export function tell(e,me,nm){const x=e.x||{},you=p=>p===me,name=p=>p==null?'Someone':you(p)?'you':nm(p),them=p=>you(p)?'you':'them';if(e.k==='rex')x.any=e.rows.length;
  let[t,w]=(T[e.k]||(()=>['Something happened','']))(x);t=at(t);w=at(w)||'';const pp=e.k==='freeze'?x.o:x.p;
  w=w.replace(/\{(p2|o2|b0|p|o|b|w)\}/g,(_,k)=>k==='p2'?(e.k==='freeze'?name(pp):them(pp)):k==='o2'?them(x.o):name({p:pp,o:x.o,b:x.by,b0:e.by,w:x.w}[k]));
  // "you" reads better with its own verbs
  w=w.replace(/\byou is\b/gi,'you are').replace(/\byou was\b/gi,'you were').replace(/\byou, who was\b/gi,'you, since you were').replace(/\byou, who were\b/gi,'you, since you were');
  w=w.replace(/(^|[.!?] )([a-z])/g,(m,a,b)=>a+b.toUpperCase()).replace(/T\. Rex/g,'T. rex');
  const rows=e.rows.map(([p,o0,o1,s0,s1,a,b,g,l,k])=>{const n=[];if(a!==b){const d=gap(a,b);n.push(b===START?(['parade','herd','pan','cannon'].includes(e.k)&&d>0?'Ahead to the start':'Back to the start'):e.k==='dactyl'||e.k==='sleigh'&&x.d<0?'Now right by the star':e.k==='train'&&p===x.p?'Now at the other station':'Moved');}
    for(const i of g)n.push('Got '+ITEM[i].n);for(const i of l)n.push('Lost '+ITEM[i].n);if(k)n.push(k==='s'?'Next roll is 1 to 3':'Slow for 3 turns');return{p,you:you(p),notes:n,orn:o0!==o1?[o0,o1]:null,st:s1-s0,from:a,to:b,dir:a===b?0:Math.sign(b===START?-1:gap(a,b))};});
  rows.sort((a,b)=>b.you-a.you);return{title:t,why:cap(w),rows:e.k==='shake'?rows.filter(r=>r.you||r.orn||r.st):rows};}
// ---- tap any space to see what it does
const TIP={bump:['Bumper','Bounce around the board for 4 tickets a bounce.'],flip:['Flippers','Launch yourself to either side, or flip another player back to the start.'],plung:['Plunger','Launch yourself ahead. Full power goes 16 spaces, but sometimes it tilts.'],targ:['Target','Pays 4 tickets. Whoever lights the third one wins 30.'],dart:['Pressure plate','Hit everyone nearby with darts and take 7 tickets from each.'],urn:['Urns','One has gold, one has an item, one has snakes.'],totem:['Stone totem','Roll the boulder at another player.'],claw:['Claw machine','Grab another player and drop them far from the star, or try for a prize.'],wind:['Wind up key','Add 4 to your next 3 rolls, or tangle someone in yarn.'],army:['Toy soldiers','Take 4 tickets from everyone.'],crank:['Jack in the box','Could launch you ahead, give you a present, or scare you back.'],g:['Plus space','Get 3 tickets, and sometimes a surprise prize.'],r:['Minus space',{kitchen:'Lose 3 tickets. It also feeds the giant, so he gets hungry slower.',_:'Lose 3 tickets.'}],k:['The Ringmaster','He does something to you, usually bad. You can pay him 8 tickets to leave you alone.'],up:[{manor:'Secret passage',_:'Light beam'},{manor:'Land here to go up a floor. Walking past, it costs 5 tickets.',_:'Land here to go up a ring. Walking past, it costs 5 tickets.'}],dn:[{manor:'Trapdoor',_:'Tube'},'Pay 5 tickets to hold on, or drop down.'],gift:['Prize','A free item or 5 to 12 tickets.'],thief:['Raccoon','Steal tickets from anyone, or pay 30 to steal a star.'],mini:['Minigame','Starts a minigame right away.'],wheel:['Prize wheel','Spin for tickets, an item or even a star.'],shop:['Gift shop','Buy an item as you walk by.'],train:['Coaster station','Ride the coaster to the other station, or send it at whoever is near the track.'],sleigh:['Balloon ride','Float somewhere random, or pay 10 tickets to land near the star.'],globe:[{temple:'Moon Mirror',toys:'Dress Up Trunk',manor:'Haunted Mirror',_:'Crystal Ball'},'Trade places with any player.'],spin:[{manor:'Ghost Parade',kitchen:'Blender',dino:'Dust Devil',_:'Tilt and Twirl'},'Move everybody one player around.'],cannon:[{toys:'Toy Cannon',kitchen:'Toaster',cove:"Ship's Cannon",_:'Human Cannonball'},'Launch yourself 5, 10 or 15 spaces ahead.'],gey:[{temple:'Vine swing',midway:'Ferris wheel',_:'Geyser'},'Ride it across the board.'],
 caramel:[{temple:'Quicksand',dino:'Tar pit',_:'Syrup'},'Smaller rolls for 3 turns. Pay to get out, or pay more to put someone else in it.'],wrap:['Cobwebs','Smaller rolls for 3 turns. Pay to get out, or pay more to put someone else in it.'],poi:['Alien slime','Smaller rolls for 3 turns. Pay to get out, or pay more to put someone else in it.'],slide:[{pinball:'Ramp',toys:'Race track',_:'Water slide'},'Slide to the other end and knock tickets out of anyone there.'],bliz:['Storm','Blow everyone else back 9 spaces, or slow down the leader.'],yeti:['The Kraken','Rob the leader, or pay 5 tickets to move the star.'],aurora:['Pirate feast','Pick tickets, an item, or a half price star.'],river:['The sink','Ride the water out with everyone in it, or take 6 tickets.'],house:['Cookie jar','Pay 12 tickets to look inside. One jar has the star.'],lever:['Rusty lever','Flip every passage and trapdoor, or take 5 tickets.'],dig:['Buried treasure','Pay 4 tickets to dig deep: a chest, an item, a crab or a star.'],meat:['Meat','Send the T. rex after another player.'],chest:['Treasure chest','An item or 8 to 15 tickets.'],gem:['Crystal','Worth 10 tickets.'],wave:['Surf','Catch a wave 9 spaces ahead, or meet a shark that sends you back 8.'],worm:['Wormhole','Could throw you up 1 or 2 rings, or all the way back to the start.'],rkt:['Rocket','Ride it up a ring, or fire it at another player.'],bulb:['Laser grid','Dive through for 12 tickets. It works 6 times out of 10.'],cane:['Tractor beam','Pull another player down to you, or ride it up.'],snap:['Trap','You miss your next turn.'],jack:['Launcher','Throws you back to the start.'],void:['Black hole','Costs 5 tickets and throws you out higher up.'],dark:['Lights out','You cannot see what this space is until the lights come back.'],hot:['Lava','This side of the valley is covered in lava right now.'],king:['The star','Costs 10 tickets.'],tree:['Prize pile','Take everything in the pot.']};
export const tip=t=>{const q=TIP[t];return q?q.map(at):null;};
export const ITIPS={slow:mx=>`Slowed down: rolls 1 to ${mx}`,wd:n=>`Two dice for ${n} more ${n>1?'turns':'turn'}`};
// the danger on this board, for the corner of the screen
export function danger(S,nm){switch(B.id){
  case 'midway':return S.tr===1?['Coaster next turn!',2]:S.tr?['Coaster in '+S.tr+' turns',1]:null;
  case 'cove':return S.kg?['Kraken gone for '+S.kg+(S.kg>1?' turns':' turn'),0]:['Kraken on the star',1];
  case 'manor':return S.gh?['Ghost on '+nm(S.gh.p),2]:null;
  case 'kitchen':return S.gd===1?['The giant grabs someone next turn!',2]:S.gd?['Hungry giant in '+S.gd+' turns',1]:null;
  case 'dino':return S.hunt?['T. rex hunting '+nm(S.hunt.p),2]:null;
  case 'pinball':return S.bt===1?['Ball next turn!',2]:S.bt?['Ball in '+S.bt+' turns',1]:null;
  case 'temple':{const k=Object.keys(S.cal||{}).map(Number).some(x=>x===S.round+1&&S.cal[x]==='own');return k?['Boulder next turn!',2]:S.id?.p?[nm(S.id.p)+' has the idol',1]:['Idol on the pyramid',1];}
  case 'toys':return S.kid?['The kid is watching!',2]:S.kd===1?['Kid next turn!',2]:S.kd?['Kid in '+S.kd+' turns',1]:null;
  case 'space':{const n=holeAt(S)-S.round;if(n>S.turns)return null;return n>0?['Black hole in '+n+(n>1?' turns':' turn'),n<3?1:0]:Object.keys(S.cal||{}).some(x=>+x===S.round+1&&S.cal[x]==='own')?['The black hole grows next turn!',2]:['Black hole at the bottom',1];}}return null;}
