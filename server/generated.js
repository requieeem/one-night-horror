module.exports=function match(members,config){
const pi=Math.PI,{sin,cos,hypot,abs,min,max,floor,random}=Math,clamp=(v,a=0,b=1)=>min(b,max(a,v)),pick=a=>a[floor(random()*a.length)],dist=(a,b)=>hypot(a.x-b.x,a.z-b.z,a.y-b.y),pt=(x,y,z)=>({x,y,z}),wrap=a=>Math.atan2(sin(a),cos(a)),mix=(a,b,t)=>a+(b-a)*t
const skip=()=>{},group=skip,face=skip,box=skip,cone=skip,joint=skip,unlock=skip;let p,e,g,grid=[],lootState,cam,target,clock=0,notice=0,mode="play",opt={level:config.diff},online=true;
const wood=0x996649,dark=0x342626,white=0xe2d6bf,black=0x151920,gold=0xd69c54,blue=0x456071,red=0xa52c29
let walls=[],doors=[],objs=[],lamps=[],hideouts=[],loot=[],trees=[],zones=[],tvs=[],seats=[]
function solid(x,y,z,w,h,d,glass=false){let o={x,y,z,w:w/2,h:h/2,d:d/2,glass};walls.push(o);return o}
function block(x,y,z,w,h,d,c,k=0){box(x,y,z,w,h,d,c,k);return solid(x,y,z,w,h,d)}
function obj(type,x,y,z,data={}){let o={type,x,y,z,...data};objs.push(o);return o}
function door(x,y,z,r){let o=obj('door',x,y+1.1,z,{r,a:0,to:0,lock:false,hits:0});doors.push(o)}
function wall(x,y,z,L,r=0,kind='',color=0xb4aa95){
let shift=x===2&&r&&kind==='door'?-Math.sign(z):0;z-=shift;let W=kind==='door'?1.4:kind==='window'?2.4:0
function strip(a,h,w,H,c,d=.16,coll=true,k=2){let X=x+a*cos(r),Z=z-a*sin(r);box(X,y+h,Z,w,H,d,c,k,r);if(coll)solid(X,y+h,Z,r?d:w,H,r?w:d)}
for(let side of [-1,1]){let a=side*(L+W)/4-shift/2,w=(L-W)/2-side*shift;strip(a,1.5,w,3,color,.16,true,3);strip(a,.09,w,.16,white,.21,false);strip(a,2.84,w,.12,white,.22,false)}
if(!kind)return
let H=kind==='door'?2.32:2.46
strip(0,(H+3)/2,W,3-H,color,.16,true,3)
for(let s of [-1,1])strip(s*W/2,H/2,.09,H,white,.23,false)
strip(0,H,W+.14,.11,white,.23,false)
if(kind==='door'){door(x,y,z,r);return}
strip(0,.41,W,.82,color,.16,true,3);strip(0,.82,W+.16,.1,white,.34,false)
strip(0,1.63,.065,1.6,white,.1,false);strip(0,1.62,W,.055,white,.1,false)
let pane=solid(x,y+1.62,z,r?.12:W,1.62,r?W:.12,true)
if(!r)obj('curtains',x+.85,y+1.61,z-Math.sign(z)*.34,{pane,on:false,cx:x,slide:0})
if(!r){for(let s of [-1,1]){
for(let j=0;j<6;j++)box(x+s*(1.02+j*.09),y+1.39,z-Math.sign(z)*(.24+.04*(j%2)),.12,2.49,.08,j%2?0x655453:0x89736b,10)
box(x+s*1.31,y+1.63,z+Math.sign(z)*.13,.23,1.88,.08,0x2f3940,4)}
box(x,y+2.68,z-Math.sign(z)*.22,3.15,.045,.05,gold)}}

function lamp(x,y,z,table=false){
if(table){cone(x,y,z,.16,.13,.05,gold);cone(x,y,z,.045,.03,.39,gold);cone(x,y+.35,z,.255,.16,.3,0xf4c37c,6);y+=.53}
else{cone(x,y+2.48,z,.028,.028,.42,black);cone(x,y+2.36,z,.32,.14,.18,0x6e4a34);cone(x,y+2.32,z,.24,.24,.04,0xffdc94,6);y+=2.22}
lamps.push(obj('light',x,y,z,{on:true,table}))}
function table(x,y,z,w,d,h=.8){box(x,y+h,z,w,.085,d,wood,1);for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w/2-.08),y+h/2,z+b*(d/2-.08),.085,h,.085,dark,4);solid(x,y+h/2,z,w,h,d)}
function chair(x,y,z,r=0){let o=obj('chair',x,y+.55,z,{r});o.body=solid(x,y+.5,z,.54,1,.54);seats.push(o)}
function rug(x,y,z,w,d,c=0x81433a){for(let i=0;i<4;i++)box(x,y+.008+i*.003,z,w-i*.14,.005,d-i*.14,[dark,0xbb9361,dark,c][i],2);for(let i=-2;i<=2;i++)box(x+i*w/7,y+.024,z,.28,.006,.28,0xb8956d,0,.785)}
function plant(x,y,z){cone(x,y,z,.19,.26,.46,0xb77f60);for(let i=0;i<13;i++)box(x+.17*sin(i*2.4),y+.68+.14*cos(i),z+.17*cos(i*2.4),.085,.63,.055,i%2?0x487048:0x314a35,0,i*2.4,-.62);solid(x,y+.32,z,.42,.64,.42)}
function art(x,y,z,r=0){group(x,y,z,r);box(0,0,0,1.43,1.04,.07,dark);box(0,0,.041,1.34,.95,.02,white);box(0,0,.06,1.17,.76,.02,0x556877);box(.25,.13,.08,.22,.22,.012,0xf4b972,0,0,.785);for(let i=0;i<6;i++){let a=i*.182-.58;face([[a,-.38,.09+i*.001],[a+.4,-.38,.09+i*.001],[a+.14,.11+.15*cos(i),.09+i*.001]],i%2?0x203439:0x344947)}group(0,0,0)}
function books(x,y,z,N){for(let i=0;i<N;i++){let h=.17+random()*.17;box(x+.086*i,y+h/2,z,.079,h,.18,pick([0x723e32,blue,white,0x59603b]),4);box(x+.086*i,y+.06,z+.095,.068,.015,.008,gold)}}
function shelf(x,y,z){block(x,y+1.06,z,x===7?1.76:2,2.12,.45,dark,4);for(let i=0;i<5;i++){box(x,y+.14+i*.4,z+.22,x===7?1.76:2,.04,.32,wood);books(x-.86,y+.16+i*.4,z+.25,8+floor(random()*12))}}
function bed(x,z,c){let y=3;for(let a of [-1,1])for(let b of [-1,1])box(x+a*.83,3.23,z+b*.98,.1,.46,.1,dark)
box(x,3.42,z,1.94,.17,2.24,wood,1);box(x,3.69,z-1.09,2,1.34,.12,dark,4);box(x,3.6,z,1.88,.22,2.15,white,2);box(x,3.72,z+.35,1.95,.17,1.54,c,2);box(x,3.82,z-.33,1.93,.08,.24,white,2)
for(let a of [-1,1])box(x+a*.46,3.78,z-.77,.76,.16,.43,0xeee4cf,2,a*.06)
solid(x,3.42,z,1.94,.84,2.24);hideouts.push(obj('bed',x,3.5,z,{reach:2.45}));if(z<0){table(-3.17,3,-1.045,.82,.62,.62);lamp(-3.17,3.67,-1.045,true)}}
function ward(x,y,z){solid(x,y+1.14,z,1.65,2.28,.86)
for(let s of [-1,1]){box(x+s*.79,y+1.14,z,.086,2.3,.79,dark,4);box(x,y+1.14+s*1.1,z,1.65,.08,.81,wood,1)
for(let j=0;j<3;j++){let a=x+s*(.426+j*.106);box(a,y+1.27,z,.084,.98,.455,[blue,0x553035,0x403c44][j],12);box(a,y+1.78,z,.057,.18,.04,gold)}}
box(x,y+1.14,z-.37,1.65,2.27,.055,dark,4);box(x,y+1.93,z,1.54,.05,.79,wood);box(x,y+.32,z,1.54,.05,.76,wood)
hideouts.push(obj('ward',x,y+1.24,z+.44))}
function tv(x,y,z,r=0){box(x,y,z,1.94,1.13,.11,black,0,r);tvs.push(obj('tv',x,y,z+.07*cos(r),{r,on:false}))}
function locker(){
for(let z of [-3.12,.2])box(15.06,1.12,z,.68,2.18,.036,0x26343e,13)
box(15.39,1.1,-1.46,.025,2.18,3.34,0x202e36,13)
for(let y of [.835,1.46]){
 box(15.04,y,-1.46,.64,.035,3.28,wood,4)
 box(14.73,y-.034,-1.46,.04,.045,3.26,0x9f8960,13)
 for(let z of [-2.96,-2.13,-1.32,-.47])box(15.04,y+.021,z,.46,.008,.62,0x202829,12)
}
for(let j=0;j<18;j++)box(15.365,1.39,-3+j*.18,.021,1.12,.018,0x3a4851,13)
for(let z of [-2.7,-1.73,-.76]){box(14.728,.46,z,.033,.41,.83,0x434851,13);box(14.69,.56,z,.039,.024,.28,gold,13)}
for(let z of [-2.86,-.32]){
 box(14.837,1.96,z,.082,.039,.43,0xf2c891,6)
 box(14.69,1.03,z,.125,.32,.079,black,13);box(14.69,1.18,z,.15,.052,.095,gold,13)}
}
function workshop(){
wall(13,0,-5,5);wall(15.5,0,-.5,9,pi/2);wall(10.5,0,1.5,5,pi/2,'door');wall(10.5,0,-3,4,pi/2)
wall(13,0,4,5,0,'door');roof(13,3,-.5,5.58,9.74)
block(13,-.067,-.5,5,.16,9,0x787a76,14);block(13,2.934,-.5,5,.116,9,0xacaea7,2)
box(9.25,.014,2.18,2.5,.036,3.58,0xa19079,5);box(9.25,2.8,2.18,2.58,.16,3.69,0x394249,11)
for(let a of [.43,3.94]){box(9.25,2.64,a,2.6,.17,.12,white);for(let x of [8.29,10.22])block(x,1.28,a,.114,2.56,.114,white)}
lamp(9.2,0,2.35);lamp(12.85,0,-1.7);lamp(13.34,0,2.18)
ward(11.74,0,-4.46);table(14.05,0,-4.32,2,.95)
box(14.34,1.12,-4.42,.84,.54,.37,0x344452,13);box(14.34,1.12,-4.222,.73,.435,.035,black)
for(let i=0;i<7;i++)box(14.17+.055*i,1.123,-4.195,.025,.236,.024,0x686c70)
for(let i of [0,1])cone(14.57,1.42,-4.44+i*.12,.052,.052,.094,gold)
box(14.56,1.14,-4.18,.095,.042,.018,0xff573b,6);obj('relay',14.34,1.13,-4.16)
solid(15.07,1.09,-1.46,.63,2.18,3.34)
for(let s of [-1,1])for(let a of [-1,1])box(15.07+a*.29,1.1,-1.46+s*1.65,.05,2.2,.05,0x8a9696,13)
for(let j=0;j<4;j++){
let y=.17+.624*j;box(15.07,y,-1.46,.64,.061,3.33,0x667881,13)
for(let i=0;i<3;i++){let z=-2.47+i*.97;if(j===1||j===2||j===3&&i===2)continue
box(15.07,y+.221,z,.54,.374,.813,i===j?blue:0xb98e5e,2);box(15.07,y+.224,z,.55,.385,.073,0xc6af86,2)}}
locker();box(10.62,1.42,-2.15,.082,1.2,2.35,0x634638,14)
for(let i=0;i<6;i++){box(10.716,1.47,-3+i*.302,.065,.48,.042,i%2?red:gold);box(10.716,1.76,-3+i*.302,.062,.158,.12,0x9da5a9,13)}

for(let i=0;i<6;i++)box(12.93,.014,4.52+i*1.16,1.79,.03,1.09,0x898881,14)
for(let i=0;i<5;i++)for(let x of [10.4,15.6]){let z=6.5+i*.89;cone(x,0,z,.41,.29,.55+.15*cos(i),0x345438,9,9);solid(x,.3,z,.64,.6,.64)}
}
function roof(x,y,z,w,d){for(let s of [-1,1]){box(x+s*w*.25,y+w*.126,z,w*.57,.19,d,0x333946,11,0,-s*.47)
face([[x-w*.5,y,z+s*(d/2-.18)],[x+w*.5,y,z+s*(d/2-.18)],[x,y+w*.25,z+s*(d/2-.18)]],0x959490,3)}
for(let s of [-1,1])box(x+s*(w/2),y,z,.17,.23,d,white)}
function shell(){box(0,8,0,87,56,87,0x111111,16);
block(0,-.1,0,16,.2,12,wood,1)
for(let s of [-1,1])block(s<0?-4:5,2.93,0,s<0?8:6,.14,12,0xad815f,1)
for(let s of [-1,1])block(1,2.93,s*4.5,2,.14,3,0xad815f,1)
block(0,5.97,0,16,.15,12,white,2)
for(let y of [0,3]){for(let s of [-1,1]){
for(let t of [-1,1]){wall(s*5,y,t*6,6,0,'window');wall(s*8,y,t*3,6,pi/2,s===1&&!y&&t===1?'door':'window');wall(s*2,y,t*3,6,pi/2,'door',0x92887b)}
wall(s*5,y,0,6,0,'door',0x85918d)
wall(0,y,s*6,4,0,y?'window':'door')
for(let t of [-1,1]){lamp(s*4.6,y,t*3.2);box(s*2.103,y+1.17,t*1.99,.05,.19,.14,white);obj('switch',s*2.15,y+1.17,t*1.99,{id:lamps.length-1});box(s*2.09,y+.28,t*4.42,.045,.12,.15,white)}
if(s<0)art(-1.855,y+1.59,.08,pi/2);else if(!y)art(1.844,3.24,.12,-pi/2)}
lamp(-.98,y,1)}
for(let i=0;i<18;i++)box(1,(i+1)/6-.09,3-(i+.5)/3,2,.18,.343,wood,1)
for(let s of [0,2]){solid(s,2.8,0,.09,5.6,5.98);for(let j=0;j<=18;j++){let z=3-j/3;box(s,j/6+.46,z,.055,.92,.055,dark);if(!s)box(s,3.46,z,.055,.92,.055,dark)}
if(!s)box(s,3.95,0,.09,.09,6.14,wood)
group(s,2.45,0,pi/2);box(0,0,0,6.8,.08,.09,wood,0,0,.464);group(0,0,0)}
block(1,3.49,3,.0+2,.98,.08,wood,4)
roof(-5,6,0,6.8,13);roof(3,6,0,10.7,13)
for(let x of [-5,3]){box(x,6.65,6.36,.91,.58,.05,dark);for(let i=0;i<6;i++)box(x,6.4+i*.09,6.4,.87,.025,.04,white)}
box(-6.85,6.45,-1,.93,2.34,.85,0x693c34,5)
box(0,2.76,7.2,5.3,.18,2.7,0x34363a);box(0,2.57,8.44,5.35,.23,.2,white);box(0,.025,7.25,5.3,.05,2.55,wood,1)
for(let x of [-2.35,2.35]){block(x,1.31,8.27,.22,2.62,.22,white);block(x,.35,8.27,.44,.7,.44,0x816e60,5);plant(x*.72,0,7.9)}
lamp(0,0,7.25)
}
function furnish(){
bed(-6.62,1.53,0x436270);ward(-3.23,3,.56);rug(-4.9,3,3.52,4.5,2.35,blue)
table(-4.88,3,5.29,2.46,.84);lamp(-5.65,3.85,5.3,true);books(-4.35,3.86,5.34,5);plant(-7.42,3,5.33);tv(-2.15,4.59,4.56,-pi/2);art(-6.57,4.75,.12)
bed(-6.4,-4.48,0x824839);ward(-3.25,3,-5.47);art(-3.3,4.65,-.12,pi);rug(-5,3,-2.3,3,1.6)
bed(3.42,1.52,0x486954);shelf(6.55,3,.4);table(5.4,3,5.38,2,.75);chair(5.45,3,4.48);box(5.22,3.943,5.48,.093,.209,.103,black);box(5.22,4.16,5.48,1,.53,.08,black);art(7.87,4.65,1.67,-pi/2);rug(5,3,3.55,3.6,2.1)
table(4.825,3,-5.228,1.92,.92);chair(4.29,3,-4.19);lamp(4.193,3.846,-5.18,true);box(5.13,4.22,-5.48,.88,.54,.1,black);box(5.13,3.977,-5.48,.11,.25,.1,black);box(5.13,3.864,-5.11,.64,.041,.21,blue)
wall(6,3,-3,6,pi/2,'door');box(7,3.014,-3,1.9,.026,5.8,0xb5bfbf,5);block(7,3.36,-5.23,1.72,.65,1.23,white);box(7,3.7,-5.23,1.49,.04,.94,blue);block(7,3.46,-.55,1.45,.92,.8,white);box(7,4.65,-.13,1.25,1.1,.05,blue,8);lamp(7,3,-2)
rug(-5,0,3.35,4.2,3);block(-6.62,.42,3.38,1.05,.73,3.4,0x715a4b,2);box(-7.05,.87,3.38,.26,.72,3.4,0x665343,2)
for(let i=-1;i<=1;i++){box(-6.56,.8,3.38+i,.92,.16,.97,0x91816e,2);box(-6.87,1.04,3.38+i,.23,.56,.88,i?blue:white,2)}
table(-4.9,0,3.4,1.13,1.85,.46);plant(-7.3,0,.77);tv(-2.14,1.52,4.57,-pi/2);art(-6.6,1.69,.13)
block(-3.4,.64,.48,2.13,1.28,.65,0x805346,5);box(-3.4,.51,.82,1.32,.96,.05,black);box(-3.4,1.33,.52,2.35,.1,.81,wood)
table(5,.01,3.45,1.63,2.55);rug(5,0,3.45,4.16,3.85,0x536252);for(let s of [-1,1])for(let t of [-1,1]){chair(5+s*1.25,0,3.45+t*.68,s*pi/2);cone(5+s*.47,.86,3.45+t*.68,.15,.21,.044,white)}
plant(7.43,0,5.48);art(6.7,1.65,.13);cone(5,.84,3.45,.16,.09,.43,0x557682)
for(let i=1;i<5;i++){let x=-7.3+i;block(x,.47,-5.4,.97,.94,.93,wood,4);box(x,.98,-5.4,1,.075,1,0xccc6b8,2)
obj('cab',x,.51,-4.9,{on:false});if(i===2)box(x,1.03,-5.42,.77,.04,.6,blue);if(!i||i===4)block(x,1.97,-5.69,1,1.07,.51,wood,4)}
block(-7.353,1,-5.334,.98,2,1.046,0xbac2c4,13);obj('cab',-7.353,1,-4.787,{on:false,fridge:true})
table(-5,0,-2.25,2.17,.78,.98);for(let j=0;j<3;j++)cone(-5.75,1.024+j*.027,-2.26,.14,.18,.03,white)
wall(6,0,-3,6,pi/2,'door');ward(3.31,0,-5.4);shelf(7,0,-5.52);lamp(7,0,-2);block(7,.5,-.73,1.4,1,1,white);box(7,.54,-1.25,.77,.77,.05,black)
block(-8.2,1.46,-5.32,.23,.92,.66,0x586473,13);box(-8.33,1.46,-5.32,.05,.84,.6,0x8f9aa2,13)
box(-8.38,1.42,-5.54,.056,.27,.04,black);obj('power',-8.4,1.46,-5.32)
rug(0,0,5.18,2,1);plant(-1.46,0,5.4)
for(let y of [0,3]){for(let x of [-1.65,1.65])box(x,y+2.75,5.9,.37,.14,.05,blue)}
}
function cushion(x,y,z,w,h,d,c){
let ring=(i,f,k)=>{let a=i*pi/10,b=v=>Math.sign(v)*Math.pow(abs(v),.36);return [x+w*f*b(sin(a)),y+h*k,z+d*f*b(cos(a))]}
for(let j=0;j<4;j++)for(let i=0;i<20;i++){let a=(u,v)=>ring(u,[.38,.49,.5,.49,.38][v],v*.25-.5)
face([a(i,j),a(i+1,j),a(i+1,j+1),a(i,j+1)],c,12)
if(!j)face([[x,y+h*.57,z],a(i,4),a(i+1,4)],c,12)}}
function decor(){
const chrome=0xb5b9b8
for(let s of [-1,1]){
for(let f of [-1,1]){
box(7.82*s,3,f*6.14,.102,6,.095,0x545867,13)
for(let i=0;i<4;i++)box(7.82*s,1+i*1.39,f*6.14,.15,.067,.14,white)
box(7.96*s,5.95,.03,.17,.19,12.6,0x484950,13)
for(let y of [.78,3.78]){
box(5*s,y,f*6.19,2.75,.105,.28,white)
for(let j of [-1,1])for(let k=0;k<14;k++)box(5*s+j*1.32,y+.1+k*.115,f*6.19,.355,.056,.06,0x374452)
}}
for(let i=0;i<9;i++)box(2.34*s,.54,6.33+i*.215,.065,1,.065,white)
box(2.34*s,1.035,7.27,.138,.101,2.1,wood,1)
solid(2.34*s,.5,7.27,.13,1,2.1)
box(s*1.21,1.89,6.18,.22,.49,.19,black);box(s*1.21,1.88,6.26,.16,.33,.16,0xffc47c,6);cone(s*1.21,2.12,6.22,.21,.081,.1,black,0,6)
box(s*1.21,1.88,6.36,.018,.35,.02,black)
for(let i=0;i<4;i++){box(13*s,5.2,11+i*.28,.04,.06,.33,black)}
for(let j=-4;j<=4;j++)box(4*j,.06,s===1?12.93:19.09,3.95,.115,.2,0x9b9b9c,14)
}

for(let i=0;i<7;i++){box(14.4,.24+i*.29,4.14,1.54,.274,.05,0x697277,13)}
for(let i=0;i<2;i++){let x=14.49+i*.77;block(x,.5,5.53,.66,1,.66,i?0x214c42:0x213548,14);box(x,1.01,5.53,.74,.08,.74,black)}
for(let x of [-5,3]){for(let s of [-1,1]){let w=x<0?3.44:5.37;box(x+w*.5*s,6+w*.25,6.56,w*1.137,.16,.18,white,0,0,-s*.47)}}
for(let i=0;i<7;i++)box(-.07,.019,-6.58-i*.89,1.7,.038,.81,0x828281,14)
for(let i=0;i<3;i++){let x=-6.9+i*.44;box(x,1.84,.117,.38,.49,.06,0x5a3c27);box(x,1.84,.16,.31,.42,.033,white);box(x,1.84,.18,.26,.36,.019,0x617880);cone(x,1.71,.2,.107,.045,.14,dark,0,8,.23);cone(x,1.85,.21,.046,.041,.078,0xd29e76,0,8,.33)}
for(let i=0;i<8;i++){let a=i*pi/4;box(-5+.43*sin(a),4.02,5.84,.06,.07,.05,0xe8b868,6)}
for(let i=0;i<12;i++){let a=i*pi/6;box(-1.18+.33*sin(a),1.74+.33*cos(a),5.809,.021,.072,.021,white,0,0,-a)}
box(-1.18,1.74,5.865,.79,.82,.092,dark,4)
for(let i=0;i<32;i++){let a=i*pi/16;box(-1.18+.424*sin(a),1.74+.424*cos(a),5.796,.093,.04,.044,gold,0,0,-a)}
for(let i=0;i<6;i++)box(-3.96+.227*i,.22,.87,.15,.19,.26,0x563522,4,0,i%2?.39:-.38)
for(let a of [-1,1]){cushion(-6.65,1.075,3.38+a*.96,.37,.51,.61,a===1?0xb26940:0x34464d);cushion(-6.54,.94,3.38+a*1.56,1.04,.32,.34,0x806a58)}
for(let i=0;i<3;i++)box(-5.03,.54+i*.038,3.85,.49,.035,.34,[red,white,blue][i],2,.13*i)
for(let x of [-6.32,-6.1]){
cone(x,1.025,-5.62,.066,.061,.188,x===-6.47?blue:white)
cone(x,1.213,-5.62,.067,.056,.027,gold)}
for(let i of [-1,1])for(let j of [-1,1]){cone(-3.31+i*.221,1.025,-5.41+j*.195,.144,.14,.026,black);cone(-3.31+i*.221,1.052,-5.41+j*.195,.103,.103,.015,0x5b6063,13)}
cone(-3.53,1.08,-5.59,.14,.163,.198,chrome,13);cone(-3.53,1.28,-5.59,.175,.04,.048,black)
box(-3.3,1.51,-5.36,.91,.5,.17,black);box(-3.43,1.51,-5.26,.57,.36,.04,0x374149,8);box(-2.99,1.6,-5.249,.135,.055,.03,0x79bd9f,6)
obj('micro',-3.29,1.51,-5.22,{on:false})
box(-5.3,1.036,-5.46,.74,.045,.51,chrome,13);box(-5.3,1.064,-5.46,.64,.018,.42,0x364152)
cone(-5.3,1.04,-5.723,.035,.035,.32,chrome,13);box(-5.3,1.36,-5.599,.069,.058,.28,chrome,13);obj('tap',-5.3,1.22,-5.47,{on:false})
box(-4.32,1.16,-2.26,.47,.25,.199,wood,4);box(-4.32,1.16,-2.15,.39,.157,.049,black)
for(let s of [-1,1])box(-4.32+s*.15,1.17,-2.11,.052,.052,.03,gold)
obj('radio',-4.32,1.21,-2.09,{on:false})
for(let x of [-6.62,-6.4,3.42]){let z=x===-6.4?-4.48:x>0?1.52:1.53
for(let i=0;i<11;i++)box(x-.875+i*.176,3.818,z+.7,.173,.042+.025*sin(i*3),.68,0xb5aaa1,12)
for(let a of [-1,1])cushion(x+a*.435,3.88,z-.744,.798,.215,.47,0xe8dccb)}
for(let s of [-1,1]){box(4.75+s*.56,4.42,5.863,.42,.65,.05,0x493d38);box(4.75+s*.56,4.44,5.824,.36,.55,.025,s<0?blue:red)}
}
function details(t,menu){
if(menu)return
if(g.dust){let a=g.dust,r=g.t-a.t;if(r<.56)for(let i=0;i<(low?5:21);i++)box(a.x+sin(i*4)*r,a.y+.15*sin(i)+r*(i%3)-4*r*r,a.z+r*cos(i),.028,.085,.023,wood,0,i,r*13)}
let mins=1427+g.t*373/1440
for(let [a,len,c] of [[mins*pi/360,.204,white],[mins*pi/30,.3,gold],[g.t*pi/30,.34,red]])box(-1.18-len*.5*sin(a),1.74+len*.5*cos(a),5.756,.015,len,.016,c,0,0,a)
for(let a of objs){if(dist(cam,a)>9)continue
if(a.type==='curtains'&&a.slide>.008){
let width=1.18*a.slide
for(let side of [-1,1])for(let i=0;i<9;i++)box(a.cx+side*(1.17-width*(i+.5)/9),a.y,a.z+(i%2)*.035,width/9+.014,1.78,.042,i%2?0x5b4a48:0x796964,10)}
if(a.type==='switch')box(a.x,a.y,a.z,.045,.11,.064,lamps[a.id].on?gold:white,0,0,lamps[a.id].on?.42:-.42)
if(!a.on)continue
if(a.type==='tap'){cone(-5.3,1.071,-5.47,.019,.013,.26,0x9acfe5,6,5)}
if(a.type==='micro')box(-3.43,1.51,-5.228,.518,.314,.026,0xe5a65f,6)
if(a.type==='radio')box(-4.32,1.18,-2.11,.123,.027,.02,0xf89965,6)}
if(!low&&g.weather>=2&&g.weather<=4){for(let i=0;i<44;i++){let z=cam.z>0?5.958:-5.958,x=cam.x>0?5:-5
if(abs(cam.z-z)<5&&abs(cam.x-x)<3)box(x+sin(i*1.765)*1.117,(cam.y>3?3:0)+2.38-((t*.048+i*.135)%1.39),z,.008,.013+.024*abs(sin(i)),.009,blue,13)}}
}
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

