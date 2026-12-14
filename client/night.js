dict(`warning|Horror, sudden sounds, stylized violence and frightening scenes. Check Accessibility before starting. Continue?|Хоррор, резкие звуки, стилизованное насилие и пугающие сцены. Проверьте раздел «Доступность». Продолжить?|Korku, ani sesler ve stilize şiddet içerir. Erişilebilirlik ayarlarını kontrol edin. Devam edilsin mi?
dry|No charge|Нет заряда|Şarj yok
charge|Pulse pistol,Cell|Импульсный пистолет,Ячейка|Darbe tabancası,Hücre
chargedesc|A pulse suspends the shadow for 30 s. X to recharge.,Use to recharge the emitter.|Импульс задерживает тень на 30 с. X для зарядки.,Примените для зарядки излучателя.|Darbe gölgeyi 30 sn durdurur. X ile doldur.,Yeniden doldurmak için kullan.
cin|Cinematic|Кино|Sinematik`)
for(let [k,v] of [['items','charge'],['desc','chargedesc'],['effects','cin']])strings[k]=strings[k].map((s,i)=>s+','+strings[v][i])
function emitter(x,y,z,cell){
if(cell){box(x,y,z,.09,.12,.09,0x536377,13);box(x,y,z,.092,.038,.092,0x4faebd,6);return}
box(x,y-.045,z+.046,.055,.115,.058,dark,12,0,.08)
box(x,y+.025,z,.076,.069,.205,0x344252,13)
for(let i of [-1,1])box(x+.038*i,y+.028,z,.006,.023,.124,0x77cce4,6)
box(x,y+.033,z-.105,.062,.051,.022,gold,13)}
function recharge(){
if(!p.bag.includes(9)||p.cell||!p.counts?.[10]||g.t<p.nextPulse)return
if(!--p.counts[10])p.bag.splice(p.bag.indexOf(10),1)
p.cell=1;p.slot=p.bag.indexOf(9);g.hand=g.t+.51;p.nextPulse=g.t+.58;tone(433,.32,.095,p,'triangle',154)}
function discharge(cell){
if(cell)return recharge()
if(!p.cell)return msg('dry')
if(g.t<p.nextPulse)return
p.cell=0;p.nextPulse=g.t+.85;g.lightning=.21;g.shock=.14;tone(341,.54,.32,p,'triangle',48);pulse(p,16)
let f=forward(),h=pt(e.x,e.y+1.25,e.z),d=dist(h,cam)
if(!e.gone&&g.t>=e.stun&&g.t>=g.entry&&d<10&&!ray(cam,h)&&((h.x-cam.x)*f.x+(h.z-cam.z)*f.z+(h.y-cam.y)*f.y)>d*.944){
e.stun=g.t+30;e.ko=e.stun;e.susp=0;e.pause=0;state('stun')}}
function shadow(){
if(online)return false
let t=g.t
if(!e.vanishAt)e.vanishAt=g.entry+[168,116,78][g.diff]+random()*76
if(e.gone){
if(t>=e.returnAt){
let choices=grid.filter(a=>dist(a,p)>3.35&&dist(a,p)<14&&!stair(a.x,a.z)&&free(a.x,a.y,a.z,.34)&&!doors.some(o=>nearDoor(o,a.x,a.y,a.z,.42,1)))
let behind=choices.filter(a=>(a.x-p.x)*sin(p.yaw)-(a.z-p.z)*cos(p.yaw)<-2&&dist(a,p)<7)
let a=pick(behind.length&&random()<.46?behind:choices)
if(!a){e.returnAt=t+.8;return true}
Object.assign(e,{x:a.x,y:a.y,z:a.z,rot:random()*pi*2,gone:false,returning:t,hit:t+2.6,pause:t+1.6,susp:0,route:[],replan:0,last:null,heard:null,goal:null,goalTime:0,velocity:0})
state('patrol');tone(46,.63,.38,e,'triangle',128)}
return true}
if(t>e.vanishAt&&t>e.stun+4&&t>e.pause&&!p.hide&&dist(e,p)<15&&dist(e,p)>1.8&&!g.ring){
e.vanishAt=t+[215,162,111][g.diff]+random()*95;e.gone=true;e.fade=t;e.returnAt=t+3+random()*8;state('shadow');tone(132,.64,.36,e,'triangle',31);return true}
return false}
function phaseAmount(){return e.gone?clamp(1-(g.t-e.fade)/.54):e.returning?clamp((g.t-e.returning)/.53):1}
function manifest(t){
let k=phaseAmount();if(!k)return
let start=verts.length;actor(e.x,e.y,e.z,e.rot,e.walk,t,e.lean||0)
let fall=e.ko?clamp(min(e.ko-g.t+.86,g.t-e.ko+30)*1.2):0
if(k<1||fall)for(let i=start;i<verts.length;i+=10){
let h=verts[i+1]-e.y
verts[i]+=sin(h*19+t*32)*.14*(1-k)
verts[i+1]=e.y+h*k*(1-.68*fall)
verts[i+2]+=fall*.20*h
for(let j=6;j<9;j++)verts[i+j]*=k*k}}
function smoke(w,h){
if(online||(!e.fade&&!e.returning))return
let age=g.t-(e.gone?e.fade:e.returning);if(!(age>=0&&age<.76))return
let {yaw,pitch,f}=view,x=e.x-cam.x,z=e.z-cam.z,y=e.y+.95-cam.y,q=x*sin(yaw)-z*cos(yaw),d=q*cos(pitch)+y*sin(pitch)
if(d<.3||ray(cam,pt(e.x,e.y+1.2,e.z)))return
let scale=h*f/(2*d),X=w*.5+(x*cos(yaw)+z*sin(yaw))*scale,Y=h*.5-(y*cos(pitch)-q*sin(pitch))*scale
let u=e.gone?age/.76:1-age/.76
ctx.save();ctx.globalAlpha=sin(pi*age/.76)*.84
for(let j=0;j<(low?22:48);j++){
let a=X+scale*sin(j*5+u*3)*(.21+.67*u),b=Y+scale*(cos(j*17)*.87-u*.71),r=scale*(.28+.17*sin(j)+u*.19)
let c=ctx.createRadialGradient(a,b,0,a,b,r);c.addColorStop(0,'#020308');c.addColorStop(.5,'#080810ad');c.addColorStop(1,'#16192700')
ctx.fillStyle=c;ctx.fillRect(a-r,b-r,2*r,2*r)}
ctx.restore()}
/*ONLINE*/
