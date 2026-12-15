dict(`touchY|Vertical look|Обзор по вертикали|Dikey bakış
joyScale|Stick size|Размер джойстика|Çubuk boyutu
joyGain|Stick sensitivity|Чувствительность джойстика|Çubuk hassasiyeti
deadzone|Dead zone|Мёртвая зона|Ölü bölge
floating|Floating stick|Плавающий джойстик|Hareketli çubuk
autoRun|Automatic sprint|Автобег|Otomatik koşu
rumble|Vibration|Вибрация|Titreşim
preset|Touch layout|Схема управления|Dokunmatik düzen
layouts|Minimal,Balanced,Custom|Минимум,Баланс,Своя|Sade,Dengeli,Özel
layout|Move controls|Переместить кнопки|Düğmeleri taşı
arrange|Drag the controls|Перетащите кнопки|Düğmeleri sürükle
viewShake|Spectator camera motion|Тряска при наблюдении|İzleyici kamera hareketi
wide|Full screen|Полный экран|Tam ekran
assistAim|Gentle focus assist|Мягкая доводка|Hafif odak yardımı
quickbag|Quick access|Быстрый выбор|Hızlı seçim
touchGuide|Hold inventory for shortcuts. Hold a door action for lock and ajar. Hold phone for light.|Удерживайте инвентарь для быстрого выбора, действие у двери для замка и щели, телефон для фонаря.|Kısayollar için çantayı, kilit için kapı eylemini, ışık için telefonu basılı tut.
recharge|Recharge|Зарядить|Doldur
focus|Focus|Фокус|Odak`)
let aiming=false,stickOwner=null,lookOwner=null,holds=new Map(),draft={},editing=false
const vibration=(n=22)=>{if(opt.touch&&opt.rumble)navigator.vibrate?.(Math.round(n*opt.rumble/100))}
function clearHands(){
 for(let h of holds.values())clearTimeout(h.timer)
 holds.clear();stickOwner=lookOwner=null;aiming=false;keys={};joy=[0,0];pointers={}
 if(p)p.vx=p.vz=0
 if($('knob'))$('knob').style.transform=''
}
function shortcut(){
 show('shortcuts',()=>'<section><small>'+T('quickbag')+'</small><div class="baggrid">'+btn('☼ '+word('actions',7),()=>{resume();action(7)})+btn('phone',phone)+p.bag.map((i,j)=>btn(icons[i]+' '+item(i),()=>{p.slot=j;if(online)send('slot',{i});resume()})).join('')+'</div>'+btn('bag',bag)+btn('back',resume)+'</section>')}
function doorChoices(){
 let a=target;show('doorMenu',()=>'<section>'+btn(a.lock?'unlock':'lock',()=>{resume();target=a;action(13)})+btn('ajar',()=>{resume();target=a;action(14)},a.lock)+btn('back',resume)+'</section>')}
function pressTouch(i){
 if(i===18)return leap()
 if(i===19)return action(13)
 if(i===6&&target?.lock&&target.hits<4&&!p.hide&&!g.ring)return action(13)
 if(i===16)return online?send('reload'):recharge()
 if(i===11&&opt.assistAim&&p.bag[p.slot]===9&&!e.gone&&dist(p,e)<8&&!ray(cam,pt(e.x,e.y+1.3,e.z))){
 let delta=wrap(Math.atan2(e.x-p.x,p.z-e.z)-p.yaw)
 if(abs(delta)<.16)p.yaw+=delta*.27
 }
 action(i)
}
function layoutEdit(){
 draft=structuredClone(opt.positions||{})
 show('arrange',()=>'<div class="editLine">↔ <input id=tune2 type=range min=65 max=155 value=100 style="width:74px"> ◐ <input id=tune3 type=range min=24 max=100 value=100 style="width:74px">'+btn('save',()=>{opt.positions=draft;opt.preset=2;save('opt',opt);settings()})+btn('restore',()=>{draft={};mobile(true)})+btn('back',settings)+'</div>','editor')
 mobile(true)}
