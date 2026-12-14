function TransformerArchitectureDiagram(){
 return <div className="ga-transformer-diagram" aria-label="Detailed Transformer encoder-decoder architecture with explanatory notes">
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
  <div className="ga-transformer-notes">
   <article><h3>Multi-head attention</h3><p>Instead of using one attention pattern, the model runs several attention heads in parallel. Each head can learn different relationships between tokens, such as syntax, context and long-range dependencies.</p></article>
   <article><h3>Feed-forward networks</h3><p>After attention mixes information across tokens, each position is processed independently by the same two-layer neural network, with a non-linear activation such as ReLU.</p></article>
   <article><h3>Positional encoding</h3><p>Attention alone has no built-in sense of token order. Positional information is added to embeddings so the model can distinguish sequences such as “the cat chased the dog” from “the dog chased the cat”.</p></article>
   <article><h3>Residual connections &amp; layer normalization</h3><p>Each sub-layer is wrapped with a skip connection and normalization. This helps information and gradients flow through the stacked encoder and decoder layers.</p></article>
   <article><h3>Encoder–decoder attention</h3><p>The decoder uses its current states as queries and the encoder outputs as keys and values, allowing each generated token to focus on relevant parts of the input.</p></article>
   <article><h3>Masked decoder attention</h3><p>A causal mask prevents a position from seeing future output tokens. The decoder therefore predicts the next token using only earlier generated tokens.</p></article>
  </div>
  <div className="ga-transformer-legend"><span><i className="attention"/>Attention operations</span><span><i className="feedforward"/>Feed-forward layers</span><span><i className="residual"/>Residual / normalization</span><span><i className="embedding"/>Embeddings</span></div>
 </div>;
}


export default function PaperResearchShowcase(){
 return <section className="ga-paper-workbench ga-paper-architecture-only" aria-label="Transformer architecture">
  <header className="ga-paper-head">
   <div className="ga-paper-kicker"><span><i/> NURA RESEARCH / MODEL ARCHITECTURE</span><b>ARCHITECTURE</b></div>
   <div className="ga-paper-title"><div><h2>Transformer architecture.</h2><p>Based on “Attention Is All You Need” · Vaswani et al. · NeurIPS 2017</p></div></div>
  </header>
  <div className="ga-paper-architecture-stage">
   <TransformerArchitectureDiagram/>
  </div>
 </section>;
}
