import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 4",end:["TEAM VENUS", "or", "TEAM EARTH?"],hi:/SISTER|MISS|TWINS|SAME|CHANGED|TRAPPED|HOTTER|SUN|HOT|HONEY|NEVER|BILLION|QUESTIONS/,shots:[
 {c:'duo',a:'venus:dark:flip',b:'earth:shock',sh:.1,k:[1.1,1.0]},
 {c:'solo',a:'mercury:shock:pointL',bg:['mars:shock','saturn:shock'],bgw:4.2,k:[1.1,.95]},
 {c:'solo',a:'earth:sad',set:'booth',note:['VENUS IS 95%','AS WIDE AS EARTH'],na:.7},
 {c:'solo',a:'venus:smug:flip',set:'booth',note:['465°C','OVEN: ABOUT 250°C'],na:1.2,x3(t){Q.smoke(t,[0,2.2,-.4],.7,0xffb070,1.6,1.6)}},
 {c:'solo',a:'mercury:angry:up',bg:['sun:sus'],bgw:3,note:['MERCURY','430°C BY DAY'],na:1.6},
 {c:'solo',a:'venus:smug',bg:['mercury:sad'],bgw:3,k:[1.0,.85]},
 {c:'duo',a:'earth:angry:pointR',b:'venus:smug',sh:.1},
 {c:'solo',a:'venus:dark:hips',set:'night',k:[1.1,.84],bg:['earth:scared']},
 {c:'boss',a:'sun:angry:point',set:'night',sh:.05,fl:0,bg:['earth:scared','venus:smug'],bgw:5.6}
]});
