import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {WebSocket} from 'ws'
import {createGameServer} from '../server.mjs'
import {Room} from '../src/net.ts'
import {choiceCamera,cutscenes,cutsceneIds,npcVisibleInFrame,shotCamera} from '../src/cutscene-content.ts'
import {cutsceneAt,CutsceneClock,CutsceneHost,CHOICE_WINDOW_MS,OPTIONAL_READY_WINDOW_MS,READY_WINDOW_MS,acceptCutsceneVersion,emptyCutsceneVersion,
 isCutsceneSnapshot,isCutsceneInput,cutsceneFrame} from '../src/cutscene.ts'
import {CutsceneSession} from '../src/cutscene-session.ts'
import {blocked,places} from '../src/map.ts'

const command=(scene,kind,choice)=>({id:scene.id,step:scene.step,kind,...(choice===undefined?{}:{choice})})
function goToChoice(h,sceneId='gate'){
 let now=1000,scene=h.start(sceneId,now).scene
 assert(isCutsceneSnapshot(scene))
 assert.equal(h.input(0,command(scene,'cutscene-ready'),now+=100).scene.phase,'ready')
 assert.equal(h.input(0,command(scene,'cutscene-ready'),now+=100),undefined)
 scene=h.input(1,command(scene,'cutscene-ready'),now+=100).scene
 assert.equal(scene.phase,'playing')
 for(const beat of cutscenes[sceneId].beats){
  const next=h.tick(now+=beat.ms)
  assert(isCutsceneSnapshot(next.scene));scene=next.scene
 }
 assert.equal(scene.phase,'choice')
 return {scene,now}
}

test('two unanimous ready states, chronological takes, then a two-seat cast before the shared ending',()=>{
 const host=new CutsceneHost('unit')
 const {scene,now}=goToChoice(host)
 assert.equal(host.input(1,command(scene,'cutscene-choice',1),now+10).scene.phase,'choice')
 assert.equal(host.input(1,command(scene,'cutscene-choice',0),now+20),undefined)
 const end=host.input(0,command(scene,'cutscene-choice',1),now+30).scene
 assert(isCutsceneSnapshot(end))
 assert.equal(end.phase,'complete')
 assert.equal(end.resolution,1)
 assert.equal(end.tie,false)
 assert.equal(host.tick(now+30+cutsceneFrame(end).ms).scene.reason,'finished')
 assert.equal(host.active,false)
})

test('split votes use the pre-declared shared Ballot tie seat, not arrival order',()=>{
 for(const sceneId of cutsceneIds){
  const h=new CutsceneHost('tie')
  const {scene,now}=goToChoice(h,sceneId)
  h.input(1,command(scene,'cutscene-choice',1),now+10)
  const result=h.input(0,command(scene,'cutscene-choice',0),now+20).scene
  assert(isCutsceneSnapshot(result))
  assert.equal(result.tie,true)
  assert.equal(result.resolution,scene.vote.tieSeat)
 }
})

test('one skip is never enough and consent cannot cross scene IDs or be impersonated by a duplicate',()=>{
 const h=new CutsceneHost('skip')
 const s=h.start('gate',0).scene
 assert.deepEqual(h.input(1,command(s,'cutscene-skip'),10).scene.skip,[false,true])
 assert.equal(h.input(1,command(s,'cutscene-skip'),20),undefined)
 assert.equal(h.input(0,{...command(s,'cutscene-skip'),id:'stale'},30),undefined)
 assert.equal(h.input(2,command(s,'cutscene-skip'),40),undefined)
 assert.equal(h.input(0,command(s,'cutscene-skip'),50).scene.reason,'skipped')
 const next=h.start('gate',60).scene
 assert.deepEqual(next.skip,[false,false])
 assert.equal(h.input(0,command(s,'cutscene-skip'),70),undefined)
})

test('ready and vote windows time out with no automatic decision',()=>{
 const h=new CutsceneHost('ready')
 const start=h.start('gate',0).scene
 h.input(0,command(start,'cutscene-ready'),10)
 assert.equal(h.tick(READY_WINDOW_MS).scene.reason,'ready-timeout')
 const {scene,now}=goToChoice(h,'canteen')
 h.input(0,command(scene,'cutscene-choice',0),now+10)
 assert.equal(h.input(1,command(scene,'cutscene-choice',1),now+CHOICE_WINDOW_MS).scene.reason,'vote-timeout')
 assert.equal(h.active,false)
})

