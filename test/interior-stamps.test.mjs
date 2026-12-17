import test from 'node:test'
import assert from 'node:assert/strict'
import {createDuoStamps} from '../src/interior-stamps.ts'
import {buildings,local,places} from '../src/map.ts'
import {INTERIOR_LAYOUT} from '../src/interior-layout.ts'

function frame(id,rank=1){
 const b=buildings.find(b=>b[0]===id),pair=INTERIOR_LAYOUT[id].pair
 const host={...local(b,...pair.a),slot:0},guest={...local(b,...pair.b),slot:1}
 return {host,guest,pair,base:{host,rank,enabled:true,remotes:[{avatar:guest}]}}
}
function run(driver,input,offset=0){
 return [0,300,600,900,1100,1410].map(now=>driver.tick({...input,now:offset+now})).filter(Boolean)
}

test('a same-pad pair and solo never stamp; distinct pads need continuous dwell and stamp once',()=>{
 const a=createDuoStamps(),{base,host,guest,pair}=frame('store')
 assert.deepEqual(run(a,{...base,remotes:[{avatar:{...host,slot:1}}]}),[])
 assert.deepEqual(run(a,{...base,remotes:[]},2000),[])
 assert.deepEqual(run(a,{...base,remotes:[{avatar:{...guest,slot:0}}]},4000),[])
 for(const now of [6000,6320,6690,7010])assert.equal(a.tick({...base,now}),undefined)
 assert.equal(a.tick({...base,now:7120}),pair.readout)
 assert(a.done('store'))
 assert.deepEqual(run(a,base,8000),[])
})

test('paused scenes, joining back, and delayed frames cannot preload a stamp or resend one',()=>{
 const a=createDuoStamps(),{base,guest,pair}=frame('store')
 assert.deepEqual(run(a,{...base,enabled:false}),[]) // Running shared scene or dialogue.
 assert(!a.done('store'))
 for(const now of [2000,2350,2720])assert.equal(a.tick({...base,now}),undefined)
 a.interrupt() // A seat left. The elapsed hold must not carry over to the next partner.
 assert.equal(a.tick({...base,now:3000}),undefined)
 assert.equal(a.tick({...base,now:3900}),undefined) // Background tab or stalled frame.
 assert.deepEqual(run(a,{...base,remotes:[{avatar:{...guest,...places.yard}}]},5000),[])
 assert.deepEqual(run(a,base,7000),[pair.readout])
 a.interrupt()
 assert.deepEqual(run(a,base,9000),[])
 a.reset() // New session, not a reconnect.
 assert.deepEqual(run(a,base,11000),[pair.readout])
})

test('rank gating and note presentation work without gameplay state or any new packets',()=>{
 const high=frame('estate',7),a=createDuoStamps(),b=createDuoStamps()
 assert.deepEqual(run(a,{...high.base,rank:6}),[])
 assert.deepEqual(run(a,high.base,2400),[high.pair.readout])
 assert(a.done('estate'))
 assert(!a.done('store'))
 b.observe(high.pair.readout)
 assert(b.done('estate'))
 b.observe('Назначено другое поручение')
 assert(!b.done('store'))
 assert.deepEqual(run(b,high.base,4400),[])
})
