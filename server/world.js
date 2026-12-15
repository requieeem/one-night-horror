
// One closure per room. Only input axes, aim and action requests come from the network.
let ended=null,focusId,commands=[],events=[],recipients=0
const players=members.map(({id,skin},i)=>{
 let pos=grid.filter(q=>q.y===3&&q.x< -2.5&&q.z>1.6&&free(q.x,3,q.z,.34)&&dist(q,p)<2.5).sort((a,b)=>dist(a,p)-dist(b,p)).filter(q=>Number.isInteger(q.x)&&Number.isInteger(q.z))[i]
 if(!pos)throw Error('spawn')
 return {...p,id,skin,x:pos.x,z:pos.z,bag:[],counts:{},in:[0,0,pi,-.38],phone:false,batt:100,vol:70,silent:false,flash:false,hp:100,logs:[],texts:[],next:0,cell:0}
})
g.holiday=config.holiday!==false
for(let i=0;i<Math.ceil(players.length/2);i++){add(9,14.94,.958,-2.04+.96*i);loot.at(-1).stock=1+i}
e.hp+=floor((players.length-1)/2);g.entry*=1-.035*(players.length-2)
function finish(n){if(ended===null)ended=n}
function tone(f,d,v,o){if(o&&events.length<16)events.push(['sound',f,d||.2,min(v||.1,.28),o.x,o.y,o.z])}
function alarm(){events.push(['heard',p.id])}
function msg(k){if(typeof k==='string')events.push(['msg',p.id,k])}
function item(){return null}
function eye(v){return pt(v.x,v.y+(v.down?.36:v.low?.91:1.62),v.z)}
function down(v){v.air=v.up=0;if(v.used){v.dead=true;v.hp=v.down=0;return}v.hp=0;v.down=g.t+40;v.hide=0;v.low=true;v.flash=false;v.phone=false;v.aiding=0}
function near(v,w){return dist(v,w)<2.25&&!ray(eye(v),eye(w))}
function select(v){p=v;cam=eye(p);g.batt=p.batt;g.flash=p.flash}
function input(id,a){
 let v=players.find(x=>x.id===id)
 if(!v||v.dead||ended!==null)return
 if(a.k==='move'){
 if(!Array.isArray(a.v)||a.v.length!==7||!a.v.every(Number.isFinite))return
 let [x,z,y,t,r,b,seq]=a.v
 v.in=[clamp(x,-1,1),clamp(z,-1,1),wrap(y),clamp(t,-1.48,1.48),r===-1?-1:+!!r,!!b,seq];v.inputAt=g.t;return}
 if(commands.length<72)commands.push([v,a])
}
function subtract(v,i){if(!--v.counts[i])v.bag.splice(v.bag.indexOf(i),1);v.slot=0}
// Room-local, private conversations. Only phrase indices leave the client.
const links31=new Map(),disabled=new Map()
function closeLine(v,reason='hangup'){
 let l=links31.get(v.id);if(!l)return
 for(let id of [l.from,l.to]){
 let a=players.find(q=>q.id===id)
 links31.delete(id);a.callState=null;a.result={reason,t:g.t}
 if(!l.active&&id===l.to)a.missed=[l.from,...(a.missed||[])].slice(0,5)
 }
}
function phoneCommand(v,a){
 let l=links31.get(v.id),w=players.find(q=>q.id===a.id&&q!==v)
 if(a.k==='blockCall'&&w){
 let s=disabled.get(v.id)||new Set()
 if(s.has(w.id))s.delete(w.id);else s.add(w.id)
 disabled.set(v.id,s);v.blockedCalls=[...s];if(l&&[l.from,l.to].includes(w.id))closeLine(v,'declined')
 }
 if(a.k==='dial'&&!l&&w&&g.t>=(v.dialAfter||0)){
 v.dialAfter=g.t+8
 if(!v.batt||!w.batt||v.ring||w.ring||w.dead||w.down||w.offline||disabled.get(w.id)?.has(v.id)||links31.has(w.id)||g.unit?.stage==='dial'&&[v.id,w.id].includes(g.unit.by)){msg('lineBusy');return}
 let call={from:v.id,to:w.id,start:g.t,active:false,history:[]}
 for(let q of [v,w]){links31.set(q.id,call);q.callState=call}
 }
 if(!l)return
 if(a.k==='acceptCall'&&v.id===l.to&&!l.active){l.active=true;l.start=g.t}
 if(a.k==='hangup')closeLine(v,!l.active&&v.id===l.to?'declined':'hangup')
 if(a.k==='phrase'&&l.active&&Number.isInteger(a.i)&&a.i>=0&&a.i<25&&g.t>=(v.said||0)){
 v.said=g.t+.55;l.history.push([v.id,a.i]);if(l.history.length>12)l.history.shift()
 }
}
function lineTick(v){
 let l=links31.get(v.id);if(!l)return
 if(v.dead||v.down||!v.batt||v.offline||g.t-l.start>(l.active?120:18)){closeLine(v);return}
 if(!l.active&&v.id===l.to&&!v.silent&&g.t>=(v.bell||0)){v.bell=g.t+2.4;events.push(['ring',v.id]);pulse(v,10,true)}
}
function connected(id,on){
 let v=players.find(v=>v.id===id);if(!v)return
 v.offline=!on;if(!on)closeLine(v)
}

