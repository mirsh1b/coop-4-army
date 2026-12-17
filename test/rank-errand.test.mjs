import test from 'node:test'
import assert from 'node:assert/strict'
import {apply,cur,initial,jobFor,tick} from '../src/sim.ts'
import {availableErrandChoices,canDiscussRankErrand,currentRankErrand,errandWindow,planRankErrand,rankErrandStops,ERRAND_CHOICES,errandChoiceText} from '../src/rank-errands.ts'
import {dossier,journal} from '../src/panels.ts'
import {prepareSharedDialogue} from '../src/shared-dialogue-game.ts'
import {spawn} from '../src/map.ts'

const command=(window,choice)=>({type:'routine',window,choice})
function reached(rank=1){
 const s=initial()
 s.rank=rank
 s.minutes=525
 while(s.minutes<633&&!currentRankErrand(s)?.ready)tick(s,.2,spawn,-1,false)
 const e=currentRankErrand(s)
 assert(e?.ready,`rank ${rank} did not reach handoff`)
 return {s,e}
}

test('the first handover really moves two distinct ranks and skips the scripted NPC',()=>{
 const s=initial()
 s.minutes=525
 let sameWindow,prep,hold
 while(s.minutes<633&&!currentRankErrand(s)?.ready){
  tick(s,.2,spawn,-1,false)
  const e=currentRankErrand(s)
  if(e&&e.stage==='pickup'&&!prep){
   prep=rankErrandStops(s,new Set())
   sameWindow=e.key
   hold=rankErrandStops(s,new Set([e.lead]))
   assert(!apply(s,command(e.key,'note'),1))
  }
 }
 const e=currentRankErrand(s)
 assert(e?.ready)
 assert.equal(e.key,sameWindow)
 assert(prep?.length===2)
 assert.equal(hold,null)
 assert.equal(e.stage,'handover')
 assert.equal(e.busy,false)
 assert(s.soldiers[e.lead].rank>s.soldiers[e.runner].rank)
 assert.notEqual(e.lead,Number(cur(s).target))
 assert.notEqual(e.runner,Number(cur(s).target))
 assert.match(journal(s),/Бумаги на месте/)
 assert.match(journal(s),/data-a="routine-note"/)
 assert.doesNotMatch(journal(s),/data-a="routine-organize"/)
})

test('higher ranks get materially different options; a room can settle a window only once',()=>{
 const {s:low,e:early}=reached(1)
 for(const choice of ['organize','supplies','approve','not-a-choice'])assert(!apply(low,command(early.key,choice),1))
 assert(!apply(low,command(early.key+1,'note'),1))
 assert(!apply(low,command(String(early.key),'note'),1))
 const {s,e}=reached(8)
 const before=structuredClone(s)
 const guest=JSON.parse(JSON.stringify(s))
 assert.match(journal(guest),/data-a="routine-approve"/)
 assert.match(dossier(guest,8),/Роль и продвижение/)
 assert.match(dossier(guest,8),/нормативы 0\/3/)
 assert.match(dossier(guest,9),/Просмотр звания/)
 guest.rub=0
 assert.match(journal(guest),/disabled data-a="routine-approve"/)
 assert(!apply(guest,command(e.key,'approve'),2))

 assert(apply(s,command(e.key,'approve'),1))
 assert.equal(s.rub,before.rub-1)
 assert.equal(s.rep,before.rep+1)
 assert.equal(s.discipline,before.discipline+3)
 assert.deepEqual(s.service,before.service)
 assert.equal(s.minutes,before.minutes)
 assert.equal(s.serial,before.serial)
 assert.equal(s.xp,before.xp)
 assert.equal(s.step,before.step)
 assert.equal(s.log.length,before.log.length+1)
 assert(!apply(s,command(e.key,'note'),2))
 assert.match(journal(s),/Запись внесена/)
 assert.equal(rankErrandStops(s,new Set()),null)

 // Room and version-1 save snapshots already carry the idempotence ledger.
 const restored=JSON.parse(JSON.stringify(s))
 assert.equal(restored.version,1)
 assert.equal(restored.rankErrand.choice,'approve')
 assert(!apply(restored,command(e.key,'approve'),3))
})

