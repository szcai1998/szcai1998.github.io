
import { Cpu, Code, Image as ImageIcon, Search, Video } from 'lucide-react';
import { toolsData } from '../data/tools';

const AIArmory = () => {
    const getIcon = (name: string) => {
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

export default AIArmory;
