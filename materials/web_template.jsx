import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, Zap, ArrowRight, Layers, Fingerprint, Menu, X, Globe, Calendar, User, Search, Mail, Lock, Code, Image as ImageIcon, Video, Cpu, Activity, Heart, Shield, Lightbulb } from 'lucide-react';

// --- EMBEDDED DATA ---

const newsData = [
  {
    "id": 1,
    "date": "FEB 2026",
    "title": "The Reasoning Models Arrive",
    "summary": "New architecture moves beyond token prediction to multi-step reasoning chains. What this means for enterprise strategy.",
    "category": "Technology"
  },
  {
    "id": 2,
    "date": "JAN 2026",
    "title": "The Interface Dissolution",
    "summary": "Why screens are disappearing in favor of ambient computing and voice-first interaction layers.",
    "category": "Design"
  },
  {
    "id": 3,
    "date": "DEC 2025",
    "title": "Regulation Update: The EU AI Act",
    "summary": "Compliance strategies for the new transparency requirements affecting high-risk automated systems.",
    "category": "Policy"
  }
];

const toolsData = [
  {
    "id": "t1",
    "name": "Cursor",
    "category": "Coding",
    "difficulty": "High",
    "bestFor": "Rapid Prototyping",
    "icon": "Code"
  },
  {
    "id": "t2",
    "name": "Midjourney",
    "category": "Visuals",
    "difficulty": "Medium",
    "bestFor": "Concept Art",
    "icon": "Image"
  },
  {
    "id": "t3",
    "name": "Perplexity",
    "category": "Research",
    "difficulty": "Low",
    "bestFor": "Deep Dives",
    "icon": "Search"
  },
  {
    "id": "t4",
    "name": "Runway",
    "category": "Video",
    "difficulty": "High",
    "bestFor": "Motion Graphics",
    "icon": "Video"
  }
];

// --- SHARED COMPONENTS ---

const Background = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    {/* The "AI" Force (Electric Blue) */}
    <div className="absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-gradient-to-br from-blue-500/40 to-cyan-400/40 rounded-full blur-[120px] animate-orbit-1 mix-blend-multiply"></div>

    {/* The "Human" Force (Neon Yellow/Lime) */}
    <div className="absolute bottom-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-gradient-to-tr from-yellow-300/40 to-lime-400/40 rounded-full blur-[120px] animate-orbit-2 mix-blend-multiply"></div>

    {/* Texture Overlay */}
    <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"></div>
  </div>
);

const Navbar = ({ activePage, navigate, mobileMenuOpen, setMobileMenuOpen, isScrolled }) => (
  <nav
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 px-6' : 'py-6 px-6'
      }`}
  >
    <div
      className={`max-w-6xl mx-auto flex items-center justify-between transition-all duration-500 ${isScrolled
        ? 'bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg shadow-blue-900/5 rounded-full px-6 py-3'
        : 'bg-transparent px-0 py-2'
        }`}
    >
      <button onClick={() => navigate('home')} className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-yellow-400 flex items-center justify-center text-white shadow-inner group-hover:scale-105 transition-transform">
          <Sparkles size={18} fill="currentColor" />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-800">
          AIvise
        </span>
      </button>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <button onClick={() => navigate('home')} className={`hover:text-blue-600 transition-colors ${activePage === 'home' ? 'text-blue-600 font-bold' : ''}`}>The Way</button>
        <button onClick={() => navigate('briefing')} className={`hover:text-blue-600 transition-colors ${activePage === 'briefing' ? 'text-blue-600 font-bold' : ''}`}>Intelligence Briefing</button>
        <button className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 transition-all hover:scale-105 shadow-lg shadow-slate-900/20 active:scale-95 flex items-center gap-2">
          <Lock size={14} /> Consultancy
        </button>
      </div>

      <button
        className="md:hidden text-slate-800"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X /> : <Menu />}
      </button>
    </div>

    {mobileMenuOpen && (
      <div className="absolute top-full left-4 right-4 mt-2 p-4 bg-white/90 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl flex flex-col gap-4 text-center md:hidden animate-fade-in-down">
        <button onClick={() => { navigate('home'); setMobileMenuOpen(false); }}>The Way</button>
        <button onClick={() => { navigate('briefing'); setMobileMenuOpen(false); }}>Intelligence Briefing</button>
      </div>
    )}
  </nav>
);

const Footer = () => (
  <footer className="relative z-10 border-t border-slate-200 bg-white/40 backdrop-blur-md pt-16 pb-8 px-6 mt-12">
    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-6 h-6 rounded-md bg-slate-900 flex items-center justify-center text-white">
            <Sparkles size={14} fill="currentColor" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            AIvise
          </span>
        </div>
        <p className="text-slate-500 max-w-sm mb-6">
          Optimistic futurism for the enterprise. Building the Centaur workforce of tomorrow.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-slate-900 mb-6">System</h4>
        <ul className="space-y-4 text-slate-600 text-sm">
          <li><a href="#" className="hover:text-blue-600">The Way</a></li>
          <li><a href="#" className="hover:text-blue-600">Briefing</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
        <ul className="space-y-4 text-slate-600 text-sm">
          <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-blue-600">Terms</a></li>
        </ul>
      </div>
    </div>

    <div className="max-w-6xl mx-auto pt-8 border-t border-slate-200 text-center md:text-left text-slate-400 text-sm flex flex-col md:flex-row justify-between items-center">
      <p>© 2026 AIvise Inc. All rights reserved.</p>
      <p className="mt-2 md:mt-0 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-lime-500"></span>
        Systems Operational
      </p>
    </div>
  </footer>
);

// --- FEATURE A: INTELLIGENCE BRIEFING (TIMELINE) ---
const IntelligenceBriefing = () => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in-up">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-white/60 shadow-sm mb-4">
            <Activity size={14} className="text-blue-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">System Data Upload</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-4">
            Intelligence Briefing
          </h1>
          <p className="text-slate-600 text-lg">Monthly downloads for the augmented mind.</p>
        </div>

        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-lime-400 to-transparent transform -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12">
            {newsData.map((item, index) => (
              <div key={item.id} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                {/* Content Card */}
                <div className="w-full md:w-1/2">
                  <div className="group relative p-8 rounded-3xl bg-white/40 backdrop-blur-md border border-white/50 hover:bg-white/60 hover:shadow-xl hover:shadow-blue-900/5 transition-all">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2 block">{item.category}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.summary}</p>
                    <button className="text-xs font-bold text-slate-800 flex items-center gap-1 hover:gap-2 transition-all">
                      Read Analysis <ArrowRight size={12} />
                    </button>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-lg"></div>
                </div>

                {/* Date Label */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <span className={`text-sm font-bold text-slate-400 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:pl-8'} block`}>
                    {item.date}
                  </span>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- FEATURE B: THE WAY OF CENTAUR ---

