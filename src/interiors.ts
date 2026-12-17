import {ENTRANCE,INTERIOR_LAYOUT} from './interior-layout.ts'
import {canWalkStraight} from './world-move.ts'
export {walkAvatar,canWalkStraight} from './world-move.ts'
import {blocked,buildings,dist,front,line,local,places,pt,roomAt,roomLocal,spawn,type Block,type Point} from './map.ts'

export function entryPoints(b:Block,lane=0){
 return {
  outer:local(b,lane,b[5]/2+ENTRANCE.outside),
  threshold:local(b,lane,b[5]/2),
  inner:local(b,lane,b[5]/2-ENTRANCE.inside)
 }
}

export function approachHint(p:Point,rank:number){
 for(const b of buildings){
  const pos=roomLocal(b,p),depth=pos.z-b[5]/2
  if(Math.abs(pos.x)>ENTRANCE.width/2+.24||depth>2.65||depth< -1.9)continue
  const side=depth<-.28?'exit':'enter'
  return {building:b,side,locked:rank<b[7],text:side==='exit'?'Выход во двор':rank<b[7]?`Вход • допуск с ${b[7]} звания`:'Вход открыт • пройди через дверь'}
 }
}

export function roomName(p:Point){
 const b=roomAt(p,.14)
 return b?b[1]:'ДВОР ЧАСТИ'
}

export function doorWaypoint(p:Point,q:Point,rank:number){
 const from=roomAt(p,.04),to=roomAt(q,.04)
 if(from===to||line(p,q,rank,.26))return q
 if(from){
  const door=entryPoints(from)
  return line(p,door.outer,rank,.26)?door.outer:door.inner
 }
 if(to){
  const door=entryPoints(to)
  return rank>=to[7]&&line(p,door.inner,rank,.26)?door.inner:door.outer
 }
 return q
}

/** Preserve every valid position. Only repair obsolete/invalid saved coordinates. */
export function recoverWalkPoint(p:Point,rank:number):Point{
 const interior=roomAt(p,.02)
 if(interior&&rank<interior[7])return entryPoints(interior).outer
 if(!blocked(p,rank))return p
 if(Number.isFinite(p.x)&&Number.isFinite(p.z)){
  for(let n=1;n<=12;n++){
   const radius=n*.25
   for(let i=0;i<16;i++){
    const a=i*Math.PI/8,point=pt(p.x+radius*Math.cos(a),p.z+radius*Math.sin(a))
    if(roomAt(point,.02)===interior&&!blocked(point,rank))return point
   }
  }
 }
 if(interior){
  const out=front(interior)
  if(!blocked(out,rank))return out
 }
 return spawn
}

/**
 * Seat a joining player beside the host, never on the other side of a wall.
 * A corner or cramped doorway can force both avatars to the same legal point;
 * the old safe position is better than moving a guest through an obstacle.
 */
export function pairArrival(host:Point,rank:number,occupied:readonly Point[]=[]):Point{
 const center=recoverWalkPoint(host,rank),zone=roomAt(center,.045)
 // Try shoulders first. Sample all directions to handle any doorway rotation.
 for(const radius of [1.32,1.76,2.2,2.64,3.08,.88]){
  for(const angle of [0,Math.PI,Math.PI/2,-Math.PI/2,Math.PI/4,3*Math.PI/4,-Math.PI/4,-3*Math.PI/4,
   Math.PI/8,3*Math.PI/8,5*Math.PI/8,7*Math.PI/8,-Math.PI/8,-3*Math.PI/8,-5*Math.PI/8,-7*Math.PI/8]){
   const point=pt(center.x+Math.cos(angle)*radius,center.z+Math.sin(angle)*radius)
   if(roomAt(point,.045)!==zone||occupied.some(p=>dist(p,point)<.8)||!canWalkStraight(center,point,rank))continue
   return point
  }
 }
 return center
}

export function showroom(b:Block){
 const profile=INTERIOR_LAYOUT[b[0]]
 return {profile,door:entryPoints(b),anchor:places[profile.anchor[0]]}
}

/** Enumerates exactly the doors, never the outdoor landmarks/decorative silhouettes. */
export function entranceDirectory(rank:number){
 return buildings.map(b=>({id:b[0],name:b[1],rank:b[7],open:rank>=b[7],point:entryPoints(b).outer,identifier:INTERIOR_LAYOUT[b[0]].identifier,pair:rank>=b[7]&&(!!INTERIOR_LAYOUT[b[0]].pair||b[0]==='gate')}))
}