function district(){
 for(let s of [-1,1]){
 block(52*s,1.65,0,.3,3.3,104,wood,4);block(0,1.65,52*s,104,3.3,.26,wood,4)
 box(18*s,.012,-5,4,.022,36,0x363e46,8)
 box(15.8*s,.02,-6,.44,.02,30,0x8d887c,5)
 box(21*s,.013,-9,1.74,.02,40,0x7b7872,5)
 for(let z of [-27,-14,9,21,32]){
 block(21*s,2,z,.13,4,.13,black);cone(21*s,4,z,.34,.14,.35,0xffd391,6)
 }
 for(let j=0;j<12;j++){
 let x=s*(29.8+sin(j)),z=-29+j*5
 if(z>23||z< -32||z> -7&&z<8||s>0&&z< -17)continue
 solid(x,2,z,.48,4,.48)
 cone(x,0,z,.26,.12,4,wood,4,6)
 for(let n=0;n<4;n++)cone(x,1+n*1.28,z,1.85-n*.29,0,3,0x234139,9,8)
 }
 for(let j=0;j<4;j++)block(s*(5+j*2),.135,-11,.24,.27,1.4,0x706453,4)
 }
 box(0,.014,-19,60,.02,5,0x343842,8);box(0,.018,-15.5,60,.02,1.6,0x928983,5)
 for(let i=-7;i<=7;i++)box(i*4,.03,-19,1.72,.01,.075,0xd8b480)
 suburbs()
 for(let x of [-27,-24,-21]){
 block(x,1.36,-10,.11,2.72,.11,0x426471)
 if(x!==-21){for(let i of [1,2])box(x+i,1.64,-10,.034,2.07,.034,gold);block(x+1.5,.57,-10,1.12,.095,.48,red)}
 }
 box(-24,2.73,-10,6.2,.14,.14,0x6e3b34)
 for(let x of [-25,25])for(let z of [12,21]){
 block(x,.43,z,2.7,.2,.66,wood,4);box(x,.78,z-.31,2.7,.54,.1,wood,4)
 for(let s of [-1,1])box(x+s,.22,z,.13,.44,.36,black)
 }
 for(let s of [-1,1]){
 block(25+s*4.5,2,-26.9,.17,4,8,black,13)
 block(25+s*3.4,2,-22.91,2.3,4,.14,0x42505b,13)
 }
 block(25,2,-30.9,9,4,.18,black,13)
 for(let j=0;j<=30;j++)box(20.5+j*.3,2,-30.77,.075,4,.13,0x869296,13)
 for(let y of [.14,3.93,4.28])box(25,y,-22.91,9.32,.16,.31,0x617278,13)
 box(27.92,1.43,-22.78,.43,.6,.18,black);obj('panelCode',27.92,1.43,-22.61)
 obj('evac',3,1.42,10.75)
 solid(-11,2,10,3.8,4,3.8)
 solid(-3.36,1,5.01,1.05,2,1.05)
}


