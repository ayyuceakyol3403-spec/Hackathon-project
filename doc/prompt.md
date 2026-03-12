# Ecological Heterogeneity Fingerprinting - AI Build Prompt

## Project Overview

**Hackathon:** HACK-4-SAGES (Digital Twins in Life Detection & Biosignatures)
**Category:** 2.2 - Simulating Alien Life / Shadow Biosphere Detection
**Deploy Target:** Vercel (React + Vite + TypeScript)
**Repo:** github.com/ayyuceakyol3403-spec/Ecological-Heterogeneity-Fingerprinting

---

## Scientific Context

### The Rock Varnish Paradox
Rock varnish (desert varnish) is a dark Mn/Fe-rich coating on desert rocks that grows incredibly slowly (~a few micrometers per thousand years). Budding bacteria (Pedomicrobium) create "bacterial casts" — granular, Mn-rich sheaths — on rock surfaces. The polygenic model explains that bacteria die, their sheaths fragment, and become cemented into the varnish layer over geological time. However, the extremely slow growth rate remains unexplained by abiotic factors alone.

### The Shadow Life Hypothesis
Our hypothesis: A "Shadow Biosphere" (non-LUCA life forms sharing the same ecological niche) competes with Earth bacteria for minerals on rock surfaces. This ecological competition causes bacteria to produce varnish slower than expected. When bacteria go dormant (low humidity), shadow life agents steal deposited minerals. When bacteria reactivate, they face mineral scarcity, producing thinner/sparser bacterial casts.

### The Fingerprint Concept
The "Ecological Heterogeneity Fingerprint" = **spatial density of active bacterial colonies per unit area**. Humidity controls when microorganisms can be active, creating a spatial map of colony density that acts like a unique identity pattern for each environment.

### Two-Simulation Comparison
1. **Simulation 1 (Bacteria Only):** Bacteria + abiotic processes (dust input, erosion, humidity cycles). No shadow life.
2. **Simulation 2 (Bacteria + Shadow Life):** Same abiotic processes, but shadow life agents also present, competing for minerals.

**Hypothesis:** Simulation 2 produces a sparser, more heterogeneous bacterial colony pattern that more closely matches real-world electron microscope observations from Phoenix (Sonoran Desert, South Mountain) — where real density is ~1 active cluster per 36,000,000 µm².

---

## Source NetLogo Model (from Voting-2.html)

The original simulation runs in NetLogo Web. Here is the complete logic to port:

### Agent Types
```
breed [bacteria bacterium]       -> Yellow circles, size 1.5
breed [shadow-life a-shadow]     -> Green circles, size 1.2
```

### Patch Variables
```
mineral-level      : float  (initial: 10, dust adds continuously)
varnish-thickness  : float  (initial: 0, grows when bacteria deposit)
active-colony?     : bool   (true when varnish deposited this tick)
```

### Global Variables
```
humidity           : float 0-1  (sinusoidal cycle)
spatial-density    : float      (total_patches / active_colonies) — THE FINGERPRINT
```

### UI Controls (Sliders & Switch)
| Control           | Type    | Min  | Max  | Default | Step |
|-------------------|---------|------|------|---------|------|
| cycle-speed       | slider  | 0.01 | 0.2  | 0.05    | 0.01 |
| dust-input-rate   | slider  | 0.1  | 1.0  | 0.5     | 0.01 |
| erosion-rate      | slider  | 0.01 | 0.1  | 0.02    | 0.01 |
| shadow-life-on?   | toggle  | —    | —    | false   | —    |

### Simulation Grid
- 151 x 151 patches (x: -75 to 75, y: -75 to 75)
- Wrapping enabled on both axes (toroidal world)
- Initial bacteria count: 25
- Initial shadow life count: 120 (if enabled)
- Max ticks: 5000

### Core Loop (each tick)

