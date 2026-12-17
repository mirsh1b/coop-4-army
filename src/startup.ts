import './style.css'
import './startup-recovery.css'
import {launchGame,type StartupFailure} from './startup-recovery.ts'

function showRecovery(kind:StartupFailure){
 const loading=document.getElementById('loading')
 const template=document.querySelector<HTMLTemplateElement>('#startup-recovery')
 if(!loading||!template)return
 const panel=template.content.cloneNode(true) as DocumentFragment
 const heading=panel.querySelector<HTMLElement>('#startup-error-title')!
 if(kind==='startup'){
  heading.textContent='Не удалось запустить игру'
  panel.querySelector('#startup-error-copy')!.textContent='Загрузка прервалась. Попробуйте запустить игру снова.'
  panel.querySelector('#startup-error-help')!.textContent='Проверьте соединение и повторите запуск. Если ошибка повторится, откройте страницу в другом браузере.'
 }
 panel.querySelector('#startup-retry')!.addEventListener('click',()=>location.reload())
 const screen=document.getElementById('screen')
 if(screen)screen.inert=true
 loading.classList.add('startup-failed')
 loading.replaceChildren(panel)
 heading.focus()
}

void launchGame(()=>import('./main.ts'),(kind,error)=>{
 console.error('Ошибка запуска игры',error)
 showRecovery(kind)
})
