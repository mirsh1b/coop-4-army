import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {readFile} from 'node:fs/promises'
import {selectRadminBind,startOneClick} from '../host.mjs'
import {copySelectedInvite} from '../src/lobby-copy.ts'

test('one-click only selects one distinct IPv4 reported by the active Radmin driver',()=>{
 assert.deepEqual(selectRadminBind(['26.1.2.3']),{host:'26.1.2.3'})
 assert.deepEqual(selectRadminBind(['26.1.2.3','26.1.2.3']),{host:'127.0.0.1',reason:'ambiguous'})
 assert.deepEqual(selectRadminBind(['26.1.2.3','26.3.2.1']),{host:'127.0.0.1',reason:'ambiguous'})
 assert.deepEqual(selectRadminBind(['100.71.8.4','192.168.1.10','10.5.0.8','1.1.1.1','0.0.0.0','::1','26.0.0.0','26.255.255.255']),{host:'127.0.0.1',reason:'absent'})
 assert.deepEqual(selectRadminBind(undefined),{host:'127.0.0.1',reason:'unavailable'})
})

test('no VPN opens a localhost lobby, the same instance is reused and its unrelated port is not taken over',async t=>{
 const opened=[],output=[]
 const opts={addresses:async()=>[],openBrowser:async url=>opened.push(url),
  report:line=>output.push(line),instanceId:'same-installation'}
 const first=await startOneClick({...opts,port:0})
 t.after(()=>first.server.close())
 assert.equal(first.server.address().address,'127.0.0.1')
 assert.deepEqual(opened,[first.address+'#host'])
 assert.match(output.join('\n'),/Активный адаптер Radmin VPN не найден/)
 const port=first.server.address().port
 assert.deepEqual(await startOneClick({...opts,port}),{address:first.address,reused:true})
 assert.deepEqual(opened,[first.address+'#host',first.address+'#host'])
 assert.match(output.join('\n'),/Игра уже запущена/)
 assert.deepEqual(await startOneClick({...opts,port,addresses:async()=>['26.56.78.12']}),{address:first.address,reused:true})
 assert.match(output.join('\n'),/Открыт предыдущий локальный запуск/)
 await assert.rejects(startOneClick({...opts,port,instanceId:'another-installation'}),/Порт .* уже занят/)
 const response=await fetch(first.address+'lan.json')
 assert.deepEqual(await response.json(),{version:3,players:2})
 assert.equal((await fetch(first.address+'vch404-launcher')).status,404)
 const other=createServer((req,res)=>res.writeHead(204).end())
 const listening=once(other,'listening')
 other.listen(0,'127.0.0.1')
 await listening
 t.after(()=>other.close())
 await assert.rejects(startOneClick({...opts,port:other.address().port}),/Порт .* уже занят/)
 assert.equal(opened.length,3,'no browser opens for foreign software')
})

test('stock CMD uses Node from PATH, checks the extracted files and preserves quoted Windows paths',async()=>{
 const file=await readFile(new URL('../Start-404.cmd',import.meta.url),'utf8')
 assert.match(file,/\r\n/)
 assert.doesNotMatch(file.replace(/\r\n/g,''),/\n/)
 assert.match(file,/setlocal DisableDelayedExpansion/)
 assert.match(file,/cd \/d "%~dp0"/)
 assert.match(file,/where\.exe node\.exe/)
 assert.match(file,/node\.exe "%~dp0host\.mjs"/)
 assert.match(file,/if not exist "%~dp0dist\\index\.html"/)
 assert.doesNotMatch(file,/netsh|reg add|executionpolicy|runas|setx/i)
})

test('legacy HTTP clipboard is synchronous and keeps the selected full invite on failure',()=>{
 const steps=[]
 const field={value:'http://26.1.2.3:4040/#lan=ABCDEF2',focus(){steps.push('focus')},
  select(){steps.push('select')},setSelectionRange(start,end){steps.push([start,end])}}
 const restore={focus(){steps.push('restore')}}
 assert.equal(copySelectedInvite({execCommand:operation=>{
  assert.equal(operation,'copy')
  steps.push(operation);return true
 }},field,restore),true)
 assert.deepEqual(steps,['focus','select',[0,field.value.length],'copy','restore'])
 steps.length=0
 assert.equal(copySelectedInvite({execCommand(){throw new Error('denied')}},field,restore),false)
 assert.deepEqual(steps,['focus','select',[0,field.value.length]])
})
