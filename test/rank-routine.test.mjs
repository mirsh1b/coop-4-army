import test from 'node:test'
import assert from 'node:assert/strict'
import {apply,cur,initial,jobFor,shift,tick} from '../src/sim.ts'
import {blocked,dist,places,pt,spawn} from '../src/map.ts'
import {rankRoutine,routineAnchor,routinePhase} from '../src/rank-routine.ts'

test('day boundaries preserve the game clock; rank profiles vary across all ten ranks',()=>{
 assert.deepEqual([0,359,360,420,480,540,600,780,840,1020,1140,1200,1320,1439].map(shift),
  ['Отбой','Отбой','Подъём','Зарядка','Завтрак','Построение','Занятия','Обед','Наряд','Отдых','Ужин','Поверка','Отбой','Отбой'])
 const s=initial()
 s.minutes=670
 const activities=new Set()
 for(let rank=1;rank<=10;rank++){
  const n={...s.soldiers[10],rank}
  const a=rankRoutine(s,n,10),b=rankRoutine(structuredClone(s),structuredClone(n),10)
  assert.equal(a.phase,'morning')
  assert.equal(a.pose,'work')
  assert.deepEqual(a,b)
  assert.equal(blocked(a.point,rank,.28),false)
  activities.add(a.activity)
 }
 assert.equal(activities.size,10)
 assert.equal(routinePhase(1440),'night')
})

test('daily stops are deterministic, staggered, and reachable at each known rank',()=>{
 const s=initial()
 const stops=new Set()
 for(let day=1;day<=3;day++){
  s.day=day
  for(let minutes=0;minutes<1440;minutes+=12){
   s.minutes=minutes
   for(const [id,n] of s.soldiers.entries()){
    const plan=rankRoutine(s,n,id)
    assert.equal(blocked(plan.point,Math.max(1,n.rank),.27),false,`${day} ${minutes} ${id} ${plan.site}`)
    assert(Object.hasOwn(places,plan.site),plan.site)
    stops.add(plan.site)
   }
  }
 }
 assert(stops.size>=12)
 s.day=1;s.minutes=600
 assert(new Set(s.soldiers.map((n,id)=>rankRoutine(s,n,id).phase)).size>1)
 assert.equal(routineAnchor('inside-hq-board',1)?.site,'hq')
 assert.equal(routineAnchor('inside-estate-ledger',6)?.site,'estate')
 assert.equal(routineAnchor('inside-club-screen',5)?.site,'club')
})

test('free residents really walk and work, even while the player stands near them',()=>{
 const s=initial()
 s.rank=10
 s.minutes=665
 const id=s.soldiers.findIndex((n,i)=>n.rank>0&&dist(n,rankRoutine(s,n,i).point)>6)
 assert(id>=0)
 const n=s.soldiers[id],observer=pt(n.x+.8,n.z)
 const before=pt(n.x,n.z)
 n.wait=0
 tick(s,.1,observer)
 assert.equal(n.mode,'routine')
 assert(n.path.length>0)
 for(let i=0;i<320;i++)tick(s,.125,observer)
 assert(dist(before,n)>4)
 assert.equal(n.mode,'work')
 assert(dist(n,rankRoutine(s,n,id).point)<1.1)
})

test('scripted talk, local and shared holds, and personal orders take priority over the clock',()=>{
 const s=initial()
 const talkId=Number(cur(s).target)
 const pinned=s.soldiers[talkId]
 const before=pt(pinned.x,pinned.z)
 s.minutes=695
 for(let i=0;i<120;i++)tick(s,.25,spawn)
 assert.deepEqual(pt(pinned.x,pinned.z),before)
 assert.equal(pinned.mode,'idle')

 s.rank=3
 const localId=17,sharedId=11,postId=12
 const held=s.soldiers[localId],shared=s.soldiers[sharedId],posted=s.soldiers[postId]
 const locked=[held,shared,posted].map(n=>pt(n.x,n.z))
 assert(apply(s,{type:'unit',id:postId,command:'post'}))
 for(let i=0;i<180;i++)tick(s,.25,spawn,localId,true,new Set([sharedId]))
 assert.deepEqual([held,shared,posted].map(n=>pt(n.x,n.z)),locked)
 assert.equal(posted.mode,'post')
 assert(apply(s,{type:'unit',id:postId,command:'free'}))
 assert.notEqual(posted.mode,'post')

 const jobId=13
 assert(apply(s,{type:'order',crew:[jobId],seq:s.serial,decree:8}))
 const job=jobFor(s,jobId)
 assert(job)
 // Reservation does not steal a participant from an already accepted job.
 for(let i=0;i<320&&jobFor(s,jobId);i++)tick(s,.125,spawn,-1,true,new Set([jobId]))
 assert.equal(jobFor(s,jobId),undefined)
 assert.equal(s.service.score,1)
})

test('version-1 save and guest snapshot continue without hidden state or time changes',()=>{
 const host=initial()
 host.minutes=1438
 host.rank=10
 for(let i=0;i<160;i++)tick(host,.125,spawn,-1,true)
 assert.equal(host.day,2)
 assert(Math.abs(host.minutes-(1438+160*.125*1.12-1440))<1e-8)
 assert.equal(host.service.time,20)
 const resumed=JSON.parse(JSON.stringify(host))
 assert.equal(resumed.version,1)
 const guest=structuredClone(host)
 for(const [id,n] of guest.soldiers.entries())assert.deepEqual(rankRoutine(guest,n,id),rankRoutine(host,host.soldiers[id],id))
 for(let i=0;i<2400;i++){
  tick(host,.2,spawn,-1,false)
  tick(resumed,.2,spawn,-1,false)
 }
 assert.equal(host.service.time,20)
 assert.deepEqual(resumed,host)
 assert(host.soldiers.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.z)&&Number.isFinite(n.yaw)))
})
