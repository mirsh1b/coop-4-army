import {clock,spawn,type Point} from './map.ts'

export const ALARM_BADGE='Спасатели бумажных уток'
export const byAlarmDesk=(p:Point)=>Math.hypot(p.x-spawn.x,p.z-spawn.z)<5.5
export const alarmSteps=[
 {npc:'Дежурный Криворучко',line:'На плацу бумажный потоп! Сортировщик ожил и гонит оригами в водосток. Сверьте друг другу значки!',moves:['Корзина','Сачок']},
 {npc:'Тётя Зина',line:'Они научились плавать по чаю. Ловите тех, кто плывёт за печатью!',moves:['Поднос','Кружка']},
 {npc:'Дежурный Криворучко',line:'Вот почему смета не сходилась: главный утёнок — это наш пропавший отчёт. Несите его в сушилку!',moves:['Полка','Сушилка']},
] as const
export const alarmSymbols=['Круг','Треугольник','Звезда'] as const
export type AlarmSeat=0|1
type Phase='ready'|'rush'|'won'|'stopped'
export type AlarmState={id:string;phase:Phase;round:number;seats:[boolean,boolean];clued:[boolean,boolean];miss:[number,number];codes:number[];revision:number;ms:number}
export type AlarmInput={op:'offer'}|{op:'ready'|'stop';id:string}|{op:'hint';id:string;round:number}|{op:'pick';id:string;round:number;symbol:number}
export type AlarmPacket={kind:'alarm-input';input:AlarmInput}|{kind:'alarm-state';state:AlarmState}

const validSymbol=(n:unknown):n is number=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<3
const validID=(s:unknown):s is string=>typeof s==='string'&&/^[a-f0-9]{24}$/.test(s)
export function alarmPacketState(value:unknown):value is AlarmState{
 if(!value||typeof value!=='object')return false
 const a=value as AlarmState
 return validID(a.id)&&['ready','rush','won','stopped'].includes(a.phase)&&Number.isSafeInteger(a.revision)&&a.revision>0&&
 validSymbol(a.round)&&Array.isArray(a.codes)&&a.codes.length===6&&[...a.codes].every(validSymbol)&&
 Array.isArray(a.seats)&&a.seats.length===2&&[...a.seats].every(x=>typeof x==='boolean')&&
 Array.isArray(a.clued)&&a.clued.length===2&&[...a.clued].every(x=>typeof x==='boolean')&&
 Array.isArray(a.miss)&&a.miss.length===2&&[...a.miss].every(x=>Number.isSafeInteger(x)&&x>=0)&&
 Number.isFinite(a.ms)&&a.ms>=0&&a.ms<=48000
}
export function grantAlarmBadge(state:{medals:string[];log:string[];minutes:number}){
 if(state.medals.includes(ALARM_BADGE))return false
 state.medals.push(ALARM_BADGE)
 state.log.unshift(clock(state.minutes)+'   ★ '+ALARM_BADGE)
 state.log.length=Math.min(25,state.log.length)
 return true
}
export class BaseAlarmHost{
 private value:AlarmState|undefined
 private expiry=0
 private offeredAt=-Infinity
 private lastMiss:[number,number]=[-Infinity,-Infinity]
 get active(){return this.value?.phase==='ready'||this.value?.phase==='rush'}
 get canOffer(){return !this.active}
 offer(id:string,codes:number[],now:number){
  if(!this.canOffer||now-this.offeredAt<5000||!validID(id)||codes.length!==6||![...codes].every(validSymbol))return
  this.lastMiss=[-Infinity,-Infinity]
  this.offeredAt=now;this.expiry=now+20000
  this.value={id,codes:[...codes],phase:'ready',round:0,seats:[false,false],clued:[false,false],miss:[0,0],revision:1,ms:20000}
  return this.snapshot(now)
 }
 snapshot(now:number){
  const a=this.value
  return a?{...a,codes:[...a.codes],seats:[...a.seats] as [boolean,boolean],
   clued:[...a.clued] as [boolean,boolean],miss:[...a.miss] as [number,number],ms:this.active?Math.max(0,this.expiry-now):0}:undefined
 }
 private change(now:number){
  this.value!.revision++
  return this.snapshot(now)
 }
 stop(now:number){
  if(!this.active)return
  this.value!.phase='stopped'
  return this.change(now)
 }
 tick(now:number){if(this.active&&now>=this.expiry)return this.stop(now)}
 input(seat:AlarmSeat,input:unknown,now:number){
  const a=this.value
  if(!a||!this.active||!input||typeof input!=='object'||(seat!==0&&seat!==1))return
  const i=input as AlarmInput
  if(!('id' in i)||i.id!==a.id)return
  if(now>=this.expiry)return this.stop(now)
  if(i.op==='stop')return this.stop(now)
  if(a.phase==='ready'&&i.op==='ready'&&!a.seats[seat]){
   a.seats[seat]=true
   if(a.seats.every(Boolean)){a.phase='rush';a.seats=[false,false];this.expiry=now+48000}
   return this.change(now)
  }
  if(a.phase!=='rush'||!('round' in i)||i.round!==a.round)return
  const other=seat===0?1:0
  if(i.op==='hint'&&!a.clued[seat]){a.clued[seat]=true;return this.change(now)}
  if(i.op!=='pick'||!a.clued[other]||a.seats[seat]||!validSymbol(i.symbol))return
  if(i.symbol!==a.codes[a.round*2+seat]){
   if(now-this.lastMiss[seat]<450)return
   this.lastMiss[seat]=now;a.miss[seat]++
   return this.change(now)
  }
  a.seats[seat]=true
  if(a.seats.every(Boolean)){
   if(a.round===2)a.phase='won'
   else{a.round++;a.seats=[false,false];a.clued=[false,false];a.miss=[0,0]}
  }
  return this.change(now)
 }
}
export function newerAlarmState(previous:AlarmState|undefined,next:AlarmState){
 return previous?.id===next.id?next.revision>previous.revision:next.phase==='ready'&&next.revision===1&&(!previous||['won','stopped'].includes(previous.phase))
}
export function alarmChime(ctx:AudioContext|undefined,enabled:boolean,resolved:boolean){
 if(!ctx||ctx.state!=='running'||!enabled)return
 const notes=resolved?[494,622,740]:[740,466,622]
 for(const [i,note] of notes.entries()){
  const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.11
  osc.type='sine';osc.frequency.value=note
  if(!resolved)osc.frequency.exponentialRampToValueAtTime(note*.72,t+.12)
  gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.03)
  gain.gain.exponentialRampToValueAtTime(.001,t+.16)
  osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.17)
 }
}
