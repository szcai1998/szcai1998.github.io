import { ArrowRight, Brain, Users, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';
import VideoBackground from '../components/VideoBackground';

const HomePage = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <div className="min-h-screen text-slate-100 selection:bg-brand-blue selection:text-white">
            {/* --- SECTION 1: ORIGINAL VIDEO HERO (Fixed Background) --- */}
            <VideoBackground />

            <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6">
                {/* Slogan */}
                <h1 className="text-5xl md:text-8xl font-bold leading-tight text-slate-900 mb-8 tracking-tighter drop-shadow-sm">
                    AIvise <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-yellow-500 font-medium tracking-normal text-4xl md:text-6xl block mt-4">
                        The Way of Centaur
                    </span>
                </h1>

                {/* CTA */}
                <Link
                    to="/centaur"
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-bold text-lg shadow-xl shadow-blue-900/20 hover:scale-105 hover:shadow-2xl transition-all duration-300 overflow-hidden mt-8"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10">Become Centaur</span>
                    <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
            </section>

            {/* --- SECTION 2: SCROLLABLE NEW CONTENT (Dark Mode) --- */}
            <div className="relative z-20 bg-brand-charcoal shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                <SEOHead
                    title="AIvise | Mastering Human-AI Symbiosis"
                    description="AIvise empowers researchers and enterprises to navigate the AI age through the Centaur methodology."
                />

                {/* HERO SECTION (New) */}
                <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 z-0 opacity-20">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 blur-[150px] rounded-full mix-blend-screen animate-pulse" />
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent blur-[150px] rounded-full mix-blend-screen" />
                    </div>

                    <div className="relative z-10 max-w-5xl mx-auto">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            <motion.span variants={fadeIn} className="inline-block py-1 px-3 rounded-full bg-blue-600/10 text-blue-500 border border-blue-600/20 text-sm font-medium tracking-wide mb-6">
                                THE FUTURE OF WORK IS HYBRID
                            </motion.span>

                            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-8">
                                Mastering the <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-brand-accent to-white">
                                    Human-AI Symbiosis
                                </span>
                            </motion.h1>

                            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                                AIvise empowers researchers and enterprises to navigate the AI age through the
                                <strong className="text-white font-semibold"> "Centaur" methodology</strong>—combining
                                the raw power of Artificial Intelligence with the unique strategic depth of Human Intelligence.
                            </motion.p>

                            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/centaur"
                                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                                >
                                    Explore the Methodology
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 text-white rounded-full font-semibold text-lg border border-slate-700 hover:bg-slate-700 transition-all hover:scale-105"
                                >
                                    Partner With Us
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* PROBLEM / SOLUTION */}
                <section className="py-24 px-6 bg-brand-dark relative z-10">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeIn}
                            className="text-center mb-16"
                        >
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">The AI Paradox</h2>
                            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                                Most treat AI as a search engine or a magic wand. This leads to mediocre results and a dangerous loss of human oversight.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            {/* The Problem */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="bg-red-500/5 border border-red-500/10 p-8 rounded-2xl"
                            >
                                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-6 text-red-400">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white">The "Magic Wand" Trap</h3>
                                <ul className="space-y-4 text-slate-400">
                                    <li className="flex gap-3">
                                        <span className="text-red-500">✕</span>
                                        <span>Passive consumption of AI output</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-red-500">✕</span>
                                        <span>Hallucinations accepted as fact</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-red-500">✕</span>
                                        <span>Erosion of critical thinking skills</span>
                                    </li>
                                </ul>
                            </motion.div>

                            {/* The Solution */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="bg-blue-600/5 border border-blue-600/20 p-8 rounded-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[50px] rounded-full" />
                                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                                    <Brain className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white">The "Centaur" Blueprint</h3>
                                <ul className="space-y-4 text-slate-400">
                                    <li className="flex gap-3">
                                        <span className="text-blue-600">✓</span>
                                        <span>Active orchestration of multi-step workflows</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-blue-600">✓</span>
                                        <span>Rigorous human auditing and curation</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-blue-600">✓</span>
                                        <span>Enhanced creativity and strategic depth</span>
                                    </li>
                                </ul>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* PILLARS */}
                <section className="py-24 px-6 bg-brand-charcoal">
                    <div className="max-w-7xl mx-auto">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-center mb-16"
                        >
                            Our Pillars
                        </motion.h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Workshop */}
                            <Link to="/centaur" className="group">
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className="h-full bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:border-blue-600/50 transition-colors"
                                >
                                    <Users className="w-10 h-10 text-blue-600 mb-6" />
                                    <h3 className="text-2xl font-bold mb-4">Workshops</h3>
                                    <p className="text-slate-400 mb-6">
                                        Hands-on training for individuals and teams to master the Centaur workflow.
                                    </p>
                                    <span className="text-blue-600 font-semibold group-hover:translate-x-2 transition-transform inline-block">Learn more →</span>
                                </motion.div>
                            </Link>

                            {/* Consulting */}
                            <Link to="/contact?type=Consulting" className="group">
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className="h-full bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:border-blue-600/50 transition-colors"
                                >
                                    <Shield className="w-10 h-10 text-brand-accent mb-6" />
                                    <h3 className="text-2xl font-bold mb-4">Consulting</h3>
                                    <p className="text-slate-400 mb-6">
                                        Custom AI integration and improvement plans for startups and enterprises.
                                    </p>
                                    <span className="text-brand-accent font-semibold group-hover:translate-x-2 transition-transform inline-block">Get in touch →</span>
                                </motion.div>
                            </Link>

                            {/* Knowledge */}
                            <Link to="/briefing" className="group">
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className="h-full bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:border-blue-600/50 transition-colors"
                                >
                                    <Brain className="w-10 h-10 text-purple-400 mb-6" />
                                    <h3 className="text-2xl font-bold mb-4">Knowledge</h3>
                                    <p className="text-slate-400 mb-6">
                                        Understanding the trajectory of AI to stay ahead of the curve.
                                    </p>
                                    <span className="text-purple-400 font-semibold group-hover:translate-x-2 transition-transform inline-block">Read Briefing →</span>
                                </motion.div>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default HomePage;
