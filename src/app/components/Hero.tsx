import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Code, Brain, FileText } from 'lucide-react';
import SpecularButton from './SpecularButton';
import ChibiRobot from './ChibiRobot';
import { scrollToSection } from '../utils/lenis';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  isLoaded?: boolean;
}

export default function Hero({ isLoaded = true }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Optimized Mouse Move with IntersectionObserver (Zero overhead when scrolled past Hero)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;
    let isVisible = true;

    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(updateMouse);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.05 });

    if (sectionRef.current) io.observe(sectionRef.current);

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(updateMouse);
    };

    const updateMouse = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;

      if (sectionRef.current) {
        sectionRef.current.style.setProperty('--mx', `${currentX * 20}px`);
        sectionRef.current.style.setProperty('--my', `${currentY * 20}px`);
        sectionRef.current.style.setProperty('--orb1-x', `${currentX * 40}px`);
        sectionRef.current.style.setProperty('--orb1-y', `${currentY * 40}px`);
        sectionRef.current.style.setProperty('--orb2-x', `${currentX * -30}px`);
        sectionRef.current.style.setProperty('--orb2-y', `${currentY * -30}px`);
      }

      // Idle stop when difference is tiny
      if (Math.abs(mouseX - currentX) > 0.001 || Math.abs(mouseY - currentY) > 0.001) {
        rafId = requestAnimationFrame(updateMouse);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updateMouse);

    return () => {
      io.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Synchronized Hero Entrance Animation (Runs when isLoaded is true)
  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.05 });

      // Main heading with character reveal
      const chars = headingRef.current?.querySelectorAll('.char');
      if (chars && chars.length > 0) {
        tl.fromTo(
          chars,
          { y: 80, opacity: 0, rotateX: -80 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.75,
            stagger: 0.025,
            ease: 'back.out(1.3)',
          }
        );
      }

      // Subtitle
      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          '-=0.35'
        );
      }

      // Highlights
      const highlightItems = highlightsRef.current?.querySelectorAll('.highlight-item');
      if (highlightItems && highlightItems.length > 0) {
        tl.fromTo(
          highlightItems,
          { scale: 0.6, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'back.out(1.6)',
          },
          '-=0.25'
        );
      }

      // Chibi Robot entrance
      if (robotRef.current) {
        tl.fromTo(
          robotRef.current,
          { scale: 0.85, opacity: 0, y: 25 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.3'
        );
      }

      // CTA buttons
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          '-=0.2'
        );
      }

      // Parallax on scroll
      if (headingRef.current && !prefersReducedMotion()) {
        gsap.to(headingRef.current, {
          y: -80,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span
        key={i}
        className="char inline-block"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  const handleProjectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('#projects', 0);
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-5 sm:px-8 md:px-12 overflow-hidden pt-24 sm:pt-28 pb-16 md:pb-24"
      style={{
        background: '#f5f5f0',
        perspective: '1000px',
        ['--mx' as any]: '0px',
        ['--my' as any]: '0px',
        ['--orb1-x' as any]: '0px',
        ['--orb1-y' as any]: '0px',
        ['--orb2-x' as any]: '0px',
        ['--orb2-y' as any]: '0px',
      }}
    >
      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          transform: 'translate(var(--mx), var(--my))',
        }}
      />

      {/* Floating orbs - High Performance GPU Gradient (Zero filter blur overhead at high zoom) */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(107, 107, 107, 0.12) 0%, rgba(107, 107, 107, 0.04) 45%, transparent 70%)',
          top: '20%',
          left: '10%',
          transform: 'translate(var(--orb1-x), var(--orb1-y))',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(74, 74, 74, 0.10) 0%, rgba(74, 74, 74, 0.03) 45%, transparent 70%)',
          bottom: '20%',
          right: '10%',
          transform: 'translate(var(--orb2-x), var(--orb2-y))',
          willChange: 'transform',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-7">
            {/* Main Heading */}
            <div
              ref={headingRef}
              className="mb-6 overflow-hidden"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(2.5rem, 7.5vw, 5.5rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                color: '#1a1a1a',
                transformStyle: 'preserve-3d',
              }}
            >
              {splitText("Hey, I'm Sahith")}
            </div>

            {/* Subtitle */}
            <div
              ref={subtitleRef}
              className="mb-8"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
                fontWeight: 400,
                color: '#555555',
                lineHeight: 1.65,
                maxWidth: '620px',
              }}
            >
              AI & ML undergraduate and software developer building practical full-stack, AI, and data-driven applications. I focus on turning complex ideas into robust, real-world software products.
            </div>

            {/* Highlights */}
            <div ref={highlightsRef} className="flex flex-wrap gap-4 sm:gap-5 mb-9">
              {[
                { icon: Code, label: '5 Practical Projects', isProjects: true },
                { icon: Brain, label: 'AI/ML & IoT Systems', isProjects: false },
                { icon: Sparkles, label: 'Full-Stack Developer', isProjects: false },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.isProjects ? '#projects' : undefined}
                    onClick={item.isProjects ? handleProjectClick : undefined}
                    className={`highlight-item flex items-center gap-2.5 px-4 py-2.5 bg-white rounded-xl transition-all duration-300 ${
                      item.isProjects ? 'hover:scale-105 cursor-pointer' : ''
                    }`}
                    style={{ border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                  >
                    <Icon size={18} color="#1a1a1a" />
                    <span
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.92rem',
                        fontWeight: 600,
                        color: '#1a1a1a',
                      }}
                    >
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
              <SpecularButton
                size="lg"
                radius={9999}
                tint="#0d0e12"
                tintOpacity={1}
                blur={0}
                textColor="#ffffff"
                lineColor="#ffffff"
                baseColor="#505050"
                intensity={1.2}
                shineSize={12}
                shineFade={40}
                thickness={1.2}
                speed={0.35}
                followMouse
                proximity={280}
                autoAnimate={false}
                onClick={() => scrollToSection('#projects', 0)}
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </SpecularButton>

              <SpecularButton
                size="lg"
                radius={9999}
                tint="#181920"
                tintOpacity={1}
                blur={0}
                textColor="#ffffff"
                lineColor="#ffffff"
                baseColor="#505050"
                intensity={1.2}
                shineSize={12}
                shineFade={40}
                thickness={1.2}
                speed={0.35}
                followMouse
                proximity={280}
                autoAnimate={false}
                onClick={() => scrollToSection('#contact', 0)}
              >
                <span>Get in Touch</span>
              </SpecularButton>

              {/* Resume Button */}
              <a
                href="/resume.pdf"
                download="Sahith_Komalla_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 font-semibold text-sm border border-black/10 shadow-sm transition-all duration-300 hover:scale-105"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  textDecoration: 'none',
                }}
                title="Download Resume"
              >
                <FileText size={16} />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column - Interactive Chibi Robot Companion */}
          <div ref={robotRef} className="lg:col-span-5 w-full flex items-center justify-center mt-6 lg:mt-0">
            <ChibiRobot className="w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[420px]" />
          </div>
        </div>
      </div>

      {/* Scroll indicator - Desktop and Tablet only to prevent overlap with the robot on mobile */}
      <div className="hidden md:flex absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 pointer-events-none">
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.72rem',
            letterSpacing: '0.12em',
            color: '#666666',
            fontWeight: 600,
            textTransform: 'uppercase',
          }}
        >
          Scroll to explore
        </div>
        <div className="w-px h-14 bg-black/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/3 bg-black animate-scroll" />
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

