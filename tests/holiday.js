const assert=require('node:assert/strict'),match=require('../server/generated')
for(let diff=0;diff<3;diff++){
 const m=match(Array.from({length:6},(_,i)=>({id:String(i),skin:i})),{diff,holiday:diff!==1})
 let [a,b,c]=m.players,g=m.g,e=m.e
 const tick=n=>{while(n--)m.tick(1/30)},act=(v,k,i)=>{m.input(v.id,{k,i});tick(1)}
 assert.equal(m.loot.filter(q=>q.i===9).length,4)
 tick(18);act(a,'sos');assert(!g.unit)
 act(a,'jump');let up=a.up;act(a,'jump');assert(a.up<up&&a.air>0);tick(27);assert.equal(a.air,0)
 Object.assign(a,{x:1,y:0,z:10})
 tick(17);act(a,'sos');assert(g.unit);let r=g.unit
 assert.equal(r.eta-r.t,54);act(a,'sos');assert.equal(g.unit,r)
 g.t=r.t+14;tick(1);assert.equal(r.stage,'wait');assert.equal(r.team.length,0)
 g.t=r.eta-.07;tick(1);assert(!r.team.length)
 tick(2);assert.equal(m.snapshot().state.unit.team.length,2)
 let q=r.team[0],x=q.x;Object.assign(e,{x:x-1,y:0,z:q.z,pause:g.t+5,gone:false,stun:0,vanishAt:999})
 tick(27);assert.equal(r.stage,'clear');assert(Math.abs(e.stun-r.neutral-20)<.00001)
 tick(75);assert.equal(r.stage,'leave');assert.equal(e.x,x-1)
 g.t=r.leave+18;tick(1);assert(!g.unit);assert(Math.abs(g.cool-g.t-180)<.0001)
 act(a,'sos');assert(!g.unit)
 Object.assign(b,{x:26.43,y:0,z:-21.6});tick(9);act(b,'code','1235');assert(b.x<50)
 tick(9);act(b,'code','1234');assert(b.x>50)
 Object.assign(c,{x:26.43,y:0,z:-21.6});act(c,'code','1234');assert(c.x>50&&Math.abs(c.x-b.x)>.5)
 Object.assign(b,{x:70,z:3});tick(41);assert(b.down&&!b.dead)
 Object.assign(c,{x:69,z:3.92,safeLab:true});m.input(c.id,{k:'help',id:b.id});tick(1);tick(82);assert(b.used&&!b.down);assert(!m.snapshot().ended)
 b.z=6;tick(2);b.z=3;tick(41);assert(b.dead&&!b.down)
 g.t=g.cool+1;Object.assign(c,{x:0,y:0,z:12});tick(14);act(c,'sos');assert(g.unit)
 assert.equal(m.snapshot().state.holiday,diff!==1)
 console.log('PASS winter',diff)
}
