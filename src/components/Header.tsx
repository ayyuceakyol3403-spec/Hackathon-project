export default function Header() {
  return (
    <header className="w-full border-b border-white/[0.06] bg-[#0a0a1a]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-emerald-500 flex items-center justify-center text-black font-bold text-[11px] tracking-tight">
            EHF
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white/90 font-semibold text-sm leading-tight tracking-tight">
              Ecological Heterogeneity Fingerprinting
            </h1>
            <p className="text-white/30 text-[10px]">Shadow Biosphere Digital Twin</p>
          </div>
          <h1 className="sm:hidden text-white/90 font-semibold text-sm">EHF Simulation</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400/80 border border-indigo-500/20 font-mono">
            HACK-4-SAGES
          </span>
        </div>
      </div>
    </header>
  );
}
