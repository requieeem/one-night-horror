// Shared simulation. The network client only displays the server's timers.
const powered=['cabinetLamp','tv','micro','radio','light','switch']
function blackout(){
 if(!g.intro&&g.t>=g.entry-6){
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
function resetBox(){g.blackout=false;lamps.forEach(l=>l.on=true);tone(71,.67,.15,p);pulse(p,7)}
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
   let choices=grid.filter(a=>!stair(a.x,a.z)&&(basement(p)||dist(a,p)<16)&&all.every(v=>v.dead||dist(a,v)>3.5)&&free(a.x,a.y,a.z,.36)&&!doors.some(o=>nearDoor(o,a.x,a.y,a.z,.4,1)))
   let behind=choices.filter(a=>(a.x-p.x)*sin(p.yaw)-(a.z-p.z)*cos(p.yaw)<-2&&dist(a,p)<8&&abs(a.y-p.y)<1)
   let a=pick(behind.length&&random()<.4?behind:choices)
   if(!a){e.returnAt=t+.6;return true}
   Object.assign(e,{x:a.x,y:a.y,z:a.z,rot:random()*pi*2,gone:false,returning:t,hit:t+2.8,pause:t+1.65,susp:0,route:[],replan:0,last:null,heard:null,goal:null,goalTime:0,velocity:0})
   state('patrol');tone(48,.8,.35,e,'triangle',129);tone(240,.6,.2,e,'noise')
  }
  return true
 }
 if(!basement(p)&&t>e.vanishAt&&t>e.stun+5&&t>e.pause&&!p.hide&&dist(e,p)<14&&all.every(q=>q.dead||dist(e,q)>1.9)&&!all.some(q=>q.ring)){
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
 if(v.down||v.dead||v.hide||v.phone||v.aiding||v.air||v.up||g.t<v.land+.18||v.st<9)return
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

function basement(v){return v.x>50}
function indoor(v){return inside(v)||basement(v)||v.x>10.46&&v.x<15.54&&v.z> -5&&v.z<4}
function vision(v){
 if(v.hide||basement(v))return false
 let d=dist(v,e),f=abs(wrap(Math.atan2(v.x-e.x,v.z-e.z)-e.rot)),out=!indoor(v)&&!indoor(e)
 let reach=out?[27,25,22][g.diff]+(lit(v)?4:0):lit(v)?14:8
 if(out&&g.weather>=3)reach*=.84
 return d<reach*(v.low?.71:1)+((online?v.flash:g.flash)?5:0)&&(f<1.08+.09*g.diff||d<1.56)&&!ray(pt(e.x,e.y+1.65,e.z),pt(v.x,v.y+(v.low?.84:1.5)+(v.air||0),v.z))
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
 g.unit={t:g.t,by:v.id||'solo',variant:floor(random()*2),stage:'dial',eta:g.t+54,team:[]}
 g.call=max(g.call,g.t+30);tone(434,.85,.115,v)
}
function lift(v,code,others){
 if(v.dead||v.down||v.hide||v.transit>g.t)return
 let exit=basement(v),o=objs.find(q=>q.type===(exit?'liftOut':'panelCode'))
 if(dist(v,o)>2.8||!exit&&v.z< -22.97)return
 if(!exit&&code!=='1234'){msg('denied');tone(98,.3,.17,v);return}
 for(let i=0;i<20;i++){
 let x=(exit?26.3:70)+(i%5-2)*.77,z=exit?-21.98+floor(i/5)*.76:8.7-floor(i/5)*.72
 if(!free(x,0,z)||others.some(q=>q!==v&&!q.dead&&hypot(q.x-x,q.z-z)<.65)||hypot(e.x-x,e.z-z)<1)continue
 Object.assign(v,{x,y:0,z,yaw:exit?pi:0,pitch:exit?0:.57,transit:g.t+1,vx:0,vz:0,air:0,up:0,service:false})
 if(online)v.in=[0,0,v.yaw,v.pitch,0,0,0]
 if(!exit)g.green=g.t+4
 msg(exit?'liftOut':'granted');tone(506,.44,.18,v,'sine',790);return
 }
}
function personal(v){
 let ext=!indoor(v)
 if(ext!==v.ext){v.ext=ext;v.changeAt=g.t+.36}
 if(g.t>=v.changeAt)v.service=ext
 if(!basement(v)||v.dead||v.down)return
 let d=hypot(v.x-70,v.z+1)
 if(d>5.5)v.safeLab=false
 if(d<4.72&&!v.safeLab){v.safeLab=true;v.titan=g.t;v.fallAt=g.t+1.27}
 if(v.fallAt&&g.t>=v.fallAt){v.fallAt=0;v.hp=0;if(online)down(v);else finish(0)}
}
function response(dt,all){
 let r=g.unit,t=g.t;if(!r)return
 if(t<r.eta){r.stage=t<r.t+14?'dial':'wait';return}
 if(r.stage==='wait'||r.stage==='dial'){
 for(let j of [-1,1]){
 let a=grid.filter(q=>q.z>14&&q.z<18&&q.x*j>11&&q.x*j<18&&free(q.x,0,q.z)&&all.every(v=>dist(v,q)>2)&&dist(q,e)>2)
 let b=pick(a);if(b)r.team.push({...pt(b.x,0,b.z),j,rot:pi,walk:0,next:0,route:[]})
 }
 if(r.team.length!==2){r.team=[];return}
 r.stage='search';r.start=t
 }
 if(r.stage==='search'&&t>r.start+78||r.stage==='clear'&&t>r.neutral+2){r.stage='leave';r.leave=t;for(let q of r.team)q.next=0}
 if(r.stage==='clear')return
 for(let q of r.team){
 let leaving=r.stage==='leave',range=dist(q,e),see=!leaving&&!e.gone&&t>e.stun&&range<16&&!ray(pt(q.x,q.y+1.53,q.z),pt(e.x,e.y+1.3,e.z))
 if(see&&range<6.4){
 q.rot=Math.atan2(e.x-q.x,e.z-q.z)
 if(!q.alert)q.alert=t
 if(t-q.alert>.76){r.neutral=t;r.stage='clear';e.stun=e.ko=t+20;e.roll=fallSpace(e);e.fell=t;e.velocity=e.susp=0;e.pause=0;state('stun');tone(124,.63,.32,e,'triangle',37);return}
 continue
 }
 q.alert=0
 if(t>=q.next){
 let goal=leaving?pt(q.j*29,0,16):see||range<12&&!e.gone?e:[pt(0,0,7),pt(0,0,1),pt(-4,3,3),pt(13,0,1),pt(-4,0,-3),pt(0,0,-10)][(floor((t-r.start)/9)+(q.j>0?1:0))%6]
 q.route=path(q,goal).map(a=>pt(a.x,a.y,a.z));q.next=t+(see?.95:3.3)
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
 q.walk+=hypot(ox-q.x,oz-q.z)*4
 if(q.walk>(q.foot||0)){q.foot=q.walk+pi;tone(115,.19,.13,q)}
 }
 if(r.leave&&t>r.leave+18){g.unit=null;g.cool=t+180;g.savedByPolice=!!r.neutral}
}
function progressWorld(dt,all){
 for(let v of all){if(basement(v)&&all.some(w=>w.down&&dist(w,v)<2.32))v.safeLab=true;personal(v)}
 response(dt,all)
 if(g.holiday&&g.t>g.chime){g.chime=g.t+95+random()*125;g.dimUntil=g.t+4;tone(941,.85,.07,pt(-6,2,5))}
}

