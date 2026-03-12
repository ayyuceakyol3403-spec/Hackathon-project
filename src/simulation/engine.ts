import type { Patch, Agent, SimParams, SimState, TickRecord } from './types';
import { GRID_SIZE, MAX_TICKS, BACTERIA_COUNT, SHADOW_LIFE_COUNT } from './types';

// --- Helpers ---
function wrap(v: number): number {
  return ((v % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;
}

function wrapInt(v: number): number {
  return ((v % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function moveAgent(agent: Agent, turnRange: number, speed: number) {
  agent.heading += Math.floor(Math.random() * turnRange) - Math.floor(Math.random() * turnRange);
  const rad = degToRad(agent.heading);
  agent.x = wrap(agent.x + Math.sin(rad) * speed);
  agent.y = wrap(agent.y - Math.cos(rad) * speed);
}

function patchXY(agent: Agent): [number, number] {
  return [Math.floor(wrap(agent.x)) % GRID_SIZE, Math.floor(wrap(agent.y)) % GRID_SIZE];
}

// --- Setup ---
export function createInitialState(params: SimParams): SimState {
  const patches: Patch[][] = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => ({
      mineralLevel: 10,
      varnishThickness: 0,
      activeColony: false,
    }))
  );

  const bacteria: Agent[] = Array.from({ length: BACTERIA_COUNT }, () => ({
    x: Math.random() * GRID_SIZE,
    y: Math.random() * GRID_SIZE,
    heading: Math.random() * 360,
    type: 'bacteria' as const,
  }));

  const shadowLife: Agent[] = params.shadowLifeOn
    ? Array.from({ length: SHADOW_LIFE_COUNT }, () => ({
        x: Math.random() * GRID_SIZE,
        y: Math.random() * GRID_SIZE,
        heading: Math.random() * 360,
        type: 'shadow-life' as const,
      }))
    : [];

  return {
    patches,
    bacteria,
    shadowLife,
    tick: 0,
    humidity: 0,
    spatialDensity: 0,
    activeCount: 0,
    running: false,
  };
}

// --- Main Tick ---
export function stepSimulation(state: SimState, params: SimParams): TickRecord | null {
  if (state.tick >= MAX_TICKS) return null;

  // ========================================
  // 1. HUMIDITY UPDATE
  // ========================================
  state.humidity = 0.5 * (1 + Math.sin(state.tick * params.cycleSpeed));

  // ========================================
  // 2. ABIOTIC PROCESSES
  // ========================================
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      const p = state.patches[x][y];
      // Aeolian dust input (capped at realistic budget)
      p.mineralLevel = Math.min(p.mineralLevel + params.dustInputRate, 100);
      // Physical erosion
      if (Math.random() < params.erosionRate) {
        p.varnishThickness *= 0.9;
        if (p.varnishThickness < 0.1) {
          p.activeColony = false;
        }
      }
    }
  }

  // ========================================
  // 3. SHADOW LIFE STRATEGY
  //    Shadow life organisms have a metabolic zone:
  //    they deplete minerals not just at their position
  //    but in a local neighborhood (3x3 = 9 patches).
  //    This represents the organism's actual resource
  //    extraction radius on the rock surface.
  //    They are always active (humidity-independent),
  //    giving them a competitive advantage during
  //    bacterial dormancy periods.
  // ========================================
  for (const agent of state.shadowLife) {
    moveAgent(agent, 50, 5.0);
    const [cx, cy] = patchXY(agent);
    // Deplete minerals in a 3x3 metabolic zone
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const nx = wrapInt(cx + dx);
        const ny = wrapInt(cy + dy);
        state.patches[nx][ny].mineralLevel = 0;
      }
    }
  }

  // ========================================
  // 4. BACTERIAL STRATEGY
  //    Pedomicrobium budding bacteria.
  //    Slow movement (0.5/tick), active only when wet.
  //    activeColony is PERSISTENT (NetLogo-faithful):
  //      set true  → when bacteria deposit successfully
  //      set false → when bacteria visit during dormancy/inhibition
  //      set false → by erosion (varnish < 0.1)
  // ========================================
  for (const agent of state.bacteria) {
    moveAgent(agent, 30, 0.5);
    const [px, py] = patchXY(agent);
    const patch = state.patches[px][py];

    if (state.humidity > 0.5) {
      if (patch.mineralLevel > 15) {
        patch.mineralLevel -= 5;
        patch.varnishThickness += 0.3;
        patch.activeColony = true;
      } else {
        // Inhibited: Shadow Life depleted minerals
        patch.activeColony = false;
      }
    } else {
      // Dormant: bacteria sleep
      patch.activeColony = false;
    }
  }

  // ========================================
  // 5. FINGERPRINT CALCULATION
  // ========================================
  let activeCount = 0;
  let totalMineral = 0;
  const totalPatches = GRID_SIZE * GRID_SIZE;

  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (state.patches[x][y].activeColony) activeCount++;
      totalMineral += state.patches[x][y].mineralLevel;
    }
  }

  state.activeCount = activeCount;
  state.spatialDensity = activeCount > 0 ? totalPatches / activeCount : totalPatches;
  state.tick++;

  return {
    tick: state.tick,
    spatialDensity: state.spatialDensity,
    activeCount,
    humidity: state.humidity,
    avgMineral: totalMineral / totalPatches,
  };
}
