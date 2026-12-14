import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Activity } from 'lucide-react';
import { technologies } from './data/content';

const roadmap = technologies.find(item => item.id === 'ai');
const topics = roadmap?.modules ?? [];
const stages = [
  { label: 'FOUNDATIONS', note: 'Build the essential context', items: topics.slice(0, 7) },
  { label: 'CORE KNOWLEDGE', note: 'Design useful AI capabilities', items: topics.slice(7, 13) },
  { label: 'ADVANCED PRACTICE', note: 'Ship and improve real systems', items: topics.slice(13) },
];

export default function RoadmapLiveShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);
  const activeTopic = topics[activeIndex] ?? topics[0];
  const total = topics.length;
  const stageOffsets = useMemo(() => [0, stages[0].items.length, stages[0].items.length + stages[1].items.length], []);

  useEffect(() => {
    if (!playing || total === 0) return;
    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % total);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [playing, total, cycle]);

  const reset = () => {
    setActiveIndex(0);
    setCycle(value => value + 1);
    setPlaying(true);
  };

  return <section className="ga-roadmap-workbench" aria-label="Animated AI engineer roadmap preview">
    <header className="ga-roadmap-head">
      <div className="ga-roadmap-kicker"><span><i/> NURA ROADMAPS / LIVE LEARNING MAP</span><b>AI ENGINEER</b></div>
      <div className="ga-roadmap-title"><div><h2>Artificial Intelligence Roadmap</h2><p>Foundations → core knowledge → advanced practice</p></div><span className="ga-roadmap-count">{total} TOPICS</span></div>
      <div className="ga-roadmap-current"><span>NOW EXPLORING</span><b>{String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {activeTopic}</b><div><i style={{ width: ((activeIndex + 1) / total * 100) + '%' }}/></div></div>
    </header>
    <div className="ga-roadmap-stages">
      {stages.map((stage, stageIndex) => <section className="ga-roadmap-stage" key={stage.label}>
        <div className="ga-roadmap-stage-head"><span>0{stageIndex + 1}</span><div><b>{stage.label}</b><small>{stage.note}</small></div></div>
        <div className="ga-roadmap-nodes">
          {stage.items.map((topic, topicIndex) => {
            const index = stageOffsets[stageIndex] + topicIndex;
            return <div key={topic} className={'ga-roadmap-node' + (index === activeIndex ? ' active' : '') + (index < activeIndex ? ' visited' : '')}>
              <span>{String(index + 1).padStart(2, '0')}</span><b>{topic}</b>{index === activeIndex && <i className="ga-roadmap-node-live"/>}
            </div>;
          })}
        </div>
      </section>)}
    </div>
    <footer className="ga-roadmap-footer"><span><Activity size={12}/> AUTOMATIC TOPIC WALKTHROUGH</span><div><button type="button" onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={12}/> : <Play size={12}/>} {playing ? 'Pause' : 'Resume'}</button><button type="button" onClick={reset}><RotateCcw size={12}/> Reset</button></div></footer>
  </section>;
}
