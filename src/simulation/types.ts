export interface Patch {
  mineralLevel: number;
  varnishThickness: number;
  activeColony: boolean;
}

export interface Agent {
  x: number;
  y: number;
  heading: number; // degrees, NetLogo-style persistent heading
  type: 'bacteria' | 'shadow-life';
}

export interface SimParams {
  cycleSpeed: number;
  dustInputRate: number;
  erosionRate: number;
  shadowLifeOn: boolean;
}

export interface SimState {
  patches: Patch[][];
  bacteria: Agent[];
  shadowLife: Agent[];
  tick: number;
  humidity: number;
  spatialDensity: number;
  activeCount: number;
  running: boolean;
}

export interface TickRecord {
  tick: number;
  spatialDensity: number;
  activeCount: number;
  humidity: number;
  avgMineral: number;
}

export const GRID_SIZE = 151;
export const MAX_TICKS = 5000;
export const BACTERIA_COUNT = 25;
export const SHADOW_LIFE_COUNT = 120;

export const DEFAULT_PARAMS: SimParams = {
  cycleSpeed: 0.05,
  dustInputRate: 0.5,
  erosionRate: 0.02,
  shadowLifeOn: false,
};
