const assert=require('node:assert/strict'),match=require('../server/generated')
const m=match(Array.from({length:6},(_,i)=>({id:String(i),skin:i})),{diff:1,holiday:true})
m.g.entry=0
assert.equal(m.homes.length,18)
for(let a of m.homes){
 const {x,z,two,i}=a,k=two?-1:i%2?1:-1
 let entry=m.doors.find(b=>b.x===x&&b.z===z+5),hall={x,y:0,z:z+2},street={x,y:0,z:z+6}
 assert(entry)
 for(let v of [hall,{x:x+3*k,y:0,z:z-1.5},...(two?[{x,y:3,z:z-2}]:[])]){
 assert(m.free(v.x,v.y,v.z),'blocked '+JSON.stringify(v))
 for(let [p,q] of [[v,street],[street,v]]){
 let r=m.path(p,q)
 assert(r.length&&r.at(-1).y===q.y&&r.some(b=>b.x===x&&b.z===entry.z),'path '+i+' '+JSON.stringify(q))
 }
 }
 for(let type of ['switch','ward','tv','light'])assert(m.objs.some(o=>Math.abs(o.x-x)<5&&Math.abs(o.z-z)<5&&o.type===type))
}
console.log('PASS 18 houses, both directions including upper floors',m.grid.length,'nodes')
let [a,b]=m.players
Object.assign(a,{x:13.2,y:0,z:.59,in:[0,0,Math.PI,-.5,0,0,1]})
m.input(a.id,{k:'interact'});m.tick(1/30)
assert(a.ride&&m.g.bikes[0].owner===a.id,'mount')
for(let i=0;i<25;i++){m.input(a.id,{k:'move',v:[0,1,Math.PI,0,0,0,i]});m.tick(1/30)}
assert(a.motion==='BICYCLE_RIDING'&&a.gait===0&&a.pedal===m.g.bikes[0].spin*.39&&a.speed<7.61)
assert(a.z>2&&m.g.bikes[0].spin<0)
m.input(a.id,{k:'interact'});m.tick(1/30)
assert(!a.ride&&!m.g.bikes[0].owner)
console.log('PASS cycling')
Object.assign(b,{x:27.92,y:0,z:-21.5});m.input(b.id,{k:'code',i:'1234'});m.tick(1/30)
m.g.unit={stage:'wait',t:-54,eta:0,team:[]}
let costs=[],bytes=0,full=0
for(let i=0;i<900;i++){
 let t=performance.now()
 m.tick(1/30)
 if(i%2===0)bytes+=JSON.stringify(m.snapshot()).length
 costs.push(performance.now()-t)
 if(m.g.unit?.team.length===2&&m.g.gate&&m.g.beast.out)full++
}
assert(full>0)
for(let diff=0;diff<=2;diff++){
 let game=match([{id:'1'},{id:'2'}],{diff,holiday:true}),v=game.players[0]
 game.g.t=10;game.g.gate=1;game.g.beast={x:0,y:0,z:10,out:true,rot:0,attack:0,step:0,stun:0,next:0}
 Object.assign(v,{x:0,z:13,y:0,bag:[9],counts:{9:1},cell:1,in:[0,0,0,-.13,0,0,1]})
 game.input('1',{k:'use',i:9});game.tick(1/30)
 let bear=game.g.beast
 assert(Math.abs(bear.stun-bear.fell-[20,18,15][diff])<1e-6)
 let z=bear.z;for(let i=0;i<420;i++)game.tick(1/30)
 assert.equal(bear.z,z);assert.equal(v.cell,0)
}
console.log('PASS White Fury immobilization on 3 difficulties')
console.log('30s six-player simulation, overlapping NPC ticks',full,'mean ms',costs.reduce((a,b)=>a+b)/900,'p95',costs.sort((a,b)=>a-b)[855],'full snapshot chars',Math.round(bytes/450))

