import test from 'node:test'
import assert from 'node:assert/strict'
import {checkpointCheck as notes} from '../src/checkpoint-layout.ts'
import {atCheckpointDesk,createCheckpointInspection} from '../src/checkpoint-inspection.ts'
import {blocked,gate,local,places,roomAt} from '../src/map.ts'

const person=(slot,point,eye=1.69,pitch=0)=>Object.freeze({slot,...point,eye,pitch})
const a=local(gate,...notes.a),b=local(gate,...notes.b)
const host=person(0,a),guest=person(1,b,1.58),crouch=person(1,b,1.119),look=person(1,b,1.58,-.63)
const visiting=person(1,places.yard,1.58),away=person(0,places.yard)
const frame=(other=guest,enabled=true,leader=host)=>Object.freeze({host:leader,remotes:Object.freeze([{avatar:other}]),enabled})

test('the checkpoint has two walkable places outside the original arrival conversation',()=>{
 assert.equal(roomAt(a),gate)
 assert.equal(roomAt(b),gate)
 assert(!blocked(a,1)&&!blocked(b,1))
 assert(atCheckpointDesk(host))
 assert.equal(atCheckpointDesk(away),false)
 assert.equal(atCheckpointDesk(person(0,places.start)),false)
 assert.equal(atCheckpointDesk(guest),false)
 assert.match(createCheckpointInspection().prompt(guest).key,/Ctrl \/ ↓/)
})

test('E alone and a guest stance alone do not finish; a new crouch from the right pad finishes once',()=>{
 const state=createCheckpointInspection()
 assert.equal(state.tick(frame(crouch)),undefined)
 assert.equal(state.toggle(frame()),notes.open)
 assert.equal(state.tick(frame()),undefined)
 assert.equal(state.tick(frame()),undefined)
 assert.equal(state.tick(frame(crouch)),notes.done)
 assert.equal(state.tick(frame(crouch)),undefined)
 assert.equal(state.toggle(frame()),undefined)
 assert.equal(state.prompt(host).title,'✓ Нижняя строка сверена')
})

test('already lowered poses cannot be preloaded; looking down is a keyboard-accessible alternative',()=>{
 const state=createCheckpointInspection()
 assert.equal(state.toggle(frame(look)),notes.open)
 assert.equal(state.tick(frame(look)),undefined)
 assert.equal(state.tick(frame(crouch)),undefined)
 assert.equal(state.tick(frame()),undefined)
 assert.equal(state.tick(frame(look)),notes.done)
})

test('cancel, walking off either mark and shared scenes require a new explicit start',()=>{
 const x=createCheckpointInspection()
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.toggle(frame()),notes.cancel)
 assert.equal(x.tick(frame(crouch)),undefined)
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.tick(frame(visiting)),notes.cancel)
 assert.equal(x.tick(frame(crouch)),undefined)
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.tick(frame(crouch,true,away)),notes.cancel)
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.tick(frame(crouch,false)),undefined)
 assert.equal(x.tick(frame(crouch)),undefined)
 assert.equal(x.toggle(frame(crouch,false)),undefined)
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.tick(frame(crouch)),notes.done)
})

test('disconnect clears an unfinished form, not a result; the next room may start fresh',()=>{
 const x=createCheckpointInspection(),remote=createCheckpointInspection()
 assert.equal(x.toggle(frame()),notes.open)
 x.interrupt()
 assert.equal(x.tick(frame(crouch)),undefined)
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.tick(frame(crouch)),notes.done)
 x.interrupt()
 assert.equal(x.tick(frame(crouch)),undefined)
 assert.equal(x.toggle(frame()),undefined)
 remote.observe('Другая запись мира')
 assert.equal(remote.prompt(guest).key,'Ctrl / ↓')
 remote.observe(notes.done)
 assert.equal(remote.prompt(guest).key,'')
 assert.equal(remote.prompt(guest).title,'✓ Нижняя строка сверена')
 x.reset()
 assert.equal(x.toggle(frame()),notes.open)
 assert.equal(x.tick(frame(look)),notes.done)
})
