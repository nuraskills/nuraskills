import { useEffect, useState } from 'react';

type ResearchStage = { name:string; label:string; detail:string; deliverable:string; file:string; language:string; code:string[]; terminal:string; };
const stages:ResearchStage[]=[
{name:'Research question',label:'01 / PROBLEM & MOTIVATION',detail:'Sequence-to-sequence systems traditionally used recurrent or convolutional networks. Their sequential computation limited parallelism and made long-range dependencies harder to learn.',deliverable:'Problem statement + hypothesis',file:'paper/01-problem.md',language:'RESEARCH NOTES',code:['RESEARCH QUESTION','How can a model capture relationships','between tokens without recurrent steps?','','HYPOTHESIS','Self-attention can connect every position','directly, while enabling parallel training.','','DESIGN CONSTRAINTS','• Preserve token order','• Model long-range dependencies','• Train efficiently at scale'],terminal:'SOURCE PAPER  •  Vaswani et al.  •  NeurIPS 2017'},
{name:'Architecture',label:'02 / MODEL ARCHITECTURE',detail:'The Transformer uses an encoder-decoder architecture built from stacked self-attention and feed-forward layers, with residual connections, layer normalization and positional information.',deliverable:'Encoder–decoder system map',file:'architecture/transformer.mmd',language:'SYSTEM DESIGN',code:['INPUT TOKENS','      │','      ▼','TOKEN EMBEDDING + POSITIONAL ENCODING','      │','      ▼','┌──────────────── ENCODER ────────────────┐','│ Multi-head self-attention               │','│ Feed-forward network                    │','│ × N layers                              │','└─────────────────────────────────────────┘','      │ encoder representations','      ▼','┌──────────────── DECODER ────────────────┐','│ Masked self-attention                   │','│ Encoder–decoder attention               │','│ Feed-forward network                    │','│ × N layers                              │','└─────────────────────────────────────────┘','      │  Linear + Softmax','      ▼','NEXT-TOKEN PROBABILITIES'],terminal:'KEY IDEA  •  Attention replaces recurrence with direct token-to-token interactions'},
{name:'Self-attention',label:'03 / CORE MECHANISM',detail:'Each token is projected into queries, keys and values. Scaled dot-product attention compares queries with keys, normalizes the scores, and uses them to combine value vectors.',deliverable:'Attention equation + tensor flow',file:'research/scaled_dot_product.py',language:'PYTHON / MATHEMATICS',code:['# Q: queries · K: keys · V: values','def scaled_dot_product_attention(Q, K, V):','    scores = Q @ K.transpose(-2, -1)','    scores = scores / sqrt(K.size(-1))','    weights = softmax(scores, dim=-1)','    return weights @ V','','# Multi-head attention runs this in parallel','heads = [attention(Qi, Ki, Vi)','         for Qi, Ki, Vi in projections]','output = concatenate(heads) @ W_output','','FORMULA','Attention(Q, K, V) = softmax(QKᵀ / √dₖ)V'],terminal:'TENSOR FLOW  •  [batch, heads, sequence, head_dim]'},
{name:'Training strategy',label:'04 / OPTIMIZATION & DATA',detail:'The paper trains on WMT 2014 English–German and English–French translation benchmarks. It uses Adam, a warmup learning-rate schedule, dropout and label smoothing.',deliverable:'Training configuration',file:'configs/transformer-base.yaml',language:'YAML',code:['model: transformer_base','  layers: 6','  d_model: 512','  attention_heads: 8','  feed_forward_dim: 2048','  dropout: 0.1','','training:','  optimizer: Adam','  beta1: 0.9','  beta2: 0.98','  epsilon: 1.0e-9','  warmup_steps: 4000','  label_smoothing: 0.1','','data:','  benchmark: WMT 2014','  task: machine_translation'],terminal:'REPRODUCIBILITY  •  Record data versions, seeds, hardware and training schedule'},
{name:'Results & evidence',label:'05 / EXPERIMENTS & RESULTS',detail:'The authors compare BLEU scores, training cost and model variants against strong recurrent and convolutional baselines. Results support the quality and parallelization claims.',deliverable:'Benchmark comparison + analysis',file:'analysis/results.md',language:'PAPER RESULTS',code:['REPORTED PAPER RESULTS','WMT 2014 EN → DE','  Transformer (base)     27.3 BLEU','  Transformer (big)      28.4 BLEU','','WMT 2014 EN → FR','  Transformer (big)      41.8 BLEU','','ANALYSIS QUESTIONS','• Are baselines trained comparably?','• What is the compute budget?','• Which ablations matter most?','• Do gains transfer to other domains?','','NOTE: Values are reported in the paper.'],terminal:'EVIDENCE REVIEW  •  Separate reported results from your own reproduced measurements'},
{name:'Reproduce & critique',label:'06 / IMPLEMENTATION & LIMITATIONS',detail:'Rebuild the model, validate tensor shapes, run a small-scale training experiment, and compare results. Critically inspect compute requirements, sequence-length costs and assumptions.',deliverable:'Reproduction plan + research critique',file:'experiments/reproduction_checklist.md',language:'ENGINEERING PLAN',code:['REPRODUCTION CHECKLIST','[ ] Implement token + position embeddings','[ ] Add causal mask in decoder','[ ] Verify attention dimensions','[ ] Overfit a tiny batch first','[ ] Train on a documented data subset','[ ] Track loss and BLEU over time','[ ] Compare with a baseline','','CRITICAL REVIEW','Strength: parallelizable sequence modeling','Trade-off: attention cost grows with L²','Next: test efficient attention variants','','OUTPUT','Reproducible code + experiment report'],terminal:'RESEARCH → IMPLEMENTATION  •  Commit configs, checkpoints, metrics and limitations'}
];

