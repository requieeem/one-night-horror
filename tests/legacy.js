window.confirm=()=>true;let pass=[],check=(x,n)=>{if(!x)throw Error('FAIL '+n+' after '+pass.join());pass.push(n)},tick=n=>{for(let i=0;i<n&&mode==='play';i++)update(step)}
opt.touch=true;opt.lang=1;main();document.querySelector('nav button').click();document.querySelector('section button').click()
document.querySelector('.choose .row button').click();check(mode==='play'&&p.y===3,'new')
tick(428);check(g.ring,'ring')
action(8);check(panel==='phone'&&$('phoneclock'),'phone');answer(true);check(g.logs[0][1]&&caption>0,'answer')
for(let i=0;i<3;i++){opt.lang=i;for(category=0;category<6;category++){settings();check(document.querySelector('label'),'tab')}category=0;check(true,'settings'+i);help();bag();pause();awards();extras();resume()}
opt.lang=1;let stick=$('stick'),b=$('mb4');check(stick&&b,'mobile');let moveCount=p.z
joy=[0,-.9];keys[opt.bind[4]]=true;look(19,4);tick(9);check(p.z!==moveCount&&p.st<100,'move');joy=[0,0];keys={}
for(let s of [-1,1]){let a=pt(.97,s===1?0:3,4*s);for(let j=0;j<180;j++)move(a,0,-.045*s);check(a.y===(s===1?3:0),'stairs'+s)}
let a=pt(-1,0,3);for(let j=0;j<90;j++)move(a,-.035,0);check(a.x> -2,'closed')
target=doors[1];interact(1);check(target.lock,'lock');interact();check(!target.to,'locked stays');interact(1);interact();tick(42);for(let j=0;j<45;j++)move(a,-.035,0);check(a.x< -2,'opened')
for(let h of hideouts.slice(0,2)){target=h;interact();check(p.hide,'hide');interact();check(!p.hide,'unhide')}
g.t=g.entry-5;tick(2);target=objs.find(o=>o.type==='power');interact();target=lamps[0];interact();check(!target.on,'light')
target=loot.find(a=>a.i===1);interact();p.hp=40;use();check(p.hp===95,'heal')
target=loot.find(a=>a.i===6);interact();inspectItem();render(3,.017);resume();writeSave();reset(checkpoint);check(p.bag.includes(6)&&!lamps[0].on,'restore')
for(let typ of ['radio','relay','tv']){target=objs.find(o=>o.type===typ&&(typ!=='tv'||o.y>3));interact()}
check(mode==='end'&&ui.textContent.includes(T('end2')),'relay')
reset();tick(1250);check(g.logs.length===1&&!g.logs[0][1]&&g.texts.length,'ignore')
g.t=135;g.entry=100;e.x=p.x-1;e.z=p.z;e.y=3;e.rot=pi/2;g.call=135;director(step);g.t+=step;director(step);check(e.heard,'heard')
answer(false);g.silent=true;e.heard=null;g.call=134;director(step);g.t+=step;director(step);check(!e.heard,'silent');answer(false)
p.hp=1;tick(140);check(mode==='dead','death');ending(0)
reset();g.t=1439.99;tick(3);check(mode==='end'&&ui.textContent.includes(T('end1')),'dawn')
reset();g.t=200;p.x=0;p.z=9;p.y=0;p.service=true;phone();Array.from(document.querySelectorAll('#phone button')).find(b=>b.textContent.includes('911')).click();check(g.unit,'911');resume();g.savedByPolice=true;target=objs.find(o=>o.type==='evac');interact();check(mode==='end'&&ui.textContent.includes(T('end3')),'rescue')
reset();g.t=200;e.x=p.x;e.y=3;e.z=p.z+1;e.hp=3;for(let j=0;j<3;j++){target=loot.find(a=>a.i===6&&!a.gone);interact();g.t+=7;render(1,.02);use()}check(mode==='end'&&ui.textContent.includes(T('end4')),'defence')
reset();g.silent=true;tick(430);render(7,.016);hud();



