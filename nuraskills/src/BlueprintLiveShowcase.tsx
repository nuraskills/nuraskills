import React from 'react';

export default function BlueprintLiveShowcase(){
  const heads=['CLASSIFICATION','GENERATION','RETRIEVAL','VQA','MATCHING'];
  return <section className="blueprint-live-map" aria-label="Live multimodal AI system topology">
    <style>{`
      .blueprint-live-map{margin:18px 0 4px;padding:16px;border:1px solid rgba(147,157,255,.22);border-radius:12px;background:linear-gradient(145deg,rgba(18,25,55,.88),rgba(8,13,31,.92));overflow:hidden;color:#e9eaff}
      .blueprint-live-map .map-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;font:9px 'IBM Plex Mono',monospace;letter-spacing:1.2px;color:#b9c1e8}
      .blueprint-live-map .live{color:#9ce5c2;white-space:nowrap}.blueprint-live-map .live i{display:inline-block;width:6px;height:6px;margin-right:6px;border-radius:50%;background:#70e6b0;box-shadow:0 0 12px #70e6b0;animation:bp-pulse 1.5s infinite}
      .blueprint-live-map svg{display:block;width:100%;height:auto;min-width:570px}
      .blueprint-live-map .node{fill:rgba(91,111,190,.16);stroke:rgba(147,170,255,.55);stroke-width:1.2}
      .blueprint-live-map .vision{fill:rgba(72,151,255,.13);stroke:#73b5ff}.blueprint-live-map .language{fill:rgba(76,207,164,.10);stroke:#75d9b5}
      .blueprint-live-map .fusion{fill:rgba(160,123,255,.16);stroke:#b9a0ff}.blueprint-live-map .head{fill:rgba(177,151,255,.12);stroke:rgba(186,165,255,.55)}
      .blueprint-live-map text{font-family:'IBM Plex Mono',monospace;fill:#dce3ff;font-size:10px}.blueprint-live-map .muted{fill:#8996bd;font-size:8px}.blueprint-live-map .flow{fill:none;stroke:#91a9ed;stroke-width:1.5;stroke-dasharray:5 5;animation:bp-flow 2.8s linear infinite}.blueprint-live-map .flow-green{stroke:#78d8b2}.blueprint-live-map .flow-purple{stroke:#b69bff}
      .blueprint-live-map .pulse-node{animation:bp-glow 3s ease-in-out infinite alternate}
      .blueprint-live-map .map-foot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:10px;color:#8793b8;font:8px 'IBM Plex Mono',monospace;letter-spacing:.8px}
      @keyframes bp-flow{to{stroke-dashoffset:-40}}@keyframes bp-pulse{50%{opacity:.35}}@keyframes bp-glow{to{filter:drop-shadow(0 0 5px rgba(154,143,255,.55))}}
      @media(max-width:650px){.blueprint-live-map{padding:12px}.blueprint-live-map svg{min-width:540px}}
      @media(prefers-reduced-motion:reduce){.blueprint-live-map *{animation:none!important}}
    `}</style>
    <div className="map-head"><span>SYSTEM TOPOLOGY / LIVE ARCHITECTURE MAP</span><span className="live"><i/>LIVE SYNC</span></div>
    <div style={{overflowX:'auto'}}>
    <svg viewBox="0 0 900 330" role="img" aria-label="Image and text encoders feed cross-modal attention and a shared transformer backbone, branching into five task heads and predictions">
      <defs><marker id="bpArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#91a9ed"/></marker></defs>
      <text x="18" y="18" className="muted">INPUTS</text><text x="174" y="18" className="muted">MODALITY ENCODERS</text><text x="394" y="18" className="muted">CROSS-MODAL ATTENTION</text><text x="574" y="18" className="muted">TRANSFORMER BACKBONE</text><text x="752" y="18" className="muted">PREDICTIONS</text>
      <rect x="14" y="48" width="112" height="72" rx="8" className="node vision"/><text x="70" y="77" textAnchor="middle">IMAGE</text><text x="70" y="94" textAnchor="middle" className="muted">pixels / patches</text>
      <rect x="14" y="202" width="112" height="72" rx="8" className="node language"/><text x="70" y="231" textAnchor="middle">TEXT</text><text x="70" y="248" textAnchor="middle" className="muted">tokens / sequence</text>
      <path d="M126 84H160" className="flow" markerEnd="url(#bpArrow)"/><path d="M126 238H160" className="flow flow-green" markerEnd="url(#bpArrow)"/>
      <rect x="164" y="48" width="176" height="72" rx="8" className="node vision pulse-node"/><text x="252" y="77" textAnchor="middle">IMAGE ENCODER</text><text x="252" y="96" textAnchor="middle" className="muted">ViT · visual embeddings</text>
      <rect x="164" y="202" width="176" height="72" rx="8" className="node language pulse-node"/><text x="252" y="231" textAnchor="middle">TEXT ENCODER</text><text x="252" y="250" textAnchor="middle" className="muted">Transformer · text embeddings</text>
      <path d="M340 84H370V143H394" className="flow" markerEnd="url(#bpArrow)"/><path d="M340 238H370V185H394" className="flow flow-green" markerEnd="url(#bpArrow)"/>
      <rect x="398" y="112" width="142" height="104" rx="9" className="node fusion pulse-node"/><text x="469" y="151" textAnchor="middle">CROSS-MODAL</text><text x="469" y="168" textAnchor="middle">ATTENTION</text><text x="469" y="190" textAnchor="middle" className="muted">aligned fusion</text>
      <path d="M540 164H574" className="flow flow-purple" markerEnd="url(#bpArrow)"/>
      <rect x="578" y="88" width="140" height="152" rx="9" className="node pulse-node"/><text x="648" y="133" textAnchor="middle">SHARED</text><text x="648" y="151" textAnchor="middle">TRANSFORMER</text><text x="648" y="169" textAnchor="middle">BACKBONE</text><text x="648" y="196" textAnchor="middle" className="muted">contextual features</text>
      <path d="M718 164H736V48H750M736 164V105H750M736 164H750M736 164V223H750M736 164V280H750" className="flow flow-purple" markerEnd="url(#bpArrow)"/>
      ${heads.map((head,i)=><g key={head}><rect x="754" y={29+i*57} width="116" height="38" rx="6" className="node head"/><text x="812" y={52+i*57} textAnchor="middle" style={{fontSize:8}}>{head}</text></g>)}
    </svg></div>
    <div className="map-foot"><span>IMAGE + TEXT → FUSION → SHARED REPRESENTATION</span><span>5 TASK HEADS · PREDICTION OUTPUTS</span></div>
  </section>;
}
