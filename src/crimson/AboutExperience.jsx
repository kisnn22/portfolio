import {useState} from 'react';
import './phase2.css';
const chapters=[
 ['01','Identity','Kishan Chauhan','Full stack development with a focus on practical web applications, automation and business-ready interfaces.'],
 ['02','Education','B.Sc. Information Technology','St. John College of Humanities and Sciences · 2023–2026 · CGPI 9.0'],
 ['03','Applied engineering','IoT-enabled GST compliance','Academic major project, 2025–2026: OCR invoice extraction, Firebase sync, ESP32-CAM scanning and Android integration.'],
 ['04','Learning','Forage · April 2026','Virtual software engineering simulation covering HTML, CSS, hosting concepts and cybersecurity fundamentals.']
];
export default function AboutExperience(){
 const [active,setActive]=useState(0);
 const chapter=chapters[active];
 return <section id="about" className="cr-chapter" aria-labelledby="about-title">
 <p className="cr-kicker">02 / THE HUMAN BEHIND THE CODE</p>
 <h2 id="about-title">More than<br/>a developer<span>.</span></h2>
 <div className="cr-about-grid"><div className="cr-identity"><img src={import.meta.env.BASE_URL+'profile.png'} alt="Kishan Chauhan" loading="lazy"/><span>IDENTITY / KISHAN CHAUHAN</span></div>
 <div><div className="cr-chapter-tabs" aria-label="About chapters">{chapters.map((c,i)=><button key={c[0]} aria-pressed={active===i} onClick={()=>setActive(i)}>{c[0]} / {c[1]}</button>)}</div>
 <article className="cr-story" aria-live="polite"><p className="cr-kicker">{chapter[0]} / {chapter[1]}</p><h3>{chapter[2]}</h3><p>{chapter[3]}</p></article>
 <a href={import.meta.env.BASE_URL+'resume.pdf'} target="_blank" rel="noreferrer">Read my resume ↗</a></div></div></section>
}
