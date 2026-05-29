export const Merchants = () => {
    return (
        <section className="px-gutter py-section-gap bg-surface-container-lowest" id="merchants">
            <div className="max-w-container-max mx-auto">
                <div className="mb-16 reveal-up">
                    <h2 className="font-headline-lg text-headline-lg md:text-headline-lg font-bold mb-4">Built for Modern Merchants</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Stop losing revenue to massive processing fees, international settlement delays, and fraudulent chargebacks.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                    {/* Value Props */}
                    <div className="lg:col-span-4 flex flex-col gap-gutter">
                        <div className="glass-card p-8 rounded-2xl border-l-4 border-l-success-green hover:-translate-y-1 hover:shadow-lg transition-all reveal-up">
                            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-success-green">check_circle</span>
                                Zero Chargebacks
                            </h4>
                            <p className="text-on-surface-variant text-sm">Blockchain-verified transactions are immutable. Fraud-based reversals are structurally impossible.</p>
                        </div>
                        <div className="glass-card p-8 rounded-2xl border-l-4 border-l-neon-cyan hover:-translate-y-1 hover:shadow-lg transition-all reveal-up delay-100">
                            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-neon-cyan">public</span>
                                Instant Global Settlement
                            </h4>
                            <p className="text-on-surface-variant text-sm">Accept payments from anywhere and settle directly into USDC — no FX delays.</p>
                        </div>
                        <div className="glass-card p-8 rounded-2xl border-l-4 border-l-neon-purple hover:-translate-y-1 hover:shadow-lg transition-all reveal-up delay-200">
                            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-neon-purple">devices</span>
                                Frictionless Integration
                            </h4>
                            <p className="text-on-surface-variant text-sm">Turn any mobile device into a receiver in minutes. Fast KYB approval included.</p>
                        </div>
                    </div>
                    {/* Comparison Table */}
                    <div className="lg:col-span-8 gradient-border-card p-1 reveal-up delay-100">
                        <div className="bg-surface-deep rounded-[23px] h-full overflow-hidden flex flex-col">
                            <div className="p-8 border-b border-border-subtle bg-surface-container-low/50">
                                <h3 className="font-headline-md text-2xl font-bold">Paypass vs. Traditional Rails</h3>
                            </div>
                            <div className="flex-1 overflow-x-auto">
                                <table className="w-full text-left border-collapse min-w-[600px]">
                                    <thead>
                                    <tr className="border-b border-border-subtle">
                                        <th className="p-6 font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase">Dimension</th>
                                        <th className="p-6 font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase">Legacy Processors</th>
                                        <th className="p-6 font-label-caps text-label-caps text-neon-cyan tracking-widest uppercase bg-neon-cyan/5">Paypass</th>
                                    </tr>
                                    </thead>
                                    <tbody className="text-sm font-body-md">
                                    <tr className="border-b border-border-subtle/50 table-row-hover transition-colors">
                                        <td className="p-6 text-on-surface font-medium">Settlement Speed</td>
                                        <td className="p-6 text-on-surface-variant">2–5 business days</td>
                                        <td className="p-6 text-neon-cyan font-medium bg-neon-cyan/5">Under 400 milliseconds</td>
                                    </tr>
                                    <tr className="border-b border-border-subtle/50 table-row-hover transition-colors">
                                        <td className="p-6 text-on-surface font-medium">Chargeback Risk</td>
                                        <td className="p-6 text-error">Significant — up to 1–3% of GMV</td>
                                        <td className="p-6 text-neon-cyan font-medium bg-neon-cyan/5">Zero — blockchain finality</td>
                                    </tr>
                                    <tr className="border-b border-border-subtle/50 table-row-hover transition-colors">
                                        <td className="p-6 text-on-surface font-medium">Fees</td>
                                        <td className="p-6 text-on-surface-variant">1.5–3.5% per transaction</td>
                                        <td className="p-6 text-neon-cyan font-medium bg-neon-cyan/5">Fixed cent network fees</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};