import {cutsceneAt,CutsceneHost,acceptCutsceneVersion,emptyCutsceneVersion,isCutsceneInput,isCutsceneSnapshot,
 type CutsceneEndReason,type CutsceneInput,type CutsceneSnapshot,type CutsceneVersion} from './cutscene.ts'
import type {CutsceneId} from './cutscene-content.ts'
import type {ResidentSceneWire,Seat} from './shared-dialogue.ts'

type SessionIO={
 send:(wire:ResidentSceneWire,to?:Seat)=>void;
 show:(scene:CutsceneSnapshot,seat:Seat,now:number)=>void;
 hide:(reason?:CutsceneEndReason)=>void;
}

export class CutsceneSession{
 private host=new CutsceneHost()
 private remote=emptyCutsceneVersion()
 private pending:{id:CutsceneId;serial:number}|null=null
 private shown:CutsceneSnapshot|null=null
 private io:SessionIO
 constructor(io:SessionIO){this.io=io}
 get active(){return this.shown!==null}
 queue(serial:number){
  const id=cutsceneAt(serial)
  if(id)this.pending={id,serial}
 }
 tick(now:number,serial:number,paired:boolean,free:boolean){
  if(this.host.active&&!paired){this.disconnect(true,serial,now);return}
  if(this.pending&&this.pending.serial!==serial)this.pending=null
  if(this.pending&&paired&&free&&!this.host.active){
   const next=this.host.start(this.pending.id,now)
   this.pending=null
   if(next)this.publish(next,now)
   return
  }
  const next=this.host.tick(now)
  if(next)this.publish(next,now)
 }
 submit(input:CutsceneInput,seat:Seat,now:number){
  if(this.shown?.id!==input.id)return
  if(seat===1){this.io.send({kind:'scene-input',channel:'cutscene',input},0);return}
  const next=this.host.input(0,input,now)
  if(next)this.publish(next,now)
 }
 receive(from:number,wire:ResidentSceneWire,seat:Seat,paired:boolean,now:number){
  if(wire.channel!=='cutscene')return
  if(seat===1){
   if(from!==0||wire.kind!=='scene-state')return
   const next=acceptCutsceneVersion(this.remote,wire.revision,wire.scene)
   if(next){this.remote=next;this.present(next,1,now)}
  }else if(from===1&&paired&&wire.kind==='scene-input'&&isCutsceneInput(wire.input)){
   const next=this.host.input(1,wire.input,now)
   if(next)this.publish(next,now)
  }
 }
 leaveLocal(seat:Seat,closeRoom:()=>void){
  if(seat!==1||!this.active)return false
  // Local escape only: don't broadcast a skip/choice and don't wait for an ACK.
  this.reset();closeRoom()
  return true
 }
 disconnect(reoffer:boolean,serial:number,now:number){
  const scene=this.host.current.scene
  if(reoffer&&isCutsceneSnapshot(scene)&&cutsceneAt(serial)===scene.sceneId)this.pending={id:scene.sceneId,serial}
  const end=this.host.close('disconnect')
  if(end)this.publish(end,now)
 }
 reset(){
  this.host=new CutsceneHost()
  this.remote=emptyCutsceneVersion();this.pending=null
  if(this.shown){this.shown=null;this.io.hide()}
 }
 private publish(version:CutsceneVersion,now:number){
  this.present(version,0,now)
  this.io.send(this.host.packet(version),1)
 }
 private present(version:CutsceneVersion,seat:Seat,now:number){
  const scene=version.scene
  if(isCutsceneSnapshot(scene)){
   this.shown=scene;this.io.show(scene,seat,now)
  }else if(this.shown){
   this.shown=null;this.io.hide(scene?.reason)
  }
 }
}
