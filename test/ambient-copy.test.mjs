import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {menu} from '../src/design.ts'
import {pauseMarkup} from '../src/pause-ui.ts'

test('the start screen shows one contextual aside and preserves primary actions',()=>{
 const fresh=menu(false,true), saved=menu(true,true)
 assert.match(fresh,/data-a="new"[^>]+>.*Начать службу/)
 assert.doesNotMatch(fresh,/data-a="continue"/)
 assert.match(saved,/data-a="continue"[^>]+>.*Продолжить/)
 for(const html of [fresh,saved]){
  assert.equal((html.match(/class="menu-aside"/g)||[]).length,1)
  assert.match(html,/<div class="rating">18\+<\/div>/)
 }
 assert.match(fresh,/Бумагу, сука, не терять/)
 assert.match(saved,/Личное дело нашли/)
})

test('the loading aside is separate from the live status and graphics recovery',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const loading=html.match(/<div id="loading">(.*?)<\/div>/s)[1]
 const recovery=html.match(/<template id="startup-recovery">(.+?)<\/template>/s)[1]
 assert.match(loading,/role="status">ЗАГРУЗКА ЧАСТИ<\/small><p class="loading-aside">Полоса прогресса ушла за подписью\./)
 assert.doesNotMatch(recovery,/loading-aside/)
 assert.match(recovery,/id="startup-retry"/)
})

test('a pause aside does not replace the status or the look-controls hint',()=>{
 for(const coop of [false,true]){
  const panel=pauseMarkup(coop,true)
  const status=coop?'Мир продолжает жить':'Игра на паузе'
  const aside=coop?'Покой числится в самоволке':'обеденный перерыв'
  assert(panel.indexOf(status)>=0 && panel.indexOf(status)<panel.indexOf(aside))
  assert.match(panel,/удерживайте кнопку мыши или используйте стрелки/)
 }
})
