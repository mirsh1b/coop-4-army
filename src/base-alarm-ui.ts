import {btn} from './design.ts'
import {sheet} from './panels.ts'
import {alarmSteps,alarmSymbols,type AlarmSeat,type AlarmState} from './base-alarm.ts'

const duck='<svg viewBox="0 0 42 28" width="32" height="22" aria-hidden="true"><path fill="currentColor" d="M2 14l11 1 5 5 1-10 7-7 9 2 6 6-7 1-5 10-10 4-11-3z"/><path fill="#35261a" d="M29 6h2v2h-2z"/><path fill="none" stroke="#35261a" d="M8 16l11 4 10 2"/></svg>'
const controls=(a:AlarmState,seat:AlarmSeat)=>btn('alarm:stop',a.phase==='ready'?'Не вмешиваться':'Выйти из события','back','quiet')+
 (seat?btn('alarm:leave','Выйти из комнаты','','quiet'):'')
export function alarmMarkup(a:AlarmState,seat:AlarmSeat){
 const step=alarmSteps[a.round],other=seat===0?1:0
 const ready=a.phase==='ready'
 const action=ready?btn('alarm:ready','Готов спасать','team','cta'):
  alarmSymbols.map((label,i)=>btn('alarm:'+i,label,'',i===0?'cta':'quiet')).join('')
 return sheet('Бумажная тревога',`<div class="alarm-banner"><b>${ready?'ТРЕВОГА · УЧЕБНАЯ':`ЭТАП ${a.round+1} ИЗ 3`}</b><span id="alarm-clock" aria-hidden="true">${Math.ceil(a.ms/1000)} с</span></div>
 <div class="alarm-ducks" aria-hidden="true">${[0,1,2].map(n=>`<span class="${!ready&&n<a.round?'saved':!ready&&n===a.round?'rescue':''}">${duck}</span>`).join('')}</div>
 <p><b>${step.npc}:</b> ${step.line}</p>
 <p role="status">${ready
  ?'Это необязательное событие. Оно начнётся только после согласия обоих.'
  :`Твой пост: <b>${step.moves[seat]}</b>. Знак для напарника: <b>${alarmSymbols[a.codes[a.round*2+other]]}</b>. ${a.clued[other]?'Тебе передали: <b>'+alarmSymbols[a.codes[a.round*2+seat]]+'</b>.':'Жди знак от напарника.'}`}</p>
 <p class="fine" role="status">Ты: ${a.seats[seat]?'✓ готово':'ожидается'} · Напарник: ${a.seats[other]?'✓ готово':'ожидается'}${!a.seats[seat]&&a.miss[seat]?' · Не тот знак, попробуй снова.':''}</p>
 <div class="choices" aria-label="Действия">${!ready&&!a.clued[seat]?btn('alarm:hint','Передать знак напарнику','team','cta'):''}${!a.seats[seat]&&(ready||a.clued[other])?action:''}${controls(a,seat)}</div>
 <p class="fine">${ready?'На три этапа даётся 48 секунд. Передавайте друг другу знаки прямо здесь.':'Стрелки не нужны: выбирай знак кнопкой или клавишей 1, 2, 3. Можно выйти без штрафа.'}</p>`,false,'В/Ч 404 // ВЫМЫШЛЕННЫЙ ИНЦИДЕНТ')
}
