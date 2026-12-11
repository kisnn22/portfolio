import {useState} from 'react';
import './projects.css';
const steps=[
 {name:'Capture',tech:'ESP32-CAM',detail:'Scan invoice images using the camera module.'},
 {name:'Extract',tech:'OCR',detail:'Extract invoice information from captured images.'},
 {name:'Synchronize',tech:'Firebase',detail:'Synchronize invoice records with the cloud database.'},
 {name:'Review',tech:'Android',detail:'Access compliance information through the integrated Android interface.'}
];
export default function ProjectExperience(){
 const [active,setActive]=useState(0);
 return <section id="projects" className="cr-chapter cr-project" aria-labelledby="project-title">
 <p className="cr-kicker">04 / SELECTED WORK</p><h2 id="project-title">Ideas into<br/>impact<span>.</span></h2>
 <div className="cr-project-grid"><div><p className="cr-kicker">CASE STUDY 01 / 2025–2026</p><h3>IoT-enabled GST compliance for small businesses</h3><p>Academic major project integrating invoice OCR, Firebase synchronization, ESP32-CAM scanning and Android to support business audit readiness.</p><div className="cr-project-tags">{['HTML','CSS','JavaScript','Firebase','ESP32-CAM','OCR','Android'].map(t=><span key={t}>{t}</span>)}</div><a className="cr-project-link" href="https://github.com/kisnn22/gst-compliance-system" target="_blank" rel="noreferrer">Explore source code ↗</a></div>
 <div className="cr-project-demo"><p className="cr-kicker">SYSTEM ARCHITECTURE / INTERACTIVE CONCEPT</p><div className="cr-project-screen" aria-hidden="true"><div className="cr-project-orb"><span>{String(active+1).padStart(2,'0')}</span><strong>{steps[active].tech}</strong></div></div><div className="cr-project-steps" aria-label="Architecture stages">{steps.map((s,i)=><button key={s.name} aria-pressed={i===active} onClick={()=>setActive(i)}>{i+1}. {s.name}</button>)}</div><article aria-live="polite"><h4>{steps[active].name} / {steps[active].tech}</h4><p>{steps[active].detail}</p></article><p className="cr-project-note">Illustrative workflow, not a live application or performance benchmark.</p></div></div>
 <div className="cr-project-metrics"><div><strong>93%</strong><span>OCR accuracy*</span></div><div><strong>24/7</strong><span>Realtime alerts*</span></div><div><strong>ESP32-CAM</strong><span>Device sync</span></div></div><p className="cr-project-note">*Figures retained from the existing portfolio; not independently benchmarked.</p>
 </section>
}
