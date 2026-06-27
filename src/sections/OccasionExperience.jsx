import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { Sparkles, Calendar, Heart, ShieldAlert } from 'lucide-react';

const OCCASIONS_DATA = [
  {
    id: 'merger',
    title: 'The Boardroom Merger',
    subtitle: 'High Corporate Stakes',
    vibeColor: 'radial-gradient(circle_at_center, rgba(30, 41, 59, 0.3) 0%, rgba(5,5,5,1) 80%)',
    shirtColor: '#FFFFFF',
    audioFreq: 523.25, // C5 tone
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    description: 'Crisp Egyptian Giza cotton with structured barrel cuffs. Designed to exude quiet competence and structural clarity when closing global deals.'
  },
  {
    id: 'gala',
    title: 'Charity Gala Soirée',
    subtitle: 'Midnight Black Tie',
    vibeColor: 'radial-gradient(circle_at_center, rgba(88, 17, 26, 0.25) 0%, rgba(5,5,5,1) 80%)',
    shirtColor: '#1C1C1E',
    audioFreq: 392.00, // G4 tone
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=800',
    description: 'Lustrous black Mulberry Silk with Windsor spread collars. Designed to command dark luxury rooms under heavy chandelier crystal lighting.'
  },
  {
    id: 'yacht',
    title: 'Monaco Yacht Club',
    subtitle: 'Coastal Riviera Leisure',
    vibeColor: 'radial-gradient(circle_at_center, rgba(197, 168, 128, 0.2) 0%, rgba(5,5,5,1) 80%)',
    shirtColor: '#C5A880',
    audioFreq: 659.25, // E5 tone
    image: 'https://images.unsplash.com/photo-1505236271233-2f3b9cdb5718?auto=format&fit=crop&q=80&w=800',
    description: 'Imperial Organic Linen with cutaway collar design. Breathable linen threads fall into elegant relaxed creases as they capture sea breezes.'
  }
];

export default function OccasionExperience() {
  const { playChime, playWhoosh } = useAudio();
  const [activeOccasion, setActiveOccasion] = useState(OCCASIONS_DATA[0]);

  const handleOccasionClick = (occ) => {
    playWhoosh();
    playChime(occ.audioFreq, 0.6);
    setActiveOccasion(occ);

    // Trigger achievement
    const event = new CustomEvent('unlock-luxury-achievement', {
      detail: { id: 'occasions', title: 'The Event Planner', desc: 'Mapped tailored shirt fabrics across boardrooms, galas, and yacht decks.' }
    });
    window.dispatchEvent(event);
  };

  return (
    <section
      id="occasions-section"
      className="py-24 px-6 md:px-12 bg-black w-full min-h-screen relative overflow-hidden flex flex-col justify-center border-t border-luxury-charcoal"
      style={{ background: activeOccasion.vibeColor, transition: 'background 1.5s ease-in-out' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* HEADER */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-luxury-gold animate-spin-slow" />
            <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase">Sartorial Occasions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
            The Occasion Experience
          </h2>
          <p className="text-xs md:text-sm text-white/50 max-w-xl font-sans mt-3 tracking-wider leading-relaxed">
            Select an occasion context. Watch the ambient lights, music frequencies, and textile colors adapt dynamically to match the event's stature.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* LEFT: INTERACTIVE OCCASION CARDS */}
          <div className="w-full lg:w-1/2 space-y-4">
            {OCCASIONS_DATA.map((occ) => (
              <motion.button
                key={occ.id}
                onClick={() => handleOccasionClick(occ)}
                className={`w-full text-left p-6 border relative transition-all duration-500 overflow-hidden rounded-none flex items-center justify-between ${
                  activeOccasion.id === occ.id
                    ? 'border-luxury-gold bg-luxury-gold/5 shadow-[0_0_20px_rgba(197,168,128,0.06)]'
                    : 'border-white/10 bg-transparent hover:border-white/20'
                }`}
                whileHover={{ scale: 1.01 }}
              >
                <div>
                  <span className="text-[0.55rem] tracking-[0.25em] text-luxury-gold font-bold uppercase font-sans">
                    {occ.subtitle}
                  </span>
                  <h4 className="text-xl font-serif text-white font-medium mt-1">
                    {occ.title}
                  </h4>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[0.65rem] font-sans tracking-[0.2em] text-white/40 uppercase">
                    Select Context
                  </span>
                  <div
                    className="w-4 h-4 rounded-full border border-luxury-gold/50 flex items-center justify-center"
                  >
                    {activeOccasion.id === occ.id && (
                      <motion.div
                        className="w-2 h-2 rounded-full bg-luxury-gold"
                        layoutId="activeCircle"
                      />
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* RIGHT: DYNAMIC MAGAZINE EDITORIAL COMPONENT */}
          <div className="w-full lg:w-1/2 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOccasion.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="glass-panel-gold border-luxury-gold/15 p-6 md:p-8 flex flex-col justify-between"
              >
                {/* Image layout */}
                <div className="w-full h-[220px] overflow-hidden mb-6 relative border border-white/10">
                  <img
                    src={activeOccasion.image}
                    alt={activeOccasion.title}
                    className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[0.6rem] tracking-[0.2em] font-sans text-luxury-gold font-bold uppercase">
                      Curator Vibe Analysis
                    </span>
                    <span className="text-[0.65rem] tracking-[0.15em] text-white/50 font-sans">
                      Target Shirt Tone: <strong className="text-white">{activeOccasion.shirtColor === '#FFFFFF' ? 'White' : activeOccasion.shirtColor === '#1C1C1E' ? 'Black' : 'Gold'}</strong>
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif text-white font-semibold mb-4">
                    {activeOccasion.title}
                  </h3>

                  <p className="text-xs text-luxury-lightgray leading-relaxed font-sans mb-8 tracking-wide">
                    {activeOccasion.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-luxury-charcoal flex justify-between items-center">
                  <div>
                    <span className="text-[0.55rem] tracking-[0.2em] text-white/40 uppercase block">Ambient Pulse</span>
                    <span className="text-[0.65rem] text-luxury-gold font-sans font-bold tracking-widest mt-0.5 block">
                      {activeOccasion.audioFreq} Hz Frequency
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      playChime(1300, 0.8);
                      // Smooth scroll to configurator
                      document.getElementById('configurator-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="luxury-btn px-6 py-2.5 text-[0.6rem]"
                  >
                    Select Outfit
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
