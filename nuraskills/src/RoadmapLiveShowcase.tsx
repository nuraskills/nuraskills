import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Activity } from 'lucide-react';
import { technologies } from './data/content';

const tech = technologies.find(item => item.id === 'ai');
const topics = tech?.modules ?? [];
const groups = [
  { name: 'FOUNDATIONS', note: 'Build the foundations', items: topics.slice(0, Math.ceil(topics.length / 3)) },
  { name: 'CORE KNOWLEDGE', note: 'Understand the essential building blocks', items: topics.slice(Math.ceil(topics.length / 3), Math.ceil(topics.length * 2 / 3)) },
  { name: 'ADVANCED PRACTICE', note: 'Connect the system and apply your skills', items: topics.slice(Math.ceil(topics.length * 2 / 3)) },
];
function branches(index: number) {
  const topic = topics[index] ?? '';
  const key = topic.toLowerCase();
  if (key.includes('context engineering')) return { left: ['Context sources', 'System instructions', 'Conversation history', 'External knowledge', 'Model Context Protocol (MCP)'], right: ['Context windows', 'Memory systems', 'RAG & dynamic retrieval', 'Context security', 'Context evaluation', 'Compaction strategies'] };
  if (key.includes('prompt')) return { left: ['System prompts', 'Input formats', 'Roles & behavior', 'Constraints', 'Structured outputs'], right: ['Zero-shot & few-shot', 'Prompt templates', 'Prompt injection', 'Evaluation', 'Reusable prompt patterns'] };
  if (key.includes('retrieval')) return { left: ['Document loading', 'Chunking strategies', 'Embedding models', 'Metadata filters'], right: ['Vector search', 'Hybrid retrieval', 'Reranking', 'Grounded generation', 'RAG evaluation'] };
  if (key.includes('agent')) return { left: ['Tool definitions', 'Function calling', 'Agent state', 'Planning'], right: ['Tool orchestration', 'Memory', 'Human approval', 'Tracing & evaluation'] };
  return {
    left: index === 0 ? ['Prerequisites', 'Core terminology', 'Development setup'] : [topics[Math.max(0, index - 2)], topics[Math.max(0, index - 1)], 'Key terminology'],
    right: [index < topics.length - 1 ? topics[index + 1] : 'Capstone project', index < topics.length - 2 ? topics[index + 2] : 'Applied practice', 'Common patterns', 'Hands-on exercises'],
  };
}
export default function RoadmapLiveShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);
  const activeTopic = topics[activeIndex] ?? topics[0];
  const total = topics.length;
  const offsets = useMemo(() => [0, groups[0].items.length, groups[0].items.length + groups[1].items.length], []);
  useEffect(() => {
    if (!playing || !total) return;
    const timer = window.setInterval(() => setActiveIndex(index => (index + 1) % total), 1900);
    return () => window.clearInterval(timer);
  }, [playing, total, cycle]);
  const reset = () => { setActiveIndex(0); setCycle(value => value + 1); setPlaying(true); };
  return <section className="ga-roadmap-workbench" aria-label="Animated AI Engineer roadmap diagram">
    <header className="ga-roadmap-head">
      <div className="ga-roadmap-kicker"><span><i/> NURA ROADMAPS / LIVE LEARNING MAP</span><b>AI ENGINEER</b></div>
      <div className="ga-roadmap-title"><div><h2>Artificial Intelligence<span>.</span></h2><p>ENGINEERING ROADMAP</p></div><span className="ga-roadmap-count">{total} TOPICS</span></div>
      <div className="ga-roadmap-current"><span>NOW EXPLORING</span><b>{String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {activeTopic}</b><div><i style={{ width: ((activeIndex + 1) / total * 100) + '%' }}/></div></div>
    </header>
    <div className="ga-roadmap-canvas">
      <div className="ga-roadmap-spine"/>
      {groups.map((group, stageIndex) => <section className="ga-roadmap-stage" key={group.name}>
        <div className="ga-roadmap-stage-title"><span>0{stageIndex + 1}</span><div><b>{group.name}</b><small>{group.note}</small></div></div>
        {group.items.map(topic => {
          const index = offsets[stageIndex] + group.items.indexOf(topic);
          const related = branches(index);
          return <div className="ga-roadmap-row" key={topic}>
            <div className="ga-roadmap-branch"><span>{index === 0 ? 'GET READY' : 'RELATED CONCEPTS'}</span><div>{related.left.map((item, i) => <i key={item + i}>{item}</i>)}</div></div>
            <div className={'ga-roadmap-main-node' + (index === activeIndex ? ' active' : '') + (index < activeIndex ? ' visited' : '')}><small>{String(index + 1).padStart(2, '0')}</small><b>{topic}</b>{index === activeIndex && <em/>}</div>
            <div className="ga-roadmap-branch"><span>EXPLORE NEXT</span><div>{related.right.map((item, i) => <i key={item + i}>{item}</i>)}</div></div>
          </div>;
        })}
      </section>)}
      <div className="ga-roadmap-end">END OF CORE ROADMAP <span>↓</span> BUILD A PROJECT</div>
    </div>
    <footer className="ga-roadmap-footer"><span><Activity size={12}/> AUTOMATIC TOPIC WALKTHROUGH</span><div><button type="button" onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={12}/> : <Play size={12}/>} {playing ? 'Pause' : 'Resume'}</button><button type="button" onClick={reset}><RotateCcw size={12}/> Reset</button></div></footer>
  </section>;
}