test('a scripted order and commanded positions pause participation instead of reassigning the cast',()=>{
 const {s,e}=reached(4)
 const crew=[e.runner]
 assert(s.soldiers[e.runner].rank<s.rank)
 assert(apply(s,{type:'order',crew,seq:s.serial,decree:8}))
 assert.equal(currentRankErrand(s).busy,true)
 assert.equal(rankErrandStops(s,new Set()),null)
 assert(!apply(s,command(e.key,'note')))
 const job=jobFor(s,e.runner)
 for(let i=0;i<350&&jobFor(s,e.runner);i++)tick(s,.125,spawn,-1,false)
 assert(job)
 assert.equal(jobFor(s,e.runner),undefined)
 assert.deepEqual([s.rankErrand.lead,s.rankErrand.runner],[e.lead,e.runner])
})

test('windows are bounded and seed a varied day without catching up missed events',()=>{
 const seen=new Set()
 for(let day=1;day<=3;day++){
  const s=initial()
  s.day=day
  let count=0,last
  for(let m=0;m<1440;m++){
   s.minutes=m
   const w=errandWindow(s)
   if(w&&w.key!==last){
    const same=structuredClone(s)
    planRankErrand(s,new Set());planRankErrand(same,new Set())
    assert.deepEqual(s.rankErrand,same.rankErrand)
    assert(currentRankErrand(s))
    seen.add(s.rankErrand.kind)
    count++
    last=w.key
   }
  }
  assert.equal(count,4)
 }
 assert.equal(seen.size,12)

 const s=initial()
 const everyone=new Set(s.soldiers.map((_,i)=>i))
 s.minutes=550
 planRankErrand(s,everyone)
 const locked=s.rankErrand
 assert.equal(currentRankErrand(s),null)
 planRankErrand(s,new Set())
 assert.equal(locked,s.rankErrand)
 s.minutes=810
 planRankErrand(s,new Set())
 assert.equal(currentRankErrand(s),null)
 assert.deepEqual(s.log,[])
 assert.equal(s.rankErrand,locked)
})

test('new templates replace only three existing slots per six-day rotation',()=>{
 const pattern=[null,null,null,[2,12],[1,13],[3,14]]
 const recurring=[]
 for(let day=1;day<=18;day++){
  const s=initial();s.day=day
  const replaced=pattern[(day-1)%pattern.length]
  for(const [slot,time] of [545,710,900,1065].entries()){
   s.minutes=time
   const oldKind=((day-1)*5+slot*3)%12
   planRankErrand(s,new Set())
   assert.equal(s.rankErrand.kind,replaced?.[0]===slot?replaced[1]:oldKind)
   if(s.rankErrand.kind!==oldKind)recurring.push(s.rankErrand.kind)
  }
 }
 assert.deepEqual(recurring,[12,13,14,12,13,14,12,13,14])
})

test('shared view offers a joint entry; an ephemeral neutral decision changes no world state',()=>{
 const {s,e}=reached(8)
 s.rub=1
 assert.deepEqual(availableErrandChoices(s).map(o=>o.id),['note','organize','approve'])
 const joint=journal(s,true)
 assert.match(joint,/data-a="routine-discuss"/)
 assert.doesNotMatch(joint,/data-a="routine-(note|organize|supplies|approve)"/)
 assert.doesNotMatch(joint,/Выделить расходники/)
 assert.match(journal(s),/data-a="routine-note"/)
 const before=structuredClone(s)
 assert.match(journal(s,true,e.key),/Вместе решили не вмешиваться. Ресурсы не изменились/)
 assert.doesNotMatch(journal(s,true,e.key),/data-a="routine-discuss"/)
 assert.match(journal(s,true,e.key+1),/data-a="routine-discuss"/)
 const stillScheduled=currentRankErrand(s)
 assert(stillScheduled.ready)
 assert(canDiscussRankErrand(stillScheduled))
 assert(!canDiscussRankErrand(stillScheduled,e.key))
 assert(canDiscussRankErrand(stillScheduled,e.key+1))
 assert(rankErrandStops(s,new Set()))
 assert.deepEqual(s,before)
})

