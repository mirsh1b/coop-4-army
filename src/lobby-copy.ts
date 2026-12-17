export type InviteKind='code'|'link'|'address'

export const lobbyCopy={
 greeting:'Один за всех, а объяснительная у каждого своя.',
 codeHint:'«Я за Вовку» у вахтёра могло сработать. Здесь нужны семь символов.',
 connecting:'Не пинай роутер: он штатский.',
 copied:{
  code:'Код скопирован. Бюрократия не успела.',
  link:'Ссылка скопирована. Бумажный пропуск отменяется.',
  address:'Полный адрес сервера скопирован.'
 }
}

export function rosterAside(count:number){
 if(count===1)return 'Первый прибыл. По традиции уже крайний.'
 if(count===2)return 'Оба на месте. Объяснительная теперь в двух экземплярах.'
 return 'Уже есть кому подержать кружку, пока ты расписываешься.'
}

export async function tryCopyInvite(clipboard:Pick<Clipboard,'writeText'>|undefined,text:string){
 if(!clipboard)return false
 try{await clipboard.writeText(text);return true}catch{return false}
}


// A trusted click can still copy on the plain HTTP address supplied by Radmin.
export function copySelectedInvite(
 doc:Pick<Document,'execCommand'>,
 field:Pick<HTMLInputElement,'focus'|'select'|'setSelectionRange'|'value'>,
 restore?:Pick<HTMLElement,'focus'>
){
 field.focus({preventScroll:true});field.select();field.setSelectionRange(0,field.value.length)
 try{
  if(doc.execCommand?.('copy')===true){restore?.focus({preventScroll:true});return true}
 }catch{ /* Keep the invite selected for manual copy. */ }
 return false
}
