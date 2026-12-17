import test from 'node:test'
import assert from 'node:assert/strict'
import {SharedDialogueHost,DIALOGUE_WINDOW_MS,acceptDialogueVersion,emptyDialogueVersion,isSharedDialogueInput} from '../src/shared-dialogue.ts'

const draft={source:'talk',title:'Speaker',prompt:'Pick',options:['A','B','C'],reactions:['Reaction A','Reaction B','Reaction C']}
test('both seats vote independently and activity resolves once even on re-entry',()=>{
 const host=new SharedDialogueHost('pair')
 const applied=[]
 const opening=host.open(1,draft,0,choice=>{
  applied.push(choice)
  assert.equal(host.vote(0,opening.scene.id,0,2),undefined)
  assert.equal(host.open(1,draft,2,()=>true),undefined)
  return true
 })
 const id=opening.scene.id
 assert.deepEqual(host.vote(0,id,1,1).scene.ballot.votes,[1,null])
 assert.equal(host.vote(0,id,2,2),undefined)
 assert.equal(host.vote(1,'old.1',2,2),undefined)
 assert.equal(host.vote(1,id,1,3).scene.winner,1)
 assert.equal(host.vote(1,id,1,4),undefined)
 assert.deepEqual(applied,[1])
})
test('tie preference is visible before voting, independent of order, and alternates',()=>{
 const host=new SharedDialogueHost('pair')
 const applied=[]
 for(const [seat,first,second] of [[1,1,0],[0,0,1],[1,1,0]]){
  const scene=host.open(0,draft,0,choice=>(applied.push(choice),true)).scene
  assert.equal(scene.ballot.tieSeat,seat)
  host.vote(first,scene.id,first,1)
  const resolved=host.vote(second,scene.id,second,2).scene
  assert.equal(resolved.winner,seat)
  assert.equal(resolved.tied,true)
 }
 assert.deepEqual(applied,[1,0,1])
})
test('disconnect, expiry, outdated effect and duplicate open cannot commit or reuse stale inputs',()=>{
 const host=new SharedDialogueHost('pair')
 let effects=0
 const commit=()=>{effects++;return true}
 const a=host.open(1,draft,0,commit).scene
 host.vote(0,a.id,0,5)
 assert.equal(host.cancel('guest-left').scene.reason,'guest-left')
 assert.equal(host.vote(1,a.id,0,7),undefined)
 host.resetGuest()
 assert.equal(host.acceptOpen(1,1),true)
 assert.equal(host.acceptOpen(1,1),false)
 const b=host.open(1,draft,10,commit).scene
 assert.notEqual(a.id,b.id)
 assert.equal(host.vote(1,a.id,0,20),undefined)
 assert.equal(host.vote(1,b.id,1,10+DIALOGUE_WINDOW_MS).scene.reason,'timeout')
 const c=host.open(0,draft,0,()=>false).scene
 host.vote(0,c.id,0,1)
 assert.equal(host.vote(1,c.id,0,2).scene.reason,'outdated')
 assert.equal(host.vote(1,c.id,0,3),undefined)
 assert.equal(effects,0)
})
test('malformed messages and stale incoming states are ignored',()=>{
 const host=new SharedDialogueHost('pair')
 const a=host.open(0,draft,0,()=>true),b=host.vote(0,a.scene.id,1,5)
 assert.equal(acceptDialogueVersion(emptyDialogueVersion(),b).scene.id,a.scene.id)
 assert.equal(acceptDialogueVersion(b,a),undefined)
 assert.equal(acceptDialogueVersion(b,{revision:100,scene:a.scene}),undefined,'a larger revision cannot erase a vote')
 assert.equal(acceptDialogueVersion(b,{revision:100,scene:{...b.scene,prompt:'different'}}),undefined,'a later packet cannot rewrite the pending decision')
 const resolved=host.vote(1,a.scene.id,1,6)
 assert.equal(acceptDialogueVersion(b,resolved)?.scene.phase,'resolved')
 assert.equal(acceptDialogueVersion(resolved,{revision:100,scene:b.scene}),undefined,'a later packet cannot reopen a completed ballot')
 assert.equal(acceptDialogueVersion(b,{revision:100,scene:{...a.scene,options:['A']}}),undefined)
 assert.equal(isSharedDialogueInput({kind:'dialogue-vote',id:a.scene.id,choice:0.5}),false)
 assert.equal(isSharedDialogueInput({kind:'dialogue-open',source:'report',serial:0,attempt:1,npc:0}),false)
})