test('the optional offer may be declined by either player before starting, but cannot be skipped by one once started',()=>{
 const h=new CutsceneHost('optional')
 const mandatory=h.start('gate',0).scene
 assert.equal(h.input(1,command(mandatory,'cutscene-decline'),1),undefined)
 h.close()
 const offer=h.start('quiet',10).scene
 h.input(0,command(offer,'cutscene-ready'),11)
 assert.equal(h.input(1,command(offer,'cutscene-decline'),12).scene.reason,'declined')
 const expired=h.start('quiet',20).scene
 assert.equal(h.tick(20+OPTIONAL_READY_WINDOW_MS).scene.reason,'ready-timeout')
 const {scene,now}=goToChoice(h,'quiet')
 assert.notEqual(scene.id,offer.id);assert.notEqual(scene.id,expired.id)
 assert.equal(h.input(1,command(scene,'cutscene-decline'),now+1),undefined)
 assert.deepEqual(h.input(1,command(scene,'cutscene-skip'),now+2).scene.skip,[false,true])
 assert.equal(h.input(0,command(scene,'cutscene-skip'),now+3).scene.reason,'skipped')
})

test('guest state rejects stale revisions, backward shots, unrelated closing packets and untrusted shapes',()=>{
 const h=new CutsceneHost('guard')
 const start=h.start('gate',0)
 const version=acceptCutsceneVersion(emptyCutsceneVersion(),start.revision,start.scene)
 assert.deepEqual(version,start)
 assert.equal(acceptCutsceneVersion(version,start.revision,start.scene),undefined)
 assert.equal(acceptCutsceneVersion(version,2,{...start.scene,sceneId:'bogus'}),undefined)
 assert.equal(acceptCutsceneVersion(version,2,{kind:'cutscene-closed',id:'other',reason:'skipped'}),undefined)
 assert.equal(isCutsceneInput({...command(start.scene,'cutscene-choice',0),choice:8}),false)
 h.input(0,command(start.scene,'cutscene-ready'),10)
 const playing=h.input(1,command(start.scene,'cutscene-ready'),20)
 const motion=h.tick(900)
 assert.equal(acceptCutsceneVersion(motion,motion.revision+1,playing.scene),undefined)
})

test('arrival jitter never rewinds the camera and projection cannot advance the authoritative take',()=>{
 const h=new CutsceneHost('clock')
 const s=h.start('gate',90).scene
 h.input(0,command(s,'cutscene-ready'),100)
 const initial=h.input(1,command(s,'cutscene-ready'),110).scene
 const clock=new CutsceneClock()
 clock.observe(initial,580)
 assert.equal(clock.elapsed(1300),720)
 const update=h.tick(510).scene
 clock.observe(update,1300)
 assert.equal(clock.elapsed(1300),720)
 assert.equal(clock.elapsed(9000),cutsceneFrame(initial).ms)
 const next=h.tick(2310).scene
 clock.observe(next,9000)
 assert.equal(clock.elapsed(9000),0)
})

