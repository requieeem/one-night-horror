// Shared simulation. The network client only displays the server's timers.
const powered=['cabinetLamp','tv','micro','radio','light','switch']
function blackout(){
 if(e.state==='POWER_INTERACTION'&&e.switchAt&&g.t>=e.switchAt&&hypot(e.x+8.4,e.z+5.32)<1.04&&!e.gone&&g.t>e.stun&&!g.blackout){e.switchAt=e.trip=0;g.nextCut=Infinity;
  g.intro=1;g.blackout=true;g.silence=g.t+3.4;g.quietUntil=g.t+32
  for(let a of objs)if(powered.includes(a.type))a.on=false
  tone(182,.75,.23,p,'triangle',33);msg('outage',3.4);p.fear=max(p.fear,.3)
 }
 if(g.blackout)for(let a of objs)if(powered.includes(a.type))a.on=false
}
function mend(o){
 if(o.repairs)return msg('spent')
 if(p.repair){p.repair=null;return}
 if(online&&players.some(v=>v.repair?.id===doors.indexOf(o)))return msg('busy')
 p.repair={id:doors.indexOf(o),start:g.t,x:p.x,z:p.z,hp:p.hp}
 tone(210,.4,.13,o);pulse(p,6)
}
function mendStep(v,all){
 let a=v.repair;if(!a)return
 let o=doors[a.id]
 if(!o||o.hits<4||v.dead||v.down||v.hide||v.hp<a.hp||v.phone||hypot(v.x-a.x,v.z-a.z)>.23||dist(o,v)>2.65){v.repair=null;return}
 let s=g.t-a.start
 if(s>(a.beat||0)){a.beat=s+.64;tone(142+random()*57,.21,.18,o,'triangle',66);tone(560,.14,.12,o,'noise')}
 if(s<4)return
 v.repair=null
 let test={...o,hits:0}
 if([...all,e].some(q=>!q.dead&&!q.gone&&nearDoor(test,q.x,q.y,q.z,.3,0))){msg('clearance');return}
 Object.assign(o,{a:0,to:0,hits:0,lock:false,repairs:1,swing:null})
 e.route=[];e.replan=0;tone(104,.38,.24,o);pulse(v,8)
}
function resetBox(){if(!g.blackout||g.t<g.breaker)return;g.powerEvent='POWER_RESTORED';g.nextCut=g.t+[390,260,175][g.diff]+random()*95;g.breaker=g.t+2;g.blackout=false;lamps.forEach(l=>l.on=true);tone(71,.67,.15,p);pulse(p,7)}
function hurtMark(q){
 q.hurt=g.t
 if(stair(q.x,q.z))return
 let marks=g.marks??=[];marks.push({x:q.x,y:q.y,z:q.z,t:g.t});if(marks.length>9)marks.shift()
}
function shadow(all=[p]){
 let t=g.t
 if(!e.vanishAt)e.vanishAt=g.entry+[155,112,82][g.diff]+random()*60
 if(e.gone){
  if(t>=e.returnAt){
   let choices=grid.filter(a=>!inPen(a)&&!stair(a.x,a.z)&&(dist(a,p)<16)&&all.every(v=>v.dead||dist(a,v)>3.5)&&free(a.x,a.y,a.z,.36)&&!doors.some(o=>nearDoor(o,a.x,a.y,a.z,.4,1)))
   let behind=choices.filter(a=>(a.x-p.x)*sin(p.yaw)-(a.z-p.z)*cos(p.yaw)<-2&&dist(a,p)<8&&abs(a.y-p.y)<1)
   let a=pick(behind.length&&random()<.4?behind:choices)
   if(!a){e.returnAt=t+.6;return true}
   Object.assign(e,{x:a.x,y:a.y,z:a.z,rot:random()*pi*2,gone:false,returning:t,hit:t+2.8,pause:t+1.65,susp:0,route:[],replan:0,last:null,heard:null,goal:null,goalTime:0,velocity:0})
   state('patrol');tone(48,.8,.35,e,'triangle',129);tone(240,.6,.2,e,'noise')
  }
  return true
 }
 if(t>e.vanishAt&&t>e.stun+5&&t>e.pause&&!p.hide&&dist(e,p)<14&&all.every(q=>q.dead||dist(e,q)>1.9)&&!all.some(q=>q.ring)){
  e.vanishAt=t+[222,171,122][g.diff]+random()*96;e.gone=true;e.fade=t;e.returnAt=t+5+random()*14;state('shadow');tone(123,.68,.32,e,'triangle',30);tone(372,.8,.2,e,'noise');return true
 }
 return false
}

