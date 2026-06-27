import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { Sparkles, ArrowRight, Instagram, Mail, ShieldAlert } from 'lucide-react';

// Spinning 3D brand logo geometry in footer
function FooterLogoModel() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Intricate interlocking ring/torus knot design */}
      <torusKnotGeometry args={[0.7, 0.22, 100, 16, 3, 4]} />
      <meshStandardMaterial 
        color="#C5A880"
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
}

export default function Footer() {
  const { playChime, playWhoosh } = useAudio();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    playChime(1400, 0.9);
    setSubscribed(true);
    setEmail('');

    // Trigger achievement
    const event = new CustomEvent('unlock-luxury-achievement', {
      detail: { id: 'newsletter', title: 'The Ambassador', desc: 'Subscribed to the private ICC runway newsletters.' }
    });
    window.dispatchEvent(event);
  };

  const handleLogoDoubleClick = () => {
    const event = new CustomEvent('unlock-luxury-achievement', {
      detail: { id: 'secret_atelier', title: 'The Sovereign Master', desc: 'Unlocked the double-click logo master achievement.' }
    });
    window.dispatchEvent(event);
  };

  return (
    <footer 
      className="bg-[#030303] text-white pt-24 pb-12 relative overflow-hidden border-t border-luxury-charcoal"
      onDoubleClick={handleLogoDoubleClick}
    >
      {/* Footer 3D background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 2.5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 2, 2]} intensity={1.5} color="#C5A880" />
          <Stars radius={50} depth={20} count={60} factor={1} saturation={0.5} speed={0.5} />
          <group position={[0, 0, 0]}>
            <FooterLogoModel />
          </group>
        </Canvas>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* UPPER ROW: NEWSLETTER & LINKS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-center">
          
          {/* Newsletter Box */}
          <div className="max-w-md">
            <span className="text-[0.6rem] tracking-[0.4em] text-luxury-gold uppercase font-bold block mb-2 font-sans">Privé Circle</span>
            <h4 className="text-2xl font-serif text-white tracking-wide mb-4">Runway Manifestos</h4>
            <p className="text-xs text-white/50 leading-relaxed font-sans mb-8 tracking-wider">
              Enter your email to receive private runway announcements, collection releases, and exclusive design invites.
            </p>

            <form onSubmit={handleSubscribeSubmit} className="relative w-full">
              <AnimatePresence mode="wait">
                {!subscribed ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex border-b border-white/20 focus-within:border-luxury-gold transition-colors pb-2"
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ENTER YOUR EMAIL"
                      className="bg-transparent text-white tracking-widest text-xs py-2 w-full focus:outline-none placeholder-white/20 font-sans uppercase"
                      required
                    />
                    <button 
                      type="submit"
                      className="text-luxury-gold hover:text-white transition-colors px-4 flex items-center"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 border border-luxury-gold/30 bg-luxury-gold/5 text-luxury-lightgold text-xs tracking-wider font-sans text-center"
                  >
                    Welcome to ICC Privé. Verification sent.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Luxury Links Map */}
          <div className="grid grid-cols-2 gap-8 text-[0.65rem] tracking-[0.25em] font-sans uppercase text-white/40">
            <div className="space-y-4">
              <h5 className="text-luxury-gold font-bold mb-6">Collections</h5>
              <p className="hover:text-white cursor-pointer transition-colors">The Regent line</p>
              <p className="hover:text-white cursor-pointer transition-colors">Summer Riviera</p>
              <p className="hover:text-white cursor-pointer transition-colors">Obsidian Noir</p>
              <p className="hover:text-white cursor-pointer transition-colors">Couture Weaves</p>
            </div>
            <div className="space-y-4">
              <h5 className="text-luxury-gold font-bold mb-6">Maison</h5>
              <p className="hover:text-white cursor-pointer transition-colors">Our Brand</p>
              <p className="hover:text-white cursor-pointer transition-colors">Sartorial Ethics</p>
              <p className="hover:text-white cursor-pointer transition-colors">Traceability</p>
              <p className="hover:text-white cursor-pointer transition-colors">Contact Suite</p>
            </div>
          </div>

        </div>

        {/* INFINITE MOVING TEXT BANNER */}
        <div className="relative border-y border-luxury-charcoal py-4 mb-16 overflow-hidden select-none z-10 w-full pointer-events-none">
          <div className="flex animate-spin-slow whitespace-nowrap gap-12 text-[0.6rem] tracking-[0.45em] text-white/20 uppercase font-sans">
            <span>ICC HAUTE COUTURE • PARIS • LONDON • MILAN • NEW YORK • TOKYO • ZURICH • BEAVER CREST</span>
            <span>ICC HAUTE COUTURE • PARIS • LONDON • MILAN • NEW YORK • TOKYO • ZURICH • BEAVER CREST</span>
          </div>
        </div>

        {/* BOTTOM METADATA & COPYRIGHT */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-luxury-charcoal pt-8 gap-6 text-[0.6rem] tracking-[0.2em] font-sans text-white/40 uppercase">
          <div className="flex items-center gap-4">
            <Instagram size={14} className="hover:text-white cursor-pointer transition-colors" />
            <Mail size={14} className="hover:text-white cursor-pointer transition-colors" />
            <span>@icccouture</span>
          </div>
          
          <div className="text-center font-serif text-[0.65rem] text-luxury-lightgold tracking-[0.2em] italic font-normal">
            "Weaving success. Designing absolute posture."
          </div>

          <div>
            <span>© {new Date().getFullYear()} ICC Couture. All Rights Reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
