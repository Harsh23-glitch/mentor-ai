import { useEffect, useRef, useState } from 'react'
import { BookOpen, Code2, ArrowUpRight, ArrowRight, Sparkles, FileText, Check, Layers, X, Search, BrainCircuit, LayoutGrid, ChevronRight } from 'lucide-react'
import { readings, dsaProblems, dailyQuestions } from './library'
import { restore, limit, questions } from './practice'
import Practice from './PracticePanel'
import type { Passage } from './retrieval'
import { extract } from './notes'
import { Catalogue, Reader, Walkthrough } from './Learn'
import { lessons, readProgress, resume, type Lesson } from './paths'
import './studio.css'
import './learn.css'

const tabs = ['Overview', 'Practice', 'Problems', 'Study notes'] as const
type Tab = typeof tabs[number]
const icons = [LayoutGrid, BrainCircuit, Code2, BookOpen]
const library = [
  ...lessons.map(l=>({source:l.title,text:l.intro+' '+l.walkthrough})),
  ...dailyQuestions.map(item => ({source:item.q,text:item.a+' '+item.tip})),
  ...readings.map(item => ({source:item.title,text:item.content.join(' ')})),
  ...dsaProblems.map(item => ({source:item.title,text:item.topic+' • '+item.approach})),
  ...Object.values(questions).map(item => ({source:item.topic,text:item.prompt+' '+item.explanation})),
]
function saved(key:string) {
  try {return localStorage.getItem(key)} catch {return null}
}
function loadSolved():number[] {
  try {
    const list = JSON.parse(saved('cv:solved') || '[]')
    return dsaProblems.filter(p => Array.isArray(list) && list.includes(p.id)).map(p=>p.id)
  } catch {return []}
}

function Tutor() {
  const [query,setQuery] = useState('')
  const [doc,setDoc] = useState<{name:string; passages:Passage[]} | null>(null)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [result,setResult] = useState<{answer:string;hits:Passage[]} | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  function clear() {setResult(null);setError('');setDoc(null);setQuery('')}
  async function browse(file:File) {
    clear();setBusy(true)
    try {setDoc({name:file.name,passages:await extract(file)})}
    catch(e) {setError(e instanceof Error && /^(Use a PDF|Choose a PDF|No selectable|Too much)/.test(e.message) ? e.message : 'Could not read this file. Try an unlocked, text-based PDF.')}
    finally {setBusy(false)}
  }
  async function ask(input:string) {
    if (!input.trim() || busy) return
    setBusy(true);setError('');setResult(null);setQuery(input)
    try {
      const {tutor} = await import('./tutor')
      const response = await tutor.invoke({query:input.trim(),passages:doc?.passages ?? library})
      setResult({hits:response.hits,answer:response.answer})
    } catch {setError('Could not load the tutor. Refresh and try again.')}
    finally {setBusy(false)}
  }
  return <article className="box tutor">
    <div className="spread"><h2><Sparkles/> Ask your mentor</h2>
      <input hidden ref={fileInput} type="file" accept=".pdf,application/pdf" aria-label="Choose study PDF" onChange={e=>{
        const file=e.target.files?.[0];e.target.value='';if(file)void browse(file)
      }}/>
      <button className="paper" disabled={busy} onClick={()=>fileInput.current?.click()}><FileText size={16}/> {doc?'Replace PDF':'Add PDF'}</button>
    </div>
    {doc ? <button className="chip" disabled={busy} onClick={clear}>{doc.name} <X size={16}/> Remove</button> :
      <p>Search the study library or add a PDF. Your notes stay in this tab.</p>}
    <form onSubmit={e=>{e.preventDefault();void ask(query)}}>
      <input disabled={busy} maxLength={240} aria-label="Study question" placeholder={doc?'Search your PDF…':'How does a left join work?'} value={query} onChange={e=>{setQuery(e.target.value);setResult(null)}}/>
      <button disabled={busy||!query.trim()} aria-label="Ask question"><ArrowRight/></button>
    </form>
    {!doc && !result && <div className="chips">{['SQL joins','Binary search','Docker'].map(x=><button className="chip" disabled={busy} key={x} onClick={()=>ask(x)}>{x}</button>)}</div>}
    <div aria-live="polite">
      {busy && <p>Working locally…</p>}{error && <p>{error}</p>}
      {result && (result.hits.length ? <>
        {result.answer && <div className="answer"><strong>On-device AI · Check against the sources</strong><p>{result.answer}</p></div>}
        <h3>{result.answer?'Sources':'Matching passages'}</h3>
        {result.hits.map((hit,i)=><details key={i} open={i===0}><summary>{hit.source}</summary><p>{hit.text}</p></details>)}
        {!result.answer && <small>Showing excerpts. AI explanations and follow-up questions require a compatible browser with a local model already installed.</small>}
      </> : <p>No matching passage. Try a specific term from {doc?'the PDF':'the study library'}.</p>)}
    </div>
  </article>
}

