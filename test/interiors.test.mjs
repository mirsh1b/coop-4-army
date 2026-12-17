import test from 'node:test'
import assert from 'node:assert/strict'
import {buildings,blocked,dist,local,places,roomAt,roomLocal,spawn,WALK_RADIUS} from '../src/map.ts'
import {INTERIOR_LAYOUT,WORLD_BOUNDS} from '../src/interior-layout.ts'
import {walkingRoute} from '../src/walk-route.ts'
import {approachHint,canWalkStraight,doorWaypoint,entranceDirectory,entryPoints,recoverWalkPoint,roomName,walkAvatar} from '../src/interiors.ts'

test('the registry covers twelve working doors, nine public and three proper rank gates',()=>{
 const doors=entranceDirectory(1)
 assert.equal(doors.length,12)
 assert.equal(doors.filter(door=>door.open).length,9)
 assert.deepEqual(doors.filter(door=>!door.open).map(d=>[d.id,d.rank]).sort(),[['club',6],['estate',7],['hq',8]])
 assert.equal(new Set(doors.map(d=>d.identifier)).size,12)
 assert.equal(entranceDirectory(8).filter(door=>door.open).length,12)
 for(const id of ['yard','water','forest','statue','truck'])assert(!doors.some(d=>d.id===id))
})

test('all twelve real world-space routes carry both players through the doors and back',()=>{
 for(const b of buildings){
  const rank=b[7],key=b[0],arrive=entryPoints(b).outer,walk={...spawn}
  const travel=walkingRoute(spawn,arrive,rank)
  assert(travel.length,key)
  for(const wp of travel)walkAvatar(walk,wp.x-walk.x,wp.z-walk.z,rank)
  assert(dist(walk,arrive)<.06,key+' exterior approach')
  for(const lane of [-.54,.54]){
   const {outer,inner}=entryPoints(b,lane)
   assert(canWalkStraight(outer,inner,rank),key+' player lane '+lane)
   const p={...outer}
   walkAvatar(p,inner.x-p.x,inner.z-p.z,rank)
   assert(dist(p,inner)<.02,key+' entry')
   assert.equal(roomAt(p),b)
   assert.equal(roomName(p),b[1])
   assert.equal(approachHint(p,rank)?.side,'exit')
   walkAvatar(p,outer.x-p.x,outer.z-p.z,rank)
   assert(dist(p,outer)<.02,key+' exit')
   assert.equal(roomAt(p),undefined)
  }
  if(rank>1){
   const {outer,inner}=entryPoints(b)
   const denied={...outer}
   walkAvatar(denied,inner.x-denied.x,inner.z-denied.z,rank-1)
   assert.equal(roomAt(denied),undefined,key+' rank gate')
   assert.deepEqual(walkingRoute(spawn,inner,rank-1),[],key+' no navigation through a locked room')
   assert(approachHint(denied,rank-1)?.locked,key+' rank hint')
   assert.deepEqual(recoverWalkPoint(inner,rank-1),outer,key+' old inaccessible location recovery')
  }
 }
})

test('interior anchor and doorway conversions keep old space, and valid saves need no relocation',()=>{
 for(const b of buildings){
  const [id,,x,z]=INTERIOR_LAYOUT[b[0]].anchor,point=places[id]
  assert.deepEqual({x:point.x,z:point.z},local(b,x,z))
  assert.equal(roomAt(point),b)
  assert(!blocked(point,b[7]),id)
  const back=roomLocal(b,point)
  assert(Math.abs(back.x-x)<1e-10&&Math.abs(back.z-z)<1e-10,id)
  assert.equal(recoverWalkPoint(point,b[7]),point,id)
  for(const lane of INTERIOR_LAYOUT[b[0]].pair?[INTERIOR_LAYOUT[b[0]].pair.a,INTERIOR_LAYOUT[b[0]].pair.b]:[]){
   assert(!blocked(local(b,...lane),b[7]),id+' pair position')
  }
 }
 for(const id of ['bunk','pot','supply','sink','bowl2','rest','doc','desk','chair','start']){
  const p=places[id],rank=roomAt(p)?.[7]??1
  assert.equal(recoverWalkPoint(p,rank),p,id)
 }
 const beds=buildings.find(b=>b[0]==='beds'),stuck=local(beds,-6.4,3.35)
 assert(blocked(stuck,1))
 assert(!blocked(recoverWalkPoint(stuck,1),1))
 assert.equal(roomAt(recoverWalkPoint(stuck,1)),beds)
 assert.deepEqual(recoverWalkPoint({x:NaN,z:0},1),spawn)
})

test('guidance directs a player to a doorway rather than through an interior wall',()=>{
 const food=buildings.find(b=>b[0]==='food'),goal=places['inside-food-servings']
 const behind=local(food,0,-food[5]/2-1.6)
 const door=entryPoints(food)
 assert(!canWalkStraight(behind,goal,1))
 assert.deepEqual(doorWaypoint(behind,goal,1),door.outer)
 assert.equal(doorWaypoint(door.outer,goal,1),goal)
})

test('solid perimeter aligns with the bounds even from a sprint at the courtyard',()=>{
 const p={...spawn}
 walkAvatar(p,0,20,1)
 assert(p.z<WORLD_BOUNDS.south-WALK_RADIUS)
 assert(!blocked(p,1))
 const q={x:44.75,z:10}
 walkAvatar(q,7.4,0,1)
 assert(q.x<=WORLD_BOUNDS.right-WALK_RADIUS)
 assert(!blocked(q,1))
})

