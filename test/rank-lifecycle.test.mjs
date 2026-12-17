import test from 'node:test'
import assert from 'node:assert/strict'
import {apply,candidates,cur,free,initial,tick,currentJob} from '../src/sim.ts'
import {availableErrandChoices,currentRankErrand,errandWindow,planRankErrand} from '../src/rank-errands.ts'
import {LAN_SAVE,readCareer,SOLO_SAVE_V1,writeCareer} from '../src/career-store.ts'
import {rankRoutine} from '../src/rank-routine.ts'
import {dist,spawn} from '../src/map.ts'
import {prepareSharedDialogue} from '../src/shared-dialogue-game.ts'
import {serveShift} from './shift.mjs'

function authenticRanks(){
 const s=initial(),snapshots=[structuredClone(s)]
 for(let turns=0;s.rank<10&&turns<75;turns++){
  if(cur(s).kind==='duty')serveShift(s)
  const task=cur(s),seq=s.serial,before=s.rank
  const command=task.kind==='order'?{type:'order',crew:free(s).slice(0,task.count),seq}:
   task.kind==='replace'?{type:'replace',id:candidates(s)[0],seq}:{type:'advance',seq}
  assert(apply(s,command,0))
  for(let i=0;currentJob(s)&&i<700;i++)tick(s,.1,spawn)
  assert(!currentJob(s))
  if(before!==s.rank)snapshots.push(structuredClone(s))
 }
 assert.deepEqual(snapshots.map(state=>state.rank),[1,2,3,4,5,6,7,8,9,10])
 return snapshots
}

function fundsAndProgress(s){
 return {rub:s.rub,rep:s.rep,discipline:s.discipline,xp:s.xp,serial:s.serial,step:s.step,rank:s.rank,service:s.service,log:s.log}
}

test('all ten actual ranks walk all 15 templates in four daily windows with no passive gain',()=>{
 let count=0,minMinutesLeft=Infinity
 const originalReviews=new Set(),variantsByDay={4:[12,2],5:[13,1],6:[14,3]}
 for(const save of authenticRanks()){
  const templates=new Set(),variants=new Set()
  for(const day of [1,2,3,4,5,6]){
   const s=structuredClone(save), windows=new Set(), ready=new Set(), stages=new Map()
   const before=structuredClone(fundsAndProgress(s))
   s.day=day;s.minutes=525;delete s.rankErrand
   while(s.day===day&&s.minutes<1185){
    tick(s,.2,spawn,-1,false)
    const w=errandWindow(s),e=currentRankErrand(s)
    if(w)windows.add(w.key)
    if(!e)continue
    const observed=stages.get(e.key)??new Set()
    observed.add(e.stage);stages.set(e.key,observed)
    if(e.ready&&!ready.has(e.key)){
     const why=`rank ${s.rank}, day ${s.day}, window ${e.index}, template ${e.kind}`
     assert(s.soldiers[e.lead].rank>s.soldiers[e.runner].rank,why)
     assert(s.minutes<=e.end-12,why)
     assert(availableErrandChoices(s).some(option=>option.cost===0),why)
     assert(dist(s.soldiers[e.runner],e.meeting.point)<3.15,why)
     assert(dist(s.soldiers[e.lead],e.meeting.point)<3.15,why)
     assert.deepEqual([...observed],e.review?['pickup','review','handover']:['pickup','handover'],why)
     minMinutesLeft=Math.min(minMinutesLeft,e.end-s.minutes)
     if(e.review&&e.kind<12)originalReviews.add(e.kind)
     if(e.kind>=12){
      variants.add(e.kind)
      assert.deepEqual([e.kind,e.index],variantsByDay[day],why)
      const input={kind:'dialogue-open',source:'errand',serial:s.serial,attempt:1,window:e.key}
      const offered=prepareSharedDialogue(s,input,undefined,'')
      const mirror=prepareSharedDialogue(JSON.parse(JSON.stringify(s)),input,undefined,'')
      assert(offered.draft,why)
      assert.deepEqual(offered.draft,mirror.draft,why)
      assert.equal(offered.draft.prompt,e.spec.setup,why)
      assert.equal(offered.draft.reactions[0],e.spec.finish,why)
      assert.equal(offered.draft.options.at(-1),'Не вмешиваться',why)
     }
     templates.add(e.kind)
     ready.add(e.key)
    }
   }
   assert.equal(windows.size,4)
   assert.equal(ready.size,4,`rank ${s.rank}, day ${day}`)
   assert.deepEqual(fundsAndProgress(s),before)
   count+=ready.size
  }
  assert.equal(templates.size,15)
  assert.deepEqual([...variants],[12,13,14])
 }
 assert.equal(count,240)
 assert.equal(originalReviews.size,5)
 assert(minMinutesLeft>=12)
})

