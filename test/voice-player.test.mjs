import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createVoicePlayer,normalizedVoicePrefs} from '../src/voice-player.ts'

const cue=(eventId,lineId='line')=>({speakerId:'npc-0',lineId,eventId})
const turn=()=>new Promise(resolve=>setImmediate(resolve))
function setup(prefs){
 const calls=[]
 const output={
  async unlock(){calls.push('unlock')},
  async start(path){calls.push('start '+path);return ()=>calls.push('stop '+path)},
  setVolume(n){calls.push('volume '+n)},
 }
 const voice=createVoicePlayer(output,({lineId})=>lineId==='missing'?undefined:lineId+'.mp3',prefs)
 return {voice,calls,output}
}

test('repeated room snapshots and reconnect do not replay an already consumed event',async()=>{
 const {voice,calls}=setup()
 voice.unlock()
 voice.play(cue('room:1:intro'));voice.play(cue('room:1:intro'))
 await turn()
 voice.stop();voice.play(cue('room:1:intro'));await turn()
 assert.deepEqual(calls,['volume 0.8','unlock','start line.mp3','stop line.mp3'])
})

test('only the live pending cue plays after the first trusted gesture',async()=>{
 const {voice,calls}=setup()
 voice.play(cue('a','early'))
 voice.play(cue('b','latest'))
 await turn()
 assert.deepEqual(calls,['volume 0.8'])
 voice.unlock();await turn()
 assert.deepEqual(calls,['volume 0.8','unlock','start latest.mp3'])
})

test('a late decode after skip cannot leave a previous line playing',async()=>{
 const {voice,calls,output}=setup()
 let finished,signal
 output.start=async(path,token)=>{signal=token;return await new Promise(resolve=>{finished=()=>resolve(()=>calls.push('cleanup '+path))})}
 voice.unlock();await turn()
 voice.play(cue('a'));voice.stop();finished()
 await turn()
 assert.equal(signal.aborted,true)
 assert.equal(calls.at(-1),'cleanup line.mp3')
})

test('muting stops speech, is independent of cues, and missing clips never synthesize',async()=>{
 const {voice,calls}=setup({volume:.5})
 voice.unlock();await turn()
 voice.play(cue('a'));await turn()
 voice.configure({enabled:false});voice.play(cue('b'));await turn()
 voice.configure({enabled:true});voice.play(cue('c','missing'));await turn()
 assert.deepEqual(calls,['volume 0.5','unlock','start line.mp3','volume 0','stop line.mp3','volume 0.5'])
 assert.deepEqual(normalizedVoicePrefs({enabled:'no',volume:NaN}),{enabled:true,volume:.8})
 assert.equal(normalizedVoicePrefs({volume:2}).volume,1)
})

test('manual stop and replay stay local to the current cue, without undoing network dedupe',async()=>{
 const {voice,calls}=setup()
 voice.unlock();await turn()
 voice.play(cue('a'));await turn()
 voice.silence()
 assert.equal(voice.replay(cue('older')),false)
 assert.equal(voice.replay(cue('a','different')),false)
 assert.equal(voice.replay(cue('a')),true);await turn()
 assert.equal(calls.filter(x=>x==='start line.mp3').length,2)
 voice.play(cue('a'));await turn()
 assert.equal(calls.filter(x=>x==='start line.mp3').length,2)
 voice.configure({enabled:false})
 assert.equal(voice.replay(),false)
 assert.equal(voice.getPrefs().enabled,false)
 voice.configure({enabled:true})
 voice.stop()
 assert.equal(voice.replay(),false)
})

test('hidden tabs retain the current caption cue but do not start remote audio',async()=>{
 const {voice,calls}=setup()
 voice.unlock();await turn()
 voice.setVisible(false)
 voice.play(cue('a'))
 assert.equal(voice.replay(),false)
 voice.setVisible(true);await turn()
 assert.equal(calls.filter(x=>x==='start line.mp3').length,0)
 assert.equal(voice.replay(),true);await turn()
 assert.equal(calls.filter(x=>x==='start line.mp3').length,1)
})
