import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';
import CanvasShirt from '../components/CanvasShirt';

const STORY_STEPS = [
  {
    title: "The Raw Harvest",
    subtitle: "Giza Cotton",
    desc: "Planted in the fertile delta of the Nile. Harvested entirely by hand under pristine conditions to preserve the length of the extra-long staple fiber, ensuring incomparable strength and softness.",
    visual: "cotton"
  },
  {
    title: "The Golden Thread",
    subtitle: "Spinning 180s Two-Ply",
    desc: "The raw fiber is meticulously combed, then spun into two-ply micro-threads of 180s thickness. Spun so fine that a single shirt contains over 80 kilometers of pure yarn.",
    visual: "thread"
  },
  {
    title: "The Royal Weave",
    subtitle: "Jacquard & Twill",
    desc: "Intricately woven in historical mills in Biella. The vertical warp and horizontal weft interlock under precise tension, creating a fabric that breathes like air yet retains formal architecture.",
    visual: "weave"
  },
  {
    title: "Master Tailoring",
    subtitle: "Couture Craftsmanship",
    desc: "Each piece is individually hand-cut. Collar pieces are pressed over heavy brass forms to create the signature high collar roll. Every button is cross-stitched using traditional silk thread.",
    visual: "tailor"
  },
  {
    title: "The Finished Piece",
    subtitle: "Sovereign Wear",
    desc: "The culmination of 120 hours of design and master tailor execution. A second skin that communicates power, poise, and ultimate confidence without a single spoken word.",
    visual: "shirt"
  }
];

// Interactive Cotton Particle Cloud
function CottonParticles() {
  const pointsRef = useRef();
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.03) * 0.1;
    }
  });
  
  const count = 150;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#F5EFE6"
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.7}
      />
    </points>
  );
}

// Glowing Thread Spline Lines
function ThreadSpline() {
  const lineRef = useRef();
  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      lineRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.15;
    }
  });

  const curvePoints = [];
  for (let i = 0; i < 20; i++) {
    curvePoints.push(
      new THREE.Vector3(
        Math.sin(i * 0.5) * 0.7,
        i * 0.15 - 1.5,
        Math.cos(i * 0.5) * 0.7
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const points = curve.getPoints(100);
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

  return (
    <group ref={lineRef}>
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#C5A880" linewidth={2} />
      </line>
      {/* Halo point lights */}
      <pointLight position={[0, 0, 0.5]} color="#C5A880" intensity={2} distance={2} />
    </group>
  );
}

// Interlocking Weave Grid
function WeaveGrid() {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.2;
    }
  });

  const lines = [];
  const spacing = 0.2;
  const size = 1.6;

  // Warp (vertical)
  for (let x = -size; x <= size; x += spacing) {
    const pts = [new THREE.Vector3(x, -size, 0), new THREE.Vector3(x, size, 0)];
    lines.push(<line key={`v-${x}`} geometry={new THREE.BufferGeometry().setFromPoints(pts)}><lineBasicMaterial color="#8F7142" opacity={0.5} transparent /></line>);
  }
  // Weft (horizontal)
  for (let y = -size; y <= size; y += spacing) {
    const pts = [new THREE.Vector3(-size, y, 0.05 * Math.sin(y * 10)), new THREE.Vector3(size, y, 0.05 * Math.sin(y * 10))];
    lines.push(<line key={`h-${y}`} geometry={new THREE.BufferGeometry().setFromPoints(pts)}><lineBasicMaterial color="#C5A880" /></line>);
  }

  return <group ref={groupRef}>{lines}</group>;
}

