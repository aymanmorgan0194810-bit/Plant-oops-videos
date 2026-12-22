import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 5",end:["WAS IT", "the", "SUN?"],hi:/LEAKING|NOTHING|OPEN|WATER|RIVERS|LAKES|HAPPENED|SHIELD|AIR|WHO|SUN|CAMERA/,shots:[
 {c:'duo',a:'earth:sus:pointR',b:'mars:scared',x3(t){at('case',.25,0,1.3,1);fxs.leak(t,.25,1.35,.25)}},
 {c:'solo',a:'mars:shock:hold',k:[1.1,.92],bg:['saturn:sus','neptune:sus'],bgw:4.4,x3(t){at('case',0,.15,1.15,1);fxs.leak(t,0,1.2,.5)}},
 {c:'solo',a:'neptune:shock:up',bg:['earth:shock','jupiter:shock'],bgw:4.6,sh:.3,x3(t){fxs.leak(t,0,1.4,1)}},
 {c:'solo',a:'mars:sad:shrug',set:'booth',note:['BILLIONS OF YEARS AGO','MARS HAD RIVERS'],na:.9},
 {c:'duo',a:'earth:sad',b:'mars:sad',set:'night'},
 {c:'solo',a:'mars:cry',set:'night',note:['NO MAGNETIC SHIELD','SOLAR WIND TOOK THE AIR'],na:1.6,x3(t,u){if(u>1.5)fxs.wind(t)}},
 {c:'solo',a:'venus:sus',set:'night',k:[1.05,.85],bg:['neptune:scared','earth:scared'],bgw:4.2},
 {c:'solo',a:'mars:scared:pointR',set:'night',k:[1.1,.82],fl:1.75,x3(t){fxs.wind(t)}},
 {c:'boss',a:'sun:dark:point',set:'night',k:[1.1,.85],sh:.05}
]});
