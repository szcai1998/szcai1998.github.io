
import AIArmory from './AIArmory';
import HumanEssence from './HumanEssence';

const WayOfCentaur = () => {
    return (
        <div className="py-24 px-6 max-w-6xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">THE WAY OF CENTAUR</h2>
                <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-yellow-500 font-medium">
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

export default WayOfCentaur;
