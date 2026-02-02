
import { Activity, ArrowRight } from 'lucide-react';
import { newsData } from '../data/news';

const IntelligenceBriefingPage = () => {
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

export default IntelligenceBriefingPage;
