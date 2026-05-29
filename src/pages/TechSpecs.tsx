import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const TechSpecs = () => {
    return (
        <div className="bg-surface-deep text-on-surface font-body-md min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-20 px-gutter max-w-5xl mx-auto w-full">

                {/* Header & Executive Summary */}
                <div className="text-center mb-16 reveal-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-label-caps font-label-caps text-neon-cyan uppercase tracking-widest mb-6">
                        Architecture & Engineering
                    </div>
                    <h1 className="font-headline-lg text-4xl md:text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                        Paypass Technical Overview
                    </h1>

                    <div className="glass-card p-6 md:p-8 rounded-3xl border border-neon-cyan/30 bg-neon-cyan/5 text-left max-w-4xl mx-auto shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                        <h2 className="text-lg font-bold text-neon-cyan mb-2 uppercase tracking-wide">Executive Summary</h2>
                        <p className="text-on-surface leading-relaxed font-medium">
                            Paypass is a payment-grade blockchain system built inside a PCI DSS Level 1–caliber secure environment, combining device-native key custody, HSM-protected platform operations, gasless execution, Solana real-time onchain settlement, and asynchronous treasury reconciliation to support a USDC-pegged payment rail synced to real card authorization and settlement flows. The architecture is designed to keep user signing local, platform cryptography isolated, and treasury supply dynamically balanced so the system remains auditable, frictionless, and peg-consistent at scale.
                        </p>
                    </div>
                </div>

                {/* Core Overview */}
                <div className="mb-12 reveal-up delay-100">
                    <p className="text-lg text-on-surface-variant leading-relaxed mb-6">
                        Paypass was engineered inside a PCI DSS Level 1–caliber secure environment, with operational controls and segmentation aligned to the highest tier of payment-security handling. In practical terms, that means hardened access control, strict trust partitioning, monitored operations, and minimized exposure of sensitive cryptographic and payment paths.
                    </p>
                    <p className="text-lg text-on-surface-variant leading-relaxed">
                        The system is built as a multi-domain payment rail: user-side key generation and signing, HSM-backed platform operations, backend orchestration, and onchain settlement through constrained token-program execution. The design objective is not just low friction, but deterministic control over authority, treasury supply, and execution order.
                    </p>
                </div>

                {/* Technical Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">

                    {/* Solana Foundation */}
                    <div className="glass-card p-8 rounded-3xl border border-border-subtle reveal-up hover:border-neon-purple/50 transition-colors">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="material-symbols-outlined text-3xl text-neon-purple">layers</span>
                            <h3 className="text-2xl font-bold text-on-surface">Solana Foundation</h3>
                        </div>
                        <p className="text-on-surface-variant leading-relaxed mb-4">
                            Paypass is built on Solana, and every transaction is a real-time onchain transaction recorded directly to the blockchain. That gives the system an immutable, timestamped execution trail at the protocol layer rather than relying on delayed internal logs or off-chain reconciliation alone.
                        </p>
                        <p className="text-on-surface-variant leading-relaxed mb-4">
                            This matters because each payment event becomes a verifiable onchain artifact that can be traced by signature, slot, block time, instruction tree, and account delta. For compliance, forensic review, and audit readiness, that creates a much stronger evidence chain than legacy payment systems where critical state often lives across multiple private ledgers and batch files.
                        </p>
                        <p className="text-on-surface-variant leading-relaxed">
                            Solana is also a strong fit for a high-throughput payment rail because the network was designed for parallelized execution and high transaction throughput. Public Solana performance references include live TPS tracking and historical scalability tests showing very high throughput potential, which is why the chain is attractive for systems that need fast, frequent, settlement-grade activity.
                        </p>
                    </div>

                    {/* Cryptographic Boundaries & Gasless Execution */}
                    <div className="flex flex-col gap-8">
                        <div className="glass-card p-8 rounded-3xl border border-border-subtle reveal-up hover:border-neon-cyan/50 transition-colors">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="material-symbols-outlined text-3xl text-neon-cyan">lock</span>
                                <h3 className="text-2xl font-bold text-on-surface">Cryptographic Boundaries</h3>
                            </div>
                            <p className="text-on-surface-variant leading-relaxed mb-4">
                                End-user keys are generated inside the secure hardware boundary of the device, so private key material remains non-exportable and never needs to traverse backend custody. That makes the user device the cryptographic trust anchor for intent authorization.
                            </p>
                            <p className="text-on-surface-variant leading-relaxed">
                                Platform-controlled cryptographic operations are isolated inside an HSM-backed boundary. The HSM is used to protect service-side keys and constrain signing operations behind hardened policy enforcement, which materially reduces key-exposure risk compared with software-only custody models.
                            </p>
                        </div>

                        <div className="glass-card p-8 rounded-3xl border border-border-subtle reveal-up hover:border-neon-cyan/50 transition-colors">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="material-symbols-outlined text-3xl text-neon-cyan">bolt</span>
                                <h3 className="text-2xl font-bold text-on-surface">Gasless Execution</h3>
                            </div>
                            <p className="text-on-surface-variant leading-relaxed">
                                The gasless path removes the requirement for the end user to hold or spend the native fee asset. The user authorizes the action, while the platform sponsors or relays the transaction so execution can be fee-abstracted at the infrastructure layer. This creates a clean separation of concerns: intent originates from the user, fee payment is handled by the platform, and transaction submission is mediated through policy. The result is lower checkout friction without collapsing custody and execution into the same trust domain.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Treasury & Control Plane */}
                <div className="glass-card p-8 md:p-12 rounded-3xl border border-border-subtle mb-16 reveal-up relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="material-symbols-outlined text-3xl text-on-surface">account_balance</span>
                                <h3 className="text-2xl font-bold text-on-surface">Treasury Peg Mechanics</h3>
                            </div>
                            <p className="text-on-surface-variant leading-relaxed mb-4">
                                The treasury is maintained as a USDC-pegged operational layer through asynchronous minting and burning, with sync points driven by real credit and debit card transaction authorizations rather than by a static reserve assumption. Card authorization is the real-time upstream signal that a payment event is valid, while settlement and reconciliation trigger the corresponding mint or burn path so the treasury state converges toward the authorized value flow over time.
                            </p>
                            <p className="text-on-surface-variant leading-relaxed">
                                This asynchronous mint/burn loop is the mechanism that preserves parity. In other words, the treasury balance is not treated as a passive number; it is an actively reconciled supply-management surface that tracks issued value, redeemed value, and card-network authorization state until settlement catches up.
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="material-symbols-outlined text-3xl text-on-surface">settings_suggest</span>
                                <h3 className="text-2xl font-bold text-on-surface">Control Plane</h3>
                            </div>
                            <p className="text-on-surface-variant leading-relaxed mb-4">
                                The backend is not a custody engine; it is an orchestration and policy layer. It coordinates authorization, relay decisions, fee sponsorship, and execution sequencing while remaining outside the core secret-bearing path.
                            </p>
                            <p className="text-on-surface-variant leading-relaxed">
                                The system is intentionally conservative about disclosure: public documentation should avoid exposing seed material, privilege routing, or internal authority mapping. What matters at the architectural level is that privilege is narrow, deterministic, and verified at execution time rather than assumed by the client.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Legacy vs Real Time & Advantages */}
                <div className="mb-16 reveal-up">
                    <h2 className="text-3xl font-bold mb-8 text-center text-on-surface">Legacy vs. Real Time</h2>
                    <div className="glass-card p-8 md:p-10 rounded-3xl border border-border-subtle">
                        <p className="text-on-surface-variant leading-relaxed mb-6">
                            Compared with traditional batch-settlement rails, Paypass’s real-time authorization-based treasury sync model materially reduces end-to-end latency because authorization, state update, and supply reconciliation are tied to transaction events rather than deferred batch windows. Legacy batch systems queue and settle in delayed cycles, which introduces more time between spend authorization and treasury visibility.
                        </p>
                        <p className="text-on-surface-variant leading-relaxed mb-8">
                            It also improves capital efficiency because value does not need to sit idle while waiting for batch clearance; treasury movement can be synchronized much closer to actual demand and redemption events. That reduces trapped liquidity and improves the system’s ability to react to live payment flow. Finally, it lowers reconciliation risk because the treasury is reconciled continuously against real authorization and settlement events instead of being corrected after the fact in bulk.
                        </p>

                        <h3 className="text-xl font-bold text-neon-purple mb-6 border-b border-border-subtle pb-2">Core Advantages</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-surface-container-low p-6 rounded-2xl border border-border-subtle">
                                <h4 className="font-bold text-on-surface mb-2 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-neon-cyan text-lg">timer</span>
                                    Latency
                                </h4>
                                <p className="text-sm text-on-surface-variant leading-relaxed">
                                    Real-time authorization-based synchronization compresses the delay between payment intent, authorization, and treasury state update, while batch rails accumulate delays across queued settlement windows.
                                </p>
                            </div>
                            <div className="bg-surface-container-low p-6 rounded-2xl border border-border-subtle">
                                <h4 className="font-bold text-on-surface mb-2 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-neon-cyan text-lg">trending_up</span>
                                    Capital Efficiency
                                </h4>
                                <p className="text-sm text-on-surface-variant leading-relaxed">
                                    The treasury can be managed closer to live demand because value is minted and burned in response to actual authorization and redemption flow, rather than sitting idle until batch settlement completes.
                                </p>
                            </div>
                            <div className="bg-surface-container-low p-6 rounded-2xl border border-border-subtle">
                                <h4 className="font-bold text-on-surface mb-2 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-neon-cyan text-lg">gpp_good</span>
                                    Reconciliation Risk
                                </h4>
                                <p className="text-sm text-on-surface-variant leading-relaxed">
                                    Continuous event-driven reconciliation lowers the probability of stale balances, exception backlogs, and manual correction cycles that are common in batch-based banking workflows.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why This Matters (Conclusion) */}
                <div className="text-center reveal-up">
                    <div className="inline-block glass-card p-8 rounded-3xl border border-neon-purple/30 bg-gradient-to-b from-neon-purple/5 to-transparent">
                        <h2 className="text-2xl font-bold mb-4 text-on-surface">Why This Matters</h2>
                        <p className="text-on-surface-variant leading-relaxed max-w-3xl mx-auto text-lg">
                            Paypass is not just a wallet or an app; it is a constrained payment system with explicit trust partitioning, HSM-protected platform operations, and a programmable treasury model synchronized to real card authorization events. The architecture combines device-native key custody, gasless execution, Solana’s high-throughput real-time onchain settlement, and supply-reconciliation logic to keep the rail auditable, efficient, and peg-consistent at scale.
                        </p>
                    </div>
                </div>

            </main>

            <Footer />
        </div>
    );
};