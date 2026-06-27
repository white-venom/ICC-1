import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const filterRef = useRef(null);
  const gainRef = useRef(null);

  const initAudio = () => {
    if (audioCtxRef.current) return;
    
    // Create Audio Context
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Create low luxury ambient hum synthesizer
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(65.41, ctx.currentTime); // C2 note - low luxury warm hum
    
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(130.81, ctx.currentTime); // C3 note - warm overtone
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(120, ctx.currentTime); // Cut high frequencies for a warm pad

    gainNode.gain.setValueAtTime(0, ctx.currentTime); // Start silent

    // Connect oscillators
    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc2.start();

    oscRef.current = osc;
    filterRef.current = filter;
    gainRef.current = gainNode;
  };

  const toggleAmbience = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    if (isPlaying) {
      // Fade out
      gainRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      setIsPlaying(false);
    } else {
      // Fade in
      gainRef.current.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 2.0);
      setIsPlaying(true);
    }
  };

  // Synthesize a premium luxury chime/click sound
  const playChime = (freq = 880, duration = 0.8) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  // Synthesize a soft whoosh / cloth rustling sound
  const playWhoosh = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') return;

    // Buffer-based white noise
    const bufferSize = ctx.sampleRate * 0.4; // 0.4 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.4);
    filter.Q.setValueAtTime(1.5, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  };

  // Audio system helper to register hover/click sounds dynamically
  useEffect(() => {
    const handleHover = () => playChime(987.77, 0.4); // B5 note - gentle luxury bell
    const handleClick = () => playChime(1318.51, 0.6); // E6 note - positive click
    
    const bindAudioListeners = () => {
      const interactiveEls = document.querySelectorAll('.luxury-btn, a, button, [role="button"]');
      interactiveEls.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('click', handleClick);
        el.addEventListener('mouseenter', handleHover);
        el.addEventListener('click', handleClick);
      });
    };

    bindAudioListeners();
    const observer = new MutationObserver(bindAudioListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, [isPlaying]);

  return (
    <AudioContext.Provider value={{ playChime, playWhoosh, toggleAmbience, isPlaying }}>
      {children}
      {/* Absolute Toggle Button */}
      <button
        onClick={toggleAmbience}
        className="fixed bottom-6 left-6 z-[9999] p-3 rounded-full glass-panel border border-luxury-gold/30 hover:border-luxury-gold text-luxury-lightgold hover:text-white transition-all duration-300"
        title="Toggle Ambient Audio"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
