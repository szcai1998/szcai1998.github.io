import { useState } from 'react';
import { Heart, Fingerprint } from 'lucide-react';

interface Skill {
    id: string;
    name: string;
    x: number;
    y: number;
    desc: string;
}

const HumanEssence = () => {
    const [activeNode, setActiveNode] = useState<Skill | null>(null);

    const skills: Skill[] = [
        { id: 'h1', name: "Radical Empathy", x: 50, y: 20, desc: "AI can simulate sentiment, but only humans can feel shared experience. This is the foundation of trust." },
        { id: 'h2', name: "Strategic Ethics", x: 20, y: 60, desc: "Navigating grey areas where data optimization conflicts with human values." },
        { id: 'h3', name: "Ambiguity Mgmt", x: 80, y: 60, desc: "Thriving in chaos. AI requires clear prompts; humans excel when the prompt is undefined." }
    ];

    return (
        <div className="w-full lg:w-1/2 relative min-h-[400px]">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Heart className="text-yellow-500" /> The Human Essence
            </h3>

            <div className="relative w-full h-[350px] bg-white/20 backdrop-blur-sm rounded-3xl border border-white/40 shadow-inner overflow-hidden">
                {/* SVG Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line x1="50%" y1="50%" x2="50%" y2="25%" stroke="#eab308" strokeWidth="2" strokeDasharray="4" className="opacity-50" />
                    <line x1="50%" y1="50%" x2="25%" y2="70%" stroke="#eab308" strokeWidth="2" strokeDasharray="4" className="opacity-50" />
                    <line x1="50%" y1="50%" x2="75%" y2="70%" stroke="#eab308" strokeWidth="2" strokeDasharray="4" className="opacity-50" />
                </svg>

                {/* Central Core */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-slate-900 border-4 border-yellow-400 flex items-center justify-center z-10 shadow-lg shadow-yellow-400/20">
                    <Fingerprint className="text-yellow-400" />
                </div>

                {/* Nodes */}
                {skills.map((skill) => (
                    <button
                        key={skill.id}
                        onClick={() => setActiveNode(skill)}
                        className="absolute w-24 h-24 flex flex-col items-center justify-center p-2 rounded-full bg-white/80 hover:bg-yellow-100 hover:scale-110 transition-all cursor-pointer border-2 border-slate-100 hover:border-yellow-400 shadow-sm z-20 group"
                        style={{ top: `${skill.y}%`, left: `${skill.x}%`, transform: 'translate(-50%, -50%)' }}
                    >
                        <div className="w-2 h-2 rounded-full bg-yellow-500 mb-1 animate-pulse"></div>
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

export default HumanEssence;
