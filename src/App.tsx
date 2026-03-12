import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SimulationCanvas from './components/SimulationCanvas';
import ControlPanel from './components/ControlPanel';
import MetricsPanel from './components/MetricsPanel';
import ChartPanel from './components/ChartPanel';
import ScienceSection from './components/ScienceSection';
import Footer from './components/Footer';
import { useSimulation } from './hooks/useSimulation';
import { useEffect } from 'react';

export default function App() {
  const sim = useSimulation();

  useEffect(() => { sim.setup(); }, []);

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white antialiased">
      <Header />
      <HeroSection />

      <section className="max-w-7xl mx-auto px-4 pb-16">
        {/* Main simulation area */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-5 items-start">
          <SimulationCanvas stateRef={sim.stateRef} tick={sim.tick} />

          <div className="space-y-4 min-w-0">
            <MetricsPanel
              tick={sim.tick}
              humidity={sim.humidity}
              spatialDensity={sim.spatialDensity}
              activeCount={sim.activeCount}
            />
            <ControlPanel
              params={sim.params}
              setParams={sim.setParams}
              running={sim.running}
              finished={sim.finished}
              onPlay={sim.play}
              onPause={sim.pause}
              onStep={sim.step}
              onSetup={sim.setup}
              speed={sim.speed}
              setSpeed={sim.setSpeed}
            />
          </div>
        </div>

        {/* Charts */}
        <div className="mt-6">
          <ChartPanel history={sim.history} />
        </div>
      </section>

      <ScienceSection />
      <Footer />
    </div>
  );
}
