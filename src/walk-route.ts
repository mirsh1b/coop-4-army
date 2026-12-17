import {blocked,buildings,dist,pt,roomAt,WALK_RADIUS,type Point} from './map.ts'
import {WORLD_BOUNDS} from './interior-layout.ts'
import {canWalkStraight} from './world-move.ts'

const {left,right,north,south}=WORLD_BOUNDS
type WalkGrid={step:number,width:number,height:number,cells:Uint8Array}
const grids=new Map<string,WalkGrid>()
const at=(g:WalkGrid,i:number)=>pt(left+(i%g.width)*g.step,north+Math.floor(i/g.width)*g.step)
const keyFor=(rank:number)=>buildings.reduce((best,b)=>b[7]<=rank?Math.max(best,b[7]):best,1)
function gridFor(rank:number,step:number){
 const access=keyFor(rank),key=access+':'+step
 const cached=grids.get(key)
 if(cached)return cached
 const width=Math.round((right-left)/step)+1,height=Math.round((south-north)/step)+1
 const grid:WalkGrid={step,width,height,cells:new Uint8Array(width*height)}
 for(let i=0;i<grid.cells.length;i++)grid.cells[i]=+!blocked(at(grid,i),access,WALK_RADIUS+.045)
 grids.set(key,grid)
 return grid
}
function nearestCell(p:Point,g:WalkGrid,rank:number,asStart:boolean){
 const bx=Math.round((p.x-left)/g.step),bz=Math.round((p.z-north)/g.step)
 for(let r=0;r<=Math.ceil(2.5/g.step);r++){
  let best=-1,bestDist=Infinity
  for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){
   if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue
   const x=bx+dx,z=bz+dz
   if(x<0||x>=g.width||z<0||z>=g.height)continue
   const i=z*g.width+x
   if(!g.cells[i])continue
   const q=at(g,i),d=dist(q,p)
   if(d<bestDist&&(asStart?canWalkStraight(p,q,rank):canWalkStraight(q,p,rank))){
    best=i;bestDist=d
   }
  }
  if(best>=0)return best
 }
 return -1
}

function routeOnGrid(from:Point,to:Point,rank:number,step:number):Point[]{
 const g=gridFor(rank,step),{width,height,cells}=g
 const first=nearestCell(from,g,rank,true),last=nearestCell(to,g,rank,false)
 if(first<0||last<0)return []
 const parent=new Int32Array(cells.length).fill(-1),queue=new Int32Array(cells.length)
 parent[first]=first;queue[0]=first
 let len=1
 for(let k=0;k<len&&parent[last]<0;k++){
  const i=queue[k],x=i%width,z=Math.floor(i/width)
  const next=[x>0?i-1:-1,x<width-1?i+1:-1,z>0?i-width:-1,z<height-1?i+width:-1]
  for(const n of next)if(n>=0&&cells[n]&&parent[n]<0){parent[n]=i;queue[len++]=n}
 }
 if(parent[last]<0)return []
 const ordered:Point[]=[]
 for(let i=last;;i=parent[i]){ordered.push(at(g,i));if(i===first)break}
 ordered.reverse()
 ordered.push({x:to.x,z:to.z})
 const compact:Point[]=[]
 let lastPoint=from
 for(let start=0;start<ordered.length;){
  let j=ordered.length-1
  while(j>=start&&!canWalkStraight(lastPoint,ordered[j],rank))j--
  if(j<start)return []
  lastPoint=ordered[j];compact.push(lastPoint);start=j+1
 }
 return compact
}

/** Separate from the NPC scheduler: this is the player's collision radius and current access. */
export function walkingRoute(from:Point,to:Point,rank:number):Point[]{
 if(blocked(from,rank)||blocked(to,rank)||rank<(roomAt(to,.02)?.[7]??1))return []
 if(canWalkStraight(from,to,rank))return [{x:to.x,z:to.z}]
 const fast=routeOnGrid(from,to,rank,.5)
 // Reachable gaps behind office furniture can be thinner than one fast cell.
 return fast.length?fast:routeOnGrid(from,to,rank,.25)
}

export function createWalkPreview(fromSlack=.62,toSlack=.75){
 let lastFrom:Point|undefined,lastTo:Point|undefined,lastRank=-1,preview:Point[]=[]
 return (from:Point,to:Point,rank:number)=>{
  if(rank!==lastRank||!lastFrom||!lastTo||dist(lastFrom,from)>=fromSlack||dist(lastTo,to)>=toSlack){
   lastFrom={x:from.x,z:from.z};lastTo={x:to.x,z:to.z};lastRank=rank
   preview=walkingRoute(from,to,rank)
  }
  return preview
 }
}
