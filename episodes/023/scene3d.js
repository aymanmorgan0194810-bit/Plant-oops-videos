import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 8",end:["PLANET NINE:", "REAL", "or FAKE?"],hi:/NOBODY|TONIGHT|WHO|NINE|FRIEND|REAL|PROOF|PULLING|TIME|10,000|88|VOTE|BIG/,shots:[
 {c:'boss',a:'nine:dark',set:'night',fl:.0,sh:.05,k:[1.2,1.0],x3(t){C.nine.eyeGlow.forEach(q=>q.material.opacity=.45+.2*Math.sin(t*6))}},
 {c:'group',a:'mars:scared earth:shock mercury:shock saturn:scared',set:'night',looky:.4,k:[1.0,.92]},
 {c:'tower',a:'pluto:dark:hips',b:'nine:dark',set:'night',aey:0,sh:.05,k:[1.08,.98]},
 {c:'solo',a:'saturn:angry:point',set:'night',bg:['earth:scared','neptune:sus'],bgw:4.4,note:['STILL A HYPOTHESIS','NOBODY HAS SEEN IT'],na:1.2},
 {c:'boss',a:'nine:smug:flip',set:'space',k:[1.05,.9],x3(t){setNames({nine:'PLANET NINE'});fxs.rain(t*.4,0,5.2,3.4)}},
 {c:'duo',a:'earth:sus',b:'nine:dark',set:'night'},
 {c:'boss',a:'nine:dark:hips',set:'booth',note:['1 LAP = OVER','10,000 YEARS'],na:1.6,x3(){setNames({nine:'PLANET NINE'})}},
 {c:'solo',a:'mercury:happy:up',set:'night',k:[1.1,.92],bg:['nine:sus'],bgw:3,note:['1 LAP = 88 DAYS'],na:.5},
 {c:'tower',a:'pluto:dark:point',b:'sun:scared',set:'night',aey:0,k:[1.08,.92],bx:0}
]});
