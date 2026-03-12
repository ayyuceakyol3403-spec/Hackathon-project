import { useRef, useEffect, useCallback } from 'react';
import type { SimState } from '../simulation/types';
import { GRID_SIZE } from '../simulation/types';
import { varnishColor } from '../utils/colors';

interface Props {
  stateRef: React.MutableRefObject<SimState | null>;
  tick: number;
}

const CELL = 3;
const SIZE = GRID_SIZE * CELL;

export default function SimulationCanvas({ stateRef, tick }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bufferRef = useRef<ImageData | null>(null);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const state = stateRef.current;

    if (!bufferRef.current) {
      bufferRef.current = ctx.createImageData(SIZE, SIZE);
    }
    const data = bufferRef.current.data;

    if (!state) {
      data.fill(0);
      for (let i = 3; i < data.length; i += 4) data[i] = 255;
      ctx.putImageData(bufferRef.current, 0, 0);
      return;
    }

    for (let x = 0; x < GRID_SIZE; x++) {
      for (let y = 0; y < GRID_SIZE; y++) {
        const patch = state.patches[x][y];
        let r = 5, g = 5, b = 12;

        if (patch.activeColony) {
          const t = Math.min(patch.varnishThickness / 8, 1);
          r = Math.floor(180 + t * 70);
          g = Math.floor(100 + t * 60);
          b = Math.floor(20 + t * 30);
        } else if (patch.varnishThickness > 0.1) {
          [r, g, b] = varnishColor(patch.varnishThickness);
          r = Math.floor(r * 0.4);
          g = Math.floor(g * 0.4);
          b = Math.floor(b * 0.4);
        }

        const baseX = x * CELL;
        const baseY = y * CELL;
        for (let dx = 0; dx < CELL; dx++) {
          for (let dy = 0; dy < CELL; dy++) {
            const idx = ((baseY + dy) * SIZE + (baseX + dx)) * 4;
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 255;
          }
        }
      }
    }

    for (const a of state.bacteria) {
      const ax = Math.floor(a.x) * CELL;
      const ay = Math.floor(a.y) * CELL;
      for (let dx = 0; dx < 2; dx++) {
        for (let dy = 0; dy < 2; dy++) {
          const px = ax + dx;
          const py = ay + dy;
          if (px >= 0 && px < SIZE && py >= 0 && py < SIZE) {
            const idx = (py * SIZE + px) * 4;
            data[idx] = 250; data[idx + 1] = 204; data[idx + 2] = 21;
          }
        }
      }
    }

    for (const a of state.shadowLife) {
      const ax = Math.floor(a.x) * CELL;
      const ay = Math.floor(a.y) * CELL;
      for (let dx = 0; dx < 2; dx++) {
        for (let dy = 0; dy < 2; dy++) {
          const px = ax + dx;
          const py = ay + dy;
          if (px >= 0 && px < SIZE && py >= 0 && py < SIZE) {
            const idx = (py * SIZE + px) * 4;
            data[idx] = 16; data[idx + 1] = 185; data[idx + 2] = 129;
          }
        }
      }
    }

    ctx.putImageData(bufferRef.current, 0, 0);
  }, [stateRef]);

  useEffect(() => { render(); }, [tick, render]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#05050c] shadow-[0_0_60px_rgba(99,102,241,0.08)]">
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        className="w-full max-w-[453px] aspect-square block"
        style={{ imageRendering: 'pixelated' }}
      />
      <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center">
        <div className="flex gap-1.5">
          <span className="flex items-center gap-1 text-[9px] font-medium">
            <span className="w-2 h-2 rounded-sm bg-amber-400 inline-block" />
            <span className="text-white/60">Bacteria</span>
          </span>
          <span className="flex items-center gap-1 text-[9px] font-medium">
            <span className="w-2 h-2 rounded-sm bg-emerald-500 inline-block" />
            <span className="text-white/60">Shadow Life</span>
          </span>
          <span className="flex items-center gap-1 text-[9px] font-medium">
            <span className="w-2 h-2 rounded-sm bg-amber-800 inline-block" />
            <span className="text-white/60">Varnish</span>
          </span>
          <span className="flex items-center gap-1 text-[9px] font-medium">
            <span className="w-2 h-2 rounded-sm bg-amber-300 inline-block" />
            <span className="text-white/60">Active Cast</span>
          </span>
        </div>
        <span className="text-[9px] text-white/30 font-mono">151x151</span>
      </div>
    </div>
  );
}
