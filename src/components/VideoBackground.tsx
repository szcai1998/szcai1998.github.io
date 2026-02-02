import videoBg from '../assets/Website_Background.mp4';

const VideoBackground = () => (
    <div className="fixed inset-0 z-0 overflow-hidden">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2 opacity-30"
        >
            <source src={videoBg} type="video/mp4" />
        </video>

        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"></div>

        {/* Gradient Overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/90"></div>
    </div>
);

export default VideoBackground;
