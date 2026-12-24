import test from 'node:test'
import assert from 'node:assert/strict'
import {lessons, tracks, readProgress, resume, values, trace} from '../src/paths.ts'
test('lesson ids and choices are unique, with a valid key',()=>{
  assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length)
  for (const k of Object.keys(tracks)) {
    const group=lessons.filter(l=>l.track===k)
    assert.ok(group.length>=3)
    if (['python','web','api','genai'].includes(k)) {
      assert.equal(group.length,4)
      assert.match(group.at(-1).title,/^Project ·/)
    }
  }
  for (const l of lessons) {
    assert.match(l.id,/^[a-z0-9-]+$/)
    assert.equal(new Set(l.options).size,3)
    assert.ok(l.options[l.answer])
  }
})
test('resume in the current track and tolerate outdated local data',()=>{
  assert.deepEqual(readProgress('broken'),[])
  const done=readProgress('["sql-filter","sql-filter","old"]')
  assert.deepEqual(done,['sql-filter'])
  assert.equal(resume(done,'sql-filter').id,'sql-groups')
  assert.equal(resume(done,'java-map').id,'java-map')
  assert.equal(resume(lessons.map(l=>l.id),null),lessons[0])
})
test('binary search shows shrinking ranges and a correct terminal state',()=>{
  for(let target=-1;target<=31;target++){
    const steps=trace(target)
    assert.equal(steps.at(-1).mid,values.indexOf(target))
    for(let i=1;i<steps.length;i++) {
      const prev=steps[i-1],cur=steps[i]
      assert.ok(cur.high-cur.low < prev.high-prev.low)
    }
  }
})
