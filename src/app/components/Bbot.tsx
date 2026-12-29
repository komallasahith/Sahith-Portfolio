import { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { Bot, X, Send } from 'lucide-react';
import { prefersReducedMotion } from '../utils/motion';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const QUICK_REPLIES = [
  'Projects',
  'Skills & Tech',
  'Education',
  'Certifications',
  'Experience',
  'Contact',
  'Resume',
  'About Me',
];

interface BotIntent {
  keywords: string[];
  response: string;
}

const BOT_INTENTS: BotIntent[] = [
  {
    keywords: ['about me', 'about him', 'about sahith', 'who is sahith', 'introduce'],
    response:
      'Sahith Komalla is an AI & ML undergraduate at VJIT and a software developer who builds practical full-stack, AI and data-driven applications. Ask me about his projects, skills or education.',
  },
  {
    keywords: ['greeting', 'hi', 'hello', 'hey', 'yo', 'sup', 'good morning', 'good evening', 'good afternoon', 'namaste', 'howdy', 'hola'],
    response: "Hey there! 👋 I'm BBot, Sahith's AI assistant. You can chat with me naturally about anything—Sahith's projects, tech stack, education, internship experience, or even general programming and tech questions! How can I help you today?",
  },
  {
    keywords: ['how are you', 'how are u', 'how do you do', 'how r u', 'how is it going', 'whats up', "what's up"],
    response: "I'm doing great, thanks for asking! 🤖 Running at full speed and ready to chat. How are you doing? Let me know if you want to explore Sahith's projects or talk tech!",
  },
  {
    keywords: ['who are you', 'who made you', 'who created you', 'what are you', 'are you ai', 'are you chatgpt', 'what can you do'],
    response: "I'm BBot, an interactive AI robot companion built for Sahith Komalla's portfolio! 🚀 I can answer questions about Sahith's work, explain his technical stack, walk you through his 5 practical projects, chat about software engineering, or help you connect with him.",
  },
  {
    keywords: ['project', 'projects', 'built', 'build', 'work', 'app', 'apps', 'showcase'],
    response:
      "Sahith has built 5 practical real-world applications:\n1. 💻 College Coding Practice Platform (Full-Stack evaluation platform & test runner)\n2. 🎭 GestureMeme (MediaPipe & WebAssembly real-time vision meme engine)\n3. 💳 SmartRecovery (Razorpay FinTech AI degradation & autonomous recovery agent)\n4. 📈 Financial Market Shock Analysis (Python & React systemic risk tool)\n5. 🔒 Smart Security Private Room (NodeMCU ESP8266 IoT multi-sensor telemetry)\n\nWhich one would you like to know more about?",
  },
  {
    keywords: ['coding', 'leetcode', 'practice platform', 'college coding'],
    response:
      'The College Coding Practice Platform is a full-stack web application being built with React, Node.js, Express, and PostgreSQL/Supabase. It is designed around curated problem sets categorized by difficulty, a multi-language code runner with syntax highlighting, customizable test-case execution, and an architecture ready for background queues (Redis/BullMQ).',
  },
  {
    keywords: ['gesture', 'gesturememe', 'meme', 'mediapipe', 'vision', 'webcam', 'expression', 'blendshape'],
    response:
      'GestureMeme is a browser-based computer vision application that runs 100% client-side via WebAssembly. It uses MediaPipe GestureRecognizer to detect hand signs (thumbs up, peace, fist) and analyzes 52 facial blendshape scores (happy, surprised, angry, neutral) to display matching memes without any backend or API latency.',
  },
  {
    keywords: ['smartrecovery', 'razorpay', 'recovery', 'payment', 'degradation', 'groq', 'agent', 'fintech'],
    response:
      'SmartRecovery is an intelligent payment recovery agent built around Razorpay-style payment flows. It analyzes transaction history to detect degradation trends (>20% failure threshold), leverages Groq LLMs to diagnose root causes (bank timeouts, card expiry, network drops), and autonomously triggers multi-tier recovery actions (switch payment method with 65% success rate, smart retry).',
  },
  {
    keywords: ['financial', 'market', 'shock', 'stocks', 'risk', 'propagation', 'volatility'],
    response:
      'The Financial Market Shock Analysis & Risk Propagation platform is engineered in Python and React with Pandas and NumPy. It processes historical market datasets, calculates logarithmic returns and asset Beta, identifies statistical abnormal shocks (+3.8σ), and visualizes cross-asset systemic risk propagation.',
  },
  {
    keywords: ['iot', 'esp8266', 'nodemcu', 'security', 'room', 'sensor', 'pir', 'mc38'],
    response:
      'The Smart Security Private Room is an IoT intrusion detection system powered by a NodeMCU ESP8266 microcontroller programmed in Embedded C++. It features triple-sensor redundancy (PIR motion, IR beam, and MC-38 magnetic door switch) with live UART telemetry and hardware buzzer alarms.',
  },
  {
    keywords: ['internship', 'inamigos', 'foundation', 'work experience', 'intern'],
    response:
      'Sahith completed a Web Development Internship at InAmigos Foundation (29 August 2026 – 11 September 2026), where he contributed to web application development, responsive user interface design, and frontend/backend integration using React, JavaScript, and HTML/CSS.',
  },
  {
    keywords: ['experience', 'journey', 'hackathon', 'hackathons', 'participate', 'sih', 'smart india'],
    response:
      'Sahith’s journey includes:\n• 🏢 Web Development Intern at InAmigos Foundation (29 Aug 2026 – 11 Sep 2026)\n• 🏆 Smart India Hackathon & 24-Hour Hackathon participant collaborating on prototype solutions\n• 🎓 B.Tech CSE (AI & ML) at VJIT maintaining an 8.98/10 CGPA\n• 🚀 5 practical projects across Full-Stack, Computer Vision, FinTech AI, and IoT.',
  },
  {
    keywords: ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'tools', 'languages', 'python', 'java', 'react', 'node', 'sql', 'javascript', 'c'],
    response:
      'Sahith’s technical toolkit includes:\n• Languages: Java, Python, JavaScript, C, SQL\n• Frontend: React, Tailwind CSS, HTML5, CSS3, WebAssembly\n• Backend & DB: Node.js, Express.js, Django, PostgreSQL, Supabase, SQLite\n• AI/ML & Data: Pandas, NumPy, Scikit-learn, MediaPipe, Groq LLM API\n• Tools & IoT: Git, GitHub, VS Code, NodeMCU ESP8266, Embedded C++',
  },
  {
    keywords: ['education', 'college', 'degree', 'university', 'cgpa', 'gpa', 'vjit', 'btech', 'study', 'studying', 'academics'],
    response:
      'Sahith is pursuing a Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Vidya Jyothi Institute of Technology (VJIT), Hyderabad (2024 – 2028), currently holding an 8.98 / 10 CGPA.',
  },
  {
    keywords: ['certificate', 'certificates', 'certification', 'certifications', 'credential', 'cisco', 'simplilearn'],
    response:
      'Sahith holds verified certifications including Python Django 101 (Simplilearn), Database Management Systems (Cisco Networking Academy), Java (Cisco), Python Essentials (Cisco), and an IoT Bootcamp credential from ABTechVille/VJIT.',
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'touch', 'github', 'linkedin', 'instagram', 'mail', 'connect'],
    response:
      'You can reach Sahith directly via email at komallasahith@gmail.com, connect on LinkedIn (linkedin.com/in/sahithkomalla), or check out his repositories on GitHub (github.com/komallasahith). He is actively open to internships and software engineering opportunities!',
  },
  {
    keywords: ['resume', 'cv', 'curriculum vitae', 'download'],
    response:
      'You can download Sahith’s Resume directly from the header navigation bar or the Hero section button. Feel free to review his credentials and project portfolio!',
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'thx', 'appreciate', 'awesome', 'great', 'cool', 'nice', 'good job', 'super', 'well done', 'impressive'],
    response:
      'You are very welcome! 😊 Glad I could help. Feel free to ask anything else about Sahith’s work or tech in general!',
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'cya', 'later', 'take care', 'good night'],
    response:
      'Goodbye! 👋 Thanks for stopping by Sahith’s portfolio. Have a wonderful day, and don’t hesitate to reach out if you have any questions!',
  },
  {
    keywords: ['joke', 'funny', 'humor', 'laugh'],
    response:
      'Here’s one for you: Why do programmers prefer dark mode? Because light attracts bugs! 🐛😄',
  },
  {
    keywords: ['react', 'what is react'],
    response:
      'React is a declarative, component-based JavaScript library for building dynamic user interfaces. Sahith uses React extensively across his web applications, combining it with hooks, state management, and modern CSS frameworks like Tailwind.',
  },
  {
    keywords: ['machine learning', 'what is ml', 'what is ai', 'artificial intelligence'],
    response:
      'Machine Learning is a branch of AI focused on building systems that learn from data and improve performance over time without being explicitly programmed. Sahith specializes in AI & ML at VJIT, applying ML models to financial market shock detection and LLM-driven agents like SmartRecovery.',
  },
  {
    keywords: ['webassembly', 'wasm', 'what is wasm'],
    response:
      'WebAssembly (WASM) is a binary instruction format that allows code written in languages like C, C++, and Rust to run in web browsers at near-native execution speed. Sahith utilized WASM in GestureMeme to achieve zero-latency client-side hand and facial vision classification!',
  },
];

