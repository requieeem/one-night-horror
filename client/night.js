dict(`warning|Horror, sudden sounds, stylized violence and frightening scenes. Check Accessibility before starting. Continue?|Хоррор, резкие звуки, стилизованное насилие и пугающие сцены. Проверьте раздел «Доступность». Продолжить?|Korku, ani sesler ve stilize şiddet içerir. Erişilebilirlik ayarlarını kontrol edin. Devam edilsin mi?
dry|No charge|Нет заряда|Şarj yok
charge|Pulse pistol,Cell|Импульсный пистолет,Ячейка|Darbe tabancası,Hücre
chargedesc|A pulse suspends the shadow for 20–30 s. X to recharge.,Use to recharge the emitter.|Импульс задерживает тень на 20–30 с. X для зарядки.,Примените для зарядки излучателя.|Darbe gölgeyi 20–30 sn durdurur. X ile doldur.,Yeniden doldurmak için kullan.
cin|Cinematic|Кино|Sinematik`)
for(let [k,v] of [['items','charge'],['desc','chargedesc'],['effects','cin']])strings[k]=strings[k].map((s,i)=>s+','+strings[v][i])
function emitter(x,y,z,cell){
if(cell){box(x,y,z,.09,.12,.09,0x536377,13);box(x,y,z,.092,.038,.092,0x4faebd,6);return}
box(x,y-.045,z+.046,.055,.115,.058,dark,12,0,.08)
box(x,y+.025,z,.076,.069,.205,0x344252,13)
for(let i of [-1,1])box(x+.038*i,y+.028,z,.006,.023,.124,0x77cce4,6)
box(x,y+.033,z-.105,.062,.051,.022,gold,13)}
function recharge(){
if(!p.bag.includes(9)||p.cell>=3||!p.counts?.[10]||g.t<p.nextPulse)return
if(!--p.counts[10])p.bag.splice(p.bag.indexOf(10),1)
p.cell=(p.cell||0)+1;p.reloadAt=g.t;p.slot=p.bag.indexOf(9);g.hand=g.t+.51;p.nextPulse=g.t+.58;tone(433,.32,.095,p,'triangle',154)}
function discharge(cell){
if(cell)return recharge()
if(!p.cell){tone(915,.065,.08,p);return msg('dry')}
if(g.t<p.nextPulse)return
p.cell--;p.fireAt=g.t;p.nextPulse=g.t+.85;g.lightning=.21;g.shock=.14;tone(341,.54,.32,p,'triangle',48);pulse(p,16)
let f=forward(),h=pt(e.x,e.y+1.25,e.z),d=dist(h,cam)
let b=g.beast
if(b&&g.gate&&g.t>b.stun){let q=pt(b.x,1.18,b.z),r=dist(q,cam);if(r<10&&!ray(cam,q)&&((q.x-cam.x)*f.x+(q.z-cam.z)*f.z+(q.y-cam.y)*f.y)>r*.94){b.fell=g.t;b.stun=g.t+[20,18,15][g.diff];return}}
if(!e.gone&&g.t>=e.stun&&g.t>=g.entry&&d<10&&!ray(cam,h)&&((h.x-cam.x)*f.x+(h.z-cam.z)*f.z+(h.y-cam.y)*f.y)>d*.944){
e.stun=g.t+[30,25,20][g.diff];e.ko=e.stun;e.fell=g.t;e.velocity=0;e.roll=fallSpace(e);e.susp=0;e.pause=0;state('stun')}}
function phaseAmount(){return e.gone?clamp(1-(g.t-e.fade)/.54):e.returning?clamp((g.t-e.returning)/.53):1}
function manifest(t){
let k=phaseAmount();if(!k)return
let start=verts.length;actor(e.x,e.y,e.z,e.rot,e.walk,t,e.lean||0)
let fall=e.ko?clamp(min((g.t-e.fell)/.69,(e.ko+1.54-g.t)/1.54)):0
fall=fall*fall*(3-2*fall)
if(k<1||fall)for(let i=start;i<verts.length;i+=10){
 let h=verts[i+1]-e.y,dx=verts[i]-e.x,dz=verts[i+2]-e.z
 let dir=e.roll??e.rot,along=dx*sin(dir)+dz*cos(dir),side=dx*cos(dir)-dz*sin(dir)
 let reach=fall*(h-.23)*(.4+.58*(e.roll!=null)),fold=fall*.17*sin(h*4.6)
 verts[i]=e.x+dx+sin(dir)*reach+fold*cos(dir)+sin(h*19+t*32)*.13*(1-k)
 verts[i+1]=e.y+max(.016,mix(h,.24-.51*along+.035*cos(h*7),fall))*k
 verts[i+2]=e.z+dz+cos(dir)*reach-fold*sin(dir)
 for(let j=6;j<9;j++)verts[i+j]*=k*k}}
