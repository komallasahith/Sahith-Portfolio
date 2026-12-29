import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    year: '2024 – 2028',
    type: 'education',
    title: 'B.Tech — Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
    organization: 'Vidya Jyothi Institute of Technology',
    description:
      'Pursuing B.Tech with specialization in AI & ML. Focusing on software engineering, data structures, backend technologies, and database systems. CGPA: 8.98 / 10.',
    skills: ['AI/ML', 'Java', 'Python', 'Data Structures', 'DBMS'],
  },
  {
    year: '2025',
    type: 'project',
    title: 'Smart Security Private Room',
    organization: 'IoT Project',
    description:
      'Built an IoT-based private room security system using NodeMCU ESP8266, PIR, IR, and MC-38 magnetic sensors to detect unauthorized entry and trigger alerts.',
    skills: ['NodeMCU ESP8266', 'PIR Sensor', 'IR Sensor', 'MC-38', 'IoT'],
  },
  {
    year: '2025',
    type: 'project',
    title: 'Financial Market Shock Analysis & Risk Propagation',
    organization: 'Personal Project',
    description:
      'Developed a Python and React-based financial analysis platform to detect abnormal market movements and visualize how major market shocks propagate across financial assets.',
    skills: ['Python', 'React', 'Pandas', 'NumPy', 'Data Analysis'],
  },
  {
    year: '2025',
    type: 'achievement',
    title: 'Smart India Hackathon',
    organization: 'Participant',
    description:
      'Collaborated with a team to analyze problem statements and develop prototype software solutions during the hackathon.',
    skills: ['Teamwork', 'Problem Solving', 'Prototyping'],
  },
  {
    year: '2025',
    type: 'achievement',
    title: '24-Hour Hackathon',
    organization: 'Participant',
    description:
      'Participated in a fast-paced 24-hour hackathon, collaborating on rapid development and project implementation.',
    skills: ['Rapid Development', 'Collaboration', 'Problem Solving'],
  },
  {
    year: '29 Aug 2026 – 11 Sep 2026',
    type: 'experience',
    title: 'Web Development Intern',
    organization: 'InAmigos Foundation',
    description:
      'Completed Web Development internship contributing to web applications, user interface development, and responsive frontend architecture.',
    skills: ['Web Development', 'React', 'JavaScript', 'HTML/CSS', 'Frontend'],
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'education':
      return GraduationCap;
    case 'certification':
      return Award;
    default:
      return Briefcase;
  }
};

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Animate timeline line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Stagger timeline items (Fast and snappy)
      itemsRef.current.forEach((item, index) => {
        if (item) {
          gsap.fromTo(
            item,
            { x: index % 2 === 0 ? -20 : 20, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.4,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 92%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full pt-16 md:pt-20 pb-20 md:pb-32 px-6 md:px-12 scroll-mt-0"
      style={{ background: '#f5f5f0' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="mb-14 md:mb-18 text-center">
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
            Journey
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
            Education & Journey
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop Center Line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #1a1a1a 0%, #d0d0c0 100%)' }}
          />

          {/* Mobile Left Timeline Line */}
          <div
            className="absolute left-4 top-2 bottom-2 w-0.5 md:hidden"
            style={{ background: 'linear-gradient(to bottom, #1a1a1a 0%, #d0d0c0 100%)' }}
          />

          {/* Timeline Items */}
          <div className="space-y-10 md:space-y-12">
            {TIMELINE.map((item, index) => {
              const Icon = getIcon(item.type);
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  ref={el => {
                    itemsRef.current[index] = el;
                  }}
                  className="relative pl-10 md:pl-0"
                >
                  {/* Mobile Node Dot */}
                  <div
                    className="absolute left-2.5 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-neutral-900 border-2 border-white flex md:hidden items-center justify-center shadow-sm"
                  />

                  <div
                    className={`md:w-[calc(50%-3rem)] ${
                      isEven ? 'md:ml-0 md:mr-auto md:text-right' : 'md:ml-auto md:mr-0'
                    }`}
                  >
                    {/* Card */}
                    <div
                      className="bg-white p-5 sm:p-6 rounded-2xl"
                      style={{ border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}
                    >
                      {/* Year Badge Header */}
                      <div className={`flex items-center gap-2 mb-3 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        <span
                          className="px-3.5 py-1 rounded-full text-white text-[11.5px] font-semibold tracking-wide"
                          style={{
                            background: '#1a1a1a',
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          {item.year}
                        </span>
                      </div>

                      <h3
                        className="mb-1.5 leading-snug"
                        style={{
                          fontFamily: "'Manrope', sans-serif",
                          fontSize: 'clamp(1.15rem, 1.8vw, 1.38rem)',
                          fontWeight: 700,
                          color: '#1a1a1a',
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="mb-3"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: '#6b6b6b',
                        }}
                      >
                        {item.organization}
                      </p>

                      <p
                        className="mb-4"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.92rem',
                          lineHeight: 1.6,
                          color: '#4a4a4a',
                        }}
                      >
                        {item.description}
                      </p>

                      {/* Skills */}
                      <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                        {item.skills.map((skill, i) => (
                          <span
                            key={i}
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '0.75rem',
                              color: '#1a1a1a',
                              background: '#f5f5f0',
                              padding: '0.25rem 0.65rem',
                              borderRadius: '6px',
                              fontWeight: 500,
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Icon on desktop timeline */}
                  <div
                    className="absolute left-1/2 top-8 -translate-x-1/2 w-12 h-12 bg-white rounded-full hidden md:flex items-center justify-center shadow-sm"
                    style={{ border: '2px solid #1a1a1a' }}
                  >
                    <Icon size={20} color="#1a1a1a" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
