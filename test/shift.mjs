import assert from 'node:assert/strict'
import {apply,tick,currentJob,free} from '../src/sim.ts'
import {courses,quota,remaining,minutes,qualified} from '../src/service.ts'
import {spawn} from '../src/map.ts'

export function serveShift(s){
 const rank=s.rank,w=s.service,certificate={type:'certify',rank}
 assert(!apply(s,{type:'advance',seq:s.serial}))
 assert(!apply(s,certificate))
 for(const id of courses[rank-1]){
  const count=quota(rank,id)
  for(let n=0;n<count;n++){
   if(id===1){
    assert(apply(s,{type:'patrol',rank}))
    while(w.patrol.length)assert(apply(s,{type:'visit',rank,key:w.patrol[0]}))
   }else if(id===11){
    assert(apply(s,{type:'order',crew:[free(s)[0]],seq:s.serial,decree:n}))
    for(let i=0;s.jobs.length&&i<200;i++)tick(s,.25,spawn)
    assert(!currentJob(s));assert.equal(s.jobs.length,0)
   }else{
    const slot=n%2
    const a={type:'drill',rank,id,token:w.tokens[slot]}
    assert(apply(s,a,slot));assert(!apply(s,a,slot))
   }
  }
 }
 if(remaining(s)>0)assert(!apply(s,certificate))
 while(remaining(s)>0)tick(s,Math.min(.5,remaining(s)),spawn)
 assert(qualified(s))
 assert(w.time>=minutes[rank-1]*60)
 assert(apply(s,certificate))
 assert(!apply(s,certificate))
}
