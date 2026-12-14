const assert=require('node:assert/strict'), match=require('../server/generated')
for(let diff=0;diff<3;diff++){
 let m=match(Array.from({length:6},(_,id)=>({id:'p'+id,skin:id})),{diff,ff:false})
 let [a,b]=m.players
 for(let q of m.players)assert(m.free(q.x,q.y,q.z))
 for(let i=0;i<65;i++){
 m.input(a.id,{k:'move',v:[0,1,0,0,1,0,i],hp:800,x:99})
 m.input(b.id,{k:'move',v:[0,1,Math.PI,0,1,0,i]})
 m.tick(1/30)
 assert(Math.hypot(a.x-b.x,a.z-b.z)>=.45)
 }
 assert.equal(a.hp,100)
 m.e.vanishAt=999;m.g.t=200;Object.assign(a,{x:0,y:0,z:9,in:[0,0,0,-.12,0,0,0],bag:[9,10],counts:{9:1,10:1},cell:1})
 Object.assign(m.e,{x:0,y:0,z:7,stun:0})
 m.input(a.id,{k:'use',i:9});m.tick(1/30)
 assert.equal(a.cell,0);assert.equal(m.e.stun-m.g.t,30-5*diff)
 for(let i=0;i<(30-5*diff)*30-1;i++)m.tick(1/30)
 assert.equal(m.e.state,'stun')
 m.input(a.id,{k:'reload'});m.tick(1/30);m.tick(1/30)
 assert.equal(m.e.state,'recover');assert.equal(a.cell,1);assert.equal(a.counts[10],0)
 assert(!m.e.gone)
 let start=performance.now(),bytes=0
 for(let i=0;i<600;i++){m.tick(1/30);if(i%2===0)bytes+=JSON.stringify(m.snapshot()).length}
 console.log('six players / difficulty',diff,'mean ms/tick including snapshot samples',((performance.now()-start)/600).toFixed(3),'mean full snapshot chars',Math.round(bytes/300))
}
console.log('PASS world')
