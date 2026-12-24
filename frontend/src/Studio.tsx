import { useRef, useState } from 'react'
import { BookOpen, Code2, ArrowUpRight, ArrowRight, Sparkles, FileText, Check, Layers, X, Search, BrainCircuit, LayoutGrid, ChevronRight } from 'lucide-react'
import { readings, dsaProblems, dailyQuestions } from './library'
import { restore, limit, questions } from './practice'
import Practice from './PracticePanel'
import type { Passage } from './retrieval'
import { extract } from './notes'
import './studio.css'

const tabs = ['Overview', 'Practice', 'Problems', 'Study notes'] as const
type Tab = typeof tabs[number]
const icons = [LayoutGrid, BrainCircuit, Code2, BookOpen]
const library = [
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
  const [tab,setTab]=useState<Tab>('Overview')
  const [solved,setSolved]=useState(loadSolved)
  const [filter,setFilter]=useState('')
  const [level,setLevel]=useState('All')
  const [warning,setWarning]=useState(false)
  const [active,setActive]=useState(0)
  const attempts=restore(saved('codeveda:practice:v1:guest'))
  const selected=readings[active]
  const filtered=dsaProblems.filter(p=>(level==='All'||p.difficulty===level)&&
    (p.title+' '+p.topic).toLowerCase().includes(filter.toLowerCase().trim()))
  function open(t:Tab){setTab(t);window.scrollTo(0,0)}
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
      <div hidden={tab!=='Overview'}>
        <section className="hero">
          <div><small>INTERVIEW PREP &nbsp; / &nbsp; 6 QUESTIONS</small>
          <h1>Practise what<br/>needs work.</h1>
          <p>Check your binary search, SQL and ML knowledge. Your answers shape the next question.</p>
          <button className="start" onClick={()=>open('Practice')}>{attempts.length===limit?'View revision plan':attempts.length?'Resume practice':'Start practice'} <ArrowRight size={19}/></button>
          </div>
          <svg aria-hidden="true" viewBox="0 0 350 260" className="art">
            <ellipse cx="179" cy="224" rx="129" ry="18" fill="#151039" opacity=".35"/>
            {[['#6954de','#9684ff'],['#0d997e','#5fe2ba'],['#ff9560','#ffcf88']].map(([dark,light],i)=>
              <g key={dark} transform={'translate('+(i===1?-10:0)+' '+(104-i*43)+')'}>
                <path d="M66 74L182 19 292 68V98L175 151 66 104Z" fill={dark}/>
                <path d="M175 124L287 73V94L175 145Z" fill="#fff6e4"/>
                <path d="M66 74L182 19 292 68 175 123Z" fill={light}/>
                <path d="M83 92L126 111" stroke="white" strokeWidth="4" strokeLinecap="round"/>
              </g>)}
            <path d="M143 85l-14-7 33-13m45 29 32-14-17-7m-62 25 38-37" fill="none" stroke="#3f2b54" strokeWidth="6" strokeLinecap="round"/>
            <path fill="#89ffe0" d="M63 10q1 32 29 33-28 1-29 32-2-31-29-32 27-1 29-33M299 132q1 24 22 25-21 1-22 25-1-24-22-25 21-1 22-25"/>
            <circle cx="270" cy="34" r="7" fill="#ffd37f"/>
          </svg>
        </section>
        <div className="cols"><Tutor/><article className="box track"><h2>Your progress</h2>
          {([['Practice',attempts.length,limit],['Problems',solved.length,dsaProblems.length]] as const).map(([name,n,total])=>
            <button key={name} onClick={()=>open(name)}><span className="spread">{name}<strong>{n} / {total} <ChevronRight size={16}/></strong></span><progress aria-label={name} value={n} max={total}/></button>)}
          <small>Saved in this browser on this device.</small>
        </article></div>
      </div>
      {tab==='Practice'&&<div className="narrow"><h1>Adaptive practice</h1><Practice owner="guest"/></div>}
      {tab==='Problems'&&<><h1>Problem set</h1><p>{solved.length} of {dsaProblems.length} solved · Reveal a hint when you get stuck.</p>
        <div className="filters"><Search/><input aria-label="Search problems" placeholder="Search by problem or topic" value={filter} onChange={e=>setFilter(e.target.value)}/>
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
