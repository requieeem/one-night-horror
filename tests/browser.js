// Windows smoke tests with a local Edge profile and SwiftShader. No microphone access.
const fs=require('node:fs'),proc=require('node:child_process'),url=require('node:url')
const edge=process.env.EDGE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
fs.mkdirSync('work',{recursive:true})
for(const name of ['legacy','solo','controls']){
 const script=fs.readFileSync('tests/'+name+'.js','utf8')
 const source=fs.readFileSync('single.html','utf8').replace('alpha:false','preserveDrawingBuffer:true,alpha:false').replace('await new Promise(r=>requestAnimationFrame(r));','').replace('main();requestAnimationFrame(loop)','main();').replace(/boot\(\)\.catch\(error=>.*\n<\/script>/,()=>"boot().then(()=>{try{onresize=null;resize();"+script+";document.title='PASS GPU '+gl.getError()}catch(err){document.title=err.stack}})\n</script>")
 fs.writeFileSync('work/check.html',source)
 const r=proc.spawnSync(edge,['--headless=new','--no-first-run','--disable-background-networking','--use-angle=swiftshader','--enable-unsafe-swiftshader','--user-data-dir='+process.cwd()+'/work/edge','--window-size=1000,650','--virtual-time-budget=4000','--dump-dom',url.pathToFileURL('work/check.html').href],{windowsHide:true,maxBuffer:8e6,timeout:30000})
 const title=r.stdout?.toString().match(/<title>(.*?)<\/title>/s)?.[1]
 console.log(name,title);if(title!=='PASS GPU 0')process.exit(1)
}
