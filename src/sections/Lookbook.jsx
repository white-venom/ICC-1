import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../components/AudioSystem';
import { Sparkles, ArrowRight } from 'lucide-react';

const LOOKBOOK_ITEMS = [
  {
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    title: 'The Classicist',
    subtitle: 'Midnight Collection',
    desc: 'Structured shoulders and deep carbon hues. The definitive evening signature.'
  },
  {
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&q=80&w=800',
    title: 'Sartorial Edge',
    subtitle: 'Bespoke Windsor Line',
    desc: 'Wider spread Windsor collars stitched for formal ties and double-breasted outerwear.'
  },
  {
    image: 'https://images.unsplash.com/photo-1621072156002-e2fcc103e86e?auto=format&fit=crop&q=80&w=800',
    title: 'Riviera Cool',
    subtitle: 'Summer Weave Series',
    desc: 'Pure breathable Giza Linen that drops into soft, comfortable luxury creases.'
  }
];

export default function Lookbook() {
  const { playWhoosh } = useAudio();

  const handleLearnMore = () => {
    playWhoosh();
    // Smooth scroll down
    document.getElementById('lifestyle-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="lookbook-section"
      className="py-24 bg-black w-full min-h-screen relative overflow-hidden border-t border-luxury-charcoal"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(197,168,128,0.02),transparent_60%)] pointer-events-none" />

      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-luxury-gold" />
              <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase">Visual Editorial</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
              The Luxury Lookbook
            </h2>
          </div>
          <p className="text-xs md:text-sm text-white/50 max-w-md font-sans tracking-wider leading-relaxed">
            A visual curation of ICC formal wear captured in historic cities, showcasing fitting lines and texture outlines.
          </p>
        </div>

        {/* LOOKBOOK IMAGES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {LOOKBOOK_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              className="group flex flex-col justify-between border border-white/5 bg-[#080808] p-4 relative hover:border-luxury-gold/30 transition-all duration-500"
              whileHover={{ y: -8 }}
            >
              {/* Image Frame */}
              <div className="w-full h-[400px] overflow-hidden mb-6 relative border border-white/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>

              {/* Text Meta */}
              <div>
                <span className="text-[0.55rem] tracking-[0.25em] text-luxury-gold font-bold uppercase font-sans">
                  {item.subtitle}
                </span>
                
                <h4 className="text-xl font-serif text-white font-medium mt-1 group-hover:text-luxury-lightgold transition-colors">
                  {item.title}
                </h4>

                <p className="text-xs text-white/50 leading-relaxed font-sans mt-3 tracking-wide">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[0.6rem] tracking-[0.2em] font-sans uppercase">
                <span className="text-white/35">Available at ICC</span>
                <span className="text-luxury-gold group-hover:translate-x-1.5 transition-transform flex items-center gap-1.5 font-bold cursor-pointer">
                  Inspect Edition <ArrowRight size={10} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM CALLOUT */}
        <div className="mt-20 pt-12 border-t border-luxury-charcoal flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-xs md:text-sm font-serif italic text-white/60 tracking-wider">
            "Style is the signature of your self-sovereignty."
          </span>
          <button
            onClick={handleLearnMore}
            className="luxury-btn text-[0.6rem] px-8"
          >
            Explore Lifestyles
          </button>
        </div>
      </div>
    </section>
  );
}
