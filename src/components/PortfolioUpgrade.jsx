import JourneyExperience from "../crimson/JourneyExperience";
import ProjectExperience from "../crimson/ProjectExperience";
import { motion } from "framer-motion";
import InteractiveTilt from "./InteractiveTilt";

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
