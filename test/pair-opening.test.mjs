import assert from 'node:assert/strict'
import {once} from 'node:events'
import test from 'node:test'
import {setTimeout as delay} from 'node:timers/promises'
import {WebSocket} from 'ws'
import {createGameServer} from '../server.mjs'
import {Room} from '../src/net.ts'
import {pairedGameplay} from '../src/pair-game.ts'
import {LAN_SAVE,TEAM_SAVE_V1,readCareer,writeCareer} from '../src/career-store.ts'
import {SharedDialogueHost,acceptDialogueVersion,emptyDialogueVersion} from '../src/shared-dialogue.ts'
import {SharedDialogueLink} from '../src/shared-dialogue-link.ts'
import {prepareSharedDialogue,requiresSharedVote} from '../src/shared-dialogue-game.ts'
import {CutsceneSession} from '../src/cutscene-session.ts'
import {cutsceneFrame} from '../src/cutscene.ts'
import {apply,cur,initial} from '../src/sim.ts'
import {dist,line,route,spawn} from '../src/map.ts'

test('campaign presence must be the two opposite live seats',()=>{
 assert.equal(pairedGameplay(false,0,0,1),false)
 assert.equal(pairedGameplay(true,0,0,undefined),false)
 assert.equal(pairedGameplay(true,1,1,undefined),false)
 assert.equal(pairedGameplay(true,0,1,1),false)
 assert.equal(pairedGameplay(true,2,2,0),false)
 assert.equal(pairedGameplay(true,0,0,1),true)
 assert.equal(pairedGameplay(true,1,1,0),true)
})

