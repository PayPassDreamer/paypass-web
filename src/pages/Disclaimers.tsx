import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Disclaimers = () => {
    return (
        <div className="bg-surface-deep text-on-surface font-body-md min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-20 px-gutter max-w-4xl mx-auto w-full">
                <div className="glass-card p-8 md:p-12 rounded-3xl border border-border-subtle">
                    <h1 className="font-headline-lg text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                        Disclaimer
                    </h1>

                    <div className="prose prose-invert max-w-none text-on-surface-variant space-y-6">
                        <p>
                            Paypass is a non-custodial digital wallet and payment platform. Users control and authorize their own transactions, and Paypass does not hold, control, freeze, reverse, or guarantee access to user funds. Blockchain transactions are initiated by the user and may be irreversible once submitted and confirmed.
                        </p>

                        <p>
                            Paypass facilitates payments through blockchain-based infrastructure and related third-party services. Transaction timing, confirmation speed, availability, and network costs may vary depending on blockchain conditions, wallet settings, payment method, processor behavior, merchant systems, and other external factors. Fees may include platform fees, network fees, gas fees, or other charges disclosed at the time of transaction.
                        </p>

                        <p>
                            Digital assets, token balances, and blockchain-based payment records are not legal tender, are not bank deposits, are not insured by any government agency, and are not protected by deposit insurance unless expressly stated otherwise. The value, availability, and utility of digital assets may change over time, and users should carefully review transaction details before authorizing any payment.
                        </p>

                        <p>
                            Paypass does not act as a bank, custodian, broker, or investment adviser. Paypass does not guarantee that any merchant goods or services will be delivered as described, nor does it guarantee refunds, chargebacks, or dispute outcomes. Users and merchants are generally responsible for resolving commercial disputes directly, except where mandatory law requires otherwise.
                        </p>

                        <p>
                            Users are solely responsible for maintaining the security of their devices, wallets, credentials, backup phrases, passwords, and authentication methods. If a device is lost, stolen, compromised, or inaccessible, users may lose access to their funds or transaction history.
                        </p>

                        <p>
                            This website and the Paypass services are provided for lawful use only and may not be used for unlawful, fraudulent, deceptive, or prohibited activity. By using Paypass, you agree to the applicable Terms of Service and Privacy Policy.
                        </p>

                        <p>
                            Paypass services may rely on blockchain networks, payment processors, infrastructure providers, app platforms, and other third parties that are outside our control. Paypass is not responsible for delays, interruptions, outages, or failures caused by third parties, except where required by law.
                        </p>

                        <p>
                            If you are located in the United States, please note that blockchain and digital asset payments may be subject to federal and state laws, including money transmission, consumer protection, sanctions, tax, and other regulatory requirements. Users are responsible for complying with all applicable laws and for understanding the risks associated with blockchain-based payments before using the service.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};