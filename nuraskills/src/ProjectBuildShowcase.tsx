import { useEffect, useState } from 'react';

const buildStages = [
  { name: 'Discover', label: '01 / PROBLEM', detail: 'Define the outcome, users, constraints and acceptance criteria.', output: 'Project brief', status: 'SCOPE LOCKED', code: ['GOAL: reduce manual incident triage', 'INPUT: alerts + operational runbooks', 'OUTPUT: evidence-backed response plan'] },
  { name: 'Design', label: '02 / ARCHITECTURE', detail: 'Map the services and data flow before implementation begins.', output: 'System architecture', status: 'DESIGN MAPPED', code: ['Alert stream  →  Ingestion API', '                    ↓', '             Retrieval + context', '                    ↓', '              Agent workflow', '                    ↓', '          Evidence-backed response'] },
  { name: 'Build', label: '03 / IMPLEMENTATION', detail: 'Turn each component into a working, testable piece of software.', output: 'Working application', status: 'BUILD IN PROGRESS', code: ['async def investigate(alert):', '    context = await retrieve(alert)', '    plan = await agent.run(', '        alert=alert, context=context', '    )', '    return attach_evidence(plan)'] },
  { name: 'Validate', label: '04 / QUALITY', detail: 'Test expected behavior, failure cases and measurable quality.', output: 'Test report', status: 'CHECKS PASSING', code: ['✓  Unit tests          24 / 24', '✓  API contract          8 / 8', '✓  Retrieval relevance  92%', '✓  Evidence coverage    100%', '✓  Failure handling      PASS'] },
  { name: 'Ship', label: '05 / DELIVERY', detail: 'Package the application, document decisions and prepare it for users.', output: 'Deployable release', status: 'RELEASE READY', code: ['image: nura/incident-assistant:1.0', 'health:  healthy', 'tests:   passed', 'docs:    complete', 'release: v1.0.0  ●'] }
];

export default function ProjectBuildShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % buildStages.length), 2800);
    return () => window.clearInterval(timer);
  }, [paused]);
  const stage = buildStages[active];
  return <section className="ga-project-workbench" aria-label="Automated project build showcase">
    <div className="ga-project-head">
      <div className="ga-project-kicker"><span><i/> NURA BUILD LAB / LIVE PROJECT</span><b>BUILD / 0{active + 1}</b></div>
      <div className="ga-project-title"><div><h2>From brief to <em>working system.</em></h2><p>ONE PROJECT · FIVE ENGINEERING MILESTONES</p></div><span className="ga-project-counter">0{active + 1} / 05</span></div>
      <div className="ga-project-progress"><div><span>PROJECT LIFECYCLE</span><b>{stage.status}</b></div><div className="ga-project-track"><i style={{width: `${((active + 1) / buildStages.length) * 100}%`}}/></div></div>
    </div>
    <div className="ga-project-body">
      <div className="ga-project-stages">
        {buildStages.map((item, index) => <div key={item.name} className={`ga-project-stage ${index === active ? 'active' : ''} ${index < active ? 'complete' : ''}`}>
          <span className="ga-project-marker">{index < active ? '✓' : `0${index + 1}`}</span>
          <div><div className="ga-project-stage-meta"><span>{item.label}</span>{index === active && <b>NOW</b>}</div><h3>{item.name}</h3><p>{item.detail}</p><small>OUTPUT / {item.output}</small></div>
        </div>)}
      </div>
      <div className="ga-project-preview">
        <div className="ga-project-preview-top"><span><i/> LIVE WORKSPACE</span><span>nura / incident-assistant</span></div>
        <div className="ga-project-preview-tabs"><span className="selected">◫ {active === 0 ? 'brief.md' : active === 1 ? 'architecture.flow' : active === 2 ? 'investigate.py' : active === 3 ? 'test-report.log' : 'release.yml'}</span><span>⌁ main</span></div>
        <div className="ga-project-code" key={active}>{stage.code.map((line, index) => <div key={index}><i>{String(index + 1).padStart(2, '0')}</i><code>{line || ' '}</code></div>)}</div>
        <div className="ga-project-preview-foot"><span>{stage.output.toUpperCase()}</span><b>{stage.status}</b></div>
      </div>
    </div>
    <div className="ga-project-footer"><span>PLAN <b>→</b> DESIGN <b>→</b> BUILD <b>→</b> TEST <b>→</b> SHIP</span><div><button type="button" onClick={() => setPaused(value => !value)}>{paused ? '▶ Resume' : 'Ⅱ Pause'}</button><button type="button" onClick={() => { setActive(0); setPaused(false); }}>↺ Reset</button></div></div>
  </section>;
}
