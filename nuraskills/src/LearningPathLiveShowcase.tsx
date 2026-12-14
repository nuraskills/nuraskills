import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Activity, ArrowRight, Check, Lock, Sparkles } from 'lucide-react';

const journey = [
  { name:'FOUNDATIONS', duration:'WEEKS 01–03', note:'Build the essential toolkit', topics:['Python for engineering','Linux & Git fundamentals','Linear algebra and probability'], milestone:'Set up your development environment and build a small data exploration project.' },
  { name:'CORE KNOWLEDGE', duration:'WEEKS 04–07', note:'Understand how intelligent systems learn', topics:['Machine learning fundamentals','Neural networks & deep learning','Transformers and attention'], milestone:'Train and evaluate a compact model; explain its strengths and limitations.' },
  { name:'APPLIED ENGINEERING', duration:'WEEKS 08–11', note:'Connect models to useful applications', topics:['Embeddings and vector search','Retrieval-augmented generation','AI agents and tool use'], milestone:'Build a grounded AI assistant with retrieval, tools, and an evaluation set.' },
  { name:'PRODUCTION & CAPSTONE', duration:'WEEKS 12–14', note:'Ship a complete engineering project', topics:['Evaluation and observability','Deployment and inference','Safety, reliability and iteration'], milestone:'Deploy an AI application with documented architecture, tests, and monitoring.' },
];

export default function LearningPathLiveShowcase() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % journey.length), 3000);
    return () => window.clearInterval(timer);
  }, [playing, cycle]);
  const progress = Math.round(((active + 1) / journey.length) * 100);
  const reset = () => { setActive(0); setPlaying(true); setCycle(value => value + 1); };
  return <section className="ga-learning-workbench" aria-label="Automated AI Engineer learning path preview">
    <header className="ga-learning-head">
      <div className="ga-learning-kicker"><span><i/> NURA LEARNING PATHS / LIVE JOURNEY</span><b>AI ENGINEER</b></div>
      <div className="ga-learning-title"><div><h2>From curiosity to <em>capability.</em></h2><p>A GUIDED ENGINEERING JOURNEY · BEGINNER TO ADVANCED</p></div><Sparkles size={18}/></div>
      <div className="ga-learning-progress">
        <div><span>YOUR LEARNING JOURNEY</span><b>{String(active + 1).padStart(2,'0')} / 04 · {progress}%</b></div>
        <div className="ga-learning-progress-track"><i style={{width:progress+'%'}}/></div>
      </div>
    </header>
    <div className="ga-learning-body">
      <div className="ga-learning-stage-list">
        {journey.map((stage,index) => <article className={'ga-learning-stage'+(index===active?' active':'')+(index<active?' complete':'')} key={stage.name}>
          <div className="ga-learning-stage-marker">{index<active?<Check size={13}/>:index===active?<span className="pulse"/>:<Lock size={11}/>}</div>
          <div className="ga-learning-stage-main">
            <div className="ga-learning-stage-meta"><span>0{index+1} / {stage.duration}</span><b>{index<active?'COMPLETED':index===active?'NOW EXPLORING':'UP NEXT'}</b></div>
            <h3>{stage.name}</h3><p>{stage.note}</p>
            <div className="ga-learning-topics">{stage.topics.map((topic,i)=><div className={index===active&&i===1?'topic-current':''} key={topic}><span>{index<active?'✓':String(i+1).padStart(2,'0')}</span>{topic}</div>)}</div>
            {index===active&&<div className="ga-learning-milestone"><span>MILESTONE / BUILD SOMETHING</span><p>{stage.milestone}</p></div>}
          </div>
        </article>)}
      </div>
      <aside className="ga-learning-side">
        <span className="ga-learning-side-label">THE DESTINATION</span>
        <div className="ga-learning-destination"><span>CAPSTONE PROJECT</span><b>Production-ready AI application</b><p>Bring the skills together in one portfolio-ready build.</p></div>
        <div className="ga-learning-outcomes"><span>YOU'LL PRACTISE</span><b>12+ core skills</b><b>3 applied deliverables</b><b>1 complete capstone</b></div>
        <div className="ga-learning-next"><span>NEXT STEP</span><b>{journey[active].topics[0]}</b><small>Move through each phase at your own pace.</small><ArrowRight size={15}/></div>
      </aside>
    </div>
    <footer className="ga-learning-footer"><span><Activity size={12}/> {playing?'AUTO DEMO · EXPLORING EACH LEARNING PHASE':'PAUSED · EXPLORE THE JOURNEY'}</span><div><button type="button" onClick={()=>setPlaying(value=>!value)}>{playing?<Pause size={12}/>:<Play size={12}/>} {playing?'Pause':'Resume'}</button><button type="button" onClick={reset}><RotateCcw size={12}/> Reset</button></div></footer>
  </section>;
}