test('nine story milestones use real map anchors, unique subtitle IDs, and a stable reduced-motion camera',()=>{
 const voices=new Set()
 for(const id of cutsceneIds){
  const data=cutscenes[id]
  assert.equal(cutsceneAt(data.atSerial),id)
  assert.equal(cutsceneAt(data.atSerial+.1),undefined)
  assert(data.title&&data.location&&data.choice.options.length===2)
  for(const beat of [...data.beats,...data.outcomes]){
   assert(places[beat.shot.anchor],beat.shot.anchor)
   assert(beat.ms>=1500)
   const start=shotCamera(beat.shot,0),end=shotCamera(beat.shot,1)
   assert.notDeepEqual(start.position,end.position)
   assert.deepEqual(start.look,end.look)
   assert.deepEqual(shotCamera(beat.shot,0,true),shotCamera(beat.shot,1,true))
   assert(start.position.every(Number.isFinite)&&start.look.every(Number.isFinite))
   for(const at of [0,.15,.25,.5,.75,1]){
    const frame=shotCamera(beat.shot,at,false,beat.line,beat.ms)
    for(const pos of [frame.position,frame.actor?.position]){
     if(pos)assert(!blocked({x:pos[0],z:pos[2]},10,.1),`${id} ${beat.shot.anchor}: ${pos}`)
    }
   }
   if(beat.line){
    assert(beat.line.id.startsWith('cutscene.'+id+'.'))
    assert(!voices.has(beat.line.id))
    assert(beat.ms>=beat.line.text.length*50,'not enough time for subtitles')
    const entry=shotCamera(beat.shot,0,false,beat.line,beat.ms),mark=shotCamera(beat.shot,.5,false,beat.line,beat.ms)
    assert.equal(entry.actor.id,Number(beat.line.speakerId.slice(4)))
    assert.equal(entry.actor.walking,true);assert.equal(mark.actor.walking,false)
    assert.notDeepEqual(entry.actor.position,mark.actor.position)
    assert.deepEqual(shotCamera(beat.shot,0,true,beat.line,beat.ms),shotCamera(beat.shot,1,true,beat.line,beat.ms))
    voices.add(beat.line.id)
   }
  }
 }
 assert.equal(voices.size,32)
})

test('synchronized scene frames draw only the active cast and restore normal visibility without holding state',()=>{
 for(const scene of Object.values(cutscenes)){
  const choice=choiceCamera(scene)
  assert.ok(choice.actor,'the silent choice frame keeps its performer')
  assert.equal(choice.actor.still,true)
  const rendered=shot=>Array.from({length:20},(_,id)=>npcVisibleInFrame(true,shot?.actor?.id,id,true))
  assert.equal(rendered(undefined).filter(Boolean).length,0,'ready / wide frames hide ambient actors')
  assert.deepEqual(rendered(choice).flatMap((visible,id)=>visible?[id]:[]),[choice.actor.id])
  for(const beat of [...scene.beats,...scene.outcomes]){
   const camera=shotCamera(beat.shot,.5,false,beat.line,beat.ms)
   assert.equal(rendered(camera).filter(Boolean).length,camera.actor?1:0)
  }
  assert.equal(npcVisibleInFrame(false,undefined,3,true),true,'scene ending immediately restores normal rendering')
  assert.equal(npcVisibleInFrame(false,undefined,3,false),false,'normal distance/menu culling is preserved')
 }
})

