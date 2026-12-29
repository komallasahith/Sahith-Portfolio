import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';
import SpecularButton from './SpecularButton';
import { scrollToSection } from '../utils/lenis';

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    question: 'What technologies do you work with?',
    answer:
      'I work primarily with Java, Python, JavaScript, C, SQL, React, Node.js, Express.js, Django, PostgreSQL, Supabase, Tailwind CSS, Pandas, NumPy, Scikit-learn, and Git.',
  },

  {
    question: 'What are you currently working on?',
    answer:
      'I’m currently building a full-stack coding practice platform that allows students to browse programming problems, write and submit code, and receive automated evaluation. I’m also continuing to strengthen my DSA, backend development, and database skills.',
  },

  {
    question: 'What is your financial analysis project about?',
    answer:
      'I built a financial market analysis platform using Python and React to analyze historical market data, calculate market indicators, detect significant shocks, and study relationships between different financial assets.',
  },

  {
    question: 'What is your Smart Security Private Room project?',
    answer:
      'My Smart Security Private Room project uses a NodeMCU ESP8266 with PIR, IR, and MC-38 magnetic sensors to detect unauthorized entry. The system combines multiple sensors for intrusion detection and provides a monitoring and alert mechanism.',
  },

  {
    question: 'What projects have you built?',
    answer:
      'I have built 5 practical applications including the College Coding Practice Platform, GestureMeme (real-time vision meme engine), SmartRecovery (Razorpay AI payment degradation & recovery agent), Financial Market Shock Analysis & Risk Propagation platform, and Smart Security Private Room IoT system.',
  },

  {
    question: 'Do you participate in hackathons?',
    answer:
      'Yes, I have participated in hackathons including the Smart India Hackathon and a 24-hour hackathon, collaborating with teams to build software solutions and practical prototypes.',
  },

  {
    question: 'Are you open to internships and collaborations?',
    answer:
      'Yes, I am actively seeking software development internships, hackathons, and open-source or product collaboration opportunities where I can contribute and build impactful software.',
  },
  {
    question: "What's your educational background?",
    answer:
      "I am currently pursuing a Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at Vidya Jyothi Institute of Technology, Hyderabad (2024 – 2028, CGPA: 8.98 / 10).",
  },
  {
    question: "How can I get in touch with you?",
    answer:
      "You can reach me directly via email at komallasahith@gmail.com, connect on LinkedIn, or check out my repositories on GitHub. I'm always open to discussing tech, projects, and new opportunities!",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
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
            trigger: headingRef.current,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Fast, snappy FAQ items stagger (Instant response on scroll)
      const validItems = itemsRef.current.filter(Boolean);
      if (validItems.length > 0) {
        gsap.fromTo(
          validItems,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.03,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: validItems[0],
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative w-full py-16 md:py-24 px-6 md:px-12 scroll-mt-0"
      style={{ background: '#f5f5f0' }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="mb-16 md:mb-20 text-center">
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
            Got Questions?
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
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              ref={el => {
                itemsRef.current[index] = el;
              }}
              className="bg-white rounded-xl overflow-hidden shadow-sm"
              style={{ border: '1px solid rgba(0,0,0,0.06)' }}
            >
              {/* Question Button */}
              <button
                type="button"
                id={`faq-question-${index}`}
                onClick={() => handleToggle(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-black/[0.02] transition-colors cursor-pointer"
              >
                <span
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    fontWeight: 600,
                    color: '#1a1a1a',
                  }}
                >
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus size={20} color="#1a1a1a" />
                  ) : (
                    <Plus size={20} color="#1a1a1a" />
                  )}
                </div>
              </button>

              {/* Answer Content */}
              <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: openIndex === index ? '500px' : '0',
                  visibility: openIndex === index ? 'visible' : 'hidden',
                }}
              >
                <div
                  className="px-6 pb-5 pt-2"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    color: '#4a4a4a',
                  }}
                >
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p
            className="mb-4"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: '#6b6b6b',
            }}
          >
            Still have questions?
          </p>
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
            onClick={() => scrollToSection('#contact', 0)}
          >
            <span>Get in Touch</span>
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}
