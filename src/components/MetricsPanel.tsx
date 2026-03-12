import { MAX_TICKS, GRID_SIZE } from '../simulation/types';

interface Props {
  tick: number;
  humidity: number;
  spatialDensity: number;
  activeCount: number;
}

function Metric({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{label}</p>
      <p className={`font-mono text-2xl font-bold leading-none ${color}`}>{value}</p>
      {sub && <p className="text-[10px] text-white/30 mt-1 font-mono">{sub}</p>}
    </div>
  );
}

export default function MetricsPanel({ tick, humidity, spatialDensity, activeCount }: Props) {
  const progress = (tick / MAX_TICKS) * 100;
  const totalPatches = GRID_SIZE * GRID_SIZE;
  const colonizedPct = ((activeCount / totalPatches) * 100).toFixed(2);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-white/80 font-semibold text-xs tracking-widest uppercase">Live Metrics</h3>
        <span className="text-[10px] font-mono text-white/30">
          {humidity > 0.5 ? '● ACTIVE' : '○ DORMANT'}
        </span>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-[10px] text-white/40 mb-1">
          <span className="font-mono">Tick {tick.toLocaleString()}</span>
          <span className="font-mono">{MAX_TICKS.toLocaleString()}</span>
        </div>
        <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #6366f1, #f59e0b)',
            }}
          />
        </div>
      </div>

      {/* Key metrics grid */}
      <div className="grid grid-cols-2 gap-2">
        <Metric
          label="Fingerprint"
          value={spatialDensity > 9999 ? spatialDensity.toExponential(1) : Math.round(spatialDensity).toLocaleString()}
          sub={`1 colony / ${Math.round(spatialDensity)} patches`}
          color="text-amber-400"
        />
        <Metric
          label="Active Colonies"
          value={activeCount.toLocaleString()}
          sub={`${colonizedPct}% of surface`}
          color="text-emerald-400"
        />
      </div>

      {/* Humidity gauge */}
      <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] uppercase tracking-widest text-white/40">Humidity</span>
          <span className="font-mono text-sm font-bold text-sky-400">{(humidity * 100).toFixed(0)}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${humidity * 100}%`,
              background: humidity > 0.5
                ? 'linear-gradient(90deg, #0ea5e9, #10b981)'
                : 'linear-gradient(90deg, #64748b, #94a3b8)',
            }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-white/20">Dry</span>
          <span className="text-[9px] text-white/20">|</span>
          <span className="text-[9px] text-white/20">Wet</span>
        </div>
      </div>
    </div>
  );
}
