// Generate the headless game from the same collision, perception and interaction source.
module.exports=(s,read,out)=>{
function part(a,b){let i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error(a+' '+b);return s.slice(i,j)}
let code='module.exports=function match(members,config){\nconst '+part('pi=Math.PI','cv.addEventListener')+
'const skip=()=>{},group=skip,face=skip,box=skip,cone=skip,joint=skip,unlock=skip;let p,e,g,grid=[],lootState,cam,target,clock=0,notice=0,mode="play",opt={level:config.diff},online=true;\n'+
part('const wood=','const defaults=')+part('const inside=','let rainBed')+part('const minds=','function alarm(')+part('function state(','document.addEventListener(\'pointerdown\'')+
part('function lit(','function legacySave')+part('function callGap','function director')+part('function forward()', 'function update(dt)')+read('shared/mechanics.js')+part('function recharge()', 'function phaseAmount()')+
'shell();furnish();let seed=1997;street(()=>((seed=seed*16807%2147483647)/2147483647));buildGrid();\n'+part('opt.level=clamp(opt.level','if(data?.legacy)restoreOld')+
'function environment(dt){let t=g.t;'+part('for(let o of doors){let a=o.a+','if(!g.beat')+part("for(let a of objs)if(a.type==='cab'||","p.fear=clamp(p.fear+dt")+'}\n'+read('server/world.js')+'\n}'
code=code.replaceAll("$('slit').className=o.type;","").replaceAll("$('slit').className='';","").replace('if(p.hp<=0)finish(0)','if(p.hp<=0)down(p)').replace('!nearDoor(o,p.x,p.y,p.z,.245,a)','!players.some(v=>!v.dead&&nearDoor(o,v.x,v.y,v.z,.245,a))').replace('if(i===8)return page','if(i===8)return; if(false)return page').replace(/if\(false\)return page.*\n/,'\n').replace("if(free(x,o.y-.55,z,.39))","if(free(x,o.y-.55,z,.39)&&![...players,e].some(v=>hypot(v.x-x,v.z-z)<.64))")
new Function(code);out('server/generated.js',code)
}