export default function Studio() {
  const [route,setRoute]=useState(()=>location.hash)
  const lesson=lessons.find(l=>route==='#learn/'+l.id)
  const tab=tabs.find(t=>route==='#'+t.toLowerCase().replace(' ','-'))??'Overview'
  const [done,setDone]=useState(()=>readProgress(saved('cv:lessons')))
  const [last,setLast]=useState(()=>saved('cv:last'))
  const [unsaved,setUnsaved]=useState(false)
  const upcoming=resume(done,last)
  const today=new Date()
  const day=Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000
  const daily=dsaProblems[day%dsaProblems.length]
  useEffect(()=>{
    const sync=()=>{setRoute(location.hash);window.scrollTo(0,0)}
    window.addEventListener('hashchange',sync)
    return ()=>window.removeEventListener('hashchange',sync)
  },[])
  useEffect(()=>{
    document.title=(lesson?.title??(tab==='Overview'?'Learn to code':tab))+' | Mentor AI'
    if(lesson){
      setLast(lesson.id)
      try {localStorage.setItem('cv:last',lesson.id)} catch {setUnsaved(true)}
    }
  },[lesson,tab])
  function learn(l:Lesson){location.hash='learn/'+l.id}
  function pass(){
    if(!lesson||done.includes(lesson.id))return
    const updated=[...done,lesson.id]
    setDone(updated)
    try {localStorage.setItem('cv:lessons',JSON.stringify(updated))} catch {setUnsaved(true)}
  }
  const [solved,setSolved]=useState(loadSolved)
  const [filter,setFilter]=useState('')
  const [level,setLevel]=useState('All')
  const [warning,setWarning]=useState(false)
  const [active,setActive]=useState(0)
  const attempts=restore(saved('codeveda:practice:v1:guest'))
  const selected=readings[active]
  const filtered=dsaProblems.filter(p=>(level==='All'||p.difficulty===level)&&
    (p.title+' '+p.topic).toLowerCase().includes(filter.toLowerCase().trim()))
  function open(t:Tab){location.hash=t.toLowerCase().replace(' ','-');window.scrollTo(0,0)}
  function toggle(id:number){
    const updated=solved.includes(id)?solved.filter(x=>x!==id):[...solved,id]
    setSolved(updated)
    try {localStorage.setItem('cv:solved',JSON.stringify(updated));setWarning(false)} catch {setWarning(true)}
  }
  return <div className="studio">
    <div className="top"><div className="wrap bar">
      <button className="brand" onClick={()=>open('Overview')}><span><Layers/></span>Mentor AI</button>
      <nav aria-label="Learning tools">{tabs.map((t,i)=>{const Icon=icons[i];return <button key={t} aria-current={tab===t?'page':undefined} onClick={()=>open(t)}><Icon size={17}/>{t}</button>})}</nav>
      <span className="mark">CodeVeda</span>
    </div></div>
    <main className="wrap">
      {unsaved&&<p role="alert">Lesson progress is available for this tab only.</p>}
      {lesson&&<Reader key={lesson.id} lesson={lesson} done={done} pass={pass} learn={learn} back={()=>open('Overview')}/>}
      <div hidden={tab!=='Overview'||!!lesson}>
        <section className="hero">
          <div><small>COURSES &amp; PATHS &nbsp; / &nbsp; {done.length} OF {lessons.length} PASSED</small>
          <h1>Learn by tracing<br/>real examples.</h1>
          <p>Follow a worked example, predict the result and check your reasoning.</p>
          <button className="start" onClick={()=>learn(upcoming)}>{done.length===lessons.length?'Review lessons':last?'Continue':'Start'} · {upcoming.title} <ArrowRight size={18}/></button>
          </div>
          <Walkthrough/>
        </section>
        <Catalogue done={done} learn={learn}/>
        <article className="box today"><div><small>DAILY CHALLENGE · {daily.difficulty.toUpperCase()}</small>
        <h3>{daily.title} {solved.includes(daily.id)?'✓':''}</h3></div>
        <button className="start" onClick={()=>{setFilter(daily.title);setLevel('All');open('Problems')}}>Try problem <ArrowRight size={16}/></button></article>
        <div className="cols"><Tutor/><article className="box track"><h2>Interview prep</h2>
          <button className="start" onClick={()=>open('Practice')}>{attempts.length===limit?'View revision plan':attempts.length?'Resume practice':'Start practice'}</button>
          {([['Practice',attempts.length,limit],['Problems',solved.length,dsaProblems.length]] as const).map(([name,n,total])=>
            <button key={name} onClick={()=>open(name)}><span className="spread">{name}<strong>{n} / {total} <ChevronRight size={16}/></strong></span><progress aria-label={name} value={n} max={total}/></button>)}
          <small>Saved in this browser on this device.</small>
        </article></div>
      </div>
      {tab==='Practice'&&<div className="narrow"><h1>Adaptive practice</h1><Practice owner="guest"/></div>}
      {tab==='Problems'&&<><h1>Problem set</h1><p>{solved.length} of {dsaProblems.length} solved · Reveal a hint when you get stuck.</p>
        <div className="filters"><Search/><input aria-label="Search problems" placeholder="Search by problem or topic" value={filter} onChange={e=>setFilter(e.target.value)}/>
        {(filter||level!=='All')&&<button onClick={()=>{setFilter('');setLevel('All')}}>Clear</button>}
        <select aria-label="Difficulty" value={level} onChange={e=>setLevel(e.target.value)}>{['All','Easy','Medium','Hard'].map(l=><option key={l}>{l}</option>)}</select></div>
        {warning && <p role="alert">Changes could not be saved in this browser.</p>}
        {!filtered.length && <p>No problems match those filters.</p>}
        {filtered.map(p=><article className="problem box" key={p.id}>
          <button className="tick" aria-label={'Solved '+p.title} aria-pressed={solved.includes(p.id)} onClick={()=>toggle(p.id)}><Check size={16}/></button>
          <div><h3>{p.title}</h3><small>{p.topic} · {p.difficulty}</small><details><summary>Hint</summary><p>{p.approach}</p></details></div>
          <a href={p.link} target="_blank" rel="noreferrer" aria-label={'Open '+p.title+' on LeetCode'}>LeetCode <ArrowUpRight size={16}/></a>
        </article>)}</>}
      {tab==='Study notes'&&<><h1>Study notes</h1><div className="study">
        <div>{readings.map((r,i)=><button key={r.id} aria-pressed={i===active} onClick={()=>setActive(i)}>{r.title} <ChevronRight size={16}/></button>)}</div>
        <article className="box"><small>{selected.category} · {selected.duration}</small><h2>{selected.title}</h2>
          {selected.content.map(line=><p key={line}>{line}</p>)}<button className="start" onClick={()=>setActive((active+1)%readings.length)}>Next lesson <ArrowRight size={18}/></button>
        </article></div></>}
    </main>
    <footer className="wrap spread"><span>Built by Harsh Mohan Pandey</span><a href="https://github.com/Harsh23-glitch/mentor-ai" target="_blank" rel="noreferrer">View source <ArrowUpRight size={15}/></a></footer>
  </div>
}
