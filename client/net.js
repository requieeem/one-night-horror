const coopAwards='together,alone,lastMan,friend,teamwork,unbroken,squad,perfect,six'.split(',')
dict(`hunter|KILLER|УБИЙЦА|KATİL
spare|Revive available|Есть шанс|Canlanabilir
solo|Single player|Одиночная игра|Tek oyuncu
coop|Online co-op|Онлайн кооператив|Çevrimiçi ortak oyun
skin|Character|Персонаж|Karakter
hub|Play together|Игра с друзьями|Birlikte oyna
nick|Guest name|Имя игрока|Oyuncu adı
create|Create room|Создать комнату|Oda oluştur
join|Join room|Войти по коду|Odaya katıl
publicList|Public rooms|Открытые комнаты|Açık odalar
network|Online settings|Настройки сети|Ağ ayarları
room|Room|Комната|Oda
roomName|Room name|Название комнаты|Oda adı
capacity|Players|Игроки|Oyuncular
public|Public|Открытая|Herkese açık

rejoin|Allow reconnect|Переподключение|Yeniden bağlan
code|Room code|Код комнаты|Oda kodu
copy|Copy code|Скопировать код|Kodu kopyala
invite|Share invite|Пригласить|Davet et
ready|Ready|Готов|Hazır
leave|Leave room|Покинуть комнату|Odadan çık
kick|Remove|Исключить|Çıkar
wait|Connecting…|Подключение…|Bağlanıyor…
lost|Connection lost · Reconnecting…|Связь потеряна · Переподключение…|Bağlantı kesildi · Yeniden bağlanılıyor…
missing|Room not found|Комната не найдена|Oda bulunamadı
expired|Session ended|Сессия завершена|Oturum sona erdi
invalid|Invalid code|Неверный код|Geçersiz kod
started|Already playing|Матч уже идёт|Oyun başladı
full|Room or server full|Нет свободных мест|Yer yok
version|Version mismatch|Версии не совпадают|Sürüm uyuşmazlığı
offline|Server unavailable. Check the WebSocket address.|Сервер недоступен. Проверьте адрес WebSocket.|Sunucuya ulaşılamıyor. WebSocket adresini kontrol et.
chat|Team chat|Чат команды|Takım sohbeti
post|Send|Отправить|Gönder
block|Mute|Скрыть чат|Sustur
shareItem|Give item|Передать предмет|Eşya ver
assist|Heal or revive|Лечить или поднять|İyileştir veya kaldır
down|Call for help|Позвать на помощь|Yardım çağır
watch|Spectate|Наблюдать|İzle
live|Match in progress · time continues|Матч продолжается · время идёт|Maç sürüyor · zaman akıyor
team|Team|Команда|Takım
quick|Follow me!,Help!,Wait here!,I found something!,Come here!,Be careful!,I’m hiding!,Thank you!|За мной!,Помогите!,Ждите здесь!,Есть находка!,Ко мне!,Осторожно!,Я в укрытии!,Спасибо!|Beni takip et!,Yardım!,Burada bekle!,Bir şey buldum!,Buraya gel!,Dikkat!,Saklanıyorum!,Teşekkürler!
together|Better together|Вместе лучше|Birlikte daha iyi
alone|Never alone|Всегда рядом|Asla yalnız
lastMan|Last survivor|Последний выживший|Son kalan
friend|True friend|Верный друг|Gerçek dost
teamwork|Teamwork|Командная работа|Takım çalışması
unbroken|Unbreakable|Несокрушимые|Yıkılmaz
squad|Nightmare squad|Отряд кошмара|Kâbus takımı
perfect|Perfect team|Идеальная команда|Mükemmel takım
six|The final six|Последняя шестёрка|Son altı
matches|Co-op matches|Матчи в сети|Ortak maçlar
wins|Team wins|Победы команды|Takım zaferleri
duration|Co-op · seconds|В сети · секунды|Ortak süre · sn
noneYet|No open rooms|Нет открытых комнат|Açık oda yok
endpoint|Server address|Адрес сервера|Sunucu adresi`)
let socket,room,selfId,token,roster=[],mine,remote,historyNet=[],muted=new Set(),ping=0,retry=0,pending=0,seq=0,observing=0,currentView,skin=read('look')||0,rotate=0,latest='',chatUntil=0
const cast=['Ava','Miles','Jade','Theo','Iris','Joel','Maya','Alex'],coats=[0x9b554a,0x345875,0xc29850,0x426453,0x826584,0x326487,0x321345,0x762453]
const endpoint=()=>read('ws')||SERVER_URL_HERE||(location.protocol==='file:'?'ws://localhost:3000/ws':(location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const field=(k,v,max=18)=>'<label>'+T(k)+'<input type=text maxlength="'+max+'" id="n'+k+'" value="'+esc(v)+'"></label>'
const row=x=>'<div class=row>'+x+'</div>'
function invited(){let code=new URLSearchParams(location.search).get('room');if(code)joinScreen(code)}
function send(k,o={}){if(socket?.readyState===1&&socket.bufferedAmount<32768)socket.send(JSON.stringify({...o,k,vsn:31}))}
function disconnect(){stopMic();if(socket){send('leave');socket.onclose=null;socket.close()}socket=null;online=false;room=null;token=null;mine=null;remote=null;roster=[];historyNet=[];retry=0;$('netBar').innerHTML=''}
function leaveRoom(){disconnect();main()}
function failure(k){disconnect();mode='menu';page('coop',()=>'<p>'+T(k)+'</p>',hub)}
function connect(k,o={}){
 if(!retry&&!confirm(T('warning')))return
 show('connecting',()=>'<section><p>'+T(retry?'lost':'wait')+'</p>'+btn('back',leaveRoom)+'</section>')
 let ws
 try{let url=new URL(endpoint());if(!['ws:','wss:'].includes(url.protocol)||location.protocol==='https:'&&url.protocol!=='wss:')throw Error()
 if(!retry&&socket){socket.onclose=null;socket.close()}socket=ws=new WebSocket(url)}catch{return failure('offline')}
 const timeout=setTimeout(()=>{if(socket===ws&&ws.readyState!==1)ws.close()},8000)
 ws.onopen=()=>{clearTimeout(timeout);send(k,{...o,skin,nick:read('nick')||cast[skin]});send('ping',{time:Date.now()})}
 ws.onmessage=ev=>{if(ws===socket)receive(JSON.parse(ev.data))}
 ws.onclose=()=>{if(ws!==socket)return;stopMic()
 if(token&&room?.config.rejoin&&++retry<9){show('connecting',()=>'<section>'+T('lost')+btn('back',leaveRoom)+'</section>');setTimeout(()=>{if(socket===ws)connect('reconnect',{token,code:room.code})},min(4500,700*retry))}
 else failure('offline')}
}
setInterval(()=>{if(socket)send('ping',{time:Date.now()})},3000)
function hub(){disconnect();mode='menu';page('hub',()=>btn('create',()=>configScreen())+btn('join',()=>joinScreen(''))+btn('publicList',()=>connect('list'))+btn('skin',()=>wardrobe(hub))+btn('network',()=>page('network',()=>field('nick',read('nick')||cast[skin])+field('endpoint',endpoint(),240)+btn('save',()=>{save('ws',$('nendpoint').value.trim());save('nick',$('nnick').value.trim());hub()}),hub)),main)}
function joinScreen(code){page('join',()=>field('nick',read('nick')||cast[skin])+field('code',code,6)+btn('join',()=>{save('nick',$('nnick').value.trim());connect('join',{code:$('ncode').value.trim().toUpperCase()})}),hub)}
function configScreen(){
 let c=room?.config||{max:6,diff:1,name:'23:47',rejoin:true,holiday:opt.holiday}
 page('create',()=> (room?'':field('nick',read('nick')||cast[skin]))+field('roomName',c.name,22)+[['capacity',[2,3,4,5,6],c.max-2],['level',T('diff').split(','),c.diff]].map(([k,list,val])=>'<label>'+T(k)+'<select id="n'+k+'">'+list.map((s,i)=>'<option '+(val===i?'selected':'')+'>'+s+'</option>').join('')+'</select></label>').join('')+['holiday','public','rejoin'].map(a=>'<label>'+T(a)+'<input type=checkbox id="n'+a+'" '+(c[a]?'checked':'')+'></label>').join('')+btn(room?'save':'create',()=>{
 let config={name:$('nroomName').value,max:+$('ncapacity').value,diff:$('nlevel').selectedIndex,holiday:$('nholiday').checked,public:$('npublic').checked,rejoin:$('nrejoin').checked}
 if(room){send('config',config);lobby()}else{save('nick',$('nnick').value);connect('create',config)}}),room?lobby:hub)}
async function copyValue(invite){
 let u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('room',room.code)
 let v=invite?u.href:room.code
 try{if(invite&&navigator.share)return await navigator.share({url:v});await navigator.clipboard.writeText(v);$('copied').textContent='✓ '+room.code}catch{prompt(T('copy'),v)}}
function lobby(){
 let host=selfId===room.host,c=room.config
 let wait=room.list.length<2?'waiting30':room.list.some(m=>!m.connected||!m.ready&&m.id!==room.host)?'ready30':''
 show('room',()=>'<section class="lounge"><small>'+esc(c.name)+' · '+word('diff',c.diff)+'　<span id="ping">'+ping+' ms</span></small><h2>'+room.code+'　<small>'+room.list.length+' / '+c.max+'</small></h2>'+row(btn('copy',()=>copyValue(false))+btn('invite',()=>copyValue(true))+'<small id=copied></small>')+room.list.map(m=>'<div class=survivor><span class=swatch style="background:#'+coats[m.skin].toString(16)+'"></span><b>'+esc(m.name)+'</b> '+cast[m.skin]+' '+(!m.connected?'…':m.id===room.host?'♛':m.ready?'✓':'○')+(host&&m.id!==selfId?btn('♛',()=>{if(confirm(T('handover')))send('handover',{id:m.id})})+btn('kick',()=>send('kick',{id:m.id})):'')+'</div>').join('')+row(btn('talk',voicePanel)+btn('chat',chat)+(host?btn('settings',configScreen):''))+'<p id=recent>'+esc(historyNet.at(-1))+'</p><footer>'+(host&&wait?'<small>'+T(wait)+'</small>':'')+row((host?btn('go',()=>send('start'),!!wait):btn('ready',()=>send('ready')))+btn('leave',leaveRoom))+'</footer></section>')}
function chat(){
 page('chat',()=>'<div id=messages></div><input type=text id=line maxlength=160>'+row(btn('post',()=>{if($('line').value)send('chat',{body:$('line').value});$('line').value=''})+btn('back',online?resume:lobby))+row(T('quick').split(',').map((s,q)=>btn(s,()=>{send('chat',{q});if(online)resume()})).join(''))+row(room.list.filter(v=>v.id!==selfId).map(v=>btn(T('block')+' · '+esc(v.name)+(muted.has(v.id)?' ✓':''),()=>{muted.has(v.id)?muted.delete(v.id):muted.add(v.id);chat()})).join('')),online?resume:lobby)
 $('line').onkeydown=a=>{if(a.key==='Enter'){send('chat',{body:a.target.value});a.target.value=''}};showChat()}
function showChat(){let d=$('messages');if(d){d.innerHTML=historyNet.map(esc).join('<br>');d.scrollTop=d.scrollHeight}if($('recent'))$('recent').textContent=historyNet.at(-1)||''}
function receive(a){
 switch(a.k){
 case 'error':if(mode!=='end')failure(a.reason);break
 case 'pong':ping=Date.now()-a.time;if($('ping'))$('ping').textContent=ping+' ms';break
 case 'list':page('publicList',()=>a.rooms.map(([code,n,count,max,d])=>btn(esc(n)+' · '+code+' '+count+'/'+max+' · '+word('diff',d),()=>{disconnect();joinScreen(code)})).join('')||T('noneYet'),hub);break
 case 'joined':selfId=a.id;token=a.token;retry=0;break
 case 'rtc':signal(a);break
 case 'mic':{let u=room.list.find(v=>v.id===a.id);if(u)u.mic=a.on;mesh();break}
 case 'room':room=a;mesh();if(!a.playing&&mode==='end'){mode='menu';mine=null;roster=[];currentView=null}if(!room.playing&&!['chat','create','talk'].includes(panel))lobby();break
 case 'chat':if(!muted.has(a.id)){latest=a.name+' · '+(a.q>=0?word('quick',a.q):a.body);historyNet.push(latest);historyNet=historyNet.slice(-45);chatUntil=clock+5;showChat()}break
 case 'snap':syncWorld(a);break}}


function syncWorld(a){
 if(!online){online=true;latest='';chatUntil=0;let old=opt.level;opt.level=a.state.diff;reset();opt.level=old;document.body.append($('netBar'));seq=0;observing=0;currentView=null;pending=0}
 if(panel==='connecting')resume()
 let last=mine,old=roster;roster=a.players;mine=roster.find(v=>v.id===selfId);if(!mine)return
 for(let v of roster){let q=old.find(w=>w.id===v.id);v.draw=(q?q.draw:null)||pt(v.x,v.y,v.z)}
 if(mine.dead&&mic)stopMic();let live=roster.filter(v=>!v.dead&&room.list.some(u=>u.id===v.id&&u.connected))
 let killer={...a.npc,id:'hunter',yaw:pi-a.npc.rot,pitch:0,low:a.npc.stun>a.state.t,down:0,bag:[],counts:{},phase:a.npc.walk,hp:100,st:100,breath:100,batt:0,logs:[],texts:[],phone:false,hide:0,air:0,skin:6}
 let pool=[...live,killer]
 if(mine.dead&&!pool.some(u=>u.id===currentView))observing=0
 let v=mine.dead?pool[(observing%pool.length+pool.length)%pool.length]:mine
 p.wraith=v===killer;p.skin=v.skin
 if(p.wraith&&e.gone!==killer.gone){currentView=null;focusFade=clock}
 if(mine.dead&&currentView!==v.id)focusFade=clock

 p.punchAt=v.punchAt;p.pedal=v.pedal;p.steer=v.steer;p.heading=v.heading;p.ride=v.ride;p.distance=mine.distance;p.visited=mine.visited;p.callsMade=mine.callsMade;p.rescues=mine.rescues;p.service=v.service;p.released=mine.released;p.remotePhone=mine.dead&&v.phone
 if(mine.dead)sampleView(v,a.state.t,currentView!==v.id||dist(p,v)>6);if(currentView!==v.id){currentView=v.id;Object.assign(p,pt(v.x,v.y,v.z));p.yaw=v.yaw;p.pitch=v.pitch}
 if(mine.dead&&samples.length===1)p.height=v.down?.39:v.low?.91:1.62
 if(mine.hurt!==last?.hurt&&mine.hurt){g.injury=a.state.t;g.hitSeed=random()*6;g.shock=.61;p.fear=1;tone(136,.44,.34,null,'triangle',32)}
 p.repair=v.repair;p.aiding=v.aiding;p.until=v.until;p.reloadAt=v.reloadAt;p.fireAt=v.fireAt
 if(a.state.blackout&&!g.blackout){msg('outage',3);g.shock=.14}
 if(v.hide&&!p.hide){p.yaw=v.yaw;p.pitch=0}
 for(let k of ['hp','st','breath','low','hide','bag','counts','slot','cell','gait','sprint','down','phase','bob'])p[k]=v[k]??mine[k]
 if(mine.dead){p.bag=v.equipped==null?[]:[v.equipped];p.slot=0;p.counts={}}
 if(v.aiding||v.hand>g.t)g.hand=g.t+.27
 $('slit').className=v.hide?hideouts[v.hide-1].type:''
 let ring=g.ring
 if(a.state.beast){let w=a.state.beast;w.draw=g.beast?.draw||pt(w.x,0,w.z)}
 if(g.unit&&a.state.unit)for(let u of a.state.unit.team){let q=g.unit.team.find(i=>i.j===u.j);u.draw=q?.draw||pt(u.x,u.y,u.z)}
 if(mine.used&&!last?.used)msg('usedLife')
 Object.assign(g,a.state,{batt:v.batt,silent:v.silent,vol:v.vol,flash:v.flash,ring:mine.ring||0,logs:mine.logs.map(([t,a])=>[new Date((1427+t*373/1440)*60000).toISOString().slice(11,16),a]),texts:mine.texts,calls:mine.logs.length})
 updateLine(last);if(panel==='phone'&&!!ring!==!!g.ring)phone()
 if(mine.friend)unlock('friend');if(mine.team)unlock('teamwork')
 if(!mine.dead&&live.length===1)unlock('lastMan')
 let jumped=e.gone&&!a.npc.gone;remote=a.npc;let pos=jumped?pt(remote.x,remote.y,remote.z):pt(e.x,e.y,e.z);Object.assign(e,a.npc,pos)
 if(a.loot)loot=a.loot
 a.objects?.forEach((b,i)=>{let o=objs[i];if(o.type==='door')[o.a,o.to,o.lock,o.hits,o.swing,o.repairs]=b
 else if(o.type==='chair'){o.x=o.body.x=b[0];o.z=o.body.z=b[1]}
 else{o.on=!!b;if(o.pane)o.pane.glass=!o.on}})
 for(let [k,id,x,y,z,u,bz] of a.events){
 if(k==='ring'){let r=roster.find(a=>a.id===id);if(r)for(let j=0;j<6;j++)tone([659,784,988][j%3],.39,r.vol*.0013,r===mine?null:r,'sine',0,j*.15)}
 if(k==='sound')tone(id,x,y,pt(z,u,bz),'triangle',56)
 if(id!==selfId)continue
 if(k==='voice'){speak(x);g.inHand=clock+3.5}
 if(k==='heard')alarm()
 if(k==='msg'){if(panel==='pin')pinResult(x);else msg(x)}}
 if(mine.down&&!last?.down||mine.dead&&!last?.dead)resume()
 if(a.ended!==null){
 let n=a.ended,won=n>0&&!mine.dead&&!mine.down
 unlock('together');if(won){seasonWin(true);if(live.length>1)unlock('alone');if(live.length===roster.length)unlock('unbroken');if(g.diff===2)unlock('squad');if(n===2)unlock('perfect');if(live.length===6)unlock('six')}
 let s=read('coStats')||{matches:0,wins:0,duration:0};s.matches++;if(won)s.wins++;s.duration+=floor(g.t);save('coStats',s)
 online=false;stopMic();$('netBar').innerHTML='';release();$('hud').hidden=true;$('touch').innerHTML='';$('slit').className='';ending(won?n:0);ui.querySelectorAll('button').forEach(b=>{if(b.textContent!==T('menu'))b.remove()});let again=document.createElement('button');again.textContent=T('return30');again.onclick=()=>send('return');if(selfId===room.host)ui.querySelector('section').append(again)
 let stats=document.createElement('p');stats.textContent=room.list.map(u=>{let v=roster.find(a=>a.id===u.id);return u.name+' · '+(v&&!v.dead?Math.ceil(v.hp)+' ♥':'—')}).join('　');ui.querySelector('section').append(stats)
 }}
function netAction(i){
 if(i===15)return team()
 if(mine?.dead){if(i===6)observing++;if(i===11)observing--;return}
 if(mine?.down){if(i===6)send('chat',{q:1});return}
 if(i===6&&target?.type==='panelCode'&&!g.ring)return keypad();if(i===6&&ally()&&!g.ring)return send('help',{id:ally().id});if(i===9)return bag()
 if(i===8||i===6&&g.ring)return phone()
 if(i===10)return send('slot',{i:p.bag[(p.slot+1)%p.bag.length]})
 if(i===11)return send('use',{i:p.bag[p.slot]})
 if(i===5||i===7)return send(i===5?'low':'flash')
 if([6,13,14].includes(i))send('interact',{i:i===6?0:i-12})}
function team(){
 if(!mine)return
 show('team',()=>'<section><small>'+T('live')+' · '+ping+' ms</small><h2>'+T('team')+'</h2>'+row(btn('resume',resume)+btn('gestures',emotePanel)+btn('talk',voicePanel)+btn('chat',chat)+btn('settings',settings)+btn('leave',leaveRoom))+
 (mine.dead?btn('watch',()=>{observing++;resume()}):mine.down?btn('down',()=>{send('chat',{q:1});resume()}):'')+
 room.list.filter(v=>v.id!==selfId).map(v=>{
 let q=roster.find(b=>b.id===v.id),far=!q||q.dead||mine.dead||mine.down||dist(mine,q)>2.25
 return '<div class=survivor><b>'+esc(v.name)+'</b>'+Math.ceil(q?.hp||0)+' ♥</div>'+row(btn('assist',()=>{send('help',{id:v.id});resume()},far)+btn(T('shareItem')+' '+(item(mine.bag[mine.slot])||''),()=>{send('give',{id:v.id,i:mine.bag[mine.slot]});resume()},far||!mine.bag.length)+(room.host===selfId?btn('kick',()=>send('kick',{id:v.id})):''))}).join('')+'</section>')}
function netFrame(dt){
 if(!mine)return
 let v=roster.find(a=>a.id===currentView)||mine,k=i=>!!keys[opt.bind[i]],x=panel?0:+k(3)-k(2)+joy[0],z=panel?0:+k(0)-k(1)-joy[1],y=p.yaw
 pending-=dt
 if(pending<=0){pending=.05;send('move',{v:[x,z,y,p.pitch,keys.ShiftLeft||keys.ShiftRight?-1:+k(4),+k(12),++seq]});if(mine.phone!==(panel==='phone'))send('phone',{i:panel==='phone'})}
 let speed=(p.down?.38:keys.ShiftLeft||keys.ShiftRight||hypot(x,z)<.43?1.03/max(.39,hypot(x,z)):k(4)&&p.st>1&&!p.low?4.6:p.low?1.16:2.51)/max(1,hypot(x,z))*(p.hp>0&&p.hp<25?.82:1)
 if(!p.hide&&!mine.dead&&!mine.aiding&&dist(p,v)<.55){
 if(p.ride)speed=0;let h=min(dt,.048)*speed,dx=(cos(y)*x+sin(y)*z)*h,dz=(sin(y)*x-cos(y)*z)*h
 if(!roster.some(w=>w!==mine&&!w.dead&&!w.hide&&hypot(p.x+dx-w.x,p.z+dz-w.z)<.48&&abs(p.y-w.y)<1))move(p,dx,dz)}
 if(mine.dead)spectate(dt);else p.air=mix(p.air||0,mine.air||0,1-Math.exp(-dt*28));let blend=1-Math.exp(-dt*16)
 for(let axis of ['x','y','z']){
 if(!mine.dead)p[axis]=mix(p[axis],v[axis],dist(p,v)>1?1:blend*(x||z?.42:1))
 e[axis]=mix(e[axis],remote[axis],blend)
 if(g.beast?.draw)g.beast.draw[axis]=mix(g.beast.draw[axis],g.beast[axis],blend);for(let q of g.unit?.team||[])if(q.draw)q.draw[axis]=mix(q.draw[axis],q[axis],blend);for(let w of roster)w.draw[axis]=mix(w.draw[axis],w[axis],blend)}
 for(let a of objs)if(a.type==='cab'||a.type==='curtains')a.slide=mix(a.slide||0,+a.on,blend)
 g.shock=max(0,g.shock-dt);p.fear=clamp(p.fear+dt*(e.state==='chase'?.54:-.075))
 if((p.down||p.fear>.4)&&clock>(g.netBeat||0)){g.netBeat=clock+.76;tone(62,.27,.18);tone(640,.52,.057,null,'noise')}
}
function netHUD(){
 mixVoices();let b=$('netBar');b.hidden=!!panel
 if(panel||!mine)return
 let live=roster.filter(w=>!w.dead&&room.list.some(u=>u.id===w.id&&u.connected)),q=mine.dead?T('watch')+' · '+(room.list.find(u=>u.id===currentView)?.name||'')+' '+Math.ceil(p.hp)+' ♥ · '+live.length+' · '+time():mine.down?T('down')+' · '+Math.ceil(mine.down-g.t):mine.aiding?T('assist')+' …':T('team')
 if(mine.dead){
 let who=room.list.find(a=>a.id===currentView),cur=roster.find(a=>a.id===currentView)
 b.style.color=p.wraith?'#ff645b':'#fff'
 q=(p.wraith?T('hunter'):(who?.name||'')+' · '+(cast[cur?.skin]||'')+' · '+Math.ceil(p.hp)+'/100 ♥ '+(cur?.used?T('usedLife'):T('spare')))+' · '+live.length+' · '+timer(g.t)
 }else b.style.color=''
 if(!mine.dead&&!mine.down&&!mine.aiding)q+=(openZone(p)?' · PvP':' · ◇');if(!b.firstChild){let el=document.createElement('button');el.id='teamBtn';el.onclick=team;b.append(el,document.createElement('span'))}
 if(mic&&micMode===1&&!$('ptt')){let a=document.createElement('button');a.id='ptt';a.style.cssText='pointer-events:auto;background:#301923aa;padding:8px';a.textContent=T('holdTalk');a.onpointerdown=ev=>{a.setPointerCapture(ev.pointerId);talk(true)};a.onlostpointercapture=a.onpointercancel=a.onpointerup=()=>talk(false);b.insertBefore(a,b.lastChild)}if(!mic||micMode!==1)$('ptt')?.remove();b.firstChild.textContent=(speaking?'◉ '+speaking+' · ':'')+q+' · '+ping+' ms';b.firstChild.style.color=b.style.color;b.lastChild.textContent=clock<chatUntil?latest:''
 if(mine.dead&&(clock-focusFade<.38||p.wraith&&e.gone)){ctx.fillStyle='rgba(0,0,0,'+(p.wraith&&e.gone?1:clamp(1-(clock-focusFade)/.38))+')';ctx.fillRect(0,0,vw(),vh())}}
window.addEventListener('keydown',ev=>{if(online&&mine?.dead&&!panel&&['ArrowLeft','ArrowRight'].includes(ev.code)&&!ev.repeat){observing+=ev.code==='ArrowRight'?1:-1;ev.preventDefault()}})


function wardrobe(backTo){
 function showSkin(){show('skin',()=>'<section><small>'+T('skin')+'　0'+(skin+1)+' / 08</small><h2>'+cast[skin]+'</h2>'+row(btn('◀',()=>{skin=(skin+7)%8;showSkin()})+btn('▶',()=>{skin=(skin+1)%8;showSkin()})+btn('save',()=>{save('look',skin);backTo()})+btn('back',()=>{skin=read('look')||0;backTo()}))+'<input type=range style="width:100%;max-width:none" min=0 max=628 value="'+floor(rotate*100)+'" oninput="rotate=this.value/100"></section>','')}
 showSkin()}
function studio(t){
 gl.uniform1f(U('bright'),1.04)
 gl.uniform3f(U('stalker'),0,-3,0)
 let w=vw(),h=vh(),wide=w/h>1.2
 verts.length=0;group(0,0,0)
 let x=wide?.49*w/h:0,y=wide?-.88:-.42
 cone(x,y-.08,-2.65,.56,.54,.075,0x5b5550,13,24)
 person({skin,x,y,z:-2.65,yaw:pi-rotate,phase:0},t,false)
 gl.clearColor(.026,.045,.06,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 gl.uniform3f(U('eye'),0,0,0);gl.uniform4f(U('rot'),1,0,1,0);gl.uniform1f(U('flash'),1.38)
 gl.uniform4fv(U('lights[0]'),[x+.6,.54,-1.55,3.2,x-.6,.4,-2.5,-2.5,x,2,-4,2,x,-1,-1,1])
 let f=wide?2.32:1.56;gl.uniform2f(U('lens'),f*h/w,f);draw(moving)}
function companions(t){for(let q of roster)if(q.id!==currentView&&!q.hide&&!q.dead&&dist(cam,q)<30)person({...q,...q.draw},t,dist(cam,q)>10||low)}
dict(`talk|Voice chat|Голосовой чат|Sesli sohbet
holdTalk|Hold G to talk|Говорить · держите G|Konuşmak için G
openMic|Open microphone|Открытый микрофон|Açık mikrofon
micOff|Turn mic off|Выключить микрофон|Mikrofonu kapat
peerVolume|Voice volume|Громкость команды|Ses düzeyi
micInfo|Opt-in direct connection. Peers can see your network address. Audio is not recorded. The meter tests your microphone.|Прямая связь. Собеседники могут увидеть ваш сетевой адрес. Игра не записывает разговоры. Шкала показывает уровень сигнала микрофона.|Doğrudan bağlantı. Diğerleri ağ adresini görebilir. Ses kaydedilmez. Gösterge mikrofon seviyesini ölçer.
micFail|Voice unavailable. Use text chat.|Голос недоступен. Используйте чат.|Ses kullanılamıyor. Yazılı sohbeti kullan.
quiet|Mute voice|Выключить голос|Sesi kapat`)
let mic=null,micMode=0,meter,micVolume=read('micVolume')??.75,links=new Map(),blocked=new Set(),speaking='',micAttempt=0
function levelOf(an){let a=new Uint8Array(128);an.getByteTimeDomainData(a);return max(...a)-min(...a)}
function analyzer(source){let a=ac.createAnalyser();a.fftSize=256;source.connect(a);return a}
function stopPeer(id){let q=links.get(id);if(q){q.pc.close();q.source?.disconnect();q.gain?.disconnect();if(q.audio)q.audio.srcObject=null;links.delete(id)}}
function stopMic(){micAttempt++;if(mic)send('mic',{on:false});for(let id of links.keys())stopPeer(id);mic?.getTracks().forEach(t=>t.stop());mic=null;micMode=0;speaking=''}
function talk(on){if(mic&&micMode===1)mic.getAudioTracks()[0].enabled=on}
window.addEventListener('keydown',a=>{if(a.code==='KeyG'&&!a.repeat&&!['INPUT','TEXTAREA'].includes(a.target.tagName))talk(true)})
window.addEventListener('keyup',a=>{if(a.code==='KeyG')talk(false)})
window.addEventListener('blur',()=>talk(false));window.addEventListener('pagehide',stopMic)
async function enableMic(i){
 stopMic();let n=micAttempt
 try{
 if(!ac||!window.RTCPeerConnection)throw Error()
 let stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})
 if(n!==micAttempt||!room){stream.getTracks().forEach(t=>t.stop());return}
 mic=stream;micMode=i;talk(false);meter=analyzer(ac.createMediaStreamSource(mic));send('mic',{on:true});mesh();voicePanel()
 }catch{stopMic();if(room)voicePanel(true)}
}
function voicePanel(fail=false){
 page('talk',()=>'<p>'+T(fail?'micFail':'micInfo')+'</p><meter id=micLevel max=75 style="width:100%"></meter>'+row(btn('holdTalk',()=>enableMic(1))+btn('openMic',()=>enableMic(2))+btn('micOff',()=>{stopMic();voicePanel()}))+
 '<label>'+T('peerVolume')+'<input type=range value="'+micVolume*100+'" oninput="micVolume=this.value/100;save(\'micVolume\',micVolume)"></label>'+room.list.filter(q=>q.id!==selfId).map(q=>btn(T('quiet')+' · '+esc(q.name)+(blocked.has(q.id)?' ✓':''),()=>{blocked.has(q.id)?blocked.delete(q.id):blocked.add(q.id);voicePanel()})).join(''),online?resume:lobby)}
function peer(id){
 if(links.has(id))return links.get(id)
 let pc=new RTCPeerConnection({iceServers:ICE_CONFIG_HERE}),q={pc,queue:[]};links.set(id,q)
 q.post=x=>send('rtc',{id,data:JSON.stringify(x)})
 pc.onicecandidate=ev=>{if(ev.candidate&&links.get(id)===q)q.post({ice:ev.candidate})}
 pc.ontrack=ev=>{
 let stream=ev.streams[0];q.audio=new Audio();q.audio.muted=true;q.audio.srcObject=stream;q.audio.play().catch(()=>{})
 q.source=ac.createMediaStreamSource(stream);q.level=analyzer(q.source);q.gain=ac.createGain();q.gain.gain.value=0;q.source.connect(q.gain).connect(master)}
 pc.addTrack(mic.getTracks()[0],mic)
 return q}
function mesh(){
 if(!mic||!room)return
 for(let id of links.keys())if(!room.list.some(a=>a.id===id&&a.connected&&a.mic))stopPeer(id)
 for(let m of room.list)if(m.mic&&m.connected&&selfId<m.id&&!links.has(m.id)){
 let q=peer(m.id);q.pc.createOffer().then(s=>q.pc.setLocalDescription(s)).then(()=>q.post({sdp:q.pc.localDescription})).catch(()=>stopPeer(m.id))}}
async function signal(a){
 if(!mic||!room.list.some(q=>q.id===a.id&&q.mic))return
 try{let {ice,sdp}=JSON.parse(a.data),q=peer(a.id),pc=q.pc
 if(ice){if(!pc.remoteDescription)q.queue.push(ice);else await pc.addIceCandidate(ice)}
 if(sdp){await pc.setRemoteDescription(sdp);for(let c of q.queue.splice(0))await pc.addIceCandidate(c)
 if(sdp.type==='offer'){await pc.setLocalDescription(await pc.createAnswer());q.post({sdp:pc.localDescription})}}}
 catch{stopPeer(a.id)}}
function mixVoices(){
 if(!mic)return
 if($('micLevel'))$('micLevel').value=levelOf(meter)
 speaking=levelOf(meter)>10?(read('nick')||cast[skin]):''
 for(let [id,q] of links)if(q.gain){
 let v=roster.find(a=>a.id===id),gain=blocked.has(id)?0:micVolume
 if(online&&mine&&v)gain*=v.dead!==mine.dead?0:clamp(1-dist(v,mine)/18)*(ray(cam,pt(v.x,v.y+1.4,v.z))?.28:1)
 q.gain.gain.setTargetAtTime(gain,ac.currentTime,.06)
 if(gain&&levelOf(q.level)>10)speaking=room.list.find(m=>m.id===id)?.name||''}}
setInterval(()=>{if(!online)mixVoices()},130)


// A short server-time playout buffer for spectators. Never feed local prediction into this camera.
let samples=[],playAt=0,focusFade=0
function orientation(y,p){
 let a=cos(y/2),b=sin(y/2),c=cos(p/2),d=sin(p/2)
 return [a*c,a*d,-b*c,b*d]
}
function slerpView(a,b,t){
 let x=orientation(a.yaw,a.pitch),y=orientation(b.yaw,b.pitch)
 let d=x.reduce((n,v,i)=>n+v*y[i],0)
 if(d<0){d=-d;y=y.map(v=>-v)}
 let r=Math.acos(min(d,1)),s=sin(r),l=s>.00001?sin((1-t)*r)/s:1-t,h=s>.00001?sin(t*r)/s:t
 let [w,i,j,k]=x.map((v,n)=>l*v+h*y[n])
 return {yaw:Math.atan2(-2*(i*k+w*j),1-2*(i*i+j*j)),pitch:Math.asin(clamp(2*(w*i-j*k),-1,1))}
}
function sampleView(v,t,changed){
 if(changed){p.air=v.air||0;samples=[];playAt=t-.15;focusFade=clock}
 samples.push({air:v.air||0,x:v.x,y:v.y,z:v.z,yaw:v.yaw,pitch:v.pitch,low:v.low,down:v.down,t})
 if(samples.length>16)samples.shift()
}
function spectate(dt){
 if(!samples.length)return
 let end=samples.at(-1).t
 playAt=clamp(playAt+dt*clamp(1+(end-playAt-.16)*1.65,.82,1.15),samples[0].t,end)
 while(samples.length>2&&samples[1].t<=playAt)samples.shift()
 let [a,b=a]=samples,f=clamp((playAt-a.t)/max(.001,b.t-a.t)),rot=slerpView(a,b,f),u=1-Math.exp(-dt*30)
 for(let axis of ['x','y','z'])p[axis]=mix(p[axis],mix(a[axis],b[axis],f),u)
 p.pitch=mix(p.pitch,rot.pitch,u);p.yaw+=wrap(rot.yaw-p.yaw)*u
 p.air=mix(p.air||0,mix(a.air,b.air,f),u);p.low=a.low;p.down=a.down
}
function emotePanel(){page('gestures',()=>T('gest').split(',').map((s,i)=>btn(s,()=>{send('gesture',{i});resume()})).join(''),team)}
function ally(){
 if(!online||!mine||mine.down||mine.dead)return null
 return roster.find(q=>q.down&&!q.dead&&q.id!==selfId&&dist(p,q)<2.21&&!ray(cam,pt(q.x,q.y+.36,q.z)))
}

if(location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('/sw.js').catch(()=>{})
