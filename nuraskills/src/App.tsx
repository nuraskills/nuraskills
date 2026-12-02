
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence, type MotionStyle } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Cloud, Command, Cpu, ExternalLink, Github, Layers, Menu, Moon, Search, Sun, Terminal, X, Zap } from 'lucide-react';
import { technologies, projects, resources, stageFor, type Tech, type Project } from './data/content';

function Logo() {
  return <Link to="/" className="brand" aria-label="nuraskills home">
    <span className="brand-mark"><span/><span/><span/></span>
    <span>nura<span className="brand-light">skills</span><small>ENGINEER THE NEXT.</small></span>
  </Link>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('nura-theme') || 'dark');
  const loc = useLocation();

  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nura-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === 'Escape') setSearch(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return <>
    <header className="header">
      <div className="nav-wrap">
        <Logo/>
        <nav className={menu ? 'nav open' : 'nav'}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/paths">Learning paths</NavLink>
          <NavLink to="/roadmaps">Roadmaps</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn search-trigger" onClick={() => setSearch(true)} aria-label="Search">
            <Search size={17}/><kbd>⌘ K</kbd>
          </button>
          <button className="icon-btn theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}
          </button>
          <Link className="button button-small" to="/paths">Explore <ArrowUpRight size={14}/></Link>
          <button className="icon-btn mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
            {menu ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
    <AnimatePresence>
      {search && <SearchDialog close={() => setSearch(false)}/>}
    </AnimatePresence>
  </>;
}

function SearchDialog({ close }: { close: () => void }) {
  const [q, setQ] = useState('');
  const nav = useNavigate();

  const results = useMemo(() => {
    const s = q.toLowerCase().trim();
    if (!s) return [];

    return [
      ...technologies.map(t => ({ title: t.name, sub: 'Learning path', to: `/paths/${t.id}` })),
      ...technologies.flatMap(t => t.modules.map((m, i) => ({
        title: m,
        sub: `${t.name} · ${stageFor(i, t.modules.length)}`,
        to: `/topic/${t.id}/${i}`
      }))),
      ...projects.map(p => ({ title: p.title, sub: `Project · ${p.tech.toUpperCase()}`, to: `/project/${p.id}` })),
      ...resources.map(r => ({ title: r.title, sub: `Resource · ${r.category}`, to: '/resources' }))
    ].filter(x => (x.title + ' ' + x.sub).toLowerCase().includes(s)).slice(0, 9);
  }, [q]);

  return <motion.div
    className="search-overlay"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onMouseDown={e => { if (e.target === e.currentTarget) close(); }}
  >
    <motion.div className="search-modal" initial={{ y: 18, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: .98 }}>
      <div className="search-input">
        <Search/>
        <input autoFocus placeholder="Search technologies, topics, projects..." value={q} onChange={e => setQ(e.target.value)}/>
        <button className="icon-btn" onClick={close}><X/></button>
      </div>
      <div className="search-results">
        {!q && <p className="muted search-hint">Search across learning paths, roadmap modules, projects and resources.</p>}
        {q && results.length === 0 && <p className="muted search-hint">No matches yet. Try “Kubernetes”, “Python” or “Git”.</p>}
        {results.map((r, i) => <button className="search-result" key={r.to + r.title + i} onClick={() => { nav(r.to); close(); }}>
          <span><b>{r.title}</b><small>{r.sub}</small></span>
          <ArrowUpRight size={16}/>
        </button>)}
      </div>
      <div className="search-foot">
        <span><kbd>↵</kbd> to open</span>
        <span><kbd>esc</kbd> to close</span>
      </div>
    </motion.div>
  </motion.div>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>;
}

function SectionHead({ eyebrow, title, desc, link }: {
  eyebrow: string;
  title: string;
  desc: string;
  link?: { to: string; text: string };
}) {
  return <div className="section-head">
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
    {link && <Link className="text-link" to={link.to}>{link.text}<ArrowUpRight size={15}/></Link>}
  </div>;
}

function TechCard({ tech, index }: { tech: Tech; index: number }) {
  return <motion.article
    className="tech-card"
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .16 }}
    transition={{ delay: index * .06, duration: .5 }}
    style={{ '--tech': tech.color } as unknown as MotionStyle}
  >
    <div className="card-top">
      <span className="tech-icon">{tech.icon}</span>
      <span className="card-index">0{index + 1}</span>
    </div>
    <div className="card-tag">{tech.tag}</div>
    <h3>{tech.name}</h3>
    <p>{tech.description}</p>
    <div className="card-meta">
      <span>{tech.level}</span>
      <span>{tech.modules.length} MODULES</span>
    </div>
    <div className="module-preview">
      {tech.modules.slice(0, 3).map(m => <span key={m}>{m}</span>)}
      <span>+{tech.modules.length - 3} more</span>
    </div>
    <Link to={`/paths/${tech.id}`} className="card-link">Explore learning path <ArrowUpRight size={16}/></Link>
  </motion.article>;
}

