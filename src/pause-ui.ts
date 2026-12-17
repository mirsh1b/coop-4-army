import {btn,esc} from './design.ts'
import {sheet} from './panels.ts'

export function pauseMarkup(coop:boolean,captureCursor:boolean,code?:string){
 const status=coop?'Мир продолжает жить, пока открыто меню.':'Игра на паузе. Прогресс сохранён в этом браузере.'
 return sheet(coop?'Меню':'Пауза',`<p id="pause-status">${status}</p>
 <div class="choices">${btn('close','Продолжить','play','cta')}
 ${captureCursor?btn('drag','Играть без захвата мыши'):''}
 ${btn('options','Настройки и управление','options')}
 ${code?btn('room','Комната • '+esc(code),'team')+btn('pauseinvite','Копировать приглашение','paper'):''}
 ${btn('home','В главное меню','back')}</div>
 <p class="fine">Для обзора без захвата удерживайте кнопку мыши или используйте стрелки.</p>
 <p class="fine">${coop?'Покой числится в самоволке.':'Даже у бардака есть обеденный перерыв.'}</p>`)
}

export function focusPauseDialog(screen:HTMLElement,action:string){
 const dialog=screen.querySelector('.sheet')
 const title=dialog?.querySelector('h2')
 if(!dialog||!title)return
 title.id='pause-dialog-title'
 dialog.setAttribute('role','dialog')
 dialog.setAttribute('aria-modal','true')
 dialog.setAttribute('aria-labelledby',title.id)
 if(dialog.querySelector('#pause-status'))dialog.setAttribute('aria-describedby','pause-status')
 ;(dialog.querySelector<HTMLButtonElement>(`[data-a="${action}"]:not(.exit)`)||
   dialog.querySelector<HTMLButtonElement>('.exit'))?.focus({preventScroll:true})
}

export function wrapPauseTab(screen:HTMLElement,event:KeyboardEvent){
 const buttons=screen.querySelectorAll<HTMLElement>('.sheet button:not(:disabled), .sheet input:not(:disabled)')
 if(!buttons.length)return
 const first=buttons[0],last=buttons[buttons.length-1],focused=screen.ownerDocument.activeElement
 if(!screen.contains(focused)||(event.shiftKey?focused===first:focused===last)){
  event.preventDefault()
  ;(event.shiftKey?last:first).focus()
 }
}