```
1. HUMIDITY UPDATE
   humidity = 0.5 * (1 + sin(ticks * cycle-speed))

2. ABIOTIC PROCESSES (per patch)
   mineral-level += dust-input-rate
   if random() < erosion-rate:
       varnish-thickness *= 0.9
       if varnish-thickness < 0.1:
           active-colony? = false
           color = black

3. SHADOW LIFE (if enabled, ALL ticks — never dormant)
   for each shadow-life agent:
       random turn ±50°, move forward 5.0  (high mobility)
       patch.mineral-level = 0  (instant depletion!)

4. BACTERIA (conditional on humidity)
   for each bacterium:
       random turn ±30°, move forward 0.5  (slow movement)
       if humidity > 0.5:  (ACTIVE phase)
           if patch.mineral-level > 15:  (enough resources)
               patch.mineral-level -= 5
               patch.varnish-thickness += 0.3
               patch.active-colony? = true
               patch.color = brown scaled by varnish (0-10 range)
           else:
               patch.active-colony? = false  (inhibited)
               patch.color = black
       else:  (DORMANT phase)
           patch.active-colony? = false
           patch.color = black

5. FINGERPRINT CALCULATION
   active_count = count patches where active-colony? == true
   if active_count > 0:
       spatial-density = total_patches / active_count
   else:
       spatial-density = total_patches

6. Stop at tick 5000
```

---

## React App Architecture

### Tech Stack
- **Vite** + **React 18** + **TypeScript**
- **HTML5 Canvas** for simulation rendering (151x151 grid, performant)
- **Tailwind CSS** for styling
- **Framer Motion** for subtle UI animations
- **Recharts** or **Chart.js** for time-series plots
- No backend needed — pure client-side simulation

### Page Structure (Single Page App)

```
<App>
  <Header />              — Logo, project title, hackathon badge
  <HeroSection />          — Brief scientific intro with animation
  <SimulationPanel />      — THE MAIN FEATURE
    <Canvas />             — 151x151 grid rendering
    <ControlPanel />       — Sliders, toggle, buttons
    <MetricsPanel />       — Live fingerprint value, tick count
    <ChartPanel />         — Time-series: density over ticks
  <ComparisonSection />    — Side-by-side Sim1 vs Sim2 results
  <ScienceSection />       — Hypothesis explanation, diagrams
  <Footer />               — Credits, hackathon info, team
```

### UI/UX Requirements

#### Design Language
- **Dark theme** with scientific aesthetic (deep navy/charcoal background)
- Accent colors: `#F59E0B` (amber/bacteria), `#10B981` (emerald/shadow-life), `#6366F1` (indigo/UI accents)
- Monospace font for data values, sans-serif (Inter/Poppins) for text
- Glassmorphism cards for panels
- Subtle grid/dot background pattern (science feel)

#### Simulation Canvas
- Each patch = 3px cell (or responsive scaling)
- Color mapping: black (empty) -> brown gradient (varnish thickness 0-10)
- Bacteria agents: yellow dots overlaid
- Shadow life agents: green dots overlaid (when enabled)
- Smooth animation at ~30fps using requestAnimationFrame
- Zoom/pan capability (nice to have)

#### Control Panel
- Modern slider components with real-time value display
- Toggle switch for "Shadow Life" with clear ON/OFF state
- **Setup** button (resets simulation)
- **Play/Pause** button with icon toggle
- **Speed** control (simulation steps per frame: 1x, 2x, 5x, 10x)
- **Step** button (advance 1 tick)

#### Metrics Dashboard
- Large, prominent display of **Ecological Fingerprint (Spatial Density)**
- Current tick / 5000 progress bar
- Active colony count
- Total mineral level (avg across patches)
- Humidity gauge (animated arc or wave indicator)

#### Charts (Real-time, updating each tick or every N ticks)
1. **Spatial Density vs Time** — The main fingerprint chart
2. **Active Colonies vs Time** — Colony count over ticks
3. **Humidity Cycle** — Sine wave visualization
4. **Average Mineral Level vs Time**

#### Comparison Mode
- Button to run both simulations (with and without shadow life) sequentially or in parallel (web workers)
- Side-by-side canvas rendering of final states
- Overlay chart comparing density curves
- Highlight the difference: "Sim 1 density: X, Sim 2 density: Y, Real-world reference: ~36,000,000"

#### Science/Info Section
- Collapsible accordion panels explaining:
  1. What is Rock Varnish?
  2. The Shadow Life Hypothesis
  3. How the Fingerprint Works
  4. Three Key Scientific Nuances:
     a. Dust Input vs Theft Rate Balance
     b. Erosion Bottleneck Problem
     c. Occam's Razor Risk
  5. Hackathon Context (HACK-4-SAGES, Category 2.2)
- Use diagrams/illustrations where possible

