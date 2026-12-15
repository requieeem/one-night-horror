'use strict'
const http=require('node:http'),fs=require('node:fs'),crypto=require('node:crypto'),match=require('./generated')
const port=Number(process.env.PORT||3000),allow=(process.env.ALLOWED_ORIGINS||('http://localhost:'+port+',http://127.0.0.1:'+port)).split(',').map(s=>s.trim())
const rooms=new Map(),clients=new Set(),id=()=>crypto.randomBytes(18).toString('base64url')
function text(s,n){return typeof s==='string'?s.replace(/[\x00-\x1f<>\u202a-\u202e]/g,'').trim().slice(0,n):''}
function number(n,a,b){return Number.isInteger(n)&&n>=a&&n<=b?n:a}
function opts(a){return {holiday:a.holiday!==false,max:number(a.max,2,6),diff:number(a.diff,0,2),public:a.public===true,rejoin:a.rejoin!==false,name:text(a.name,22)||'Night'}}
function blast(r,a){for(let m of r.members)m.ws?.send(a)}
function lobby(r){blast(r,{k:'room',code:r.code,host:r.host,config:r.config,list:r.members.map(({id,name,skin,ready,ws,mic})=>({id,name,skin,ready,mic,connected:!!ws})),playing:!!r.game})}
function remove(c,final=false){
 let r=c.room,m=c.user;if(!r||m.ws!==c)return
 c.room=null;c.user=null;r.game?.connected(m.id,false);m.ws=null;m.mic=false;m.left=Date.now();m.ready=false
 if(final||!r.config.rejoin){m.token=null
 if(r.game){let v=r.game.players.find(q=>q.id===m.id);v.dead=true;v.hp=0}
 r.members=r.members.filter(a=>a!==m)}
 if(m.id===r.host)r.host=r.members.find(q=>q.ws)?.id
 if(!r.members.length)rooms.delete(r.code);else lobby(r)}
function join(c,r,m){
 r.game?.connected(m.id,true);m.ws=c;c.rev=null;c.room=r;c.user=m;r.host||=m.id
 c.send({k:'joined',id:m.id,token:m.token,code:r.code});lobby(r)}
function message(c,a){
 let err=reason=>c.send({k:'error',reason}),r=c.room,m=c.user,k=a.k,now=Date.now()
 if(k==='ping'&&Number.isFinite(a.time))return c.send({k:'pong',time:a.time})
 if(!r){
 if(k!=='reconnect'&&now-(c.lastTry||0)<300)return err('invalid')
 c.lastTry=now
 if(a.vsn!==31)return err('version')
 if(k==='list')return c.send({k:'list',rooms:[...rooms.values()].filter(x=>x.config.public&&!x.game).map(x=>[x.code,x.config.name,x.members.length,x.config.max,x.config.diff])})
 if(k==='create'){
 if(rooms.size>=Number(process.env.MAX_ROOMS||24))return err('full')
 let code;do{code=Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[crypto.randomInt(32)]).join('')}while(rooms.has(code))
 r={code,config:opts(a),members:[],created:now};rooms.set(code,r)
 }else{
 if(!['join','reconnect'].includes(k)||!(/^[A-Z0-9]{6}$/).test(a.code))return err('invalid')
 r=rooms.get(a.code);if(!r)return err('missing')
 if(k==='reconnect'){
 let old=r.members.find(q=>q.token&&q.token===a.token)
 if(!old||!r.config.rejoin||now-old.left>45000)return err('expired')
 if(old.ws){old.ws.room=null;old.ws.socket.destroy()}
 old.left=0;return join(c,r,old)}
 if(r.game)return err('started')
 if(r.members.length>=r.config.max)return err('full')}
 let user={id:id(),token:id(),skin:number(a.skin,0,7),name:text(a.nick,18)||'Guest '+(r.members.length+1),ready:false}
 r.members.push(user);return join(c,r,user)}
 if(k==='leave')return remove(c,true)
 if(['chat','rtc','mic'].includes(k)&&r.game?.players.find(v=>v.id===m.id)?.dead)return
 if(k==='mic'){m.mic=!!a.on;blast(r,{k:'mic',id:m.id,on:m.mic});return}
 if(k==='rtc'){
 let other=r.members.find(x=>x.id===a.id)
 if(m.mic&&other?.mic&&other!==m&&other.ws&&typeof a.data==='string'&&a.data.length<=10240)other.ws.send({k:'rtc',id:m.id,data:a.data});return}
 if(k==='chat'){
 if(now-(m.lastChat||0)<850)return
 m.lastChat=now;let q=number(a.q,-1,7),body=text(a.body,160)
 if(body||q>=0)blast(r,{k:'chat',id:m.id,name:m.name,q,body});return}
 if(k==='kick'&&r.host===m.id&&a.id!==m.id){
 let victim=r.members.find(x=>x.id===a.id)?.ws
 if(victim){victim.send({k:'error',reason:'expired'});remove(victim,true)}return}
 if(k==='return'&&r.done&&m.id===r.host){r.done=null;r.game=null;r.created=now;r.key=null;for(let u of r.members){u.ready=false;if(u.ws)u.ws.rev=null}lobby(r);return}
 if(r.game){if(!r.done)r.game.input(m.id,a);return}
 if(k==='ready'){m.ready=!m.ready;lobby(r)}
 if(r.host!==m.id)return
 if(k==='handover'&&r.members.some(u=>u.id===a.id&&u.ws)){r.host=a.id;lobby(r);return}
 if(k==='config'&&a.max>=r.members.length&&a.max<=6){r.config=opts(a);for(let u of r.members)u.ready=false;lobby(r)}
 if(k==='start'&&r.members.length>=2&&r.members.every(q=>(q.ready||q.id===r.host)&&q.ws)){
 r.game=match(r.members,r.config);r.last=performance.now();r.acc=0;r.started=now;lobby(r)}
}
const app=http.createServer((req,res)=>{
 const types={'/sw.js':'application/javascript','/icon.png':'image/png','/manifest.webmanifest':'application/manifest+json'};if(Object.hasOwn(types,req.url)){res.setHeader('Content-Type',types[req.url]);return fs.createReadStream(__dirname+'/../client'+req.url).pipe(res)}
 if(req.url==='/health'){res.end('OK');return}
 if(req.url.split('?')[0]==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(__dirname+'/../client/index.html').pipe(res)}
 res.writeHead(404).end()})
