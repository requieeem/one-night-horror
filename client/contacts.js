dict(`contacts|Contacts|Контакты|Kişiler
dialPeer|Call|Позвонить|Ara
incomingPeer|Incoming call|Входящий вызов|Gelen arama
outPeer|Calling…|Вызов…|Aranıyor…
lineBusy|Line busy|Занято|Meşgul
declined|Call declined|Вызов отклонён|Arama reddedildi
hangup|Call ended|Звонок завершён|Arama sona erdi
stopPeerCall|End call|Завершить|Kapat
missedPeer|Missed|Пропущенные|Cevapsız
categories|General,Help,Teamwork,Warning|Общее,Помощь,Команда,Опасность|Genel,Yardım,Takım,Uyarı
phrases|Hi!~How are you?~Where are you?~Everything okay?~Okay.~Understood.~Thank you.~Help me!~I’m in danger!~I need a first aid kit!~I need help!~I’m hurt!~Come here!~Meet at home.~Let’s go together.~Wait for me.~I found something useful.~I called the police.~Police are here.~I’m restoring power.~The killer is near!~Be careful!~The bear is loose!~Stay away!~It’s dangerous here!|Привет!~Как дела?~Ты где?~Всё нормально?~Хорошо.~Понял.~Спасибо.~Помоги мне!~Я в опасности!~Мне нужна аптечка!~Мне нужна помощь!~Я ранен!~Подойди ко мне!~Встретимся у дома.~Пойдём вместе.~Подожди меня.~Я нашёл полезный предмет.~Я вызвал полицию.~Полиция уже здесь.~Я восстанавливаю электричество.~Убийца рядом!~Будь осторожен!~Медведь на свободе!~Не подходи сюда!~Здесь опасно!|Merhaba!~Nasılsın?~Neredesin?~Her şey yolunda mı?~Tamam.~Anladım.~Teşekkürler.~Bana yardım et!~Tehlikedeyim!~İlk yardım çantası lazım!~Yardım lazım!~Yaralandım!~Yanıma gel!~Evde buluşalım.~Birlikte gidelim.~Beni bekle.~İşe yarar bir şey buldum.~Polisi aradım.~Polis geldi.~Elektriği açıyorum.~Katil yakında!~Dikkat et!~Ayı serbest!~Yaklaşma!~Burası tehlikeli!`)
function avatar31(i=0){
 let hex=c=>'#'+c.toString(16).padStart(6,'0'),face=hex([0xe9b996,0x8c553e,0xbf8460,0xe2ad88,0x8a4f39,0xd69a6e,0xd9ad85,0xb27c61][i]),hair=hex([0x43211c,0x251c19,0x171319,0x855232,0x221c20,0x4f352b,0xcf9859,0x241b19][i])
 return '<svg width="32" height="36" viewBox="0 0 32 36" style="vertical-align:middle"><circle cx="16" cy="18" r="16" fill="#263740"/><path fill="'+hex(coats[i])+'" d="M2 34Q16 10 30 34Z"/><rect x="9" y="6" rx="7" width="14" height="17" fill="'+face+'"/><path fill="'+hair+'" d="M8 16V9Q16 -2 24 9V'+(i%2?14:21)+'L20 9 11 12Z"/><path stroke="#251711" d="M13 14v2m6-2v2"/></svg> '
}
function contacts(){
 let name=id=>esc(room.list.find(u=>u.id===id)?.name||'—')
 let card=q=>avatar31(q.skin)+name(q.id)+' · '+cast[q.skin]
 show('phone',()=>'<section id="phone" data-book><h2>'+T('contacts')+'</h2>'+room.list.filter(q=>q.id!==selfId&&q.connected&&roster.some(v=>v.id===q.id&&!v.dead)).map(q=>'<div>'+card(q)+row(btn(roster.find(v=>v.id===q.id)?.busy?'lineBusy':'dialPeer',()=>send('dial',{id:q.id}),roster.find(v=>v.id===q.id)?.busy)+btn(mine.blockedCalls?.includes(q.id)?'🔇':'🔔',()=>send('blockCall',{id:q.id})))+'</div>').join('')+'<small>'+T('missedPeer')+' · '+(mine.missed||[]).map(name).join(', ')+'</small>'+btn('back',phone)+btn('close',resume)+'</section>','mobile')
}
let lineCat=0
function callScreen(){
 let l=mine.callState;if(!l)return resume()
 let incoming=l.to===selfId,u=room.list.find(q=>q.id===(incoming?l.from:l.to)),phr=T('phrases').split('~'),i=[0,7,13,20,25]
 show('phone',()=>'<section id="phone" data-line><small>'+T(l.active?'contacts':incoming?'incomingPeer':'outPeer')+'</small><h2>'+avatar31(u?.skin)+esc(u?.name)+' · '+cast[u?.skin||0]+'</h2>'+
 (l.active?'<div id="conversation"></div>'+row(T('categories').split(',').map((z,j)=>btn((j===lineCat?'• ':'')+z,()=>{lineCat=j;callScreen()})).join(''))+phr.slice(i[lineCat],i[lineCat+1]).map((s,j)=>btn(s,()=>send('phrase',{i:i[lineCat]+j}))).join(''):incoming?btn('answer',()=>send('acceptCall')):'')+
 btn(!l.active&&incoming?'decline':'stopPeerCall',()=>send('hangup'))+btn('close',resume)+'</section>','mobile')
 transcript()
}
function transcript(){
 if($('conversation')&&mine.callState)$('conversation').textContent=mine.callState.history.slice(-4).map(([id,i])=>(room.list.find(u=>u.id===id)?.name||'—')+' · '+T('phrases').split('~')[i]).join('\n')
}
function updateLine(last){
 let l=mine.callState
 if(l&&(!last?.callState||l.active!==last.callState.active)){lineCat=0;callScreen()}
 else if(l)transcript()
 else if(last?.callState){if($('phone')?.hasAttribute('data-line'))resume();msg(mine.result?.reason||'hangup')}
 else if($('phone')?.hasAttribute('data-book')&&JSON.stringify(last?.blockedCalls)!==JSON.stringify(mine.blockedCalls))contacts()
}
