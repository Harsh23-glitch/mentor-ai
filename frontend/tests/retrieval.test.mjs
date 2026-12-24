import test from 'node:test'
import assert from 'node:assert/strict'
import {search} from '../src/retrieval.ts'
import {tutor} from '../src/tutor.ts'
const passages = [{source:'Page 1',text:'SQL basics'}, {source:'Page 2',text:'A left join keeps all rows.'}]
test('prefer the matching source and reject empty queries',()=>{
  assert.equal(search('left join',passages)[0].source,'Page 2')
  assert.deepEqual(search('what is the',passages),[])
})
test('without a local model the tutor returns evidence and abstains on a miss',async()=>{
  const found = await tutor.invoke({query:'join', passages})
  assert.equal(found.hits[0].source, 'Page 2')
  assert.equal(found.answer,'')
  assert.deepEqual((await tutor.invoke({query:'queue',passages})).hits,[])
})