test('eight optional pairs need a different player at the opposite pad in the same accessible room',async()=>{
 const {interiorActivity}=await import('../src/interior-activity.ts')
 const rooms=buildings.filter(b=>INTERIOR_LAYOUT[b[0]].pair)
 assert.equal(rooms.length,8)
 assert.equal(entranceDirectory(1).filter(d=>d.pair).length,7)
 for(const room of rooms){
  const spec=INTERIOR_LAYOUT[room[0]].pair,rank=room[7]
  const a={...local(room,...spec.a),slot:0},b={...local(room,...spec.b),slot:1}
  assert.equal(interiorActivity(a,[{avatar:b}],rank,false),undefined)
  assert.equal(interiorActivity(a,[{avatar:b}],rank,true).ready,true)
  assert.equal(interiorActivity(b,[{avatar:a}],rank,true).ready,true)
  assert.equal(interiorActivity(a,[],rank,true).ready,false)
  assert.equal(interiorActivity(a,[{avatar:{...a,slot:1}}],rank,true).ready,false)
  assert.equal(interiorActivity(a,[{avatar:{...b,slot:0}}],rank,true).ready,false)
  if(rank>1)assert.equal(interiorActivity(a,[{avatar:b}],rank-1,true),undefined)
 }
})

test('interior furniture keeps each old doorway and the walk from every interior to the courtyard',async()=>{
 const {roomFitOut}=await import('../src/furniture-layout.ts')
 for(const b of buildings){
  const rank=b[7],key=b[0],origin=places[INTERIOR_LAYOUT[key].anchor[0]]
  const {outer,inner}=entryPoints(b)
  assert(canWalkStraight(inner,outer,rank),key+' door still works after furniture changes')
  const way=walkingRoute(origin,places.yard,rank)
  assert(way.length,key+' cannot walk back to the yard')
  const back={...origin}
  for(const wp of way)walkAvatar(back,wp.x-back.x,wp.z-back.z,rank)
  assert(dist(places.yard,back)<.03,key+' reaches the yard using actual movement')
  for(const piece of roomFitOut(b)){
   const oldPosition=local(b,piece.x,piece.z)
   const recovered=recoverWalkPoint(oldPosition,rank)
   assert(!blocked(recovered,rank),key+' obstructed legacy position recovered')
   assert.equal(roomAt(recovered),b,key+' recovered on the same side of the door')
   assert(walkingRoute(recovered,outer,rank).length,key+' recovered position can leave the room')
  }
 }
})

test('guest arrival stays on the host side of every doorway with room for another teammate',async()=>{
 const {pairArrival}=await import('../src/interiors.ts')
 for(const b of buildings){
  const rank=b[7],key=b[0],{outer,inner,threshold}=entryPoints(b)
  for(const host of [outer,inner,threshold,places[INTERIOR_LAYOUT[key].anchor[0]]]){
   const guest=pairArrival(host,rank)
   assert.equal(roomAt(host,.045),roomAt(guest,.045),key+' same side')
   assert(canWalkStraight(host,guest,rank),key+' no placement through the wall')
   assert(dist(host,guest)>=.87&&dist(host,guest)<=3.1,key+' usable partner offset')
   const next=pairArrival(host,rank,[guest])
   assert(dist(next,guest)>=.8,key+' avoid occupying the first guest spot')
  }
  if(rank>1){
   const fallback=pairArrival(inner,rank-1)
   assert.equal(roomAt(fallback),undefined,key+' safely recovers a closed legacy room')
   assert(!blocked(fallback,rank-1),key+' fallback is walkable')
  }
 }
})

test('all seven marked yard paths are walkable at rank one and remain outdoors',async()=>{
 const {yardPosts,yardTrails}=await import('../src/courtyard-layout.ts')
 assert.equal(yardTrails.length,7)
 for(const trail of yardTrails){
  for(let i=1;i<trail.points.length;i++){
   const [a,b]=trail.points.slice(i-1,i+1)
   assert(canWalkStraight(a,b,1),trail.id+' path '+i)
   for(let j=0;j<=20;j++){
    const q={x:a.x+(b.x-a.x)*j/20,z:a.z+(b.z-a.z)*j/20}
    assert.equal(roomAt(q),undefined,trail.id+' path is outdoors')
   }
  }
 }
 for(const sign of yardPosts){
  assert(blocked(sign,1),sign.id+' sign stand is solid')
  assert.equal(roomAt(sign),undefined,sign.id+' sign is not a building')
 }
})

test('chart door pins guide one player locally while preserving the original access gates',async()=>{
 const {createDoorPin}=await import('../src/door-pin.ts')
 const a=createDoorPin(),b=createDoorPin()
 assert.equal(a.select('water',1),false)
 assert.equal(a.select('club',1),false)
 assert.equal(a.current(1),undefined)
 assert.equal(a.select('med',1),true)
 assert.equal(b.current(1),undefined)
 const initial=a.guide(spawn,1)
 assert.equal(initial.id,'med')
 assert(initial.step&&canWalkStraight(spawn,initial.step,1))
 assert(!initial.arrived)
 assert(a.guide(initial.point,1).arrived)
 assert.equal(a.select('club',6),true)
 assert(a.current(6))
 assert.equal(a.guide(spawn,1),undefined)
 a.clear()
 assert.equal(a.current(10),undefined)
})
