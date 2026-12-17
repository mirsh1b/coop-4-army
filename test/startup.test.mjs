import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createRenderer} from '../src/render.ts'
import {launchGame,WebGLStartupError} from '../src/startup-recovery.ts'

test('a canvas without WebGL reaches graphics recovery',async t=>{
 t.mock.method(console,'error',()=>{})
 const canvas={
  addEventListener(){},
  removeEventListener(){},
  getContext(){return null}
 }
 const failure=t.mock.fn()
 await launchGame(async()=>createRenderer(canvas),failure)
 assert.equal(failure.mock.calls.length,1)
 const [kind,error]=failure.mock.calls[0].arguments
 assert.equal(kind,'graphics')
 assert.ok(error instanceof WebGLStartupError)
 assert.ok(error.cause instanceof Error)
})

test('normal startup does not show recovery',async t=>{
 const start=t.mock.fn(async()=>{})
 const failure=t.mock.fn()
 await launchGame(start,failure)
 assert.equal(start.mock.calls.length,1)
 assert.equal(failure.mock.calls.length,0)
})

test('other startup failures are not mislabeled as graphics failures',async t=>{
 const failure=t.mock.fn()
 const error=new Error('asset startup error')
 await launchGame(async()=>{throw error},failure)
 assert.deepEqual(failure.mock.calls[0].arguments,['startup',error])
})
