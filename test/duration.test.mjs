import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,tick,apply,cur,autoCrew,candidates,currentJob} from '../src/sim.ts'
import {courses,quota,minutes,remaining} from '../src/service.ts'
import {spawn} from '../src/map.ts'

test('fastest fresh game takes at least one active hour, even with simultaneous credits',()=>{
 const s=initial()
 let elapsed=0
 const run=dt=>{tick(s,dt,spawn);elapsed+=dt}
 for(let k=0;k<80&&s.rank<10;k++){
  const t=cur(s),seq=s.serial
  if(t.kind==='duty'){
   for(const i of courses[s.rank-1])s.service.wins[i]=quota(s.rank,i)
   const a={type:'certify',rank:s.rank}
   while(remaining(s)>.5)run(.5)
   assert(!apply(s,a))
   run(remaining(s));assert(apply(s,a));continue
  }
  assert(apply(s,t.kind==='replace'?{type:'replace',seq,id:candidates(s)[0]}:
   t.kind==='order'?{type:'order',seq,crew:autoCrew(s,t.count)}:{type:'advance',seq}))
  for(let j=0;currentJob(s)&&j<300;j++)run(.25)
 }
 assert.equal(s.rank,10)
 assert.equal(minutes.reduce((x,y)=>x+y),60)
 assert(elapsed>=3600)
 console.log('Lower bound with instant answers and unlimited credits:',elapsed,'seconds')
})
test('unattended time grants no service',()=>{
 const s=initial()
 tick(s,.1,spawn,-1,false)
 assert.equal(s.service.time,0)
})
