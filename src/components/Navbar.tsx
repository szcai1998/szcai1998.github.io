import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo2.webp';

const Navbar = ({ isScrolled }: { isScrolled: boolean }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const activePage = location.pathname.replace(/\/$/, '') || '/';

    const navLinkClass = (path: string) =>
        `text-sm font-medium transition-colors hover:text-brand-blue ${activePage === path ? 'text-brand-blue font-bold' : 'text-slate-300'}`;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 px-6' : 'py-6 px-6'
                }`}
        >
            <div
                className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ${isScrolled
                    ? 'bg-brand-charcoal/80 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/20 rounded-full px-6 py-3'
                    : 'bg-transparent px-0 py-2'
                    }`}
            >
                <Link to="/" className="flex items-center gap-3 group">
                    <img src={logo} alt="AIvise Logo" className="w-8 h-8 rounded-lg group-hover:scale-105 transition-transform" />
                    <span className="font-bold text-xl tracking-tight text-white group-hover:text-brand-blue transition-colors">
                        AIvise
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className={navLinkClass('/')}>Home</Link>
                    <Link to="/centaur" className={navLinkClass('/centaur')}>Centaur Model</Link>
                    <Link to="/briefing" className={navLinkClass('/briefing')}>Briefing</Link>
                    <a href="/blog/" className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-blue">Blog</a>

                    <Link to="/contact" className="bg-white text-brand-charcoal px-5 py-2 rounded-full font-bold text-sm hover:bg-brand-blue hover:text-white transition-all hover:scale-105 shadow-lg active:scale-95 flex items-center gap-2 group">
                        Start Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <button
                    type="button"
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileMenuOpen}
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="absolute top-full left-4 right-4 mt-2 p-6 bg-brand-charcoal/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-6 text-center md:hidden animate-fade-in-down z-50">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-white font-medium text-lg">Home</Link>
                    <Link to="/centaur" onClick={() => setMobileMenuOpen(false)} className="text-white font-medium text-lg">Centaur Model</Link>
                    <Link to="/briefing" onClick={() => setMobileMenuOpen(false)} className="text-white font-medium text-lg">Briefing</Link>
                    <a href="/blog/" className="text-white font-medium text-lg">Blog</a>
                    <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="bg-brand-blue text-white py-3 rounded-xl font-bold">Start Now</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
