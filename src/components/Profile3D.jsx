import { motion } from "framer-motion";

export default function Profile3D() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-md mx-auto"
      style={{ perspective: "1000px" }}
    >
      {/* Outer glow container */}
      <div className="relative group">
        {/* Animated background layers for 3D effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 via-violet-500 to-cyan-400 rounded-2xl blur-xl opacity-40 group-hover:opacity-75 transition-opacity duration-500" />
        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

        {/* Main 3D card */}
        <motion.div
          whileHover={{ y: -10, rotateX: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8 overflow-hidden"
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-200/10 to-transparent pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            {/* Profile image with 3D depth */}
            <div className="flex justify-center mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotateZ: 5 }}
                className="relative"
              >
                {/* 3D shadow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-violet-500/20 rounded-full blur-2xl" />

                {/* Image container */}
                <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-gradient-to-r from-sky-400 to-violet-500 shadow-2xl shadow-violet-500/50">
                  <img
                    src="/profile.png"
                    alt="Kishan Chauhan"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  
                  {/* Fallback avatar */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center hidden">
                    <span className="text-5xl font-bold text-white">K</span>
                  </div>

                  {/* Inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Status indicator */}
                <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg" />
              </motion.div>
            </div>

            {/* Name and title */}
            <h2 className="text-center text-3xl font-bold text-white mb-2">
              Kishan Chauhan
            </h2>
            <p className="text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400 font-semibold mb-6">
              Full Stack Developer
            </p>

            {/* Description */}
            <p className="text-center text-slate-300 text-sm leading-relaxed mb-6">
              Building premium web applications that solve real business problems. Specialized in modern web technologies and scalable solutions.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-3 rounded-lg bg-[#071730]/70 border border-cyan-500/15 hover:border-sky-400/50 transition-colors"
              >
                <div className="text-xl font-bold text-sky-400">1+</div>
                <div className="text-xs text-slate-400 mt-1">Experience</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-3 rounded-lg bg-[#071730]/70 border border-cyan-500/15 hover:border-violet-400/50 transition-colors"
              >
                <div className="text-xl font-bold text-violet-400">5+</div>
                <div className="text-xs text-slate-400 mt-1">Projects</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-3 rounded-lg bg-[#071730]/70 border border-cyan-500/15 hover:border-cyan-400/50 transition-colors"
              >
                <div className="text-xl font-bold text-cyan-400">100%</div>
                <div className="text-xs text-slate-400 mt-1">Focused</div>
              </motion.div>
            </div>

            {/* CTA Button */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 via-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 transition-shadow duration-300"
            >
              View My Work
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
