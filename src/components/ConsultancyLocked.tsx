
import { Lock } from 'lucide-react';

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

export default ConsultancyLocked;