function smoke(w,h){
if((!e.fade&&!e.returning))return
let age=g.t-(e.gone?e.fade:e.returning);if(!(age>=0&&age<1.03))return
let {yaw,pitch,f}=view,x=e.x-cam.x,z=e.z-cam.z,y=e.y+.95-cam.y,q=x*sin(yaw)-z*cos(yaw),d=q*cos(pitch)+y*sin(pitch)
if(d<.3||ray(cam,pt(e.x,e.y+1.2,e.z)))return
let scale=h*f/(2*d),X=w*.5+(x*cos(yaw)+z*sin(yaw))*scale,Y=h*.5-(y*cos(pitch)-q*sin(pitch))*scale
let u=e.gone?age/1.03:1-age/1.03
ctx.save();ctx.globalAlpha=sin(pi*age/1.03)*.91
if(!low&&opt.flicker){let s=min(180,scale*.98);ctx.drawImage(cv,(X-s)*cv.width/w,(Y-s)*cv.height/h,s*2*cv.width/w,s*2*cv.height/h,X-s+sin(age*18)*4,Y-s,s*2,s*2)}

for(let j=0;j<(low?16:54);j++){
let a=X+scale*sin(j*5+u*3)*(.21+.67*u),b=Y+scale*(cos(j*17)*.87-u*.71),r=scale*(.28+.17*sin(j)+u*.19)
let c=ctx.createRadialGradient(a,b,0,a,b,r);c.addColorStop(0,'#020308');c.addColorStop(.5,'#080810ad');c.addColorStop(1,'#16192700')
ctx.fillStyle=c;ctx.fillRect(a-r,b-r,2*r,2*r)}
ctx.restore()}
/*ONLINE*/

dict(`outage|Power lost · outside west wall|Нет питания · щиток снаружи на западной стене|Elektrik kesildi · pano batı duvarında
mend|Repair door|Починить дверь|Kapıyı onar
cancelFix|Cancel repair|Прервать ремонт|Onarımı durdur
spent|Door beyond repair|Повторный ремонт невозможен|Tekrar onarılamaz
busy|Someone is repairing it|Дверь уже чинят|Onarım sürüyor
gestures|Gestures|Жесты|Hareketler
gest|Wave,Point,Come here,Yes,No,Help|Помахать,Указать,Ко мне,Да,Нет,Помощь|Selam,İşaret,Buraya gel,Evet,Hayır,Yardım`)
function repairVisual(o){
 let a=(online?roster:[p]).find(v=>v.repair?.id===doors.indexOf(o))?.repair
 return a?clamp((g.t-a.start)/4):0
}
function stains(){
 if(!opt.blood)return
 for(let a of g.marks||[]){
 let u=g.t-a.t;if(u>22||dist(a,cam)>12)continue
 let scale=clamp((22-u)*.33)*opt.blood*.25
 for(let i=0;i<(low?3:8);i++){
 let r=scale*(.024+.019*cos(i)),x=a.x+sin(i*14)*i*.041,z=a.z+cos(i)*i*.025
 cone(x,a.y+.024,z,r,r,.002,0x50191c,0,7,1.56)
 if(u<.48)box(x,a.y+.16+(.48-u)*(1+i*.23),z,.012,.046,.012,0x912d2b)
 }}}

