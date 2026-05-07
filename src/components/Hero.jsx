import { motion } from "framer-motion";
import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { gsap } from "gsap";

const Particles = lazy(() => import("react-tsparticles"));
const ThreeScene = lazy(() => import("./ThreeScene"));

const typingStrings = ["Business Web Platforms", "Smart Compliance Solutions", "Product-Ready Interfaces"];

const typingConfig = {
  typeSpeed: 60,
  backSpeed: 40,
};

const TypingText = ({ strings, typeSpeed = 60, backSpeed = 40 }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentString = strings[currentStringIndex];
    let timeout;

    if (isTyping) {
      if (displayText.length < currentString.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentString.slice(0, displayText.length + 1));
        }, typeSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 1800);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentString.slice(0, displayText.length - 1));
        }, backSpeed);
      } else {
        timeout = setTimeout(() => {
          setCurrentStringIndex((prev) => (prev + 1) % strings.length);
          setIsTyping(true);
        }, 150);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentStringIndex, strings, typeSpeed, backSpeed]);

  return (
    <span className="inline-flex items-center gap-2 text-white/90">
      <span>{displayText}</span>
      <span className="animate-pulse text-cyan-300">|</span>
    </span>
  );
};

const stats = [
  { value: "Full Stack", label: "Development Focus", icon: "⚙" },
  { value: "Real-World", label: "Business Solutions", icon: "🧾" },
  { value: "Production", label: "Quality Delivery", icon: "🚀" },
];

const techSymbols = ["React", "Node", "API", "DB", "JS", "TS"];

const particleOptions = {
  fpsLimit: 60,
  particles: {
    number: { value: 32, density: { enable: true, area: 1100 } },
    color: { value: ["#22d3ee", "#818cf8", "#a855f7"] },
    shape: { type: "circle" },
    opacity: { value: 0.24, random: { enable: true, minimumValue: 0.12 } },
    size: { value: { min: 1, max: 3 } },
    links: { enable: false },
    move: { enable: true, speed: 0.5, direction: "none", outModes: { default: "out" } },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "bubble" },
      onClick: { enable: false },
      resize: true,
    },
    modes: {
      bubble: { distance: 140, duration: 0.6, size: 4, opacity: 0.9 },
    },
  },
  detectRetina: true,
};

