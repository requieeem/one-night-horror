// Node --expose-gc. Reports retained V8 heap, not browser GPU memory.
const match=require('../server/generated')
if(!global.gc)throw Error('node --expose-gc tests/repeat.js')
function session(i){
 const m=match(Array.from({length:6},(_,n)=>({id:''+n,skin:n})),{diff:i%3})
 m.g.unit={t:-54,eta:0,stage:'wait',team:[]};m.g.gate=.01
 for(let j=0;j<360;j++){m.tick(1/30);if(j%2===0)JSON.stringify(m.snapshot())}
 m.g.t=1440;m.tick(1/30)
 if(m.snapshot().ended!==1)throw Error('failed end')
}
for(let i=1;i<=10;i++){
 session(i)
 global.gc()
 console.log(i,Math.round(process.memoryUsage().heapUsed/1024),'KiB')
}