function street(random=Math.random){let pick=a=>a[floor(random()*a.length)];
box(0,-.14,0,110,.26,110,0x364a37,2);box(0,.002,16,70,.014,6,0x303542,8);box(0,.004,11.96,70,.016,2,0x828182,5);box(0,.005,9.7,2,.014,2.61,0x898984,5);box(13,.002,7.5,3.69,.012,7.05,0x565957,14)
for(let i=-8;i<=8;i++)box(i*4,.021,16,2,.01,.1,0xcda470)
for(let s of [-1,1]){

for(let z of [-9,11,20]){block(14*s,2.75,z,.16,5.5,.16,black);cone(14*s,5.5,z,.32,.16,.45,0xffbd76,6)}
}
for(let i=0;i<56;i++){let x=i<28?pick([-1,1])*(10+random()*6):random()*42-21,z=i<28?random()*23-13:pick([-1,1])*(17+random()*6);if((x>8&&z>-7&&z<12)||abs(z-16)<3||(z>12&&abs(x)<15)||hypot(x+10,z+10)<2)continue
let h=5+random()*7;solid(x,2,z,.52,4,.52);cone(x,0,z,.33,.14,h*.67,0x382922,4,7);for(let j=0;j<6;j++)cone(x,h*(.23+.103*j),z,h*(.225-.022*j),.06,h*.32,j%2?0x253e37:0x1a342f,9,9)}
for(let i=0;i<20;i++){let x=pick([-1,1])*(3+random()*5);cone(x,0,6.69,.52,.35,.48+random()*.45,0x345439,2,8);solid(x,.3,6.69,.8,.6,.7)}
workshop();decor()
table(-4,0,-8.4,2,1);chair(-4,0,-9.45);block(3,.64,10.5,.12,1.28,.12,wood);box(3,1.3,10.5,.42,.34,.66,blue);box(3.24,1.46,10.5,.04,.26,.12,red);district()
}