function TransformerArchitectureDiagram(){
 return <div className="ga-transformer-diagram" role="img" aria-label="Transformer encoder decoder architecture showing embeddings, positional encodings, encoder self-attention, masked decoder self-attention, encoder-decoder attention, feed-forward networks, residual connections, linear projection and softmax">
  <svg viewBox="0 0 900 590" xmlns="http://www.w3.org/2000/svg">
   <defs>
    <marker id="ga-t-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#b9c2cf" strokeWidth="1.2"/></marker>
    <marker id="ga-t-cyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#75c9dc" strokeWidth="1.2"/></marker>
    <marker id="ga-t-gold" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#d8c477" strokeWidth="1.2"/></marker>
   </defs>
   <g fill="none" stroke="#aeb8c5" strokeWidth="1.5" markerEnd="url(#ga-t-arrow)">
    <path d="M270 535 V510 M270 478 V450 M270 420 V395 M270 365 V335 M270 305 V275 M270 245 V215"/>
    <path d="M635 535 V510 M635 478 V450 M635 420 V395 M635 365 V335 M635 305 V275 M635 245 V215 M635 185 V155 M635 125 V95 M635 65 V40"/>
    <path d="M420 320 H480 V265 H550"/>
   </g>
   <g fill="none" stroke="#d8c477" strokeWidth="1.4" strokeDasharray="5 5" markerEnd="url(#ga-t-gold)">
    <path d="M190 210 H220 V300 M420 210 H450 V300 M710 210 H735 V300"/>
   </g>
   <g fill="rgba(255,255,255,.025)" stroke="#8f9aa9" strokeWidth="1.5">
    <rect x="120" y="205" width="300" height="220" rx="13"/>
    <rect x="480" y="115" width="310" height="310" rx="13"/>
   </g>
   <g fill="#dce3ed" fontFamily="IBM Plex Mono, monospace" fontSize="15" fontWeight="600">
    <text x="270" y="195" textAnchor="middle">ENCODER × N</text>
    <text x="635" y="105" textAnchor="middle">DECODER × N</text>
   </g>
   <g strokeWidth="1.2">
    <rect x="165" y="235" width="210" height="48" rx="6" fill="#173c4b" stroke="#75c9dc"/>
    <rect x="165" y="305" width="210" height="42" rx="6" fill="#343326" stroke="#d8c477"/>
    <rect x="525" y="145" width="220" height="42" rx="6" fill="#3c3023" stroke="#e2b77d"/>
    <rect x="525" y="205" width="220" height="42" rx="6" fill="#343326" stroke="#d8c477"/>
    <rect x="525" y="265" width="220" height="48" rx="6" fill="#173c4b" stroke="#75c9dc"/>
    <rect x="525" y="335" width="220" height="42" rx="6" fill="#343326" stroke="#d8c477"/>
    <rect x="165" y="365" width="210" height="42" rx="6" fill="#173c4b" stroke="#75c9dc"/>
   </g>
   <g fill="#edf2f8" fontFamily="Inter, sans-serif" fontSize="14" textAnchor="middle">
    <text x="270" y="254"><tspan x="270">Multi-head</tspan><tspan x="270" dy="17">self-attention</tspan></text>
    <text x="270" y="331">Add &amp; Norm</text>
    <text x="635" y="171">Masked multi-head attention</text>
    <text x="635" y="231">Add &amp; Norm</text>
    <text x="635" y="284"><tspan x="635">Encoder–decoder</tspan><tspan x="635" dy="17">attention</tspan></text>
    <text x="635" y="361">Add &amp; Norm</text>
    <text x="270" y="391">Feed-forward network</text>
   </g>
   <g fill="none" stroke="#aeb8c5" strokeWidth="1.2">
    <path d="M270 347 V365 M270 407 V425 H400 V260 H375" />
    <path d="M635 187 V205 M635 247 V265 M635 313 V335 M635 377 V395 H760 V165 H745"/>
    <path d="M165 260 H145 V386 H165"/>
   </g>
   <g fill="#aeb8c5" fontFamily="IBM Plex Mono, monospace" fontSize="11">
    <text x="270" y="445" textAnchor="middle">ENCODER STATES</text>
    <text x="635" y="445" textAnchor="middle">DECODER STATES</text>
   </g>
   <g stroke="#aeb8c5" strokeWidth="1.4" fill="none" markerEnd="url(#ga-t-arrow)">
    <path d="M270 470 V488 M635 470 V488"/>
   </g>
   <g strokeWidth="1.2">
    <rect x="175" y="490" width="190" height="34" rx="5" fill="#3b292e" stroke="#d99da7"/>
    <rect x="540" y="490" width="190" height="34" rx="5" fill="#3b292e" stroke="#d99da7"/>
   </g>
   <g fill="#f0e5e7" fontFamily="Inter, sans-serif" fontSize="13" textAnchor="middle">
    <text x="270" y="512">Input embedding + position</text>
    <text x="635" y="512">Output embedding + position</text>
   </g>
   <g fill="#dce3ed" fontFamily="Inter, sans-serif" fontSize="12" textAnchor="middle">
    <text x="270" y="556">SOURCE TOKENS</text><text x="635" y="556">SHIFTED OUTPUT TOKENS</text>
   </g>
   <g fill="#d8c477" fontFamily="Inter, sans-serif" fontSize="12">
    <text x="24" y="30">RESIDUAL CONNECTIONS + LAYER NORMALIZATION</text>
   </g>
   <path d="M25 40 H105 V326 H165" fill="none" stroke="#d8c477" strokeDasharray="4 4" strokeWidth="1.3" markerEnd="url(#ga-t-gold)"/>
   <g fill="#75c9dc" fontFamily="Inter, sans-serif" fontSize="12">
    <text x="690" y="30">POSITION-WISE FEED-FORWARD</text>
   </g>
   <path d="M830 38 H860 V390 H745" fill="none" stroke="#75c9dc" strokeWidth="1.3" markerEnd="url(#ga-t-cyan)"/>
   <g fill="#e2b77d" fontFamily="Inter, sans-serif" fontSize="12">
    <text x="685" y="75">CROSS-ATTENTION</text>
   </g>
   <path d="M680 80 V140" fill="none" stroke="#e2b77d" strokeWidth="1.3" markerEnd="url(#ga-t-arrow)"/>
   <g fill="none" stroke="#aeb8c5" strokeWidth="1.5" markerEnd="url(#ga-t-arrow)">
    <path d="M635 145 V125"/>
   </g>
   <g fill="#dce3ed" fontFamily="Inter, sans-serif" fontSize="12" textAnchor="middle">
    <text x="635" y="17">LINEAR + SOFTMAX</text>
    <text x="635" y="7" opacity="0"> </text>
   </g>
   <rect x="555" y="45" width="160" height="30" rx="5" fill="#263b31" stroke="#9fc9a9"/>
   <text x="635" y="65" fill="#e4f1e7" fontFamily="Inter, sans-serif" fontSize="13" textAnchor="middle">Next-token probabilities</text>
  </svg>
  <div className="ga-transformer-legend"><span><i className="attention"/>Attention operations</span><span><i className="feedforward"/>Feed-forward layers</span><span><i className="residual"/>Residual / normalization</span><span><i className="embedding"/>Embeddings</span></div>
 </div>;
}

