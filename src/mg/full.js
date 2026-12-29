// Open Wide: donuts the mouth has to eat, by how many are throwing.
// A thrower who sends less than one every couple of seconds brings the number down, so holding on to a donut never helps.
// done is how many each of them has thrown, t how much of the 30 seconds has gone by
export const FULL=(n,done,t=30)=>Math.round([11,11,16,21,24,26,28,30][Math.min(7,n)]*done.reduce((a,c)=>a+Math.min(1,Math.max(0,c)*(1.62+n*.09)/30+(30-t)/30),0)/n);
// Lost in the Crowd: bells the group has to ring between them
export const BELLS=n=>[3,3,3,5,6,7,8,9][Math.min(7,n)];