function Home() {
  return <>
    <main>
      <section className="hero container">
        <div className="hero-grid"/>
        <div className="hero-copy">
          <Eyebrow>THE NEXT GENERATION OF ENGINEERING</Eyebrow>
          <h1>ENGINEER<br/>YOUR <span className="gradient-text">FUTURE.</span></h1>
          <p className="hero-lead">Master the technologies shaping tomorrow. From Artificial Intelligence to Cloud Native Engineering, build the skills that move the world forward.</p>
          <p className="hero-support">Learn deeply. Build practically. Stay future-ready.</p>
          <div className="hero-actions">
            <Link className="button" to="/paths">Explore learning paths <ArrowUpRight size={16}/></Link>
            <Link className="button button-ghost" to="/roadmaps">Discover roadmaps <ArrowRight size={16}/></Link>
          </div>
          <div className="hero-tech">
            {['AI', 'ML', 'KUBERNETES', 'CLOUD', 'GIT', 'LINUX'].map(x => <span key={x}>{x}</span>)}
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract glowing orbital technology illustration">
          <div className="orbit orbit-one"/>
          <div className="orbit orbit-two"/>
          <div className="orbit orbit-three"/>
          <div className="core"><div className="core-inner"><span>n.</span></div></div>
          <div className="orb-label label-ai"><span/>NEURAL SYSTEMS</div>
          <div className="orb-label label-cloud"><span/>CLOUD NATIVE</div>
          <div className="orb-label label-data"><span/>INTELLIGENCE / 01</div>
          <div className="art-cross cross-one">✳</div>
          <div className="art-cross cross-two">✧</div>
          <div className="art-caption">FIG 01 — THE ENGINEERING FRONTIER</div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE <ArrowDown size={13}/></span>
          <span>BUILT FOR THE CURIOUS. DESIGNED FOR THE DOERS.</span>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-inner">
          <div><b>06</b><span>TECHNOLOGY DOMAINS</span></div>
          <div><b>70<span>+</span></b><span>LEARNING MODULES</span></div>
          <div><b>22</b><span>HANDS-ON PROJECTS</span></div>
          <div><b>∞</b><span>ROOM TO GROW</span></div>
        </div>
      </section>

      <section className="section container" id="paths">
        <SectionHead eyebrow="THE KNOWLEDGE STACK / 01" title="MASTER THE TECHNOLOGIES THAT MATTER." desc="Explore carefully structured learning paths designed to take you from fundamentals to advanced engineering." link={{ to: '/paths', text: 'View all paths' }}/>
        <div className="tech-grid">{technologies.map((t, i) => <TechCard tech={t} index={i} key={t.id}/>)}</div>
      </section>

      <section className="roadmap-band">
        <div className="container roadmap-band-inner">
          <div>
            <Eyebrow>YOUR NEXT MOVE / 02</Eyebrow>
            <h2>Your journey from<br/><span className="gradient-text">beginner to expert.</span></h2>
            <p>Clear milestones. Logical progression. Practical checkpoints. A roadmap that turns curiosity into capability.</p>
            <Link className="button" to="/roadmaps">Explore roadmaps <ArrowUpRight size={16}/></Link>
          </div>
          <div className="roadmap-visual">
            <div className="roadmap-line"/>
            {['01', '02', '03'].map((n, i) => <div className={`roadmap-node node-${i + 1}`} key={n}>
              <span>{n}</span>
              <div><b>{['FOUNDATIONS', 'GO DEEPER', 'ENGINEER'][i]}</b><small>{['Build your base', 'Connect the concepts', 'Ship real systems'][i]}</small></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHead eyebrow="LEARN BY DOING / 03" title="STOP LEARNING. START BUILDING." desc="Turn technical knowledge into real-world engineering experience." link={{ to: '/projects', text: 'Explore projects' }}/>
        <div className="project-feature-grid">{projects.slice(0, 3).map((p, i) => <ProjectCard project={p} key={p.id} index={i}/>)}</div>
      </section>

      <section className="why-section">
        <div className="container">
          <SectionHead eyebrow="THE NURA METHOD / 04" title="NOT JUST LEARNING. ENGINEERING YOUR FUTURE." desc="A better way to grow: intentional learning, meaningful practice, and a mindset built for what's next."/>
          <div className="why-grid">
            <div className="why-item"><span>01 / LEARN DEEPLY</span><BookOpen/><h3>Build a foundation<br/>that lasts.</h3><p>Structured learning paths and carefully organized resources help you understand the why, not just memorize the how.</p></div>
            <div className="why-item"><span>02 / BUILD PRACTICALLY</span><Layers/><h3>Turn knowledge<br/>into momentum.</h3><p>Apply your skills through hands-on projects, real-world scenarios, and engineering challenges.</p></div>
            <div className="why-item"><span>03 / STAY FUTURE-READY</span><Zap/><h3>Keep moving<br/>with the frontier.</h3><p>Keep learning as technologies evolve and develop the skills needed for tomorrow's engineering landscape.</p></div>
          </div>
        </div>
      </section>

      <section className="section container journey">
        <SectionHead eyebrow="THE LEARNING LOOP / 05" title="FROM YOUR FIRST COMMAND TO YOUR NEXT BIG BREAKTHROUGH." desc="A simple, repeatable journey from exploration to engineering confidence."/>
        <div className="journey-steps">
          {[
            ['01', 'EXPLORE', 'Discover technologies and understand their fundamentals.'],
            ['02', 'LEARN', 'Follow structured roadmaps and curated resources.'],
            ['03', 'BUILD', 'Create hands-on projects and practice real-world scenarios.'],
            ['04', 'MASTER', 'Advance your skills and develop engineering confidence.']
          ].map(s => <div className="journey-step" key={s[0]}>
            <span>{s[0]}</span><div className="step-connector"/><h3>{s[1]}</h3><p>{s[2]}</p>
          </div>)}
        </div>
      </section>

      <section className="cta-section container">
        <div className="cta-box">
          <div className="cta-glow"/>
          <Eyebrow>THE FUTURE ISN'T A SPECTATOR SPORT</Eyebrow>
          <h2>Build what<br/><span className="gradient-text">comes next.</span></h2>
          <p>Choose a path. Start with one concept. Keep building.</p>
          <Link to="/paths" className="button">Start exploring <ArrowUpRight size={16}/></Link>
          <span className="cta-coordinate">12° 58' N / 77° 35' E — THE FRONTIER IS EVERYWHERE</span>
        </div>
      </section>
    </main>
  </>;
}

function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <motion.article className="project-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }}>
    <div className="project-visual">
      <span>{project.tech.toUpperCase()} / FIELD PROJECT</span>
      <div className="project-glyph">{project.tech === 'ai' ? '✳' : project.tech === 'ml' ? '◈' : project.tech === 'cloud' ? '☁' : project.tech === 'git' ? '⌘' : project.tech === 'linux' ? '⌁' : '⬡'}</div>
      <small>BUILD / 0{index + 1}</small>
    </div>
    <div className="project-card-body">
      <div className="project-meta"><span>{project.tech.toUpperCase()}</span><span>{project.difficulty}</span></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="stack-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      <Link to={`/project/${project.id}`} className="card-link">View project brief <ArrowUpRight size={15}/></Link>
    </div>
  </motion.article>;
}

function Footer() {
  return <footer className="footer">
    <div className="container">
      <div className="footer-top">
        <div><Logo/><p>Engineer the next.<br/>Build what matters.</p></div>
        <div className="footer-col"><b>EXPLORE</b>{technologies.map(t => <Link key={t.id} to={`/paths/${t.id}`}>{t.name}</Link>)}</div>
        <div className="footer-col"><b>LEARN</b><Link to="/roadmaps">Roadmaps</Link><Link to="/projects">Projects</Link><Link to="/resources">Resources</Link><a href="https://kubernetes.io/docs/" target="_blank" rel="noreferrer">Documentation ↗</a></div>
        <div className="footer-col"><b>PLATFORM</b><Link to="/about">About nuraskills</Link><Link to="/about">Learning philosophy</Link><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <Github size={13}/></a></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} NURASKILLS. ENGINEER THE NEXT.</span>
        <span>MADE FOR THE BUILDERS OF TOMORROW.</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button>
      </div>
    </div>
  </footer>;
}

