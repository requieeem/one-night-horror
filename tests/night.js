const assert=require('node:assert/strict'), match=require('../server/generated')
for(let diff=0;diff<3;diff++){
 const m=match([{id:'a'},{id:'b'}],{diff,ff:false}),[a,b]=m.players
 const tick=n=>{while(n--)m.tick(1/30)}
 function act(k='interact',i=0){m.input('a',{k,i});tick(1)}
 function place(x,y,z,pitch){Object.assign(a,{x,y,z,in:[0,0,Math.PI/2,pitch,0,0,1]})}
 m.g.entry=60;tick(99);assert(!m.g.blackout);tick(980);assert(m.g.blackout);m.g.entry=8
 const o=m.doors.find(q=>q.x===-2&&q.z===3&&q.y>3)
 o.hits=4
 place(-3.65,3,3,-.31);act();assert(a.repair)
 tick(12);act();assert(!a.repair);tick(10);act();assert(a.repair)
 tick(122);assert.equal(o.repairs,1);assert.equal(o.hits,0)
 o.hits=4;act();assert(!a.repair)
 const item=m.loot.find(q=>q.i===9)
 assert(m.loot.filter(q=>[6,9,10].includes(q.i)).every(q=>q.x>14))
 place(13.8,0,item.z,Math.atan2(item.y-1.62,1.14));tick(9);act()
 assert(item.gone&&a.cell===3-diff)
 place(-4,3,3,0);Object.assign(b,{x:-3,y:3,z:3});tick(12);act('use',9);assert.equal(b.hp,100);assert.equal(a.cell,3-diff)
 tick(20);act('gesture',4);assert.equal(a.gesture,4)
 Object.assign(m.e,{x:-5,y:0,z:3,vanishAt:1,pause:0,stun:0})
 m.g.t=100;for(let v of m.players)v.ring=false
 tick(1);assert(m.e.gone)
 m.g.t=m.e.returnAt+.01;tick(1);assert(!m.e.gone&&m.e.hit>m.g.t)
 for(let v of m.players)assert(Math.hypot(v.x-m.e.x,v.y-m.e.y,v.z-m.e.z)>3.4)
}
console.log('PASS blackout, repair, pickup, indoor protection, emote, return')