const inside=a=>abs(a.x)<8&&abs(a.z)<6,stairBase=(x,z)=>x>0&&x<2&&abs(z)<3?0:homes.find(a=>a.two&&x>a.x+3&&x<a.x+5&&abs(z-a.z)<3)?.z,stair=(x,z)=>stairBase(x,z)!=null,levelAt=(x,y,z)=>{let c=stairBase(x,z);return c!=null?1.5-(z-c)/2:y>1.5?3:0}
const bins=new Map(),binKey=(x,z)=>floor(x/4)*256+floor(z/4),address=v=>homes.find(a=>abs(a.x-v.x)<5&&abs(a.z-v.z)<5)
function overlap(o,x,y,z,r,h){return y+h>o.y-o.h+.005&&y<o.y+o.h-.005&&(max(0,abs(x-o.x)-o.w)**2+max(0,abs(z-o.z)-o.d)**2<r*r)}
function leaf(o,a=o.a){let r=o.r+a*1.56*(o.swing??(o.x===2||o.x===8||o.x===10.5?-1:1)),x=o.x-.68*cos(o.r),z=o.z+.68*sin(o.r);return {x:x+.68*cos(r),z:z-.68*sin(r),r}}
function swing(o,a){if(o.a<.005&&abs(o.x)!==2&&o.x!==6&&o.x!==8&&o.x!==10.5&&o.z!==0)o.swing=(a.x-o.x)*sin(o.r)+(a.z-o.z)*cos(o.r)>=0?1:-1}
function nearDoor(o,x,y,z,r,a=o.a){if(abs(x-o.x)>2.1||abs(z-o.z)>2.1||abs(y+.9-o.y)>1.3||o.hits>=4)return false
let b=leaf(o,a),u=x-b.x,v=z-b.z;return abs(u*cos(b.r)-v*sin(b.r))<.68+r&&abs(v*cos(b.r)+u*sin(b.r))<r+.045}
function free(x,y,z,r=.245,skip=false){if(inPen({x,z})&&(!g?.gate||g.t-g.gate<2.4))return false
if(!Number.isFinite(x+y+z)||abs(x)>51.65||abs(z)>51.65)return false
for(let o of bins.get(binKey(x,z))||walls)if(abs(o.x-x)<o.w+r&&abs(o.z-z)<o.d+r&&!(o.y===2.93&&y>2.62)&&overlap(o,x,y+.05,z,r,1.76))return false
return skip||!doors.some(o=>nearDoor(o,x,y,z,r))}
function move(a,dx,dz){
 if(!Number.isFinite(a.x+a.y+a.z)||abs(a.x)>51.7||abs(a.z)>51.7||a.y<-.1||a.y>3.1)Object.assign(a,a.safePos||pt(0,0,9))
 if(!Number.isFinite(dx+dz))return
 if(max(abs(dx),abs(dz))>.16){let n=min(32,Math.ceil(max(abs(dx),abs(dz))/.16));if(n===32)return;for(let k=0;k<n;k++)move(a,dx/n,dz/n);return}
 a.safePos=pt(a.x,a.y,a.z)
 for(let i of [0,1]){let x=a.x+(i?0:dx),z=a.z+(i?dz:0),y=levelAt(x,a.y,z)
if(abs(y-a.y)<.21&&!dynamicBlock(a,x,y,z,a.ride?.39:.245)&&(!a.ride||y===0&&free(x,y,z,.36)&&[-.6,.6].every(d=>free(x+d*sin(a.heading??a.yaw),y,z-d*cos(a.heading??a.yaw),.18)&&!dynamicBlock(a,x+d*sin(a.heading??a.yaw),y,z-d*cos(a.heading??a.yaw),.2)))&&free(x,y+(a.air||0),z)){a.x=x;a.y=y;a.z=z}}}
function ray(a,b,sound=false){
let n=0,dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
function hit(x,y,z,u,v,w,X,Y,Z){let lo=0,hi=1
for(let [q,r,s] of [[x,u,X],[y,v,Y],[z,w,Z]]){if(abs(r)<.00001){if(abs(q)>s)return false;continue}let c=(-s-q)/r,d=(s-q)/r;lo=max(lo,min(c,d));hi=min(hi,max(c,d));if(hi<lo)return false}return lo<.999&&hi>.001}
for(let o of walls){if(o.glass||abs(a.x-o.x)>o.w+abs(dx)||abs(a.z-o.z)>o.d+abs(dz)||abs(a.y-o.y)>o.h+abs(dy))continue
if(hit(a.x-o.x,a.y-o.y,a.z-o.z,dx,dy,dz,o.w,o.h,o.d)){if(!sound)return 1;n++}}
for(let o of doors){if(o.hits>=4)continue;let q=leaf(o),c=cos(q.r),s=sin(q.r),x=a.x-q.x,z=a.z-q.z
if(hit(x*c-z*s,a.y-o.y,x*s+z*c,dx*c-dz*s,dy,dx*s+dz*c,.68,1.15,.042)){if(!sound)return 1;n++}}
return n}
function buildGrid(){
if(grid.length)return
for(let X=-13;X<=12;X++)for(let Z=-13;Z<=12;Z++)bins.set(X*256+Z,walls.filter(o=>abs(o.x-X*4-2)<o.w+4&&abs(o.z-Z*4-2)<o.d+4))
grid=[];let cells=new Map()
for(let x=-51.5;x<=51.5;x+=.5)for(let z=-51.5;z<=51.5;z+=.5)for(let Y of [0,3]){
if(Y&&(stair(x,z)||!inside({x,z})&&!address({x,z})?.two))continue
let y=levelAt(x,Y,z);if(!free(x,y,z,.26,true))continue
let a={x,y,z,links:[],near:doors.filter(o=>abs(o.x-x)<2.2&&abs(o.z-z)<2.2)};grid.push(a);let key=(x,z,y)=>x+','+z+','+y;cells.set(key(x,z,y),a)
for(let [u,v] of [[x-.5,z],[x,z-.5]]){let b=cells.get(key(u,v,levelAt(u,y,v)));if(!b||abs(b.y-y)>.3||!free((x+u)/2,(b.y+y)/2,(z+v)/2,.25,true))continue
a.links.push(b);b.links.push(a)}}}
function closest(o){let q=Infinity,a;for(let b of grid){let d=(o.x-b.x)**2+(o.z-b.z)**2+4*(o.y-b.y)**2;if(d<q&&!doors.some(o=>o.a>.87&&nearDoor(o,b.x,b.y,b.z,.25))){q=d;a=b}}return a}
function path(a,b){
 const A=closest(a),B=closest(b),open=[],cost=new Map([[A,0]]),prev=new Map(),done=new Set()
 function push(q,d){
 let v={q,f:d+abs(q.x-B.x)+abs(q.z-B.z)+abs(q.y-B.y)*1.6},i=open.length
 while(i>0){let j=(i-1)>>1;if(open[j].f<=v.f)break;open[i]=open[j];i=j}
 open[i]=v
 }
 push(A,0)
 while(open.length&&done.size<6500){
 let q=open[0].q,v=open.pop()
 if(open.length){let i=0;while(2*i+1<open.length){let j=2*i+1;if(open[j+1]?.f<open[j].f)j++;if(open[j].f>=v.f)break;open[i]=open[j];i=j}open[i]=v}
 if(done.has(q))continue
 if(q===B){let r=[];while(q!==A){r.push(q);q=prev.get(q)}return r.reverse()}
 done.add(q)
 for(let u of q.links){
 if(done.has(u)||carBody(g.unit,u.x,u.z,.31)||(g.t<g.entry&&inside(u))||u.near.some(o=>o.a>.87&&nearDoor(o,u.x,u.y,u.z,.25)))continue
 let d=cost.get(q)+.5+(u.near.some(o=>o.lock&&nearDoor(o,u.x,u.y,u.z,.26))?1:0)
 if((cost.get(u)??Infinity)<=d)continue
 cost.set(u,d);prev.set(u,q);push(u,d)
 }
 }
 return []
}
const minds=[{pace:.89,notice:.88,linger:8,check:.34,rest:6},{pace:1.09,notice:1.21,linger:7,check:.53,rest:2},{pace:1,notice:1,linger:5,check:.45,rest:3},{pace:.95,notice:.96,linger:13,check:.62,rest:9}]
function pulse(o,r,ring=false){
 let beast=g.beast
 if(beast?.out&&r>3&&dist(o,beast)<min(r,16)&&!indoor(o))beast.sound={x:o.x,y:0,z:o.z,t:g.t+2}
 if(e.gone||g.t<g.entry||g.t<e.stun||e.state==='chase')return
let a=pt(o.x,o.y+.6,o.z),b=pt(e.x,e.y+1.4,e.z)
r*=[1.05,1.22,1.46][g.diff];if(dist(a,b)+ray(a,b,true)*2.65+(abs(a.y-b.y)>2?3:0)>r)return
let weight=r/(1+dist(a,b))
if(!ring&&g.t<e.listen&&weight<e.weight)return
if(g.t>(e.reaction||0)&&dist(a,b)<7){e.reaction=g.t+2;e.turnUntil=g.t+.39;e.pause=0;e.head=wrap(Math.atan2(a.x-e.x,a.z-e.z)-e.rot);if(!ring&&o===p)alarm();tone(96,.45,.13,e)}e.weight=weight;e.listen=g.t+1.8;e.trail.push({x:o.x,y:levelAt(o.x,o.y,o.z),z:o.z,t:g.t});if(e.trail.length>6)e.trail.shift()
e.heard=pt(o.x,levelAt(o.x,o.y,o.z),o.z);e.until=g.t+minds[e.profile].linger;e.susp=max(e.susp,.32);e.replan=0;if(ring)alarm()}
function state(s){if(e.state!==s){e.state=s;e.since=g.t;e.replan=0}}
function clearWalk(a,b){
let n=Math.ceil(dist(a,b)/.21);for(let i=1;i<n;i++){let u=i/n,x=mix(a.x,b.x,u),z=mix(a.z,b.z,u);if(!free(x,a.y,z)||abs(levelAt(x,a.y,z)-a.y)>.12)return false}return true}
function ai(dt){
let intro=opening(dt),mind=minds[e.profile],t=g.t,d=dist(p,e),hunt=t>=g.entry,head=pt(e.x,e.y+1.65,e.z),eyes=pt(p.x,p.y+(p.low?.84:1.5),p.z)
if(t<e.stun){e.strike=null;e.switchAt=e.trip=0;state('stun');return}
let contact=!p.hide&&d<1.57&&!ray(head,eyes)
if(contact&&!hunt){e.switchAt=e.trip=0;state('confront');e.rot+=wrap(Math.atan2(p.x-e.x,p.z-e.z)-e.rot)*min(1,dt*12);e.susp=.8;if(t>(e.warn||0)){e.warn=t+3;e.reach=t+.78;tone(97,.58,.27,e)}return}
if(!contact&&panelTrip(dt))return
if(contact){e.switchAt=e.trip=0}
if(e.strike&&t>=e.strike.at){
 let id=e.strike.id;e.strike=null
 if((p.id||'solo')===id&&contact){p.hp-=[23,35,51][g.diff];p.fear=1;g.shock=.58;tone(134,.56,.4,null,'triangle',32);g.injury=t;hurtMark(p);g.hitSeed=random()*2*pi;g.wounded=true;if(p.hp<=0)down(p);return}
}
if(hunt&&!p.hide&&d<1.48&&!ray(head,eyes)&&t>=e.hit&&e.state!=='stun'&&e.state!=='recover'){e.susp=1;e.pause=0;e.turnUntil=0}
if(e.state==='stun'){state('recover');e.pause=t+1.65;e.turnUntil=0;e.hit=t+2.1;tone(103,1.46,.21,e,'triangle',56)}
if(t<e.turnUntil&&e.heard){e.rot+=wrap(Math.atan2(e.heard.x-e.x,e.heard.z-e.z)-e.rot)*min(1,dt*10);state('listen');return}if(t<e.pause){if(e.state==='observe'||e.state==='patrol')e.rot+=dt*.47*sin(t*2);return}
if(t>e.until){e.last=null;e.heard=null}
if(e.trail.length&&t-e.trail[0].t>22)e.trail.shift()
let facing=wrap(Math.atan2(p.x-e.x,p.z-e.z)-e.rot),seen=hunt&&vision(p)
if(e.state==='chase'&&t-e.chase>[14,25,38][g.diff]&&d>4.8){e.retreat=t+[26,14,6][g.diff]+random()*12;e.goalTime=0;e.susp=0;e.last=null;e.heard=null;e.relief=t+65;state('patrol')}
if(t<e.retreat&&d>3.5&&!e.heard)seen=false
e.susp=clamp(e.susp+dt*(seen?(d<3?3:1.12)*mind.notice*[1.1,1.26,1.56][g.diff]*(p.low?.62:1):-.33))
if(hunt&&seen&&e.susp>.18&&e.susp<.97&&e.state!=='chase'){e.rot+=facing*dt*4;state('listen');return}
if(hunt&&seen&&e.susp>=.97){if(e.state!=='chase'){alarm(false);e.chase=t;g.quietUntil=t+12}state('chase');e.last=pt(p.x,p.y,p.z);e.until=t+mind.linger;e.heard=null}
if(e.state==='chase'&&!seen){if(e.last){e.trail.push({...e.last,t});e.trail=e.trail.slice(-6)}state('lost');e.relief=t+55+random()*75;e.scan=t+mind.linger;g.quietUntil=t+mind.rest+7}
if(!seen&&e.state==='search'&&!e.heard&&t<e.scan){e.rot+=dt*1.31*cos((t-e.since)*1.5);return}
if(!seen&&e.state==='cooldown'&&!e.heard&&t<e.rest){e.rot+=dt*.29;return}
if(hunt&&seen&&e.state==='chase'&&d<1.36&&t>e.hit){e.hit=t+2.25;e.pause=t+.72;e.strike={id:p.id||'solo',at:t+.35};return}
if(intro){state('patrol')}else if(e.state==='chase'||(e.last&&e.until>t&&!e.heard)){e.goal=e.last;if(!seen&&dist(e,e.goal)<.85){e.last=null;e.until=0;e.scan=t+1.3+random()*2;state('search');return}}
else if(e.heard&&t<e.until){state('investigate');e.goal=e.heard;if(dist(e,e.goal)<1.45){e.heard=null;e.last=null;e.scan=t+1.3+random()*2;state('search');return}}
else if(!e.entered){state('patrol');e.goal=pt(-1,0,2);if(inside(e)){e.entered=true;e.goalTime=t+7}}
else if(!e.goal||dist(e,e.goal)<.78||t>e.goalTime||!['patrol','check'].includes(e.state)){
if(e.state==='check'&&dist(e,e.goal)<1.1){e.reach=t+.88;e.checked[e.check]=t;if(p.hide&&p.hide===e.check+1){unhide();e.susp=1;e.rot=Math.atan2(p.x-e.x,p.z-e.z);e.pause=t+.35;msg('found');return}}
let list=hideouts.map((h,i)=>({i,h})).filter(({h,i})=>abs(h.y-e.y)<2&&dist(h,e)<4.5&&(!e.checked[i]||t-e.checked[i]>35))
if(list.length&&random()<(e.state==='search'?.9:mind.check)){let {h,i}=pick(list);e.check=i;e.goal=pt(h.x,h.y>3?3:0,h.z+(h.type==='bed'?1.5:.55));state('check')}
else{
if(e.state==='search'&&random()<.46){state('cooldown');e.rest=t+mind.rest;return}
let best=-Infinity
for(let n=0;n<52;n++){let a=pick(grid),ds=dist(e,a);if(ds<3||ds>28||inPen(a))continue
let utility=(t<e.relief?(indoor(a)?-3:3):indoor(a)?4:0)+random()*(e.profile===2?6:3)-ds*.085-(e.visits.some(v=>dist(v,a)<3)?6:0)
for(let v of e.trail)utility+=max(0,1-(t-v.t)/22)*max(0,5-dist(v,a))*.48
if(utility>best){e.goal=a;best=utility}}
if(!e.goal||random()<(e.profile===2?.24:.14)){let h=pick(homes);e.goal=pt(h.x,h.two&&random()<.4?3:0,h.z+2)};e.visits.push(pt(e.goal.x,e.goal.y,e.goal.z));if(e.visits.length>5)e.visits.shift();state('patrol');e.pause=t+random()*mind.rest*.55}
e.goalTime=t+38;e.replan=0}
if(!e.goal)return
for(let o of doors)if(o.to===1&&o.a<.98&&nearDoor(o,e.x,e.y,e.z,.27,min(o.a+.05,1))){
let side=(e.x-o.x)*sin(o.r)+(e.z-o.z)*cos(o.r)>=0?1:-1;
move(e,side*sin(o.r)*dt*1.85,side*cos(o.r)*dt*1.85);e.replan=0;return}
if(t>=e.replan||e.route.length&&doors.some(o=>o.a>=.93&&nearDoor(o,e.route[0].x,e.route[0].y,e.route[0].z,.25))){e.route=path(e,e.goal);e.replan=t+(seen?.36:1.85)}
let q=e.route[0];if(seen&&e.state==='chase'&&d<4&&abs(p.y-e.y)<.08&&e.last&&!ray(pt(e.x,e.y+.44,e.z),pt(e.last.x,e.last.y+.44,e.last.z))&&clearWalk(e,e.last))q=e.last;if(!q){if(!seen){e.goalTime=0;e.pause=t+.24;if(!intro&&!e.entered&&t>g.entry+25)e.entered=true;return}q=e.last;if(!q)return}
let x=q.x-e.x,z=q.z-e.z,l=hypot(x,z);if(l<.075){e.route.shift();return}
let speed=e.state==='chase'?[3.06,3.72,4.39][g.diff]:hunt?1.63*mind.pace:1.16
e.velocity=mix(e.velocity||0,speed,dt*(speed>2?5.7:8));speed=min(e.velocity,l/dt);let ahead=e.route[1]||q;e.rot+=wrap(Math.atan2(x+(ahead.x-q.x)*.52,z+(ahead.z-q.z)*.52)-e.rot)*min(1,dt*10)
for(let o of doors)if(o.a<.98&&nearDoor(o,q.x,q.y,q.z,.32)){
if(o.lock){if(t>e.bang){g.dust={x:o.x,y:o.y,z:o.z,t:t};e.reach=t+.69;e.bang=t+1.12;o.hits++;tone(105,.64,.55,o,'triangle',33);if(dist(p,o)<4)g.shock=.28;if(o.hits===4)o.lock=false}return}
e.replan=0;if(o.to!==1){e.reach=t+.57;swing(o,e);o.to=1;tone(243,.55,.12,o,'triangle',110)}return}
if(seen&&d<1.08)return;let old=pt(e.x,e.y,e.z);move(e,x/l*speed*dt,z/l*speed*dt);let ds=dist(e,old);e.walk+=ds*(speed>2.5?3.44:4.26)
if(ds<.001){e.stuck+=dt;e.blocked=(e.blocked||0)+dt;if(e.blocked>2){e.goal=null;e.goalTime=0;e.blocked=0;e.heard=e.last=null;e.susp=0;e.route=[];state('patrol')}if(e.stuck>.55){e.replan=0;e.stuck=0;let a=closest(e);move(e,(a.x-e.x)*.3,(a.z-e.z)*.3)}}else e.stuck=e.blocked=0
if(e.walk>e.next){tone(85+random()*16,.23,e.profile===0?.11:.26,e,'sine',43);tone(610,.21,.16,e,'noise');e.next=e.walk+pi}
}

