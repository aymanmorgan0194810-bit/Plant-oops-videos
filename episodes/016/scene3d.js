import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 1",end:["TEAM PLUTO", "or", "TEAM EARTH?"],hi:/PLANET$|ANYMORE|76|SMALL|MERCURY|ORBIT|VOTE|HEART|KICKED|WAY/,shots:[
 {c:'tower',a:'pluto:cry',b:'sun:angry:point',sh:.15,k:[1.12,1.0],bg:['saturn:smug','earth:sad'],bgw:7,x3(){at('case',1.25,0,1.8,1)}},
 {c:'solo',a:'pluto:shock',bg:['mars:shock','venus:smug','neptune:shock'],k:[1.15,.9],punch:.05,x3(){at('case',.95,0,.1,.8)}},
 {c:'solo',a:'saturn:smug',bg:['uranus:happy','mercury:scared'],bgw:4.4},
 {c:'duo',a:'pluto:angry:pointR',b:'mercury:scared',bg:['jupiter:sus']},
 {c:'solo',a:'mercury:angry:shrug',bg:['pluto:angry:pointR','venus:smug'],bgw:3.6,k:[1.05,.95]},
 {c:'boss',a:'jupiter:angry',bg:['neptune:sus','mars:sus'],bgw:5.4,note:['RULE 3','CLEAR YOUR ORBIT'],na:1.1},
 {c:'solo',a:'earth:sad',bg:['saturn:smug','jupiter:sus'],bgw:4.6,fl:.05,k:[1.15,.88],note:['2006','ASTRONOMERS VOTED'],na:.9},
 {c:'solo',a:'pluto:cry',set:'night',k:[1.12,.86],x3(t,u){C.pluto.crack=eb(cl((u-.62)/.25))}},
 {c:'solo',a:'pluto:cry:phone',set:'space',k:[1.1,.98],cx:.1,x3(t,u){at('phone',.92,1.1,.42,1,-.5);C.pluto.crack=1}},
 {c:'boss',a:'nine:dark',set:'space',k:[1.25,.95],fl:.0,x3(t,u){C.nine.eyeGlow.forEach(q=>q.material.opacity=.5+.2*Math.sin(t*6))}}
]});
