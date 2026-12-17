import test from 'node:test'
import assert from 'node:assert/strict'
import {chartGoal} from '../src/chart.ts'
import {mapDraw,objective} from '../src/design.ts'
import {journal} from '../src/panels.ts'
import {places,spawn} from '../src/map.ts'
import {initial} from '../src/sim.ts'

test('journal and chart follow the current task, independently of a patrol waypoint',()=>{
 const s=initial()
 s.service.patrol=['yard']
 assert.equal(objective(s),places.yard)
 assert.equal(chartGoal(s).point,s.soldiers[0])
 assert.match(chartGoal(s).label,/Представься сержанту/)
 assert.match(journal(s),/data-a="map"[^>]*>.*Показать цель на карте • M/)
 s.step=2
 assert.equal(chartGoal(s).point,places.sink)
})

test('chart does not substitute a waypoint for text-only, missing or restricted goals',()=>{
 const s=initial()
 s.step=4
 assert.equal(chartGoal(s).point,undefined)
 assert.match(chartGoal(s).label,/Закрой смену.*Отметки на карте нет/)
 s.rank=7;s.step=2;s.service.certified=true
 assert.equal(chartGoal(s).point,undefined)
 assert.match(chartGoal(s).label,/Подписать акт конфискации.*Отметки на карте нет/)
 s.rank=1;s.step=0
 s.soldiers[0]={...s.soldiers[0],x:0,z:-30}
 assert.equal(chartGoal(s).point,undefined)
 assert.match(chartGoal(s).label,/нужен допуск/)
 s.soldiers=[]
 assert.match(chartGoal(s).label,/Местоположение не указано/)
 s.rank=10
 assert.deepEqual(chartGoal(s),{label:'Текущей цели нет.'})
})

test('chart shows distinct shape and text markers and omits the goal marker on fallback',()=>{
 const s=initial(), calls=[]
 const g=new Proxy({},{
  get:(o,k)=>k in o?o[k]:(...args)=>{calls.push([k,...args])}
 })
 const canvas={width:1100,height:850,getContext:()=>g}
 const draw=point=>mapDraw(canvas,s,{...spawn,yaw:0},[],true,point)
 draw(chartGoal(s).point)
 assert(calls.some(([type,t])=>type==='fillText'&&t==='ВЫ ЗДЕСЬ'))
 assert(calls.some(([type,t])=>type==='fillText'&&t==='ТЕКУЩАЯ ЦЕЛЬ'))
 assert(calls.some(([type,x,z,w,d])=>type==='strokeRect'&&x===-2.6&&z===-2.6&&w===5.2&&d===5.2))
 assert(calls.some(([type,x,z])=>type==='moveTo'&&x===0&&z===-2.46))
 calls.length=0
 draw(null)
 assert(calls.some(([type,t])=>type==='fillText'&&t==='ВЫ ЗДЕСЬ'))
 assert(!calls.some(([type,t])=>type==='fillText'&&t==='ТЕКУЩАЯ ЦЕЛЬ'))
})

test('charts keep the building label but hide occupancy and goals inside rank-locked rooms',()=>{
 const s=initial(), calls=[]
 const g=new Proxy({},{
  get:(o,k)=>k in o?o[k]:(...args)=>{calls.push([k,...args])}
 })
 const canvas={width:1100,height:850,getContext:()=>g}
 const hidden={x:0,z:-30}
 s.soldiers[0]={...s.soldiers[0],...hidden}
 const p={...spawn,yaw:0}
 const guests=[{name:'Напарник',avatar:{...hidden,slot:1}}]
 for(const big of [false,true]){
  calls.length=0
  mapDraw(canvas,s,p,guests,big,hidden)
  assert(!calls.some(([type,x,z])=>type==='arc'&&x===hidden.x&&z===hidden.z))
  assert(!calls.some(([type,x,z,w,d])=>type==='strokeRect'&&x===-2.6&&z===-2.6&&w===5.2&&d===5.2))
  if(big)assert(calls.some(([type,text])=>type==='fillText'&&text==='ШТАБ'))
 }
 s.rank=8
 calls.length=0
 mapDraw(canvas,s,p,guests,true,hidden)
 assert(calls.some(([type,x,z])=>type==='arc'&&x===hidden.x&&z===hidden.z))
 assert(calls.some(([type,x,z,w,d])=>type==='strokeRect'&&x===-2.6&&z===-2.6&&w===5.2&&d===5.2))
})
