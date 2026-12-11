import JourneyExperience from "../crimson/JourneyExperience";
import ProjectExperience from "../crimson/ProjectExperience";

const certificationData = [
  { title: "Web Development Basics", issuer: "Adobe Learning Manager", year: "2026" },
  { title: "AI for Beginners", issuer: "HP LIFE", year: "2025" },
  { title: "Cybersecurity Awareness", issuer: "HP LIFE", year: "2025" },
  { title: "Diploma in Office Automation", issuer: "Grade: A", year: "2024" },
];

const languagesData = [
  { language: "Hindi", level: "Fluent", progress: 98 },
  { language: "English", level: "Intermediate", progress: 72 },
  { language: "Marathi", level: "Beginner", progress: 46 },
];

export default function PortfolioUpgrade() {
  return (
    <>
      <ProjectExperience />
      <JourneyExperience />
      <CertificationsSection />
      <LanguagesSection />
    </>
  );
}

function CertificationsSection(){return <section id="certifications" className="cr-chapter"><p className="cr-kicker">CONTINUOUS LEARNING</p><h2>Credentials<span>.</span></h2><div className="cr-record-grid">{certificationData.map(c=><article key={c.title}><p className="cr-kicker">{c.year}</p><h3>{c.title}</h3><p>{c.issuer}</p></article>)}</div></section>}
function LanguagesSection(){return <section id="languages" className="cr-chapter"><p className="cr-kicker">COMMUNICATION</p><h2>Languages<span>.</span></h2><div className="cr-record-grid">{languagesData.map(l=><article key={l.language}><h3>{l.language}</h3><p>{l.level}</p></article>)}</div></section>}