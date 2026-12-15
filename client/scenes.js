function pine(x,z,h,on,snow){
 let n=low?6:10
 cone(x,0,z,h*.06,h*.032,h*.83,wood,4,7)
 for(let j=0;j<6;j++){
 let r=h*(.284-j*.034),y=h*(.125+j*.13)
 cone(x,y,z,r,.002,h*.275,j%2?0x194339:0x195047,9,n)
 if(snow)cone(x,y+h*.046,z,r*.85,.012,h*.234,0xadc6ca,2,n)
 for(let i=0;i<n;i++){
 let a=i*2*pi/n+j*.36,X=x+r*.96*sin(a),Z=z+r*.96*cos(a),s=h*(i%2?.038:.027)
 box(X,y+.02,Z,s,s,s,i%3?0xffda7f:0xc32c28,on?6:13,a,.6)
 }}
 for(let i=0;i<5;i++)box(x,h*1.05,z,h*.024,h*.154,h*.018,gold,on?6:0,0,i*pi/5)
 for(let i=0;i<4;i++){let a=i*1.55,w=h*.118,X=x+w*1.57*sin(a),Z=z+w*1.57*cos(a)
 box(X,w*.41,Z,w,w*.82,w,i%2?red:0x285749,2);box(X,w*.42,Z,.17*w,w*.85,w*1.04,gold,13)}
}
function stringLights(x,y,z,L,on){
 let n=Math.ceil(L*3)
 for(let i=0;i<n;i++){let a=x+L*i/n,b=y-.13*abs(sin(i*pi/8))
 box(a,b,z,L/n+.02,.061,.066,0x214336);box(a,b-.058,z,.064,.089,.064,i%5?0xffbd63:red,on?6:0)}
}
function cabin(t,menu,list){
 group(0,0,0)
 box(-8.37,1.7,-5.32,.04,.08,.14,!menu&&g.blackout?red:0x5dffa1,6)
 if(!menu)fury(t)
 let on=menu||!g.blackout&&!(g.dimUntil>g.t)
 if(winter()){
 if(on&&abs(cam.x+3.36)<6&&cam.y<3&&cam.z>1)list.unshift([-3.36,1.44,5.01,2.1]);if(menu||hypot(cam.x+11,cam.z-10)<9)list.unshift([-11,3.5,10,5])
 if(cam.z> -12){
 if(menu||dist(cam,pt(-11,3,10))<(low?19:34))pine(-11,10,8.85,true,true);else cone(-11,0,10,2.26,0,8.8,0x295145,9,7)
 stringLights(-8,5.91,6.16,16,on);stringLights(-2.5,2.72,8.62,5,on)
 for(let s of [-1,1]){box(4.13*s,7.14,0,9.31,.087,12.88,0xcbd5d9,2,0,-s*.47);box(13+1.4*s,3.82,-.5,3.14,.081,9.77,0xb9c8d4,2,0,-s*.47)}
 let entry=doors.find(o=>o.x===0&&o.z===6&&o.y<3)
 if(entry&&entry.hits<4){let b=leaf(entry);group(b.x,0,b.z,b.r)
 for(let i=0;i<18;i++){let a=i*pi/9;box(.34*sin(a),1.74+.34*cos(a),.12,.15,.16,.12,i%4?0x326447:red,0,0,-a)}group(0,0,0)}
 }
 if(!menu&&abs(cam.x)<12&&abs(cam.z)<10){
 pine(-3.36,5.01,2.34,on,false)
 stringLights(-7,2.56,-5.33,4,on);stringLights(-7,5.54,5.79,4,on);stringLights(2.6,5.54,-5.8,3,on)
 for(let i=0;i<15;i++)box(.092,1.01+i*.19,2.8-i*.38,.096,.14,.132,i%3?0x215b38:red,on&&i%4===1?6:0)
 for(let i=0;i<3;i++){box(-4+i*.58,1.08,.98,.19,.46,.082,red,2,0,-.11);box(-4+i*.58,1.28,.99,.22,.092,.09,white);cone(-4+i*.58,1.38,.59,.06,.06,.23,white);cone(-4+i*.58,1.61,.59,.03,0,.085,gold,6,6)}
 }
 for(let s of [-1,1]){
 box(s*16,-.003,9.46,32,.018,2.77,0xa6bbc6,2)
 box(s*16,.005,-13.08,31,.022,3,0xadc6ce,2)
 box(s*16,.006,21.78,32,.023,5.1,0xbbcdd4,2)
 let x=s*9,z=9.57
 for(let j=0;j<3;j++)cone(x,.03+j*.45,z,.48-j*.095,.33-j*.084,.45,white,2,9)
 cone(x,1.34,z,.31,.21,.35,black);for(let i of [-1,1])box(x+i*.1,1.19,z+.207,.061,.06,.058,black)
 }
 for(let a of homes)if(hypot(a.x-cam.x,a.z-cam.z)<(low?17:32)){
 let Y=a.two?6:3
 if(a.i%3)for(let s of [-1,1])box(a.x+s*2.7,Y+1.48,a.z,6.16,.08,11,white,2,0,-s*.47)
 else box(a.x,Y+.1,a.z,10,.12,10,white,2)
 stringLights(a.x-5,Y-.18,a.z+5.14,10,on)
 }
 if(!menu&&g.t>=g.sleigh&&g.t<g.sleigh+12)sleigh((g.t-g.sleigh)/12,t)
 }else{cone(-11,0,10,2,0,7,0x1d4138,9);cone(-3.36,0,5.01,.54,0,1.72,0x285943,9)}
 if(!menu&&winter()&&dist(cam,pt(-4,1,-2))<9){
 for(let i=0;i<4;i++){let X=-5.16+i*.2;cone(X,1.025,-2.33,.072,.072,.023,0xb67540,2,8);box(X,1.05,-2.33,.041,.004,.042,white)}
 for(let j=0;j<2;j++)cone(-4.21+j*.22,1.024,-2.1,.072,.082,.16,j?red:0x234e45,13)
 box(-3.88,3.93,5.56,.19,.17,.17,red,2);box(-3.88,4.015,5.56,.033,.01,.18,gold)
 }
 if(!menu&&g.unit){
 let r=g.unit
 patrol(r,list)
 for(let q of r.team){
 if(r.drive&&g.t>r.drive+.75||dist(q,cam)>34)continue
 let v=q.draw||q,alpha=r.drive?clamp((g.t-r.drive)/.75):clamp(1-(g.t-r.start)/.85)
 person({x:v.x,y:v.y-alpha*2.1,z:v.z,yaw:pi-q.rot,skin:q.j>0?4:5,gait:!q.moving||q.alert||r.neutral&&!r.leave?0:.85,phase:q.walk,officer:true,hand:q.alert||q.inspect>g.t?g.t+1:0},t,dist(v,cam)>14)
 if(dist(v,cam)<10)list.unshift([v.x+sin(q.rot),1.36+v.y,v.z+cos(q.rot),-1.74])
 }
 }
}
function sleigh(u,t){
 let x=u*94-47,z=-7,y=13+sin(u*pi)*3
 if(!indoor(p)&&!ray(cam,pt(x,y,z))){
 let f=forward()
 if(((x-cam.x)*f.x+(y-cam.y)*f.y+(z-cam.z)*f.z)>dist(cam,pt(x,y,z))*.88)unlock('snowSky')
 if(t>(g.jingle||0)){g.jingle=t+.69;tone(1760,.6,.6,pt(x,y,z),'sine',1710,0,'ambience')}
 }
 group(x,y,z);box(0,0,0,2.5,.82,1.3,red);box(-1,.56,0,.26,1.3,1.3,red)
 cone(0,.36,0,.52,.3,.86,red);cone(0,1.2,0,.26,.27,.43,white);cone(0,1.63,0,.31,0,.52,red)
 for(let j of [-1,1]){
 box(0,-.68,j*.63,3,.1,.1,gold,6);box(3.7,0,j*.67,5.1,.034,.037,gold)
 for(let i=0;i<2;i++){
 let a=3+i*2.8,b=.27*sin(t*6+i+j)
 box(a,b,j*.76,1.68,.66,.5,wood);box(a+.78,b+.57,j*.76,.49,.87,.44,wood,4,0,-.32)
 box(a+1.1,b+.91,j*.76,.32,.25,.35,red,6)
 for(let s of [-1,1]){box(a+s*.56,b-.58,j*.76,.14,.98,.18,wood,4,0,s*.53*sin(t*6+i))
 box(a+.72,b+1.29,j*.76+s*.18,.07,.82,.08,gold,4,0,.51)}
 }}
 for(let i=1;i<=24;i++)box(-1-i*.37,sin(t*5+i)*.31,cos(i),.044,.042,.044,gold,6)
 group(0,0,0)
}
const suits=[0x9b554a,0x345875,0xc29850,0x426453,0x826584,0x326487,0x321345,0x762453]
function identity(){
 let i=p.skin??read('look')??0
 return {coat:p.wraith?black:suits[i],pants:i%3===0?0x293e54:0x292935,shoe:i%2?dark:0xa5a49c,tan:p.wraith?black:[0xe9b996,0x8c553e,0xbf8460,0xe2ad88,0x8a4f39,0xd69a6e,0xd9ad85,0xb27c61][i]}
}
function person(v,t,lod){
 let i=v.skin,C=v.officer?0x24374b:online?coats[i]:suits[i],tan=[0xe9b996,0x8c553e,0xbf8460,0xe2ad88,0x8a4f39,0xd69a6e,0xd9ad85,0xb27c61][i],hair=[0x43211c,0x251c19,0x171319,0x855232,0x221c20,0x4f352b,0xcf9859,0x241b19][i],jeans=i%3===0?0x293e54:0x292935
 let r=pi-(v.ride?v.heading??v.yaw:v.yaw),N=lod?6:12,walk=(v.gait||0)*sin(v.phase),c=v.down?.61:v.ride?.08:v.low||v.aiding?.36:0,H=.93-c+.009*sin(t*2)+.026*abs(walk),W=i%2?.227:.194
 let busy=v.phone||v.aiding||v.hand>g?.t,hit=v.hurt&&g.t-v.hurt<.4
 group(v.x,v.y+(v.air||0),v.z,r)
 cone(0,H-.1,0,W*.85,W,.47,C,12,N,.69)
 cone(0,H+.37,0,W,.087,.135,C,12,N,.68)
 cone(0,H+.47,0,.074,.079,.14,tan,2,N)
 for(let j of [-1,1]){
 let a=j*walk,A=[j*.104,.104+max(0,cos(v.phase)*j)*(v.gait||0)*.109,(v.ride?.22+.15*a:a*.23)-(v.down?.41:0)],K=[.111*j,.484-c*.36,.075+a*.134+c*.65]
 if(v.ride){let angle=(v.pedal||0)+(j<0?pi:0);A=[.15*j,.51+.17*sin(angle),.17*cos(angle)];K=[.15*j,.715+.11*sin(angle),.32+.06*cos(angle)]}
 joint([.086*j,H,0],K,.11,.089,jeans,12,N);joint(K,A,.086,.062,jeans,12,N);box(A[0],A[1]-.027,A[2]+.06,.141,.123,.26,i%2?dark:0xa5a49c,13)
 let B=[j*W,H+.353,0],D=[j*(W+.048),H+.062,-a*.164],F=[j*(W+.036),H-.21,-a*.31+.079]
 if(busy&&(j===1||v.aiding)){F=[j*.154,H+(v.phone?.408:.093),.35];D[2]=.123}
 if(v.gestureEnd>g?.t&&!busy){
 let u=v.gestureEnd-g.t,f=clamp(min(u,1.55-u)*5)
 if(j===1||v.gesture===5){
 let m=v.gesture,k=sin(u*10)
 let hand=[[.28+.17*k,.87,.14],[.14,.38,.51],[.19,.53,.34+.14*k],[.21,.54+.08*k,.33],[.15+.15*k,.48,.32],[j*.41,.72+.11*k,.17]][m]
 F=F.map((n,i)=>mix(n,hand[i]+(i===1?H:0),f));D=[j*(W+.09),H+.24+f*.12,.14]
 }}
 if(v.repair||v.aiding){F=[.16*j,H+.02+.09*sin(t*10+j),.42];D[2]=.17}
 if(v.ride){D=[j*.32,1.15,.18];F=[j*.22,1.11,.44]}
 joint(B,D,.092,.069,C,12,N);joint(D,F,.069,.042,i===3||i===6?tan:C,12,N);joint(F,[F[0],F[1]-.093,F[2]+.045],.047,.04,tan,2,N)
 if(v.officer&&j===1){box(F[0],F[1]-.02,F[2]+.11,.079,.082,.227,black,13);box(F[0],F[1]-.02,F[2]+.23,.06,.064,.021,0xffeabc,6)}
 if(j===1&&v.phone){box(F[0],F[1]+.04,F[2],.088,.175,.014,black);box(F[0],F[1]+.04,F[2]-.01,.08,.152,.008,0x70cadd,6)}
 if(!lod){box(.084*j,H+.063,.133,.087,.098,.017,jeans,12);box(.014*j,H+.208,.14,.006,.407,.009,0xc7b9a5)}
 }
 if(opt.blood&&v.hurt&&g.t-v.hurt<28)box(.091,H+.29,.14,.079,.102,.012,0x631c1c)
 if(i%3===0)cone(0,H+.424,-.062,.175,.154,.11,jeans,12,N)
 let Y=H+.548+(hit?-.054:0),z=.039+.05*(v.pitch||0)
 cone(0,Y,z,.067,.115,.109,tan,2,N);cone(0,Y+.109,z,.115,.101,.116,tan,2,N);cone(0,Y+.178,z-.018,.131,.086,.103,hair,12,N)
 if(!lod){for(let j of [-1,1]){
 box(.048*j,Y+.124,z+.105,.032,.012,.011,black)
 box(.047*j,Y+.15,z+.1,.051,.011,.014,hair)
 box(.111*j,Y+.115,z,.032,.054,.033,tan)
 if(i%2===0)cone(.097*j,Y-.042-i*.012,z-.038,.036,.046,.267+i*.012,hair,12,8)
 }box(0,Y+.092,z+.117,.026,.048,.036,tan);box(0,Y+.044,z+.092,.062,.009,.021,0x7c4034)
 if(i===1||i===7)cone(0,Y,z+.014,.084,.104,.052,hair,12,10)
 if(i===5||i===4){cone(0,Y+.213,z,.136,.091,.091,C,12);box(0,Y+.217,z+.135,.184,.016,.113,C)}}
 if(v.officer){
 box(0,H+.19,0,.47,.41,.344,0x151e2c,12)
 box(0,H+.02,0,.51,.063,.38,black)
 box(.101,H+.29,.181,.067,.086,.036,gold,13,0,.56)
 box(-.129,H+.285,.186,.079,.143,.05,black)
 box(-.132,H+.38,.18,.01,.094,.02,black)
 box(.158,H+.04,.192,.074,.084,.056,white,6)
 box(.249,H-.09,0,.095,.24,.11,black)
 box(-.249,H-.16,0,.058,.38,.055,black)
 }
 group(0,0,0)}


