import {execFile} from 'node:child_process'
import {createHash} from 'node:crypto'
import {once} from 'node:events'
import {realpath} from 'node:fs/promises'
import {get} from 'node:http'
import {isIP} from 'node:net'
import {resolve,win32} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {promisify} from 'node:util'
import {createGameServer,startGameServer} from './server.mjs'

const run=promisify(execFile)
const LOOPBACK='127.0.0.1'
const PORT=4040
const instancePath='/vch404-launcher'
const instanceHeader='x-vch404-instance'
const localNotes={
 absent:'Активный адаптер Radmin VPN не найден. Чтобы играть вдвоём, включите Radmin VPN, войдите в общую сеть, закройте это окно и снова откройте Start-404.cmd.',
 ambiguous:'У Radmin VPN несколько подходящих IPv4. Оставьте один активный адаптер Radmin VPN и перезапустите Start-404.cmd. Автоматически выбирать адрес не будем.',
 unavailable:'Не удалось проверить адаптер Radmin VPN. Проверьте, что Radmin VPN включён, и перезапустите Start-404.cmd.',
 alreadyLocal:'Открыт предыдущий локальный запуск. Для игры вдвоём закройте его окно и снова откройте Start-404.cmd после подключения Radmin VPN.',
 lost:'Адаптер Radmin VPN отключился при запуске. Подключитесь к общей сети и перезапустите Start-404.cmd.'
}

// Official Radmin VPN uses 26.0.0.0/8 on the Famatech virtual adapter.
function isRadminIPv4(address){
 return typeof address==='string'&&isIP(address)===4&&address.startsWith('26.')&&address!=='26.0.0.0'&&address!=='26.255.255.255'
}
export function selectRadminBind(addresses){
 if(addresses===undefined)return {host:LOOPBACK,reason:'unavailable'}
 const candidates=addresses.filter(isRadminIPv4)
 if(candidates.length===1)return {host:candidates[0]}
 return {host:LOOPBACK,reason:candidates.length?'ambiguous':'absent'}
}

const windowsRoot=()=>process.env.SystemRoot||'C:\\Windows'
async function readRadminAddresses(){
 if(process.platform!=='win32')return []
 const cmd=win32.join(windowsRoot(),'System32','WindowsPowerShell','v1.0','powershell.exe')
 const script=[
  "$ErrorActionPreference='Stop'",
  // InterfaceDescription is the vendor driver's name, not a user-editable network alias.
  "Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and $_.InterfaceDescription -match '^Famatech Radmin VPN Ethernet Adapter(?: *#\\d+)?$' } | ForEach-Object { Get-NetIPAddress -InterfaceIndex $_.ifIndex -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.AddressState -eq 'Preferred' } | Select-Object -ExpandProperty IPAddress }"
 ].join('; ')
 try{
  const {stdout}=await run(cmd,['-NoLogo','-NoProfile','-NonInteractive','-Command',script],{
   windowsHide:true,timeout:6000,maxBuffer:16384
  })
  return stdout.split(/\s+/).filter(Boolean)
 }catch{return undefined}
}

async function openDefaultBrowser(url){
 if(process.platform==='win32'){
  const cmd=win32.join(windowsRoot(),'System32','rundll32.exe')
  await run(cmd,['url.dll,FileProtocolHandler',url],{windowsHide:true,timeout:7000})
 }else{
  await run(process.platform==='darwin'?'open':'xdg-open',[url],{timeout:7000})
 }
}

function at(host,port){return 'http://'+host+':'+port+'/'}
function probe(address,id){
 return new Promise(resolve=>{
  const request=get(new URL(instancePath,address),{
   agent:false,method:'HEAD',headers:{[instanceHeader]:id},signal:AbortSignal.timeout(1100)
  },response=>{
   response.resume()
   resolve(response.statusCode===204&&response.headers[instanceHeader]===id)
  })
  request.once('error',()=>resolve(false))
 })
}

export async function startOneClick({
 addresses=readRadminAddresses,port=PORT,openBrowser=openDefaultBrowser,report=console.log,
 instanceId
}={}){
 const id=instanceId??createHash('sha256').update('vch404-launcher:'+await realpath(fileURLToPath(import.meta.url))).digest('hex')
 const choice=selectRadminBind(await addresses())
 async function start(host,reason){
  const address=at(host,port)
  // Keep the advertised port/origin stable: a different port would hide browser saves.
  async function show(url,reused){
   report('В/Ч 404 • '+url)
   if(reused)report('Игра уже запущена. Открываем существующий сервер.')
   if(host===LOOPBACK){
    report('Локальный режим: приглашения работают только на этом компьютере.')
    if(reason)report(localNotes[reason])
   }else report('Для напарника нажмите «Скопировать приглашение» после создания или продолжения комнаты.')
   try{await openBrowser(url+'#host')}catch{report('Браузер не открылся автоматически. Откройте показанный выше адрес.')}
  }
  // An earlier click may have started local mode before Radmin was switched on.
  if(host!==LOOPBACK&&port&&await probe(at(LOOPBACK,port),id))
   return start(LOOPBACK,'alreadyLocal')
  const allowRemote=remote=>{
   const ip=remote?.replace(/^::ffff:/,'')
   return ip===LOOPBACK||host!==LOOPBACK&&isRadminIPv4(ip)
  }
  const server=createGameServer({launcherId:id,allowRemote})
  const listening=once(server,'listening')
  server.listen(port,host)
  try{await listening}catch(error){
   server.close()
   if(error.code==='EADDRNOTAVAIL'&&host!==LOOPBACK)return start(LOOPBACK,'lost')
   if(error.code==='EADDRINUSE'){
    if(await probe(address,id)){
     await show(address,true)
     return {address,reused:true}
    }
    throw Error('Порт '+port+' уже занят другой программой. Закройте её или старое окно игры и повторите запуск. Адрес игры не меняем, чтобы сохранить доступ к прохождению.')
   }
   throw error
  }
  const actual=at(host,server.address().port)
  report('Оставьте это окно открытым во время игры. Настройки сети и брандмауэра не меняются.')
  await show(actual,false)
  return {server,address:actual,reused:false}
 }
 return start(choice.host,choice.reason)
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 try{
  // Explicit addresses remain available to the existing developer/smoke entry.
  if(process.argv[2])startGameServer(process.argv[2])
  else await startOneClick()
 }catch(error){
  console.error('Не удалось открыть игру: '+error.message)
  process.exitCode=1
 }
}
