import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence, type MotionStyle } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Cloud, Command, Cpu, ExternalLink, MousePointerClick, Github, Layers, Menu, Moon, Search, Sun, Terminal, X, Zap, GraduationCap, Code2, FileText, DraftingCompass, LibraryBig } from 'lucide-react';
import { technologies, projects, resources, stageFor, type Tech, type Project } from './data/content';
import { AuthPage, DashboardPage } from './auth/AccountPages';
import { useAuth } from './auth/AuthContext';
import { supabase } from './lib/supabase';
import { getTopicLearningContent } from './data/learningContent';
import { getDetailedLessons } from './data/detailedLessons';
import { getMLModuleCurriculum, getMLModuleCurriculumTotals } from './data/mlModuleCurriculum';
import { getPythonModuleCurriculum, getPythonModuleCurriculumTotals } from './data/pythonCurriculum';
import { getCourseAlignedUnits, courseAlignedPathIds } from './data/courseAlignedCurricula';
import GlyphAnimals from './GlyphAnimals';


function AccountNav(){const {user}=useAuth();return <Link className="button button-small account-nav-button" to={user?'/dashboard':'/account'}>{user?'My learning':'Sign in'} <ArrowUpRight size={14}/></Link>}
function Logo(){return <Link to="/" className="brand" aria-label="nuraskills home"><span className="brand-mark"><span/><span/><span/></span><span>nura<span className="brand-light">skills</span><small>ENGINEER THE NEXT.</small></span></Link>}