function Paths() {
  return <main className="page container">
    <PageIntro eyebrow="THE KNOWLEDGE STACK" title={<>Choose your<br/><span className="gradient-text">direction.</span></>} desc="Six domains. One mission: help you build the skills that move technology forward."/>
    <div className="tech-grid page-tech-grid">{technologies.map((t, i) => <TechCard tech={t} index={i} key={t.id}/>)}</div>
  </main>;
}

function PageIntro({ eyebrow, title, desc }: { eyebrow: string; title: ReactNode; desc: string }) {
  return <div className="page-intro"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{desc}</p></div>;
}

function PathDetail() {
  const { id = '' } = useParams();
  const tech = technologies.find(t => t.id === id);
  if (!tech) return <NotFound/>;

  return <main className="page container">
    <Link to="/paths" className="back-link"><ArrowLeft size={15}/> All learning paths</Link>
    <div className="detail-hero" style={{ '--tech': tech.color } as CSSProperties}>
      <span className="detail-icon">{tech.icon}</span>
      <Eyebrow>{tech.tag} / LEARNING PATH</Eyebrow>
      <h1>{tech.name}<br/><span className="gradient-text">Roadmap.</span></h1>
      <p>{tech.description}</p>
      <div className="detail-stats">
        <span>{tech.modules.length} MODULES</span>
        <span>{tech.level.toUpperCase()}</span>
        <span>3 LEARNING STAGES</span>
      </div>
    </div>
    <div className="detail-section-head">
      <div>
        <Eyebrow>THE CURRICULUM</Eyebrow>
        <h2>Learn in the right order.</h2>
        <p>Move through the foundations, connect the concepts, and finish by engineering real systems.</p>
      </div>
      <Link to={`/roadmaps/${tech.id}`} className="button button-ghost">Open full roadmap <ArrowUpRight size={15}/></Link>
    </div>
    <div className="module-list">
      {tech.modules.map((m, i) => <Link to={`/topic/${tech.id}/${i}`} className="module-row" key={m}>
        <span className="module-number">{String(i + 1).padStart(2, '0')}</span>
        <span className="module-name">{m}</span>
        <span className="stage-pill">{stageFor(i, tech.modules.length)}</span>
        <ArrowUpRight size={16}/>
      </Link>)}
    </div>
  </main>;
}

