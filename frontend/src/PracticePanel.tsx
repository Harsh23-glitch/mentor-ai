import { useEffect, useRef, useState } from 'react'
import { correct, limit, next, questions, restore, review, topics, type Attempt } from './practice.ts'
import './practice.css'

export default function Practice({ owner }: { owner: string }) {
  const key = 'codeveda:practice:v1:' + owner
  const [history, setHistory] = useState(() => {
    try { return restore(localStorage.getItem(key)) } catch { return [] }
  })
  const [volatile, setVolatile] = useState(false)
  const [choice, setChoice] = useState<number | null>(null)
  const [feedback, setFeedback] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [history, feedback])

  function save(data: Attempt[]) {
    moved.current = true
    setHistory(data)
    try {
      if (data.length) localStorage.setItem(key, JSON.stringify(data))
      else localStorage.removeItem(key)
      setVolatile(false)
    } catch { setVolatile(true) }
  }

  const last = history.at(-1)
  const id = feedback && last ? last.id : next(history)
  const q = id ? questions[id] : null
  const score = history.filter(correct).length
  const weakest = [...topics].sort((a, b) => review(history, b) - review(history, a))[0]

  function submit(confident: boolean) {
    if (!id || choice === null || feedback) return
    save([...history, { id, choice, confident }])
    setFeedback(true)
  }

  return <section className="cv-drill" aria-label="Adaptive interview practice">
    <header><strong>CodeVeda / Interview practice</strong><span>{history.length} of {limit}</span></header>
    <progress value={history.length} max={limit} aria-label="Answers submitted" />
    {q ? <>
      <div className="cv-tag">{q.topic} · {history.length - Number(feedback) < topics.length ? 'Quick check' : 'Follow-up'}</div>
      <h2 tabIndex={-1} ref={heading}>{q.prompt}</h2>
      {feedback && last ? <>
        <div role="status" className="cv-note">
          <strong>{correct(last) ? 'Correct' : 'Review this answer'}</strong>
          {!correct(last) && <p>Your answer: {q.options[last.choice]}</p>}
          <p>Answer: {q.options[q.answer]}</p>
          <p>{q.explanation}</p>
        </div>
        <button className="cv-primary" onClick={() => { setChoice(null); setFeedback(false) }}>
          {history.length === limit ? 'See revision plan' : 'Next question'}
        </button>
      </> : <>
        {history.length >= topics.length && <p>{review(history, q.topic) > 0
          ? 'An earlier mistake or unsure answer put this topic first.'
          : 'Try a different example to check your understanding.'}</p>}
        {q.options.map((option, i) => <button key={i} aria-pressed={choice === i}
          className="cv-option" onClick={() => setChoice(i)}>
          <b>{'ABC'[i]}</b>{option}
        </button>)}
        <p>Choose an answer, then submit with your confidence.</p>
        <div className="cv-row">
          <button disabled={choice === null} onClick={() => submit(false)}>Unsure</button>
          <button disabled={choice === null} className="cv-primary" onClick={() => submit(true)}>Confident</button>
        </div>
      </>}
    </> : <>
      <div className="cv-tag">Revision plan</div>
      <h2 tabIndex={-1} ref={heading}>{score} of {limit} correct</h2>
      <p>{review(history, weakest) ? 'Start your review with ' + weakest + '.' : 'Try explaining each answer without the choices.'}</p>
      {topics.map(topic => {
        const attempts = history.filter(a => questions[a.id].topic === topic)
        return <div key={topic} className="cv-note"><strong>{topic} · {attempts.filter(correct).length}/{attempts.length}</strong>
          {attempts.filter(a => !correct(a) || !a.confident).map(a =>
            <details key={a.id}><summary>{correct(a) ? 'Unsure' : 'Missed'} · {questions[a.id].prompt}</summary>
              <p>{questions[a.id].explanation}</p></details>)}
        </div>
      })}
      <button className="cv-primary" onClick={() => save([])}>Practise again</button>
    </>}
    <footer>{volatile ? 'Progress could not be saved.' : 'Progress stays in this browser.'}
      {q && history.length > 0 && <button onClick={() => {
        if (window.confirm('Clear this practice session?')) { setChoice(null); setFeedback(false); save([]) }
      }}>Reset</button>}
    </footer>
  </section>
}
