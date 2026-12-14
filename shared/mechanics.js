// Shared simulation. The network client only displays the server's timers.
const powered=['cabinetLamp','tv','micro','radio','light','switch']
function blackout(){
 if(!g.intro&&g.t>=3.2){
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
   let choices=grid.filter(a=>!stair(a.x,a.z)&&dist(a,p)<16&&all.every(v=>v.dead||dist(a,v)>3.5)&&free(a.x,a.y,a.z,.36)&&!doors.some(o=>nearDoor(o,a.x,a.y,a.z,.4,1)))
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
