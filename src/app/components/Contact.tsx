import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, Instagram, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const links = linksRef.current?.querySelectorAll('.contact-link');
      if (links) {
        gsap.fromTo(
          links,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: linksRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative w-full pt-16 pb-28 md:py-24 px-6 md:px-12 scroll-mt-0"
      style={{ background: '#f5f5f0' }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="mb-14">
          <h2
            className="mb-5"
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: '#1a1a1a',
            }}
          >
            Let's Talk
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
              color: '#6b6b6b',
              maxWidth: '600px',
            }}
          >
            I’m open to software development internships, full-stack and AI roles, collaborations, and opportunities to build impactful software.
          </p>
        </div>

        {/* Contact links */}
        <div ref={linksRef} className="space-y-4 mb-20">
          <a
            href="mailto:komallasahith@gmail.com"
            className="contact-link group flex items-center gap-4 py-4 border-b border-black/10 transition-colors hover:border-black/30"
            style={{ textDecoration: 'none' }}
          >
            <Mail size={24} style={{ color: '#1a1a1a' }} />
            <span
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: '#1a1a1a',
              }}
            >
              komallasahith@gmail.com
            </span>
          </a>

          <a
            href="https://github.com/komallasahith"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link group flex items-center gap-4 py-4 border-b border-black/10 transition-colors hover:border-black/30"
            style={{ textDecoration: 'none' }}
          >
            <Github size={24} style={{ color: '#1a1a1a' }} />
            <span
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: '#1a1a1a',
              }}
            >
              GitHub
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/sahithkomalla"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link group flex items-center gap-4 py-4 border-b border-black/10 transition-colors hover:border-black/30"
            style={{ textDecoration: 'none' }}
          >
            <Linkedin size={24} style={{ color: '#1a1a1a' }} />
            <span
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: '#1a1a1a',
              }}
            >
              LinkedIn
            </span>
          </a>

          <a
            href="https://www.instagram.com/sahith.kx"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link group flex items-center gap-4 py-4 border-b border-black/10 transition-colors hover:border-black/30"
            style={{ textDecoration: 'none' }}
          >
            <Instagram size={24} style={{ color: '#1a1a1a' }} />
            <span
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: '#1a1a1a',
              }}
            >
              Instagram
            </span>
          </a>

          <a
            href="/resume.pdf"
            download="Sahith_Komalla_Resume.pdf"
            className="contact-link group flex items-center gap-4 py-4 border-b border-black/10 transition-colors hover:border-black/30"
            style={{ textDecoration: 'none' }}
            title="Download Resume (PDF)"
          >
            <FileText size={24} style={{ color: '#1a1a1a' }} />
            <span
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: '#1a1a1a',
              }}
            >
              Download Resume (PDF)
            </span>
          </a>
        </div>

        {/* Footer */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-black/10"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.85rem',
            color: '#666666',
          }}
        >
          <p>&copy; {new Date().getFullYear()} Sahith Komalla. All rights reserved.</p>
          <p>Designed &amp; Developed with modern WebGL &amp; React</p>
        </div>
      </div>
    </footer>
  );
}

