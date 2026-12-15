for(let i=0;i<3;i++){
opt.level=i;reset();g.t=200;g.call=g.event=2000
e.x=p.x;e.z=p.z+2;e.y=p.y;e.rot=0
pulse(p,7);if(!e.heard)throw Error('heard')
ai(step);if(e.state!=='listen')throw Error('reaction')
e.vanishAt=199;e.pause=0;if(!shadow()||!e.gone)throw Error('vanish')
g.t+=.27;render(7,.016);g.t=e.returnAt+.01;shadow();if(e.gone||dist(e,p)<3.34||!free(e.x,e.y,e.z)||e.hit<=g.t)throw Error('return')
g.t+=3;e.x=p.x;e.z=p.z+1;e.y=p.y;cam=pt(p.x,p.y+1.62,p.z)
for(let id of [9,10]){target=loot.find(a=>a.i===id);interact()}
p.pitch=-.28;p.yaw=pi;p.slot=p.bag.indexOf(9);use();if(e.stun-g.t!==30-5*i||p.cell!==2-i)throw Error('KO')
bag();Array.from(document.querySelectorAll('button')).find(b=>b.textContent===T('discard')).click();target=loot.find(a=>a.i===9&&a.dropped);interact();if(p.cell!==2-i)throw Error('stock after drop')
writeSave();reset(checkpoint);if(p.cell!==2-i||e.stun-g.t!==30-5*i)throw Error('saved')
for(let j=0;j<(30-5*i)*60-1;j++)update(step);if(e.state!=='stun')throw Error('early')
for(let j=0;j<4;j++)update(step);if(e.state!=='recover')throw Error('recover')
recharge();if(!p.cell)throw Error('reload')
render(5,.01)
}
