import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {TAU} from './map.ts'

export const group=(parent:T.Object3D,x=0,y=0,z=0,rot=0)=>{
 const g=new T.Group();g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);return g
}
const paints=new Map<string,T.MeshStandardMaterial>()
export function paint(color:string){
 let m=paints.get(color)
 if(!m){m=new T.MeshStandardMaterial({color,roughness:.92,flatShading:true});paints.set(color,m)}
 return m
}
const cube=new T.BoxGeometry()
const geometries=new Map<string,T.BufferGeometry>()
function geom(key:string,create:()=>T.BufferGeometry){
 if(!geometries.has(key))geometries.set(key,create())
 return geometries.get(key)!
}
export type Mat=string|T.Material
function mesh(g:T.Object3D,geo:T.BufferGeometry,c:Mat,x:number,y:number,z:number){
 const m=new T.Mesh(geo,typeof c==='string'?paint(c):c)
 m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m
}
export function box(g:T.Object3D,c:Mat,x:number,y:number,z:number,w:number,h:number,d:number){
 const m=mesh(g,cube,c,x,y,z);m.scale.set(w,h,d);return m
}
export function cyl(g:T.Object3D,c:Mat,x:number,y:number,z:number,r:number,h:number,rt=r,sides=10){
 const ratio=rt/r
 const m=mesh(g,geom('c'+sides+':'+ratio,()=>new T.CylinderGeometry(ratio,1,1,sides)),c,x,y,z)
 m.scale.set(r,h,r);return m
}
export function ball(g:T.Object3D,c:Mat,x:number,y:number,z:number,w:number,h=w,d=w,detail=8){
 const m=mesh(g,geom('s'+detail,()=>new T.SphereGeometry(1,detail,Math.ceil(detail*.65))),c,x,y,z)
 m.scale.set(w,h,d);return m
}
export function rod(g:T.Object3D,c:Mat,a:number[],b:number[],r:number,n=7){
 const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2])
 const m=cyl(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,v.length(),r,n)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
 return m
}
export function star(g:T.Object3D,c:Mat,x:number,y:number,z:number,r:number){
 const a=new T.Shape()
 for(let i=0;i<10;i++){
  const t=TAU*i/10,k=i%2?.43:1
  if(i===0)a.moveTo(0,1)
  else a.lineTo(Math.sin(t)*k,Math.cos(t)*k)
 }
 a.closePath()
 const m=mesh(g,geom('star',()=>new T.ExtrudeGeometry(a,{depth:.07,bevelSize:.02,bevelThickness:.03,bevelSegments:1})),c,x,y,z)
 m.scale.setScalar(r);return m
}
const vc=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,flatShading:true})
// Join rigid coloured parts once. Keep joints, glass, signs and fabrics separate.
export function bake(root:T.Object3D){
 root.updateWorldMatrix(true,true)
 const frame=root.matrixWorld.clone().invert(),parts:T.BufferGeometry[]=[],all:T.Mesh[]=[]
 root.traverse(o=>{
  if(o instanceof T.Mesh && o.material instanceof T.MeshStandardMaterial && !o.material.map && !o.material.vertexColors && !o.material.transparent && !o.material.emissive.getHex()){
   all.push(o)
   const part=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   part.applyMatrix4(new T.Matrix4().multiplyMatrices(frame,o.matrixWorld))
   part.deleteAttribute('uv')
   const rgb=new Float32Array(part.attributes.position.count*3)
   for(let i=0;i<rgb.length;i+=3)o.material.color.toArray(rgb,i)
   part.setAttribute('color',new T.BufferAttribute(rgb,3));parts.push(part)
  }
 })
 if(!parts.length)return
 const joined=mergeGeometries(parts)
 if(!joined)return
 all.forEach(o=>o.removeFromParent())
 const m=mesh(root,joined,vc,0,0,0)
 m.userData.owned=true
 parts.forEach(p=>p.dispose())
 return m
}
export function discard(root:T.Object3D){
 root.removeFromParent();root.traverse(o=>{if(o instanceof T.Mesh&&o.userData.owned)o.geometry.dispose()})
}
export function rng(seed:number){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
export type Ctx=CanvasRenderingContext2D
export function texture(w:number,h:number,fn:(c:Ctx)=>void){
 const can=document.createElement('canvas');can.width=w;can.height=h
 fn(can.getContext('2d')!)
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const panelGeo=new T.PlaneGeometry()
export function panel(g:T.Object3D,map:T.Texture,x:number,y:number,z:number,w:number,h:number,lit=false){
 const mat=lit?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 const m=mesh(g,panelGeo,mat,x,y,z)
 m.castShadow=false;m.scale.set(w,h,1);return m
}
export function print(c:Ctx,text:string,x:number,y:number,size:number,width:number,color:string){
 c.font='700 '+size+'px Oswald, sans-serif';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
 c.fillText(text,x,y,width)
}
export function label(g:T.Object3D,text:string,x:number,y:number,z:number,w:number,h:number,bg='#a0201a',fg='#fff0c1'){
 const a=Math.round(200*w/h)
 const tex=texture(a,200,c=>{
  c.fillStyle=bg;c.fillRect(0,0,a,200)
  c.strokeStyle=fg;c.lineWidth=5;c.strokeRect(10,10,a-20,180)
  print(c,text,a/2,95,136,a-60,fg)
 })
 return panel(g,tex,x,y,z,w,h)
}
export function polygon(c:Ctx,color:string,...pts:number[]){
 c.fillStyle=color;c.beginPath();c.moveTo(pts[0],pts[1])
 for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
 c.closePath();c.fill()
}
export function drawStar(c:Ctx,x:number,y:number,r:number,color:string){
 const points=[]
 for(let i=0;i<10;i++){
  const t=i*TAU/10,k=r*(i%2?.425:1)
  points.push(x+Math.sin(t)*k,y-Math.cos(t)*k)
 }
 polygon(c,color,...points)
}

export const slogans=[
 ['НЕ БОЛТАЙ!','У СТЕН ЕСТЬ УШИ.','У ЗИНЫ — ПОЛОВНИК.'],
 ['СОЛДАТ!','НЕЧЕГО ДЕЛАТЬ?','МЫ ИДЁМ К ТЕБЕ!'],
 ['ЧИСТОТА','ЗАЛОГ','УВОЛЬНИТЕЛЬНОЙ!'],
 ['БДИ!','ПРОТИВНИК НЕ СПИТ.','А ТЫ КУДА ЛЁГ?'],
 ['ПОМНИ!','СНАЧАЛА ПОДВИГ,','ПОТОМ ОБЕД!'],
 ['ДАЁШЬ ПЛАН!','ВЫПОЛНИМ ПЯТИЛЕТКУ','ДО УЖИНА!']
]
export function poster(i:number){
 const [a,b,d]=slogans[i%slogans.length],r=rng(219+i)
 return texture(480,720,c=>{
  const red='#c92f1e',ink='#21302a',white='#ffedbe',sun=i%2?'#e7a231':'#eec46b',shade='#be6544'
  c.fillStyle=white;c.fillRect(0,0,480,720)
  c.save();c.beginPath();c.rect(12,12,456,696);c.clip()
  c.fillStyle=i%2?'#a6bab0':sun;c.fillRect(0,0,480,720)
  for(let n=0;n<18;n++){
   const t=n*TAU/18
   polygon(c,white,230,372,230+900*Math.sin(t),372+900*Math.cos(t),230+900*Math.sin(t+.17),372+900*Math.cos(t+.17))
  }
  polygon(c,red,0,470,510,200,510,370,0,610)
  if(i%3===0){
   // Lithograph in three inks
   polygon(c,ink,0,582,57,457,147,399,123,306,113,224,210,177,359,206,380,273,348,339,317,437,440,517,488,580)
   polygon(c,shade,164,293,213,225,349,228,341,321,304,419,247,466,191,423)
   polygon(c,white,152,283,259,263,251,319,277,353,245,363,282,403,247,448,180,411)
   polygon(c,ink,173,324,228,309,232,325,204,330,186,327)
   polygon(c,ink,264,316,318,300,299,319,273,325)
   polygon(c,ink,198,387,284,376,263,390,202,392)
   polygon(c,red,63,234,144,153,362,157,389,216,353,251,117,302)
   polygon(c,ink,104,286,362,232,328,274,145,311,79,307)
   drawStar(c,222,215,42,white)
   polygon(c,ink,178,548,204,421,199,352,215,333,231,342,248,430,266,499,235,559)
   polygon(c,white,188,548,217,419,208,355,218,341,227,352,236,437,255,503,230,556)
  }else if(i%3===1){
   polygon(c,ink,78,590,154,393,130,332,120,252,174,210,305,192,361,240,345,359,302,411,313,578)
   polygon(c,shade,153,252,319,218,341,256,328,359,282,404,302,553,124,551,176,386)
   for(let j=0;j<4;j++){
    const x=135+j*52,y=245-9*j
    polygon(c,white,x,y,x+32,y-23,x+44,y+64,x+15,y+79)
   }
   polygon(c,ink,175,358,210,298,343,283,309,323,253,336,225,379)
   polygon(c,white,186,359,221,312,319,295,281,326,247,326,213,367)
   polygon(c,red,36,570,111,441,339,401,398,600)
   drawStar(c,220,488,58,white)
  }else{
   drawStar(c,239,351,209,ink);drawStar(c,239,351,191,red);drawStar(c,239,351,140,white)
   drawStar(c,239,351,106,red)
   for(let j=0;j<9;j++)for(const s of [-1,1]){
    c.save();c.translate(240+s*(163*Math.sin(.35+j*.21)),513-16*j-1.6*j*j);c.rotate(.32*s+j*.18*s)
    polygon(c,ink,0,0,-12,-30,1,-50,13,-30);c.restore()
   }
  }
  polygon(c,red,0,0,480,0,480,124,0,160)
  c.save();c.rotate(-.07);print(c,a,231,90,104,428,white);c.restore()
  polygon(c,ink,0,553,480,510,480,720,0,720)
  print(c,b,240,590,63,420,white);print(c,d,240,659,57,425,sun)
  for(let j=0;j<6000;j++){c.fillStyle=j%3?'#fffbd028':'#321d1722';c.fillRect(480*r(),720*r(),r()*3,r()*4)}
  c.restore()
 })
}