export default function BBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm BBot 🤖 Welcome to Sahith's portfolio! Ask me about projects, skills, education, experience, or anything else.",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chatRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (buttonRef.current && !prefersReducedMotion()) {
      gsap.to(buttonRef.current, {
        y: -8,
        duration: 2.2,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  useEffect(() => {
    if (isOpen && chatRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        chatRef.current,
        { scale: 0.85, opacity: 0, y: 20, transformOrigin: 'bottom right' },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.4)' }
      );
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !chatRef.current) return;
    const chat = chatRef.current;
    chat.querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus({ preventScroll: true });
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = chat.querySelectorAll<HTMLElement>(
        'button, input, a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!chat.contains(document.activeElement)) {
        first.focus();
        e.preventDefault();
      } else if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(prev => !prev);
  };

  // Intelligent Conversational Response Generator
  const getBotResponse = (userInput: string): string => {
    const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const clean = normalize(userInput);
    const words = clean.split(' ').filter(Boolean);

    if (words.length === 0) {
      return "I'm listening! Feel free to ask me anything about Sahith's projects, skills, or experience.";
    }

    // 1. Match whole words and phrases only; longer phrases count for more
    let bestMatch: BotIntent | null = null;
    let maxScore = 0;

    for (const intent of BOT_INTENTS) {
      let score = 0;
      for (const keyword of intent.keywords) {
        const phrase = normalize(keyword);
        if (` ${clean} `.includes(` ${phrase} `)) {
          score += 4 * phrase.split(' ').length;
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestMatch = intent;
      }
    }

    if (bestMatch && maxScore >= 4) {
      return bestMatch.response;
    }

    // 2. Conversational Smart Fallback for general questions
    if (clean.startsWith('what') || clean.startsWith('how') || clean.startsWith('why') || clean.startsWith('can you') || clean.startsWith('tell me')) {
      const topicSamples = ['his 5 practical projects', 'his Web Development internship at InAmigos Foundation', 'his AI & ML specialization at VJIT', 'his tech stack with Java, Python & React'];
      const randomTopic = topicSamples[Math.floor(Math.random() * topicSamples.length)];
      return `That's an interesting question! While I'm specialized as Sahith's portfolio companion, I can tell you all about ${randomTopic}, or help you get in touch with Sahith directly. Would you like to explore his projects or review his tech stack?`;
    }

    // 3. Natural conversational acknowledgment
    return `Got it! I'm here to share everything about Sahith Komalla's work. You can ask about his projects (Coding Platform, GestureMeme, SmartRecovery, Financial Shock Analysis, IoT Security), his skills, education at VJIT, or his internship experience at InAmigos Foundation. What would you like to check out?`;
  };

  const handleSendMessage = useCallback(
    (textToSend?: string) => {
      const messageText = (textToSend || inputValue).trim();
      if (!messageText) return;

      const userMessage: Message = {
        id: Date.now(),
        text: messageText,
        sender: 'user',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, userMessage]);
      if (!textToSend) setInputValue('');
      setIsTyping(true);

      setTimeout(() => {
        const botResponseText = getBotResponse(messageText);
        const botMessage: Message = {
          id: Date.now() + 1,
          text: botResponseText,
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 450);
    },
    [inputValue]
  );

  return (
    <>
      {/* Glassmorphic Chat Window */}
      {isOpen && (
        <div
          ref={chatRef}
          role="dialog"
          aria-modal="true"
          aria-label="BBot Assistant Chat"
          className="fixed bottom-24 md:bottom-28 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[410px] rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden backdrop-blur-2xl transition-all"
          style={{
            height: '530px',
            maxHeight: 'calc(100vh - 140px)',
            background: 'rgba(255, 255, 255, 0.75)',
            border: '1.5px solid rgba(255, 255, 255, 0.65)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.8)',
            zIndex: 10000,
          }}
        >
          {/* Frosted Glass Header */}
          <div
            className="px-5 py-4 flex items-center justify-between backdrop-blur-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(20, 20, 24, 0.88) 0%, rgba(35, 35, 42, 0.82) 100%)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md backdrop-blur-md"
                style={{
                  background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.25) 0%, rgba(99, 102, 241, 0.35) 100%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 4px 12px rgba(56, 189, 248, 0.25)',
                }}
              >
                <Bot size={22} className="text-cyan-300 drop-shadow" />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    margin: 0,
                  }}
                >
                  BBot
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.72rem',
                    color: '#cbd5e1',
                    margin: 0,
                  }}
                >
                  AI Robo Assistant
                </p>
              </div>
            </div>
            <button
              onClick={handleToggle}
              aria-label="Close chat"
              className="p-2 hover:bg-white/15 rounded-xl transition-colors text-white/90 hover:text-white cursor-pointer backdrop-blur-sm"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area (Frosted Glass Canvas) */}
          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-3.5"
            style={{
              background: 'linear-gradient(180deg, rgba(245, 245, 240, 0.45) 0%, rgba(235, 235, 230, 0.6) 100%)',
            }}
            role="log"
            aria-live="polite"
          >
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mr-2 shrink-0 self-end mb-1 backdrop-blur-sm">
                    <Bot size={13} className="text-cyan-400" />
                  </div>
                )}
                <div
                  className="max-w-[82%] px-4 py-3 rounded-2xl"
                  style={{
                    background:
                      msg.sender === 'user'
                        ? 'linear-gradient(135deg, rgba(20, 20, 24, 0.92) 0%, rgba(38, 38, 46, 0.88) 100%)'
                        : 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    color: msg.sender === 'user' ? '#ffffff' : '#1e293b',
                    border:
                      msg.sender === 'user'
                        ? '1px solid rgba(255, 255, 255, 0.2)'
                        : '1px solid rgba(255, 255, 255, 0.85)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    boxShadow:
                      msg.sender === 'user'
                        ? '0 6px 16px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.25)'
                        : '0 4px 20px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-center">
                <div className="w-6 h-6 rounded-full bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mr-2 shrink-0 backdrop-blur-sm">
                  <Bot size={13} className="text-cyan-400" />
                </div>
                <div
                  className="px-4 py-3 rounded-2xl flex items-center gap-1.5 shadow-sm"
                  style={{
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.85)',
                  }}
                >
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Frosted Glass Quick Replies Chips */}
          <div
            className="px-4 py-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar"
            style={{
              background: 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(16px)',
              borderTop: '1px solid rgba(255, 255, 255, 0.5)',
              scrollbarWidth: 'none',
            }}
          >
            {QUICK_REPLIES.map((reply, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(reply)}
                className="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold text-neutral-800 hover:text-white transition-all cursor-pointer shadow-sm"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  background: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#0f172a';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.85)';
                  e.currentTarget.style.color = '#1e293b';
                }}
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Frosted Glass Input Bar */}
          <div
            className="px-4 py-3"
            style={{
              background: 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'blur(16px)',
              borderTop: '1px solid rgba(255, 255, 255, 0.5)',
            }}
          >
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Ask BBot anything..."
                className="flex-1 px-4 py-2.5 rounded-2xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none transition-all shadow-inner"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  background: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                }}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-2xl text-white hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer shrink-0 shadow-md"
                style={{
                  background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Robot Launcher Button */}
      <button
        ref={buttonRef}
        onClick={handleToggle}
        aria-label="Toggle BBot assistant chat"
        className="fixed bottom-6 right-4 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden group shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #1f2937 0%, #0f172a 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
          zIndex: 10000,
        }}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <Bot size={28} className="text-cyan-400 group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
        )}
      </button>
    </>
  );
}