function lit(a){return lamps.some(l=>l.on&&dist(l,a)<4.6&&abs(l.y-a.y-1.7)<1.4)}
function callGap(d){let r=random();return r<.08?365+random()*109:r>.95?725+random()*42:480+random()*[240,226,208][d]}
function forward(){return pt(sin(p.yaw)*cos(p.pitch),sin(p.pitch),-cos(p.yaw)*cos(p.pitch))}
function kWall(c,o,a){
if(a.type==='bed'||a.type==='ward'){
let q=pt(o.x,c.y,o.z)
if(ray(pt(c.x,max(c.y,o.y+.61),c.z),pt(q.x,max(c.y,o.y+.61),q.z))&&a.type!=='ward')return true
if(a.type==='ward'&&c.z<o.z)return true
}
if(a.type==='door'){let t=pt(mix(c.x,o.x,.68),mix(c.y,o.y,.68),mix(c.z,o.z,.68));if(ray(c,t))return true}
return false}
function aim(){if(p.ride)return {type:'dismount'}
let f=forward(),score=9,res=null
for(let a of [...objs,...loot,...wheels()]){if(a.owner||a.type==="chair"||a.gone||a.cab!=null&&!objs[a.cab].on)continue
let o=a.type==='door'?{...a,...leaf(a)}:a,d=dist(cam,o);if(d>(a.reach||2.37))continue
let v=((o.x-cam.x)*f.x+(o.y-cam.y)*f.y+(o.z-cam.z)*f.z)/d,err=d*(1-v)
if(v<(a.type==='loot'?.94:.74)||err+(a.type==='loot'?-.09:.01*d)>=score)continue
if(kWall(cam,o,a))continue
let q=pt(mix(cam.x,o.x,.81),mix(cam.y,o.y,.81),mix(cam.z,o.z,.81))
if(ray(cam,q)&&a.type!=='door'&&a.type!=='bed')continue
score=err+(a.type==='loot'?-.09:.01*d);res=a}
return res}
function unhide(){p.leave=p.hide;p.hide=0;p.pitch=0;p.low=false}
function interact(n=0){
if(p.hide){unhide();return}
let o=target;if(!o)return
if(g.blackout&&powered.includes(o.type))return msg('outage')
g.hand=g.t+.48;tone(218,.14,.08)
switch(o.type){
case 'bell':if(g.t>(o.lastBell||0)){tone(724,.72,.17,o);tone(540,1,.16,o,'sine',532,.38);pulse(o,13);o.lastBell=g.t+2}break;case 'ride':case 'dismount':mount(p,o);break;case 'panelCode':if(!online)keypad();break;case 'evac':if(g.savedByPolice)finish(3);else msg('evacWait');break;case 'loot':if(o.i===9&&p.bag.includes(9))return;o.gone=true;if(!p.bag.includes(o.i))p.bag.push(o.i);p.counts??={};p.counts[o.i]=(p.counts[o.i]||0)+1;p.slot=p.bag.indexOf(o.i);if(o.i===9)p.cell=o.dropped?(o.stock||0):(o.stock??3);if(o.i===10&&!o.dropped&&g.diff===0)p.counts[10]++;if(!o.dropped)g.points+=[6,8].includes(o.i)?50:10;msg(item(o.i));if(g.points>=165)unlock('explorer');break
case 'door':if(o.hits>=4)return mend(o);if(n===1){if(o.a<.04){tone(o.lock?839:392,.14,.087,o,'triangle',87);o.lock=!o.lock;o.to=0;msg(o.lock?'locked':'unlock')}else msg('close');return}
if(o.lock)return msg('locked');tone(665+random()*146,.128,.078,o,'triangle',180);swing(o,p);o.to=n===2?.28:o.to>.5?0:1;tone(183,.45,.11,o,'triangle',71);pulse(p,7);break
case 'bed':case 'ward':p.hide=hideouts.indexOf(o)+1;p.low=true;p.yaw=o.type==='bed'?Math.atan2(p.x-o.x,o.z-p.z):pi;p.pitch=0;g.flash=false;break
case 'curtains':o.on=!o.on;tone(940,.67,.087,o,'noise');pulse(p,2);break
case 'radio':case 'micro':case 'tap':case 'light':case 'cab':case 'tv':o.on=!o.on;pulse(p,4);if(o.type==='radio'&&o.on&&g.logs.length&&!g.signalStage){g.signalStage=1;g.texts.unshift('signalRelay');msg('signalRelay',6)}
if(o.type==='tv'&&o.y>3&&o.on&&g.signalStage===2)finish(2);break
case 'switch':lamps[o.id].on=!lamps[o.id].on;if(!lit(p)&&!g.flash)unlock('darkness');break
case 'power':resetBox();break

case 'relay':if(g.signalStage===1){g.signalStage=2;g.texts.unshift('signal2');msg('signal2',6);tone(395,.55,.06,o,'triangle',86)}else msg(g.signalStage===2?'signal2':'signal1',5);break}}
function use(){g.hand=g.t+.48;
let i=p.bag[p.slot];if(i==null)return punch()
if(i===9||i===10)return discharge(i===10);if(i===8)return; 
if(i===6&&e.gone)return;if(i===6){g.lightning=.26;tone(1500,.53,.54,null,'noise');let f=forward(),h=pt(e.x,e.y+1.48,e.z)
if(!e.gone&&g.t>=g.entry&&g.t>e.stun&&dist(cam,h)<7&&!ray(cam,h)&&((h.x-cam.x)*f.x+(h.z-cam.z)*f.z)>dist(cam,h)*.64){e.stun=g.t+[6.2,4.8,3.45][g.diff];e.susp=0;if(--e.hp<=0)finish(4)}}
else if(i===7)g.thrown.push({...cam,v:2,dx:sin(p.yaw)*5,dz:-cos(p.yaw)*5,floor:p.y})
else if(i===1||i===2)p.hp=min(100,p.hp+(i===1?55:25))
else if(i===5)g.batt=min(100,g.batt+70)
else p.st=min(100,p.st+({3:35,4:45}[i]))
if(!--p.counts[i]){p.bag.splice(p.slot,1);p.slot=0}}
// Shared simulation. The network client only displays the server's timers.
const powered=['cabinetLamp','tv','micro','radio','light','switch']
function blackout(){
 if(e.state==='POWER_INTERACTION'&&e.switchAt&&g.t>=e.switchAt&&hypot(e.x+8.4,e.z+5.32)<1.04&&!e.gone&&g.t>e.stun&&!g.blackout){e.switchAt=e.trip=0;g.nextCut=Infinity;
  g.intro=1;g.blackout=true;g.silence=g.t+3.4;g.quietUntil=g.t+32
  for(let a of objs)if(powered.includes(a.type))a.on=false
  tone(182,.75,.23,p,'triangle',33);msg('outage',3.4);p.fear=max(p.fear,.3)
 }
 if(g.blackout)for(let a of objs)if(powered.includes(a.type))a.on=false
}
function mend(o){
 if(o.repairs)return msg('spent')
 if(p.repair){p.repair=null;return}
 if(online&&players.some(v=>v.repair?.id===doors.indexOf(o)))return msg('busy')
 p.repair={id:doors.indexOf(o),start:g.t,x:p.x,z:p.z,hp:p.hp}
 tone(210,.4,.13,o);pulse(p,6)
}
function mendStep(v,all){
 let a=v.repair;if(!a)return
 let o=doors[a.id]
 if(!o||o.hits<4||v.dead||v.down||v.hide||v.hp<a.hp||v.phone||hypot(v.x-a.x,v.z-a.z)>.23||dist(o,v)>2.65){v.repair=null;return}
 let s=g.t-a.start
 if(s>(a.beat||0)){a.beat=s+.64;tone(142+random()*57,.21,.18,o,'triangle',66);tone(560,.14,.12,o,'noise')}
 if(s<4)return
 v.repair=null
 let test={...o,hits:0}
 if([...all,e].some(q=>!q.dead&&!q.gone&&nearDoor(test,q.x,q.y,q.z,.3,0))){msg('clearance');return}
 Object.assign(o,{a:0,to:0,hits:0,lock:false,repairs:1,swing:null})
 e.route=[];e.replan=0;tone(104,.38,.24,o);pulse(v,8)
}
function resetBox(){if(!g.blackout||g.t<g.breaker)return;g.powerEvent='POWER_RESTORED';g.nextCut=g.t+[390,260,175][g.diff]+random()*95;g.breaker=g.t+2;g.blackout=false;lamps.forEach(l=>l.on=true);tone(71,.67,.15,p);pulse(p,7)}
function hurtMark(q){
 q.hurt=g.t
 if(stair(q.x,q.z))return
 let marks=g.marks??=[];marks.push({x:q.x,y:q.y,z:q.z,t:g.t});if(marks.length>9)marks.shift()
}
function shadow(all=[p]){
 let t=g.t
 if(!e.vanishAt)e.vanishAt=g.entry+[155,112,82][g.diff]+random()*60
 if(e.gone){
  if(t>=e.returnAt){
   let choices=grid.filter(a=>!inPen(a)&&!stair(a.x,a.z)&&(dist(a,p)<16)&&all.every(v=>v.dead||dist(a,v)>3.5)&&free(a.x,a.y,a.z,.36)&&!doors.some(o=>nearDoor(o,a.x,a.y,a.z,.4,1)))
   let behind=choices.filter(a=>(a.x-p.x)*sin(p.yaw)-(a.z-p.z)*cos(p.yaw)<-2&&dist(a,p)<8&&abs(a.y-p.y)<1)
   let a=pick(behind.length&&random()<.4?behind:choices)
   if(!a){e.returnAt=t+.6;return true}
   Object.assign(e,{x:a.x,y:a.y,z:a.z,rot:random()*pi*2,gone:false,returning:t,hit:t+2.8,pause:t+1.65,susp:0,route:[],replan:0,last:null,heard:null,goal:null,goalTime:0,velocity:0})
   state('patrol');tone(48,.8,.35,e,'triangle',129);tone(240,.6,.2,e,'noise')
  }
  return true
 }
 if(t>e.vanishAt&&t>e.stun+5&&t>e.pause&&!p.hide&&dist(e,p)<14&&all.every(q=>q.dead||dist(e,q)>1.9)&&!all.some(q=>q.ring)){
  e.vanishAt=t+[222,171,122][g.diff]+random()*96;e.gone=true;e.fade=t;e.returnAt=t+5+random()*14;state('shadow');tone(123,.68,.32,e,'triangle',30);tone(372,.8,.2,e,'noise');return true
 }
 return false
}

function fallSpace(o){
 for(let a of [0,pi,pi/2,-pi/2,.785,-.785]){
  let r=o.rot+a
  if([.35,.72,1.1,1.55].every(n=>free(o.x+n*sin(r),o.y,o.z+n*cos(r),.27)))return r
 }
 return null
}
function startLeap(v){
 if(v.ride||v.down||v.dead||v.hide||v.phone||v.aiding||v.air||v.up||g.t<v.land+.18||v.st<9)return
 v.up=3.95;v.st-=9;pulse(v,5)
}
function leapStep(v,dt){
 if(!v.up&&!v.air)return
 v.up-=12.6*dt
 let h=max(0,(v.air||0)+dt*v.up)
 if(!free(v.x,v.y+h,v.z)&&h>(v.air||0)){h=v.air||0;v.up=-.02}
 if(!h&&v.up<=0){
 if(!free(v.x,v.y,v.z)){v.air=v.air||.04;v.up=-.1;return}
 v.land=g.t;v.up=0;tone(119,.2,.21,v,'triangle',48);tone(540,.15,.14,v,'noise');pulse(v,12)
 }
 v.air=h
}


