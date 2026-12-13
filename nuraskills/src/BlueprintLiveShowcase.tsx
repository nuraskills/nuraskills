import { useEffect, useState } from 'react';

const multimodalDemoPresets = [
 {label:'Full multimodal baseline',image:true,text:true,resolution:'512',tokens:512,vision:'ViT-L/14',language:'Transformer-base',fusion:'cross-attention',layers:12,dim:1024,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'High-resolution vision',image:true,text:true,resolution:'1024',tokens:1024,vision:'Swin Transformer',language:'Transformer-large',fusion:'cross-attention',layers:24,dim:2048,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'Efficient compact model',image:true,text:true,resolution:'224',tokens:128,vision:'ViT-B/16',language:'Transformer-base',fusion:'cross-attention',layers:8,dim:512,classify:true,generate:false,retrieve:true,vqa:false,matching:true},
 {label:'Gated feature fusion',image:true,text:true,resolution:'512',tokens:512,vision:'Swin Transformer',language:'Transformer-large',fusion:'gated',layers:16,dim:768,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'Long-context concatenation',image:true,text:true,resolution:'512',tokens:2048,vision:'ViT-L/14',language:'Decoder-only',fusion:'concat',layers:32,dim:1024,classify:true,generate:true,retrieve:false,vqa:true,matching:false},
 {label:'Deep shared backbone',image:true,text:true,resolution:'1024',tokens:1024,vision:'ViT-L/14',language:'Transformer-large',fusion:'cross-attention',layers:48,dim:2048,classify:true,generate:true,retrieve:true,vqa:true,matching:true},
 {label:'Vision-only pathway',image:true,text:false,resolution:'1024',tokens:512,vision:'Swin Transformer',language:'Transformer-base',fusion:'concat',layers:24,dim:1024,classify:true,generate:true,retrieve:false,vqa:false,matching:false},
 {label:'Language-only pathway',image:false,text:true,resolution:'224',tokens:2048,vision:'ViT-B/16',language:'Decoder-only',fusion:'concat',layers:32,dim:1536,classify:false,generate:true,retrieve:false,vqa:true,matching:false},
 {label:'Retrieval-focused outputs',image:true,text:true,resolution:'512',tokens:1024,vision:'ViT-L/14',language:'Transformer-large',fusion:'gated',layers:18,dim:1024,classify:false,generate:false,retrieve:true,vqa:false,matching:true},
 {label:'Complete task suite',image:true,text:true,resolution:'1024',tokens:2048,vision:'Swin Transformer',language:'Decoder-only',fusion:'cross-attention',layers:36,dim:2048,classify:true,generate:true,retrieve:true,vqa:true,matching:true}
];

