import {useState} from 'react'
import {ArrowLeft, ArrowRight, Check, ChevronRight, Code2, Database, Coffee, BrainCircuit, Search, RotateCcw, Link2, Terminal, Globe, Server, Sparkles} from 'lucide-react'
import {lessons, tracks, values, trace, type Lesson, type Track} from './paths'

const symbols={python:Terminal,web:Globe,api:Server,genai:Sparkles,dsa:Code2,java:Coffee,sql:Database,ml:BrainCircuit}
export function Catalogue({done,learn}:{done:string[];learn:(lesson:Lesson)=>void}){
  const [query,setQuery]=useState('')
  const needle=query.trim().toLowerCase()
  const matches=lessons.filter(l=>[l.title,l.track,tracks[l.track].short,tracks[l.track].name,l.language,l.intro,l.code].join(' ').toLowerCase().includes(needle))
  return <section className="catalog" aria-label="Courses and learning paths">
    <div className="spread"><h2>Courses &amp; learning paths</h2>
      <label className="lookup"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} type="search" aria-label="Search lessons" placeholder="Search courses or lessons"/></label>
    </div>
    {matches.length===0 && <p role="status">No lesson found. Try Python, JavaScript, SQL or RAG.</p>}
    <div className="shelf">{(Object.keys(tracks) as Track[]).map(k=>{
      const list=matches.filter(l=>l.track===k)
      if(!list.length)return null
      const all=lessons.filter(l=>l.track===k)
      const Icon=symbols[k]
      return <article className={'box path '+k} key={k}>
        <div className="spread"><i><Icon size={21}/></i><small>{all.filter(l=>done.includes(l.id)).length} / {all.length} passed</small></div>
        <h3>{tracks[k].name}</h3>
        <p>{tracks[k].goal}</p>
        {list.map(l=><button key={l.id} onClick={()=>learn(l)}>
          {done.includes(l.id)?<Check aria-label="Passed" size={16}/>:<span>{all.indexOf(l)+1}</span>}
          {l.title}<ChevronRight size={16}/></button>)}
      </article>
    })}</div>
  </section>
}

export function Walkthrough(){
  const [target,setTarget]=useState(17)
  const [step,setStep]=useState(0)
  const frames=trace(target)
  const frame=frames[step]
  return <section className="walk" aria-label="Binary search visualizer">
    <div className="spread"><strong>Binary search</strong>
      <label>Find <select aria-label="Target number" value={target} onChange={e=>{setTarget(Number(e.target.value));setStep(0)}}>
        {[...values,24].map(n=><option key={n}>{n}</option>)}</select></label></div>
    <div className="numbers">{values.map((n,i)=><span key={n} className={i===frame.mid?'middle':i<frame.low||i>frame.high?'gone':''}>{n}</span>)}</div>
    <div role="status">{frame.detail}</div>
    <div className="spread"><small>Step {step+1} of {frames.length}</small>
      <button onClick={()=>setStep((step+1)%frames.length)}>{step+1===frames.length?<>Replay <RotateCcw size={15}/></>:<>Next step <ArrowRight size={15}/></>}</button></div>
  </section>
}

export function Reader({lesson,done,pass,learn,back}:{lesson:Lesson;done:string[];pass:()=>void;learn:(l:Lesson)=>void;back:()=>void}){
  const [pick,setPick]=useState<number|null>(null)
  const [copy,setCopy]=useState('')
  const list=lessons.filter(l=>l.track===lesson.track)
  const passed=done.includes(lesson.id)
  const idx=list.indexOf(lesson)
  const next=list[idx+1]??list.find(l=>!done.includes(l.id))
  async function share(){
    try {await navigator.clipboard.writeText(location.href);setCopy('Link copied')}
    catch {setCopy('Copy the address bar link')}
  }
  return <div className="reader">
    <div className="spread"><button onClick={back}><ArrowLeft size={17}/> All paths</button><button onClick={share}><Link2 size={17}/>{copy||'Copy lesson link'}</button></div>
    <div className="study"><div>
      <h3>{tracks[lesson.track].name}</h3>
      {list.map(l=><button key={l.id} aria-pressed={l.id===lesson.id} onClick={()=>learn(l)}>{l.title}{done.includes(l.id)?<Check size={16}/>:<ChevronRight size={16}/>}</button>)}
    </div>
    <article className="box">
      <small>Lesson {idx+1} of {list.length} · {lesson.language}{passed?' · Passed':''}</small>
      <h1>{lesson.title}</h1><p>{lesson.intro}</p>
      {lesson.id==='binary-search'&&<Walkthrough/>}
      {lesson.title.startsWith('Project ·') ? <>
        <p><strong>Self-guided project</strong> · Run your code locally. The quiz checks understanding, not your implementation.</p>
        <details className="solution"><summary>Show reference solution and checks</summary>
          <pre tabIndex={0}><code>{lesson.code}</code></pre><p>{lesson.walkthrough}</p>
        </details>
      </> : <>
        <pre tabIndex={0}><code>{lesson.code}</code></pre>
        <h2>Walk through it</h2><p>{lesson.walkthrough}</p>
      </>}
      <div className="quick"><small>CHECK YOUR UNDERSTANDING</small><h3>{lesson.ask}</h3>
        {lesson.options.map((v,i)=><button key={v} aria-pressed={pick===i} disabled={pick===lesson.answer} onClick={()=>{setPick(i);if(i===lesson.answer)pass()}}>{v}</button>)}
        <div role="status">{pick!==null&&<p>{pick===lesson.answer?'Correct. '+lesson.why:'Try again. Look at the example above and trace each step.'}</p>}</div>
      </div>
      {passed&&<button className="start" onClick={()=>next?learn(next):back()}>{next?'Next lesson':'Finish path'} <ArrowRight size={16}/></button>}
    </article></div>
  </div>
}
