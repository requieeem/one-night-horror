const assert=require('node:assert/strict')
process.env.PORT='3195'
const {app,rooms}=require('../server/start')
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function open(){
 let w=new WebSocket('ws://127.0.0.1:3195/ws',{headers:{Origin:'http://localhost:3195'}})
 await new Promise((yes,no)=>{w.onopen=yes;w.onerror=()=>no(Error('socket'))})
 let history=[]
 w.onmessage=a=>{let q=JSON.parse(a.data);if(q.k==='snap')q.objects??=w.snap?.objects;history.push(q);w[q.k]=q}
 w.post=(k,o)=>w.send(JSON.stringify({...o,k,vsn:31}))
 w.until=async f=>{for(let i=0;i<300;i++){if(f(w))return;await wait(20)}throw Error('timeout '+history.slice(-3).map(q=>q.k))}
 return w}
async function test(){
 let c=await open();c.post('create',{max:6,diff:1,ff:true});await c.until(c=>c.joined)
 let code=c.joined.code;assert.match(code,/^[0-9A-Z]{6}$/)
 let list=[c]
 for(let i=1;i<=5;i++){let q=await open();q.post('join',{code,skin:i});await q.until(q=>q.joined);list.push(q)}
 let extra=await open();extra.post('join',{code});await extra.until(q=>q.error?.reason==='full');extra.close()
 let b=list[1];b.post('chat',{body:'hello'});await c.until(c=>c.chat?.body==='hello')
 b.post('start');await wait(120);assert(!c.snap)
 for(let q of list)q.post('ready')
 await c.until(c=>c.room.list.length===6&&c.room.list.every(x=>x.ready))
 c.post('start');await c.until(c=>c.snap);let m=rooms.get(code).game
 c.post('dial',{id:m.players[1].id});await b.until(q=>q.snap?.players[1].callState)
 b.post('acceptCall');await c.until(q=>q.snap.players[0].callState?.active)
 c.post('phrase',{i:17});await b.until(q=>q.snap.players[1].callState?.history[0]?.[1]===17)
 assert(!list[2].snap.players.some(x=>x.callState))
 b.post('hangup');await c.until(q=>!q.snap.players[0].callState)
 console.log('PASS private call')
 assert.equal(c.snap.players.length,6);assert.equal(new Set(c.snap.players.map(v=>v.skin)).size,6)
 c.post('move',{v:[0,1,Math.PI,0,0,0,5]});await wait(230)
 assert(m.players[0].z>4);c.post('move',{v:[0,0,0,0,0,0,6]})
 await wait(220);assert(b.snap.players[0].z>4)
 const [x,y]=m.players;let place=(p,x,z,yaw=0)=>{Object.assign(p,{x,y:3,z,yaw,pitch:0,in:[0,0,yaw,0,0,0,2],next:0})}
 place(x,-3.65,3,Math.PI/2);x.in[3]=-.31;m.players[3].z=1.8
 c.post('interact',{i:0});await c.until(q=>q.snap.objects.some(v=>Array.isArray(v)&&v.length===6&&v[0]>.9));await wait(120)
 assert(c.snap.objects.some(v=>Array.isArray(v)&&v.length===6&&v[0]>.9));assert(b.snap.objects.some(v=>Array.isArray(v)&&v.length===6&&v[0]>.9))
 place(x,-4.7,3.2);place(y,-4.7,4.2)
 let o=m.loot.find(o=>o.i===1);Object.assign(o,{x:-4.7,y:4.62,z:3.7});x.in[2]=Math.PI
 c.post('interact');b.post('interact');await wait(160)
 assert.equal(+!!x.counts[1]+ +!!y.counts[1],1)
 let owner=x.counts[1]?c:b,other=owner===c?b:c
 await wait(220);owner.post('give',{i:1,id:other.joined.id});await wait(250);assert.equal(m.players[list.indexOf(other)].counts[1],1)
 place(x,-4.7,3.2,Math.PI);x.counts[9]=1;x.bag.push(9);x.cell=1;y.hp=25
 m.g.t=6;c.post('use',{i:9});await wait(250);assert.equal(y.hp,25);assert.equal(x.cell,1)
 place(x,5,13,Math.PI);place(y,5,14);x.y=y.y=0
 c.post('use',{i:9});await wait(250);assert(y.down);assert(!x.cell)
 let previous=c.joined;c.close();await wait(130);c=await open();c.post('reconnect',previous);await c.until(q=>q.snap)
 assert.equal(c.joined.id,previous.id);assert.equal(c.snap.players[0].cell,0)
 await wait(700);c.post('help',{id:y.id});await c.until(q=>q.snap.players[1].hp>0);assert(x.friend)
 assert(y.used)
 const join2=b.joined;b.close();await wait(160);let guest=await open();guest.post('reconnect',join2);await guest.until(w=>w.snap)
 assert(guest.snap.players[1].used)
 place(x,0,10);x.y=0;await c.until(q=>q.snap.players[0].service)
 if(x.ring){console.log('incoming before dispatch');c.post('answer',{i:0});await c.until(q=>!q.snap.players[0].ring)}
 assert(!x.callState&&!x.ring);c.post('sos')
 await guest.until(w=>w.snap.state.unit?.stage==='dial')
 let callTime=m.g.unit.t
 let auth=c.joined;c.close();await wait(140);c=await open();c.post('reconnect',auth);await c.until(q=>q.snap)
 assert.equal(c.snap.state.unit.t,callTime)
 m.g.t=m.g.unit.eta-.08
 await c.until(w=>w.snap.state.unit?.team.length===2)
 await guest.until(w=>w.snap.state.unit?.team.length===2)
 assert.equal(c.snap.state.unit.t,guest.snap.state.unit.t)
 y.down=m.g.t+.06;y.hp=0;await wait(240);assert(guest.snap.players[1].dead)
 assert(!m.e.gone);m.g.t=1440;await c.until(q=>q.snap.ended===1)
 const host=[c,guest,...list.slice(2)].find(u=>u.joined.id===c.room.host);host.post('return');await c.until(q=>!q.room.playing);assert(!rooms.get(code).game);host.post('handover',{id:guest.joined.id});await c.until(q=>q.room.host===guest.joined.id); console.log('PASS rematch lobby, host transfer');
 for(let u of [c,...list.slice(2)])u.post('ready');await guest.until(q=>q.room.list.every(m=>m.id===q.room.host||m.ready));guest.post('start');await guest.until(q=>q.snap.state.t<2);assert(rooms.get(code).game!==m);console.log('PASS second match')
 console.log('PASS six, lobby, chat, authority, movement, doors, pickup race, give, outdoor PvP, reconnect, patrol, revive, death, dawn')
 process.exit(0)}
test().catch(e=>{console.error(e);process.exit(1)})




