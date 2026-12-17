import {blocked,dist,line,pt,WALK_RADIUS,type Point} from './map.ts'

/** Swept wall sliding; used by keyboard play, route validation and door tests. */
export function walkAvatar(p:Point,dx:number,dz:number,rank:number){
 if(!Number.isFinite(dx)||!Number.isFinite(dz))return
 const steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.15)
 for(let i=0;i<steps;i++){
  const x=p.x+dx/steps,z=p.z+dz/steps
  if(!blocked(pt(x,p.z),rank))p.x=x
  if(!blocked(pt(p.x,z),rank))p.z=z
 }
}

export function canWalkStraight(a:Point,b:Point,rank:number){
 // Match the strict AABB contact rule in blocked(): touching an edge is not crossing it.
 if(blocked(a,rank)||blocked(b,rank)||!line(a,b,rank,WALK_RADIUS-1e-7))return false
 // The movement loop checks X then Z. A line grazing a corner is not enough.
 const reached={...a}
 walkAvatar(reached,b.x-a.x,b.z-a.z,rank)
 return dist(reached,b)<.012
}