function patrol(r,list){
 let x=carX(r,g.t),t=g.t-r.eta,open=max(clamp(1-abs(t-.4)/1.48),r.drive?clamp(1-abs(g.t-r.drive)/1.2):0)
 if(abs(x)>52||hypot(x-cam.x,16-cam.z)>48)return
 group(x,0,16)
 const paint=0x1b2736,steel=0xacbbc3
 box(0,.61,0,4.66,.59,1.87,paint,13)
 box(-.2,1.14,0,2.49,.67,1.75,0x172332,8)
 box(-.2,1.49,0,2.6,.089,1.84,paint,13)
 box(1.61,.927,0,1.33,.089,1.86,paint,13)
 box(2.36,.44,0,.16,.17,1.91,steel,13)
 for(let k=-3;k<=3;k++)box(2.35,.726,k*.12,.047,.27,.042,steel,13)
 for(let s of [-1,1]){
 box(-.18,1.62,s*.38,.34,.16,.74,s>0?0xff2421:0x297aff,opt.flicker&&sin(g.t*5)*s<0?0:6)
 box(2.34,.76,s*.69,.07,.231,.41,0xffeace,6);box(-2.34,.74,s*.65,.06,.19,.4,red,6)
 box(-.75,.79,s*.946,1.03,.54,.04,white);box(-.1,1.13,s*.891,.09,.7,.05,paint)
 for(let j of [-1,1]){
 let X=j*1.51,Z=s*.92
 joint([X,.38,Z-.14],[X,.38,Z+.14],.376,.376,black,12,16)
 for(let i=0;i<6;i++){let a=i*pi/3-x*2.68;box(X+.121*sin(a),.38+.121*cos(a),s*1.07,.067,.21,.03,steel,13,0,-a)}
 }
 let a=s*open*1.14;group(x+.97-.56*cos(a),0,16+s*.95+.56*sin(a),a)
 box(0,.81,0,1.13,.54,.07,white);box(0,.77,0,.91,.12,.088,paint);box(.06,.77,0,.24,.23,.1,gold,13,0,.785)
 box(0,1.43,0,1.13,.056,.07,paint);box(-.53,1.24,0,.06,.43,.07,paint)
 group(x,0,16)
 }
 group(0,0,0);list.unshift([x+3,.86,16,3.4])
}
function fury(t){
 let u=clamp((g.t-g.gate)/2.4||0),b=g.beast
 if(hypot(cam.x-25,cam.z+23)<40){
 box(27.92,1.52,-22.68,.29,.18,.047,u?0x74ff91:red,6)
 for(let j=-8;j<=8;j++)box(25+j*.27,2+u*4,-22.91,.078,4,.11,0x9eafc0,13)
 for(let y of [.14,2,3.86])box(25,y+4*u,-22.91,4.55,.11,.15,black,13)
 if(u)box(25,4.52,-22.91,.33,.32,.3,red,6)
 }
 if(!b||dist(cam,b)>38)return
 let down=b.fell?clamp(min((g.t-b.fell)*2,(b.stun+.8-g.t)*1.25)):0,fur=0xe2e3d6,shade=0xb9c5bf,lod=low||dist(cam,b)>14,lung=.05*sin(t*3),bite=b.bite?clamp(1-abs(g.t-b.attack-b.delay)*2.5):b.state==='roar'?.7:0,rear=b.state==='rear'?sin(pi*clamp((g.t-b.attack)/1.11)):0
 group(b.draw?.x??b.x,0,b.draw?.z??b.z,b.rot)
 function oval(x,y,z,w,h,d,c,k=12){
 let N=lod?4:7
 for(let j=0;j<N;j++){let a=pi*j/N,r=pi/N;cone(x,y-h*cos(a),z,w*sin(a),w*sin(a+r),h*(cos(a)-cos(a+r)),c,k,lod?7:13,d/w)}
 }
 let y=1.21-.61*down+rear*.55,pace=clamp((b.speed||0)/1.12)
 oval(0,y,0,.69,.69+lung,1.28,fur);oval(0,y+.17,.57,.72,.75,.79,fur)
 for(let s of [-1,1])for(let j of [-1,1]){
 let x=.42*s,v=sin(b.step+(j===1?.7:0))*s*j*(1-down)*pace,z=.72*j+.3*v,h=.16+max(0,v)*.18+(j===1?rear*1.22+bite*.18:0)
 joint([x,y,z-.29*v],[x,h,z],.32,.19,shade);oval(x,h,z+.1,.23,.15,.32,fur)
 if(!lod)for(let a=-1;a<=1;a++)box(x+a*.1,h-.064,z+.39,.048,.062,.12,black)
 }
 let h=y+.34+lung-.28*bite+rear*.57+(b.state==='idle'?.135*sin(t*2)-.22:0)
 oval(0,h,1.25,.47,.47,.53,fur)
 oval(0,h-.1,1.65,.278,.21,.38,shade);oval(0,h-.05,1.97,.178,.12,.098,black)
 oval(0,h-.30-bite*.31,1.67,.255,.097,.32,shade)
 oval(0,h-.27-bite*.135,1.68,.232,.052+.164*bite,.296,0x3c1921)
 if(!lod)for(let j=-3;j<=3;j++){cone(j*.064,h-.38,1.94,.005,.032,.096,white,2,6);cone(j*.062,h-.27-bite*.31,1.93,.028,0,.088,white,2,6)}
 if(winter()&&!lod)for(let j=0;j<4;j++){let f=(t*.75+j*.08)%1;oval(sin(t+j)*.046,h-.1+f*.24,2+f*.43,.051*sin(pi*f),.044,.066,0x8b9ba7,2)}
 if(!lod)for(let j=0;j<24;j++){let a=pi*j/12;cone(.47*sin(a),h-.38+.17*cos(a),1.23+.23*cos(a),.001,.071,.24,j%2?shade:fur,12,5)}
 for(let j of [-1,1]){
 oval(.32*j,h+.34,1.18,.14,.17,.12,shade)
 oval(.229*j,h+.084,1.69,.084,.063,.038,0xff1806,6)
 cone(.148*j,h-.43,1.85,.006,.055,.18,white)
 if(!lod)cone(.145*j,h-.48-(t%1)*.34,1.85,.016,.002,.081,0xc1d6e3)
 }
 group(0,0,0)
}

