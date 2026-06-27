import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const mainCursorRef = useRef(null);
  const ringCursorRef = useRef(null);
  const canvasRef = useRef(null);
  
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  const particles = useRef([]);
  
  const [isHidden, setIsHidden] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [clickActive, setClickActive] = useState(false);

  useEffect(() => {
    // Check if touch device - do not show custom cursor on mobile touch
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
      setIsHidden(true);
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);
    
    const handleMouseDown = () => setClickActive(true);
    const handleMouseUp = () => setClickActive(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Setup Canvas Particle System for Trail
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Dynamic magnetic hover listeners
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .interactive-hover'
      );
      
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    // Polling or observing mutations to add listeners to new elements
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    // Animation Loop
    let animationId;
    
    const tick = () => {
      // 1. Move Inner Dot (instantly)
      if (mainCursorRef.current) {
        mainCursorRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      // 2. Move Outer Ring (interpolated for lag/inertia)
      const ease = 0.15;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;
      
      if (ringCursorRef.current) {
        ringCursorRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) scale(${isHovered ? 1.8 : clickActive ? 0.8 : 1})`;
      }

      // 3. Gold Trail Particles in Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate speed
      const dx = mousePos.current.x - lastMousePos.current.x;
      const dy = mousePos.current.y - lastMousePos.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      // Spawn particles only when cursor moves quickly
      if (speed > 2 && particles.current.length < 50) {
        particles.current.push({
          x: mousePos.current.x,
          y: mousePos.current.y,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          size: Math.random() * 2 + 1,
          alpha: 0.6,
          decay: Math.random() * 0.02 + 0.01
        });
      }

      // Update and draw particles
      particles.current.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#C5A880';
        ctx.fillStyle = '#C5A880';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.alpha <= 0) {
          particles.current.splice(idx, 1);
        }
      });

      lastMousePos.current = { ...mousePos.current };
      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', resizeCanvas);
      document.body.classList.remove('custom-cursor-active');
      observer.disconnect();
    };
  }, [isHovered, clickActive]);

  if (isHidden) return null;

  return (
    <>
      {/* Golden Trail Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[99999]"
      />
      
      {/* Inner Dot */}
      <div
        ref={mainCursorRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-white rounded-full pointer-events-none z-[999999] mix-blend-difference transition-transform duration-75 ease-out"
      />
      
      {/* Outer Ring */}
      <div
        ref={ringCursorRef}
        className={`fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 rounded-full pointer-events-none z-[999998] transition-all duration-300 ease-out border ${
          isHovered ? 'border-luxury-gold bg-luxury-gold/10' : 'border-white/40'
        }`}
      />
    </>
  );
}