function peerImpact(range,amount){
 let f=forward(),h=eye(p)
 let v=players.filter(a=>a!==p&&!a.down&&!a.dead&&!a.hide&&!a.offline&&dist(h,eye(a))<=range).sort((a,b)=>dist(a,p)-dist(b,p)).find(a=>{
 let q=eye(a)
 return (q.x-h.x)*f.x+(q.z-h.z)*f.z+(q.y-h.y)*f.y>dist(h,q)*(amount===8?.79:.965)})
 if(!v)return false
 if(!openZone(v)||!openZone(p)){msg('onlyStreet');return true}
 if(g.t<5||p.aiding||v.aiding||v.shield>g.t||p.shield>g.t||ray(cam,eye(v)))return true
 if(amount!==8){p.cell--;p.fireAt=g.t;tone(341,.54,.32,p);pulse(p,16);p.nextPulse=g.t+1}
 v.hp-=amount;hurtMark(v);if(v.hp<=0)down(v);return true
}
function act(v,a){
 if(v.dead||v.down)return
 select(v)
 if(['blockCall','dial','acceptCall','hangup','phrase'].includes(a.k))return phoneCommand(v,a)
 let k=a.k,i=a.i,w=players.find(x=>x.id===a.id&&x!==v&&!x.dead)
 if(k==='jump'){startLeap(v);return}
 if(k==='phone'){p.phone=!!i&&!!p.batt;return}
 if(k==='mute'){p.silent=!!i;return}
 if(k==='vol'){if(Number.isFinite(i))p.vol=clamp(i,0,100);return}
 if(k==='answer'&&p.ring){answerCall(p,!!i);return}
 if(k==='slot'&&p.bag.includes(i)){p.slot=p.bag.indexOf(i);return}
 if(g.t<p.next)return
 if(k==='gesture'&&Number.isInteger(i)&&i>=0&&i<6&&!(g.t<p.gestureEnd)){p.gesture=i;p.gestureEnd=g.t+1.55;return}
 if(p.repair){p.repair=null;if(k==='interact')return}
 p.next=g.t+.18;p.hand=g.t+.45
 if(k==='low'&&!p.hide)p.low=!p.low
 if(k==='flash'&&p.batt)p.flash=!p.flash
 if(k==='sos'&&p.batt&&!p.callState)callHelp(p);if(k==='code')releaseBear(p,i)
 if(k==='interact'){
 target=aim()
 if(!p.hide&&target&&hideouts.includes(target)&&players.some(q=>q.hide===hideouts.indexOf(target)+1))return
 if(target?.type==='loot'&&target.i===9&&p.bag.includes(9))return
 if(target?.type==='loot')events.push(['msg',p.id,'take'])
 let was=g.signalStage;interact(i===1?1:i===2?2:0)
 if(g.signalStage!==was){for(let q of players)q.texts.unshift(g.signalStage===1?'signalRelay':'signal2');p.team=true}
 if(target?.type==='power')p.team=true
 }
 if(k==='help'&&w&&near(p,w)&&!p.hide){
 if(w.down){p.aiding=w.id;p.until=g.t+2.6}
 else if(w.hp<100&&p.counts[1]){subtract(p,1);w.hp=min(100,w.hp+55);p.friend=true}}
 if(k==='give'&&w&&near(p,w)&&!w.down&&p.counts[i]>0&&p.bag.includes(i)&&!(i===9&&w.bag.includes(i))){
 subtract(p,i);if(!w.bag.includes(i))w.bag.push(i);w.counts[i]=(w.counts[i]||0)+1
 if(i===9){w.cell=p.cell;p.cell=0}events.push(['msg',w.id,'take'])}
 if(k==='use'&&i==null){punch();return}
 if(k==='reload')recharge()
 if(k==='use'&&!p.hide&&p.bag.includes(i)){
 p.slot=p.bag.indexOf(i);p.next=g.t+.5
 if(i===9&&p.cell&&!(g.t<p.nextPulse)&&peerImpact(8,35))return
 use();p.batt=g.batt}
}
function answerCall(v,yes){
 v.ring=0;v.logs.unshift([g.t,yes]);g.logs.push(g.t);g.call=g.t+callGap(g.diff);v.phone=false
 if(yes){let n=g.calls===1?0:pick(Array.from({length:19},(_,i)=>i+1).filter(i=>!g.recent.includes(i)));g.recent.push(n);events.push(['voice',v.id,n])}
 if(g.calls===1)for(let w of players)w.texts.unshift('signal1')
}
function walk(v,dt){
 if(v.dead)return
 select(v)
 let [x,z,y,t,r,b,seq]=p.in
 if(!p.hide){p.yaw=y;p.pitch=t}
 p.seq=seq
 if(p.aiding){let w=players.find(q=>q.id===p.aiding);if(!w?.down||w.dead||!near(p,w))p.aiding=0
 else if(g.t>=p.until){p.rescues=(p.rescues||0)+1;w.used=true;w.shield=g.t+3;w.down=0;w.hp=48;w.low=false;p.aiding=0;p.friend=true}}
 if(p.hide||p.phone||p.aiding||g.t-p.inputAt>.35)x=z=0
 let l=hypot(x,z),quiet=r===-1||l<.43,run=r===1&&!quiet&&!p.low&&p.st>1&&l>.05,s=(p.down?.38:quiet?1.03/max(l,.39):run?4.6:p.low?1.16:2.51)/max(1,l)*(p.hp>0&&p.hp<25?.82:1)
 let a=pt(p.x,p.y,p.z)
 if(p.ride){run=false;drive(p,x,z,dt)}
 else move(p,(cos(y)*x+sin(y)*z)*s*dt,(sin(y)*x-cos(y)*z)*s*dt)
 for(let q of players)if(q!==p&&!q.dead&&!q.hide&&!p.hide&&abs(p.y-q.y)<1.3){
 let dx=p.x-q.x,dz=p.z-q.z,d=hypot(dx,dz)
 if(d<(p.ride||q.ride?1.13:.5)){if(p.ride||q.ride){Object.assign(p,a);p.speed=0;continue}move(p,dx*(.5-d)/(d||1),dz*(.5-d)/(d||1));if(hypot(p.x-q.x,p.z-q.z)<.46)Object.assign(p,a)}}
 leapStep(v,dt);let ds=dist(p,a);p.phase=(p.phase||0)+ds*4.38;p.gait=mix(p.gait||0,clamp(ds/dt/2),dt*9);p.sprint=run?1:0
 p.bob+=ds*4;if(p.bob>pi&&!p.air&&!p.ride){p.bob-=pi;if(!quiet){pulse(p,run?12:p.low?1.4:4.9);tone(p.ride?1660:84,.17,p.ride?.055:.16,p)}}
 p.st=clamp(p.st+dt*(run?-10:6),0,100)
 p.breath=clamp(p.breath+dt*(p.hide&&b?-9:4),0,100)
 if(p.hide&&(!b||p.breath<1)&&g.t>(p.nextBreath||0)){p.nextBreath=g.t+2;pulse(p,2.4)}
 p.batt=max(0,p.batt-dt*(p.flash?.68:p.phone?.22:.017));if(!p.batt)p.flash=p.phone=false
 if(p.ring){if(g.t>=p.ring||!p.batt||p.down)answerCall(p,false)
 else if(g.t>=p.bell){p.bell=g.t+2.5;if(!p.silent&&p.vol){events.push(['ring',p.id]);pulse(p,p.vol*.18,true)}}}
 if(p.down&&g.t>=p.down){p.dead=true;p.down=0}
}
function tick(dt){
 if(ended!==null)return
 g.t+=dt;clock=g.t
 for(let v of players){walk(v,dt);lineTick(v)}progressWorld(dt,players)
 for(let [v,a] of commands)act(v,a);commands=[]
 let live=players.filter(v=>!v.dead&&!v.down)
 if(!live.length)return finish(0)
 let best=-Infinity,chosen
 for(let q of live){
 let d=dist(e,q),f=wrap(Math.atan2(q.x-e.x,q.z-e.z)-e.rot)
 g.flash=q.flash
 let visible=vision(q)
 let score=(e.strike?.id===q.id?200:0)+(visible?100-d+(d<1.4?35:0):0)+(q.id===focusId&&d>1.45?3:0)+(q.hide&&e.state==='check'&&e.check===q.hide-1?2:0)
 if(score>best){best=score;chosen=q}}
 if(chosen.id!==focusId)e.susp*=.65
 focusId=chosen.id;select(chosen);blackout();environment(dt);for(let q of players)mendStep(q,players)
 let prev=e.walk,hp=p.hp;if(!shadow(players))ai(dt);if(p.hp<hp)p.hurt=g.t
 e.gait=mix(e.gait||0,e.walk!==prev?1:0,dt*9);if(e.walk===prev)e.velocity*=.85
 e.lean=mix(e.lean||0,e.state==='stun'?.36:e.state==='check'?.15:e.state==='chase'?.052:0,dt*7)
 g.lightning=max(0,g.lightning-dt);g.shock=max(0,g.shock-dt)
 if(g.t>=g.call&&g.calls<g.cap){let q=pick(live.filter(v=>v.batt&&!v.callState));if(q){q.ring=g.t+13;q.bell=0;g.calls++;g.call=1e9}}
 if(g.t>g.event){g.event=g.t+40+random()*47;let n=floor(random()*5)
 if(!n)pick(live).texts.unshift('sms3')
 if(n===1&&!g.blackout)pick(tvs).on=true
 if(n===2)g.dimUntil=g.t+2.3
 if(n===3)g.silence=g.t+6
 if(n===4){g.lightning=.27;tone(96,3,.23,pick(lamps))}
 if(g.diff!==2)g.weather=pick([0,2,3,4])}
 if(g.t>=1440)finish(1)
}
function snapshot(){
 let {safePos,strike,route,goal,visits,trail,checked,last,heard,...npc}=e
 let state={bikes:g.bikes,beast:g.beast,gate:g.gate,intro:g.intro,unit:g.unit&&{...g.unit,team:g.unit.team.map(({route,checked,safePos,...q})=>q)},cool:g.cool,savedByPolice:g.savedByPolice,green:g.green,holiday:g.holiday,sleigh:g.sleigh,dimUntil:g.dimUntil,marks:g.marks,blackout:g.blackout,t:g.t,diff:g.diff,weather:g.weather,lightning:g.lightning,silence:g.silence,entry:g.entry,aid:g.aid,signalStage:g.signalStage,thrown:g.thrown,dust:g.dust}
 return {k:'snap',state,npc,players:players.map(({in:input,safePos,inputAt,prevPos,said,dialAfter,...v})=>v),objects:objs.map(o=>o.type==='door'?[o.a,o.to,o.lock,o.hits,o.swing,o.repairs]:o.type==='chair'?[o.x,o.z]:+!!o.on),loot,events:events.splice(0),ended}}
return {players,input,tick,connected,snapshot,g,e,objs,loot,free,doors,grid,pulse,ai,aim,path,homes,beastRoute,indoor,wildClear,move,interact,progressWorld}

