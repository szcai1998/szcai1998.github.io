
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="relative z-10 border-t border-slate-200 bg-white/40 backdrop-blur-md pt-16 pb-8 px-6 mt-12">
    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-6 h-6 rounded-md bg-slate-900 flex items-center justify-center text-white">
            <Sparkles size={14} fill="currentColor" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            AIvise
          </span>
        </div>
        <p className="text-slate-500 max-w-sm mb-6">
          Optimistic futurism for the enterprise. Building the Centaur workforce of tomorrow.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-slate-900 mb-6">System</h4>
        <ul className="space-y-4 text-slate-600 text-sm">
          <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
          <li><Link to="/briefing" className="hover:text-blue-600">Briefing</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
        <ul className="space-y-4 text-slate-600 text-sm">
          <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-blue-600">Terms</a></li>
        </ul>
      </div>
    </div>

    <div className="max-w-6xl mx-auto pt-8 border-t border-slate-200 text-center md:text-left text-slate-400 text-sm flex flex-col md:flex-row justify-between items-center">
      <p>© 2026 AIvise Inc. All rights reserved.</p>
      <p className="mt-2 md:mt-0 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
        Systems Operational
      </p>
    </div>
  </footer>
);

export default Footer;
