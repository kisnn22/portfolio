import { motion } from "framer-motion";
import InteractiveTilt from "./InteractiveTilt";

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

export default function WhyHire() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute top-20 right-10 h-44 w-44 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <InteractiveTilt
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -10 }}
          className="glass-elevated relative overflow-hidden rounded-[32px] border border-white/10 p-10 shadow-2xl shadow-sky-500/10"
          maxTilt={8}
        >
          <div className="absolute -top-6 right-6 h-28 w-28 rounded-full bg-cyan-500/8 blur-3xl" />
          <div className="absolute left-4 bottom-10 h-20 w-20 rounded-full bg-violet-500/8 blur-3xl" />
          <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">About Me</h2>
          <p className="mt-6 text-slate-300 leading-relaxed">
            I am a Full Stack Developer focused on building reliable, business-ready applications with clean user experience and strong technical foundations.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-cyan-500/20 bg-[#071a31]/75 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Role</p>
              <p className="mt-2 text-base font-semibold text-white">Full Stack Developer</p>
            </div>
            <div className="rounded-2xl border border-cyan-500/20 bg-[#071a31]/75 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Focus</p>
              <p className="mt-2 text-base font-semibold text-white">Business Web Systems</p>
            </div>
            <div className="rounded-2xl border border-cyan-500/20 bg-[#071a31]/75 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Approach</p>
              <p className="mt-2 text-base font-semibold text-white">Practical + Product-First</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {aboutMePoints.map((item) => (
              <InteractiveTilt
                key={item.title}
                whileHover={{ y: -7 }}
                className="rounded-3xl border border-cyan-500/15 bg-[#071730]/75 p-6 backdrop-blur-sm transition-all duration-300 hover:border-sky-400/40 hover:bg-sky-500/10"
                maxTilt={7}
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-300 leading-relaxed">{item.description}</p>
              </InteractiveTilt>
            ))}
          </div>
        </InteractiveTilt>

        <InteractiveTilt
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          whileHover={{ y: -8 }}
          className="relative"
          maxTilt={7}
        >
          <div className="glass-elevated rounded-[32px] border border-white/10 p-10 shadow-2xl shadow-violet-500/10">
            <div className="inline-flex rounded-full bg-sky-500/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-sky-300 shadow-md shadow-sky-500/10">
              Professional Profile
            </div>
            <h3 className="mt-6 text-2xl font-bold text-white">What I deliver professionally</h3>
            <p className="mt-5 text-slate-300 leading-relaxed">
              I design and develop full-stack solutions that improve operations, reduce manual effort, and create measurable business value.
            </p>

            <div className="mt-8 grid gap-4">
              {professionalPillars.map((item) => (
                <InteractiveTilt
                  key={item.title}
                  whileHover={{ y: -5 }}
                  className="rounded-3xl border border-violet-500/15 bg-[#08172f]/75 p-5 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/10"
                  maxTilt={6}
                >
                  <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-slate-300">{item.description}</p>
                </InteractiveTilt>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-cyan-500/15 bg-[#06152a]/80 p-5">
              <p className="text-sm text-slate-300 leading-relaxed">
                Recent highlight: Smart GST Compliance System with automated tax workflows, filing readiness support, and user-friendly dashboards.
              </p>
            </div>
          </div>
        </InteractiveTilt>
      </div>
    </section>
  );
}
