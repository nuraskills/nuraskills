import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import { ArrowUpRight, Search, SlidersHorizontal, X, RotateCcw, Copy, Moon, Sun } from 'lucide-react';
import './glyph-animals.css';

type SpeciesKey = 'moth' | 'rabbit' | 'turtle' | 'squid' | 'owl' | 'fish' | 'eagle' | 'resources';
type PageKey = 'home' | 'labs' | 'roadmaps' | 'learning-paths' | 'projects' | 'papers' | 'blueprints' | 'resources';
const pageSpecies: Record<PageKey, SpeciesKey> = { home:'moth', labs:'rabbit', roadmaps:'turtle', 'learning-paths':'squid', projects:'owl', papers:'fish', blueprints:'eagle', resources:'resources' };
const pageLabels: Record<PageKey, string> = { home:'Home', labs:'Labs', roadmaps:'Roadmaps', 'learning-paths':'Learning Paths', projects:'Projects', papers:'Papers', blueprints:'Design Blueprints', resources:'Resources' };
type Species = { key: SpeciesKey; name: string; color: string; rgb: [number, number, number]; direction: number; detail: number; speed: number; density: number; trail: number };
const species: Species[] = [
  { key:'moth', name:'Moth', color:'#e8a27c', rgb:[232,162,124], direction:49, detail:1.3, speed:1.05, density:1.05, trail:1.55 },
  { key:'rabbit', name:'Rabbit', color:'#f8c7b5', rgb:[248,199,181], direction:0, detail:1.7, speed:1, density:1.6, trail:1.2 },
  { key:'turtle', name:'Sea turtle', color:'#6db08a', rgb:[109,176,138], direction:49, detail:1.3, speed:1.4, density:1.4, trail:3 },
  { key:'squid', name:'Squid', color:'#e86aa0', rgb:[232,106,160], direction:131, detail:1.3, speed:1.05, density:1, trail:.8 },
  { key:'owl', name:'Owl', color:'#d9c3a0', rgb:[217,195,160], direction:49, detail:1.3, speed:1, density:1.5, trail:.6 },
  { key:'fish', name:'Flying fish', color:'#85e3dd', rgb:[133,227,221], direction:131, detail:1.3, speed:1, density:1.3, trail:3.45 },
  { key:'eagle', name:'Design Blueprints', color:'#e6e9f2', rgb:[230,233,242], direction:49, detail:1.7, speed:1.4, density:.75, trail:0 },
  { key:'resources', name:'Resources', color:'#a9b8ff', rgb:[169,184,255], direction:315, detail:1.45, speed:.8, density:1.2, trail:1.1 },
];
type Tweaks = { density:number; speed:number; size:number; hue:number; trail:number; grid:number; detail:number; sway:number; sparkle:number; fade:number; blur:number; tint:number; edge:number; direction:number; flutter:number; glide:number; flap:number; burst:number; pause:number; hop:number; scare:number; meander:number; pulse:number; arms:number; hover:number; swoop:number; leap:number; height:number; wingbeat:number };
const baseTweaks: Tweaks = { density:1, speed:1, size:1, hue:0, trail:1, grid:1.05, detail:1.3, sway:.04, sparkle:.12, fade:.75, blur:7, tint:0, edge:.55, direction:49, flutter:0, glide:2.75, flap:1, burst:1, pause:1, hop:1, scare:.6, meander:.4, pulse:1, arms:1, hover:1.3, swoop:1.3, leap:.6, height:1, wingbeat:.85 };
const clamp = (n:number,a:number,b:number) => Math.max(a,Math.min(b,n));
const hash = (n:number) => { const x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };
type Bird = { x:number; y:number; vx:number; vy:number; phase:number; size:number; depth:number; seed:number; startled:number };
const glyphs = '.:;+=*%#@';

