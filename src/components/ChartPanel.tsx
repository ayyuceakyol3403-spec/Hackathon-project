import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { TickRecord } from '../simulation/types';

interface Props {
  history: TickRecord[];
}

const tooltipStyle = {
  contentStyle: {
    background: 'rgba(10,10,26,0.95)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 12,
    fontSize: 11,
    padding: '8px 12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
  },
  labelStyle: { color: '#666', fontSize: 10 },
};

const axisStyle = { fontSize: 9, fill: 'rgba(255,255,255,0.2)' };
const gridStroke = 'rgba(255,255,255,0.03)';

export default function ChartPanel({ history }: Props) {
  const step = Math.max(1, Math.floor(history.length / 250));
  const data = history.filter((_, i) => i % step === 0);

  if (data.length < 2) {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6 text-center text-white/20 text-sm">
        Press Play to see time-series data
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-4 space-y-6">
      <h3 className="text-white/80 font-semibold text-xs tracking-widest uppercase">Time Series</h3>

      {/* Spatial Density */}
      <div>
        <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">
          Ecological Fingerprint (Spatial Density)
        </p>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="gDens" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={gridStroke} />
              <XAxis dataKey="tick" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Area type="monotone" dataKey="spatialDensity" stroke="#f59e0b" fill="url(#gDens)" strokeWidth={1.5} dot={false} name="Density" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Active Colonies + Humidity */}
      <div>
        <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">
          Active Colonies & Humidity Cycle
        </p>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid stroke={gridStroke} />
              <XAxis dataKey="tick" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis yAxisId="r" orientation="right" domain={[0, 1]} tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Line yAxisId="l" type="monotone" dataKey="activeCount" stroke="#10b981" strokeWidth={1.5} dot={false} name="Active Colonies" />
              <Line yAxisId="r" type="monotone" dataKey="humidity" stroke="#0ea5e9" strokeWidth={1} dot={false} name="Humidity" opacity={0.4} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