function openZone(v){return !indoor(v)&&!inPen(v)}
function punch(){
 if(p.st<8||p.ride||p.hide||p.phone||p.bag[p.slot]!=null||g.t<(p.punchAt||-2)+.83)return
 p.punchAt=g.t;p.st-=8;g.hand=g.t+.41;pulse(p,4);tone(244,.15,.14,p,'noise')
 let f=forward(),head=pt(e.x,e.y+1.32,e.z)
 if(!e.gone&&g.t>=e.stun&&dist(head,cam)<1.49&&!ray(cam,head)&&((e.x-p.x)*f.x+(e.z-p.z)*f.z)>.61*dist(head,cam)){
 e.pause=max(e.pause,g.t+.26);e.susp=1;hurtMark(e);tone(107,.26,.18,p);return
 }
 if(online)peerImpact(1.52,8)
}
function indoor(v){return inside(v)||address(v)!=null||v.x>10.46&&v.x<15.54&&v.z> -5&&v.z<4}
function inPen(a){return abs(a.x-25)<5&&a.z< -22.6&&a.z> -31}
function vision(v){
 if(v.hide)return false
 let d=dist(v,e),f=abs(wrap(Math.atan2(v.x-e.x,v.z-e.z)-e.rot)),out=!indoor(v)&&!indoor(e)
 let reach=out?[27,25,22][g.diff]+(lit(v)?4:0):lit(v)?14:8
 if(out&&g.weather>=3)reach*=.84
 return d<reach*(v.low?.71:1)+((online?v.flash:g.flash)?5:0)&&(f<1.08+.09*g.diff||d<1.56)&&!ray(pt(e.x,e.y+1.65,e.z),pt(v.x,v.y+(v.low?.84:1.5)+(v.air||0),v.z))
}
function panelTrip(dt){
 let t=g.t
 if(g.blackout||e.gone||t<e.stun||e.state==='recover'||e.state==='stun')return false
 if(!e.trip&&((!g.intro&&t>=9&&t<g.entry)||t>=g.nextCut&&e.state==='patrol')){
 e.trip=t+35;e.route=[];e.replan=0
 }
 if(!e.trip)return false
 if(t>e.trip||t>=g.entry&&vision(p)){e.switchAt=e.trip=0;g.nextCut=t+66;e.goal=null;e.route=[];return false}
 if(hypot(e.x+9,e.z+5.5)<.23){
 state('POWER_INTERACTION');e.rot+=wrap(1.28-e.rot)*min(1,dt*9)
 if(!e.switchAt){e.switchAt=t+1.05;e.reach=t+1.37}
 blackout();return true
 }
 state('toPanel')
 if(t>=e.replan){e.route=path(e,pt(-9,0,-5.5));e.replan=t+2.2}
 let q=e.route[0];if(!q)return true
 let d=dist(q,e)
 if(d<.07){e.route.shift();return true}
 let k=min(1,dt*1.84/d),x=e.x,z=e.z
 e.rot+=wrap(Math.atan2(q.x-x,q.z-z)-e.rot)*min(1,dt*9)
 move(e,(q.x-x)*k,(q.z-z)*k);e.walk+=hypot(e.x-x,e.z-z)*4
 return true
}
function opening(dt){
 let t=g.t
 if(t>=g.entry){if(e.prologue){e.goal=null;e.entered=false;e.route=[];e.pause=e.prologue=e.replan=0}return false}
 if(!e.prologue||!e.goal){e.prologue=1;e.goal=pt(6,0,9)}
 if(dist(e,e.goal)<.68||t>g.entry*.55&&e.prologue===1){e.prologue++;e.goal=pt(e.prologue%2?5:-6,0,9)}
 e.goalTime=g.entry;e.entered=true
 if(t>12&&!g.knock){g.knock=1;tone(148,.57,.24,pt(0,1,6),'triangle',47);tone(104,.32,.21,pt(0,1,6))}
 if(t>g.entry-5){e.goal=pt(0,0,7);e.replan=min(e.replan,t+.6)}
 return true
}
function callHelp(v){
 if(indoor(v)||!v.service)return msg('signal')
 if(g.unit||v.ring||g.ring||g.t<g.cool||v.down||v.dead)return
 v.callsMade=(v.callsMade||0)+1;g.unit={point:pt(v.x,0,v.z),t:g.t,by:v.id||'solo',variant:floor(random()*2),stage:'dial',eta:g.t+54,team:[]}
 g.call=max(g.call,g.t+30);tone(434,.85,.115,v)
}
function releaseBear(v,code){
 let o=objs.find(a=>a.type==='panelCode')
 if(v.dead||v.down||v.hide||g.gate||dist(v,o)>2.8||v.z< -22.97||code!=='1234'){msg('denied');tone(98,.3,.17,v);return false}
 g.gate=g.t+.001;v.released=true;msg('granted');tone(506,.44,.18,v,'sine',790);tone(96,1.83,.41,o,'sawtooth',34);return true
}
function bearBody(b,x,z,r){
 if(!b)return false
 let u=sin(b.rot),v=cos(b.rot),k=b.stun>g.t?1.1:1
 return [[-.68,.73],[.35,.79],[1.13,.54],[1.69,.33]].some(([d,R])=>(x-b.x-u*d)**2+(z-b.z-v*d)**2<(R*k+r)**2)
}
function carBody(r,x,z,R){
 if(!r)return false
 let dx=x-carX(r,g.t),dz=abs(z-16)
 return abs(dx)<2.48+R&&dz<1.08+R||abs(dx-.45)<.76+R&&dz<1.97+R&&doorAngle(r)>.25
}
function doorAngle(r){return max(clamp(1-abs(g.t-r.eta-.4)/1.48),r.drive?clamp(1-abs(g.t-r.drive)/1.2):0)}
function dynamicBlock(a,x,y,z,r){
 if(y>1.9)return false
 if(bearBody(g?.beast,x,z,r)||carBody(g?.unit,x,z,r))return true
 if(a.ride)for(let q of g.bikes||[])if(q.id!==a.ride&&hypot(x-q.x,z-q.z)<r+.41)return true
 return false
}
const wildCells=new Map(),routes=new WeakMap()
function wildClear(x,z,r=1.48){
 if(abs(x)<8.12+r&&abs(z)<6.12+r||abs(x-13)<2.65+r&&abs(z+.5)<4.67+r||homes.some(h=>abs(x-h.x)<5.13+r&&abs(z-h.z)<5.13+r))return false
 return free(x,0,z,r,true)&&!carBody(g.unit,x,z,r)
}
function beastRoute(b,target){
 let sx=Math.round(b.x),sz=Math.round(b.z),Q=[[sx,sz]],from=new Map([[sx*256+sz,null]]),best=Infinity,end
 for(let j=0;j<Q.length&&j<8500;j++){
 let q=Q[j],[x,z]=q,d=(x-target.x)**2+(z-target.z)**2
 if(d<best){best=d;end=q;if(d<1.3)break}
 for(let [u,v] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){
 let id=u*256+v
 if(from.has(id)||abs(u)>50||abs(v)>50)continue
 if(!wildCells.has(id))wildCells.set(id,wildClear(u,v)||carBody(g.unit,u,v,1.48)&&free(u,0,v,1.48,true))
 if(!wildCells.get(id)||carBody(g.unit,u,v,1.48))continue
 from.set(id,q);Q.push([u,v])
 }}
 let path=[]
 while(end&&from.get(end[0]*256+end[1])){path.push(pt(end[0],0,end[1]));end=from.get(end[0]*256+end[1])}
 return path.reverse()
}
function wildlife(dt,all){
 let b=g.beast??={x:25,y:0,z:-27,rot:0,step:0,stun:0,next:0,attack:0},t=g.t
 b.speed??=0
 function stop(s){b.state=s;b.speed=0}
 if(b.stun&&t<b.stun+1.1){b.bite=null;return stop(t<b.stun?'knockout':'recovery')}
 if(!g.gate){let old=b.x;b.x=25+1.08*sin(t*.42);b.rot=.88*cos(t*.42);b.speed=abs(old-b.x)/dt;b.step+=abs(old-b.x)*2.67;b.state='walk';return}
 if(t-g.gate<2.4)return stop('roar')
 function visible(a,range){
 if(a.dead||a.down||a.hide||indoor(a)||dist(a,b)>range)return false
 let angle=abs(wrap(Math.atan2(a.x-b.x,a.z-b.z)-b.rot))
 return (angle<1.48||dist(a,b)<3)&&!ray(pt(b.x,1.34,b.z),pt(a.x,a.y+1,a.z))
 }
 if(b.bite){
 let u=t-b.attack
 if(!b.struck&&u>=b.delay){
 b.struck=true;let a=all.find(v=>(v.id||'solo')===b.bite)
 if(a&&visible(a,2.57)&&hypot(a.x-b.x-1.95*sin(b.rot),a.z-b.z-1.95*cos(b.rot))<.84){
 a.hp-=[16,26,39][g.diff];hurtMark(a);tone(111,.38,.34,b,'triangle',34)
 if(!online){g.injury=t;g.shock=.51;g.wounded=true;p.fear=1}
 if(a.hp<=0){if(online)down(a);else finish(0)}
 }}
 if(u<b.delay+.67)return stop(b.delay>1&&u<b.delay-.45?'rear':'bite')
 b.bite=null
 }
 if(!b.out){b.goal=pt(25,0,-19);if(b.z>-21.6){b.out=true;b.next=0}}
 if(b.out&&t>=b.next){
 b.next=t+.24
 if(b.chaseEnd&&t>b.chaseEnd){b.rest=t+10+random()*13;b.goal=b.chaseEnd=null;b.rush=0;routes.delete(b);b.idle=t+1.7}
 let target=t<(b.rest||0)?null:all.filter(v=>visible(v,[14,18,21][g.diff])).sort((a,c)=>dist(a,b)-dist(c,b))[0]
 if(target){
 if(!b.chaseEnd){b.chaseEnd=t+[7,10,14][g.diff];tone(97,.81,.26,b,'sawtooth',39)}
 b.goal=pt(target.x,0,target.z);b.rush=t+2.6;b.idle=0
 if(dist(target,b)<2.51&&t>b.attack+3&&abs(wrap(Math.atan2(target.x-b.x,target.z-b.z)-b.rot))<.32){
 b.bite=target.id||'solo';b.delay=random()<.19?1.56:.46;b.attack=t;b.struck=false;tone(86,b.delay,.29,b,'triangle',39);return stop(b.delay>1?'rear':'bite')
 }
 }else if(b.sound&&b.sound.t>t&&t>(b.rest||0)){b.goal=b.sound;b.sound=null;b.idle=0;b.expire=t+7}
 else if(!b.goal||dist(b,b.goal)<1.05||t>b.expire){
 b.goal=pick([pt(23,0,-12),pt(26,0,16),pt(-22,0,16),pt(3,0,-19),pt(33,0,18),pt(-32,0,-20),pt(7,0,23)])
 b.expire=t+24;b.idle=t+1+random()*3;routes.delete(b)
 }
 }
 if(!b.goal||t<b.idle)return stop('idle')
 let dest=b.goal,run=b.out&&t<b.rush,r=routes.get(b)
 if(b.out){
 if(!r||t>=r.until){r={steps:beastRoute(b,b.goal),until:t+(run?1.15:4)};routes.set(b,r)}
 while(r.steps.length&&dist(r.steps[0],b)<.56)r.steps.shift()
 if(r.steps.length&&dist(b,b.goal)>3.3)dest=r.steps[0]
 }
 let a=Math.atan2(dest.x-b.x,dest.z-b.z),diff=wrap(a-b.rot),rot=b.rot+clamp(diff,-dt*2.35,dt*2.35)
 let want=abs(diff)>1.03?0:run?[2.83,3.37,3.98][g.diff]:t<b.rush+2?1.69:1.14
 b.speed+=clamp(want-b.speed,-dt*6,dt*2.46)
 let ds=b.speed*dt,X=b.x+sin(rot)*ds,Z=b.z+cos(rot)*ds
 let model={...b,x:X,z:Z,rot}
 if(!wildClear(X,Z,.92)||!wildClear(X+1.55*sin(rot),Z+1.55*cos(rot),.56)||all.some(v=>!v.dead&&bearBody(model,v.x,v.z,v.ride?.5:.245))){
 b.blocked=(b.blocked||0)+dt
 if(b.blocked>.65){routes.delete(b);b.blocked=0;b.expire=0;b.next=t+.18}
 if(!all.some(v=>!v.dead&&bearBody({...b,rot},v.x,v.z,.24))&&wildClear(b.x+1.55*sin(rot),b.z+1.55*cos(rot),.56))b.rot=rot
 return stop('stop')
 }
 b.blocked=0;b.x=X;b.z=Z;b.rot=rot;b.step+=ds*2.8;b.state=want===0?'turn':run?'run':want>1.3?'alert':'walk'
 if(b.step>(b.foot||0)){b.foot=b.step+pi;tone(81,.28,.24,b,'triangle',32);tone(634,.19,.16,b,'noise')}
}

function wheels(){
 return g.bikes??=[[13.2,1.91],[11.48,1.65],[-7,11],[22,10],[-25,-14],[24,20],[31,39]].map(([x,z],i)=>({id:i+1,x,z,y:.86,type:'ride',spin:0,yaw:pi,owner:null}))
}
function mount(v,b){
 if(v.ride){let q=wheels()[v.ride-1];q.owner=null;v.ride=0;v.speed=v.vx=v.vz=0;v.offAt=g.t;return}
 if(!b||v.hide||v.down||v.air||b.owner||v.y!==0||!free(v.x,0,v.z,.36))return
 v.ride=b.id;v.heading=v.yaw;v.speed=0;v.pedal=b.spin*.39;v.low=false;b.owner=v.id||'solo';tone(799,.17,.11,v)
}
function drive(v,x,z,dt){
 let road=abs(v.z-16)<3||abs(v.z+19)<2.5||abs(abs(v.x)-33)<2||abs(v.z-42)<2||abs(v.z+30)<2
 let top=road?7.6:g.holiday?6.18:6.65
 let desired=top*clamp(z),speed=v.speed||0,brake=z<-.08||v.phone
 if(brake&&speed>3&&g.t>(v.braked||0)){v.braked=g.t+.9;tone(580,.26,.08,v,'noise')}
 v.speed=max(0,speed+clamp(desired-speed,-dt*(brake?12:z>0?6:road?2.15:3.36),dt*5.3))
 let dir=v.heading??v.yaw,L=dt*(2.98-speed*.19),turn=clamp(wrap(v.yaw+1.2*x-dir),-L,L)
 v.heading=dir+turn;v.steer=mix(v.steer||0,turn/L,min(1,dt*6));v.low=false
 let X=v.x,Z=v.z
 move(v,sin(v.heading)*v.speed*dt,-cos(v.heading)*v.speed*dt)
 if(hypot(v.x-X,v.z-Z)<dt*v.speed*.28)v.speed*=.25
}
function travel(v,dt){
 let old=v.prevPos,d=old?min(.55,dist(v,old)):0
 v.distance=(v.distance||0)+d;v.prevPos=pt(v.x,v.y,v.z)
 let a=address(v);if(a||inside(v))(v.visited??={})[a?a.i:'home']=true
 if(!v.ride){v.motion='FOOT';return}
 let b=wheels()[v.ride-1];if(v.dead||v.down){mount(v);return}
 Object.assign(b,{x:v.x,z:v.z,yaw:v.heading??v.yaw,spin:b.spin-d/.35});v.pedal=b.spin*.39;v.bob=v.gait=v.sprint=0;v.motion='BICYCLE_RIDING'
 if(d>.02&&g.t>(v.chain||0)){v.chain=g.t+.29;tone(1860,.096,.049,v,'noise');pulse(v,11)}
}
function personal(v){
 let ext=!indoor(v)
 if(ext!==v.ext){v.ext=ext;v.changeAt=g.t+.36}
 if(g.t>=v.changeAt)v.service=ext
}
function carX(r,t){
 if(!r||t<r.eta-7)return -90
 return -52*clamp((r.eta-t)/7)**2+52*clamp((t-(r.drive||Infinity))/7)**2
}
function response(dt,all){
 let r=g.unit,t=g.t;if(!r)return
 let X=carX(r,t)
 if(X>-60&&(t<r.eta||r.drive)){
 let bodies=[...all,e,...(g.beast?[g.beast]:[]),...(g.bikes||[]).filter(a=>!a.owner)]
 if(bodies.some(a=>!a.dead&&!a.gone&&abs(a.z-16)<(a===g.beast?2.65:1.61)&&abs(a.x-X)<(a===g.beast?4.35:3.28)&&a.x>=X)){
 if(r.drive)r.drive+=dt;else r.eta+=dt
 r.delay=(r.delay||0)+dt
 if(r.delay>22){g.unit=null;g.cool=t+180;return}
 }
 }
 if(t<r.eta){r.stage=t<r.t+14?'dial':'wait';return}
 if(r.stage==='wait'||r.stage==='dial'){
 for(let j of [-1,1]){
 let a=grid.filter(q=>abs(q.z-16-2.5*j)<.3&&abs(q.x-.5)<2&&free(q.x,0,q.z)&&all.every(v=>dist(v,q)>.65)&&dist(q,e)>.8)
 let b=a.sort((q,w)=>abs(q.x-.5)-abs(w.x-.5))[0];if(b)r.team.push({...pt(b.x,0,b.z),j,rot:pi,walk:0,next:0,route:[]})
 }
 if(r.team.length!==2){r.team=[];if(t>r.eta+5){r.stage='leave';r.drive=t}return}
 r.stage='search';r.start=t
 }
 if(r.stage==='search'&&t>r.start+78||r.stage==='clear'&&t>r.neutral+2){r.stage='leave';r.leave=t;for(let q of r.team)q.next=0}
 if(r.drive){if(t>=r.drive+7){g.unit=null;g.cool=t+180;g.savedByPolice=!!r.neutral}return}
 if(r.stage==='clear'||t<r.start+1.05)return
 for(let q of r.team){
 q.moving=false;let leaving=r.stage==='leave',range=dist(q,e),see=!leaving&&!e.gone&&t>e.stun&&range<16&&!ray(pt(q.x,q.y+1.53,q.z),pt(e.x,e.y+1.3,e.z))
 if(see&&range<6.4){
 q.rot=Math.atan2(e.x-q.x,e.z-q.z)
 if(!q.alert){q.alert=t;if(range>3&&random()<.42&&!e.evasion){e.evasion=t;e.vanishAt=min(e.vanishAt||Infinity,t+.3);e.retreat=t+9}}
 if(t-q.alert>.76){r.neutral=t;r.stage='clear';e.stun=e.ko=t+20;e.roll=fallSpace(e);e.fell=t;e.velocity=e.susp=0;e.pause=0;state('stun');tone(124,.63,.32,e,'triangle',37);return}
 continue
 }
 q.alert=0
 if(!leaving&&!see){
 if(q.inspect>t)continue
 let broken=doors.find(o=>o.hits>=4&&dist(o,q)<2.45&&!q.checked?.includes(doors.indexOf(o)))
 if(broken){(q.checked??=[]).push(doors.indexOf(broken));q.inspect=t+1.6;q.rot=Math.atan2(broken.x-q.x,broken.z-q.z);tone(401,.25,.14,q,'noise');continue}
 }
 if(t>=q.next){
 let goal=leaving?pt(.5,0,16+q.j*1.5):see?e:[pt(0,0,7),pt(0,0,1),pt(-4,3,3),pt(13,0,1),pt(-4,0,-3),pt(0,0,-10)][(floor((t-r.start)/9)+(q.j>0?1:0))%6]
 if(!leaving&&!see){
 let call=r.point&&address(r.point),scene=doors.filter(o=>o.hits>=4&&!q.checked?.includes(doors.indexOf(o))).sort((a,b)=>dist(q,a)-dist(q,b))[0]
 let district=(q.j>0?10:3)+floor((t-r.start)/32)%3
 let h=call||homes[district]
 if(!call&&r.point&&q.j>0&&t-r.start<32){
 let local=homes.find(a=>hypot(a.x-r.point.x,a.z-r.point.z)<10)
 if(local)h=local
 }
 if(scene&&dist(q,scene)<32)goal=scene
 else if(q.j>0&&t-r.start>6||t-r.start>34){
 if(q.house!==h.i){q.house=h.i;q.roomStep=0}
 let sign=h.two?-1:h.i%2?1:-1
 let sweep=[pt(h.x,0,h.z+2),pt(h.x+3*sign,0,h.z-1.5),pt(h.x,0,h.z+3.6),pt(h.x,0,h.z+6.5)]
 goal=sweep[q.roomStep]
 if(dist(q,goal)<.8){q.roomStep=(q.roomStep+1)%4;goal=sweep[q.roomStep]}
 }
 }
 q.route=path(q,goal).map(a=>pt(a.x,a.y,a.z));q.next=t+(see?.95:2.5+q.j*.16)
 }
 let a=q.route[0];if(!a)continue
 let d=dist(q,a);if(d<.1){q.route.shift();continue}
 let door=doors.find(o=>o.a<.95&&nearDoor(o,a.x,a.y,a.z,.27))
 if(door){if(!door.lock&&!door.to){swing(door,q);door.to=1}
 if(!door.lock&&nearDoor(door,q.x,q.y,q.z,.29,min(door.a+.08,1))){
 let side=(q.x-door.x)*sin(door.r)+(q.z-door.z)*cos(door.r)>=0?1:-1
 move(q,side*sin(door.r)*dt*1.6,side*cos(door.r)*dt*1.6)}
 continue}
 let k=min(1,dt*(see?3.9:2.53)/d)
 q.rot+=wrap(Math.atan2(a.x-q.x,a.z-q.z)-q.rot)*min(1,dt*9)
 let other=r.team.find(w=>w!==q)
 if(q.j>0&&other&&dist(q,other)<.65&&dist(other,a)<dist(q,a))continue
 let ox=q.x,oz=q.z;move(q,(a.x-q.x)*k,(a.z-q.z)*k)
 q.moving=hypot(ox-q.x,oz-q.z)>.001;q.walk+=hypot(ox-q.x,oz-q.z)*4;if(!q.moving)q.next=min(q.next,t+.5)
 if(q.walk>(q.foot||0)){q.foot=q.walk+pi;tone(115,.19,.13,q)}
 }
 if(r.leave&&(r.team.every(q=>dist(q,pt(.5,0,16+q.j*1.5))<1)||t>r.leave+28))r.drive=t
}
function progressWorld(dt,all){
 wheels();for(let v of all){personal(v);travel(v,dt)}
 wildlife(dt,all)
 response(dt,all)
 if(g.holiday&&g.t>g.chime){g.chime=g.t+95+random()*125;g.dimUntil=g.t+4;tone(941,.85,.07,pt(-6,2,5))}
}

