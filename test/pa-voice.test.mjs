import {test} from 'node:test'
import assert from 'node:assert/strict'
import {stat} from 'node:fs/promises'
import {PA_CAPTIONS,PA_IDS,paAnnouncement} from '../src/pa-content.ts'
import {voiceAssets,voiceTimes} from '../src/voice-assets.ts'
import {initial,tick} from '../src/sim.ts'

test('public-address simulation transition and repeated snapshots speak only the exact registered local line', async()=>{
 const s=initial()
 assert.equal(PA_IDS.length,PA_CAPTIONS.length)
 for(const [index,text] of PA_CAPTIONS.entries()){
  const event=index+PA_IDS.length
  s.day=0;s.minutes=event*82-.008;s.event=event-1
  const previous=s.event
  tick(s,.01,{x:0,z:0},-1,false)
  assert.equal(s.event,event)
  assert.equal(s.news,text)
  const exact=paAnnouncement(previous,s.event,s.news)
  assert.deepEqual(exact,{speakerId:'pa',lineId:'pa.'+PA_IDS[index]})
  const key=exact.speakerId+'/'+exact.lineId
  assert.ok(voiceTimes[key]>1000)
  assert.ok((await stat(new URL('../public/'+voiceAssets[key],import.meta.url))).size>1000)
  assert.equal(paAnnouncement(event,event,text),undefined,'repeat')
  assert.equal(paAnnouncement(event+1,event,text),undefined,'stale')
  assert.equal(paAnnouncement(-1,event,text),undefined,'historical')
  assert.equal(paAnnouncement(previous,event,text+'!'),undefined,'noncanonical')
 }
 assert.equal(PA_CAPTIONS[1],'Товарищи, найден правый сапог. Хозяину подойти к штабу на левой ноге.')
})