export default function PaperResearchShowcase(){
 const [active,setActive]=useState(0); const [paused,setPaused]=useState(false);
 useEffect(()=>{if(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=window.setInterval(()=>setActive(v=>(v+1)%stages.length),4800);return()=>window.clearInterval(timer)},[paused]);
 const stage=stages[active];
 return <section className="ga-paper-workbench" aria-label="Interactive research paper walkthrough">
  <header className="ga-paper-head">
   <div className="ga-paper-kicker"><span><i/> NURA RESEARCH / PAPER DEEP DIVE</span><b>RESEARCH / 0{active+1}</b></div>
   <div className="ga-paper-title"><div><h2>Attention is all you need.</h2><p>Vaswani et al. · 2017 · NeurIPS</p></div><span>{String(active+1).padStart(2,'0')} / 06</span></div>
   <div className="ga-paper-meta"><span><b>FIELD</b> Deep learning · NLP</span><span><b>FOCUS</b> Transformer architecture</span><span><b>MODE</b> Guided paper walkthrough</span></div>
   <div className="ga-paper-progress"><div><span>RESEARCH JOURNEY</span><b>{stage.label}</b></div><i><u style={{width:((active+1)/stages.length*100)+'%'}}/></i></div>
  </header>
  <div className="ga-paper-body">
   <nav className="ga-paper-stages" aria-label="Research stages">{stages.map((item,index)=><button type="button" key={item.name} onClick={()=>{setActive(index);setPaused(true)}} className={index===active?'active':index<active?'complete':''}><span>{index<active?'✓':String(index+1).padStart(2,'0')}</span><span><small>{item.label}</small><b>{item.name}</b></span>{index===active&&<i>NOW</i>}</button>)}</nav>
   <div className="ga-paper-workspace">
    <div className="ga-paper-workspace-top"><span><i/> RESEARCH NOTEBOOK</span><span>nura / transformer-study</span></div>
    <div className="ga-paper-file"><b>◫ {stage.file}</b><span>{stage.language}</span></div>
    <div className="ga-paper-detail">{stage.detail}</div>
    {active===1?<TransformerArchitectureDiagram/>:<pre key={active}>{stage.code.map((line,i)=><span key={i}><i>{String(i+1).padStart(2,'0')}</i><code>{line||' '}</code></span>)}</pre>}
    <div className="ga-paper-terminal"><small>RESEARCH LOG / OUTPUT</small><code>{stage.terminal}</code></div>
    <div className="ga-paper-deliverable"><small>STAGE DELIVERABLE</small><b>{stage.deliverable}</b></div>
   </div>
  </div>
  <footer className="ga-paper-footer"><span>QUESTION <b>→</b> METHOD <b>→</b> EVIDENCE <b>→</b> REPRODUCE</span><div><button type="button" onClick={()=>setPaused(v=>!v)}>{paused?'▶ Resume':'Ⅱ Pause'}</button><button type="button" onClick={()=>{setActive(0);setPaused(false)}}>↺ Reset</button></div></footer>
 </section>;
}
