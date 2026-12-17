import {btn,esc,key} from './design.ts'
import {sharedDialogueCaptions} from './shared-dialogue-voice.ts'
import type {DialogueCancellation,Seat,SharedDialogueSnapshot} from './shared-dialogue.ts'

const seatName=(seat:Seat)=>seat===0?'ведущий':'напарник'
const cancellation:Record<DialogueCancellation,string>={
 'guest-left':'Напарник отключился. Голоса сброшены, решение не применено. Начните заново после его возвращения.',
 cancelled:'Обсуждение отменено. Решение не применено.',
 timeout:'Время на обсуждение вышло. Решение не применено. Его можно открыть снова.',
 outdated:'Обстановка изменилась. Старое решение не применено. Начните обсуждение заново.'
}
export const dialogueAction=(id:string,target:number|'close'|'cancel'|'leave')=>`shared:${id}:${target}`
type DialogueKey=Pick<KeyboardEvent,'code'|'repeat'|'altKey'|'ctrlKey'|'metaKey'|'shiftKey'>
export function sharedDialogueShortcut(scene:SharedDialogueSnapshot,event:DialogueKey,nativeButton=false){
 if(event.repeat||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return
 if(event.code==='Escape')return dialogueAction(scene.id,scene.phase==='voting'?'cancel':'close')
 if(scene.phase==='voting'&&/^Digit[1-9]$/.test(event.code)){
  const choice=Number(event.code.slice(-1))-1
  if(choice<scene.options.length)return dialogueAction(scene.id,choice)
 }
 if(scene.phase!=='voting'&&event.code==='Enter'&&!nativeButton)return dialogueAction(scene.id,'close')
}
export function sharedDialogueMarkup(scene:SharedDialogueSnapshot,you:Seat,sent=false,voiced=false){
 const open=scene.phase==='voting'
 const mine=scene.ballot.votes[you]
 const other=scene.ballot.votes[you===0?1:0]
 const title=scene.source==='report'?'Общий рапорт':scene.source==='errand'?'Общее поручение':'Общий разговор'
 const voting=`
 ${scene.source==='report'?'<p class="fine">'+sharedDialogueCaptions.report+'</p>':''}
 <p>${esc(scene.prompt)}</p>
 <p class="fine">Открыл ${seatName(scene.initiator)}. У каждого один голос, изменить его нельзя. При разногласии решает ${seatName(scene.ballot.tieSeat)}; на следующей ничьей приоритет переходит другому.</p>
 <p role="status">${mine!==null?'Ваш голос принят.':sent?'Отправляем ваш голос…':'Выберите один вариант.'} ${other===null?'Второй голос ещё не подан.':'Второй игрок уже проголосовал.'}</p>
 <div class="choices">${scene.options.map((option,i)=>`<button type="button" class="${mine===i?'selected':''}" aria-keyshortcuts="${i+1}" aria-pressed="${mine===i}" data-a="${dialogueAction(scene.id,i)}"${mine!==null||sent?' disabled':''}>${key(String(i+1))}<span>${esc(option)}</span></button>`).join('')}</div>
 <div class="actions">${btn(dialogueAction(scene.id,'cancel'),'Отменить обсуждение','back','quiet')}</div>
 <p class="fine">На два голоса даётся 45 секунд. Отмена или выход прерывают только незавершённое решение.</p>
 ${you===1?`<div class="actions">${btn(dialogueAction(scene.id,'leave'),'Выйти из комнаты','back','quiet')}</div>
  <p class="fine">Если ведущий не отвечает, можно выйти. Пока комната открыта, в неё можно вернуться по тому же коду.</p>`:''}`
 const result=scene.phase==='resolved'
  ?`<p class="fine">${sharedDialogueCaptions.resolved}</p><p><b>${scene.tied?'Голоса разошлись. Применён выбор: '+seatName(scene.ballot.tieSeat)+'.':'Вы пришли к согласию.'}</b></p>
  <p>Ведущий: ${esc(scene.options[scene.ballot.votes[0]!])}<br>Напарник: ${esc(scene.options[scene.ballot.votes[1]!])}</p>
  <div class="dialogSelection" role="status">${key(String(scene.winner+1))}<span><b>Общее решение</b>${esc(scene.options[scene.winner])}</span></div>
  <p>${esc(scene.reaction)}</p>`
  :scene.phase==='cancelled'?'<p role="status">'+esc(cancellation[scene.reason])+'</p>':''
 const voiceControls=voiced?`<div class="actions">${btn('voiceReplay','Повторить реплику','sound','quiet')}${btn('voiceStop','Остановить звук','mute','quiet')}</div>`:''
 return `<div class="shade"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="shared-dialogue-title" tabindex="-1">
 <header><div><div class="eyebrow">${title}</div><h2 id="shared-dialogue-title" tabindex="-1">${esc(scene.title)}</h2></div></header>
 <article>${open?voting:result+btn(dialogueAction(scene.id,'close'),'В часть','play','cta')}${voiceControls}</article></section></div>`
}
