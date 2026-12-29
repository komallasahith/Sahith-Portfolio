import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import BBot from './components/Bbot';
import { setLenisInstance } from './utils/lenis';
import { prefersReducedMotion, onReducedMotionChange } from './utils/motion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isLoaded, setIsLoaded] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);

  useEffect(() => onReducedMotionChange(setReducedMotion), []);

  useEffect(() => {
    // Reduced motion: keep native scrolling and finish entrance animations at once
    if (reducedMotion) {
      gsap.globalTimeline.timeScale(100);
      return () => {
        gsap.globalTimeline.timeScale(1);
      };
    }

    // Initialize Lenis buttery smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div
      className="relative w-full overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif", background: '#f5f5f0' }}
    >
      <Loader onComplete={() => setIsLoaded(true)} />
      <Navbar />
      <BBot />

      <Hero isLoaded={isLoaded} />
      <About />
      <Expertise />
      <Projects />
      <Experience />
      <Certificates />
      <FAQ />
      <Contact />
    </div>
  );
}

