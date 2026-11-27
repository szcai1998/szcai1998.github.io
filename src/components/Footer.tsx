
import logo from '../assets/logo2.webp';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="relative z-10 border-t border-slate-800 bg-brand-charcoal pt-16 pb-8 px-6 mt-0">
    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <img src={logo} alt="AIvise Logo" className="w-8 h-8 rounded-lg" />
          <span className="font-bold text-xl tracking-tight text-white">
            AIvise
          </span>
        </div>
        <p className="text-slate-400 max-w-sm mb-6">
          Optimistic futurism for the enterprise. Building the Centaur workforce of tomorrow.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-white mb-6">System</h4>
        <ul className="space-y-4 text-slate-400 text-sm">
          <li><Link to="/" className="hover:text-brand-blue transition-colors">Home</Link></li>
          <li><Link to="/centaur" className="hover:text-brand-blue transition-colors">Centaur Model</Link></li>
          <li><Link to="/briefing" className="hover:text-brand-blue transition-colors">Briefing</Link></li>
          <li><a href="/blog/" className="hover:text-brand-blue transition-colors">Blog</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-white mb-6">Legal</h4>
        <ul className="space-y-4 text-slate-400 text-sm">
          <li><Link to="/legal" className="hover:text-brand-blue transition-colors">Legal & Compliance</Link></li>
        </ul>
      </div>
    </div>

    <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800 text-center md:text-left text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center">
      <p>© 2026 AIvise Inc. All rights reserved.</p>
      <p className="mt-2 md:mt-0 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Systems Operational
      </p>
    </div>
  </footer>
);

export default Footer;
