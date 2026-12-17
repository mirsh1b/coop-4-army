import {test} from 'node:test'
import assert from 'node:assert/strict'
import {installedRussianVoices,localSpeechPath} from '../src/local-voice.ts'

test('only explicitly local Russian synthesis is eligible; network and invalid speech are refused',()=>{
 const voices=[{name:'cloud',lang:'ru-RU',localService:false},{name:'foreign',lang:'en-US',localService:true},{name:'Z',lang:'ru-RU',localService:true},{name:'A',lang:'ru',localService:true}]
 assert.deepEqual(installedRussianVoices(voices).map(v=>v.name),['A','Z'])
 assert.equal(localSpeechPath('npc-1','Текст'),undefined,'No browser or no local voice is caption-only.')
 globalThis.window={speechSynthesis:{getVoices:()=>voices}}
 try{
  assert.match(localSpeechPath('npc-1',' Ровно этот текст. '),/^local-ru:/)
  assert.equal(localSpeechPath('narrator','Текст'),undefined)
  assert.equal(localSpeechPath('npc-1','[сноска]'),undefined)
  assert.equal(localSpeechPath('npc-1','ё'.repeat(361)),undefined)
  globalThis.window.speechSynthesis.getVoices=()=>voices.slice(0,2)
  assert.equal(localSpeechPath('npc-1','Текст'),undefined)
 }finally{delete globalThis.window}
})
