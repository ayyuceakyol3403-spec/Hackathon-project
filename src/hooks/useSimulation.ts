import { useRef, useState, useCallback, useEffect } from 'react';
import type { SimState, SimParams, TickRecord } from '../simulation/types';
import { DEFAULT_PARAMS, MAX_TICKS } from '../simulation/types';
import { createInitialState, stepSimulation } from '../simulation/engine';

export function useSimulation() {
  const [params, setParams] = useState<SimParams>({ ...DEFAULT_PARAMS });
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [spatialDensity, setSpatialDensity] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [history, setHistory] = useState<TickRecord[]>([]);
  const [speed, setSpeed] = useState(1);
  const [finished, setFinished] = useState(false);

  const stateRef = useRef<SimState | null>(null);
  const runningRef = useRef(false);
  const speedRef = useRef(1);
  const rafRef = useRef<number>(0);

  useEffect(() => { runningRef.current = running; }, [running]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  const setup = useCallback((p?: SimParams) => {
    const usedParams = p || params;
    if (p) setParams(usedParams);
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setFinished(false);
    const s = createInitialState(usedParams);
    stateRef.current = s;
    setTick(0);
    setHumidity(0);
    setSpatialDensity(0);
    setActiveCount(0);
    setHistory([]);
  }, [params]);

  const doTicks = useCallback((count: number) => {
    const s = stateRef.current;
    if (!s) return;
    const newRecords: TickRecord[] = [];
    for (let i = 0; i < count; i++) {
      const rec = stepSimulation(s, params);
      if (!rec) {
        setRunning(false);
        setFinished(true);
        break;
      }
      if ((rec.tick % 10 === 0 || rec.tick === MAX_TICKS) && rec.activeCount > 0) {
        newRecords.push(rec);
      }
    }
    setTick(s.tick);
    setHumidity(s.humidity);
    setSpatialDensity(s.spatialDensity);
    setActiveCount(s.activeCount);
    if (newRecords.length > 0) {
      setHistory(prev => [...prev, ...newRecords]);
    }
  }, [params]);

  const loop = useCallback(() => {
    if (!runningRef.current) return;
    doTicks(speedRef.current);
    rafRef.current = requestAnimationFrame(loop);
  }, [doTicks]);

  const play = useCallback(() => {
    if (!stateRef.current) setup();
    setRunning(true);
    runningRef.current = true;
    rafRef.current = requestAnimationFrame(loop);
  }, [setup, loop]);

  const pause = useCallback(() => {
    setRunning(false);
    cancelAnimationFrame(rafRef.current);
  }, []);

  const step = useCallback(() => {
    if (!stateRef.current) setup();
    doTicks(1);
  }, [setup, doTicks]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return {
    params, setParams,
    running, play, pause, step, setup,
    tick, humidity, spatialDensity, activeCount,
    history, speed, setSpeed, finished,
    stateRef,
  };
}
