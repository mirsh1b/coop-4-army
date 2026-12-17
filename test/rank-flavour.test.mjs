import test from 'node:test'
import assert from 'node:assert/strict'
import {rankRemark} from '../src/rank-flavour.ts'
import {dossier} from '../src/panels.ts'
import {initial} from '../src/sim.ts'

test('two daily rank-specific remarks are deterministic and optional, without game effects',()=>{
 const remarks=new Set()
 for(let rank=1;rank<=10;rank++){
  const s=initial()
  s.rank=rank
  const before=structuredClone(s)
  const first=rankRemark(s,rank)
  assert(first?.speaker&&first.text)
  assert.deepEqual(rankRemark(structuredClone(s),rank),first)
  const html=dossier(s,rank)
  assert.match(html,/<details class="rankRemark"><summary>Приписка сослуживцев<\/summary>/)
  assert(!html.includes('<details open class="rankRemark"'))
  assert(html.includes(first.text))
  assert.deepEqual(s,before)
  const other=rank===10?1:rank+1
  assert.equal(rankRemark(s,other),null)
  assert.doesNotMatch(dossier(s,other),/Приписка сослуживцев/)
  const second=rankRemark({...s,day:2},rank)
  assert.notEqual(second.text,first.text)
  assert.deepEqual(rankRemark({...s,day:3},rank),first)
  remarks.add(first.text);remarks.add(second.text)
 }
 assert.equal(remarks.size,20)
})
