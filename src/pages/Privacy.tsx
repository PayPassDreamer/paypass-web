import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Privacy = () => {
    return (
        <div className="bg-surface-deep text-on-surface font-body-md min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-20 px-gutter max-w-4xl mx-auto w-full">
                <div className="glass-card p-8 md:p-12 rounded-3xl border border-border-subtle">
                    <h1 className="font-headline-lg text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                        Paypass Privacy Policy [cite: 120]
                    </h1>
                    <p className="text-sm text-neon-cyan font-label-caps tracking-widest uppercase mb-10">
                        Last Updated: May 28, 2026 [cite: 121]
                    </p>

                    <div className="prose prose-invert max-w-none text-on-surface-variant space-y-6">
                        <p>This Privacy Policy explains how Paypass collects, uses, discloses, and protects personal information in connection with the Paypass mobile application, merchant checkout experiences, QR payment flows, website integrations, and related services. [cite: 122]</p>
                        <p>Paypass is a product operated by MPOS Global and uses MPOS-controlled publishing accounts, servers, and infrastructure. [cite: 123]</p>
                        <p>By accessing or using the Services, the user acknowledges the practices described in this Privacy Policy. [cite: 124]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">1. Information Collected [cite: 125]</h2>
                        <p>Paypass may collect the following categories of information: [cite: 126]</p>
                        <ul className="list-disc pl-6 space-y-2 my-4">
                            <li>Account and profile information, such as name, email address, phone number, profile information, login details, and account preferences reflected in app settings and profile screens. [cite: 127]</li>
                            <li>Identity and verification information, such as government-ID details, selfie or facial-verification data, card-verification outcomes, device verification results, fraud-screening signals, and related onboarding records where required for security or compliance. [cite: 128]</li>
                            <li>Payment and transaction information, such as card verification records, funding attempts, transaction timestamps, merchant names, order references, destination wallet information, transaction identifiers, payment method details, and receipt data shown throughout the Paypass funding and payment flows. [cite: 129]</li>
                            <li>Wallet and blockchain information, such as public wallet addresses, transaction hashes, asset balances, network status, on-chain confirmation data, RPC connection data, and explorer references associated with Paypass wallet functionality. [cite: 130]</li>
                            <li>Device and technical information, such as device identifiers, mobile OS, app version, log data, IP address, crash information, authentication events, security telemetry, and interaction data necessary to operate, secure, and troubleshoot the Services. [cite: 131]</li>
                            <li>Support and communication information, such as messages sent to support, legal requests, Help Center interactions, and notification preferences. [cite: 132]</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">2. How Information Is Collected [cite: 133]</h2>
                        <p>Information may be collected directly from the user, automatically through app and device interactions, from merchants and checkout systems, from payment processors and service providers, from operating-system or app-store platforms, and from blockchain networks or infrastructure providers when transactions are initiated or confirmed. [cite: 134]</p>
                        <p>Information may also be collected when the user scans a merchant QR code, adds a payment card, uses Apple Pay, funds a wallet, confirms a transaction with biometrics, views receipts, or interacts with merchant-payment confirmations. [cite: 135]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">3. How Information Is Used [cite: 136]</h2>
                        <p>Paypass may use personal information to: [cite: 137]</p>
                        <ul className="list-disc pl-6 space-y-2 my-4">
                            <li>Provide, operate, maintain, and improve the Services. [cite: 138]</li>
                            <li>Create and manage user accounts and wallet-related functionality. [cite: 139]</li>
                            <li>Process wallet loads, merchant payments, refunds where applicable, and related records. [cite: 140]</li>
                            <li>Verify identity, verify cards, authenticate users, prevent fraud, investigate suspicious activity, and maintain platform security. [cite: 141]</li>
                            <li>Display receipts, transaction history, blockchain status, and wallet records. [cite: 142]</li>
                            <li>Provide customer support, service notices, alerts, push notifications, and important legal or operational communications. [cite: 143]</li>
                            <li>Comply with legal obligations, payment-network rules, card-industry requirements, sanctions obligations, and law-enforcement requests. [cite: 144]</li>
                            <li>Enforce terms, resolve disputes, and protect the rights, safety, and property of users, merchants, MPOS Global, and service providers. [cite: 145]</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">4. Biometrics and Device Security [cite: 146]</h2>
                        <p>Paypass may rely on device-native biometric capabilities, such as Face ID or similar operating-system authentication methods, to confirm user intent and authorize sensitive actions. [cite: 147] Biometric checks may be processed by the user's device operating system or secure hardware environment, and Paypass may receive confirmation that biometric authentication succeeded or failed without necessarily receiving raw biometric templates. [cite: 147]</p>
                        <p>Users should review their device-provider privacy terms for additional details about platform biometric processing. [cite: 148]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">5. Wallet Backups and Recovery Data [cite: 149]</h2>
                        <p>Where Paypass offers encrypted backup or recovery functionality, recovery-related data may be encrypted and stored in the user's personal cloud storage environment, such as iCloud or Google Drive, using credentials or recovery information established by the user. [cite: 150] Users are responsible for safeguarding their recovery passwords, backup access, and device credentials. [cite: 150]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">6. Information Sharing [cite: 151]</h2>
                        <p>Paypass may share information with the following categories of recipients when necessary: [cite: 152]</p>
                        <ul className="list-disc pl-6 space-y-2 my-4">
                            <li>MPOS Global affiliates and internal personnel on a need-to-know basis. [cite: 153]</li>
                            <li>Payment processors, payment partners, fraud-screening providers, and card-related service providers involved in funding or transaction processing. [cite: 154]</li>
                            <li>Cloud and infrastructure providers, security vendors, analytics providers, logging or monitoring providers, and blockchain infrastructure providers used to operate the Services. [cite: 155]</li>
                            <li>Merchants and commerce platforms involved in the transaction, including to confirm payment, order identifiers, and settlement or checkout status. [cite: 156]</li>
                            <li>App stores, mobile operating-system providers, and device platform providers where needed for app distribution, notifications, or platform functionality. [cite: 157]</li>
                            <li>Government authorities, regulators, courts, law enforcement, or other third parties where required by law, legal process, or protection of rights and safety. [cite: 158]</li>
                            <li>Potential buyers, investors, or acquirers in connection with a merger, financing, sale, or reorganization, subject to appropriate confidentiality protections. [cite: 159]</li>
                        </ul>
                        <p>Paypass does not sell personal information in exchange for monetary consideration in the ordinary course of operating the Services unless specifically disclosed in a supplemental notice. [cite: 160]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">7. Public Blockchain Data [cite: 161]</h2>
                        <p>Blockchain networks are public or semi-public networks. [cite: 162] When a transaction is submitted to a blockchain, public addresses, transaction hashes, asset amounts, timestamps, and related metadata may become visible to blockchain participants and third-party explorers, and such disclosures may be effectively permanent. [cite: 162]</p>
                        <p>Users should not assume that blockchain-related activity can be fully deleted, reversed, or made private once recorded on a public network. [cite: 163]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">8. Retention [cite: 164]</h2>
                        <p>Paypass retains personal information for as long as reasonably necessary to provide the Services, maintain security, comply with legal and payment-industry obligations, investigate fraud, resolve disputes, enforce agreements, and maintain required business and compliance records. [cite: 165]</p>
                        <p>Retention periods may vary depending on the type of information, the sensitivity of the data, the applicable legal requirements, and whether the information relates to transactions, fraud monitoring, or regulatory obligations. [cite: 166]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">9. International Transfers [cite: 167]</h2>
                        <p>Personal information may be processed in countries other than the user's country of residence, including jurisdictions where MPOS Global, its affiliates, processors, or service providers operate. [cite: 168] Those jurisdictions may have data-protection laws that differ from the laws of the user's jurisdiction. [cite: 169]</p>
                        <p>By using the Services, the user understands that personal information may be transferred internationally subject to applicable legal safeguards. [cite: 170]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">10. Security Measures [cite: 171]</h2>
                        <p>Paypass uses administrative, technical, and physical safeguards designed to protect personal information, including security controls associated with MPOS Global's card-processing and service-provider environment. [cite: 172] Security-related features described in Paypass materials include device-based secure storage, biometric authorization, encrypted backup concepts, transaction logging, card verification measures, and evidence-oriented transaction confirmations. [cite: 172]</p>
                        <p>No system is perfectly secure, and Paypass cannot guarantee absolute security. [cite: 173]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">11. User Choices and Rights [cite: 174]</h2>
                        <p>Depending on the user's location, the user may have rights to access, correct, delete, or restrict certain personal information, and may have rights to object to certain processing or request data portability. [cite: 175]</p>
                        <p>Paypass may need to verify identity before acting on a request and may deny requests where an exemption applies, including for security, fraud prevention, legal compliance, or transaction-record retention. [cite: 176]</p>
                        <p>Users may also manage certain settings, such as push notifications, through the app or device controls. [cite: 177]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">12. Children's Privacy [cite: 178]</h2>
                        <p>The Services are not directed to children and are not intended for use by individuals who are not legally permitted to use the Services under applicable law. [cite: 179]</p>
                        <p>If Paypass becomes aware that personal information has been collected from a child in violation of applicable law, it may take steps to delete that information. [cite: 180]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">13. Third-Party Services and Links [cite: 181]</h2>
                        <p>The Services may contain links to third-party websites, blockchain explorers, merchant sites, payment pages, and app-store or platform resources. [cite: 182] For example, users may access merchant checkout pages and external explorer links during Paypass payment flows. [cite: 183]</p>
                        <p>Paypass is not responsible for the privacy practices of third parties, and users should review the privacy notices of those third parties separately. [cite: 184]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">14. Changes to This Policy [cite: 185]</h2>
                        <p>Paypass may update this Privacy Policy from time to time. [cite: 186] The revised version becomes effective when posted unless a later effective date is stated. [cite: 187]</p>
                        <p>Continued use of the Services after the effective date constitutes acknowledgment of the updated Privacy Policy. [cite: 188]</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">15. Contact [cite: 189]</h2>
                        <p>Questions, privacy requests, or data-protection inquiries may be directed to legal@paypass.app</p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};