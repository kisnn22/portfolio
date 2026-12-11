import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {vertex,fragment} from './shaders';
export default function ParticlePortrait({active}){
 const host=useRef(null),running=useRef(active),[ready,setReady]=useState(false);
 useEffect(()=>{running.current=active},[active]);
 useEffect(()=>{
 const el=host.current;if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let renderer,geometry,material,frame,observer,visibility,visible=false,dead=false;
 const image=new Image(); const pointer=new THREE.Vector2(99,99);
 const move=e=>{const r=el.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*3-1.5,1.5-(e.clientY-r.top)/r.height*3)};
 const leave=()=>pointer.set(99,99);
 image.onload=()=>{if(dead)return;try{
 renderer=new THREE.WebGLRenderer({alpha:true,antialias:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.domElement.setAttribute('aria-hidden','true');renderer.domElement.addEventListener('webglcontextlost',()=>{if(!dead)setReady(false)});el.appendChild(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.z=5;
 const canvas=document.createElement('canvas');canvas.width=innerWidth<700?100:170;canvas.height=Math.round(canvas.width*image.height/image.width);
 const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,canvas.width,canvas.height);const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
 const pos=[],scatter=[],colors=[];const aspect=canvas.width/canvas.height;
 for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){const i=(y*canvas.width+x)*4;const r=data[i]/255,g=data[i+1]/255,b=data[i+2]/255;const l=(r+g+b)/3;if(data[i+3]<100||(l>.72&&Math.max(r,g,b)-Math.min(r,g,b)<.10))continue;
 pos.push((x/canvas.width-.5)*2.7*aspect,(.5-y/canvas.height)*2.7,(l-.5)*.22);scatter.push((Math.random()-.5)*7,(Math.random()-.5)*5,(Math.random()-.5)*4);colors.push(.35+l*.65,.08+l*.58,.12+l*.43);}
 if(!pos.length)throw Error('No portrait particles');geometry=new THREE.BufferGeometry();for(const [key,value] of [['position',pos],['scattered',scatter],['tint',colors]])geometry.setAttribute(key,new THREE.Float32BufferAttribute(value,3));
 material=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false,uniforms:{uProgress:{value:0},uTime:{value:0},uDpr:{value:renderer.getPixelRatio()},uPointer:{value:pointer}}});
 const points=new THREE.Points(geometry,material);points.frustumCulled=false;scene.add(points);
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.position.z=Math.max(4.5,4.5/aspect*0.7/camera.aspect);camera.updateProjectionMatrix()};observer=new ResizeObserver(resize);observer.observe(el);resize();visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});visibility.observe(el);
 let progress=0;const start=performance.now();const tick=now=>{if(dead)return;frame=requestAnimationFrame(tick);if(document.hidden||!visible||!running.current)return;const rect=el.getBoundingClientRect();const target=running.current?Math.max(0,Math.min(1,1+rect.top/Math.max(rect.height*.65,1))):0;progress+=(target-progress)*.045;material.uniforms.uProgress.value=progress;material.uniforms.uTime.value=(now-start)/1000;points.rotation.y+=(Math.max(-.15,Math.min(.15,pointer.x*.08))*(pointer.x===99?0:1)-points.rotation.y)*.04;renderer.render(scene,camera)};frame=requestAnimationFrame(tick);setReady(true);
 }catch{renderer?.dispose();renderer?.domElement.remove();}};
 image.src=import.meta.env.BASE_URL+'profile.png';el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
 return()=>{dead=true;cancelAnimationFrame(frame);observer?.disconnect();visibility?.disconnect();geometry?.dispose();material?.dispose();renderer?.dispose();renderer?.forceContextLoss();renderer?.domElement.remove();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)};
 },[]);
 return <div className="cr-portrait" ref={host}><img className={ready?'cr-hidden':''} src={import.meta.env.BASE_URL+'profile.png'} alt="Kishan Chauhan" /></div>;
}