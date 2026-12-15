dict(`onlyStreet|PvP is only available outdoors.|Урон другим игрокам доступен только на улице.|PvP sadece dışarıda kullanılabilir.
bell|Ring doorbell|Позвонить в дверь|Zili çal
atlas|District map|Карта района|Semt haritası
north|NORTH|СЕВЕР|KUZEY
parkName|PINE PARK|СОСНОВЫЙ ПАРК|ÇAM PARKI
homeName|HOME|ДОМ|EV
stats30|Homes explored,Distance (m),Rescues,911 calls|Дома,Путь (м),Спасено,Вызовы 911|Evler,Mesafe (m),Kurtarılanlar,911 araması
handover|Make host|Передать права|Yetki ver
waiting30|Waiting for another player|Нужен ещё один игрок|Başka oyuncu bekleniyor
ready30|Waiting for teammates|Ждём готовности команды|Takım hazırlanıyor
return30|Return team to lobby|Вернуть команду в лобби|Takımı lobiye döndür
solo|Single player|Одиночная игра|Tek oyuncu
extras|Extras|Дополнительно|Ekler
guide30|Move with WASD and look with the mouse. E interacts. P opens the map app list.|Идите с WASD, осмотритесь мышью. E — действие, P — телефон с картой.|WASD ile yürü, fare ile bak. E etkileşim, P telefon.
finger30|Drag the stick to walk. Swipe to look. Tap ◎ near an object.|Двигайте джойстик, осматривайтесь свайпом. У предмета нажмите ◎.|Çubukla yürü, kaydırarak bak. Nesnenin yanında ◎ işaretine dokun.
`)
function atlas(){
 show('phone',()=>'<section id="atlas"><h2>'+T('atlas')+'</h2><canvas id="streetPlan" width="720" height="720"></canvas><div class="row">'+btn('−',()=>zoom(.8))+btn('+',()=>zoom(1.25))+btn('back',phone)+btn('close',resume)+'</div></section>','mobile')
 let c=$('streetPlan'),d=c.getContext('2d'),points=new Map(),X=0,Z=0,k=6
 function paint(){
 d.setTransform(1,0,0,1,0,0);d.fillStyle='#101e25';d.fillRect(0,0,720,720);d.translate(360+X,360+Z);d.scale(k,k)
 function rect(x,z,w,h,color){d.fillStyle=color;d.fillRect(x-w/2,z-h/2,w,h)}
 rect(0,0,104,104,'#223739');rect(-25,-7,12,24,'#285947')
 for(let z of [-30,-19,16,42])rect(0,z,103,z===16?6:4,'#4b6167')
 for(let x of [-33,-18,18,33])rect(x,0,4,abs(x)>20?103:39,'#4b6167')
 for(let a of homes){rect(a.x,a.z,10,10,'#718689');rect(a.x,a.z+5,2,1,'#f8d598')}
 rect(0,0,16,12,'#95504b');rect(13,0,5,9,'#855052')
 d.textAlign='center';d.fillStyle='#fff2ca';d.font='bold 3.2px Arial'
 d.fillText(T('homeName'),0,.6);d.fillText(T('parkName'),-23,-6);d.fillText('↑ '+T('north'),0,-53)
 if(winter()){d.font='5px serif';d.fillText('✦',-11,11)}
 d.translate(p.x,p.z);d.rotate(p.yaw);d.beginPath();d.arc(0,0,2,0,2*pi);d.fillStyle='#85eeec';d.fill()
 d.beginPath();d.moveTo(-1,1);d.lineTo(0,-1.6);d.lineTo(1,1);d.fillStyle='#183f4b';d.fill()
 }
 function zoom(f){let old=k;k=clamp(k*f,6,27);X*=k/old;Z*=k/old;paint()}
 function center(){let [a,b=a]=points.values();return [(a.x+b.x)/2,(a.y+b.y)/2,hypot(a.x-b.x,a.y-b.y)]}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
 c.onpointermove=e=>{if(!points.has(e.pointerId))return;let a=center();points.set(e.pointerId,e);let b=center(),r=720/c.clientWidth;X=clamp(X+r*(b[0]-a[0]),-48*k,48*k);Z=clamp(Z+r*(b[1]-a[1]),-48*k,48*k);zoom(a[2]?b[2]/a[2]:1)}
 c.onpointerup=c.onlostpointercapture=c.onpointercancel=e=>points.delete(e.pointerId)
 c.onwheel=e=>zoom(e.deltaY<0?1.15:.86);paint()
}
function tracks(){
 if(!winter()||indoor(p)||p.air)return
 let marks=g.prints??=[],a=marks.at(-1)
 if(!a||hypot(p.x-a.x,p.z-a.z)>(p.ride?.31:.62))marks.push({x:p.x,z:p.z,r:-p.yaw,t:g.t,b:p.ride,j:marks.length%2})
 while(marks.length>(low?18:54)||marks.length&&g.t-marks[0].t>22)marks.shift()
 for(let q of marks){if(abs(q.z-16)<3||abs(q.z+19)<3||dist(cam,{...q,y:0})>12)continue
 group(q.x,.034,q.z,q.r);box(q.b?0:q.j?.1:-.1,0,0,q.b?.047:.104,.008,q.b?.43:.234,0x596d79,2)}
 group(0,0,0)
}
