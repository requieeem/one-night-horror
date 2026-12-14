dict(`panelCode|Access terminal|Кодовая панель|Giriş paneli
liftOut|Return outside|Выйти на улицу|Dışarı çık
evac|Patrol rendezvous|Сбор у почтового ящика|Devriye buluşması
evacWait|Meet here after a successful patrol.|Вернитесь после успешного вмешательства патруля.|Başarılı müdahaleden sonra buraya dön.
denied|Access denied|Доступ запрещён|Erişim reddedildi
granted|Access granted|Доступ разрешён|Erişime izin verildi
clearPin|Clear|Очистить|Temizle
enterPin|Enter|Ввод|Gir
delPin|Delete|Удалить|Sil
noService|No service|Нет сети|Servis yok
dial|Calling · 911|Набор · 911|Aranıyor · 911
wait911|Patrol dispatched|Патруль направлен|Devriye yolda
arrive911|Police have arrived|Полиция прибыла|Polis geldi
unit911|A survivor called 911|Игрок вызвал полицию|Bir oyuncu 911’i aradı
clear911|Threat stunned · 20 s|Угроза устранена на 20 с|Tehdit 20 sn etkisiz
cool911|Next call in|Повторный вызов через|Sonraki çağrı
return911|Patrol leaving|Патруль уходит|Devriye ayrılıyor
meet911|Meet at the mailbox to escape|Для спасения подойдите к почтовому ящику|Kaçmak için posta kutusuna git
usedLife|Revived · no chances left|Вы поднялись · шансов больше нет|Canlandırıldın · son şans
dialog911|911. What's your emergency?~Someone broke in. I need help. Please hurry!~Someone broke in. We need help. Please hurry!~Stay calm. Officers are on their way.~Help is coming. Stay safe.~Emergency dispatch. Tell me what happened.~There's someone in my house. Please send help.~There's someone in our house. Please send help.~Two officers are heading to you now.~Find somewhere safe. Stay quiet.~Dispatch, we are on scene.~All units returning to base.|911. Что случилось?~Кто-то проник в дом. Помогите мне! Скорее!~Кто-то проник в дом. Помогите нам! Скорее!~Сохраняйте спокойствие. Патруль уже в пути.~Помощь близко. Берегите себя.~Экстренная служба. Что произошло?~В моём доме кто-то есть. Пришлите помощь.~В нашем доме кто-то есть. Пришлите помощь.~К вам направлены двое сотрудников.~Укройтесь и не шумите.~Диспетчер, мы на месте.~Возвращаемся на базу.|911. Acil durum nedir?~Biri eve girdi. Yardım edin, çabuk!~Biri eve girdi. Bize yardım edin, çabuk!~Sakin olun. Polis yolda.~Yardım geliyor. Dikkatli olun.~Acil çağrı merkezi. Ne oldu?~Evimde biri var. Yardım gönderin.~Evimizde biri var. Yardım gönderin.~İki polis yolda.~Saklanın. Sessiz olun.~Merkez, olay yerindeyiz.~Tüm ekipler merkeze dönüyor.
titanFail|You should not have entered|Не стоило входить|Girmemeliydin
titanDesc|Discover the forbidden experiment.|Обнаружить запретный эксперимент.|Yasak deneyi keşfet.
snowWin|Christmas Survivor|Рождественский выживший|Noel kurtulanı
snowDial|The Last Call|Последний звонок|Son çağrı
snowArrive|Help Is Here|Помощь прибыла|Yardım geldi
snowSafe|Second Chance|Второй шанс|İkinci şans
snowSky|Santa Was Here|Здесь был Санта|Noel Baba buradaydı
snowSilent|Silent Christmas|Тихое Рождество|Sessiz Noel
snowFear|Frozen Nightmare|Ледяной кошмар|Donmuş kâbus
snowTeam|Christmas Together|Рождество вместе|Birlikte Noel`)
const winterKeys=['snowWin','snowDial','snowArrive','snowSafe','snowSky','snowSilent','snowFear','snowTeam','titanFail']
function seasonWin(team=false){if(g.holiday){unlock('snowWin');unlock('snowSilent');if(g.diff===2)unlock('snowFear');if(team)unlock('snowTeam')}}
function winter(){return mode==='menu'||!online?opt.holiday:g.holiday}
function keypad(){
 let digits=''
 function tap(i){if(i==='enterPin'){if(online)send('code',{i:digits});else {lift(p,digits,[p]);pinResult(basement(p)?'granted':'denied')}return}
 digits=i==='clearPin'?'':i==='delPin'?digits.slice(0,-1):(digits+i).slice(0,4)
 $('digits').textContent=digits.padEnd(4,'·');tone(558,.06,.04)}
 show('pin',()=>'<section class="pad"><output id="digits">····</output><div>'+[1,2,3,4,5,6,7,8,9,'delPin',0,'clearPin'].map(i=>btn(String(i),()=>tap(i))).join('')+'</div>'+(btn('enterPin',()=>tap('enterPin'))+btn('back',resume))+'</section>')
}
function pinResult(k){if(k==='granted'){resume();msg(k)}else if($('digits'))$('digits').textContent=T(k)}
function timer(n){n=Math.max(0,Math.ceil(n));return String(floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
const dispatcher=DISPATCH_AUDIO
function radioLine(i,o){
 if(!ac)return
 let loud=o?max(0,1-dist(o,p)/25):1
 if(!loud)return
 tone(1260,.42,.067*loud,o,'noise',0,0,'speech')
 ac.decodeAudioData(Uint8Array.from(atob(dispatcher[i]),c=>c.charCodeAt(0)).buffer,b=>{
 let s=ac.createBufferSource(),a=ac.createGain();a.gain.value=loud;s.buffer=b;s.connect(a).connect(buses.speech);s.start()
 })
}
function incident(){
 let r=g.unit,t=g.t,txt='',event='',line=-1
 if(r){
 let mineCall=r.by===(online?selfId:'solo'),age=t-r.t
 if(r.stage==='dial'){
 if(mineCall){
 line=age<1.3?-1:(r.variant?5:0)+(age<4.5?0:age<8.4?online?2:1:age<11.7?3:4)
 txt=T('dial')+' '+timer(age)+(line<0?' …':' · '+T('dialog911').split('~')[line])
 }else txt=T('unit911')
 }else if(r.stage==='wait'){txt=T('wait911')+' '+timer(r.eta-t);if(mineCall)unlock('snowDial')
 if(t>r.eta-6&&!g.siren){g.siren=true;for(let i=0;i<3;i++)tone(421,1.62,.29,pt(9,1,14),'sine',885,i*1.76)}
 }else if(r.stage==='search'){txt=T('arrive911');unlock('snowArrive')}
 else if(r.stage==='clear'){txt=T('clear911');if(p.hp>0)unlock('snowSafe')}
 else txt=T('return911')
 event=r.t+'/'+r.stage+'/'+line
 if(event!==g.lastRadio){
 g.lastRadio=event;if(line>=0)radioLine(line)
 if(r.stage==='search'||r.stage==='leave'){radioLine(r.stage==='search'?10:11,r.team[0]);msg(txt)}
 if(r.stage==='clear')msg(txt)
 }
 }else{g.siren=false;if(g.cool>t&&panel==='phone')txt=T('cool911')+' '+timer(g.cool-t);else if(g.savedByPolice)txt=T('meet911')}
 if(panel==='phone'&&g.noSignal>clock&&!r)txt=T('signal');let el=$('response')
 el.hidden=!txt||!!panel&&panel!=='phone'
 if(txt&&el.textContent!==txt)el.textContent=txt
 if($('phoneclock'))$('phoneclock').textContent=phoneclock()
}
function atmosphere(t,dt,w,h,menu){
 let cold=winter()
 document.body.classList.toggle('snow',cold)
 if(menu||mode!=='play')$('response').hidden=true
 if(menu&&cold&&ac&&t>(atmosphere.bell||0)){
 atmosphere.bell=t+2.4;let f=[294,440,349,330,220,262][floor(t/2.4)%6]
 tone(f,2,.044,null,'sine',f,0,'music');tone(f*3,1.6,.012,null,'sine',0,.25,'music');tone(f/2,2.3,.017,null,'triangle',0,0,'music')}
 if(cold&&(menu||!indoor(p))){
 ctx.fillStyle='#eaf5ff96';let n=menu?2:g.diff+1
 for(let i=1;i<=(low?49:145)*n;i++){
 let d=(i%11+3)/12,x=(i*357.89+sin(t*.8+i*.4)*18+t*d*18*n*n)%w,y=(i*173.42+t*d*43*n)%h
 ctx.beginPath();ctx.arc(x,y,d*1.74,0,pi*2);ctx.fill()}
 }
 if(menu||mode!=='play')return
 if(cold&&t>(g.logFire||0)&&dist(cam,pt(-3.4,.7,.82))<5){g.logFire=t+.24+random()*.94;tone(1230,.09,.066,pt(-3.4,.7,.82),'noise',0,0,'ambience')}
 incident()
 let d=dist(p,e),u=e.gone||g.t<e.stun||g.t<g.entry?0:clamp((11-d)/9)*(ray(cam,pt(e.x,e.y+1.45,e.z))?.49:1)
 p.dread=mix(p.dread||0,u,min(1,dt*2.8));let z=p.dread*[0,.52,.82,1][opt.warningLevel]
 if(z>.02){
 let gr=ctx.createRadialGradient(w/2,h/2,min(w,h)*.27,w/2,h/2,hypot(w,h)*.52)
 gr.addColorStop(0,'#57000000');gr.addColorStop(1,'rgba(146,9,19,'+z*(.72+(opt.flicker?.14*sin(t*6):0))+')');ctx.fillStyle=gr;ctx.fillRect(0,0,w,h)
 if(t>(g.drum||0)){g.drum=t+1.19-.69*z;tone(68,.23,z*.25);tone(42,.16,z*.15,null,'sine',0,.19);tone(724,.43,.039*z,null,'noise')}}
 if(p.transit>g.t){ctx.fillStyle='rgba(0,0,0,'+clamp((p.transit-g.t)*1.4)+')';ctx.fillRect(0,0,w,h)}
 let age=g.t-p.titan
 if(age>=0&&age<1.28){
 unlock('titanFail')
 if(!g.roar||g.roar!==p.titan){g.roar=p.titan;tone(216,.96,.35*opt.sharp/100,null,'sawtooth',31,0,'sfx');tone(730,1,.41*opt.sharp/100,null,'noise',0,0,'sfx')}
 ctx.fillStyle='rgba(0,0,0,'+clamp(age*1.55)+')';ctx.fillRect(0,0,w,h)
 if(opt.scare&&age>.13&&age<.73){ctx.save();ctx.translate(w/2,h/2);ctx.scale(h/460,h/460);ctx.globalAlpha=opt.scare===1?.54:1
 for(let j of [-1,1]){ctx.scale(-1,1);for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#24344a':'#465369';ctx.beginPath();ctx.moveTo(0,-212+i*40);ctx.lineTo(170,-163+i*41);ctx.lineTo(123,-83+i*43);ctx.lineTo(0,-158+i*42);ctx.fill()}ctx.fillStyle='#ff2514';ctx.shadowColor='red';ctx.shadowBlur=24;ctx.fillRect(34,-77,109,21)}
 ctx.restore()}}
}

