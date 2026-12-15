const fs=require('fs'),cp=require('node:child_process')
process.env.PORT='3197';process.env.ALLOWED_ORIGINS='http://127.0.0.1:3196'
let {rooms}=require('../server/start')
let page=fs.readFileSync('client/index.html','utf8').replace(/boot\(\)\.catch\(error=>.*\n<\/script>/,`window.onerror=(m,u,l)=>fetch('/error?'+encodeURIComponent(m+l))
window.confirm=()=>true
save('ws','ws://127.0.0.1:3197/ws')
boot().then(()=>{if(location.search){document.querySelector('section button').click()}else connect('create',{diff:1,max:2})
audio();let requested=false;let ready=false,started=false
setInterval(()=>{
if(room&&!ready){ready=true;send('ready')}
if(room&&room.host===selfId&&!started&&room.list.length===2&&room.list.every(v=>v.ready)){started=true;send('start')}
if(online&&mine&&!requested){requested=true;enableMic(2)}if(online&&mine&&g.t>2&&[...links.values()].some(v=>v.pc.connectionState==='connected'&&v.level)){render(4,.016);if(gl.getError())throw Error('gl');phone();resume();bag();team();resume();chat();resume();fetch('/passed?'+selfId)}
},250)})\n</script>`)
page=page.replace('</html>','<img hidden src=/hold></html>');let passed=new Set()
require('http').createServer((q,r)=>{let [url,x]=q.url.split('?')
 if(url==='/hold'){setTimeout(()=>r.end(),18000);return}console.log(url);if(url==='/error'){console.log(decodeURIComponent(x));process.exit(2)}
 if(url==='/passed'){passed.add(x);if(passed.size===2){console.log('PASS browsers');process.exit(0)}}
 r.setHeader('Content-Type','text/html');r.end(page)
}).listen(3196,'127.0.0.1')
function run(i,url){cp.spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--autoplay-policy=no-user-gesture-required','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--disable-background-networking','--no-first-run','--use-angle=swiftshader','--enable-unsafe-swiftshader','--user-data-dir='+process.cwd()+'/work/pair'+i,'--window-size='+(i?'740,410':'980,650'),'--timeout=20000','--screenshot='+process.cwd()+'/work/page'+i+'.png','http://127.0.0.1:3196/'+url],{stdio:'ignore',windowsHide:true})}
run(0,'');let j=setInterval(()=>{let code=[...rooms.keys()][0];if(code){clearInterval(j);run(1,'?room='+code)}},200)
setTimeout(()=>{console.log('timeout',passed.size,[...rooms.values()].map(r=>[r.members.length,r.game?.g.t]));process.exit(1)},26000)


