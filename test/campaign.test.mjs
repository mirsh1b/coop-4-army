import {serveShift} from './shift.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {apply,candidates,cur,free,initial,tick,under,currentJob} from '../src/sim.ts'
import {places,route,spawn,dist,blocked} from '../src/map.ts'
import {chapters} from '../src/content.ts'

test('all stations are reachable from the gate',()=>{
 for(const [key,p] of Object.entries(places)){
  assert(!blocked(p),key)
  const path=route(spawn,p)
  assert(path.length&&dist(path.at(-1),p)<.1,key)
 }
})
test('one shared career, no duplicate awards, real marches, full succession',()=>{
 const s=initial()
 assert.equal(under(s).length,0)
 let n=0
 while(s.rank<10 && n++<75){
  if(cur(s).kind==='duty')serveShift(s)
  const task=cur(s),seq=s.serial
  const a=task.kind==='order'?{type:'order',crew:free(s).slice(0,task.count),seq}:
    task.kind==='replace'?{type:'replace',id:candidates(s)[0],seq}:{type:'advance',seq}
  assert(apply(s,a,0),'Failed to start '+task.title)
  assert(!apply(s,a,1),'Duplicate action: '+task.title)
  if(currentJob(s)){
   let ticks=0
   while(currentJob(s)&&ticks++<600)tick(s,.1,spawn)
   assert(!currentJob(s),'Stalled: '+task.title)
   const site=places[task.target]
   for(const i of a.crew)assert(dist(s.soldiers[i],site)<4,'Did not arrive '+i+' '+task.title)
  }
  assert.equal(s.serial,seq+1)
 }
 assert.equal(s.rank,10)
 assert.equal(s.serial,chapters.flatMap(c=>c.tasks).length)
 assert.equal(s.fired.length,5)
 assert(s.soldiers.every(n=>n.rank<10))
 assert(s.soldiers.filter(n=>n.loyal).length===5)
 assert(apply(s,{type:'order',decree:0,crew:[6],seq:s.serial}))
})
test('orders enforce chain of command and roster capacity',()=>{
 const s=initial()
 s.rank=2
 const order={type:'order',decree:2,seq:0}
 for (const crew of [[],[6],[3],[2,11],[2,2],[9],[-1]]) assert(!apply(s,{...order,crew}))
 assert(apply(s,{...order,crew:[2]}))
 assert(!apply(s,{...order,crew:[11]}))
 assert(apply(s,{type:'cancel',index:0}))
 assert(apply(s,{...order,crew:[11]}))
})
