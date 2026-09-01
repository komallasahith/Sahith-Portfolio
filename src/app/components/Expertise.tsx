import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoLoop, { LogoItem } from './LogoLoop';
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiPython,
  SiDjango,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiFigma,
  SiSupabase,
  SiC,
  SiNodedotjs,
  SiExpress,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiHtml5,
} from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa6';
import { VscCode } from 'react-icons/vsc';

gsap.registerPlugin(ScrollTrigger);

const techLogos: LogoItem[] = [
  { node: <FaJava />, title: "Java", href: "https://www.java.com" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org" },
  { node: <SiC />, title: "C", href: "https://en.cppreference.com/w/c" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com" },
  { node: <SiDjango />, title: "Django", href: "https://www.djangoproject.com" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
  { node: <SiSupabase />, title: "Supabase", href: "https://supabase.com" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org" },
  { node: <FaCss3Alt />, title: "CSS3", href: "https://developer.mozilla.org" },
  { node: <SiPandas />, title: "Pandas", href: "https://pandas.pydata.org" },
  { node: <SiNumpy />, title: "NumPy", href: "https://numpy.org" },
  { node: <SiScikitlearn />, title: "Scikit-learn", href: "https://scikit-learn.org" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <VscCode />, title: "VS Code", href: "https://code.visualstudio.com" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com" },
];

const EXPERTISE_AREAS = [
  'Full-Stack Development',
  'Backend Development',
  'AI & Machine Learning',
  'Data Analysis',
  'Database Systems',
  'IoT & Embedded Systems',
];

const TECH_STACK = [
  'Java',
  'Python',
  'C Language',
  'JavaScript',
  'SQL & PostgreSQL',
  'React',
  'Node.js & Express.js',
  'Django & Supabase',
  'HTML & Tailwind CSS',
  'Pandas & NumPy',
  'Scikit-learn & ML',
  'Git & GitHub',
  'VS Code & Figma',
];

const COURSEWORK = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Object-Oriented Programming',
  'Operating Systems',
  'Artificial Intelligence',
  'Machine Learning'
];

export default function Expertise() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const courseworkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fast stagger in expertise cards (Instant loading)
      const expertiseItems = leftRef.current?.querySelectorAll('.expertise-item');
      if (expertiseItems) {
        gsap.fromTo(
          expertiseItems,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.025,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: leftRef.current,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Fast stagger in tech stack items (Instant loading)
      const techItems = rightRef.current?.querySelectorAll('.tech-item');
      if (techItems) {
        gsap.fromTo(
          techItems,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.02,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: rightRef.current,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Fast stagger in coursework items (Instant loading)
      const courseworkItems = courseworkRef.current?.querySelectorAll('.coursework-item');
      if (courseworkItems) {
        gsap.fromTo(
          courseworkItems,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.025,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: courseworkRef.current,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="relative w-full pt-16 md:pt-24 pb-12 md:pb-16 px-6 md:px-12 scroll-mt-0"
      style={{ background: '#f5f5f0' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Left: My Expertise */}
          <div ref={leftRef}>
            <h2
              className="mb-4 whitespace-nowrap"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.6rem, 2.3vw, 2.3rem)',
                fontWeight: 700,
                color: '#1a1a1a',
                letterSpacing: '-0.02em',
              }}
            >
              My Expertise
            </h2>

            <p
              className="mb-6 md:mb-8 text-sm sm:text-[15px] leading-relaxed text-neutral-600 font-normal"
              style={{
                fontFamily: "'Inter', sans-serif",
                maxWidth: '420px',
              }}
            >
              Core engineering domains where I design and build practical, data-driven, and scalable software solutions.
            </p>

            <div className="space-y-3">
              {EXPERTISE_AREAS.map((area, i) => (
                <div
                  key={i}
                  className="expertise-item cursor-pointer transition-all duration-200"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: 'clamp(1.22rem, 1.65vw, 1.55rem)',
                    fontWeight: 700,
                    color: '#76766a',
                    lineHeight: 1.3,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.color = '#1a1a1a';
                    (e.currentTarget as HTMLDivElement).style.fontWeight = '800';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.color = '#76766a';
                    (e.currentTarget as HTMLDivElement).style.fontWeight = '700';
                  }}
                >
                  {area}
                </div>
              ))}
            </div>
          </div>

          {/* Center: Digital Toolbox */}
          <div ref={rightRef}>
            <h2
              className="mb-4 whitespace-nowrap"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.6rem, 2.3vw, 2.3rem)',
                fontWeight: 700,
                color: '#1a1a1a',
                letterSpacing: '-0.02em',
              }}
            >
              Digital Toolbox
            </h2>

            <p
              className="mb-6 md:mb-8 text-sm sm:text-[15px] leading-relaxed text-neutral-600 font-normal"
              style={{
                fontFamily: "'Inter', sans-serif",
                maxWidth: '420px',
              }}
            >
              This is my go-to tech stack for building reliable, modern software. I am always eager to deepen my knowledge and master new technologies.
            </p>

            <div className="space-y-2.5">
              {TECH_STACK.map((tech, i) => (
                <div
                  key={i}
                  className="tech-item cursor-pointer transition-all duration-200"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: 'clamp(1.08rem, 1.4vw, 1.32rem)',
                    fontWeight: 600,
                    color: '#76766a',
                    lineHeight: 1.32,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.color = '#1a1a1a';
                    (e.currentTarget as HTMLDivElement).style.fontWeight = '700';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.color = '#76766a';
                    (e.currentTarget as HTMLDivElement).style.fontWeight = '600';
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Relevant Coursework */}
          <div ref={courseworkRef}>
            <h2
              className="mb-4 whitespace-nowrap"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(1.6rem, 2.3vw, 2.3rem)',
                fontWeight: 700,
                color: '#1a1a1a',
                letterSpacing: '-0.02em',
              }}
            >
              Relevant Coursework
            </h2>

            <p
              className="mb-6 md:mb-8 text-sm sm:text-[15px] leading-relaxed text-neutral-600 font-normal"
              style={{
                fontFamily: "'Inter', sans-serif",
                maxWidth: '420px',
              }}
            >
              Academic foundations that guide my software architecture decisions, algorithm designs, and machine learning models.
            </p>

            <div className="space-y-2.5">
              {COURSEWORK.map((course, i) => (
                <div
                  key={i}
                  className="coursework-item cursor-pointer transition-all duration-200"
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: 'clamp(1.08rem, 1.4vw, 1.32rem)',
                    fontWeight: 600,
                    color: '#76766a',
                    lineHeight: 1.32,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.color = '#1a1a1a';
                    (e.currentTarget as HTMLDivElement).style.fontWeight = '700';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.color = '#76766a';
                    (e.currentTarget as HTMLDivElement).style.fontWeight = '600';
                  }}
                >
                  {course}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Logo Loop - Transition between Expertise and Education with top and bottom divider lines */}
        <div className="mt-14 md:mt-18 py-6 md:py-8 border-t border-b border-black/10">
          <div className="relative py-1 overflow-hidden text-[#1a1a1a]">
            <LogoLoop
              logos={techLogos}
              speed={70}
              direction="left"
              logoHeight={44}
              gap={52}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor="#f5f5f0"
              ariaLabel="Technologies and tools"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
