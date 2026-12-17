import test from 'node:test'
import assert from 'node:assert/strict'
import {ALARM_BADGE,BaseAlarmHost,alarmPacketState,byAlarmDesk,grantAlarmBadge,newerAlarmState} from '../src/base-alarm.ts'
import {initial} from '../src/sim.ts'
import {readCareer,writeCareer} from '../src/career-store.ts'
import {spawn} from '../src/map.ts'

const id='4040abcd12344040abcd1234',codes=[0,1,1,2,2,0]
const ready={op:'ready',id}
const hint=round=>({op:'hint',id,round})
const pick=(round,symbol)=>({op:'pick',id,round,symbol})
test('paired alarm requires both accepts, shared hints, and both matching actions per round',()=>{
 const h=new BaseAlarmHost()
 const initial=h.offer(id,codes,0)
 assert.equal(initial.phase,'ready');assert.equal(h.offer(id,codes,20),undefined)
 assert.deepEqual(h.input(1,ready,30).seats,[false,true]);assert.equal(h.input(1,ready,40),undefined)
 assert.equal(h.input(0,ready,50).phase,'rush')
 assert.equal(h.input(0,pick(0,0),60),undefined)
 for(let r=0;r<3;r++){
  assert.equal(h.input(0,hint(r),100+r*1000).clued[0],true)
  assert.equal(h.input(1,hint(r),110+r*1000).clued[1],true)
  assert.equal(h.input(1,pick(r,(codes[r*2+1]+1)%3),150+r*1000).miss[1],1)
  assert.deepEqual(h.input(1,pick(r,codes[r*2+1]),200+r*1000).seats,[false,true])
  assert.equal(h.input(1,pick(r,codes[r*2+1]),210+r*1000),undefined)
  const next=h.input(0,pick(r,codes[r*2]),240+r*1000)
  assert.equal(next.phase,r===2?'won':'rush');assert.equal(alarmPacketState(next),true)
  if(r<2)assert.equal(h.input(0,pick(r,codes[r*2]),250+r*1000),undefined)
 }
 assert.equal(h.active,false);assert.equal(h.stop(7000),undefined)
})
test('timeouts and disconnect cancel without a win, and stale inputs do not mutate a new offer',()=>{
 const h=new BaseAlarmHost()
 h.offer(id,codes,0);h.input(0,ready,10)
 assert.equal(h.tick(20000).phase,'stopped')
 const nextId='111111111111111111111111'
 const next=h.offer(nextId,codes,20001)
 assert.equal(newerAlarmState(undefined,next),true)
 assert.equal(newerAlarmState(next,next),false)
 assert.equal(alarmPacketState({...next,codes:[0,1]}),false)
 assert.equal(h.input(1,ready,20002),undefined)
 h.input(0,{op:'ready',id:nextId},20003);h.input(1,{op:'ready',id:nextId},20004)
 assert.equal(h.stop(20005).phase,'stopped');assert.equal(h.tick(70000),undefined)
})
test('one badge persists through the existing career save and leaves campaign counters alone',()=>{
 assert.equal(byAlarmDesk(spawn),true);assert.equal(byAlarmDesk({x:0,z:0}),false)
 const s=initial(),p={...spawn,x:0,z:31,yaw:0,pitch:0}
 const disk=new Map(),storage={getItem:k=>disk.get(k),setItem:(k,v)=>disk.set(k,v)}
 writeCareer(storage,{s,p})
 const legacy=readCareer(storage)
 assert.equal(grantAlarmBadge(legacy.s),true)
 writeCareer(storage,legacy)
 const rejoined=readCareer(storage).s
 assert.equal(grantAlarmBadge(rejoined),false)
 assert.deepEqual(rejoined.medals,[ALARM_BADGE])
 assert.equal(rejoined.log.length,1)
 assert.equal(rejoined.rank,s.rank);assert.equal(rejoined.rub,s.rub);assert.equal(rejoined.serial,s.serial)
})
