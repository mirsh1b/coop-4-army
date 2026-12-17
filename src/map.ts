import {ENTRANCE,INTERIOR_LAYOUT,WORLD_BOUNDS} from './interior-layout.ts'
import {furnitureFootprints} from './furniture-layout.ts'
import {WAYPOST_WIDTH,yardPosts} from './courtyard-layout.ts'
export type Point = { x: number, z: number }
export type Rect = { x: number, z: number, w: number, d: number, gate?: number }
export const pt = (x:number,z:number):Point => ({x,z})
export const dist = (a:Point,b:Point) => Math.hypot(a.x-b.x,a.z-b.z)
export const TAU = Math.PI*2
export const clamp = (x:number,a:number,b:number) => Math.max(a,Math.min(x,b))
export const clock = (m:number) => [Math.floor(m/60)%24,Math.floor(m)%60].map(n=>String(n).padStart(2,'0')).join(':')
export const buildings = [
 // The front door is on the positive local Z axis. Rotation in quarter turns.
 ['hq','ШТАБ',0,-30,26,12,0,8],
 ['beds','КАЗАРМА',-25,-13,16,10,1,1],
 ['food','СТОЛОВАЯ',-25,4,13,10,1,1],
 ['store','СКЛАД',-25,19,12,10,1,1],
 ['club','ДОМ ОФИЦЕРОВ',25,-14,16,10,-1,6],
 ['wc','УБОРНАЯ',24,2,11,8,-1,1],
 ['med','САНЧАСТЬ',25,17,13,10,-1,1],
 ['gate','КПП',-10,32,8,7,2,1],
 ['garage','АВТОПАРК',-36,-32,17,9,0,1],
 ['bath','БАНЯ',42,17,10,9,-1,1],
 ['heat','КОТЕЛЬНАЯ',42,-16,11,9,-1,1],
 ['estate','КОМЕНДАТУРА',14,32,12,8,2,7]
] as const
export type Block = typeof buildings[number]
export function local(b:Block,x:number,z:number):Point {
 const a=b[6]*Math.PI/2
 return pt(b[2]+Math.cos(a)*x+Math.sin(a)*z,b[3]+Math.cos(a)*z-Math.sin(a)*x)
}
export const front=(b:Block,offset=1.6)=>local(b,0,b[5]/2+offset)
export function roomLocal(b:Block,p:Point):Point{
 const a=b[6]*Math.PI/2,dx=p.x-b[2],dz=p.z-b[3]
 return pt(Math.cos(a)*dx-Math.sin(a)*dz,Math.sin(a)*dx+Math.cos(a)*dz)
}
export function roomAt(p:Point,inset=0){
 return buildings.find(b=>{
  const a=roomLocal(b,p)
  return Math.abs(a.x)<b[4]/2-inset&&Math.abs(a.z)<b[5]/2-inset
 })
}
export const [hq,beds,food,store,club,wc,med,gate,garage,bath,heat,estate]=buildings
export const places:Record<string,Point & {name:string}>= {}
function site(id:string,name:string,p:Point){places[id]={...p,name}}
for(const b of buildings)site(b[0],b[1],front(b))
site('start','У КПП',pt(0,27))
site('supply','Окно выдачи',local(store,0,-1.4))
site('sink','Умывальник',local(wc,-3,1.7))
for(let i=0;i<3;i++)site('bowl'+i,'Кабинка №'+(i+1),local(wc,-3.3+3.3*i,-1.5))
site('pot','Разделочный стол',local(food,0,-1.6))
site('bunk','Койка',local(beds,-2,1))
site('flag','Знамя части',pt(5.3,-8.9))
site('yard','Плац',pt(0,0))
site('grass','Газон',pt(-10,14))
site('tree','Берёза',pt(-13,-12))
site('bench','Курилка',pt(11,17))
site('sport','Спортгородок',pt(-40,10))
site('drill','Полигон',pt(40,-31))
site('forest','Сосновая роща',pt(-39,28))
site('desk','Личный стол',local(estate,0,-.8))
site('chair','Кресло командира',local(hq,0,-1.2))
site('rest','Буфет',local(club,0,-1))
site('doc','Приёмная',local(med,0,-1.1))
site('truck','Грузовик',pt(-13,21))
site('water','Водонапорная башня',pt(38,30))
site('bin','Мусорные баки',pt(14,6))
site('statue','Доска почёта',pt(-6,-18))
site('barrier','Шлагбаум',pt(0,34))
site('post','Трибуна',pt(0,-19))
for(const b of buildings){
 const [id,name,x,z]=INTERIOR_LAYOUT[b[0]].anchor
 site(id,name,local(b,x,z))
}
export const extras=['post','yard','flag','bench','sport','drill','forest','water','truck','statue']
export const spawn=pt(0,31)
export const lights=[[-8,24],[8,24],[-8,8],[8,8],[-8,-7],[8,-7],[-14,-21],[14,-21],[-34,-3],[34,-3]]
export const trees=[[-13,-13],[-12.5,-4],[12,-5],[13.2,15],[-13,11],[13.4,9],[18,33],[-18,31],[-34,21],[33,12],[32.5,-20],[-17,-32],[17,-32],[-35,3],[35,-26],[-16,4],[12,-16],[-15,26],[28,28]]
export const posters=[[-11,7,.54], [11,-2,-.55],[-10,-19,.2],[14,23,-.52],[-14,17,.67],[9,-19,-.32]]
export const obstacles:Rect[]=[]
export function obstacle(x:number,z:number,w:number,d:number,gate?:number){obstacles.push({x,z,w,d,gate})}
function collider(b:Block,x:number,z:number,w:number,d:number,gate?:number){
 const p=local(b,x,z)
 obstacle(p.x,p.z,b[6]%2?d:w,b[6]%2?w:d,gate)
}
for(const b of buildings){
 const [,,,,w,d,,r]=b
 collider(b,0,-d/2,w,.3)
 for(const s of [-1,1]){
  collider(b,s*w/2,0,.32,d)
  collider(b,s*(w+ENTRANCE.width)/4,d/2,(w-ENTRANCE.width)/2,ENTRANCE.wall)
 }
 if(r>1)collider(b,0,d/2,ENTRANCE.width,.24,r)
 for(const part of furnitureFootprints(b))collider(b,part.x,part.z,part.w,part.d)
}
for(const [x,z] of [...trees,...lights]) obstacle(x,z,.44,.44)
for(const p of yardPosts)obstacle(p.x,p.z,WAYPOST_WIDTH,WAYPOST_WIDTH)
for(const [x,z] of posters)obstacle(x,z,2.4,.75)
obstacle(6,-11,2.7,2.7)
obstacle(-13,24.5,2.8,5.8)
obstacle(-6,-20,4,.65)
obstacle(0,-21,5,1.4)
obstacle(11.5,18.3,3,.7)
obstacle(15.7,6,1.5,3)
obstacle(39,32,3,3)
obstacle(-40,7,6,.45)
obstacle(0,36,14,.2)