// Sub-component: AI Armory (Bento Grid)
const AIArmory = () => {
  const getIcon = (name) => {
    switch (name) {
      case 'Code': return <Code size={24} />;
      case 'Image': return <ImageIcon size={24} />;
      case 'Search': return <Search size={24} />;
      case 'Video': return <Video size={24} />;
      default: return <Cpu size={24} />;
    }
  };

  return (
    <div className="w-full lg:w-1/2">
      <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <Cpu className="text-blue-500" /> The AI Armory
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {toolsData.map((tool) => (
          <div key={tool.id} className="group relative p-6 rounded-2xl bg-white/30 backdrop-blur-md border border-white/50 hover:bg-blue-50/50 hover:border-blue-200 transition-all cursor-default overflow-hidden">
            <div className="absolute inset-0 bg-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Default State */}
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/60 flex items-center justify-center text-blue-600 mb-3 shadow-sm">
                {getIcon(tool.icon)}
              </div>
              <h4 className="font-bold text-slate-800">{tool.name}</h4>
              <p className="text-xs text-slate-500">{tool.category}</p>
            </div>

            {/* Hover Reveal Stats */}
            <div className="absolute inset-0 bg-white/95 backdrop-blur-xl p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Difficulty</span>
                  <span className={`font-bold ${tool.difficulty === 'High' ? 'text-red-500' : 'text-green-500'}`}>{tool.difficulty}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Best For</span>
                  <span className="font-bold text-slate-800">{tool.bestFor}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Sub-component: Human Essence (Skill Tree)
const HumanEssence = () => {
  const [activeNode, setActiveNode] = useState(null);

  const skills = [
    { id: 'h1', name: "Radical Empathy", x: 50, y: 20, desc: "AI can simulate sentiment, but only humans can feel shared experience. This is the foundation of trust." },
    { id: 'h2', name: "Strategic Ethics", x: 20, y: 60, desc: "Navigating grey areas where data optimization conflicts with human values." },
    { id: 'h3', name: "Ambiguity Mgmt", x: 80, y: 60, desc: "Thriving in chaos. AI requires clear prompts; humans excel when the prompt is undefined." }
  ];

  return (
    <div className="w-full lg:w-1/2 relative min-h-[400px]">
      <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <Heart className="text-lime-500" /> The Human Essence
      </h3>

      <div className="relative w-full h-[350px] bg-white/20 backdrop-blur-sm rounded-3xl border border-white/40 shadow-inner overflow-hidden">
        {/* SVG Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line x1="50%" y1="50%" x2="50%" y2="25%" stroke="#a3e635" strokeWidth="2" strokeDasharray="4" className="opacity-50" />
          <line x1="50%" y1="50%" x2="25%" y2="70%" stroke="#a3e635" strokeWidth="2" strokeDasharray="4" className="opacity-50" />
          <line x1="50%" y1="50%" x2="75%" y2="70%" stroke="#a3e635" strokeWidth="2" strokeDasharray="4" className="opacity-50" />
        </svg>

        {/* Central Core */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-slate-900 border-4 border-lime-400 flex items-center justify-center z-10 shadow-lg shadow-lime-400/20">
          <Fingerprint className="text-lime-400" />
        </div>

        {/* Nodes */}
        {skills.map((skill) => (
          <button
            key={skill.id}
            onClick={() => setActiveNode(skill)}
            className="absolute w-24 h-24 flex flex-col items-center justify-center p-2 rounded-full bg-white/80 hover:bg-lime-100 hover:scale-110 transition-all cursor-pointer border-2 border-slate-100 hover:border-lime-400 shadow-sm z-20 group"
            style={{ top: `${skill.y}%`, left: `${skill.x}%`, transform: 'translate(-50%, -50%)' }}
          >
            <div className="w-2 h-2 rounded-full bg-lime-500 mb-1 animate-pulse"></div>
            <span className="text-[10px] font-bold text-center leading-tight text-slate-800">{skill.name}</span>
          </button>
        ))}

        {/* Modal Overlay */}
        {activeNode && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-xl z-30 p-8 flex flex-col justify-center items-center text-center animate-fade-in-up">
            <h4 className="text-xl font-bold text-slate-900 mb-2">{activeNode.name}</h4>
            <p className="text-slate-600 text-sm mb-4">{activeNode.desc}</p>
            <button
              onClick={() => setActiveNode(null)}
              className="px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200"
            >
              Close Node
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const WayOfCentaur = () => {
  return (
    <div className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">THE WAY OF CENTAUR</h2>
        <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-lime-600 font-medium">
          Master the Machine. Elevate the Human.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <AIArmory />
        <HumanEssence />
      </div>
    </div>
  );
};

// --- FEATURE C: LOCKED CONSULTANCY ---
const ConsultancyLocked = () => {
  return (
    <div className="py-24 px-6">
      <div className="max-w-4xl mx-auto relative group">
        <div className="absolute inset-0 bg-slate-900/5 rounded-[2rem] transform translate-y-2 scale-[0.98]"></div>
        <div className="relative bg-white/10 backdrop-blur-md border border-white/40 rounded-[2rem] p-12 text-center overflow-hidden">

          {/* Locked Overlay Pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-6">
              <Lock size={32} />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">Enterprise Consultancy Module</h3>
            <div className="flex items-center gap-2 text-blue-600 font-mono text-sm mb-8">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Initializing...
            </div>

            <div className="w-full max-w-md bg-white/50 backdrop-blur-sm p-2 rounded-full border border-white/60 flex shadow-sm">
              <input
                type="email"
                placeholder="Enter work email"
                className="flex-1 bg-transparent px-4 py-2 outline-none text-slate-800 placeholder:text-slate-400"
              />
              <button className="bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition-colors">
                Notify When Active
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- HOME PAGE COMPONENT ---
const HomePage = () => (
  <div className="animate-fade-in-up">
    {/* EXISTING HERO (Unchanged as per instructions to only reorganize) */}
    <section className="relative z-10 pt-40 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-white/60 shadow-sm mb-8">
          <div className="flex -space-x-1">
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Human Intuition × Machine Scale</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-slate-900 mb-8 tracking-tight">
          Biology meets <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-yellow-500">Binary.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          We are AIvise. We bridge the gap between human creativity and artificial velocity.
        </p>
      </div>
    </section>

    {/* NEW SECTIONS */}
    <WayOfCentaur />
    <ConsultancyLocked />
  </div>
);

// --- MAIN APP COMPONENT ---
const App = () => {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'briefing'
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-yellow-200 selection:text-blue-900 overflow-x-hidden relative">
      <Background />
      <Navbar
        activePage={activePage}
        navigate={setActivePage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        isScrolled={isScrolled}
      />

      {activePage === 'home' && <HomePage />}
      {activePage === 'briefing' && <IntelligenceBriefing />}

      <Footer />

      <style>{`
        @keyframes orbit-1 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-50px, 80px) scale(1.1); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes orbit-2 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(50px, -80px) scale(1.1); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-orbit-1 { animation: orbit-1 15s ease-in-out infinite; }
        .animate-orbit-2 { animation: orbit-2 18s ease-in-out infinite reverse; }
        .animate-fade-in-down { animation: fadeInDown 0.5s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
      `}</style>
    </div>
  );
};

export default App;