function Header(){const [search,setSearch]=useState(false),[theme,setTheme]=useState(()=>localStorage.getItem('nura-theme')||'light');const loc=useLocation();useEffect(()=>{if(!new URLSearchParams(loc.search).has('path'))window.scrollTo(0,0)},[loc.pathname,loc.search]);useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('nura-theme',theme)},[theme]);useEffect(()=>{const syncTheme=(e:Event)=>setTheme((e as CustomEvent<'light'|'dark'>).detail);window.addEventListener('nura-theme-change',syncTheme);return()=>window.removeEventListener('nura-theme-change',syncTheme)},[]);useEffect(()=>{const openSearch=()=>setSearch(true);window.addEventListener('nura:open-search',openSearch);return()=>window.removeEventListener('nura:open-search',openSearch)},[]);useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(true)}if(e.key==='Escape')setSearch(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);return <AnimatePresence>{search&&<SearchDialog close={()=>setSearch(false)}/>}</AnimatePresence>}
function SearchDialog({close}:{close:()=>void}){const [q,setQ]=useState('');const nav=useNavigate();const results=useMemo(()=>{const s=q.toLowerCase().trim();if(!s)return [];return [...technologies.map(t=>({title:t.name,sub:'Roadmap',to:`/roadmaps/${t.id}`})),{title:'Guided Learning Paths',sub:'Step-by-step learning journeys',to:'/learning-paths'},{title:'Nura Labs',sub:'Research and computational experiments',to:'/labs'},...technologies.flatMap(t=>t.modules.map((m,i)=>({title:m,sub:`${t.name} · ${stageFor(i,t.modules.length)}`,to:`/topic/${t.id}/${i}`}))),...projects.map(p=>({title:p.title,sub:`Project · ${p.tech.toUpperCase()}`,to:`/project/${p.id}`})),...resources.map(r=>({title:r.title,sub:`Resource · ${r.category}`,to:'/resources'}))].filter(x=>(x.title+' '+x.sub).toLowerCase().includes(s)).slice(0,9)},[q]);return <motion.div className="search-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><motion.div className="search-modal" initial={{y:18,scale:.98}} animate={{y:0,scale:1}} exit={{y:12,scale:.98}}><div className="search-input"><Search/><input autoFocus placeholder="Search technologies, topics, projects..." value={q} onChange={e=>setQ(e.target.value)}/><button className="icon-btn" onClick={close}><X/></button></div><div className="search-results">{!q&&<p className="muted search-hint">Search across roadmaps, learning modules, projects and resources.</p>}{q&&results.length===0&&<p className="muted search-hint">No matches yet. Try “Kubernetes”, “Python” or “Git”.</p>}{results.map((r,i)=><button className="search-result" key={r.to+r.title+i} onClick={()=>{nav(r.to);close()}}><span><b>{r.title}</b><small>{r.sub}</small></span><ArrowUpRight size={16}/></button>)}</div><div className="search-foot"><span><kbd>↵</kbd> to open</span><span><kbd>esc</kbd> to close</span></div></motion.div></motion.div>}
function Eyebrow({children}:{children:ReactNode}){return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>}
function SectionHead({eyebrow,title,desc,link}:{eyebrow:string;title:string;desc:string;link?:{to:string;text:string}}){return <div className="section-head"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2><p>{desc}</p></div>{link&&<Link className="text-link" to={link.to}>{link.text}<ArrowUpRight size={15}/></Link>}</div>}
function canonicalPathId(id:string){return id==='ai'?'ai-engineer':id==='ml'?'machine-learning':id==='cybersecurity-engineer'?'cyber-security':id}
function TechCard({tech,index}:{tech:Tech;index:number}){return <motion.article className="tech-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{delay:index*.06,duration:.5}} style={{'--tech':tech.color} as unknown as MotionStyle}><div className="card-top"><span className="tech-icon">{tech.icon}</span><span className="card-index">0{index+1}</span></div><div className="card-tag">{tech.tag}</div><h3>{tech.name}</h3><p>{tech.description}</p><div className="card-meta"><span>{tech.level}</span><span>{tech.modules.length} MODULES</span></div><div className="module-preview">{tech.modules.slice(0,3).map(m=><span key={m}>{m}</span>)}<span>+{tech.modules.length-3} more</span></div><Link to={`/roadmaps/${canonicalPathId(tech.id)}`} className="card-link">Explore roadmap <ArrowUpRight size={16}/></Link></motion.article>}

function OfferingIcon({type}:{type:string}){
 const gid=`glass-${type}`;
 return <svg className="offering-glass-svg" viewBox="0 0 100 100" aria-hidden="true">
  <defs>
   <linearGradient id={gid+"A"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4f0ff" stopOpacity=".96"/><stop offset=".42" stopColor="#9b8cff" stopOpacity=".58"/><stop offset="1" stopColor="#4c8dff" stopOpacity=".76"/></linearGradient>
   <linearGradient id={gid+"B"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9f7ff" stopOpacity=".82"/><stop offset=".55" stopColor="#8c7aff" stopOpacity=".34"/><stop offset="1" stopColor="#dca8ff" stopOpacity=".72"/></linearGradient>
   <linearGradient id={gid+"C"} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".9"/><stop offset="1" stopColor="#a9baff" stopOpacity=".12"/></linearGradient>
   <filter id={gid+"S"} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feColorMatrix in="b" values="0 0 0 0 .42 0 0 0 0 .35 0 0 0 0 1 0 0 0 .35 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <g filter={`url(#${gid}S)`} stroke="#e5e5ff" strokeOpacity=".8" strokeWidth="1.35" strokeLinejoin="round">
  {type==="paths"&&<><path d="M50 13 87 31 50 49 13 31Z" fill={`url(#${gid}A)`}/><path d="M22 36 50 50 78 36 78 58 50 73 22 58Z" fill={`url(#${gid}B)`}/><path d="M50 49 87 31 87 38 50 57 13 38 13 31Z" fill={`url(#${gid}C)`}/><path d="M82 34V62" fill="none" stroke="#d8caff" strokeWidth="2"/><circle cx="82" cy="66" r="3.5" fill="#d6c5ff"/></>}
  {type==="modules"&&<>{[0,1,2].map((n)=><g key={n} transform={`translate(0 ${n*17})`}><path d="M18 24 49 10 83 25 51 41Z" fill={`url(#${gid}A)`}/><path d="M18 24 51 41 51 49 18 32Z" fill={`url(#${gid}B)`}/><path d="M51 41 83 25 83 33 51 49Z" fill={`url(#${gid}C)`}/></g>)}</>}
  {type==="projects"&&<><path d="M19 19 73 11 86 20 86 70 31 81 19 72Z" fill={`url(#${gid}B)`}/><path d="M19 19 73 11 86 20 31 29Z" fill={`url(#${gid}C)`}/><path d="M31 29 86 20 86 70 31 81Z" fill={`url(#${gid}A)`}/><path d="m48 43-9 9 9 8m18-17 9 9-9 8m-8-21-5 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></>}
  {type==="papers"&&<><path d="M25 13 62 13 78 29 78 78 25 86Z" fill={`url(#${gid}A)`}/><path d="M62 13V30H78" fill={`url(#${gid}C)`}/><path d="M36 42 64 37M35 53 61 48M34 64 53 60" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/><circle cx="69" cy="69" r="13" fill={`url(#${gid}B)`} stroke="#f3eaff" strokeWidth="2"/><path d="m78 79 9 9" stroke="#fff" strokeWidth="4" strokeLinecap="round"/></>}
  {type==="blueprints"&&<><path d="M18 75 48 20 82 76Z" fill={`url(#${gid}B)`}/><path d="M18 75 48 20 52 75Z" fill={`url(#${gid}A)`}/><circle cx="49" cy="24" r="10" fill={`url(#${gid}C)`}/><circle cx="49" cy="24" r="3.5" fill="#8f83ff"/><path d="M29 57 68 57M48 20 48 76" stroke="#fff" strokeOpacity=".7" strokeDasharray="3 3" fill="none"/><path d="m18 75 64 1" stroke="#fff" strokeWidth="3"/></>}
  {type==="resources"&&<><path d="M17 25 39 18 39 75 17 81Z" fill={`url(#${gid}A)`}/><path d="M41 19 62 24 62 80 41 75Z" fill={`url(#${gid}B)`}/><path d="M64 24 83 17 83 72 64 80Z" fill={`url(#${gid}A)`}/><circle cx="67" cy="63" r="17" fill={`url(#${gid}C)`}/><path d="M50 63H84M67 46c-8 8-8 26 0 34m0-34c8 8 8 26 0 34" stroke="#fff" strokeOpacity=".85" fill="none"/></>}
  </g>
 </svg>
}

function ResearchGraphic(){
 const curve=Array.from({length:481},(_,i)=>{const t=(i/480)*Math.PI*2;const x=280+165*Math.sin(3*t);const y=210+118*Math.sin(2*t+Math.PI/4);return `${i===0?'M':'L'}${x.toFixed(2)} ${y.toFixed(2)}`}).join(' ');
 return <figure className="research-graphic"><svg viewBox="0 0 560 420" role="img" aria-label="Parametric curve showing a mathematical Lissajous figure"><defs><pattern id="research-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth=".7"/></pattern></defs><rect x="0" y="0" width="560" height="420" fill="url(#research-grid)"/><path d="M40 210H520M280 28V392" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1"/><path d={curve} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round"/><path d="M280 92V328M130 210H430" fill="none" stroke="currentColor" strokeOpacity=".12" strokeDasharray="3 6"/><circle cx="280" cy="210" r="3.5" fill="var(--accent)"/><circle cx="445" cy="210" r="3" fill="currentColor"/><text x="500" y="198" fill="currentColor" fontSize="10" fontFamily="DM Mono, monospace">x</text><text x="292" y="34" fill="currentColor" fontSize="10" fontFamily="DM Mono, monospace">y</text><text x="18" y="24" fill="currentColor" fontSize="9" fontFamily="DM Mono, monospace" letterSpacing="1.4">PARAMETRIC FIELD / 01</text><text x="18" y="398" fill="currentColor" fontSize="9" fontFamily="DM Mono, monospace">t ∈ [0, 2π]</text></svg><figcaption><span>FIG. 01</span><span>ILLUSTRATIVE PARAMETRIC PLOT</span><span>x = sin(3t) · y = sin(2t + π/4)</span></figcaption></figure>
}

function Home(){
 const moduleCount=technologies.reduce((sum,t)=>sum+t.modules.length,0);
 return <main className="internals-home">
  <div className="home-announcement"><span>NEW / NURA LABS</span><p>Explore formulas and interactive models across AI, machine learning and quantum computing.</p><Link to="/labs">Open the labs <ArrowUpRight size={13}/></Link></div>
  <section className="hero container platform-hero">
   <div className="platform-hero-copy"><div className="platform-kicker"><span>ENGINEERING KNOWLEDGE / NURASKILLS</span><span>LEARN · EXPLORE · BUILD</span></div><h1>Learn how<br/>modern systems<br/><em>actually work.</em></h1><p>Build a deeper understanding of AI, machine learning, software engineering and the systems behind the technologies you use every day.</p><div className="hero-actions platform-hero-actions"><Link className="button" to="/roadmaps">Start learning <ArrowUpRight size={15}/></Link><Link className="button button-ghost" to="/labs">Explore free models <ArrowRight size={15}/></Link></div><div className="platform-proof"><span>Structured roadmaps</span><span>Practical projects</span><span>Research references</span></div></div>
   <div className="lesson-preview-card"><div className="lesson-preview-top"><span>INSIDE A CONCEPT</span><span>AI / 01</span></div><div className="lesson-preview-title"><div><small>MODEL EXPLAINER</small><h2>From scores<br/>to probabilities.</h2></div><span className="lesson-preview-chip">LIVE MODEL</span></div><p className="lesson-preview-description">A model can assign a score to each possible next token. Softmax turns those scores into a probability distribution.</p><div className="lesson-preview-formula">pᵢ = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)</div><div className="lesson-preview-bars">{[['“the”','63.1%','63.1%'],['“a”','28.4%','28.4%'],['“one”','8.5%','8.5%']].map(([label,value,width])=><div key={label}><span>{label}</span><i><u style={{width}}/></i><b>{value}</b></div>)}</div><div className="lesson-preview-foot"><span>ILLUSTRATIVE LOGITS</span><span>[2.4, 1.6, 0.4] · T = 1.0</span></div><Link className="lesson-preview-link" to="/labs">Change temperature and explore <ArrowUpRight size={14}/></Link></div>
   <div className="platform-hero-footer"><span>01 / FIRST PRINCIPLES</span><span>02 / VISUAL EXPLANATIONS</span><span>03 / HANDS-ON PRACTICE</span></div>
  </section>
  <section className="home-metric-strip container"><div><b>{technologies.length.toString().padStart(2,'0')}</b><span>TECHNOLOGY ROADMAPS</span></div><div><b>{moduleCount.toLocaleString('en-IN')}</b><span>LEARNING TOPICS</span></div><div><b>{projects.length.toString().padStart(2,'0')}</b><span>HANDS-ON PROJECTS</span></div><div><b>{resources.length.toString().padStart(2,'0')}</b><span>CURATED RESOURCES</span></div></section>
  <section className="home-lesson-section container"><div className="home-section-intro"><span className="section-kicker">INSIDE EVERY TOPIC</span><h2>Learn it. See it.<br/><em>Work it through.</em></h2><p>Understanding comes from more than reading a definition. Follow an idea from its foundations to a model you can inspect and a decision you can reason about.</p><Link className="inline-arrow-link" to="/labs">Explore interactive explanations <ArrowUpRight size={14}/></Link></div><div className="lesson-method-list"><article><span>01</span><div><b>Understand the idea</b><p>Build context with clear explanations, foundational concepts and connected learning topics.</p></div></article><article><span>02</span><div><b>Inspect the model</b><p>Use equations, diagrams and worked examples to see how the underlying system behaves.</p></div></article><article><span>03</span><div><b>Test your intuition</b><p>Change a variable, compare outcomes and understand the trade-offs behind a technical choice.</p></div></article><article><span>04</span><div><b>Take it into practice</b><p>Connect the concept to a roadmap, a hands-on project or a deeper research reference.</p></div></article></div></section>
  <section className="home-courses-section"><div className="container"><div className="home-section-heading"><div><span className="section-kicker">CHOOSE A DIRECTION</span><h2>Build the knowledge<br/><em>you came for.</em></h2><p>Start with a technology roadmap and follow its topics from fundamentals to applied engineering.</p></div><Link className="inline-arrow-link" to="/roadmaps">All roadmaps <ArrowUpRight size={14}/></Link></div><div className="tech-grid">{technologies.slice(0,6).map((tech,index)=><TechCard tech={tech} index={index} key={tech.id}/>)}</div></div></section>
  <section className="home-decisions-section container"><div className="home-section-heading"><div><span className="section-kicker">ENGINEERING IS ABOUT TRADE-OFFS</span><h2>Make the call.<br/><em>Know why.</em></h2><p>Good engineering decisions depend on constraints, workload and the behaviour you need from a system.</p></div></div><div className="decision-pair"><article className="decision-card"><div className="decision-card-meta"><span>AI ENGINEERING / RETRIEVAL</span><span>01</span></div><h3>Answer across thousands of documents.</h3><div className="decision-options"><div><small>OPTION A</small><b>Long context</b><p>Send a large amount of source material in one prompt. Simple to reason about, but context and cost can grow quickly.</p></div><div className="decision-choice"><small>WHEN RETRIEVAL FITS</small><b>RAG</b><p>Retrieve relevant passages for the question, then provide those passages as context to the model.</p></div></div><div className="decision-card-foot">THE RIGHT CHOICE DEPENDS ON CORPUS SIZE, LATENCY, COST AND QUALITY.</div></article><article className="decision-card"><div className="decision-card-meta"><span>AI SYSTEMS / ORCHESTRATION</span><span>02</span></div><h3>The same three steps, every time.</h3><div className="decision-options"><div className="decision-choice"><small>WHEN STEPS ARE KNOWN</small><b>Workflow</b><p>Use a fixed sequence when the process is predictable, testable and easy to define.</p></div><div><small>OPTION B</small><b>Agent</b><p>Allow a model to choose tools and next steps when tasks require flexible planning.</p></div></div><div className="decision-card-foot">AUTONOMY ADDS FLEXIBILITY — AND MORE STATES TO TEST.</div></article></div></section>
  <section className="home-labs-band"><div className="container home-labs-inner"><div><span className="section-kicker">FREE INTERACTIVE TOOLS</span><h2>Make the mathematics<br/><em>visible.</em></h2><p>Explore softmax, gradient descent, neural activations and quantum states through live models, formulas and graphs.</p><Link className="button" to="/labs">Open Nura Labs <ArrowUpRight size={15}/></Link></div><div className="labs-mini-grid"><div><span>AI / SOFTMAX</span><b>pᵢ = eᶻⁱ / Σeᶻʲ</b><small>Probability distribution</small></div><div><span>ML / OPTIMISATION</span><b>wₜ₊₁ = wₜ − η∇L</b><small>Gradient descent</small></div><div><span>NEURAL / ACTIVATION</span><b>σ(x) = 1 / (1 + e⁻ˣ)</b><small>Non-linear mapping</small></div><div><span>QUANTUM / STATE</span><b>|ψ⟩ = α|0⟩ + β|1⟩</b><small>Qubit superposition</small></div></div></div></section>
  <section className="section container"><SectionHead eyebrow="LEARN BY DOING" title="Turn understanding into practice." desc="Move from concepts to implementation with projects that help you apply the ideas you have studied." link={{to:'/projects',text:'Explore projects'}}/><div className="project-feature-grid">{projects.slice(0,3).map((project,index)=><ProjectCard project={project} key={project.id} index={index}/>)}</div></section>
  <section className="home-research-row container"><div><span className="section-kicker">FOLLOW AN IDEA TO ITS SOURCE</span><h2>Go beyond<br/><em>the explanation.</em></h2><p>Continue with research papers, architecture blueprints and curated resources connected to the technologies you are exploring.</p></div><div className="home-research-links"><Link to="/papers"><span>01</span><b>Research papers</b><small>Foundational and influential work</small><ArrowUpRight size={16}/></Link><Link to="/blueprints"><span>02</span><b>Design blueprints</b><small>Systems, patterns and architecture</small><ArrowUpRight size={16}/></Link><Link to="/resources"><span>03</span><b>Reading shelf</b><small>Documentation, courses and references</small><ArrowUpRight size={16}/></Link><Link to="/learning-paths"><span>04</span><b>Guided learning paths</b><small>Structured journeys from start to finish</small><ArrowUpRight size={16}/></Link></div></section>
  <section className="cta-section container"><div className="cta-box"><Eyebrow>ENGINEER THE NEXT</Eyebrow><h2>Build what<br/><span className="gradient-text">you understand.</span></h2><p>Choose a direction, explore the fundamentals and turn knowledge into working systems.</p><Link to="/roadmaps" className="button">Start exploring <ArrowUpRight size={16}/></Link><span className="cta-coordinate">LEARN DEEPLY · BUILD PRACTICALLY</span></div></section>
 </main>
}
function ProjectCard({project,index=0}:{project:Project;index?:number}){return <motion.article className="project-card" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.05}}><div className="project-visual"><span>{project.tech.toUpperCase()} / FIELD PROJECT</span><div className="project-glyph">{project.tech==='ai'?'✳':project.tech==='ml'?'◈':project.tech==='cloud'?'☁':project.tech==='git'?'⌘':project.tech==='linux'?'⌁':'⬡'}</div><small>BUILD / 0{index+1}</small></div><div className="project-card-body"><div className="project-meta"><span>{project.tech.toUpperCase()}</span><span>{project.difficulty}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="stack-list">{project.stack.map(s=><span key={s}>{s}</span>)}</div><Link to={`/project/${project.id}`} className="card-link">View project brief <ArrowUpRight size={15}/></Link></div></motion.article>}
function Footer(){return <footer className="footer"><div className="container"><div className="footer-top"><div><Logo/><p>Engineer the next.<br/>Build what matters.</p></div><div className="footer-col"><b>EXPLORE</b>{technologies.map(t=><Link key={t.id} to={`/roadmaps/${t.id}`}>{t.name}</Link>)}</div><div className="footer-col"><b>LEARN</b><Link to="/projects">Projects</Link><Link to="/labs">Labs</Link><Link to="/papers">Papers</Link><Link to="/blueprints">Design Blueprints</Link><Link to="/resources">Resources</Link><a href="https://kubernetes.io/docs/" target="_blank" rel="noreferrer">Documentation ↗</a></div><div className="footer-col"><b>PLATFORM</b><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <Github size={13}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NURASKILLS. ENGINEER THE NEXT.</span><span>MADE FOR THE BUILDERS OF TOMORROW.</span><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>BACK TO TOP ↑</button></div></div></footer>}

const guidedLearningPaths = [
 {id:'ai-engineer',title:'AI Engineer',category:'Artificial Intelligence',level:'Beginner to Advanced',duration:'16 weeks',commitment:'8–10 hours / week',description:'Go from programming foundations to building, evaluating, and deploying practical AI applications powered by modern language models.',outcome:'A production-style AI assistant with retrieval, tool use, evaluation, and deployment documentation.',roadmap:'ai',phases:[
  {name:'Foundations',weeks:'Weeks 1–3',focus:'Build the programming and AI foundations needed to work confidently with modern AI systems.',topics:['Python and software engineering foundations','APIs, JSON, Git and virtual environments','AI, machine learning and deep learning landscape'],deliverable:'A small Python application that calls an API, handles errors, and is version-controlled.'},
  {name:'Language models',weeks:'Weeks 4–6',focus:'Understand how LLM applications work and learn to use model APIs responsibly.',topics:['Large language model fundamentals','Prompt engineering and structured outputs','Model selection, tokens, latency and cost'],deliverable:'A task-focused assistant with structured responses and basic test cases.'},
  {name:'Knowledge and retrieval',weeks:'Weeks 7–10',focus:'Connect models to trusted information and improve answer relevance.',topics:['Embeddings and semantic search','Chunking, vector databases and metadata','Retrieval-augmented generation and evaluation'],deliverable:'A document Q&A system that cites retrieved source passages.'},
  {name:'Agents and production',weeks:'Weeks 11–16',focus:'Build reliable workflows, evaluate quality, and prepare an application for real users.',topics:['Tool calling and agent workflows','Memory, orchestration and human approval','Guardrails, privacy, observability and evaluation','Deployment, monitoring and capstone hardening'],deliverable:'Capstone: deploy an AI knowledge assistant with tool use, safety checks, evaluation, and a clear README.'}
 ]},
 {id:'machine-learning-engineer',title:'Machine Learning Engineer',category:'Machine Learning',level:'Beginner to Advanced',duration:'18 weeks',commitment:'8–10 hours / week',description:'Learn the complete machine learning lifecycle: data preparation, model training, evaluation, reproducibility, serving, and monitoring.',outcome:'An end-to-end ML project with reproducible training, documented evaluation, and a usable prediction interface.',roadmap:'ml',phases:[
  {name:'Programming and mathematics',weeks:'Weeks 1–4',focus:'Develop the practical Python, statistics, and data skills required for ML.',topics:['Python, notebooks and development tools','Linear algebra, probability and statistics','Pandas, data cleaning and exploratory analysis'],deliverable:'An exploratory data analysis report with a cleaned, documented dataset.'},
  {name:'Core machine learning',weeks:'Weeks 5–9',focus:'Train supervised and unsupervised models and understand their assumptions.',topics:['Feature engineering and data leakage','Regression and classification','Trees, ensembles and clustering'],deliverable:'A baseline model comparison with documented feature choices.'},
  {name:'Evaluation and deep learning',weeks:'Weeks 10–13',focus:'Measure model quality and build a repeatable experimentation process.',topics:['Train, validation and test strategy','Metrics, cross-validation and error analysis','Neural networks and deep learning foundations'],deliverable:'An experiment report comparing models and explaining failure cases.'},
  {name:'ML in production',weeks:'Weeks 14–18',focus:'Package, serve, track, and monitor a model beyond the notebook.',topics:['Experiment tracking and reproducibility','Model serving with an API','Monitoring, drift and model lifecycle'],deliverable:'Capstone: a deployed prediction service with tests, model card, and monitoring plan.'}
 ]},
 {id:'cloud-devops-engineer',title:'Cloud & DevOps Engineer',category:'Cloud and Infrastructure',level:'Beginner to Advanced',duration:'16 weeks',commitment:'7–9 hours / week',description:'Progress from Linux, networking, and Git fundamentals to cloud infrastructure, automation, CI/CD, observability, and reliable deployments.',outcome:'A cloud-hosted application delivered through an automated CI/CD pipeline with infrastructure documentation.',roadmap:'cloud',phases:[
  {name:'Engineering foundations',weeks:'Weeks 1–3',focus:'Learn the command line, version control, networking, and application delivery basics.',topics:['Linux shell, files, processes and permissions','Git, GitHub and collaborative workflows','HTTP, DNS, IP addresses and basic networking'],deliverable:'A documented application repository with a repeatable local setup.'},
  {name:'Cloud fundamentals',weeks:'Weeks 4–7',focus:'Understand cloud architecture and deploy core application infrastructure.',topics:['Regions, availability zones and shared responsibility','Compute, storage, networking and identity','Databases, load balancing and access control'],deliverable:'A small application deployed to a cloud environment with secure access.'},
  {name:'Automation and delivery',weeks:'Weeks 8–12',focus:'Automate infrastructure and software delivery using repeatable workflows.',topics:['Containers and Docker fundamentals','Infrastructure as Code','CI/CD pipelines, testing and release workflows'],deliverable:'A pipeline that tests, builds, and deploys a containerized application.'},
  {name:'Reliability and capstone',weeks:'Weeks 13–16',focus:'Operate services with visibility, resilience, and cost awareness.',topics:['Logging, metrics and alerting','Backups, recovery and security hardening','Cost, performance and reliability reviews'],deliverable:'Capstone: production-style cloud deployment with architecture diagram, runbook, and recovery plan.'}
 ]},
 {id:'kubernetes-platform-engineer',title:'Kubernetes Platform Engineer',category:'Cloud Native',level:'Intermediate to Advanced',duration:'14 weeks',commitment:'8–10 hours / week',description:'A hands-on journey through containers, Kubernetes architecture, workload operations, networking, security, GitOps, and platform reliability.',outcome:'A multi-service Kubernetes environment deployed declaratively with monitoring, security controls, and operational documentation.',roadmap:'kubernetes',phases:[
  {name:'Containers and cluster basics',weeks:'Weeks 1–3',focus:'Understand container images and the Kubernetes control plane.',topics:['Linux and container fundamentals','Docker images, registries and networking','Cluster architecture, nodes, API server and etcd'],deliverable:'Containerize a small service and run it locally.'},
  {name:'Workloads and networking',weeks:'Weeks 4–7',focus:'Deploy, expose, configure, and persist application workloads.',topics:['Pods, Deployments, ReplicaSets and rollouts','Services, DNS, Ingress and Gateway concepts','ConfigMaps, Secrets, volumes and StatefulSets'],deliverable:'Deploy a multi-component application with persistent data and external access.'},
  {name:'Security and operations',weeks:'Weeks 8–11',focus:'Make workloads safer, observable, and resilient.',topics:['RBAC, service accounts and network policies','Requests, limits, probes and autoscaling','Logs, metrics, troubleshooting and Helm'],deliverable:'Add access controls, health checks, resource policies, and operational dashboards.'},
  {name:'GitOps and capstone',weeks:'Weeks 12–14',focus:'Manage cluster changes through version control and repeatable delivery.',topics:['GitOps principles and deployment workflows','Release strategies, rollback and cluster reliability','Capstone integration and documentation'],deliverable:'Capstone: a GitOps-managed cluster with monitoring, rollback instructions, and an operations runbook.'}
 ]},
 {id:'backend-developer',title:'Backend Developer',category:'Software Engineering',level:'Beginner to Advanced',duration:'16 weeks',commitment:'7–9 hours / week',description:'Learn to design and build server-side applications, APIs, databases, authentication, testing, and deployable backend services.',outcome:'A documented, tested REST API backed by a database, authentication, and a deployed runtime.',roadmap:'backend-developer',phases:[
  {name:'Programming foundations',weeks:'Weeks 1–3',focus:'Build confidence with a programming language, tooling, and core software concepts.',topics:['Programming fundamentals and data structures','Git, debugging and command-line workflow','HTTP, JSON and client-server architecture'],deliverable:'A small command-line application with tests and version history.'},
  {name:'APIs and application design',weeks:'Weeks 4–7',focus:'Design maintainable server-side applications and APIs.',topics:['Backend framework and routing','REST API design, validation and error handling','Configuration, logging and application structure'],deliverable:'A CRUD API with input validation and clear API documentation.'},
  {name:'Data and security',weeks:'Weeks 8–12',focus:'Persist data safely and protect application access.',topics:['Relational databases, SQL and data modeling','Authentication, authorization and secure sessions','Testing, migrations and performance basics'],deliverable:'A database-backed API with authentication, automated tests, and migrations.'},
  {name:'Deployment and capstone',weeks:'Weeks 13–16',focus:'Prepare a backend service for real-world use.',topics:['Caching, background jobs and integrations','Containers and deployment','Monitoring, security review and documentation'],deliverable:'Capstone: deploy a production-style service with tests, API docs, and an operations guide.'}
 ]},
 {id:'linux-systems-engineer',title:'Linux & Systems Engineer',category:'Systems Engineering',level:'Beginner to Advanced',duration:'12 weeks',commitment:'6–8 hours / week',description:'Build practical command-line confidence, understand operating system behavior, automate administration, and troubleshoot Linux systems.',outcome:'A hardened Linux server with automated maintenance tasks, monitoring, and a clear administration runbook.',roadmap:'linux',phases:[
  {name:'Linux essentials',weeks:'Weeks 1–3',focus:'Understand the Linux environment and become fluent with everyday terminal work.',topics:['Distributions, shell and filesystem hierarchy','Files, text processing and permissions','Users, groups, packages and processes'],deliverable:'A setup guide and shell workflow for a Linux development environment.'},
  {name:'Administration and networking',weeks:'Weeks 4–6',focus:'Manage services, storage, remote access, and network troubleshooting.',topics:['Systemd, services and logs','SSH, networking and firewall basics','Disks, filesystems, mounts and backups'],deliverable:'A remotely managed Linux server with documented services and backup routine.'},
  {name:'Automation and security',weeks:'Weeks 7–9',focus:'Reduce repetitive work and improve system safety.',topics:['Bash scripting and scheduling','Permissions, updates and security hardening','Monitoring, diagnostics and performance'],deliverable:'Automated maintenance scripts with logs and safe failure handling.'},
  {name:'Operations capstone',weeks:'Weeks 10–12',focus:'Combine administration skills into a repeatable operational workflow.',topics:['Incident diagnosis and recovery','Service reliability and documentation','Capstone validation and handover'],deliverable:'Capstone: hardened Linux server with monitoring checks, recovery steps, and an administrator runbook.'}
 ]}
];

const learningPathSlugOverrides:Record<string,string>={
 ai:'ai-engineer',ml:'machine-learning-engineer',cloud:'cloud-devops-engineer',
 kubernetes:'kubernetes-platform-engineer',linux:'linux-systems-engineer',git:'git-workflow-engineer'
};
const allGuidedLearningPaths=technologies.map((tech)=>{
 const dbSlug=learningPathSlugOverrides[tech.id]||tech.id;
 const curated=guidedLearningPaths.find(p=>p.roadmap===tech.id);
 const modules=tech.modules;
 const chunkSize=Math.max(3,Math.ceil(modules.length/4));
 const phases=Array.from({length:Math.ceil(modules.length/chunkSize)},(_,i)=>{
  const topics=modules.slice(i*chunkSize,(i+1)*chunkSize);
  const start=i*chunkSize+1,end=i*chunkSize+topics.length;
  return {name:['Foundations','Core concepts','Applied engineering','Production and mastery'][i]||'Advanced practice',weeks:`Modules ${start}–${end}`,focus:`Build practical understanding of ${tech.name} through these roadmap modules, then apply the ideas in a realistic engineering task.`,topics,deliverable:`Complete the ${topics.length} modules in this stage, document key decisions, and demonstrate the skills in a small working exercise.`};
 });
 return {id:dbSlug,roadmap:tech.id,title:curated?.title||tech.name,category:tech.category||tech.tag,level:tech.level||'Beginner to Advanced',duration:curated?.duration||`${Math.max(2,Math.ceil(modules.length*1.2))} weeks`,commitment:curated?.commitment||'5–8 hours / week',description:curated?.description||tech.description,outcome:curated?.outcome||`A practical ${tech.name} portfolio project demonstrating the complete roadmap curriculum.`,phases:curated?.phases||phases};
});

type MLLinkedItem = {id:string;title:string;source_key:string;node_type:string;status:string;progress_percent:number};
function MachineLearningModuleJourney({items,selectedTopic,onSelect}:{items:MLLinkedItem[];selectedTopic:{id:string;index:number}|null;onSelect:(index:number)=>void}){
 const tech=technologies.find(t=>t.id==='ml')!;
 return <div className="ml-module-journey">
  <div className="ml-module-journey-intro"><Eyebrow>ONE CONTINUOUS LEARNING JOURNEY</Eyebrow><h3>18 roadmap modules.</h3><p>18 roadmap modules → detailed lessons → exercises → assessments → mastery. The existing modules stay as the main structure; add another module only if the curriculum needs a dedicated place for new material.</p></div>
  <div className="ml-roadmap-module-list">{tech.modules.map((title,index)=>{const item=items.find(x=>x.source_key==='topic:ml:'+index);const status=item?.status||'not_started';const active=selectedTopic?.id==='ml'&&selectedTopic.index===index;return <button type="button" className={'ml-roadmap-module'+(active?' active':'')} key={index} onClick={()=>onSelect(index)}><span className="ml-roadmap-module-number">{String(index+1).padStart(2,'0')}</span><span className="ml-roadmap-module-title">{title}<small>{status.replace('_',' ')} · {item?.progress_percent??0}%</small></span><span className="ml-roadmap-module-state">{status==='completed'?'✓':status==='in_progress'?'◌':'○'}</span><ArrowUpRight size={15}/></button>})}</div>
 </div>
}

function LearningPaths(){
 const {user}=useAuth();
 const [query,setQuery]=useState('');
 const [remotePaths,setRemotePaths]=useState<Record<string,{id:string;items:{id:string;title:string;source_key:string;node_type:string;status:string;progress_percent:number}[]}>>({});
 const [enrolled,setEnrolled]=useState<string[]>([]);
 const [busy,setBusy]=useState(true);
 const [working,setWorking]=useState('');
 const [error,setError]=useState('');
 const [selectedTopic,setSelectedTopic]=useState<{id:string;index:number}|null>(null);
 const loc=useLocation();
 const focusedPathId=new URLSearchParams(loc.search).get('path');
 useEffect(()=>{let alive=true;(async()=>{
  setBusy(true);setError('');
  // Fetch all journeys and their module links in one relational request.
  // Avoid 100+ sequential requests and giant .in(...) filters that can
  // trigger proxy request-size protection at the API gateway.
  const {data:paths,error:pathError}=await supabase
   .from('learning_paths')
   .select('id,slug,learning_path_items(id,sequence,curriculum_nodes(id,title,source_key,node_type))')
   .eq('is_published',true)
   .order('title');
  if(pathError){if(alive){setError(pathError.message);setBusy(false)}return}
  const map:Record<string,{id:string;items:{id:string;title:string;source_key:string;node_type:string;status:string;progress_percent:number}[]}>={};
  for(const path of (paths||[]) as any[]){
   const ordered=[...(path.learning_path_items||[])].sort((a:any,b:any)=>a.sequence-b.sequence);
   map[path.slug]={id:path.id,items:ordered.filter((x:any)=>x.curriculum_nodes).map((x:any)=>({
    id:x.curriculum_nodes.id,title:x.curriculum_nodes.title,source_key:x.curriculum_nodes.source_key,
    node_type:x.curriculum_nodes.node_type,status:'not_started',progress_percent:0
   }))};
  }
  let enrolledIds:string[]=[];
  if(user){
   const {data:enrollments,error:enrollError}=await supabase.from('learning_path_enrollments').select('learning_path_id').eq('user_id',user.id);
   if(enrollError){if(alive)setError(enrollError.message)}
   enrolledIds=(enrollments||[]).map(x=>x.learning_path_id);
   // Read this student's progress once, then merge only modules on these journeys.
   const {data:progress,error:progressError}=await supabase.from('user_learning_progress').select('curriculum_node_id,status,progress_percent').eq('user_id',user.id);
   if(progressError){if(alive)setError(progressError.message)}
   else{
    const progressByNode=new Map((progress||[]).map(row=>[row.curriculum_node_id,row]));
    for(const p of Object.values(map))for(const item of p.items){
     const row=progressByNode.get(item.id);
     if(row){item.status=row.status;item.progress_percent=row.progress_percent}
    }
   }
  }
  if(alive){setRemotePaths(map);setEnrolled(enrolledIds);setBusy(false)}
 })().catch((e)=>{if(alive){setError(e instanceof Error?e.message:'Unable to load the shared curriculum.');setBusy(false)}});return()=>{alive=false}},[user]);
 useEffect(()=>{const id=new URLSearchParams(loc.search).get('path');if(!id)return;const target=document.getElementById('learning-path-'+id);if(target)target.scrollIntoView({behavior:'smooth',block:'center'});},[loc.search]);
 const filtered=allGuidedLearningPaths.filter(p=>(!focusedPathId||p.id===focusedPathId)&&(p.title+' '+p.category+' '+p.description+' '+p.phases.flatMap(phase=>phase.topics).join(' ')).toLowerCase().includes(query.toLowerCase().trim()));
 function openJourneyTab(slug:string){
  const url=window.location.origin+window.location.pathname+'#/learning-paths?path='+encodeURIComponent(slug)+'&curriculum=1';
  return window.open(url,'_blank','noopener,noreferrer');
 }
 async function enroll(slug:string){
  // Open synchronously from the click so browser popup blockers allow the new tab.
  openJourneyTab(slug);
  if(!user){setError('Please sign in to enrol and save your learning progress.');return}
  const path=remotePaths[slug];if(!path)return;
  setWorking(slug);setError('');
  try{
   const {error:e}=await supabase.from('learning_path_enrollments').upsert(
    {user_id:user.id,learning_path_id:path.id,status:'in_progress'},
    {onConflict:'user_id,learning_path_id'}
   );
   if(e)throw e;
   setEnrolled(old=>old.includes(path.id)?old:[...old,path.id]);
  }catch(e){setError(e instanceof Error?e.message:'Could not enrol in this journey. Please try again.')}
  finally{setWorking('')}
 }
 function topicLink(key:string){const parts=key.split(':');if(parts.length!==3||parts[0]!=='topic')return '/roadmaps';const id=parts[1],index=Number(parts[2]);return '/topic/'+canonicalPathId(id)+'/'+index}
 return <main className="page container learning-paths-page">
  <PageIntro eyebrow="GUIDED LEARNING JOURNEYS" title={<>A clear route from<br/><span className="gradient-text">curiosity to capability.</span></>} desc="Learning Paths turn broad goals into step-by-step plans. Follow a structured sequence of foundations, focused practice, milestones, and a capstone project—so you always know what to learn next and why it matters."/>
  <div className="learning-paths-intro-grid"><div><span className="learning-paths-kicker">HOW IT WORKS</span><h2>Learn with direction.<br/><span className="gradient-text">Build with purpose.</span></h2><p>Choose a destination, work through each phase in order, complete the deliverables, and use the linked roadmaps to explore every topic in more depth.</p></div><div className="learning-paths-principles"><div><b>01 / SEQUENCE</b><span>Topics arranged in a deliberate learning order.</span></div><div><b>02 / PRACTICE</b><span>Every phase ends with something you can build.</span></div><div><b>03 / PROGRESS</b><span>Milestones and capstones make progress tangible.</span></div></div></div>
  <div className="learning-paths-toolbar"><label className="paths-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search guided journeys, roles, or skills..." aria-label="Search guided journeys"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label><span>{filtered.length} / {allGuidedLearningPaths.length} GUIDED JOURNEYS</span></div>
  {error&&<p className="account-error" role="alert">{error}</p>}
  {busy&&<p className="muted">Loading your shared curriculum…</p>}
  <div className="guided-path-grid">{filtered.map((path,index)=>{const remote=remotePaths[path.id],items=remote?.items||[],done=items.filter(x=>x.status==='completed').length;return <motion.article id={'learning-path-'+path.id} className="guided-path-card" key={path.id} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{delay:index*.04,duration:.45}}>
   <div className="guided-path-card-top"><span>{path.category}</span><span>{String(index+1).padStart(2,'0')}</span></div><h2>{path.title}</h2><p className="guided-path-description">{path.description}</p>
   <div className="guided-path-meta"><span><b>{path.duration}</b> ESTIMATED</span><span><b>{path.commitment}</b> COMMITMENT</span><span><b>{path.level}</b> LEVEL</span></div>
   <div className="guided-path-outcome"><span>YOUR DESTINATION</span><p>{path.outcome}</p></div>
   {user&&remote&&<div className="guided-path-cloud-progress"><span>{done} / {items.length} modules completed</span><div className="progress-track"><i style={{width:(items.length?done/items.length*100:0)+'%'}}/></div></div>}
   {focusedPathId===path.id&&new URLSearchParams(loc.search).get('curriculum')==='1'&&<details className="guided-path-details" open><summary>Explore the step-by-step curriculum <ChevronDown size={16}/></summary>
    {path.roadmap==='ml'?<MachineLearningModuleJourney items={items} selectedTopic={selectedTopic} onSelect={index=>{setSelectedTopic({id:'ml',index});setTimeout(()=>document.getElementById('learning-path-topic-detail')?.scrollIntoView({behavior:'smooth',block:'start'}),80)}}/>:<div className="guided-path-curriculum-layout">
     <div className="guided-path-phases">{path.phases.map((phase,i)=><section className="guided-phase" key={phase.name}><div className="guided-phase-number">{String(i+1).padStart(2,'0')}</div><div className="guided-phase-content"><span className="guided-phase-weeks">{phase.weeks}</span><h3>{phase.name}</h3><p>{phase.focus}</p><b>Focus areas</b><ul>{phase.topics.map(topic=><li key={topic}>{topic}</li>)}</ul><div className="guided-phase-deliverable"><b>Milestone</b><p>{phase.deliverable}</p></div></div></section>)}</div>
     {items.length>0&&<aside className="guided-path-linked-items"><b>ROADMAP MODULES · {items.length}</b>{items.map(item=>{const parts=item.source_key.split(':');const target=parts.length===3&&parts[0]==='topic'?{id:parts[1],index:Number(parts[2])}:null;const active=!!target&&selectedTopic?.id===target.id&&selectedTopic.index===target.index;return <button type="button" key={item.id} onClick={()=>{if(target){setSelectedTopic(target);setTimeout(()=>document.getElementById('learning-path-topic-detail')?.scrollIntoView({behavior:'smooth',block:'start'}),80)}}} className={'guided-path-linked-item'+(active?' active':'')}><span>{item.status==='completed'?'✓':item.status==='in_progress'?'◌':'○'}</span><span>{item.title}<small>{item.status.replace('_',' ')} · {item.progress_percent}%</small></span><ArrowUpRight size={14}/></button>})}</aside>}
    </div>}
   </details>}
   {!focusedPathId&&<div className="guided-path-actions">{remote&&user?<button className="button button-small" disabled={working===path.id} onClick={()=>void enroll(path.id)}>{enrolled.includes(remote.id)?'Continue Learning':'Enroll in Path'} <ArrowUpRight size={14}/></button>:<button className="button button-small" disabled={!remote||busy||working===path.id} onClick={()=>void enroll(path.id)}>{user?'Start Learning':'Sign in to track progress'} <ArrowUpRight size={14}/></button>}<Link to={path.roadmap?'/roadmaps/'+path.roadmap:'/roadmaps'} className="text-link">Open related roadmap</Link></div>}
  </motion.article>})}</div>
  {filtered.length===0&&<div className="empty-state">No guided journeys match that search. Try another role or skill.</div>}
  {selectedTopic&&focusedPathId&&<div id="learning-path-topic-detail" className="learning-path-topic-detail"><div className="learning-path-topic-heading"><div><Eyebrow>ROADMAP MODULE / DETAILED LEARNING</Eyebrow><h2>Explore this topic.</h2></div><button className="button button-ghost button-small" onClick={()=>setSelectedTopic(null)}>Close topic <X size={14}/></button></div><TopicDetail key={selectedTopic.id+':'+selectedTopic.index} embedded topicId={selectedTopic.id} topicIndex={selectedTopic.index} onNavigateTopic={index=>{setSelectedTopic(current=>current?{...current,index}:current);setTimeout(()=>document.getElementById('learning-path-topic-detail')?.scrollIntoView({behavior:'smooth',block:'start'}),80)}}/></div>}
  <div className="learning-paths-note"><GraduationCap size={22}/><p><b>Use the two together.</b> Learning Paths provide the guided sequence and milestones. Roadmaps provide the detailed topic maps and reference material for each technology.</p><Link to="/roadmaps">Explore Roadmaps <ArrowUpRight size={15}/></Link></div>
 </main>
}

function Paths(){
 const [query,setQuery]=useState('');
 const [kind,setKind]=useState('ALL');
 const [category,setCategory]=useState('ALL');
 const [expandedBlueprint,setExpandedBlueprint]=useState<string|null>(null);
 const kinds=[['ALL','All Maps'],['ROLE','Role-based'],['SKILL','Skill-based'],['BEGINNER','For beginners'],['PRACTICE','Best practices']];
 const categories=Array.from(new Set(technologies.map(t=>t.category).filter(Boolean))) as string[];
 const filtered=technologies.filter(t=>(kind==='ALL'||t.kind===kind)&&(category==='ALL'||t.category===category)&&(!query.trim()||(t.name+' '+t.description+' '+t.tag+' '+t.modules.join(' ')).toLowerCase().includes(query.toLowerCase().trim())));
 return <main className="page container">
  <PageIntro eyebrow="THE KNOWLEDGE UNIVERSE" title={<>Find your<br/><span className="gradient-text">next direction.</span></>} desc="Explore role-based roadmaps, individual technologies, beginner guides and engineering practices. Choose a roadmap and build your skills step by step."/>
  <div className="paths-toolbar">
   <label className="paths-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search roadmaps, technologies and skills..." aria-label="Search roadmaps"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label>
   <label className="paths-category"><span>CATEGORY</span><select value={category} onChange={e=>setCategory(e.target.value)}><option value="ALL">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label>
  </div>
  <div className="paths-kind-tabs" role="tablist" aria-label="Roadmap filters">{kinds.map(([value,label])=><button key={value} className={kind===value?'active':''} onClick={()=>setKind(value)}>{label}<span>{value==='ALL'?technologies.length:technologies.filter(t=>t.kind===value).length}</span></button>)}</div>
  <div className="paths-results-head"><span>{filtered.length} ROADMAPS</span><span>CURATED FOR YOUR NEXT STEP</span></div>
  {filtered.length>0?<div className="tech-grid page-tech-grid">{filtered.map((t,i)=><TechCard tech={t} index={i} key={t.id}/>)}</div>:<div className="empty-state">No roadmaps match your search. Try another keyword or clear the filters.<button className="text-link" onClick={()=>{setQuery('');setKind('ALL');setCategory('ALL')}}>Clear filters</button></div>}
 </main>
}
function PageIntro({eyebrow,title,desc}:{eyebrow:string;title:ReactNode;desc:string}){return <div className="page-intro"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{desc}</p></div>}
type RoadmapResource={kind:string;title:string;url:string;note?:string};
function learningPathForRoadmapTopic(techId:string,topic:string):RoadmapResource|null{
 const pathByTech:Record<string,{id:string;title:string}>={
  ai:{id:'ai-engineer',title:'AI Engineer Learning Path'},
  ml:{id:'machine-learning-engineer',title:'Machine Learning Engineer Learning Path'},
  cloud:{id:'cloud-devops-engineer',title:'Cloud & DevOps Engineer Learning Path'},
  'devops-engineer':{id:'cloud-devops-engineer',title:'Cloud & DevOps Engineer Learning Path'},
  kubernetes:{id:'kubernetes-platform-engineer',title:'Kubernetes Platform Engineer Learning Path'},
  'backend-developer':{id:'backend-developer',title:'Backend Developer Learning Path'},
  linux:{id:'linux-systems-engineer',title:'Linux & Systems Engineer Learning Path'}
 };
 const match=pathByTech[techId];
 if(!match)return null;
 return {kind:'LEARNING PATH',title:match.title,url:`#/learning-paths?path=${match.id}`,note:`Guided, step-by-step journey related to ${topic}`};
}
function roadmapTopicResources(techId:string,topic:string):RoadmapResource[]{
 const key=topic.toLowerCase();
 if(techId==='ai'&&key.includes('context engineering'))return [
  {kind:'ARTICLE',title:'Effective context engineering for AI agents — Anthropic',url:'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',note:'Context selection, retrieval, compaction, memory and long-horizon agents'},
  {kind:'GUIDE',title:'Context Engineering for Agents — LangChain',url:'https://www.blog.langchain.com/context-engineering-for-agents/',note:'Practical patterns for managing context in agent systems'},
  {kind:'DOCUMENTATION',title:'Model Context Protocol — Introduction',url:'https://modelcontextprotocol.io/docs/getting-started/intro',note:'Standard way to connect model applications to tools and context sources'},
  {kind:'DOCUMENTATION',title:'LangChain MCP integration',url:'https://docs.langchain.com/oss/python/langchain/mcp',note:'Connect agents to MCP servers and discover tools'},
  {kind:'VIDEO',title:'Context Engineering for AI Agents with LangChain and Manus',url:'https://www.youtube.com/watch?v=6_BcCthVvb8',note:'Talk covering context reduction, offloading and isolation'}
 ];
 if(techId==='ai')return [
  {kind:'LEARNING',title:'Hugging Face Learn',url:'https://huggingface.co/learn',note:'Hands-on courses for language models and AI systems'},
  {kind:'DOCUMENTATION',title:'OpenAI API documentation',url:'https://developers.openai.com/api/docs',note:'Model APIs, tools and application patterns'},
  {kind:'ARTICLE',title:'Anthropic Engineering',url:'https://www.anthropic.com/engineering',note:'Practical research and engineering articles on AI systems'}
 ];
 if(techId==='ml')return [
  {kind:'LEARNING',title:'Google Machine Learning Crash Course',url:'https://developers.google.com/machine-learning/crash-course'},
  {kind:'DOCUMENTATION',title:'PyTorch Tutorials',url:'https://pytorch.org/tutorials/'}
 ];
 if(techId==='cybersecurity-engineer')return [
  {kind:'GUIDE',title:'OWASP Top 10',url:'https://owasp.org/www-project-top-ten/'},
  {kind:'LEARNING',title:'PortSwigger Web Security Academy',url:'https://portswigger.net/web-security'},
  {kind:'DOCUMENTATION',title:'NIST Cybersecurity Framework',url:'https://www.nist.gov/cyberframework'}
 ];
 if(techId==='kubernetes')return [
  {kind:'DOCUMENTATION',title:'Kubernetes Documentation',url:'https://kubernetes.io/docs/'},
  {kind:'LEARNING',title:'Kubernetes Tutorials',url:'https://kubernetes.io/docs/tutorials/'}
 ];
 if(techId==='cloud')return [
  {kind:'DOCUMENTATION',title:'AWS Documentation',url:'https://docs.aws.amazon.com/'},
  {kind:'LEARNING',title:'Microsoft Learn: Azure',url:'https://learn.microsoft.com/azure/'},
  {kind:'LEARNING',title:'Google Cloud Training',url:'https://cloud.google.com/learn'}
 ];
 if(techId==='frontend-developer'||techId==='javascript')return [
  {kind:'LEARNING',title:'MDN Learn Web Development',url:'https://developer.mozilla.org/en-US/docs/Learn'},
  {kind:'DOCUMENTATION',title:'web.dev Learn',url:'https://web.dev/learn/'}
 ];
 if(techId==='backend-developer')return [
  {kind:'LEARNING',title:'MDN Server-side website programming',url:'https://developer.mozilla.org/en-US/docs/Learn/Server-side'},
  {kind:'DOCUMENTATION',title:'Node.js Documentation',url:'https://nodejs.org/docs/latest/api/'}
 ];
 if(techId==='python')return [
  {kind:'DOCUMENTATION',title:'Python Tutorial',url:'https://docs.python.org/3/tutorial/'},
  {kind:'LEARNING',title:'Real Python Tutorials',url:'https://realpython.com/'}
 ];
 if(techId==='linux')return [
  {kind:'DOCUMENTATION',title:'The Linux Kernel documentation',url:'https://www.kernel.org/doc/html/latest/'},
  {kind:'LEARNING',title:'Linux Journey',url:'https://linuxjourney.com/'}
 ];
 if(techId==='git')return [
  {kind:'DOCUMENTATION',title:'Pro Git Book',url:'https://git-scm.com/book/en/v2'},
  {kind:'DOCUMENTATION',title:'GitHub Docs',url:'https://docs.github.com/'}
 ];
 return [
  {kind:'DOCUMENTATION',title:techId==='devops-engineer'?'GitHub Actions documentation':'Official documentation and guides',url:techId==='devops-engineer'?'https://docs.github.com/en/actions':'https://developer.mozilla.org/'},
  {kind:'LEARNING',title:'Google Cloud Skills Boost',url:'https://www.cloudskillsboost.google/'}
 ];
}
function roadmapTopicBranches(tech:Tech,index:number){
 const topic=tech.modules[index];
 if(tech.id==='ai'&&topic.toLowerCase().includes('context engineering'))return {
  left:['Context sources','System instructions','Conversation history','External knowledge','Model Context Protocol (MCP)'],
  right:['Context windows','Memory systems','RAG & dynamic retrieval','Context security','Context evaluation','Compaction strategies']
 };
 if(tech.id==='ai'&&topic.toLowerCase().includes('prompt'))return {
  left:['System prompts','Input formats','Roles & behavior','Constraints','Structured outputs'],
  right:['Zero-shot & few-shot','Prompt templates','Prompt injection','Evaluation','Reusable prompt patterns']
 };
 if(tech.id==='ai'&&topic.toLowerCase().includes('retrieval'))return {
  left:['Document loading','Chunking strategies','Embedding models','Metadata filters'],
  right:['Vector search','Hybrid retrieval','Reranking','Grounded generation','RAG evaluation']
 };
 if(tech.id==='ai'&&topic.toLowerCase().includes('agent'))return {
  left:['Tool definitions','Function calling','Agent state','Planning'],
  right:['Tool orchestration','Memory','Human approval','Tracing & evaluation']
 };
 return {
  left:index===0?['Prerequisites','Core terminology','Development setup']:[tech.modules[Math.max(0,index-2)],tech.modules[Math.max(0,index-1)],'Key terminology'],
  right:[index<tech.modules.length-1?tech.modules[index+1]:'Capstone project',index<tech.modules.length-2?tech.modules[index+2]:'Applied practice','Common patterns','Hands-on exercises']
 };
}

function roadmapAlignedBranches(tech:Tech){
 const modules=tech.modules;
 const normalize=(value:string)=>value.trim().toLowerCase().replace(/\\s+/g,' ');
 const moduleIndex=new Map(modules.map((name,index)=>[normalize(name),index]));
 const aligned=modules.map(()=>({left:[] as string[],right:[] as string[]}));
 const add=(index:number,side:'left'|'right',label:string)=>{
  const bucket=aligned[index][side];
  if(!bucket.some(existing=>normalize(existing)===normalize(label)))bucket.push(label);
 };
 modules.forEach((_,sourceIndex)=>{
  const branches=roadmapTopicBranches(tech,sourceIndex);
  (['left','right'] as const).forEach(side=>{
   branches[side].forEach(label=>{
    const targetIndex=moduleIndex.get(normalize(label));
    if(targetIndex===undefined){
     add(sourceIndex,side,label);
    }else{
     const targetSide: 'left'|'right'=targetIndex%2===0?'left':'right';
     add(targetIndex,targetSide,label);
    }
   });
  });
 });
 return aligned;
}
function PathDetail(){
 const {id=''}=useParams();
 const resolvedId=id==='ai-engineer'?'ai':id==='machine-learning'?'ml':id==='cyber-security'?'cybersecurity-engineer':id;
 const tech=technologies.find(t=>t.id===resolvedId);
 const [selectedIndex,setSelectedIndex]=useState<number|null>(null);
 const [selectedSubtopic,setSelectedSubtopic]=useState<string|null>(null);
 const roadmapCanvasRef=useRef<HTMLDivElement>(null);
 const roadmapCursorRef=useRef<HTMLDivElement>(null);
 const [demoActive,setDemoActive]=useState(false);

 // Start the guided cursor when the roadmap first comes into view.
 useEffect(()=>{
  const canvas=roadmapCanvasRef.current;
  if(!canvas||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    setDemoActive(true);
    observer.disconnect();
   }
  },{threshold:0.08});
  observer.observe(canvas);
  return()=>observer.disconnect();
 },[tech?.id]);

 // Repeatedly guide the cursor through multiple topics and their subtopics.
 useEffect(()=>{
  const canvas=roadmapCanvasRef.current;
  const cursor=roadmapCursorRef.current;
  if(!demoActive||!canvas||!cursor)return;
  const rows=Array.from(canvas.querySelectorAll<HTMLElement>('.roadmap-map-row'));
  const targets:{element:HTMLElement;x:number;y:number}[]=[];
  const measureTargets=()=>{
   const canvasRect=canvas.getBoundingClientRect();
   rows.forEach(row=>{
    const topic=row.querySelector<HTMLElement>('.roadmap-map-main-node');
    if(topic){
     const rect=topic.getBoundingClientRect();
     targets.push({element:topic,x:rect.left+rect.width/2-canvasRect.left-16,y:rect.top+rect.height/2-canvasRect.top-16});
    }
    row.querySelectorAll<HTMLElement>('.roadmap-map-chip').forEach(chip=>{
     const rect=chip.getBoundingClientRect();
     targets.push({element:chip,x:rect.left+rect.width/2-canvasRect.left-16,y:rect.top+rect.height/2-canvasRect.top-16});
    });
   });
  };
  measureTargets();
  if(!targets.length)return;
  let targetIndex=0;
  let phaseStart=performance.now();
  let frame=0;
  let previous:HTMLElement|null=null;
  const moveDuration=850;
  const pauseDuration=420;
  const tick=(now:number)=>{
   const target=targets[targetIndex];
   const elapsed=now-phaseStart;
   const progress=Math.min(elapsed/moveDuration,1);
   const ease=progress<0.5?4*progress*progress*progress:1-Math.pow(-2*progress+2,3)/2;
   const fromX=Number(cursor.dataset.fromX||22);
   const fromY=Number(cursor.dataset.fromY||28);
   cursor.style.left=(fromX+(target.x-fromX)*ease)+'px';
   cursor.style.top=(fromY+(target.y-fromY)*ease)+'px';
   cursor.style.transform=elapsed>=moveDuration&&elapsed<moveDuration+pauseDuration?'scale(.78)':'scale(1)';
   if(elapsed>=moveDuration){
    if(previous!==target.element){
     previous?.classList.remove('demo-topic-target','demo-subtopic-target');
     target.element.classList.add(target.element.classList.contains('roadmap-map-main-node')?'demo-topic-target':'demo-subtopic-target');
     previous=target.element;
    }
    if(elapsed>=moveDuration+pauseDuration){
     cursor.dataset.fromX=String(target.x);
     cursor.dataset.fromY=String(target.y);
     targetIndex=(targetIndex+1)%targets.length;
     phaseStart=now;
    }
   }
   frame=window.requestAnimationFrame(tick);
  };
  cursor.dataset.fromX='22';
  cursor.dataset.fromY='28';
  frame=window.requestAnimationFrame(tick);
  return()=>{
   window.cancelAnimationFrame(frame);
   previous?.classList.remove('demo-topic-target','demo-subtopic-target');
   delete cursor.dataset.fromX;
   delete cursor.dataset.fromY;
  };
 },[demoActive,tech?.id]);
 if(!tech)return <NotFound/>;
 const groups=[{name:'FOUNDATIONS',items:tech.modules.slice(0,Math.ceil(tech.modules.length/3))},{name:'CORE KNOWLEDGE',items:tech.modules.slice(Math.ceil(tech.modules.length/3),Math.ceil(tech.modules.length*2/3))},{name:'ADVANCED PRACTICE',items:tech.modules.slice(Math.ceil(tech.modules.length*2/3))}];
 const selectedTopic=selectedIndex===null?selectedSubtopic:tech.modules[selectedIndex];
 const selectedLearningPath=selectedTopic?learningPathForRoadmapTopic(tech.id,selectedTopic):null;
 const selectedResources=selectedTopic?roadmapTopicResources(tech.id,selectedTopic):[];
 const projectList=projects.filter(p=>p.tech===tech.id);
  const alignedBranches=roadmapAlignedBranches(tech);
 const selectTopic=(topic:string)=>{const index=tech.modules.indexOf(topic);if(index>=0){setSelectedIndex(index);setSelectedSubtopic(null)}else{setSelectedIndex(null);setSelectedSubtopic(topic)}};
 return <main className="page container roadmap-page roadmap-canvas-page">
  <Link to="/roadmaps" className="back-link"><ArrowLeft size={15}/> All roadmaps</Link>
  <header className="roadmap-heading" style={{'--tech':tech.color} as CSSProperties}>
   <div className="roadmap-heading-main"><span className="roadmap-mark">{tech.icon}</span><div><Eyebrow>{tech.tag} / ENGINEERING ROADMAP</Eyebrow><h1>{tech.name}<span className="gradient-text">.</span></h1><p>{tech.description}</p></div></div>
   <div className="roadmap-heading-meta"><span>{tech.level.toUpperCase()}</span><span>{tech.modules.length} TOPICS</span><span>LEARNING MAP</span></div>
  </header>
  <div className="roadmap-canvas-intro"><div><Eyebrow>INTERACTIVE LEARNING MAP</Eyebrow><h2>Explore how the concepts <span className="gradient-text">connect.</span></h2><p>Follow the central route from foundations to advanced practice. Select any concept to open its explanation and hand-picked learning resources.</p></div><div className="roadmap-map-legend"><span><i className="legend-main"/> Core topic</span><span><i className="legend-branch"/> Related concept</span><span><i className="legend-resource"/> Resources in topic panel</span></div></div>
  <div className="roadmap-map-layout">
   <div className="roadmap-map-canvas" ref={roadmapCanvasRef}>
    <div className="roadmap-map-spine"/>
    {demoActive&&<div ref={roadmapCursorRef} className="roadmap-demo-cursor" aria-hidden="true"><MousePointerClick size={30}/><span className="roadmap-demo-cursor-ripple"/></div>}
    {groups.map((group,gi)=><section className="roadmap-map-stage" key={group.name}>
     <div className="roadmap-map-stage-title"><span>0{gi+1}</span><div><Eyebrow>{group.name}</Eyebrow><small>{gi===0?'Build the foundations':gi===1?'Understand the essential building blocks':'Connect the system and apply your skills'}</small></div></div>
     {group.items.map(topic=>{const index=tech.modules.indexOf(topic);const branches=alignedBranches[index];return <div className={`roadmap-map-row ${index%2===0?'branch-left':'branch-right'}`} key={topic}>
      <div className="roadmap-map-branch roadmap-map-branch-left"><div className="roadmap-map-branch-box"><span>{index===0?'GET READY':'RELATED CONCEPTS'}</span><div>{branches.left.map((item,j)=><button key={item+j} onClick={()=>selectTopic(item)} className="roadmap-map-chip" title="Open detailed explanation in a new tab" aria-label={`Explore ${item} — open detailed explanation in a new tab`}>{item}<ExternalLink size={12}/></button>)}</div></div></div>
      <button className={`roadmap-map-main-node ${selectedIndex===index?'selected':''}`} onClick={()=>{setSelectedIndex(index);setSelectedSubtopic(null)}}><small>{String(index+1).padStart(2,'0')}</small><b>{topic}</b><ExternalLink size={14}/></button>
      <div className="roadmap-map-branch roadmap-map-branch-right"><div className="roadmap-map-branch-box"><span>EXPLORE NEXT</span><div>{branches.right.map((item,j)=><button key={item+j} onClick={()=>selectTopic(item)} className="roadmap-map-chip" title="Open detailed explanation in a new tab" aria-label={`Explore ${item} — open detailed explanation in a new tab`}>{item}<ExternalLink size={12}/></button>)}</div></div></div>
     </div>})}
    </section>)}
    <div className="roadmap-map-end">END OF CORE ROADMAP <span>↓</span> BUILD A PROJECT</div>
   </div>
   {selectedTopic&&<aside className="roadmap-topic-panel">
    <div className="roadmap-panel-top"><div className="roadmap-panel-tabs"><span className="active">◉ RESOURCES</span><span>✧ LEARNING</span></div><button onClick={()=>{setSelectedIndex(null);setSelectedSubtopic(null)}} aria-label="Close topic details"><X size={18}/></button></div>
    <div className="roadmap-panel-content">
     <Eyebrow>{tech.short} / {selectedIndex===null?'RELATED CONCEPT':`TOPIC ${String(selectedIndex+1).padStart(2,'0')}`}</Eyebrow>
     <h2>{selectedTopic}</h2>
     <p className="roadmap-panel-description">{getTopicLearningContent(tech,selectedTopic).overview}</p>
     {selectedLearningPath&&<div className="roadmap-learning-path-feature"><span className="roadmap-learning-path-label">GUIDED LEARNING PATH</span><a href={selectedLearningPath.url} className="roadmap-learning-path-link"><span><b>{selectedLearningPath.title}</b><small>{selectedLearningPath.note}</small></span><ExternalLink size={16}/></a></div>}
     <div className="roadmap-panel-section"><h3><span>✦</span> WHAT TO LEARN</h3><ul>{getTopicLearningContent(tech,selectedTopic).learningPoints.map(x=><li key={x}>{x}</li>)}</ul></div>
     <div className="roadmap-panel-section"><h3><span>★</span> RECOMMENDED RESOURCES</h3><div className="roadmap-resource-list">{selectedResources.map((resource,i)=><a className="roadmap-resource-link" href={resource.url} target="_blank" rel="noreferrer" key={resource.url}><span className="roadmap-resource-kind">{resource.kind}</span><b>{resource.title}</b>{resource.note&&<small>{resource.note}</small>}<ExternalLink size={14}/></a>)}</div></div>
     <div className="roadmap-panel-footer"><span>{selectedIndex===null?'RELATED CONCEPT':`TOPIC ${selectedIndex+1} OF ${tech.modules.length}`}</span><div><button disabled={selectedIndex===null||selectedIndex===0} onClick={()=>{setSelectedSubtopic(null);setSelectedIndex(v=>v===null?0:Math.max(0,v-1))}}>← Previous</button><button disabled={selectedIndex===null||selectedIndex===tech.modules.length-1} onClick={()=>{setSelectedSubtopic(null);setSelectedIndex(v=>v===null?0:Math.min(tech.modules.length-1,v+1))}}>Next →</button></div></div>
    </div>
   </aside>}
  </div>
  {projectList.length>0&&<section className="roadmap-next"><div><Eyebrow>PUT KNOWLEDGE INTO PRACTICE</Eyebrow><h2>Build something real.</h2><p>Use a project to connect the topics, make design decisions and create evidence of your skills.</p></div><div className="roadmap-projects">{projectList.slice(0,3).map(p=><Link to={`/project/${p.id}`} className="roadmap-project" key={p.id}><span>{p.difficulty.toUpperCase()} / FIELD PROJECT</span><b>{p.title}</b><small>{p.description}</small><ArrowUpRight size={16}/></Link>)}</div></section>}
 </main>
}
function topicDescription(topic:string,tech:string){return `${topic} is an important building block in ${tech}. Understand the underlying ideas, learn the vocabulary and tools, then reinforce your knowledge with a small practical exercise.`}
function TopicDetail({embedded=false,topicId,topicIndex,onNavigateTopic}:{embedded?:boolean;topicId?:string;topicIndex?:number;onNavigateTopic?:(index:number)=>void}){
 const routeParams=useParams();
 const id=topicId??routeParams.id??'',index=String(topicIndex??Number(routeParams.index??'0'));
 const resolvedId=id==='ai-engineer'?'ai':id==='machine-learning'?'ml':id==='cyber-security'?'cybersecurity-engineer':id;
 const tech=technologies.find(t=>t.id===resolvedId),i=Number(index);
 const {user}=useAuth();
 const [status,setStatus]=useState<'not_started'|'in_progress'|'completed'|'needs_revision'>('not_started');
 const [saving,setSaving]=useState(false),[saved,setSaved]=useState(false),[progressError,setProgressError]=useState('');
 const [activeLesson,setActiveLesson]=useState(0);
 const [selectedAnswer,setSelectedAnswer]=useState<number|null>(null);
 const topic=tech?.modules[i]||'',sourceKey=tech?('topic:'+tech.id+':'+i):'';
 useEffect(()=>{let alive=true;setSaved(false);setProgressError('');if(!user||!sourceKey){setStatus('not_started');return;}supabase.from('curriculum_nodes').select('id').eq('source_key',sourceKey).maybeSingle().then(async({data,error})=>{if(error){if(alive)setProgressError(error.message);return;}if(!data){if(alive)setProgressError('This topic has not been published to the shared curriculum yet.');return;}const result=await supabase.from('user_learning_progress').select('status').eq('user_id',user.id).eq('curriculum_node_id',data.id).maybeSingle();if(alive){if(result.error)setProgressError(result.error.message);else setStatus((result.data?.status||'not_started') as typeof status);}});return()=>{alive=false}},[user,sourceKey]);
 if(!tech||!topic)return <NotFound/>;
 const prev=i>0?i-1:null,next=i<tech.modules.length-1?i+1:null;
 const learning=getTopicLearningContent(tech,topic);
 const lessons=getDetailedLessons(tech,topic,learning);
 const mlUnits=tech.id==='ml'?getMLModuleCurriculum(i):[];
 const mlUnitTotals=tech.id==='ml'?getMLModuleCurriculumTotals(i):{lessons:0,challenges:0,questions:0};
 const pythonUnits=tech.id==='python'?getPythonModuleCurriculum(i):[];
 const pythonUnitTotals=tech.id==='python'?getPythonModuleCurriculumTotals(i):{lessons:0,challenges:0,questions:0};
 const alignedUnits=courseAlignedPathIds.includes(tech.id)?getCourseAlignedUnits(tech.id,i):[];
 const alignedModuleTotals=alignedUnits.reduce((total,unit)=>total+unit.lessons,0);
 const currentLesson=lessons[activeLesson];
 async function saveProgress(nextStatus:typeof status){if(!user){window.location.hash='#/account';return;}setSaving(true);setProgressError('');setSaved(false);try{const {data,error}=await supabase.from('curriculum_nodes').select('id').eq('source_key',sourceKey).maybeSingle();if(error)throw error;if(!data)throw new Error('This topic is not in the published curriculum yet.');const now=new Date().toISOString();const {error:writeError}=await supabase.from('user_learning_progress').upsert({user_id:user.id,curriculum_node_id:data.id,status:nextStatus,progress_percent:nextStatus==='completed'?100:nextStatus==='in_progress'?25:0,started_at:nextStatus==='not_started'?null:now,completed_at:nextStatus==='completed'?now:null,last_activity_at:now},{onConflict:'user_id,curriculum_node_id'});if(writeError)throw writeError;setStatus(nextStatus);setSaved(true);}catch(e){setProgressError(e instanceof Error?e.message:'Could not save progress.');}finally{setSaving(false);}}
 return <div className={embedded?'topic-inline-detail':'page container'}>{!embedded&&<Link to={`/roadmaps/${canonicalPathId(tech.id)}`} className="back-link"><ArrowLeft size={15}/> Back to {tech.short} roadmap</Link>}<div className="topic-hero"><Eyebrow>{tech.tag} / {stageFor(i,tech.modules.length)} / MODULE {String(i+1).padStart(2,'0')}</Eyebrow><h1>{topic}<span className="gradient-text">.</span></h1><p>{learning.overview}</p></div><div className="topic-layout"><article className="topic-main"><section><Eyebrow>01 / OVERVIEW</Eyebrow><h2>What you'll understand</h2><p>{learning.overview}</p></section><section><Eyebrow>02 / WHY IT MATTERS</Eyebrow><h2>Context before commands.</h2><p>{learning.whyItMatters}</p></section><section><Eyebrow>03 / CORE CONCEPTS</Eyebrow><h2>Key ideas to master.</h2><ul className="concept-list">{learning.concepts.map(c=><li key={c}><Check size={16}/>{c}</li>)}</ul></section><section className="ml-module-syllabus"><div className="ml-module-syllabus-head"><Eyebrow>MODULE CURRICULUM / MAPPED CONTENT</Eyebrow><h2>Lessons, exercises and assessments in this module.</h2><p>{tech.id==='python'?'The original Python syllabus lesson titles and unit-level allocations are mapped into this roadmap module. Detailed NuraSkills lesson content is authored separately and connected below.':alignedUnits.length?'Relevant course sections are mapped into this existing roadmap module. Section totals indicate the published course lesson volume; the expandable NuraSkills lesson sequence below contains original explanations, practical challenges and knowledge checks.':'All published learning content is organized under its relevant original roadmap module. Open a lesson to inspect its learning sequence, practical challenge and knowledge check.'}</p><div className="ml-module-syllabus-stats"><span><b>{tech.id==='ml'?mlUnitTotals.lessons:tech.id==='python'?pythonUnitTotals.lessons:alignedModuleTotals||lessons.length}</b> LESSONS</span><span><b>{tech.id==='ml'?mlUnitTotals.challenges:tech.id==='python'?pythonUnitTotals.challenges:alignedModuleTotals?alignedUnits.reduce((n,unit)=>n+unit.scope.length,0):lessons.length}</b> {alignedModuleTotals?'TOPIC AREAS':'CHALLENGES'}</span><span><b>{tech.id==='ml'?mlUnitTotals.questions:tech.id==='python'?pythonUnitTotals.questions:alignedModuleTotals?'—':lessons.length}</b> {alignedModuleTotals?'ASSESSMENT COUNTS NOT IMPORTED':'QUIZ QUESTIONS'}</span></div>{tech.id==='python'&&<p className="muted">Source reconciliation: the attachment headline lists 206 challenges, while its section and unit allocations total 268. NuraSkills displays the unit-level sum pending clarification.</p>}</div>{tech.id==='ml'?(mlUnits.length>0?<div className="ml-module-unit-list">{mlUnits.map((unit,unitIndex)=><details className="ml-module-unit" key={unit.section+unit.title}><summary><span className="ml-module-unit-number">{String(unitIndex+1).padStart(2,'0')}</span><span className="ml-module-unit-name"><b>{unit.title}</b><small>{unit.section}</small></span><span className="ml-module-unit-counts">{unit.lessons.length} lessons · {unit.challenges} challenges · {unit.questions} questions</span><ChevronDown size={15}/></summary><ol>{unit.lessons.map((lesson,lessonIndex)=><li key={lesson}><span>{String(lessonIndex+1).padStart(2,'0')}</span>{lesson}</li>)}</ol><div className="ml-module-unit-foot"><span>{unit.challenges} PRACTICE CHALLENGES</span><span>{unit.questions} ASSESSMENT QUESTIONS</span></div></details>)}</div>:<div className="ml-module-advanced-note"><b>Advanced module content</b><p>This module uses its own detailed NuraSkills lesson sequence. Its dedicated practice tasks and assessments will be expanded alongside the advanced lessons.</p></div>):tech.id==='python'?(pythonUnits.length>0?<div className="ml-module-unit-list">{pythonUnits.map((unit,unitIndex)=><details className="ml-module-unit" key={unit.section+unit.title}><summary><span className="ml-module-unit-number">{String(unitIndex+1).padStart(2,'0')}</span><span className="ml-module-unit-name"><b>{unit.title}</b><small>{unit.section===1?'Python Fundamentals':unit.section===2?'Python Logic & Flow':'Object-Oriented Python'}</small></span><span className="ml-module-unit-counts">{unit.lessons.length} lessons · {unit.challengeCount} challenges · {unit.questionCount} questions</span><ChevronDown size={15}/></summary><ol>{unit.lessons.map((lesson,lessonIndex)=><li key={lesson.title}><span>{String(lessonIndex+1).padStart(2,'0')}</span>{lesson.title}<small className="ml-python-markers">{lesson.challenge?'Challenge · ':''}{lesson.mastery?'Mastery · ':''}{lesson.quiz?'Quiz':''}</small></li>)}</ol><div className="ml-module-unit-foot"><span>{unit.challengeCount} PRACTICE CHALLENGES</span><span>{unit.questionCount} ASSESSMENT QUESTIONS</span></div></details>)}</div>:<div className="ml-module-advanced-note"><b>Supplementary NuraSkills module</b><p>This roadmap module is retained. Its additional NuraSkills lessons and assessments will be authored as the curriculum is expanded beyond the attached syllabus.</p></div>):alignedUnits.length>0?<div className="ml-module-unit-list">{alignedUnits.map((unit,unitIndex)=><details className="ml-module-unit" key={unit.section}><summary><span className="ml-module-unit-number">{String(unitIndex+1).padStart(2,'0')}</span><span className="ml-module-unit-name"><b>{unit.section}</b><small>Course-aligned section · NuraSkills module {i+1}</small></span><span className="ml-module-unit-counts">{unit.lessons} course lessons</span><ChevronDown size={15}/></summary><ol>{unit.lessonGroups?unit.lessonGroups.map((group,groupIndex)=><li key={group.title}><b>{String(groupIndex+1).padStart(2,'0')} / {group.title}</b><ol>{group.lessons.map((lesson,lessonIndex)=><li key={lesson}><span>{String(lessonIndex+1).padStart(2,'0')}</span>{lesson}</li>)}</ol></li>):unit.scope.map((topic,topicIndex)=><li key={topic}><span>{String(topicIndex+1).padStart(2,'0')}</span>{topic}</li>)}</ol><div className="ml-module-unit-foot"><span>ORIGINAL NURASKILLS LESSONS BELOW</span><span>COURSE SECTION VOLUME: {unit.lessons}</span></div></details>)}</div>:<div className="ml-module-unit-list">{lessons.map((lesson,lessonIndex)=><details className="ml-module-unit" key={lesson.title}><summary><span className="ml-module-unit-number">{String(lessonIndex+1).padStart(2,'0')}</span><span className="ml-module-unit-name"><b>{lesson.title}</b><small>{tech.name} · {topic}</small></span><span className="ml-module-unit-counts">1 challenge · 1 quiz question</span><ChevronDown size={15}/></summary><div className="ml-module-unit-foot"><span>CHALLENGE: {lesson.challenge}</span><span>ASSESSMENT: {lesson.question}</span></div></details>)}</div>}</section><section><Eyebrow>04 / PRACTICE</Eyebrow><h2>Make it tangible.</h2><div className="exercise-box"><Terminal size={20}/><div><b>Try this exercise</b><p>{learning.practice}</p><p>{learning.exercise}</p></div></div></section><section className="lesson-sequence"><Eyebrow>05 / LESSONS IN THIS MODULE</Eyebrow><h2>Learn it step by step.</h2><p>Work through each short lesson, complete its challenge and check your understanding before moving on.</p><div className="lesson-sequence-list">{lessons.map((lesson,lessonIndex)=><button type="button" className={activeLesson===lessonIndex?'lesson-sequence-item is-active':'lesson-sequence-item'} key={lesson.title} onClick={()=>{setActiveLesson(lessonIndex);setSelectedAnswer(null)}}><span>{String(lessonIndex+1).padStart(2,'0')}</span><b>{lesson.title}</b><small>{activeLesson===lessonIndex?'CURRENT LESSON':'OPEN LESSON'}</small></button>)}</div><div className="lesson-detail"><div className="lesson-detail-kicker">LESSON {String(activeLesson+1).padStart(2,'0')} / {String(lessons.length).padStart(2,'0')}</div><h3>{currentLesson.title}</h3><p className="lesson-goal"><b>Learning objective:</b> {currentLesson.goal}</p><h4>Understand the idea</h4><p>{currentLesson.explanation}</p><h4>Worked example</h4><p>{currentLesson.example}</p><pre className="lesson-code"><code>{currentLesson.code}</code></pre><h4>Challenge</h4><p>{currentLesson.challenge}</p><div className="lesson-expected"><b>What a good result includes</b><p>{currentLesson.expected}</p></div><div className="lesson-quiz"><h4>Check your understanding</h4><p>{currentLesson.question}</p><div className="lesson-quiz-options">{currentLesson.choices.map((choice,choiceIndex)=><button type="button" key={choice} className={selectedAnswer===choiceIndex?'is-selected':''} onClick={()=>setSelectedAnswer(choiceIndex)}>{String.fromCharCode(65+choiceIndex)}. {choice}</button>)}</div>{selectedAnswer!==null&&<div className={selectedAnswer===currentLesson.answer?'lesson-feedback is-correct':'lesson-feedback is-incorrect'}><b>{selectedAnswer===currentLesson.answer?'Correct.':'Not quite.'}</b> {currentLesson.rationale}</div>}</div><div className="lesson-controls"><button type="button" className="button button-ghost button-small" disabled={activeLesson===0} onClick={()=>{setActiveLesson(v=>Math.max(0,v-1));setSelectedAnswer(null)}}>Previous lesson</button><button type="button" className="button button-small" disabled={activeLesson===lessons.length-1} onClick={()=>{setActiveLesson(v=>Math.min(lessons.length-1,v+1));setSelectedAnswer(null)}}>Next lesson <ArrowRight size={14}/></button></div></div></section><section><Eyebrow>06 / KEEP EXPLORING</Eyebrow><h2>Recommended documentation.</h2>{learning.resources.map(resource=><a className="resource-inline" href={resource.url} target="_blank" rel="noreferrer" key={resource.url}><span><b>{resource.title}</b><small>{resource.note}</small></span><ExternalLink size={15}/></a>)}</section><div className="topic-pager">{prev!==null?(embedded&&onNavigateTopic?<button type="button" className="topic-pager-link" onClick={()=>onNavigateTopic(prev)}><small>PREVIOUS TOPIC</small><b>← {tech.modules[prev]}</b></button>:<Link to={`/topic/${canonicalPathId(tech.id)}/${prev}`}><small>PREVIOUS TOPIC</small><b>← {tech.modules[prev]}</b></Link>):<span/>}{next!==null?(embedded&&onNavigateTopic?<button type="button" className="topic-pager-link" onClick={()=>onNavigateTopic(next)}><small>NEXT TOPIC</small><b>{tech.modules[next]} →</b></button>:<Link to={`/topic/${canonicalPathId(tech.id)}/${next}`}><small>NEXT TOPIC</small><b>{tech.modules[next]} →</b></Link>):<Link to={`/roadmaps/${canonicalPathId(tech.id)}`}><small>ROADMAP COMPLETE</small><b>Back to roadmap →</b></Link>}</div></article><aside className="topic-aside"><span className="aside-label">YOUR PROGRESS</span><b>{status==='completed'?'100%':status==='in_progress'?'25%':'0%'} <small>/ {status.replace('_',' ')}</small></b><div className="progress-track"><i style={{width:status==='completed'?'100%':status==='in_progress'?'25%':'0%'}}/></div>{user?<div className="topic-progress-actions"><p>Progress is saved to your NuraSkills account and shared with Learning Paths.</p><button className="button button-small" disabled={saving} onClick={()=>void saveProgress('in_progress')}>Start / resume</button><button className="button button-small" disabled={saving} onClick={()=>void saveProgress('completed')}><Check size={14}/> Mark complete</button><button className="button button-ghost button-small" disabled={saving} onClick={()=>void saveProgress('needs_revision')}>Needs revision</button>{saved&&<small className="account-success">Progress saved to cloud.</small>}{progressError&&<small className="account-error">{progressError}</small>}</div>:<p><Link to="/account">Sign in</Link> to save this topic and sync progress across devices.</p>}<span className="aside-label">RELATED PROJECTS</span>{projects.filter(p=>p.tech===tech.id).slice(0,2).map(p=><Link className="aside-project" to={`/project/${p.id}`} key={p.id}>{p.title}<ArrowUpRight size={14}/></Link>)}</aside></div></div>
}
function projectCategoryLabel(tech:string){
 const labels:Record<string,string>={ai:'Generative AI',ml:'Machine Learning',kubernetes:'DevOps & Cloud',cloud:'Cloud Engineering',git:'Developer Tools',linux:'Systems Engineering'};
 return labels[tech]||tech.split('-').map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ');
}
function Projects(){
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('all');
 const [difficulty,setDifficulty]=useState('all');
 const [skill,setSkill]=useState('all');
 const categories=Array.from(new Set(projects.map(p=>projectCategoryLabel(p.tech)))).sort();
 const skills=Array.from(new Set(projects.flatMap(p=>p.stack))).sort();
 const filtered=projects.filter(p=>(category==='all'||projectCategoryLabel(p.tech)===category)&&(difficulty==='all'||p.difficulty.toLowerCase()===difficulty)&&(skill==='all'||p.stack.includes(skill))&&(`${p.title} ${p.description} ${p.tech} ${p.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase().trim())));
 const featured=projects.find(p=>p.id==='enterprise-incident-response');
 return <main className="page container projects-page">
  <PageIntro eyebrow="THE BUILD LAB / REAL-WORLD PROJECTS" title={<>Build systems.<br/><span className="gradient-text">Prove your skills.</span></>} desc="Move beyond isolated tutorials. Explore practical engineering briefs, understand the architecture, learn the tools, and build portfolio-ready systems one milestone at a time."/>
  {featured&&<Link to={`/project/${featured.id}`} className="projects-featured"><div><span>FEATURED CAPSTONE / AGENTIC AI</span><h2>{featured.title}</h2><p>{featured.description}</p><div className="stack-list">{featured.stack.slice(0,5).map(x=><span key={x}>{x}</span>)}</div><b>Explore project brief <ArrowUpRight size={16}/></b></div><div className="projects-featured-visual"><span>INCIDENT / RESPONSE</span><div>⌘</div><small>DETECT → INVESTIGATE → RESOLVE</small></div></Link>}
  <div className="projects-library-heading"><div><Eyebrow>PROJECT LIBRARY</Eyebrow><h2>Find your next build.</h2><p>Filter by domain, difficulty, or technology stack.</p></div><span>{filtered.length} PROJECTS</span></div>
  <div className="projects-controls">
   <label className="projects-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a project, tool, or skill..." aria-label="Search projects"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label>
   <label><span>CATEGORY</span><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
   <label><span>DIFFICULTY</span><select value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option value="all">All levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
   <label><span>TECH STACK</span><select value={skill} onChange={e=>setSkill(e.target.value)}><option value="all">All skills</option>{skills.map(x=><option key={x}>{x}</option>)}</select></label>
  </div>
  <div className="projects-results-line"><span>SHOWING {filtered.length} OF {projects.length} PROJECTS</span><button onClick={()=>{setQuery('');setCategory('all');setDifficulty('all');setSkill('all')}}>RESET FILTERS ↺</button></div>
  {filtered.length>0?<div className="project-grid">{filtered.map((p,i)=><ProjectCard project={p} key={p.id} index={i}/>)}</div>:<div className="empty-state">No projects match these filters. Try another search or reset the filters.</div>}
  <section className="projects-method"><Eyebrow>THE NURASKILLS BUILD METHOD</Eyebrow><div><h2>Understand it.<br/><span className="gradient-text">Engineer it. Ship it.</span></h2><p>Each project brief is organized around a real outcome: understand the problem, design the system, implement it in milestones, validate the result, and document the decisions behind your work.</p></div><div className="projects-method-steps"><span>01 / DISCOVER</span><span>02 / DESIGN</span><span>03 / BUILD</span><span>04 / VALIDATE</span><span>05 / SHIP</span></div></section>
 </main>
}

function ProjectDetail(){
 const {id=''}=useParams();const p=projects.find(x=>x.id===id);if(!p)return <NotFound/>;
 const isIncident=p.id==='enterprise-incident-response';
 const outcomes=isIncident?['Translate cloud alerts into a structured incident timeline and severity context','Ingest runbooks and operational documents into a searchable knowledge base','Use relevance grading and query rewriting to improve retrieval quality','Generate evidence-linked recommendations and identify when evidence is insufficient','Preserve investigation state and record decisions for later review','Evaluate the workflow and package the application for deployment']:['Understand the real problem and the users the system serves','Design the major components and explain how data moves through them','Implement the core workflow using the listed tools and technologies','Validate behavior with tests, sample inputs, and measurable acceptance criteria','Document trade-offs, limitations, setup steps, and future improvements'];
 const architecture=isIncident?[['01','SIGNALS & KNOWLEDGE','Incident alerts, runbooks, SOPs, and postmortems'],['02','INGESTION & INDEXING','Document parsing, chunking, embeddings, and vector retrieval'],['03','INVESTIGATION GRAPH','LangGraph orchestration, relevance grading, query rewriting, and memory'],['04','SERVICE & WORKSPACE','FastAPI endpoints, incident view, evidence, and response recommendations'],['05','QUALITY & OPERATIONS','Evaluation, audit events, Docker packaging, and deployment']]:[['01','INPUT & DATA','Collect, validate, and prepare the data or user input'],['02','CORE PROCESSING','Implement the main application logic, model, or service workflow'],['03','APPLICATION LAYER','Expose the capability through an interface or API'],['04','QUALITY & RELIABILITY','Test edge cases, handle failures, and add observability'],['05','DELIVERY','Package, document, and publish the working result']];
 const deliverables=isIncident?['A working incident investigation interface','A searchable runbook and postmortem knowledge base','A retrieval and investigation workflow with evidence references','Persistent incident state and an audit trail','Evaluation examples and Docker deployment instructions']:['A working application or engineering system','A documented architecture and technology rationale','A repeatable setup and run guide','Tests or evaluation evidence for the core workflow','A portfolio-ready README with screenshots and known limitations'];
 return <main className="page container project-detail-page">
  <Link to="/projects" className="back-link"><ArrowLeft size={15}/> All projects</Link>
  <header className="project-detail-hero project-detail-hero-rich"><div className="project-detail-kicker"><span>{projectCategoryLabel(p.tech)}</span><span>{p.difficulty.toUpperCase()}</span><span>PROJECT BRIEF</span></div><h1>{p.title}<span className="gradient-text">.</span></h1><p>{p.description}</p><div className="detail-stats"><span>{p.difficulty.toUpperCase()} LEVEL</span><span>{p.stack.length} CORE TECHNOLOGIES</span><span>{p.steps.length} BUILD MILESTONES</span></div></header>
  <div className="project-detail-layout">
   <div className="project-detail-main">
    <section className="project-brief-section"><Eyebrow>01 / PROJECT OVERVIEW</Eyebrow><h2>The challenge.</h2><p>{p.outcome}</p><div className="project-objective"><b>PROJECT GOAL</b><p>{isIncident?'Design a dependable assistant that helps an on-call engineer investigate an incident using internal operational knowledge, while keeping evidence, uncertainty, and human decisions visible.':'Turn the project brief into a complete, testable system that demonstrates practical engineering judgment—not just a successful demo.'}</p></div></section>
    <section className="project-brief-section"><Eyebrow>02 / LEARNING OUTCOMES</Eyebrow><h2>What you'll learn.</h2><div className="project-outcomes">{outcomes.map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p></div>)}</div></section>
    <section className="project-brief-section"><Eyebrow>03 / SYSTEM DESIGN</Eyebrow><h2>Architecture at a glance.</h2><p className="section-lead">A suggested high-level structure to help you plan the implementation. Adapt the components to your chosen tools and constraints.</p><div className="project-architecture">{architecture.map(([n,title,desc])=><div key={n}><span>{n}</span><div><b>{title}</b><p>{desc}</p></div><ArrowDown size={15}/></div>)}</div></section>
    <section className="project-brief-section"><Eyebrow>04 / IMPLEMENTATION PLAN</Eyebrow><h2>Build it in milestones.</h2><div className="build-steps">{p.steps.map((step,i)=><div key={step}><span>0{i+1}</span><p>{step}</p></div>)}</div></section>
    <section className="project-brief-section"><Eyebrow>05 / EXPECTED DELIVERABLES</Eyebrow><h2>What you'll ship.</h2><div className="project-deliverables">{deliverables.map(x=><div key={x}><Check size={16}/><span>{x}</span></div>)}</div></section>
    <section className="project-brief-section"><Eyebrow>06 / TECHNOLOGY STACK</Eyebrow><h2>Tools of the build.</h2><div className="stack-list project-stack-large">{p.stack.map(x=><span key={x}>{x}</span>)}</div><p className="project-stack-note">Treat this as a suggested stack. You can substitute equivalent tools if you document the trade-offs.</p></section>
   </div>
   <aside className="project-detail-sidebar"><div className="project-visual large"><span>{p.tech.toUpperCase()} / BUILD BRIEF</span><div className="project-glyph">{p.tech==='ai'?'✳':p.tech==='ml'?'◈':p.tech==='cloud'?'☁':p.tech==='git'?'⌘':p.tech==='linux'?'⌁':'⬡'}</div><small>NURASKILLS / FIELD NOTES</small></div><div className="project-sidebar-card"><Eyebrow>PROJECT SNAPSHOT</Eyebrow><div><span>DOMAIN</span><b>{projectCategoryLabel(p.tech)}</b></div><div><span>DIFFICULTY</span><b>{p.difficulty}</b></div><div><span>MILESTONES</span><b>{p.steps.length} stages</b></div><div><span>CORE TOOLS</span><b>{p.stack.length} technologies</b></div></div><div className="project-sidebar-card"><Eyebrow>REFERENCE MATERIAL</Eyebrow><p>Start with the official documentation for the core tools, then validate your design against practical examples.</p><a className="button button-ghost docs-button" href={p.url} target="_blank" rel="noreferrer">Open documentation <ExternalLink size={14}/></a></div><Link to="/resources" className="project-sidebar-link">Explore the resource library <ArrowUpRight size={15}/></Link></aside>
  </div>
  <section className="project-next-step"><div><Eyebrow>READY TO START?</Eyebrow><h2>Make the first commit.</h2><p>Write down the problem, define what success means, and build the smallest useful version first.</p></div><Link to="/projects" className="button button-ghost">Explore more projects <ArrowUpRight size={15}/></Link></section>
 </main>
}

function Resources(){const [q,setQ]=useState(''),[cat,setCat]=useState('All categories'),[tech,setTech]=useState('all');const cats=['All categories',...Array.from(new Set(resources.map(r=>r.category)))];const filtered=resources.filter(r=>(cat==='All categories'||r.category===cat)&&(tech==='all'||r.tech===tech)&&(r.title+' '+r.description+' '+r.tech+' '+r.category).toLowerCase().includes(q.toLowerCase()));return <main className="page container"><PageIntro eyebrow="THE REFERENCE LIBRARY" title={<>Your toolkit for<br/><span className="gradient-text">going further.</span></>} desc="A curated starting point for the documentation, courses, and practical material that help you keep moving."/><div className="resource-controls"><label className="resource-search"><Search size={17}/><input placeholder="Search resources..." value={q} onChange={e=>setQ(e.target.value)}/></label><select value={cat} onChange={e=>setCat(e.target.value)} aria-label="Filter resource category">{cats.map(c=><option key={c}>{c}</option>)}</select><select value={tech} onChange={e=>setTech(e.target.value)} aria-label="Filter technology"><option value="all">All technologies</option>{technologies.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div><p className="result-count">{filtered.length} RESOURCES / LOCALLY CURATED</p><div className="resource-grid">{filtered.map(r=><article className="resource-card" key={r.title}><div className="resource-card-top"><span>{r.kind}</span><span>{r.tech.toUpperCase()}</span></div><h3>{r.title}</h3><p>{r.description}</p><div className="resource-card-bottom"><span>{r.category}</span><a href={r.url} target="_blank" rel="noreferrer" className="resource-open-button" aria-label={`Open ${r.title}`}>Open resource <ArrowUpRight size={16}/></a></div></article>)}</div>{filtered.length===0&&<div className="empty-state">No resources found. Try another search or filter.</div>}</main>}

type ResearchPaper={id:string;title:string;authors:string;year:number;category:string;summary:string;url:string;venue:string};
const researchPapers:ResearchPaper[]=[
 {
  "id": "turing",
  "title": "Computing Machinery and Intelligence",
  "authors": "Alan M. Turing",
  "year": 1950,
  "category": "Artificial Intelligence",
  "venue": "Mind",
  "summary": "Frames the question of machine intelligence and introduces the imitation game.",
  "url": "https://doi.org/10.1093/mind/LIX.236.433"
 },
 {
  "id": "perceptron",
  "title": "The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain",
  "authors": "Frank Rosenblatt",
  "year": 1958,
  "category": "Artificial Intelligence",
  "venue": "Psychological Review",
  "summary": "Introduces the perceptron, an early learning model that helped establish artificial neural networks.",
  "url": "https://doi.org/10.1037/h0042519"
 },
 {
  "id": "alphago",
  "title": "Mastering the Game of Go with Deep Neural Networks and Tree Search",
  "authors": "David Silver et al.",
  "year": 2016,
  "category": "Artificial Intelligence",
  "venue": "Nature",
  "summary": "Combines deep neural networks with Monte Carlo tree search to achieve superhuman Go performance.",
  "url": "https://doi.org/10.1038/nature16961"
 },
 {
  "id": "attention",
  "title": "Attention Is All You Need",
  "authors": "Ashish Vaswani et al.",
  "year": 2017,
  "category": "Artificial Intelligence",
  "venue": "NeurIPS",
  "summary": "Introduces the Transformer architecture and self-attention, reshaping language processing and foundation models.",
  "url": "https://arxiv.org/abs/1706.03762"
 },
 {
  "id": "bert",
  "title": "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
  "authors": "Jacob Devlin et al.",
  "year": 2018,
  "category": "Artificial Intelligence",
  "venue": "NAACL",
  "summary": "Introduces bidirectional Transformer pre-training for language understanding.",
  "url": "https://arxiv.org/abs/1810.04805"
 },
 {
  "id": "gpt3",
  "title": "Language Models are Few-Shot Learners",
  "authors": "Tom B. Brown et al.",
  "year": 2020,
  "category": "Artificial Intelligence",
  "venue": "NeurIPS",
  "summary": "Demonstrates in-context few-shot learning in large autoregressive language models.",
  "url": "https://arxiv.org/abs/2005.14165"
 },
 {
  "id": "rag",
  "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
  "authors": "Patrick Lewis et al.",
  "year": 2020,
  "category": "Artificial Intelligence",
  "venue": "NeurIPS",
  "summary": "Combines retrieval with generation to ground model outputs in external knowledge.",
  "url": "https://arxiv.org/abs/2005.11401"
 },
 {
  "id": "clip",
  "title": "Learning Transferable Visual Models From Natural Language Supervision",
  "authors": "Alec Radford et al.",
  "year": 2021,
  "category": "Artificial Intelligence",
  "venue": "ICML",
  "summary": "Learns joint image-text representations from natural language supervision, enabling zero-shot visual recognition.",
  "url": "https://arxiv.org/abs/2103.00020"
 },
 {
  "id": "ddpm",
  "title": "Denoising Diffusion Probabilistic Models",
  "authors": "Jonathan Ho, Ajay Jain and Pieter Abbeel",
  "year": 2020,
  "category": "Artificial Intelligence",
  "venue": "NeurIPS",
  "summary": "Establishes a diffusion-based generative modeling approach central to modern image generation.",
  "url": "https://arxiv.org/abs/2006.11239"
 },
 {
  "id": "latent-diffusion",
  "title": "High-Resolution Image Synthesis with Latent Diffusion Models",
  "authors": "Robin Rombach et al.",
  "year": 2022,
  "category": "Artificial Intelligence",
  "venue": "CVPR",
  "summary": "Moves diffusion into a compressed latent space for efficient high-resolution image synthesis.",
  "url": "https://arxiv.org/abs/2112.10752"
 },
 {
  "id": "whisper",
  "title": "Robust Speech Recognition via Large-Scale Weak Supervision",
  "authors": "Alec Radford et al.",
  "year": 2022,
  "category": "Artificial Intelligence",
  "venue": "arXiv",
  "summary": "Studies multilingual speech recognition trained on large-scale weakly supervised audio.",
  "url": "https://arxiv.org/abs/2212.04356"
 },
 {
  "id": "react",
  "title": "ReAct: Synergizing Reasoning and Acting in Language Models",
  "authors": "Shunyu Yao et al.",
  "year": 2022,
  "category": "Artificial Intelligence",
  "venue": "ICLR",
  "summary": "Interleaves reasoning traces and actions so language models can use tools and interact with environments.",
  "url": "https://arxiv.org/abs/2210.03629"
 },
 {
  "id": "instructgpt",
  "title": "Training Language Models to Follow Instructions with Human Feedback",
  "authors": "Long Ouyang et al.",
  "year": 2022,
  "category": "Artificial Intelligence",
  "venue": "NeurIPS",
  "summary": "Presents instruction tuning and reinforcement learning from human feedback for language-model alignment.",
  "url": "https://arxiv.org/abs/2203.02155"
 },
 {
  "id": "gpt4",
  "title": "GPT-4 Technical Report",
  "authors": "OpenAI",
  "year": 2023,
  "category": "Artificial Intelligence",
  "venue": "arXiv",
  "summary": "Reports capabilities and evaluation results for a large-scale multimodal language model.",
  "url": "https://arxiv.org/abs/2303.08774"
 },
 {
  "id": "llama",
  "title": "LLaMA: Open and Efficient Foundation Language Models",
  "authors": "Hugo Touvron et al.",
  "year": 2023,
  "category": "Artificial Intelligence",
  "venue": "arXiv",
  "summary": "Describes foundation language models and training choices that broadened open research access.",
  "url": "https://arxiv.org/abs/2302.13971"
 },
 {
  "id": "dpo",
  "title": "Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
  "authors": "Rafael Rafailov et al.",
  "year": 2023,
  "category": "Artificial Intelligence",
  "venue": "NeurIPS",
  "summary": "Introduces direct preference optimization as an alternative to a separate reward-model-and-RL pipeline.",
  "url": "https://arxiv.org/abs/2305.18290"
 },
 {
  "id": "mamba",
  "title": "Mamba: Linear-Time Sequence Modeling with Selective State Spaces",
  "authors": "Albert Gu and Tri Dao",
  "year": 2023,
  "category": "Artificial Intelligence",
  "venue": "COLM",
  "summary": "Introduces selective state-space modeling as an efficient approach to long-sequence modeling.",
  "url": "https://arxiv.org/abs/2312.00752"
 },
 {
  "id": "deepseek-r1",
  "title": "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
  "authors": "DeepSeek-AI",
  "year": 2025,
  "category": "Artificial Intelligence",
  "venue": "arXiv",
  "summary": "Explores reinforcement-learning approaches for eliciting reasoning behavior in large language models.",
  "url": "https://arxiv.org/abs/2501.12948"
 },
 {
  "id": "backprop",
  "title": "Learning representations by back-propagating errors",
  "authors": "David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams",
  "year": 1986,
  "category": "Machine Learning",
  "venue": "Nature",
  "summary": "Popularizes backpropagation as an effective method for training multilayer neural networks.",
  "url": "https://doi.org/10.1038/323533a0"
 },
 {
  "id": "lenet",
  "title": "Gradient-Based Learning Applied to Document Recognition",
  "authors": "Yann LeCun et al.",
  "year": 1998,
  "category": "Machine Learning",
  "venue": "Proceedings of the IEEE",
  "summary": "Presents convolutional neural networks for document recognition and an end-to-end learning system.",
  "url": "https://doi.org/10.1109/5.726791"
 },
 {
  "id": "svm",
  "title": "Support-Vector Networks",
  "authors": "Corinna Cortes and Vladimir Vapnik",
  "year": 1995,
  "category": "Machine Learning",
  "venue": "Machine Learning",
  "summary": "Introduces support-vector networks and margin-based classification with kernel methods.",
  "url": "https://doi.org/10.1007/BF00994018"
 },
 {
  "id": "random-forest",
  "title": "Random Forests",
  "authors": "Leo Breiman",
  "year": 2001,
  "category": "Machine Learning",
  "venue": "Machine Learning",
  "summary": "Introduces an ensemble of randomized decision trees for classification and regression.",
  "url": "https://doi.org/10.1023/A:1010933404324"
 },
 {
  "id": "word2vec",
  "title": "Efficient Estimation of Word Representations in Vector Space",
  "authors": "Tomas Mikolov et al.",
  "year": 2013,
  "category": "Machine Learning",
  "venue": "arXiv",
  "summary": "Introduces efficient neural methods for learning continuous vector representations of words.",
  "url": "https://arxiv.org/abs/1301.3781"
 },
 {
  "id": "dropout",
  "title": "Dropout: A Simple Way to Prevent Neural Networks from Overfitting",
  "authors": "Nitish Srivastava et al.",
  "year": 2014,
  "category": "Machine Learning",
  "venue": "JMLR",
  "summary": "Presents dropout regularization, reducing overfitting by randomly omitting units during training.",
  "url": "https://jmlr.org/papers/v15/srivastava14a.html"
 },
 {
  "id": "adam",
  "title": "Adam: A Method for Stochastic Optimization",
  "authors": "Diederik P. Kingma and Jimmy Ba",
  "year": 2014,
  "category": "Machine Learning",
  "venue": "ICLR",
  "summary": "Introduces an adaptive stochastic optimization algorithm widely used to train neural networks.",
  "url": "https://arxiv.org/abs/1412.6980"
 },
 {
  "id": "gan",
  "title": "Generative Adversarial Nets",
  "authors": "Ian Goodfellow et al.",
  "year": 2014,
  "category": "Machine Learning",
  "venue": "NeurIPS",
  "summary": "Introduces adversarial training between generator and discriminator networks for generative modeling.",
  "url": "https://arxiv.org/abs/1406.2661"
 },
 {
  "id": "vae",
  "title": "Auto-Encoding Variational Bayes",
  "authors": "Diederik P. Kingma and Max Welling",
  "year": 2014,
  "category": "Machine Learning",
  "venue": "ICLR",
  "summary": "Develops variational autoencoders, combining neural networks and variational inference for generative learning.",
  "url": "https://arxiv.org/abs/1312.6114"
 },
 {
  "id": "batchnorm",
  "title": "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift",
  "authors": "Sergey Ioffe and Christian Szegedy",
  "year": 2015,
  "category": "Machine Learning",
  "venue": "ICML",
  "summary": "Introduces batch normalization to stabilize and accelerate deep neural network training.",
  "url": "https://arxiv.org/abs/1502.03167"
 },
 {
  "id": "resnet",
  "title": "Deep Residual Learning for Image Recognition",
  "authors": "Kaiming He et al.",
  "year": 2015,
  "category": "Machine Learning",
  "venue": "CVPR",
  "summary": "Introduces residual connections that enable effective optimization of very deep neural networks.",
  "url": "https://arxiv.org/abs/1512.03385"
 },
 {
  "id": "dqn",
  "title": "Human-level Control Through Deep Reinforcement Learning",
  "authors": "Volodymyr Mnih et al.",
  "year": 2015,
  "category": "Machine Learning",
  "venue": "Nature",
  "summary": "Combines deep neural networks with Q-learning to learn control policies directly from pixels.",
  "url": "https://doi.org/10.1038/nature14236"
 },
 {
  "id": "xgboost",
  "title": "XGBoost: A Scalable Tree Boosting System",
  "authors": "Tianqi Chen and Carlos Guestrin",
  "year": 2016,
  "category": "Machine Learning",
  "venue": "KDD",
  "summary": "Describes a scalable, regularized gradient-boosted tree system for applied machine learning.",
  "url": "https://arxiv.org/abs/1603.02754"
 },
 {
  "id": "a3c",
  "title": "Asynchronous Methods for Deep Reinforcement Learning",
  "authors": "Volodymyr Mnih et al.",
  "year": 2016,
  "category": "Machine Learning",
  "venue": "ICML",
  "summary": "Introduces asynchronous actor-learner methods, including A3C, for efficient deep reinforcement learning.",
  "url": "https://arxiv.org/abs/1602.01783"
 },
 {
  "id": "gae",
  "title": "High-Dimensional Continuous Control Using Generalized Advantage Estimation",
  "authors": "John Schulman et al.",
  "year": 2016,
  "category": "Machine Learning",
  "venue": "ICLR",
  "summary": "Introduces generalized advantage estimation to balance bias and variance in policy-gradient methods.",
  "url": "https://arxiv.org/abs/1506.02438"
 },
 {
  "id": "ppo",
  "title": "Proximal Policy Optimization Algorithms",
  "authors": "John Schulman et al.",
  "year": 2017,
  "category": "Machine Learning",
  "venue": "arXiv",
  "summary": "Presents a practical policy-optimization algorithm using a clipped objective to constrain policy updates.",
  "url": "https://arxiv.org/abs/1707.06347"
 },
 {
  "id": "gcn",
  "title": "Semi-Supervised Classification with Graph Convolutional Networks",
  "authors": "Thomas N. Kipf and Max Welling",
  "year": 2017,
  "category": "Machine Learning",
  "venue": "ICLR",
  "summary": "Introduces graph convolutional networks for semi-supervised learning on graph-structured data.",
  "url": "https://arxiv.org/abs/1609.02907"
 },
 {
  "id": "vit",
  "title": "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale",
  "authors": "Alexey Dosovitskiy et al.",
  "year": 2021,
  "category": "Machine Learning",
  "venue": "ICLR",
  "summary": "Shows that pure Transformer architectures can classify images by treating patches as tokens.",
  "url": "https://arxiv.org/abs/2010.11929"
 },
 {
  "id": "chinchilla",
  "title": "Training Compute-Optimal Large Language Models",
  "authors": "Jordan Hoffmann et al.",
  "year": 2022,
  "category": "Machine Learning",
  "venue": "NeurIPS",
  "summary": "Studies compute-optimal scaling and the balance between model size and training tokens.",
  "url": "https://arxiv.org/abs/2203.15556"
 },
 {
  "id": "lora",
  "title": "LoRA: Low-Rank Adaptation of Large Language Models",
  "authors": "Edward J. Hu et al.",
  "year": 2021,
  "category": "Machine Learning",
  "venue": "ICLR",
  "summary": "Introduces parameter-efficient fine-tuning by learning low-rank updates while freezing pretrained weights.",
  "url": "https://arxiv.org/abs/2106.09685"
 },
 {
  "id": "deutsch",
  "title": "Quantum theory, the Church–Turing principle and the universal quantum computer",
  "authors": "David Deutsch",
  "year": 1985,
  "category": "Quantum Computing",
  "venue": "Proceedings of the Royal Society A",
  "summary": "Establishes a theoretical model of a universal quantum computer.",
  "url": "https://doi.org/10.1098/rspa.1985.0070"
 },
 {
  "id": "deutsch-jozsa",
  "title": "Rapid Solution of Problems by Quantum Computation",
  "authors": "David Deutsch and Richard Jozsa",
  "year": 1992,
  "category": "Quantum Computing",
  "venue": "Proceedings of the Royal Society A",
  "summary": "Presents an early quantum algorithm demonstrating query advantages over deterministic classical computation.",
  "url": "https://doi.org/10.1098/rspa.1992.0167"
 },
 {
  "id": "shor",
  "title": "Algorithms for quantum computation: discrete logarithms and factoring",
  "authors": "Peter W. Shor",
  "year": 1994,
  "category": "Quantum Computing",
  "venue": "FOCS",
  "summary": "Introduces polynomial-time quantum algorithms for integer factoring and discrete logarithms.",
  "url": "https://arxiv.org/abs/quant-ph/9508027"
 },
 {
  "id": "grover",
  "title": "A fast quantum mechanical algorithm for database search",
  "authors": "Lov K. Grover",
  "year": 1996,
  "category": "Quantum Computing",
  "venue": "STOC",
  "summary": "Introduces amplitude amplification for unstructured search, yielding a quadratic query speedup.",
  "url": "https://arxiv.org/abs/quant-ph/9605043"
 },
 {
  "id": "bernstein-vazirani",
  "title": "Quantum Complexity Theory",
  "authors": "Ethan Bernstein and Umesh Vazirani",
  "year": 1997,
  "category": "Quantum Computing",
  "venue": "SIAM Journal on Computing",
  "summary": "Develops foundational complexity-theoretic ideas for quantum computation.",
  "url": "https://doi.org/10.1137/S0097539796300921"
 },
 {
  "id": "hhl",
  "title": "Quantum algorithm for linear systems of equations",
  "authors": "Aram W. Harrow, Avinatan Hassidim and Seth Lloyd",
  "year": 2009,
  "category": "Quantum Computing",
  "venue": "Physical Review Letters",
  "summary": "Introduces a quantum algorithm for certain linear-system problems under specific input and output assumptions.",
  "url": "https://arxiv.org/abs/0811.3171"
 },
 {
  "id": "surface-code",
  "title": "Surface codes: Towards practical large-scale quantum computation",
  "authors": "Austin G. Fowler et al.",
  "year": 2012,
  "category": "Quantum Computing",
  "venue": "Physical Review A",
  "summary": "Reviews surface-code error correction and its potential role in fault-tolerant quantum computers.",
  "url": "https://arxiv.org/abs/1208.0928"
 },
 {
  "id": "vqe",
  "title": "A variational eigenvalue solver on a photonic quantum processor",
  "authors": "Alán Aspuru-Guzik et al.",
  "year": 2014,
  "category": "Quantum Computing",
  "venue": "Nature Communications",
  "summary": "Explores variational quantum eigensolver methods for estimating molecular ground-state energies.",
  "url": "https://arxiv.org/abs/1304.3061"
 },
 {
  "id": "qaoa",
  "title": "A Quantum Approximate Optimization Algorithm",
  "authors": "Edward Farhi, Jeffrey Goldstone and Sam Gutmann",
  "year": 2014,
  "category": "Quantum Computing",
  "venue": "arXiv",
  "summary": "Introduces QAOA, a hybrid quantum-classical approach to approximate combinatorial optimization.",
  "url": "https://arxiv.org/abs/1411.4028"
 },
 {
  "id": "qml-survey",
  "title": "Quantum machine learning",
  "authors": "Jacob Biamonte et al.",
  "year": 2017,
  "category": "Quantum Computing",
  "venue": "Nature",
  "summary": "Surveys the intersection of quantum information processing and machine learning.",
  "url": "https://arxiv.org/abs/1611.09347"
 },
 {
  "id": "nisq",
  "title": "Quantum Computing in the NISQ era and beyond",
  "authors": "John Preskill",
  "year": 2018,
  "category": "Quantum Computing",
  "venue": "Quantum",
  "summary": "Frames the noisy intermediate-scale quantum era and its opportunities and limitations.",
  "url": "https://arxiv.org/abs/1801.00862"
 },
 {
  "id": "variational-circuits",
  "title": "The theory of variational hybrid quantum-classical algorithms",
  "authors": "Marco Cerezo et al.",
  "year": 2021,
  "category": "Quantum Computing",
  "venue": "Nature Reviews Physics",
  "summary": "Reviews variational quantum algorithms and their theoretical properties and challenges.",
  "url": "https://arxiv.org/abs/2012.09265"
 },
 {
  "id": "quantum-supremacy",
  "title": "Quantum supremacy using a programmable superconducting processor",
  "authors": "Frank Arute et al.",
  "year": 2019,
  "category": "Quantum Computing",
  "venue": "Nature",
  "summary": "Reports a random-circuit sampling experiment on a programmable superconducting processor.",
  "url": "https://doi.org/10.1038/s41586-019-1666-5"
 },
 {
  "id": "qml-framework",
  "title": "Evaluating analytic gradients on quantum hardware",
  "authors": "Maria Schuld et al.",
  "year": 2019,
  "category": "Quantum Computing",
  "venue": "Physical Review A",
  "summary": "Develops parameter-shift rules for evaluating gradients of variational quantum circuits.",
  "url": "https://arxiv.org/abs/1811.11184"
 },
 {
  "id": "cuda-intro",
  "title": "Scalable Parallel Programming with CUDA",
  "authors": "John Nickolls, Ian Buck, Michael Garland and Kevin Skadron",
  "year": 2008,
  "category": "CUDA & GPU Computing",
  "venue": "ACM Queue",
  "summary": "Introduces CUDA as a general-purpose parallel programming model for NVIDIA GPUs.",
  "url": "https://doi.org/10.1145/1365490.1365500"
 },
 {
  "id": "gpu-computing",
  "title": "GPU Computing",
  "authors": "John D. Owens et al.",
  "year": 2008,
  "category": "CUDA & GPU Computing",
  "venue": "Proceedings of the IEEE",
  "summary": "Surveys general-purpose GPU computing, architecture, programming approaches and applications.",
  "url": "https://doi.org/10.1109/JPROC.2008.917757"
 },
 {
  "id": "alexnet-gpu",
  "title": "ImageNet Classification with Deep Convolutional Neural Networks",
  "authors": "Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton",
  "year": 2012,
  "category": "CUDA & GPU Computing",
  "venue": "NeurIPS",
  "summary": "A landmark demonstration of GPU-accelerated deep neural network training.",
  "url": "https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
 },
 {
  "id": "cudnn",
  "title": "cuDNN: Efficient Primitives for Deep Learning",
  "authors": "Sharan Chetlur et al.",
  "year": 2014,
  "category": "CUDA & GPU Computing",
  "venue": "arXiv",
  "summary": "Describes GPU-optimized primitives for deep neural network operations.",
  "url": "https://arxiv.org/abs/1410.0759"
 },
 {
  "id": "horovod",
  "title": "Horovod: fast and easy distributed deep learning in TensorFlow",
  "authors": "Alex Sergeev and Mike Del Balso",
  "year": 2018,
  "category": "CUDA & GPU Computing",
  "venue": "arXiv",
  "summary": "Presents a distributed training framework using ring-allreduce to scale deep learning across GPUs and nodes.",
  "url": "https://arxiv.org/abs/1802.05799"
 },
 {
  "id": "gpipe",
  "title": "GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism",
  "authors": "Yanping Huang et al.",
  "year": 2019,
  "category": "CUDA & GPU Computing",
  "venue": "NeurIPS",
  "summary": "Introduces pipeline parallelism to train neural networks that exceed one accelerator’s memory capacity.",
  "url": "https://arxiv.org/abs/1811.06965"
 },
 {
  "id": "megatron",
  "title": "Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism",
  "authors": "Mohammad Shoeybi et al.",
  "year": 2019,
  "category": "CUDA & GPU Computing",
  "venue": "arXiv",
  "summary": "Explains model-parallel techniques for training large Transformer language models across GPU clusters.",
  "url": "https://arxiv.org/abs/1909.08053"
 },
 {
  "id": "zero",
  "title": "ZeRO: Memory Optimizations Toward Training Trillion Parameter Models",
  "authors": "Samyam Rajbhandari et al.",
  "year": 2020,
  "category": "CUDA & GPU Computing",
  "venue": "SC",
  "summary": "Presents memory-partitioning techniques for efficient large-scale distributed model training.",
  "url": "https://arxiv.org/abs/1910.02054"
 },
 {
  "id": "flashattention",
  "title": "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
  "authors": "Tri Dao et al.",
  "year": 2022,
  "category": "CUDA & GPU Computing",
  "venue": "NeurIPS",
  "summary": "Redesigns attention around the GPU memory hierarchy to reduce data movement while computing exact attention.",
  "url": "https://arxiv.org/abs/2205.14135"
 },
 {
  "id": "flashattention2",
  "title": "FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning",
  "authors": "Tri Dao",
  "year": 2023,
  "category": "CUDA & GPU Computing",
  "venue": "arXiv",
  "summary": "Improves attention-kernel parallelism and work partitioning for higher GPU utilization.",
  "url": "https://arxiv.org/abs/2307.08691"
 },
 {
  "id": "pagedattention",
  "title": "Efficient Memory Management for Large Language Model Serving with PagedAttention",
  "authors": "Woosuk Kwon et al.",
  "year": 2023,
  "category": "CUDA & GPU Computing",
  "venue": "SOSP",
  "summary": "Introduces PagedAttention and vLLM for efficient KV-cache memory management during LLM serving.",
  "url": "https://arxiv.org/abs/2309.06180"
 },
 {
  "id": "flashattention3",
  "title": "FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision",
  "authors": "Jay Shah et al.",
  "year": 2024,
  "category": "CUDA & GPU Computing",
  "venue": "arXiv",
  "summary": "Explores asynchronous execution and low-precision techniques for attention on modern NVIDIA Hopper GPUs.",
  "url": "https://arxiv.org/abs/2407.08608"
 },
 {
  "id": "cutlass",
  "title": "CUTLASS: Fast Linear Algebra in CUDA C++",
  "authors": "NVIDIA CUTLASS contributors",
  "year": 2024,
  "category": "CUDA & GPU Computing",
  "venue": "NVIDIA open-source project",
  "summary": "A practical library and collection of abstractions for high-performance matrix multiplication and GPU kernels.",
  "url": "https://github.com/NVIDIA/cutlass"
 },
 {
  "id": "triton",
  "title": "Triton: an intermediate language and compiler for tiled neural network computations",
  "authors": "Philippe Tillet, H. T. Kung and David Cox",
  "year": 2019,
  "category": "CUDA & GPU Computing",
  "venue": "MAPL",
  "summary": "Presents a compiler and programming model for writing efficient tiled GPU kernels.",
  "url": "https://github.com/triton-lang/triton"
 }
];
function Papers(){
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('All papers');
 const categories=['All papers',...Array.from(new Set(researchPapers.map(p=>p.category)))];
 const filtered=researchPapers.filter(p=>(category==='All papers'||p.category===category)&&(p.title+' '+p.authors+' '+p.summary+' '+p.category+' '+p.venue).toLowerCase().includes(query.toLowerCase().trim())).sort((a,b)=>b.year-a.year);
 return <main className="page container papers-page">
  <PageIntro eyebrow="THE RESEARCH ARCHIVE" title={<>Ideas that<br/><span className="gradient-text">move technology forward.</span></>} desc="Explore foundational and influential research across artificial intelligence, machine learning, quantum computing, and CUDA-accelerated GPU computing. Read original papers, understand the ideas, and follow the links to the source."/>
  <section className="papers-intro-strip"><div><span>CURATED READING</span><b>{researchPapers.length} PAPERS</b></div><div><span>RESEARCH AREAS</span><b>{categories.length-1} DOMAINS</b></div><div><span>READ THE SOURCE</span><b>ORIGINAL PUBLICATIONS</b></div></section>
  <section className="papers-parchment-showcase" aria-label="Animated parchment paper preview">
   <div className="papers-parchment-copy"><Eyebrow>THE PAPER EXPERIENCE</Eyebrow><h2>Research, written<br/><span className="gradient-text">on a living page.</span></h2><p>A warm, tactile reading surface inspired by aged archival paper — with natural grain, soft stains and weathered edges.</p><span className="papers-parchment-caption">PROCEDURAL PAPER TEXTURE / CSS + SVG GRAIN</span></div>
   <div className="papers-parchment-stage"><div className="papers-parchment-sheet"><span className="papers-parchment-roll papers-parchment-roll-top" aria-hidden="true"></span><span className="papers-parchment-roll papers-parchment-roll-bottom" aria-hidden="true"></span><div className="papers-parchment-content"><div className="papers-parchment-kicker">NURA RESEARCH ARCHIVE <span>№ 001</span></div><div className="papers-parchment-rule"></div><div className="papers-parchment-title">The Decree<br/><em>of Discovery</em></div><p>Ideas become systems when curiosity meets careful experimentation.</p><div className="papers-parchment-signature">FIELD NOTES · ENGINEERING &amp; IDEAS</div></div></div></div>
  </section>
  <div className="papers-toolbar">
   <label className="papers-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search papers, authors or topics..." aria-label="Search research papers"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label>
   <select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter papers by research area">{categories.map(c=><option key={c}>{c}</option>)}</select>
  </div>
  <div className="papers-results-line"><span>{filtered.length} PAPERS / {category==='All papers'?'ALL RESEARCH AREAS':category.toUpperCase()}</span><span>NEWEST FIRST</span></div>
  {filtered.length>0?<div className="papers-grid">{filtered.map((paper,index)=><article className="paper-card" key={paper.id}>
   <div className="paper-card-top"><span>{paper.category}</span><span>{String(paper.year)}</span></div>
   <div className="paper-card-index">RESEARCH / {String(index+1).padStart(2,'0')}</div>
   <h2>{paper.title}</h2><p className="paper-authors">{paper.authors}</p><p className="paper-summary">{paper.summary}</p>
   <div className="paper-card-bottom"><span>{paper.venue}</span><a href={paper.url} target="_blank" rel="noreferrer">Read paper <ArrowUpRight size={15}/></a></div>
  </article>)}</div>:<div className="empty-state">No papers match your search. Try another keyword or research area.</div>}
  <section className="papers-reading-note"><Eyebrow>READ WITH INTENT</Eyebrow><h2>Don't just collect papers.<br/><span className="gradient-text">Understand the ideas.</span></h2><p>For each paper, identify the problem, the core contribution, the evidence behind the results, and the limitations. Then connect the idea to something you can build.</p></section>
 </main>
}



function SystemDesignSimulator(){
 const [traffic,setTraffic]=useState(1200);
 const [cacheHit,setCacheHit]=useState(75);
 const [appServers,setAppServers]=useState(3);
 const [databaseCapacity,setDatabaseCapacity]=useState(700);
 const [playing,setPlaying]=useState(true);
 const appCapacity=appServers*700;
 const cacheCapacity=4000;
 const missRate=1-cacheHit/100;
 const appUtil=traffic/appCapacity;
 const cacheUtil=traffic/cacheCapacity;
 const databaseLoad=traffic*missRate;
 const databaseUtil=databaseLoad/databaseCapacity;
 const served=Math.min(traffic,appCapacity,cacheCapacity,missRate>0?databaseCapacity/missRate:traffic);
 const dropped=Math.max(0,traffic-served);
 const pct=(n:number)=>Math.max(0,Math.min(100,n*100));
 const status=(n:number)=>n>=1?'OVER CAPACITY':n>=.8?'HIGH LOAD':'HEALTHY';
 const statusClass=(n:number)=>n>=1?'overload':n>=.8?'warning':'healthy';
 const fmt=(n:number)=>Math.round(n).toLocaleString('en-US');
 const flowRate=fmt(served);
 return <section className="system-design-lab" aria-labelledby="system-design-lab-title">
  <div className="sd-lab-heading"><div><Eyebrow>INTERACTIVE ARCHITECTURE BLUEPRINT</Eyebrow><h2 id="system-design-lab-title">System design, <span className="gradient-text">in motion.</span></h2><p>Adjust live traffic, cache efficiency and infrastructure capacity. Watch requests move through a scalable web architecture and see where bottlenecks form.</p></div><button className="sd-play-toggle" onClick={()=>setPlaying(v=>!v)} aria-pressed={playing}><span className={playing?'sd-live-dot':'sd-paused-dot'}/>{playing?'PAUSE ANIMATION':'PLAY ANIMATION'}</button></div>
  <div className="sd-architecture-scroll">
   <div className={'sd-architecture '+(playing?'is-playing':'is-paused')} style={{'--sd-load':Math.max(.08,traffic/5000)} as React.CSSProperties}>
    <div className="sd-node"><span className="sd-node-icon">01</span><small>ENTRY POINT</small><b>Clients</b><strong>{fmt(traffic)} <i>req/s</i></strong><em>Web · Mobile · API</em><div className="sd-client-visual">{Array.from({length:24},(_,i)=><i key={i} className={i<Math.ceil(traffic/5000*24)?'is-lit':''}/>)}</div><small className="sd-visual-caption">LIVE REQUEST VOLUME</small></div>
    <div className="sd-connector"><span className="sd-line"/>{Array.from({length:Math.max(2,Math.ceil(traffic/5000*12))},(_,i)=><span key={i} className={'sd-packet packet-one packet-index-'+(i%4)}/> )}<span className="sd-arrow">›</span></div>
    <div className="sd-node"><span className="sd-node-icon">02</span><small>EDGE LAYER</small><b>CDN</b><strong>Global <i>edge</i></strong><em>Static assets · TLS</em></div>
    <div className="sd-connector"><span className="sd-line"/>{Array.from({length:Math.max(2,Math.ceil(traffic/5000*12))},(_,i)=><span key={i} className={'sd-packet packet-two packet-index-'+(i%4)}/> )}<span className="sd-arrow">›</span></div>
    <div className="sd-node"><span className="sd-node-icon">03</span><small>TRAFFIC ROUTING</small><b>Load balancer</b><strong>{fmt(served)} <i>req/s</i></strong><em>Health checks · Routing</em></div>
    <div className="sd-connector"><span className="sd-line"/>{Array.from({length:Math.max(2,Math.ceil(served/5000*12))},(_,i)=><span key={i} className={'sd-packet packet-three packet-index-'+(i%4)}/> )}<span className="sd-arrow">›</span></div>
    <div className={'sd-node '+statusClass(appUtil)}><span className="sd-node-icon">04</span><small>COMPUTE TIER</small><b>App servers</b><strong>{appServers} <i>instances</i></strong><em>{Math.round(pct(appUtil))}% capacity used</em><div className="sd-server-rack">{Array.from({length:8},(_,i)=><i key={i} className={i<appServers?'server-on':''}><b/></i>)}</div><div className="sd-mini-bar"><span style={{width:pct(appUtil)+'%'}}/></div></div>
    <div className="sd-connector"><span className="sd-line"/>{Array.from({length:Math.max(2,Math.ceil(served/5000*12))},(_,i)=><span key={i} className={'sd-packet packet-four packet-index-'+(i%4)}/> )}<span className="sd-arrow">›</span></div>
    <div className="sd-node"><span className="sd-node-icon">05</span><small>CACHE LAYER</small><b>Redis cache</b><strong>{cacheHit}% <i>hit rate</i></strong><em>{fmt(databaseLoad)} cache misses/s</em><div className="sd-cache-grid">{Array.from({length:20},(_,i)=><i key={i} className={i<Math.round(cacheHit/5)?'cache-hit':''}/>)}</div><small className="sd-visual-caption">{cacheHit}% HIT · {100-cacheHit}% MISS</small><div className="sd-mini-bar"><span style={{width:pct(cacheUtil)+'%'}}/></div></div>
    <div className="sd-connector"><span className="sd-line"/>{Array.from({length:Math.max(2,Math.ceil(databaseLoad/5000*12))},(_,i)=><span key={i} className={'sd-packet packet-five packet-index-'+(i%4)}/> )}<span className="sd-arrow">›</span></div>
    <div className={'sd-node '+statusClass(databaseUtil)}><span className="sd-node-icon">06</span><small>PERSISTENCE</small><b>Database</b><strong>{fmt(databaseLoad)} <i>reads/s</i></strong><em>{Math.round(pct(databaseUtil))}% capacity used</em><div className="sd-db-capacity">{Array.from({length:10},(_,i)=><i key={i} className={i<Math.ceil(databaseCapacity/2500*10)?'db-capacity-on':''}/>)}</div><div className="sd-mini-bar"><span style={{width:pct(databaseUtil)+'%'}}/></div></div>
   </div>
  </div>
  <div className="sd-legend"><span><i className="sd-legend-dot healthy-dot"/>Healthy</span><span><i className="sd-legend-dot warning-dot"/>High load</span><span><i className="sd-legend-dot overload-dot"/>Over capacity</span><span className="sd-legend-note">Illustrative request-flow model · not a production benchmark</span></div>
  <div className="sd-controls">
   <div className="sd-controls-title"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Shape the workload</h3></div><button onClick={()=>{setTraffic(1200);setCacheHit(75);setAppServers(3);setDatabaseCapacity(700)}}>RESET PARAMETERS ↺</button></div>
   <div className="sd-control-grid">
    <label className="sd-control"><span>Incoming traffic <b>{fmt(traffic)} req/s</b></span><input type="range" min="100" max="5000" step="100" value={traffic} onChange={e=>setTraffic(Number(e.target.value))}/><small>100 <i>Requests per second</i> 5,000</small></label>
    <label className="sd-control"><span>Cache hit rate <b>{cacheHit}%</b></span><input type="range" min="0" max="95" step="1" value={cacheHit} onChange={e=>setCacheHit(Number(e.target.value))}/><small>0% <i>Cached responses</i> 95%</small></label>
    <label className="sd-control"><span>Application servers <b>{appServers} instances</b></span><input type="range" min="1" max="8" step="1" value={appServers} onChange={e=>setAppServers(Number(e.target.value))}/><small>1 <i>700 req/s each</i> 8</small></label>
    <label className="sd-control"><span>Database capacity <b>{fmt(databaseCapacity)} reads/s</b></span><input type="range" min="200" max="2500" step="50" value={databaseCapacity} onChange={e=>setDatabaseCapacity(Number(e.target.value))}/><small>200 <i>Read capacity</i> 2,500</small></label>
   </div>
  </div>
  <div className="sd-outcomes">
   <div><small>ESTIMATED THROUGHPUT</small><b>{flowRate} <i>req/s</i></b><span>Requests served by the model</span></div>
   <div className={statusClass(appUtil)}><small>APP TIER UTILISATION</small><b>{Math.round(pct(appUtil))}%</b><span>{status(appUtil)} · {fmt(appCapacity)} req/s capacity</span></div>
   <div className={statusClass(databaseUtil)}><small>DATABASE UTILISATION</small><b>{Math.round(pct(databaseUtil))}%</b><span>{status(databaseUtil)} · {fmt(databaseCapacity)} reads/s capacity</span></div>
   <div className={dropped>0?'overload':''}><small>UNSERVED REQUESTS</small><b>{fmt(dropped)} <i>req/s</i></b><span>{dropped>0?'Scale the bottleneck tier':'All incoming requests served'}</span></div>
  </div>
  <div className="sd-insight"><span>DESIGN INSIGHT</span><p>{appUtil>=1?'The application tier is the bottleneck. Add app instances or optimise request handling.':databaseUtil>=1?'The database is the bottleneck. Improve cache hit rate, add read replicas, or optimise queries.':databaseUtil>=.8?'Database load is approaching capacity. Raise cache efficiency or expand database read capacity before traffic grows.':appUtil>=.8?'Application capacity is approaching its limit. Add instances or reduce work per request.':'The current configuration has headroom. Continue increasing traffic to explore where the next bottleneck appears.'}</p></div>
  <p className="sd-model-note">Model assumptions: each application instance handles up to 700 requests/s; the cache layer handles up to 4,000 requests/s; cache misses become database reads; the database capacity is adjustable. The model estimates steady-state throughput and does not simulate latency, write traffic, retries, network limits or autoscaling.</p>
 </section>;
}



function DistributedSystemsSimulator(){
 const [n,setN]=useState(5),[w,setW]=useState(3),[r,setR]=useState(3),[failed,setFailed]=useState(0),[partition,setPartition]=useState(false),[playing,setPlaying]=useState(true);
 const active=n-failed,majority=Math.floor(n/2)+1,writeOK=w<=active,readOK=r<=active,overlap=r+w>n,consensusOK=active>=majority&&!partition,consistent=writeOK&&readOK&&overlap&&!partition;
 const reset=()=>{setN(5);setW(3);setR(3);setFailed(0);setPartition(false);setPlaying(true)};
 const state=(i:number):'failed'|'isolated'|'leader'|'replica'=>i>=active?'failed':partition&&i>=Math.ceil(n/2)?'isolated':i===0?'leader':'replica';
 const insight=!writeOK||!readOK?'The active replica count is below a quorum requirement. Restore a node or reduce the quorum size.':partition?'A network partition prevents communication between groups. Strong consistency cannot be guaranteed across isolated groups.':!overlap?'Read and write quorums may not intersect. Increase R or W until R + W > N.':!consensusOK?'The cluster cannot reach a majority, so leader-based consensus cannot safely make progress.':'The read and write quorums intersect and a majority is reachable. A committed write can be observed by a later quorum read in this simplified model.';
 return <section className="distributed-sim"><div className="ds-heading"><div><Eyebrow>INTERACTIVE DISTRIBUTED SYSTEMS BLUEPRINT</Eyebrow><h2>Consistency is a <span>quorum decision.</span></h2><p>Change replica count, quorum sizes and network failures. Explore how replication and consensus affect availability and consistency.</p></div><button className="ds-play" onClick={()=>setPlaying(v=>!v)}><i className={playing?'active':''}/>{playing?'PAUSE FLOW':'PLAY FLOW'}</button></div>
 <div className="ds-cluster-wrap"><div className={'ds-cluster '+(playing?'flow-on':'flow-off')}><div className="ds-client"><small>CLIENT</small><b>Write request</b><span>PUT /record</span><em>1 operation</em></div><div className="ds-link"><i className="ds-packet"/></div><div className="ds-replica-group"><div className="ds-group-title"><span>REPLICATION CLUSTER</span><b>{active}/{n} NODES ACTIVE</b></div><div className="ds-nodes">{Array.from({length:n},(_,i)=><div className={'ds-node '+state(i)} key={i}><span>{state(i)==='leader'?'LEADER':state(i)==='failed'?'OFFLINE':state(i)==='isolated'?'ISOLATED':'FOLLOWER'}</span><b>R{i+1}</b><i>{state(i)==='failed'?'×':state(i)==='isolated'?'!':i===0?'L':'✓'}</i></div>)}</div><div className="ds-replica-foot"><span>Replication factor N = {n}</span><span>Majority = {majority}</span></div></div><div className="ds-link"><i className="ds-packet second"/></div><div className="ds-result"><small>QUORUM RESULT</small><b className={consistent?'healthy':writeOK&&readOK?'warning':'overload'}>{consistent?'COMMIT OK':writeOK&&readOK?'CHECK OVERLAP':'BLOCKED'}</b><span>{writeOK?'Write quorum reachable':'Write quorum unavailable'}</span></div></div></div>
 <div className="ds-legend"><span><i/>Leader</span><span><i className="replica-key"/>Follower</span><span><i className="isolated-key"/>Isolated</span><span><i className="failed-key"/>Failed</span><small>Conceptual leader/follower replication model</small></div>
 <div className="ds-controls"><div className="ds-control-head"><div><Eyebrow>ADJUST THE CLUSTER</Eyebrow><h3>Test the failure modes</h3></div><button onClick={reset}>RESET ↺</button></div><div className="ds-control-grid">
 <label><span>Replication factor <b>{n} nodes</b></span><input type="range" min="3" max="7" step="2" value={n} onChange={e=>{const v=Number(e.target.value);setN(v);setW(Math.floor(v/2)+1);setR(Math.floor(v/2)+1);setFailed(x=>Math.min(x,v-1))}}/><small>3 <i>Number of replicas</i> 7</small></label>
 <label><span>Write quorum (W) <b>{w} acknowledgements</b></span><input type="range" min="1" max={n} value={w} onChange={e=>setW(Number(e.target.value))}/><small>1 <i>Required write acknowledgements</i> {n}</small></label>
 <label><span>Read quorum (R) <b>{r} responses</b></span><input type="range" min="1" max={n} value={r} onChange={e=>setR(Number(e.target.value))}/><small>1 <i>Required read responses</i> {n}</small></label>
 <label><span>Failed replicas <b>{failed} nodes</b></span><input type="range" min="0" max={n-1} value={failed} onChange={e=>setFailed(Number(e.target.value))}/><small>0 <i>Simulated node failures</i> {n-1}</small></label></div>
 <label className="ds-partition-toggle"><input type="checkbox" checked={partition} onChange={e=>setPartition(e.target.checked)}/><span><b>Simulate a network partition</b><small>Split the cluster into groups that cannot communicate.</small></span><strong>{partition?'PARTITION ON':'PARTITION OFF'}</strong></label></div>
 <div className="ds-metrics"><div><small>READ + WRITE OVERLAP</small><b className={overlap?'healthy':'warning'}>{r+w} {overlap?'>':'≤'} {n}</b><span>{overlap?'Intersecting quorums':'No guaranteed intersection'}</span></div><div><small>WRITE QUORUM</small><b className={writeOK?'healthy':'overload'}>{writeOK?'AVAILABLE':'UNAVAILABLE'}</b><span>{active} active / {w} required</span></div><div><small>CONSENSUS MAJORITY</small><b className={consensusOK?'healthy':'overload'}>{consensusOK?'REACHABLE':'UNREACHABLE'}</b><span>{active} active / {majority} required</span></div><div><small>CLUSTER STATE</small><b className={consistent?'healthy':partition?'warning':'overload'}>{consistent?'CONSISTENT':partition?'PARTITIONED':'DEGRADED'}</b><span>{consistent?'Quorums intersect':overlap?'Availability constrained':'Quorum overlap missing'}</span></div></div>
 <div className="ds-insight"><span>WHAT THIS MEANS</span><p>{insight}</p></div><div className="ds-equation"><b>Quorum intersection</b><code>R + W &gt; N</code><span>R = read quorum · W = write quorum · N = total replicas</span></div><p className="ds-note">Educational model, not a full consensus protocol simulator. It assumes equal replica voting weight and a simple majority for leader consensus. Real systems also depend on leader election, message delays, stale reads, durability, failure detection and protocol-specific rules. CAP trade-offs depend on which side of a partition can form a quorum.</p></section>;
}


function MicroservicesSimulator(){
 const [traffic,setTraffic]=useState(1800),[instances,setInstances]=useState(3),[retry,setRetry]=useState(20),[failed,setFailed]=useState(false),[breaker,setBreaker]=useState(true),[playing,setPlaying]=useState(true);
 const capacity=instances*700*(failed?2:3),load=traffic*(1+retry/100),served=Math.min(load,capacity),dropped=Math.max(0,load-served),util=capacity?load/capacity:1;
 const fmt=(v:number)=>Math.round(v).toLocaleString('en-US'),status=util>=1?'overload':util>=.8?'warning':'healthy';
 const reset=()=>{setTraffic(1800);setInstances(3);setRetry(20);setFailed(false);setBreaker(true);setPlaying(true)};
 return <section className="microservices-sim">
  <div className="ms-heading"><div><Eyebrow>INTERACTIVE MICROSERVICES BLUEPRINT</Eyebrow><h2>Independent services. <span>Connected systems.</span></h2><p>Trace requests through an API gateway, service mesh and event broker. Change capacity and failures to explore resilience patterns.</p></div><button className="ms-play" onClick={()=>setPlaying(v=>!v)}><i className={playing?'active':''}/>{playing?'PAUSE FLOW':'PLAY FLOW'}</button></div>
  <div className={'ms-flow '+(playing?'flow-on':'flow-off')}>
   <div className="ms-node"><small>CLIENT</small><b>Web / Mobile</b><strong>{fmt(traffic)} req/s</strong></div><i className="ms-link"><span/></i>
   <div className="ms-node"><small>EDGE</small><b>API Gateway</b><strong>Auth · Routing</strong></div><i className="ms-link"><span/></i>
   <div className="ms-service-stack"><div className="ms-stack-title">SERVICE MESH <span>mTLS · retries · telemetry</span></div><div className="ms-services"><div className="ms-service"><small>CATALOG</small><b>Product API</b><i className={failed?'failed':''}>{failed?'DEGRADED':'HEALTHY'}</i></div><div className="ms-service"><small>ORDERS</small><b>Order API</b><i>HEALTHY</i></div><div className="ms-service"><small>PAYMENTS</small><b>Payment API</b><i>HEALTHY</i></div></div><div className="ms-instance-count">{instances} instances per service</div></div><i className="ms-link"><span/></i>
   <div className="ms-node ms-event-node"><small>ASYNC EVENTS</small><b>Event Broker</b><strong>Publish / Subscribe</strong></div>
  </div>
  <div className="ms-legend"><span><i/>Healthy</span><span><i className="warning-key"/>Degraded</span><span><i className="event-key"/>Event stream</span><small>Illustrative service topology</small></div>
  <div className="ms-controls"><div className="ms-controls-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Change the workload</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="ms-control-grid">
    <label><span>Incoming traffic <b>{fmt(traffic)} req/s</b></span><input type="range" min="200" max="6000" step="100" value={traffic} onChange={e=>setTraffic(Number(e.target.value))}/><small>200 <i>Requests per second</i> 6,000</small></label>
    <label><span>Instances per service <b>{instances}</b></span><input type="range" min="1" max="8" value={instances} onChange={e=>setInstances(Number(e.target.value))}/><small>1 <i>Replicas per service</i> 8</small></label>
    <label><span>Retry rate <b>{retry}%</b></span><input type="range" min="0" max="100" step="5" value={retry} onChange={e=>setRetry(Number(e.target.value))}/><small>0 <i>Retry overhead</i> 100</small></label>
   </div>
   <label className="ms-toggle"><input type="checkbox" checked={failed} onChange={e=>setFailed(e.target.checked)}/><span><b>Simulate Catalog service failure</b><small>Remove one service group from available capacity.</small></span><strong>{failed?'FAILURE ON':'FAILURE OFF'}</strong></label>
   <label className="ms-toggle"><input type="checkbox" checked={breaker} onChange={e=>setBreaker(e.target.checked)}/><span><b>Circuit breaker enabled</b><small>Fail fast instead of repeatedly waiting on an unhealthy dependency.</small></span><strong>{breaker?'ENABLED':'DISABLED'}</strong></label>
  </div>
  <div className="ms-metrics"><div><small>MODELLED REQUEST LOAD</small><b>{fmt(load)} <i>req/s</i></b><span>Includes retry overhead</span></div><div><small>AVAILABLE CAPACITY</small><b>{fmt(capacity)} <i>req/s</i></b><span>Active service capacity</span></div><div><small>CAPACITY UTILISATION</small><b className={status}>{Math.round(util*100)}%</b><span>{status==='healthy'?'Headroom available':status==='warning'?'Approaching saturation':'Demand exceeds capacity'}</span></div><div><small>UNSERVED LOAD</small><b className={dropped?'overload':'healthy'}>{fmt(dropped)} <i>req/s</i></b><span>{dropped?'Capacity limit exceeded':'No modelled overload'}</span></div></div>
  <div className="ms-insight"><b>{failed?(breaker?'FAULT ISOLATION':'CASCADE RISK'):'SERVICE COMMUNICATION'}</b><p>{failed?(breaker?'The circuit breaker is enabled, so calls to the failed dependency can fail fast and limit repeated waits.':'With the circuit breaker disabled, retries can amplify load on an unhealthy dependency and contribute to cascading failure.'):'The gateway handles incoming traffic, the service mesh manages service-to-service communication, and the event broker decouples asynchronous consumers from producers.'}</p></div>
  <div className="ms-equation"><b>CAPACITY MODEL</b><code>Load = Traffic × (1 + Retry rate)</code><span>Each instance is assumed to handle 700 req/s. Educational model, not a benchmark.</span></div>
 </section>;
}


function AIApplicationArchitectureSimulator(){
 const [requests,setRequests]=useState(1200),[model,setModel]=useState('balanced'),[cache,setCache]=useState(35),[retrieval,setRetrieval]=useState(true),[streaming,setStreaming]=useState(true);
 const modelCapacity=model==='fast'?1800:model==='balanced'?1000:450;
 const cacheHits=requests*cache/100,modelRequests=retrieval?requests-cacheHits:requests-cacheHits;
 const served=Math.min(modelRequests,modelCapacity),queued=Math.max(0,modelRequests-modelCapacity);
 const utilisation=modelRequests/modelCapacity,status=utilisation>=1?'overload':utilisation>=.8?'warning':'healthy';
 const reset=()=>{setRequests(1200);setModel('balanced');setCache(35);setRetrieval(true);setStreaming(true)};
 return <section className="aiapp-sim">
  <div className="aiapp-head"><div><Eyebrow>INTERACTIVE AI APPLICATION BLUEPRINT</Eyebrow><h2>From prompt to <span>production inference.</span></h2><p>Explore how a production AI application routes requests through orchestration, retrieval, model serving and observability. Tune the workload and model profile to see capacity trade-offs.</p></div></div>
  <div className="aiapp-flow">
   <div className="aiapp-node"><small>01 / INPUT</small><b>Client App</b><span>Prompt + context</span></div><i className="aiapp-arrow">→</i>
   <div className="aiapp-node"><small>02 / CONTROL</small><b>API Gateway</b><span>Auth · rate limits</span></div><i className="aiapp-arrow">→</i>
   <div className="aiapp-node"><small>03 / ORCHESTRATION</small><b>AI Orchestrator</b><span>Prompt · tools · policy</span></div><i className="aiapp-arrow">→</i>
   <div className="aiapp-node aiapp-model"><small>04 / INFERENCE</small><b>Model Server</b><span>{model.toUpperCase()} profile</span></div>
   <div className="aiapp-sidepath"><span>OPTIONAL CONTEXT PATH</span><div className="aiapp-node"><small>RETRIEVAL</small><b>Vector Search</b><span>Embeddings · top-k</span></div></div>
   <div className="aiapp-return">↓ response · tokens · traces ↓</div>
  </div>
  <div className="aiapp-controls"><div className="aiapp-control-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Configure inference workload</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="aiapp-control-grid">
    <label><span>Incoming requests <b>{requests.toLocaleString()} req/min</b></span><input type="range" min="100" max="5000" step="100" value={requests} onChange={e=>setRequests(Number(e.target.value))}/><small>100 <i>Requests per minute</i> 5,000</small></label>
    <label><span>Prompt / response cache hit rate <b>{cache}%</b></span><input type="range" min="0" max="90" step="5" value={cache} onChange={e=>setCache(Number(e.target.value))}/><small>0 <i>Cache hit ratio</i> 90</small></label>
    <label><span>Model serving profile <b>{model.toUpperCase()}</b></span><select value={model} onChange={e=>setModel(e.target.value)}><option value="fast">Fast / smaller model</option><option value="balanced">Balanced model</option><option value="quality">Quality / larger model</option></select><small>Higher quality generally trades throughput for latency and cost.</small></label>
   </div>
   <label className="aiapp-toggle"><input type="checkbox" checked={retrieval} onChange={e=>setRetrieval(e.target.checked)}/><span><b>Enable retrieval-augmented context</b><small>Include a vector search stage before inference.</small></span></label>
   <label className="aiapp-toggle"><input type="checkbox" checked={streaming} onChange={e=>setStreaming(e.target.checked)}/><span><b>Stream generated tokens</b><small>{streaming?'Return partial output as tokens are generated.':'Return the response after generation completes.'}</small></span></label>
  </div>
  <div className="aiapp-metrics"><div><small>CACHE-SERVED REQUESTS</small><b>{Math.round(cacheHits).toLocaleString()}</b><span>Requests/min estimated</span></div><div><small>MODEL REQUESTS</small><b>{Math.round(modelRequests).toLocaleString()}</b><span>After cache hits</span></div><div><small>MODEL CAPACITY</small><b>{modelCapacity.toLocaleString()}</b><span>Requests/min assumed</span></div><div><small>UTILISATION</small><b className={status}>{Math.round(utilisation*100)}%</b><span>{queued?Math.round(queued)+' req/min queued':'Capacity available'}</span></div></div>
  <div className="aiapp-insight"><b>{queued?'INFERENCE BOTTLENECK':cache>=60?'CACHE EFFICIENCY':'ARCHITECTURE INSIGHT'}</b><p>{queued?'The selected model profile cannot serve the current uncached request rate. Scale model replicas, batch requests, use a smaller model, or improve caching.':retrieval?'The orchestrator can retrieve relevant context before inference. Monitor retrieval quality and latency separately from model-serving throughput.':'Without retrieval, the model responds from its provided prompt and learned parameters; connect a retrieval layer when answers need current or private knowledge.'} {streaming?'Streaming improves perceived time-to-first-token, but does not increase the model’s raw generation capacity.':'Non-streaming waits for the complete response before returning it.'}</p></div>
  <div className="aiapp-foot"><b>SIMPLIFIED CAPACITY MODEL</b><code>Model load = Requests × (1 − Cache hit rate)</code><span>Illustrative request-rate model. Real inference capacity depends on tokens, context length, hardware, batching and concurrency.</span></div>
 </section>;
}


function RAGArchitectureSimulator(){
 const [documents,setDocuments]=useState(12000),[chunkSize,setChunkSize]=useState(500),[topK,setTopK]=useState(5),[threshold,setThreshold]=useState(65),[rerank,setRerank]=useState(true),[query,setQuery]=useState(true);
 const chunks=Math.ceil(documents*900/chunkSize);
 const candidates=Math.min(topK,Math.max(1,Math.round((100-threshold)/8)+1));
 const recall=Math.min(98,Math.round(48+topK*5+(rerank?8:0)-(threshold-50)*.12));
 const precision=Math.min(99,Math.round(55+(threshold-40)*.55+(rerank?12:0)-Math.max(0,topK-5)*2));
 const reset=()=>{setDocuments(12000);setChunkSize(500);setTopK(5);setThreshold(65);setRerank(true);setQuery(true)};
 return <section className="rag-sim">
  <div className="rag-head"><div><Eyebrow>INTERACTIVE RAG ARCHITECTURE BLUEPRINT</Eyebrow><h2>Ground every answer in <span>retrieved knowledge.</span></h2><p>Follow the complete retrieval-augmented generation pipeline. Tune document chunking, retrieval depth and relevance filtering to explore how context selection influences grounded answers.</p></div></div>
  <div className={'rag-pipeline '+(query?'rag-running':'rag-paused')}>
   <div className="rag-stage"><small>01 / INGESTION</small><b>Source Documents</b><span>PDF · docs · data</span><em>{documents.toLocaleString()} documents</em></div><i className="rag-connector"><span/></i>
   <div className="rag-stage"><small>02 / CHUNKING</small><b>Text Splitter</b><span>Overlapping chunks</span><em>{chunks.toLocaleString()} estimated chunks</em></div><i className="rag-connector"><span/></i>
   <div className="rag-stage rag-embed"><small>03 / EMBEDDINGS</small><b>Embedding Model</b><span>Text → vectors</span><em>Dense representations</em></div><i className="rag-connector"><span/></i>
   <div className="rag-stage"><small>04 / INDEX</small><b>Vector Database</b><span>Similarity search</span><em>ANN index</em></div>
   <div className="rag-query-path"><div className="rag-query-label">USER QUESTION → QUERY EMBEDDING → TOP-K RETRIEVAL → RE-RANK → CONTEXT</div><div className="rag-stage rag-generation"><small>05 / GENERATION</small><b>LLM + Context</b><span>Grounded response</span><em>{rerank?'Re-ranked context':'Direct retrieved context'}</em></div></div>
  </div>
  <div className="rag-flow-actions"><button onClick={()=>setQuery(v=>!v)}>{query?'PAUSE PIPELINE':'RUN QUERY'} <span>{query?'Ⅱ':'▶'}</span></button><small>{query?'Animated ingestion and retrieval flow is running':'Pipeline animation paused'}</small></div>
  <div className="rag-controls"><div className="rag-controls-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Configure your knowledge pipeline</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="rag-control-grid">
    <label><span>Source documents <b>{documents.toLocaleString()}</b></span><input type="range" min="1000" max="50000" step="1000" value={documents} onChange={e=>setDocuments(Number(e.target.value))}/><small>1,000 <i>Documents in corpus</i> 50,000</small></label>
    <label><span>Chunk size <b>{chunkSize} tokens</b></span><input type="range" min="200" max="1200" step="50" value={chunkSize} onChange={e=>setChunkSize(Number(e.target.value))}/><small>200 <i>Tokens per chunk (approx.)</i> 1,200</small></label>
    <label><span>Top-K retrieved chunks <b>{topK}</b></span><input type="range" min="1" max="20" value={topK} onChange={e=>setTopK(Number(e.target.value))}/><small>1 <i>Candidate context count</i> 20</small></label>
    <label><span>Similarity threshold <b>{threshold}%</b></span><input type="range" min="30" max="95" step="5" value={threshold} onChange={e=>setThreshold(Number(e.target.value))}/><small>30 <i>Minimum relevance score</i> 95</small></label>
   </div>
   <label className="rag-toggle"><input type="checkbox" checked={rerank} onChange={e=>setRerank(e.target.checked)}/><span><b>Enable cross-encoder re-ranking</b><small>Re-score retrieved candidates before passing context to the language model.</small></span><strong>{rerank?'ENABLED':'DISABLED'}</strong></label>
  </div>
  <div className="rag-metrics"><div><small>ESTIMATED VECTOR CHUNKS</small><b>{chunks.toLocaleString()}</b><span>Corpus size ÷ chunk size</span></div><div><small>RETRIEVAL CANDIDATES</small><b>{candidates}</b><span>Illustrative threshold-filtered set</span></div><div><small>EST. RECALL</small><b>{recall}%</b><span>Illustrative retrieval quality</span></div><div><small>EST. PRECISION</small><b>{precision}%</b><span>Illustrative relevance quality</span></div></div>
  <div className="rag-insight"><b>{topK>10?'CONTEXT WINDOW TRADE-OFF':threshold>80?'STRICT RELEVANCE FILTER':'RETRIEVAL DESIGN INSIGHT'}</b><p>{topK>10?'Increasing Top-K can improve recall but may add irrelevant context, increase token usage and distract the generator.':threshold>80?'A high similarity threshold filters weak matches, improving precision in this illustrative model but potentially excluding useful evidence and lowering recall.':chunkSize<400?'Smaller chunks provide focused passages but increase index size and can lose surrounding context.':chunkSize>800?'Larger chunks preserve more context but may include unrelated text and consume more of the model context window.':'Chunking, Top-K and re-ranking work together: retrieve broadly enough to find evidence, then filter and order the most useful passages before generation.'}</p></div>
  <div className="rag-equation"><b>CORE RETRIEVAL OPERATION</b><code>score(q,d) = (E(q) · E(d)) / (||E(q)|| ||E(d)||)</code><span>Cosine similarity compares query and document embeddings. Quality metrics above are illustrative, not measured model results.</span></div>
  <div className="rag-note"><b>Production reminder</b><span>Real RAG systems also need document permissions, freshness and re-indexing, citation checks, prompt-injection defenses, evaluation sets and latency monitoring.</span></div>
 </section>;
}


function CloudNativeArchitectureSimulator(){
 const [traffic,setTraffic]=useState(2400),[replicas,setReplicas]=useState(4),[podCapacity,setPodCapacity]=useState(700),[failed,setFailed]=useState(false),[autoscale,setAutoscale]=useState(true),[target,setTarget]=useState(70),[rolling,setRolling]=useState(false);
 const desired=Math.max(1,Math.ceil(traffic/(podCapacity*target/100)));
 const active=autoscale?Math.max(1,Math.min(12,desired)):replicas;
 const healthy=Math.max(0,active-(failed?1:0));
 const capacity=healthy*podCapacity;
 const utilisation=capacity?traffic/capacity*100:100;
 const queued=Math.max(0,traffic-capacity);
 const state=queued>0?'overload':utilisation>=target?'warning':'healthy';
 const reset=()=>{setTraffic(2400);setReplicas(4);setPodCapacity(700);setFailed(false);setAutoscale(true);setTarget(70);setRolling(false)};
 return <section className="cloudnative-sim">
  <div className="cn-head"><div><Eyebrow>INTERACTIVE CLOUD NATIVE BLUEPRINT</Eyebrow><h2>Build for <span>scale and resilience.</span></h2><p>Explore how containerized workloads run on an orchestrated cluster. Adjust traffic, replicas and failures to understand scheduling, horizontal scaling and service availability.</p></div><span className="cn-live"><i/> CLUSTER SIMULATION</span></div>
  <div className="cn-architecture">
   <div className="cn-edge"><small>INGRESS</small><b>Load Balancer</b><span>Distributes incoming requests</span><strong>{traffic.toLocaleString()} req/s</strong></div>
   <div className="cn-flowline"><i/></div>
   <div className="cn-cluster"><div className="cn-cluster-head"><div><small>ORCHESTRATION LAYER</small><b>Kubernetes Cluster</b></div><span>{healthy} / {active} PODS READY</span></div>
    <div className="cn-nodes">{Array.from({length:active},(_,i)=><div className={'cn-pod '+(failed&&i===active-1?'pod-failed':'')} key={i}><small>POD {String(i+1).padStart(2,'0')}</small><b>Application</b><span>{failed&&i===active-1?'UNAVAILABLE':'RUNNING'}</span><i><em style={{width:(failed&&i===active-1?0:Math.min(100,utilisation))+'%'}}/></i></div>)}</div>
    <div className="cn-cluster-foot"><span>Container runtime · Scheduler · Health probes</span><span>{active} desired replicas</span></div>
   </div>
   <div className="cn-platform"><div><small>STATEFUL SERVICES</small><b>Persistent Storage</b><span>Volumes · durable data</span></div><div><small>OBSERVABILITY</small><b>Metrics & Logs</b><span>Health · traces · alerts</span></div><div><small>DELIVERY</small><b>CI / CD</b><span>Build · deploy · rollback</span></div></div>
  </div>
  <div className="cn-controls"><div className="cn-control-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Configure your cluster</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="cn-control-grid">
    <label><span>Incoming traffic <b>{traffic.toLocaleString()} req/s</b></span><input type="range" min="200" max="10000" step="100" value={traffic} onChange={e=>setTraffic(Number(e.target.value))}/><small>200 <i>Requests per second</i> 10,000</small></label>
    <label><span>Manual pod replicas <b>{replicas}</b></span><input type="range" min="1" max="12" value={replicas} onChange={e=>setReplicas(Number(e.target.value))}/><small>1 <i>Replica count</i> 12</small></label>
    <label><span>Capacity per pod <b>{podCapacity} req/s</b></span><input type="range" min="200" max="1500" step="50" value={podCapacity} onChange={e=>setPodCapacity(Number(e.target.value))}/><small>200 <i>Assumed pod capacity</i> 1,500</small></label>
    <label><span>Autoscaling target <b>{target}%</b></span><input type="range" min="40" max="90" step="5" value={target} onChange={e=>setTarget(Number(e.target.value))}/><small>40 <i>Target utilisation</i> 90</small></label>
   </div>
   <label className="cn-toggle"><input type="checkbox" checked={autoscale} onChange={e=>setAutoscale(e.target.checked)}/><span><b>Horizontal pod autoscaling (HPA)</b><small>{autoscale?'Replica count adjusts to keep estimated utilisation near the target.':'Cluster stays at the manually selected replica count.'}</small></span><strong>{autoscale?'AUTOSCALE ON':'MANUAL MODE'}</strong></label>
   <label className="cn-toggle"><input type="checkbox" checked={failed} onChange={e=>setFailed(e.target.checked)}/><span><b>Simulate one pod failure</b><small>Remove one replica from healthy serving capacity.</small></span><strong>{failed?'FAILURE ON':'FAILURE OFF'}</strong></label>
   <label className="cn-toggle"><input type="checkbox" checked={rolling} onChange={e=>setRolling(e.target.checked)}/><span><b>Rolling deployment in progress</b><small>{rolling?'A rollout temporarily reserves one replica for replacement.':'All healthy replicas are available to serve traffic.'}</small></span><strong>{rolling?'UPDATING':'STABLE'}</strong></label>
  </div>
  <div className="cn-metrics"><div><small>DESIRED REPLICAS</small><b>{active}</b><span>{autoscale?'Calculated by HPA':'Manually configured'}</span></div><div><small>HEALTHY REPLICAS</small><b>{healthy} / {active}</b><span>{failed?'One pod unavailable':'All pods passing health checks'}</span></div><div><small>AVAILABLE CAPACITY</small><b>{capacity.toLocaleString()} <i>req/s</i></b><span>Healthy pods × pod capacity</span></div><div><small>CLUSTER UTILISATION</small><b className={state}>{Math.round(utilisation)}%</b><span>{queued?'Demand exceeds capacity':state==='warning'?'At or above target':'Capacity headroom available'}</span></div></div>
  <div className="cn-insight"><b>{queued?'CAPACITY SATURATION':failed?'FAULT TOLERANCE':autoscale?'HORIZONTAL AUTOSCALING':'REPLICA CAPACITY'}</b><p>{queued?'Incoming traffic exceeds the healthy pods’ modelled capacity. Add replicas, increase per-pod throughput or reduce demand.':failed?'The cluster has lost one healthy pod. Replicas and readiness probes help maintain service, but sufficient spare capacity is required to absorb failures.':autoscale?'The autoscaler estimates desired replicas from traffic and the target utilisation. Real Kubernetes HPA commonly scales from resource metrics such as CPU or memory, not request rate alone.':'With autoscaling disabled, the configured replica count stays fixed. Manual capacity planning must account for peaks and node or pod failures.'} {rolling?' During a rolling update, readiness checks and maxUnavailable/maxSurge settings determine whether capacity is maintained.':''}</p></div>
  <div className="cn-equation"><b>SIMPLIFIED CAPACITY MODEL</b><code>Required pods = ⌈Traffic ÷ (Pod capacity × Target)⌉</code><span>Illustrative request-rate model; actual Kubernetes scheduling also depends on CPU, memory, node capacity, quotas and resource requests.</span></div>
 </section>;
}


function DatabaseArchitectureSimulator(){
 const [records,setRecords]=useState(8000000),[readRatio,setReadRatio]=useState(80),[indexes,setIndexes]=useState(2),[replicas,setReplicas]=useState(2),[shards,setShards]=useState(4),[model,setModel]=useState('relational'),[partitioning,setPartitioning]=useState(true);
 const baseRead=1200,baseWrite=500;
 const indexReadBoost=1+indexes*.22,indexWriteCost=1+indexes*.18;
 const shardBoost=1+Math.log2(shards)*.35;
 const readCapacity=Math.round(baseRead*indexReadBoost*shardBoost*(1+replicas*.35));
 const writeCapacity=Math.round(baseWrite*shardBoost/indexWriteCost);
 const reads=Math.round(readCapacity*readRatio/100),writes=Math.round(writeCapacity*(100-readRatio)/100);
 const storagePerShard=Math.ceil(records/shards);
 const reset=()=>{setRecords(8000000);setReadRatio(80);setIndexes(2);setReplicas(2);setShards(4);setModel('relational');setPartitioning(true)};
 return <section className="dbarch-sim">
  <div className="dbarch-head"><div><Eyebrow>INTERACTIVE DATABASE BLUEPRINT</Eyebrow><h2>Design data systems for <span>scale and speed.</span></h2><p>Explore how data modelling, indexes, read replicas, sharding and partitioning influence a database architecture. Change the workload and topology to compare the trade-offs.</p></div><span className="dbarch-live"><i/> ARCHITECTURE MODEL</span></div>
  <div className="dbarch-topology">
   <div className="dbarch-client"><small>APPLICATION</small><b>Client Services</b><span>Queries · transactions</span></div><div className="dbarch-link"><i/></div>
   <div className="dbarch-router"><small>DATA ACCESS</small><b>Query Router</b><span>{readRatio}% reads · {100-readRatio}% writes</span></div><div className="dbarch-fan">↓ ROUTE BY KEY ↓</div>
   <div className="dbarch-storage">
    <div className="dbarch-storage-head"><div><small>DATABASE CLUSTER / {model.toUpperCase()}</small><b>{model==='relational'?'Relational Database':'Document Database'}</b></div><span>{shards} SHARDS</span></div>
    <div className="dbarch-shards">{Array.from({length:shards},(_,i)=><div className="dbarch-shard" key={i}><small>SHARD {String(i+1).padStart(2,'0')}</small><b>{(storagePerShard/1000000).toFixed(2)}M</b><span>records</span><div className="dbarch-replica-row"><i/> <i/> {replicas>1&&<i/>}</div><em>{replicas} read {replicas===1?'copy':'replicas'}</em></div>)}</div>
    <div className="dbarch-storage-foot"><span>{partitioning?'Partitioned by range / time':'Single logical partition per shard'}</span><span>{indexes} secondary indexes</span></div>
   </div>
   <div className="dbarch-support"><div><small>INDEX STRUCTURE</small><b>{indexes} Secondary Indexes</b><span>Faster lookups · extra write work</span></div><div><small>REPLICATION</small><b>{replicas} Read Replicas</b><span>Read scale · replication lag</span></div><div><small>PARTITIONING</small><b>{partitioning?'Enabled':'Disabled'}</b><span>Pruning · lifecycle management</span></div></div>
  </div>
  <div className="dbarch-controls"><div className="dbarch-control-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Configure the data workload</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="dbarch-control-grid">
    <label><span>Dataset size <b>{(records/1000000).toFixed(1)}M records</b></span><input type="range" min="1000000" max="50000000" step="1000000" value={records} onChange={e=>setRecords(Number(e.target.value))}/><small>1M <i>Logical records</i> 50M</small></label>
    <label><span>Read workload <b>{readRatio}% reads</b></span><input type="range" min="10" max="100" step="5" value={readRatio} onChange={e=>setReadRatio(Number(e.target.value))}/><small>10% <i>Read / write mix</i> 100%</small></label>
    <label><span>Secondary indexes <b>{indexes}</b></span><input type="range" min="0" max="6" value={indexes} onChange={e=>setIndexes(Number(e.target.value))}/><small>0 <i>Index count</i> 6</small></label>
    <label><span>Read replicas <b>{replicas}</b></span><input type="range" min="1" max="5" value={replicas} onChange={e=>setReplicas(Number(e.target.value))}/><small>1 <i>Replica copies</i> 5</small></label>
    <label><span>Shards <b>{shards}</b></span><input type="range" min="1" max="8" value={shards} onChange={e=>setShards(Number(e.target.value))}/><small>1 <i>Horizontal partitions</i> 8</small></label>
    <label><span>Data model <b>{model==='relational'?'RELATIONAL':'DOCUMENT'}</b></span><select value={model} onChange={e=>setModel(e.target.value)}><option value="relational">Relational / SQL</option><option value="document">Document / NoSQL</option></select><small>Choose a logical data model</small></label>
   </div>
   <label className="dbarch-toggle"><input type="checkbox" checked={partitioning} onChange={e=>setPartitioning(e.target.checked)}/><span><b>Enable table partitioning</b><small>Split a large logical table into smaller manageable partitions.</small></span><strong>{partitioning?'ENABLED':'DISABLED'}</strong></label>
  </div>
  <div className="dbarch-metrics"><div><small>READ CAPACITY INDEX</small><b>{readCapacity.toLocaleString()}</b><span>Illustrative read ops/sec</span></div><div><small>WRITE CAPACITY INDEX</small><b>{writeCapacity.toLocaleString()}</b><span>Illustrative write ops/sec</span></div><div><small>DATA PER SHARD</small><b>{(storagePerShard/1000000).toFixed(2)}M</b><span>Even distribution assumed</span></div><div><small>READ / WRITE MIX</small><b>{readRatio} / {100-readRatio}</b><span>Percent of operations</span></div></div>
  <div className="dbarch-insight"><b>{indexes>=4?'INDEX WRITE AMPLIFICATION':replicas>=4?'REPLICATION TRADE-OFF':shards>=6?'SHARDING COMPLEXITY':readRatio>=80?'READ-HEAVY WORKLOAD':'DATABASE DESIGN TRADE-OFF'}</b><p>{indexes>=4?'More indexes can speed up selected queries, but every insert, update and delete must maintain those indexes, increasing storage and write cost.':replicas>=4?'Read replicas can distribute read traffic, but asynchronous replication may expose stale reads. Writes still need a primary or coordinated write path.':shards>=6?'More shards distribute data and throughput, but increase routing, rebalancing, cross-shard joins and operational complexity.':readRatio>=80?'A read-heavy workload may benefit from carefully selected indexes, caching and read replicas. Ensure replicas are monitored for lag.':'Balance read and write patterns with the data model. Relational systems provide strong constraints and joins; document stores can simplify aggregate-oriented access patterns.'} {partitioning?' Partition pruning can reduce scanned data when queries filter on the partition key.':' Without partitioning, large-table maintenance and range scans may become more expensive as data grows.'}</p></div>
  <div className="dbarch-equation"><b>SIMPLIFIED SHARD DISTRIBUTION</b><code>Records per shard ≈ Total records ÷ Shard count</code><span>Capacity figures are illustrative indices, not database benchmark results. Real throughput depends on query shape, hardware, cache, consistency, data skew and network latency.</span></div>
  <div className="dbarch-note"><b>Production design checklist</b><span>Choose keys with even distribution, define transaction boundaries, measure query plans, monitor replication lag, plan backups and recovery, and test resharding before growth demands it.</span></div>
 </section>;
}


function PlatformEngineeringSimulator(){
 const [developers,setDevelopers]=useState(36),[deploys,setDeploys]=useState(18),[automation,setAutomation]=useState(75),[coverage,setCoverage]=useState(82),[failureRate,setFailureRate]=useState(12),[recovery,setRecovery]=useState(35),[observability,setObservability]=useState(true),[selfService,setSelfService]=useState(true);
 const pipelineStages=['Commit','Build','Test','Security scan','Deploy','Observe'];
 const stageHealth=[true,automation>=35,coverage>=60,automation>=55,true,observability];
 const deploymentLead=Math.max(4,Math.round(180-automation*1.35-coverage*.38+(selfService?-18:20)));
 const changeFailure=Math.max(1,Math.round(failureRate*(1-automation/150)*(1-coverage/250)));
 const mttr=Math.max(3,Math.round(recovery*(observability?.58:1.35)));
 const throughput=Math.max(1,Math.round(deploys*(.45+automation/100)*(selfService?1.25:.8)));
 const reset=()=>{setDevelopers(36);setDeploys(18);setAutomation(75);setCoverage(82);setFailureRate(12);setRecovery(35);setObservability(true);setSelfService(true)};
 return <section className="platform-sim">
  <div className="platform-head"><div><Eyebrow>INTERACTIVE PLATFORM ENGINEERING BLUEPRINT</Eyebrow><h2>Build a platform that <span>unblocks teams.</span></h2><p>Model an internal developer platform (IDP): standardised delivery paths, self-service infrastructure, automated guardrails and production feedback. Tune the operating model and see how the illustrative delivery indicators respond.</p></div><span className="platform-live"><i/> PLATFORM MODEL</span></div>
  <div className="platform-architecture">
   <div className="platform-dev"><small>DEVELOPER EXPERIENCE</small><b>Product teams</b><span>{developers} developers · {Math.max(1,Math.ceil(developers/6))} teams</span></div><div className="platform-flow"><i/></div>
   <div className="platform-portal"><div><small>INTERNAL DEVELOPER PORTAL</small><b>Self-service platform</b><span>{selfService?'Golden paths · service catalogue · templates':'Ticket-based provisioning · manual requests'}</span></div><strong>{selfService?'SELF-SERVICE ENABLED':'MANUAL OPERATIONS'}</strong></div>
   <div className="platform-flow"><i/></div>
   <div className="platform-pipeline">{pipelineStages.map((stage,i)=><div className={'platform-stage '+(stageHealth[i]?'stage-ready':'stage-attention')} key={stage}><small>0{i+1}</small><b>{stage}</b><span>{['Source control','Build artifacts','Quality gates','Policy checks','Progressive release','Metrics · logs · traces'][i]}</span><em>{stageHealth[i]?'● READY':'● NEEDS WORK'}</em></div>)}</div>
   <div className="platform-foundation"><div><small>INFRASTRUCTURE AS CODE</small><b>Versioned environments</b><span>Reusable modules · policy</span></div><div><small>PLATFORM OPERATIONS</small><b>Reliability & SRE</b><span>SLOs · incident response</span></div><div><small>GOVERNANCE</small><b>Security guardrails</b><span>Identity · secrets · audit</span></div></div>
  </div>
  <div className="platform-controls"><div className="platform-control-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Configure your platform</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="platform-control-grid">
    <label><span>Developer population <b>{developers}</b></span><input type="range" min="6" max="180" step="6" value={developers} onChange={e=>setDevelopers(Number(e.target.value))}/><small>6 <i>Developers</i> 180</small></label>
    <label><span>Current deployment rate <b>{deploys} / week</b></span><input type="range" min="1" max="60" value={deploys} onChange={e=>setDeploys(Number(e.target.value))}/><small>1 <i>Deployments per week</i> 60</small></label>
    <label><span>Delivery automation <b>{automation}%</b></span><input type="range" min="0" max="100" step="5" value={automation} onChange={e=>setAutomation(Number(e.target.value))}/><small>0% <i>Automated workflow steps</i> 100%</small></label>
    <label><span>Test coverage <b>{coverage}%</b></span><input type="range" min="10" max="100" step="2" value={coverage} onChange={e=>setCoverage(Number(e.target.value))}/><small>10% <i>Automated test coverage</i> 100%</small></label>
    <label><span>Baseline change failure rate <b>{failureRate}%</b></span><input type="range" min="1" max="40" value={failureRate} onChange={e=>setFailureRate(Number(e.target.value))}/><small>1% <i>Changes requiring remediation</i> 40%</small></label>
    <label><span>Baseline recovery time <b>{recovery} min</b></span><input type="range" min="5" max="180" step="5" value={recovery} onChange={e=>setRecovery(Number(e.target.value))}/><small>5 min <i>Mean time to recover</i> 180 min</small></label>
   </div>
   <label className="platform-toggle"><input type="checkbox" checked={selfService} onChange={e=>setSelfService(e.target.checked)}/><span><b>Enable self-service golden paths</b><small>Provide supported templates and paved roads for common developer tasks.</small></span><strong>{selfService?'ENABLED':'DISABLED'}</strong></label>
   <label className="platform-toggle"><input type="checkbox" checked={observability} onChange={e=>setObservability(e.target.checked)}/><span><b>Enable integrated observability</b><small>Correlate metrics, logs and traces with actionable alerts.</small></span><strong>{observability?'ENABLED':'DISABLED'}</strong></label>
  </div>
  <div className="platform-metrics"><div><small>MODELLED LEAD TIME</small><b>{deploymentLead} min</b><span>Commit to production estimate</span></div><div><small>CHANGE FAILURE RATE</small><b>{changeFailure}%</b><span>Illustrative failed-change estimate</span></div><div><small>RECOVERY TIME</small><b>{mttr} min</b><span>Modelled incident recovery</span></div><div><small>DEPLOYMENT THROUGHPUT</small><b>{throughput} / week</b><span>Estimated supported releases</span></div></div>
  <div className="platform-insight"><b>{!selfService?'BOTTLENECK: MANUAL PROVISIONING':automation<50?'BOTTLENECK: DELIVERY AUTOMATION':coverage<60?'BOTTLENECK: QUALITY SIGNALS':!observability?'BOTTLENECK: PRODUCTION FEEDBACK':'PLATFORM ENABLEMENT'}</b><p>{!selfService?'Without self-service paths, developers depend on tickets and manual provisioning. A platform team should turn common requests into secure, documented workflows.':automation<50?'Manual build, test and deployment steps slow feedback and create inconsistent releases. Automate repeatable tasks while keeping approvals for high-risk changes.':coverage<60?'Low automated test coverage weakens confidence in frequent changes. Prioritise critical-path tests, contract tests and fast feedback rather than chasing coverage alone.':!observability?'Without correlated telemetry, teams struggle to detect regressions and diagnose incidents. Instrument services with useful metrics, structured logs and distributed traces.':'A healthy platform combines paved roads with team autonomy: reusable templates, automated controls, fast delivery and production feedback. Measure developer experience and reliability, not portal adoption alone.'}</p></div>
  <div className="platform-equation"><b>PLATFORM FEEDBACK LOOP</b><code>Plan → Build → Verify → Release → Observe → Improve</code><span>All metrics above are teaching estimates from a simplified model, not forecasts or DORA benchmark calculations. Real performance depends on team topology, service criticality, release practices and incident mix.</span></div>
  <div className="platform-note"><b>Production design checklist</b><span>Start with developer journeys, publish golden paths, version infrastructure modules, embed security policies, define service ownership, set SLOs and continuously collect developer feedback.</span></div>
 </section>;
}


function SecurityArchitectureSimulator(){
 const [users,setUsers]=useState(1200),[mfa,setMfa]=useState(85),[patching,setPatching]=useState(75),[privileged,setPrivileged]=useState(18),[risk,setRisk]=useState(60),[encryption,setEncryption]=useState(true),[segmentation,setSegmentation]=useState(true),[monitoring,setMonitoring]=useState(true);
 const mfaGap=100-mfa;
 const identityRisk=Math.round(mfaGap*.38+privileged*.8);
 const controlScore=Math.min(100,Math.round(mfa*.32+patching*.25+(encryption?12:0)+(segmentation?11:0)+(monitoring?10:0)+Math.max(0,20-privileged*.4)));
 const exposure=Math.max(0,Math.min(100,Math.round(100-controlScore+identityRisk*.22+(risk-50)*.18)));
 const status=exposure<25?'LOW':exposure<50?'MODERATE':'ELEVATED';
 const reset=()=>{setUsers(1200);setMfa(85);setPatching(75);setPrivileged(18);setRisk(60);setEncryption(true);setSegmentation(true);setMonitoring(true)};
 return <section className="security-sim">
  <div className="security-head"><div><Eyebrow>INTERACTIVE SECURITY ARCHITECTURE BLUEPRINT</Eyebrow><h2>Assume breach. <span>Verify every request.</span></h2><p>Explore a zero-trust security design built around identity, device posture, least privilege, segmentation and continuous monitoring. Tune controls and model how security posture changes across a sample environment.</p></div><span className="security-live"><i/> ZERO-TRUST MODEL</span></div>
  <div className="security-architecture">
   <div className="security-actors"><div><small>IDENTITY</small><b>Users & services</b><span>{users.toLocaleString()} identities</span></div><div><small>DEVICE TRUST</small><b>Managed endpoints</b><span>Posture · compliance · health</span></div></div>
   <div className="security-flow"><i/></div>
   <div className="security-policy"><div><small>POLICY DECISION POINT</small><b>Identity-aware access gateway</b><span>Authenticate · evaluate context · authorise</span></div><strong>RISK THRESHOLD {risk}/100</strong></div>
   <div className="security-flow"><i/></div>
   <div className="security-zones"><div className="security-zone"><small>ZONE 01 · APPLICATIONS</small><b>Application services</b><span>Scoped access · session controls</span></div><div className="security-zone"><small>ZONE 02 · DATA</small><b>Protected data stores</b><span>{encryption?'Encryption at rest / transit':'Encryption control disabled'}</span></div><div className="security-zone"><small>ZONE 03 · OPERATIONS</small><b>Privileged systems</b><span>JIT access · audit trails</span></div></div>
   <div className="security-foundation"><div><small>NETWORK CONTROL</small><b>{segmentation?'Micro-segmentation ON':'Flat network'}</b><span>Limit lateral movement</span></div><div><small>THREAT DETECTION</small><b>{monitoring?'Continuous monitoring':'Limited visibility'}</b><span>Events · alerts · response</span></div><div><small>VULNERABILITY HYGIENE</small><b>{patching}% patch compliance</b><span>Reduce known exposure</span></div></div>
  </div>
  <div className="security-controls"><div className="security-control-head"><div><Eyebrow>LIVE PARAMETERS</Eyebrow><h3>Configure your security posture</h3></div><button onClick={reset}>RESET ↺</button></div>
   <div className="security-control-grid">
    <label><span>Identities in environment <b>{users.toLocaleString()}</b></span><input type="range" min="100" max="20000" step="100" value={users} onChange={e=>setUsers(Number(e.target.value))}/><small>100 <i>Users and service identities</i> 20,000</small></label>
    <label><span>MFA adoption <b>{mfa}%</b></span><input type="range" min="0" max="100" step="5" value={mfa} onChange={e=>setMfa(Number(e.target.value))}/><small>0% <i>Multi-factor authentication</i> 100%</small></label>
    <label><span>Patch compliance <b>{patching}%</b></span><input type="range" min="0" max="100" step="5" value={patching} onChange={e=>setPatching(Number(e.target.value))}/><small>0% <i>Assets within patch policy</i> 100%</small></label>
    <label><span>Privileged identities <b>{privileged}%</b></span><input type="range" min="1" max="50" value={privileged} onChange={e=>setPrivileged(Number(e.target.value))}/><small>1% <i>Share of privileged accounts</i> 50%</small></label>
    <label><span>Access risk threshold <b>{risk}/100</b></span><input type="range" min="10" max="100" step="5" value={risk} onChange={e=>setRisk(Number(e.target.value))}/><small>10 <i>Lower threshold = stricter policy</i> 100</small></label>
   </div>
   <label className="security-toggle"><input type="checkbox" checked={encryption} onChange={e=>setEncryption(e.target.checked)}/><span><b>Encrypt data at rest and in transit</b><small>Protect stored data and communication channels with managed keys and modern transport encryption.</small></span><strong>{encryption?'ENABLED':'DISABLED'}</strong></label>
   <label className="security-toggle"><input type="checkbox" checked={segmentation} onChange={e=>setSegmentation(e.target.checked)}/><span><b>Enable network micro-segmentation</b><small>Restrict east-west traffic and limit lateral movement between workloads.</small></span><strong>{segmentation?'ENABLED':'DISABLED'}</strong></label>
   <label className="security-toggle"><input type="checkbox" checked={monitoring} onChange={e=>setMonitoring(e.target.checked)}/><span><b>Continuous security monitoring</b><small>Collect identity, endpoint and application signals for detection and response.</small></span><strong>{monitoring?'ENABLED':'DISABLED'}</strong></label>
  </div>
  <div className="security-metrics"><div><small>MODELLED EXPOSURE</small><b className={exposure<25?'secure':exposure<50?'caution':'danger'}>{exposure}/100</b><span>{status} · illustrative score</span></div><div><small>CONTROL COVERAGE</small><b>{controlScore}%</b><span>Weighted control model</span></div><div><small>MFA GAP</small><b>{mfaGap}%</b><span>Identities without MFA</span></div><div><small>PRIVILEGED IDENTITIES</small><b>{privileged}%</b><span>Review standing access</span></div></div>
  <div className="security-insight"><b>{exposure>=50?'PRIORITY: REDUCE ATTACK SURFACE':exposure>=25?'PRIORITY: CLOSE CONTROL GAPS':'POSTURE: DEFENCE IN DEPTH'}</b><p>{mfa<70?'Start by raising MFA coverage, especially for administrators and remote access. Use phishing-resistant methods for high-risk accounts.':!segmentation?'Enable segmentation and explicit service-to-service policies to constrain lateral movement after an account or workload is compromised.':!monitoring?'Improve detection by correlating identity, endpoint and workload telemetry. Define alert ownership and incident response playbooks.':patching<70?'Improve asset inventory and patch SLAs. Prioritise exploitable vulnerabilities on internet-facing and privileged systems.':privileged>25?'Reduce standing administrator access with least privilege, just-in-time elevation and regular access reviews.':'Layered controls reduce reliance on a single perimeter. Continuously verify identity and device context, grant minimum access, and monitor sessions for changing risk.'}</p></div>
  <div className="security-equation"><b>ZERO-TRUST ACCESS DECISION</b><code>Allow = Identity ∧ Device posture ∧ Policy ∧ Resource context</code><span>Conceptual policy model: real deployments evaluate signals, risk, session context and resource sensitivity using explicit policy rules.</span></div>
  <div className="security-note"><b>Threat-modelling checklist</b><span>Identify assets and trust boundaries, map entry points, enumerate threats (for example STRIDE), define mitigations, test controls and review residual risk. This simulator is educational and is not a security assessment.</span></div>
 </section>;
}


const multimodalDemoPresets = [
 {label:'Full multimodal baseline',image:true,text:true,resolution:'512',tokens:512,vision:'ViT-L/14',language:'Transformer-base',fusion:'cross-attention',layers:12,dim:1024,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'High-resolution vision',image:true,text:true,resolution:'1024',tokens:1024,vision:'Swin Transformer',language:'Transformer-large',fusion:'cross-attention',layers:24,dim:2048,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'Efficient compact model',image:true,text:true,resolution:'224',tokens:128,vision:'ViT-B/16',language:'Transformer-base',fusion:'cross-attention',layers:8,dim:512,classify:true,generate:false,retrieve:true,vqa:false,matching:true},
 {label:'Gated feature fusion',image:true,text:true,resolution:'512',tokens:512,vision:'Swin Transformer',language:'Transformer-large',fusion:'gated',layers:16,dim:768,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'Long-context concatenation',image:true,text:true,resolution:'512',tokens:2048,vision:'ViT-L/14',language:'Decoder-only',fusion:'concat',layers:32,dim:1024,classify:true,generate:true,retrieve:false,vqa:true,matching:false},
 {label:'Deep shared backbone',image:true,text:true,resolution:'1024',tokens:1024,vision:'ViT-L/14',language:'Transformer-large',fusion:'cross-attention',layers:48,dim:2048,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'Vision-only pathway',image:true,text:false,resolution:'1024',tokens:512,vision:'Swin Transformer',language:'Transformer-base',fusion:'concat',layers:24,dim:1024,classify:true,generate:true,retrieve:false,vqa:false,matching:false},
 {label:'Language-only pathway',image:false,text:true,resolution:'224',tokens:2048,vision:'ViT-B/16',language:'Decoder-only',fusion:'concat',layers:32,dim:1536,classify:false,generate:true,retrieve:false,vqa:true,matching:false},
 {label:'Retrieval-focused outputs',image:true,text:true,resolution:'512',tokens:1024,vision:'ViT-L/14',language:'Transformer-large',fusion:'gated',layers:18,dim:1024,classify:false,generate:false,retrieve:true,vqa:false,matching:true},
 {label:'Complete task suite',image:true,text:true,resolution:'1024',tokens:2048,vision:'Swin Transformer',language:'Decoder-only',fusion:'cross-attention',layers:36,dim:2048,classify:true,generate:true,retrieve:true,vqa:true,matching:true}
];

function MultimodalAIPipelineSimulator(){
 const [image,setImage]=useState(true),[text,setText]=useState(true),[resolution,setResolution]=useState('512'),[tokens,setTokens]=useState(512),[vision,setVision]=useState('ViT-L/14'),[language,setLanguage]=useState('Transformer-base'),[fusion,setFusion]=useState('cross-attention'),[layers,setLayers]=useState(12),[dim,setDim]=useState(1024),[classify,setClassify]=useState(true),[generate,setGenerate]=useState(true),[retrieve,setRetrieve]=useState(true),[vqa,setVqa]=useState(true),[matching,setMatching]=useState(true);
 const [autoDemo,setAutoDemo]=useState(true),[demoStep,setDemoStep]=useState(0);
 const modalities=Number(image)+Number(text),patches=resolution==='224'?196:resolution==='512'?1024:4096,sequence=(image?patches:0)+(text?tokens:0),heads=Number(classify)+Number(generate)+Number(retrieve)+Number(vqa)+Number(matching),compute=Math.round(sequence*sequence*layers*dim/1e8),params=(12*layers*dim*dim/1e6).toFixed(1);
 useEffect(()=>{
  if(!autoDemo)return;
  const timer=window.setTimeout(()=>{
   const next=(demoStep+1)%multimodalDemoPresets.length;
   const p=multimodalDemoPresets[next];
   setImage(p.image);setText(p.text);setResolution(p.resolution);setTokens(p.tokens);
   setVision(p.vision);setLanguage(p.language);setFusion(p.fusion);setLayers(p.layers);setDim(p.dim);
   setClassify(p.classify);setGenerate(p.generate);setRetrieve(p.retrieve);setVqa(p.vqa);setMatching(p.matching);
   setDemoStep(next);
  },4200);
  return()=>window.clearTimeout(timer);
 },[autoDemo,demoStep]);
 const reset=()=>{const p=multimodalDemoPresets[0];setImage(p.image);setText(p.text);setResolution(p.resolution);setTokens(p.tokens);setVision(p.vision);setLanguage(p.language);setFusion(p.fusion);setLayers(p.layers);setDim(p.dim);setClassify(p.classify);setGenerate(p.generate);setRetrieve(p.retrieve);setVqa(p.vqa);setMatching(p.matching);setDemoStep(0)};
 return <section className="mm-pipeline-sim">
  <header className="mm-hero"><div><div className="mm-eyebrow"><i/> ARCHITECTURE WORKBENCH <span>DESIGN / 10</span></div><h2>Multimodal <em>intelligence.</em></h2><p>Compose an image–language system. Change inputs, encoders and fusion strategy, then inspect how the data path and model budget respond instantly.</p></div><div style={{display:'flex',alignItems:'center',justifyContent:'flex-end',gap:8,flexWrap:'wrap'}}><span className='mm-kicker' style={{maxWidth:220,textAlign:'right'}}>AUTO DEMO · {String(demoStep+1).padStart(2,'0')} / {multimodalDemoPresets.length}<br/>{multimodalDemoPresets[demoStep].label}</span><button className='mm-reset' type='button' onClick={()=>setAutoDemo(v=>!v)}>{autoDemo?'Ⅱ Pause automation':'▶ Resume automation'}</button><button className='mm-reset' type='button' onClick={reset}>↺ Reset design</button></div></header>
  <div className="mm-workbench">
   <div className="mm-canvas-column"><div className="mm-canvas-top"><div><span className="mm-kicker">SYSTEM TOPOLOGY</span><b>Live architecture map</b></div><span className="mm-live-status">● LIVE SYNC</span></div>
    <div className="mm-canvas-scroll"><svg className="mm-architecture mm-detailed-architecture" viewBox="0 0 1660 920" role="img" aria-label="Detailed interactive multimodal AI pipeline with image and text encoders, cross-modal attention, transformer backbone, five task heads and predictions">
<defs>
 <marker id="mmArrowLive" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#aab8d9"/></marker>
 <marker id="mmArrowBlue" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#6daaff"/></marker>
 <marker id="mmArrowGreen" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#82c78d"/></marker>
 <marker id="mmArrowPurple" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#b28be8"/></marker>
</defs>
{['INPUT','MODALITY ENCODERS','CROSS-MODAL FUSION','SHARED TRANSFORMER BACKBONE','TASK-SPECIFIC HEADS','PREDICTIONS'].map((t,i)=><text key={t} x={[18,235,695,1000,1270,1500][i]} y="28" className="mm-svg-kicker">{t}</text>)}
<path d="M15 43H1645" className="mm-guide"/>
{image&&<g className="mm-detail-image">
 <path d="M174 203H218M620 203H666" className="mm-flow mm-image-flow" markerEnd="url(#mmArrowBlue)"/>
 <rect x="18" y="105" width="156" height="194" rx="12" className="mm-detail-card mm-blue-card"/>
 <text x="96" y="132" textAnchor="middle" className="mm-node-kicker">IMAGE INPUT</text><text x="96" y="155" textAnchor="middle" className="mm-node-title">3 × H × W</text>
 <rect x="34" y="170" width="124" height="105" rx="5" className="mm-photo-frame"/>
 <path d="M39 254L65 219L84 236L111 197L153 253V270H39Z" fill="#668d9c"/><path d="M39 245L75 210L95 232L120 190L153 244V270H39Z" fill="#8cae9c" opacity=".7"/><path d="M39 260L73 230L94 245L124 215L153 257V270H39Z" fill="#345c55"/>
 <text x="96" y="289" textAnchor="middle" className="mm-node-meta">{resolution} × {resolution} RGB</text>
 <rect x="218" y="78" width="402" height="258" rx="13" className="mm-detail-card mm-blue-card"/>
 <text x="419" y="103" textAnchor="middle" className="mm-node-title">Image Encoder</text><text x="419" y="122" textAnchor="middle" className="mm-node-meta">(Vision Transformer · {vision})</text>
 <rect x="232" y="145" width="91" height="147" rx="8" className="mm-inner-dashed mm-blue-card"/><text x="277" y="164" textAnchor="middle" className="mm-node-kicker">PATCH</text><text x="277" y="179" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(24,Math.max(4,Math.round(patches/180)))},(_,i)=><rect key={i} x={246+(i%4)*17} y={193+Math.floor(i/4)*15} width="12" height="11" rx="1" className="mm-patch-mark"/>)}
 <text x="277" y="279" textAnchor="middle" className="mm-node-meta">P patches</text>
 <path d="M323 218H346" className="mm-flow mm-image-flow" markerEnd="url(#mmArrowBlue)"/>
 <rect x="348" y="145" width="151" height="147" rx="9" className="mm-inner-card mm-blue-card"/><text x="423" y="166" textAnchor="middle" className="mm-node-kicker">ViT BLOCKS</text>
 {Array.from({length:Math.min(7,Math.max(2,Math.ceil(layers/6)))},(_,i)=><g key={i}><rect x={362+i*18} y="185" width="12" height="76" rx="3" className="mm-encoder-block"/><text x={368+i*18} y="275" textAnchor="middle" className="mm-node-meta">{i===0?'1':i===Math.min(6,Math.ceil(layers/6)-1)?layers:''}</text></g>)}
 <text x="423" y="286" textAnchor="middle" className="mm-node-meta">{layers} encoder depth</text>
 <path d="M499 218H520" className="mm-flow mm-image-flow" markerEnd="url(#mmArrowBlue)"/>
 <rect x="522" y="145" width="83" height="147" rx="8" className="mm-inner-card mm-blue-card"/><text x="563" y="165" textAnchor="middle" className="mm-node-kicker">IMAGE</text><text x="563" y="179" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(12,Math.max(3,Math.round(dim/256)))},(_,i)=><rect key={i} x="547" y={192+i*10} width="32" height="7" rx="2" className="mm-embedding-cell mm-image-cell"/>)}
 <text x="563" y="286" textAnchor="middle" className="mm-node-meta">Nᵢ={patches+1}</text>
 </g>}
{ text&&<g className="mm-detail-text">
 <path d="M174 650H218M620 650H666" className="mm-flow mm-text-flow" markerEnd="url(#mmArrowGreen)"/>
 <rect x="18" y="535" width="156" height="230" rx="12" className="mm-detail-card mm-green-card"/><text x="96" y="563" textAnchor="middle" className="mm-node-kicker">TEXT INPUT</text><text x="96" y="586" textAnchor="middle" className="mm-node-title">{tokens} tokens</text>
 <text x="33" y="620" className="mm-node-meta">“A multimodal system</text><text x="33" y="637" className="mm-node-meta">understands images and</text><text x="33" y="654" className="mm-node-meta">language together.”</text>
 <rect x="218" y="505" width="402" height="258" rx="13" className="mm-detail-card mm-green-card"/><text x="419" y="530" textAnchor="middle" className="mm-node-title">Text Encoder</text><text x="419" y="549" textAnchor="middle" className="mm-node-meta">(Text Transformer · {language})</text>
 <rect x="232" y="572" width="91" height="147" rx="8" className="mm-inner-dashed mm-green-card"/><text x="277" y="591" textAnchor="middle" className="mm-node-kicker">TOKEN</text><text x="277" y="606" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(24,Math.max(4,Math.ceil(tokens/88)))},(_,i)=><rect key={i} x={255+(i%2)*18} y={620+Math.floor(i/2)*7} width="13" height="5" rx="1" className="mm-token-mark"/>)}
 <text x="277" y="708" textAnchor="middle" className="mm-node-meta">L tokens</text>
 <path d="M323 645H346" className="mm-flow mm-text-flow" markerEnd="url(#mmArrowGreen)"/>
 <rect x="348" y="572" width="151" height="147" rx="9" className="mm-inner-card mm-green-card"/><text x="423" y="593" textAnchor="middle" className="mm-node-kicker">TRANSFORMER BLOCKS</text>
 {Array.from({length:Math.min(7,Math.max(2,Math.ceil(layers/6)))},(_,i)=><g key={i}><rect x={362+i*18} y="612" width="12" height="76" rx="3" className="mm-text-encoder-block"/><text x={368+i*18} y="704" textAnchor="middle" className="mm-node-meta">{i===0?'1':i===Math.min(6,Math.ceil(layers/6)-1)?layers:''}</text></g>)}
 <text x="423" y="713" textAnchor="middle" className="mm-node-meta">{layers} encoder depth</text>
 <path d="M499 645H520" className="mm-flow mm-text-flow" markerEnd="url(#mmArrowGreen)"/>
 <rect x="522" y="572" width="83" height="147" rx="8" className="mm-inner-card mm-green-card"/><text x="563" y="592" textAnchor="middle" className="mm-node-kicker">TEXT</text><text x="563" y="606" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(12,Math.max(3,Math.round(dim/256)))},(_,i)=><rect key={i} x="547" y={619+i*10} width="32" height="7" rx="2" className="mm-embedding-cell mm-text-cell"/>)}
 <text x="563" y="713" textAnchor="middle" className="mm-node-meta">Nₜ={tokens+1}</text>
 </g>}
{!modalities&&<g className="mm-empty-node"><rect x="20" y="360" width="600" height="100" rx="12"/><text x="320" y="405" textAnchor="middle" className="mm-node-title">No active modality pathways</text></g>}
{modalities>0&&<g className="mm-detail-fusion">
 <path d={image&&text?"M605 218H644V335H670 M605 645H644V535H670":"M605 218H670"} className="mm-flow mm-image-flow" markerEnd="url(#mmArrowPurple)"/>
 <rect x="670" y="245" width="260" height="370" rx="14" className="mm-detail-card mm-purple-card"/>
 <text x="800" y="272" textAnchor="middle" className="mm-node-title">Cross-Modal Fusion</text><text x="800" y="292" textAnchor="middle" className="mm-node-meta">{fusion==='cross-attention'?'Bidirectional cross-attention':fusion==='gated'?'Learned gated fusion':'Embedding concatenation'}</text>
 {fusion==='cross-attention'?<><rect x="690" y="315" width="220" height="94" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="339" textAnchor="middle" className="mm-node-kicker">IMAGE → TEXT ATTENTION</text><text x="800" y="365" textAnchor="middle" className="mm-node-title">Q = Eᵢ · K,V = Eₜ</text><path d="M720 380H880" className="mm-guide"/><text x="800" y="397" textAnchor="middle" className="mm-node-meta">Visual queries attend to words</text><rect x="690" y="425" width="220" height="94" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="449" textAnchor="middle" className="mm-node-kicker">TEXT → IMAGE ATTENTION</text><text x="800" y="475" textAnchor="middle" className="mm-node-title">Q = Eₜ · K,V = Eᵢ</text><path d="M720 490H880" className="mm-guide"/><text x="800" y="507" textAnchor="middle" className="mm-node-meta">Words attend to visual patches</text></>:fusion==='gated'?<><rect x="690" y="335" width="220" height="130" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="365" textAnchor="middle" className="mm-node-kicker">LEARNED GATES</text>{Array.from({length:8},(_,i)=><rect key={i} x={716+i*22} y="390" width="14" height={15+(i%3)*12} rx="3" className="mm-fusion-cell"/>) }<text x="800" y="447" textAnchor="middle" className="mm-node-meta">Modality weighting</text></>:<><rect x="690" y="335" width="220" height="130" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="365" textAnchor="middle" className="mm-node-kicker">TOKEN CONCATENATION</text>{Array.from({length:12},(_,i)=><rect key={i} x={710+i*15} y="390" width="11" height="27" rx="2" className={i%2?'mm-token-mark':'mm-patch-mark'}/>) }<text x="800" y="447" textAnchor="middle" className="mm-node-meta">Join modality sequences</text></>}
 <circle cx="800" cy="544" r="12" className="mm-fusion-plus"/><text x="800" y="549" textAnchor="middle" className="mm-node-title">+</text><text x="800" y="580" textAnchor="middle" className="mm-node-kicker">FUSED EMBEDDING</text>
 {Array.from({length:Math.min(15,Math.max(4,Math.round(dim/128)))},(_,i)=><rect key={i} x={800-Math.min(15,Math.max(4,Math.round(dim/128)))*8.5+i*17} y="590" width="12" height="12" rx="2" className="mm-fusion-cell"/>)}
 <text x="800" y="610" textAnchor="middle" className="mm-node-meta">Nf={sequence.toLocaleString()} · d={dim}</text>
 </g>}
{modalities>0&&<g className="mm-detail-backbone">
 <path d="M930 430H966" className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="966" y="95" width="258" height="545" rx="14" className="mm-detail-card mm-gold-card"/>
 <text x="1095" y="122" textAnchor="middle" className="mm-node-title">Shared Transformer</text><text x="1095" y="142" textAnchor="middle" className="mm-node-meta">Backbone · {layers} layers · d={dim}</text>
 {Array.from({length:Math.min(12,Math.max(2,Math.ceil(layers/4)))},(_,i)=><g key={i}><rect x="1000" y={165+i*31} width="190" height="23" rx="6" className={i%2?'mm-transformer-ffn':'mm-transformer-attn'}/><text x="1095" y={180+i*31} textAnchor="middle" className="mm-node-meta">{i%2?'Feed-Forward Network':'Multi-Head Self-Attention'}</text><text x="1197" y={180+i*31} textAnchor="end" className="mm-node-meta">{Math.min(layers,i*4+1)}</text></g>)}
 <text x="1095" y="555" textAnchor="middle" className="mm-node-kicker">RESIDUAL + NORMALIZATION</text><path d="M1000 570H1190" className="mm-guide"/><text x="1095" y="594" textAnchor="middle" className="mm-node-meta">Repeated transformer blocks</text>
 <path d="M1095 640V682" className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="985" y="685" width="220" height="58" rx="9" className="mm-inner-card mm-gold-card"/><text x="1095" y="709" textAnchor="middle" className="mm-node-kicker">POOLING / CLS / MEAN</text><text x="1095" y="729" textAnchor="middle" className="mm-node-meta">Shared representation h ∈ Rᵈ</text>
 </g>}
{modalities>0&&<g className="mm-detail-heads">
 <path d="M1205 714H1242V110M1242 110V785" className="mm-flow mm-joint-flow"/>
 {[
 {name:'Image Captioning',sub:'Decoder · T tokens',active:generate,color:'blue',y:75,out:'Generated caption',desc:'“A scene with objects…”'},
 {name:'Visual Question Answering',sub:'MLP · answer span',active:vqa,color:'green',y:220,out:'Answer',desc:'“Detected response”'},
 {name:'Image Classification',sub:'MLP · C classes',active:classify,color:'orange',y:365,out:'Class probabilities',desc:'Class A · 0.82'},
 {name:'Text–Image Retrieval',sub:'MLP · top-K ranking',active:retrieve&&image&&text,color:'red',y:510,out:'Top-K results',desc:'Rank 1 · Rank 2'},
 {name:'Multimodal Matching',sub:'MLP · similarity',active:matching,color:'blue',y:655,out:'Match score',desc:'0.87 · [0, 1]'}
 ].map((h,i)=><g key={h.name} className={'mm-detail-task '+(h.active?'is-active':'is-inactive')}>
 <path d={`M1242 ${h.y+42}H1270`} className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="1270" y={h.y} width="174" height="94" rx="10" className={`mm-task-card mm-task-${h.color}`}/>
 <text x="1357" y={h.y+22} textAnchor="middle" className="mm-node-kicker">{h.name}</text><text x="1357" y={h.y+43} textAnchor="middle" className="mm-node-meta">{h.sub}</text>
 {Array.from({length:6},(_,j)=><rect key={j} x={1300+j*20} y={h.y+58} width="14" height="20" rx="2" className="mm-head-neuron"/>)}
 <path d={`M1444 ${h.y+47}H1470`} className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="1470" y={h.y} width="174" height="94" rx="10" className={`mm-prediction-card mm-task-${h.color}`}/>
 <text x="1557" y={h.y+25} textAnchor="middle" className="mm-node-kicker">{h.out}</text><text x="1557" y={h.y+51} textAnchor="middle" className="mm-node-title">{h.active?h.desc:'Inactive'}</text><text x="1557" y={h.y+75} textAnchor="middle" className="mm-node-meta">{h.active?'Live output path':'Disabled head'}</text>
 </g>)}
 </g>}
<g transform="translate(18 820)"><rect width="1626" height="76" rx="10" className="mm-legend-panel"/>
 {['IMAGE PATH','TEXT PATH','FUSION MODULE','SHARED BACKBONE','TASK HEADS','OPTIONAL / POOLING'].map((t,i)=><g key={t} transform={`translate(${18+i*155} 20)`}><rect width="13" height="24" rx="2" className={['mm-legend-blue','mm-legend-green','mm-legend-purple','mm-legend-gold','mm-legend-orange','mm-legend-grey'][i]}/><text x="21" y="15" className="mm-node-meta">{t}</text></g>)}
 <text x="990" y="25" className="mm-node-meta">P = image patches · L = text tokens · d = hidden dimension · Nf = fused sequence length</text><text x="990" y="49" className="mm-node-meta">Solid arrows = data flow · Dashed arrows = optional operations · Diagram is illustrative</text>
</g>
</svg></div><div className="mm-canvas-legend"><span><i className="mm-legend-image"/>Vision stream</span><span><i className="mm-legend-text"/>Language stream</span><span><i className="mm-legend-joint"/>Shared representation</span><span className="mm-sync-note">Diagram updates as you configure.</span></div>
   </div>
   <aside className="mm-config-panel" onChange={()=>setAutoDemo(false)}><div className="mm-config-heading"><span className="mm-kicker">DESIGN CONTROLS</span><b>Configure the system</b><small>All changes apply immediately — no train or apply button.</small></div>
    <div className="mm-config-section"><div className="mm-section-title">01 / INPUT MODALITIES</div><label className={'mm-toggle-row '+(image?'selected':'')}><span><b>Image pathway</b><small>Visual perception stream</small></span><input type="checkbox" checked={image} onChange={e=>setImage(e.target.checked)}/></label><label className={'mm-toggle-row '+(text?'selected':'')}><span><b>Text pathway</b><small>Language understanding stream</small></span><input type="checkbox" checked={text} onChange={e=>setText(e.target.checked)}/></label></div>
    <div className="mm-config-section"><div className="mm-section-title">02 / ENCODER SETTINGS</div><label className="mm-field"><span>Vision encoder</span><select disabled={!image} value={vision} onChange={e=>setVision(e.target.value)}><option>ViT-B/16</option><option>ViT-L/14</option><option>Swin Transformer</option></select></label><label className="mm-field"><span>Image resolution</span><select disabled={!image} value={resolution} onChange={e=>setResolution(e.target.value)}><option value="224">224 × 224</option><option value="512">512 × 512</option><option value="1024">1024 × 1024</option></select></label><label className="mm-field"><span>Text encoder</span><select disabled={!text} value={language} onChange={e=>setLanguage(e.target.value)}><option>Transformer-base</option><option>Transformer-large</option><option>Decoder-only</option></select></label><label className="mm-field"><span>Text sequence <b>{tokens} tokens</b></span><input disabled={!text} type="range" min="64" max="2048" step="64" value={tokens} onChange={e=>setTokens(Number(e.target.value))}/><small>64 <i/> 2,048</small></label></div>
    <div className="mm-config-section"><div className="mm-section-title">03 / FUSION + BACKBONE</div><label className="mm-field"><span>Fusion strategy</span><select disabled={!modalities} value={fusion} onChange={e=>setFusion(e.target.value)}><option value="cross-attention">Cross-attention</option><option value="gated">Gated fusion</option><option value="concat">Token concatenation</option></select></label><label className="mm-field"><span>Transformer depth <b>{layers} layers</b></span><input disabled={!modalities} type="range" min="4" max="48" step="2" value={layers} onChange={e=>setLayers(Number(e.target.value))}/></label><label className="mm-field"><span>Hidden dimension</span><select disabled={!modalities} value={dim} onChange={e=>setDim(Number(e.target.value))}><option value="512">512</option><option value="768">768</option><option value="1024">1,024</option><option value="2048">2,048</option></select></label></div>
    <div className="mm-config-section"><div className="mm-section-title">04 / OUTPUT HEADS</div><label className="mm-toggle-row"><span><b>Visual question answering</b><small>Question-conditioned answer</small></span><input type="checkbox" checked={vqa} onChange={e=>setVqa(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Multimodal matching</b><small>Joint representation similarity</small></span><input type="checkbox" checked={matching} onChange={e=>setMatching(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Image classification</b><small>Class prediction logits</small></span><input type="checkbox" checked={classify} onChange={e=>setClassify(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Text generation</b><small>Autoregressive token output</small></span><input type="checkbox" checked={generate} onChange={e=>setGenerate(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Cross-modal retrieval</b><small>Image–text similarity</small></span><input type="checkbox" checked={retrieve} onChange={e=>setRetrieve(e.target.checked)}/></label></div>
   </aside>
  </div>
  <div className="mm-inspector"><div className="mm-inspector-heading"><div><span className="mm-kicker">LIVE SYSTEM INSPECTOR</span><b>Configuration impact</b></div><span className="mm-live-status">● AUTO-UPDATED</span></div><div className="mm-metric-grid"><div><small>ACTIVE MODALITIES</small><b>{modalities} / 2</b><span>{modalities===2?'Image + language':modalities===1?'Single modality':'No active input'}</span></div><div><small>COMBINED TOKENS</small><b>{sequence.toLocaleString()}</b><span>Illustrative sequence length</span></div><div><small>TRANSFORMER DEPTH</small><b>{modalities?layers:0} <i>layers</i></b><span>{dim.toLocaleString()} hidden dimensions</span></div><div><small>ACTIVE TASK HEADS</small><b>{heads} / 5</b><span>Selected output branches</span></div></div>
   <div className="mm-inspector-bottom"><div><span>ATTENTION COST PROXY</span><b>{modalities?compute.toLocaleString():'—'} <small>normalized units</small></b><p>Comparative N² × layers × hidden-dimension proxy; not measured FLOPs.</p></div><div><span>BACKBONE PARAMETER PROXY</span><b>{modalities?params:'—'} <small>M parameters</small></b><p>Approximation: 12 × layers × hidden-dimension². Excludes encoders and heads.</p></div></div>
   <div className="mm-design-readout"><span>DESIGN READOUT</span><p>{!modalities?'Both input pathways are disabled. Enable image or text to restore data flow.':!heads?'The shared representation is configured, but no task output is active. Enable an output head.':retrieve&&(!image||!text)?'Retrieval is selected but requires both image and text inputs. Enable both pathways to activate retrieval.':fusion==='cross-attention'&&modalities===2?'Both modalities exchange contextual information through cross-attention before shared transformer processing.':fusion==='gated'?'A gating stage weights each active modality representation before the shared backbone.':fusion==='concat'?'Active modality sequences are concatenated; the transformer learns interactions over the combined context.':'A single modality flows through the shared backbone; cross-modal interaction requires both inputs.'}</p></div>
   <div className="mm-formula"><span>CONCEPTUAL DATA PATH</span><code>Yₖ = Hₖ ( Tₗ ( F ( Eᵢ(I), Eₜ(X) ) ) )</code><small>Encoder → fusion → shared transformer → task head. Disabled branches are removed from the active design.</small></div>
  </div><footer className="mm-workbench-foot"><span>INTERACTIVE ARCHITECTURE MODEL · NOT AN INFERENCE RUNTIME</span><span>Diagram and estimates recalculate locally as controls change.</span></footer>
 </section>;
}

const designBlueprints = [
 {id:'system-design',category:'SYSTEM ARCHITECTURE',title:'System Design Fundamentals',description:'Design scalable, reliable services by understanding core architecture decisions and trade-offs.',tags:['Scalability','Load balancing','Caching'],level:'FOUNDATION',url:'https://github.com/donnemartin/system-design-primer'},
 {id:'distributed-systems',category:'SYSTEM ARCHITECTURE',title:'Distributed Systems',description:'Explore consistency, replication, consensus, fault tolerance and coordination across machines.',tags:['CAP theorem','Consensus','Replication'],level:'ADVANCED',url:'https://github.com/donnemartin/system-design-primer'},
 {id:'microservices',category:'SYSTEM ARCHITECTURE',title:'Microservices Architecture',description:'Structure independently deployable services and understand communication and resilience patterns.',tags:['API Gateway','Service mesh','Events'],level:'INTERMEDIATE',url:'https://microservices.io/'},
 {id:'ai-systems',category:'AI & ML ARCHITECTURE',title:'AI Application Architecture',description:'Understand the components behind production AI applications, model integration and inference.',tags:['LLMs','Inference','Model serving'],level:'INTERMEDIATE',url:'https://huggingface.co/docs'},
 {id:'rag-systems',category:'AI & ML ARCHITECTURE',title:'Retrieval-Augmented Generation',description:'Design knowledge-grounded AI systems with ingestion, embeddings, retrieval and generation.',tags:['Embeddings','Vector search','RAG'],level:'ADVANCED',url:'https://docs.langchain.com/'},
 {id:'cloud-native',category:'CLOUD & INFRASTRUCTURE',title:'Cloud Native Architecture',description:'Explore containers, orchestration, resilient infrastructure and cloud-native application patterns.',tags:['Kubernetes','Containers','Cloud'],level:'INTERMEDIATE',url:'https://kubernetes.io/docs/concepts/'},
 {id:'database-design',category:'DATABASE DESIGN',title:'Database Architecture',description:'Understand data modelling, indexing, replication, partitioning and storage design decisions.',tags:['SQL','NoSQL','Sharding'],level:'FOUNDATION',url:'https://www.postgresql.org/docs/'},
 {id:'platform-engineering',category:'DEVOPS & PLATFORM',title:'Platform Engineering',description:'Design internal developer platforms, automated delivery workflows and observable infrastructure.',tags:['CI/CD','IaC','Observability'],level:'ADVANCED',url:'https://platformengineering.org/'},
 {id:'multimodal-ai-pipeline',category:'AI & ML ARCHITECTURE',title:'Multimodal AI Pipeline Architecture',description:'Design a unified image-and-text system with modality-specific encoders, cross-modal fusion, a shared transformer backbone and task-specific prediction heads.',tags:['Vision encoder','Text encoder','Cross-modal fusion','Multimodal transformer'],level:'ADVANCED',url:'https://arxiv.org/abs/2303.15343'},
 {id:'security-architecture',category:'SECURITY ARCHITECTURE',title:'Security Architecture',description:'Explore zero-trust principles, identity, threat modelling and secure application design.',tags:['Zero Trust','IAM','Threat modelling'],level:'ADVANCED',url:'https://owasp.org/www-project-application-security-verification-standard/'}
];
function DesignBlueprints(){
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('ALL');
 const [expandedBlueprint,setExpandedBlueprint]=useState<string|null>(null);
 const categories=['ALL',...Array.from(new Set(designBlueprints.map(item=>item.category)))];
 const filtered=designBlueprints.filter(item=>(category==='ALL'||item.category===category)&&(item.title+' '+item.description+' '+item.category+' '+item.tags.join(' ')).toLowerCase().includes(query.toLowerCase().trim()));
 return <main className="page container blueprints-page">
  <PageIntro eyebrow="THE ENGINEERING DESIGN LIBRARY" title={<>Design the systems<br/><span className="gradient-text">behind the future.</span></>} desc="Explore architecture patterns, engineering blueprints and technical design principles. Understand how modern systems are structured, connected, deployed and scaled."/>
  <section className="blueprints-intro-strip"><div><span>CURATED COLLECTION</span><b>{designBlueprints.length} BLUEPRINTS</b></div><div><span>ENGINEERING DOMAINS</span><b>{categories.length-1} DOMAINS</b></div><div><span>DESIGN PHILOSOPHY</span><b>THINK / DESIGN / BUILD</b></div></section>
  <div className="blueprints-toolbar">
   <label className="blueprints-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search blueprints, systems and technologies..." aria-label="Search design blueprints"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label>
   <select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter blueprints by category">{categories.map(item=><option key={item} value={item}>{item==='ALL'?'All blueprints':item}</option>)}</select>
  </div>
  <div className="blueprints-results-line"><span>{filtered.length} BLUEPRINTS / {category==='ALL'?'ALL DOMAINS':category}</span><span>ENGINEERING REFERENCE LIBRARY</span></div>
  {filtered.length>0?<div className="blueprints-grid">{filtered.map((item,index)=><article className={'blueprint-card '+(expandedBlueprint===item.id?'is-expanded':'')} key={item.id}>
   <div className="blueprint-card-top"><span className="blueprint-icon">{['◈','⌘','⬡','✳','◉','☁','▤','⌁','⬢'][index%9]}</span><span className="blueprint-index">DESIGN / {String(index+1).padStart(2,'0')}</span></div>
   <div className="blueprint-category">{item.category}</div><h2>{item.title}</h2><p>{item.description}</p>
   <div className="blueprint-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
   <div className="blueprint-card-bottom"><span>{item.level}</span><div className="blueprint-card-actions">{['system-design','distributed-systems','microservices','ai-systems','rag-systems','cloud-native','database-design','platform-engineering','security-architecture','multimodal-ai-pipeline'].includes(item.id)&&<button className="blueprint-expand-toggle" type="button" aria-expanded={expandedBlueprint===item.id} aria-controls={item.id+'-simulator-panel'} onClick={()=>setExpandedBlueprint(current=>current===item.id?null:item.id)}>{expandedBlueprint===item.id?'Close simulator':'Open interactive simulator'} <span>{expandedBlueprint===item.id?'−':'＋'}</span></button>}<a href={item.url} target="_blank" rel="noreferrer">Explore reference <ArrowUpRight size={15}/></a></div></div>
   {item.id==='system-design'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="system-design-simulator-panel"><SystemDesignSimulator/></div>}{item.id==='distributed-systems'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="distributed-systems-simulator-panel"><DistributedSystemsSimulator/></div>}{item.id==='microservices'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="microservices-simulator-panel"><MicroservicesSimulator/></div>}{item.id==='ai-systems'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="ai-systems-simulator-panel"><AIApplicationArchitectureSimulator/></div>}{item.id==='rag-systems'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="rag-systems-simulator-panel"><RAGArchitectureSimulator/></div>}{item.id==='cloud-native'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="cloud-native-simulator-panel"><CloudNativeArchitectureSimulator/></div>}{item.id==='database-design'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="database-design-simulator-panel"><DatabaseArchitectureSimulator/></div>}{item.id==='platform-engineering'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="platform-engineering-simulator-panel"><PlatformEngineeringSimulator/></div>}{item.id==='security-architecture'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="security-architecture-simulator-panel"><SecurityArchitectureSimulator/></div>}{item.id==='multimodal-ai-pipeline'&&expandedBlueprint===item.id&&<div className="blueprint-expanded-content" id="multimodal-ai-pipeline-simulator-panel"><MultimodalAIPipelineSimulator/></div>}
  </article>)}</div>:<div className="empty-state">No blueprints match your search. Try another keyword or category.</div>}
  <section className="blueprints-reading-note"><Eyebrow>THINK BEYOND THE COMPONENTS</Eyebrow><h2>Don't just understand systems.<br/><span className="gradient-text">Learn to architect them.</span></h2><p>Study architectural decisions, understand trade-offs, identify system constraints and translate technical ideas into practical engineering designs.</p></section>
 </main>;
}

type LabDomain = 'AI' | 'Machine Learning' | 'Neural Networks' | 'Quantum Computing';
type LabDefinition = {
 id:number; domain:LabDomain; title:string; level:'FOUNDATION'|'INTERMEDIATE'|'ADVANCED';
 summary:string; formula:string; problem:string; solution:string; takeaway:string;
 variable:string; min:number; max:number; step:number; initial:number; unit:string;
 xMin:number; xMax:number; xLabel:string; yLabel:string; kind:string;
};
const labLibrary:LabDefinition[] = [
 {id:1,domain:'AI',title:'Softmax temperature and token probabilities',level:'FOUNDATION',summary:'See how raw model scores become a probability distribution and how temperature changes confidence.',formula:'P(tokenᵢ) = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)',problem:'A language model produces scores, not probabilities. Applications need a principled way to turn scores into a distribution before sampling a response.',solution:'Softmax exponentiates and normalises the scores so probabilities add to one. For this graph, the two-class case simplifies to a sigmoid of the logit difference divided by temperature. Low T sharpens the distribution; high T spreads it out.',takeaway:'Temperature changes the sampling distribution, not the model weights or the underlying logits.',variable:'Sampling temperature T',min:.2,max:2.5,step:.05,initial:1,unit:'×',xMin:-6,xMax:6,xLabel:'Logit difference',yLabel:'Token probability',kind:'softmax'},
 {id:2,domain:'AI',title:'Scaled dot-product attention',level:'INTERMEDIATE',summary:'Explore how a query focuses on relevant token positions through attention scores.',formula:'aᵢ = exp(zᵢ)/Σⱼ exp(zⱼ);  zᵢ = −(i−μ)²/(2σ²)',problem:'A sequence model must decide which earlier tokens matter when processing the current token.',solution:'A real attention head forms query-key dot products, divides by √dₖ, applies softmax across keys, then uses those weights to combine value vectors. This lab isolates the weighting step with a transparent positional toy score zᵢ = −(i−μ)²/(2σ²); it is not a full Q/K/V tensor implementation.',takeaway:'Attention weights sum to one across keys. Here, proximity stands in for query-key compatibility so you can inspect the normalisation step.',variable:'Focus position',min:0,max:12,step:.25,initial:6,unit:'token',xMin:0,xMax:12,xLabel:'Key position',yLabel:'Attention weight',kind:'attention'},
 {id:3,domain:'AI',title:'Cross-entropy and prediction confidence',level:'FOUNDATION',summary:'Measure how the loss changes as a classifier assigns more probability to the correct answer.',formula:'L = −w · log(pₜᵣᵤₑ)',problem:'Training needs a numerical penalty when a model is confidently wrong or uncertain about the correct class.',solution:'Cross-entropy takes the negative logarithm of the probability assigned to the true class. A small true-class probability creates a large loss and a strong learning signal.',takeaway:'The logarithm makes confident mistakes much more costly than mildly uncertain predictions.',variable:'Class weight w',min:.5,max:3,step:.05,initial:1,unit:'×',xMin:.01,xMax:.99,xLabel:'Probability assigned to true class',yLabel:'Cross-entropy loss',kind:'crossentropy'},
 {id:4,domain:'AI',title:'Sampling entropy versus temperature',level:'INTERMEDIATE',summary:'Quantify how predictable or diverse next-token sampling becomes as temperature changes.',formula:'H(P) = −Σᵢ Pᵢ log₂ Pᵢ',problem:'A text-generation system must balance predictable output with useful variation.',solution:'Entropy measures uncertainty in the output distribution. The plotted curve recalculates softmax probabilities at each temperature and sums their information content.',takeaway:'Higher entropy means a less predictable distribution; it does not automatically mean better text.',variable:'Logit spread',min:.5,max:4,step:.1,initial:2,unit:'×',xMin:.2,xMax:3,xLabel:'Temperature',yLabel:'Entropy (bits)',kind:'entropy'},
 {id:5,domain:'AI',title:'Transformer positional encoding',level:'INTERMEDIATE',summary:'Visualise the sinusoidal signals that let a transformer represent token positions.',formula:'PE(pos,2i)=sin(pos / 10000^(2i/d));  PE(pos,2i+1)=cos(pos / 10000^(2i/d))',problem:'Attention alone does not inherently tell a model which token came first or how far apart two tokens are.',solution:'Position-dependent sine and cosine waves are added to token representations. This graph shows one sine component at a time, with the slider changing its frequency scale; a full positional vector contains paired sine and cosine components across many frequencies.',takeaway:'This is one sinusoidal component, not the complete positional-encoding vector. Multiple paired frequencies provide richer position cues.',variable:'Frequency scale',min:.4,max:2.5,step:.05,initial:1,unit:'×',xMin:0,xMax:64,xLabel:'Token position',yLabel:'Encoding component',kind:'position'},
 {id:6,domain:'AI',title:'Residual connections in deep models',level:'INTERMEDIATE',summary:'Compare a direct signal path with a learned residual branch.',formula:'y = x + F(x)',problem:'Very deep networks can be difficult to optimise because useful information and gradients must pass through many transformations.',solution:'A residual connection adds the input directly to a learned transformation. In this toy graph, the residual branch is F(x)=a·tanh(x), where the slider controls a; the identity route remains unchanged.',takeaway:'Residual paths make it easier for a block to learn a refinement instead of rebuilding the whole representation.',variable:'Residual branch scale',min:0,max:2,step:.05,initial:1,unit:'×',xMin:-4,xMax:4,xLabel:'Block input x',yLabel:'Block output y',kind:'residual'},
 {id:7,domain:'AI',title:'Top-p nucleus sampling',level:'INTERMEDIATE',summary:'Estimate how the candidate token set changes when the cumulative probability threshold moves.',formula:'Vₚ = smallest sorted token set with Σᵢ∈Vₚ P(tokenᵢ) ≥ p',problem:'Sampling from every token can include extremely unlikely options, while keeping only one option can make output repetitive.',solution:'Nucleus sampling sorts tokens by probability and retains the smallest set whose cumulative mass reaches p. The slider changes the threshold and the graph estimates retained candidate count for a compact illustrative distribution.',takeaway:'Top-p adapts the candidate set to the shape of the probability distribution.',variable:'Distribution concentration',min:.5,max:2.5,step:.05,initial:1,unit:'×',xMin:.5,xMax:1,xLabel:'Top-p threshold',yLabel:'Retained candidates',kind:'nucleus'},
 {id:8,domain:'AI',title:'KL divergence between model distributions',level:'ADVANCED',summary:'Measure how much one probability distribution differs from a reference distribution.',formula:'Dₖₗ(P ∥ Q) = Σᵢ P(i) log(P(i) / Q(i))',problem:'A model may drift from a reference policy, teacher model or target distribution during training and adaptation.',solution:'KL divergence compares probability mass assigned by P with the mass assigned by Q. It provides a directional measure of distribution mismatch.',takeaway:'KL divergence is not symmetric: Dₖₗ(P∥Q) generally differs from Dₖₗ(Q∥P).',variable:'Reference probability q',min:.05,max:.95,step:.01,initial:.35,unit:'',xMin:.01,xMax:.99,xLabel:'P(class 1)',yLabel:'KL divergence (nats)',kind:'kl'},
 {id:9,domain:'AI',title:'Embedding cosine similarity',level:'FOUNDATION',summary:'See how the angle between two embedding vectors relates to semantic similarity.',formula:'cos(θ) = (a · b) / (||a|| ||b||)',problem:'Search systems need to rank documents or passages by how closely their vector representations match a query.',solution:'Cosine similarity compares vector direction rather than raw magnitude. Similar directions produce values near one; orthogonal vectors produce zero.',takeaway:'Cosine similarity is useful for retrieval, but its meaning depends on how embeddings were trained.',variable:'Angular offset',min:0,max:60,step:1,initial:0,unit:'°',xMin:0,xMax:180,xLabel:'Angle between vectors',yLabel:'Cosine similarity',kind:'cosine'},
 {id:10,domain:'AI',title:'RAG retrieval threshold and F1 score',level:'ADVANCED',summary:'Explore the precision-recall trade-off when deciding which retrieved passages enter a generated answer.',formula:'Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = 2PR/(P+R)',problem:'Retrieval-augmented generation can miss useful evidence or include irrelevant passages.',solution:'A similarity threshold controls which passages are retrieved. Precision measures relevance among retrieved items; recall measures how much relevant evidence was found. This graph uses smooth synthetic precision and recall curves to illustrate their trade-off; it is not a measured dataset or retrieval benchmark. F1 summarises their balance.',takeaway:'The displayed F1 is an illustrative model, not a benchmark result. In a real RAG system, calculate precision and recall from labelled retrieval outcomes at each threshold.',variable:'Retrieval noise',min:.1,max:2,step:.05,initial:.8,unit:'×',xMin:0,xMax:1,xLabel:'Similarity threshold',yLabel:'Illustrative F1 score',kind:'rag'},
 {id:11,domain:'Machine Learning',title:'Linear regression and the fitted line',level:'FOUNDATION',summary:'Adjust a regression slope and inspect how a straight-line model maps inputs to predictions.',formula:'ŷ = wx + b;   L(w,b) = (1/n)Σᵢ(ŷᵢ − yᵢ)²',problem:'Teams need a simple, interpretable baseline for forecasting values such as demand, cost or delivery time.',solution:'Linear regression chooses parameters that minimise squared prediction errors. The slope controls how quickly the prediction changes with the input.',takeaway:'A straight line is a useful baseline when the relationship is approximately linear.',variable:'Slope w',min:0,max:3,step:.05,initial:1.2,unit:'',xMin:0,xMax:10,xLabel:'Input feature x',yLabel:'Predicted value ŷ',kind:'linear'},
 {id:12,domain:'Machine Learning',title:'Gradient descent convergence',level:'FOUNDATION',summary:'Change the learning rate and see how quickly a convex objective approaches its minimum.',formula:'wₜ₊₁ = wₜ − η∇L(wₜ);   L(w) = (w−2)²',problem:'A model may learn too slowly with tiny parameter updates or become unstable with excessively large updates.',solution:'Gradient descent moves parameters opposite the loss gradient. On this one-dimensional quadratic, the plotted loss is computed from repeated exact updates.',takeaway:'The learning rate controls optimisation speed and stability; this convex example has a stable range of 0 < η < 1.',variable:'Learning rate η',min:.01,max:.45,step:.01,initial:.15,unit:'',xMin:0,xMax:30,xLabel:'Update step',yLabel:'Loss',kind:'gradient'},
 {id:13,domain:'Machine Learning',title:'L1 regularisation and sparse weights',level:'INTERMEDIATE',summary:'See how a regularisation penalty changes the objective as model weights grow.',formula:'J(w) = w² + λ|w|  (quadratic fit + L1 penalty)',problem:'A model with too many large coefficients can fit noise and generalise poorly to new examples.',solution:'This graph plots the objective J(w)=w²+λ|w| for each candidate weight; it does not run an optimiser. In training, minimising the L1-penalised objective can drive fitted coefficients exactly to zero, producing a sparse model. L2 is a related smooth penalty, but is not plotted here.',takeaway:'Regularisation trades a little training fit for a model that may generalise better.',variable:'Regularisation strength λ',min:0,max:2,step:.05,initial:.5,unit:'',xMin:-3,xMax:3,xLabel:'Model weight w',yLabel:'Penalised objective',kind:'regularization'},
 {id:14,domain:'Machine Learning',title:'Logistic regression probability curve',level:'FOUNDATION',summary:'Turn a linear score into a probability for a binary classification decision.',formula:'P(y=1|x) = σ(wx+b) = 1/(1+e^(−(wx+b)))',problem:'A binary classifier needs a calibrated probability-like output rather than an unbounded linear score.',solution:'The sigmoid maps a real-valued score into the interval (0,1). This one-feature illustration sets the intercept b=0 and varies the coefficient magnitude w; a decision threshold can then convert probability into a class label.',takeaway:'The probability curve is smooth; changing its slope changes how sharply the model separates classes.',variable:'Coefficient magnitude',min:.2,max:3,step:.05,initial:1.2,unit:'×',xMin:-6,xMax:6,xLabel:'Feature value x',yLabel:'P(class 1)',kind:'logistic'},
 {id:15,domain:'Machine Learning',title:'K-nearest neighbours and local voting',level:'INTERMEDIATE',summary:'Explore how neighbourhood sharpness changes a distance-based class confidence.',formula:'ŷ(x) = mode{yᵢ : xᵢ ∈ Nₖ(x)}',problem:'A simple classifier must assign a label to a new point using nearby labelled examples.',solution:'KNN finds the k closest training points and aggregates their labels. This simplified distance curve illustrates how local confidence can fade as a query moves away from a cluster.',takeaway:'Small neighbourhoods are sensitive to noise; larger neighbourhoods smooth local decisions.',variable:'Neighbourhood sharpness',min:.5,max:4,step:.1,initial:2,unit:'×',xMin:0,xMax:6,xLabel:'Distance from a class cluster',yLabel:'Illustrative class confidence',kind:'knn'},
 {id:16,domain:'Machine Learning',title:'Decision-tree Gini impurity',level:'FOUNDATION',summary:'Calculate how mixed a node is as class proportions change.',formula:'Gini = 1 − Σₖ pₖ²',problem:'A decision tree needs a way to choose splits that make the resulting groups more class-pure.',solution:'Gini impurity is zero when a node contains one class only and increases as classes become more evenly mixed. This graph varies the first-class share and assumes the remaining probability is split equally among the other classes; real nodes can have unequal proportions.',takeaway:'A tree prefers splits that reduce the weighted impurity of their child nodes.',variable:'Number of classes',min:2,max:6,step:1,initial:2,unit:'classes',xMin:0,xMax:1,xLabel:'Share of the first class',yLabel:'Gini impurity',kind:'gini'},
 {id:17,domain:'Machine Learning',title:'Support-vector machine hinge loss',level:'INTERMEDIATE',summary:'Inspect the penalty applied to examples inside or beyond a classification margin.',formula:'L(m) = C · max(0, 1 − m),  m = y·f(x)',problem:'A classifier should not only separate classes; it should also maintain a useful margin around the decision boundary.',solution:'Hinge loss is zero for correctly classified examples beyond the margin and grows linearly when the margin constraint is violated.',takeaway:'The parameter C balances margin violations against the preference for a wider, simpler separator.',variable:'Penalty C',min:.1,max:4,step:.1,initial:1,unit:'×',xMin:-2,xMax:2,xLabel:'Signed margin y·f(x)',yLabel:'Hinge objective',kind:'hinge'},
 {id:18,domain:'Machine Learning',title:'PCA explained variance',level:'INTERMEDIATE',summary:'Estimate how much data variation is captured as more principal components are kept.',formula:'Explained variance ratioᵢ = λᵢ / Σⱼ λⱼ',problem:'High-dimensional data is expensive to store and visualise, but reducing dimensions can discard useful information.',solution:'Principal component analysis orders orthogonal directions by their variance. This graph uses a synthetic exponentially decaying eigenvalue spectrum; the cumulative curve shows the fraction retained after keeping k components. Real data has to supply its own eigenvalues.',takeaway:'Choose dimensionality by balancing compact representation with the information needed for the task.',variable:'Eigenvalue decay',min:.1,max:1.2,step:.05,initial:.45,unit:'',xMin:1,xMax:10,xLabel:'Components retained',yLabel:'Cumulative explained variance',kind:'pca'},
 {id:19,domain:'Machine Learning',title:'Naive Bayes and posterior probability',level:'FOUNDATION',summary:'Update a prior belief as evidence becomes more or less likely under a class.',formula:'P(C|E) = LR·P(C) / [LR·P(C) + 1−P(C)]  (LR = P(E|C)/P(E|¬C))',problem:'Spam filters and lightweight classifiers must combine prior class rates with evidence from observed features.',solution:'Bayes’ rule combines the prior with the likelihood ratio LR = P(E|C)/P(E|¬C). Dividing LR·prior by LR·prior + (1−prior) gives the posterior. The graph varies LR on the horizontal axis and the slider changes the prior.',takeaway:'A likelihood ratio above one supports the class; below one argues against it. The posterior also depends on the prior prevalence.',variable:'Prior probability',min:.05,max:.95,step:.01,initial:.5,unit:'',xMin:0,xMax:10,xLabel:'Evidence likelihood ratio',yLabel:'Posterior probability',kind:'bayes'},
 {id:20,domain:'Machine Learning',title:'Bias-variance trade-off',level:'ADVANCED',summary:'Visualise why an overly simple or overly complex model can both perform poorly on new data.',formula:'E[test error] ≈ Bias² + Variance + Irreducible noise',problem:'Training error often falls as a model gets more complex, but test performance may eventually become worse.',solution:'A simple model can underfit and have high bias; a very flexible model can fit sample noise and have high variance. Their sum plus irreducible noise approximates expected test error.',takeaway:'Model selection should use validation evidence, not training error alone.',variable:'Noise level',min:.05,max:1,step:.05,initial:.35,unit:'×',xMin:0,xMax:10,xLabel:'Model complexity',yLabel:'Illustrative expected test error',kind:'biasvariance'},
 {id:21,domain:'Neural Networks',title:'Perceptron threshold and decision',level:'FOUNDATION',summary:'Move a threshold and observe how a simple artificial neuron switches its output.',formula:'ŷ = 1 if w·x+b ≥ 0, otherwise 0',problem:'A basic neural unit must turn a weighted sum of input features into a discrete decision.',solution:'The perceptron compares a one-dimensional weighted input with a threshold and emits one of two classes. This graph treats the horizontal axis as the already-computed weighted input w·x and the slider as the threshold −b; it is a one-dimensional view of a linear decision boundary.',takeaway:'A single perceptron creates a linear decision boundary and cannot solve every non-linear pattern.',variable:'Decision threshold',min:-2,max:2,step:.05,initial:0,unit:'',xMin:-4,xMax:4,xLabel:'Weighted input',yLabel:'Neuron output',kind:'perceptron'},
 {id:22,domain:'Neural Networks',title:'Leaky ReLU activation',level:'FOUNDATION',summary:'Compare the positive and negative response of a neuron with a controllable negative slope.',formula:'f(x) = max(0,x) + α·min(0,x)',problem:'A neural network needs non-linearity, but a zero gradient for every negative input can stop some ReLU units from learning.',solution:'Leaky ReLU keeps a small negative-side slope, allowing a gradient to pass for negative inputs.',takeaway:'Activation choice changes gradient flow and representation; no single activation is best for every architecture.',variable:'Negative slope α',min:0,max:1,step:.02,initial:.1,unit:'',xMin:-4,xMax:4,xLabel:'Neuron input x',yLabel:'Activation output',kind:'leakyrelu'},
 {id:23,domain:'Neural Networks',title:'Vanishing gradients across depth',level:'INTERMEDIATE',summary:'See how repeated derivatives shrink as a gradient travels through many layers.',formula:'gₗ = g₀ · rᴸ',problem:'Early layers of a deep network may receive extremely small updates when gradients repeatedly multiply by values below one.',solution:'The plot raises a per-layer gradient-retention factor to the network depth. Small changes in that factor compound exponentially.',takeaway:'Residual paths, suitable activations, normalisation and careful initialisation help maintain trainable signal paths.',variable:'Per-layer gradient retention r',min:.5,max:.999,step:.005,initial:.9,unit:'',xMin:0,xMax:40,xLabel:'Layers traversed',yLabel:'Gradient magnitude (relative)',kind:'vanishing'},
 {id:24,domain:'Neural Networks',title:'Gradient clipping',level:'INTERMEDIATE',summary:'See how norm clipping limits an unusually large gradient before an update.',formula:'g_clipped = g · min(1, τ / ||g||)',problem:'Exploding gradients can produce excessively large parameter updates and destabilise recurrent or deep models.',solution:'Global norm clipping rescales a gradient only when its norm exceeds threshold τ, preserving its direction while limiting magnitude.',takeaway:'Clipping limits update size; it does not fix every cause of unstable optimisation.',variable:'Clip threshold τ',min:.5,max:5,step:.1,initial:2,unit:'',xMin:0,xMax:10,xLabel:'Raw gradient norm',yLabel:'Clipped gradient norm',kind:'clip'},
 {id:25,domain:'Neural Networks',title:'1D convolution and edge detection',level:'INTERMEDIATE',summary:'Explore how a local kernel responds to changes in a one-dimensional signal.',formula:'y[n] = Σₖ x[n−k] · h[k]',problem:'Vision and signal models need to detect local structures such as edges, textures and short patterns.',solution:'This lab applies a discrete three-tap edge kernel [−1, 0, 1] to a sampled sine signal. Each output is the weighted sum of neighbouring samples, divided by the sample spacing to make the derivative-like response interpretable. The gain slider scales the kernel.',takeaway:'A derivative-like kernel responds to local changes rather than absolute signal level; the same weights are reused at every position.',variable:'Kernel gain',min:.1,max:2,step:.05,initial:1,unit:'×',xMin:0,xMax:12.56,xLabel:'Signal position',yLabel:'Filter response',kind:'convolution'},
 {id:26,domain:'Neural Networks',title:'Max pooling and spatial reduction',level:'FOUNDATION',summary:'See how a local maximum operation preserves strong activations while reducing resolution.',formula:'yⱼ = max{xᵢ : i ∈ pooling window j}',problem:'Feature maps can be large, making later layers expensive and overly sensitive to small position changes.',solution:'At each plotted position, the lab samples the feature map inside a local window centred there and returns the largest activation. Increasing the window width gives the operation more neighbouring values to compare. This is a sliding-window illustration; conventional pooling often uses non-overlapping windows and a stride.',takeaway:'Max pooling preserves the strongest local response while discarding some positional detail; window size and stride determine the reduction.',variable:'Pooling window width',min:.25,max:2.5,step:.05,initial:1,unit:'×',xMin:0,xMax:12.56,xLabel:'Feature-map position',yLabel:'Pooled activation',kind:'pooling'},
 {id:27,domain:'Neural Networks',title:'Dropout and expected active units',level:'FOUNDATION',summary:'Estimate how many neurons remain active during a dropout training pass.',formula:'E[active units] = N(1 − p)',problem:'Large networks can co-adapt too strongly to particular training examples and overfit.',solution:'Dropout independently disables units with probability p during training. The expected active count is the layer width multiplied by the keep probability.',takeaway:'Dropout is a training-time regulariser; inference normally uses the full network with scaled activations.',variable:'Layer width N',min:16,max:128,step:1,initial:64,unit:'units',xMin:0,xMax:.9,xLabel:'Dropout probability p',yLabel:'Expected active units',kind:'dropout'},
 {id:28,domain:'Neural Networks',title:'Batch normalisation',level:'INTERMEDIATE',summary:'Inspect how scale and offset transform a normalised activation.',formula:'x̂ = (x−μ)/√(σ²+ε);  y = γx̂ + β  (β=0 in graph)',problem:'Changing activation distributions during training can make optimisation sensitive to parameter updates.',solution:'Batch normalisation standardises activations using batch statistics, then learns a scale γ and shift β so the network can retain useful representations.',takeaway:'The illustration shows the affine transform after standardisation; batch statistics and running estimates matter in actual training.',variable:'Learned scale γ',min:.5,max:2.5,step:.05,initial:1,unit:'×',xMin:-3,xMax:3,xLabel:'Standardised activation',yLabel:'Normalised output',kind:'batchnorm'},
 {id:29,domain:'Neural Networks',title:'LSTM forget gate and memory retention',level:'ADVANCED',summary:'Explore how a forget gate controls how much cell-state information remains over time.',formula:'cₜ = fₜ ⊙ cₜ₋₁ + iₜ ⊙ c̃ₜ',problem:'A sequence model must retain relevant long-term information while discarding details that are no longer useful.',solution:'The forget gate fₜ scales the previous cell state. This graph holds the gate value constant at f for every time step and assumes no new input is added, so the retained fraction is fᵗ. A real LSTM has time-varying gates and input updates.',takeaway:'The gate is learned from data; this curve isolates its retention effect for intuition.',variable:'Forget-gate value f',min:.5,max:1,step:.01,initial:.95,unit:'',xMin:0,xMax:30,xLabel:'Time steps',yLabel:'Remaining memory fraction',kind:'lstm'},
 {id:30,domain:'Neural Networks',title:'Self-attention across sequence positions',level:'ADVANCED',summary:'Move a query location and see which key positions receive the strongest attention.',formula:'αᵢⱼ = softmaxⱼ(sᵢⱼ);  toy score sᵢⱼ = −(j−i)²/(2σ²)',problem:'A sequence model needs a context-dependent way to combine information from different token positions.',solution:'Attention scores are normalised across keys for a fixed query. This graph uses a Gaussian positional score sᵢⱼ=−(j−i)²/(2σ²) as a transparent locality example; production attention learns scores from query-key vectors.',takeaway:'Attention weights depend on the current query and are normalised across the keys it can attend to.',variable:'Query position',min:0,max:12,step:.25,initial:6,unit:'token',xMin:0,xMax:12,xLabel:'Key position',yLabel:'Illustrative attention weight',kind:'selfattention'},
 {id:31,domain:'Quantum Computing',title:'Born rule and qubit measurement',level:'FOUNDATION',summary:'Change a qubit rotation angle and calculate the chance of measuring zero or one.',formula:'|ψ⟩ = cos((θ+δ)/2)|0⟩ + sin((θ+δ)/2)|1⟩;  P(1)=sin²((θ+δ)/2)',problem:'Quantum states contain amplitudes, but a measuring device returns classical outcomes.',solution:'The Born rule squares the magnitude of each amplitude to obtain the probability of its measurement outcome.',takeaway:'Probabilities sum to one, but an individual measurement samples only one outcome.',variable:'State-angle offset δ',min:-60,max:60,step:1,initial:0,unit:'°',xMin:0,xMax:180,xLabel:'Qubit rotation angle θ',yLabel:'Probability of measuring |1⟩',kind:'born'},
 {id:32,domain:'Quantum Computing',title:'Bloch sphere: pure and mixed qubit states',level:'FOUNDATION',summary:'Visualise how a single-qubit Bloch vector changes direction and length as a state rotates.',formula:'r⃗ = (r sinθ cosφ, r sinθ sinφ, r cosθ),  0 ≤ r ≤ 1',problem:'A qubit is not simply a classical bit that is secretly zero or one; its state carries amplitudes and relative phase.',solution:'A single-qubit density matrix maps to a Bloch vector. Pure states lie on the unit sphere (r=1); mixed states lie inside it (r<1). The graph shows its z-coordinate, r cos θ.',takeaway:'The Bloch sphere is a state-space diagram, not a picture of a physical qubit spinning in space.',variable:'State purity radius',min:.2,max:1,step:.02,initial:1,unit:'',xMin:0,xMax:180,xLabel:'Polar angle θ',yLabel:'Bloch z-component',kind:'bloch'},
 {id:33,domain:'Quantum Computing',title:'Hadamard gate and phase interference',level:'INTERMEDIATE',summary:'Follow a phase-shifted superposition through a Hadamard gate and observe interference at measurement.',formula:'H(|0⟩ + e^(iφ)|1⟩)/√2  ⇒  P(0)=½(1+cos φ)',problem:'Quantum algorithms use interference to amplify some outcomes and cancel others.',solution:'The Hadamard gate recombines the two amplitudes. Their relative phase determines whether they interfere constructively or destructively.',takeaway:'A phase is not directly a measurement probability; interference converts phase relationships into measurable differences.',variable:'Interference visibility',min:0,max:1,step:.02,initial:1,unit:'',xMin:0,xMax:360,xLabel:'Relative phase φ (degrees)',yLabel:'Probability of measuring |0⟩',kind:'hadamard'},
 {id:34,domain:'Quantum Computing',title:'Pauli rotations and expectation values',level:'INTERMEDIATE',summary:'See how a rotation gate changes the expected value of a Pauli-Z measurement.',formula:'Rᵧ(θ)=exp(−iθY/2);  ⟨Z⟩ = r cos θ',problem:'Quantum circuits need controllable gates to move a state before measuring an observable.',solution:'A rotation gate transforms the state vector. The expectation value of Z changes with the state’s polar angle and predicts the average measurement result over many runs.',takeaway:'Expectation values describe averages over repeated measurements, not the result of one shot.',variable:'Initial state contrast',min:.2,max:1,step:.02,initial:1,unit:'×',xMin:0,xMax:360,xLabel:'Rotation angle θ (degrees)',yLabel:'⟨Z⟩ expectation',kind:'pauli'},
 {id:35,domain:'Quantum Computing',title:'CNOT gate and Bell-state correlations',level:'ADVANCED',summary:'Explore how readout noise weakens the perfect correlation of an ideal Bell pair.',formula:'|Φ⁺⟩ = (|00⟩ + |11⟩)/√2',problem:'Quantum information can be stored in correlations between qubits, not only in each qubit individually.',solution:'A Hadamard followed by CNOT creates a Bell state from |00⟩. Ideal measurements in the computational basis are perfectly correlated. Assuming each measured bit independently flips with probability p, the correlation is multiplied by (1−2p)²; correlated readout errors would behave differently.',takeaway:'Entanglement is a property of the joint state and cannot be described as two independent classical bits.',variable:'Readout bit-flip probability',min:0,max:.25,step:.005,initial:.02,unit:'',xMin:0,xMax:1,xLabel:'Ideal Bell-pair correlation',yLabel:'Observed correlation',kind:'cnot'},
 {id:36,domain:'Quantum Computing',title:'Double-slit quantum interference',level:'FOUNDATION',summary:'Vary relative phase and visibility to see interference fringes appear or disappear.',formula:'P(φ) = ½[1 + V cos(φ)]',problem:'When two quantum paths remain coherent, their amplitudes combine and produce a phase-dependent measurement pattern.',solution:'The visibility V describes contrast. Perfect coherence produces full fringes; reduced visibility flattens the probability pattern.',takeaway:'Interference depends on amplitudes and phase, not on adding classical path probabilities.',variable:'Fringe visibility V',min:0,max:1,step:.02,initial:1,unit:'',xMin:0,xMax:360,xLabel:'Relative path phase φ (degrees)',yLabel:'Detection probability',kind:'interference'},
 {id:37,domain:'Quantum Computing',title:'Grover search and amplitude amplification',level:'ADVANCED',summary:'Change the search-space size and inspect the success probability after each Grover iteration.',formula:'P(success) = sin²((2k+1)θ),  θ = asin(1/√N)',problem:'An unstructured search over N possible items requires many oracle checks classically.',solution:'Grover iterations rotate amplitude toward the marked state. The success probability rises, reaches a peak, and then can fall if the algorithm is iterated too far.',takeaway:'Quantum search offers a quadratic query improvement in the ideal oracle model, not an exponential speed-up.',variable:'Search-space size N',min:4,max:64,step:1,initial:16,unit:'items',xMin:0,xMax:8,xLabel:'Grover iterations k',yLabel:'Success probability',kind:'grover'},
 {id:38,domain:'Quantum Computing',title:'Quantum phase estimation resolution',level:'ADVANCED',summary:'Visualise how a sharper phase-response peak emerges as precision increases.',formula:'P(0|φ) = (1/M²) · [sin(πMφ) / sin(πφ)]²;  M = 2ⁿ',problem:'Quantum algorithms often need to estimate an eigenphase, which encodes useful information about an operator.',solution:'For an n-qubit counting register, M = 2ⁿ outcomes are available. This graph plots the exact ideal probability of measuring outcome 0 for a phase offset φ, using the finite geometric-series expression. It assumes a perfect eigenstate, noiseless controlled operations and an ideal inverse quantum Fourier transform; it is not a hardware simulation.',takeaway:'Increasing register size narrows the central probability peak and improves phase resolution, but real circuits remain sensitive to noise and eigenstate-preparation error.',variable:'Counting-register size n',min:1,max:6,step:1,initial:4,unit:'qubits',xMin:-4,xMax:4,xLabel:'Eigenphase offset (measurement bins)',yLabel:'Probability of central outcome',kind:'phaseestimation'},
 {id:39,domain:'Quantum Computing',title:'Variational quantum eigensolver energy landscape',level:'ADVANCED',summary:'Inspect a simple variational energy landscape as the circuit parameter changes.',formula:'E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ = cosθ + λ sin(2θ)  (toy model)',problem:'Molecular energy estimation requires approximating the lowest eigenvalue of a Hamiltonian.',solution:'A parameterised quantum circuit prepares |ψ(θ)⟩. A classical optimiser adjusts θ to minimise the measured energy expectation.',takeaway:'The curve is a toy landscape to teach optimisation; realistic VQE uses a chemistry Hamiltonian and measured expectation values.',variable:'Coupling strength',min:0,max:1.5,step:.05,initial:.5,unit:'×',xMin:0,xMax:360,xLabel:'Circuit parameter θ (degrees)',yLabel:'Toy energy expectation',kind:'vqe'},
 {id:40,domain:'Quantum Computing',title:'Decoherence and T₂ coherence decay',level:'INTERMEDIATE',summary:'Change the coherence time and see how a quantum signal decays over time.',formula:'ρ₀₁(t) = ρ₀₁(0)e^(−t/T₂)',problem:'Real qubits interact with their environment, causing phase information to fade and quantum operations to become less reliable.',solution:'The T₂ model describes exponential decay of off-diagonal coherence. A longer T₂ means phase information survives for longer.',takeaway:'T₂ is a hardware-dependent coherence time; the simple exponential omits detailed noise channels and control errors.',variable:'Coherence time T₂',min:.5,max:5,step:.1,initial:2,unit:'time units',xMin:0,xMax:10,xLabel:'Elapsed time',yLabel:'Remaining coherence',kind:'decoherence'}
];
function labCurve(lab:LabDefinition,x:number,p:number):number{
 const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
 const sigmoid=(v:number)=>1/(1+Math.exp(-clamp(v,-40,40)));
 const entropy=(temp:number,spread:number)=>{const logits=[2.4,1.6,.4].map(v=>v*spread/temp);const ex=logits.map(Math.exp),total=ex.reduce((a,b)=>a+b,0);return ex.reduce((h,v)=>{const q=v/total;return h-q*Math.log2(q)},0)};
 switch(lab.kind){
  case 'softmax':return sigmoid(x/p);
  case 'attention':case 'selfattention':{const sigma=lab.kind==='attention'?1.25:1.15;const score=(v:number)=>Math.exp(-.5*Math.pow((v-p)/sigma,2));const positions=Array.from({length:49},(_,i)=>i*.25);return score(x)/positions.reduce((sum,v)=>sum+score(v),0)}
  case 'crossentropy':return -p*Math.log(Math.max(.0001,x));
  case 'entropy':return entropy(x,p);
  case 'position':return .5+.5*Math.sin(x/(9/p));
  case 'residual':return x+p*Math.tanh(x);
  case 'nucleus':{const logits=[2.5,2,1.2,.8,.3,-.2,-.8,-1.4,-2,-2.5].map(v=>v*p),ex=logits.map(Math.exp),total=ex.reduce((a,b)=>a+b,0),sorted=ex.map(v=>v/total).sort((a,b)=>b-a);let mass=0,count=0;for(const v of sorted){mass+=v;count++;if(mass>=x)break;}return count}
  case 'kl':{const q=clamp(p,.001,.999),v=clamp(x,.001,.999);return v*Math.log(v/q)+(1-v)*Math.log((1-v)/(1-q))}
  case 'cosine':return Math.cos((x-p)*Math.PI/180);
  case 'rag':{const threshold=clamp(x,.001,.999),noise=clamp(p,.1,2),precision=Math.pow(threshold,1+noise*.7),recall=Math.pow(1-threshold,1/(1+noise*.5));return 2*precision*recall/(precision+recall+1e-9)}
  case 'linear':return p*x+2;
  case 'gradient':return 25*Math.pow(Math.abs(1-2*p),2*x);
  case 'regularization':return x*x+p*Math.abs(x);
  case 'logistic':return sigmoid(p*x);
  case 'knn':return sigmoid((2.5-x)*p);
  case 'gini':{const classes=Math.max(2,Math.round(p)),remaining=(1-x)/(classes-1);return 1-(x*x+(classes-1)*remaining*remaining)}
  case 'hinge':return p*Math.max(0,1-x);
  case 'pca':{const k=Math.max(1,Math.min(10,Math.floor(x))),eigenvalues=Array.from({length:10},(_,i)=>Math.exp(-p*i));return eigenvalues.slice(0,k).reduce((a,b)=>a+b,0)/eigenvalues.reduce((a,b)=>a+b,0)}
  case 'bayes':{const prior=clamp(p,.001,.999),lr=Math.max(0,x);return lr*prior/(lr*prior+(1-prior)+1e-12)}
  case 'biasvariance':return Math.exp(-.55*x)+p*Math.pow(x/10,2)+.08;
  case 'perceptron':return x>=p?1:0;
  case 'leakyrelu':return x>=0?x:p*x;
  case 'vanishing':return Math.pow(p,x);
  case 'clip':return Math.min(x,p);
  case 'convolution':{const spacing=.25,signal=(t:number)=>Math.sin(t),left=signal(x-spacing),right=signal(x+spacing);return p*(right-left)/(2*spacing)}
  case 'pooling':{const width=Math.max(.05,p),signal=(t:number)=>.5+.5*Math.sin(t);let maximum=-Infinity;for(let i=0;i<=16;i++)maximum=Math.max(maximum,signal(x-width/2+width*i/16));return maximum}
  case 'dropout':return p*(1-x);
  case 'batchnorm':return p*x;
  case 'lstm':return Math.pow(p,x);
  case 'born':return Math.pow(Math.sin((x+p)*Math.PI/360),2);
  case 'bloch':return p*Math.cos(x*Math.PI/180);
  case 'hadamard':return .5*(1+p*Math.cos(x*Math.PI/180));
  case 'pauli':return p*Math.cos(x*Math.PI/180);
  case 'cnot':return x*Math.pow(1-2*p,2);
  case 'interference':return .5*(1+p*Math.cos(x*Math.PI/180));
  case 'grover':{const n=Math.max(2,p),theta=Math.asin(1/Math.sqrt(n));return Math.pow(Math.sin((2*Math.round(x)+1)*theta),2)}
  case 'phaseestimation':{const bits=Math.max(1,Math.min(12,Math.round(p))),M=Math.pow(2,bits),delta=x/M;if(Math.abs(delta)<1e-10)return 1;const denominator=M*Math.sin(Math.PI*delta);if(Math.abs(denominator)<1e-10)return 0;return clamp(Math.pow(Math.sin(Math.PI*M*delta)/denominator,2),0,1)}
  case 'vqe':{const theta=x*Math.PI/180;return Math.cos(theta)+p*Math.sin(2*theta)}
  case 'decoherence':return Math.exp(-x/p);
  default:return 0;
 }
}
function ScienceLabWorkbench(){
 const [domain,setDomain]=useState<LabDomain|'All'>('All');
 const [query,setQuery]=useState('');
 const [selectedId,setSelectedId]=useState(1);
 const [values,setValues]=useState<Record<number,number>>({});
 const selected=labLibrary.find(l=>l.id===selectedId)||labLibrary[0];
 const currentValue=values[selected.id]??selected.initial;
 const filtered=labLibrary.filter(l=>(domain==='All'||l.domain===domain)&&(!query.trim()||(l.title+' '+l.summary+' '+l.formula+' '+l.problem).toLowerCase().includes(query.toLowerCase().trim())));
 const domains:('All'|LabDomain)[]=['All','AI','Machine Learning','Neural Networks','Quantum Computing'];
 const samples=Array.from({length:81},(_,i)=>{const x=selected.xMin+(selected.xMax-selected.xMin)*i/80;return {x,y:labCurve(selected,x,currentValue)}});
 const valuesY=samples.map(s=>s.y).filter(Number.isFinite);
 const actualMin=Math.min(...valuesY),actualMax=Math.max(...valuesY),span=Math.max(actualMax-actualMin,1e-6);
 const yMin=actualMin<0?actualMin-span*.12:Math.min(0,actualMin),yMax=actualMax+span*.12,range=Math.max(yMax-yMin,1e-6);
 const px=(i:number)=>50+i/80*550,py=(y:number)=>225-(y-yMin)/range*185;
 const path=samples.map((s,i)=>(i?'L':'M')+px(i).toFixed(2)+' '+py(s.y).toFixed(2)).join(' ');
 const midValue=labCurve(selected,(selected.xMin+selected.xMax)/2,currentValue);
 const setCurrent=(v:number)=>setValues(prev=>({...prev,[selected.id]:v}));
 const chooseDomain=(v:'All'|LabDomain)=>{setDomain(v);const first=labLibrary.find(l=>v==='All'||l.domain===v);if(first)setSelectedId(first.id)};
 return <section className="science-workbench" aria-label="Forty interactive science labs">
  <div className="science-workbench-heading"><div><span className="section-kicker">NURA LABS / STUDENT EXPERIMENT LIBRARY</span><h2>Forty ways to<br/><em>understand the math.</em></h2><p>Study a concept, change a parameter, watch the graph respond, then connect the equation to an engineering problem.</p></div><span className="model-counter">40 LABS / 04 DOMAINS</span></div>
  <div className="lab-library-toolbar"><label className="lab-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search labs, equations and concepts…" aria-label="Search all forty labs"/>{query&&<button type="button" onClick={()=>setQuery('')} aria-label="Clear search"><X size={14}/></button>}</label><span className="lab-library-count">{filtered.length} OF 40 LABS</span></div>
  <div className="lab-domain-tabs" role="tablist" aria-label="Filter labs by domain">{domains.map(d=><button type="button" key={d} role="tab" aria-selected={domain===d} className={domain===d?'active':''} onClick={()=>chooseDomain(d)}>{d}<small>{d==='All'?40:labLibrary.filter(l=>l.domain===d).length}</small></button>)}</div>
  <div className="lab-study-layout">
   <article className="lab-study-card">
    <div className="lab-study-top"><span>LAB {String(selected.id).padStart(2,'0')} / {selected.domain.toUpperCase()}</span><span>{selected.level}</span></div>
    <h3>{selected.title}</h3><p className="lab-study-summary">{selected.summary}</p>
    <div className="lab-equation-block"><span>MATHEMATICAL MODEL</span><code>{selected.formula}</code></div>
    <div className="lab-chart-heading"><div><b>Live model graph</b><small>{selected.xLabel} → {selected.yLabel}</small></div><span>SIMULATED / EXPLANATORY</span></div>
    <svg className="lab-chart" viewBox="0 0 640 270" role="img" aria-label={selected.title+' mathematical graph'}>
     <path d="M50 40H600M50 132H600M50 225H600M50 40V225" className="chart-grid"/>
     <path d={path} className="lab-chart-line"/>
     <circle cx="325" cy={py(midValue)} r="5" className="lab-chart-point"/>
     <text x="8" y="44">{yMax.toPrecision(3)}</text><text x="8" y="229">{yMin.toPrecision(3)}</text>
     <text x="50" y="250">{selected.xMin}</text><text x="600" y="250" textAnchor="end">{selected.xMax}</text>
     <text x="325" y="267" textAnchor="middle">{selected.xLabel.toUpperCase()}</text>
    </svg>
    <div className="lab-chart-foot"><span>MODEL OUTPUT AT MIDPOINT</span><b>{Number.isFinite(midValue)?midValue.toFixed(4):'—'}</b></div>
    <label className="lab-parameter-control"><span>{selected.variable}</span><b>{currentValue.toFixed(selected.step<1?2:0)} {selected.unit}</b><input type="range" min={selected.min} max={selected.max} step={selected.step} value={currentValue} onChange={e=>setCurrent(Number(e.target.value))}/><small>Move the slider to update the graph and model output.</small></label>
    <div className="lab-explanation-grid">
     <section><span>THE REAL-WORLD PROBLEM</span><p>{selected.problem}</p></section>
     <section><span>HOW THE MATHEMATICS HELPS</span><p>{selected.solution}</p></section>
    </div>
    <div className="lab-takeaway"><b>KEY INSIGHT</b><p>{selected.takeaway}</p></div>
    <div className="lab-study-footer"><span>{selected.domain.toUpperCase()} / LAB {String(selected.id).padStart(2,'0')}</span><button type="button" onClick={()=>setCurrent(selected.initial)}>Reset parameter ↺</button></div>
   </article>
   <aside className="lab-library-panel">
    <div className="lab-library-panel-head"><span>THE LAB DIRECTORY</span><b>{filtered.length} RESULTS</b></div>
    <div className="lab-directory-list">{filtered.map(l=><button type="button" key={l.id} className={'lab-directory-item'+(l.id===selected.id?' active':'')} onClick={()=>setSelectedId(l.id)}><span>{String(l.id).padStart(2,'0')}</span><div><small>{l.domain.toUpperCase()} / {l.level}</small><b>{l.title}</b><em>{l.formula}</em></div><ArrowUpRight size={14}/></button>)}{filtered.length===0&&<p className="lab-no-results">No labs match this search. Try another keyword.</p>}</div>
   </aside>
  </div>
  <div className="lab-card-library-heading"><div><span className="section-kicker">THE COMPLETE COLLECTION</span><h3>Browse all 40 labs</h3><p>Select any experiment to load its formula, explanation, controls and graph above.</p></div><span>10 PER DOMAIN</span></div>
  <div className="lab-card-grid">{filtered.map(l=><button type="button" key={l.id} className={'lab-index-card'+(l.id===selected.id?' active':'')} onClick={()=>setSelectedId(l.id)}><span className="lab-index-number">{String(l.id).padStart(2,'0')}</span><small>{l.domain.toUpperCase()} · {l.level}</small><b>{l.title}</b><code>{l.formula}</code><p>{l.summary}</p><span className="lab-index-action">{l.id===selected.id?'CURRENT LAB':'OPEN EXPERIMENT'} <ArrowUpRight size={13}/></span></button>)}</div>
  <p className="lab-library-disclaimer">Learning models are simplified mathematical demonstrations with illustrative inputs. They are not trained models, quantum hardware simulations or benchmark measurements. Each lab states the assumptions needed to interpret its graph.</p>
 </section>
}

function Labs(){
 const fields:[string,string][]=[['AI','Language models, attention and probability'],['ML','Optimisation, loss functions and generalisation'],['Neural networks','Activations, layers and backpropagation'],['Quantum computing','States, gates and measurement']];
 return <main className="page container labs-page">
  <div className="labs-masthead"><div><Eyebrow>NURA LABS / INTERACTIVE EXPLORATION</Eyebrow><h1>Understand it.<br/><em>Then change it.</em></h1></div><p>Interactive models for the ideas behind artificial intelligence, machine learning, neural networks and quantum computing. Change a variable, inspect the mathematics and see how the model responds.</p></div>
  <ScienceLabWorkbench/>
  <section className="labs-directions"><div className="labs-section-intro"><Eyebrow>FOUR FIELDS / MANY CONNECTIONS</Eyebrow><h2>Start with a<br/><em>question.</em></h2><p>Each field below links a mathematical idea to a computational behaviour you can observe.</p></div><div className="labs-direction-list">{fields.map(([name,description],index)=><article className="labs-direction" key={name}><span>0{index+1}</span><div><h3>{name}</h3><p>{description}</p></div><ArrowUpRight size={17}/></article>)}</div></section>
  <section className="labs-archive"><div><Eyebrow>HOW TO USE THE LAB</Eyebrow><h2>Change one thing.<br/>Understand the <em>trade-off.</em></h2></div><div className="labs-archive-status"><span className="labs-status">MODELS RUN IN YOUR BROWSER</span><p>These compact demonstrations are designed for intuition and learning. They use simplified assumptions, show their equations, and label illustrative values rather than presenting them as measured research results.</p></div></section>
 </main>
}
function About(){return <main className="page container"><PageIntro eyebrow="WHY WE EXIST" title={<>Engineering is<br/><span className="gradient-text">a lifelong practice.</span></>} desc="nuraskills is a technology upskilling initiative built around a simple belief: the best way to understand the future is to learn how to build it."/><div className="about-grid"><div><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>Learn deeply.<br/>Build practically.<br/><span className="gradient-text">Stay future-ready.</span></h2></div><div><p>Technology changes quickly. Fundamentals, curiosity, and the ability to learn continuously are what help engineers adapt. nuraskills brings together structured roadmaps, practical projects, and trusted learning resources so the next step is always clear.</p><p>This is an educational resource, not a credentialing program. Use the roadmaps as a guide, experiment with the projects, and make the learning your own.</p><Link to="/roadmaps" className="button">Find your roadmap <ArrowUpRight size={15}/></Link></div></div><div className="about-principles">{[['01','CLARITY','A logical path through complex technical subjects.'],['02','CRAFT','Practice that turns concepts into working systems.'],['03','CURIOSITY','A habit of exploration that lasts beyond any one tool.']].map(x=><div key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><p>{x[2]}</p></div>)}</div></main>}
function NotFound(){return <main className="page container not-found"><Eyebrow>404 / ROUTE NOT FOUND</Eyebrow><h1>Lost in<br/><span className="gradient-text">the stack.</span></h1><p>This page doesn't exist yet. Let's get you back to the roadmaps.</p><Link className="button" to="/">Return home <ArrowUpRight size={15}/></Link></main>}
export default function App(){const loc=useLocation();useEffect(()=>{document.title=loc.pathname==='/'?'nuraskills — Engineer the next.':`${loc.pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ')||'nuraskills'} — nuraskills`},[loc.pathname]);return <><Header/><Routes><Route path="/" element={<><GlyphAnimals embedded page="home"/><Home/></>}/><Route path="/labs" element={<><GlyphAnimals embedded page="labs"/><Labs/></>}/><Route path="/roadmaps" element={<><GlyphAnimals embedded page="roadmaps"/><Paths/></>}/><Route path="/learning-paths" element={<><GlyphAnimals embedded page="learning-paths"/><LearningPaths/></>}/><Route path="/account" element={<AuthPage/>}/><Route path="/dashboard" element={<DashboardPage/>}/><Route path="/roadmaps/:id" element={<PathDetail/>}/><Route path="/paths" element={<Navigate to="/roadmaps" replace/>}/><Route path="/paths/:id" element={<PathDetail/>}/><Route path="/topic/:id/:index" element={<TopicDetail/>}/><Route path="/projects" element={<><GlyphAnimals embedded page="projects"/><Projects/></>}/><Route path="/project/:id" element={<ProjectDetail/>}/><Route path="/papers" element={<><GlyphAnimals embedded page="papers"/><Papers/></>}/><Route path="/blueprints" element={<><GlyphAnimals embedded page="blueprints"/><DesignBlueprints/></>}/><Route path="/resources" element={<><GlyphAnimals embedded page="resources"/><Resources/></>}/><Route path="/about" element={<Navigate to="/" replace/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
