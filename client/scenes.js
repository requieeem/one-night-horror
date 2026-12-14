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
 if(cam.x>50){lab(t,list);if(t>(g.labHum||0)){g.labHum=t+1.85;tone(51,2.35,.07,null,'sine',48,0,'ambience')}return}
 box(26.43,1.55,-22.698,.245,.116,.045,!menu&&g.green>g.t?0x59ffa1:0xd63725,6)
 let on=menu||!g.blackout&&!(g.dimUntil>g.t)
 if(winter()){
 if(on&&abs(cam.x+3.36)<6&&cam.y<3&&cam.z>1)list.unshift([-3.36,1.44,5.01,2.1]);if(menu||hypot(cam.x+11,cam.z-10)<9)list.unshift([-11,3.5,10,5])
 if(cam.z> -12){
 if(menu||dist(cam,pt(-11,3,10))<(low?19:34))pine(-11,10,8.85,true,true);else cone(-11,0,10,2.26,0,8.8,0x295145,9,7)
 stringLights(-8,5.91,6.16,16,on);stringLights(-2.5,2.72,8.62,5,on)
 for(let s of [-1,1]){box(4.13*s,7.14,0,9.31,.087,12.88,0xcbd5d9,2,0,-s*.47);box(13+1.4*s,3.82,-.5,3.14,.081,9.77,0xb9c8d4,2,0,-s*.47)}
 for(let i=0;i<18;i++){let a=i*pi/9;box(.38*sin(a),2.23+.38*cos(a),6.17,.15,.16,.12,i%4?0x326447:red,0,0,-a)}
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
 for(let x of [-25,-12,0,11]){stringLights(x-4,4.4,-22.33,8,true);for(let s of [-1,1])box(x+s*2.25,5.84,-26,5.17,.11,8,white,2,0,-s*.47)}
 if(!menu&&g.t>=g.sleigh&&g.t<g.sleigh+12)sleigh((g.t-g.sleigh)/12,t)
 }else{cone(-11,0,10,2,0,7,0x1d4138,9);cone(-3.36,0,5.01,.54,0,1.72,0x285943,9)}
 if(!menu&&winter()&&dist(cam,pt(-4,1,-2))<9){
 for(let i=0;i<4;i++){let X=-5.16+i*.2;cone(X,1.025,-2.33,.072,.072,.023,0xb67540,2,8);box(X,1.05,-2.33,.041,.004,.042,white)}
 for(let j=0;j<2;j++)cone(-4.21+j*.22,1.024,-2.1,.072,.082,.16,j?red:0x234e45,13)
 box(-3.88,3.93,5.56,.19,.17,.17,red,2);box(-3.88,4.015,5.56,.033,.01,.18,gold)
 }
 if(!menu&&g.unit){
 let r=g.unit
 if(opt.flicker&&g.t>r.eta-3&&g.t<r.eta+7)list.unshift([5+sin(t*3)*5,1.6,10,4],[-5,2,10,-3])
 for(let q of r.team){
 if(dist(q,cam)>34)continue
 let v=q.draw||q,alpha=r.leave?clamp((g.t-r.leave-15)/3):0
 person({x:v.x,y:v.y-alpha*2.1,z:v.z,yaw:pi-q.rot,skin:q.j>0?4:5,gait:q.alert||r.neutral&&!r.leave?0:.85,phase:q.walk,officer:true,hand:q.alert?g.t+1:0},t,dist(v,cam)>14)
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
function lab(t,list){
 let u=g.t-p.titan,f=u>=0&&u<1.4?sin(u*2.23):0
 list.splice(0,list.length,[70,4,6,-6],[65,5,1,7],[75,10,2,-8],[70,9,4,6])
 group(70,0,0)
 box(0,-.16,0,21,.32,21,0x39434c,13);box(0,17,0,21,.5,21,0x293642,14)
 for(let j=0;j<4;j++){
 group(70,0,0,j*pi/2)
 box(0,8,-10,20,17,.28,0x253138,14)
 for(let i=-9;i<=9;i+=3){box(i,8,-9.58,.37,17,.65,0x556171,13);box(i,4,-9.18,.22,.25,.24,0xff251d,6);box(i,13,-9.1,2.21,.23,.13,0xc4f6ff,6)
 for(let k=0;k<3;k++)box(i+k*.19,7,-9.15,.074,11,.09,black)}
 box(0,5.5,-9,20,.36,2,0x798996,13);box(0,6.6,-8,20,.095,.08,gold,13)
 }
 group(70,0,-1);box(0,1.25,10.82,2.55,2.5,.12,black);box(0,1.44,10.63,.72,.27,.06,0x52ffbc,6)
 let steel=0x53647b,edge=0xa6b6c8
 for(let i=0;i<8;i++){cone(0,4+i*.69,0,1.57+.62*sin(i*.45),1.47+.56*sin(i*.45),.61,i%2?steel:0x344252,13,10,.77)
 box(0,4.32+i*.69,-1.82,.29,1.64,1.13,edge,13,0,.32);box(0,4.3+i*.69,1.51,.21,.45,.12,red,6)}
 for(let j of [-1,1]){
 for(let [a,b,A,B] of [[[1.23*j,4.36,0],[1.76*j,2.38,.76],1,.81],[[1.76*j,2.38,.76],[1.62*j,.59,0],.65,.83],[[1.99*j,8.57,0],[3.11*j,7.24,-.31],.76,.54],[[3.11*j,7.24,-.31],[2.86*j,5.09,1.42],.53,.68]])joint(a,b,A,B,steel,13)
 for(let k=-1;k<=1;k++){box(1.62*j+.48*k,.39,.73,.45,.74,2.15,edge,13);joint([2.86*j+.32*k,5.1,1.45],[2.59*j+.38*k,4.22,1.94],.19,.03,edge,13)}
 box(2.1*j,8.98,0,1.68,1.24,2.57,edge,13,0,j*.37)
 }
 for(let i=0;i<9;i++)joint([0,4-i*.4,-i*.84],[0,3.6-i*.4,-.84-i*.84],1-i*.09,.92-i*.09,steel,13,8)
 cone(0,9,0,1.16,.86,2.19,black,13)
 group(70,9.93-f*1.6,.89+f,.47*f)
 for(let j of [-1,1]){box(j*.77,.44,0,1.42,1.49,2.37,steel,13,0,-j*.34)
 box(j*.66,.49,1.44,1.06,.29+f*.29,.29,0xff180a,6,0,j*.25)
 box(j*1.26,1.34,-.54,.42,2.62,.84,edge,13,0,-j*.43)}
 box(0,-.42,1.07,1.99,.62,1.76,black,13)
 for(let i=-4;i<5;i++)box(i*.21,-.49,1.96,.13,.49,.15,edge,13)
 group(0,0,0)
}


const suits=[0x9b554a,0x345875,0x8ba123,0x644213,0x826584,0x326487,0x321345,0x762453]
function person(v,t,lod){
 let i=v.skin,C=v.officer?0x24374b:online?coats[i]:suits[i],tan=[0xe9b996,0x8c553e,0xbf8460,0xe2ad88,0x8a4f39,0xd69a6e,0xd9ad85,0xb27c61][i],hair=[0x43211c,0x251c19,0x171319,0x855232,0x221c20,0x4f352b,0xcf9859,0x241b19][i],jeans=i%3===0?0x293e54:0x292935
 let r=pi-v.yaw,N=lod?6:12,walk=(v.gait||0)*sin(v.phase),c=v.down?.61:v.low||v.aiding?.36:0,H=.93-c+.009*sin(t*2)+.026*abs(walk),W=i%2?.227:.194
 let busy=v.phone||v.aiding||v.hand>g?.t,hit=v.hurt&&g.t-v.hurt<.4
 group(v.x,v.y+(v.air||0),v.z,r)
 cone(0,H-.1,0,W*.85,W,.47,C,12,N,.69)
 cone(0,H+.37,0,W,.087,.135,C,12,N,.68)
 cone(0,H+.47,0,.074,.079,.14,tan,2,N)
 for(let j of [-1,1]){
 let a=j*walk,A=[j*.104,.104+max(0,cos(v.phase)*j)*(v.gait||0)*.109,a*.23-(v.down?.41:0)],K=[.111*j,.484-c*.36,.075+a*.134+c*.65]
 joint([.086*j,H,0],K,.11,.089,jeans,12,N);joint(K,A,.086,.062,jeans,12,N);box(A[0],A[1]-.027,A[2]+.06,.141,.123,.26,i%2?dark:0xa5a49c,13)
 let B=[j*W,H+.353,0],D=[j*(W+.048),H+.062,-a*.164],F=[j*(W+.036),H-.21,-a*.31+.079]
 if(busy&&(j===1||v.aiding)){F=[j*.154,H+(v.phone?.408:.093),.35];D[2]=.123}
 if(v.gestureEnd>g.t&&!busy){
 let u=v.gestureEnd-g.t,f=clamp(min(u,1.55-u)*5)
 if(j===1||v.gesture===5){
 let m=v.gesture,k=sin(u*10)
 let hand=[[.28+.17*k,.87,.14],[.14,.38,.51],[.19,.53,.34+.14*k],[.21,.54+.08*k,.33],[.15+.15*k,.48,.32],[j*.41,.72+.11*k,.17]][m]
 F=F.map((n,i)=>mix(n,hand[i]+(i===1?H:0),f));D=[j*(W+.09),H+.24+f*.12,.14]
 }}
 if(v.repair||v.aiding){F=[.16*j,H+.02+.09*sin(t*10+j),.42];D[2]=.17}
 joint(B,D,.092,.069,C,12,N);joint(D,F,.069,.042,i===3||i===6?tan:C,12,N);joint(F,[F[0],F[1]-.093,F[2]+.045],.047,.04,tan,2,N)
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