function fallSpace(o){
 for(let a of [0,pi,pi/2,-pi/2,.785,-.785]){
  let r=o.rot+a
  if([.35,.72,1.1,1.55].every(n=>free(o.x+n*sin(r),o.y,o.z+n*cos(r),.27)))return r
 }
 return null
}
function startLeap(v){
 if(v.ride||v.down||v.dead||v.hide||v.phone||v.aiding||v.air||v.up||g.t<v.land+.18||v.st<9)return
 v.up=3.95;v.st-=9;pulse(v,5)
}
function leapStep(v,dt){
 if(!v.up&&!v.air)return
 v.up-=12.6*dt
 let h=max(0,(v.air||0)+dt*v.up)
 if(!free(v.x,v.y+h,v.z)&&h>(v.air||0)){h=v.air||0;v.up=-.02}
 if(!h&&v.up<=0){
 if(!free(v.x,v.y,v.z)){v.air=v.air||.04;v.up=-.1;return}
 v.land=g.t;v.up=0;tone(119,.2,.21,v,'triangle',48);tone(540,.15,.14,v,'noise');pulse(v,12)
 }
 v.air=h
}


function openZone(v){return !indoor(v)&&!inPen(v)}
function punch(){
 if(p.st<8||p.ride||p.hide||p.phone||p.bag[p.slot]!=null||g.t<(p.punchAt||-2)+.83)return
 p.punchAt=g.t;p.st-=8;g.hand=g.t+.41;pulse(p,4);tone(244,.15,.14,p,'noise')
 let f=forward(),head=pt(e.x,e.y+1.32,e.z)
 if(!e.gone&&g.t>=e.stun&&dist(head,cam)<1.49&&!ray(cam,head)&&((e.x-p.x)*f.x+(e.z-p.z)*f.z)>.61*dist(head,cam)){
 e.pause=max(e.pause,g.t+.26);e.susp=1;hurtMark(e);tone(107,.26,.18,p);return
 }
 if(online)peerImpact(1.52,8)
}
function indoor(v){return inside(v)||address(v)!=null||v.x>10.46&&v.x<15.54&&v.z> -5&&v.z<4}
function inPen(a){return abs(a.x-25)<5&&a.z< -22.6&&a.z> -31}
function vision(v){
 if(v.hide)return false
 let d=dist(v,e),f=abs(wrap(Math.atan2(v.x-e.x,v.z-e.z)-e.rot)),out=!indoor(v)&&!indoor(e)
 let reach=out?[27,25,22][g.diff]+(lit(v)?4:0):lit(v)?14:8
 if(out&&g.weather>=3)reach*=.84
 return d<reach*(v.low?.71:1)+((online?v.flash:g.flash)?5:0)&&(f<1.08+.09*g.diff||d<1.56)&&!ray(pt(e.x,e.y+1.65,e.z),pt(v.x,v.y+(v.low?.84:1.5)+(v.air||0),v.z))
}
function panelTrip(dt){
 let t=g.t
 if(g.blackout||e.gone||t<e.stun||e.state==='recover'||e.state==='stun')return false
 if(!e.trip&&((!g.intro&&t>=9&&t<g.entry)||t>=g.nextCut&&e.state==='patrol')){
 e.trip=t+35;e.route=[];e.replan=0
 }
 if(!e.trip)return false
 if(t>e.trip||t>=g.entry&&vision(p)){e.switchAt=e.trip=0;g.nextCut=t+66;e.goal=null;e.route=[];return false}
 if(hypot(e.x+9,e.z+5.5)<.23){
 state('POWER_INTERACTION');e.rot+=wrap(1.28-e.rot)*min(1,dt*9)
 if(!e.switchAt){e.switchAt=t+1.05;e.reach=t+1.37}
 blackout();return true
 }
 state('toPanel')
 if(t>=e.replan){e.route=path(e,pt(-9,0,-5.5));e.replan=t+2.2}
 let q=e.route[0];if(!q)return true
 let d=dist(q,e)
 if(d<.07){e.route.shift();return true}
 let k=min(1,dt*1.84/d),x=e.x,z=e.z
 e.rot+=wrap(Math.atan2(q.x-x,q.z-z)-e.rot)*min(1,dt*9)
 move(e,(q.x-x)*k,(q.z-z)*k);e.walk+=hypot(e.x-x,e.z-z)*4
 return true
}
function opening(dt){
 let t=g.t
 if(t>=g.entry){if(e.prologue){e.goal=null;e.entered=false;e.route=[];e.pause=e.prologue=e.replan=0}return false}
 if(!e.prologue||!e.goal){e.prologue=1;e.goal=pt(6,0,9)}
 if(dist(e,e.goal)<.68||t>g.entry*.55&&e.prologue===1){e.prologue++;e.goal=pt(e.prologue%2?5:-6,0,9)}
 e.goalTime=g.entry;e.entered=true
 if(t>12&&!g.knock){g.knock=1;tone(148,.57,.24,pt(0,1,6),'triangle',47);tone(104,.32,.21,pt(0,1,6))}
 if(t>g.entry-5){e.goal=pt(0,0,7);e.replan=min(e.replan,t+.6)}
 return true
}
function callHelp(v){
 if(indoor(v)||!v.service)return msg('signal')
 if(g.unit||v.ring||g.ring||g.t<g.cool||v.down||v.dead)return
 v.callsMade=(v.callsMade||0)+1;g.unit={point:pt(v.x,0,v.z),t:g.t,by:v.id||'solo',variant:floor(random()*2),stage:'dial',eta:g.t+54,team:[]}
 g.call=max(g.call,g.t+30);tone(434,.85,.115,v)
}
function releaseBear(v,code){
 let o=objs.find(a=>a.type==='panelCode')
 if(v.dead||v.down||v.hide||g.gate||dist(v,o)>2.8||v.z< -22.97||code!=='1234'){msg('denied');tone(98,.3,.17,v);return false}
 g.gate=g.t+.001;v.released=true;msg('granted');tone(506,.44,.18,v,'sine',790);tone(96,1.83,.41,o,'sawtooth',34);return true
}
function bearBody(b,x,z,r){
 if(!b)return false
 let u=sin(b.rot),v=cos(b.rot),k=b.stun>g.t?1.1:1
 return [[-.68,.73],[.35,.79],[1.13,.54],[1.69,.33]].some(([d,R])=>(x-b.x-u*d)**2+(z-b.z-v*d)**2<(R*k+r)**2)
}
function carBody(r,x,z,R){
 if(!r)return false
 let dx=x-carX(r,g.t),dz=abs(z-16)
 return abs(dx)<2.48+R&&dz<1.08+R||abs(dx-.45)<.76+R&&dz<1.97+R&&doorAngle(r)>.25
}
function doorAngle(r){return max(clamp(1-abs(g.t-r.eta-.4)/1.48),r.drive?clamp(1-abs(g.t-r.drive)/1.2):0)}
function dynamicBlock(a,x,y,z,r){
 if(y>1.9)return false
 if(bearBody(g?.beast,x,z,r)||carBody(g?.unit,x,z,r))return true
 if(a.ride)for(let q of g.bikes||[])if(q.id!==a.ride&&hypot(x-q.x,z-q.z)<r+.41)return true
 return false
}
const wildCells=new Map(),routes=new WeakMap()
function wildClear(x,z,r=1.48){
 if(abs(x)<8.12+r&&abs(z)<6.12+r||abs(x-13)<2.65+r&&abs(z+.5)<4.67+r||homes.some(h=>abs(x-h.x)<5.13+r&&abs(z-h.z)<5.13+r))return false
 return free(x,0,z,r,true)&&!carBody(g.unit,x,z,r)
}
function beastRoute(b,target){
 let sx=Math.round(b.x),sz=Math.round(b.z),Q=[[sx,sz]],from=new Map([[sx*256+sz,null]]),best=Infinity,end
 for(let j=0;j<Q.length&&j<8500;j++){
 let q=Q[j],[x,z]=q,d=(x-target.x)**2+(z-target.z)**2
 if(d<best){best=d;end=q;if(d<1.3)break}
 for(let [u,v] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){
 let id=u*256+v
 if(from.has(id)||abs(u)>50||abs(v)>50)continue
 if(!wildCells.has(id))wildCells.set(id,wildClear(u,v)||carBody(g.unit,u,v,1.48)&&free(u,0,v,1.48,true))
 if(!wildCells.get(id)||carBody(g.unit,u,v,1.48))continue
 from.set(id,q);Q.push([u,v])
 }}
 let path=[]
 while(end&&from.get(end[0]*256+end[1])){path.push(pt(end[0],0,end[1]));end=from.get(end[0]*256+end[1])}
 return path.reverse()
}
function wildlife(dt,all){
 let b=g.beast??={x:25,y:0,z:-27,rot:0,step:0,stun:0,next:0,attack:0},t=g.t
 b.speed??=0
 function stop(s){b.state=s;b.speed=0}
 if(b.stun&&t<b.stun+1.1){b.bite=null;return stop(t<b.stun?'knockout':'recovery')}
 if(!g.gate){let old=b.x;b.x=25+1.08*sin(t*.42);b.rot=.88*cos(t*.42);b.speed=abs(old-b.x)/dt;b.step+=abs(old-b.x)*2.67;b.state='walk';return}
 if(t-g.gate<2.4)return stop('roar')
 function visible(a,range){
 if(a.dead||a.down||a.hide||indoor(a)||dist(a,b)>range)return false
 let angle=abs(wrap(Math.atan2(a.x-b.x,a.z-b.z)-b.rot))
 return (angle<1.48||dist(a,b)<3)&&!ray(pt(b.x,1.34,b.z),pt(a.x,a.y+1,a.z))
 }
 if(b.bite){
 let u=t-b.attack
 if(!b.struck&&u>=b.delay){
 b.struck=true;let a=all.find(v=>(v.id||'solo')===b.bite)
 if(a&&visible(a,2.57)&&hypot(a.x-b.x-1.95*sin(b.rot),a.z-b.z-1.95*cos(b.rot))<.84){
 a.hp-=[16,26,39][g.diff];hurtMark(a);tone(111,.38,.34,b,'triangle',34)
 if(!online){g.injury=t;g.shock=.51;g.wounded=true;p.fear=1}
 if(a.hp<=0){if(online)down(a);else finish(0)}
 }}
 if(u<b.delay+.67)return stop(b.delay>1&&u<b.delay-.45?'rear':'bite')
 b.bite=null
 }
 if(!b.out){b.goal=pt(25,0,-19);if(b.z>-21.6){b.out=true;b.next=0}}
 if(b.out&&t>=b.next){
 b.next=t+.24
 if(b.chaseEnd&&t>b.chaseEnd){b.rest=t+10+random()*13;b.goal=b.chaseEnd=null;b.rush=0;routes.delete(b);b.idle=t+1.7}
 let target=t<(b.rest||0)?null:all.filter(v=>visible(v,[14,18,21][g.diff])).sort((a,c)=>dist(a,b)-dist(c,b))[0]
 if(target){
 if(!b.chaseEnd){b.chaseEnd=t+[7,10,14][g.diff];tone(97,.81,.26,b,'sawtooth',39)}
 b.goal=pt(target.x,0,target.z);b.rush=t+2.6;b.idle=0
 if(dist(target,b)<2.51&&t>b.attack+3&&abs(wrap(Math.atan2(target.x-b.x,target.z-b.z)-b.rot))<.32){
 b.bite=target.id||'solo';b.delay=random()<.19?1.56:.46;b.attack=t;b.struck=false;tone(86,b.delay,.29,b,'triangle',39);return stop(b.delay>1?'rear':'bite')
 }
 }else if(b.sound&&b.sound.t>t&&t>(b.rest||0)){b.goal=b.sound;b.sound=null;b.idle=0;b.expire=t+7}
 else if(!b.goal||dist(b,b.goal)<1.05||t>b.expire){
 b.goal=pick([pt(23,0,-12),pt(26,0,16),pt(-22,0,16),pt(3,0,-19),pt(33,0,18),pt(-32,0,-20),pt(7,0,23)])
 b.expire=t+24;b.idle=t+1+random()*3;routes.delete(b)
 }
 }
 if(!b.goal||t<b.idle)return stop('idle')
 let dest=b.goal,run=b.out&&t<b.rush,r=routes.get(b)
 if(b.out){
 if(!r||t>=r.until){r={steps:beastRoute(b,b.goal),until:t+(run?1.15:4)};routes.set(b,r)}
 while(r.steps.length&&dist(r.steps[0],b)<.56)r.steps.shift()
 if(r.steps.length&&dist(b,b.goal)>3.3)dest=r.steps[0]
 }
 let a=Math.atan2(dest.x-b.x,dest.z-b.z),diff=wrap(a-b.rot),rot=b.rot+clamp(diff,-dt*2.35,dt*2.35)
 let want=abs(diff)>1.03?0:run?[2.83,3.37,3.98][g.diff]:t<b.rush+2?1.69:1.14
 b.speed+=clamp(want-b.speed,-dt*6,dt*2.46)
 let ds=b.speed*dt,X=b.x+sin(rot)*ds,Z=b.z+cos(rot)*ds
 let model={...b,x:X,z:Z,rot}
 if(!wildClear(X,Z,.92)||!wildClear(X+1.55*sin(rot),Z+1.55*cos(rot),.56)||all.some(v=>!v.dead&&bearBody(model,v.x,v.z,v.ride?.5:.245))){
 b.blocked=(b.blocked||0)+dt
 if(b.blocked>.65){routes.delete(b);b.blocked=0;b.expire=0;b.next=t+.18}
 if(!all.some(v=>!v.dead&&bearBody({...b,rot},v.x,v.z,.24))&&wildClear(b.x+1.55*sin(rot),b.z+1.55*cos(rot),.56))b.rot=rot
 return stop('stop')
 }
 b.blocked=0;b.x=X;b.z=Z;b.rot=rot;b.step+=ds*2.8;b.state=want===0?'turn':run?'run':want>1.3?'alert':'walk'
 if(b.step>(b.foot||0)){b.foot=b.step+pi;tone(81,.28,.24,b,'triangle',32);tone(634,.19,.16,b,'noise')}
}

