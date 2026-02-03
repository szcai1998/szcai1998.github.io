import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEOHead from '../components/SEOHead';

const LegalPage = () => {
    const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'impressum'>('privacy');

    return (
        <div className="bg-brand-charcoal min-h-screen text-slate-300 pt-32 pb-24 px-6 md:px-12">
            <SEOHead
                title="Legal & Compliance | AIvise"
                description="Privacy Policy and Terms of Service for AIvise."
            />

            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Legal & Compliance</h1>

                <div className="flex gap-4 mb-12 border-b border-slate-700">
                    <button
                        onClick={() => setActiveTab('privacy')}
                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-all relative ${activeTab === 'privacy' ? 'text-brand-blue' : 'text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        Privacy Policy
                        {activeTab === 'privacy' && (
                            <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('terms')}
                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-all relative ${activeTab === 'terms' ? 'text-brand-blue' : 'text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        Terms of Service
                        {activeTab === 'terms' && (
                            <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('impressum')}
                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-all relative ${activeTab === 'impressum' ? 'text-brand-blue' : 'text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        Impressum
                        {activeTab === 'impressum' && (
                            <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" />
                        )}
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="prose prose-invert prose-lg max-w-none text-slate-300"
                    >
                        {activeTab === 'privacy' && (
                            <div>
                                <h2>Privacy Policy for AIvise</h2>
                                <p className="text-sm text-slate-500">Last Updated: February 2026</p>

                                <h3>1. Overview</h3>
                                <p>AIvise ("we," "our," or "us") is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your data when you visit our website and inquire about our "Centaur" workshops and consulting services.</p>

                                <h3>2. Data We Collect</h3>
                                <ul>
                                    <li><strong>Contact Information:</strong> Name, email address, and organization details provided via our contact form.</li>
                                    <li><strong>Usage Data:</strong> IP addresses, browser types, and interaction data collected through Vercel/Google Analytics to improve site performance.</li>
                                    <li><strong>AI Interaction Data:</strong> If you engage with any AI-based tools on this site, we may log inputs to improve our service logic (anonymized).</li>
                                </ul>

                                <h3>3. Purpose of Processing</h3>
                                <p>We process your data to:</p>
                                <ul>
                                    <li>Respond to workshop and consulting inquiries.</li>
                                    <li>Analyze website traffic to optimize UI/UX.</li>
                                    <li>Comply with global data regulations (GDPR, CCPA).</li>
                                </ul>

                                <h3>4. AI Transparency & Data Rights</h3>
                                <p>In accordance with 2026 AI governance standards, AIvise discloses that we use Artificial Intelligence for data synthesis and content curation. You have the right to:</p>
                                <ul>
                                    <li>Access, correct, or delete your personal data.</li>
                                    <li>Object to automated processing.</li>
                                    <li>Request a human review of any AI-generated recommendations provided during consulting.</li>
                                </ul>

                                <h3>5. Contact</h3>
                                <p>For privacy inquiries, please contact: <a href="mailto:privacy@aivise.com" className="text-brand-blue hover:underline">privacy@aivise.com</a></p>
                            </div>
                        )}

                        {activeTab === 'terms' && (
                            <div>
                                <h2>Terms of Service for AIvise</h2>
                                <p className="text-sm text-slate-500">Last Updated: February 2026</p>

                                <h3>1. Acceptance of Terms</h3>
                                <p>By accessing this website, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>

                                <h3>2. Intellectual Property</h3>
                                <p>The "Centaur" methodology, workshop syllabi, and all original content on this site are the exclusive property of AIvise. Unauthorized reproduction of our "Human-AI Symbiosis" frameworks is strictly prohibited.</p>

                                <h3>3. Nature of Services (Workshops & Consulting)</h3>
                                <ul>
                                    <li><strong>Educational Purpose:</strong> Our workshops are for training and informational purposes.</li>
                                    <li><strong>AI Variability:</strong> AIvise provides strategies for leveraging AI. However, since AI models are third-party tools (e.g., OpenAI, Anthropic, Google), we do not guarantee the specific performance, uptime, or accuracy of these external tools.</li>
                                    <li><strong>Human Responsibility:</strong> Our core philosophy emphasizes that final decision-making, auditing, and ethical oversight remain the sole responsibility of the human user (The "Centaur" Driver).</li>
                                </ul>

                                <h3>4. Limitation of Liability</h3>
                                <p>AIvise shall not be liable for any indirect, incidental, or consequential damages resulting from the use of AI tools or the implementation of our "Improvement Plans." We provide expert guidance; the execution and risk management are the responsibility of the client.</p>

                                <h3>5. Governing Law</h3>
                                <p>These terms are governed by the laws of California, USA.</p>
                            </div>
                        )}

                        {activeTab === 'impressum' && (
                            <div>
                                <h2>Impressum</h2>
                                <p>Required for operations in DACH region.</p>
                                <p>
                                    <strong>AIvise Inc.</strong><br />
                                    123 Innovation Dr.<br />
                                    San Francisco, CA 94103<br />
                                    USA
                                </p>
                                <p><strong>Contact:</strong> hello@aivise.com</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default LegalPage;
