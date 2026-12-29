import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DepthCarousel, { DepthCarouselItem } from './DepthCarousel';

gsap.registerPlugin(ScrollTrigger);

const CERTIFICATE_ITEMS: DepthCarouselItem[] = [
  {
    image: '/certificates/django.png',
    alt: 'Python Django 101 Certificate',
    title: 'Python Django 101',
    issuer: 'Simplilearn SkillUP',
    date: 'Dec 11, 2025',
    description: 'Completed training covering Python/Django fundamentals and web development concepts.',
  },
  {
    image: '/certificates/infosys-dbms.jpeg',
    alt: 'DBMS Certification',
    title: 'DBMS Certification',
    issuer: 'Cisco',
    date: 'Apr 3, 2026',
    description: 'Completed training covering database management system fundamentals.',
  },
  {
    image: '/certificates/java.jpeg',
    alt: 'Java Certification',
    title: 'Java Certification',
    issuer: 'Cisco',
    date: 'Mar 1, 2026',
    description: 'Completed training covering Java programming fundamentals and object-oriented programming.',
  },
  {
    image: '/certificates/iot.jpeg',
    alt: 'IoT Bootcamp Certificate',
    title: 'IoT Bootcamp Certificate',
    issuer: 'ABTechVille / VJIT',
    date: 'Nov 2025 – Mar 2026',
    description: 'Completed an IoT-focused bootcamp covering fundamental IoT concepts and implementation.',
  },
  {
    image: '/certificates/python-essentials-1.jpeg',
    alt: 'Python Essentials Certification',
    title: 'Python Essentials',
    issuer: 'Cisco',
    date: 'Oct 23, 2025',
    description: 'Completed training covering Python fundamentals and basic data structures.',
  },
  {
    image: '/certificates/python-essentials-2.jpeg',
    alt: 'Python Essentials Advanced Certification',
    title: 'Python Essentials Advanced',
    issuer: 'Cisco',
    date: 'Oct 23, 2025',
    description: 'Completed training covering object-oriented programming, modules, and file handling in Python.',
  },
];

export default function Certificates() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="relative w-full py-16 md:py-24 px-6 overflow-hidden scroll-mt-0"
      style={{ background: '#f5f5f0' }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="mb-14 md:mb-16 text-center">
          <p
            className="mb-4"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              color: '#6b6b6b',
              textTransform: 'uppercase',
            }}
          >
            Verified Credentials
          </p>
          <h2
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: '#1a1a1a',
            }}
          >
            Certifications
          </h2>
        </div>

        <div style={{ height: '520px', position: 'relative' }}>
          <DepthCarousel
            items={CERTIFICATE_ITEMS}
            depth={160}
            spread={115}
            tilt={20}
            tiltDirection="both"
            perspective={1100}
            visibleCards={3}
            falloff={0.18}
            blur={4}
            cardWidth={320}
            cardHeight={420}
            radius={24}
            autoplay={false}
            loop
          />
        </div>
      </div>
    </section>
  );
}