// RFC 6455 subset: one masked UTF-8 JSON message per client frame, no extensions.
app.on('upgrade',(req,socket,head)=>{
 let key=req.headers['sec-websocket-key']
 if(req.url!=='/ws'||req.headers.upgrade?.toLowerCase()!=='websocket'||req.headers['sec-websocket-version']!=='13'||!key||clients.size>=180||!allow.includes(req.headers.origin))return socket.destroy()
 let accept=crypto.createHash('sha1').update(key+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')
 socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+accept+'\r\n\r\n')
 function frame(b,op=1){
 if(socket.destroyed)return
 if(socket.writableLength>262144||b.length>65535)return socket.destroy()
 let h=b.length<126?Buffer.from([128+op,b.length]):Buffer.from([128+op,126,b.length>>8,b.length&255]);socket.write(Buffer.concat([h,b]))}
 let c={socket,send:a=>frame(Buffer.from(JSON.stringify(a)))},buf=Buffer.alloc(0),last=Date.now(),budget=85
 clients.add(c);socket.setNoDelay(true);socket.setTimeout(35000,()=>socket.destroy())
 socket.on('error',()=>socket.destroy());socket.on('close',()=>{clients.delete(c);remove(c)})
 function parse(data){try{
 buf=Buffer.concat([buf,data])
 while(buf.length>=2){
 let op=buf[0]&15,n=buf[1]&127,h=2
 if((buf[0]&240)!==128||!(buf[1]&128)||n===127||![1,8,9,10].includes(op)||op>7&&n>125)return socket.destroy()
 if(n===126){if(buf.length<4)return;n=buf.readUInt16BE(2);h=4}
 if(n>12288)return socket.destroy()
 if(buf.length<h+4+n)return
 let b=buf.subarray(h+4,h+4+n);for(let i=0;i<n;i++)b[i]^=buf[h+i%4];buf=buf.subarray(h+4+n)
 let now=Date.now();budget=Math.min(85,budget+(now-last)*.05)-1;last=now;if(budget<0)return socket.destroy()
 if(op===8){frame(b,8);return socket.end()}
 if(op===9){frame(b,10);continue}if(op===10)continue
 let a=JSON.parse(b.toString())
 if(n>2048&&a?.k!=='rtc')return socket.destroy();if(!a||typeof a.k!=='string'||Array.isArray(a))return socket.destroy()
 message(c,a)
 }
 }catch{socket.destroy()}}
 socket.on('data',parse);if(head.length)parse(head)
})
let tick=0
setInterval(()=>{
 tick++;let now=Date.now()
 for(let r of rooms.values()){
 try{
 for(let m of [...r.members])if(!m.ws&&now-m.left>45000){
 r.members=r.members.filter(x=>x!==m)
 let v=r.game?.players.find(q=>q.id===m.id);if(v){v.dead=true;v.hp=0}lobby(r)}
 if(!r.members.length||!r.game&&now-r.created>1800000||r.done&&now-r.done>150000){
 for(let m of [...r.members])if(m.ws){m.ws.send({k:'error',reason:'expired'});remove(m.ws,true)}
 rooms.delete(r.code);continue}
 if(!r.game||r.done)continue
 let mark=performance.now();r.acc+=Math.min(180,mark-r.last);r.last=mark
 while(r.acc>=1000/30){r.game.tick(1/30);r.acc-=1000/30}
 if(tick%2===0){let a=r.game.snapshot()
 let key=JSON.stringify([a.objects,a.loot]);if(key!==r.key){r.key=key;r.rev=(r.rev||0)+1}
 for(let m of r.members)if(m.ws){
 let changes=m.ws.rev===r.rev?{objects:undefined,loot:undefined}:{}
 let players=a.players.map(v=>v.id===m.id?v:{...v,busy:!!(v.callState||v.ring||v.down||!v.batt),callState:undefined,blockedCalls:undefined,result:undefined,missed:undefined,logs:undefined,texts:undefined,counts:undefined,bag:undefined,equipped:v.bag[v.slot]})
 m.ws.send({...a,...changes,players,events:a.events.filter(b=>!['voice','msg','heard'].includes(b[0])||b[1]===m.id)})
 m.ws.rev=r.rev}
 if(a.ended!==null)r.done=now}
 }catch(error){console.error(error);for(let m of r.members)m.ws?.socket.destroy();rooms.delete(r.code)}
 }
},1000/30).unref()
app.listen(port,'0.0.0.0',()=>console.log('Listening',port))
module.exports={app,rooms}

