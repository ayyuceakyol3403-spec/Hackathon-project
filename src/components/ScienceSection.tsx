import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  {
    title: 'What is Rock Varnish?',
    content:
      'Rock varnish (desert varnish) is a dark, Mn/Fe-rich coating found on exposed rock surfaces in arid regions. Its standard composition is 60-85% clay minerals and 15-40% manganese/iron oxides by volume. It grows incredibly slowly \u2014 only 1 to 40 micrometers per thousand years \u2014 making it one of the slowest-growing terrestrial micro-sedimentary records on Earth.',
  },
  {
    title: 'The Polygenic Model',
    content:
      'The current scientific consensus (Polygenic Model) explains varnish formation as an interplay of biotic and abiotic processes. Wind-carried dust and clay minerals settle on the rock surface. When moisture arrives, budding bacteria (Pedomicrobium, Metallogenium) awaken and accumulate Mn and Fe into cellular sheaths (casts). When bacteria die, these sheaths undergo nanoscale diagenesis \u2014 fragmenting into granules that seep into the clay matrix and cement it to the rock.',
  },
  {
    title: 'The Shadow Life Hypothesis',
    content:
      'We hypothesize that a \u201cShadow Biosphere\u201d \u2014 non-LUCA life forms sharing the same ecological niche \u2014 competes with Earth bacteria for minerals on rock surfaces. During bacterial dormancy (low humidity), shadow life agents deplete the limited mineral supply. When bacteria reactivate, they face mineral scarcity and cannot build adequate casts. This ecological competition explains the observed extreme sparsity of bacterial colonies in hot deserts.',
  },
  {
    title: 'The Ecological Fingerprint',
    content:
      'The \u201cEcological Heterogeneity Fingerprint\u201d measures spatial density: total surface area divided by the number of active bacterial colonies. In humid environments (Peru underground canals: 6 clusters per 8,000 \u03bcm\u00b2; Nepal Khumbu: 3 per 12,000 \u03bcm\u00b2), density is high. In hot deserts, it reaches extreme sparsity: Death Valley: 1 cluster per 67,000,000 \u03bcm\u00b2, Negev: 1 per 40,000,000 \u03bcm\u00b2, Sonoran: 1 per 36,000,000 \u03bcm\u00b2.',
  },
  {
    title: 'Two-Simulation Comparison',
    content:
      'Simulation 1 (Standard Polygenic): Only bacteria + abiotic factors. Expected result: moderate colony density \u2014 abiotic constraints alone cannot fully explain the extreme real-world sparsity. Simulation 2 (Ecological Competition): Bacteria + Shadow Life agents. Expected result: dramatically sparser colonies, closely matching real-world STEM observations. If Simulation 1 already matches reality, Shadow Life is unnecessary (Occam\u2019s Razor test).',
  },
  {
    title: 'Key Scientific Nuances',
    content:
      '1) Dust vs. Theft Balance: Shadow Life must consume minerals faster than wind replenishes them. 2) Erosion Bottleneck: Low density can result from erosion alone \u2014 we must isolate Shadow Life\u2019s contribution. 3) Occam\u2019s Razor: Our hypothesis succeeds only if Simulation 1 produces denser results than real-world observations, requiring the ecological competition of Simulation 2 to match reality.',
  },
];

export default function ScienceSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h2 className="text-white text-2xl font-bold tracking-tight">Scientific Background</h2>
        <p className="text-white/30 text-sm mt-2">Understanding the hypothesis and methodology</p>
      </div>
      <div className="space-y-1.5">
        {sections.map((s, i) => (
          <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] overflow-hidden transition-colors hover:bg-white/[0.04]">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left px-5 py-3.5 flex justify-between items-center"
            >
              <span className="text-white/80 font-medium text-sm">{s.title}</span>
              <span className={`text-white/20 text-sm transition-transform duration-200 ${open === i ? 'rotate-45' : ''}`}>+</span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-white/40 text-sm leading-relaxed">{s.content}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
