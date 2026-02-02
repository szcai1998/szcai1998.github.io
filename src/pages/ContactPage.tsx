import { Mail, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
    return (
        <div className="pt-32 pb-24 px-6 animate-fade-in-up">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-4">
                        Contact AIvise
                    </h1>
                    <p className="text-slate-600 text-lg">Ready to integrate? Signal us.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="p-8 rounded-3xl bg-white/40 backdrop-blur-md border border-white/50">
                            <h3 className="text-xl font-bold text-slate-900 mb-6">Direct Channels</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">Email</p>
                                        <a href="mailto:hello@aivise.com" className="font-bold text-slate-800 hover:text-blue-600">hello@aivise.com</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">HQ</p>
                                        <p className="font-bold text-slate-800">San Francisco, CA</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="p-8 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-xl shadow-blue-900/5">
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Identify Yourself</label>
                                <input type="text" placeholder="Name or Entity ID" className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Comms Channel</label>
                                <input type="email" placeholder="Email Address" className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Message Payload</label>
                                <textarea placeholder="How can we assist?" rows={4} className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"></textarea>
                            </div>
                            <button className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                                <Send size={18} /> Transmit Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
