const assert=require('node:assert/strict'),match=require('../server/generated')
for(let diff=0;diff<3;diff++){
 let m=match([{id:'a',skin:1},{id:'b',skin:6}],{diff}),[a,b]=m.players,{g,e}=m
 const tick=n=>{while(n--)m.tick(1/30)},act=(v,k,id,i)=>{m.input(v.id,{k,id,i});tick(1)}
 g.call=g.event=999;g.entry=100
 act(a,'dial','b');assert(b.callState);act(b,'hangup');assert.equal(a.result.reason,'declined')
 act(a,'dial','b');assert(!a.callState)
 tick(241);act(b,'blockCall','a');act(a,'dial','b');assert(!a.callState)
 act(b,'blockCall','a');act(b,'dial','a');act(a,'acceptCall')
 act(a,'phrase',null,25);act(a,'phrase',null,24);act(a,'phrase',null,18)
 assert.deepEqual(b.callState.history,[['a',24]])
 m.connected('a',false);assert(!b.callState);m.connected('a',true)
 let at=0
 while(!g.blackout&&g.t<45){tick(1);if(e.state==='POWER_INTERACTION')at++}
 assert(g.blackout&&at>=30&&Math.hypot(e.x+9,e.z+5.5)<.25,'panel')
 let place=(v,x,z,yaw=0)=>Object.assign(v,{x,y:0,z,yaw,pitch:0,in:[0,0,yaw,0,0,0,1]})
 place(e,5,15);place(a,5,14);tick(1);assert.equal(e.state,'confront')
 place(a,5,13,Math.PI);place(b,5,14);place(e,10,16)
 act(a,'use');assert.equal(b.hp,92);act(a,'use');assert.equal(b.hp,92)
 tick(30);place(a,0,0,Math.PI);place(b,0,1);act(a,'use');assert.equal(b.hp,92)
 let probe={x:5,y:0,z:13},bear=g.beast
 Object.assign(bear,{x:5,z:15,rot:0});m.move(probe,0,4);assert(probe.z<14)
 g.unit={eta:g.t-3};probe.x=0;probe.z=13;m.move(probe,0,4);assert(probe.z<15)
 g.unit=null;probe.x=51;probe.z=16;m.move(probe,4,0);assert(probe.x<51.8)
 for(let h of m.homes)assert(!m.wildClear(h.x,h.z))
 let steps=m.beastRoute({x:-12,z:16},{x:12,z:16})
 assert(steps.length>15&&steps.every(s=>m.wildClear(s.x,s.z)))
 let detour=m.beastRoute({x:0,z:-9},{x:0,z:10})
 assert(detour.some(s=>Math.abs(s.x)>9)&&detour.at(-1).z>=9)
 place(e,5,16);place(a,5,13,Math.PI/2)
 g.entry=0;e.state="patrol";e.rot=0;e.listen=0;e.trail=[];a.bob=3.14
 m.input(a.id,{k:'move',v:[0,1,Math.PI/2,0,-1,0,2]});tick(2);assert(!e.trail.length)
 a.bob=3.14;m.input(a.id,{k:'move',v:[0,1,Math.PI/2,0,1,0,3]});tick(2);assert(e.trail.length)
 console.log('PASS calls panel contact fists collision routing hearing',diff)
}

for(let diff=0;diff<3;diff++){
 const m=match([{id:'p'},{id:'other'}],{diff}),{g,e}=m,a=m.players[0]
 g.entry=g.event=g.call=e.stun=900;g.t=10;g.gate=1
 let bear=g.beast={x:-9,y:0,z:16,out:true,rot:Math.PI/2,attack:0,step:0,stun:0,next:0}
 Object.assign(a,{x:-4,y:0,z:16})
 let speed=0
 for(let i=0;i<120;i++){
 m.input('p',{k:'move',v:[0,1,Math.PI/2,0,1,0,i]});m.tick(1/30)
 speed=Math.max(speed,bear.speed);assert(!m.indoor(bear))
 }
 assert(a.hp===100&&a.x-bear.x>5&&speed>2&&speed<4.01,'escape')
 Object.assign(a,{x:0,y:0,z:5,in:[0,0,0,0,0,0,0]})
 Object.assign(bear,{x:0,z:9,rot:Math.PI,goal:{x:0,y:0,z:5},next:g.t+5})
 for(let i=0;i<180;i++){m.tick(1/30);assert(!m.indoor(bear)&&a.hp===100)}
 Object.assign(a,{x:0,y:0,z:16})
 Object.assign(bear,{x:-2.44,z:16,rot:Math.PI/2,attack:0,bite:null,next:0,rest:0,chaseEnd:null})
 m.tick(1/30);assert(bear.bite&&a.hp===100)
 while(g.t<bear.attack+bear.delay-.04){m.tick(1/30);assert(a.hp===100)}
 for(let i=0;i<3;i++)m.tick(1/30)
 assert(a.hp<100)
 console.log('PASS escape indoor delayed contact',diff,speed)
}

{
 const m=match([{id:'a'},{id:'b'}],{diff:1}),{g,e}=m
 Object.assign(g,{t:50,entry:1,call:999,event:999})
 Object.assign(e,{x:-14,y:0,z:39,heard:{x:-14,y:0,z:33},until:80,pause:0,vanishAt:999})
 let visited=false
 for(let i=0;i<280;i++){m.tick(1/30);if(Math.abs(e.x+14)<4&&Math.abs(e.z-32)<4){visited=true;break}}
 assert(visited,'investigation')
 e.stun=999;g.unit={t:g.t-54,eta:g.t,stage:'wait',team:[]}
 m.tick(1/30)
 let q=g.unit.team[1],inspected=0,inHouse=false,door=m.doors.find(a=>a.x===0&&a.z===37)
 door.hits=4
 for(let i=0;i<1040;i++){
 m.tick(1/30)
 if(q.inspect>g.t)inspected++
 if(Math.abs(q.x)<4&&Math.abs(q.z-32)<4)inHouse=true
 }
 assert(inHouse&&inspected>0&&inspected<52,'visit and inspect '+[inHouse,inspected])
 console.log('PASS investigation and patrol inspection')
}