test('the opening dialogue leads to a shared scene across two LAN clients, then reconnects to the same career',{timeout:10000},async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const previous={WebSocket:globalThis.WebSocket,window:globalThis.window,location:globalThis.location}
 Object.assign(globalThis,{WebSocket,window:{setTimeout},location:new URL('http://127.0.0.1:'+server.address().port)})
 const rooms=[]
 t.after(async()=>{
  for(const room of rooms)room.close()
  Object.assign(globalThis,previous)
  await new Promise(resolve=>server.close(resolve))
 })
 const awaitState=async(check,label)=>{
  for(let n=0;n<250;n++){
   const value=check()
   if(value)return value
   await delay(4)
  }
  assert.fail('Timed out: '+label)
 }
 const career=initial(), authority=new SharedDialogueHost('opening-test'), hostLink=new SharedDialogueLink(0)
 let host,partner,clock=1,sceneHost,sceneHostEnd,grants=0
 const isHostPair=()=>pairedGameplay(true,0,host?.slot,partner)
 const sceneAuthority=new CutsceneSession({
  send:(wire,to)=>host.send(wire,to),
  show:scene=>{sceneHost=scene},
  hide:reason=>{sceneHost=null;sceneHostEnd=reason}
 })
 function publish(initial=false){
  const version=authority.current
  if(initial&&version.scene?.phase!=='voting')version.scene=null
  const packet=hostLink.sendState(version)
  if(packet)host.send(packet,1)
 }
 function sync(){host.send({kind:'sync',avatars:[],state:career},1)}
 function direct(action){
  return isHostPair()&&!requiresSharedVote(career,action)&&apply(career,action,0)
 }
 async function runFrame(){
  sceneAuthority.tick(clock,career.serial,isHostPair(),!authority.active)
 }
 const npc=Number(cur(career).target),goal=career.soldiers[npc]
 const approach=route(spawn,goal).at(-1)
 assert(approach&&dist(approach,goal)<=2.57&&line(approach,goal,career.rank))
 function handleDialogue(seat,message){
  if(!isHostPair())return
  if(message.kind==='dialogue-open'){
   if(!authority.acceptOpen(seat,message.attempt))return
   const prep=prepareSharedDialogue(career,message,npc,'')
   if('error' in prep)return
   if(authority.open(seat,prep.draft,clock,choice=>{
    const action=prep.readAction(career,choice)
    if(!isHostPair()||!action||!apply(career,action,seat))return false
    grants++
    sceneAuthority.queue(career.serial)
    sync()
    return true
   }))publish()
  }else if(message.kind==='dialogue-vote'&&authority.vote(seat,message.id,message.choice,clock))publish()
 }
 host=new Room('lan','',{
  ready(){},
  join(id){partner=id;hostLink.guestJoined();authority.resetGuest();sync()},
  left(){partner=undefined;hostLink.guestLeft();authority.cancel('guest-left');sceneAuthority.disconnect(true,career.serial,clock)},
  data(id,wire){
   if(wire.channel==='cutscene'){sceneAuthority.receive(id,wire,0,isHostPair(),clock);return}
   const event=hostLink.receive(id,wire)
   if(event?.kind==='hello')publish(true)
   else if(event?.kind==='input')handleDialogue(1,event.input)
  },
  end(){}
 })
 rooms.push(host)
 await awaitState(()=>host.slot===0,'host opens a room')
 assert.equal(direct({type:'advance',seq:career.serial}),false)
 sceneAuthority.queue(career.serial)
 await runFrame()
 assert.equal(sceneAuthority.active,false)
 assert.equal(career.serial,0)

 async function connect(){
  const client={state:null,dialogue:emptyDialogueVersion(),dialogueReady:false,scene:null,ended:null}
  const link=new SharedDialogueLink(1)
  const session=client.session=new CutsceneSession({
   send:(wire,to)=>client.room.send(wire,to),
   show:scene=>{client.scene=scene},
   hide:reason=>{client.scene=null;client.ended=reason}
  })
  client.room=new Room('lan',host.code,{
   ready(){const hello=link.hello();assert.ok(hello);client.room.send(hello)},join(){},left(){},
   data(id,wire){
    if(wire.kind==='sync'){client.state=wire.state;return}
    if(wire.channel==='cutscene'){
     session.receive(id,wire,1,pairedGameplay(!!client.state,1,client.room.slot,0),clock);return
    }
    const accepted=link.receive(id,wire)
    if(accepted?.kind==='state'){client.dialogueReady=true;client.dialogue=acceptDialogueVersion(client.dialogue,accepted.version)??client.dialogue}
   },
   end(message,kind){client.disconnect={message,kind};session.reset()}
  })
  rooms.push(client.room)
  await awaitState(()=>client.room.slot===1&&client.state&&client.dialogueReady&&isHostPair(),'guest sync from current host')
  client.vote=message=>{
   const packet=link.sendInput(message)
   assert.ok(packet)
   client.room.send(packet)
  }
  return client
 }
 let guest=await connect()
 assert.equal(direct({type:'advance',seq:career.serial}),false,'cannot bypass the required dialogue ballot with both connected')
 const initialRubles=career.rub
 handleDialogue(0,{kind:'dialogue-open',source:'talk',npc,attempt:1,serial:career.serial})
 const opening=await awaitState(()=>guest.dialogue.scene,'shared opening ballot')
 handleDialogue(0,{kind:'dialogue-vote',id:opening.id,choice:0})
 await awaitState(()=>guest.dialogue.scene?.ballot.votes[0]===0,'host vote arrives')
 assert.equal(grants,0)
 assert.equal(career.rub,initialRubles)
 assert.equal(career.serial,0)
 guest.vote({kind:'dialogue-vote',id:opening.id,choice:0})
 await awaitState(()=>guest.dialogue.scene?.phase==='resolved'&&guest.state?.serial===1,'shared resolution and campaign sync')
 assert.equal(grants,1)
 await runFrame()
 const scene=await awaitState(()=>guest.scene,'opening resolution offers the next scene')
 assert.equal(scene.id,sceneHost.id)
 assert.equal(scene.phase,'ready')
 sceneAuthority.submit({kind:'cutscene-ready',id:scene.id,step:scene.step},0,++clock)
 await awaitState(()=>guest.scene?.ready[0]===true,'host readiness')
 assert.equal(guest.scene.phase,'ready')
 guest.session.submit({kind:'cutscene-ready',id:scene.id,step:scene.step},1,++clock)
 await awaitState(()=>guest.scene?.phase==='playing','both start the same scene')
 while(sceneHost.phase==='playing'){
  const step=sceneHost.step
  assert.deepEqual(cutsceneFrame(sceneHost),cutsceneFrame(guest.scene))
  clock+=cutsceneFrame(sceneHost).ms
  await runFrame()
  await awaitState(()=>guest.scene?.step>step,'pair sees the next frame')
 }
 const choice=sceneHost
 assert.equal(choice.phase,'choice')
 sceneAuthority.submit({kind:'cutscene-choice',id:choice.id,step:choice.step,choice:0},0,++clock)
 await awaitState(()=>guest.scene?.vote?.votes[0]===0,'first scene choice arrives')
 assert.equal(guest.scene.phase,'choice')
 guest.session.submit({kind:'cutscene-choice',id:choice.id,step:choice.step,choice:0},1,++clock)
 await awaitState(()=>guest.scene?.phase==='complete','both resolve the same outcome')
 assert.deepEqual(guest.scene,sceneHost)
 clock+=cutsceneFrame(sceneHost).ms
 await runFrame()
 await awaitState(()=>guest.ended==='finished','joint scene closed')
 const beforeDisconnect=JSON.stringify(career)
 guest.room.close()
 await awaitState(()=>!isHostPair(),'host waits again')
 assert.equal(direct({type:'advance',seq:career.serial}),false)
 assert.equal(JSON.stringify(career),beforeDisconnect)
 guest=await connect()
 assert.equal(JSON.stringify(guest.state),beforeDisconnect)
 assert.equal(grants,1)
 assert.equal(sceneHostEnd,'finished')
 // The original room's host then leaves, and a fresh room loads just the host's LAN save.
 const originalSlot=JSON.stringify({s:initial(),p:{...spawn,yaw:0,pitch:0}})
 const bytes=new Map([[TEAM_SAVE_V1,originalSlot]])
 const storage={getItem:key=>bytes.get(key)??null,setItem:(key,value)=>bytes.set(key,value)}
 writeCareer(storage,{s:career,p:{...approach,yaw:0,pitch:0}})
 host.close()
 await awaitState(()=>guest.disconnect?.kind==='host-left','guest receives host exit')
 const restored=readCareer(storage)
 assert.ok(restored)
 assert.equal(JSON.stringify(restored.s),beforeDisconnect)
 assert.equal(bytes.get(TEAM_SAVE_V1),originalSlot)
 assert.ok(bytes.has(LAN_SAVE))
 let savedHost, newGuest, received
 savedHost=new Room('lan','',{
  ready(){},join(id){if(id===1)savedHost.send({kind:'sync',avatars:[],state:restored.s},1)},
  left(){},data(){},end(){}
 })
 rooms.push(savedHost)
 await awaitState(()=>savedHost.slot===0,'restored host opens a fresh room')
 assert.equal(pairedGameplay(true,0,savedHost.slot,undefined),false)
 newGuest=new Room('lan',savedHost.code,{
  ready(){},join(){},left(){},end(){},
  data(id,packet){if(id===0&&packet.kind==='sync')received=packet.state}
 })
 rooms.push(newGuest)
 await awaitState(()=>received&&newGuest.slot===1,'new invitation receives restored snapshot')
 assert.equal(JSON.stringify(received),beforeDisconnect)
 assert.equal(grants,1,'no repeat of the opening award after loading the saved career')
})
