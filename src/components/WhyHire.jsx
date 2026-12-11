const aboutMePoints = [
  {
    title: "Business-Minded Builder",
    description: "I focus on practical products that solve real workflow and compliance problems, not just demo ideas.",
  },
  {
    title: "Clean Communication",
    description: "I turn complex technical requirements into clear, usable interfaces for both teams and end users.",
  },
];

const professionalPillars = [
  {
    title: "Full-Stack Delivery",
    description: "React frontend + Node.js backend with scalable API design and maintainable architecture.",
  },
  {
    title: "Product Quality",
    description: "Performance-focused UI, strong structure, and polished interactions for production-grade apps.",
  },
  {
    title: "Execution Speed",
    description: "Fast implementation cycles with attention to reliability, readability, and long-term maintainability.",
  },
];

export default function WhyHire(){return <section id="professional-profile" className="cr-chapter"><p className="cr-kicker">PROFESSIONAL PROFILE</p><h2>How I work<span>.</span></h2><div className="cr-record-grid">{[...aboutMePoints,...professionalPillars].map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>}