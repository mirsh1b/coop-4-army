import type {Action,State} from './sim.ts'
import type {Avatar} from './render.ts'
import {names} from './content.ts'
import type {ResidentSceneWire} from './shared-dialogue.ts'

import type {AlarmPacket} from './base-alarm.ts'

export type Packet=AlarmPacket|ResidentSceneWire|{kind:'active'}|{kind:'move',avatar:Avatar}|{kind:'act',action:Action}|{kind:'chat',text:string,slot?:number}|
 {kind:'sync',avatars:Avatar[],state?:State,actors?:[number,number,number,boolean,State['soldiers'][number]['mode']][]}|{kind:'note',text:string}
export type NetMode='lan'
export const LAN_VERSION=3
export const ROOM_SEATS=2
export const ROOM_CODE=/^[A-HJ-NP-Z2-9]{7}$/
export type RoomEndKind='error'|'host-left'|'host-lost'
type Events={
 ready:(slot:number)=>void
 join:(slot:number)=>void
 left:(slot:number)=>void
 data:(slot:number,msg:Packet)=>void
 end:(reason:string,kind:RoomEndKind)=>void
}
export function generate(){
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 return Array.from(crypto.getRandomValues(new Uint8Array(7)),v=>alphabet[v%alphabet.length]).join('')
}
export function validAvatar(a:Avatar,slot:number){
 return !!a&&Number.isInteger(slot)&&slot>=0&&slot<ROOM_SEATS&&a.slot===slot&&
 [a.x,a.z,a.eye,a.yaw,a.pitch].every(Number.isFinite)&&Math.abs(a.x)<=49&&Math.abs(a.z)<=41&&a.eye>=1&&a.eye<=3.5&&
 typeof a.tool==='string'&&a.tool.length<60&&typeof a.walk==='boolean'&&typeof a.sprint==='boolean'
}
export function guestName(i:number){return names[i]||'Боец'}
export class Room {
 slot=-1
 readonly code:string
 readonly host:boolean
 readonly type:NetMode
 private readonly io:Events
 private stopped=false
 private timer=0
 private peer?:number
 private ws?:WebSocket
 constructor(type:NetMode,join:string,io:Events){
  this.host=!join;this.code=join||generate();this.type=type;this.io=io
  this.timer=window.setTimeout(()=>this.fail('Сервер LAN не ответил. Проверьте адрес ведущего и Radmin VPN.'),12000)
  // Delay even a synchronous WebSocket error until the caller has stored this Room.
  queueMicrotask(()=>this.local())
 }
 get address(){
  const url=new URL(location.href);url.search='';url.hash=''
  return url.href
 }
 get link(){return this.address+'#lan='+this.code}
 private ready(id:number){
  if(this.stopped)return
  clearTimeout(this.timer);this.slot=id;this.io.ready(id)
 }
 private fail(reason:string,kind:RoomEndKind='error'){
  if(this.stopped)return
  this.close();this.io.end(reason,kind)
 }
 private local(){
  if(this.stopped)return
  try{
   const url=new URL('/room',location.href)
   url.protocol=url.protocol==='https:'?'wss:':'ws:'
   const ws=this.ws=new WebSocket(url)
   ws.onopen=()=>ws.send(JSON.stringify({version:LAN_VERSION,code:this.code,host:this.host}))
   ws.onmessage=e=>{
    if(this.stopped)return
    let msg
    try{msg=JSON.parse(String(e.data))}catch{return}
    if(!msg||typeof msg!=='object')return
    const hasPeer=Number.isSafeInteger(msg.peer)&&msg.peer>0
    if(this.slot<0){
     if(this.host&&msg.slot===0)this.ready(0)
     else if(!this.host&&msg.slot===1&&hasPeer){this.peer=msg.peer;this.ready(1)}
     return
    }
    if(this.host&&msg.join===1&&hasPeer){
     this.peer=msg.peer;this.io.join(1)
    }else if(this.host&&msg.left===1&&hasPeer&&msg.peer===this.peer){
     this.peer=undefined;this.io.left(1)
    }else if(hasPeer&&msg.peer===this.peer&&msg.from===(this.host?1:0)&&msg.data&&typeof msg.data==='object'){
     this.io.data(msg.from,msg.data)
    }
   }
   ws.onclose=e=>{
    if(e.code===4005){this.fail('Ведущий вышел из игры.','host-left');return}
    const reasons:Record<number,string>={
     4001:'Этот код уже занят. Создайте комнату снова.',
     4002:'Комната не найдена.',
     4004:'В комнате уже есть ведущий и напарник.',
     4006:'Версии игры не совпадают. Откройте свежую сборку по адресу ведущего.'
    }
    const joined=this.slot>=0
    this.fail(reasons[e.code]||(joined?'Связь с сервером LAN прервалась.':'Нет связи с сервером LAN. Проверьте адрес ведущего и Radmin VPN.'),joined&&!this.host?'host-lost':'error')
   }
  }catch{this.fail('Не удалось открыть сервер LAN. Откройте адрес из окна запуска ведущего.')}
 }
 send(data:Packet,to=0,low=data.kind==='move'||data.kind==='sync'&&!data.state){
  if(this.stopped||this.slot<0||this.peer===undefined)return
  if(this.ws?.readyState===WebSocket.OPEN&&(!low||this.ws.bufferedAmount<64000))this.ws.send(JSON.stringify({to,peer:this.peer,data}))
 }
 close(){
  if(this.stopped)return
  this.stopped=true;this.peer=undefined;clearTimeout(this.timer)
  this.ws?.close()
 }
}
