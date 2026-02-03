import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cpu, Layers, GitMerge, CheckCircle, ShieldAlert, GraduationCap, Building2, ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { Link } from 'react-router-dom';

const CentaurPage = () => {
    const [activeTab, setActiveTab] = useState<'researchers' | 'companies'>('researchers');

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="bg-brand-charcoal min-h-screen text-slate-100 selection:bg-brand-blue selection:text-white pt-24 pb-24">
            <SEOHead
                title="The Centaur Methodology | AIvise"
                description="The Centaur approach combines the raw power of AI with the strategic depth of Human Intelligence."
            />

            {/* HEADER */}
            <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                >
                    <div className="inline-block bg-slate-950/90 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-accent drop-shadow-sm">Centaur Approach</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto font-medium drop-shadow-md tracking-wide">
                            Half AI, Half Human, Fully Optimized. <br />
                            Moving beyond prompts to build resilient, high-impact solutions.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* TWO PILLARS */}
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 mb-32">
                {/* Module 1: AI Engine */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-brand-dark/50 border border-brand-blue/20 p-8 rounded-3xl relative overflow-hidden group hover:border-brand-blue/50 transition-colors"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 blur-[80px] rounded-full group-hover:bg-brand-blue/10 transition-colors" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue">
                                <Cpu className="w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">Module 1: The AI Engine</h2>
                                <p className="text-brand-blue text-sm font-medium tracking-wider uppercase">The "How"</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-brand-charcoal/50 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <Layers className="w-5 h-5 text-brand-accent" />
                                    Workflow Integration
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Stop treating AI as a chatbot. Learn to weave LLMs into your existing tools and processes for seamless automation.
                                </p>
                            </div>

                            <div className="bg-brand-charcoal/50 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <GitMerge className="w-5 h-5 text-brand-accent" />
                                    Iterative Refinement
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Master the art of "Chain of Thought" prompting and multi-shot interactions to guide AI toward complex problem solving.
                                </p>
                            </div>

                            <div className="bg-brand-charcoal/50 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <Layers className="w-5 h-5 text-brand-accent" />
                                    Problem Modeling
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    defining the problem space clearly so the AI can operate effectively within constraints.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Module 2: Human Core */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-brand-dark/50 border border-purple-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-purple-500/50 transition-colors"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 blur-[80px] rounded-full group-hover:bg-purple-500/10 transition-colors" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                                <Brain className="w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">Module 2: The Human Core</h2>
                                <p className="text-purple-400 text-sm font-medium tracking-wider uppercase">The "What"</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-brand-charcoal/50 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <ShieldAlert className="w-5 h-5 text-purple-400" />
                                    Strategic Auditing
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Develop the critical eye needed to verify AI outputs, detect hallucinations, and ensure factual integrity.
                                </p>
                            </div>

                            <div className="bg-brand-charcoal/50 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-purple-400" />
                                    Ethical Decision Making
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    navigate the grey areas of AI usage, ensuring copyright compliance, data privacy, and bias mitigation.
                                </p>
                            </div>

                            <div className="bg-brand-charcoal/50 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                    <Brain className="w-5 h-5 text-purple-400" />
                                    Creative Curation
                                </h3>
                                <p className="text-slate-400 text-sm">
                                    Synthesizing disparate AI-generated ideas into a cohesive, human-centric narrative or strategy.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* AUDIENCE TABS */}
            <div className="max-w-4xl mx-auto px-6">
                <div className="flex justify-center mb-12">
                    <div className="bg-brand-dark p-1 rounded-full border border-white/10 inline-flex">
                        <button
                            onClick={() => setActiveTab('researchers')}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${activeTab === 'researchers' ? 'bg-brand-blue text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                        >
                            For Researchers
                        </button>
                        <button
                            onClick={() => setActiveTab('companies')}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${activeTab === 'companies' ? 'bg-brand-blue text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                        >
                            For Companies
                        </button>
                    </div>
                </div>

                <div className="min-h-[300px]">
                    <AnimatePresence mode="wait">
                        {activeTab === 'researchers' ? (
                            <motion.div
                                key="researchers"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="bg-gradient-to-br from-brand-charcoal to-brand-dark border border-white/10 p-10 rounded-3xl"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 hidden sm:block">
                                        <GraduationCap className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-4 text-white">Academic Deep Dive</h3>
                                        <p className="text-slate-400 mb-6 leading-relaxed">
                                            Focus on literature review acceleration, thesis structuring, and data analysis assistance.
                                            We teach you how to use AI as a tireless research assistant that respects academic integrity.
                                        </p>
                                        <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-emerald-400" />
                                                Literature Synthesis
                                            </li>
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-emerald-400" />
                                                Code Generation for Analysis
                                            </li>
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-emerald-400" />
                                                Citation Management
                                            </li>
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-emerald-400" />
                                                Grant Writing Assistance
                                            </li>
                                        </ul>
                                        <Link to="/contact?type=Workshop%20(Academic)" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">
                                            Schedule an Academic Workshop →
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="companies"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="bg-gradient-to-br from-brand-charcoal to-brand-dark border border-white/10 p-10 rounded-3xl"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="p-4 bg-brand-accent/10 rounded-2xl text-brand-accent hidden sm:block">
                                        <Building2 className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-4 text-white">Enterprise ROI & Productivity</h3>
                                        <p className="text-slate-400 mb-6 leading-relaxed">
                                            Focus on immediate productivity gains, secure internal data handling, and custom workflow automation.
                                            We help teams build "Centaur Squads" that outperform traditional hierarchies.
                                        </p>
                                        <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-brand-accent" />
                                                Internal Knowledge Base QA
                                            </li>
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-brand-accent" />
                                                Automated Reporting
                                            </li>
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-brand-accent" />
                                                Marketing Content scaling
                                            </li>
                                            <li className="flex items-center gap-2 text-sm text-slate-300">
                                                <ChevronRight className="w-4 h-4 text-brand-accent" />
                                                Secure Data Pipelines
                                            </li>
                                        </ul>
                                        <Link to="/contact?type=Consulting%20(Corporate)" className="text-brand-accent font-semibold hover:text-brand-light transition-colors">
                                            Request Corporate Training →
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div >
    );
};

export default CentaurPage;
