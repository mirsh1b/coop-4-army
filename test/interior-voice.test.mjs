import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createInteriorVoiceCues} from '../src/interior-voice.ts'
import {INTERIOR_LAYOUT} from '../src/interior-layout.ts'
import {voiceDurationMs} from '../src/voice.ts'
import {createVoicePlayer} from '../src/voice-player.ts'

test('only the two exact interior captions have a local voice cue, and never during another scene',()=>{
 const find=createInteriorVoiceCues(),room={}
 for(const [id,roomLayout] of Object.entries(INTERIOR_LAYOUT)){
  if(!roomLayout.pair)continue
  const text=roomLayout.pair.readout,cue=find(room,text,true)
  if(roomLayout.pair.shared){
   assert.equal(cue.lineId,`interior.${id}.stamp`)
   assert.ok(voiceDurationMs(cue)>0)
   assert.equal(find(room,text,false),undefined)
   assert.equal(find(room,text+'!',true),undefined)
  }else assert.equal(cue,undefined)
 }
 assert.equal(find(room,'Чужое уведомление',true),undefined)
})

test('repeated interior notes do not replay, while a different room has its own audio lifecycle',async()=>{
 const find=createInteriorVoiceCues(),a={},b={}
 const text=INTERIOR_LAYOUT.store.pair.readout
 const spoken=[]
 const player=createVoicePlayer({async unlock(){},setVolume(){},async start(path){spoken.push(path);return ()=>{}}},cue=>cue.lineId)
 player.unlock()
 player.play(find(a,text,true))
 player.play(find(a,text,true))
 assert.notEqual(find(a,text,true).eventId,find(b,text,true).eventId)
 await new Promise(resolve=>setImmediate(resolve))
 player.play(find(b,text,true))
 await new Promise(resolve=>setImmediate(resolve))
 assert.deepEqual(spoken,['interior.store.stamp','interior.store.stamp'])
})
