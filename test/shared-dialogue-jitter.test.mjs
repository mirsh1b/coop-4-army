import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {setTimeout as delay} from 'node:timers/promises'
import {WebSocket} from 'ws'
import {createGameServer} from '../server.mjs'
import {Room} from '../src/net.ts'
import {SharedDialogueHost,acceptDialogueVersion,emptyDialogueVersion} from '../src/shared-dialogue.ts'
import {SharedDialogueLink} from '../src/shared-dialogue-link.ts'
import {prepareSharedDialogue} from '../src/shared-dialogue-game.ts'
import {apply,initial} from '../src/sim.ts'
import {reportId} from '../src/service.ts'

/** One FIFO per real Room socket. Delays apply after Room serializes its ordinary packets. */
class QueuedLoopback{
 now=0
 #ends=new Map()
 #pending=[]
 enqueue(socket,send,lag){
  const due=Math.max(this.now+lag,(this.#ends.get(socket)??-1)+1)
  this.#ends.set(socket,due)
  this.#pending.push({due,send})
  this.#pending.sort((a,b)=>a.due-b.due)
  return due
 }
 get next(){return this.#pending[0]?.due}
 advance(to){
  assert.ok(to>=this.now)
  while(this.next!==undefined&&this.next<=to){
   const item=this.#pending.shift()
   this.now=item.due
   item.send()
  }
  this.now=to
 }
}
async function waitFor(fn,what){
 for(let tries=0;tries<500;tries++){
  const result=fn()
  if(result)return result
  await delay(3)
 }
 assert.fail('Timed out waiting for '+what)
}
async function pump(clock,fn,what){
 return waitFor(()=>{
  const result=fn()
  if(result)return result
  if(clock.next!==undefined)clock.advance(clock.next)
 },what)
}

test('FIFO jitter on two local Room sockets preserves timing and cannot restore a departed guest snapshot', {timeout:14000}, async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const clock=new QueuedLoopback()
 let queuedWrite
 class DelayedWebSocket extends WebSocket{
  send(...args){
   const write=queuedWrite
   if(!write)return super.send(...args)
   assert.equal(typeof args[0],'string','Room already serialized its normal WebSocket envelope')
   write.due=clock.enqueue(this,()=>{if(this.readyState===WebSocket.OPEN)super.send(...args)},write.lag)
  }
 }
 function sendLater(room,packet,to,lag){
  assert.equal(queuedWrite,undefined)
  const write={lag}
  queuedWrite=write
  try{room.send(packet,to)}finally{queuedWrite=undefined}
  assert.ok(Number.isFinite(write.due),'the real Room wrote a queued frame')
  return write.due
 }
 const original={window:globalThis.window,location:globalThis.location,WebSocket:globalThis.WebSocket}
 globalThis.window={setTimeout}
 globalThis.location=new URL('http://127.0.0.1:'+server.address().port)
 globalThis.WebSocket=DelayedWebSocket
 const rooms=[]
 t.after(async()=>{
  for(const room of rooms)room.close()
  Object.assign(globalThis,original)
  await new Promise(resolve=>server.close(resolve))
 })
 const authority=new SharedDialogueHost('vpn-test')
 const link=new SharedDialogueLink(0,'host-pair')
 const game=initial()
 let attached=false,joined=0,inputCount=0,effects=0
 function publish(forInitial=false,lag=90){
  const version=authority.current
  if(forInitial&&version.scene?.phase!=='voting')version.scene=null
  const packet=link.sendState(version)
  return packet?sendLater(host,packet,1,lag):undefined
 }
 function openReport(attempt,lag){
  assert.ok(attached&&authority.acceptOpen(0,attempt))
  const prepared=prepareSharedDialogue(game,{kind:'dialogue-open',source:'report',attempt,serial:game.serial,report:reportId(game)},undefined,'')
  assert.ok(!('error' in prepared))
  const state=authority.open(0,prepared.draft,clock.now,choice=>{
   const action=prepared.readAction(game,choice)
   if(!action||action==='decline'||!apply(game,action,0))return false
   effects++
   return true
  })
  assert.ok(state)
  return {scene:state.scene,due:publish(false,lag)}
 }
 const host=new Room('lan','',{
  ready(){},
  join(id){if(id===1){joined++;attached=true;link.guestJoined();authority.resetGuest()}},
  left(id){if(id===1){attached=false;link.guestLeft();authority.cancel('guest-left')}},
  data(id,wire){
   inputCount++
   const accepted=link.receive(id,wire)
   if(accepted?.kind==='hello'){publish(true);return}
   if(accepted?.kind==='input'&&accepted.input.kind==='dialogue-vote'){
    if(authority.vote(1,accepted.input.id,accepted.input.choice,clock.now))publish(false,170)
   }
  },
  end(){}
 })
 rooms.push(host)
 await waitFor(()=>host.slot===0,'host LAN seat')
 function newGuest(name){
  const guestLink=new SharedDialogueLink(1,name)
  let current=emptyDialogueVersion()
  const frames=[],seenScenes=[]
  const room=new Room('lan',host.code,{
   ready(){
    const hello=guestLink.hello()
    assert.ok(hello)
    sendLater(room,hello,0,65)
   },join(){},left(){},
   data(id,packet){
    frames.push(packet)
    if(packet.channel!=='dialogue')return
    const accepted=guestLink.receive(id,packet)
    if(accepted?.kind!=='state')return
    const next=acceptDialogueVersion(current,accepted.version)
    if(next){
     current=next
     if(next.scene)seenScenes.push(next.scene.id)
    }
   },
   end(){current=emptyDialogueVersion()}
  })
  rooms.push(room)
  return {room,frames,seenScenes,state:()=>current,
   vote(id,choice,lag){
    const packet=guestLink.sendInput({kind:'dialogue-vote',id,choice})
    assert.ok(packet,'the guest has its own confirmed pairing')
    return sendLater(room,packet,0,lag)
   }
  }
 }
 game.service.time=53
 const cash=game.rub
 const firstGuest=newGuest('guest-first')
 await pump(clock,()=>firstGuest.frames.length&&firstGuest.room.slot===1,'first pairing')
 const first=openReport(1,140)
 await pump(clock,()=>firstGuest.state().scene?.id===first.scene.id,'first report')
 assert.ok(authority.vote(0,first.scene.id,1,clock.now))
 publish(false,210)
 const firstVote=firstGuest.vote(first.scene.id,1,310)
 const retry=firstGuest.vote(first.scene.id,1,85)
 assert.ok(retry>firstVote,'app FIFO does not reorder one socket despite jitter')
 clock.advance(firstVote-1)
 assert.equal(game.rub,cash,'one vote never commits while the other is still delayed')
 clock.advance(firstVote)
 await waitFor(()=>effects===1,'late second vote')
 const beforeRetry=inputCount
 clock.advance(retry)
 await waitFor(()=>inputCount>beforeRetry,'duplicate player retry')
 await pump(clock,()=>firstGuest.state().scene?.phase==='resolved','first resolution')
 assert.equal(game.rub,cash+8)
 assert.equal(effects,1)

 game.service.time=106
 const orphan=openReport(2,380)
 assert.ok(orphan.due>clock.now)
 assert.ok(authority.vote(0,orphan.scene.id,1,clock.now))
 publish(false,245)
 firstGuest.room.close()
 await waitFor(()=>!attached,'guest left while report snapshot was pending')
 assert.equal(authority.current.scene.reason,'guest-left')
 assert.equal(game.rub,cash+8)
 const replacement=newGuest('guest-rejoined')
 await waitFor(()=>joined===2&&replacement.room.slot===1,'reused LAN guest seat')
 clock.advance(orphan.due)
 // A later marker on the same host socket proves the earlier frame was handled or dropped.
 // This also permits an upstream Room guard to discard the old frame before it reaches the browser.
 const barrier=sendLater(host,{kind:'note',text:'Loopback delivery complete'},1,0)
 clock.advance(barrier)
 await waitFor(()=>replacement.frames.some(packet=>packet.kind==='note'&&packet.text==='Loopback delivery complete'),'serialized FIFO passed the old frame')
 assert.ok(!replacement.seenScenes.includes(orphan.scene.id),'the new browser never accepts a snapshot destined for its predecessor')
 assert.equal(replacement.state().scene,null)
 await pump(clock,()=>replacement.frames.some(packet=>packet.kind==='scene-state'&&packet.scene===null),'new pairing was acknowledged')
 const current=openReport(3,120)
 await pump(clock,()=>replacement.state().scene?.id===current.scene.id,'fresh report in the new pairing')
 assert.notEqual(current.scene.id,orphan.scene.id)
 assert.deepEqual(replacement.state().scene.ballot.votes,[null,null])
 assert.ok(authority.vote(0,current.scene.id,1,clock.now))
 publish(false,210)
 const second= replacement.vote(current.scene.id,1,345)
 const secondRetry=replacement.vote(current.scene.id,1,125)
 clock.advance(second-1)
 assert.equal(game.rub,cash+8)
 clock.advance(second)
 await waitFor(()=>effects===2,'second agreement with a delayed packet')
 const beforeSecondRetry=inputCount
 clock.advance(secondRetry)
 await waitFor(()=>inputCount>beforeSecondRetry,'final guest retry')
 await pump(clock,()=>replacement.state().scene?.phase==='resolved','replacement sees committed result')
 assert.equal(effects,2)
 assert.equal(game.rub,cash+16,'both reports are credited once, never for the interrupted attempt or retries')
})