function wheels(){
 return g.bikes??=[[13.2,1.91],[11.48,1.65],[-7,11],[22,10],[-25,-14],[24,20],[31,39]].map(([x,z],i)=>({id:i+1,x,z,y:.86,type:'ride',spin:0,yaw:pi,owner:null}))
}
function mount(v,b){
 if(v.ride){let q=wheels()[v.ride-1];q.owner=null;v.ride=0;v.speed=v.vx=v.vz=0;v.offAt=g.t;return}
 if(!b||v.hide||v.down||v.air||b.owner||v.y!==0||!free(v.x,0,v.z,.36))return
 v.ride=b.id;v.heading=v.yaw;v.speed=0;v.pedal=b.spin*.39;v.low=false;b.owner=v.id||'solo';tone(799,.17,.11,v)
}
function drive(v,x,z,dt){
 let road=abs(v.z-16)<3||abs(v.z+19)<2.5||abs(abs(v.x)-33)<2||abs(v.z-42)<2||abs(v.z+30)<2
 let top=road?7.6:g.holiday?6.18:6.65
 let desired=top*clamp(z),speed=v.speed||0,brake=z<-.08||v.phone
 if(brake&&speed>3&&g.t>(v.braked||0)){v.braked=g.t+.9;tone(580,.26,.08,v,'noise')}
 v.speed=max(0,speed+clamp(desired-speed,-dt*(brake?12:z>0?6:road?2.15:3.36),dt*5.3))
 let dir=v.heading??v.yaw,L=dt*(2.98-speed*.19),turn=clamp(wrap(v.yaw+1.2*x-dir),-L,L)
 v.heading=dir+turn;v.steer=mix(v.steer||0,turn/L,min(1,dt*6));v.low=false
 let X=v.x,Z=v.z
 move(v,sin(v.heading)*v.speed*dt,-cos(v.heading)*v.speed*dt)
 if(hypot(v.x-X,v.z-Z)<dt*v.speed*.28)v.speed*=.25
}
function travel(v,dt){
 let old=v.prevPos,d=old?min(.55,dist(v,old)):0
 v.distance=(v.distance||0)+d;v.prevPos=pt(v.x,v.y,v.z)
 let a=address(v);if(a||inside(v))(v.visited??={})[a?a.i:'home']=true
 if(!v.ride){v.motion='FOOT';return}
 let b=wheels()[v.ride-1];if(v.dead||v.down){mount(v);return}
 Object.assign(b,{x:v.x,z:v.z,yaw:v.heading??v.yaw,spin:b.spin-d/.35});v.pedal=b.spin*.39;v.bob=v.gait=v.sprint=0;v.motion='BICYCLE_RIDING'
 if(d>.02&&g.t>(v.chain||0)){v.chain=g.t+.29;tone(1860,.096,.049,v,'noise');pulse(v,11)}
}
function personal(v){
 let ext=!indoor(v)
 if(ext!==v.ext){v.ext=ext;v.changeAt=g.t+.36}
 if(g.t>=v.changeAt)v.service=ext
}
function carX(r,t){
 if(!r||t<r.eta-7)return -90
 return -52*clamp((r.eta-t)/7)**2+52*clamp((t-(r.drive||Infinity))/7)**2
}
function response(dt,all){
 let r=g.unit,t=g.t;if(!r)return
 let X=carX(r,t)
 if(X>-60&&(t<r.eta||r.drive)){
 let bodies=[...all,e,...(g.beast?[g.beast]:[]),...(g.bikes||[]).filter(a=>!a.owner)]
 if(bodies.some(a=>!a.dead&&!a.gone&&abs(a.z-16)<(a===g.beast?2.65:1.61)&&abs(a.x-X)<(a===g.beast?4.35:3.28)&&a.x>=X)){
 if(r.drive)r.drive+=dt;else r.eta+=dt
 r.delay=(r.delay||0)+dt
 if(r.delay>22){g.unit=null;g.cool=t+180;return}
 }
 }
 if(t<r.eta){r.stage=t<r.t+14?'dial':'wait';return}
 if(r.stage==='wait'||r.stage==='dial'){
 for(let j of [-1,1]){
 let a=grid.filter(q=>abs(q.z-16-2.5*j)<.3&&abs(q.x-.5)<2&&free(q.x,0,q.z)&&all.every(v=>dist(v,q)>.65)&&dist(q,e)>.8)
 let b=a.sort((q,w)=>abs(q.x-.5)-abs(w.x-.5))[0];if(b)r.team.push({...pt(b.x,0,b.z),j,rot:pi,walk:0,next:0,route:[]})
 }
 if(r.team.length!==2){r.team=[];if(t>r.eta+5){r.stage='leave';r.drive=t}return}
 r.stage='search';r.start=t
 }
 if(r.stage==='search'&&t>r.start+78||r.stage==='clear'&&t>r.neutral+2){r.stage='leave';r.leave=t;for(let q of r.team)q.next=0}
 if(r.drive){if(t>=r.drive+7){g.unit=null;g.cool=t+180;g.savedByPolice=!!r.neutral}return}
 if(r.stage==='clear'||t<r.start+1.05)return
 for(let q of r.team){
 q.moving=false;let leaving=r.stage==='leave',range=dist(q,e),see=!leaving&&!e.gone&&t>e.stun&&range<16&&!ray(pt(q.x,q.y+1.53,q.z),pt(e.x,e.y+1.3,e.z))
 if(see&&range<6.4){
 q.rot=Math.atan2(e.x-q.x,e.z-q.z)
 if(!q.alert){q.alert=t;if(range>3&&random()<.42&&!e.evasion){e.evasion=t;e.vanishAt=min(e.vanishAt||Infinity,t+.3);e.retreat=t+9}}
 if(t-q.alert>.76){r.neutral=t;r.stage='clear';e.stun=e.ko=t+20;e.roll=fallSpace(e);e.fell=t;e.velocity=e.susp=0;e.pause=0;state('stun');tone(124,.63,.32,e,'triangle',37);return}
 continue
 }
 q.alert=0
 if(!leaving&&!see){
 if(q.inspect>t)continue
 let broken=doors.find(o=>o.hits>=4&&dist(o,q)<2.45&&!q.checked?.includes(doors.indexOf(o)))
 if(broken){(q.checked??=[]).push(doors.indexOf(broken));q.inspect=t+1.6;q.rot=Math.atan2(broken.x-q.x,broken.z-q.z);tone(401,.25,.14,q,'noise');continue}
 }
 if(t>=q.next){
 let goal=leaving?pt(.5,0,16+q.j*1.5):see?e:[pt(0,0,7),pt(0,0,1),pt(-4,3,3),pt(13,0,1),pt(-4,0,-3),pt(0,0,-10)][(floor((t-r.start)/9)+(q.j>0?1:0))%6]
 if(!leaving&&!see){
 let call=r.point&&address(r.point),scene=doors.filter(o=>o.hits>=4&&!q.checked?.includes(doors.indexOf(o))).sort((a,b)=>dist(q,a)-dist(q,b))[0]
 let district=(q.j>0?10:3)+floor((t-r.start)/32)%3
 let h=call||homes[district]
 if(!call&&r.point&&q.j>0&&t-r.start<32){
 let local=homes.find(a=>hypot(a.x-r.point.x,a.z-r.point.z)<10)
 if(local)h=local
 }
 if(scene&&dist(q,scene)<32)goal=scene
 else if(q.j>0&&t-r.start>6||t-r.start>34){
 if(q.house!==h.i){q.house=h.i;q.roomStep=0}
 let sign=h.two?-1:h.i%2?1:-1
 let sweep=[pt(h.x,0,h.z+2),pt(h.x+3*sign,0,h.z-1.5),pt(h.x,0,h.z+3.6),pt(h.x,0,h.z+6.5)]
 goal=sweep[q.roomStep]
 if(dist(q,goal)<.8){q.roomStep=(q.roomStep+1)%4;goal=sweep[q.roomStep]}
 }
 }
 q.route=path(q,goal).map(a=>pt(a.x,a.y,a.z));q.next=t+(see?.95:2.5+q.j*.16)
 }
 let a=q.route[0];if(!a)continue
 let d=dist(q,a);if(d<.1){q.route.shift();continue}
 let door=doors.find(o=>o.a<.95&&nearDoor(o,a.x,a.y,a.z,.27))
 if(door){if(!door.lock&&!door.to){swing(door,q);door.to=1}
 if(!door.lock&&nearDoor(door,q.x,q.y,q.z,.29,min(door.a+.08,1))){
 let side=(q.x-door.x)*sin(door.r)+(q.z-door.z)*cos(door.r)>=0?1:-1
 move(q,side*sin(door.r)*dt*1.6,side*cos(door.r)*dt*1.6)}
 continue}
 let k=min(1,dt*(see?3.9:2.53)/d)
 q.rot+=wrap(Math.atan2(a.x-q.x,a.z-q.z)-q.rot)*min(1,dt*9)
 let other=r.team.find(w=>w!==q)
 if(q.j>0&&other&&dist(q,other)<.65&&dist(other,a)<dist(q,a))continue
 let ox=q.x,oz=q.z;move(q,(a.x-q.x)*k,(a.z-q.z)*k)
 q.moving=hypot(ox-q.x,oz-q.z)>.001;q.walk+=hypot(ox-q.x,oz-q.z)*4;if(!q.moving)q.next=min(q.next,t+.5)
 if(q.walk>(q.foot||0)){q.foot=q.walk+pi;tone(115,.19,.13,q)}
 }
 if(r.leave&&(r.team.every(q=>dist(q,pt(.5,0,16+q.j*1.5))<1)||t>r.leave+28))r.drive=t
}
function progressWorld(dt,all){
 wheels();for(let v of all){personal(v);travel(v,dt)}
 wildlife(dt,all)
 response(dt,all)
 if(g.holiday&&g.t>g.chime){g.chime=g.t+95+random()*125;g.dimUntil=g.t+4;tone(941,.85,.07,pt(-6,2,5))}
}

