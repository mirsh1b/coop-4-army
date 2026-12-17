import test from 'node:test'
import assert from 'node:assert/strict'
import {apply,cur,initial,tick} from '../src/sim.ts'
import {courses,minutes,quota} from '../src/service.ts'
import {journal} from '../src/panels.ts'
import {watch} from '../src/drills.ts'
import {currentGoal,goalCard,syncGoalCard} from '../src/goal.ts'
import {spawn} from '../src/map.ts'

const certify={type:'certify',rank:1}
const submitTag=s=>watch(s).match(/<button[^>]*id="submitDuty"[^>]*>/)?.[0]
function completeEarlyTasks(s){
 for(let i=0;i<12&&cur(s).kind!=='duty';i++)
  assert(apply(s,{type:'advance',seq:s.serial}))
 assert.equal(cur(s).kind,'duty')
}
function earnQuota(s,id){
 for(let i=0;i<quota(s.rank,id);i++){
  const slot=i%2
  if(id===1){
   assert(apply(s,{type:'patrol',rank:s.rank},slot))
   while(s.service.patrol.length)
    assert(apply(s,{type:'visit',rank:s.rank,key:s.service.patrol[0]},slot))
  }else{
   assert(apply(s,{type:'drill',id,rank:s.rank,token:s.service.tokens[slot]},slot))
  }
 }
}

test('J and V render the same card and update a guest view from shared state',()=>{
 const host=initial(),s=structuredClone(host)
 const initialGoal=currentGoal(s)
 assert.equal(initialGoal.title,cur(s).title)
 assert.equal(initialGoal.hint,cur(s).detail)
 assert.equal(initialGoal.count,0)
 assert(journal(s).includes(goalCard(s)))
 assert(watch(s).includes(goalCard(s)))
 assert(apply(host,{type:'advance',seq:host.serial},1))
 assert.notEqual(currentGoal(host).title,initialGoal.title)
 earnQuota(host,0)
 const afterFirstCredit=structuredClone(host)
 const body={dataset:{serviceGoal:initialGoal.key},innerHTML:''}
 const activePanel={querySelector:selector=>selector==='[data-service-goal]'?body:null}
 syncGoalCard(activePanel,afterFirstCredit)
 assert.match(body.innerHTML,/Нормативы: 1\/3/)
 assert(journal(afterFirstCredit).includes(goalCard(afterFirstCredit)))
 assert(watch(afterFirstCredit).includes(goalCard(afterFirstCredit)))
 earnQuota(host,2)
 syncGoalCard(activePanel,structuredClone(host))
 assert.match(body.innerHTML,/Нормативы: 2\/3/)
 assert.equal(currentGoal(afterFirstCredit).count,1)
})

test('handover requires earlier tasks, all quotas and active service time',()=>{
 const s=initial()
 for(const id of courses[0].slice(0,2))earnQuota(s,id)
 completeEarlyTasks(s)
 assert.equal(currentGoal(s).count,2)
 assert.match(currentGoal(s).hint,/оставшиеся нормативы/)
 assert.match(submitTag(s),/hidden disabled/)
 assert(!apply(s,certify,1))

 earnQuota(s,courses[0][2])
 assert.match(currentGoal(s).hint,/активную службу/)
 assert.match(submitTag(s),/hidden disabled/)
 assert(!apply(s,certify,1))

 s.service.time=minutes[0]*60-.125
 tick(s,.125,spawn)
 assert.match(currentGoal(s).hint,/Готово к сдаче/)
 assert.doesNotMatch(submitTag(s),/hidden|disabled/)
 assert(apply(s,certify,1))
 assert.equal(currentGoal(s).status,'Смена сдана.')
 assert.match(submitTag(s),/hidden disabled/)
 assert(!apply(s,certify,0))
})

test('three quotas and the timer cannot bypass the current journal task',()=>{
 const s=initial()
 for(const id of courses[0])earnQuota(s,id)
 s.service.time=minutes[0]*60
 assert.equal(currentGoal(s).count,3)
 assert.match(currentGoal(s).status,/после текущих заданий/)
 assert.match(submitTag(s),/hidden disabled/)
 assert(!apply(s,certify))
})