function mobile(edit=false){
 clearHands();editing=edit
 let m=$('touch');m.innerHTML='';if(!opt.touch&&!edit)return
 m.style.display='block'
 let bounds=m.getBoundingClientRect(),W=bounds.width,H=bounds.height,S=min(opt.size*(opt.preset===0?.82:1),W*.119,H*.145),J=min(opt.joyScale,H*.36,W*.345),pad=max(6,S*.23)
 m.style.removeProperty('display')
 m.style.setProperty('--s',S+'px');m.className=opt.left?'left':'';m.style.opacity=edit?1:opt.opacity/100
 m.innerHTML='<div id="stick"><div id="knob"></div></div>'
 let s=$('stick'),n=$('knob');s.style.width=s.style.height=J+'px'
 function place(el,x,y,size){
 let key=(W>H?'wide':'tall')+el.id,layout=edit?draft:opt.preset===2?opt.positions:null,pos=layout?.[key]||layout?.[el.id]
 size=min(W-12,H-14,size*(pos?.[2]||100)/100);el.style.width=el.style.height=size+'px';el.style.opacity=(pos?.[3]??100)/100
 if(pos){x=pos[0]*W;y=pos[1]*H}
 function at(X,Y){el.style.left=clamp(X-size/2,5,W-size-5)+'px';el.style.top=clamp(Y-size/2,6,H-size-6)+'px'}
 at(x,y)
 if(edit){
 el.onpointerdown=a=>{el.setPointerCapture(a.pointerId)
 let v=draft[key]=[x/W,y/H,pos?.[2]||100,pos?.[3]||100]
 for(let j of [2,3]){let u=$('tune'+j);u.value=v[j];u.oninput=()=>{v[j]=+u.value;mobile(true)}}}
 el.onpointermove=a=>{if(el.hasPointerCapture(a.pointerId)){let X=opt.left?bounds.right-a.clientX:a.clientX-bounds.left,Y=a.clientY-bounds.top;at(X,Y);draft[key][0]=clamp(X/W);draft[key][1]=clamp(Y/H)}}
 }}
 const home=()=>place(s,J*.72+pad,H-J*.7-pad,J)
 home()
 if(!edit){
 s.onpointerdown=a=>startStick(a,s)
 function startStick(a,el){
 if(stickOwner!==null)return
 stickOwner=a.pointerId;el.setPointerCapture(a.pointerId)
 if(el===cv){s.style.left=clamp((opt.left?bounds.right-a.clientX:a.clientX-bounds.left)-J/2,0,W-J)+'px';s.style.top=clamp(a.clientY-bounds.top-J/2,0,H-J)+'px'}
 steer(a)}
 function steer(a){
 if(a.pointerId!==stickOwner)return
 let b=s.getBoundingClientRect(),x=(a.clientX-b.left)*2/b.width-1,y=(a.clientY-b.top)*2/b.height-1,l=hypot(x,y),d=opt.deadzone/100,v=clamp((l-d)/(1-d)*opt.joyGain/100)
 joy=l?[x*v/l,y*v/l]:[0,0]
 n.style.transform='translate('+joy[0]*76*(opt.left?-1:1)+'%,'+joy[1]*76+'%)'
 if(opt.autoRun)keys[opt.bind[4]]=v>.91
 }
 function stop(a){if(a.pointerId!==stickOwner)return;stickOwner=null;joy=[0,0];if(opt.autoRun)delete keys[opt.bind[4]];n.style.transform='';home()}
 s.onpointermove=steer;s.onpointerup=s.onpointercancel=s.onlostpointercapture=stop
 cv.stickStart=startStick;cv.steer=steer;cv.stopStick=stop
 }
 const glyph={18:'↑',19:'⚿',15:'Ⅱ',8:'☎',9:'▦',6:'◎',5:'↓',11:'◇',16:'↻',17:'⊙',12:'◌',4:'»'}
 for(let [i,x,y] of [[15,.52,-1],[9,1.68,-1],[8,2.84,-1],[6,.72,2.08],[5,1.85,.64],[11,2.02,1.99],[16,3.12,.64],[17,3.27,1.99],[12,2,2],[4,3.27,3.32],[18,.58,.64],[19,1.25,3.43]]){
 if(edit&&i===12)continue
 let b=document.createElement('button');b.id='mb'+i;b.textContent=glyph[i];let size=i===6?S*1.21:y<0?S*.87:S
 b.style.width=b.style.height=size+'px'
 b.setAttribute('aria-label',i===18?T("jump"):i===19?T("lock"):i===16?T('recharge'):i===17?T('focus'):i===15?T('pause'):word('actions',i))
 m.append(b);place(b,W-pad-x*S,y<0?pad+S*.5:H-pad-y*S,size)
 if(edit)continue
 b.onpointerdown=a=>{
 if(holds.has(i))return
 b.setPointerCapture(a.pointerId);let h={id:a.pointerId};holds.set(i,h);vibration()
 if(online&&mine?.dead&&[6,11].includes(i)){netAction(i);return}
 if(i===17)aiming=true
 else if(i===4||i===12)keys[opt.bind[i]]=true
 else if(i===9||i===8||i===6&&target?.type==='door'&&target.hits<4&&!g.ring){
 h.short=true;h.timer=setTimeout(()=>{h.short=false;if(!panel&&holds.get(i)===h){vibration(38);if(i===9)shortcut();else if(i===8)action(7);else if(target?.type==='door')doorChoices()}},420)
 }else pressTouch(i)
 }
 b.onpointerup=b.onlostpointercapture=b.onpointercancel=a=>{
 let h=holds.get(i);if(!h||h.id!==a.pointerId)return;holds.delete(i);clearTimeout(h.timer)
 if(i===17)aiming=false
 if(i===4||i===12)delete keys[opt.bind[i]]
 if(h.short&&a.type==='pointerup'&&!panel)pressTouch(i)}
 }
 if(!edit)touchHUD()
}
function touchHUD(){
 if(!$('mb6')||panel)return
 let i=p.bag[p.slot],o=target,watch=online&&mine?.dead,fallen=online&&mine?.down,buddy=online&&ally()
 let door=o?.type==='door'&&o.hits<4&&!p.hide&&!g.ring
 $('mb19').textContent=door&&o.lock?'◇':'⚿'
 $('mb19').setAttribute('aria-label',T(o?.lock?'unlock':'lock'))
 let visible={18:!p.hide,19:door&&!o.to,4:!opt.autoRun&&!p.hide,5:!p.hide,6:watch||fallen||p.hide||g.ring||o||buddy,8:true,9:true,11:watch||!p.hide&&!p.ride,12:p.hide,16:i===9&&p.cell<3&&p.counts?.[10]&&!p.hide,17:i===9&&!p.hide}
 for(let k in visible)$('mb'+k).classList.toggle('dim',!visible[k]||((watch||fallen)&&k!=='6'&&!(watch&&k==='11')))
 $('mb6').textContent=watch?'→':fallen||buddy?'✚':g.ring?'☎':p.hide?'↗':o?.type==='door'?o.hits>=4?'⌁':o.lock?'⚿':o.to?'×':'↗':({loot:'＋',ward:'↓',bed:'↓',light:'☼',switch:'☼',power:'ϟ'})[o?.type]||'◎'
 $('mb11').textContent=watch?'←':icons[i]||'✊'
 if(buddy)$('tip').textContent=T('assist')
}
for(let ev of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])cv.addEventListener(ev,a=>{
 if(!opt.touch||a.pointerType==='mouse'||panel)return
 if(ev==='pointerdown'){
 if(opt.floating&&cv.stickStart&&(opt.left?innerWidth-a.clientX:a.clientX)<innerWidth*.46){a.stopImmediatePropagation();cv.stickStart(a,cv);return}
 if(lookOwner!==null){a.stopImmediatePropagation();return}lookOwner=a.pointerId
 }else if(a.pointerId===stickOwner){a.stopImmediatePropagation();if(ev==='pointermove')cv.steer(a);else cv.stopStick(a)}
 else if(a.pointerId===lookOwner&&ev!=='pointermove')lookOwner=null
},true)
window.addEventListener('blur',clearHands)
document.addEventListener('visibilitychange',clearHands)
async function fullscreen(){try{let a=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else await (a.requestFullscreen||a.webkitRequestFullscreen).call(a)}catch{alert(['Use Share → Add to Home Screen','Поделиться → На экран Домой','Paylaş → Ana Ekrana Ekle'][opt.lang])}}
dict(`jump|Jump|Прыжок|Zıpla
resetTouch|Reset controls|Сбросить управление|Kontrolleri sıfırla
holiday|Christmas Nightmare|Рождественский кошмар|Noel Kâbusu
warningLevel|Danger warning|Близость угрозы|Tehlike uyarısı
warningOptions|Off,Low,Standard,High|Выкл.,Слабо,Обычно,Сильно|Kapalı,Düşük,Normal,Yüksek`)
function leap(){if(online)send('jump');else startLeap(p)}
function resetTouch(){for(let k of ['positions','size','left','preset','autoRun','rumble','joyScale','joyGain','deadzone','floating','touchY','touchSens','opacity','assistAim'])opt[k]=defaults[k];save('opt',opt);settings()}
const vw=()=>Math.floor(window.visualViewport?.width||innerWidth),vh=()=>Math.floor(window.visualViewport?.height||innerHeight)
function viewportFit(){
 let s=document.documentElement.style,v=window.visualViewport
 for(let [k,a] of Object.entries({vw:vw(),vh:vh(),ox:v?.offsetLeft||0,oy:v?.offsetTop||0}))s.setProperty('--'+k,a+'px')
}
let pendingFit
function refit(){cancelAnimationFrame(pendingFit);pendingFit=requestAnimationFrame(()=>window.onresize?.())}
window.visualViewport?.addEventListener('resize',refit)
window.visualViewport?.addEventListener('scroll',refit)
window.addEventListener('orientationchange',()=>{refit();setTimeout(refit,330)})
window.addEventListener('pageshow',refit)

