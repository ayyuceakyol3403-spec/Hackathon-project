import type { SimParams } from '../simulation/types';

interface Props {
  params: SimParams;
  setParams: (p: SimParams) => void;
  running: boolean;
  finished: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onSetup: (p?: SimParams) => void;
  speed: number;
  setSpeed: (s: number) => void;
}

function Slider({ label, value, min, max, step, unit, onChange }: {
  label: string; value: number; min: number; max: number; step: number; unit?: string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-[11px] text-white/50">{label}</span>
        <span className="font-mono text-xs text-indigo-300">{value.toFixed(2)}{unit || ''}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full h-1 rounded-full appearance-none cursor-pointer bg-white/[0.08] accent-indigo-500"
      />
    </div>
  );
}

export default function ControlPanel({
  params, setParams, running, finished,
  onPlay, onPause, onStep, onSetup,
  speed, setSpeed,
}: Props) {
  const update = (key: keyof SimParams, val: number | boolean) =>
    setParams({ ...params, [key]: val });

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-4 space-y-4">
      <h3 className="text-white/80 font-semibold text-xs tracking-widest uppercase">Controls</h3>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => onSetup()}
          className="flex-1 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white/80 text-sm font-medium transition-all active:scale-95"
        >
          Reset
        </button>
        {running ? (
          <button
            onClick={onPause}
            className="flex-1 h-10 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 text-sm font-medium border border-red-500/20 transition-all active:scale-95"
          >
            Pause
          </button>
        ) : (
          <button
            onClick={onPlay}
            disabled={finished}
            className="flex-1 h-10 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-sm font-medium border border-indigo-500/20 transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {finished ? 'Complete' : 'Play'}
          </button>
        )}
        <button
          onClick={onStep}
          disabled={running || finished}
          className="h-10 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white/60 text-sm transition-all active:scale-95 disabled:opacity-30"
          title="Single step"
        >
          +1
        </button>
      </div>

      {/* Speed selector */}
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] text-white/40 mr-1">Speed</span>
        {[1, 5, 10, 25].map(s => (
          <button
            key={s}
            onClick={() => setSpeed(s)}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-mono transition-all ${
              speed === s
                ? 'bg-indigo-500/30 text-indigo-300 border border-indigo-500/30'
                : 'bg-white/[0.04] text-white/40 hover:bg-white/[0.08] border border-transparent'
            }`}
          >
            {s}x
          </button>
        ))}
      </div>

      {/* Shadow Life Toggle */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
        <div>
          <span className="text-sm text-white/70 block">Shadow Life</span>
          <span className="text-[10px] text-white/30">Ecological competition agent</span>
        </div>
        <button
          onClick={() => {
            const newParams = { ...params, shadowLifeOn: !params.shadowLifeOn };
            setParams(newParams);
            onSetup(newParams);
          }}
          className={`relative w-11 h-6 rounded-full transition-all duration-200 ${
            params.shadowLifeOn
              ? 'bg-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
              : 'bg-white/10'
          }`}
          role="switch"
          aria-checked={params.shadowLifeOn}
          aria-label="Toggle Shadow Life"
        >
          <span
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
              params.shadowLifeOn ? 'left-[22px]' : 'left-0.5'
            }`}
          />
        </button>
      </div>

      {/* Parameter sliders */}
      <div className="space-y-3">
        <Slider
          label="Humidity Cycle Speed" value={params.cycleSpeed}
          min={0.01} max={0.2} step={0.01}
          onChange={v => update('cycleSpeed', v)}
        />
        <Slider
          label="Dust Input Rate" value={params.dustInputRate}
          min={0.1} max={1} step={0.01}
          onChange={v => update('dustInputRate', v)}
        />
        <Slider
          label="Erosion Rate" value={params.erosionRate}
          min={0.01} max={0.1} step={0.01}
          onChange={v => update('erosionRate', v)}
        />
      </div>
    </div>
  );
}