function Roadmaps() {
  return <main className="page container">
    <PageIntro eyebrow="THE ENGINEERING ROUTE" title={<>Progress with<br/><span className="gradient-text">purpose.</span></>} desc="A clear sequence of concepts for every technology. Pick a domain and follow the milestones from first principles to advanced practice."/>
    <div className="roadmap-list">
      {technologies.map((t, i) => <Link to={`/roadmaps/${t.id}`} className="roadmap-list-row" key={t.id} style={{ '--tech': t.color } as CSSProperties}>
        <span className="roadmap-list-icon">{t.icon}</span>
        <div><small>0{i + 1} / {t.tag}</small><h3>{t.name}</h3><p>{t.modules.length} modules · Beginner to advanced</p></div>
        <div className="mini-stages"><span>BEGINNER</span><i/><span>INTERMEDIATE</span><i/><span>ADVANCED</span></div>
        <ArrowUpRight/>
      </Link>)}
    </div>
  </main>;
}

function RoadmapDetail() {
  const { id = '' } = useParams();
  const tech = technologies.find(t => t.id === id);
  if (!tech) return <NotFound/>;

  return <main className="page container">
    <Link to="/roadmaps" className="back-link"><ArrowLeft size={15}/> All roadmaps</Link>
    <PageIntro eyebrow={`${tech.tag} / ROADMAP`} title={<>{tech.name}<br/><span className="gradient-text">from zero to capable.</span></>} desc="Follow the recommended learning sequence. Each milestone opens a focused topic guide with core concepts, practice ideas, and the next step."/>
    <div className="roadmap-timeline">
      {tech.modules.map((m, i) => <Link to={`/topic/${tech.id}/${i}`} className="timeline-item" key={m}>
        <div className="timeline-marker"><span>{String(i + 1).padStart(2, '0')}</span></div>
        <div className="timeline-content">
          <div className="timeline-meta"><span>{stageFor(i, tech.modules.length)}</span><span>MODULE {String(i + 1).padStart(2, '0')}</span></div>
          <h3>{m}</h3>
          <p>{topicDescription(m, tech.name)}</p>
          <span className="timeline-open">Explore topic <ArrowUpRight size={14}/></span>
        </div>
      </Link>)}
    </div>
  </main>;
}

