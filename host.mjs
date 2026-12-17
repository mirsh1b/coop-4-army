import {createInterface} from 'node:readline/promises'
import {stdin,stdout} from 'node:process'
import {localIPv4Adapters,startGameServer} from './server.mjs'

try{
 let bind=process.argv[2]||process.env.HOST
 if(!bind&&stdin.isTTY){
  console.log('В/Ч 404 — сервер LAN. Введите собственный IPv4 ведущего, не адрес напарника.')
  const radmin=(localIPv4Adapters()||[]).filter(item=>/radmin/i.test(item.name)).map(item=>item.address)
  if(radmin.length===1)console.log('Адрес интерфейса Radmin VPN: '+radmin[0])
  console.log('Проброс портов не нужен. Скрипт не меняет правила брандмауэра.')
  const input=createInterface({input:stdin,output:stdout})
  try{bind=(await input.question('IPv4 ведущего (Enter — проверка на одном ПК): ')).trim()}
  finally{input.close()}
 }
 startGameServer(bind||'127.0.0.1')
}catch(error){
 console.error(error.message)
 process.exitCode=1
}
