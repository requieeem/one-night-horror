const homes=[],furnishingRanges=[]
function residence(x,z,i){
 const side=i%2?1:-1, two=i%4===0,wallTint=[0xbba38e,0x899997,0x9f7372,0x79899a,0xb7af95][i%5],cloth=[0x6a3443,0x305448,0x37476b][i%3],front=z+5
 homes.push({x,z,two,i})
 box(x,-.12,z,10.23,.27,10.23,0x706f69,14)
 let start=0
 function mark(){if(typeof verts!=='undefined')start=verts.length}
 function finishRoom(){if(typeof verts!=='undefined')furnishingRanges.push([start,verts.length])}

 for(let y of two?[0,3]:[0]){
 wall(x,y,z-5,10,0,'',wallTint)
 for(let j of [-1,1]){
 wall(x+j*5,y,z,10,pi/2,'window',wallTint)
 wall(x+j*3.25,y,front,3.5,0,'window',wallTint)
 }
 wall(x,y,front,3,0,y?'window':'door',wallTint)
 if(!y)box(x,.023,z,9.94,.05,9.94,i%2?wood:0x86766a,i%3?1:5)
 else{
 block(x-1,2.93,z,8,.14,10,wood,1)
 for(let j of [-1,1])block(x+4,2.93,z+4*j,2,.14,2,wood,1)
 for(let k=0;k<18;k++)box(x+4,(k+1)/6-.06,z+3-(k+.5)/3,1.98,.12,.34,wood,1)
 for(let a of [0,3])wall(x+3,a,z,6,pi/2,'',wallTint)
 }
 mark();lamp(x,y,z+2)
 box(x+1,y+1.32,front-.12,.13,.21,.08,white);obj('switch',x+1,y+1.32,front-.19,{id:lamps.length-1})
 if(y){ward(x-3.4,y,z-4.38);table(x-2,y,z+3,2,1);lamp(x-2,y+.85,z+3,true);tv(x,y+1.6,z-4.87)
 block(x-3.46,3.32,z-.95,2,.64,2.5,wood,1)
 box(x-3.46,3.75,z-.95,2.02,.25,2.51,cloth,12)
 for(let s of [-1,1])box(x-3.46+s*.45,3.96,z-1.82,.8,.18,.45,white,12)
 lamp(x-2,y,z-2);plant(x+1.96,3,z+3.8);finishRoom();continue}
 let k=two?-1:side,X=x+3.22*k,Z=z+(i%3-1)*.53
 finishRoom();wall(X,y,Z,3.56,0,'door',wallTint);wall(x+1.44*k,y,(z-5+Z)/2,5+Z-z,pi/2,'',wallTint)
 mark();block(X,.31,z-3.33,1.78,.54,2.5,wood,1);box(X,.66,z-3.33,1.86,.23,2.52,white,2);box(X,.84,z-3,1.92,.18,1.83,cloth,12)
 for(let j of [-1,1])box(X+j*.43,.88,z-4.18,.75,.19,.47,0xe6dcca,12)
 ward(x+(two?-.97:-.1*k),0,z-4.37)
 let U=x-(two?1.94:3.12)*k
 block(U,.5,z-4.32,1.78,.94,.91,dark,4);box(U,1,z-4.32,1.9,.08,.99,white,5)
 for(let j of [-1,1]){
 box(U+j*.44,1.98,z-4.62,.86,.76,.51,wallTint,1)
 box(U+j*.44,1.98,z-4.35,.75,.64,.055,wood,4);box(U+j*.23,1.77,z-4.3,.18,.035,.045,gold)
 if(j===1)obj('cab',U+.43,.53,z-3.81,{on:false,slide:0})
 else {box(U-.43,.52,z-3.84,.79,.85,.05,wallTint);box(U-.24,.75,z-3.8,.23,.04,.044,gold)}
 }
 let fridge=two?x+.5:x-1.56*k
 block(fridge,1.03,z-4.4,1,2.02,.89,0x999fa0,13)
 obj('cab',fridge,1.03,z-3.91,{fridge:true,local:true,on:false,slide:0})

 cone(U,1.05,z-4.21,.19,.14,.3,cloth,13)
 table(U,0,z-1.94,1.39,.73);lamp(U, .85,z-1.94,true)
 if(i%3===0){
 box(U+.36,.986,z-1.77,.52,.28,.22,0x37444d,13);box(U+.36,1.02,z-1.65,.32,.068,.026,gold);obj('radio',U+.36,1,z-1.62)
 }else if(i%3===1)plant(U+.45,.845,z-1.89)
 else for(let j=0;j<3;j++)box(U+.38,.879+.073*j,z-1.97,.34,.07,.46,j%2?dark:cloth,1,.09*j)
 for(let j=0;j<3;j++){box(X+(j-1)*.63,1.5,z-4.84,.59,.82,.069,dark,1);box(X+(j-1)*.63,1.5,z-4.79,.5,.72,.033,j===1?cloth:wallTint,2)}
 if(i%2===0){box(x-1.17,1.36,front+.14,.115,.23,.07,black);box(x-1.17,1.36,front+.19,.065,.08,.04,gold,6);obj('bell',x-1.17,1.36,front+.24)}

 tv(X,1.64,front-.46,pi)
 box(X,.066,z+3,2.99,.04,2.92,cloth,12)
 block(X,.37,z+1.95,2.43,.54,.9,dark,1)
 box(X,.89,z+1.56,2.47,.88,.22,cloth,12)
 for(let j of [-1,1]){box(X+j*.55,.68,z+2,1.06,.24,.81,cloth,12);box(X+j*1.16,.75,z+2,.22,.63,.95,cloth,12);box(X+j*.8,1,z+1.91,.45,.45,.26,wallTint,12,0,j*.25)}
 finishRoom()
 }
 let y=two?6:3
 box(x,y,z,10,.14,10,dark)
 if(i%3)roof(x,y,z,10.8,11)
 box(x,2.69,front+.69,2.87,.2,1.6,cloth,4)
 box(x,.024,front+1.8,1.9,.04,3.6,0x938984,5)
 for(let j of [-1,1]){block(x+j*5.9,.55,z,.1,1.1,7,wood,4);for(let a=-3;a<=3;a++)box(x+j*5.9,.62,z+a,.16,1.24,.15,dark,1)}
}
function suburbs(){
 for(let j of [-1,1])for(let a=-52;a<=52;a+=4)for(let axis of [0,1]){
 let x=axis?a:j*52,z=axis?j*52:a
 box(x,1.63,z,axis?4.06:.28,3.3,axis?.28:4.06,0x4d4942,4)
 box(x,3.31,z,axis?4.06:.31,.095,axis?.31:4.06,0xa5acba,2)
 let X=x+(axis?0:j*5),Z=z+(axis?j*5:0)
 for(let b=0;b<3;b++)cone(X,b*2,Z,3.1-.68*b,0,5.4+sin(a),0x1d3734,9,7)
 }

 for(let z of [-39,32])for(let x of [-42,-28,-14,0,14,28,42])residence(x,z,homes.length)
 for(let s of [-1,1]){
 for(let z of [-10,5])residence(s*41,z,homes.length)
 box(s*33,.014,0,4,.022,98,0x303843,8)
 for(let j=-11;j<=11;j++){
 let z=j*4;box(33*s,.034,z,.081,.01,2,gold)
 let x=s*(49+sin(j));solid(x,2,z,.6,4,.6);cone(x,0,z,.32,.13,4,wood,4,7)
 for(let b=0;b<4;b++)cone(x,1+b*1.36,z,2.12-b*.38,0,3,0x2b4842,9,8)
 if(j%3===0){block(30.66*s,2,z,.14,4,.14,black);cone(30.66*s,4,z,.38,.2,.37,0xffce87,6)}
 }
 }
 for(let z of [-30,42])box(0,.011,z,97,.019,4,0x303742,8)
}
