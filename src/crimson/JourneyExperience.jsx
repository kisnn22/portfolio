import './journey.css';
const educationData = [
  {
    title: "Bachelor of Science in Information Technology (B.Sc. IT)",
    institution: "St. John College of Humanities and Sciences",
    duration: "2023 – 2026",
    cgpi: "9.0",
    badge: "Graduation Track",
    performance: [
      "Sem 1: 8.6",
      "Sem 2: 9.5",
      "Sem 3: 8.9",
      "Sem 4: 9.4",
      "Sem 5: 8.7",
      "Sem 6: 8.9",
    ],
    description:
      "Focused on software development, web technologies, databases, full stack development, and real-world technical projects.",
  },
  {
    title: "Higher Secondary Certificate (HSC - Science)",
    institution: "Maharashtra State Board",
    duration: "2021 – 2023",
    note: "Score: 60%",
    badge: "Completed",
  },
  {
    title: "Secondary School Certificate (SSC)",
    institution: "Maharashtra State Board",
    duration: "2020 – 2021",
    note: "Score: 64%",
    badge: "Completed",
  },
];



const tasks=['Completed frontend web development simulation tasks','Built and styled webpages using HTML and CSS','Learned software development workflow and hosting concepts','Gained exposure to cybersecurity fundamentals and industry practices'];
export default function JourneyExperience(){
 return <>
 <section id="education" className="cr-chapter cr-journey" aria-labelledby="education-title">
 <p className="cr-kicker">05 / ACADEMIC JOURNEY</p><h2 id="education-title">Built on<br/>curiosity<span>.</span></h2>
 <p className="cr-journey-intro">2020 — 2026 / From school to information technology.</p>
 <ol className="cr-timeline">{[...educationData].reverse().map(item=><li key={item.title}><div className="cr-timeline-date">{item.duration}</div><article className="cr-timeline-card"><p className="cr-kicker">{item.badge}</p><h3>{item.title}</h3><p>{item.institution}</p><strong className="cr-grade">{item.cgpi?'CGPI '+item.cgpi:item.note}</strong>{item.description&&<p>{item.description}</p>}{item.performance&&<details open><summary>Semester performance</summary><div className="cr-semesters">{item.performance.map(semester=>{const [label,score]=semester.split(': ');return <div key={label}><span>{label}</span><strong>{score}</strong><meter min="0" max="10" value={Number(score)} aria-label={label+' score'}/></div>})}</div></details>}</article></li>)}</ol>
 </section>
 <section id="experience" className="cr-chapter cr-journey" aria-labelledby="experience-title">
 <p className="cr-kicker">06 / PRACTICAL EXPERIENCE</p><h2 id="experience-title">Learning by<br/>doing<span>.</span></h2>
 <ol className="cr-timeline"><li><div className="cr-timeline-date">APR 2026</div><article className="cr-timeline-card"><p className="cr-kicker">FORAGE / VIRTUAL JOB SIMULATION</p><h3>Virtual Software Engineering Internship</h3><p>Practical simulation experience, rather than a claim of employment.</p><details open><summary>Tasks and learning outcomes</summary><ul className="cr-task-list">{tasks.map(task=><li key={task}>{task}</li>)}</ul></details><div className="cr-journey-tags">{['HTML','CSS','Frontend Workflow','Hosting Basics','Cybersecurity'].map(skill=><span key={skill}>{skill}</span>)}</div></article></li></ol>
 <a className="cr-project-link" href={import.meta.env.BASE_URL+'resume.pdf'} target="_blank" rel="noreferrer">View full resume ↗</a>
 </section></>
}
