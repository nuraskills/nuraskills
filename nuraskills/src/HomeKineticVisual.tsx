import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HomeKineticVisual(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const el=canvas.current;if(!el)return;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(35,1,.1,30);camera.position.z=6.2;
  const renderer=new THREE.WebGLRenderer({canvas:el,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.25;
  scene.add(new THREE.HemisphereLight(0xcbd5ff,0x17102f,2.2));
  const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(3,4,5);scene.add(key);
  const blue=new THREE.PointLight(0x668cff,22,12);blue.position.set(-3,1,2);scene.add(blue);
  const violet=new THREE.PointLight(0x9c69ff,18,10);violet.position.set(3,-2,1);scene.add(violet);
  const group=new THREE.Group();scene.add(group);
  const glass=new THREE.MeshPhysicalMaterial({color:0x9eafff,metalness:.28,roughness:.12,transmission:.62,thickness:1.1,ior:1.42,clearcoat:1,clearcoatRoughness:.08,transparent:true,opacity:.94});
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.02,.2,180,20,2,5),glass);group.add(knot);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.55,.012,8,160),new THREE.MeshBasicMaterial({color:0x8da5ff,transparent:true,opacity:.8}));ring.rotation.set(.85,.25,.4);group.add(ring);
  const inner=new THREE.Mesh(new THREE.TorusGeometry(.68,.018,8,120),new THREE.MeshBasicMaterial({color:0xb99aff,transparent:true,opacity:.7}));inner.rotation.set(1.1,.6,0);group.add(inner);
  const resize=()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
  resize();const ro=new ResizeObserver(resize);ro.observe(el);
  let raf=0,alive=true,px=0,py=0,tx=0,ty=0;
  const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.7;ty=((e.clientY-r.top)/r.height-.5)*.7};
  window.addEventListener('pointermove',move,{passive:true});
  const tick=(t:number)=>{if(!alive)return;raf=requestAnimationFrame(tick);px+=(tx-px)*.025;py+=(ty-py)*.025;group.rotation.y=t*.00016+px;group.rotation.x=Math.sin(t*.00022)*.12+py;knot.rotation.z=t*.00012;ring.rotation.z=-t*.00009;renderer.render(scene,camera)};
  raf=requestAnimationFrame(tick);
  return()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('pointermove',move);scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const mat=o.material;if(Array.isArray(mat))mat.forEach(x=>x.dispose());else mat.dispose()}});renderer.dispose()};
 },[]);
 return <canvas ref={canvas} className="home-kinetic-canvas"/>;
}
