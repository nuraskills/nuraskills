import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Activity, Mountain, Sparkles } from 'lucide-react';

const journey = [
  { name:'FOUNDATIONS', duration:'WEEKS 01–03', note:'Start at the trailhead', skill:'Python · Linux · Git', milestone:'Build the essential engineering toolkit.' },
  { name:'CORE KNOWLEDGE', duration:'WEEKS 04–07', note:'Climb into deeper concepts', skill:'ML · Neural networks · Transformers', milestone:'Train and understand your first intelligent model.' },
  { name:'APPLIED ENGINEERING', duration:'WEEKS 08–11', note:'Navigate the steeper ascent', skill:'Embeddings · RAG · AI agents', milestone:'Build an AI application that solves a real problem.' },
  { name:'PRODUCTION & CAPSTONE', duration:'WEEKS 12–14', note:'Reach the summit', skill:'Evaluation · Deployment · Reliability', milestone:'Ship a production-ready project and showcase what you can do.' },
];

const hikerPositions = [
  { x:92, y:266 },
  { x:218, y:204 },
  { x:350, y:132 },
  { x:478, y:54 },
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
  const hiker = hikerPositions[active];

  return <section className="ga-learning-workbench" aria-label="Animated mountain learning journey">
    <header className="ga-learning-head">
      <div className="ga-learning-kicker"><span><i/> NURA LEARNING PATHS / THE ASCENT</span><b>AI ENGINEER</b></div>
      <div className="ga-learning-title"><div><h2>Every skill brings you <em>higher.</em></h2><p>ONE TRAIL · FOUR STAGES · A WORLD OF POSSIBILITY</p></div><Sparkles size={18}/></div>
      <div className="ga-learning-progress">
        <div><span>ASCENT PROGRESS</span><b>{String(active + 1).padStart(2,'0')} / 04 · {progress}%</b></div>
        <div className="ga-learning-progress-track"><i style={{width:progress+'%'}}/></div>
      </div>
    </header>
    <div className="ga-learning-mountain-scene">
      <div className="ga-learning-scene-top"><span><Mountain size={12}/> THE LEARNING SUMMIT</span><span>{journey[active].duration}</span></div>
      <svg className="ga-learning-mountain-art" viewBox="18 0 524 330" role="img" aria-label="A hiker climbing a mountain trail from foundations to the advanced summit">
        <defs>
          <linearGradient id="learningMountainFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9dce2" stopOpacity=".28"/><stop offset="1" stopColor="#777b83" stopOpacity=".05"/></linearGradient>
          <linearGradient id="learningTrail" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#d8dce2"/><stop offset="1" stopColor="#f1f2f4"/></linearGradient>
          <filter id="learningGlow"><feGaussianBlur stdDeviation="5"/></filter>
        </defs>
        <path d="M0 304 L78 245 L132 260 L230 164 L280 194 L390 76 L428 112 L505 20 L560 74 L560 330 L0 330Z" fill="url(#learningMountainFill)" stroke="#d0d3d9" strokeOpacity=".28" strokeWidth="1.2"/>
        <path d="M0 304 L78 245 L132 260 L230 164 L280 194 L390 76 L428 112 L505 20 L560 74" fill="none" stroke="#c8cbd1" strokeOpacity=".38" strokeWidth="1.2"/>
        <path d="M390 76 L405 96 L428 112 L448 76 L505 20 L526 51 L560 74" fill="none" stroke="#eceef1" strokeOpacity=".38" strokeWidth="1.1"/>
        <path d="M34 300 C84 286 80 254 118 249 S173 238 185 207 S229 187 247 180 S293 176 308 143 S359 122 376 105 S425 105 438 76 S477 72 505 42" fill="none" stroke="#d9dce2" strokeOpacity=".22" strokeWidth="12" filter="url(#learningGlow)"/>
        <path d="M34 300 C84 286 80 254 118 249 S173 238 185 207 S229 187 247 180 S293 176 308 143 S359 122 376 105 S425 105 438 76 S477 72 505 42" fill="none" stroke="url(#learningTrail)" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5"/>
        {hikerPositions.map((point,index)=><g key={index}>
          <circle cx={point.x} cy={point.y+2} r={index===active?13:8} fill={index<=active?'#c4c8ce':'#8d929a'} opacity={index===active?.17:.1}/>
          <circle cx={point.x} cy={point.y+2} r={index===active?5:3.5} fill={index<=active?'#e5e7eb':'#9297a0'} stroke="#f1f2f4" strokeOpacity=".55"/>
          <text x={point.x} y={point.y+24} textAnchor="middle" fill={index===active?'#f1f2f4':'#aeb3bb'} fontSize="8" fontFamily="monospace">{['01 · START','02 · LEARN','03 · BUILD','04 · MASTER'][index]}</text>
        </g>)}
        <g transform={`translate(${hiker.x} ${hiker.y-20})`} className="ga-learning-hiker">
          <circle cx="0" cy="-10" r="5" fill="#ffffff"/>
          <path d="M-1 -4 L-4 10 L5 15 M-3 2 L-13 8 M-2 1 L8 5 M-4 10 L-10 21 M-4 10 L7 19" fill="none" stroke="#f1f2f4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M-8 -4 Q-2 -10 4 -4 L5 7 L-7 7Z" fill="#c9cdd3" stroke="#f1f2f4" strokeWidth="1"/>
          <path d="M-10 -3 L-14 14" stroke="#dfe2e6" strokeWidth="1.5" strokeLinecap="round"/>
        </g>
        <path d="M505 20 L505 5 M497 5 H513" stroke="#e8eaed" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M505 5 L518 10 L505 15Z" fill="#d9dce2"/>
        <text x="522" y="24" fill="#e1e3e7" fontSize="8" fontFamily="monospace">SUMMIT</text>
      </svg>
      <div className="ga-learning-current">
        <div><span className="ga-learning-current-dot"/><span>NOW ON THE TRAIL</span></div>
        <b>{journey[active].name}</b>
        <p>{journey[active].note} · {journey[active].skill}</p>
      </div>
    </div>
    <div className="ga-learning-milestone"><span>THE NEXT MILESTONE</span><p>{journey[active].milestone}</p></div>
    <footer className="ga-learning-footer"><span><Activity size={12}/> {playing?'AUTO HIKE · PROGRESSING UP THE MOUNTAIN':'PAUSED · TAKE IN THE VIEW'}</span><div><button type="button" onClick={()=>setPlaying(value=>!value)}>{playing?<Pause size={12}/>:<Play size={12}/>} {playing?'Pause':'Resume'}</button><button type="button" onClick={reset}><RotateCcw size={12}/> Reset</button></div></footer>
  </section>;
}
