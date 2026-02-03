import { motion } from 'framer-motion';
import { Activity, ArrowRight, Clock, Zap } from 'lucide-react';
import { newsData } from '../data/news';
import SEOHead from '../components/SEOHead';

const BriefingPage = () => {
    return (
        <div className="bg-brand-charcoal min-h-screen text-slate-100 pb-24">
            <SEOHead
                title="Intelligence Briefing | AIvise"
                description="A historical and futuristic synthesis of the AI explosion, from the Transformer paper to the Agentic era."
            />

            {/* HERO */}
            <div className="pt-32 pb-16 text-center px-6 bg-brand-dark relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-brand-blue/5 blur-[100px] pointer-events-none"></div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 mb-6 backdrop-blur-sm">
                        <Activity size={14} className="text-brand-blue" />
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">Intelligence Stream</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight drop-shadow-lg">
                        The Speed of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-accent drop-shadow-sm">Evolution</span>
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto drop-shadow-md font-medium">
                        Understanding the trajectory of AI is the only way to stay ahead of it.
                    </p>
                </motion.div>
            </div>

            {/* WHY NOW SECTION */}
            <div className="max-w-4xl mx-auto px-6 mb-24">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-slate-950/80 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl shadow-xl"
                >
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-brand-accent/10 rounded-xl text-brand-accent shrink-0">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold mb-4 text-white">Why Now?</h2>
                            <p className="text-slate-300 leading-relaxed mb-4">
                                For decades, AI was a niche academic field. Today, it is an operating system.
                                The convergence of massive compute, reasoning models, and agentic workflows has created
                                a momentary gap between what is possible and what is widely adopted.
                            </p>
                            <p className="text-white font-medium">
                                AIvise exists to bridge that gap using the Centaur methodology.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* TIMELINE */}
            <div className="max-w-4xl mx-auto px-6 relative">
                {/* Vertical Line */}
                <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue via-brand-accent to-transparent md:-translate-x-1/2"></div>

                <div className="space-y-16">
                    {newsData.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`flex flex-col md:flex-row gap-8 relative items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Content Side */}
                            <div className="w-full md:w-1/2 pl-12 md:pl-0">
                                <div className="bg-slate-900/90 backdrop-blur-sm border border-slate-700 hover:border-brand-blue/30 p-6 rounded-2xl relative group transition-colors shadow-lg">
                                    <span className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2 block">
                                        {item.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-blue transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        {item.summary}
                                    </p>
                                </div>
                            </div>

                            {/* Center Dot - Mobile: Left aligned, Desktop: Center aligned */}
                            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-3 h-full md:w-auto md:h-auto top-0 md:top-auto">
                                <div className="w-12 h-12 rounded-full bg-brand-charcoal border-4 border-brand-blue flex items-center justify-center z-10 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                                    <Clock size={16} className="text-brand-blue" />
                                </div>
                            </div>

                            {/* Year Side */}
                            <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                                <h3 className="text-4xl font-bold text-slate-500 select-none font-heading drop-shadow-md">{item.year}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-24 mb-12">
                <div className="inline-block bg-slate-900/80 backdrop-blur-sm px-8 py-6 rounded-2xl border border-white/5">
                    <p className="text-slate-200 text-lg font-medium mb-4">Don't just watch history happen.</p>
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-accent font-bold text-xl transition-colors"
                    >
                        Prepare your organization <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default BriefingPage;
