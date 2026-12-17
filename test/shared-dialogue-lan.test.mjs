import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {setTimeout as delay} from 'node:timers/promises'
import {WebSocket} from 'ws'
import {createGameServer} from '../server.mjs'
import {Room} from '../src/net.ts'
import {DIALOGUE_WINDOW_MS,SharedDialogueHost,acceptDialogueVersion,emptyDialogueVersion} from '../src/shared-dialogue.ts'
import {CutsceneSession} from '../src/cutscene-session.ts'
import {cutsceneFrame} from '../src/cutscene.ts'
import {SharedDialogueLink} from '../src/shared-dialogue-link.ts'
import {prepareSharedDialogue,requiresSharedVote} from '../src/shared-dialogue-game.ts'
import {sharedDialogueMarkup} from '../src/shared-dialogue-ui.ts'
import {apply,cur,initial,tick} from '../src/sim.ts'
import {availableErrandChoices,currentRankErrand} from '../src/rank-errands.ts'
import {spawn} from '../src/map.ts'
import {journal} from '../src/panels.ts'
import {reportId} from '../src/service.ts'

async function waitFor(fn,what){
 const deadline=Date.now()+2500
 do{
  const result=fn()
  if(result)return result
  await delay(6)
 }while(Date.now()<deadline)
 assert.fail('Timed out waiting for '+what)
}

