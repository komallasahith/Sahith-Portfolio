import { useEffect, useRef, useState, useCallback } from 'react';
import { prefersReducedMotion } from '../utils/motion';

export default function ChibiRobot({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expression, setExpression] = useState<'normal' | 'happy' | 'wink' | 'love' | 'surprised'>('normal');
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [speech, setSpeech] = useState<string | null>(null);
  const speechTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Periodic natural blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.3) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 180);
      }
    }, 3500);
    return () => clearInterval(blinkInterval);
  }, []);

  // Smooth cursor tracking across window with IntersectionObserver and lazy RAF
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId: number | null = null;
    let isVisible = true;

    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(updateTransforms);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.05 });

    if (containerRef.current) io.observe(containerRef.current);

    let cachedCenterX = window.innerWidth * 0.75;
    let cachedCenterY = window.innerHeight * 0.5;

    const updateCenter = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        cachedCenterX = rect.left + rect.width / 2;
        cachedCenterY = rect.top + rect.height / 2;
      }
    };
    updateCenter();
    window.addEventListener('resize', updateCenter, { passive: true });
    window.addEventListener('scroll', updateCenter, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rawDx = e.clientX - cachedCenterX;
      const rawDy = e.clientY - cachedCenterY;

      const maxRange = Math.max(window.innerWidth / 2, 400);
      targetX = Math.max(-1, Math.min(1, rawDx / maxRange));
      targetY = Math.max(-1, Math.min(1, rawDy / maxRange));

      if (!rafId) rafId = requestAnimationFrame(updateTransforms);
    };

    const updateTransforms = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      currX += (targetX - currX) * 0.12;
      currY += (targetY - currY) * 0.12;

      if (containerRef.current) {
        containerRef.current.style.setProperty('--hr-y', `${currX * 22}deg`);
        containerRef.current.style.setProperty('--hr-x', `${-currY * 18}deg`);
        containerRef.current.style.setProperty('--eye-x', `${currX * 12}px`);
        containerRef.current.style.setProperty('--eye-y', `${currY * 8}px`);
        containerRef.current.style.setProperty('--hand-l-x', `${currX * 14 - 6}px`);
        containerRef.current.style.setProperty('--hand-l-y', `${currY * 10}px`);
        containerRef.current.style.setProperty('--hand-r-x', `${currX * 14 + 6}px`);
        containerRef.current.style.setProperty('--hand-r-y', `${currY * 10}px`);
        containerRef.current.style.setProperty('--ant-y', `${currY * 2}px`);
        containerRef.current.style.setProperty('--shadow-x', `${currX * 15}px`);
      }

      // Idle stop when difference is tiny
      if (Math.abs(targetX - currX) > 0.001 || Math.abs(targetY - currY) > 0.001) {
        rafId = requestAnimationFrame(updateTransforms);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(updateTransforms);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', updateCenter);
      window.removeEventListener('scroll', updateCenter);
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const triggerSpeech = useCallback((text: string, expr: 'happy' | 'wink' | 'love' | 'surprised' = 'happy') => {
    setSpeech(text);
    setExpression(expr);
    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setSpeech(null);
      setExpression('normal');
    }, 2400);
  }, []);

  const handleClick = () => {
    const greetings = [
      { text: "Beep boop! Let's build! 🚀", expr: 'happy' as const },
      { text: "Sahith is ready to collaborate! ✨", expr: 'wink' as const },
      { text: "Full-Stack + AI magic! ⚡", expr: 'surprised' as const },
      { text: "Have a great day! 💙", expr: 'love' as const },
    ];
    const pick = greetings[Math.floor(Math.random() * greetings.length)];
    triggerSpeech(pick.text, pick.expr);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        if (!speech) triggerSpeech("Hi there! 👋", 'happy');
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      className={`relative flex flex-col items-center justify-center select-none cursor-pointer group ${className}`}
      style={{
        perspective: '1000px',
        width: '100%',
        maxWidth: '420px',
        height: '420px',
        ['--hr-y' as any]: '0deg',
        ['--hr-x' as any]: '0deg',
        ['--eye-x' as any]: '0px',
        ['--eye-y' as any]: '0px',
        ['--hand-l-x' as any]: '-6px',
        ['--hand-l-y' as any]: '0px',
        ['--hand-r-x' as any]: '6px',
        ['--hand-r-y' as any]: '0px',
        ['--ant-y' as any]: '0px',
        ['--shadow-x' as any]: '0px',
      }}
      role="button"
      tabIndex={0}
      aria-label="Interactive Mascot Robot"
    >
      {/* Speech Bubble */}
      <div
        className={`absolute -top-4 z-30 transition-all duration-300 transform pointer-events-none ${
          speech ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-90'
        }`}
      >
        <div className="relative px-4 py-2 bg-neutral-900 text-white rounded-2xl shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2 border border-white/10">
          <span>{speech || "Hi there! 👋"}</span>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-neutral-900 rotate-45 border-r border-b border-white/10"></div>
        </div>
      </div>

      {/* Main Robot Structure with Sine Floating Animation */}
      <div style={{ animation: 'chibi-float 4s ease-in-out infinite', transformStyle: 'preserve-3d' }}>
      <div
        className="relative flex flex-col items-center justify-center transition-transform duration-200"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(var(--hr-y)) rotateX(var(--hr-x)) translateY(${isHovered ? '-6px' : '0px'})`,
        }}
      >
        {/* Antennas / Ear nodes */}
        <div className="relative w-full flex justify-between px-10 -mb-5 z-0" style={{ maxWidth: '280px' }}>
          {/* Left Antenna */}
          <div
            className="w-4 h-10 rounded-full bg-gradient-to-t from-neutral-800 to-neutral-700 shadow-md transform -rotate-15 flex flex-col items-center justify-start pt-1 border border-black/10"
            style={{
              transform: 'rotate(-15deg) translateY(var(--ant-y))',
              transition: 'transform 0.2s ease-out',
            }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse"></div>
          </div>

          {/* Right Antenna */}
          <div
            className="w-4 h-10 rounded-full bg-gradient-to-t from-neutral-800 to-neutral-700 shadow-md transform rotate-15 flex flex-col items-center justify-start pt-1 border border-black/10"
            style={{
              transform: 'rotate(15deg) translateY(var(--ant-y))',
              transition: 'transform 0.2s ease-out',
            }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse"></div>
          </div>
        </div>

        {/* Robot Head (Chibi Rounded Helmet) */}
        <div
          className="relative w-52 h-40 sm:w-60 sm:h-48 bg-gradient-to-b from-white via-neutral-100 to-neutral-200 rounded-[48px] p-3 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.18),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-4px_8px_rgba(0,0,0,0.06)] border border-neutral-300/80 flex items-center justify-center z-10 transition-all duration-300 group-hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.22)]"
        >
          {/* Glossy Dark Visor Screen */}
          <div className="relative w-full h-full bg-gradient-to-b from-neutral-950 via-neutral-900 to-black rounded-[38px] p-4 flex items-center justify-center overflow-hidden shadow-[inset_0_4px_12px_rgba(0,0,0,0.8),0_1px_2px_rgba(255,255,255,0.1)] border border-neutral-800">
            {/* Curved Glass Reflection Glare */}
            <div className="absolute -top-12 -left-12 w-40 h-28 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-full transform -rotate-25 pointer-events-none blur-[1px]" />
            <div className="absolute top-2 right-6 w-12 h-4 bg-white/10 rounded-full pointer-events-none blur-[1px]" />

            {/* Glowing Digital Eyes */}
            <div
              className="flex items-center justify-center gap-8"
              style={{
                transform: 'translate(var(--eye-x), var(--eye-y))',
              }}
            >
              {/* Left Eye */}
              <div className="relative flex items-center justify-center">
                {isBlinking ? (
                  <div className="w-9 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_12px_#22d3ee]" />
                ) : expression === 'happy' ? (
                  <svg width="36" height="24" viewBox="0 0 40 26" className="text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]">
                    <path d="M4 22 C12 6, 28 6, 36 22" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
                  </svg>
                ) : expression === 'wink' ? (
                  <div className="w-8 h-8 rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee] flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full translate-x-1 -translate-y-1 shadow-sm" />
                  </div>
                ) : expression === 'love' ? (
                  <span className="text-2xl filter drop-shadow-[0_0_8px_#f43f5e]">💖</span>
                ) : (
                  <div className="w-9 h-9 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee] flex items-center justify-center transition-all duration-200">
                    <div className="w-3.5 h-3.5 bg-white rounded-full translate-x-1 -translate-y-1 shadow-sm" />
                    <div className="absolute bottom-1.5 right-1.5 w-2 h-2 bg-cyan-100 rounded-full" />
                  </div>
                )}
              </div>

              {/* Right Eye */}
              <div className="relative flex items-center justify-center">
                {isBlinking ? (
                  <div className="w-9 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_12px_#22d3ee]" />
                ) : expression === 'happy' ? (
                  <svg width="36" height="24" viewBox="0 0 40 26" className="text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]">
                    <path d="M4 22 C12 6, 28 6, 36 22" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
                  </svg>
                ) : expression === 'wink' ? (
                  <svg width="32" height="20" viewBox="0 0 36 22" className="text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]">
                    <path d="M4 18 C12 6, 24 6, 32 18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                ) : expression === 'love' ? (
                  <span className="text-2xl filter drop-shadow-[0_0_8px_#f43f5e]">💖</span>
                ) : (
                  <div className="w-9 h-9 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee] flex items-center justify-center transition-all duration-200">
                    <div className="w-3.5 h-3.5 bg-white rounded-full translate-x-1 -translate-y-1 shadow-sm" />
                    <div className="absolute bottom-1.5 right-1.5 w-2 h-2 bg-cyan-100 rounded-full" />
                  </div>
                )}
              </div>
            </div>

            {/* Cute Blush Cheeks on Hover */}
            <div className={`absolute bottom-3 left-6 w-5 h-2 bg-pink-400/60 rounded-full blur-[2px] transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute bottom-3 right-6 w-5 h-2 bg-pink-400/60 rounded-full blur-[2px] transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
          </div>
        </div>

        {/* Floating Neck Joint */}
        <div className="w-10 h-3 bg-gradient-to-b from-neutral-800 to-neutral-900 rounded-full shadow-inner my-0.5 z-0" />

        {/* Chibi Torso Body */}
        <div
          className="relative w-26 h-22 bg-gradient-to-b from-white via-neutral-100 to-neutral-200 rounded-[26px] shadow-[0_15px_30px_rgba(0,0,0,0.12),inset_0_2px_4px_rgba(255,255,255,0.8)] border border-neutral-300 flex items-center justify-center z-10"
        >
          {/* Glowing Arc Reactor Core */}
          <div className="w-8 h-8 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center shadow-inner">
            <div className="w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] flex items-center justify-center animate-pulse">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>

          {/* Floating Magnetic Hands */}
          {/* Left Hand */}
          <div
            className="absolute -left-6 top-3 w-6 h-9 bg-gradient-to-b from-white to-neutral-200 rounded-full shadow-md border border-neutral-300/80"
            style={{
              transform: 'translate(var(--hand-l-x), var(--hand-l-y)) rotate(-15deg)',
            }}
          />

          {/* Right Hand */}
          <div
            className="absolute -right-6 top-3 w-6 h-9 bg-gradient-to-b from-white to-neutral-200 rounded-full shadow-md border border-neutral-300/80"
            style={{
              transform: 'translate(var(--hand-r-x), var(--hand-r-y)) rotate(15deg)',
            }}
          />
        </div>
      </div>

      </div>

      {/* Floating Ground Shadow with Breathing Synchrony */}
      <div className="mt-5" style={{ transform: 'translateX(var(--shadow-x))' }}>
      <div
        className="w-36 h-4 bg-black/15 rounded-full blur-md transition-all duration-300"
        style={{
          transform: `scale(${isHovered ? 0.85 : 1})`,
          opacity: 0.22,
          animation: 'chibi-shadow 4s ease-in-out infinite',
        }}
      />

      </div>

      {/* Floating Animations CSS */}
      <style>{`
        @keyframes chibi-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes chibi-shadow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.22;
          }
          50% {
            transform: scale(0.85);
            opacity: 0.14;
          }
        }
      `}</style>
    </div>
  );
}