export const WALK_RADIUS=.34
export function blocked(p:Point,rank=10,r=WALK_RADIUS){
 if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return true
 if(p.x<WORLD_BOUNDS.left+r||p.x>WORLD_BOUNDS.right-r||p.z<WORLD_BOUNDS.north+r||p.z>WORLD_BOUNDS.south-r)return true
 for(const o of obstacles){
  if(o.gate!==undefined && rank>=o.gate) continue
  if(Math.abs(p.x-o.x)<o.w*.5+r && Math.abs(p.z-o.z)<o.d*.5+r)return true
 }
 return false
}
export function line(a:Point,b:Point,rank=10,r=.05){
 const dx=b.x-a.x,dz=b.z-a.z
 for (const o of obstacles) {
  if(o.gate!==undefined&&rank>=o.gate)continue
  const w=o.w/2+r,d=o.d/2+r
  if((a.x<o.x-w&&b.x<o.x-w)||(a.x>o.x+w&&b.x>o.x+w)||(a.z<o.z-d&&b.z<o.z-d)||(a.z>o.z+d&&b.z>o.z+d))continue
  const x1=(o.x-w-a.x)/(dx||1e-8),x2=(o.x+w-a.x)/(dx||1e-8)
  const z1=(o.z-d-a.z)/(dz||1e-8),z2=(o.z+d-a.z)/(dz||1e-8)
  if(Math.max(0,Math.min(x1,x2),Math.min(z1,z2))<=Math.min(1,Math.max(x1,x2),Math.max(z1,z2)))return false
 }
 return true
}
// Static walkable grid for soldiers. Smooth the resulting route with segment tests.
const W=195,H=160
const point=(i:number)=>pt((i%W-97)/2,(Math.floor(i/W)-81)/2)
const grid=Uint8Array.from({length:W*H},(_,i)=>+!blocked(point(i),10,.31))
const prev=new Int32Array(W*H),q=new Int32Array(W*H)
function cell(p:Point){
 const i=Math.round(p.x*2)+97+(Math.round(p.z*2)+81)*W
 for(let r=0;r<=10;r++)for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
  const n=i+y*W+x
  if(grid[n])return n
 }
 return i
}
export function route(a:Point,b:Point){
 if(line(a,b,10,.29))return [pt(b.x,b.z)]
 const first=cell(a),end=cell(b)
 prev.fill(-1);prev[first]=first;q[0]=first
 let len=1
 for(let k=0;k<len&&prev[end]===-1;k++){
  const i=q[k]
  for(const j of [i+1,i-1,i+W,i-W]){
   if(!grid[j]||prev[j]!==-1)continue
   prev[j]=i;q[len++]=j
  }
 }
 if(prev[end]===-1)return []
 const path:Point[]=[]
 for(let i=end;i!==first;i=prev[i])path.push(point(i))
 const result:Point[]=[]
 let last=a
 for(let i=path.length-1;i>=0;){
  let j=i
  while(j>0 && line(last,path[j-1],10,.28))j--
  last=path[j];result.push(last);i=j-1
 }
 if(!blocked(b,10,.26))result.push(pt(b.x,b.z))
 return result
}
