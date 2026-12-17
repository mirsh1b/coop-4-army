import {serveShift} from './shift.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {apply,candidates,cur,autoCrew,initial,manager,tick,currentJob} from '../src/sim.ts'
import {spawn} from '../src/map.ts'

function run(s,goal){
 for(let j=0;j<52&&s.rank<goal;j++){
  if(cur(s).kind==='duty')serveShift(s)
  const t=cur(s),seq=s.serial
  assert(apply(s,t.kind==='replace'?{type:'replace',seq,id:candidates(s)[0]}:t.kind==='order'?{type:'order',crew:autoCrew(s,t.count),seq}:{type:'advance',seq}))
  for(let k=0;k<700&&currentJob(s);k++)tick(s,.1,spawn)
  assert(!currentJob(s))
 }
 assert.equal(s.rank,goal)
}
test('saved orders resume, trusted appointees can be replaced at the top',()=>{
 const s=initial()
 run(s,7)
 assert(manager(s)!==undefined)
 run(s,10)
 const old=manager(s),id=candidates(s)[0],job=s.soldiers[old].job
 assert(apply(s,{type:'swap',id:old,replace:id}))
 assert(s.soldiers[id].loyal)
 assert.equal(s.soldiers[id].job,job)
 assert.equal(s.soldiers[old].rank,1)
 assert(apply(s,{type:'order',decree:0,crew:[old],seq:s.serial}))
 const saved=JSON.parse(JSON.stringify(s))
 for(let i=0;i<500;i++)tick(saved,.08,spawn)
 assert.equal(saved.jobs.length,0)
 assert.equal(saved.decree,s.decree+1)
})
test('orders respect the shared treasury and the chosen leadership style',()=>{
 const s=initial()
 assert.equal(apply(s,{type:'stance',value:'bonus'}),false)
 run(s,3)
 assert(apply(s,{type:'stance',value:'bonus'}))
 s.rub=1
 const a={type:'order',decree:1,crew:autoCrew(s,2),seq:s.serial}
 assert.equal(apply(s,a),false)
 s.rub=4
 const rep=s.rep
 assert(apply(s,a))
 assert.equal(s.rub,0)
 assert.equal(s.rep,rep+5)
 assert(apply(s,{type:'cancel',index:0}))
 assert(apply(s,{type:'stance',value:'harsh'}))
 assert(apply(s,a))
 assert.equal(s.rep,rep+1)
})
