import test from 'node:test'
import assert from 'node:assert/strict'
import {blocked,buildings,dist,local,roomLocal} from '../src/map.ts'
import {entryPoints} from '../src/interiors.ts'
import {canWalkStraight} from '../src/world-move.ts'

test('all sampled free floor tiles in all twelve rooms connect to their exit',()=>{
 const spacing=.2,offset=.03
 let samples=0
 for(const b of buildings){
  const [id,,,,width,depth,,rank]=b,door=entryPoints(b).inner
  const room=[]
  for(let z=-depth/2+offset;z<depth/2;z+=spacing){
   room.push([])
   for(let x=-width/2+offset;x<width/2;x+=spacing){
    const q=local(b,x,z)
    room.at(-1).push(blocked(q,rank)?null:{q,seen:false})
   }
  }
  for(const [r,row] of room.entries())for(const [c,first] of row.entries()){
   if(!first||first.seen)continue
   first.seen=true
   let connected=false
   const queue=[[r,c]]
   for(let i=0;i<queue.length;i++){
    const [z,x]=queue[i],current=room[z][x]
    if(!connected&&dist(current.q,door)<2.1&&canWalkStraight(current.q,door,rank))connected=true
    for(const [nz,nx] of [[z-1,x],[z+1,x],[z,x-1],[z,x+1]]){
     const n=room[nz]?.[nx]
     if(n&&!n.seen&&canWalkStraight(current.q,n.q,rank)){n.seen=true;queue.push([nz,nx])}
    }
   }
   samples+=queue.length
   assert(connected,id+' isolated floor pocket at '+JSON.stringify(roomLocal(b,first.q))+' ('+queue.length+' samples)')
  }
 }
 assert(samples>20000,'enough precision to catch isolated floor pockets behind furniture')
})

test('a saved point touching a wall still admits a collision-checked tangent route',()=>{
 const garage=buildings.find(b=>b[0]==='garage')
 const a=local(garage,0,-garage[5]/2-.49)
 const b=local(garage,.5,-garage[5]/2-.49)
 assert(!blocked(a,1)&&!blocked(b,1))
 assert(canWalkStraight(a,b,1))
})

test('both canteen aisles fit a standing player between the furniture and wall',()=>{
 const food=buildings.find(b=>b[0]==='food')
 for(const x of [-5.86,5.86]){
  const a=local(food,x,-3.45),b=local(food,x,3.55)
  assert(canWalkStraight(a,b,1))
  assert(canWalkStraight(b,a,1))
 }
})

test('the route planner sees the narrow back aisle after moving an obsolete saved point',async()=>{
 const {recoverWalkPoint,walkAvatar}=await import('../src/interiors.ts')
 const {walkingRoute}=await import('../src/walk-route.ts')
 for(const [id,x,z] of [['hq',-.56,-5.4],['hq',-.19,-5.4],['club',-.37,-4.4],['med',-.35,-4.4],['estate',-.22,-3.4]]){
  const room=buildings.find(b=>b[0]===id),rank=room[7],old=local(room,x,z)
  assert(blocked(old,rank),'old point now touches the chair')
  const recovered={...recoverWalkPoint(old,rank)},exit=entryPoints(room).outer
  const path=walkingRoute(recovered,exit,rank)
  assert(path.length,id+' still has a route to the exit')
  for(const next of path)walkAvatar(recovered,next.x-recovered.x,next.z-recovered.z,rank)
  assert(dist(recovered,exit)<.03,id+' actual walk exit')
 }
})