export default function GlyphAnimals({ embedded = false, page = 'home' }: { embedded?: boolean; page?: PageKey }) {
  const navigate=useNavigate();
  const {user}=useAuth();
  const [theme,setTheme]=useState<'light'|'dark'>(()=>(localStorage.getItem('nura-theme') as 'light'|'dark')||'light');
  const [demoRate,setDemoRate]=useState(0.18);
  const [demoSteps,setDemoSteps]=useState(0);
  const demoX=Math.max(0.08,2*Math.pow(1-demoRate,Math.min(demoSteps,30)));
  const demoLoss=demoX*demoX;
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const [active,setActive]=useState<SpeciesKey>(()=>pageSpecies[page]);
  const [tweaks,setTweaks]=useState<Tweaks>(baseTweaks);
  const [panel,setPanel]=useState(false);
  const [query,setQuery]=useState('');
  const [copied,setCopied]=useState(false);
  const raf=useRef(0);
  const selected=species.find(s=>s.key===active)!;
  const tuning=useMemo(()=>({...baseTweaks,density:selected.density,speed:selected.speed,detail:selected.detail,trail:selected.trail,direction:selected.direction}),[selected]);
  const current=useMemo(()=>({...tuning,...tweaks}),[tuning,tweaks]);

  useEffect(()=>{setActive(pageSpecies[page]);},[page]);
  useEffect(()=>{const syncTheme=(e:Event)=>setTheme((e as CustomEvent<'light'|'dark'>).detail);window.addEventListener('nura-theme-change',syncTheme);return()=>window.removeEventListener('nura-theme-change',syncTheme)},[]);
  useEffect(()=>{try{const saved=localStorage.getItem('wild-tab:tweaks:'+active);if(saved)setTweaks({...baseTweaks,...JSON.parse(saved)});else setTweaks(baseTweaks);localStorage.setItem('wild-tab:animal',active)}catch{setTweaks(baseTweaks)}},[active]);
  useEffect(()=>{try{localStorage.setItem('wild-tab:tweaks:'+active,JSON.stringify(current))}catch{}},[active,current]);
  const change=(key:keyof Tweaks,value:number)=>setTweaks(v=>({...v,[key]:value}));
  const reset=()=>{setTweaks(baseTweaks);try{localStorage.removeItem('wild-tab:tweaks:'+active)}catch{}};
  const copy=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(current,null,2));setCopied(true);window.setTimeout(()=>setCopied(false),1400)}catch{console.info('Glyph Animals tweaks',current);setCopied(true);window.setTimeout(()=>setCopied(false),1400)}};

  const draw=useCallback(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width=0,height=0,dpr=1,cw=9,ch=13,cols=0,rows=0,last=0,elapsed=0;
    let flock:Bird[]=[];
    let trails=new Float32Array(0);
    const resize=()=>{const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);cw=clamp(Math.round(width/124/Math.max(.5,current.detail)),5,24);ch=Math.round(cw*1.45);cols=Math.ceil(width/cw);rows=Math.ceil(height/ch);trails=new Float32Array(cols*rows);const count=clamp(Math.round(width*height/(48000/Math.max(.2,current.density))),3,100);flock=Array.from({length:count},(_,i)=>({x:Math.random()*width,y:Math.random()*height,vx:0,vy:0,phase:Math.random()*6.28,size:(.55+Math.random()*.85)*clamp(Math.min(width,height)*.2,80,190)*current.size,depth:.45+Math.random()*.55,seed:i+Math.random()*1000,startled:0}));};
    const scatter=(clientX:number,clientY:number,power=1)=>{if(reduced)return;const rect=canvas.getBoundingClientRect(),px=clientX-rect.left,py=clientY-rect.top;for(const b of flock){const d=Math.hypot(b.x-px,b.y-py);if(d<280){const a=Math.atan2(b.y-py,b.x-px);const force=(280-d)*1.65*power;b.vx+=Math.cos(a)*force;b.vy+=Math.sin(a)*force;b.startled=1.2;}}};
    const pointer=(e:PointerEvent)=>scatter(e.clientX,e.clientY,1);
    const wheel=(e:WheelEvent)=>{const intensity=clamp(Math.abs(e.deltaY)/120,.35,2.5);scatter(e.clientX,e.clientY,intensity);};
    const hue=(rgb:number[])=>{const a=current.hue*Math.PI/180,cos=Math.cos(a),sin=Math.sin(a);const [r,g,b]=rgb;return [clamp(r*(.213+cos*.787-sin*.213)+g*(.715-cos*.715-sin*.715)+b*(.072-cos*.072+sin*.928),0,255),clamp(r*(.213-cos*.213+sin*.143)+g*(.715+cos*.285+sin*.14)+b*(.072-cos*.072-sin*.283),0,255),clamp(r*(.213-cos*.213-sin*.787)+g*(.715-cos*.715+sin*.715)+b*(.072+cos*.928+sin*.072),0,255)];};
    const rgb=hue(selected.rgb);
    const drawAnimal=(b:Bird,t:number)=>{
      const angle=Math.atan2(b.vy,b.vx||1),c=Math.cos(angle),s=Math.sin(angle),span=b.size*b.depth;
      const shape=(u:number,v:number)=>{const U=(u*c-v*s)*span+b.x,V=(u*s+v*c)*span+b.y;return [U,V] as const};
      const radius=selected.key==='turtle'?.34:selected.key==='owl'||selected.key==='eagle'?.52:selected.key==='squid'?.42:.46;
      const x0=Math.max(0,Math.floor((b.x-span*.9)/cw)),x1=Math.min(cols,Math.ceil((b.x+span*.9)/cw));
      const y0=Math.max(0,Math.floor((b.y-span*.9)/ch)),y1=Math.min(rows,Math.ceil((b.y+span*.9)/ch));
      const wave=Math.sin(b.phase)*.12;
      for(let gy=y0;gy<y1;gy++)for(let gx=x0;gx<x1;gx++){
        const [u,v]=[(gx*cw+cw/2-b.x)/span,(gy*ch+ch/2-b.y)/span];
        let inside=false,shade=1,glyphSet=glyphs;
        if(selected.key==='resources'){const cover=u>-.38&&u<.2&&Math.abs(v)<.34;const pages=u>=.2&&u<.52&&Math.abs(v)<.29;const spine=Math.abs(u-.2)<.035&&Math.abs(v)<.34;inside=cover||pages||spine;if(cover)glyphSet='[]#';else glyphSet='=+:';}
        else if(selected.key==='moth'){const body=Math.abs(v)<(.035+Math.max(0,-u)*.025)&&u>-.4&&u<.22;const wing=Math.abs(v)<(.13+Math.max(0,1-Math.abs(u-.02)/.72)*.36*(.45+.55*Math.abs(Math.sin(b.phase))))&&u>-.08&&u<.64;inside=body||wing;if(body)shade=.66;else if(Math.abs(v)>.25)shade=.9;}
        else if(selected.key==='rabbit'){inside=((u+.02)**2/.11+(v-.02)**2/.055<1)||((u-.2)**2/.012+(v+.07)**2/.01<1)||((u-.1)**2/.002+(v+.22)**2/.025<1)||((u-.02)**2/.002+(v+.22)**2/.025<1)||((u+.3)**2/.004+(v)**2/.004<1);glyphSet='8#%*';}
        else if(selected.key==='turtle'){inside=(u*u/.13+v*v/.09<1)||(u>.23&&u<.48&&Math.abs(v)<.075)||((u-.02)**2/.015+(Math.abs(v)-.27)**2/.025<1)||((u+.2)**2/.01+(Math.abs(v)-.2)**2/.015<1);if(u*u/.13+v*v/.09<1){shade=.72+.22*Math.sin(u*18)*Math.sin(v*18);glyphSet='=+*#';}}
        else if(selected.key==='squid'){inside=(u>-.1&&u<.46&&Math.abs(v)<.12*Math.sqrt(Math.max(0,1-Math.pow((u-.18)/.3,2))))||(u<-.1&&u>-.72&&Math.abs(v)<.025+(.72+u)*.035);if(u<-.1)glyphSet='.:|';}
        else if(selected.key==='owl'||selected.key==='eagle'){const wing=Math.abs(v)<(.045+Math.max(0,1-Math.abs(u)/.58)*.24)&&u>-.58&&u<.28;const body=(u+.02)**2/.075+(v)**2/.018<1;const head=(u-.2)**2/.012+v*v/.012<1;inside=wing||body||head;if(body||head){shade=1.08;glyphSet='o*#';}}
        else {const body=u>-.35&&u<.34&&Math.abs(v)<.08*Math.sqrt(Math.max(0,1-Math.pow(u/.38,2)));const fin=(u>-.08&&u<.12&&Math.abs(v)<.44*(.5+.5*Math.abs(Math.sin(b.phase))));const tail=u<-.25&&Math.abs(v)<(.2*(1+u));inside=body||fin||tail;if(fin)glyphSet='.:+';}
        if(!inside)continue;
        const dist=Math.hypot(u,v);const fog=(1-b.depth)*current.fade;const shimmer=1+(current.sparkle*.2*Math.sin(t*2+b.seed+u*9+v*6));const brightness=clamp(shade*(1-fog)*shimmer,.16,1.4);
        const seed=Math.floor(hash(b.seed+gx*17+gy*73)*glyphSet.length);const glyph=glyphSet[seed]||'.';
        const flicker=hash(Math.floor(t*6)+gx*31+gy*19+b.seed);
        const col=rgb.map(q=>Math.round(clamp(q*brightness*(.97+flicker*.06),0,255)));
        ctx.fillStyle='rgba('+col.join(',')+','+clamp(.18+b.depth*.78,0,1)+')';
        if(dist<radius*.72){ctx.fillRect(gx*cw+1,gy*ch+1,cw-1,ch-1);ctx.fillStyle='rgba(5,7,12,.54)';}
        ctx.font='600 '+Math.round(ch*.74)+'px ui-monospace, Menlo, monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(glyph,gx*cw+cw/2,gy*ch+ch/2+1);
      }
      if(span>85){const [ex,ey]=shape(selected.key==='rabbit'?.2:selected.key==='turtle'?.37:selected.key==='squid'?-.055:.2,selected.key==='rabbit'?-.09:0);ctx.fillStyle='#090a0d';ctx.font=Math.max(7,cw)+'px ui-monospace';ctx.fillText('●',ex,ey);}
    };
    const frame=(now:number)=>{
      const dt=Math.min(.05,(now-last)/1000||.016);last=now;elapsed+=dt;
      ctx.fillStyle='#06070c';ctx.fillRect(0,0,width,height);
      ctx.strokeStyle='rgba(255,255,255,'+(0.055*current.grid)+')';ctx.lineWidth=.6;
      for(let x=0;x<=width;x+=cw){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke();}
      for(let y=0;y<=height;y+=ch){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke();}
      if(!reduced){for(const b of flock){b.phase+=dt*(selected.key==='eagle'?.8:1.8);b.startled=Math.max(0,b.startled-dt);const aim=current.direction*Math.PI/180+Math.sin(elapsed*.13+b.seed)*current.sway;b.vx+=(Math.cos(aim)*selected.speed*current.speed*24-b.vx)*dt*1.4;b.vy+=(Math.sin(aim)*selected.speed*current.speed*24-b.vy)*dt*1.4;if(b.startled){b.vx*=1.015;b.vy*=1.015;}b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x>width+b.size)b.x=-b.size;if(b.x< -b.size)b.x=width+b.size;if(b.y>height+b.size)b.y=-b.size;if(b.y< -b.size)b.y=height+b.size;}}
      flock.sort((a,b)=>a.depth-b.depth);for(const b of flock)drawAnimal(b,elapsed);
      if(!reduced)raf.current=requestAnimationFrame(frame);
    };
    resize();const observer=new ResizeObserver(resize);observer.observe(canvas);canvas.addEventListener('pointermove',pointer);canvas.addEventListener('wheel',wheel,{passive:true});
    if(reduced){document.fonts?.ready.then(()=>frame(16));}else raf.current=requestAnimationFrame(frame);
    return()=>{cancelAnimationFrame(raf.current);observer.disconnect();canvas.removeEventListener('pointermove',pointer);canvas.removeEventListener('wheel',wheel)};
  },[active,current,selected]);
  useEffect(()=>draw(),[draw]);
  useEffect(()=>()=>cancelAnimationFrame(raf.current),[]);
  const speciesButtons=(Object.keys(pageSpecies) as PageKey[]).map((key,i)=>{const s=species.find(item=>item.key===pageSpecies[key])!;return <button key={key} type="button" role="radio" aria-checked={active===s.key} tabIndex={active===s.key?0:-1} className={active===s.key?'is-active':''} onClick={()=>{setActive(s.key);navigate(key==='home'?'/':`/${key}`)}} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=(i+(e.key==='ArrowRight'?1:7))%8;const nextPage=(Object.keys(pageSpecies) as PageKey[])[next];setActive(pageSpecies[nextPage]);navigate(nextPage==='home'?'/':`/${nextPage}`)}}}><i style={{'--swatch':s.color} as CSSProperties}/>{pageLabels[key]}</button>});
  const slider=(label:string,key:keyof Tweaks,min:number,max:number,step:number,help:string)=> <label className="ga-slider" title={help}><span>{label}</span><b>{Number(current[key]).toFixed(step<1?2:0)}</b><input type="range" min={min} max={max} step={step} value={current[key]} onChange={e=>change(key,Number(e.target.value))}/></label>;

  return <main className={embedded ? 'glyph-animals ga-embedded' : 'glyph-animals'}>
    <canvas ref={canvasRef} className="ga-field" aria-hidden="true"/>
    <Link to="/" className="ga-home" aria-label="NuraSkills home"><span className="ga-brand-mark"><i/><i/><i/></span><span className="ga-brand-copy">nura<span>skills</span><small>ENGINEER THE NEXT.</small></span></Link>
    <div className="ga-actions">
      <button className="ga-action-link ga-search-action ga-icon-only" type="button" onClick={()=>window.dispatchEvent(new Event('nura:open-search'))} aria-label="Search" title="Search"><Search size={18}/></button>
      <Link className="ga-action-link" to="/roadmaps">Explore <ArrowUpRight size={15}/></Link>
      <Link className="ga-action-link" to={user?'/dashboard':'/account'}>{user?'My learning':'Sign in'} <ArrowUpRight size={15}/></Link>
      <button className="ga-theme-toggle" type="button" aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Light mode':'Dark mode'} onClick={()=>{const next=theme==='dark'?'light':'dark';setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem('nura-theme',next);window.dispatchEvent(new CustomEvent('nura-theme-change',{detail:next}));}}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
    </div>
    <div className="ga-topbar"><div className="ga-choices" role="radiogroup" aria-label="Animal">{speciesButtons}</div></div>
    {page==='labs'&&<aside className="ga-lab-glass" aria-label="Example interactive lab">
      <div className="ga-lab-kicker"><span className="ga-live-dot"/> NURA LABS / LIVE PREVIEW</div>
      <div className="ga-lab-title-row"><div><h2>Gradient descent</h2><p>Find the minimum of a loss function.</p></div><span className="ga-lab-tag">ML · 01</span></div>
      <div className="ga-lab-equation">L(w) = w²</div>
      <div className="ga-lab-graph">
        <svg viewBox="0 0 300 138" role="img" aria-label="Loss curve showing the current gradient descent position">
          <defs><linearGradient id="gaLossFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#91a8ff" stopOpacity=".32"/><stop offset="100%" stopColor="#91a8ff" stopOpacity="0"/></linearGradient></defs>
          <path d="M18 12V116H286" fill="none" stroke="rgba(220,230,255,.28)" strokeWidth="1"/>
          <path d="M18 18 Q150 220 282 18 L282 116 L18 116Z" fill="url(#gaLossFill)"/>
          <path d="M18 18 Q150 220 282 18" fill="none" stroke="#a9bcff" strokeWidth="2.5"/>
          <path d={`M${150+demoX*54} ${116-demoLoss*21} L150 116`} stroke="#d9e2ff" strokeDasharray="3 4" opacity=".5"/>
          <circle cx={150+demoX*54} cy={116-demoLoss*21} r="5" fill="#fff" stroke="#93aaff" strokeWidth="3"/>
          <text x="18" y="132" fill="rgba(230,237,255,.55)" fontSize="9">−3</text><text x="147" y="132" fill="rgba(230,237,255,.55)" fontSize="9">0</text><text x="276" y="132" fill="rgba(230,237,255,.55)" fontSize="9">3</text>
        </svg>
      </div>
      <div className="ga-lab-metrics"><div><span>WEIGHT (w)</span><b>{demoX.toFixed(3)}</b></div><div><span>LOSS</span><b>{demoLoss.toFixed(4)}</b></div><div><span>STEPS</span><b>{demoSteps}</b></div></div>
      <label className="ga-lab-rate"><span>Learning rate <b>{demoRate.toFixed(2)}</b></span><input type="range" min=".05" max=".4" step=".01" value={demoRate} onChange={e=>{setDemoRate(Number(e.target.value));setDemoSteps(0)}}/></label>
      <div className="ga-lab-buttons"><button type="button" onClick={()=>setDemoSteps(v=>Math.min(30,v+1))}>Run step <ArrowUpRight size={14}/></button><button type="button" onClick={()=>setDemoSteps(0)}>Reset</button></div>
      <p className="ga-lab-note">Each step moves the weight downhill, reducing prediction error. This is the core idea behind training many machine-learning models.</p>
    </aside>}
    <p className="ga-hint">move cursor to scatter</p>
    <button className="ga-tweaks-open" onClick={()=>setPanel(v=>!v)}><SlidersHorizontal size={15}/> Tweaks</button>
    {panel&&<aside className="ga-panel"><header><b>Tweaks</b><div><button onClick={copy}><Copy size={12}/>{copied?'Copied':'Copy'}</button><button onClick={reset}><RotateCcw size={12}/>Reset</button><button className="ga-close" onClick={()=>setPanel(false)} aria-label="Close tweaks"><X size={15}/></button></div></header><div className="ga-panel-body">
      <h3>MOVEMENT</h3>{slider('Density','density',.1,4,.05,'Number of animals in the field.')}{slider('Direction','direction',0,360,1,'Direction of travel in degrees.')}{slider('Speed','speed',.1,3,.05,'Travel speed.')}{slider('Sway','sway',0,.6,.01,'Gentle variation in the flock heading.')}{slider('Size','size',.3,2.5,.05,'Scale of each animal.')}
      {active==='moth'&&<><h3>FLIGHT</h3>{slider('Flutter','flutter',0,2,.05,'Random flutter intensity.')}{slider('Glide','glide',0,3,.05,'Time spent gliding.')}{slider('Flap rate','flap',.1,3,.05,'Wingbeat rate.')}</>}
      {active==='rabbit'&&<><h3>HOPPING</h3>{slider('Burst length','burst',0,3,.05,'Length of running bursts.')}{slider('Pause length','pause',0,3,.05,'Rest between runs.')}{slider('Hop speed','hop',.1,3,.05,'Hopping cadence.')}{slider('Scare','scare',0,2,.05,'Startle response.')}</>}
      {active==='turtle'&&<><h3>SWIMMING</h3>{slider('Meander','meander',0,2,.05,'Lazy swimming curves.')}</>}
      {active==='squid'&&<><h3>SWIMMING</h3>{slider('Pulse rate','pulse',.1,3,.05,'Jet propulsion pulse rate.')}{slider('Arm length','arms',.2,2,.05,'Tentacle length.')}</>}
      {active==='owl'&&<><h3>FLIGHT</h3>{slider('Hover time','hover',.1,3,.05,'Time spent hovering.')}{slider('Swoop speed','swoop',.2,3,.05,'Speed during a swoop.')}</>}
      {active==='fish'&&<><h3>LEAPING</h3>{slider('Leap length','leap',.1,2,.05,'Distance of each leap.')}{slider('Leap height','height',0,2,.05,'Height of the leap.')}</>}
      {active==='eagle'&&<><h3>FLIGHT</h3>{slider('Wingbeat','wingbeat',.1,2,.05,'Wingbeat frequency.')}</>}
      {active==='resources'&&<><h3>READING</h3>{slider('Page drift','meander',0,2,.05,'Gentle motion variation for the resource glyphs.')}</>}
      <h3>LOOK</h3>{slider('Hue shift','hue',-180,180,1,'Rotate the animal palette.')}{slider('Sparkle','sparkle',0,1,.01,'Glyph shimmer amount.')}{slider('Distance fade','fade',0,1,.01,'Fade distant animals.')}{slider('Trail','trail',0,4,.05,'Trail intensity.')}{slider('Grid','grid',0,4,.05,'Background grid strength.')}{slider('ASCII detail','detail',.5,2,.05,'Character grid detail.')}
      <h3>CHAT GLASS</h3>{slider('Blur','blur',0,30,1,'Composer backdrop blur.')}{slider('Tint','tint',0,3,.05,'Glass tint amount.')}{slider('Edge','edge',0,2,.05,'Glass edge brightness.')}
    </div></aside>}
  </main>;
}
