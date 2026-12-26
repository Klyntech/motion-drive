// Trees, plants and rocks. Units are metres, origin on the ground.
import {T,PI,V,rnd,reseed,mat,tex,kit} from './kit.js';
const cache={};
// foliage cards: many small leaves painted once, then tinted per tree
function leaves(color,needle=false){const key=color+':'+needle;if(cache[key])return cache[key];
const map=tex(128,128,g=>{for(let i=0;i<(needle?150:46);i++){const x=64+(Math.random()-.5)*96,y=64+(Math.random()-.5)*96,v=170+Math.random()*85|0;g.fillStyle=g.strokeStyle=`rgb(${v},${v},${v})`;g.save();g.translate(x,y);g.rotate(Math.random()*7);if(needle){g.lineWidth=2.5;g.beginPath();g.moveTo(-13,0);g.lineTo(13,0);g.stroke()}else{g.beginPath();g.ellipse(0,0,13,6,0,0,7);g.fill()}g.restore()}});
return cache[key]=new T.MeshLambertMaterial({color,map,alphaTest:.5,side:T.DoubleSide,emissive:new T.Color(color).multiplyScalar(.18)})}
function card(k,m,p,size,from){const g=new T.PlaneGeometry(size,size);g.rotateX(rnd(-1,1));g.rotateY(rnd(0,PI*2));const n=p.clone().sub(from).normalize(),a=g.attributes.normal;for(let i=0;i<a.count;i++)a.setXYZ(i,n.x,n.y,n.z);k.add(g,m,p.x,p.y,p.z)}
function crown(k,m,c,rx,ry,rz,count,size){for(let i=0;i<count;i++){const u=rnd(-1,1),a=rnd(0,PI*2),r=Math.cbrt(rnd(.25,1)),s=Math.sqrt(1-u*u);card(k,m,V(c.x+Math.cos(a)*s*rx*r,c.y+u*ry*r,c.z+Math.sin(a)*s*rz*r),size*rnd(.7,1.2),c)}}
function broadleaf(seed,color,bark,height,spread,count=420){reseed(seed);const k=kit(),wood=mat(bark,.95),m=leaves(color),fork=V(rnd(-.15,.15),height*.42,rnd(-.15,.15));
k.beam(V(),fork,height*.045,height*.03,wood,10);
for(let i=0;i<6;i++){const a=i/6*PI*2+rnd(0,.6),end=V(Math.cos(a)*spread*rnd(.45,.75),height*rnd(.6,.85),Math.sin(a)*spread*rnd(.45,.75));k.beam(fork,end,height*.022,height*.006,wood,6);crown(k,m,end,spread*.5,spread*.42,spread*.5,count/8|0,spread*.36)}
crown(k,m,V(0,height*.82,0),spread*.7,spread*.55,spread*.7,count/4|0,spread*.38);return k.build()}
function pine(){reseed(7);const k=kit(),m=leaves(0x2f5a38,true);k.beam(V(),V(0,8.4,0),.22,.03,mat(0x4a3324,.95));
for(let i=0;i<13;i++){const y=1.4+i*.55,r=2.4*(1-i/14);for(let j=0;j<22;j++){const a=j/22*PI*2+rnd(0,.3),f=rnd(.35,1);card(k,m,V(Math.cos(a)*r*f,y-f*.35+rnd(0,.25),Math.sin(a)*r*f),.45+r*.25,V(0,y-.8,0))}}return k.build()}
function palm(){reseed(11);const k=kit(),wood=mat(0x8a7054,.95);let p=V();for(let i=1;i<=12;i++){const q=V((i/12)**2*1.1,i*.55,0);k.beam(p,q,.24-i*.008,.2-i*.007,wood,10);p=q}
const leaf=mat(0x3f7a35,.7);for(let i=0;i<11;i++){const a=i/11*PI*2;let from=p.clone();for(let j=1;j<=9;j++){const t=j/9,to=p.clone().add(V(Math.cos(a)*t*3.2,Math.sin(t*PI*.9)*1.1-t*t*1.2,Math.sin(a)*t*3.2));k.beam(from,to,.035,.02,leaf,4);
for(const s of[-1,1]){const side=V(-Math.sin(a)*s,-.35,Math.cos(a)*s),tip=to.clone().addScaledVector(side,.75*Math.sin(PI*t*.85)+.1).addScaledVector(V(Math.cos(a),0,Math.sin(a)),.3);k.beam(from.clone().lerp(to,.5),tip,.07,.004,leaf,3)}from=to}}
for(let i=0;i<4;i++)k.add(new T.SphereGeometry(.17,10,8),mat(0x6b4a22),p.x+rnd(-.25,.25),p.y-.2,rnd(-.25,.25));return k.build()}
function cypress(){reseed(5);const k=kit();k.beam(V(),V(0,1,0),.18,.14,mat(0x4a3324));crown(k,leaves(0x35613a),V(0,4,0),.9,3.4,.9,520,.5);return k.build()}
function bush(){reseed(9);const k=kit(),m=leaves(0x4c7f34);for(let i=0;i<4;i++)crown(k,m,V(rnd(-.6,.6),.55,rnd(-.5,.5)),.7,.6,.7,60,.4);return k.build()}
function hedge(){reseed(13);const k=kit(),m=leaves(0x3d6b2f);k.box(3.8,.8,.6,mat(0x24401f),0,.45,0);for(let i=0;i<420;i++)card(k,m,V(rnd(-2,2),rnd(.1,1.05),rnd(-.42,.42)),.3,V(0,.3,0));return k.build()}
function deadTree(){reseed(17);const k=kit(),wood=mat(0x6d6258,1);const grow=(a,dir,len,r,depth)=>{const b=a.clone().addScaledVector(dir,len);k.beam(a,b,r,r*.6,wood,6);if(depth)for(let i=0;i<3;i++)grow(b,dir.clone().add(V(rnd(-1,1),rnd(-.2,.7),rnd(-1,1))).normalize(),len*.7,r*.6,depth-1)};grow(V(),V(0,1,0),2.2,.25,3);return k.build()}
function rock(){reseed(21);const k=kit(),m=new T.MeshStandardMaterial({color:0x7b7a76,roughness:.95,flatShading:true});for(const[r,x,z]of[[1.1,0,0],[.6,1.2,.4],[.4,-1,.6]]){const g=new T.IcosahedronGeometry(r,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i),f=1+.18*Math.sin(v.x*4.1+v.y*2.3)+.13*Math.sin(v.z*6.7-v.y*5.1);p.setXYZ(i,v.x*f,v.y*f*.65,v.z*f)}g.computeVertexNormals();k.add(g,m,x,r*.4,z)}return k.build()}
function grass(){reseed(23);const k=kit(),m=mat(0x6f9a3c,.9);for(let i=0;i<220;i++){const a=V(rnd(-.8,.8),0,rnd(-.8,.8));k.beam(a,a.clone().add(V(rnd(-.15,.15),rnd(.18,.5),rnd(-.15,.15))),.012,.001,m,3)}return k.build()}
function flowers(){reseed(29);const k=kit(),stem=mat(0x4f7a2e),tints=[0xe8455a,0xffd23f,0xf4f1ea,0x8a63d2];for(let i=0;i<70;i++){const a=V(rnd(-.9,.9),0,rnd(-.6,.6)),b=a.clone().add(V(rnd(-.05,.05),rnd(.2,.42),rnd(-.05,.05)));k.beam(a,b,.008,.006,stem,3);k.add(new T.SphereGeometry(.05,8,5),mat(tints[i%4],.6),b.x,b.y,b.z)}return k.build()}
export const nature={
'Oak':()=>broadleaf(1,0x5d8c38,0x5a4332,7,3.2),
'Autumn maple':()=>broadleaf(2,0xd2622a,0x4d382b,6.5,2.8),
'Cherry blossom':()=>broadleaf(3,0xf2a9c4,0x4a332e,5.5,2.8),
'Birch':()=>broadleaf(4,0x9bbd4a,0xd9d6cc,7.5,2.1,300),
'Pine':pine,'Palm':palm,'Cypress':cypress,'Dead tree':deadTree,'Bush':bush,'Hedge':hedge,'Rocks':rock,'Grass':grass,'Flowers':flowers};
