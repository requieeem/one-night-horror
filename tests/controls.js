let tests=0,ok=(v,n)=>{if(!v)throw Error(n);tests++}
opt.touch=true;opt.autoRun=false;opt.lang=1;reset()
let startPos=p.z,startView=p.yaw
let finger=(id,x,y)=>({pointerId:id,pointerType:'touch',clientX:x,clientY:y}),stick=$('stick'),r=stick.getBoundingClientRect()
let old=cv.setPointerCapture
for(let el of [stick,cv,$('mb4')]){el.setPointerCapture=id=>el.held=id;el.hasPointerCapture=id=>el.held===id}
stick.onpointerdown(finger(11,r.left+r.width*.5,r.top+r.height*.5));stick.onpointermove(finger(11,r.left+r.width*.5,r.top+4));cv.onpointerdown(finger(12,340,240));$('mb4').onpointerdown(finger(13,0,0))
cv.onpointermove(finger(12,394,244));for(let j=0;j<8;j++)update(step)
ok(p.st<100&&startView!==p.yaw&&p.z>startPos,'touch input')
stick.onpointercancel(finger(11,0,0));cv.onpointercancel(finger(12,0,0));$('mb4').onpointercancel(finger(13,0,0));ok(!joy[1]&&!pointers[12]&&!keys.ShiftLeft,'cancel')
opt.left=true;mobile();ok($('touch').classList.contains('left'),'left')
cv.setPointerCapture=old
for(let o of objs.filter(a=>['radio','tap','micro','cab','tv'].includes(a.type))){target=o;interact();ok(o.on,'toggle '+o.type)}
for(let i=0;i<30;i++)update(step)
writeSave();reset(checkpoint);ok(objs.filter(a=>['radio','tap','micro','cab','tv'].includes(a.type)).every(a=>a.on),'snapshot')
for(let o of doors){ok(nearDoor(o,o.x,o.y-1.1,o.z,.23),'door closed');o.hits=4;ok(!nearDoor(o,o.x,o.y-1.1,o.z,.23),'door fragments')}
opt.level=1;reset();let door=doors.find(o=>o.z===6&&o.x===0);door.lock=true;g.t=125;g.entry=100;e.x=0;e.y=0;e.z=7;g.event=g.call=999
let stages=new Set(),entered=false
for(let i=0;i<700;i++){stages.add(door.hits);update(step);if(e.z<6)entered=true}
ok(stages.size===5&&entered,'break '+[...stages]+' '+e.z)
target=loot.find(a=>a.i===5);interact();bag();Array.from(document.querySelectorAll('section button')).find(b=>b.textContent===T('discard')).click();ok(!p.bag.includes(5)&&loot.some(a=>a.dropped),'drop')
for(let i=0;i<3;i++){opt.lang=i;for(let [k,a] of Object.entries(strings))ok(a.length===3&&a[i],k);ok(T('voice').split('~').length===20,'lines');awards();statistics();settings();resume()}
for(let i=0;i<6;i++){opt.quality=i;resize();render(2,.016);ok(!gl.getError(),'graphics '+i)}
reset();keys.KeyW=true;for(let i=0;i<9;i++)update(step);ok(p.z>startPos,'keyboard');keys={}
for(let i=0;i<4;i++){e.profile=i;g.t=140;g.entry=100;p.hide=0;e.z=p.z+1;e.x=p.x;e.y=3;e.rot=pi;e.susp=0;e.pause=0;e.hit=200;e.state='patrol';for(let j=0;j<90;j++)update(step);ok(e.state==='chase','vision '+i);p.hide=1;let a=e.last;update(step);ok(e.state!=='chase'&&e.last===a,'memory '+i)}
reset();p.x=-3.23;p.z=2.3;target=hideouts[1];interact();for(let i=0;i<8;i++)render(i*.12,.12);ok(cam.z<1&&cam.z>.3,'wardrobe');unhide();ok(!p.hide,'exit')
document.body.dataset.results=tests;

