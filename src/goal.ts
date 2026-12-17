import {esc} from './design.ts'
import {activities,courses,passed,qualified,remaining,sharedCreditCandidate} from './service.ts'
import {cur,currentJob,type State} from './sim.ts'

export function currentGoal(s:State){
 const task=cur(s)
 const total=s.rank<10?courses[s.rank-1].length:0
 const count=total?passed(s):s.service.score
 const onDuty=task?.kind==='duty'
 const canSubmit=onDuty&&qualified(s)
 const activeOrder=task?.kind==='order'&&!!currentJob(s)
 const status=!total?'':s.service.certified?'Смена сдана.':
  !onDuty?'Сдача смены откроется после текущих заданий.':
  canSubmit?'Готово к сдаче · Программа смены [V].':
  count<total?'Закрой оставшиеся нормативы в программе смены [V].':
  'Нормативы выполнены. Продолжай активную службу до окончания смены.'
 const hint=onDuty?status:activeOrder?'Приказ выполняется. Дождись доклада.':
  task?.detail||'Часть под твоим началом. Открывай Q, чтобы отдавать приказы.'
 const title=task?.title||'Свободная служба'
 const credited=s.service.sharedCredit
 const candidate=sharedCreditCandidate(s)
 const shared=total&&!s.service.certified?(credited!==undefined&&activities[credited]?'За общее решение зачтён один повтор: «'+activities[credited][0]+'».':
  candidate!==undefined?'Одно совместное сюжетное решение, рапорт или поручение засчитывает один повтор норматива. Активное время не сокращается.':''):''
 const key=[s.rank,s.step,Number(s.service.certified),Number(activeOrder),count,Number(remaining(s)===0),credited??'',Number(!!shared)].join(':')
 return {title,hint,status,total,count,canSubmit,key,shared}
}

function goalBody(goal:ReturnType<typeof currentGoal>){
 const progress=goal.total?`<b>Нормативы: ${goal.count}/${goal.total}</b><progress aria-label="Выполнено нормативов" max="${goal.total}" value="${goal.count}"></progress>`:
  `<b>Зачётов: ${goal.count}</b>`
 return `<div class="goalHead"><strong>${esc(goal.title)}</strong><div class="goalProgress">${progress}</div></div>
 <p>${esc(goal.hint)}</p>${goal.status&&goal.status!==goal.hint?`<p class="goalStatus">${esc(goal.status)}</p>`:''}${goal.shared?`<p class="fine">${esc(goal.shared)}</p>`:''}`
}

export function goalCard(s:State){
 const goal=currentGoal(s)
 return `<section class="goalCard" aria-label="Текущая цель"><div class="eyebrow">Текущая цель</div>
 <div data-service-goal="${goal.key}" aria-live="polite" aria-atomic="true">${goalBody(goal)}</div></section>`
}

export function syncGoalCard(root:ParentNode,s:State){
 const goal=currentGoal(s)
 const body=root.querySelector<HTMLElement>('[data-service-goal]')
 if(body&&body.dataset.serviceGoal!==goal.key){
  body.dataset.serviceGoal=goal.key
  body.innerHTML=goalBody(goal)
 }
 return goal
}
