import {people} from './content.ts'
import {incidents} from './jokes.ts'
import {creditSharedService,reportId} from './service.ts'
import {availableErrandChoices,currentRankErrand,errandChoiceText} from './rank-errands.ts'
import {apply,cur,type Action,type State} from './sim.ts'
import {lines} from './talk.ts'
import type {SharedDialogueDraft,SharedDialogueInput} from './shared-dialogue.ts'

export function requiresSharedVote(state:State,action:Action){
 return action.type==='bond'||action.type==='report'||action.type==='routine'||action.type==='advance'&&cur(state)?.kind==='talk'
}
/** Only the host's resolved two-seat ballot uses this; ordinary sends cannot claim a story credit. */
export function applySharedDecision(state:State,action:Action,seat:0|1){
 const rank=state.rank
 const assisted=action.type==='report'||action.type==='routine'||action.type==='advance'&&cur(state)?.kind==='talk'
 if(!requiresSharedVote(state,action)||!apply(state,action,seat))return false
 if(assisted&&state.rank===rank)creditSharedService(state)
 return true
}
type Opening=Extract<SharedDialogueInput,{kind:'dialogue-open'}>
type Preparation=
 |{error:string}
 |{draft:SharedDialogueDraft;readAction:(state:State,choice:number)=>Action|'decline'|undefined}

export function prepareSharedDialogue(state:State,input:Opening,nearby:number|undefined,tool:string):Preparation{
 const serial=state.serial
 if(input.serial!==serial)return {error:'Обстановка изменилась. Откройте обсуждение ещё раз.'}
 if(input.source==='talk'){
  const id=input.npc
  if(id===undefined||nearby!==id||!state.soldiers[id])
   return {error:'Подойдите к собеседнику и попробуйте ещё раз.'}
  const n=state.soldiers[id].quotes,task=cur(state)
  const main=task?.kind==='talk'&&task.target===id
  const [prompt,options,reactions]=lines(state,id,tool)
  return {
   draft:{source:'talk',title:people[id].name,prompt,options,npc:id,reactions:main?reactions.map(r=>r+' '+task.done):reactions},
   readAction(current,style){
    if(current.serial!==serial||current.soldiers[id]?.quotes!==n)return
    return main?{type:'advance',seq:serial,style}:{type:'bond',id,n,style}
   }
  }
 }
 if(input.source==='errand'){
  const errand=currentRankErrand(state),rank=state.rank
  if(!errand?.ready||errand.key!==input.window)return {error:'Это поручение уже закрыто или ещё не готово.'}
  const choices=availableErrandChoices(state)
  if(!choices.length)return {error:'Для текущего звания или бюджета нет доступных решений.'}
  const window=errand.key
  return {
   draft:{source:'errand',title:errand.spec.title,prompt:errand.spec.setup,
    options:[...choices.map(choice=>choice.label+' • '+errandChoiceText(choice,state)),'Не вмешиваться'],
    reactions:[...choices.map(()=>errand.spec.finish),'Поручение идёт своим чередом. Ресурсы и прогресс не изменились.']},
   readAction(current,choice){
    const active=currentRankErrand(current)
    if(current.serial!==serial||current.rank!==rank||!active?.ready||active.key!==window)return
    if(choice===choices.length)return 'decline'
    const pick=choices[choice]
    if(!pick||!availableErrandChoices(current).some(option=>option.id===pick.id))return
    return {type:'routine',window,choice:pick.id}
   }
  }
 }
 const id=reportId(state),rank=state.rank,report=state.service.report,period=Math.floor(state.service.time/53)
 if(id<0||id!==input.report)return {error:'Этот рапорт уже недоступен.'}
 const [prompt,...options]=incidents[id]
 return {
  draft:{source:'report',title:'Входящий рапорт',prompt,
   options:options.slice(0,3).map((text,i)=>text+' • '+['дисциплина','снабжение','уважение'][i]),
   reactions:options.slice(3,6)},
  readAction(current,choice){
   if(current.serial!==serial||current.rank!==rank||current.service.report!==report||
    Math.floor(current.service.time/53)!==period||reportId(current)!==id)return
   return {type:'report',id,choice,rank}
  }
 }
}