export default function BlueprintLiveShowcase(){
 const [image,setImage]=useState(true),[text,setText]=useState(true),[resolution,setResolution]=useState('512'),[tokens,setTokens]=useState(512),[vision,setVision]=useState('ViT-L/14'),[language,setLanguage]=useState('Transformer-base'),[fusion,setFusion]=useState('cross-attention'),[layers,setLayers]=useState(12),[dim,setDim]=useState(1024),[classify,setClassify]=useState(true),[generate,setGenerate]=useState(true),[retrieve,setRetrieve]=useState(true),[vqa,setVqa]=useState(true),[matching,setMatching]=useState(true);
 const [autoDemo,setAutoDemo]=useState(true),[demoStep,setDemoStep]=useState(0);
 const modalities=Number(image)+Number(text),patches=resolution==='224'?196:resolution==='512'?1024:4096,sequence=(image?patches:0)+(text?tokens:0),heads=Number(classify)+Number(generate)+Number(retrieve)+Number(vqa)+Number(matching),compute=Math.round(sequence*sequence*layers*dim/1e8),params=(12*layers*dim*dim/1e6).toFixed(1);
 useEffect(()=>{
  if(!autoDemo)return;
  const timer=window.setTimeout(()=>{
   const next=(demoStep+1)%multimodalDemoPresets.length;
   const p=multimodalDemoPresets[next];
   setImage(p.image);setText(p.text);setResolution(p.resolution);setTokens(p.tokens);
   setVision(p.vision);setLanguage(p.language);setFusion(p.fusion);setLayers(p.layers);setDim(p.dim);
   setClassify(p.classify);setGenerate(p.generate);setRetrieve(p.retrieve);setVqa(p.vqa);setMatching(p.matching);
   setDemoStep(next);
  },4200);
  return()=>window.clearTimeout(timer);
 },[autoDemo,demoStep]);
 const reset=()=>{const p=multimodalDemoPresets[0];setImage(p.image);setText(p.text);setResolution(p.resolution);setTokens(p.tokens);setVision(p.vision);setLanguage(p.language);setFusion(p.fusion);setLayers(p.layers);setDim(p.dim);setClassify(p.classify);setGenerate(p.generate);setRetrieve(p.retrieve);setVqa(p.vqa);setMatching(p.matching);setDemoStep(0)};
 return <section className="mm-pipeline-sim ga-blueprint-workbench">
  <header className="mm-hero"><div><div className="mm-eyebrow"><i/> NURA BLUEPRINTS / LIVE ARCHITECTURE AUTO DEMO</div><h2>Multimodal <em>AI pipeline.</em></h2><p>Compose an image–language system. Change inputs, encoders and fusion strategy, then inspect how the data path and model budget respond instantly.</p></div><div style={{display:'flex',alignItems:'center',justifyContent:'flex-end',gap:8,flexWrap:'wrap'}}><span className='mm-kicker' style={{maxWidth:220,textAlign:'right'}}>AUTO DEMO · {String(demoStep+1).padStart(2,'0')} / {multimodalDemoPresets.length}<br/>{multimodalDemoPresets[demoStep].label}</span><button className='mm-reset' type='button' onClick={()=>setAutoDemo(v=>!v)}>{autoDemo?'Ⅱ Pause automation':'▶ Resume automation'}</button><button className='mm-reset' type='button' onClick={reset}>↺ Reset design</button></div></header>
  <div className="mm-workbench">
   <div className="mm-canvas-column"><div className="mm-canvas-top"><div><span className="mm-kicker">SYSTEM TOPOLOGY</span><b>Live architecture map</b></div><span className="mm-live-status">● LIVE SYNC</span></div>
    <div className="mm-canvas-scroll"><svg className="mm-architecture mm-detailed-architecture" viewBox="0 0 1660 920" role="img" aria-label="Detailed interactive multimodal AI pipeline with image and text encoders, cross-modal attention, transformer backbone, five task heads and predictions">
<defs>
 <marker id="mmArrowLive" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#aab8d9"/></marker>
 <marker id="mmArrowBlue" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#6daaff"/></marker>
 <marker id="mmArrowGreen" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#82c78d"/></marker>
 <marker id="mmArrowPurple" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#b28be8"/></marker>
</defs>
{['INPUT','MODALITY ENCODERS','CROSS-MODAL FUSION','SHARED TRANSFORMER BACKBONE','TASK-SPECIFIC HEADS','PREDICTIONS'].map((t,i)=><text key={t} x={[18,235,695,1000,1270,1500][i]} y="28" className="mm-svg-kicker">{t}</text>)}
<path d="M15 43H1645" className="mm-guide"/>
{image&&<g className="mm-detail-image">
 <path d="M174 203H218M620 203H666" className="mm-flow mm-image-flow" markerEnd="url(#mmArrowBlue)"/>
 <rect x="18" y="105" width="156" height="194" rx="12" className="mm-detail-card mm-blue-card"/>
 <text x="96" y="132" textAnchor="middle" className="mm-node-kicker">IMAGE INPUT</text><text x="96" y="155" textAnchor="middle" className="mm-node-title">3 × H × W</text>
 <rect x="34" y="170" width="124" height="105" rx="5" className="mm-photo-frame"/>
 <path d="M39 254L65 219L84 236L111 197L153 253V270H39Z" fill="#668d9c"/><path d="M39 245L75 210L95 232L120 190L153 244V270H39Z" fill="#8cae9c" opacity=".7"/><path d="M39 260L73 230L94 245L124 215L153 257V270H39Z" fill="#345c55"/>
 <text x="96" y="289" textAnchor="middle" className="mm-node-meta">{resolution} × {resolution} RGB</text>
 <rect x="218" y="78" width="402" height="258" rx="13" className="mm-detail-card mm-blue-card"/>
 <text x="419" y="103" textAnchor="middle" className="mm-node-title">Image Encoder</text><text x="419" y="122" textAnchor="middle" className="mm-node-meta">(Vision Transformer · {vision})</text>
 <rect x="232" y="145" width="91" height="147" rx="8" className="mm-inner-dashed mm-blue-card"/><text x="277" y="164" textAnchor="middle" className="mm-node-kicker">PATCH</text><text x="277" y="179" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(24,Math.max(4,Math.round(patches/180)))},(_,i)=><rect key={i} x={246+(i%4)*17} y={193+Math.floor(i/4)*15} width="12" height="11" rx="1" className="mm-patch-mark"/>)}
 <text x="277" y="279" textAnchor="middle" className="mm-node-meta">P patches</text>
 <path d="M323 218H346" className="mm-flow mm-image-flow" markerEnd="url(#mmArrowBlue)"/>
 <rect x="348" y="145" width="151" height="147" rx="9" className="mm-inner-card mm-blue-card"/><text x="423" y="166" textAnchor="middle" className="mm-node-kicker">ViT BLOCKS</text>
 {Array.from({length:Math.min(7,Math.max(2,Math.ceil(layers/6)))},(_,i)=><g key={i}><rect x={362+i*18} y="185" width="12" height="76" rx="3" className="mm-encoder-block"/><text x={368+i*18} y="275" textAnchor="middle" className="mm-node-meta">{i===0?'1':i===Math.min(6,Math.ceil(layers/6)-1)?layers:''}</text></g>)}
 <text x="423" y="286" textAnchor="middle" className="mm-node-meta">{layers} encoder depth</text>
 <path d="M499 218H520" className="mm-flow mm-image-flow" markerEnd="url(#mmArrowBlue)"/>
 <rect x="522" y="145" width="83" height="147" rx="8" className="mm-inner-card mm-blue-card"/><text x="563" y="165" textAnchor="middle" className="mm-node-kicker">IMAGE</text><text x="563" y="179" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(12,Math.max(3,Math.round(dim/256)))},(_,i)=><rect key={i} x="547" y={192+i*10} width="32" height="7" rx="2" className="mm-embedding-cell mm-image-cell"/>)}
 <text x="563" y="286" textAnchor="middle" className="mm-node-meta">Nᵢ={patches+1}</text>
 </g>}
{ text&&<g className="mm-detail-text">
 <path d="M174 650H218M620 650H666" className="mm-flow mm-text-flow" markerEnd="url(#mmArrowGreen)"/>
 <rect x="18" y="535" width="156" height="230" rx="12" className="mm-detail-card mm-green-card"/><text x="96" y="563" textAnchor="middle" className="mm-node-kicker">TEXT INPUT</text><text x="96" y="586" textAnchor="middle" className="mm-node-title">{tokens} tokens</text>
 <text x="33" y="620" className="mm-node-meta">“A multimodal system</text><text x="33" y="637" className="mm-node-meta">understands images and</text><text x="33" y="654" className="mm-node-meta">language together.”</text>
 <rect x="218" y="505" width="402" height="258" rx="13" className="mm-detail-card mm-green-card"/><text x="419" y="530" textAnchor="middle" className="mm-node-title">Text Encoder</text><text x="419" y="549" textAnchor="middle" className="mm-node-meta">(Text Transformer · {language})</text>
 <rect x="232" y="572" width="91" height="147" rx="8" className="mm-inner-dashed mm-green-card"/><text x="277" y="591" textAnchor="middle" className="mm-node-kicker">TOKEN</text><text x="277" y="606" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(24,Math.max(4,Math.ceil(tokens/88)))},(_,i)=><rect key={i} x={255+(i%2)*18} y={620+Math.floor(i/2)*7} width="13" height="5" rx="1" className="mm-token-mark"/>)}
 <text x="277" y="708" textAnchor="middle" className="mm-node-meta">L tokens</text>
 <path d="M323 645H346" className="mm-flow mm-text-flow" markerEnd="url(#mmArrowGreen)"/>
 <rect x="348" y="572" width="151" height="147" rx="9" className="mm-inner-card mm-green-card"/><text x="423" y="593" textAnchor="middle" className="mm-node-kicker">TRANSFORMER BLOCKS</text>
 {Array.from({length:Math.min(7,Math.max(2,Math.ceil(layers/6)))},(_,i)=><g key={i}><rect x={362+i*18} y="612" width="12" height="76" rx="3" className="mm-text-encoder-block"/><text x={368+i*18} y="704" textAnchor="middle" className="mm-node-meta">{i===0?'1':i===Math.min(6,Math.ceil(layers/6)-1)?layers:''}</text></g>)}
 <text x="423" y="713" textAnchor="middle" className="mm-node-meta">{layers} encoder depth</text>
 <path d="M499 645H520" className="mm-flow mm-text-flow" markerEnd="url(#mmArrowGreen)"/>
 <rect x="522" y="572" width="83" height="147" rx="8" className="mm-inner-card mm-green-card"/><text x="563" y="592" textAnchor="middle" className="mm-node-kicker">TEXT</text><text x="563" y="606" textAnchor="middle" className="mm-node-kicker">EMBEDDING</text>
 {Array.from({length:Math.min(12,Math.max(3,Math.round(dim/256)))},(_,i)=><rect key={i} x="547" y={619+i*10} width="32" height="7" rx="2" className="mm-embedding-cell mm-text-cell"/>)}
 <text x="563" y="713" textAnchor="middle" className="mm-node-meta">Nₜ={tokens+1}</text>
 </g>}
{!modalities&&<g className="mm-empty-node"><rect x="20" y="360" width="600" height="100" rx="12"/><text x="320" y="405" textAnchor="middle" className="mm-node-title">No active modality pathways</text></g>}
{modalities>0&&<g className="mm-detail-fusion">
 <path d={image&&text?"M605 218H644V335H670 M605 645H644V535H670":"M605 218H670"} className="mm-flow mm-image-flow" markerEnd="url(#mmArrowPurple)"/>
 <rect x="670" y="245" width="260" height="370" rx="14" className="mm-detail-card mm-purple-card"/>
 <text x="800" y="272" textAnchor="middle" className="mm-node-title">Cross-Modal Fusion</text><text x="800" y="292" textAnchor="middle" className="mm-node-meta">{fusion==='cross-attention'?'Bidirectional cross-attention':fusion==='gated'?'Learned gated fusion':'Embedding concatenation'}</text>
 {fusion==='cross-attention'?<><rect x="690" y="315" width="220" height="94" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="339" textAnchor="middle" className="mm-node-kicker">IMAGE → TEXT ATTENTION</text><text x="800" y="365" textAnchor="middle" className="mm-node-title">Q = Eᵢ · K,V = Eₜ</text><path d="M720 380H880" className="mm-guide"/><text x="800" y="397" textAnchor="middle" className="mm-node-meta">Visual queries attend to words</text><rect x="690" y="425" width="220" height="94" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="449" textAnchor="middle" className="mm-node-kicker">TEXT → IMAGE ATTENTION</text><text x="800" y="475" textAnchor="middle" className="mm-node-title">Q = Eₜ · K,V = Eᵢ</text><path d="M720 490H880" className="mm-guide"/><text x="800" y="507" textAnchor="middle" className="mm-node-meta">Words attend to visual patches</text></>:fusion==='gated'?<><rect x="690" y="335" width="220" height="130" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="365" textAnchor="middle" className="mm-node-kicker">LEARNED GATES</text>{Array.from({length:8},(_,i)=><rect key={i} x={716+i*22} y="390" width="14" height={15+(i%3)*12} rx="3" className="mm-fusion-cell"/>) }<text x="800" y="447" textAnchor="middle" className="mm-node-meta">Modality weighting</text></>:<><rect x="690" y="335" width="220" height="130" rx="9" className="mm-inner-card mm-purple-card"/><text x="800" y="365" textAnchor="middle" className="mm-node-kicker">TOKEN CONCATENATION</text>{Array.from({length:12},(_,i)=><rect key={i} x={710+i*15} y="390" width="11" height="27" rx="2" className={i%2?'mm-token-mark':'mm-patch-mark'}/>) }<text x="800" y="447" textAnchor="middle" className="mm-node-meta">Join modality sequences</text></>}
 <circle cx="800" cy="544" r="12" className="mm-fusion-plus"/><text x="800" y="549" textAnchor="middle" className="mm-node-title">+</text><text x="800" y="580" textAnchor="middle" className="mm-node-kicker">FUSED EMBEDDING</text>
 {Array.from({length:Math.min(15,Math.max(4,Math.round(dim/128)))},(_,i)=><rect key={i} x={800-Math.min(15,Math.max(4,Math.round(dim/128)))*8.5+i*17} y="590" width="12" height="12" rx="2" className="mm-fusion-cell"/>)}
 <text x="800" y="610" textAnchor="middle" className="mm-node-meta">Nf={sequence.toLocaleString()} · d={dim}</text>
 </g>}
{modalities>0&&<g className="mm-detail-backbone">
 <path d="M930 430H966" className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="966" y="95" width="258" height="545" rx="14" className="mm-detail-card mm-gold-card"/>
 <text x="1095" y="122" textAnchor="middle" className="mm-node-title">Shared Transformer</text><text x="1095" y="142" textAnchor="middle" className="mm-node-meta">Backbone · {layers} layers · d={dim}</text>
 {Array.from({length:Math.min(12,Math.max(2,Math.ceil(layers/4)))},(_,i)=><g key={i}><rect x="1000" y={165+i*31} width="190" height="23" rx="6" className={i%2?'mm-transformer-ffn':'mm-transformer-attn'}/><text x="1095" y={180+i*31} textAnchor="middle" className="mm-node-meta">{i%2?'Feed-Forward Network':'Multi-Head Self-Attention'}</text><text x="1197" y={180+i*31} textAnchor="end" className="mm-node-meta">{Math.min(layers,i*4+1)}</text></g>)}
 <text x="1095" y="555" textAnchor="middle" className="mm-node-kicker">RESIDUAL + NORMALIZATION</text><path d="M1000 570H1190" className="mm-guide"/><text x="1095" y="594" textAnchor="middle" className="mm-node-meta">Repeated transformer blocks</text>
 <path d="M1095 640V682" className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="985" y="685" width="220" height="58" rx="9" className="mm-inner-card mm-gold-card"/><text x="1095" y="709" textAnchor="middle" className="mm-node-kicker">POOLING / CLS / MEAN</text><text x="1095" y="729" textAnchor="middle" className="mm-node-meta">Shared representation h ∈ Rᵈ</text>
 </g>}
{modalities>0&&<g className="mm-detail-heads">
 <path d="M1205 714H1242V110M1242 110V785" className="mm-flow mm-joint-flow"/>
 {[
 {name:'Image Captioning',sub:'Decoder · T tokens',active:generate,color:'blue',y:75,out:'Generated caption',desc:'“A scene with objects…”'},
 {name:'Visual Question Answering',sub:'MLP · answer span',active:vqa,color:'green',y:220,out:'Answer',desc:'“Detected response”'},
 {name:'Image Classification',sub:'MLP · C classes',active:classify,color:'orange',y:365,out:'Class probabilities',desc:'Class A · 0.82'},
 {name:'Text–Image Retrieval',sub:'MLP · top-K ranking',active:retrieve&&image&&text,color:'red',y:510,out:'Top-K results',desc:'Rank 1 · Rank 2'},
 {name:'Multimodal Matching',sub:'MLP · similarity',active:matching,color:'blue',y:655,out:'Match score',desc:'0.87 · [0, 1]'}
 ].map((h,i)=><g key={h.name} className={'mm-detail-task '+(h.active?'is-active':'is-inactive')}>
 <path d={`M1242 ${h.y+42}H1270`} className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="1270" y={h.y} width="174" height="94" rx="10" className={`mm-task-card mm-task-${h.color}`}/>
 <text x="1357" y={h.y+22} textAnchor="middle" className="mm-node-kicker">{h.name}</text><text x="1357" y={h.y+43} textAnchor="middle" className="mm-node-meta">{h.sub}</text>
 {Array.from({length:6},(_,j)=><rect key={j} x={1300+j*20} y={h.y+58} width="14" height="20" rx="2" className="mm-head-neuron"/>)}
 <path d={`M1444 ${h.y+47}H1470`} className="mm-flow mm-joint-flow" markerEnd="url(#mmArrowLive)"/>
 <rect x="1470" y={h.y} width="174" height="94" rx="10" className={`mm-prediction-card mm-task-${h.color}`}/>
 <text x="1557" y={h.y+25} textAnchor="middle" className="mm-node-kicker">{h.out}</text><text x="1557" y={h.y+51} textAnchor="middle" className="mm-node-title">{h.active?h.desc:'Inactive'}</text><text x="1557" y={h.y+75} textAnchor="middle" className="mm-node-meta">{h.active?'Live output path':'Disabled head'}</text>
 </g>)}
 </g>}
