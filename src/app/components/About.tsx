import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image slide in from left
      gsap.fromTo(
        imageRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Content slide in from right
      gsap.fromTo(
        contentRef.current,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-16 md:py-24 px-6 md:px-12 scroll-mt-0"
      style={{ background: '#e8e8dd' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <div ref={imageRef} className="relative flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-black/10">
            <img
              src="/certificates/sahith-p.jpeg"
              alt="Sahith Komalla - Software Developer"
              loading="lazy"
              decoding="async"
              width={420}
              height={525}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Content */}
        <div ref={contentRef} className="space-y-6">
          <h2
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.2,
              color: '#1a1a1a',
              whiteSpace: 'nowrap',
            }}
          >
            About Me
          </h2>

          <div
            className="space-y-4"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
              lineHeight: 1.7,
              color: '#4a4a4a',
            }}
          >
            <p>
              I’m a Computer Science undergraduate specializing in Artificial Intelligence & Machine Learning (8.98 / 10 CGPA), with a strong interest in software development and building practical applications.
            </p>
            <p>
              I work primarily with Java, Python, C, React, JavaScript, SQL, and modern backend technologies. My projects span full-stack development, AI/ML, data analysis, IoT, and database systems — from financial risk analysis to IoT security systems and developer-focused platforms.
            </p>
            <p>
              I enjoy learning by building, solving technical problems, and turning ideas into working products. I’m currently focused on strengthening my DSA and software engineering skills while building larger full-stack applications.
            </p>
          </div>

          {/* Quote */}
          <div
            className="mt-8 pt-8 border-t border-black/10"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem',
              fontStyle: 'italic',
              color: '#6b6b6b',
            }}
          >
            “Technology becomes meaningful when it creates impact and solves real-world problems.”
          </div>
        </div>
      </div>
    </section>
  );
}
