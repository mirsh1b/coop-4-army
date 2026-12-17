import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createPairArrival} from '../src/voice-arrival.ts'
import {createVoicePlayer} from '../src/voice-player.ts'

const createStorage=()=>{
 const data=new Map()
 return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
}
const base={roomCode:'ABCDEFG',seat:0,paired:true,rank:1,serial:0}
const turn=()=>new Promise(resolve=>setImmediate(resolve))

test('waiting lobby, invalid room and resumed progression do not play arrival',()=>{
 const next=createPairArrival()
 for(const props of [{paired:false},{rank:2},{serial:1},{roomCode:'BAD'}]){
  assert.equal(next({...base,...props}),undefined)
 }
 assert.equal(next(base)?.lineId,'service-intro')
})

test('host and guest each receive one arrival, including reconnect in the same game tab',()=>{
 const storage=createStorage()
 const next=createPairArrival(storage)
 const host=next(base),guest=next({...base,seat:1})
 assert.notEqual(host.eventId,guest.eventId)
 assert.equal(next({...base,paired:false}),undefined)
 assert.equal(next(base),undefined)
 const reloaded=createPairArrival(storage)
 assert.equal(reloaded(base),undefined)
 assert.equal(reloaded({...base,seat:1}),undefined)
 assert.ok(reloaded({...base,roomCode:'ZXCVBNM'}))
 assert.ok(!JSON.stringify([...storage.data.values()]).includes(base.roomCode))
})

test('host and guest autoplay acquire independently after their own trusted gesture (mock)',async()=>{
 const fresh=seat=>{
  let active=false,blocked,playCount=0
  const p=createVoicePlayer({
   unlock:()=>active?Promise.resolve():new Promise((_,reject)=>{blocked=reject}),
   async start(){playCount++;return ()=>{}},
   setVolume(){},
  },()=>'/voices/ru/narrator-service-intro.mp3')
  return {
   cue:createPairArrival()({...base,seat}),
   p,click(){active=true;p.unlock()},reject(){blocked?.(Error('Autoplay initially blocked'))},
   playCount:()=>playCount,
  }
 }
 const host=fresh(0),guest=fresh(1)
 for(const client of [host,guest]){client.p.unlock();client.p.play(client.cue)}
 await turn()
 assert.deepEqual([host.playCount(),guest.playCount()],[0,0])
 host.click();await turn()
 assert.deepEqual([host.playCount(),guest.playCount()],[1,0])
 guest.click();await turn()
 assert.deepEqual([host.playCount(),guest.playCount()],[1,1])
 for(const client of [host,guest]){client.reject();client.p.play(client.cue)}
 await turn()
 assert.deepEqual([host.playCount(),guest.playCount()],[1,1])
})

test('shared replay controls are local, optional and do not replace ballot controls',async()=>{
 const {sharedDialogueMarkup}=await import('../src/shared-dialogue-ui.ts')
 const {SharedDialogueHost}=await import('../src/shared-dialogue.ts')
 const host=new SharedDialogueHost()
 host.open(0,{source:'report',title:'Report',prompt:'Pick',options:['A','B'],reactions:['One','Two']},0,()=>true)
 const scene=host.current.scene
 assert.ok(scene)
 const original=sharedDialogueMarkup(scene,0),withVoice=sharedDialogueMarkup(scene,0,false,true)
 assert.match(withVoice,/data-a="voiceReplay"/)
 assert.match(withVoice,/data-a="voiceStop"/)
 assert.doesNotMatch(original,/data-a="voice/)
 assert.deepEqual(withVoice.match(/data-a="shared:[^"]+"/g),original.match(/data-a="shared:[^"]+"/g))
})
