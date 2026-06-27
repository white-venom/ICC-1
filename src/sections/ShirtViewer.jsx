import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import CanvasShirt from '../components/CanvasShirt';
import { Sliders, Check, Eye, HelpCircle, Sparkles } from 'lucide-react';

const FABRICS = [
  { id: 'silk', name: 'Midnight Silk', desc: 'Slightly reflective, extremely soft luxury drape.' },
  { id: 'cotton', name: 'Egyptian Cotton', desc: 'Crisp, lightweight, classic formal matte look.' },
  { id: 'linen', name: 'Imperial Linen', desc: 'Textured, highly breathable organic weave.' }
];

const COLORS = [
  { hex: '#FFFFFF', name: 'Pearl White' },
  { hex: '#1C1C1E', name: 'Obsidian Black' },
  { hex: '#C5A880', name: 'ICC Gold' },
  { hex: '#1D2A44', name: 'Midnight Navy' },
  { hex: '#58111A', name: 'Royal Burgundy' }
];

const COLLARS = [
  { id: 'classic', name: 'Classic Point', desc: 'Standard sharp point collar.' },
  { id: 'spread', name: 'Windsor Spread', desc: 'Wider angles for full tie knots.' },
  { id: 'cutaway', name: 'Cutaway Italian', desc: 'Extreme spread for contemporary luxury.' }
];

const CUFFS = [
  { id: 'barrel', name: 'Royal Barrel', desc: 'Classic single button round cuff.' },
  { id: 'french', name: 'Double French', desc: 'Folded fabric requiring luxury cufflinks.' }
];

const BUTTONS = [
  { id: 'pearl', name: 'Mother of Pearl', desc: 'Shimmering natural iridescence.' },
  { id: 'gold', name: '18K Satin Gold', desc: 'Polished warm metallic luxury.' },
  { id: 'obsidian', name: 'Polished Obsidian', desc: 'Sleek black mineral stone.' }
];

