export const Experience = () => {
    return (
        <>
            <section className="px-gutter py-section-gap max-w-container-max mx-auto" id="users">
                <div className="text-center mb-16 reveal-up">
                    <h2 className="font-headline-lg text-headline-lg md:text-headline-lg font-bold mb-4">The User Experience</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Three core interactions, designed to be effortless from the first tap to the final confirmation.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-20">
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
                {/* Added mb-16 to this div to space it out from the App Store section */}
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <p className="font-headline-md text-headline-md md:text-[36px] text-on-surface leading-relaxed">
                        Paypass is engineered for the way money actually moves today — <span className="gradient-text hover:opacity-80 transition-opacity cursor-default">across borders, across devices, and across ecosystems</span> — without the friction of traditional finance or the complexity of crypto.
                    </p>
                </div>

                {/* App Store Download Section */}
                <div className="glass-card p-10 rounded-3xl border border-border-subtle max-w-3xl mx-auto text-center reveal-up">
                    <h3 className="text-xl md:text-2xl font-bold mb-8 text-on-surface">
                        Search on your favorite store: <span className="text-neon-cyan">Paypass Wallet</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                        {/* Apple App Store */}
                        <a href="#" className="flex items-center justify-center gap-4 bg-surface-deep hover:bg-surface border border-border-subtle hover:border-neon-cyan transition-all duration-300 rounded-2xl p-4 group">
                            <span className="text-on-surface group-hover:text-neon-cyan transition-colors flex items-center">
                                {/* Apple SVG Icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor" className="w-10 h-10">
                                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.3 48.6-.7 90.4-85.3 103-125.2-41.4-16.8-62.1-49.2-62.1-85.4zM201.2 110.8c21.8-26.3 35.8-63.1 31.8-100-33.8 1.4-74.4 22.9-97.2 49.6-19.7 23.3-36.4 61.1-31.5 97.4 37.6 2.9 73.1-20.7 96.9-47z"/>
                                </svg>
                            </span>
                            <div className="text-left">
                                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-[-2px]">Download on the</p>
                                <p className="text-xl font-bold text-on-surface group-hover:text-neon-cyan transition-colors">App Store</p>
                            </div>
                        </a>

                        {/* Google Play Store */}
                        <a href="#" className="flex items-center justify-center gap-4 bg-surface-deep hover:bg-surface border border-border-subtle hover:border-neon-purple transition-all duration-300 rounded-2xl p-4 group">
                            <span className="text-on-surface group-hover:text-neon-purple transition-colors flex items-center">
                                {/* Google Play SVG Icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-9 h-9">
                                    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                                </svg>
                            </span>
                            <div className="text-left">
                                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-[-2px]">GET IT ON</p>
                                <p className="text-xl font-bold text-on-surface group-hover:text-neon-purple transition-colors">Google Play</p>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};