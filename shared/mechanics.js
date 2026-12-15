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
function resetBox(){if(!g.blackout||g.t<g.breaker)return;g.breaker=g.t+2;g.blackout=false;lamps.forEach(l=>l.on=true);tone(71,.67,.15,p);pulse(p,7)}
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


function indoor(v){return inside(v)||address(v)!=null||v.x>10.46&&v.x<15.54&&v.z> -5&&v.z<4}
function inPen(a){return abs(a.x-25)<5&&a.z< -22.6&&a.z> -31}
function vision(v){
 if(v.hide)return false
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
 v.callsMade=(v.callsMade||0)+1;g.unit={t:g.t,by:v.id||'solo',variant:floor(random()*2),stage:'dial',eta:g.t+54,team:[]}
 g.call=max(g.call,g.t+30);tone(434,.85,.115,v)
}
function releaseBear(v,code){
 let o=objs.find(a=>a.type==='panelCode')
 if(v.dead||v.down||v.hide||g.gate||dist(v,o)>2.8||v.z< -22.97||code!=='1234'){msg('denied');tone(98,.3,.17,v);return false}
 g.gate=g.t+.001;v.released=true;msg('granted');tone(506,.44,.18,v,'sine',790);tone(96,1.83,.41,o,'sawtooth',34);return true
}
function wildlife(dt,all){
 let b=g.beast??={x:25,y:0,z:-27,rot:0,step:0,stun:0,next:0,attack:0},t=g.t
 if(t<b.stun+.85)return
 if(!g.gate){b.x=25+1.32*sin(t*.53);b.rot=.95*cos(t*.53);b.step+=dt*abs(cos(t*.53))*3;return}
 if(t-g.gate<2.4)return
 if(!b.out){b.goal=pt(25,0,-20);if(b.z>=-21.55)b.out=true}
 else if(t>=b.next){
 b.next=t+.29
 let victim=all.filter(a=>!a.dead&&!a.down&&!a.hide&&!indoor(a)&&dist(a,b)<21&&!ray(pt(b.x,1.2,b.z),pt(a.x,a.y+1,b.z+(a.z-b.z)))).sort((u,v)=>dist(u,b)-dist(v,b))[0]
 if(victim){b.goal=pt(victim.x,0,victim.z);b.rush=t+3
 if(dist(victim,b)<2.24&&t>b.attack+2){b.attack=t;victim.hp-=[18,28,41][g.diff];hurtMark(victim);tone(77,.8,.36,b,'triangle',29);if(victim.hp<=0){if(online)down(victim);else finish(0)}}}
 else if(!b.goal||dist(b,b.goal)<1.3||t>b.expire){b.goal=pick([pt(24,0,-13),pt(26,0,16),pt(-22,0,16),pt(3,0,-19),pt(33,0,18)]);b.expire=t+14}
 }
 if(!b.goal||t<b.attack+.65)return
 let a=Math.atan2(b.goal.x-b.x,b.goal.z-b.z),speed=t<b.rush?5.35:1.9
 if(dist(b,b.goal)<1.46)return
 for(let k of [0,.48,-.48,1,-1,1.58,-1.58,2.4]){
 let r=a+k*(b.side||1),u=sin(r),v=cos(r)
 if(![.25,1.15].every(j=>free(b.x+j*u,0,b.z+j*v,.94)))continue
 b.rot+=wrap(r-b.rot)*min(1,dt*6);b.x+=u*dt*speed;b.z+=v*dt*speed;b.step+=dt*speed*2.62;return
 }
 b.goal=null;b.side=-(b.side||1)
}
function wheels(){
 return g.bikes??=[[13.2,1.91],[11.48,1.65],[-7,11],[22,10],[-25,-14],[24,20],[31,39]].map(([x,z],i)=>({id:i+1,x,z,y:.86,type:'ride',spin:0,yaw:pi,owner:null}))
}
function mount(v,b){
 if(v.ride){let q=wheels()[v.ride-1];q.owner=null;v.ride=0;v.speed=0;return}
 if(!b||v.hide||v.down||v.air||b.owner||v.y!==0||!free(v.x,0,v.z,.36))return
 v.ride=b.id;v.low=false;b.owner=v.id||'solo';tone(799,.17,.11,v)
}
function travel(v,dt){
 let old=v.prevPos,d=old?min(.55,dist(v,old)):0
 v.distance=(v.distance||0)+d;v.prevPos=pt(v.x,v.y,v.z)
 let a=address(v);if(a||inside(v))(v.visited??={})[a?a.i:'home']=true
 if(!v.ride)return
 let b=wheels()[v.ride-1];if(v.dead||v.down){mount(v);return}
 Object.assign(b,{x:v.x,z:v.z,yaw:v.yaw,spin:b.spin-d/.35})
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
 if(t<r.eta){r.stage=t<r.t+14?'dial':'wait';return}
 if(r.stage==='wait'||r.stage==='dial'){
 for(let j of [-1,1]){
 let a=grid.filter(q=>abs(q.z-16-1.5*j)<.7&&abs(q.x-.5)<2&&free(q.x,0,q.z)&&all.every(v=>dist(v,q)>.65)&&dist(q,e)>.8)
 let b=a.sort((q,w)=>abs(q.x-.5)-abs(w.x-.5))[0];if(b)r.team.push({...pt(b.x,0,b.z),j,rot:pi,walk:0,next:0,route:[]})
 }
 if(r.team.length!==2){r.team=[];if(t>r.eta+5){r.stage='leave';r.drive=t}return}
 r.stage='search';r.start=t
 }
 if(r.stage==='search'&&t>r.start+78||r.stage==='clear'&&t>r.neutral+2){r.stage='leave';r.leave=t;for(let q of r.team)q.next=0}
 if(r.drive){if(t>=r.drive+7){g.unit=null;g.cool=t+180;g.savedByPolice=!!r.neutral}return}
 if(r.stage==='clear'||t<r.start+1.05)return
 for(let q of r.team){
 let leaving=r.stage==='leave',range=dist(q,e),see=!leaving&&!e.gone&&t>e.stun&&range<16&&!ray(pt(q.x,q.y+1.53,q.z),pt(e.x,e.y+1.3,e.z))
 if(see&&range<6.4){
 q.rot=Math.atan2(e.x-q.x,e.z-q.z)
 if(!q.alert){q.alert=t;if(range>3&&random()<.42&&!e.evasion){e.evasion=t;e.vanishAt=min(e.vanishAt||Infinity,t+.3);e.retreat=t+9}}
 if(t-q.alert>.76){r.neutral=t;r.stage='clear';e.stun=e.ko=t+20;e.roll=fallSpace(e);e.fell=t;e.velocity=e.susp=0;e.pause=0;state('stun');tone(124,.63,.32,e,'triangle',37);return}
 continue
 }
 q.alert=0
 if(t>=q.next){
 let goal=leaving?pt(.5,0,16+q.j*1.5):see?e:[pt(0,0,7),pt(0,0,1),pt(-4,3,3),pt(13,0,1),pt(-4,0,-3),pt(0,0,-10)][(floor((t-r.start)/9)+(q.j>0?1:0))%6]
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
 if(r.leave&&(r.team.every(q=>dist(q,pt(.5,0,16+q.j*1.5))<1)||t>r.leave+28))r.drive=t
}
function progressWorld(dt,all){
 wheels();for(let v of all){personal(v);travel(v,dt)}
 wildlife(dt,all)
 response(dt,all)
 if(g.holiday&&g.t>g.chime){g.chime=g.t+95+random()*125;g.dimUntil=g.t+4;tone(941,.85,.07,pt(-6,2,5))}
}

