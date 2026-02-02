
const Background = () => (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* The "AI" Force (Deep Blue) */}
        <div className="absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-gradient-to-br from-blue-600/50 to-indigo-600/40 rounded-full blur-[120px] animate-orbit-1 mix-blend-multiply"></div>

        {/* The "Human" Force (Bright Yellow) */}
        <div className="absolute bottom-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-gradient-to-tr from-yellow-400/50 to-orange-300/40 rounded-full blur-[120px] animate-orbit-2 mix-blend-multiply"></div>

        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"></div>
    </div>
);

export default Background;
