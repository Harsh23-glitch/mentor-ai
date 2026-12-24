import test from 'node:test'
import assert from 'node:assert/strict'
import { next, questions, restore, review, topics, limit, correct } from '../src/practice.ts'

function answer(h, right, confident=true) {
  const id = next(h)
  const choice = (questions[id].answer + Number(!right)) % 3
  return [...h, {id, choice, confident}]
}
test('a confident error outranks uncertainty after three diagnostic questions', () => {
  const h = answer(answer(answer([], true, false), false), true)
  assert.equal(questions[next(h)].topic, 'SQL')
  assert.deepEqual(restore(JSON.stringify(h)), h)
  assert.ok(review(answer(h, true), 'SQL') < review(h, 'SQL'))
})
test('reject damaged, repeated and out-of-order saved answers', () => {
  const [a] = answer([], true)
  for (const raw of ['?', '{}', '[null]', JSON.stringify([a,a]), JSON.stringify([{...a, choice:3}]),
    JSON.stringify([{...a, id:'join'}]),JSON.stringify([{...a, confident:1}])]) {
    assert.deepEqual(restore(raw), [])
  }
})
test('every answer and confidence path finishes with unique questions and all topics', () => {
  function walk(h) {
    const id = next(h)
    if (h.length === limit) {
      assert.equal(id, null)
      assert.equal(new Set(h.map(a => a.id)).size, limit)
      assert.equal(new Set(h.map(a => questions[a.id].topic)).size, topics.length)
      return
    }
    for (const right of [true,false]) for (const confident of [true,false]) {
      const data = answer(h, right, confident)
      assert.equal(correct(data.at(-1)), right)
      walk(data)
    }
  }
  walk([])
})
