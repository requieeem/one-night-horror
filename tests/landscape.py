exec(open('tests/check_browser.py').read().split('for case in')[0])
q=page(path)
q.evaluate("()=>{opt.touch=true;opt.quality=5;opt.lang=0;reset();g.call=999;g.entry=900}")
for w,h in [(568,320),(640,320),(844,390),(800,360),(924,396),(390,844),(320,568),(1024,768),(768,1024),(812,300),(812,375)]:
 q.set_viewport_size(dict(width=w,height=h))
 q.wait_for_timeout(150)
 bad=q.evaluate("""()=>{
 let fail=[]
 for(let left of [false,true])for(let preset of [0,1,2]){
 Object.assign(opt,{left,preset,positions:{mb18:[1,1],stick:[0,1]},size:78})
 for(let [k,a] of Object.entries({l:left?0:43,r:left?43:0,b:21,t:3}))document.documentElement.style.setProperty('--'+k,a+'px')
 resize();mobile()
 let r=$('touch').getBoundingClientRect()
 for(let el of document.querySelectorAll('#touch button,#stick')){
 let b=el.getBoundingClientRect()
 if(b.left<r.left-.1||b.right>r.right+.1||b.top<r.top-.1||b.bottom>r.bottom+.1||!b.width)fail.push([el.id,b.toJSON()])}
 }
 return fail}""")
 assert not bad,(w,h,bad[:2])
 print('bounds',w,h)
q.evaluate("""()=>{Object.assign(opt,{left:false,preset:1,size:54});mobile();Object.assign(p,{x:-3.65,y:3,z:3,yaw:pi/2,pitch:-.31})}""")
q.wait_for_function("target?.type==='door'",timeout=6000)
q.locator('#mb19').tap()
assert q.evaluate('target.lock')
q.locator('#mb19').tap()
assert not q.evaluate('target.lock')
q.locator('#mb18').tap()
assert q.evaluate('p.up>0||p.air>0||p.land>0')
print('PASS lock and leap')
q.evaluate("""()=>{Object.assign(p,{x:26.43,y:0,z:-21.4,yaw:0,pitch:-.11});g.call=999}""")
q.wait_for_function("target?.type==='panelCode'",timeout=6000)
q.locator('#mb6').tap()
q.wait_for_timeout(450);print('keys',q.evaluate('[panel,ui.innerText,target?.type]'),errors)
for text in ['1','2','3','4','Enter']:
 q.get_by_role("button",name=text if text!="Enter" else __import__("re").compile("enter",__import__("re").I),exact=True).tap(timeout=5500)
q.wait_for_function('basement(p)',timeout=5000)
q.evaluate("()=>{p.transit=0;p.pitch=.58;render(4,.04)}")
q.screenshot(path='lab.png')
assert q.evaluate("gl.getError()===0")
q.evaluate("""()=>{p.x=70;p.z=3;for(let i=0;i<90;i++){update(step);if(i===12)render(2,.01);if(mode==='dead')break}}""")
assert q.evaluate("mode==='dead'&&medals.includes('titanFail')")
assert not errors, errors
print('PASS keypad and titan')
b.close()
pw.stop()
