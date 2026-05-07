import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

export default function Projects() {
  return (
    <section id="projects" className="section-spotlight relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      {/* Section background accent */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-36 left-1/4 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-28 right-6 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute inset-x-0 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-sky-500/20 to-transparent opacity-40" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-slate-950/70 px-4 py-2 text-sm uppercase tracking-[0.28em] text-sky-200 backdrop-blur-sm shadow-lg shadow-sky-500/10">
            🚀 Featured Project
          </span>
          <h2 className="mt-6 text-4xl font-bold md:text-5xl lg:text-6xl">
            <span className="text-white">Smart </span>
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              GST Compliance System
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300 leading-relaxed">
            A polished platform created for small businesses to manage GST filings, stay compliant, and reduce manual accounting risk.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -8 }}
          className="group card-tilt relative overflow-hidden rounded-[44px] border border-cyan-500/15 bg-[#040b1a]/92 p-8 sm:p-10 shadow-2xl hover:shadow-cyan-500/28 backdrop-blur-2xl transition-all duration-300"
        >
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-sky-500/10 blur-3xl opacity-60" />
          <div className="absolute left-0 bottom-10 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl opacity-60" />
          {/* Gradient border effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-violet-600/20 via-transparent to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-300/10 to-slate-900/0 rounded-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-10">
            <div className="flex-1">
              <motion.span 
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 border border-violet-400/40 px-4 py-2 text-xs uppercase tracking-[0.28em] text-violet-200 backdrop-blur-sm"
              >
                Business Automation
              </motion.span>
              <h3 className="mt-6 text-3xl sm:text-4xl font-bold text-white">GST Compliance, Reporting & Audit Flow</h3>
              <p className="mt-4 max-w-xl text-slate-300 leading-relaxed">
                A modern system designed for accuracy, audit readiness, and simplified business compliance.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300 bg-[#0d233f]/70 rounded-full px-4 py-2 w-fit">
              <FiGithub className="text-sky-300 text-lg" />
              <span>Code-first architecture</span>
            </div>
          </div>

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] mb-10">
            {/* Left Column */}
            <div className="space-y-8">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-cyan-500/15 bg-[#071730]/75 p-6 backdrop-blur-sm hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all duration-300"
              >
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="text-2xl">⚠️</span> Problem
                </h4>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Small businesses struggle with manual GST tracking, missing deadlines, and inaccurate compliance calculations.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-cyan-500/15 bg-[#071730]/75 p-6 backdrop-blur-sm hover:bg-violet-500/10 hover:border-violet-400/50 transition-all duration-300"
              >
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="text-2xl">💡</span> Solution
                </h4>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  A modern dashboard that automates GST computations, generates audit-ready reports, and gives business owners confidence.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-cyan-500/15 bg-[#071730]/75 p-6 backdrop-blur-sm hover:bg-cyan-500/10 hover:border-cyan-400/50 transition-all duration-300"
              >
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="text-2xl">✨</span> Features
                </h4>
                <ul className="mt-4 space-y-3 text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full" />
                    Automated GST invoice reconciliation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full" />
                    Real-time compliance alerts and filings
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full" />
                    Role-based access and secure reporting
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-cyan-500/15 bg-gradient-to-br from-slate-900/15 to-slate-800/40 p-6 backdrop-blur-sm hover:border-sky-400/50 transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-white">Value Delivered</h4>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Helps small businesses reduce manual tax errors, save time on filings, and maintain GST compliance with confidence.
                </p>
              </motion.div>

              <motion.a
                href="https://github.com/kisnn22/gst-compliance-system"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="group block rounded-3xl border border-cyan-500/15 bg-[#071730]/90 p-6 backdrop-blur-2xl shadow-xl shadow-cyan-500/15 transition-all duration-300 cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-3xl border border-cyan-500/10 bg-[#061127]/95 shadow-xl shadow-cyan-500/10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),transparent_18%)] opacity-40" />
                  <div className="absolute right-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs uppercase tracking-[0.28em] text-sky-200 shadow-lg shadow-sky-500/20 backdrop-blur-sm">
                    View Project
                  </div>
                  <div className="relative z-10 p-5">
                    <p className="text-xs uppercase tracking-[0.32em] text-sky-300">Project Preview</p>
                    <p className="mt-1 text-sm text-slate-400">Live dashboard concept with polished UI details.</p>
                    <div className="mt-5 h-48 rounded-3xl border border-cyan-500/10 bg-[#041023]/90 shadow-inner shadow-cyan-500/10 overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),transparent_18%)] opacity-35" />
                      <div className="relative h-full w-full p-4">
                        <div className="h-3 w-24 rounded-full bg-slate-800/80" />
                        <div className="mt-4 space-y-3">
                          <div className="h-3 rounded-full bg-slate-800/80 w-3/4" />
                          <div className="h-3 rounded-full bg-slate-800/80 w-1/2" />
                          <div className="h-3 rounded-full bg-slate-800/80 w-2/3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-cyan-500/15 bg-[#071730]/75 p-6 backdrop-blur-sm hover:bg-violet-500/10 hover:border-violet-400/50 transition-all duration-300"
              >
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-slate-400">Tech Stack</p>
                <p className="mt-4 text-slate-300 text-sm">React, Node.js, Express, MongoDB, Tailwind CSS, Framer Motion.</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-cyan-500/15 bg-[#071730]/75 p-6 backdrop-blur-sm hover:bg-violet-500/10 hover:border-violet-400/50 transition-all duration-300"
              >
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-slate-400">Impact</p>
                <p className="mt-4 text-slate-300 text-sm">Designed for practical business operations and fast adoption by non-technical users.</p>
              </motion.div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="relative z-10 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/kisnn22/gst-compliance-system"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-sky-400/50 bg-sky-500/10 px-6 py-3 text-sm font-semibold text-sky-200 hover:bg-sky-500/20 hover:border-sky-300 transition-all duration-300 backdrop-blur-sm"
            >
              <FiGithub className="transition-transform group-hover:scale-110" /> View GitHub
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 hover:shadow-sky-500/70 transition-all duration-300"
            >
              <FiExternalLink className="transition-transform group-hover:scale-110" /> Request Demo
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
