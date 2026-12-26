// Shared helpers. Every asset is merged to one mesh per material, so it stays cheap to draw.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
export const PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let seed=1;export const reseed=n=>seed=n;
export const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)};
const mats=new Map();
export function mat(color,roughness=.8,metalness=0){const k=[color,roughness,metalness].join();if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide}));return mats.get(k)}
export function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
export function kit(){const parts=new Map();
const add=(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const g=geo.index?geo.toNonIndexed():geo;g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z);if(!parts.has(m))parts.set(m,[]);parts.get(m).push(g)};
return{add,
box:(w,h,d,m,x,y,z,rx,ry,rz)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,rx,ry,rz),
cyl:(rt,rb,h,m,x,y,z,rx,ry,rz,n=16)=>add(new T.CylinderGeometry(rt,rb,h,n),m,x,y,z,rx,ry,rz),
beam(a,b,r1,r2,m,n=8){const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r1,d.length(),n);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));const c=a.clone().add(b).multiplyScalar(.5);add(g,m,c.x,c.y,c.z)},
build(){const group=new T.Group();for(const[m,list]of parts){const mesh=new T.Mesh(mergeGeometries(list),m);mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);list.forEach(g=>g.dispose())}return group}}}
