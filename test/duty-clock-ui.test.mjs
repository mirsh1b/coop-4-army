import test from 'node:test'
import assert from 'node:assert/strict'
import {dutyClockLabel,watch} from '../src/drills.ts'
import {initial,tick} from '../src/sim.ts'
import {remaining} from '../src/service.ts'
import {spawn} from '../src/map.ts'

function simulate(s,seconds,onDuty){
 for(let i=0;i<seconds*8;i++)tick(s,.125,spawn,-1,onDuty)
}

test('both seats see the same explanation when the world clock advances without active service',()=>{
 const host=initial()
 simulate(host,30,true)
 const dayClock=host.minutes
 const left=remaining(host)
 const activeLabel=dutyClockLabel(host)
 simulate(host,15,false)
 const guest=JSON.parse(JSON.stringify(host))
 assert(host.minutes>dayClock,'the world clock kept advancing')
 assert.equal(remaining(guest),left,'no active service was added during the idle period')
 assert.equal(dutyClockLabel(guest),activeLabel)
 assert.equal(dutyClockLabel(guest),'Активная служба · осталось 3:30')
 assert.match(dutyClockLabel(host,true),/ждёт действий/)
 assert.doesNotMatch(dutyClockLabel(guest),/ждёт действий/,'guest need not infer host inactivity')
 const html=watch(guest)
 assert.equal(html,watch(host))
 assert.match(html,/id="until">Активная служба · осталось 3:30[\s\S]*?достаточно, чтобы один из вас двигался или выполнял задание[\s\S]*?30 секунд[\s\S]*?часы части идут[\s\S]*?class="courseGrid"/)
 assert.doesNotMatch(html,/ждёт действий/,'initial panel does not assert an unreplicated pause flag')
 simulate(host,2,true)
 assert.equal(dutyClockLabel(host),'Активная служба · осталось 3:28')
})

test('elapsed service, completed certification and final rank have distinct labels',()=>{
 const s=initial()
 simulate(s,240,true)
 assert.equal(dutyClockLabel(s,true),'Активное время отслужено')
 s.service.certified=true
 assert.equal(dutyClockLabel(s,true),'Смена сдана')
 s.rank=10
 assert.equal(dutyClockLabel(s,true),'Свободная служба')
 assert.doesNotMatch(watch(s),/оба бездействуют/)
})
