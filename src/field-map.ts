import {buildings,dist,extras,places,type Point} from './map.ts'
import {ENTRANCE,INTERIOR_LAYOUT,WORLD_BOUNDS} from './interior-layout.ts'
import {yardPosts,yardTrails} from './courtyard-layout.ts'

const paper='#e5d9ad',ink='#464333',allowed='#3f594e',locked='#754e40'
const {left,right,north,south}=WORLD_BOUNDS

function text(c:CanvasRenderingContext2D,value:string,x:number,z:number,size:number,color:string,max=22){
 c.font=`700 ${size}px Oswald, sans-serif`;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
 c.fillText(value,x,z,max)
}

function polyline(c:CanvasRenderingContext2D,points:readonly Point[]){
 if(!points.length)return
 c.beginPath();c.moveTo(points[0].x,points[0].z)
 for(const p of points.slice(1))c.lineTo(p.x,p.z)
 c.stroke()
}

export function paintField(c:CanvasRenderingContext2D,rank:number){
 c.save()
 c.fillStyle='#a1a58035';c.fillRect(left,north,right-left,south-north)
 // Courtyard paving and the two large grounds, as on the physical site.
 c.fillStyle='#dbcb9c';c.fillRect(-5.5,north,11,south-north)
 c.fillRect(-16,-9,32,14);c.fillRect(-14.5,-24,29,14)
 c.lineJoin='round';c.lineCap='round'
 for(const trail of yardTrails){
  c.strokeStyle='#7f785d8c';c.lineWidth=1.32;polyline(c,trail.points)
  c.strokeStyle=trail.tint;c.lineWidth=1.03;polyline(c,trail.points)
 }
 c.lineWidth=.11;c.strokeStyle='#6b664841'
 for(let i=-40;i<=40;i+=10){
  c.beginPath();c.moveTo(i,north);c.lineTo(i,south);c.stroke()
 }
 for(let z=-30;z<=30;z+=10){
  c.beginPath();c.moveTo(left,z);c.lineTo(right,z);c.stroke()
 }
 c.lineWidth=.58;c.strokeStyle='#5b5945';c.strokeRect(left,north,right-left,south-north)
 c.lineWidth=.13;c.strokeStyle='#6f664b';c.strokeRect(left-1.12,north-1.04,right-left+2.24,south-north+2.08)
 // North and scale are in the paper margin, away from the playable sites.
 c.fillStyle='#7d3429';c.beginPath();c.moveTo(51,-35.9);c.lineTo(49.65,-31.6);c.lineTo(51,-32.4);c.lineTo(52.35,-31.6);c.closePath();c.fill()
 text(c,'С',51,-38.5,2.1,'#763c2e')
 c.strokeStyle=ink;c.lineWidth=.18;c.beginPath();c.moveTo(left,40.5);c.lineTo(left+10,40.5)
 c.moveTo(left,39.93);c.lineTo(left,41.08);c.moveTo(left+10,39.93);c.lineTo(left+10,41.08);c.stroke()
 text(c,'10 м',left+13,40.5,1.35,ink,5.5)
 for(const b of buildings){
  const [id,name,x,z,w,d,a,access]=b,isOpen=rank>=access
  c.save();c.translate(x,z);c.rotate(-a*Math.PI/2)
  c.fillStyle=isOpen?allowed:locked;c.fillRect(-w/2,-d/2,w,d)
  // Access is also expressed by sparse hatching and an X at the doorway.
  if(!isOpen){
   c.save();c.beginPath();c.rect(-w/2,-d/2,w,d);c.clip()
   c.strokeStyle='#e6c19a50';c.lineWidth=.21
   for(let j=-w/2-d;j<w/2+d;j+=1.38){
    c.beginPath();c.moveTo(j,-d/2);c.lineTo(j+d,d/2);c.stroke()
   }
   c.restore()
  }
  c.strokeStyle='#443d32';c.lineWidth=.2;c.strokeRect(-w/2,-d/2,w,d)
  c.fillStyle=isOpen?INTERIOR_LAYOUT[id].accent:'#9b7460';c.fillRect(-w/2+.24,-d/2+.22,w-.48,.41)
  c.fillStyle=paper;c.fillRect(-ENTRANCE.width/2,d/2-.42,ENTRANCE.width,.85)
  c.strokeStyle=isOpen?'#204f43':'#673732';c.lineWidth=.23
  c.beginPath()
  if(isOpen){c.moveTo(-.52,d/2+.94);c.lineTo(0,d/2+.32);c.lineTo(.52,d/2+.94)}
  else{c.moveTo(-.48,d/2+.28);c.lineTo(.48,d/2+1.12);c.moveTo(.48,d/2+.28);c.lineTo(-.48,d/2+1.12)}
  c.stroke()
  c.restore()
  const labelWidth=(a%2?d:w)-.53
  text(c,name,x,z+(isOpen?.1:-.63),Math.min(1.95,(a%2?w:d)*.25),'#fff3d4',labelWidth)
  if(!isOpen)text(c,'ДОПУСК '+access,x,z+1.3,1.09,'#f1d8b8',labelWidth)
 }
 for(const p of yardPosts){
  c.fillStyle='#efe3bd';c.fillRect(p.x-.365,p.z-.365,.73,.73)
  c.strokeStyle='#533f35';c.lineWidth=.14;c.strokeRect(p.x-.365,p.z-.365,.73,.73)
 }
 for(const id of extras){
  const {name,x,z}=places[id]
  if(id!=='yard'){
   c.fillStyle='#5b5c42';c.beginPath();c.arc(x,z,.29,0,Math.PI*2);c.fill()
  }
  const dx=id==='statue'?-4.1:0,dz=id==='yard'?1.5:-.98
  text(c,name.toUpperCase(),x+dx,z+dz,id==='yard'?1.86:1.28,ink,id==='yard'?18:13)
 }
 c.restore()
}

export function paintWalk(c:CanvasRenderingContext2D,from:Point,steps:readonly Point[]){
 if(!steps.length||dist(from,steps.at(-1)!)<.9)return
 const points=[from,...steps]
 c.save();c.lineJoin='round';c.lineCap='round'
 c.strokeStyle='#f8efd5';c.lineWidth=.87;polyline(c,points)
 c.strokeStyle='#23635e';c.lineWidth=.4;c.setLineDash([.52,.38]);polyline(c,points)
 c.restore()
}

export function walkDistance(from:Point,steps:readonly Point[]){
 return steps.reduce((total,point,i)=>total+dist(i?steps[i-1]:from,point),0)
}
