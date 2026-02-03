import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, MapPin, Send, MessageSquare, Building, User } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';

const ContactPage = () => {
    const location = useLocation();
    const [inquiryType, setInquiryType] = useState('Workshop');

    // Auto-select inquiry type based on URL query param
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const type = params.get('type');
        if (type) {
            setInquiryType(type);
        }
    }, [location]);

    return (
        <div className="bg-brand-charcoal min-h-screen text-slate-100 pt-32 pb-24 px-6">
            <SEOHead
                title="Contact | AIvise"
                description="Get in touch with AIvise for workshops, consulting, or speaking engagements."
            />

            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
                            Start the <span className="text-brand-blue">Transformation</span>
                        </h1>
                        <p className="text-xl text-slate-400">
                            Ready to build your Centaur workflow? Let's talk.
                        </p>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="p-8 rounded-3xl bg-brand-dark border border-slate-800">
                            <h3 className="text-2xl font-bold text-white mb-6">Direct Channels</h3>
                            <div className="space-y-8">
                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 uppercase tracking-wider font-bold mb-1">Email</p>
                                        <a href="mailto:szcai1998@gmail.com" className="text-xl font-bold text-white hover:text-brand-blue transition-colors">szcai1998@gmail.com</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent group-hover:scale-110 transition-transform">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 uppercase tracking-wider font-bold mb-1">HQ</p>
                                        <p className="text-xl font-bold text-white">Maastricht, NL</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-blue/20 to-brand-charcoal border border-brand-blue/20">
                            <h3 className="text-xl font-bold text-white mb-4">Let's build the future together.</h3>
                            <p className="text-slate-400 mb-6">
                                We are selective with our partnerships to ensure deep impact. Tell us about your current challenges.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="p-8 rounded-3xl bg-brand-dark/80 backdrop-blur-xl border border-slate-700 shadow-2xl"
                    >
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                                        <input type="text" placeholder="Your Name" className="w-full bg-brand-charcoal border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-brand-blue text-white transition-colors placeholder:text-slate-600" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Organization</label>
                                    <div className="relative">
                                        <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                                        <input type="text" placeholder="Company / University" className="w-full bg-brand-charcoal border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-brand-blue text-white transition-colors placeholder:text-slate-600" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Inquiry Type</label>
                                <div className="relative">
                                    <select
                                        className="w-full bg-brand-charcoal border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-brand-blue text-white appearance-none cursor-pointer"
                                        value={inquiryType}
                                        onChange={(e) => setInquiryType(e.target.value)}
                                    >
                                        <option value="Workshop">Workshop Inquery</option>
                                        <option value="Startup Consulting">Startup Consulting</option>
                                        <option value="Corporate Training">Corporate Training</option>
                                        <option value="Keynote Speaking">Keynote Speaking</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                        ▼
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                                    <input type="email" placeholder="email@company.com" className="w-full bg-brand-charcoal border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-brand-blue text-white transition-colors placeholder:text-slate-600" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Current AI Workflow</label>
                                <div className="relative">
                                    <MessageSquare className="absolute left-4 top-4 text-slate-500 w-5 h-5" />
                                    <textarea
                                        placeholder="Tell us how you currently use AI (or want to use it). This helps us pre-qualify your needs."
                                        rows={4}
                                        className="w-full bg-brand-charcoal border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-brand-blue text-white transition-colors placeholder:text-slate-600 resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <button className="w-full bg-brand-blue text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group">
                                <Send size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                                Initialize Connection
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
