import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 2",end:["TEAM MOON", "or", "TEAM EARTH?"],hi:/LEAVING|SINCE|4 CENTIMETERS|FINGERNAILS|TIDES|BILLIONS|ELSE|ROOM|DEAD/,shots:[
 {c:'duo',a:'moon:sad',b:'earth:shock',sh:.1,k:[1.1,1.0],x3(){at('case',-.3,0,-.5,.8)}},
 {c:'solo',a:'earth:shock',bg:['mars:sus','saturn:shock'],bgw:4.4,k:[1.15,.92],punch:.05},
 {c:'solo',a:'moon:sad',set:'booth',note:['+3.8 CM','EVERY YEAR'],na:.8},
 {c:'solo',a:'neptune:happy:up',bg:['saturn:smug','uranus:happy'],bgw:4.2,k:[1.05,.95]},
 {c:'solo',a:'earth:cry',x3(t,u,D,k){fxs.tide(t,.75*Math.abs(Math.sin(t*1.7))*ss(0,.4,u));fxs.leak(t,0,1.1,.9);PR.case.visible=false}},
 {c:'duo',a:'moon:sad:shrug',b:'earth:cry',set:'night',k:[1.08,.98]},
 {c:'solo',a:'earth:sus',set:'night',k:[1.08,.8],bg:['moon:scared'],lx:0},
 {c:'solo',a:'mars:smug:flip',set:'night',bg:['moon:happy:cheeks'],k:[1.1,.95],fl:0,note:['MARS HAS 2 MOONS','PHOBOS + DEIMOS'],na:1.2},
 {c:'duo',a:'earth:angry:pointR',b:'mars:smug:shrug',set:'night',sh:.05,k:[1.0,.9]}
]});
