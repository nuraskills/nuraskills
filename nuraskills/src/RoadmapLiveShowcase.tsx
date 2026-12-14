import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Activity, ArrowDown } from 'lucide-react';
import { technologies, type Tech } from './data/content';

const tech = technologies.find(item => item.id === 'ai');
const topics = tech?.modules ?? [];
const splitA = Math.ceil(topics.length / 3);
const splitB = Math.ceil(topics.length * 2 / 3);
const groups = [
  { name: 'FOUNDATIONS', note: 'Build the foundations', items: topics.slice(0, splitA) },
  { name: 'CORE KNOWLEDGE', note: 'Understand the essential building blocks', items: topics.slice(splitA, splitB) },
  { name: 'ADVANCED PRACTICE', note: 'Connect the system and apply your skills', items: topics.slice(splitB) },
];
function topicBranches(index: number) {
  const topic = topics[index] ?? '';
  const key = topic.toLowerCase();
  if (key.includes('context engineering')) return { left: ['Context sources','System instructions','Conversation history','External knowledge','Model Context Protocol (MCP)'], right: ['Context windows','Memory systems','RAG & dynamic retrieval','Context security','Context evaluation','Compaction strategies'] };
  if (key.includes('prompt')) return { left: ['System prompts','Input formats','Roles & behavior','Constraints','Structured outputs'], right: ['Zero-shot & few-shot','Prompt templates','Prompt injection','Evaluation','Reusable prompt patterns'] };
  if (key.includes('retrieval')) return { left: ['Document loading','Chunking strategies','Embedding models','Metadata filters'], right: ['Vector search','Hybrid retrieval','Reranking','Grounded generation','RAG evaluation'] };
  if (key.includes('agent')) return { left: ['Tool definitions','Function calling','Agent state','Planning'], right: ['Tool orchestration','Memory','Human approval','Tracing & evaluation'] };
  return { left: index === 0 ? ['Prerequisites','Core terminology','Development setup'] : [topics[Math.max(0,index-2)],topics[Math.max(0,index-1)],'Key terminology'], right: [index < topics.length-1 ? topics[index+1] : 'Capstone project',index < topics.length-2 ? topics[index+2] : 'Applied practice','Common patterns','Hands-on exercises'] };
}
function alignedBranches() {
  const normalize = (value: string) => value.trim().toLowerCase().replace(/\\s+/g,' ');
  const moduleIndex = new Map(topics.map((name,index) => [normalize(name),index]));
  const aligned = topics.map(() => ({ left: [] as string[], right: [] as string[] }));
  const add = (index: number, side: 'left'|'right', label: string) => {
    const bucket = aligned[index][side];
    if (!bucket.some(existing => normalize(existing) === normalize(label))) bucket.push(label);
  };
  topics.forEach((_,sourceIndex) => {
    const branches = topicBranches(sourceIndex);
    (['left','right'] as const).forEach(side => branches[side].forEach(label => {
      const targetIndex = moduleIndex.get(normalize(label));
      if (targetIndex === undefined) add(sourceIndex,side,label);
      else add(targetIndex,targetIndex % 2 === 0 ? 'left' : 'right',label);
    }));
  });
  return aligned;
}
const branches = alignedBranches();

export default function RoadmapLiveShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);
  const canvasRef = useRef<HTMLDivElement>(null);
  const activeTopic = topics[activeIndex] ?? topics[0];
  const total = topics.length;
  const offsets = useMemo(() => [0, groups[0].items.length, groups[0].items.length + groups[1].items.length], []);
  useEffect(() => {
    if (!playing || !total) return;
    const timer = window.setInterval(() => setActiveIndex(index => (index + 1) % total), 2600);
    return () => window.clearInterval(timer);
  }, [playing,total,cycle]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !playing) return;
    const active = canvas.querySelector<HTMLElement>('[data-roadmap-index="' + activeIndex + '"]');
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }, [activeIndex,playing]);
  const reset = () => {
    setActiveIndex(0);
    setCycle(value => value + 1);
    setPlaying(true);
    canvasRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return <section className="ga-roadmap-workbench" aria-label="Full scrollable AI Engineer roadmap preview">
    <header className="ga-roadmap-head">
      <div className="ga-roadmap-kicker"><span><i/> NURA ROADMAPS / LIVE LEARNING MAP</span><b>AI ENGINEER</b></div>
      <div className="ga-roadmap-title"><div><h2>Artificial Intelligence<span>.</span></h2><p>ENGINEERING ROADMAP · BEGINNER TO ADVANCED</p></div><span className="ga-roadmap-count">{total} TOPICS</span></div>
      <div className="ga-roadmap-current"><span>NOW EXPLORING · {String(activeIndex+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</span><b>{activeTopic}</b><div><i style={{width:((activeIndex+1)/total*100)+'%'}}/></div></div>
    </header>
    <div className="ga-roadmap-scroll-hint"><span><ArrowDown size={11}/> SCROLL TO EXPLORE THE FULL ROADMAP</span><span>FOUNDATIONS → ADVANCED → PROJECT</span></div>
    <div className="ga-roadmap-canvas" ref={canvasRef}>
      <div className="ga-roadmap-spine"/>
      {groups.map((group,stageIndex) => <section className="ga-roadmap-stage" key={group.name}>
        <div className="ga-roadmap-stage-title"><span>0{stageIndex+1}</span><div><b>{group.name}</b><small>{group.note}</small></div></div>
        {group.items.map((topic,topicIndex) => {
          const index = offsets[stageIndex] + topicIndex;
          const related = branches[index];
          return <div className="ga-roadmap-row" data-roadmap-index={index} key={topic}>
            <div className="ga-roadmap-branch"><span>{index===0?'GET READY':'RELATED CONCEPTS'}</span><div>{related.left.map((item,i)=><i key={item+i}>{item}</i>)}</div></div>
            <div className={'ga-roadmap-main-node'+(index===activeIndex?' active':'')+(index<activeIndex?' visited':'')}><small>{String(index+1).padStart(2,'0')}</small><b>{topic}</b>{index===activeIndex&&<em/>}</div>
            <div className="ga-roadmap-branch"><span>EXPLORE NEXT</span><div>{related.right.map((item,i)=><i key={item+i}>{item}</i>)}</div></div>
          </div>;
        })}
      </section>)}
      <div className="ga-roadmap-end">END OF CORE ROADMAP <span>↓</span> BUILD A PROJECT</div>
    </div>
    <footer className="ga-roadmap-footer"><span><Activity size={12}/> {playing?'AUTO WALKTHROUGH · SCROLLING THROUGH ALL TOPICS':'MANUAL EXPLORATION · SCROLL FREELY'}</span><div><button type="button" onClick={()=>setPlaying(value=>!value)}>{playing?<Pause size={12}/>:<Play size={12}/>} {playing?'Pause':'Resume'}</button><button type="button" onClick={reset}><RotateCcw size={12}/> Reset</button></div></footer>
  </section>;
}