test('actual LAN Room clients view the same takes/choices, can skip only together, and reconnect with a fresh ID',{timeout:8000},async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const previous={WebSocket:globalThis.WebSocket,window:globalThis.window,location:globalThis.location}
 Object.assign(globalThis,{WebSocket,window:{setTimeout},location:{href:'http://127.0.0.1:'+server.address().port+'/'}})
 const endpoints=[]
 t.after(()=>{
  for(const e of endpoints)e.room.close()
  Object.assign(globalThis,previous)
  server.close()
 })
 let now=0,paired=false,holdInputs=false,dropped=0
 async function create(code){
  const seat=code?1:0,opened=Promise.withResolvers()
  const e={snapshot:null,ended:null,sent:[],received:[]}
  const session=e.session=new CutsceneSession({
   send:(wire,to)=>{e.sent.push(wire);e.room.send(wire,to)},
   show:(scene,side)=>{assert.equal(side,seat);e.snapshot=scene},
   hide:reason=>{e.snapshot=null;e.ended=reason},
  })
  e.room=new Room('lan',code,{
   ready:slot=>{assert.equal(slot,seat);opened.resolve()},
   join:id=>{if(id===1)paired=true},
   left:id=>{if(id===1){paired=false;session.disconnect(true,1,now)}},
   data:(id,wire)=>{
    e.received.push(wire)
    if(seat===0&&holdInputs&&wire.kind==='scene-input'){dropped++;return}
    session.receive(id,wire,seat,paired,now)
   },
   end:()=>session.reset(),
  })
  endpoints.push(e);await opened.promise;return e
 }
 async function waitFor(f,what){
  for(let n=0;n<150;n++){
   if(f())return
   await new Promise(resolve=>setTimeout(resolve,5))
  }
  assert.fail('Timed out waiting for '+what)
 }
 const host=await create(''),guest=await create(host.room.code)
 await waitFor(()=>paired,'guest')
 const start=()=>{
  host.session.queue(1)
  host.session.tick(now,1,paired,true)
 }
 start()
 await waitFor(()=>guest.snapshot?.phase==='ready','offer')
 const id=host.snapshot.id
 host.session.submit(command(host.snapshot,'cutscene-ready'),0,++now)
 await waitFor(()=>guest.snapshot?.ready[0]===true,'host-ready')
 assert.equal(guest.snapshot.phase,'ready')
 guest.session.submit(command(guest.snapshot,'cutscene-ready'),1,++now)
 await waitFor(()=>guest.snapshot?.phase==='playing','first take')
 for(const beat of cutscenes.gate.beats){
  assert.deepEqual(cutsceneFrame(host.snapshot),cutsceneFrame(guest.snapshot))
  const step=host.snapshot.step
  host.session.tick(now+=beat.ms,1,paired,true)
  await waitFor(()=>guest.snapshot?.step>step,'new take')
 }
 const choice=host.snapshot
 assert.deepEqual(choice,guest.snapshot)
 host.session.submit(command(choice,'cutscene-choice',1),0,++now)
 await waitFor(()=>guest.snapshot?.vote.votes[0]===1,'first vote')
 guest.session.submit(command(guest.snapshot,'cutscene-choice',1),1,++now)
 await waitFor(()=>guest.snapshot?.phase==='complete','outcome')
 assert.deepEqual(host.snapshot,guest.snapshot)
 assert.equal(guest.snapshot.resolution,1)
 host.session.tick(now+=cutsceneFrame(host.snapshot).ms,1,paired,true)
 await waitFor(()=>guest.ended==='finished','end of first scene')

 start()
 await waitFor(()=>guest.snapshot?.phase==='ready','second scene')
 guest.session.submit(command(guest.snapshot,'cutscene-skip'),1,++now)
 await waitFor(()=>host.snapshot?.skip[1]===true,'skip proposal')
 assert(host.session.active&&guest.session.active)
 host.session.submit(command(host.snapshot,'cutscene-skip'),0,++now)
 await waitFor(()=>guest.ended==='skipped','both agreed to skip')

 start()
 await waitFor(()=>guest.snapshot?.phase==='ready','third scene')
 const interrupted=host.snapshot.id
 const oldReady=host.sent.findLast(wire=>wire.kind==='scene-state'&&wire.scene?.id===interrupted)
 assert(oldReady)
 guest.room.close()
 await waitFor(()=>host.ended==='disconnect'&&!paired,'guest disconnect')
 const replacement=await create(host.room.code)
 await waitFor(()=>paired,'replacement guest')
 host.session.tick(++now,1,paired,true)
 await waitFor(()=>replacement.snapshot?.phase==='ready','fresh offer')
 assert.notEqual(replacement.snapshot.id,interrupted)
 assert.notEqual(replacement.snapshot.id,id)
 assert.deepEqual(replacement.snapshot.ready,[false,false])
 assert.deepEqual(replacement.snapshot.skip,[false,false])
 const freshId=replacement.snapshot.id
 host.room.send(oldReady,1)
 await waitFor(()=>replacement.received.some(wire=>wire.revision===oldReady.revision),'delayed pre-reconnect frame')
 assert.equal(replacement.snapshot.id,freshId,'the delayed old offer cannot replace the re-offer')

 holdInputs=true
 replacement.session.submit(command(replacement.snapshot,'cutscene-ready'),1,++now)
 await waitFor(()=>dropped===1,'arrival with no host ACK')
 assert.deepEqual(replacement.snapshot.ready,[false,false])
 assert.equal(host.session.leaveLocal(0,()=>assert.fail('host used guest-only exit')),false)
 assert.equal(replacement.session.leaveLocal(1,()=>replacement.room.close()),true)
 assert.equal(replacement.snapshot,null,'guest hid the scene synchronously')
 assert.equal(replacement.session.active,false)
 assert.equal(host.session.active,true,'host has not processed the disconnection yet')
 await waitFor(()=>!paired&&!host.session.active,'local close without an ACK')
 assert.equal(host.ended,'disconnect')
 assert.equal(dropped,1,'local exit did not send scene-input')

 holdInputs=false
 const visitor=await create(host.room.code)
 await waitFor(()=>paired,'guest after local exit')
 for(const sceneId of ['laundry','kettle','form-stamp-duo','tea-ledger-duo']){
  const data=cutscenes[sceneId]
  assert.equal(data.optional,true)
  assert.equal(data.beats.filter(beat=>beat.line).length+data.outcomes.filter(beat=>beat.line).length,3)
  assert(Math.max(...data.outcomes.map(beat=>beat.ms))+data.beats.reduce((ms,beat)=>ms+beat.ms,0)<=18000)
  const serial=data.atSerial
  const offer=()=>{
   host.session.queue(serial)
   host.session.tick(++now,serial,paired,true)
  }
  offer()
  await waitFor(()=>visitor.snapshot?.sceneId===sceneId,'optional offer')
  visitor.session.submit(command(visitor.snapshot,'cutscene-decline'),1,++now)
  await waitFor(()=>!visitor.session.active&&visitor.ended==='declined','optional offer declined locally')

  offer()
  await waitFor(()=>visitor.snapshot?.sceneId===sceneId,'new optional offer')
  host.session.submit(command(host.snapshot,'cutscene-ready'),0,++now)
  await waitFor(()=>visitor.snapshot?.ready[0]===true,'host-ready')
  assert.equal(visitor.snapshot.phase,'ready')
  visitor.session.submit(command(visitor.snapshot,'cutscene-ready'),1,++now)
  await waitFor(()=>visitor.snapshot?.phase==='playing','both ready')
  visitor.session.submit(command(visitor.snapshot,'cutscene-skip'),1,++now)
  await waitFor(()=>host.snapshot?.skip[1]===true,'one skip vote')
  assert(host.session.active&&visitor.session.active)
  host.session.submit(command(host.snapshot,'cutscene-skip'),0,++now)
  await waitFor(()=>!visitor.session.active&&visitor.ended==='skipped','both skip votes')

  offer()
  await waitFor(()=>visitor.snapshot?.sceneId===sceneId,'complete vignette offer')
  host.session.submit(command(host.snapshot,'cutscene-ready'),0,++now)
  await waitFor(()=>visitor.snapshot?.ready[0]===true,'host-ready before complete vignette')
  visitor.session.submit(command(visitor.snapshot,'cutscene-ready'),1,++now)
  await waitFor(()=>visitor.snapshot?.phase==='playing','complete vignette started')
  for(const beat of data.beats){
   assert.deepEqual(cutsceneFrame(visitor.snapshot),beat)
   const hostShot=shotCamera(cutsceneFrame(host.snapshot).shot,.5,true,cutsceneFrame(host.snapshot).line)
   const guestShot=shotCamera(cutsceneFrame(visitor.snapshot).shot,.5,true,cutsceneFrame(visitor.snapshot).line)
   assert.equal(hostShot.actor?.id,guestShot.actor?.id,'both local clients keep the same active actor')
   const step=host.snapshot.step
   host.session.tick(now+=beat.ms,serial,paired,true)
   await waitFor(()=>visitor.snapshot?.step>step,'vignette next beat')
  }
  assert.equal(visitor.snapshot.phase,'choice')
  assert.equal(choiceCamera(cutscenes[host.snapshot.sceneId]).actor.id,choiceCamera(cutscenes[visitor.snapshot.sceneId]).actor.id)
  const pick=sceneId==='laundry'||sceneId==='form-stamp-duo'?0:1
  host.session.submit(command(host.snapshot,'cutscene-choice',pick),0,++now)
  await waitFor(()=>visitor.snapshot?.vote.votes[0]===pick,'vignette host vote')
  visitor.session.submit(command(visitor.snapshot,'cutscene-choice',pick),1,++now)
  await waitFor(()=>visitor.snapshot?.phase==='complete','vignette outcome')
  assert.deepEqual(cutsceneFrame(host.snapshot),data.outcomes[pick])
  assert.deepEqual(cutsceneFrame(visitor.snapshot),data.outcomes[pick])
  host.session.tick(now+=data.outcomes[pick].ms,serial,paired,true)
  await waitFor(()=>!visitor.session.active&&visitor.ended==='finished','vignette fully finished')
  assert.equal(npcVisibleInFrame(host.session.active,undefined,3,true),true)
  assert.equal(npcVisibleInFrame(visitor.session.active,undefined,3,true),true)
 }
})
