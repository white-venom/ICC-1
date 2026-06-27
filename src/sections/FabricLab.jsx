import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { Sparkles, ArrowRight, Eye, Check } from 'lucide-react';

const LAB_FABRICS = [
  {
    id: 'giza',
    name: 'Giza 45 Gold',
    origin: 'Nile Delta, Egypt',
    type: 'Extra-Long Staple Cotton',
    threadCount: 220,
    breathability: 96,
    softness: 98,
    stretch: 15,
    rating: 9.9,
    description: 'The queen of Egyptian cottons, harvested exclusively by hand. Spun into ultra-thin fibers, providing a silk-like touch and robust natural resistance to creases.',
    hue: '#f7f4ed',
    weavePattern: 'twill'
  },
  {
    id: 'sea-island',
    name: 'Sea Island Platinum',
    origin: 'Caribbean Islands',
    type: 'Organic Rare Staple Cotton',
    threadCount: 200,
    breathability: 98,
    softness: 99,
    stretch: 20,
    rating: 10.0,
    description: 'Accounting for less than 0.004% of global cotton production. It possesses an extraordinary fiber length, giving it a cachet similar to cashmere.',
    hue: '#e7e5e0',
    weavePattern: 'oxford'
  },
  {
    id: 'mulberry',
    name: 'Mulberry Royal Silk',
    origin: 'Hangzhou, China',
    type: '100% Pure Mulberry Silk',
    threadCount: 300,
    breathability: 85,
    softness: 100,
    stretch: 40,
    rating: 9.8,
    description: 'Spun from the finest silkworm cocoons. Yields a delicate luxury shimmer and temperature-regulating structure that fits the body like liquid water.',
    hue: '#fffbf2',
    weavePattern: 'satin'
  }
];

// Interactive Microscopic Weave Visualizer using HTML5 Canvas
function MicroscopicWeave({ activeFabric, mouseX, mouseY }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Draw microscopic threads
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, w, h);

    // Magnifier center circle
    const cx = mouseX || w / 2;
    const cy = mouseY || h / 2;

    const patternType = activeFabric.weavePattern;
    const threadColor = activeFabric.id === 'mulberry' ? '#dfd6c5' : '#cbb295';
    
    // Draw weaving lines based on pattern
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#222222';
    
    // Background weave structure
    for (let i = 0; i < w; i += 8) {
      // vertical warp
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.stroke();

      // horizontal weft
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(w, i);
      ctx.stroke();
    }

    // Interactive magnifying lens rendering
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 75, 0, Math.PI * 2);
    ctx.clip();

    // Zoomed background in circle
    ctx.fillStyle = '#111111';
    ctx.fillRect(cx - 80, cy - 80, 160, 160);

    const zoomSpacing = 16;
    ctx.lineWidth = 3.5;
    
    // Draw magnified interlacing threads
    if (patternType === 'twill') {
      // Twill has diagonal ridges
      ctx.strokeStyle = threadColor;
      for (let x = cx - 100; x < cx + 100; x += zoomSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 100);
        ctx.lineTo(x + 100, cy + 100);
        ctx.stroke();
      }
      ctx.strokeStyle = '#8f7142';
      for (let y = cy - 100; y < cy + 100; y += zoomSpacing) {
        ctx.beginPath();
        ctx.moveTo(cx - 100, y);
        ctx.lineTo(cx + 100, y - 100);
        ctx.stroke();
      }
    } else if (patternType === 'satin') {
      // Satin has long floats, very smooth, glowing
      ctx.strokeStyle = '#f4f0ea';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#fffbf2';
      for (let x = cx - 100; x < cx + 100; x += zoomSpacing * 1.5) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 100);
        ctx.lineTo(x, cy + 100);
        ctx.stroke();
      }
    } else {
      // Oxford weave: basket-weave checkerboard look
      ctx.strokeStyle = threadColor;
      for (let x = cx - 100; x < cx + 100; x += zoomSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 100);
        ctx.lineTo(x, cy + 100);
        ctx.stroke();
      }
      ctx.strokeStyle = '#e5d5bc';
      for (let y = cy - 100; y < cy + 100; y += zoomSpacing) {
        ctx.beginPath();
        ctx.moveTo(cx - 100, y);
        ctx.lineTo(cx + 100, y);
        ctx.stroke();
      }
    }

    ctx.restore();

    // Draw lens border
    ctx.strokeStyle = '#C5A880';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 75, 0, Math.PI * 2);
    ctx.stroke();
    
    // Tiny center reticle
    ctx.fillStyle = '#C5A880';
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, Math.PI * 2);
    ctx.fill();

  }, [activeFabric, mouseX, mouseY]);

  return (
    <canvas 
      ref={canvasRef} 
      width={360} 
      height={260} 
      className="border border-luxury-gold/20 shadow-inner w-full h-[260px] bg-[#0a0a0a]"
    />
  );
}

