export type InviteKind='code'|'link'

export const lobbyCopy={
 greeting:'Один за всех, а объяснительная у каждого своя.',
 codeHint:'«Я за Вовку» у вахтёра могло сработать. Здесь нужны семь символов.',
 connecting:'Не пинай роутер: он штатский.',
 copied:{
  code:'Код скопирован. Бюрократия не успела.',
  link:'Ссылка скопирована. Бумажный пропуск отменяется.'
 }
}

export function rosterAside(count:number){
 if(count===1)return 'Первый прибыл. По традиции уже крайний.'
 if(count===4)return 'Все на месте. Теперь «ждали четвёртого» — не отмазка.'
 return 'Уже есть кому подержать кружку, пока ты расписываешься.'
}

export async function tryCopyInvite(clipboard:Pick<Clipboard,'writeText'>|undefined,text:string){
 if(!clipboard)return false
 try{await clipboard.writeText(text);return true}catch{return false}
}