function recharge(){
if(!p.bag.includes(9)||p.cell>=3||!p.counts?.[10]||g.t<p.nextPulse)return
if(!--p.counts[10])p.bag.splice(p.bag.indexOf(10),1)
p.cell=(p.cell||0)+1;p.reloadAt=g.t;p.slot=p.bag.indexOf(9);g.hand=g.t+.51;p.nextPulse=g.t+.58;tone(433,.32,.095,p,'triangle',154)}
function discharge(cell){
if(cell)return recharge()
if(!p.cell){tone(915,.065,.08,p);return msg('dry')}
if(g.t<p.nextPulse)return
p.cell--;p.fireAt=g.t;p.nextPulse=g.t+.85;g.lightning=.21;g.shock=.14;tone(341,.54,.32,p,'triangle',48);pulse(p,16)
let f=forward(),h=pt(e.x,e.y+1.25,e.z),d=dist(h,cam)
let b=g.beast
if(b&&g.gate&&g.t>b.stun){let q=pt(b.x,1.18,b.z),r=dist(q,cam);if(r<10&&!ray(cam,q)&&((q.x-cam.x)*f.x+(q.z-cam.z)*f.z+(q.y-cam.y)*f.y)>r*.94){b.fell=g.t;b.stun=g.t+[20,18,15][g.diff];return}}
if(!e.gone&&g.t>=e.stun&&g.t>=g.entry&&d<10&&!ray(cam,h)&&((h.x-cam.x)*f.x+(h.z-cam.z)*f.z+(h.y-cam.y)*f.y)>d*.944){
e.stun=g.t+[30,25,20][g.diff];e.ko=e.stun;e.fell=g.t;e.velocity=0;e.roll=fallSpace(e);e.susp=0;e.pause=0;state('stun')}}
shell();furnish();let seed=1997;street(()=>((seed=seed*16807%2147483647)/2147483647));buildGrid();
opt.level=clamp(opt.level,0,2);p={x:-4.84,y:3,z:3.56,yaw:pi,pitch:-.38,hp:100,st:100,fear:0,bag:[],slot:0,low:false,hide:0,bob:0,height:1.62,breath:100}
e={profile:opt.level===2?1:opt.level===0?pick([0,3]):floor(random()*4),trail:[],rest:0,alert:0,listen:0,scan:0,x:0,y:0,z:7.85,rot:0,state:'idle',hit:0,bang:0,stun:0,pause:0,susp:0,replan:0,goalTime:0,walk:0,next:0,stuck:0,checked:{},visits:[],route:[],hp:opt.level===2?4:3,velocity:0}
g={t:0,diff:opt.level,entry:[41,34,28][opt.level]+random()*9,holiday:opt.holiday,chime:72+random()*63,sleigh:random()<.88?120+random()*1080:9999,intro:0,blackout:false,marks:[],call:7,calls:0,cap:pick([3,4]),scareAt:485+random()*221,signalStage:0,ring:0,logs:[],texts:[],silent:false,vol:70,batt:100,flash:false,aid:0,event:[61,46,30][opt.level],weather:[0,2,4][opt.level],change:59,shock:0,lightning:0,auto:31,points:0,thrown:[],recent:[],picked:false}
for(let o of doors)Object.assign(o,{a:0,to:0,lock:false,hits:0,swing:null,repairs:0})
for(let o of objs)if(o.type==='bell')o.lastBell=0;for(let o of lamps)o.on=true
for(let o of objs)if(['cab','tv','tap','micro','radio','curtains'].includes(o.type)){o.on=false;o.slide=0;if(o.pane)o.pane.glass=true}
for(let s of seats){s.home??=[s.x,s.z];s.x=s.body.x=s.home[0];s.z=s.body.z=s.home[1]}
loot=[]
function add(i,x,y,z){loot.push({type:'loot',i,x,y,z})}
add(9,14.94,.958,-2.47);loot.at(-1).stock=3-g.diff;add(10,14.94,.916,-1.5);if(!g.diff)add(1,14.94,.9,-.53)
for(let z of [-2.65,-1.91,-1.17,-.43].slice(0,g.diff===1?3:4))add(6,14.9,1.54,z)
add(1,7,3.994,-.68);add(7,-4.65,.608,3.18)
if(g.diff<2)add(5,-5.48,3.907,5.05)
if(g.diff<2&&random()<.5)Object.assign(loot.find(b=>b.i===5),pt(-4.29,3.886,5.024))
for(let o of objs.filter(a=>a.type==='cab')){
let i=o.local?0:o.fridge?3:o.x===-6.3&&g.diff===0?4:o.x===-4.3&&g.diff<2?2:0
if(i)loot.push({type:'loot',i,x:o.x,y:o.fridge?.72:.56,z:o.z+.185,cab:objs.indexOf(o)})}
function environment(dt){let t=g.t;for(let o of doors){let a=o.a+clamp(o.to-o.a,-dt*1.94,dt*1.94)
if(a!==o.a){if(!players.some(v=>!v.dead&&nearDoor(o,v.x,v.y,v.z,.245,a))&&!g.unit?.team.some(q=>nearDoor(o,q.x,q.y,q.z,.245,a))&&!nearDoor(o,e.x,e.y,e.z,.245,a))o.a=a;else if(o.to<o.a)o.to=1;else if(nearDoor(o,p.x,p.y,p.z,.245,a)&&!g.ring&&clock>notice)msg('clearance',1.4)}}
for(let b of g.thrown){if(b.done)continue;b.spin=(b.spin||0)+dt*9;b.v-=9.8*dt;b.y+=b.v*dt;if(free(b.x+b.dx*dt,b.floor,b.z+b.dz*dt,.12)){b.x+=b.dx*dt;b.z+=b.dz*dt}else{b.dx*=-.26;b.dz*=-.26}
b.floor=levelAt(b.x,b.floor,b.z)
if(b.y<b.floor+.08){b.y=b.floor+.08;if(!b.bounced){b.bounced=true;b.v=abs(b.v)*.24;b.dx*=.39;b.dz*=.39;tone(1190,1,.38,b);pulse(b,17)}else b.done=true}}
for(let a of objs)if(a.type==='cab'||a.type==='curtains'){a.slide=mix(a.slide||0,+a.on,a.pane?.068:.16);if(a.pane)a.pane.glass=a.slide<.7}
if(t>(g.domestic||0)){g.domestic=t+1.28;for(let a of objs)if(a.on&&['radio','micro','tap'].includes(a.type)){let m=a.type==='micro';tone(m?104:a.type==='tap'?2700:1300,1.61,.13,a,m?'triangle':'noise');pulse(a,6)}}
if(t>(g.tvtime||0)){g.tvtime=t+2;for(let a of tvs)if(a.on){tone(1890,2,.19,a,'noise');pulse(a,10)}}
}

