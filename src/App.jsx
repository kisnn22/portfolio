import Home from "./pages/Home";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* Animated background with gradient and glow */}
      <div className="fixed inset-0 -z-20 bg-gradient-to-br from-[#020718] via-[#040a16] to-[#000000]" />
      
      {/* Animated radial gradients for depth */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[12%] left-[10%] w-96 h-96 rounded-full bg-sky-500/12 blur-3xl opacity-40 animate-pulse" />
        <div className="absolute top-[20%] right-[5%] w-80 h-80 rounded-full bg-violet-500/12 blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '0.9s' }} />
        <div className="absolute bottom-[8%] left-[40%] w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl opacity-24 animate-pulse" style={{ animationDelay: '1.8s' }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03),transparent_25%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.08),transparent_15%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.06),transparent_12%)]" />
      </div>
      
      <Home />
    </div>
  );
}