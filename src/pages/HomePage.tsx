import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';

const HomePage = () => (
    <div className="animate-fade-in-up">
        <VideoBackground />

        {/* HERO SECTION */}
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
    </div>
);

export default HomePage;
