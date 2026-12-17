import type {DataConnection,Peer} from 'peerjs'
import type {Action,State} from './sim.ts'
import type {Avatar} from './render.ts'
import {names} from './content.ts'

export type Packet={kind:'active'}|{kind:'move',avatar:Avatar}|{kind:'act',action:Action}|{kind:'chat',text:string,slot?:number}|
 {kind:'sync',avatars:Avatar[],state?:State,actors?:[number,number,number,boolean,State['soldiers'][number]['mode']][]}|{kind:'note',text:string}
export type NetMode='lan'|'online'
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
 return !!a&&Number.isInteger(slot)&&slot>=0&&slot<4&&a.slot===slot&&
 [a.x,a.z,a.eye,a.yaw,a.pitch].every(Number.isFinite)&&Math.abs(a.x)<=49&&Math.abs(a.z)<=41&&a.eye>=1&&a.eye<=3.5&&
 typeof a.tool==='string'&&a.tool.length<60&&typeof a.walk==='boolean'&&typeof a.sprint==='boolean'
}
export function guestName(i:number){return names[i]||'Боец'}
export class Room {
 slot=-1
 code:string
 host:boolean
 type:NetMode
 io:Events
 private stopped=false
 private timer=0
 private ws?:WebSocket
 private peer?:Peer
 private wires=new Map<number,DataConnection>()
 constructor(type:NetMode,join:string,io:Events){
  this.host=!join;this.code=join||generate()
  this.type=type;this.io=io
  this.timer=window.setTimeout(()=>this.fail('Нет ответа. Проверь код и сеть. Для одной сети доступен режим LAN.'),24000)
  if(type==='lan')this.local()
  else this.online().catch(()=>this.fail('Не удалось запустить прямое подключение.'))
 }
 get link(){return location.href.split('#')[0]+'#'+this.type+'='+this.code}
 private ready(id:number){
  if(this.stopped)return
  clearTimeout(this.timer);this.slot=id;this.io.ready(id)
 }
 private fail(reason:string,kind:RoomEndKind='error'){
  if(this.stopped)return
  this.close();this.io.end(reason,kind)
 }
 private local(){
  const url=new URL('/room',location.href);url.protocol=url.protocol==='https:'?'wss:':'ws:'
  const ws=this.ws=new WebSocket(url)
  ws.onopen=()=>ws.send(JSON.stringify({code:this.code,host:this.host}))
  ws.onmessage=e=>{
   if(this.stopped)return
   const msg=JSON.parse(e.data)
   if(msg.slot!==undefined)this.ready(msg.slot)
   else if(msg.join)this.io.join(msg.join)
   else if(msg.left)this.io.left(msg.left)
   else this.io.data(msg.from,msg.data)
  }
  ws.onclose=e=>{
   if(e.code===4005){this.fail('Ведущий вышел из игры.','host-left');return}
   this.fail(({4001:'Код уже занят.',4002:'Комната не найдена.',4004:'Комната заполнена.'} as Record<number,string>)[e.code]||'Нет подключения к серверу LAN. Запусти игру через сервер или выбери интернет.')
  }
 }
 private async online(){
  const {Peer}=await import('peerjs')
  if(this.stopped)return
  const prefix='army404-v2-'
  const peer=this.peer=new Peer(this.host?prefix+this.code:prefix+generate()+'-'+generate(),{debug:0})
  peer.on('open',()=>{
   if(this.stopped||this.slot!==-1)return
   if(this.host)this.ready(0)
   else this.attach(peer.connect(prefix+this.code,{reliable:true}),0)
  })
  peer.on('connection',conn=>{
   if(!this.host||this.stopped||this.wires.size>=3){conn.on('open',()=>{conn.send({full:true});setTimeout(()=>conn.close(),350)});return}
   let id=1;while(this.wires.has(id))id++
   this.attach(conn,id)
  })
  peer.on('error',e=>{
   if(this.slot!==-1&&this.host&&e.type!=='server-error')return
   this.fail(e.type==='peer-unavailable'?'Комната не найдена. Проверь код.':'Нет связи с PeerJS. Попробуй LAN или другую сеть.')
  })
  peer.on('disconnected',()=>{
   if(this.stopped||peer.destroyed)return
   window.setTimeout(()=>{if(!this.stopped&&peer.disconnected&&!peer.destroyed)peer.reconnect()},1500)
  })
 }
 private attach(conn:DataConnection,id:number){
  this.wires.set(id,conn)
  let lastSeen=Date.now()
  const pulse=window.setInterval(()=>{
   if(!conn.open)return
   if(Date.now()-lastSeen>18000){gone();conn.close();return}
   if(conn.dataChannel.bufferedAmount<64000)conn.send({pulse:true})
  },2500)
  const timeout=setTimeout(()=>{if(!conn.open){conn.close();gone()}},20000)
  const gone=()=>{
   clearInterval(pulse);clearTimeout(timeout)
   if(this.stopped||this.wires.get(id)!==conn)return
   this.wires.delete(id)
   if(id)this.io.left(id)
   else this.fail('Связь с ведущим прервалась.',this.slot===-1?'error':'host-lost')
  }
  conn.on('open',()=>{
   clearTimeout(timeout)
   lastSeen=Date.now()
   conn.dataChannel.addEventListener('close',gone)
   if(id){conn.send({slot:id});this.io.join(id)}
  })
  conn.on('data',v=>{
   if(this.stopped||this.wires.get(id)!==conn||!v||typeof v!=='object')return
   lastSeen=Date.now()
   if('pulse' in v)return
   if(!id&&'full' in v){this.fail('Комната заполнена.');return}
   if(!id&&this.slot<0&&'slot' in v&&[1,2,3].includes(Number(v.slot)))this.ready(Number(v.slot))
   else this.io.data(id,v as Packet)
  })
  conn.on('error',gone);conn.on('close',gone)
 }
 send(data:Packet,to=0){
  if(this.stopped||this.slot<0)return
  const low=data.kind==='move'||data.kind==='sync'&&!data.state
  if(this.ws?.readyState===WebSocket.OPEN&&(!low||this.ws.bufferedAmount<64000))this.ws.send(JSON.stringify({to,data}))
  for(const [id,conn] of this.wires)if(conn.open&&(!to||id===to)&&(!low||conn.dataChannel.bufferedAmount<64000))conn.send(data)
 }
 close(){
  if(this.stopped)return
  this.stopped=true;clearTimeout(this.timer)
  this.ws?.close();this.peer?.destroy();this.wires.clear()
 }
}
