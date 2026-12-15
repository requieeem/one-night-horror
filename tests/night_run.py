exec(open('tests/check_browser.py').read().split('for case in')[0])
q=page(path)
for level in range(3):
 print('accelerated night',level,q.evaluate("""level=>{
 opt.level=level;reset()
 let h=hideouts.find(a=>a.type==='ward'&&a.y>3&&dist(p,a)<5)
 if(!h)throw Error('ward')
 let pos=pt(h.x,3,h.z+.8)
 if(!free(pos.x,pos.y,pos.z))throw Error('setup')
 Object.assign(p,pos);target=h;interact();g.silent=true
 let begin=performance.now()
 for(let i=0;mode==='play'&&i<86403;i++){
 update(step);if(!(i%3600))render(g.t,step)
 }
 if(mode==='play'||gl.getError())throw Error('night')
 return {elapsed:g.t,outcome:mode,calls:g.calls,seconds:(performance.now()-begin)/1000}
 }""",level),flush=True)
assert not errors,errors
b.close()
pw.stop()