function topicDescription(topic: string, tech: string) {
  return `${topic} is an important building block in ${tech}. Understand the underlying ideas, learn the vocabulary and tools, then reinforce your knowledge with a small practical exercise.`;
}

function TopicDetail() {
  const { id = '', index = '0' } = useParams();
  const tech = technologies.find(t => t.id === id);
  const i = Number(index);
  if (!tech || !tech.modules[i]) return <NotFound/>;

  const topic = tech.modules[i];
  const prev = i > 0 ? i - 1 : null;
  const next = i < tech.modules.length - 1 ? i + 1 : null;
  const concepts = [
    `Understand the purpose and vocabulary of ${topic.toLowerCase()}.`,
    `Identify the core components and how they fit into ${tech.name}.`,
    `Recognize common patterns, trade-offs, and failure modes.`,
    `Apply the concept in a small, repeatable workflow.`
  ];

  return <main className="page container">
    <Link to={`/roadmaps/${id}`} className="back-link"><ArrowLeft size={15}/> Back to {tech.short} roadmap</Link>
    <div className="topic-hero">
      <Eyebrow>{tech.tag} / {stageFor(i, tech.modules.length)} / MODULE {String(i + 1).padStart(2, '0')}</Eyebrow>
      <h1>{topic}<span className="gradient-text">.</span></h1>
      <p>{topicDescription(topic, tech.name)}</p>
    </div>
    <div className="topic-layout">
      <article className="topic-main">
        <section>
          <Eyebrow>01 / OVERVIEW</Eyebrow>
          <h2>What you'll understand</h2>
          <p>{topic} gives you a practical piece of the {tech.name} toolkit. Focus on the concepts first, then connect them to a real implementation and learn when this technique is useful.</p>
        </section>
        <section>
          <Eyebrow>02 / WHY IT MATTERS</Eyebrow>
          <h2>Context before commands.</h2>
          <p>Strong engineers understand not only how a tool works, but why it exists, what problem it solves, and where its limits are. This topic helps you make better technical decisions as your systems grow.</p>
        </section>
        <section>
          <Eyebrow>03 / CORE CONCEPTS</Eyebrow>
          <h2>Key ideas to master.</h2>
          <ul className="concept-list">{concepts.map(c => <li key={c}><Check size={16}/>{c}</li>)}</ul>
        </section>
        <section>
          <Eyebrow>04 / PRACTICE</Eyebrow>
          <h2>Make it tangible.</h2>
          <div className="exercise-box">
            <Terminal size={20}/>
            <div><b>Try this exercise</b><p>Write down a real problem where {topic.toLowerCase()} would be useful. Sketch the steps, identify the inputs and expected output, then build the smallest working example you can.</p></div>
          </div>
        </section>
        <section>
          <Eyebrow>05 / KEEP EXPLORING</Eyebrow>
          <h2>Recommended documentation.</h2>
          <a className="resource-inline" href={tech.id === 'ai' ? 'https://huggingface.co/learn' : tech.id === 'ml' ? 'https://scikit-learn.org/stable/user_guide.html' : tech.id === 'kubernetes' ? 'https://kubernetes.io/docs/' : tech.id === 'cloud' ? 'https://docs.aws.amazon.com/' : tech.id === 'git' ? 'https://git-scm.com/doc' : 'https://www.kernel.org/doc/'} target="_blank" rel="noreferrer">Official {tech.name} documentation <ExternalLink size={15}/></a>
        </section>
        <div className="topic-pager">
          {prev !== null ? <Link to={`/topic/${id}/${prev}`}><small>PREVIOUS TOPIC</small><b>← {tech.modules[prev]}</b></Link> : <span/>}
          {next !== null ? <Link to={`/topic/${id}/${next}`}><small>NEXT TOPIC</small><b>{tech.modules[next]} →</b></Link> : <Link to={`/paths/${id}`}><small>PATH COMPLETE</small><b>Back to learning path →</b></Link>}
        </div>
      </article>
      <aside className="topic-aside">
        <span className="aside-label">YOUR PROGRESS</span>
        <b>{String(i + 1).padStart(2, '0')} <small>/ {String(tech.modules.length).padStart(2, '0')}</small></b>
        <div className="progress-track"><i style={{ width: `${(i + 1) / tech.modules.length * 100}%` }}/></div>
        <p>Module {i + 1} of {tech.modules.length} in this learning path. Progress is not saved automatically.</p>
        <span className="aside-label">RELATED PROJECTS</span>
        {projects.filter(p => p.tech === id).slice(0, 2).map(p => <Link className="aside-project" to={`/project/${p.id}`} key={p.id}>{p.title}<ArrowUpRight size={14}/></Link>)}
      </aside>
    </div>
  </main>;
}

