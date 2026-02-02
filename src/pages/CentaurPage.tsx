
import WayOfCentaur from '../components/WayOfCentaur';

const CentaurPage = () => {
    return (
        <div className="pt-32 pb-24 px-6 animate-fade-in-up">
            <div className="max-w-6xl mx-auto text-center mb-16">
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                    The Centaur Model
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    The future belongs neither to humans nor machines, but to the seamless integration of both.
                </p>
            </div>
            <WayOfCentaur />

            {/* Future Expansion Placeholders */}
            <div className="max-w-6xl mx-auto mt-24 grid md:grid-cols-2 gap-12 opacity-80">
                <div className="p-8 border border-dashed border-slate-300 rounded-3xl text-center">
                    <p className="text-slate-400 font-mono text-sm">Dashboard Module Loading...</p>
                </div>
                <div className="p-8 border border-dashed border-slate-300 rounded-3xl text-center">
                    <p className="text-slate-400 font-mono text-sm">Dashboard Module Loading...</p>
                </div>
            </div>
        </div>
    );
};

export default CentaurPage;
