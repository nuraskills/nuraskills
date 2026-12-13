import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';

type Sample = { x1:number; x2:number; y:number };
type Model = { w1:number; w2:number; b:number };
const initial:Model = { w1:-0.3, w2:0.2, b:-0.15 };
const sigmoid=(z:number)=>1/(1+Math.exp(-Math.max(-30,Math.min(30,z))));
const lossFor=(data:Sample[],model:Model)=>data.reduce((sum,p)=>{const y=sigmoid(model.w1*p.x1+model.w2*p.x2+model.b);return sum-p.y*Math.log(Math.max(y,1e-8))-(1-p.y)*Math.log(Math.max(1-y,1e-8));},0)/data.length;

export default function LogisticRegressionLab(){
 const [rate,setRate]=useState(0.12);
 const [regularization,setRegularization]=useState(0.02);
 const [noise,setNoise]=useState(0.08);
 const [model,setModel]=useState<Model>(initial);
 const [epoch,setEpoch]=useState(0);
 const [history,setHistory]=useState<number[]>([0.693]);
 const data=useMemo(()=>Array.from({length:48},(_,i)=>{const x1=((i*7)%23)/11-1,x2=((i*13)%29)/14-1;return {x1,x2,y:x1+0.68*x2-0.08+noise*Math.sin(i*12.9898)>0?1:0};}),[noise]);
 const metrics=useMemo(()=>{let correct=0,grad=0;for(const p of data){const prediction=sigmoid(model.w1*p.x1+model.w2*p.x2+model.b),error=prediction-p.y;correct+=((prediction>=0.5?1:0)===p.y)?1:0;grad+=error*error;}return {loss:lossFor(data,model),accuracy:correct/data.length*100,gradient:Math.sqrt(grad/data.length)};},[data,model]);
 const train=(count:number,activeRate=rate,activeRegularization=regularization)=>{let next={...model};const points=[...history];for(let k=0;k<count;k++){let g1=0,g2=0,gb=0;for(const p of data){const error=sigmoid(next.w1*p.x1+next.w2*p.x2+next.b)-p.y;g1+=error*p.x1;g2+=error*p.x2;gb+=error;}const n=data.length;next={w1:next.w1-activeRate*(g1/n+activeRegularization*next.w1),w2:next.w2-activeRate*(g2/n+activeRegularization*next.w2),b:next.b-activeRate*gb/n};points.push(lossFor(data,next));}setModel(next);setEpoch(v=>v+count);setHistory(points.slice(-28));};
 const reset=()=>{setModel(initial);setEpoch(0);setHistory([lossFor(data,initial)]);};
 const safeW2=Math.abs(model.w2)<0.04?(model.w2<0?-0.04:0.04):model.w2;
 const yLeft=-(model.w1*(-1)+model.b)/safeW2,yRight=-(model.w1+model.b)/safeW2;
 const historyPath=history.map((v,i)=>(i?'L':'M')+' '+(8+i/Math.max(1,history.length-1)*284)+' '+(52-Math.max(0,Math.min(1,(v-0.15)/0.65))*42)).join(' ');
 return <aside className="ga-lab-glass ga-lab-advanced" aria-label="Interactive logistic regression lab">
  <div className="ga-lab-kicker"><span className="ga-live-dot"/> NURA LABS / LIVE EXPERIMENT</div>
  <div className="ga-lab-title-row"><div><h2>Neural classifier</h2><p>Adjust the controls to update the dataset and decision boundary live.</p></div><span className="ga-lab-tag">ML · 02</span></div>
  <div className="ga-lab-equation">p(y=1|x) = σ(w₁x₁ + w₂x₂ + b)</div>
  <div className="ga-lab-subheading"><span>DECISION BOUNDARY</span><b>2 FEATURES · 48 SAMPLES</b></div>
  <div className="ga-lab-graph ga-lab-boundary"><svg viewBox="0 0 300 166" role="img" aria-label="Live dataset and classifier decision boundary">
   <path d="M18 12V142H286" fill="none" stroke="rgba(220,230,255,.28)"/><path d="M18 77H286M152 12V142" stroke="rgba(220,230,255,.12)" strokeDasharray="3 4"/>
   {data.map((p,i)=><circle key={i} cx={152+p.x1*118} cy={77-p.x2*58} r="3.5" fill={p.y?'#9bb8ff':'#f2a8d2'} fillOpacity=".9" stroke="rgba(255,255,255,.65)" strokeWidth=".5"/>)}
   <path d={'M34 '+(77-yLeft*58)+' L270 '+(77-yRight*58)} stroke="#e8edff" strokeWidth="2" strokeDasharray="5 3" fill="none"/>
   <text x="20" y="157" fill="rgba(230,237,255,.55)" fontSize="9">FEATURE X₁ →</text><text x="20" y="10" fill="rgba(230,237,255,.55)" fontSize="9">X₂</text>
  </svg></div>
  <div className="ga-lab-metrics ga-lab-metrics-four"><div><span>TRAIN LOSS</span><b>{metrics.loss.toFixed(3)}</b></div><div><span>ACCURACY</span><b>{metrics.accuracy.toFixed(0)}%</b></div><div><span>EPOCH</span><b>{epoch}</b></div><div><span>GRAD NORM</span><b>{metrics.gradient.toFixed(3)}</b></div></div>
  <div className="ga-lab-subheading"><span>LOSS HISTORY</span><b>LOWER IS BETTER</b></div>
  <div className="ga-lab-loss-chart"><svg viewBox="0 0 300 66" role="img" aria-label="Training loss history"><path d="M8 8V54H292" fill="none" stroke="rgba(220,230,255,.2)"/><path d={historyPath} fill="none" stroke="#a9bcff" strokeWidth="2.2" strokeLinecap="round"/><circle cx={8+(history.length-1)/Math.max(1,history.length-1)*284} cy={52-Math.max(0,Math.min(1,(history[history.length-1]-0.15)/0.65))*42} r="3.5" fill="#fff"/></svg></div>
  <label className="ga-lab-rate"><span>Learning rate <b>{rate.toFixed(2)}</b></span><input type="range" min=".01" max=".8" step=".01" value={rate} onChange={e=>{const value=Number(e.target.value);setRate(value);train(1,value,regularization);}}/></label>
  <label className="ga-lab-rate"><span>L2 regularization <b>{regularization.toFixed(2)}</b></span><input type="range" min="0" max=".5" step=".01" value={regularization} onChange={e=>{const value=Number(e.target.value);setRegularization(value);train(1,rate,value);}}/></label>
  <label className="ga-lab-rate"><span>Dataset noise <b>{noise.toFixed(2)}</b></span><input type="range" min="0" max=".4" step=".01" value={noise} onChange={e=>{setNoise(Number(e.target.value));setModel(initial);setEpoch(0);setHistory([lossFor(data,initial)]);}}/></label>
  <div className="ga-lab-weights"><span>w₁ <b>{model.w1.toFixed(2)}</b></span><span>w₂ <b>{model.w2.toFixed(2)}</b></span><span>bias <b>{model.b.toFixed(2)}</b></span></div>
  <div className="ga-lab-buttons"><button type="button" onClick={()=>train(1)}>Train epoch <ArrowUpRight size={13}/></button><button type="button" onClick={()=>train(5)}>+5 epochs</button><button type="button" onClick={reset}><RotateCcw size={12}/>Reset</button></div>
  <p className="ga-lab-note">Changing learning rate or L2 immediately runs one live update and redraws the boundary. Dataset noise regenerates the samples instantly. Use Train epoch or +5 epochs when you want to advance training manually.</p>
 </aside>;
}