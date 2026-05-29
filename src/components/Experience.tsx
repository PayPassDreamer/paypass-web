import { useTranslation } from 'react-i18next';

export const Experience = () => {
    const { t } = useTranslation();

    return (
        <>
            <section className="px-gutter py-section-gap max-w-container-max mx-auto" id="users">
                <div className="text-center mb-16 reveal-up">
                    <h2 className="font-headline-lg text-headline-lg md:text-headline-lg font-bold mb-4">The User Experience</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Three core interactions, designed to be effortless from the first tap to the final confirmation.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                    {/* Step 1 */}
                    <div className="gradient-border-card p-8 flex flex-col gap-6 reveal-up tilt-card group hover:-translate-y-2 hover:shadow-2xl">
                        <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center bg-neon-purple/10 text-neon-purple group-hover:scale-110 transition-transform tilt-content">
                            <span className="material-symbols-outlined text-3xl" data-icon="credit_card">credit_card</span>
                        </div>
                        <div className="tilt-content">
                            <h3 className="font-headline-md text-[24px] font-bold mb-3 text-on-surface">Load in Seconds</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                Leave complex crypto exchanges behind. Add funds directly from your Visa, Mastercard, or Apple/Google Pay.
                            </p>
                        </div>
                    </div>
                    {/* Step 2 */}
                    <div className="gradient-border-card p-8 flex flex-col gap-6 relative overflow-hidden group reveal-up delay-100 tilt-card hover:-translate-y-2 hover:shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center bg-neon-cyan/10 text-neon-cyan relative z-10 group-hover:scale-110 transition-transform tilt-content">
                            <span className="material-symbols-outlined text-3xl" data-icon="fingerprint">fingerprint</span>
                        </div>
                        <div className="relative z-10 tilt-content">
                            <h3 className="font-headline-md text-[24px] font-bold mb-3 text-on-surface">True Ownership</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                You are the sole owner of your money. A true non-custodial wallet protected by bank-grade security where you own your keys.
                            </p>
                        </div>
                    </div>
                    {/* Step 3 */}
                    <div className="gradient-border-card p-8 flex flex-col gap-6 reveal-up delay-200 tilt-card group hover:-translate-y-2 hover:shadow-2xl">
                        <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center bg-success-green/10 text-success-green group-hover:scale-110 transition-transform tilt-content">
                            <span className="material-symbols-outlined text-3xl" data-icon="qr_code_scanner">qr_code_scanner</span>
                        </div>
                        <div className="tilt-content">
                            <h3 className="font-headline-md text-[24px] font-bold mb-3 text-on-surface">Scan, Tap, Paid</h3>
                            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                Checkout with lightning speed. A single QR scan moves your digital dollars instantly across borders with fixed cent network fees.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-gutter py-20 bg-surface-deep border-b border-border-subtle reveal-up">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="font-headline-md text-headline-md md:text-[36px] text-on-surface leading-relaxed">
                        Paypass is engineered for the way money actually moves today — <span className="gradient-text hover:opacity-80 transition-opacity cursor-default">across borders, across devices, and across ecosystems</span> — without the friction of traditional finance or the complexity of crypto.
                    </p>
                </div>
            </section>
        </>
    );
};