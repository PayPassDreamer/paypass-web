export const Security = () => {
    return (
        <section className="px-gutter py-section-gap max-w-container-max mx-auto relative" id="security">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-section-gap items-center">

                {/* Left Side: Security Features */}
                <div className="flex flex-col gap-8 reveal-up">
                    <div>
                        <div className="text-neon-purple font-label-caps tracking-widest uppercase mb-2">Our Next Gen Infrastructure</div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-label-caps font-label-caps text-success-green uppercase tracking-widest mb-6">
                            Security First
                        </div>
                        <h2 className="font-headline-lg text-headline-lg font-bold mb-4">Trust Built Into Every Layer</h2>
                        <p className="font-body-lg text-body-lg text-on-surface-variant">Your funds stay under your control—every transaction is signed by you on a highly secure, decentralized architecture.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="border-t border-border-subtle pt-6 group hover:-translate-y-1 transition-transform">
                            <span className="text-neon-cyan font-label-caps tracking-widest mb-2 block group-hover:text-white transition-colors">01</span>
                            <h4 className="font-bold text-lg mb-2">Non-Custodial</h4>
                            <p className="text-sm text-on-surface-variant">Your private keys never leave your device. Only you can authorize transactions.</p>
                        </div>
                        <div className="border-t border-border-subtle pt-6 group hover:-translate-y-1 transition-transform">
                            <span className="text-neon-cyan font-label-caps tracking-widest mb-2 block group-hover:text-white transition-colors">02</span>
                            <h4 className="font-bold text-lg mb-2">256-Bit + Biometrics</h4>
                            <p className="text-sm text-on-surface-variant">Military-grade encryption unlocked only by your native device biometric security.</p>
                        </div>
                        {/* Point 03 Added */}
                        <div className="border-t border-border-subtle pt-6 group hover:-translate-y-1 transition-transform">
                            <span className="text-neon-cyan font-label-caps tracking-widest mb-2 block group-hover:text-white transition-colors">03</span>
                            <h4 className="font-bold text-lg mb-2">On-Chain Audit</h4>
                            <p className="text-sm text-on-surface-variant">Every action is permanently recorded on a public ledger—fully auditable and tamper-proof.</p>
                        </div>
                        {/* Point 04 Added */}
                        <div className="border-t border-border-subtle pt-6 group hover:-translate-y-1 transition-transform">
                            <span className="text-neon-cyan font-label-caps tracking-widest mb-2 block group-hover:text-white transition-colors">04</span>
                            <h4 className="font-bold text-lg mb-2">PCI Level 1</h4>
                            <p className="text-sm text-on-surface-variant">Card loading flows process on certified infrastructure meeting highest global standards.</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Solana Card */}
                <div className="relative w-full rounded-[32px] overflow-hidden flex flex-col glass-card p-12 lg:p-16 reveal-up delay-200 tilt-card group hover:shadow-[0_0_40px_rgba(20,241,149,0.1)]">
                    <div className="absolute inset-0 bg-gradient-to-br from-surface-deep to-[#140b2e] z-0"></div>
                    <div className="relative z-10 space-y-8 tilt-content">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center shadow-[0_0_50px_rgba(20,241,149,0.3)] border border-white/10 group-hover:shadow-[0_0_60px_rgba(20,241,149,0.5)] transition-shadow">
                                <span className="text-xl text-[#14F195] font-bold italic">S</span>
                            </div>
                            <h3 className="font-headline-md text-2xl font-bold">Powered by Solana</h3>
                        </div>

                        <p className="text-body-md text-on-surface-variant leading-relaxed">
                            Paypass is built on Solana — the world's most performant public blockchain — delivering 400-millisecond confirmation times and throughput that scales to global commerce without breaking. Every transaction is cryptographically secured, publicly auditable, and settled with finality.
                        </p>

                        {/* Missing Paragraph Added */}
                        <p className="text-body-md text-on-surface-variant leading-relaxed">
                            Our infrastructure carries PCI Level 1 Certification, the highest standard in payment security, ensuring that every card load, token transfer, and merchant payout meets or exceeds the compliance requirements of traditional financial institutions. Solana processes over 65,000 transactions per second — the backbone global payments have always needed.
                        </p>

                        {/* Missing Footer Added */}
                        <div className="pt-8 border-t border-border-subtle">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan group-hover:rotate-180 transition-transform duration-700">
                                    <span className="material-symbols-outlined text-[20px]">speed</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-on-surface uppercase tracking-wider text-sm">Global Scale Instantly</h4>
                                    <p className="text-xs text-on-surface-variant">65,000+ TPS / &lt; 400ms Finality</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};