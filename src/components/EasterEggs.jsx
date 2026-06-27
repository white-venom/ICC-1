import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Sparkles, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EasterEggs() {
  const [unlockedBadge, setUnlockedBadge] = useState(null);
  const [showKonamiOverlay, setShowKonamiOverlay] = useState(false);

  // Trigger luxury gold confetti
  const triggerGoldConfetti = () => {
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#C5A880', '#E5D5BC', '#FFFFFF', '#8F7142']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#C5A880', '#E5D5BC', '#FFFFFF', '#8F7142']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  // Check achievements and trigger them via events
  const unlockAchievement = (id, title, desc) => {
    // Check if already unlocked
    const saved = localStorage.getItem(`luxury_badge_${id}`);
    if (saved) return;

    localStorage.setItem(`luxury_badge_${id}`, 'true');
    setUnlockedBadge({ title, desc });
    triggerGoldConfetti();
    
    // Play synthesis chime if audio context is active
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.3); // G5
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.45); // C6
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.0);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.0);
    } catch (err) {
      // Audio failed, ignore
    }

    // Auto close badge notification
    setTimeout(() => {
      setUnlockedBadge(null);
    }, 6000);
  };

  useEffect(() => {
    // Listen for custom trigger achievements
    const handleAchievementUnlock = (e) => {
      const { id, title, desc } = e.detail;
      unlockAchievement(id, title, desc);
    };

    window.addEventListener('unlock-luxury-achievement', handleAchievementUnlock);

    // Konami Code sequence listener
    const konamiSequence = [
      'ArrowUp', 'ArrowUp',
      'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight',
      'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let userSequence = [];

    const handleKeyDown = (e) => {
      userSequence.push(e.key);
      userSequence = userSequence.slice(-konamiSequence.length);
      
      if (JSON.stringify(userSequence) === JSON.stringify(konamiSequence)) {
        setShowKonamiOverlay(true);
        triggerGoldConfetti();
        unlockAchievement('konami', 'The Royal Archivist', 'Unlocked the Secret Golden Ratio Chambers.');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('unlock-luxury-achievement', handleAchievementUnlock);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      {/* Achievement Unlocked Notification Toast */}
      <AnimatePresence>
        {unlockedBadge && (
          <motion.div
            className="fixed top-6 right-6 z-[999999] glass-panel-gold px-6 py-4 flex items-center gap-4 max-w-sm rounded-none border border-luxury-gold/40 shadow-[0_4px_30px_rgba(197,168,128,0.15)]"
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <div className="bg-luxury-gold/10 p-2.5 border border-luxury-gold/30 rounded-none text-luxury-gold">
              <Award size={24} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[0.6rem] tracking-[0.2em] font-sans text-luxury-gold font-bold uppercase">Achievement Unlocked</span>
                <Sparkles size={10} className="text-luxury-gold animate-bounce" />
              </div>
              <h4 className="text-sm font-serif text-white font-semibold mt-0.5">{unlockedBadge.title}</h4>
              <p className="text-[0.7rem] text-luxury-lightgray font-sans mt-0.5 tracking-wide leading-relaxed">{unlockedBadge.desc}</p>
            </div>
            <button
              onClick={() => setUnlockedBadge(null)}
              className="text-white/40 hover:text-white transition-colors p-1"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Konami Gold Chamber Overlay */}
      <AnimatePresence>
        {showKonamiOverlay && (
          <motion.div
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.1),transparent_70%)] pointer-events-none" />
            
            <motion.div
              className="w-full max-w-2xl glass-panel-gold p-8 md:p-12 relative overflow-hidden"
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ delay: 0.1, type: 'spring', damping: 20 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowKonamiOverlay(false)}
                className="absolute top-6 right-6 p-2 rounded-full border border-luxury-gold/30 hover:border-luxury-gold text-luxury-gold hover:text-white transition-all duration-300"
              >
                <X size={18} />
              </button>

              <div className="text-center">
                <span className="text-[0.65rem] tracking-[0.4em] text-luxury-gold font-bold uppercase block mb-4">THE PRIVATE ICC ARCHIVE</span>
                <h2 className="text-3xl md:text-4xl font-serif text-white tracking-wide mb-8">The Golden Ratio of Tailoring</h2>
              </div>

              <div className="space-y-6 text-sm text-luxury-lightgray leading-relaxed font-sans mt-4">
                <div className="border-l border-luxury-gold/40 pl-4 py-1">
                  <h4 className="font-serif text-white text-base mb-1">I. The Golden Stitch Proportion</h4>
                  <p>In high-end formal wear, the collar-to-shoulder ratio follows the Fibonacci Sequence (1:1.618). This geometric perfection balances neck lineaments and elongates physical presence, creating immediate subconscious confidence.</p>
                </div>
                
                <div className="border-l border-luxury-gold/40 pl-4 py-1">
                  <h4 className="font-serif text-white text-base mb-1">II. The 180s Thread Count Matrix</h4>
                  <p>True luxury weaving requires a minimum of 180 horizontal stitches per centimetre. Filaments are spun in absolute thermal isolation in northern Giza, resulting in cotton that feels like liquid cool silk on bare skin.</p>
                </div>

                <div className="border-l border-luxury-gold/40 pl-4 py-1">
                  <h4 className="font-serif text-white text-base mb-1">III. The Monogram Vector Placement</h4>
                  <p>The monogram must be positioned exactly 7.5cm above the left wrist cuff hem, or exactly 14.2cm down from the fifth buttonhole on the left front placket. Any deviation fractures the visual symmetry of tailored formal lines.</p>
                </div>
              </div>

              {/* Secret signature badge */}
              <div className="flex flex-col items-center justify-center mt-12 pt-6 border-t border-luxury-gold/10">
                <p className="text-[0.6rem] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">Authorized Access Only</p>
                <p className="text-[0.65rem] tracking-[0.15em] text-white/40 mt-1 italic font-serif">Maison ICC, London & Paris</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
