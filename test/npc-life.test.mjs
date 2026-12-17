import test from 'node:test'
import assert from 'node:assert/strict'
import {apply,initial} from '../src/sim.ts'
import {pt} from '../src/map.ts'
import {people} from '../src/content.ts'
import {lines,story} from '../src/talk.ts'
import {commandPanel} from '../src/panels.ts'
import {createNpcAmbient,npcDesire,npcExtraDialogue,npcOrderDelay,npcReadiness} from '../src/npc-life.ts'
import {NPC_LIFE_EPISODES,npcLifeVoiceLines} from '../src/npc-life-catalog.ts'

test('all ten ranks have three distinct canonical conversations and stable voice IDs',()=>{
 const s=initial(), voice=npcLifeVoiceLines()
 assert.equal(voice.length,60)
 assert.equal(new Set(voice.map(x=>x.speakerId+'/'+x.lineId)).size,60)
 for(const [[id,episodes],i] of NPC_LIFE_EPISODES.map((row,i)=>[row,i])){
  assert.equal(people[id].rank,i+1)
  assert.equal(new Set(episodes.map(e=>e[0])).size,3)
  s.soldiers[id].quotes=2
  assert(npcExtraDialogue(s,id))
 }
 assert.deepEqual(lines(s,0,''),story[0])
})

test('Q shows motivation and only elective orders respond to trust',()=>{
 const s=initial();s.rank=2
 assert.match(commandPanel(s,'unit',[],0,2),/Хочет:.*Реакция:/)
 const n=s.soldiers[2], action={type:'order',crew:[2],decree:1,seq:s.serial}
 assert.equal(npcOrderDelay([n],'regular'),0)
 assert(apply(s,action));const neutral=s.jobs[0].duration
 assert(apply(s,{type:'cancel',index:0}));n.trust=-2
 assert.match(npcDesire(n,1,2),/крайним/)
 assert.match(npcReadiness(n,'bonus'),/премия/)
 assert(apply(s,action));assert(s.jobs[0].duration>neutral)
 assert.equal(s.serial,0)
})

test('ambient hearing is local, yields to the scene and never mutates or repeats state',()=>{
 const s=initial();s.rank=10;s.minutes=565
 for(const n of s.soldiers){n.x=40;n.z=30;n.mode='post'}
 Object.assign(s.soldiers[6],pt(1,1),{mode:'idle'})
 Object.assign(s.soldiers[2],pt(2,1),{mode:'idle'})
 const before=JSON.stringify(s), hear=createNpcAmbient()
 assert.equal(hear(s,pt(30,30),1,true),undefined)
 assert.equal(hear(s,pt(1,1),2,false),undefined)
 const a=hear(s,pt(1,1),3,true);assert.equal(a.speakerId,'npc-6')
 assert.match(a.lineId,/^life-r10-\d-request$/)
 assert.equal(hear(s,pt(1,1),2000,true),undefined)
 assert.equal(hear(s,pt(1,1),6300,true)?.speakerId,'npc-2')
 assert.equal(hear(s,pt(1,1),28000,true),undefined)
 assert.equal(JSON.stringify(s),before)
 const other=createNpcAmbient()
 assert(other(s,pt(1,1),4,true))
 assert.equal(other(s,pt(1,1),5000,false),undefined)
 assert.equal(other(s,pt(1,1),6300,true),undefined)
})
