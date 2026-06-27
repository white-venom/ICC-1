import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AudioProvider } from './components/AudioSystem';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import EasterEggs from './components/EasterEggs';

// Sections
import Hero from './sections/Hero';
import StoryScroll from './sections/StoryScroll';
import ShirtViewer from './sections/ShirtViewer';
import FabricLab from './sections/FabricLab';
import StyleAdvisor from './sections/StyleAdvisor';
import OccasionExperience from './sections/OccasionExperience';
import Timeline from './sections/Timeline';
import Lookbook from './sections/Lookbook';
import LifestyleStories from './sections/LifestyleStories';
import Footer from './sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Pause scroll while loading
    if (loading) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <AudioProvider>
      {/* Premium custom mouse interaction cursor */}
      <CustomCursor />
      
      {/* Secret achievements and Konami overlays */}
      <EasterEggs />
      
      {/* Luxury assembling loader */}
      <Loader onFinish={() => setLoading(false)} />

      {/* Main Experience Wrapper */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        <main>
          {/* Intro Hero with floating 3D shirt */}
          <Hero />
          
          {/* Camera-driven scroll storytelling */}
          <StoryScroll />
          
          {/* Customizer workspace */}
          <ShirtViewer />
          
          {/* Microscopic Weave Explorer */}
          <FabricLab />
          
          {/* AI Curator styling advisor */}
          <StyleAdvisor />
          
          {/* Vibe matching occasion triggers */}
          <OccasionExperience />
          
          {/* Horizontal lifecycle timeline */}
          <Timeline />
          
          {/* Fashion lookbook grids */}
          <Lookbook />
          
          {/* Lifestyle testimonials & Measurement silhouette */}
          <LifestyleStories />
          
          {/* Branding ending marquee footer */}
          <Footer />
        </main>
      </div>
    </AudioProvider>
  );
}