// One closure per room. Only input axes, aim and action requests come from the network.
let ended=null,focusId,commands=[],events=[],recipients=0
const players=members.map(({id,skin},i)=>{
 let pos=grid.filter(q=>q.y===3&&q.x< -2.5&&q.z>1.6&&free(q.x,3,q.z,.34)&&dist(q,p)<2.5).sort((a,b)=>dist(a,p)-dist(b,p)).filter(q=>Number.isInteger(q.x)&&Number.isInteger(q.z))[i]
 if(!pos)throw Error('spawn')
 return {...p,id,skin,x:pos.x,z:pos.z,bag:[],counts:{},in:[0,0,pi,-.38],phone:false,batt:100,vol:70,silent:false,flash:false,hp:100,logs:[],texts:[],next:0,cell:0}
})
g.holiday=config.holiday!==false
for(let i=0;i<Math.ceil(players.length/2);i++){add(9,14.94,.958,-2.04+.96*i);loot.at(-1).stock=1+i}
e.hp+=floor((players.length-1)/2);g.entry*=1-.035*(players.length-2)
function finish(n){if(ended===null)ended=n}
function tone(f,d,v,o){if(o&&events.length<16)events.push(['sound',f,d||.2,min(v||.1,.28),o.x,o.y,o.z])}
function alarm(){events.push(['heard',p.id])}
function msg(k){if(typeof k==='string')events.push(['msg',p.id,k])}
function item(){return null}
function eye(v){return pt(v.x,v.y+(v.down?.36:v.low?.91:1.62),v.z)}
function down(v){v.air=v.up=0;if(v.used){v.dead=true;v.hp=v.down=0;return}v.hp=0;v.down=g.t+40;v.hide=0;v.low=true;v.flash=false;v.phone=false;v.aiding=0}
function near(v,w){return dist(v,w)<2.25&&!ray(eye(v),eye(w))}
function select(v){p=v;cam=eye(p);g.batt=p.batt;g.flash=p.flash}
function input(id,a){
 let v=players.find(x=>x.id===id)
 if(!v||v.dead||ended!==null)return
 if(a.k==='move'){
 if(!Array.isArray(a.v)||a.v.length!==7||!a.v.every(Number.isFinite))return
 let [x,z,y,t,r,b,seq]=a.v
 v.in=[clamp(x,-1,1),clamp(z,-1,1),wrap(y),clamp(t,-1.48,1.48),r===-1?-1:+!!r,!!b,seq];v.inputAt=g.t;return}
 if(commands.length<72)commands.push([v,a])
}
function subtract(v,i){if(!--v.counts[i])v.bag.splice(v.bag.indexOf(i),1);v.slot=0}
// Room-local, private conversations. Only phrase indices leave the client.
const links31=new Map(),disabled=new Map()
function closeLine(v,reason='hangup'){
 let l=links31.get(v.id);if(!l)return
 for(let id of [l.from,l.to]){
 let a=players.find(q=>q.id===id)
 links31.delete(id);a.callState=null;a.result={reason,t:g.t}
 if(!l.active&&id===l.to)a.missed=[l.from,...(a.missed||[])].slice(0,5)
 }
}
function phoneCommand(v,a){
 let l=links31.get(v.id),w=players.find(q=>q.id===a.id&&q!==v)
 if(a.k==='blockCall'&&w){
 let s=disabled.get(v.id)||new Set()
 if(s.has(w.id))s.delete(w.id);else s.add(w.id)
 disabled.set(v.id,s);v.blockedCalls=[...s];if(l&&[l.from,l.to].includes(w.id))closeLine(v,'declined')
 }
 if(a.k==='dial'&&!l&&w&&g.t>=(v.dialAfter||0)){
 v.dialAfter=g.t+8
 if(!v.batt||!w.batt||v.ring||w.ring||w.dead||w.down||w.offline||disabled.get(w.id)?.has(v.id)||links31.has(w.id)||g.unit?.stage==='dial'&&[v.id,w.id].includes(g.unit.by)){msg('lineBusy');return}
 let call={from:v.id,to:w.id,start:g.t,active:false,history:[]}
 for(let q of [v,w]){links31.set(q.id,call);q.callState=call}
 }
 if(!l)return
 if(a.k==='acceptCall'&&v.id===l.to&&!l.active){l.active=true;l.start=g.t}
 if(a.k==='hangup')closeLine(v,!l.active&&v.id===l.to?'declined':'hangup')
 if(a.k==='phrase'&&l.active&&Number.isInteger(a.i)&&a.i>=0&&a.i<25&&g.t>=(v.said||0)){
 v.said=g.t+.55;l.history.push([v.id,a.i]);if(l.history.length>12)l.history.shift()
 }
}
function lineTick(v){
 let l=links31.get(v.id);if(!l)return
 if(v.dead||v.down||!v.batt||v.offline||g.t-l.start>(l.active?120:18)){closeLine(v);return}
 if(!l.active&&v.id===l.to&&!v.silent&&g.t>=(v.bell||0)){v.bell=g.t+2.4;events.push(['ring',v.id]);pulse(v,10,true)}
}
function connected(id,on){
 let v=players.find(v=>v.id===id);if(!v)return
 v.offline=!on;if(!on)closeLine(v)
}

function peerImpact(range,amount){
 let f=forward(),h=eye(p)
 let v=players.filter(a=>a!==p&&!a.down&&!a.dead&&!a.hide&&!a.offline&&dist(h,eye(a))<=range).sort((a,b)=>dist(a,p)-dist(b,p)).find(a=>{
 let q=eye(a)
 return (q.x-h.x)*f.x+(q.z-h.z)*f.z+(q.y-h.y)*f.y>dist(h,q)*(amount===8?.79:.965)})
 if(!v)return false
 if(!openZone(v)||!openZone(p)){msg('onlyStreet');return true}
 if(g.t<5||p.aiding||v.aiding||v.shield>g.t||p.shield>g.t||ray(cam,eye(v)))return true
 if(amount!==8){p.cell--;p.fireAt=g.t;tone(341,.54,.32,p);pulse(p,16);p.nextPulse=g.t+1}
 v.hp-=amount;hurtMark(v);if(v.hp<=0)down(v);return true
}
function act(v,a){
 if(v.dead||v.down)return
 select(v)
 if(['blockCall','dial','acceptCall','hangup','phrase'].includes(a.k))return phoneCommand(v,a)
 let k=a.k,i=a.i,w=players.find(x=>x.id===a.id&&x!==v&&!x.dead)
 if(k==='jump'){startLeap(v);return}
 if(k==='phone'){p.phone=!!i&&!!p.batt;return}
 if(k==='mute'){p.silent=!!i;return}
 if(k==='vol'){if(Number.isFinite(i))p.vol=clamp(i,0,100);return}
 if(k==='answer'&&p.ring){answerCall(p,!!i);return}
 if(k==='slot'&&p.bag.includes(i)){p.slot=p.bag.indexOf(i);return}
 if(g.t<p.next)return
 if(k==='gesture'&&Number.isInteger(i)&&i>=0&&i<6&&!(g.t<p.gestureEnd)){p.gesture=i;p.gestureEnd=g.t+1.55;return}
 if(p.repair){p.repair=null;if(k==='interact')return}
 p.next=g.t+.18;p.hand=g.t+.45
 if(k==='low'&&!p.hide)p.low=!p.low
 if(k==='flash'&&p.batt)p.flash=!p.flash
 if(k==='sos'&&p.batt&&!p.callState)callHelp(p);if(k==='code')releaseBear(p,i)
 if(k==='interact'){
 target=aim()
 if(!p.hide&&target&&hideouts.includes(target)&&players.some(q=>q.hide===hideouts.indexOf(target)+1))return
 if(target?.type==='loot'&&target.i===9&&p.bag.includes(9))return
 if(target?.type==='loot')events.push(['msg',p.id,'take'])
 let was=g.signalStage;interact(i===1?1:i===2?2:0)
 if(g.signalStage!==was){for(let q of players)q.texts.unshift(g.signalStage===1?'signalRelay':'signal2');p.team=true}
 if(target?.type==='power')p.team=true
 }
 if(k==='help'&&w&&near(p,w)&&!p.hide){
 if(w.down){p.aiding=w.id;p.until=g.t+2.6}
 else if(w.hp<100&&p.counts[1]){subtract(p,1);w.hp=min(100,w.hp+55);p.friend=true}}
 if(k==='give'&&w&&near(p,w)&&!w.down&&p.counts[i]>0&&p.bag.includes(i)&&!(i===9&&w.bag.includes(i))){
 subtract(p,i);if(!w.bag.includes(i))w.bag.push(i);w.counts[i]=(w.counts[i]||0)+1
 if(i===9){w.cell=p.cell;p.cell=0}events.push(['msg',w.id,'take'])}
 if(k==='use'&&i==null){punch();return}
 if(k==='reload')recharge()
 if(k==='use'&&!p.hide&&p.bag.includes(i)){
 p.slot=p.bag.indexOf(i);p.next=g.t+.5
 if(i===9&&p.cell&&!(g.t<p.nextPulse)&&peerImpact(8,35))return
 use();p.batt=g.batt}
}
function answerCall(v,yes){
 v.ring=0;v.logs.unshift([g.t,yes]);g.logs.push(g.t);g.call=g.t+callGap(g.diff);v.phone=false
 if(yes){let n=g.calls===1?0:pick(Array.from({length:19},(_,i)=>i+1).filter(i=>!g.recent.includes(i)));g.recent.push(n);events.push(['voice',v.id,n])}
 if(g.calls===1)for(let w of players)w.texts.unshift('signal1')
}
function walk(v,dt){
 if(v.dead)return
 select(v)
 let [x,z,y,t,r,b,seq]=p.in
 if(!p.hide){p.yaw=y;p.pitch=t}
 p.seq=seq
 if(p.aiding){let w=players.find(q=>q.id===p.aiding);if(!w?.down||w.dead||!near(p,w))p.aiding=0
 else if(g.t>=p.until){p.rescues=(p.rescues||0)+1;w.used=true;w.shield=g.t+3;w.down=0;w.hp=48;w.low=false;p.aiding=0;p.friend=true}}
 if(p.hide||p.phone||p.aiding||g.t-p.inputAt>.35)x=z=0
 let l=hypot(x,z),quiet=r===-1||l<.43,run=r===1&&!quiet&&!p.low&&p.st>1&&l>.05,s=(p.down?.38:quiet?1.03/max(l,.39):run?4.6:p.low?1.16:2.51)/max(1,l)*(p.hp>0&&p.hp<25?.82:1)
 let a=pt(p.x,p.y,p.z)
 if(p.ride){run=false;drive(p,x,z,dt)}
 else move(p,(cos(y)*x+sin(y)*z)*s*dt,(sin(y)*x-cos(y)*z)*s*dt)
 for(let q of players)if(q!==p&&!q.dead&&!q.hide&&!p.hide&&abs(p.y-q.y)<1.3){
 let dx=p.x-q.x,dz=p.z-q.z,d=hypot(dx,dz)
 if(d<(p.ride||q.ride?1.13:.5)){if(p.ride||q.ride){Object.assign(p,a);p.speed=0;continue}move(p,dx*(.5-d)/(d||1),dz*(.5-d)/(d||1));if(hypot(p.x-q.x,p.z-q.z)<.46)Object.assign(p,a)}}
 leapStep(v,dt);let ds=dist(p,a);p.phase=(p.phase||0)+ds*4.38;p.gait=mix(p.gait||0,clamp(ds/dt/2),dt*9);p.sprint=run?1:0
 p.bob+=ds*4;if(p.bob>pi&&!p.air&&!p.ride){p.bob-=pi;if(!quiet){pulse(p,run?12:p.low?1.4:4.9);tone(p.ride?1660:84,.17,p.ride?.055:.16,p)}}
 p.st=clamp(p.st+dt*(run?-10:6),0,100)
 p.breath=clamp(p.breath+dt*(p.hide&&b?-9:4),0,100)
 if(p.hide&&(!b||p.breath<1)&&g.t>(p.nextBreath||0)){p.nextBreath=g.t+2;pulse(p,2.4)}
 p.batt=max(0,p.batt-dt*(p.flash?.68:p.phone?.22:.017));if(!p.batt)p.flash=p.phone=false
 if(p.ring){if(g.t>=p.ring||!p.batt||p.down)answerCall(p,false)
 else if(g.t>=p.bell){p.bell=g.t+2.5;if(!p.silent&&p.vol){events.push(['ring',p.id]);pulse(p,p.vol*.18,true)}}}
 if(p.down&&g.t>=p.down){p.dead=true;p.down=0}
}
function tick(dt){
 if(ended!==null)return
 g.t+=dt;clock=g.t
 for(let v of players){walk(v,dt);lineTick(v)}progressWorld(dt,players)
 for(let [v,a] of commands)act(v,a);commands=[]
 let live=players.filter(v=>!v.dead&&!v.down)
 if(!live.length)return finish(0)
 let best=-Infinity,chosen
 for(let q of live){
 let d=dist(e,q),f=wrap(Math.atan2(q.x-e.x,q.z-e.z)-e.rot)
 g.flash=q.flash
 let visible=vision(q)
 let score=(e.strike?.id===q.id?200:0)+(visible?100-d+(d<1.4?35:0):0)+(q.id===focusId&&d>1.45?3:0)+(q.hide&&e.state==='check'&&e.check===q.hide-1?2:0)
 if(score>best){best=score;chosen=q}}
 if(chosen.id!==focusId)e.susp*=.65
 focusId=chosen.id;select(chosen);blackout();environment(dt);for(let q of players)mendStep(q,players)
 let prev=e.walk,hp=p.hp;if(!shadow(players))ai(dt);if(p.hp<hp)p.hurt=g.t
 e.gait=mix(e.gait||0,e.walk!==prev?1:0,dt*9);if(e.walk===prev)e.velocity*=.85
 e.lean=mix(e.lean||0,e.state==='stun'?.36:e.state==='check'?.15:e.state==='chase'?.052:0,dt*7)
 g.lightning=max(0,g.lightning-dt);g.shock=max(0,g.shock-dt)
 if(g.t>=g.call&&g.calls<g.cap){let q=pick(live.filter(v=>v.batt&&!v.callState));if(q){q.ring=g.t+13;q.bell=0;g.calls++;g.call=1e9}}
 if(g.t>g.event){g.event=g.t+40+random()*47;let n=floor(random()*5)
 if(!n)pick(live).texts.unshift('sms3')
 if(n===1&&!g.blackout)pick(tvs).on=true
 if(n===2)g.dimUntil=g.t+2.3
 if(n===3)g.silence=g.t+6
 if(n===4){g.lightning=.27;tone(96,3,.23,pick(lamps))}
 if(g.diff!==2)g.weather=pick([0,2,3,4])}
 if(g.t>=1440)finish(1)
}
function snapshot(){
 let {safePos,strike,route,goal,visits,trail,checked,last,heard,...npc}=e
 let state={bikes:g.bikes,beast:g.beast,gate:g.gate,intro:g.intro,unit:g.unit&&{...g.unit,team:g.unit.team.map(({route,checked,safePos,...q})=>q)},cool:g.cool,savedByPolice:g.savedByPolice,green:g.green,holiday:g.holiday,sleigh:g.sleigh,dimUntil:g.dimUntil,marks:g.marks,blackout:g.blackout,t:g.t,diff:g.diff,weather:g.weather,lightning:g.lightning,silence:g.silence,entry:g.entry,aid:g.aid,signalStage:g.signalStage,thrown:g.thrown,dust:g.dust}
 return {k:'snap',state,npc,players:players.map(({in:input,safePos,inputAt,prevPos,said,dialAfter,...v})=>v),objects:objs.map(o=>o.type==='door'?[o.a,o.to,o.lock,o.hits,o.swing,o.repairs]:o.type==='chair'?[o.x,o.z]:+!!o.on),loot,events:events.splice(0),ended}}
return {players,input,tick,connected,snapshot,g,e,objs,loot,free,doors,grid,pulse,ai,aim,path,homes,beastRoute,indoor,wildClear,move,interact,progressWorld}


}