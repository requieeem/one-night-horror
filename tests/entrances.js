const assert=require('node:assert/strict'),match=require('../server/generated')
let game=match([{id:'alpha'},{id:'beta'}],{diff:0}),v=game.players[0]
game.g.entry=900;game.g.call=game.g.event=1200
function step(n){while(n--)game.tick(1/30)}
function place(x,z,yaw,pitch){Object.assign(v,{x,y:0,z,in:[0,0,yaw,pitch,0,0,1]});step(7)}
function press(i=0){game.input(v.id,{k:'interact',i});step(7)}
let lamps=game.objs.filter(o=>o.type==='light')
for(let a of game.homes){
 let {x,z,i}=a,d=game.doors.find(q=>q.x===x&&q.z===z+5)
 place(x,z+6.55,0,-.32);press(1);assert(d.lock,'lock '+i);press(1);press();step(17);assert(d.a>.95,'open '+i)
 for(let j=0;j<70;j++)game.move(v,0,-.045)
 assert(v.z<z+4,'inside '+i)
 place(x+1,z+3.35,Math.PI,-.19)
 let sw=game.objs.find(q=>q.type==='switch'&&q.x===x+1&&q.z===z+5-.19&&q.y<2)
 assert(sw);press();assert(!lamps[sw.id].on,'switch '+i)
 place(x,z+3.4,Math.PI,0)
 for(let j=0;j<70;j++)game.move(v,0,.045)
 assert(v.z>z+6,'exit '+i)
 if(a.two){
 place(x+4,z+3.55,0,0)
 for(let s of [-1,1]){for(let j=0;j<158;j++)game.move(v,0,.045*s)
 assert.equal(v.y,s===-1?3:0,'stairs '+i)}
 }
}
place(-9.65,-5.32,Math.PI/2,-.12)
game.g.blackout=true;press();assert(!game.g.blackout,'breaker')
console.log('PASS 18 locks, switches, crossings, 5 stairs, breaker')
