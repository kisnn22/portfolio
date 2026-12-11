import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import '../crimson/phase2.css';
const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Tailwind CSS", "Framer Motion", "Responsive Design", "Three.js"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST & GraphQL APIs", "Authentication (JWT/OAuth)", "WebSockets"],
  },
  {
    title: "Data & DevOps",
    skills: ["MongoDB", "PostgreSQL", "Cloud Deployments (Vercel/Netlify)", "Docker", "CI/CD Basics"],
  },
  {
    title: "Tooling",
    skills: ["Git", "Vite", "ESLint/Prettier", "Postman", "VS Code"],
  },
];


const colors=[0xe63960,0xd7ad80,0x9f739f,0xf5e9dc];
export default function Skills(){
 const host=useRef(null), selected=useRef(0), [active,setActive]=useState(0),[available,setAvailable]=useState(true),[paused,setPaused]=useState(false);
 const stop=useRef(false);
 function choose(i){selected.current=i;setActive(i)}
 function toggle(){stop.current=!stop.current;setPaused(stop.current)}
 useEffect(()=>{
 const el=host.current;let renderer;
 try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})}catch{setAvailable(false);return}
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(48,1,.1,100);camera.position.set(0,0,13);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));el.appendChild(renderer.domElement);
 const system=new THREE.Group();scene.add(system);
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.65,1),new THREE.MeshBasicMaterial({color:0xe63960,wireframe:true}));system.add(core);
 const nodes=[],rings=[];
 skillGroups.forEach((group,i)=>{
 const orbit=new THREE.Group();orbit.rotation.set(.45+i*.35,i*.7,.2*i);system.add(orbit);
 const radius=1.6+i*.85;
 const points=Array.from({length:97},(_,j)=>new THREE.Vector3(radius*Math.cos(j*Math.PI/48),radius*Math.sin(j*Math.PI/48),0));
 const ring=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:colors[i],transparent:true,opacity:.3}));orbit.add(ring);rings.push(ring);
 group.skills.forEach((_,j)=>{const angle=j*2*Math.PI/group.skills.length+i;const mesh=new THREE.Mesh(new THREE.SphereGeometry(.14,12,8),new THREE.MeshBasicMaterial({color:colors[i]}));mesh.position.set(radius*Math.cos(angle),radius*Math.sin(angle),0);mesh.userData.group=i;orbit.add(mesh);nodes.push(mesh)});
 });
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let visible=false,frame=0,last=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function resize(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.position.z=camera.aspect<1?13/camera.aspect:13;camera.updateProjectionMatrix();renderer.setSize(w,h)}
 const ro=new ResizeObserver(resize);ro.observe(el);resize();
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});io.observe(el);
 function pick(e){const b=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(nodes)[0];if(hit)choose(hit.object.userData.group)}
 renderer.domElement.addEventListener('click',pick);
 function draw(t){frame=requestAnimationFrame(draw);const dt=Math.min((t-last)/1000,.05);last=t;if(!visible||document.hidden)return;if(!reduced.matches&&!stop.current){system.rotation.y+=dt*.22;system.rotation.x+=dt*.07}rings.forEach((r,i)=>r.material.opacity=i===selected.current ? .85 : .2);nodes.forEach(n=>n.scale.setScalar(n.userData.group===selected.current?1.65:1));renderer.render(scene,camera)}
 frame=requestAnimationFrame(draw);
 return()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();renderer.domElement.removeEventListener('click',pick);scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()};
 },[]);
 return <section id="skills" className="cr-chapter" aria-labelledby="skills-title"><p className="cr-kicker">03 / THE TECHNOLOGY UNIVERSE</p><h2 id="skills-title">Skills in orbit<span>.</span></h2><p>Explore four connected technology systems.</p><div className="cr-universe-grid"><div className="cr-universe"><div ref={host} className="cr-space" aria-hidden="true"/>{!available&&<p className="cr-space-fallback">3D unavailable. Explore the categories alongside.</p>}<div className="cr-universe-caption">SELECT A PLANET OR CATEGORY {available&&<button onClick={toggle}>{paused?'Resume orbit':'Pause orbit'}</button>}</div></div><div><div className="cr-chapter-tabs">{skillGroups.map((g,i)=><button key={g.title} aria-pressed={active===i} onClick={()=>choose(i)}>{g.title}</button>)}</div><article className="cr-story" aria-live="polite"><p className="cr-kicker">SYSTEM 0{active+1}</p><h3>{skillGroups[active].title}</h3><ul className="cr-skill-list">{skillGroups[active].skills.map(s=><li key={s}>{s}</li>)}</ul></article></div></div></section>
}
