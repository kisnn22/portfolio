import { motion } from "framer-motion";
import InteractiveTilt from "./InteractiveTilt";

const educationData = [
  {
    title: "Bachelor of Science in Information Technology (B.Sc. IT)",
    institution: "St. John College of Humanities and Sciences",
    duration: "2023 – 2026",
    cgpi: "9.0",
    logo: "https://www.google.com/s2/favicons?domain=mu.ac.in&sz=128",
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
    logo: "https://www.google.com/s2/favicons?domain=mahahsscboard.in&sz=128",
    badge: "Completed",
  },
  {
    title: "Secondary School Certificate (SSC)",
    institution: "Maharashtra State Board",
    duration: "2020 – 2021",
    note: "Score: 64%",
    logo: "https://www.google.com/s2/favicons?domain=mahahsscboard.in&sz=128",
    badge: "Completed",
  },
];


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
      <EducationSection />
      <ProjectShowcaseSection />
      <ExperienceSection />
      <CertificationsSection />
      <LanguagesSection />
    </>
  );
}

function EducationSection() {
  return (
    <section id="education" className="section-spotlight relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 right-12 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Education</h2>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
          <InteractiveTilt
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="relative"
            maxTilt={8}
          >
            <div className="relative overflow-hidden rounded-[44px] border border-cyan-500/15 bg-[#07141f]/90 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.17),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)] pointer-events-none" />
              <div className="absolute -left-10 top-10 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl opacity-60" />
              <div className="absolute right-10 bottom-12 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl opacity-60" />
              <div className="relative z-10 flex flex-col gap-6">
                <div className="relative overflow-hidden rounded-[32px] border border-cyan-500/20 bg-[#061328]/90 p-6 shadow-inner shadow-cyan-500/10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),transparent_20%)] opacity-60" />
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Education Journey</p>
                      <h3 className="mt-2 text-2xl font-bold text-white">2020 - 2026</h3>
                      <p className="mt-2 text-sm text-slate-300">SSC to B.Sc. IT with consistent academic progression.</p>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#071a30]/90 text-3xl shadow-[0_0_24px_rgba(56,189,248,0.15)]">
                      🎓
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[28px] border border-cyan-500/15 bg-[#061122]/85 p-5 backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Current CGPI</p>
                    <p className="mt-2 text-3xl font-bold text-white">9.0</p>
                    <p className="mt-2 text-sm text-slate-300">B.Sc. IT program performance.</p>
                  </div>
                  <div className="rounded-[28px] border border-violet-500/15 bg-[#061122]/85 p-5 backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Boards Completed</p>
                    <p className="mt-2 text-3xl font-bold text-white">SSC + HSC</p>
                    <p className="mt-2 text-sm text-slate-300">Maharashtra State Board.</p>
                  </div>
                </div>

                <div className="rounded-[32px] border border-cyan-500/15 bg-[#061025]/90 p-5 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Academic Records Snapshot</p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#07152a]/80 px-4 py-3 text-sm text-slate-200">
                      <span>B.Sc. IT</span>
                      <span className="font-semibold text-cyan-300">CGPI 9.0</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#07152a]/80 px-4 py-3 text-sm text-slate-200">
                      <span>HSC (Science)</span>
                      <span className="font-semibold text-cyan-300">60%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#07152a]/80 px-4 py-3 text-sm text-slate-200">
                      <span>SSC</span>
                      <span className="font-semibold text-cyan-300">64%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </InteractiveTilt>

          <InteractiveTilt
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative"
            maxTilt={7}
          >
            <div className="absolute left-8 top-8 h-4 w-4 rounded-full bg-cyan-300/70 shadow-[0_0_20px_rgba(56,189,248,0.45)]" />
            <div className="relative rounded-[44px] border border-cyan-500/15 bg-[#07122b]/95 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),transparent_20%)] pointer-events-none" />
              <div className="absolute right-8 top-8 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl opacity-50" />
              <div className="relative z-10 grid gap-6">
                {educationData.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-[32px] border border-slate-700/70 bg-[#06112a]/90 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl"
                  >
                    <div className="absolute -left-2 top-0 h-full w-1 rounded-full bg-gradient-to-b from-cyan-400 to-violet-400 opacity-40" />
                    <div className="relative z-10 grid gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-3 rounded-2xl border border-cyan-500/20 bg-[#071a35]/70 px-3 py-2">
                          <img
                            src={item.logo}
                            alt={`${item.institution} logo`}
                            className="h-7 w-7 rounded-md border border-cyan-500/30 bg-[#0a1f3b] p-1 object-contain"
                            loading="lazy"
                          />
                          <span className="text-xs uppercase tracking-[0.2em] text-sky-200">Academic Record</span>
                        </div>
                        <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-violet-200">
                          {item.badge}
                        </span>
                      </div>
                      <span className="text-xs uppercase tracking-[0.3em] text-cyan-300">{item.duration}</span>
                      <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-slate-300">{item.institution}</p>
                      {item.cgpi && <p className="text-sm text-slate-300">CGPI: {item.cgpi}</p>}
                      {item.note && <p className="text-sm text-slate-300">{item.note}</p>}
                      {item.performance && (
                        <div className="mt-3 rounded-3xl border border-cyan-500/10 bg-[#08122d]/80 p-4 text-sm text-slate-300">
                          <div className="mb-3 font-semibold text-white">Semester Performance</div>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {item.performance.map((semester) => (
                              <div key={semester} className="rounded-2xl bg-[#061226]/80 p-2">
                                <span className="text-slate-300">{semester}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <p className="text-slate-300 leading-relaxed">{item.description}</p>
                    </div>
                    <div className="absolute right-6 top-6 h-4 w-4 rounded-full bg-gradient-to-r from-cyan-300 to-violet-300 shadow-[0_0_16px_rgba(56,189,248,0.5)]" />
                  </motion.div>
                ))}
              </div>
            </div>
          </InteractiveTilt>
        </div>
      </div>
    </section>
  );
}

function ProjectShowcaseSection() {
  return (
    <section id="projects" className="section-spotlight relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-4 left-1/3 h-44 w-44 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Projects</h2>
            </div>
          </div>
        </motion.div>

        <InteractiveTilt
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -10 }}
          className="group relative overflow-hidden rounded-[44px] border border-cyan-500/15 bg-[#041127]/95 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl"
          maxTilt={8}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_18%)] opacity-40 pointer-events-none" />
          <div className="absolute -left-16 top-12 h-36 w-36 rounded-full bg-cyan-500/10 blur-3xl opacity-70" />
          <div className="absolute right-10 bottom-20 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl opacity-75" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.28em] text-sky-200">
                Academic Major Project
              </span>
              <h3 className="text-3xl font-bold text-white">IoT-enabled GST compliance for small businesses</h3>
              <p className="max-w-xl text-slate-300 leading-relaxed">
                Developed an IoT-based GST compliance system with OCR invoice extraction, Firebase sync, ESP32-CAM scanning and Android integration for faster business audit readiness.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-cyan-500/10 bg-[#06112e]/80 p-5 text-slate-300">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Timeline</p>
                  <p className="mt-2 text-xl font-semibold text-white">2025 – 2026</p>
                </div>
                <div className="rounded-3xl border border-violet-500/10 bg-[#06112e]/80 p-5 text-slate-300">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Type</p>
                  <p className="mt-2 text-xl font-semibold text-white">Academic Major Project</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-[32px] border border-cyan-500/15 bg-[#06122d]/90 p-6 backdrop-blur-xl shadow-inner shadow-slate-950/20">
                <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Tech Stack</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {["HTML", "CSS", "JavaScript", "Firebase", "ESP32-CAM", "OCR"].map((tech) => (
                    <span key={tech} className="skill-pill">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-[32px] border border-cyan-500/15 bg-[#06122d]/90 p-6 backdrop-blur-xl shadow-inner shadow-slate-950/20">
                <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Project Stats</p>
                <div className="mt-5 grid gap-3">
                  <StatBadge label="OCR Accuracy" value="93%" />
                  <StatBadge label="Realtime Alerts" value="24/7" />
                  <StatBadge label="Device Sync" value="ESP32-CAM" />
                </div>
              </div>
              <motion.a
                href="https://github.com/kisnn22/gst-compliance-system"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition-all duration-300"
              >
                View Project
              </motion.a>
            </div>
          </div>
        </InteractiveTilt>
      </div>
    </section>
  );
}

function StatBadge({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-cyan-500/10 bg-[#06122d]/90 px-4 py-4 text-slate-300">
      <span>{label}</span>
      <span className="text-lg font-semibold text-white">{value}</span>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section-spotlight relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 left-8 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-20 right-8 h-44 w-44 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Experience</h2>
            </div>
          </div>
        </motion.div>

        <InteractiveTilt
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -10 }}
          className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr]"
          maxTilt={7}
        >
          <div className="relative hidden lg:block">
            <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="relative h-full rounded-[44px] border border-cyan-500/15 bg-[#061024]/90 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_18%)] pointer-events-none" />
              <div className="relative z-10 flex h-full flex-col gap-6">
                <div className="rounded-[28px] border border-cyan-500/20 bg-[#071a30]/80 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-sky-300">Experience Snapshot</p>
                  <h3 className="mt-2 text-2xl font-bold text-white">Virtual SDE Internship</h3>
                  <p className="mt-2 text-sm text-slate-300">Forage | Apr 2026</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-cyan-500/15 bg-[#07152a]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Tasks</p>
                    <p className="mt-2 text-2xl font-bold text-white">4+</p>
                  </div>
                  <div className="rounded-2xl border border-violet-500/15 bg-[#07152a]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Role</p>
                    <p className="mt-2 text-2xl font-bold text-white">Intern</p>
                  </div>
                </div>

                <div className="rounded-[28px] border border-cyan-500/15 bg-[#061327]/85 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-sky-300">Core Skills Applied</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["HTML", "CSS", "Frontend Workflow", "Hosting Basics", "Cybersecurity"].map((skill) => (
                      <span key={skill} className="rounded-full border border-cyan-500/20 bg-[#071a35]/80 px-3 py-1 text-xs uppercase tracking-[0.14em] text-cyan-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-[#061226]/80 p-5">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Focused on practical web delivery, interface implementation, and understanding real-world engineering processes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[44px] border border-cyan-500/15 bg-[#071426]/95 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),transparent_18%)] opacity-50 pointer-events-none" />
            <div className="relative z-10 grid gap-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.28em] text-sky-200">
                Virtual Software Engineering Intern – Forage
              </span>
              <div className="grid gap-4 rounded-[32px] border border-white/10 bg-[#061127]/80 p-6 shadow-inner shadow-slate-950/20">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Duration</p>
                    <p className="mt-2 text-2xl font-semibold text-white">Apr 2026</p>
                  </div>
                  <div className="rounded-full border border-cyan-500/20 bg-[#07172e]/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-300">
                    Intern Role
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    "Completed frontend web development simulation tasks",
                    "Built and styled webpages using HTML and CSS",
                    "Learned software development workflow and hosting concepts",
                    "Gained exposure to cybersecurity fundamentals and industry practices",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 text-slate-300">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-sky-400 to-violet-400" />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[32px] border border-cyan-500/15 bg-[#061127]/80 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Experience Focus</p>
                <p className="mt-3 text-slate-300 leading-relaxed">
                  Rapid learning in web development, UI implementation, and real-world engineering workflows with a futuristic polish.
                </p>
              </div>
            </div>
          </div>
        </InteractiveTilt>
      </div>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section id="certifications" className="section-spotlight relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 left-10 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Certifications</h2>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-center">
          <InteractiveTilt
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative"
            maxTilt={7}
          >
            <div className="relative mx-auto flex h-full max-w-md flex-col rounded-[44px] border border-cyan-500/15 bg-[#07142b]/90 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),transparent_20%)] opacity-50 pointer-events-none" />
              <div className="relative z-10 flex h-full flex-col gap-5">
                <div className="rounded-[28px] border border-cyan-500/20 bg-[#07182f]/85 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-sky-300">Certification Profile</p>
                  <h3 className="mt-2 text-2xl font-bold text-white">Certified & Verified</h3>
                  <p className="mt-2 text-sm text-slate-300">Industry-focused learning in web development, AI, and cybersecurity.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-cyan-500/15 bg-[#07152a]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Total</p>
                    <p className="mt-2 text-3xl font-bold text-white">4</p>
                  </div>
                  <div className="rounded-2xl border border-violet-500/15 bg-[#07152a]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Latest</p>
                    <p className="mt-2 text-3xl font-bold text-white">2026</p>
                  </div>
                </div>

                <div className="rounded-[28px] border border-cyan-500/15 bg-[#061327]/85 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-sky-300">Issuers</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Adobe Learning Manager", "HP LIFE", "Office Automation"].map((issuer) => (
                      <span key={issuer} className="rounded-full border border-cyan-500/20 bg-[#071a35]/80 px-3 py-1 text-xs uppercase tracking-[0.14em] text-cyan-200">
                        {issuer}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-[#061226]/80 p-5">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    These certifications validate continuous upskilling in modern technologies and practical implementation workflows.
                  </p>
                </div>
              </div>
            </div>
          </InteractiveTilt>

          <InteractiveTilt
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="grid gap-6 sm:grid-cols-2"
            maxTilt={7}
          >
            {certificationData.map((cert) => (
              <motion.div
                key={cert.title}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[32px] border border-cyan-500/15 bg-[#071128]/95 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),transparent_20%)] opacity-30 pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{cert.year}</p>
                      <h4 className="mt-3 text-xl font-semibold text-white">{cert.title}</h4>
                    </div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 shadow-[0_0_24px_rgba(56,189,248,0.16)]">
                      ✓
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{cert.issuer}</p>
                  <button className="mt-4 inline-flex items-center justify-center rounded-full border border-sky-400/20 bg-slate-950/60 px-4 py-2 text-xs uppercase tracking-[0.3em] text-sky-200 transition-all duration-300 group-hover:bg-sky-500/15">
                    Verify
                  </button>
                </div>
              </motion.div>
            ))}
          </InteractiveTilt>
        </div>
      </div>
    </section>
  );
}

function LanguagesSection() {
  return (
    <section id="languages" className="section-spotlight relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 left-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-16 right-10 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Languages</h2>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-3">
          {languagesData.map((language, index) => (
            <InteractiveTilt
              key={language.language}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[32px] border border-cyan-500/15 bg-[#07112a]/95 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-3xl"
              maxTilt={8}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),transparent_20%)] opacity-40 pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center justify-center gap-6">
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[#071929]/90 shadow-[0_0_40px_rgba(56,189,248,0.14)]">
                  <div className="absolute inset-0 rounded-full border border-cyan-500/20" />
                  <div className="absolute inset-6 rounded-full border border-violet-500/15" />
                  <div className="absolute inset-12 rounded-full border border-cyan-300/30" />
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#06101f] text-white text-3xl">
                    {language.language.charAt(0)}
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-white">{language.language}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.28em] text-slate-400">{language.level}</p>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900/80">
                  <div className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-cyan-400" style={{ width: `${language.progress}%` }} />
                </div>
                <p className="text-sm text-slate-300">{language.progress}% proficiency</p>
              </div>
            </InteractiveTilt>
          ))}
        </div>
      </div>
    </section>
  );
}
