import React, { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import CanvasShirt from '../components/CanvasShirt';
import { ChevronDown, Sparkles } from 'lucide-react';

export default function Hero() {
  const { playWhoosh } = useAudio();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Normalize coordinates from -1 to 1
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setMousePos({ x, y });
  };

  const handleScrollDown = () => {
    playWhoosh();
    const configSection = document.getElementById('configurator-section');
    if (configSection) {
      configSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sentence = "NOT JUST A SHIRT. IT IS CONFIDENCE.";
  const words = sentence.split(" ");

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden flex flex-col justify-between py-12 px-6 md:px-12 bg-black select-none"
    >
      {/* Dynamic luxury gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,168,128,0.06),transparent_60%)] pointer-events-none" />

      {/* BRAND HEADER */}
      <header className="w-full flex justify-between items-center z-20">
        <motion.div 
          className="flex flex-col cursor-pointer"
          onDoubleClick={() => {
            const event = new CustomEvent('unlock-luxury-achievement', {
              detail: { id: 'gold_mode', title: 'ICC Gold Mode', desc: 'Activated hidden royal golden lighting across the workshop.' }
            });
            window.dispatchEvent(event);
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="font-serif text-xl tracking-[0.25em] text-white">ICC</span>
          <span className="text-[0.55rem] tracking-[0.35em] text-luxury-gold uppercase">Haute Couture</span>
        </motion.div>
        
        <motion.div 
          className="hidden md:flex gap-8 text-[0.65rem] tracking-[0.25em] uppercase text-white/60 hover:text-white transition-all font-sans"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <a href="#story-section" className="hover:text-luxury-gold transition-colors">THE ORIGIN</a>
          <a href="#configurator-section" className="hover:text-luxury-gold transition-colors">TAILOR SHOP</a>
          <a href="#lab-section" className="hover:text-luxury-gold transition-colors">FABRIC LAB</a>
          <a href="#timeline-section" className="hover:text-luxury-gold transition-colors">TIMELINE</a>
        </motion.div>

        <motion.button 
          onClick={handleScrollDown}
          className="luxury-btn text-[0.65rem]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          Enter ICC
        </motion.button>
      </header>

      {/* 3D CANVAS SHIRT BACKGROUND */}
      <div className="absolute inset-0 z-10 w-full h-full">
        <Canvas
          camera={{ position: [0, 0, 3.5], fov: 50 }}
          shadows
          gl={{ antialias: true }}
        >
          {/* Ambient Lighting */}
          <ambientLight intensity={0.15} />
          
          {/* Mouse tracking dynamic spotlight */}
          <spotLight
            position={[mousePos.x * 3, mousePos.y * 3 + 2, 4]}
            angle={0.45}
            penumbra={1}
            intensity={2.8}
            color="#E5D5BC"
            castShadow
            shadow-mapSize={[2048, 2048]}
          />

          {/* Golden accent lighting */}
          <pointLight position={[-2, -1, -2]} color="#C5A880" intensity={1.5} />
          <pointLight position={[2, 2, -2]} color="#8F7142" intensity={1.0} />

          {/* Floating particle system */}
          <Stars radius={100} depth={50} count={300} factor={4} saturation={0.5} fade speed={1.5} />

          {/* Subtle cloth simulation float */}
          <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.25}>
            <group position={[0, -0.2, 0]}>
              <CanvasShirt 
                color="#FFFFFF"
                fabric="silk"
                collarStyle="spread"
                cuffStyle="french"
                buttonMaterial="pearl"
                pocket={false}
                exploded={false}
              />
            </group>
          </Float>

          {/* Fog */}
          <fog attach="fog" args={['#050505', 2.5, 5.5]} />
        </Canvas>
      </div>

      {/* MIDDLE EDITORIAL TYPOGRAPHY */}
      <div className="w-full flex flex-col items-center justify-center flex-grow z-20 text-center pointer-events-none mt-24">
        {/* Sparkle decorative */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-4 text-luxury-gold flex items-center gap-2"
        >
          <Sparkles size={14} className="animate-spin-slow" />
          <span className="text-[0.6rem] tracking-[0.4em] uppercase font-sans font-bold">The Sovereign Standard</span>
        </motion.div>

        {/* Word-by-word reveal */}
        <h2 className="text-4xl md:text-7xl font-serif tracking-wide leading-tight max-w-4xl px-4 flex flex-wrap justify-center gap-x-4 md:gap-x-6">
          {words.map((word, index) => (
            <span key={index} className="overflow-hidden inline-block py-1">
              <motion.span
                className="inline-block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.6 + index * 0.15,
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {word === "CONFIDENCE." ? (
                  <span className="gold-gradient-text italic font-normal">{word}</span>
                ) : (
                  <span className="text-white font-light">{word}</span>
                )}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          className="text-[0.7rem] md:text-[0.8rem] tracking-[0.25em] text-white/50 max-w-md mt-6 uppercase leading-relaxed font-sans"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.5 }}
        >
          Crafted from elite Egyptian cotton and mother-of-pearl. An experience of absolute fit.
        </motion.p>
      </div>

      {/* BOTTOM ACTION BUTTONS */}
      <div className="w-full flex flex-col items-center justify-end z-20 gap-4">
        <div className="flex gap-4 md:gap-8 pointer-events-auto">
          <motion.button
            onClick={handleScrollDown}
            className="luxury-btn px-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 1 }}
          >
            Start Tailoring
          </motion.button>
          
          <motion.button
            onClick={() => {
              playWhoosh();
              document.getElementById('story-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-10 py-3.5 border border-white/10 text-white/70 text-xs font-semibold tracking-[0.2em] uppercase hover:border-white hover:text-white transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 1 }}
          >
            Our Origin
          </motion.button>
        </div>

        {/* Floating Scroll Down Indicator */}
        <motion.div 
          onClick={handleScrollDown}
          className="mt-8 text-luxury-gold/50 hover:text-luxury-gold cursor-pointer flex flex-col items-center gap-1.5 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <span className="text-[0.55rem] tracking-[0.3em] uppercase">Scroll to Craft</span>
          <ChevronDown size={14} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