test('old version-1 slot loads without writes, crosses midnight, and resumes the same NPC day',()=>{
 const old=initial()
 old.day=24;old.minutes=1439.9
 delete old.service
 delete old.rankErrand
 const p={...spawn,slot:0,yaw:0,pitch:0,walk:false,sprint:false,tool:'',eye:1.689}
 const original=JSON.stringify({s:old,p})
 const map=new Map([[SOLO_SAVE_V1,original]])
 const writes=[]
 const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{writes.push(k);map.set(k,v)}}
 const loaded=readCareer(storage,SOLO_SAVE_V1)
 assert(loaded)
 assert.deepEqual(writes,[])
 // JSON has a single zero representation; the saved coordinates/angles are otherwise exact.
 assert.deepEqual(loaded.s.soldiers,JSON.parse(original).s.soldiers)
 assert.equal(loaded.s.rankErrand,undefined)
 const before=structuredClone(loaded.s)
 tick(loaded.s,.2,spawn,-1,false)
 assert.equal(loaded.s.day,25)
 assert(Math.abs(loaded.s.minutes-.124)<1e-8)
 assert.equal(loaded.s.service.time,0)
 assert.equal(currentRankErrand(loaded.s),null)
 writeCareer(storage,loaded)
 assert.deepEqual(writes,[LAN_SAVE])
 assert.equal(map.get(SOLO_SAVE_V1),original)
 const resumed=readCareer(storage)
 assert(resumed)
 for(const [id,n] of resumed.s.soldiers.entries())
  assert.deepEqual(rankRoutine(resumed.s,n,id),rankRoutine(loaded.s,loaded.s.soldiers[id],id))
 tick(before,.2,spawn,-1,false)
 assert.deepEqual(resumed.s,JSON.parse(JSON.stringify(before)))
})

test('a legacy in-flight errand keeps its original index and route in a newly rotated window',()=>{
 const old=initial()
 old.minutes=1066
 planRankErrand(old,new Set())
 assert.equal(old.rankErrand.kind,9)
 old.day=4;old.minutes=901
 old.rankErrand.window=errandWindow(old).key
 delete old.rankErrand.visits
 const fresh=structuredClone(old)
 delete fresh.rankErrand
 planRankErrand(fresh,new Set())
 assert.equal(fresh.rankErrand.kind,12,'only an unassigned window uses new content')
 const p={...spawn,slot:0,yaw:0,pitch:0}, original=JSON.stringify({s:old,p})
 const store=new Map([[SOLO_SAVE_V1,original]]),writes=[]
 const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>{writes.push(k);store.set(k,v)}}
 const loaded=readCareer(storage,SOLO_SAVE_V1)
 assert(loaded)
 assert.deepEqual(writes,[])
 const started=currentRankErrand(loaded.s)
 assert.equal(started.spec.title,'Собрание по поводу собраний')
 while(loaded.s.minutes<997&&!currentRankErrand(loaded.s)?.ready)tick(loaded.s,.2,spawn,-1,false)
 const arrived=currentRankErrand(loaded.s)
 assert(arrived?.ready)
 assert.equal(arrived.kind,9)
 assert.equal(arrived.key,started.key)
 assert.equal(arrived.meeting.site,started.meeting.site)
 writeCareer(storage,loaded)
 assert.deepEqual(writes,[LAN_SAVE])
 assert.equal(store.get(SOLO_SAVE_V1),original)
 assert.equal(currentRankErrand(readCareer(storage).s).kind,9)
})

test('even accepting every shared window once cannot mint rubles or career progress',()=>{
 const s=initial()
 s.rank=8;s.rub=12;s.minutes=525
 const before=structuredClone(fundsAndProgress(s))
 const resolved=[]
 while(s.minutes<1185){
  tick(s,.2,spawn,-1,false)
  const e=currentRankErrand(s)
  if(!e?.ready)continue
  const choice=availableErrandChoices(s).find(o=>o.id==='approve')
  assert(choice)
  const action={type:'routine',window:e.key,choice:choice.id}
  assert(apply(s,action,0))
  assert(!apply(s,action,1),'The other seat must not settle that window again.')
  resolved.push(e.key)
 }
 assert.equal(new Set(resolved).size,4)
 assert.equal(s.rub,before.rub-4)
 assert.equal(s.rep,before.rep+4)
 assert.equal(s.discipline,before.discipline+12)
 assert.equal(s.serial,before.serial)
 assert.equal(s.xp,before.xp)
 assert.deepEqual(s.service,before.service)
 assert.equal(s.log.length,before.log.length+4)
})