export default function Hero() {
  const heroRef = useRef(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTimeline
        .from(".hero-badge", { y: 24, opacity: 0, duration: 0.55 })
        .from(
          ".hero-title-line",
          { y: 46, opacity: 0, stagger: 0.12, duration: 0.55 },
          "-=0.35"
        )
        .from(
          ".hero-copy",
          { y: 28, opacity: 0, duration: 0.5 },
          "-=0.3"
        )
        .from(
          ".hero-ctas",
          { y: 24, opacity: 0, duration: 0.45 },
          "-=0.35"
        )
        .from(
          ".hero-stat",
          { y: 20, opacity: 0, stagger: 0.1, duration: 0.45 },
          "-=0.35"
        )
        .from(
          ".profile-card",
          { scale: 0.95, opacity: 0, y: 22, duration: 0.55 },
          "-=0.45"
        );

      gsap.to(".hero-grid-pattern", {
        backgroundPosition: "20px 20px, -20px -20px",
        duration: 18,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".profile-ring", {
        rotate: 360,
        duration: 20,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".profile-symbol", {
        y: -8,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.16,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleProfileMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  const handleProfileLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-spotlight relative min-h-screen overflow-hidden px-6 py-10 sm:px-10 lg:px-16"
    >
      <Suspense fallback={<div className="absolute inset-0 -z-10 opacity-0" />}>
        <Particles options={particleOptions} className="absolute inset-0 -z-10 opacity-80" />
      </Suspense>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_16%)] pointer-events-none" />
      <div className="absolute inset-0 hero-grid-pattern pointer-events-none" />
      <div className="absolute inset-x-0 top-24 h-96 bg-[radial-gradient(circle,_rgba(168,85,247,0.12),transparent_25%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 xl:grid-cols-[1.05fr_0.95fr] items-center">
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "power3.out" }}
            className="relative z-10"
          >
            <span className="hero-badge inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-200 shadow-lg shadow-cyan-500/20 backdrop-blur-sm">
              Professional Portfolio
            </span>

            <div className="mt-8 overflow-hidden">
              <h1 className="max-w-3xl text-shadow">
                <span className="hero-title-line block text-5xl font-black leading-tight md:text-6xl lg:text-7xl text-white">
                  Full Stack Developer
                </span>
                <span className="hero-title-line mt-4 block text-5xl font-black leading-tight md:text-6xl lg:text-7xl gradient-text animate-shine text-glow">
                  building <TypingText strings={typingStrings} typeSpeed={typingConfig.typeSpeed} backSpeed={typingConfig.backSpeed} />
                </span>
                <span className="hero-title-line mt-5 block max-w-xl text-2xl font-semibold leading-relaxed text-slate-300 md:text-3xl">
                  for startups, SMEs, and modern product teams.
                </span>
              </h1>
            </div>

            <p className="hero-copy mt-8 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              I design and deliver clean, scalable applications with a business-first mindset, including compliance-focused systems for real operational impact.
            </p>

            <div className="hero-ctas mt-10 flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="glow-button relative inline-flex items-center justify-center rounded-full border border-cyan-400/20 bg-[#071426]/80 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.03]"
              >
                Explore Projects
              </motion.a>
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="glow-button relative inline-flex items-center justify-center rounded-full border border-violet-400/30 bg-[#071a31]/80 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-[1.03]"
              >
                Download CV
              </motion.a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="hero-stat group rounded-3xl border border-cyan-500/15 bg-[#071a2f]/75 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                      {item.value}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950/60 text-sky-200 shadow-[0_0_22px_rgba(56,189,248,0.14)]">
                      {item.icon}
                    </span>
                  </div>
                  <p className="mt-4 text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "power3.out" }}
            className="relative z-10"
          >
            <motion.div
              className="profile-card relative overflow-hidden rounded-[44px] border border-cyan-500/15 bg-[#071426]/90 p-6 shadow-2xl shadow-cyan-500/20 backdrop-blur-3xl"
              style={{ transformStyle: "preserve-3d" }}
              whileHover={{ y: -8 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_22%)] pointer-events-none rounded-[40px]" />
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400/60 via-violet-400/70 to-sky-300/60 opacity-90" />
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-slate-800/0 via-cyan-400/20 to-slate-800/0 opacity-70" />
              <div className="absolute -left-16 top-10 h-36 w-36 rounded-full border border-cyan-400/15 blur-3xl opacity-35 animate-blob" />
              <div className="absolute right-8 bottom-16 h-24 w-24 rounded-full border border-violet-400/15 blur-3xl opacity-40 animate-pulse" />

              <div
                className="relative mx-auto flex h-[360px] w-[360px] items-center justify-center"
                onMouseMove={handleProfileMove}
                onMouseLeave={handleProfileLeave}
                style={{
                  transform: `perspective(1200px) rotateX(${mouseOffset.y * 8}deg) rotateY(${mouseOffset.x * 10}deg)`,
                }}
              >
                <div className="absolute inset-0 rounded-full border border-cyan-500/15" />
                <div className="profile-ring profile-ring-outer absolute inset-0 rounded-full border border-cyan-400/20" />
                <div className="profile-ring profile-ring-inner absolute inset-8 rounded-full border border-violet-400/20" />

                <div className="profile-card-circle relative z-10 flex h-48 w-48 items-center justify-center rounded-full border border-cyan-500/20 bg-gradient-to-br from-slate-950/95 to-slate-900/75 shadow-[0_20px_120px_rgba(56,189,248,0.18)]">
                  <img
                    src="/profile.png"
                    alt="Kishan Chauhan"
                    className="h-40 w-40 rounded-full border border-white/10 object-cover shadow-2xl shadow-cyan-500/25"
                  />

                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/15 bg-slate-950/85 px-3 py-2 text-[0.65rem] uppercase tracking-[0.32em] text-slate-200">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </div>
                </div>

                {techSymbols.map((symbol, index) => (
                  <span key={symbol} className={`profile-symbol symbol-${index}`}>
                    {symbol}
                  </span>
                ))}
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Professional Identity</p>
                <h3 className="mt-4 text-3xl font-bold text-white">Kishan Chauhan</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
                  Full Stack Developer focused on performance-driven web systems and business-ready digital products.
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-cyan-500/15 bg-[#071530]/80 p-5 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Status</p>
                  <p className="mt-3 text-base font-semibold text-white">Available for full stack opportunities</p>
                </div>
                <div className="rounded-3xl border border-violet-500/15 bg-[#071530]/80 p-5 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus</p>
                  <p className="mt-3 text-base font-semibold text-white">Web apps, automation systems, and product engineering</p>
                </div>
              </div>
            </motion.div>

            <div className="mt-8 relative h-[320px] overflow-hidden rounded-[44px] border border-cyan-500/15 bg-[#06111f]/80 shadow-2xl shadow-slate-950/40">
              <Suspense fallback={<div className="absolute inset-0 bg-[#071426]/90" />}> 
                <ThreeScene />
              </Suspense>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05),transparent_30%)] pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
