import React from 'react';
import { Menu, X, Lock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo2.png';

interface NavbarProps {
    mobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
    isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ mobileMenuOpen, setMobileMenuOpen, isScrolled }) => {
    const location = useLocation();
    const activePage = location.pathname;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 px-6' : 'py-6 px-6'
                }`}
        >
            <div
                className={`max-w-6xl mx-auto flex items-center justify-between transition-all duration-500 ${isScrolled
                    ? 'bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg shadow-blue-900/5 rounded-full px-6 py-3'
                    : 'bg-transparent px-0 py-2'
                    }`}
            >
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                        <img src={logo} alt="AIvise Logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-slate-800">
                        AIvise
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <Link to="/" className={`hover:text-blue-600 transition-colors ${activePage === '/' ? 'text-blue-600 font-bold' : ''}`}>Home</Link>
                    <Link to="/centaur" className={`hover:text-blue-600 transition-colors ${activePage === '/centaur' ? 'text-blue-600 font-bold' : ''}`}>Centaur</Link>
                    <Link to="/briefing" className={`hover:text-blue-600 transition-colors ${activePage === '/briefing' ? 'text-blue-600 font-bold' : ''}`}>Intelligence Briefing</Link>
                    <Link to="/contact" className={`hover:text-blue-600 transition-colors ${activePage === '/contact' ? 'text-blue-600 font-bold' : ''}`}>Contact</Link>
                    <button className="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 transition-all hover:scale-105 shadow-lg shadow-slate-900/20 active:scale-95 flex items-center gap-2">
                        <Lock size={14} /> Consultancy
                    </button>
                </div>

                <button
                    className="md:hidden text-slate-800"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="absolute top-full left-4 right-4 mt-2 p-4 bg-white/90 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl flex flex-col gap-4 text-center md:hidden animate-fade-in-down">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                    <Link to="/centaur" onClick={() => setMobileMenuOpen(false)}>Centaur</Link>
                    <Link to="/briefing" onClick={() => setMobileMenuOpen(false)}>Intelligence Briefing</Link>
                    <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
