import {test} from 'node:test'
import assert from 'node:assert/strict'
import {stat} from 'node:fs/promises'
import {voiceAssets,voiceDialogue,voiceTimes} from '../src/voice-assets.ts'
import {captionVoiceCue,npcVoiceCue,voiceDurationMs} from '../src/voice.ts'
import {SharedDialogueHost} from '../src/shared-dialogue.ts'
import {sharedDialogueCue} from '../src/shared-dialogue-voice.ts'
import {incidents} from '../src/jokes.ts'
import {ERRANDS} from '../src/rank-errands.ts'
import {story} from '../src/talk.ts'
import {cur,initial} from '../src/sim.ts'
import {lines} from '../src/talk.ts'

test('all packaged clips are unique local assets with a positive measured duration',async()=>{
 const entries=Object.entries(voiceAssets),types=new Set()
 assert.ok(entries.length>=220)
 assert.equal(new Set(Object.values(voiceAssets)).size,entries.length)
 for(const [key,path] of entries){
  assert.match(path,/^\.\/voices\/ru\/[a-z\d.-]+\.mp3$/)
  assert.ok(voiceTimes[key]>0)
  assert.ok((await stat(new URL('../public/'+path,import.meta.url))).size>1000)
  types.add(key.split('/')[0])
 }
 assert.ok(types.size>=6)
})

test('dialogue audio requires a matching speaker and exact subtitle',()=>{
 const line=lines(initial(),0,'')[0]
 assert.equal(line,story[0][0])
 const cue=npcVoiceCue(0,line)
 assert.deepEqual(cue,{speakerId:'npc-0',lineId:'story.arrival.intro'})
 assert.ok(voiceDurationMs(cue)>0)
 assert.equal(npcVoiceCue(1,line),undefined)
 assert.equal(npcVoiceCue(0,line+'!'),undefined)
 assert.ok(Object.keys(voiceDialogue).length>=50)
})

test('the initial and shared announcement, plus all scripted scene outcomes, exist',()=>{
 for(const id of ['service-intro','voice-preview','shared-report-open','shared-ballot-resolved']){
  assert.ok(voiceAssets['narrator/'+id],id)
 }
 const voices=Object.keys(voiceAssets).filter(id=>id.includes('/cutscene.'))
 for(const scene of ['gate','canteen','ledger','keys','quiet']){
  assert.equal(voices.filter(key=>key.includes('/cutscene.'+scene+'.')).length,4)
 }
})

test('each report begins with its exact prompt and reads the actual chosen result',()=>{
 for(const [prompt,a,b,c,...outcomes] of incidents){
  for(const [choice,wording] of outcomes.entries()){
   const host=new SharedDialogueHost()
   host.open(0,{source:'report',title:'Рапорт',prompt,options:[a,b,c],reactions:outcomes},0,()=>true)
   const setup=host.current.scene
   const intro=sharedDialogueCue(setup)
   assert.match(intro.lineId,/^report\.[a-z-]+\.intro$/)
   assert.ok(voiceDurationMs(intro)>0)
   host.vote(0,setup.id,choice,1)
   host.vote(1,setup.id,choice,2)
   const settled=host.current.scene
   const result=sharedDialogueCue(settled)
   assert.equal(settled.reaction,wording)
   assert.match(result.lineId,new RegExp('^report\\.[a-z-]+\\.reply-'+choice+'$'))
   assert.ok(voiceDurationMs(result)>0)
  }
 }
})

test('dialogue readers play the voiced character’s exact winning campaign line, not a generic chime',()=>{
 const s=initial(),[prompt,options,reactions]=lines(s,0,'')
 const full=reactions.map(text=>text+' '+cur(s).done)
 const host=new SharedDialogueHost()
 host.open(0,{source:'talk',title:'Собеседник',prompt,options,npc:0,reactions:full},0,()=>true)
 const setup=host.current.scene
 assert.equal(sharedDialogueCue(setup).lineId,'story.arrival.intro')
 host.vote(0,setup.id,1,1);host.vote(1,setup.id,1,2)
 const result=sharedDialogueCue(host.current.scene)
 assert.deepEqual({...result,eventId:undefined},{speakerId:'npc-0',lineId:'story.arrival.reply-1',eventId:undefined})
})

test('all common-rank errands have exact setup and completion or refusal clips',()=>{
 for(const {setup,finish} of ERRANDS){
  assert.match(captionVoiceCue('narrator',setup)?.lineId??'',/^errand\.[a-z-]+\.intro$/)
  assert.match(captionVoiceCue('narrator',finish)?.lineId??'',/^errand\.[a-z-]+\.finish$/)
 }
 assert.equal(captionVoiceCue('narrator','Поручение идёт своим чередом. Ресурсы и прогресс не изменились.')?.lineId,'errand.declined')
 assert.equal(captionVoiceCue('narrator','Выдуманная реплика') ,undefined)
})