<g transform="translate(18 820)"><rect width="1626" height="76" rx="10" className="mm-legend-panel"/>
 {['IMAGE PATH','TEXT PATH','FUSION MODULE','SHARED BACKBONE','TASK HEADS','OPTIONAL / POOLING'].map((t,i)=><g key={t} transform={`translate(${18+i*155} 20)`}><rect width="13" height="24" rx="2" className={['mm-legend-blue','mm-legend-green','mm-legend-purple','mm-legend-gold','mm-legend-orange','mm-legend-grey'][i]}/><text x="21" y="15" className="mm-node-meta">{t}</text></g>)}
 <text x="990" y="25" className="mm-node-meta">P = image patches · L = text tokens · d = hidden dimension · Nf = fused sequence length</text><text x="990" y="49" className="mm-node-meta">Solid arrows = data flow · Dashed arrows = optional operations · Diagram is illustrative</text>
</g>
</svg></div><div className="mm-canvas-legend"><span><i className="mm-legend-image"/>Vision stream</span><span><i className="mm-legend-text"/>Language stream</span><span><i className="mm-legend-joint"/>Shared representation</span><span className="mm-sync-note">Diagram updates as you configure.</span></div>
   </div>
   <aside className="mm-config-panel" onChange={()=>setAutoDemo(false)}><div className="mm-config-heading"><span className="mm-kicker">DESIGN CONTROLS</span><b>Configure the system</b><small>All changes apply immediately — no train or apply button.</small></div>
    <div className="mm-config-section"><div className="mm-section-title">01 / INPUT MODALITIES</div><label className={'mm-toggle-row '+(image?'selected':'')}><span><b>Image pathway</b><small>Visual perception stream</small></span><input type="checkbox" checked={image} onChange={e=>setImage(e.target.checked)}/></label><label className={'mm-toggle-row '+(text?'selected':'')}><span><b>Text pathway</b><small>Language understanding stream</small></span><input type="checkbox" checked={text} onChange={e=>setText(e.target.checked)}/></label></div>
    <div className="mm-config-section"><div className="mm-section-title">02 / ENCODER SETTINGS</div><label className="mm-field"><span>Vision encoder</span><select disabled={!image} value={vision} onChange={e=>setVision(e.target.value)}><option>ViT-B/16</option><option>ViT-L/14</option><option>Swin Transformer</option></select></label><label className="mm-field"><span>Image resolution</span><select disabled={!image} value={resolution} onChange={e=>setResolution(e.target.value)}><option value="224">224 × 224</option><option value="512">512 × 512</option><option value="1024">1024 × 1024</option></select></label><label className="mm-field"><span>Text encoder</span><select disabled={!text} value={language} onChange={e=>setLanguage(e.target.value)}><option>Transformer-base</option><option>Transformer-large</option><option>Decoder-only</option></select></label><label className="mm-field"><span>Text sequence <b>{tokens} tokens</b></span><input disabled={!text} type="range" min="64" max="2048" step="64" value={tokens} onChange={e=>setTokens(Number(e.target.value))}/><small>64 <i/> 2,048</small></label></div>
    <div className="mm-config-section"><div className="mm-section-title">03 / FUSION + BACKBONE</div><label className="mm-field"><span>Fusion strategy</span><select disabled={!modalities} value={fusion} onChange={e=>setFusion(e.target.value)}><option value="cross-attention">Cross-attention</option><option value="gated">Gated fusion</option><option value="concat">Token concatenation</option></select></label><label className="mm-field"><span>Transformer depth <b>{layers} layers</b></span><input disabled={!modalities} type="range" min="4" max="48" step="2" value={layers} onChange={e=>setLayers(Number(e.target.value))}/></label><label className="mm-field"><span>Hidden dimension</span><select disabled={!modalities} value={dim} onChange={e=>setDim(Number(e.target.value))}><option value="512">512</option><option value="768">768</option><option value="1024">1,024</option><option value="2048">2,048</option></select></label></div>
    <div className="mm-config-section"><div className="mm-section-title">04 / OUTPUT HEADS</div><label className="mm-toggle-row"><span><b>Visual question answering</b><small>Question-conditioned answer</small></span><input type="checkbox" checked={vqa} onChange={e=>setVqa(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Multimodal matching</b><small>Joint representation similarity</small></span><input type="checkbox" checked={matching} onChange={e=>setMatching(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Image classification</b><small>Class prediction logits</small></span><input type="checkbox" checked={classify} onChange={e=>setClassify(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Text generation</b><small>Autoregressive token output</small></span><input type="checkbox" checked={generate} onChange={e=>setGenerate(e.target.checked)}/></label><label className="mm-toggle-row"><span><b>Cross-modal retrieval</b><small>Image–text similarity</small></span><input type="checkbox" checked={retrieve} onChange={e=>setRetrieve(e.target.checked)}/></label></div>
   </aside>
  </div>
  <div className="mm-inspector"><div className="mm-inspector-heading"><div><span className="mm-kicker">LIVE SYSTEM INSPECTOR</span><b>Configuration impact</b></div><span className="mm-live-status">● AUTO-UPDATED</span></div><div className="mm-metric-grid"><div><small>ACTIVE MODALITIES</small><b>{modalities} / 2</b><span>{modalities===2?'Image + language':modalities===1?'Single modality':'No active input'}</span></div><div><small>COMBINED TOKENS</small><b>{sequence.toLocaleString()}</b><span>Illustrative sequence length</span></div><div><small>TRANSFORMER DEPTH</small><b>{modalities?layers:0} <i>layers</i></b><span>{dim.toLocaleString()} hidden dimensions</span></div><div><small>ACTIVE TASK HEADS</small><b>{heads} / 5</b><span>Selected output branches</span></div></div>
   <div className="mm-inspector-bottom"><div><span>ATTENTION COST PROXY</span><b>{modalities?compute.toLocaleString():'—'} <small>normalized units</small></b><p>Comparative N² × layers × hidden-dimension proxy; not measured FLOPs.</p></div><div><span>BACKBONE PARAMETER PROXY</span><b>{modalities?params:'—'} <small>M parameters</small></b><p>Approximation: 12 × layers × hidden-dimension². Excludes encoders and heads.</p></div></div>
   <div className="mm-design-readout"><span>DESIGN READOUT</span><p>{!modalities?'Both input pathways are disabled. Enable image or text to restore data flow.':!heads?'The shared representation is configured, but no task output is active. Enable an output head.':retrieve&&(!image||!text)?'Retrieval is selected but requires both image and text inputs. Enable both pathways to activate retrieval.':fusion==='cross-attention'&&modalities===2?'Both modalities exchange contextual information through cross-attention before shared transformer processing.':fusion==='gated'?'A gating stage weights each active modality representation before the shared backbone.':fusion==='concat'?'Active modality sequences are concatenated; the transformer learns interactions over the combined context.':'A single modality flows through the shared backbone; cross-modal interaction requires both inputs.'}</p></div>
   <div className="mm-formula"><span>CONCEPTUAL DATA PATH</span><code>Yₖ = Hₖ ( Tₗ ( F ( Eᵢ(I), Eₜ(X) ) ) )</code><small>Encoder → fusion → shared transformer → task head. Disabled branches are removed from the active design.</small></div>
  </div><footer className="mm-workbench-foot"><span>INTERACTIVE ARCHITECTURE MODEL · NOT AN INFERENCE RUNTIME</span><span>Diagram and estimates recalculate locally as controls change.</span></footer>
 </section>;
}
