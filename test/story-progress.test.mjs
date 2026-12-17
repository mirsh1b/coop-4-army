import test from 'node:test'
import assert from 'node:assert/strict'
import {chapters} from '../src/content.ts'
import {watch} from '../src/drills.ts'
import {goalCard} from '../src/goal.ts'
import {spawn} from '../src/map.ts'
import {LAN_SAVE,SOLO_SAVE_V1,readCareer,writeCareer} from '../src/career-store.ts'
import {activities,courses,courseCredits,qualified,quota,reportId,remaining,minutes} from '../src/service.ts'
import {SharedDialogueHost} from '../src/shared-dialogue.ts'
import {applySharedDecision,prepareSharedDialogue} from '../src/shared-dialogue-game.ts'
import {apply,cur,initial} from '../src/sim.ts'

function open(state,input){
 const authority=new SharedDialogueHost()
 const prepared=prepareSharedDialogue(state,{kind:'dialogue-open',attempt:1,serial:state.serial,...input},input.npc,'')
 assert(prepared.draft)
 const scene=authority.open(0,prepared.draft,0,index=>{
  const action=prepared.readAction(state,index)
  return action==='decline'||!!(action&&applySharedDecision(state,action,0))
 }).scene
 return {authority,scene}
}

test('story credit requires both votes, and changes no raw wins, time, reward or story serial',()=>{
 const s=initial(),ordinary=structuredClone(s),npc=cur(s).target
 const before=structuredClone(s)
 const {authority,scene}=open(s,{source:'talk',npc})
 authority.vote(0,scene.id,0,1)
 assert.deepEqual(s,before)
 assert.equal(authority.vote(1,scene.id,0,2).scene.phase,'resolved')
 assert(apply(ordinary,{type:'advance',seq:ordinary.serial,style:0}))
 const {sharedCredit,...service}=s.service
 assert.equal(sharedCredit,0)
 assert.deepEqual({...s,service},ordinary)
 assert.equal(courseCredits(s,0),1)
 assert.equal(authority.vote(1,scene.id,0,3),undefined)
 assert.equal(courseCredits(s,0),1)
 assert.match(goalCard(s),/За общее решение зачтён один повтор/)
 assert(watch(s).includes(activities[sharedCredit][0]))
 assert.equal(qualified(s),false)
})

test('every promotable rank accepts at most one shared credit, with active time and all three courses preserved',()=>{
 const old=(rank,id)=>id===1?2:id===11?4:id===7||id===12?3:id===9||id===4?4:id===10?5:rank>4?5:4
 const oldTotal=courses.slice(0,9).flatMap((ids,i)=>ids.map(id=>old(i+1,id))).reduce((a,b)=>a+b)
 const newTotal=courses.slice(0,9).flatMap((ids,i)=>ids.map(id=>quota(i+1,id))).reduce((a,b)=>a+b)
 assert(newTotal<oldTotal&&newTotal>=oldTotal*.75)
 assert.equal(minutes.reduce((a,b)=>a+b),60)
 for(let rank=1;rank<=10;rank++){
  const s=initial();s.rank=rank;s.service.time=53
  const first=open(s,{source:'report',report:reportId(s)})
  first.authority.vote(0,first.scene.id,0,1)
  assert.equal(first.authority.vote(1,first.scene.id,0,2).scene.phase,'resolved')
  const credited=s.service.sharedCredit
  if(rank===10){assert.equal(credited,undefined);continue}
  assert(courses[rank-1].includes(credited)&&credited!==1)
  assert.equal(courseCredits(s,credited),1)
  assert.equal(s.service.time,53)
  assert.equal(s.service.score,0)
  assert(remaining(s)>0)
  s.service.time=106
  const next=open(s,{source:'report',report:reportId(s)})
  next.authority.vote(0,next.scene.id,2,1);next.authority.vote(1,next.scene.id,2,2)
  assert.equal(s.service.sharedCredit,credited)
  assert.equal(courseCredits(s,credited),1)
  assert.equal(s.service.report,2)
  assert.equal(qualified(s),false)
 }
})

test('older saves are read unchanged; used credit survives reload and resets at a real promotion',()=>{
 const original=initial(),p={...spawn,slot:0,yaw:0,pitch:0},old=JSON.stringify({s:original,p})
 const data=new Map([[SOLO_SAVE_V1,old]])
 const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
 const legacy=readCareer(storage,SOLO_SAVE_V1)
 assert.deepEqual(legacy.s,JSON.parse(old).s)
 assert.equal(data.has(LAN_SAVE),false)
 assert(applySharedDecision(legacy.s,{type:'advance',seq:legacy.s.serial,style:0},0))
 writeCareer(storage,legacy)
 assert.equal(data.get(SOLO_SAVE_V1),old)
 const loaded=readCareer(storage)
 assert.equal(loaded.s.service.sharedCredit,0)
 assert.equal(courseCredits(loaded.s,0),1)
 const s=loaded.s
 s.step=chapters[0].tasks.length-1
 assert.equal(apply(s,{type:'certify',rank:1}),false)
 for(const id of courses[0])s.service.wins[id]=quota(1,id)-(id===s.service.sharedCredit?1:0)
 s.service.time=minutes[0]*60
 assert(apply(s,{type:'certify',rank:1}))
 assert(applySharedDecision(s,{type:'advance',seq:s.serial,style:0},0))
 assert.equal(s.rank,2)
 assert.equal(s.service.sharedCredit,undefined,'the ending conversation cannot credit a different rank')
})
