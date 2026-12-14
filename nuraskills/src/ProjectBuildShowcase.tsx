import { useEffect, useState } from 'react';

type ProjectStage = {
  name: string; label: string; detail: string; output: string; status: string;
  file: string; language: string; code: string[]; terminal: string;
};

const renderProjectCodeLine = (line: string) => {
  if (!line.trim()) return ' ';
  if (/^\\s*(#|[-*] )/.test(line)) return <span className="ga-code-comment">{line}</span>;
  const tokenPattern = /(#[^\\n]*|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\\b(?:async|def|await|return|if|else|for|in|from|import|class|try|except|raise|True|False|None|and|or|not)\\b|\\b(?:true|false|null)\\b|\\b\\d+(?:\\.\\d+)?\\b|\\b[A-Z_]{2,}\\b)/g;
  const parts = line.split(tokenPattern);
  return parts.map((part, index) => {
    if (!part) return null;
    let className = '';
    if (/^#/.test(part)) className = 'ga-code-comment';
    else if (/^(["']).*\\1$/.test(part)) className = 'ga-code-string';
    else if (/^(async|def|await|return|if|else|for|in|from|import|class|try|except|raise|True|False|None|and|or|not)$/.test(part)) className = 'ga-code-keyword';
    else if (/^(true|false|null)$/.test(part)) className = 'ga-code-boolean';
    else if (/^\\d/.test(part)) className = 'ga-code-number';
    else if (/^[A-Z_]{2,}$/.test(part)) className = 'ga-code-constant';
    return className ? <span className={className} key={index}>{part}</span> : part;
  });
};

const buildStages: ProjectStage[] = [
  {
    name: 'Discover', label: '01 / PRODUCT BRIEF',
    detail: 'A SaaS support team receives 2,000+ tickets a day. Agents lose time searching old resolutions and manually routing urgent issues.',
    output: 'Product requirements', status: 'SCOPE DEFINED',
    file: 'docs/product-brief.md', language: 'MARKDOWN',
    code: [
      '# Support Operations Copilot', '',
      'Problem: slow, inconsistent ticket handling.',
      'Users: support agents and team leads.', '',
      'Functional requirements',
      '- Classify topic, intent and urgency.',
      '- Retrieve relevant, approved help articles.',
      '- Draft a cited response for agent review.',
      '- Route billing, security and outage cases.', '',
      'Non-functional requirements',
      '- P95 API latency below 2 seconds.',
      '- Never send a reply without human approval.',
      '- Keep tenant data isolated.',
      '- Log every model decision and source.', '',
      'Success metric: reduce median first-response',
      'time by 30% without lowering CSAT.'
    ],
    terminal: '$ discovery complete  •  4 user journeys  •  12 acceptance criteria'
  },
  {
    name: 'Design', label: '02 / SYSTEM ARCHITECTURE',
    detail: 'Separate ingestion, retrieval, model inference and agent approval. Persist tenant-scoped data and make every generated answer traceable.',
    output: 'Architecture + data model', status: 'DESIGN REVIEWED',
    file: 'architecture/system-flow.mmd', language: 'ARCHITECTURE',
    code: [
      'SUPPORT CHANNELS',
      '  Email  ·  Web form  ·  Helpdesk API',
      '                 │',
      '                 ▼',
      '        FastAPI / Ingestion',
      '       validate · deduplicate',
      '                 │',
      '        ┌────────┴────────┐',
      '        ▼                 ▼',
      '  PostgreSQL          Redis Queue',
      '  tickets + users     async jobs',
      '        │                 │',
      '        │          Embedding worker',
      '        │                 ▼',
      '        └──────► pgvector retrieval',
      '                         │',
      '                  LLM + guardrails',
      '                         │',
      '                 cited draft response',
      '                         │',
      '                 Agent approval UI'
    ],
    terminal: 'DESIGN: FastAPI · PostgreSQL/pgvector · Redis · object storage · LLM gateway'
  },
  {
    name: 'Build', label: '03 / BACKEND IMPLEMENTATION',
    detail: 'Implement tenant-aware retrieval, confidence-aware routing and response drafts with source citations. Keep model calls behind a service boundary.',
    output: 'API + retrieval pipeline', status: 'CORE SERVICES BUILT',
    file: 'app/services/ticket_assistant.py', language: 'PYTHON',
    code: [
      'async def prepare_ticket(ticket, tenant_id):',
      '    clean = normalize_text(ticket.description)',
      '    vector = await embeddings.create(clean)', '',
      '    matches = await knowledge.search(',
      '        tenant_id=tenant_id,',
      '        embedding=vector,',
      '        limit=5, min_score=0.78,',
      '    )', '',
      '    result = await classifier.predict(',
      '        subject=ticket.subject,',
      '        body=clean,',
      '    )', '',
      '    if result.confidence < 0.82:',
      '        return NeedsHumanReview(reason="low_confidence")', '',
      '    return await draft_with_citations(',
      '        ticket=ticket, sources=matches,',
      '        category=result.category,',
      '    )'
    ],
    terminal: 'POST /v1/tickets/{id}/assist  →  202 Accepted  ·  job queued'
  },
  {
    name: 'Validate', label: '04 / EVALUATION & SECURITY',
    detail: 'Measure routing quality and retrieval relevance on a labelled test set. Exercise tenant isolation, prompt injection and failure paths.',
    output: 'Evaluation + test report', status: 'QUALITY GATES PASSING',
    file: 'evals/release-gate.json', language: 'JSON',
    code: [
      '{',
      '  "dataset": "support_eval_v3",',
      '  "examples": 1200,',
      '  "classification": {',
      '    "macro_f1": 0.91,',
      '    "urgent_recall": 0.97',
      '  },',
      '  "retrieval": {',
      '    "recall_at_5": 0.94,',
      '    "citation_coverage": 1.0',
      '  },',
      '  "safety": {',
      '    "cross_tenant_tests": "passed",',
      '    "prompt_injection_suite": "passed",',
      '    "human_approval_required": true',
      '  },',
      '  "latency": { "p95_ms": 1640 },',
      '  "release_gate": "pass"',
      '}'
    ],
    terminal: 'Illustrative release gate  •  1,200 eval cases  •  186 unit tests  •  32 security checks'
  },
  {
    name: 'Ship', label: '05 / PRODUCTION DELIVERY',
    detail: 'Deploy API and workers separately, run database migrations, monitor latency and model quality, and roll back safely if release gates regress.',
    output: 'Production release', status: 'READY FOR STAGING',
    file: 'deploy/production.Dockerfile', language: 'DOCKER',
    code: [
      'FROM python:3.12-slim',
      'WORKDIR /srv/app', '',
      'ENV PYTHONDONTWRITEBYTECODE=1',
      'ENV PYTHONUNBUFFERED=1', '',
      'COPY requirements.txt .',
      'RUN pip install --no-cache-dir -r requirements.txt', '',
      'COPY app ./app',
      'COPY migrations ./migrations', '',
      'USER 10001',
      'EXPOSE 8000',
      'HEALTHCHECK --interval=30s CMD',
      '  python -m app.healthcheck',
      'CMD ["uvicorn", "app.main:app",',
      '     "--host", "0.0.0.0", "--port", "8000"]'
    ],
    terminal: 'Release candidate v0.9.0  •  staging deploy  •  health checks enabled'
  }
];

export default function ProjectBuildShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % buildStages.length), 4200);
    return () => window.clearInterval(timer);
  }, [paused]);
  const stage = buildStages[active];

  return <section className="ga-project-workbench" aria-label="Real-world AI support copilot project build showcase">
    <div className="ga-project-head">
      <div className="ga-project-kicker"><span><i/> NURA BUILD LAB / REAL-WORLD CASE STUDY</span><b>PROJECT / 0{active + 1}</b></div>
      <div className="ga-project-title"><div><h2>AI support operations.</h2></div><span className="ga-project-counter">0{active + 1} / 05</span></div>
      <div className="ga-project-context"><span><b>USE CASE</b> SaaS customer support automation</span><span><b>STACK</b> Python · FastAPI · PostgreSQL · pgvector · Redis</span></div>
      <div className="ga-project-progress"><div><span>PROJECT LIFECYCLE</span><b>{stage.status}</b></div><div className="ga-project-track"><i style={{width: `${((active + 1) / buildStages.length) * 100}%`}}/></div></div>
    </div>
    <div className="ga-project-body">
      <div className="ga-project-stages">
        {buildStages.map((item, index) => <div key={item.name} className={`ga-project-stage ${index === active ? 'active' : ''} ${index < active ? 'complete' : ''}`}>
          <span className="ga-project-marker">{index < active ? '✓' : `0${index + 1}`}</span>
          <div><div className="ga-project-stage-meta"><span>{item.label}</span>{index === active && <b>NOW</b>}</div><h3>{item.name}</h3><p>{item.detail}</p><small>DELIVERABLE / {item.output}</small></div>
        </div>)}
      </div>
      <div className="ga-project-preview">
        <div className="ga-project-preview-top"><span><i/> LIVE WORKSPACE</span><span>nura / support-ops-copilot</span></div>
        <div className="ga-project-preview-tabs"><span className="selected">◫ {stage.file}</span><span>⌁ {stage.language}</span></div>
        <div className="ga-project-code" key={active}>{stage.code.map((line, index) => <div key={index}><i>{String(index + 1).padStart(2, '0')}</i><code>{renderProjectCodeLine(line)}</code></div>)}</div>
        <div className="ga-project-terminal"><span>TERMINAL / OUTPUT</span><code>{stage.terminal}</code></div>
        <div className="ga-project-preview-foot"><span>{stage.output.toUpperCase()}</span><b>{stage.status}</b></div>
      </div>
    </div>
    <div className="ga-project-footer"><span>DISCOVER <b>→</b> DESIGN <b>→</b> BUILD <b>→</b> VALIDATE <b>→</b> SHIP</span><div><button type="button" onClick={() => setPaused(value => !value)}>{paused ? '▶ Resume' : 'Ⅱ Pause'}</button><button type="button" onClick={() => { setActive(0); setPaused(false); }}>↺ Reset</button></div></div>
  </section>;
}