function cycles(){
 for(let b of g.bikes||[]){
 if(dist(cam,b)>24)continue
 group(b.x,0,b.z,pi/2-b.yaw)
for(let a of [-.64,.64])for(let i=0;i<22;i++){let q=pi*i/11+b.spin;box(a+.346*cos(q),.38+.346*sin(q),0,.11,.047,.056,black,0,0,q+pi/2);if(i%2===0)box(a+.163*cos(q),.38+.163*sin(q),0,.336,.01,.01,0xb5bbbd,0,0,q)}
for(let [x,y,X,Y] of [[-.64,.38,-.21,.86],[-.21,.86,.012,.41],[.012,.41,-.64,.38],[.012,.41,.48,.88],[-.21,.86,.48,.88],[.64,.38,.43,1.08]])joint([x,y,0],[X,Y,0],.027,.025,b.id%2?0xa34135:0x358795,13,6)
for(let j of [-1,1]){
 let a=b.spin*.39+(j>0?pi:0)
 let px=.17*cos(a),py=.41+.17*sin(a)
 joint([0,.41,j*.064],[px,py,j*.121],.019,.018,0x8f9796,13,6);box(px,py,j*.154,.111,.03,.105,black)
 }
 box(-.22,.91,0,.26,.046,.118,black);box(.43,1.08,0,.042,.046,.49,black);group(0,0,0)
 }
}
