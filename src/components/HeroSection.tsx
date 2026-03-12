import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 px-4 text-center">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-indigo-600/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-[11px] text-white/50">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Agent-Based Digital Twin Simulation
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-5 leading-[1.1] tracking-tight">
          Can <span className="bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">Shadow Life</span> explain
          <br />why rock varnish grows
          <br />so slowly?
        </h2>

        <p className="text-white/45 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          Simulating ecological competition between Earth bacteria and
          hypothetical Shadow Biosphere organisms on desert rock surfaces.
          Toggle Shadow Life on/off and observe the
          <span className="text-amber-400/80 font-medium"> ecological fingerprint </span>
          change in real time.
        </p>
      </motion.div>
    </section>
  );
}
