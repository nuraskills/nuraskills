import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ArrowDown, ArrowUpRight, Menu, X, Plus, MoveUpRight } from 'lucide-react';
import './matter.css';

const assets = [
 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b9d7b279-dc31-4a7e-ad91-dfb672f40ff3_original.webp',
 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/f16ef52a-4451-482b-bf8a-3c201c13fff8_original.webp',
 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/12ef4162-2b92-493e-b312-b2c4b4356483_original.webp',
 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/05c4ed0d-d8f1-4697-bd49-b338e9de7ec4_original.webp',
 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/fd111e42-5bd1-4bd8-8ac0-76c4d973df51_original.webp'
];
const labels = ['Kinetic sculpture','Optical material','Soft geometry','Spatial object','Liquid architecture'];
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
function splitChars(value:string){return [...value].map((c,i)=><span className="matter-char" key={i}>{c===' '?'\u00a0':c}</span>)}

export default function MatterExperience(){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 const sceneRef=useRef<{camera:THREE.PerspectiveCamera;objects:THREE.Object3D[];particles:THREE.Mesh[];composer:EffectComposer}|null>(null);
 const [menu,setMenu]=useState(false),[detail,setDetail]=useState<number|null>(null),[scattered,setScattered]=useState(false),[fps,setFps]=useState(60);
 const [active,setActive]=useState(0);
 const pointer=useRef(new THREE.Vector2()), target=useRef(new THREE.Vector2()), scroll=useRef(0), velocity=useRef(0), lastScroll=useRef(0), lastTime=useRef(0);
 const menuButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#f3f2ee');
  const camera=new THREE.PerspectiveCamera(34,innerWidth/innerHeight,.1,100);camera.position.set(0,0,10);
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.55,.5,.82));composer.addPass(new OutputPass());
  scene.add(new THREE.HemisphereLight(0xffffff,0x77778c,2.2));
  const key=new THREE.DirectionalLight(0xffffff,3.3);key.position.set(4,6,8);scene.add(key);
  const rim=new THREE.PointLight(0x7892ff,34,18);rim.position.set(-5,1,4);scene.add(rim);
  const sculpture=new THREE.Group();scene.add(sculpture);
  const glass=new THREE.MeshPhysicalMaterial({color:0xdce4ff,metalness:.16,roughness:.08,transmission:.76,thickness:1.4,ior:1.36,clearcoat:1,clearcoatRoughness:.08});
  const darkGlass=new THREE.MeshPhysicalMaterial({color:0x777bff,metalness:.52,roughness:.18,transmission:.28,thickness:.8,clearcoat:1});
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.22,.23,220,24,2,5),glass);sculpture.add(knot);
  const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(.56,4),darkGlass);orb.position.set(1.75,.35,.2);sculpture.add(orb);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05,.035,12,180),new THREE.MeshStandardMaterial({color:0x2a5bff,metalness:.6,roughness:.25}));ring.rotation.set(.9,.35,.2);sculpture.add(ring);
  const objects:THREE.Object3D[]=[sculpture];
  const gallery=new THREE.Group();gallery.position.set(0,-40,0);scene.add(gallery);
  const loader=new THREE.TextureLoader();loader.setCrossOrigin('anonymous');
  assets.forEach((url,i)=>{
   const g=new THREE.Group();g.position.set((i-2)*2.65,0,0);gallery.add(g);
   const material=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:.14,roughness:.22,clearcoat:1,clearcoatRoughness:.14});
   const body=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.95,.24,4,4,2),material);g.add(body);
   loader.load(url,t=>{t.colorSpace=THREE.SRGBColorSpace;const face=new THREE.Mesh(new THREE.PlaneGeometry(1.38,1.82),new THREE.MeshBasicMaterial({map:t}));face.position.z=.132;g.add(face)},undefined,()=>{});
   const halo=new THREE.Mesh(new THREE.TorusGeometry(.88,.012,8,80),new THREE.MeshBasicMaterial({color:i%2?0x7b4dff:0x2a5bff}));halo.position.z=-.2;g.add(halo);
   objects.push(g);
  });
  const lab=new THREE.Group();lab.position.set(0,-70,0);scene.add(lab);
  const particles:THREE.Mesh[]=[];const particleMat=new THREE.MeshPhysicalMaterial({color:0x8c9fff,metalness:.3,roughness:.16,transmission:.25,clearcoat:1});
  for(let i=0;i<72;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.055+(i%5)*.018,2),particleMat);m.position.set((Math.random()-.5)*7,(Math.random()-.5)*5,(Math.random()-.5)*2);m.userData.home=m.position.clone();m.userData.v=new THREE.Vector3();lab.add(m);particles.push(m)}
  sceneRef.current={camera,objects,particles,composer};
  let raf=0,frames=0,fpsStart=performance.now(),alive=true;
  const onPointer=(e:PointerEvent)=>{target.current.set((e.clientX/innerWidth-.5)*2,(e.clientY/innerHeight-.5)*2)};
  const onScroll=()=>{const y=scrollY;velocity.current=y-lastScroll.current;lastScroll.current=y;scroll.current=y/Math.max(1,document.documentElement.scrollHeight-innerHeight)};
  const resize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight)};
  window.addEventListener('pointermove',onPointer);window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',resize);onScroll();
  const loop=(now:number)=>{if(!alive)return;raf=requestAnimationFrame(loop);const dt=Math.min((now-lastTime.current)/1000,.04)||.016;lastTime.current=now;frames++;
   pointer.current.lerp(target.current,1-Math.exp(-dt*5));
   sculpture.rotation.y+=dt*(.2+pointer.current.x*.12);sculpture.rotation.x+=(pointer.current.y*.16-sculpture.rotation.x)*.025;knot.rotation.z+=dt*.12;orb.position.y=.35+Math.sin(now*.0007)*.22;ring.rotation.z-=dt*.08;
   const s=scroll.current;const heroFade=1-clamp(s*5,0,1);sculpture.position.y= -s*5.6;sculpture.scale.setScalar(.8+heroFade*.32);camera.position.x+=(pointer.current.x*.45-camera.position.x)*.025;camera.position.y+=(-pointer.current.y*.22-camera.position.y)*.025;
   gallery.position.y=-40+clamp((s-.2)*5,0,1)*40;gallery.rotation.y=pointer.current.x*.12;
   lab.position.y=-70+clamp((s-.67)*4.2,0,1)*70;
   particles.forEach((p,i)=>{const v=p.userData.v as THREE.Vector3,home=p.userData.home as THREE.Vector3;const dx=p.position.x-pointer.current.x*3,dy=p.position.y+pointer.current.y*2;const d=Math.sqrt(dx*dx+dy*dy)+.001;if(scattered){v.add(new THREE.Vector3((Math.random()-.5)*.04,(Math.random()-.5)*.04,0))}else{v.add(home.clone().sub(p.position).multiplyScalar(dt*1.6))}if(d<1.15){v.x+=dx/d*dt*.7;v.y+=dy/d*dt*.7}v.multiplyScalar(.965);p.position.add(v)});
   const targetCam= s<.2?10:s<.65?10:10;camera.position.z+=(targetCam-camera.position.z)*.03;camera.lookAt(0,0,0);
   composer.render();if(now-fpsStart>700){setFps(Math.round(frames*1000/(now-fpsStart)));frames=0;fpsStart=now}
  };raf=requestAnimationFrame(loop);
  return()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener('pointermove',onPointer);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',resize);composer.dispose();renderer.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose()}})};
 },[scattered]);
 useEffect(()=>{const sections=[...document.querySelectorAll<HTMLElement>('.matter-section')];const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const i=sections.indexOf(e.target as HTMLElement);setActive(i)}}),{threshold:.45});sections.forEach(s=>observer.observe(s));return()=>observer.disconnect()},[]);
 useEffect(()=>{document.body.classList.add('matter-mode');return()=>document.body.classList.remove('matter-mode')},[]);
 const go=(id:string)=>{setMenu(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};
 const scatter=()=>{setScattered(v=>!v)};
 return <div className="matter-app" onPointerMove={e=>{const root=e.currentTarget;root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px')}}>
  <canvas id="gl" ref={canvasRef} aria-label="Live interactive Three.js sculpture"/>
  <div id="maskLayer" aria-hidden="true"><span>FEEL<br/>PHYSICAL</span></div>
  <header className="matter-nav" id="nav"><a className="matter-brand" href="#ch-hero" onClick={e=>{e.preventDefault();go('ch-hero')}}>MATTER<span>®</span></a><span className="matter-nav-note">INDEPENDENT DIGITAL STUDIO / 2026</span><button ref={menuButton} className="matter-menu-button ia" onClick={()=>setMenu(true)} aria-label="Open menu"><span>MENU</span><Menu size={18}/></button></header>
  <aside id="rail" aria-label="Section navigation">{['01','02','03','04','05','06'].map((n,i)=><button key={n} className={active===i?'active':''} onClick={()=>go(['ch-hero','ch-matter','ch-gallery','ch-typo','ch-physics','ch-footer'][i])}><i/>{n}</button>)}</aside>
  <main id="sizer">
   <section id="ch-hero" className="matter-section matter-hero"><div className="matter-index">01 — Kinetic sculpture</div><div className="matter-hero-title"><h1>{splitChars('MAKE DIGITAL')}</h1><p><em>feel</em> physical.</p></div><div className="matter-hero-bottom"><span>INTERACTION IS THE NEW MATERIAL.</span><button onClick={()=>go('ch-matter')}>SCROLL TO EXPLORE <ArrowDown size={14}/></button><span>SCROLL / 01—06</span></div></section>
   <section id="ch-matter" className="matter-section matter-statement"><div className="matter-index">02 — Matter statement</div><div className="matter-statement-copy"><p>DIGITAL SHOULDN’T</p><p>FEEL <em>DISCONNECTED.</em></p><p className="matter-statement-last">SCREENS ARE <em>MATTER.</em></p></div><span className="matter-side-note">A NEW DIMENSION OF DIGITAL EXPERIENCE</span></section>
   <section id="ch-gallery" className="matter-section matter-gallery"><div className="matter-index">03 — Object studies</div><div className="matter-gallery-heading"><span>FORM STUDIES / 001—005</span><h2>Touch the<br/><em>intangible.</em></h2><p>Five material experiments. Drag the objects, open a study, and explore how digital form can feel tangible.</p></div><div className="matter-gallery-controls"><button onClick={()=>setDetail((detail===null?0:(detail+1)%5))}><Plus size={15}/> OPEN OBJECT STUDY</button><span>DRAG / ROTATE / DISCOVER</span></div><div className="matter-gallery-hint">THE SCENE IS LIVE · MOVE YOUR POINTER TO INTERACT</div></section>
   <section id="ch-typo" className="matter-section matter-typo"><div className="matter-index">04 — Spatial typography</div><div className="matter-typo-list">{['DESIGN','MOTION','DEPTH','CODE'].map((w,i)=><div key={w} style={{'--word-index':i} as React.CSSProperties}><span>0{i+1}</span><b>{w}</b><i>↗</i></div>)}</div><p className="matter-typo-foot">TYPE IS SPACE. SPACE IS INTERACTION.</p></section>
   <section id="ch-physics" className="matter-section matter-physics"><div className="matter-index">05 — Physics playground</div><div className="matter-physics-copy"><span>LIVE EXPERIMENT / 001</span><h2>Move to push.<br/><em>Click to scatter.</em></h2><p>Every object has a position, velocity and a tendency to return home. Move your pointer through the field and disrupt its balance.</p><button className="matter-action ia" onClick={scatter}>{scattered?'RESTORE FIELD':'SCATTER OBJECTS'} <ArrowUpRight size={15}/></button></div><div className="matter-live-stats"><div><b>072</b><span>LIVE OBJECTS</span></div><div><b>{fps}</b><span>FPS / EST.</span></div><div><b>3D</b><span>REAL-TIME FIELD</span></div></div></section>
   <section id="ch-footer" className="matter-section matter-footer"><div className="matter-index">06 — The next dimension</div><h2>MATTER<span>®</span></h2><div className="matter-footer-bottom"><p>MAKE DIGITAL<br/><em>FEEL PHYSICAL.</em></p><div className="matter-footer-grid"><div><b>EXPLORE</b><a href="#ch-hero" onClick={e=>{e.preventDefault();go('ch-hero')}}>The experience</a><a href="#ch-gallery" onClick={e=>{e.preventDefault();go('ch-gallery')}}>Object studies</a></div><div><b>CONNECT</b><a href="https://github.com/nuraskills/nuraskills" target="_blank" rel="noreferrer">GitHub <MoveUpRight size={12}/></a><a href="mailto:hello@nuraskills.com">Get in touch</a></div><div><b>NURASKILLS</b><a href="#ch-footer" onClick={e=>{e.preventDefault();window.location.hash='/roadmaps'}}>Learning platform</a><a href="#ch-footer" onClick={e=>{e.preventDefault();window.location.hash='/labs'}}>Nura Labs</a></div><div><b>FOLLOW</b><a href="https://github.com/nuraskills" target="_blank" rel="noreferrer">GitHub <MoveUpRight size={12}/></a><a href="https://nuraskills.github.io/nuraskills/" target="_blank" rel="noreferrer">Visit NuraSkills</a></div></div><span className="matter-copyright">© 2026 NURASKILLS / AN EXPERIMENT IN DIGITAL MATTER</span></div></section>
  </main>
  <div className="matter-cursor" aria-hidden="true"/><div className="matter-ring" aria-hidden="true"/>
  <div id="panel" className={menu?'open':''} style={{'--clip-x':'calc(100% - 5vw)','--clip-y':'38px'} as React.CSSProperties}><div className="matter-panel-top"><span>MATTER® / INDEX</span><button onClick={()=>setMenu(false)} aria-label="Close menu"><X/></button></div><nav>{[['01','Kinetic sculpture','ch-hero'],['02','Matter statement','ch-matter'],['03','Object studies','ch-gallery'],['04','Spatial typography','ch-typo'],['05','Physics playground','ch-physics'],['06','The next dimension','ch-footer']].map(([n,t,id])=><button key={id} onClick={()=>go(id)}><span>{n}</span>{t}<ArrowUpRight size={18}/></button>)}</nav><p>MAKE DIGITAL FEEL PHYSICAL.</p></div>
  <aside className={'matter-drawer'+(detail!==null?' visible':'')}><button className="matter-drawer-close" onClick={()=>setDetail(null)}><X size={18}/></button><span>OBJECT STUDY / 00{(detail??0)+1}</span><h3>{labels[detail??0]}</h3><p>A live material study rendered in Three.js. Its surface, lighting and geometry are calculated in real time in your browser.</p><div className="matter-drawer-image" style={{backgroundImage:'url('+assets[detail??0]+')'}}/><div className="matter-drawer-meta"><span>MATERIAL / DIGITAL GLASS</span><span>INTERACTIVE / 3D</span></div><button className="matter-drawer-next" onClick={()=>setDetail(((detail??0)+1)%5)}>NEXT OBJECT <ArrowUpRight size={14}/></button></aside>
 </div>
}