export default function FabricLab() {
  const { playChime } = useAudio();
  const [activeFabric, setActiveFabric] = useState(LAB_FABRICS[0]);
  const [hoverPos, setHoverPos] = useState({ x: 180, y: 130 });
  const [compareList, setCompareList] = useState([]);

  // Log active fabric inspection duration to unlock achievement
  useEffect(() => {
    const timer = setTimeout(() => {
      const event = new CustomEvent('unlock-luxury-achievement', {
        detail: { id: 'fabric_lab', title: 'The Connoisseur', desc: 'Spent significant time inspecting the microscopic structure of luxury weaves.' }
      });
      window.dispatchEvent(event);
    }, 25000); // 25 seconds inspection

    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoverPos({ x, y });
  };

  const toggleCompare = (fab) => {
    playChime(1000, 0.3);
    setCompareList(prev => {
      if (prev.find(item => item.id === fab.id)) {
        return prev.filter(item => item.id !== fab.id);
      }
      if (prev.length >= 2) {
        return [prev[1], fab]; // Keep limit of 2 items
      }
      return [...prev, fab];
    });
  };

  return (
    <section 
      id="lab-section"
      className="py-24 px-6 md:px-12 bg-black w-full min-h-screen relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_bottom_left,rgba(197,168,128,0.04),transparent_60%)] pointer-events-none" />

      {/* SECTION HEADER */}
      <div className="max-w-4xl mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-luxury-gold" />
          <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase">Microscopic Laboratory</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
          The Fabric Laboratory
        </h2>
        <p className="text-xs md:text-sm text-white/50 max-w-xl font-sans mt-3 tracking-wider leading-relaxed">
          Hover over the diagnostic interface to inspect fibers under the microscopic lens. Compare organic indices side-by-side.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-stretch">
        
        {/* LEFT: FABRICS SELECTOR CARDS */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          {LAB_FABRICS.map((fab) => (
            <motion.div
              key={fab.id}
              onClick={() => { playChime(950, 0.25); setActiveFabric(fab); }}
              className={`p-6 cursor-pointer border relative transition-all duration-300 ${
                activeFabric.id === fab.id ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-transparent hover:border-white/30'
              }`}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[0.6rem] tracking-[0.2em] font-sans text-luxury-gold font-semibold uppercase">{fab.origin}</span>
                  <h4 className="text-xl font-serif text-white font-medium mt-1">{fab.name}</h4>
                </div>
                <span className="text-xs tracking-widest font-serif text-luxury-gold font-bold">
                  {fab.rating.toFixed(1)} / 10
                </span>
              </div>

              <p className="text-xs text-white/60 font-sans mt-3 line-clamp-2 leading-relaxed tracking-wide">
                {fab.description}
              </p>

              <div className="flex justify-between items-center mt-6 pt-4 border-t border-luxury-charcoal">
                <span className="text-[0.6rem] tracking-[0.25em] text-white/40 uppercase font-sans">
                  {fab.type}
                </span>

                <div className="flex items-center gap-4">
                  {/* Compare button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCompare(fab);
                    }}
                    className={`text-[0.6rem] tracking-[0.2em] uppercase font-sans py-1 px-3 border transition-colors ${
                      compareList.find(item => item.id === fab.id) 
                        ? 'border-luxury-gold bg-luxury-gold text-black' 
                        : 'border-white/20 text-white/50 hover:border-white'
                    }`}
                  >
                    {compareList.find(item => item.id === fab.id) ? 'Selected' : 'Compare'}
                  </button>
                  
                  <span className="text-luxury-gold text-xs flex items-center gap-1.5 font-sans font-semibold">
                    Inspect <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* RIGHT: MICROSCOPIC INSPECTION VIEWER */}
        <div className="w-full lg:w-1/2 glass-panel p-6 md:p-8 flex flex-col justify-between border-luxury-gold/15">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-[0.65rem] tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase">Diagnostic Screen</span>
              <span className="text-[0.6rem] px-2.5 py-0.5 rounded-full border border-luxury-gold/30 bg-luxury-gold/5 text-luxury-lightgold uppercase">Live Simulation</span>
            </div>

            {/* Canvas Weave with hover magnifier listener */}
            <div 
              onMouseMove={handleMouseMove}
              className="relative cursor-none overflow-hidden"
            >
              <MicroscopicWeave 
                activeFabric={activeFabric} 
                mouseX={hoverPos.x} 
                mouseY={hoverPos.y} 
              />
              <div className="absolute top-3 right-3 glass-panel px-3 py-1.5 border border-white/10 pointer-events-none">
                <span className="text-[0.55rem] tracking-[0.2em] text-white/40 uppercase font-bold">Zoom: 400x</span>
              </div>
            </div>

            {/* Fabric Details Grid */}
            <div className="mt-8 space-y-4">
              <div className="flex justify-between text-xs tracking-wider">
                <span className="text-white/50 font-sans">Thread Count (Yarn Density)</span>
                <span className="text-white font-medium">{activeFabric.threadCount}s Two-Ply</span>
              </div>
              <div className="w-full h-1 bg-luxury-charcoal rounded-full relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-luxury-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${(activeFabric.threadCount / 300) * 100}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>

              <div className="flex justify-between text-xs tracking-wider">
                <span className="text-white/50 font-sans">Breathability Index</span>
                <span className="text-white font-medium">{activeFabric.breathability}%</span>
              </div>
              <div className="w-full h-1 bg-luxury-charcoal rounded-full relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-luxury-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${activeFabric.breathability}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>

              <div className="flex justify-between text-xs tracking-wider">
                <span className="text-white/50 font-sans">Tactile Softness Rating</span>
                <span className="text-white font-medium">{activeFabric.softness}%</span>
              </div>
              <div className="w-full h-1 bg-luxury-charcoal rounded-full relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-luxury-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${activeFabric.softness}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-luxury-charcoal flex items-center justify-between">
            <span className="text-[0.65rem] tracking-[0.2em] uppercase text-white/40 font-sans">
              Currently Inspecting:
            </span>
            <span className="text-xs font-serif text-luxury-lightgold uppercase tracking-widest font-semibold">
              {activeFabric.name}
            </span>
          </div>
        </div>
      </div>

      {/* COMPARE DRAWER DRAWS UP IF ITEMS SELECT */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-[999] glass-panel border-t border-luxury-gold/30 p-6 md:px-12 flex flex-col md:flex-row gap-6 items-center justify-between"
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: 'spring', damping: 22 }}
          >
            <div className="flex items-center gap-4">
              <span className="text-[0.65rem] tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase block">Compare Matrix</span>
              <div className="flex gap-2">
                {compareList.map(item => (
                  <span key={item.id} className="text-xs px-3 py-1 bg-luxury-gold/10 border border-luxury-gold/30 text-white font-serif rounded-none flex items-center gap-2">
                    {item.name}
                    <button onClick={() => toggleCompare(item)} className="text-luxury-gold hover:text-white text-[0.65rem] font-bold">×</button>
                  </span>
                ))}
              </div>
            </div>

            {compareList.length === 2 ? (
              <div className="flex gap-8 text-xs font-sans tracking-wide">
                <div className="flex flex-col items-center">
                  <span className="text-white/40 text-[0.55rem] uppercase tracking-widest">Density Diff</span>
                  <span className="text-white font-bold mt-1">
                    {Math.abs(compareList[0].threadCount - compareList[1].threadCount)}s
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-white/40 text-[0.55rem] uppercase tracking-widest">Softness Variance</span>
                  <span className="text-white font-bold mt-1">
                    {Math.abs(compareList[0].softness - compareList[1].softness)}%
                  </span>
                </div>
                <button
                  onClick={() => {
                    playChime(1400, 0.8);
                    const event = new CustomEvent('unlock-luxury-achievement', {
                      detail: { id: 'compare_weaves', title: 'The Textile Analyst', desc: 'Conducted side-by-side analysis of rare organic tailoring weaves.' }
                    });
                    window.dispatchEvent(event);
                    alert(`Comparison Complete:\n\n${compareList[0].name} Thread: ${compareList[0].threadCount}s, Softness: ${compareList[0].softness}%\n${compareList[1].name} Thread: ${compareList[1].threadCount}s, Softness: ${compareList[1].softness}%`);
                  }}
                  className="luxury-btn px-6 py-2 text-[0.6rem]"
                >
                  Generate Report
                </button>
              </div>
            ) : (
              <span className="text-[0.65rem] text-white/50 tracking-wider font-sans">
                Select one more fabric to generate comparison report.
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
