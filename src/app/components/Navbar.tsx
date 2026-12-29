import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X, FileText } from 'lucide-react';
import { scrollToSection } from '../utils/lenis';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu if the window grows to desktop width
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => desktop.matches && setIsMobileMenuOpen(false);
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  useEffect(() => {
    // Logo entrance animation
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      );
    }

    // Nav links stagger animation
    const links = navRef.current?.querySelectorAll('.nav-link');
    if (links) {
      gsap.fromTo(
        links,
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.3,
          ease: 'power2.out',
        }
      );
    }
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      if (mobileMenuRef.current) {
        gsap.fromTo(
          mobileMenuRef.current,
          { x: '100%' },
          { x: '0%', duration: 0.35, ease: 'power3.out' }
        );

        const mobileLinks = mobileMenuRef.current.querySelectorAll('.mobile-link');
        gsap.fromTo(
          mobileLinks,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.08,
            delay: 0.15,
            ease: 'power2.out',
          }
        );
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (href === '#') {
      scrollToSection(document.body, 0);
    } else {
      scrollToSection(href, 0);
    }
  };

  const closeMobileMenu = () => {
    if (mobileMenuRef.current) {
      gsap.to(mobileMenuRef.current, {
        x: '100%',
        duration: 0.25,
        ease: 'power3.in',
        onComplete: () => setIsMobileMenuOpen(false),
      });
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[9997] pointer-events-none flex justify-center items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          paddingTop: isScrolled ? '14px' : '0px',
          paddingLeft: isScrolled ? '16px' : '0px',
          paddingRight: isScrolled ? '16px' : '0px',
        }}
      >
        <nav
          className={`pointer-events-auto w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between ${
            isScrolled
              ? 'max-w-5xl rounded-full bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.9)] ring-1 ring-black/[0.04] px-5 sm:px-7 py-2.5 md:py-3'
              : 'max-w-full rounded-none bg-white/80 backdrop-blur-md border-b border-black/[0.06] border-t-transparent border-x-transparent shadow-none px-6 md:px-12 py-3.5 md:py-4'
          }`}
        >
          {/* Logo */}
          <a
            ref={logoRef}
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            className="group"
            style={{ textDecoration: 'none' }}
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Logo Icon */}
              <div
                className={`shrink-0 rounded-full bg-black flex items-center justify-center group-hover:scale-105 transition-all duration-300 ${
                  isScrolled ? 'w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10' : 'w-10 h-10 md:w-12 md:h-12'
                }`}
                style={{
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                }}
              >
                <span
                  className="transition-all duration-300"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: isScrolled ? '1.05rem' : '1.25rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    letterSpacing: '-0.02em',
                  }}
                >
                  S
                </span>
              </div>
              {/* Logo Text */}
              <div className="whitespace-nowrap">
                <div
                  className="transition-all duration-300"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: isScrolled ? '1.1rem' : '1.25rem',
                    fontWeight: 700,
                    color: '#1a1a1a',
                    lineHeight: 1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Sahith
                </div>
                <div
                  className="transition-all duration-300 lg:hidden xl:block"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: isScrolled ? '0.6rem' : '0.65rem',
                    color: '#6b6b6b',
                    letterSpacing: '0.05em',
                    marginTop: '2px',
                  }}
                >
                  SOFTWARE DEVELOPER | AI/ML
                </div>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-7 whitespace-nowrap">
            {NAV_LINKS.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="nav-link group relative py-1"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  color: '#1a1a1a',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#6b6b6b';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#1a1a1a';
                }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"
                />
              </a>
            ))}

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download="Sahith_Komalla_Resume.pdf"
              className={`nav-link flex items-center gap-1.5 rounded-full border border-black/15 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 transition-all duration-300 hover:scale-105 ${
                isScrolled ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-xs font-semibold'
              }`}
              style={{
                fontFamily: "'Inter', sans-serif",
                textDecoration: 'none',
              }}
              title="Download Resume"
            >
              <FileText size={13} />
              <span>Resume</span>
            </a>

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`nav-link bg-black text-white rounded-full hover:bg-neutral-800 transition-all duration-300 hover:scale-105 ${
                isScrolled ? 'px-4 py-1.5 text-xs sm:text-sm' : 'px-5 py-2 text-sm'
              }`}
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 hover:bg-black/5 rounded-full transition-colors cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu size={22} color="#1a1a1a" />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-[9998] lg:hidden"
            onClick={closeMobileMenu}
          />

          {/* Menu Panel */}
          <div
            ref={mobileMenuRef}
            className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-white z-[9999] lg:hidden overflow-y-auto overscroll-contain"
            data-lenis-prevent
            style={{
              boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.1)',
            }}
          >
            <div className="p-6">
              {/* Close Button */}
              <div className="flex justify-end mb-6">
                <button
                  onClick={closeMobileMenu}
                  aria-label="Close navigation menu"
                  className="p-2 hover:bg-black/5 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={24} color="#1a1a1a" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="space-y-4">
                {NAV_LINKS.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="mobile-link block py-2.5 border-b border-black/5"
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: '#1a1a1a',
                      textDecoration: 'none',
                    }}
                  >
                    {link.label}
                  </a>
                ))}

                {/* Mobile Resume Link */}
                <a
                  href="/resume.pdf"
                  download="Sahith_Komalla_Resume.pdf"
                  className="mobile-link flex items-center justify-center gap-2 w-full px-6 py-3 bg-neutral-100 border border-black/10 text-neutral-900 rounded-full text-center hover:bg-neutral-200 transition-colors mt-4"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <FileText size={16} />
                  <span>Download Resume</span>
                </a>

                {/* Mobile CTA */}
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="mobile-link block w-full px-6 py-3.5 bg-black text-white rounded-full text-center hover:bg-neutral-800 transition-colors mt-2"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Let's Talk
                </a>
              </div>

              {/* Mobile Footer */}
              <div className="mt-10 pt-6 border-t border-black/5">
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.8rem',
                    color: '#6b6b6b',
                    textAlign: 'center',
                  }}
                >
                  Building the future with AI & Software
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