function Projects() {
  const [filter, setFilter] = useState('all');
  const [level, setLevel] = useState('all');
  const filtered = projects.filter(p => (filter === 'all' || p.tech === filter) && (level === 'all' || p.difficulty === level));

  return <main className="page container">
    <PageIntro eyebrow="THE BUILD LAB" title={<>Ideas into<br/><span className="gradient-text">working systems.</span></>} desc="Practice the craft of engineering. Pick a challenge, follow the implementation milestones, and publish something real."/>
    <div className="filter-bar">
      <div className="filter-group">
        <span>DOMAIN</span>
        {['all', ...technologies.map(t => t.id)].map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f === 'all' ? 'All' : f === 'kubernetes' ? 'Kubernetes' : f.toUpperCase()}</button>)}
      </div>
      <select value={level} onChange={e => setLevel(e.target.value)} aria-label="Filter by difficulty">
        <option value="all">All difficulty</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option>
      </select>
    </div>
    <p className="result-count">SHOWING {filtered.length} PROJECTS</p>
    <div className="project-grid">{filtered.map((p, i) => <ProjectCard project={p} key={p.id} index={i}/>)}</div>
    {filtered.length === 0 && <div className="empty-state">No projects match these filters.</div>}
  </main>;
}

function ProjectDetail() {
  const { id = '' } = useParams();
  const p = projects.find(x => x.id === id);
  if (!p) return <NotFound/>;

  return <main className="page container">
    <Link to="/projects" className="back-link"><ArrowLeft size={15}/> All projects</Link>
    <div className="project-detail-hero">
      <Eyebrow>{p.tech.toUpperCase()} / FIELD PROJECT</Eyebrow>
      <h1>{p.title}<span className="gradient-text">.</span></h1>
      <p>{p.description}</p>
      <div className="detail-stats"><span>{p.difficulty.toUpperCase()}</span><span>{p.stack.length} CORE TECHNOLOGIES</span><span>BUILD BRIEF</span></div>
    </div>
    <div className="project-detail-grid">
      <article>
        <Eyebrow>01 / THE OUTCOME</Eyebrow>
        <h2>What you'll build.</h2>
        <p>{p.outcome}</p>
        <Eyebrow>02 / IMPLEMENTATION</Eyebrow>
        <h2>Suggested build sequence.</h2>
        <div className="build-steps">{p.steps.map((s, i) => <div key={s}><span>0{i + 1}</span><p>{s}</p></div>)}</div>
        <Eyebrow>03 / TECHNOLOGY STACK</Eyebrow>
        <div className="stack-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
        <a className="button button-ghost docs-button" href={p.url} target="_blank" rel="noreferrer">Open official documentation <ExternalLink size={15}/></a>
      </article>
      <aside className="project-aside">
        <div className="project-visual large">
          <span>BUILD / SHIP / LEARN</span>
          <div className="project-glyph">{p.tech === 'ai' ? '✳' : p.tech === 'ml' ? '◈' : p.tech === 'cloud' ? '☁' : p.tech === 'git' ? '⌘' : p.tech === 'linux' ? '⌁' : '⬡'}</div>
          <small>NURASKILLS FIELD NOTES</small>
        </div>
        <p>Build in public. Document your decisions. Treat every iteration as a chance to improve your engineering judgement.</p>
      </aside>
    </div>
  </main>;
}

