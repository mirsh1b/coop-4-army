import {chapters,people,ranks} from './content.ts'
import {btn,esc,key} from './design.ts'
import {clock} from './map.ts'
import {availableErrandChoices,canDiscussRankErrand,currentRankErrand,ERRAND_CHOICES,errandChoiceText,meetingLabel} from './rank-errands.ts'
import {courses,passed,remaining,timeText} from './service.ts'
import type {State} from './sim.ts'

const RANK_RESPONSIBILITY=[
 'Личные задания и простые записи в сводке. Никому не передаёшь свою смену.',
 'Первый подчинённый и первые приказы [Q]. Проверяешь, что один назначенный человек дошёл до места.',
 'Выбираешь стиль управления и можешь распределять обязанности по общему поручению. Следишь за дисциплиной и казной.',
 'Ведёшь сразу несколько дел: в подчинении также младшие сержанты, наряд до пяти человек.',
 'В программе службы появляются кадровые решения. Освобождай людей от текущих дел до назначения.',
 'Дом офицеров и буфет открыты. В общем поручении можешь выделять расходники из казны.',
 'Допуск в комендатуру. Доверенный помощник может подобрать состав наряда, но за результат отвечаешь ты.',
 'Допуск в штаб. Можешь утвердить общий порядок по межранговому делу за счёт казны.',
 'Готовишь итоговые решения комиссии и распоряжаешься офицерским составом.',
 'Свободная служба. Можешь менять доверенных назначенцев; распоряжаешься всей общей казной.',
] as const

function choiceButton(choice:typeof ERRAND_CHOICES[number],s:State){
 const change=errandChoiceText(choice,s)
 return btn(`routine-${choice.id}`,`${choice.label} · ${change}`,'paper','quiet')
  .replace('<button','<button '+(s.rub<choice.cost?'disabled':''))
}

function lifeCardView(s:State,shared:boolean,declinedWindow?:number){
 const errand=currentRankErrand(s)
 if(!errand)return {id:'inactive',html:'<p>Сейчас нет общего поручения. Сверки открываются в течение игрового дня.</p>'}
 const {lead,runner,spec,meeting,pickup,review,ready,busy,stage,waiting,choice,end}=errand
 const declined=shared&&declinedWindow===errand.key
 const peopleText=`${people[lead].name} и ${people[runner].name}`
 const hint=choice?'Запись внесена. Бойцы возвращаются к обычному распорядку.':
  declined?'Вместе решили не вмешиваться. Ресурсы не изменились.':
  busy?'Один из участников занят другим делом.':
  stage==='pickup'?`Документы ещё собирают: ${meetingLabel(pickup.site)}.`:
  stage==='review'&&review?`Бумаги на промежуточной сверке: ${meetingLabel(review.site)}.`:
  waiting?'Бумаги на месте. Оформить решение можно с началом встречи.':
  ready?'Бумаги на месте. Можно оформить решение.':'Участники ещё идут к месту встречи.'
 const options=ERRAND_CHOICES.filter(item=>item.rank<=s.rank)
 const available=availableErrandChoices(s)
 const controls=shared
  ?`<p>Оба игрока выбирают решение. Доступно: ${available.map(o=>esc(o.label)).join(' · ')}.</p><div class="actions">${btn('routine-discuss','Обсудить вместе','team','quiet')}</div>`
  :`<div class="actions">${options.map(item=>choiceButton(item,s)).join('')}</div>
    ${options.some(item=>item.cost>s.rub)?'<p class="fine">На часть решений в общей казне не хватает рублей.</p>':''}`
 return {id:[errand.key,stage,Number(ready),Number(busy),Number(waiting),choice||'',Number(declined),Number(shared),s.rank,Math.min(s.rub,2)].join(':'),
  html:`<h4>${esc(spec.title)}</h4><p>${esc(spec.setup)}</p>
   <div class="fine">${esc(peopleText)} · ${esc(meetingLabel(meeting.site))} · до ${clock(end)}</div>
   <p role="status">${esc(hint)}</p>${canDiscussRankErrand(errand,shared?declinedWindow:undefined)?controls:''}
   ${choice?`<p>${esc(spec.finish)}</p>`:''}`}
}

export function rankLifeCard(s:State,shared=false,declinedWindow?:number){
 const view=lifeCardView(s,shared,declinedWindow)
 return `<section class="rankLife" aria-label="Жизнь части"><h3>Жизнь части</h3>
  <div data-rank-life="${view.id}">${view.html}</div></section>`
}

export function syncRankLife(root:ParentNode,s:State,shared=false,declinedWindow?:number){
 const body=root.querySelector<HTMLElement>('[data-rank-life]')
 if(!body)return
 const view=lifeCardView(s,shared,declinedWindow)
 if(body.dataset.rankLife!==view.id){body.dataset.rankLife=view.id;body.innerHTML=view.html}
}

/** The preview does not grant capabilities. These keys describe existing simulation gates. */
export function rankProgressCard(s:State,rank:number){
 const own=rank===s.rank
 const responsibilities=RANK_RESPONSIBILITY[rank-1]
 const options=ERRAND_CHOICES.filter(item=>item.rank<=rank)
 const progress=own&&rank<10
  ?`<p>До звания «${ranks[rank].title}»: задания ${s.step}/${chapters[rank-1].tasks.length} · нормативы ${passed(s)}/${courses[rank-1].length} · ${s.service.certified?'смена сдана':'осталось активной службы '+timeText(remaining(s))}.</p>
   <div class="fine">${key('J')} Задания · ${key('V')} Смена · затем заключительное задание</div>`
  :own?'<p>Это высшее звание. Нового повышения нет; общие дела и приказы остаются доступны.</p>':'<p class="fine">Просмотр звания. Для общих поручений действует текущее общее звание комнаты.</p>'
 return `<section class="rankProgress" aria-label="Роль и продвижение"><h3>Роль и продвижение</h3><p>${esc(responsibilities)}</p>
  ${progress}<div class="fine">Решения по общему поручению: ${options.map(o=>esc(o.label)).join(' · ')}</div></section>`
}
