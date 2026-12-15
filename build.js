const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8'),out=(f,s)=>fs.writeFileSync(f,s)
let s=read('shared/base.html').replaceAll('\r','')
function edit(a,b){if(!s.includes(a))throw Error(a);s=s.replaceAll(a,()=>b)}
edit('function street(',read('shared/blocks.js')+'\n'+read('shared/district.js')+'\nfunction street(')
edit('/*NIGHT*/',read('shared/mechanics.js')+'\n'+read('client/night.js')+'\n'+read('client/mobile.js')+'\n'+read('client/atlas.js')+'\n'+read('client/scenes.js')+'\n'+read('client/holiday.js').replace('DISPATCH_AUDIO',()=>read('assets/dispatch.json')))
edit('<canvas id="world"',read('client/touch.html')+'<canvas id="world"')
if(fs.existsSync('extract.js'))require('./extract')(s,read,out)


let voice=read('assets/voices.json')
function emit(path,src){src=src.replace('VOICES_HERE',()=>voice);new Function(src.split('<script>')[1].split('</script>')[0]);out(path,src)}
emit('single.html',s.replace('/*ONLINE*/',''))
if(fs.existsSync('integrate.js'))require('./integrate')(edit,read)
if(fs.existsSync('client/net.js'))emit('client/index.html',s.replace('/*ONLINE*/',()=>read('client/contacts.js')+'\n'+read('client/net.js').replace('ICE_CONFIG_HERE',()=>JSON.stringify(process.env.PUBLIC_STUN_URL?[{urls:process.env.PUBLIC_STUN_URL}]:[])).replace('SERVER_URL_HERE',()=>JSON.stringify(process.env.PUBLIC_WS_URL||''))))