test('multi-stop errand requires actual pickup and review before submission, not just clock time',()=>{
 const s=initial()
 s.minutes=545
 planRankErrand(s,new Set())
 let e=currentRankErrand(s)
 assert(e.review)
 const {lead,runner,key}=e
 // Neither the scheduled handover time nor appearing at the final station skips the earlier stops.
 s.minutes=589
 Object.assign(s.soldiers[lead],e.meeting.point)
 Object.assign(s.soldiers[runner],e.meeting.point)
 planRankErrand(s,new Set())
 assert.equal(currentRankErrand(s).stage,'pickup')
 assert(!apply(s,command(key,'note'),1))

 Object.assign(s.soldiers[runner],e.pickup.point)
 planRankErrand(s,new Set([runner]))
 assert.equal(currentRankErrand(s).stage,'pickup')
 planRankErrand(s,new Set())
 e=currentRankErrand(s)
 assert.equal(e.stage,'review')
 assert.equal(s.rankErrand.visits,1)
 assert.match(journal(s),/промежуточной сверке/)
 assert(!apply(s,command(key,'note'),1))

 // Mid-route save has no side memory and resumes the same physical stop.
 const loaded=JSON.parse(JSON.stringify(s))
 assert.equal(currentRankErrand(loaded).stage,'review')
 Object.assign(loaded.soldiers[runner],e.review.point)
 planRankErrand(loaded,new Set())
 assert.equal(loaded.rankErrand.visits,2)
 Object.assign(loaded.soldiers[runner],e.meeting.point)
 assert(currentRankErrand(loaded).ready)
 // Older saved windows that already reached both participants are not rewound.
 const legacy=structuredClone(loaded)
 delete legacy.rankErrand.visits
 assert(currentRankErrand(legacy).ready)
 assert(apply(loaded,command(key,'note'),1))
})

test('in a real host run the first route walks all three stages before its deadline',()=>{
 const s=initial()
 const stages=new Set()
 let check
 while(s.minutes<633&&!check){
  tick(s,.2,spawn,-1,false)
  const e=currentRankErrand(s)
  if(e){stages.add(e.stage);if(e.ready)check=e}
 }
 assert(check?.ready)
 assert.deepEqual([...stages],['pickup','review','handover'])
 assert.equal(check.visits,2)
 assert(s.minutes<=check.end-12,'handoff must leave enough time to decide')
})

test('all 48 rank/day window scenarios reach a real handoff with time left to decide',()=>{
 let reached=0,reviewed=0
 const templates=new Set()
 for(const rank of [1,4,8,10])for(const day of [1,2,3]){
  const s=initial(),windows=new Set()
  s.rank=rank;s.day=day;s.minutes=525
  while(s.day===day&&s.minutes<1185){
   tick(s,.2,spawn,-1,false)
   const e=currentRankErrand(s)
   if(e?.ready&&!windows.has(e.key)){
    assert(s.minutes<=e.end-12,`day ${day}, rank ${rank}, window ${e.index}: handover too late`)
    assert.equal(e.visits,e.review?2:1)
    if(e.review)reviewed++
    templates.add(e.kind)
    windows.add(e.key)
    reached++
   }
  }
  assert.equal(windows.size,4,`day ${day}, rank ${rank}: missed handover`)
 }
 assert.equal(reached,48)
 assert.equal(reviewed,20)
 assert.equal(templates.size,12)
})

test('a paid option describes its actual capped benefit before taking shared rubles',()=>{
 const {s,e}=reached(8)
 s.rep=100;s.discipline=99;s.rub=2
 const choice=ERRAND_CHOICES.find(option=>option.id==='approve')
 const text=errandChoiceText(choice,s)
 assert.equal(text,'−1 ₽ · уважение уже на пределе · +1 дисциплины')
 assert(journal(s).includes(text))
 const shared=prepareSharedDialogue(s,{kind:'dialogue-open',source:'errand',attempt:1,serial:s.serial,window:e.key},undefined,'')
 assert(shared.draft?.options.includes(choice.label+' • '+text))
 assert.equal(s.rub,2)
})
