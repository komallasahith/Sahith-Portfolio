import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/motion';
import { Info, ExternalLink, Github, X, Code2, Database, Cpu, TrendingUp, CheckCircle2, Clock, Sparkles, Camera, BrainCircuit } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function SimulatedNote({ className = '' }: { className?: string }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full bg-white/90 border border-black/10 text-[10px] font-semibold text-neutral-600 ${className}`}>
      Simulated demo · sample data
    </span>
  );
}

interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  bgTint: string;
  accentColor: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  plannedFeatures?: string[];
  previewType: 'coding-platform' | 'gesture-meme' | 'smart-recovery' | 'financial-shocks' | 'iot-security';
}

const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'coding-platform',
    number: '01',
    title: 'College Coding Practice Platform',
    category: 'Full-Stack Development',
    description:
      'A full-stack coding practice platform inspired by platforms like LeetCode and HackerRank, allowing students to browse programming problems, write code, submit solutions, and receive automated evaluation.',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Redis (Planned)', 'Judge0 (Planned)'],
    githubUrl: 'https://github.com/komallasahith',
    bgTint: '#fcd8a2',
    accentColor: '#d97706',
    problem:
      'Students in college environments often lack a centralized, accessible coding platform tailored to their curriculum problems with instant test-case verification and submission history.',
    solution:
      'Building a full-stack web application with React, Express, PostgreSQL, and Supabase auth, covering problem management and customizable test-case execution models. Queue-based, sandboxed code execution is planned.',
    keyFeatures: [
      'Problem directory categorized by difficulty (Easy, Medium, Hard)',
      'Multi-language code submission interface with syntax highlighting',
      'Supabase user authentication and profile progress tracking',
      'PostgreSQL schema for test cases, submissions, and pass/fail states',
    ],
    plannedFeatures: [
      'Redis & BullMQ asynchronous background queue pipeline',
      'Judge0 sandbox code compilation & execution engine',
    ],
    previewType: 'coding-platform',
  },
  {
    id: 'gesture-meme',
    number: '02',
    title: 'GestureMeme: Real-Time Hand & Facial Meme Engine',
    category: 'Computer Vision / WebAssembly App',
    description:
      'A browser-based webcam app that detects hand gestures and facial expressions in real-time and displays matching memes alongside your live camera feed entirely client-side using WebAssembly.',
    technologies: ['MediaPipe', 'WebAssembly', 'JavaScript', 'HTML5 Canvas', 'CSS3', 'Vision Models'],
    githubUrl: 'https://github.com/komallasahith',
    bgTint: '#dcfce7',
    accentColor: '#16a34a',
    problem:
      'Traditional webcam interaction apps rely on heavy server-side processing or cloud APIs that introduce noticeable latency, cost, and compromise user video privacy.',
    solution:
      'Engineered an entirely client-side, zero-latency computer vision application running in the browser via WebAssembly and MediaPipe. Built gesture recognition and 52-blendshape facial classifier models that map live expressions to contextual memes without backend dependencies.',
    keyFeatures: [
      'Hand sign recognition (Thumbs Up, Peace Sign, Fist, Pointing Up, ILoveYou) using MediaPipe GestureRecognizer',
      'Facial expression detection evaluating 52 blendshape scores (Happy, Surprised, Angry, Neutral)',
      '100% Client-Side WebAssembly execution (Zero backend, zero API keys, zero video data leaves the browser)',
      'Dynamic customizable mapping configuration (meme-config.js) for gestures and expressions',
    ],
    previewType: 'gesture-meme',
  },
  {
    id: 'smart-recovery',
    number: '03',
    title: 'SmartRecovery: AI Payment Degradation & Autonomous Recovery Agent',
    category: 'FinTech AI Agent / Payment Intelligence',
    description:
      'An intelligent payment recovery system that detects transaction degradation patterns, diagnoses root causes using Groq LLMs, and triggers autonomous multi-tier recovery actions for payment platforms like Razorpay.',
    technologies: ['Python', 'Groq LLM API', 'Streamlit', 'SQLite', 'Pandas', 'Statistical Modeling'],
    githubUrl: 'https://github.com/komallasahith',
    bgTint: '#f5d0fe',
    accentColor: '#9333ea',
    problem:
      'Payment gateways experience millions in lost transaction volume when cascading bank downtime, card expiries, or network drops occur without automated real-time diagnosis and intelligent remediation.',
    solution:
      'Architected an end-to-end intelligent payment degradation recovery engine. Implemented statistical transaction degradation detection, Groq LLM root cause analysis with confidence scoring, and an autonomous action agent executing smart recovery strategies with human review safeguards.',
    keyFeatures: [
      'Statistical Degradation Detection module comparing transaction period halves (>20% failure trend threshold)',
      'AI Root Cause Analysis with Groq LLM diagnosing bank timeouts, card expiries, and network drops',
      'Autonomous Action Agent with multi-tier strategies: alternative payment switch (65% success rate), smart retry, and escalation',
      'Real-time Streamlit analytics dashboard tracking revenue at-risk, auto-recovered funds, and audit trails',
    ],
    previewType: 'smart-recovery',
  },
  {
    id: 'financial-analysis',
    number: '04',
    title: 'Financial Market Shock Analysis & Risk Propagation',
    category: 'Data Analysis / Full-Stack Development',
    description:
      'A data-driven financial analysis platform that analyzes market movements across multiple assets and identifies significant market shocks.',
    technologies: ['Python', 'React', 'Pandas', 'NumPy', 'Data Analysis', 'Recharts'],
    githubUrl: 'https://github.com/komallasahith',
    bgTint: '#bdd9f2',
    accentColor: '#2563eb',
    problem:
      'Major financial events trigger abnormal asset volatility that propagates across correlated equities and indexes, making systemic risk difficult to track without structured statistical detection.',
    solution:
      'Built a Python and React platform using historical market data to calculate logarithmic returns, volatility metrics, and threshold-based statistical shock detection to visualize cross-asset risk propagation.',
    keyFeatures: [
      'Historical financial dataset processing with Pandas and NumPy',
      'Statistical threshold-based abnormal shock identification',
      'Cross-asset correlation matrices and propagation visualization',
      'Interactive time-series return and drawdown dashboards',
    ],
    previewType: 'financial-shocks',
  },
  {
    id: 'iot-security',
    number: '05',
    title: 'Smart Security Private Room',
    category: 'IoT / Embedded Systems',
    description:
      'An IoT-based private room security system designed to detect unauthorized entry using multiple sensors and provide intrusion alerts.',
    technologies: ['NodeMCU ESP8266', 'PIR Sensor', 'IR Sensor', 'MC-38 Sensor', 'IoT', 'C++ / Embedded C'],
    githubUrl: 'https://github.com/komallasahith',
    bgTint: '#111317',
    accentColor: '#10b981',
    problem:
      'Standard private room security setups are either costly or rely on single-point sensors that produce false alarms or miss entry events.',
    solution:
      'Developed a multi-sensor intrusion detection system with NodeMCU ESP8266 combining PIR motion sensors, IR tripwires, and MC-38 magnetic door switches for reliable intrusion alerts and real-time status telemetry.',
    keyFeatures: [
      'NodeMCU ESP8266 microcontroller firmware in Embedded C++',
      'Triple-sensor redundancy: PIR motion, IR beam, and MC-38 magnetic switch',
      'Hardware buzzer alarm triggering upon unauthorized boundary breach',
      'Status telemetry and network-enabled alert mechanisms',
    ],
    previewType: 'iot-security',
  },
];

// =========================================================================
// INTERACTIVE PROJECT SIMULATOR COMPONENTS
// =========================================================================

function CodingPlatformSandbox() {
  const [lang, setLang] = useState<'javascript' | 'python' | 'java'>('javascript');
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const codeSnippets = {
    javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) return [map.get(diff), i];
    map.set(nums[i], i);
  }
}`,
    python: `def two_sum(nums: list[int], target: int) -> list[int]:
    lookup = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in lookup:
            return [lookup[diff], i]
        lookup[num] = i`,
    java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (map.containsKey(diff)) return new int[]{map.get(diff), i};
        map.put(nums[i], i);
    }
    return new int[]{};
}`
  };

  const handleRun = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
    }, 450);
  };

  return (
    <div
      onClick={e => e.stopPropagation()}
      className="w-full max-w-[540px] bg-white rounded-2xl md:rounded-3xl shadow-[0_25px_50px_-15px_rgba(0,0,0,0.2)] border border-black/10 overflow-hidden"
    >
      {/* Browser Chrome Header */}
      <div className="px-4 py-2.5 bg-neutral-100 border-b border-black/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        </div>
        <div
          className="px-3 py-0.5 bg-white rounded-full text-[11px] font-medium text-neutral-700 border border-black/10 hidden sm:flex items-center gap-1.5 shadow-sm min-w-0 mx-2"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <Code2 size={12} className="text-amber-600" />
          <span className="truncate">leetcode-clone.local / 01-two-sum</span>
        </div>
        <div className="flex items-center gap-1">
          {(['javascript', 'python', 'java'] as const).map(l => (
            <button
              key={l}
              onClick={e => {
                e.stopPropagation();
                setLang(l);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                lang === l ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-500 hover:text-black'
              }`}
            >
              {l === 'javascript' ? 'JS' : l === 'python' ? 'PY' : 'JAVA'}
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Interactive Runner Body */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 bg-neutral-950 text-white text-xs">
        <div className="sm:col-span-7 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1.5 text-[10px] text-neutral-400">
            <span>solution.{lang === 'javascript' ? 'js' : lang === 'python' ? 'py' : 'java'}</span>
            <span className="text-emerald-400 font-mono">UTF-8</span>
          </div>
          <pre className="text-[10px] sm:text-[10.5px] text-emerald-300 font-mono leading-tight whitespace-pre-wrap break-words bg-black/40 p-2.5 rounded-xl border border-neutral-800 overflow-x-auto min-h-[110px]">
            <code>{codeSnippets[lang]}</code>
          </pre>
        </div>

        {/* Output & Test Runner Column */}
        <div className="sm:col-span-5 flex flex-col justify-between bg-neutral-900/80 p-3 rounded-xl border border-neutral-800">
          <div>
            <div className="flex items-center justify-between mb-1 text-[11px] font-semibold">
              <span className="text-neutral-300">Test Cases</span>
              <span className="text-[10px] text-emerald-400 font-mono">3 / 3</span>
            </div>
            <div className="space-y-1 text-[10px] font-mono text-neutral-400">
              <div className="p-1.5 bg-black/30 rounded border border-neutral-800/80">
                <span className="text-neutral-500">Case 1: </span>
                <span className="text-neutral-300">[2,7,11,15], target=9</span>
              </div>
              <div className="p-1.5 bg-black/30 rounded border border-neutral-800/80">
                <span className="text-neutral-500">Output: </span>
                <span className="text-emerald-300">[0, 1] ✓</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className="mt-2 w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            {isRunning ? (
              <>
                <span className="w-2.5 h-2.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Compiling & Running...</span>
              </>
            ) : hasRun ? (
              <>
                <CheckCircle2 size={12} />
                <span>Passed (38ms • Beats 94%)</span>
              </>
            ) : (
              <>
                <span>▶ Run Test Suite</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function GestureMemeSandbox() {
  const [activeGesture, setActiveGesture] = useState<'thumbs_up' | 'peace' | 'happy' | 'surprised'>('thumbs_up');

  const memeMap = {
    thumbs_up: {
      name: 'Approved 👍',
      memeText: 'Code builds on first try with 0 errors',
      confidence: '99.2%',
      blendshape: 'Thumb_Up: 0.99 • Index_Curl: 0.94',
      tag: 'MediaPipe GestureRecognizer',
    },
    peace: {
      name: 'Victory ✌️',
      memeText: 'Merged PR directly to main without breaking staging',
      confidence: '98.6%',
      blendshape: 'Victory_Sign: 0.98 • Ring_Curl: 0.96',
      tag: 'MediaPipe GestureRecognizer',
    },
    happy: {
      name: 'Joy / Happy 😊',
      memeText: 'Tests passed and all 52 blendshapes matched!',
      confidence: '97.4%',
      blendshape: 'mouthSmileLeft: 0.92 • mouthSmileRight: 0.94',
      tag: '52 Face Blendshapes',
    },
    surprised: {
      name: 'Pikachu Shock 😮',
      memeText: 'Client: "Wait, this runs 100% in browser with no backend?"',
      confidence: '99.5%',
      blendshape: 'jawOpen: 0.88 • browInnerUp: 0.91',
      tag: '52 Face Blendshapes',
    },
  };

  const current = memeMap[activeGesture];

  return (
    <div
      onClick={e => e.stopPropagation()}
      className="w-full max-w-[540px] bg-white rounded-2xl md:rounded-3xl shadow-[0_25px_50px_-15px_rgba(0,0,0,0.2)] border border-black/10 overflow-hidden"
    >
      {/* Header Bar */}
      <div className="px-4 py-2.5 bg-neutral-100 border-b border-black/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        </div>
        <div className="px-3 py-0.5 bg-white rounded-full text-[11px] font-medium text-neutral-700 border border-black/10 flex items-center gap-1.5 shadow-sm">
          <Camera size={12} className="text-emerald-600" />
          <span>wasm-vision.local / gesture-meme</span>
        </div>
        <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          WASM 60 FPS
        </span>
      </div>

      {/* Interactive Body */}
      <div className="p-4 bg-neutral-950 text-white text-xs">
        {/* Gesture Switcher Tabs */}
        <div className="flex items-center justify-between gap-1 mb-3 bg-black/40 p-1 rounded-xl border border-neutral-800">
          {(
            [
              { key: 'thumbs_up', label: '👍 Thumbs Up' },
              { key: 'peace', label: '✌️ Peace' },
              { key: 'happy', label: '😊 Happy' },
              { key: 'surprised', label: '😮 Surprised' },
            ] as const
          ).map(g => (
            <button
              key={g.key}
              onClick={e => {
                e.stopPropagation();
                setActiveGesture(g.key);
              }}
              className={`flex-1 py-1 px-1 rounded-lg text-[10px] font-semibold transition-all ${
                activeGesture === g.key
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Live Vision Feedback & Meme Matching */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          {/* Simulated Webcam View */}
          <div className="sm:col-span-6 bg-neutral-900 rounded-xl p-3 border border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Live Feed</span>
              <span className="font-mono text-emerald-400">{current.confidence}</span>
            </div>
            <div className="my-2.5 text-center">
              <div className="text-2xl mb-1">{activeGesture === 'thumbs_up' ? '👍' : activeGesture === 'peace' ? '✌️' : activeGesture === 'happy' ? '😊' : '😮'}</div>
              <div className="text-[11px] font-bold text-white">{current.name}</div>
            </div>
            <div className="text-[9px] font-mono text-neutral-400 truncate bg-black/50 p-1.5 rounded border border-neutral-800">
              {current.blendshape}
            </div>
          </div>

          {/* Matched Meme Card */}
          <div className="sm:col-span-6 bg-gradient-to-br from-emerald-950/80 to-neutral-900 rounded-xl p-3 border border-emerald-600/30 flex flex-col justify-between shadow-inner">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-emerald-300 font-bold">Matched Meme</span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">{current.tag.split(' ')[0]}</span>
            </div>
            <p className="my-2 text-[11px] font-semibold text-white leading-snug">
              &ldquo;{current.memeText}&rdquo;
            </p>
            <div className="text-[9px] text-emerald-400/90 font-mono">
              ✓ Client-Side Zero-Latency
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SmartRecoverySandbox() {
  const [issueType, setIssueType] = useState<'bank_timeout' | 'card_expiry' | 'network_drop'>('bank_timeout');
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [isRecovered, setIsRecovered] = useState(false);

  const issueData = {
    bank_timeout: {
      bank: 'HDFC & SBI Gateway Timeout',
      trend: '+34% Failure Spike (Period 2)',
      risk: 'At-Risk (Degrading)',
      diagnosis: 'HDFC issuer outage detected. Groq LLM recommends alternative routing to Axis/UPI.',
      action: 'Switched to UPI / NetBanking',
      recovered: '₹54,200',
      successRate: '65% Recovery Rate',
    },
    card_expiry: {
      bank: 'Visa/Mastercard Expiry Series',
      trend: '+48% Recurring Failures',
      risk: 'At-Risk (High Failure)',
      diagnosis: 'Expired token credentials. Groq LLM suggests automatic card update reminder notification.',
      action: 'Sent Smart Payment Reminder',
      recovered: '₹38,900',
      successRate: '45% Recovery Rate',
    },
    network_drop: {
      bank: 'Merchant Gateway Socket Reset',
      trend: '+26% Dropped Connections',
      risk: 'At-Risk (Network Drift)',
      diagnosis: 'Intermittent socket resets. Autonomous scheduler scheduled dynamic exponential retry.',
      action: 'Scheduled Smart 3-Min Retry',
      recovered: '₹29,400',
      successRate: '35% Recovery Rate',
    },
  };

  const current = issueData[issueType];

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDiagnosing(true);
    setTimeout(() => {
      setIsDiagnosing(false);
      setIsRecovered(true);
    }, 400);
  };

  return (
    <div
      onClick={e => e.stopPropagation()}
      className="w-full max-w-[540px] bg-white rounded-2xl md:rounded-3xl shadow-[0_25px_50px_-15px_rgba(0,0,0,0.2)] border border-black/10 overflow-hidden"
    >
      {/* Header Bar */}
      <div className="px-4 py-2.5 bg-neutral-100 border-b border-black/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        </div>
        <div className="px-3 py-0.5 bg-white rounded-full text-[11px] font-medium text-neutral-700 border border-black/10 flex items-center gap-1.5 shadow-sm">
          <BrainCircuit size={12} className="text-purple-600" />
          <span>razorpay.agent / smart-recovery</span>
        </div>
        <span className="text-[10px] font-mono font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
          Groq AI Agent
        </span>
      </div>

      {/* Interactive Body */}
      <div className="p-4 bg-neutral-950 text-white text-xs">
        {/* Incident Type Switcher */}
        <div className="flex items-center justify-between gap-1 mb-3 bg-black/40 p-1 rounded-xl border border-neutral-800">
          {(
            [
              { key: 'bank_timeout', label: 'Bank Timeout' },
              { key: 'card_expiry', label: 'Card Expiry' },
              { key: 'network_drop', label: 'Network Drop' },
            ] as const
          ).map(t => (
            <button
              key={t.key}
              onClick={e => {
                e.stopPropagation();
                setIssueType(t.key);
                setIsRecovered(false);
              }}
              className={`flex-1 py-1 px-1 rounded-lg text-[10px] font-semibold transition-all ${
                issueType === t.key
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Diagnosis & Recovery Panel */}
        <div className="grid grid-cols-3 gap-2 mb-2.5">
          <div className="p-2 bg-neutral-900 rounded-xl border border-neutral-800 text-center">
            <span className="text-[9px] text-neutral-400 block">Risk Status</span>
            <span className="text-[10.5px] font-bold text-amber-400 truncate block mt-0.5">{current.risk.split(' ')[0]}</span>
          </div>
          <div className="p-2 bg-neutral-900 rounded-xl border border-neutral-800 text-center">
            <span className="text-[9px] text-neutral-400 block">Degradation Trend</span>
            <span className="text-[10.5px] font-bold text-red-400 truncate block mt-0.5">{current.trend.split(' ')[0]}</span>
          </div>
          <div className="p-2 bg-neutral-900 rounded-xl border border-neutral-800 text-center">
            <span className="text-[9px] text-neutral-400 block">Recovered Vol.</span>
            <span className="text-[10.5px] font-bold text-emerald-400 truncate block mt-0.5">{current.recovered}</span>
          </div>
        </div>

        {/* AI Diagnosis Box */}
        <div className="p-2.5 bg-purple-950/30 rounded-xl border border-purple-800/40 mb-2.5">
          <div className="flex items-center justify-between text-[10px] text-purple-300 font-semibold mb-1">
            <span>Groq LLM Root Cause Diagnosis</span>
            <span className="text-[9px] text-emerald-400 font-mono">High Confidence</span>
          </div>
          <p className="text-[10.5px] text-neutral-300 leading-tight">
            {current.diagnosis}
          </p>
        </div>

        {/* Autonomous Action Trigger */}
        <button
          onClick={handleAction}
          disabled={isDiagnosing}
          className="w-full py-1.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 active:scale-95 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          {isDiagnosing ? (
            <>
              <span className="w-2.5 h-2.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
              <span>Diagnosing via Groq LLM...</span>
            </>
          ) : isRecovered ? (
            <>
              <CheckCircle2 size={12} />
              <span>Action Executed: {current.action} ({current.successRate})</span>
            </>
          ) : (
            <>
              <Sparkles size={12} />
              <span>⚡ Execute Autonomous AI Recovery</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function FinancialShocksSandbox() {
  const [scenario, setScenario] = useState<'volatility' | 'liquidity' | 'contagion'>('volatility');
  const [selectedAsset, setSelectedAsset] = useState<'SPY' | 'NVDA' | 'BTC'>('NVDA');

  const scenarioData = {
    volatility: {
      zScore: '+3.82σ',
      beta: selectedAsset === 'NVDA' ? '1.85' : selectedAsset === 'BTC' ? '2.40' : '1.00',
      propagation: 'High Systemic Spillover',
      bars: [22, 28, 35, 42, 38, 48, 88, 92, 75, 60, 45, 30, 25],
    },
    liquidity: {
      zScore: '+4.15σ',
      beta: selectedAsset === 'NVDA' ? '2.10' : selectedAsset === 'BTC' ? '2.95' : '1.15',
      propagation: 'Severe Contagion Squeeze',
      bars: [15, 20, 25, 30, 85, 96, 90, 80, 65, 50, 35, 25, 20],
    },
    contagion: {
      zScore: '+2.90σ',
      beta: selectedAsset === 'NVDA' ? '1.40' : selectedAsset === 'BTC' ? '1.80' : '0.90',
      propagation: 'Moderate Correlation Drift',
      bars: [30, 35, 40, 45, 55, 60, 70, 78, 65, 55, 48, 38, 32],
    },
  };

  const current = scenarioData[scenario];

  return (
    <div
      onClick={e => e.stopPropagation()}
      className="w-full max-w-[540px] bg-white rounded-2xl md:rounded-3xl shadow-[0_25px_50px_-15px_rgba(0,0,0,0.2)] border border-black/10 overflow-hidden"
    >
      {/* Header Bar */}
      <div className="px-4 py-2.5 bg-neutral-100 border-b border-black/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        </div>
        <div className="px-3 py-0.5 bg-white rounded-full text-[11px] font-medium text-neutral-700 border border-black/10 flex items-center gap-1.5 shadow-sm">
          <TrendingUp size={12} className="text-blue-600" />
          <span>analytics.fin / shock-model</span>
        </div>
        <div className="flex items-center gap-1">
          {(['SPY', 'NVDA', 'BTC'] as const).map(a => (
            <button
              key={a}
              onClick={e => {
                e.stopPropagation();
                setSelectedAsset(a);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                selectedAsset === a ? 'bg-blue-600 text-white shadow-sm' : 'text-neutral-600 hover:text-black'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Controls & Live Shock Visualizer */}
      <div className="p-4 bg-neutral-900 text-white text-xs">
        {/* Scenario Switcher Tabs */}
        <div className="flex items-center justify-between mb-3 bg-black/40 p-1 rounded-xl border border-neutral-800">
          {(
            [
              { key: 'volatility', label: '3.8σ Volatility' },
              { key: 'liquidity', label: 'Liquidity Squeeze' },
              { key: 'contagion', label: 'Cross-Contagion' },
            ] as const
          ).map(s => (
            <button
              key={s.key}
              onClick={e => {
                e.stopPropagation();
                setScenario(s.key);
              }}
              className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-semibold transition-all ${
                scenario === s.key ? 'bg-neutral-800 text-cyan-300 border border-cyan-500/30 shadow' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Real-time Metric Badges */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="p-2 bg-neutral-950 rounded-xl border border-neutral-800 text-center">
            <span className="text-[9px] text-neutral-400 block">Z-Score Shock</span>
            <span className="text-xs sm:text-sm font-bold text-red-400">{current.zScore}</span>
          </div>
          <div className="p-2 bg-neutral-950 rounded-xl border border-neutral-800 text-center">
            <span className="text-[9px] text-neutral-400 block">Asset Beta ({selectedAsset})</span>
            <span className="text-xs sm:text-sm font-bold text-cyan-300">{current.beta}</span>
          </div>
          <div className="p-2 bg-neutral-950 rounded-xl border border-neutral-800 text-center">
            <span className="text-[9px] text-neutral-400 block">Systemic Status</span>
            <span className="text-[10px] font-bold text-amber-400 truncate block mt-0.5">{current.propagation.split(' ')[0]}</span>
          </div>
        </div>

        {/* Dynamic Wave Chart */}
        <div className="p-2.5 bg-black/60 rounded-xl border border-neutral-800">
          <div className="flex items-center justify-between text-[10px] text-neutral-400 mb-1.5">
            <span>Abnormal Shock Timeline</span>
            <span className="text-red-400 font-mono">Alert: Active</span>
          </div>
          <div className="h-14 flex items-end gap-1 px-1">
            {current.bars.map((val, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t transition-all duration-300 ${
                  val > 70 ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-blue-500/80'
                }`}
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function IotSecuritySandbox() {
  const [alarmState, setAlarmState] = useState<'SECURE' | 'MOTION_DETECTED' | 'DOOR_OPEN'>('SECURE');
  const [logs, setLogs] = useState<string[]>([
    '[ESP8266] Core Online • WiFi: Connected',
    '[PIR_PIN_D1] Sensor Armed • Polling: OK',
    '[MC38_PIN_D2] Magnetic Switch: CLOSED',
  ]);

  const triggerMotion = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAlarmState('MOTION_DETECTED');
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ⚠️ PIR MOTION DETECTED (PIN D1)`, ...prev.slice(0, 2)]);
  };

  const triggerDoor = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAlarmState('DOOR_OPEN');
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] 🚨 MC-38 BOUNDARY BREACH (PIN D2)`, ...prev.slice(0, 2)]);
  };

  const resetAlarm = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAlarmState('SECURE');
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] 🛡️ SYSTEM RE-ARMED • ALL SECURE`, ...prev.slice(0, 2)]);
  };

  return (
    <div
      onClick={e => e.stopPropagation()}
      className="w-full max-w-[540px] bg-neutral-900 rounded-2xl md:rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] border border-neutral-700 overflow-hidden"
    >
      {/* Telemetry Header */}
      <div className="px-4 py-2.5 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <Cpu size={14} className="text-emerald-400" />
          <span className="text-xs font-semibold">NodeMCU ESP8266 Telemetry Console</span>
        </div>
        <span
          className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${
            alarmState === 'SECURE'
              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
              : 'bg-red-950 text-red-400 border border-red-800 animate-pulse'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${alarmState === 'SECURE' ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
          {alarmState === 'SECURE' ? 'ARMED & SECURE' : 'INTRUSION DETECTED'}
        </span>
      </div>

      {/* Interactive Sensor Trigger Console */}
      <div className="p-4 text-xs bg-neutral-900 text-white">
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            onClick={triggerMotion}
            className={`p-2.5 rounded-xl border text-left transition-all active:scale-95 cursor-pointer ${
              alarmState === 'MOTION_DETECTED'
                ? 'bg-red-950/60 border-red-600 shadow-[0_0_10px_rgba(239,68,68,0.3)]'
                : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-neutral-400">PIR Motion</span>
              <span className="text-[9px] font-mono text-cyan-400">Pin D1</span>
            </div>
            <span className="text-[11px] font-bold text-amber-400">⚡ Test Motion</span>
          </button>

          <button
            onClick={triggerDoor}
            className={`p-2.5 rounded-xl border text-left transition-all active:scale-95 cursor-pointer ${
              alarmState === 'DOOR_OPEN'
                ? 'bg-red-950/60 border-red-600 shadow-[0_0_10px_rgba(239,68,68,0.3)]'
                : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-neutral-400">MC-38 Door</span>
              <span className="text-[9px] font-mono text-cyan-400">Pin D2</span>
            </div>
            <span className="text-[11px] font-bold text-red-400">🚨 Open Door</span>
          </button>
        </div>

        {/* Live UART Serial Output */}
        <div className="p-2.5 bg-black/70 rounded-xl border border-neutral-800 mb-2.5 font-mono text-[10px] text-neutral-300">
          <div className="flex items-center justify-between text-neutral-500 mb-1 pb-1 border-b border-neutral-800">
            <span>UART Serial 115200 Baud</span>
            <button onClick={resetAlarm} className="text-emerald-400 hover:text-emerald-300 font-bold">
              [Reset / Re-Arm]
            </button>
          </div>
          {logs.map((log, i) => (
            <div key={i} className="truncate text-emerald-400/90 leading-tight">
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // High-performance direct GPU transform update with strict opacity cutoff to prevent overlap
  const applyTransforms = useCallback((progress: number) => {
    const total = PROJECTS_DATA.length;
    const continuousIndex = progress * (total - 1);

    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const diff = index - continuousIndex;
      // Distance between cards
      const translateY = diff * (card.offsetHeight + 20);
      const scale = prefersReducedMotion() ? 1 : Math.max(0.75, 1 - Math.abs(diff) * 0.15);
      // Clean, fast fade out so past/future cards NEVER visually overlap the active card
      const opacity = Math.max(0, Math.min(1, (1 - Math.abs(diff)) * 1.25));
      const rotateX = prefersReducedMotion() ? 0 : diff * -6;
      const zIndex = 30 - Math.round(Math.abs(diff) * 10);
      const isInteractive = Math.abs(diff) < 0.3;

      card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale}) rotateX(${rotateX}deg)`;
      card.style.opacity = `${opacity}`;
      card.style.zIndex = `${zIndex}`;
      card.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      card.style.pointerEvents = isInteractive ? 'auto' : 'none';
      card.style.boxShadow = isInteractive
        ? '0 30px 70px -15px rgba(0,0,0,0.16), 0 10px 25px -6px rgba(0,0,0,0.08)'
        : 'none';
    });

    // Only update React state when active project changes to prevent unnecessary render cycles
    const newIdx = Math.min(total - 1, Math.max(0, Math.round(continuousIndex)));
    if (newIdx !== activeIdxRef.current) {
      activeIdxRef.current = newIdx;
      setActiveIdx(newIdx);
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): Pinned 3D card stack
    mm.add('(min-width: 1024px)', () => {
      applyTransforms(0);

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=440%', // Balanced, natural scroll runway for 5 projects
        pin: sticky,
        pinSpacing: true,
        scrub: 0.3, // Immediate, responsive tracking with Lenis inertia
        onUpdate: self => {
          applyTransforms(self.progress);
        },
      });
    });

    return () => mm.revert();
  }, [applyTransforms]);

  const currentProject = PROJECTS_DATA[activeIdx];
  const lastActiveElementRef = useRef<HTMLElement | null>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  const handleOpenDetails = useCallback((project: ProjectData) => {
    lastActiveElementRef.current = document.activeElement as HTMLElement;
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedProject(null);
    document.body.style.overflow = '';
    if (lastActiveElementRef.current) {
      lastActiveElementRef.current.focus({ preventScroll: true });
    }
  }, []);

  // Escape key and Focus trapping
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseDetails();
        return;
      }

      if (e.key === 'Tab' && modalContentRef.current) {
        const focusableElements = modalContentRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!modalContentRef.current.contains(document.activeElement)) {
          firstElement?.focus();
          e.preventDefault();
        } else if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement?.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement?.focus();
            e.preventDefault();
          }
        }
      }
    };

    // Move focus into the dialog
    modalContentRef.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, handleCloseDetails]);


  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden"
      style={{
        background: '#f5f5f0',
      }}
    >
      {/* Desktop Pinned Showcase Viewport (>= 1024px) */}
      <div
        ref={stickyRef}
        className="hidden lg:flex w-full h-screen items-center justify-center overflow-hidden pt-20 px-6 md:px-12 lg:px-20"
        style={{
          perspective: '1200px',
        }}
      >
        <div className="max-w-7xl w-full mx-auto grid grid-cols-12 gap-14 items-center relative z-10">
          
          {/* LEFT SIDE: Normalized Typography & Editorial Matter */}
          <div className="col-span-5 flex flex-col justify-center items-start">
            {/* Section Header & Step Counter */}
            <div className="flex items-center gap-2.5 mb-2.5">
              <span
                className="px-2.5 py-1 rounded-full bg-neutral-900 text-white text-[11px] font-bold tracking-widest uppercase shadow-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Projects
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-black/25"></span>
              <span
                key={`cat-${currentProject.id}`}
                className="font-medium text-xs text-neutral-500 tracking-wider uppercase animate-fadeIn"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {currentProject.category}
              </span>
            </div>

            {/* Project Title */}
            <h3
              key={`title-${currentProject.id}`}
              className="mb-3 font-bold text-neutral-900 transition-all duration-300 animate-fadeIn"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: 'clamp(2rem, 3.2vw, 2.9rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
              }}
            >
              {currentProject.title}
            </h3>

            {/* Descriptive Matter */}
            <p
              key={`desc-${currentProject.id}`}
              className="mb-4 text-sm sm:text-[14.5px] leading-relaxed text-neutral-600 font-normal transition-all duration-300 animate-fadeIn max-w-[480px]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {currentProject.description}
            </p>

            {/* Key Technical Highlights */}
            <div
              key={`features-${currentProject.id}`}
              className="mb-5 space-y-2 w-full max-w-[460px] animate-fadeIn"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {currentProject.keyFeatures.slice(0, 2).map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-700 leading-snug">
                  <CheckCircle2 size={15} className="text-neutral-800 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Tech Stack Pills */}
            <div
              key={`techs-${currentProject.id}`}
              className="flex flex-wrap gap-1.5 mb-6 max-w-[460px] animate-fadeIn"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {currentProject.technologies.slice(0, 4).map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-white border border-black/5 text-[11px] font-medium text-neutral-800 shadow-sm"
                >
                  {tech}
                </span>
              ))}
              {currentProject.technologies.length > 4 && (
                <span className="px-2 py-1 rounded-lg bg-neutral-200/60 text-[11px] font-medium text-neutral-600">
                  +{currentProject.technologies.length - 4} more
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 whitespace-nowrap">
              <button
                type="button"
                onClick={() => handleOpenDetails(currentProject)}
                className="group flex items-center gap-2 h-11 px-5 rounded-2xl bg-white border border-black/10 text-neutral-900 shadow-sm hover:bg-black hover:text-white hover:border-black transition-all duration-200 active:scale-95 cursor-pointer"
                title="View full case study"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                <Info size={16} />
                <span>Case Study</span>
              </button>

              <a
                href={currentProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 h-11 px-5 rounded-2xl bg-white border border-black/10 text-neutral-900 shadow-sm hover:bg-black hover:text-white hover:border-black transition-all duration-200 active:scale-95 cursor-pointer text-decoration-none"
                title="View repository on GitHub"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <Github size={16} />
                <span>Code</span>
                <ExternalLink size={14} className="opacity-60 group-hover:opacity-100" />
              </a>

              <div
                className="ml-2 px-3 py-1.5 rounded-xl bg-black/5 text-xs font-semibold text-neutral-500"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                0{activeIdx + 1} / 0{PROJECTS_DATA.length}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Rich Solid Colored 3D Stacked Cards */}
          <div className="col-span-7 relative w-full h-[min(520px,calc(100vh-120px))] flex items-center justify-center">
            {PROJECTS_DATA.map((project, index) => (
              <div
                key={project.id}
                ref={el => {
                  cardsRef.current[index] = el;
                }}
                onClick={() => handleOpenDetails(project)}
                className="absolute inset-0 w-full h-full rounded-[48px] p-10 flex items-center justify-center overflow-hidden border border-black/10 [will-change:transform,opacity]"
                style={{
                  backgroundColor: project.bgTint,
                }}
              >
                <div className="absolute top-6 right-6 z-30 w-10 h-10 rounded-2xl bg-white border border-black/10 shadow-md flex items-center justify-center text-black transition-transform duration-300 hover:scale-110">
                  <ExternalLink size={16} />
                </div>

                {project.previewType === 'coding-platform' && <CodingPlatformSandbox />}
                {project.previewType === 'gesture-meme' && <GestureMemeSandbox />}
                {project.previewType === 'smart-recovery' && <SmartRecoverySandbox />}
                {project.previewType === 'financial-shocks' && <FinancialShocksSandbox />}
                {project.previewType === 'iot-security' && <IotSecuritySandbox />}
                <SimulatedNote className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Fluid Project Stream (< 1024px) */}
      <div className="lg:hidden block w-full max-w-2xl mx-auto py-12 px-4 sm:px-6 space-y-12">
        <div className="text-center mb-6">
          <span
            className="px-3 py-1 rounded-full bg-neutral-900 text-white text-[11px] font-bold tracking-widest uppercase shadow-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Projects Showcase
          </span>
          <h2
            className="mt-3 text-3xl font-bold text-neutral-900"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Featured Works
          </h2>
        </div>

        {PROJECTS_DATA.map((project, idx) => (
          <div
            key={project.id}
            className="bg-white rounded-3xl p-5 sm:p-7 border border-black/10 shadow-md space-y-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-neutral-900 text-white text-[10px] font-bold tracking-wider uppercase">
                0{idx + 1} / 0{PROJECTS_DATA.length}
              </span>
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h3
              className="font-bold text-neutral-900 text-xl sm:text-2xl leading-snug"
              style={{ fontFamily: "'Manrope', sans-serif" }}
            >
              {project.title}
            </h3>

            {/* Interactive Sandbox Simulator Card */}
            <div
              className="w-full rounded-2xl p-3 sm:p-5 flex items-center justify-center overflow-hidden border border-black/10"
              style={{ backgroundColor: project.bgTint }}
            >
              {project.previewType === 'coding-platform' && <CodingPlatformSandbox />}
              {project.previewType === 'gesture-meme' && <GestureMemeSandbox />}
              {project.previewType === 'smart-recovery' && <SmartRecoverySandbox />}
              {project.previewType === 'financial-shocks' && <FinancialShocksSandbox />}
              {project.previewType === 'iot-security' && <IotSecuritySandbox />}
            </div>

            <div className="!mt-2 text-center">
              <SimulatedNote />
            </div>

            {/* Description */}
            <p
              className="text-xs sm:text-sm leading-relaxed text-neutral-600 font-normal"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {project.description}
            </p>

            {/* Key Features */}
            <div className="space-y-1.5 text-xs text-neutral-700">
              {project.keyFeatures.slice(0, 2).map((feat, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-neutral-900 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-lg bg-neutral-100 border border-black/5 text-[10.5px] font-medium text-neutral-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleOpenDetails(project)}
                className="flex-1 flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-neutral-900 text-white text-xs font-semibold shadow-sm hover:bg-black transition-all cursor-pointer"
              >
                <Info size={14} />
                <span>Case Study</span>
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-neutral-100 border border-black/10 text-neutral-900 text-xs font-semibold hover:bg-neutral-200 transition-all text-decoration-none cursor-pointer"
              >
                <Github size={14} />
                <span>Code</span>
                <ExternalLink size={12} className="opacity-60" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* CASE STUDY DETAIL MODAL (Fixed Z-Index, Independent Scroll with Lenis Prevention) */}
      {/* ========================================================================= */}
      {selectedProject && (
        <div
          data-lenis-prevent="true"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-md transition-opacity duration-300 animate-fadeIn"
          onClick={handleCloseDetails}
        >
          <div
            ref={modalContentRef}
            data-lenis-prevent="true"
            className="custom-modal-scroll relative w-full max-w-2xl max-h-[85vh] bg-white rounded-3xl p-6 sm:p-8 md:p-10 overflow-y-auto overscroll-contain shadow-2xl border border-black/10 transform transition-all duration-300 animate-scaleUp z-[100000]"
            style={{
              boxShadow: '0 35px 90px rgba(0,0,0,0.3)',
              fontFamily: "'Inter', sans-serif",
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseDetails}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 bg-neutral-100 rounded text-neutral-700">
                  Project {selectedProject.number}
                </span>
                <span className="text-xs font-medium text-neutral-500">{selectedProject.category}</span>
              </div>
              <h3
                id="modal-project-title"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  fontWeight: 800,
                  color: '#1a1a1a',
                  lineHeight: 1.15,
                }}
              >
                {selectedProject.title}
              </h3>
            </div>


            {/* Overview */}
            <div className="space-y-6 text-neutral-700 text-sm sm:text-base leading-relaxed">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                  Overview
                </h4>
                <p>{selectedProject.description}</p>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-neutral-50 rounded-2xl border border-neutral-200/60">
                <div>
                  <span className="text-xs font-semibold text-red-600 uppercase block mb-1">Problem</span>
                  <p className="text-xs text-neutral-600 leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-emerald-600 uppercase block mb-1">Solution</span>
                  <p className="text-xs text-neutral-600 leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  Key Implemented Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Planned Features if any */}
              {selectedProject.plannedFeatures && selectedProject.plannedFeatures.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                    Planned Architecture & Upgrades
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.plannedFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600">
                        <Clock size={16} className="text-amber-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white border border-neutral-200 rounded-full text-xs font-medium text-neutral-800 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseDetails}
                  className="px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-black text-white font-semibold text-sm hover:bg-neutral-800 transition-colors shadow-md text-decoration-none"
                  style={{ textDecoration: 'none' }}
                >
                  <Github size={16} />
                  <span>View Repository</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animation & Custom Scrollbar Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.28s ease-out forwards;
        }
        .animate-scaleUp {
          animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .custom-modal-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.18) transparent;
        }
        .custom-modal-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .custom-modal-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-modal-scroll::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.18);
          border-radius: 9999px;
        }
        .custom-modal-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.35);
        }
        .custom-modal-scroll::-webkit-scrollbar-button {
          display: none;
          width: 0;
          height: 0;
        }
      `}</style>
    </section>
  );
}
