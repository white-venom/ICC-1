import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { HelpCircle, RefreshCw, Sparkles, Check } from 'lucide-react';

const PROFESSIONS = [
  { id: 'executive', name: 'Board Executive' },
  { id: 'creative', name: 'Creative Director' },
  { id: 'tech', name: 'Tech Pioneer' },
  { id: 'vc', name: 'Venture Capitalist' }
];

const OCCASIONS = [
  { id: 'boardroom', name: 'High-Stakes Merger' },
  { id: 'gala', name: 'Charity Gala' },
  { id: 'keynote', name: 'Public Keynote' },
  { id: 'yacht', name: 'Yacht Cruising' }
];

const TONES = [
  { id: 'mono', name: 'Obsidian & Chalk' },
  { id: 'warm', name: 'Gold & Ivory' },
  { id: 'cool', name: 'Midnight & Slate' }
];

// Advisor recommendation engine database
const RECOMMENDATIONS = {
  'executive-boardroom-mono': {
    shirt: 'The Regent White Shirt',
    collar: 'Windsor Spread',
    cuff: 'Double French',
    fabric: 'Giza 45 Gold Cotton',
    accessories: 'Polished Platinum cufflinks, Rolex Day-Date, Oud wood cologne.',
    quote: "Precision meets power. Clean monochromatic architecture communicates absolute decisiveness in any negotiation."
  },
  'creative-keynote-warm': {
    shirt: 'The Artist Gold Silk',
    collar: 'Cutaway Italian',
    cuff: 'Royal Barrel',
    fabric: 'Mulberry Royal Silk',
    accessories: 'Structured minimalist watch, gold wire glasses, cedarwood perfume.',
    quote: "Authentic, elegant, bold. The sheen of pure raw silk under spotlight creates a magnetic aura of visionary foresight."
  },
  'tech-keynote-cool': {
    shirt: 'The Pioneer Navy Shirt',
    collar: 'Classic Point',
    cuff: 'Royal Barrel',
    fabric: 'Sea Island Platinum Cotton',
    accessories: 'Sleek matte-black smartwatch, active-noise carbon headphones, sandalwood extract.',
    quote: "Understated dominance. A classic matte navy weave commands attention without shouting, defining intellectual status."
  },
  'vc-yacht-warm': {
    shirt: 'The Riviera Beige Twill',
    collar: 'Cutaway Italian',
    cuff: 'Royal Barrel',
    fabric: 'Imperial Linen',
    accessories: 'Leather strap chronograph, gold monogram signet ring, amber perfume.',
    quote: "Leisurely confidence. The breathable linen weave projects status while embracing coastal winds, showing supreme comfort."
  }
};

// Fallback logic for combination key hits
const getRecommendation = (prof, occ, tone) => {
  const key = `${prof}-${occ}-${tone}`;
  if (RECOMMENDATIONS[key]) return RECOMMENDATIONS[key];
  
  // Dynamic fallback generator
  return {
    shirt: `The ICC Sovereign (${tone === 'mono' ? 'Pearl' : tone === 'warm' ? 'Champagne' : 'Midnight'})`,
    collar: occ === 'boardroom' ? 'Windsor Spread' : 'Cutaway Italian',
    cuff: occ === 'boardroom' || occ === 'gala' ? 'Double French' : 'Royal Barrel',
    fabric: prof === 'creative' ? 'Mulberry Royal Silk' : 'Giza 45 Gold Cotton',
    accessories: 'Bespoke collar stays, automatic leather-band watch, citrus and vetiver parfum.',
    quote: "Crafted specifically for your chosen environment. A balance of structured shoulder outlines and personalized textile design."
  };
};