test('two actual LAN Room clients sequence dialogue, cutscenes, reports, and recover from closed windows', {timeout:14000}, async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const original={window:globalThis.window,location:globalThis.location,WebSocket:globalThis.WebSocket}
 globalThis.window={setTimeout}
 globalThis.location=new URL('http://127.0.0.1:'+server.address().port)
 globalThis.WebSocket=WebSocket
 const rooms=[]
 t.after(async()=>{
  for(const room of rooms)room.close()
  Object.assign(globalThis,original)
  await new Promise(resolve=>server.close(resolve))
 })
 const game=initial(), authority=new SharedDialogueHost('match')
 const hostLink=new SharedDialogueLink(0,'pair')
 let joined=false,processed=0,applied=0,now=100,declinedErrand
 let hostScene=null,hostSceneEnd
 const hostCine=new CutsceneSession({
  send:(packet,to)=>host.send(packet,to),
  show:(scene,seat)=>{assert.equal(seat,0);hostScene=scene},
  hide:reason=>{hostScene=null;hostSceneEnd=reason}
 })
 const command=(scene,kind,choice)=>({id:scene.id,step:scene.step,kind,choice})
 const showNewScene=free=>hostCine.tick(now,game.serial,joined,free)
 function publish(toGuestOnly=false){
  const version={...authority.current,declinedErrand}
  if(toGuestOnly&&version.scene?.phase!=='voting')version.scene=null
  const packet=hostLink.sendState(version)
  if(packet)host.send(packet,1)
 }
 function input(seat,message){
  if(!joined||hostCine.active)return
  if(message.kind==='dialogue-open'){
   if(!authority.acceptOpen(seat,message.attempt)||
    message.source==='errand'&&message.window===declinedErrand)return
   // The live UI supplies the NPC found by the host's line-of-sight guard.
   const prepared=prepareSharedDialogue(game,message,message.npc,'')
   if('error' in prepared)return
   if(authority.open(seat,prepared.draft,now,choice=>{
    const action=prepared.readAction(game,choice)
    if(action==='decline'){declinedErrand=message.window;return true}
    const serial=game.serial
    if(!action||!apply(game,action,seat))return false
    if(game.serial!==serial)hostCine.queue(game.serial)
    applied++
    return true
   }))publish()
  }else if(message.kind==='dialogue-vote'){
   if(authority.vote(seat,message.id,message.choice,now))publish()
  }else if(authority.cancel('cancelled',message.id))publish()
 }
 const host=new Room('lan','',{
  ready(){},join(id){if(id===1){joined=true;hostLink.guestJoined();authority.resetGuest()}},
  left(id){if(id===1){joined=false;hostLink.guestLeft();authority.cancel('guest-left');hostCine.disconnect(true,game.serial,now)}},
  data(id,packet){
   processed++
   if(packet.channel==='cutscene'){hostCine.receive(id,packet,0,joined,now);return}
   const accepted=hostLink.receive(id,packet)
   if(accepted?.kind==='hello')publish(true)
   else if(accepted?.kind==='input')input(1,accepted.input)
  },
  end(){}
 })
 rooms.push(host)
 await waitFor(()=>host.slot===0,'host assigned seat 0')
 input(0,{kind:'dialogue-open',source:'talk',serial:game.serial,attempt:1,npc:cur(game).target})
 assert.equal(authority.current.scene,null,'a host-only lobby cannot start a ballot')
 hostCine.queue(1)
 hostCine.tick(now,1,false,true)
 assert.equal(hostScene,null,'a host-only lobby cannot start a queued scene')
 async function visitor(){
  const link=new SharedDialogueLink(1)
  let current=emptyDialogueVersion(),frames=0,snapshot=null,ended,roomEnd,world
  const cine=new CutsceneSession({
   send:(packet,to)=>room.send(packet,to),
   show:(scene,seat)=>{assert.equal(seat,1);snapshot=scene},
   hide:reason=>{snapshot=null;ended=reason}
  })
  const room=new Room('lan',host.code,{
   ready(){const hello=link.hello();assert.ok(hello);room.send(hello)},join(){},left(){},
   data(id,packet){
    if(id===0&&packet.kind==='sync'&&packet.state){world=packet.state;return}
    if(packet.channel==='cutscene'){cine.receive(id,packet,1,true,now);return}
    const verified=link.receive(id,packet)
    if(verified?.kind!=='state')return
    const accepted=acceptDialogueVersion(current,verified.version)
    if(accepted)current=accepted
    frames++
   },
   end(message,kind){roomEnd=kind;current=emptyDialogueVersion();link.guestLeft();cine.reset()}
  })
  rooms.push(room)
  await waitFor(()=>room.slot===1&&joined&&frames>0,'guest seat and pair handshake')
  return {room,link,cine,state:()=>current,scene:()=>snapshot,ended:()=>ended,roomEnd:()=>roomEnd,world:()=>world,
   send(message){const packet=link.sendInput(message);assert.ok(packet);room.send(packet);return packet}}
 }
 async function deliver(guest,message){
  const before=processed
  const packet=guest.send(message)
  await waitFor(()=>processed>before,'guest input forwarded through LAN')
  return packet
 }
 async function deliverWire(guest,message){
  const before=processed
  guest.room.send(message)
  await waitFor(()=>processed>before,'delayed LAN input delivered')
 }
 let guest=await visitor()
 const starting=cur(game)
 assert.equal(starting.kind,'talk')
 assert.equal(requiresSharedVote(game,{type:'advance',seq:game.serial}),true)
 await deliver(guest,{kind:'dialogue-open',source:'talk',serial:game.serial,attempt:1,npc:starting.target})
 const intro=await waitFor(()=>guest.state().scene,'guest sees opened story dialogue')
 assert.equal(intro.initiator,1)
 assert.equal(intro.id,authority.current.scene.id)
 assert.deepEqual(intro.options,authority.current.scene.options)
 assert.deepEqual(intro.ballot.votes,[null,null])
 assert.equal(intro.ballot.tieSeat,1)
 input(0,{kind:'dialogue-vote',id:intro.id,choice:0})
 input(0,{kind:'dialogue-vote',id:intro.id,choice:2})
 assert.equal(game.serial,0,'host vote alone cannot advance the story')
 assert.equal(applied,0)
 await waitFor(()=>guest.state().scene?.ballot.votes[0]===0,'guest sees host seat voted')
 assert.notEqual(sharedDialogueMarkup(intro,1).indexOf('решает напарник'),-1)
 const finishedPacket=await deliver(guest,{kind:'dialogue-vote',id:intro.id,choice:0})
 const agreement=await waitFor(()=>guest.state().scene?.phase==='resolved'&&guest.state().scene,'agreement received')
 assert.equal(agreement.winner,0)
 assert.equal(agreement.tied,false)
 assert.equal(game.serial,1)
 assert.equal(applied,1)
 await deliverWire(guest,finishedPacket)
 assert.equal(applied,1)
 assert.equal(game.serial,1)

 // Keep the modal priority used by the app: reading the dialogue result cannot run a scene.
 showNewScene(false)
 assert.equal(hostScene,null)
 showNewScene(true)
 const firstScene=await waitFor(()=>guest.scene()?.phase==='ready'&&guest.scene(),'scene opens after the story result')
 hostCine.submit(command(firstScene,'cutscene-ready'),0,++now)
 hostCine.submit(command(firstScene,'cutscene-ready'),0,++now)
 await waitFor(()=>guest.scene()?.ready[0]===true,'guest sees host ready')
 assert.deepEqual(hostScene.ready,[true,false],'key spam by the host cannot ready the guest')
 await deliver(guest,{kind:'dialogue-open',source:'talk',serial:game.serial,attempt:2,npc:2})
 assert.equal(authority.current.scene.id,intro.id,'another dialogue cannot cover the running scene')

 guest.room.close()
 await waitFor(()=>!joined&&hostSceneEnd==='disconnect','closed guest window clears the pending ready modal')
 assert.equal(hostScene,null)
 showNewScene(true)
 assert.equal(hostScene,null)
 guest=await visitor()
 showNewScene(true)
 const recoveredScene=await waitFor(()=>guest.scene()?.phase==='ready'&&guest.scene(),'fresh cinematic scene after rejoin')
 assert.notEqual(recoveredScene.id,firstScene.id)
 assert.deepEqual(recoveredScene.ready,[false,false])
 await deliverWire(guest,{kind:'scene-input',channel:'cutscene',input:command(firstScene,'cutscene-ready')})
 assert.deepEqual(hostScene.ready,[false,false],'retired cinematic ready input is inert')
 hostCine.submit(command(recoveredScene,'cutscene-ready'),0,++now)
 guest.cine.submit(command(recoveredScene,'cutscene-ready'),1,++now)
 await waitFor(()=>guest.scene()?.phase==='playing','both players genuinely ready')
 while(hostScene?.phase==='playing'){
  const step=hostScene.step
  now+=cutsceneFrame(hostScene).ms
  showNewScene(true)
  await waitFor(()=>guest.scene()?.step>step,'same next shot on the guest')
 }
 const cineChoice=hostScene
 assert.deepEqual(cineChoice,guest.scene())
 hostCine.submit(command(cineChoice,'cutscene-choice',0),0,++now)
 hostCine.submit(command(cineChoice,'cutscene-choice',1),0,++now)
 await waitFor(()=>guest.scene()?.vote?.votes[0]===0,'single cinematic ballot on host')
 assert.equal(hostScene.phase,'choice')
 guest.cine.submit(command(guest.scene(),'cutscene-choice',0),1,++now)
 await waitFor(()=>guest.scene()?.phase==='complete','both cinematic choices resolve')
 assert.equal(guest.scene().resolution,0)
 now+=cutsceneFrame(hostScene).ms
 showNewScene(true)
 await waitFor(()=>guest.ended()==='finished','cinematic modal clears on both')
 assert.equal(hostScene,null)
 assert.equal(applied,1,'cinematic presentation does not replay the story reward')

 const nextNpc=(Number(cur(game).target)+3)%game.soldiers.length
 const quotes=game.soldiers[nextNpc].quotes
 await deliver(guest,{kind:'dialogue-open',source:'talk',serial:game.serial,attempt:1,npc:nextNpc})
 const ordinary=await waitFor(()=>{
  const scene=guest.state().scene
  return scene?.phase==='voting'&&scene.id!==intro.id&&scene
 },'ordinary NPC discussion')
 input(0,{kind:'dialogue-vote',id:ordinary.id,choice:0})
 await deliver(guest,{kind:'dialogue-vote',id:ordinary.id,choice:1})
 const ordinaryResult=await waitFor(()=>guest.state().scene?.id===ordinary.id&&guest.state().scene.phase==='resolved'&&guest.state().scene,'ordinary answer received')
 assert.equal(ordinaryResult.tied,true)
 assert.equal(ordinaryResult.winner,1)
 assert.equal(game.soldiers[nextNpc].quotes,quotes+1)
 assert.equal(applied,2)

 game.service.time=53
 const report=reportId(game)
 const cash=game.rub
 input(0,{kind:'dialogue-open',source:'report',serial:game.serial,attempt:1,report})
 const firstReport=await waitFor(()=>guest.state().scene?.source==='report'&&guest.state().scene,'host opens report on both')
 assert.equal(firstReport.ballot.tieSeat,0)
 assert.equal(firstReport.initiator,0)
 input(0,{kind:'dialogue-vote',id:firstReport.id,choice:1})
 now+=DIALOGUE_WINDOW_MS
 if(authority.expire(now))publish()
 await waitFor(()=>guest.state().scene?.reason==='timeout','report times out without guessing the second vote')
 assert.equal(game.rub,cash)
 assert.equal(applied,2)
 input(0,{kind:'dialogue-open',source:'report',serial:game.serial,attempt:2,report})
 const awaiting=await waitFor(()=>guest.state().scene?.phase==='voting'&&guest.state().scene.id!==firstReport.id&&guest.state().scene,'same report can be reoffered safely')
 input(0,{kind:'dialogue-vote',id:awaiting.id,choice:1})
 const abandoned=guest.link.sendInput({kind:'dialogue-vote',id:awaiting.id,choice:1})
 assert.ok(abandoned)
 guest.room.close()
 await waitFor(()=>!joined,'host got guest disconnect')
 assert.equal(authority.current.scene.reason,'guest-left')
 assert.equal(game.rub,cash)
 assert.equal(game.service.report,0)
 assert.equal(applied,2)

 let replacement=await visitor()
 assert.equal(replacement.state().scene,null,'old vote/result never resurfaces for the new guest')
 input(0,{kind:'dialogue-open',source:'report',serial:game.serial,attempt:3,report})
 const reopened=await waitFor(()=>replacement.state().scene,'new vote visible after rejoin')
 assert.notEqual(reopened.id,awaiting.id)
 assert.equal(reopened.ballot.tieSeat,0,'cancelled ballots never consume a tie advantage')
 input(0,{kind:'dialogue-vote',id:reopened.id,choice:1})
 await deliverWire(replacement,{...abandoned,input:{kind:'dialogue-vote',id:reopened.id,choice:2}})
 await deliver(replacement,{kind:'dialogue-vote',id:awaiting.id,choice:2})
 assert.deepEqual(authority.current.scene.ballot.votes,[1,null])
 assert.equal(applied,2)
 const freshPacket=await deliver(replacement,{kind:'dialogue-vote',id:reopened.id,choice:2})
 const resolution=await waitFor(()=>replacement.state().scene?.phase==='resolved'&&replacement.state().scene,'report resolves on the guest')
 assert.equal(resolution.tied,true)
 assert.equal(resolution.winner,1)
 assert.equal(game.rub,cash+8)
 assert.equal(game.service.report,1)
 assert.equal(applied,3)
 await deliverWire(replacement,freshPacket)
 assert.equal(game.rub,cash+8,'duplicate input cannot double the reward')
 assert.equal(applied,3)

 // Walk two later rotation templates to real handovers, without fabricating choice eligibility.
 game.rank=8;game.step=0;game.rub=12
 const reachErrand=(from,until)=>{
  game.minutes=from
  while(game.minutes<until&&!currentRankErrand(game)?.ready)tick(game,.2,spawn,-1,false)
  const errand=currentRankErrand(game)
  assert.ok(errand?.ready,'rank errand reached a genuine handover')
  return errand
 }
 game.day=4
 const acceptedErrand=reachErrand(880,997)
 assert.equal(acceptedErrand.kind,12)
 host.send({kind:'sync',avatars:[],state:game},1)
 const guestWorld=await waitFor(()=>replacement.world(),'host schedule snapshot reached guest')
 const guestErrand=currentRankErrand(guestWorld)
 assert.equal(guestErrand?.key,acceptedErrand.key)
 assert.equal(guestErrand?.kind,acceptedErrand.kind)
 assert.equal(guestErrand?.stage,acceptedErrand.stage)
 assert.equal(guestErrand?.ready,acceptedErrand.ready)
 assert.deepEqual(availableErrandChoices(guestWorld),availableErrandChoices(game))
 const beforeErrand=structuredClone(game)
 const stepWorld=()=>{if(joined&&!authority.active&&!hostCine.active)tick(game,.2,spawn,-1,false)}
 assert.match(journal(game,true),/routine-discuss/)
 assert.equal(requiresSharedVote(game,{type:'routine',window:acceptedErrand.key,choice:'approve'}),true)
 await deliver(replacement,{kind:'dialogue-open',source:'errand',serial:game.serial,attempt:1,window:acceptedErrand.key})
 const errandScene=await waitFor(()=>replacement.state().scene?.source==='errand'&&replacement.state().scene,'first shared rank errand')
 assert.equal(errandScene.phase,authority.current.scene.phase)
 assert.equal(errandScene.prompt,acceptedErrand.spec.setup)
 assert.deepEqual(errandScene.options,authority.current.scene.options)
 const approve=errandScene.options.findIndex(label=>label.includes('Утвердить общий порядок'))
 assert.ok(approve>=0)
 input(0,{kind:'dialogue-vote',id:errandScene.id,choice:approve})
 stepWorld()
 assert.deepEqual(game,beforeErrand,'one paired vote freezes the world and cannot change rank errand resources')
 const errandReplay=await deliver(replacement,{kind:'dialogue-vote',id:errandScene.id,choice:approve})
 const resolvedErrand=await waitFor(()=>replacement.state().scene?.phase==='resolved'&&replacement.state().scene,'errand outcome acknowledged')
 assert.equal(resolvedErrand.reaction,acceptedErrand.spec.finish)
 assert.equal(game.rub,beforeErrand.rub-1)
 assert.equal(game.rankErrand.choice,'approve')
 assert.equal(applied,4)
 await deliverWire(replacement,errandReplay)
 assert.equal(game.rub,beforeErrand.rub-1)
 assert.equal(applied,4)
 stepWorld()
 assert(game.minutes>beforeErrand.minutes,'host time resumes after the shared result')
 assert.equal(game.rub,beforeErrand.rub-1,'resumption cannot spend twice')

 game.day=5
 const secondErrand=reachErrand(690,803)
 assert.equal(secondErrand.kind,13)
 const beforeDecline=structuredClone(game)
 input(0,{kind:'dialogue-open',source:'errand',serial:game.serial,attempt:4,window:secondErrand.key})
 const interruptedErrand=await waitFor(()=>{
  const scene=replacement.state().scene
  return scene?.phase==='voting'&&scene.source==='errand'&&scene
 },'second errand ballot')
 input(0,{kind:'dialogue-vote',id:interruptedErrand.id,choice:0})
 replacement.room.close()
 await waitFor(()=>!joined,'guest left during errand')
 assert.equal(authority.current.scene.reason,'guest-left')
 assert.deepEqual(game,beforeDecline,'a disconnected vote did not consume funds or mutate the errand')

 replacement=await visitor()
 input(0,{kind:'dialogue-open',source:'errand',serial:game.serial,attempt:5,window:secondErrand.key})
 const returnErrand=await waitFor(()=>replacement.state().scene?.phase==='voting'&&replacement.state().scene,'reopened errand after guest rejoined')
 assert.notEqual(returnErrand.id,interruptedErrand.id)
 const skipErrand=returnErrand.options.indexOf('Не вмешиваться')
 assert.ok(skipErrand>=0)
 input(0,{kind:'dialogue-vote',id:returnErrand.id,choice:skipErrand})
 await deliver(replacement,{kind:'dialogue-vote',id:returnErrand.id,choice:skipErrand})
 await waitFor(()=>replacement.state().declinedErrand===secondErrand.key,'shared no-intervention result replicated')
 assert.deepEqual(game,beforeDecline,'declining has no effect on simulation state, progression, or resources')
 assert.equal(applied,4)
 assert.doesNotMatch(journal(game,true,replacement.state().declinedErrand),/routine-discuss/)
 input(0,{kind:'dialogue-open',source:'errand',serial:game.serial,attempt:6,window:secondErrand.key})
 assert.equal(authority.current.scene.id,returnErrand.id,'no-repeat ledger closed the current decision')
 replacement.room.close()
 await waitFor(()=>!joined,'second errand guest closed')
 replacement=await visitor()
 assert.equal(replacement.state().declinedErrand,secondErrand.key,'declined window survives guest reconnection in the room')
 assert.equal(replacement.state().scene,null,'declined result modal is not resurrected on rejoin')
 host.send({kind:'sync',avatars:[],state:game},1)
 const rejoinedWorld=await waitFor(()=>replacement.world(),'current rotation snapshot after rejoin')
 assert.equal(currentRankErrand(rejoinedWorld)?.spec.title,secondErrand.spec.title)

 hostCine.queue(game.serial);showNewScene(true)
 await waitFor(()=>replacement.scene()?.phase==='ready','later cinematic ready modal')
 host.close()
 await waitFor(()=>replacement.roomEnd()==='host-left','guest notified when the host window closes')
 assert.equal(replacement.scene(),null,'guest does not retain an orphan ready modal')
 assert.equal(replacement.state().scene,null,'guest does not retain old ballot state')
})
