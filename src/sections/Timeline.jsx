import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { Sprout, Shirt, FileCheck, PackageCheck, Truck, Sparkles, Scissors, Landmark } from 'lucide-react';

const TIMELINE_STAGES = [
  {
    id: 'seed',
    title: 'Seed & Farm',
    year: 'Month 01',
    icon: Sprout,
    desc: 'Planting of pure organic extra-long staple seeds in Giza. Stalks are irrigated exclusively via Nile floodings, nurturing supreme elastic properties.',
    detail: 'Grown on small private plots where crop yields are strictly limited to ensure soil nutrients remain concentrated in each Giza pod.'
  },
  {
    id: 'harvest',
    title: 'Hand Harvest',
    year: 'Month 05',
    icon: Sparkles,
    desc: 'Harvested gently by hand during sunrise to prevent mechanical heat or moisture from degrading the cotton staple structures.',
    detail: 'Each pod is graded by hand against standard luxury indices. Fibers under 38mm are completely discarded from our spinning stock.'
  },
  {
    id: 'spin',
    title: 'Weaving & Dyeing',
    year: 'Month 06',
    icon: Landmark,
    desc: 'Spun in Biella mills. Double twisted into 180s threads and dyed with organic pigments, maintaining color depth for decades.',
    detail: 'Raw yarn is treated with pristine Alpine water to wash off impurities and align molecular threads in parallel bundles.'
  },
  {
    id: 'tailor',
    title: 'Sartorial Stitch',
    year: 'Month 07',
    icon: Scissors,
    desc: 'Master tailors hand-cut individual pieces. Stitched with 24 stitches per inch using high-grade silk threads.',
    detail: 'Inner lining layers are custom-tailored with organic haircloth fabric, forming collar points that roll naturally around ties.'
  },
  {
    id: 'inspect',
    title: 'Inspection & Pack',
    year: 'Month 08',
    icon: FileCheck,
    desc: 'Each shirt undergoes 14 inspections. Steam pressed, then folded into signature black gold-foil luxury boxes.',
    detail: 'Monograms are individually cross-referenced. Box packaging includes hand-signed certificates of authenticity by the primary tailor.'
  },
  {
    id: 'delivery',
    title: 'Bespoke Delivery',
    year: 'Month 08',
    icon: Truck,
    desc: 'Dispatched via premium carbon-neutral courier services, arriving directly at your door in immaculate pristine shape.',
    detail: 'Comes with bespoke gold-plated hangers and heavy cotton dust-bags to preserve fabric integrity in wardrobe storage.'
  }
];

export default function Timeline() {
  const { playChime, playWhoosh } = useAudio();
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const handleStageClick = (idx) => {
    playWhoosh();
    playChime(700 + idx * 80, 0.4);
    setActiveStageIdx(idx);

    // Trigger achievement if user completes the timeline exploration
    if (idx === TIMELINE_STAGES.length - 1) {
      const event = new CustomEvent('unlock-luxury-achievement', {
        detail: { id: 'timeline_explore', title: 'The Historian', desc: 'Explored the entire lifecycle timeline of bespoke garment creation.' }
      });
      window.dispatchEvent(event);
    }
  };

  const ActiveIcon = TIMELINE_STAGES[activeStageIdx].icon;

  return (
    <section
      id="timeline-section"
      className="py-24 px-6 md:px-12 bg-[#050505] w-full min-h-screen relative overflow-hidden flex flex-col justify-center border-t border-luxury-charcoal"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        {/* HEADER */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-luxury-gold" />
            <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase">Traceability Timeline</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide font-normal">
            Sartorial Lifecycle
          </h2>
          <p className="text-xs md:text-sm text-white/50 max-w-xl font-sans mt-3 tracking-wider leading-relaxed">
            Click each milestone stage in the horizontal track below to witness the organic journey of a single tailored luxury garment.
          </p>
        </div>

        {/* HORIZONTAL TIMELINE TRACK */}
        <div className="relative mb-16 pt-8 pb-4 overflow-x-auto scrollbar-none">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-luxury-charcoal z-0" />
          <motion.div
            className="absolute top-1/2 left-0 h-[1px] bg-luxury-gold z-0"
            initial={{ width: 0 }}
            animate={{ width: `${(activeStageIdx / (TIMELINE_STAGES.length - 1)) * 100}%` }}
            transition={{ duration: 0.6 }}
          />

          <div className="flex justify-between min-w-[700px] relative z-10 px-4">
            {TIMELINE_STAGES.map((stage, idx) => {
              const StageIcon = stage.icon;
              const isActive = activeStageIdx === idx;

              return (
                <button
                  key={stage.id}
                  onClick={() => handleStageClick(idx)}
                  className="flex flex-col items-center focus:outline-none shrink-0"
                >
                  <span className={`text-[0.55rem] tracking-[0.15em] font-sans block mb-3 uppercase ${isActive ? 'text-luxury-gold font-bold' : 'text-white/30'}`}>
                    {stage.year}
                  </span>
                  
                  <motion.div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isActive 
                        ? 'border-luxury-gold bg-black text-luxury-gold shadow-[0_0_15px_rgba(197,168,128,0.25)]' 
                        : 'border-white/10 bg-[#0e0e0e] text-white/30 hover:border-white/30'
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <StageIcon size={18} />
                  </motion.div>

                  <span className={`text-[0.65rem] tracking-[0.15em] font-serif uppercase mt-3 transition-colors ${isActive ? 'text-white font-bold' : 'text-white/40'}`}>
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SELECTED STAGE DETAIL DISPLAY CARD */}
        <div className="w-full max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStageIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-panel-gold border-luxury-gold/15 p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
            >
              {/* Icon / Image block */}
              <div className="flex flex-col items-center justify-center p-6 border border-luxury-gold/10 bg-luxury-gold/5 max-w-[200px] mx-auto w-full aspect-square">
                <ActiveIcon size={54} className="text-luxury-gold animate-pulse-slow" />
                <span className="text-[0.5rem] tracking-[0.25em] text-white/30 uppercase font-sans mt-6">Stage 0{activeStageIdx + 1}</span>
              </div>

              {/* Text copy */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <span className="text-[0.55rem] tracking-[0.25em] text-luxury-gold font-bold uppercase font-sans">{TIMELINE_STAGES[activeStageIdx].year} Stage</span>
                  <h3 className="text-2xl font-serif text-white mt-1 font-semibold">{TIMELINE_STAGES[activeStageIdx].title}</h3>
                </div>

                <p className="text-xs md:text-sm text-luxury-lightgray leading-relaxed font-sans tracking-wide">
                  {TIMELINE_STAGES[activeStageIdx].desc}
                </p>

                <p className="text-xs text-white/40 leading-relaxed font-sans border-t border-luxury-charcoal pt-4 italic">
                  {TIMELINE_STAGES[activeStageIdx].detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
