import {isSharedDialogueInput,newDialogueEpoch,readDialogueVersion,
 type DialogueVersion,type ResidentSceneWire,type Seat,type SharedDialogueInput} from './shared-dialogue.ts'

type Accepted=
 |{kind:'state';version:DialogueVersion}
 |{kind:'input';input:SharedDialogueInput}
 |{kind:'hello'}

const linkId=(value:unknown):value is string=>typeof value==='string'&&/^[a-zA-Z0-9._-]{1,70}$/.test(value)
function helloNonce(input:unknown){
 if(!input||typeof input!=='object'||!('kind' in input)||input.kind!=='dialogue-hello'||
  !('nonce' in input)||!linkId(input.nonce))return
 return input.nonce
}

/** A reused LAN seat gets a new generation and only accepts state echoed to its own hello. */
export class SharedDialogueLink{
 private seat:Seat
 private epoch:string
 private pairs=0
 private pair?:string
 private recipient?:string
 constructor(seat:Seat,epoch=newDialogueEpoch()){this.seat=seat;this.epoch=epoch}
 guestJoined(){
  if(this.seat===0){this.pair=this.epoch+'.'+(++this.pairs);this.recipient=undefined}
 }
 guestLeft(){this.pair=undefined;this.recipient=undefined}
 hello():ResidentSceneWire|undefined{
  if(this.seat===1)return {kind:'scene-input',channel:'dialogue',input:{kind:'dialogue-hello',nonce:this.epoch}}
 }
 sendState(version:DialogueVersion):ResidentSceneWire|undefined{
  if(this.seat===0&&this.pair&&this.recipient)
   return {kind:'scene-state',channel:'dialogue',pair:this.pair,recipient:this.recipient,...version}
 }
 sendInput(input:SharedDialogueInput):ResidentSceneWire|undefined{
  if(this.seat===1&&this.pair)return {kind:'scene-input',channel:'dialogue',pair:this.pair,input}
 }
 receive(from:number,msg:ResidentSceneWire):Accepted|undefined{
  if(msg.channel!=='dialogue')return
  if(this.seat===0){
   if(from!==1||msg.kind!=='scene-input'||!this.pair)return
   const hello=helloNonce(msg.input)
   if(hello){
    if(this.recipient)return
    this.recipient=hello
    return {kind:'hello'}
   }
   if(this.recipient&&msg.pair===this.pair&&isSharedDialogueInput(msg.input))return {kind:'input',input:msg.input}
   return
  }
  // An old snapshot may cross the host socket after the guest's seat has been reused.
  // Never learn the pair from a snapshot meant for a different connection.
  if(from!==0||msg.kind!=='scene-state'||msg.recipient!==this.epoch||!linkId(msg.pair)||this.pair&&this.pair!==msg.pair)return
  const version=readDialogueVersion(msg)
  if(!version)return
  this.pair=msg.pair
  return {kind:'state',version}
 }
}