### Responsive Design
- Desktop: Full side-by-side layout (canvas left, controls right)
- Tablet: Stacked but still spacious
- Mobile: Single column, canvas scales down, controls below

### Performance Considerations
- Simulation runs on **requestAnimationFrame** loop, not setInterval
- Consider **Web Workers** for simulation computation (keeps UI responsive)
- Canvas rendering with **offscreen buffer** for smooth updates
- Batch patch updates (don't re-render entire canvas each tick, only changed patches)
- Charts update every 10-50 ticks (not every single tick) to reduce render overhead

### Accessibility
- All controls keyboard-navigable
- ARIA labels on buttons and sliders
- Color-blind friendly palette (use shapes/patterns in addition to colors)
- Sufficient contrast ratios (WCAG AA minimum)

---

## Key Scientific Parameters to Validate

The simulation must reproduce these behaviors:
1. **Without Shadow Life:** Bacteria create moderate colony density; varnish builds steadily in humid periods
2. **With Shadow Life:** Colony density drops significantly because shadow life depletes minerals during bacterial dormancy
3. **Humidity acts as the master switch:** High humidity = bacteria active, low = dormant
4. **Erosion creates realistic sparsity:** Even without shadow life, erosion removes some varnish
5. **The fingerprint (spatial-density) should be orders of magnitude higher WITH shadow life** (sparser colonies = higher area-per-colony ratio)

### Reference Values
- Real-world Phoenix data: ~36,000,000 µm² per 1 active bacterial cluster
- Simulation grid: 151 x 151 = 22,801 patches
- Expected Sim 1 result: Lower spatial-density (more colonies, denser)
- Expected Sim 2 result: Higher spatial-density (fewer colonies, matching real-world sparsity pattern)

---

## File Structure

```
/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css                  (Tailwind imports + global styles)
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── SimulationPanel.tsx    (main container)
│   │   ├── SimulationCanvas.tsx   (HTML5 Canvas renderer)
│   │   ├── ControlPanel.tsx       (sliders, buttons, toggles)
│   │   ├── MetricsPanel.tsx       (live stats dashboard)
│   │   ├── ChartPanel.tsx         (time-series charts)
│   │   ├── ComparisonView.tsx     (side-by-side results)
│   │   ├── ScienceSection.tsx     (info/explainer accordions)
│   │   └── Footer.tsx
│   ├── simulation/
│   │   ├── engine.ts              (core simulation logic - ported from NetLogo)
│   │   ├── types.ts               (TypeScript interfaces: Patch, Agent, SimState)
│   │   └── constants.ts           (grid size, default params, colors)
│   ├── hooks/
│   │   ├── useSimulation.ts       (React hook wrapping the engine)
│   │   └── useAnimationFrame.ts   (rAF loop hook)
│   └── utils/
│       ├── colors.ts              (scale-color helper for varnish visualization)
│       └── math.ts                (sin, random helpers)
├── prompt.md                      (this file)
└── vercel.json                    (optional: SPA routing)
```

---

## Deployment Checklist

1. `npm create vite@latest . -- --template react-ts`
2. Install deps: `npm i tailwindcss @tailwindcss/vite recharts framer-motion`
3. Implement simulation engine (engine.ts) faithfully from NetLogo code above
4. Build all UI components with Tailwind + dark theme
5. Test both simulation modes (shadow life on/off)
6. Verify fingerprint values make scientific sense
7. `npm run build` -> `dist/` folder
8. `vercel --prod` to deploy
9. Push to GitHub repo

---

## Important Notes for AI Code Generation

- **Port the NetLogo logic EXACTLY** — the scientific validity depends on it
- The `scale-color brown varnish-thickness 0 10` maps to a brown gradient where 0=dark, 10=light
- Shadow life agents set `mineral-level = 0` (complete depletion), this is intentional and critical
- Bacteria need `mineral-level > 15` to deposit — this threshold creates the competition dynamics
- The humidity sine wave `0.5 * (1 + sin(ticks * cycle_speed))` oscillates between 0 and 1
- Toroidal wrapping: agents going off one edge appear on the opposite side
- The `spatial-density` metric is the KEY OUTPUT — display it prominently
- All 5000 ticks should run; auto-stop at 5000
- Default erosion-rate in the slider XML is 0.2 but the slider max is 0.1 — use 0.02 as default (reasonable for the model)