export default function StyleAdvisor() {
  const { playChime, playWhoosh } = useAudio();

  // Selection state
  const [selectedProf, setSelectedProf] = useState('');
  const [selectedOcc, setSelectedOcc] = useState('');
  const [selectedTone, setSelectedTone] = useState('');

  const [adviceResult, setAdviceResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    if (!selectedProf || !selectedOcc || !selectedTone) return;

    playWhoosh();
    setLoading(true);

    setTimeout(() => {
      const rec = getRecommendation(selectedProf, selectedOcc, selectedTone);
      setAdviceResult(rec);
      setLoading(false);

      // Trigger achievement
      const event = new CustomEvent('unlock-luxury-achievement', {
        detail: { id: 'style_advisor', title: 'The Style Dandy', desc: 'Consulted the virtual AI advisor to configure a curated wardrobe styling profile.' }
      });
      window.dispatchEvent(event);
    }, 1800);
  };

  const handleReset = () => {
    playWhoosh();
    setSelectedProf('');
    setSelectedOcc('');
    setSelectedTone('');
    setAdviceResult(null);
  };

  return (
    <section 
      id="advisor-section"
      className="py-24 px-6 md:px-12 bg-[#060606] w-full min-h-screen relative overflow-hidden flex flex-col justify-center border-t border-luxury-charcoal"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_top_right,rgba(197,168,128,0.03),transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full">
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-3">
            <Sparkles size={14} className="text-luxury-gold" />
            <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase">Digital Curator</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
            AI Style Advisor
          </h2>
          <p className="text-xs md:text-sm text-white/50 max-w-xl mx-auto mt-3 tracking-wider leading-relaxed">
            Specify your profile vector, occasion tone, and aesthetic parameters. The system will compile a curated sartorial recommendation.
          </p>
        </div>

        <div className="glass-panel-gold border-luxury-gold/15 p-8 md:p-12 relative">
          
          <AnimatePresence mode="wait">
            {!adviceResult && !loading && (
              <motion.div
                key="survey"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* 1. Profession */}
                <div>
                  <h5 className="text-[0.65rem] tracking-[0.25em] text-luxury-gold font-bold uppercase mb-4 flex items-center gap-1.5">
                    <span>01. Select Professional Domain</span>
                  </h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {PROFESSIONS.map((prof) => (
                      <button
                        key={prof.id}
                        onClick={() => { playChime(900, 0.2); setSelectedProf(prof.id); }}
                        className={`py-3.5 px-3 text-[0.65rem] font-sans tracking-widest uppercase border transition-all ${
                          selectedProf === prof.id ? 'border-luxury-gold bg-luxury-gold/5 text-white font-bold' : 'border-white/10 text-white/40 hover:border-white/20'
                        }`}
                      >
                        {prof.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Occasion */}
                <div>
                  <h5 className="text-[0.65rem] tracking-[0.25em] text-luxury-gold font-bold uppercase mb-4">
                    02. Select Immediate Occasion
                  </h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {OCCASIONS.map((occ) => (
                      <button
                        key={occ.id}
                        onClick={() => { playChime(950, 0.2); setSelectedOcc(occ.id); }}
                        className={`py-3.5 px-3 text-[0.65rem] font-sans tracking-widest uppercase border transition-all ${
                          selectedOcc === occ.id ? 'border-luxury-gold bg-luxury-gold/5 text-white font-bold' : 'border-white/10 text-white/40 hover:border-white/20'
                        }`}
                      >
                        {occ.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Color Tone */}
                <div>
                  <h5 className="text-[0.65rem] tracking-[0.25em] text-luxury-gold font-bold uppercase mb-4">
                    03. Select Aesthetic Palette
                  </h5>
                  <div className="grid grid-cols-3 gap-3">
                    {TONES.map((tone) => (
                      <button
                        key={tone.id}
                        onClick={() => { playChime(1000, 0.2); setSelectedTone(tone.id); }}
                        className={`py-3.5 px-3 text-[0.65rem] font-sans tracking-widest uppercase border transition-all ${
                          selectedTone === tone.id ? 'border-luxury-gold bg-luxury-gold/5 text-white font-bold' : 'border-white/10 text-white/40 hover:border-white/20'
                        }`}
                      >
                        {tone.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-6 border-t border-luxury-charcoal flex justify-center">
                  <button
                    onClick={handleGenerate}
                    disabled={!selectedProf || !selectedOcc || !selectedTone}
                    className={`luxury-btn px-12 ${
                      (!selectedProf || !selectedOcc || !selectedTone) ? 'opacity-35 cursor-not-allowed border-white/10' : ''
                    }`}
                  >
                    Compile Wardrobe Recommendation
                  </button>
                </div>
              </motion.div>
            )}

            {/* LOADING STATE */}
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-2 border-luxury-charcoal" />
                  <motion.div 
                    className="absolute inset-0 rounded-full border-2 border-t-luxury-gold border-r-transparent border-b-transparent border-l-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.0, ease: "linear" }}
                  />
                </div>
                <p className="text-[0.65rem] tracking-[0.3em] text-luxury-gold uppercase font-bold animate-pulse">
                  Synthesizing Sartorial Report...
                </p>
              </motion.div>
            )}

            {/* ADVICE RESULT */}
            {adviceResult && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-start border-b border-luxury-charcoal pb-6">
                  <div>
                    <span className="text-[0.6rem] tracking-[0.25em] text-luxury-gold uppercase font-bold block mb-1">Curated Wardrobe Profile</span>
                    <h3 className="text-2xl md:text-3xl font-serif text-white font-semibold">Your ICC Specification</h3>
                  </div>
                  
                  <button
                    onClick={handleReset}
                    className="p-2 border border-white/10 hover:border-luxury-gold text-white/50 hover:text-white transition-all rounded-none"
                    title="Restart Recommendation"
                  >
                    <RefreshCw size={14} className="hover:rotate-180 transition-transform duration-500" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
                  {/* Left Result Block */}
                  <div className="space-y-6">
                    <div>
                      <span className="text-[0.55rem] tracking-[0.25em] text-white/40 uppercase block mb-1">Curated Shirt Design</span>
                      <h4 className="text-xl font-serif text-luxury-lightgold font-semibold">{adviceResult.shirt}</h4>
                      
                      <div className="mt-4 space-y-2 text-xs font-sans text-luxury-lightgray">
                        <p className="flex items-center gap-2">
                          <Check size={12} className="text-luxury-gold" />
                          <span>Collar Cut: <strong className="text-white">{adviceResult.collar}</strong></span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Check size={12} className="text-luxury-gold" />
                          <span>Cuff Architecture: <strong className="text-white">{adviceResult.cuff}</strong></span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Check size={12} className="text-luxury-gold" />
                          <span>Fabric Selection: <strong className="text-white">{adviceResult.fabric}</strong></span>
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-luxury-charcoal">
                      <span className="text-[0.55rem] tracking-[0.25em] text-white/40 uppercase block mb-1">Recommended Accents</span>
                      <p className="text-xs text-luxury-lightgray font-sans leading-relaxed">
                        {adviceResult.accessories}
                      </p>
                    </div>
                  </div>

                  {/* Right Result Block (Quote & Actions) */}
                  <div className="flex flex-col justify-between bg-white/5 p-6 border border-white/5 relative">
                    <div className="absolute top-4 right-4 text-luxury-gold/10 pointer-events-none">
                      <Sparkles size={60} />
                    </div>

                    <p className="text-sm italic font-serif text-white/90 leading-relaxed font-light mt-4">
                      "{adviceResult.quote}"
                    </p>

                    <div className="pt-8 flex gap-4 mt-8">
                      <button
                        onClick={() => {
                          playChime(1200, 0.4);
                          // Smooth scroll user to configuration section
                          document.getElementById('configurator-section')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="luxury-btn flex-1 text-[0.6rem] text-center"
                      >
                        Load to Customizer
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
