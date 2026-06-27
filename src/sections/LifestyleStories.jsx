import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { Sparkles, Scale, Info, Check, Quote } from 'lucide-react';

const LIFESTYLES = [
  {
    id: 'vc',
    name: 'Julian Sterling',
    role: 'Venture Capital Partner',
    quote: "ICC linen is my absolute uniform for Monaco summits. I fly twelve hours and step out creased yet looking remarkably styled. It conveys respect without stiffness.",
    bgImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tech',
    name: 'Helena Thorne',
    role: 'Artificial Intelligence Founder',
    quote: "Stitching is flawless. In tech, details are everything. Wearing Giza 180s twill under stage lights during a product keynote gives me a mental armor of readiness.",
    bgImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600'
  }
];

export default function LifestyleStories() {
  const { playChime, playWhoosh } = useAudio();
  
  // Testimonial states
  const [activeStory, setActiveStory] = useState(LIFESTYLES[0]);

  // Measurement simulator states
  const [heightVal, setHeightVal] = useState(70); // inches (5'10")
  const [weightVal, setWeightVal] = useState(175); // lbs
  const [bodyShape, setBodyShape] = useState('athletic'); // slim, athletic, broad

  const triggerMeasurementChange = () => {
    playChime(1000, 0.1);
  };

  // Convert height value to readable ft/in
  const formatHeight = (inches) => {
    const ft = Math.floor(inches / 12);
    const inc = inches % 12;
    return `${ft}'${inc}"`;
  };

  // Calculate dynamic dimensions of the shirt mockup SVG based on inputs
  const getMockupDimensions = () => {
    // base dimensions
    let torsoWidth = 60;
    let torsoHeight = 110;
    let sleeveLength = 40;
    let collarWidth = 24;

    // adjust height impact
    torsoHeight += (heightVal - 70) * 2.5;
    sleeveLength += (heightVal - 70) * 1.2;

    // adjust weight impact
    torsoWidth += (weightVal - 175) * 0.25;
    collarWidth += (weightVal - 175) * 0.05;

    // adjust body shape
    if (bodyShape === 'slim') {
      torsoWidth -= 8;
    } else if (bodyShape === 'broad') {
      torsoWidth += 12;
      collarWidth += 3;
    }

    return { torsoWidth, torsoHeight, sleeveLength, collarWidth };
  };

  const { torsoWidth, torsoHeight, sleeveLength, collarWidth } = getMockupDimensions();

  return (
    <section 
      id="lifestyle-section"
      className="py-24 px-6 md:px-12 bg-[#050505] w-full min-h-screen relative overflow-hidden flex flex-col justify-center border-t border-luxury-charcoal"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(197,168,128,0.03),transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
        
        {/* LEFT COLUMN: LIFESTYLE TESTIMONIAL STORIES */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-luxury-gold animate-spin-slow" />
              <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase">Brand Testimonials</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
              ICC Lifestyles
            </h2>
            <p className="text-xs md:text-sm text-white/50 max-w-md font-sans mt-3 tracking-wider leading-relaxed mb-12">
              Witness the journeys of visionaries and leaders who adopt the ICC standard for high-stakes environments.
            </p>

            {/* EXPANDING STORY CARD */}
            <div className="glass-panel p-6 border-luxury-gold/15 mb-8 relative">
              <div className="absolute top-4 right-4 text-luxury-gold/20">
                <Quote size={40} />
              </div>

              <div className="flex gap-4 items-center mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-luxury-gold/30">
                  <img src={activeStory.bgImage} alt={activeStory.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-base font-serif text-white font-semibold">{activeStory.name}</h4>
                  <span className="text-[0.55rem] tracking-[0.2em] font-sans text-luxury-gold uppercase block mt-0.5">{activeStory.role}</span>
                </div>
              </div>

              <p className="text-xs md:text-sm text-luxury-lightgray leading-relaxed italic font-sans font-light">
                "{activeStory.quote}"
              </p>
            </div>
          </div>

          {/* Selector Toggles */}
          <div className="flex gap-4">
            {LIFESTYLES.map((story) => (
              <button
                key={story.id}
                onClick={() => { playWhoosh(); setActiveStory(story); }}
                className={`py-2.5 px-4 text-[0.6rem] font-sans tracking-[0.2em] uppercase border transition-colors ${
                  activeStory.id === story.id ? 'border-luxury-gold text-white bg-luxury-gold/10' : 'border-white/10 text-white/40 hover:border-white/20'
                }`}
              >
                {story.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE MEASUREMENT SIMULATOR */}
        <div className="glass-panel-gold border-luxury-gold/15 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-[0.65rem] tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase flex items-center gap-1.5">
                <Scale size={12} /> Fit Architect
              </span>
              <span className="text-[0.55rem] tracking-[0.2em] text-white/40 uppercase font-sans">Simulated Proportions</span>
            </div>

            {/* ADJUSTMENT SLIDERS */}
            <div className="space-y-6 mb-10">
              {/* Height */}
              <div>
                <div className="flex justify-between text-xs tracking-wider mb-2 font-sans">
                  <span className="text-white/50">Stature (Height)</span>
                  <span className="text-luxury-gold font-bold">{formatHeight(heightVal)}</span>
                </div>
                <input
                  type="range"
                  min="66" // 5'6"
                  max="76" // 6'4"
                  value={heightVal}
                  onChange={(e) => { setHeightVal(parseInt(e.target.value)); triggerMeasurementChange(); }}
                  className="w-full accent-luxury-gold cursor-pointer bg-luxury-charcoal"
                />
              </div>

              {/* Weight */}
              <div>
                <div className="flex justify-between text-xs tracking-wider mb-2 font-sans">
                  <span className="text-white/50">Mass (Weight)</span>
                  <span className="text-luxury-gold font-bold">{weightVal} lbs</span>
                </div>
                <input
                  type="range"
                  min="130"
                  max="240"
                  value={weightVal}
                  onChange={(e) => { setWeightVal(parseInt(e.target.value)); triggerMeasurementChange(); }}
                  className="w-full accent-luxury-gold cursor-pointer bg-luxury-charcoal"
                />
              </div>

              {/* Body Shape Toggles */}
              <div>
                <span className="text-[0.6rem] tracking-[0.2em] text-white/40 font-bold uppercase block mb-3 font-sans">Body Frame Structure</span>
                <div className="grid grid-cols-3 gap-2">
                  {['slim', 'athletic', 'broad'].map((shape) => (
                    <button
                      key={shape}
                      onClick={() => { setBodyShape(shape); triggerMeasurementChange(); }}
                      className={`py-2 text-[0.65rem] font-sans tracking-widest uppercase border transition-colors ${
                        bodyShape === shape ? 'border-luxury-gold text-white bg-luxury-gold/5' : 'border-white/10 text-white/40 hover:border-white/20'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* REALTIME SHIRT SILHOUETTE SVG PREVIEW */}
            <div className="bg-black/60 border border-white/5 w-full h-[200px] flex items-center justify-center relative overflow-hidden">
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full text-luxury-gold transition-all duration-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Dynamic Torso (centered around x=100, y=100) */}
                <path
                  d={`
                    M ${100 - collarWidth/2} 35 
                    L ${100 - torsoWidth/2} 45 
                    L ${100 - torsoWidth/2 - sleeveLength/2.5} ${45 + sleeveLength/1.5}
                    L ${100 - torsoWidth/2 - sleeveLength/2.5 + 8} ${45 + sleeveLength/1.5 + 4}
                    L ${100 - torsoWidth/2.3} 65
                    L ${100 - torsoWidth/2.5} ${55 + torsoHeight/1.5}
                    L ${100 + torsoWidth/2.5} ${55 + torsoHeight/1.5}
                    L ${100 + torsoWidth/2.3} 65
                    L ${100 + torsoWidth/2 - sleeveLength/2.5 - 8} ${45 + sleeveLength/1.5 + 4}
                    L ${100 + torsoWidth/2 - sleeveLength/2.5} ${45 + sleeveLength/1.5}
                    L ${100 + torsoWidth/2} 45
                    L ${100 + collarWidth/2} 35
                    Z
                  `}
                />
                
                {/* Collar */}
                <path d={`M ${100 - collarWidth/2} 35 C 100 45, 100 45, ${100 + collarWidth/2} 35`} />
                {/* Center Placket */}
                <line x1="100" y1="40" x2="100" y2={50 + torsoHeight/1.5} />
              </svg>

              <div className="absolute top-2 left-2 text-[0.55rem] text-white/35 font-mono uppercase tracking-widest">
                Torso Scale: {Math.round(torsoWidth)}mm
              </div>
              <div className="absolute bottom-2 right-2 text-[0.55rem] text-white/35 font-mono uppercase tracking-widest">
                Hem Line: {Math.round(torsoHeight)}cm
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-luxury-charcoal flex justify-between items-center mt-6">
            <span className="text-[0.6rem] tracking-[0.2em] uppercase text-white/40 font-sans flex items-center gap-1.5">
              <Info size={10} /> Precision Ratio: {bodyShape === 'slim' ? '0.85 (Tapered)' : bodyShape === 'broad' ? '1.18 (Classic)' : '1.02 (Athletic)'}
            </span>
            <button
              onClick={() => {
                playChime(1100, 0.4);
                // Trigger achievement
                const event = new CustomEvent('unlock-luxury-achievement', {
                  detail: { id: 'measurements', title: 'The Fit Guru', desc: 'Customized sizing dimensions using the interactive fit proportion engine.' }
                });
                window.dispatchEvent(event);
                alert(`Fit Settings Saved:\n\nHeight: ${formatHeight(heightVal)}\nWeight: ${weightVal} lbs\nFit: ${bodyShape.toUpperCase()}\n\nApplied silhouette values to tailoring workshop.`);
              }}
              className="px-4 py-2 border border-luxury-gold/40 text-luxury-lightgold hover:border-luxury-gold hover:text-white transition-colors text-[0.6rem] uppercase tracking-[0.15em] font-sans"
            >
              Apply to Fit profile
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
