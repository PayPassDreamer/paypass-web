export const Footer = () => {
    return (
        <footer className="bg-surface-container-lowest border-t border-border-subtle relative z-10 reveal-up">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg px-gutter py-section-gap max-w-container-max mx-auto">

                {/* Brand & Address */}
                <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
                    {/* CHANGED: href="/" to route back home */}
                    <a className="text-headline-md font-headline-md text-on-surface font-bold hover:text-neon-cyan transition-colors" href="/">
                        Paypass Labs
                    </a>
                    <p className="text-on-surface-variant text-sm max-w-md leading-relaxed italic border-l-2 border-border-subtle pl-4 mt-2">
                        Paypass is a non-custodial technology platform. No guarantee of merchant goods/services. Transactions are user-authorized. Governing law: Panamá City, Panamá.
                    </p>
                </div>

                {/* Legal Links */}
                <div className="col-span-1 flex flex-col gap-4">
                    <h4 className="font-bold text-on-surface mb-2">Legal</h4>
                    {/* CHANGED: Mapped to /privacy, /terms, and /disclaimers */}
                    <a className="text-on-surface-variant hover:text-neon-cyan transition-colors text-sm hover:translate-x-1 inline-block" href="/privacy">Privacy Policy</a>
                    <a className="text-on-surface-variant hover:text-neon-cyan transition-colors text-sm hover:translate-x-1 inline-block" href="/terms">Terms of Service</a>
                    <a className="text-on-surface-variant hover:text-neon-cyan transition-colors text-sm hover:translate-x-1 inline-block" href="/disclaimers">Disclaimers</a>
                </div>

                {/* Company Links */}
                <div className="col-span-1 flex flex-col gap-4">
                    <h4 className="font-bold text-on-surface mb-2">Company</h4>
                    {/* CHANGED: Prepped the About Us link for our next step */}
                    <a className="text-on-surface-variant hover:text-neon-cyan transition-colors text-sm hover:translate-x-1 inline-block" href="/about">About Us</a>
                </div>

                {/* Full Scrollable Disclaimer */}
                <div className="col-span-1 md:col-span-4 mt-8 pt-8 border-t border-border-subtle/50">
                    <h4 className="font-bold text-on-surface mb-4 bg-gradient-to-r from-neon-purple to-neon-cyan">Disclaimer</h4>
                    <div className="max-h-[160px] overflow-y-auto pr-4 text-[12px] leading-relaxed text-on-surface-variant font-body-md custom-scrollbar">
                        <p className="mb-3">Paypass is a non-custodial digital wallet and payment platform. Users control and authorize their own transactions, and Paypass does not hold, control, freeze, reverse, or guarantee access to user funds. Blockchain transactions are initiated by the user and may be irreversible once submitted and confirmed.</p>

                        <p className="mb-3">Paypass facilitates payments through blockchain-based infrastructure and related third-party services. Transaction timing, confirmation speed, availability, and network costs may vary depending on blockchain conditions, wallet settings, payment method, processor behavior, merchant systems, and other external factors. Fees may include platform fees, network fees, gas fees, or other charges disclosed at the time of transaction.</p>

                        <p className="mb-3">Digital assets, token balances, and blockchain-based payment records are not legal tender, are not bank deposits, are not insured by any government agency, and are not protected by deposit insurance unless expressly stated otherwise. The value, availability, and utility of digital assets may change over time, and users should carefully review transaction details before authorizing any payment.</p>

                        <p className="mb-3">Paypass does not act as a bank, custodian, broker, or investment adviser. Paypass does not guarantee that any merchant goods or services will be delivered as described, nor does it guarantee refunds, chargebacks, or dispute outcomes. Users and merchants are generally responsible for resolving commercial disputes directly, except where mandatory law requires otherwise.</p>

                        <p className="mb-3">Users are solely responsible for maintaining the security of their devices, wallets, credentials, backup phrases, passwords, and authentication methods. If a device is lost, stolen, compromised, or inaccessible, users may lose access to their funds or transaction history.</p>

                        <p className="mb-3">This website and the Paypass services are provided for lawful use only and may not be used for unlawful, fraudulent, deceptive, or prohibited activity. By using Paypass, you agree to the applicable Terms of Service and Privacy Policy.</p>

                        <p className="mb-3">Paypass services may rely on blockchain networks, payment processors, infrastructure providers, app platforms, and other third parties that are outside our control. Paypass is not responsible for delays, interruptions, outages, or failures caused by third parties, except where required by law.</p>

                        <p className="">If you are located in the United States, please note that blockchain and digital asset payments may be subject to federal laws, including money transmission, consumer protection, sanctions, tax, and other regulatory requirements. Users are responsible for complying with all applicable laws and for understanding the risks associated with blockchain-based payments before using the service.</p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="col-span-1 md:col-span-4 mt-8 pt-8 border-t border-border-subtle/50 text-sm text-on-surface-variant text-center md:text-left">
                    © {new Date().getFullYear()} Paypass Labs. All Rights Reserved. Registered in Panama.
                </div>

            </div>
        </footer>
    );
};