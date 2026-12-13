import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, SkipForward, Sparkles } from 'lucide-react';

type Preset = {
  label:string; resolution:number; tokens:number; fusion:string; layers:number; dim:number;
  vision:string; language:string; image:boolean; text:boolean;
  heads:string[];
};
const presets:Preset[]=[
 {label:'Baseline multimodal',resolution:224,tokens:128,fusion:'Cross-attention',layers:6,dim:512,vision:'ViT-B/16',language:'BERT-base',image:true,text:true,heads:['Caption','VQA','Classify','Retrieve','Match']},
 {label:'High-resolution vision',resolution:512,tokens:256,fusion:'Cross-attention',layers:12,dim:768,vision:'ViT-L/16',language:'BERT-base',image:true,text:true,heads:['Caption','VQA','Classify','Retrieve','Match']},
 {label:'Long-context language',resolution:512,tokens:1024,fusion:'Cross-attention',layers:12,dim:1024,vision:'ViT-L/16',language:'DeBERTa-v3',image:true,text:true,heads:['Caption','VQA','Classify','Retrieve','Match']},
 {label:'Gated feature fusion',resolution:1024,tokens:512,fusion:'Gated fusion',layers:18,dim:1024,vision:'ViT-H/14',language:'RoBERTa-large',image:true,text:true,heads:['Caption','VQA','Classify','Retrieve','Match']},
 {label:'Token concatenation',resolution:512,tokens:1344,fusion:'Concatenation',layers:24,dim:1024,vision:'ViT-L/16',language:'Long-context encoder',image:true,text:true,heads:['Caption','VQA','Classify','Retrieve','Match']},
 {label:'Vision-only pathway',resolution:1024,tokens:256,fusion:'Single modality',layers:12,dim:768,vision:'ViT-H/14',language:'Paused',image:true,text:false,heads:['Caption','Classify']},
 {label:'Language-only pathway',resolution:224,tokens:1344,fusion:'Single modality',layers:18,dim:1024,vision:'Paused',language:'Long-context encoder',image:false,text:true,heads:['VQA']},
 {label:'Full task suite',resolution:1024,tokens:1024,fusion:'Cross-attention',layers:24,dim:1536,vision:'ViT-H/14',language:'DeBERTa-v3',image:true,text:true,heads:['Caption','VQA','Classify','Retrieve','Match']}
];
export default function BlueprintLiveShowcase(){
 const [step,setStep]=useState(0),[playing,setPlaying]=useState(true);
 useEffect(()=>{if(!playing)return;const id=window.setInterval(()=>setStep(v=>(v+1)%presets.length),2600);return()=>window.clearInterval(id)},[playing]);
 const p=presets[step];
 const patchSize=16,patches=Math.ceil(p.resolution/patchSize)**2;
 const total=(p.image?patches+1:0)+(p.text?p.tokens+1:0);
 const bars=Math.max(2,Math.min(12,Math.round(p.layers/2)));
 const activeHeads=p.heads.length;
 const advance=()=>setStep(v=>(v+1)%presets.length);
 const sequence=useMemo(()=>Array.from({length:Math.min(18,Math.max(4,Math.round(total/150)))},(_,i)=>i),[total]);
 return <aside className="ga-blueprint-glass" aria-label="Automated live design blueprint experiment">
  <div className="ga-blueprint-top"><span><i/><Sparkles size={12}/> NURA BLUEPRINTS / LIVE ARCHITECTURE</span><b>AUTO DEMO</b></div>
  <div className="ga-blueprint-title"><div><h2>Multimodal AI pipeline</h2><p>Architecture controls cycling automatically</p></div><span className="ga-blueprint-step">{String(step+1).padStart(2,'0')} / 08</span></div>
  <div className="ga-blueprint-current"><span>NOW CONFIGURING</span><b>{p.label}</b><div className="ga-blueprint-progress"><i style={{width:((step+1)/presets.length*100)+'%'}}/></div></div>
  <div className="ga-blueprint-stage">
   <div className={'ga-bp-branch image '+(p.image?'active':'inactive')}><div className="ga-bp-node-head"><span>IMAGE ENCODER</span><b>{p.image?'ON':'OFF'}</b></div><small>{p.vision}</small><div className="ga-bp-grid">{Array.from({length:12},(_,i)=><i key={i}/>)}</div><div className="ga-bp-foot">{p.resolution}² · {p.image?patches.toLocaleString()+' patches':'inactive'}</div></div>
   <div className={'ga-bp-branch text '+(p.text?'active':'inactive')}><div className="ga-bp-node-head"><span>TEXT ENCODER</span><b>{p.text?'ON':'OFF'}</b></div><small>{p.language}</small><div className="ga-bp-tokens">{sequence.map(i=><i key={i}/>)}</div><div className="ga-bp-foot">{p.tokens.toLocaleString()} tokens</div></div>
   <div className="ga-bp-flow ga-bp-flow-input"><span>EMBEDDINGS</span><i/><i/></div>
   <div className="ga-bp-merge"><span>FUSION</span><b>{p.fusion}</b><div className="ga-bp-fusion-cells">{sequence.slice(0,9).map(i=><i key={i}/>)}</div><small>{total.toLocaleString()} combined tokens · d={p.dim}</small></div>
   <div className="ga-bp-flow ga-bp-flow-fusion"><span>FUSED REPRESENTATION</span><i/></div>
   <div className="ga-bp-backbone"><div><span>SHARED TRANSFORMER</span><b>{p.layers} layers</b></div><div className="ga-bp-layer-stack">{Array.from({length:bars},(_,i)=><i key={i} className={i<bars?'lit':''}/>)}</div><small>Hidden dimension {p.dim}</small></div>
   <div className="ga-bp-flow ga-bp-flow-output"><span>CONTEXTUAL FEATURES</span><i/></div>
   <div className="ga-bp-heads"><span>TASK HEADS / {activeHeads}</span><div>{['Caption','VQA','Classify','Retrieve','Match'].map(h=><i key={h} className={p.heads.includes(h)?'on':''} title={h}>{h.slice(0,1)}</i>)}</div></div>
  </div>
  <div className="ga-blueprint-flowline"><span>RAW IMAGE</span><i/><span>VISION TOKENS</span><i/><span>FUSED TOKENS</span><i/><span>TRANSFORMER</span><i/><span>PREDICTIONS</span></div>
  <div className="ga-blueprint-metrics"><div><span>IMAGE PATCHES</span><b>{p.image?patches.toLocaleString():'—'}</b></div><div><span>TEXT TOKENS</span><b>{p.text?p.tokens.toLocaleString():'—'}</b></div><div><span>FUSED LENGTH</span><b>{total.toLocaleString()}</b></div></div>
  <div className="ga-blueprint-controls"><span>LIVE CONTROL SWEEP</span><div>{['Resolution','Token length','Fusion mode','Encoder depth','Hidden size','Modalities','Task heads'].map((x,i)=><b key={x} className={i===(step%7)?'current':''}>{x}</b>)}</div></div>
  <div className="ga-blueprint-actions"><span>{playing?'AUTO-CYCLING ALL CONTROL GROUPS':'DEMO PAUSED'}</span><div><button type="button" onClick={()=>setPlaying(v=>!v)} aria-label={playing?'Pause demo':'Play demo'}>{playing?<Pause size={13}/>:<Play size={13}/>} {playing?'Pause':'Play'}</button><button type="button" onClick={advance} aria-label="Next configuration"><SkipForward size={13}/> Next</button></div></div>
  <p className="ga-blueprint-disclaimer">Illustrative architecture preview · values and blocks update through a guided configuration sequence.</p>
 </aside>;
}
