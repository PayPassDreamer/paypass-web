import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const About = () => {
    return (
        <div className="bg-surface-deep text-on-surface font-body-md min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-20 px-gutter max-w-7xl mx-auto w-full">

                {/* Hero Section */}
                <div className="text-center mb-20 reveal-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-label-caps font-label-caps text-neon-purple uppercase tracking-widest mb-6">
                        About Paypass
                    </div>
                    <h1 className="font-headline-lg text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                        Breaking Walls, Building Bridges.
                    </h1>
                    <p className="text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
                        The global economy operates borderlessly, but the legacy banking rails powering it do not. Paypass is the ultimate payment-grade blockchain system, engineered to bridge traditional fiat networks with high-performance, onchain settlements.
                    </p>
                </div>

                {/* Technical Architecture Section */}
                <div className="mb-24 reveal-up delay-100">
                    <div className="glass-card p-8 md:p-12 rounded-3xl border border-border-subtle relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/5 blur-[100px] rounded-full pointer-events-none"></div>

                        <h2 className="text-3xl font-bold mb-8 text-on-surface">A Technical Masterpiece</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-on-surface-variant">
                            <div>
                                <h3 className="text-xl font-bold text-neon-cyan mb-3">Solana-Powered Treasury Sync</h3>
                                <p className="mb-6 leading-relaxed">
                                    Our treasury is maintained as a USDC-pegged operational layer synchronized to real-time credit and debit card authorizations, rather than static reserve assumptions. This asynchronous mint/burn loop preserves parity on the Solana blockchain, delivering capital efficiency, eliminating batch-settlement latency, and creating an immutable, timestamped execution trail.
                                </p>
                                <h3 className="text-xl font-bold text-neon-cyan mb-3">Cryptographic Boundaries</h3>
                                <p className="leading-relaxed">
                                    End-user keys are generated inside the secure hardware boundary of the user's device, ensuring private key material is non-exportable and never traverses our backend. Meanwhile, platform-controlled operations are isolated within an HSM-backed boundary behind strict policy enforcement.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-neon-purple mb-3">Gasless Execution</h3>
                                <p className="mb-6 leading-relaxed">
                                    We created a clean separation of concerns: intent originates from the user, but fee payment is sponsored by the platform. This abstracts the friction of native gas fees while keeping custody and execution in strictly partitioned trust domains.
                                </p>
                                <h3 className="text-xl font-bold text-neon-purple mb-3">PCI DSS Level 1 Environment</h3>
                                <p className="leading-relaxed">
                                    The backend acts as an orchestration and policy layer rather than a custody engine. Hosted inside a PCI DSS Level 1–caliber secure environment, Paypass features hardened access control, minimized exposure of sensitive cryptographic paths, and continuous event-driven reconciliation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* The Infrastructure "Iceberg" */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    {/* History & Scale */}
                    <div className="glass-card p-8 md:p-10 rounded-3xl border border-border-subtle reveal-up">
                        <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center mb-6 border border-border-subtle">
                            <span className="material-symbols-outlined text-neon-purple">history</span>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">20+ Years of Proven Scale</h2>
                        <p className="text-on-surface-variant leading-relaxed mb-4">
                            Paypass does not rent its infrastructure. We are powered by the deep operational heritage of the UNBLOCK ecosystem and <strong>mPos Global</strong>, allowing us to build on a foundation of proprietary, zero-debt technology.
                        </p>
                        <p className="text-on-surface-variant leading-relaxed mb-4">
                            For over two decades, our team has engineered Central America's first payment gateways from scratch, developed offline in-flight POS systems for major airlines, and processed hundreds of millions of dollars across the Americas. With operations spanning five countries and hardware deployed across thousands of enterprise businesses, our systems are battle-tested in the most demanding environments.
                        </p>
                        <p className="text-on-surface-variant leading-relaxed">
                            After successfully scaling and exiting six distinct technology companies, we channeled that legacy of enterprise-grade reliability into Paypass. We are taking 20 years of physical merchant infrastructure and seamlessly bridging it with the future of high-performance blockchain settlement.
                        </p>
                    </div>
                    {/* Regulatory Moat */}
                    <div className="glass-card p-8 md:p-10 rounded-3xl border border-border-subtle reveal-up delay-100">
                        <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center mb-6 border border-border-subtle">
                            <span className="material-symbols-outlined text-neon-cyan">verified_user</span>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">An Institutional Moat</h2>
                        <p className="text-on-surface-variant leading-relaxed mb-4">
                            We believe that borderless technology requires uncompromising compliance. Rather than sidestepping regulation, we have embraced it as our foundation.
                        </p>
                        <p className="text-on-surface-variant leading-relaxed">
                            As a global group of companies, we own and operate under a robust portfolio of licenses and registrations across multiple international jurisdictions. Keeping compliance and strict regulatory adherence at the forefront of our operations is not just a legal necessity—it is the institutional moat that protects our ecosystem. This relentless commitment to security and transparency ensures we provide a failproof, enterprise-grade platform capable of navigating the complex realities of modern global finance.
                        </p>
                    </div>
                </div>

                {/* Leadership Section */}
                <div className="mb-12 reveal-up">
                    <h2 className="font-headline-lg text-3xl font-bold mb-4 text-center">Leadership</h2>

                    <div className="glass-card p-8 md:p-12 rounded-3xl border border-border-subtle flex flex-col md:flex-row gap-8 items-start relative overflow-hidden group hover:border-neon-purple/50 transition-colors max-w-5xl mx-auto mt-12">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan p-1 flex-shrink-0">
                            <div className="w-full h-full rounded-full bg-surface-deep flex items-center justify-center text-4xl md:text-5xl font-bold text-white">
                                OF
                            </div>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-on-surface mb-2">Oscar Flores</h3>
                            <p className="text-md text-neon-cyan font-label-caps tracking-widest uppercase mb-6">Founder & CEO</p>
                            <div className="text-on-surface-variant text-md leading-relaxed space-y-4">
                                <p>
                                    A multi-exit fintech founder, payments strategist, and enterprise systems architect with over two decades of engineering experience. Raised in Geneva, Switzerland, and natively fluent in French, Spanish, and English, Oscar has spent his career bridging the gap between complex blockchain payment flows and physical merchant infrastructure across Europe, Latin America, and the U.S.
                                </p>
                                <p>
                                    Coding since 1996, his technical mastery is backed by professional certificates from MIT in the Architecture of Complex Systems, Cybersecurity, and Innovation Thinking. After stepping away from a software engineering degree in his fourth year to focus entirely on delivering value to his customers, he went on to found and successfully exit six technology companies—including personally coding Central America's first major payment gateway from scratch.
                                </p>
                                <p>
                                    Currently leading globally regulated ventures like MPOS Global and UNBLOCK, <strong>Paypass</strong> is Oscar's 2026 initiative. It represents the culmination of his life's work: a mission to streamline payments into the future in a failproof, radically efficient way for a broader audience, completely removing geographic boundaries and legacy friction.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </main>

            <Footer />
        </div>
    );
};