test('the waiting UI does not disclose the other choice before both votes are in',async ()=>{
 const {sharedDialogueMarkup}=await import('../src/shared-dialogue-ui.ts')
 const host=new SharedDialogueHost('pair')
 const opened=host.open(0,{...draft,options:['<A>','B','C']},0,()=>true).scene
 const waiting=host.vote(0,opened.id,0,1).scene
 assert.match(sharedDialogueMarkup(waiting,1),/Второй игрок уже проголосовал/)
 assert.match(sharedDialogueMarkup(waiting,1),/shared:pair\.1:leave.*Выйти из комнаты/)
 assert.doesNotMatch(sharedDialogueMarkup(waiting,0),/shared:pair\.1:leave/)
 assert.doesNotMatch(sharedDialogueMarkup(waiting,1),/Ведущий:|Общее решение|<A>/)
 assert.match(sharedDialogueMarkup(waiting,0),/Ваш голос принят/)
 assert.match(sharedDialogueMarkup(waiting,0),/aria-pressed="true"[^>]+disabled/)
 const result=host.vote(1,opened.id,0,2).scene
 assert.match(sharedDialogueMarkup(result,1),/Ведущий: &#60;A&#62;/)
 assert.match(sharedDialogueMarkup(result,1),/Общее решение/)
 assert.doesNotMatch(sharedDialogueMarkup(result,1),/shared:pair\.1:leave/)
})

test('dialogue gameplay refuses stale context and separates story, NPC and report actions',async ()=>{
 const {initial,cur}=await import('../src/sim.ts')
 const {reportId}=await import('../src/service.ts')
 const {prepareSharedDialogue,requiresSharedVote}=await import('../src/shared-dialogue-game.ts')
 const game=initial(),id=cur(game).target
 assert.ok('error' in prepareSharedDialogue(game,{kind:'dialogue-open',source:'talk',serial:0,attempt:1,npc:id},id+1,''))
 const story=prepareSharedDialogue(game,{kind:'dialogue-open',source:'talk',serial:0,attempt:1,npc:id},id,'')
 assert.deepEqual(story.readAction(game,1),{type:'advance',seq:0,style:1})
 assert.equal(requiresSharedVote(game,story.readAction(game,1)),true)
 game.serial++
 assert.equal(story.readAction(game,1),undefined)
 game.serial--
 const regular=prepareSharedDialogue(game,{kind:'dialogue-open',source:'talk',serial:0,attempt:2,npc:id+1},id+1,'')
 assert.deepEqual(regular.readAction(game,0),{type:'bond',id:id+1,n:0,style:0})
 game.soldiers[id+1].quotes++
 assert.equal(regular.readAction(game,0),undefined)
 game.service.time=53
 const report=prepareSharedDialogue(game,{kind:'dialogue-open',source:'report',serial:0,attempt:3,report:reportId(game)},undefined,'')
 assert.equal(report.readAction(game,1).type,'report')
 game.service.time+=53*16
 assert.equal(report.readAction(game,1),undefined,'same report index in a new period is not the same decision')
})

test('each local device plays one cue per scene phase despite updates and replayed snapshots',async ()=>{
 const {sharedDialogueMarkup}=await import('../src/shared-dialogue-ui.ts')
 const {sharedDialogueVoiceChange,sharedDialogueCaptions}=await import('../src/shared-dialogue-voice.ts')
 const host=new SharedDialogueHost('pair')
 const scene=host.open(0,{...draft,source:'report'},0,()=>true).scene
 const hostVoice=sharedDialogueVoiceChange(scene,'')
 const guestVoice=sharedDialogueVoiceChange(scene,'')
 assert.deepEqual(hostVoice,guestVoice)
 assert.equal(hostVoice.cue.lineId,'shared-report-open')
 assert.ok(sharedDialogueMarkup(scene,0).includes(sharedDialogueCaptions.report))
 const waiting=host.vote(0,scene.id,0,1).scene
 assert.equal(sharedDialogueVoiceChange(waiting,hostVoice.eventId),undefined)
 const resolved=host.vote(1,scene.id,0,2).scene
 const done=sharedDialogueVoiceChange(resolved,hostVoice.eventId)
 assert.equal(done.cue.lineId,'shared-ballot-resolved')
 assert.ok(sharedDialogueMarkup(resolved,1).includes(sharedDialogueCaptions.resolved))
 assert.equal(sharedDialogueVoiceChange(resolved,done.eventId),undefined)
 const ordinary=host.open(0,{...draft,npc:3},3,()=>true).scene
 assert.deepEqual(sharedDialogueVoiceChange(ordinary,done.eventId).cue,
  {eventId:ordinary.id+':voting',npc:3,caption:ordinary.prompt})
 const cancelled=host.cancel('guest-left').scene
 assert.equal(sharedDialogueVoiceChange(cancelled,ordinary.id+':voting').cue,undefined)
})

test('an entry-level errand offers a real two-option ballot and declining mutates nothing',async ()=>{
 const {initial,tick,apply}=await import('../src/sim.ts')
 const {currentRankErrand}=await import('../src/rank-errands.ts')
 const {spawn}=await import('../src/map.ts')
 const {prepareSharedDialogue,requiresSharedVote}=await import('../src/shared-dialogue-game.ts')
 const game=initial()
 game.rub=0;game.minutes=525
 while(game.minutes<633&&!currentRankErrand(game)?.ready)tick(game,.2,spawn,-1,false)
 const errand=currentRankErrand(game)
 assert.ok(errand?.ready)
 const input={kind:'dialogue-open',source:'errand',attempt:1,serial:game.serial,window:errand.key}
 assert.equal(isSharedDialogueInput(input),true)
 assert.equal(isSharedDialogueInput({...input,window:undefined}),false)
 assert.ok('error' in prepareSharedDialogue(game,{...input,window:errand.key+1},undefined,''))
 const prepared=prepareSharedDialogue(game,input,undefined,'')
 assert.equal(prepared.draft.options.length,2,'free intervention plus a real decline option')
 assert.equal(prepared.draft.options.at(-1),'Не вмешиваться')
 assert.equal(prepared.readAction(game,1),'decline')
 const action=prepared.readAction(game,0)
 assert.equal(requiresSharedVote(game,action),true)
 assert.equal(apply(game,action),true)
 assert.equal(prepared.readAction(game,0),undefined)
})

test('keyboard spam, modifiers and native buttons cannot cast or dismiss a second time',async ()=>{
 const {sharedDialogueShortcut,dialogueAction}=await import('../src/shared-dialogue-ui.ts')
 const host=new SharedDialogueHost('pair')
 const scene=host.open(0,draft,0,()=>true).scene
 const event=(code,changes={})=>({code,repeat:false,altKey:false,ctrlKey:false,metaKey:false,shiftKey:false,...changes})
 assert.equal(sharedDialogueShortcut(scene,event('Digit1')),dialogueAction(scene.id,0))
 assert.equal(sharedDialogueShortcut(scene,event('Digit1',{repeat:true})),undefined)
 assert.equal(sharedDialogueShortcut(scene,event('Digit1',{ctrlKey:true})),undefined)
 assert.equal(sharedDialogueShortcut(scene,event('Digit9')),undefined)
 assert.equal(sharedDialogueShortcut(scene,event('Enter')),undefined)
 assert.equal(sharedDialogueShortcut(scene,event('Escape')),dialogueAction(scene.id,'cancel'))
 host.vote(0,scene.id,0,1)
 const resolved=host.vote(1,scene.id,0,2).scene
 assert.equal(sharedDialogueShortcut(resolved,event('Digit1')),undefined)
 assert.equal(sharedDialogueShortcut(resolved,event('Enter',{repeat:true})),undefined)
 assert.equal(sharedDialogueShortcut(resolved,event('Enter'),true),undefined)
 assert.equal(sharedDialogueShortcut(resolved,event('Enter')),dialogueAction(scene.id,'close'))
})
