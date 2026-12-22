import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 3",end:["RINGS:", "REAL", "or FAKE?"],hi:/RINGS|PERFECT|ICE|GLITTER|RAIN|300|GONE|BALL|NOBODY|FILMED/,shots:[
 {c:'duo',a:'neptune:shock:pointR',b:'saturn:shock',sh:.1,x3(t){fxs.rain(t,1.3,3.2,1.2)}},
 {c:'solo',a:'saturn:angry:hips',bg:['mars:sus','mercury:shock'],bgw:4.6,x3(t){fxs.rain(t,0,3.4,1.2)}},
 {c:'solo',a:'neptune:sus',bg:['uranus:sus','venus:smug'],bgw:4.4},
 {c:'solo',a:'saturn:smug:up',k:[1.1,.95],x3(t){fxs.rain(t,0,3.6,1.3);fxs.dance(t)}},
 {c:'boss',a:'jupiter:sad',note:['RING RAIN','MAY BE GONE IN 300 MILLION YEARS'],na:1.6,bg:['saturn:shock'],bgw:4},
 {c:'solo',a:'saturn:cry',set:'night',k:[1.12,.92],x3(t,u){C.saturn.rr.visible=!(u>.7&&u<2.0);fxs.rain(t,0,3.4,1.2)}},
 {c:'solo',a:'uranus:sad',set:'booth',k:[1.05,.95]},
 {c:'solo',a:'saturn:sus',set:'night',k:[1.08,.8]},
 {c:'solo',a:'venus:dark:phone',set:'night',fl:0,k:[1.1,.95],cx:.1,x3(){at('phone',1.2,1.4,.52,1.2,-.4)}}
]});