export default function StoryScroll() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const top = -rect.top;
      const height = rect.height - window.innerHeight;
      
      let progress = 0;
      if (height > 0) {
        progress = Math.max(0, Math.min(1, top / height));
      }
      
      const step = Math.min(
        Math.floor(progress * STORY_STEPS.length),
        STORY_STEPS.length - 1
      );
      
      if (!isNaN(step) && step >= 0 && step < STORY_STEPS.length) {
        setActiveStep(step);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={containerRef} 
      id="story-section"
      className="relative h-[450vh] bg-[#050505] w-full"
    >
      {/* Sticky Content Wrapper */}
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-between overflow-hidden">
        
        {/* Left Side: Interactive Cinematic Copy */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center px-8 md:pl-20 md:pr-10 z-20 relative">
          <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-luxury-charcoal flex flex-col items-center">
            {/* Elegant Golden dot traversing along vertical line based on active step */}
            <motion.div 
              className="w-2.5 h-2.5 rounded-full bg-luxury-gold shadow-[0_0_10px_#C5A880] mt-[20vh]"
              animate={{ y: activeStep * (window.innerHeight * 0.12) }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            />
          </div>

          <div className="max-w-md">
            <span className="text-[0.65rem] tracking-[0.4em] font-sans font-semibold text-luxury-gold uppercase block mb-3">
              The Sovereign Lineage
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              >
                <span className="text-xs tracking-[0.2em] font-sans text-white/40 block uppercase mb-1">
                  Stage 0{activeStep + 1}
                </span>
                
                <h3 className="text-3xl md:text-5xl font-serif text-white tracking-wide mb-2">
                  {STORY_STEPS[activeStep].title}
                </h3>
                
                <h5 className="text-[0.7rem] md:text-xs font-sans tracking-[0.25em] text-luxury-lightgold uppercase font-bold block mb-6">
                  {STORY_STEPS[activeStep].subtitle}
                </h5>

                <p className="text-xs md:text-sm text-luxury-lightgray font-sans font-light leading-relaxed mb-8 tracking-wide">
                  {STORY_STEPS[activeStep].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Stage Indicators */}
            <div className="flex gap-4 items-center">
              {STORY_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const scrollTarget = containerRef.current.offsetTop + (idx * (containerRef.current.scrollHeight / STORY_STEPS.length));
                    window.scrollTo({ top: scrollTarget + 10, behavior: 'smooth' });
                  }}
                  className={`text-[0.65rem] font-sans tracking-widest transition-all duration-300 ${
                    idx === activeStep ? 'text-luxury-gold border-b border-luxury-gold pb-0.5' : 'text-white/30 hover:text-white'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: 3D Visualization Canvas */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full relative z-10">
          <Canvas camera={{ position: [0, 0, 3], fov: 45 }} className="w-full h-full">
            <ambientLight intensity={0.2} />
            <spotLight position={[2, 3, 4]} intensity={2.0} color="#E5D5BC" />
            <pointLight position={[-2, -2, -2]} color="#C5A880" intensity={1.2} />

            <Stars radius={40} depth={20} count={100} factor={2} saturation={0.5} speed={1.0} />

            <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.2}>
              <group position={[0, 0, 0]}>
                {STORY_STEPS[activeStep].visual === "cotton" && <CottonParticles />}
                {STORY_STEPS[activeStep].visual === "thread" && <ThreadSpline />}
                {STORY_STEPS[activeStep].visual === "weave" && <WeaveGrid />}
                {STORY_STEPS[activeStep].visual === "tailor" && (
                  <CanvasShirt
                    color="#FFFFFF"
                    fabric="linen"
                    collarStyle="classic"
                    cuffStyle="barrel"
                    buttonMaterial="pearl"
                    pocket={false}
                    wireframe={true}
                  />
                )}
                {STORY_STEPS[activeStep].visual === "shirt" && (
                  <CanvasShirt
                    color="#C5A880"
                    fabric="silk"
                    collarStyle="spread"
                    cuffStyle="french"
                    buttonMaterial="gold"
                    pocket={true}
                  />
                )}
              </group>
            </Float>

            <fog attach="fog" args={['#050505', 1.5, 4.5]} />
          </Canvas>

          {/* Luxury visual vignette card overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none md:bg-gradient-to-r md:from-black md:via-transparent md:to-transparent" />
        </div>
      </div>
    </div>
  );
}