function Resources() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All categories');
  const [tech, setTech] = useState('all');
  const cats = ['All categories', ...Array.from(new Set(resources.map(r => r.category)))];

  const filtered = resources.filter(r =>
    (cat === 'All categories' || r.category === cat) &&
    (tech === 'all' || r.tech === tech) &&
    (r.title + ' ' + r.description + ' ' + r.tech + ' ' + r.category).toLowerCase().includes(q.toLowerCase())
  );

  return <main className="page container">
    <PageIntro eyebrow="THE REFERENCE LIBRARY" title={<>Your toolkit for<br/><span className="gradient-text">going further.</span></>} desc="A curated starting point for the documentation, courses, and practical material that help you keep moving."/>
    <div className="resource-controls">
      <label className="resource-search"><Search size={17}/><input placeholder="Search resources..." value={q} onChange={e => setQ(e.target.value)}/></label>
      <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Filter resource category">{cats.map(c => <option key={c}>{c}</option>)}</select>
      <select value={tech} onChange={e => setTech(e.target.value)} aria-label="Filter technology">
        <option value="all">All technologies</option>
        {technologies.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>
    </div>
    <p className="result-count">{filtered.length} RESOURCES / LOCALLY CURATED</p>
    <div className="resource-grid">
      {filtered.map(r => <article className="resource-card" key={r.title}>
        <div className="resource-card-top"><span>{r.kind}</span><span>{r.tech.toUpperCase()}</span></div>
        <h3>{r.title}</h3><p>{r.description}</p>
        <div className="resource-card-bottom">
          <span>{r.category}</span>
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={`Open ${r.title}`}><ArrowUpRight size={17}/></a>
        </div>
      </article>)}
    </div>
    {filtered.length === 0 && <div className="empty-state">No resources found. Try another search or filter.</div>}
  </main>;
}

function About() {
  return <main className="page container">
    <PageIntro eyebrow="WHY WE EXIST" title={<>Engineering is<br/><span className="gradient-text">a lifelong practice.</span></>} desc="nuraskills is a technology upskilling initiative built around a simple belief: the best way to understand the future is to learn how to build it."/>
    <div className="about-grid">
      <div><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>Learn deeply.<br/>Build practically.<br/><span className="gradient-text">Stay future-ready.</span></h2></div>
      <div>
        <p>Technology changes quickly. Fundamentals, curiosity, and the ability to learn continuously are what help engineers adapt. nuraskills brings together structured roadmaps, practical projects, and trusted learning resources so the next step is always clear.</p>
        <p>This is an educational resource, not a credentialing program. Use the paths as a guide, experiment with the projects, and make the learning your own.</p>
        <Link to="/paths" className="button">Find your path <ArrowUpRight size={15}/></Link>
      </div>
    </div>
    <div className="about-principles">
      {[
        ['01', 'CLARITY', 'A logical path through complex technical subjects.'],
        ['02', 'CRAFT', 'Practice that turns concepts into working systems.'],
        ['03', 'CURIOSITY', 'A habit of exploration that lasts beyond any one tool.']
      ].map(x => <div key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><p>{x[2]}</p></div>)}
    </div>
  </main>;
}

function NotFound() {
  return <main className="page container not-found">
    <Eyebrow>404 / ROUTE NOT FOUND</Eyebrow>
    <h1>Lost in<br/><span className="gradient-text">the stack.</span></h1>
    <p>This page doesn't exist yet. Let's get you back to the learning paths.</p>
    <Link className="button" to="/">Return home <ArrowUpRight size={15}/></Link>
  </main>;
}

export default function App() {
  const loc = useLocation();

  useEffect(() => {
    document.title = loc.pathname === '/'
      ? 'nuraskills — Engineer the next.'
      : `${loc.pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'nuraskills'} — nuraskills`;
  }, [loc.pathname]);

  return <>
    <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/paths" element={<Paths/>}/>
      <Route path="/paths/:id" element={<PathDetail/>}/>
      <Route path="/roadmaps" element={<Roadmaps/>}/>
      <Route path="/roadmaps/:id" element={<RoadmapDetail/>}/>
      <Route path="/topic/:id/:index" element={<TopicDetail/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/project/:id" element={<ProjectDetail/>}/>
      <Route path="/resources" element={<Resources/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    <Footer/>
  </>;
}
