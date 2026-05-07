import { motion } from "framer-motion";
import InteractiveTilt from "./InteractiveTilt";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Tailwind CSS", "Framer Motion", "Responsive Design", "Three.js"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST & GraphQL APIs", "Authentication (JWT/OAuth)", "WebSockets"],
  },
  {
    title: "Data & DevOps",
    skills: ["MongoDB", "PostgreSQL", "Cloud Deployments (Vercel/Netlify)", "Docker", "CI/CD Basics"],
  },
  {
    title: "Tooling",
    skills: ["Git", "Vite", "ESLint/Prettier", "Postman", "VS Code"],
  },
];

const skillIconDomains = {
  React: "react.dev",
  "Tailwind CSS": "tailwindcss.com",
  "Framer Motion": "motion.dev",
  "Responsive Design": "developer.mozilla.org",
  "Three.js": "threejs.org",
  "Node.js": "nodejs.org",
  Express: "expressjs.com",
  "REST & GraphQL APIs": "graphql.org",
  "Authentication (JWT/OAuth)": "auth0.com",
  WebSockets: "socket.io",
  MongoDB: "mongodb.com",
  PostgreSQL: "postgresql.org",
  "Cloud Deployments (Vercel/Netlify)": "vercel.com",
  Docker: "docker.com",
  "CI/CD Basics": "github.com",
  Git: "git-scm.com",
  Vite: "vite.dev",
  "ESLint/Prettier": "eslint.org",
  Postman: "postman.com",
  "VS Code": "code.visualstudio.com",
};

const getSkillIcon = (skill) => {
  const domain = skillIconDomains[skill] || "developer.mozilla.org";
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute left-8 top-10 h-44 w-44 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute right-0 top-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Skills</h2>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <InteractiveTilt
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="glass-elevated rounded-[32px] border border-white/10 p-6 transition-all duration-300 hover:shadow-sky-500/20"
              maxTilt={8}
            >
              <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              <div className="mt-6 grid grid-cols-1 gap-3">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -4, scale: 1.02, rotateX: 3 }}
                    transition={{ type: "spring", stiffness: 220 }}
                    className="inline-flex w-full items-center gap-2 rounded-full border border-white/10 bg-[#071730]/60 px-4 py-2.5 text-sm leading-snug text-slate-200 shadow-sm shadow-slate-950/20 transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-500/10 hover:text-white"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <img
                      src={getSkillIcon(skill)}
                      alt={`${skill} icon`}
                      className="h-4 w-4 shrink-0 rounded-sm object-contain"
                      loading="lazy"
                    />
                    <span className="break-words">{skill}</span>
                  </motion.span>
                ))}
              </div>
            </InteractiveTilt>
          ))}
        </div>
      </div>
    </section>
  );
}
