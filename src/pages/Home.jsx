import { useEffect, useState } from "react";
import Contact from "../components/Contact";
import AboutExperience from "../crimson/AboutExperience";
import PortfolioUpgrade from "../components/PortfolioUpgrade";
import Skills from "../components/Skills";
import WhyHire from "../components/WhyHire";

const navLinks = [
  { href: "#digital-identity", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#languages", label: "Languages" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("#digital-identity");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let frameId = null;

    const clearArrivalState = (target) => {
      target.classList.remove("section-arrive-active");
      // Reflow so the same animation can replay on repeated navigation.
      // eslint-disable-next-line no-unused-expressions
      target.offsetHeight;
      target.classList.add("section-arrive-active");
      window.setTimeout(() => target.classList.remove("section-arrive-active"), 900);
    };

    const onDocumentClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      const header = document.querySelector("header");
      const headerOffset = header ? header.getBoundingClientRect().height + 14 : 0;
      const startY = window.scrollY;
      const targetY = Math.max(target.getBoundingClientRect().top + window.scrollY - headerOffset, 0);
      const distance = targetY - startY;

      if (Math.abs(distance) < 6) {
        clearArrivalState(target);
        history.replaceState(null, "", hash);
        return;
      }

      const duration = Math.min(1200, Math.max(650, Math.abs(distance) * 0.7));
      const startTime = performance.now();
      document.body.classList.add("section-scroll-active");

      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);
        window.scrollTo({ top: startY + distance * eased, behavior: "auto" });

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
          return;
        }

        document.body.classList.remove("section-scroll-active");
        clearArrivalState(target);
        history.replaceState(null, "", hash);
      };

      frameId = requestAnimationFrame(tick);
    };

    document.addEventListener("click", onDocumentClick);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      document.body.classList.remove("section-scroll-active");
      document.removeEventListener("click", onDocumentClick);
    };
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href).filter((href) => href.startsWith("#"));
    const sections = sectionIds
      .map((hash) => document.querySelector(hash))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        root: null,
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.5, 0.7],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-900/40 bg-slate-950/90 backdrop-blur-3xl shadow-[0_20px_70px_-50px_rgba(0,0,0,0.9)] transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 sm:px-10">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#digital-identity"
              className="group relative inline-flex items-center gap-3 rounded-full border border-cyan-500/20 bg-[#071427]/80 px-3 py-2 text-white shadow-lg shadow-cyan-500/10 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 animate-fade-in-up"
              style={{ animationDelay: "0.12s" }}
            >
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-cyan-400 to-violet-400 text-xs font-black tracking-tight text-slate-950 shadow-[0_0_22px_rgba(56,189,248,0.4)]">
                {"</>"}
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)] animate-pulse" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-[0.08em]">Kishan Chauhan</span>
                <span className="text-[0.62rem] uppercase tracking-[0.22em] text-slate-400 group-hover:text-sky-200 transition-colors duration-300">
                  Full Stack Developer
                </span>
              </span>
            </a>
          </div>
          <nav className="hidden flex-nowrap items-center justify-end gap-2 whitespace-nowrap text-[0.65rem] uppercase tracking-[0.14em] text-slate-400 md:flex">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-3d-btn group relative animate-fade-in-up ${
                  activeSection === link.href ? "is-active text-white" : "hover:text-white"
                }`}
                style={{ animationDelay: `${0.15 + index * 0.03}s` }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
        <AboutExperience />
        <Skills />
        <PortfolioUpgrade />
        <WhyHire />
        <Contact />
      </main>

      <footer className="border-t border-white/10 bg-slate-950/70 py-6 animate-fade-in-up" style={{ animationDelay: '0.24s' }}>
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-slate-500 sm:px-10">
          Built with React, Tailwind CSS, Framer Motion, and React Three Fiber. © 2026 Kishan Chauhan.
        </div>
      </footer>
    </>
  );
}
