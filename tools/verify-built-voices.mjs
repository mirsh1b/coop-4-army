import {once} from 'node:events'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createGameServer} from '../server.mjs'
import {voiceAssets} from '../src/voice-assets.ts'

const assets=Object.values(voiceAssets)
assert.ok(assets.length>=5,'Import the generated catalogue before running the build smoke test.')
const server=createGameServer()
server.listen(0,'127.0.0.1')
await once(server,'listening')
try{
 const host=new URL('http://127.0.0.1:'+server.address().port)
 const allFiles=new Set(assets)
 assert.equal(allFiles.size,assets.length)
 for(const path of assets){
  const origin=new URL(path,host)
  assert.equal(origin.origin,host.origin)
  assert.match(path,/^\.\/voices\/ru\/[a-z\d.-]+\.mp3$/)
  const response=await fetch(origin)
  assert.equal(response.status,200,path)
  assert.equal(response.headers.get('content-type'),'audio/mpeg',path)
  const local=new URL('../dist/'+path,import.meta.url)
  assert.deepEqual(Buffer.from(await response.arrayBuffer()),await readFile(local),path)
 }
 const request=await fetch(new URL(assets[0],host),{method:'HEAD'})
 assert.equal(request.headers.get('content-type'),'audio/mpeg')
 assert.equal((await request.arrayBuffer()).byteLength,0)
 console.log(`LAN HTTP smoke: ${assets.length} same-origin MP3 URLs, exact bytes and correct audio/mpeg.`)
}finally{
 server.closeAllConnections()
 await new Promise(resolve=>server.close(resolve))
}
