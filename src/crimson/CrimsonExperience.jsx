import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import ParticlePortrait from './ParticlePortrait';
import {enableAudio,muteAudio,sound,pauseAudio,disposeAudio} from './audio';
import './crimson.css';
export default function CrimsonExperience({children}){
 const [entered,setEntered]=useState(false),[audio,setAudio]=useState(false);
 const hero=useRef(null),gate=useRef(null),heading=useRef(null),contentRef=useRef(null);
 useEffect(()=>{gate.current?.focus();return()=>disposeAudio()},[]);
 useEffect(()=>{if(contentRef.current)contentRef.current.inert=!entered;if(!entered){const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}}},[entered]);
 useEffect(()=>{if(!entered)return;heading.current?.focus({preventScroll:true});const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView());if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>gsap.from('.cr-reveal',{y:24,opacity:0,duration:.9,stagger:.13,ease:'power3.out'}),hero);return()=>ctx.revert()},[entered]);
 useEffect(()=>{const onVisibility=()=>{if(document.hidden)pauseAudio();else if(audio)enableAudio().catch(()=>setAudio(false))};document.addEventListener('visibilitychange',onVisibility);return()=>document.removeEventListener('visibilitychange',onVisibility)},[audio]);
 async function enter(withSound){setEntered(true);if(withSound){try{setAudio(await enableAudio());sound()}catch{setAudio(false)}}}
 async function toggle(){if(audio){muteAudio();setAudio(false)}else{try{setAudio(await enableAudio());sound()}catch{setAudio(false)}}}
 return <div className="cr-root">
 {!entered&&<div className="cr-gate" role="dialog" aria-modal="true" aria-label="Enter digital experience" onKeyDown={e=>{if(e.key==='Escape')enter(false);if(e.key==='Tab'){const buttons=e.currentTarget.querySelectorAll('button');if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons[1].focus()}else if(!e.shiftKey&&document.activeElement===buttons[1]){e.preventDefault();buttons[0].focus()}}}}><span className="cr-brand">kisnn<span>.dev</span></span><p>BEYOND THE CODE / DIGITAL EXPERIENCE</p><div className="cr-gate-actions"><button ref={gate} onClick={()=>enter(true)}>Enter with sound</button><button onClick={()=>enter(false)}>Enter silently</button></div></div>}
 <div ref={contentRef} aria-hidden={!entered?true:undefined}>
 <a className="cr-skip" href="#main-content">Skip to portfolio content</a><section className="cr-hero" ref={hero} id="digital-identity">
 <nav className="cr-nav" aria-label="Primary navigation"><a className="cr-brand" href="#digital-identity">kisnn<span>.dev</span></a><div><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects" onMouseEnter={()=>sound('hover')}>Work</a><a href="#contact">Contact</a><button onClick={toggle} aria-pressed={audio}>Sound {audio?'on':'off'}</button></div></nav>
 <div className="cr-grid"><div className="cr-copy"><p className="cr-kicker cr-reveal">01 / DIGITAL IDENTITY</p><h1 ref={heading} tabIndex={-1} className="cr-reveal">Kishan<br/>Chauhan<span>.</span></h1><p className="cr-role cr-reveal">Full Stack Developer</p><p className="cr-reveal">Beyond the code. Turning ideas into digital reality.</p><div className="cr-actions cr-reveal"><a href="#projects" onMouseEnter={()=>sound('hover')} onClick={()=>sound()}>Explore my work ↗</a><a href={import.meta.env.BASE_URL+'resume.pdf'} target="_blank" rel="noreferrer">View resume ↗</a></div></div><ParticlePortrait active={entered}/></div>
 <div className="cr-bottom"><a href="#portfolio-content">↓ Scroll to explore</a><span>CRIMSON EXPERIENCE / 2026</span></div>
 </section><div id="portfolio-content">{children}</div></div></div>;
}