export default function ShirtViewer() {
  const { playWhoosh, playChime } = useAudio();
  
  // Customization State
  const [selectedFabric, setSelectedFabric] = useState('silk');
  const [selectedColor, setSelectedColor] = useState('#FFFFFF');
  const [selectedCollar, setSelectedCollar] = useState('spread');
  const [selectedCuff, setSelectedCuff] = useState('french');
  const [selectedButton, setSelectedButton] = useState('pearl');
  const [hasPocket, setHasPocket] = useState(false);
  const [isExploded, setIsExploded] = useState(false);
  const [isWireframe, setIsWireframe] = useState(false);
  const [monogram, setMonogram] = useState('');
  const [monogramPos, setMonogramPos] = useState('cuff');

  // Active configuration section index
  const [activePanel, setActivePanel] = useState('fabric');

  const triggerConfigChange = () => {
    playChime(1100, 0.2); // short click feedback
  };

  const handleMonogramChange = (e) => {
    const text = e.target.value.substring(0, 3).toUpperCase();
    setMonogram(text);
    if (text.length === 3) {
      // Trigger achievement
      const event = new CustomEvent('unlock-luxury-achievement', {
        detail: { id: 'monogram', title: 'The Bespoke Sigil', desc: 'Stitched your personalized initials onto the fabric cuff.' }
      });
      window.dispatchEvent(event);
    }
  };

  const toggleExploded = () => {
    playWhoosh();
    setIsExploded(!isExploded);
    if (!isExploded) {
      const event = new CustomEvent('unlock-luxury-achievement', {
        detail: { id: 'exploded', title: 'The Architect', desc: 'Analyzed the internal construction of a hand-tailored shirt.' }
      });
      window.dispatchEvent(event);
    }
  };

  const toggleWireframe = () => {
    playWhoosh();
    setIsWireframe(!isWireframe);
  };

  return (
    <section 
      id="configurator-section"
      className="min-h-screen w-full bg-[#080808] flex flex-col md:flex-row relative border-t border-luxury-charcoal"
    >
      {/* Visual background luxury radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(197,168,128,0.03),transparent_50%)] pointer-events-none" />

      {/* LEFT: 3D VIEWPORT CANVAS */}
      <div className="w-full md:w-3/5 h-[50vh] md:h-screen relative flex flex-col justify-between p-6">
        
        {/* Top bar indicators */}
        <div className="absolute top-6 left-6 z-20 flex gap-4 pointer-events-auto">
          <button
            onClick={toggleExploded}
            className={`px-4 py-2 text-[0.65rem] tracking-[0.2em] uppercase transition-all duration-300 font-sans border ${
              isExploded ? 'border-luxury-gold bg-luxury-gold/15 text-white' : 'border-white/10 text-white/50 hover:border-white/30'
            }`}
          >
            Explode View
          </button>
          
          <button
            onClick={toggleWireframe}
            className={`px-4 py-2 text-[0.65rem] tracking-[0.2em] uppercase transition-all duration-300 font-sans border ${
              isWireframe ? 'border-luxury-gold bg-luxury-gold/15 text-white' : 'border-white/10 text-white/50 hover:border-white/30'
            }`}
          >
            Wireframe
          </button>
        </div>

        {/* Floating Instruction */}
        <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
          <span className="text-[0.55rem] tracking-[0.3em] text-white/40 uppercase block">
            Drag to Rotate • Scroll to Zoom
          </span>
        </div>

        {/* 3D CANVAS */}
        <div className="w-full h-full cursor-grab active:cursor-grabbing">
          <Canvas
            camera={{ position: [0, 0, 3.2], fov: 45 }}
            shadows
            gl={{ antialias: true }}
          >
            <ambientLight intensity={0.25} />
            <spotLight 
              position={[5, 5, 5]} 
              intensity={2.2} 
              color="#E5D5BC" 
              castShadow 
              shadow-mapSize={[2048, 2048]} 
            />
            <spotLight 
              position={[-5, 5, -5]} 
              intensity={1.0} 
              color="#FFFFFF" 
            />
            <pointLight position={[0, -2, 2]} color="#C5A880" intensity={1.5} />

            <CanvasShirt
              color={selectedColor}
              fabric={selectedFabric}
              collarStyle={selectedCollar}
              cuffStyle={selectedCuff}
              buttonMaterial={selectedButton}
              pocket={hasPocket}
              exploded={isExploded}
              wireframe={isWireframe}
              monogramText={monogram}
              monogramPos={monogramPos}
            />

            <OrbitControls
              enableDamping
              dampingFactor={0.05}
              minDistance={1.5}
              maxDistance={5.0}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 3}
            />
          </Canvas>
        </div>
      </div>

      {/* RIGHT: CONFIGURATOR CONTROLS */}
      <div className="w-full md:w-2/5 border-t md:border-t-0 md:border-l border-luxury-charcoal bg-black/90 backdrop-blur-xl p-6 md:p-12 z-20 flex flex-col justify-between">
        
        <div>
          {/* Header */}
          <div className="mb-8">
            <span className="text-[0.65rem] tracking-[0.3em] font-sans font-bold text-luxury-gold uppercase block mb-1">
              Interactive ICC Studio
            </span>
            <h3 className="text-3xl font-serif text-white tracking-wide">
              Bespoke Suite
            </h3>
            <p className="text-[0.7rem] text-white/50 tracking-wider font-sans mt-2">
              Select details of weave, collars, and monograms. Updates are mapped in real-time.
            </p>
          </div>

          {/* Config Menu Tabs */}
          <div className="flex border-b border-luxury-charcoal pb-3 gap-6 mb-8 overflow-x-auto">
            {['fabric', 'collar', 'cuff', 'monogram'].map((tab) => (
              <button
                key={tab}
                onClick={() => { playChime(900, 0.2); setActivePanel(tab); }}
                className={`text-[0.65rem] tracking-[0.25em] uppercase font-sans font-semibold transition-colors pb-1 shrink-0 ${
                  activePanel === tab ? 'text-luxury-gold border-b-2 border-luxury-gold' : 'text-white/40 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Panes */}
          <div className="min-h-[250px]">
            <AnimatePresence mode="wait">
              {activePanel === 'fabric' && (
                <motion.div
                  key="fabric"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Select Color */}
                  <div>
                    <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                      Sovereign Palette
                    </h5>
                    <div className="flex gap-4">
                      {COLORS.map((col) => (
                        <button
                          key={col.hex}
                          onClick={() => { setSelectedColor(col.hex); triggerConfigChange(); }}
                          className={`w-9 h-9 rounded-full relative border transition-all duration-300 ${
                            selectedColor === col.hex ? 'border-luxury-gold scale-110 shadow-[0_0_10px_rgba(197,168,128,0.5)]' : 'border-white/10 hover:border-white/40'
                          }`}
                          style={{ backgroundColor: col.hex }}
                          title={col.name}
                        >
                          {selectedColor === col.hex && (
                            <Check size={14} className={`absolute inset-0 m-auto ${col.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Material */}
                  <div>
                    <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                      Tailored Fiber
                    </h5>
                    <div className="grid grid-cols-1 gap-3">
                      {FABRICS.map((fab) => (
                        <button
                          key={fab.id}
                          onClick={() => { setSelectedFabric(fab.id); triggerConfigChange(); }}
                          className={`flex justify-between items-center text-left p-4 border transition-all duration-300 ${
                            selectedFabric === fab.id ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-transparent hover:border-white/20'
                          }`}
                        >
                          <div>
                            <span className="text-xs font-serif font-semibold text-white block">{fab.name}</span>
                            <span className="text-[0.65rem] text-white/50 font-sans mt-1 block leading-relaxed">{fab.desc}</span>
                          </div>
                          {selectedFabric === fab.id && <div className="w-2 h-2 rounded-full bg-luxury-gold" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activePanel === 'collar' && (
                <motion.div
                  key="collar"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                    Collar Form
                  </h5>
                  <div className="grid grid-cols-1 gap-3">
                    {COLLARS.map((col) => (
                      <button
                        key={col.id}
                        onClick={() => { setSelectedCollar(col.id); triggerConfigChange(); }}
                        className={`flex justify-between items-center text-left p-4 border transition-all duration-300 ${
                          selectedCollar === col.id ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-transparent hover:border-white/20'
                        }`}
                      >
                        <div>
                          <span className="text-xs font-serif font-semibold text-white block">{col.name}</span>
                          <span className="text-[0.65rem] text-white/50 font-sans mt-1 block leading-relaxed">{col.desc}</span>
                        </div>
                        {selectedCollar === col.id && <div className="w-2 h-2 rounded-full bg-luxury-gold" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {activePanel === 'cuff' && (
                <motion.div
                  key="cuff"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Sleeve Cuffs */}
                  <div>
                    <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                      Cuff Style
                    </h5>
                    <div className="grid grid-cols-1 gap-3">
                      {CUFFS.map((cuf) => (
                        <button
                          key={cuf.id}
                          onClick={() => { setSelectedCuff(cuf.id); triggerConfigChange(); }}
                          className={`flex justify-between items-center text-left p-4 border transition-all duration-300 ${
                            selectedCuff === cuf.id ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-transparent hover:border-white/20'
                          }`}
                        >
                          <div>
                            <span className="text-xs font-serif font-semibold text-white block">{cuf.name}</span>
                            <span className="text-[0.65rem] text-white/50 font-sans mt-1 block leading-relaxed">{cuf.desc}</span>
                          </div>
                          {selectedCuff === cuf.id && <div className="w-2 h-2 rounded-full bg-luxury-gold" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div>
                    <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                      Sartorial Buttons
                    </h5>
                    <div className="grid grid-cols-1 gap-3">
                      {BUTTONS.map((btn) => (
                        <button
                          key={btn.id}
                          onClick={() => { setSelectedButton(btn.id); triggerConfigChange(); }}
                          className={`flex justify-between items-center text-left p-4 border transition-all duration-300 ${
                            selectedButton === btn.id ? 'border-luxury-gold bg-luxury-gold/5' : 'border-white/10 bg-transparent hover:border-white/20'
                          }`}
                        >
                          <div>
                            <span className="text-xs font-serif font-semibold text-white block">{btn.name}</span>
                            <span className="text-[0.65rem] text-white/50 font-sans mt-1 block leading-relaxed">{btn.desc}</span>
                          </div>
                          {selectedButton === btn.id && <div className="w-2 h-2 rounded-full bg-luxury-gold" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activePanel === 'monogram' && (
                <motion.div
                  key="monogram"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Monogram Input */}
                  <div>
                    <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                      Tailored Stitch Initials
                    </h5>
                    <input
                      type="text"
                      value={monogram}
                      onChange={handleMonogramChange}
                      placeholder="E.G. CEO"
                      className="w-full bg-[#0e0e0e] border border-white/15 px-4 py-3 text-sm text-white tracking-widest focus:outline-none focus:border-luxury-gold placeholder-white/25 rounded-none font-serif uppercase"
                    />
                    <span className="text-[0.55rem] text-white/40 tracking-wider font-sans mt-2 block">
                      Maximum 3 letters. Projected onto cuff or chest pocket in gold thread.
                    </span>
                  </div>

                  {/* Monogram Position */}
                  <div>
                    <h5 className="text-[0.65rem] tracking-[0.25em] text-white/40 font-bold uppercase mb-4">
                      Placement Vector
                    </h5>
                    <div className="flex gap-4">
                      {['cuff', 'pocket'].map((pos) => (
                        <button
                          key={pos}
                          onClick={() => { setMonogramPos(pos); triggerConfigChange(); }}
                          className={`flex-1 py-3 text-[0.65rem] font-sans tracking-[0.2em] font-semibold border transition-all ${
                            monogramPos === pos ? 'border-luxury-gold bg-luxury-gold/5 text-white' : 'border-white/10 text-white/40 hover:border-white/20'
                          }`}
                        >
                          {pos === 'cuff' ? 'Left Wrist Cuff' : 'Left Pocket'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pocket Toggle */}
                  <div className="pt-4 border-t border-luxury-charcoal flex justify-between items-center">
                    <div>
                      <span className="text-xs font-serif text-white font-semibold">Chest Pocket Accent</span>
                      <span className="text-[0.65rem] text-white/40 font-sans block mt-1">Stitch a structural pocket on the left side.</span>
                    </div>
                    <button
                      onClick={() => { setHasPocket(!hasPocket); triggerConfigChange(); }}
                      className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                        hasPocket ? 'bg-luxury-gold' : 'bg-luxury-charcoal'
                      }`}
                    >
                      <motion.div
                        className="w-5 h-5 rounded-full bg-white absolute top-0.5"
                        animate={{ left: hasPocket ? '26px' : '2px' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Total / Action */}
        <div className="pt-8 border-t border-luxury-charcoal mt-8 flex justify-between items-center">
          <div>
            <span className="text-[0.55rem] tracking-[0.25em] text-white/40 uppercase block">Configured Price</span>
            <span className="text-lg font-serif text-white tracking-widest block mt-0.5">$385.00</span>
          </div>
          <button 
            onClick={() => {
              playChime(1300, 0.8);
              const event = new CustomEvent('unlock-luxury-achievement', {
                detail: { id: 'custom_order', title: 'The Bespoke Client', desc: 'Saved your luxury shirt configuration details.' }
              });
              window.dispatchEvent(event);
            }}
            className="luxury-btn px-8 text-[0.6rem]"
          >
            Save Blueprint
          </button>
        </div>

      </div>
    </section>
  );
}
