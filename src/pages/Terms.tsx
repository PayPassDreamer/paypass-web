import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Terms = () => {
    return (
        <div className="bg-surface-deep text-on-surface font-body-md min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-20 px-gutter max-w-4xl mx-auto w-full">
                <div className="glass-card p-8 md:p-12 rounded-3xl border border-border-subtle">
                    <h1 className="font-headline-lg text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                        Paypass Terms of Service
                    </h1>
                    <p className="text-sm text-neon-cyan font-label-caps tracking-widest uppercase mb-10">
                        Last Updated: May 28, 2026
                    </p>

                    <div className="prose prose-invert max-w-none text-on-surface-variant space-y-6">

                        <p>
                            These Terms of Service ("Terms") govern access to and use of the Paypass mobile application, merchant checkout integrations, QR payment experience, website features, and related services (collectively, the "Services"). Paypass is a product operated by MPOS Global and uses MPOS-controlled publishing accounts, operational controls, and infrastructure.
                        </p>
                        <p>
                            By creating an account, accessing, or using the Services, the user agrees to these Terms. If the user does not agree, the Services must not be accessed or used.
                        </p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">1. Acceptance of Terms</h2>
                        <p>By accessing or using the Services in any manner, the user acknowledges that these Terms form a binding agreement between the user and Paypass/MPOS Global, and the user accepts and agrees to be bound by them. Continued access to or use of the Services constitutes ongoing acceptance of these Terms, as amended from time to time.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">2. Registered Entity and Contact Information</h2>
                        <p>Paypass is operated by MPOS Global. Questions, notices, complaints, or legal communications may be sent to inquiry@paypass.app.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">3. Governing Law and Jurisdiction</h2>
                        <p>These Terms, and any non-contractual obligations arising out of or in connection with them, are governed by the laws of Panamá City, Panamá, without regard to conflict-of-law principles, except where mandatory consumer protection rules require otherwise. Subject to mandatory law, the courts and competent authorities located in Panamá City, Panamá shall have jurisdiction over disputes arising from these Terms.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">4. Eligibility and Approval</h2>
                        <p>The Services are intended only for persons who are legally able to enter binding contracts and to use payment and digital commerce services under applicable law. The Services may not be used where prohibited by law, sanctions restrictions, payment-network rules, app-store rules, or platform restrictions.</p>
                        <p>Access to Paypass may be made available without user KYC as a matter of product design and applicable law, and the Services are not offered as a custodial account, deposit account, or bank-like product. Paypass may still apply reasonable security, fraud-prevention, device-verification, transaction-monitoring, sanctions-screening, merchant-eligibility, and operational controls, and may deny, suspend, restrict, or revoke access to any account, feature, merchant relationship, payment method, or transaction where necessary to preserve the restricted ecosystem model, address compliance concerns, or protect users, merchants, processors, or the platform.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">5. Closed-Loop Marketplace Purpose</h2>
                        <p>Paypass is a non-custodial digital wallet and payment-enablement platform that allows users to control and authorize their own transactions directly from their wallet to a recipient wallet. The primary purpose of Paypass is to provide the software and technical tools needed for users to initiate, review, and authorize lawful transactions and commerce-related activity inside the Paypass ecosystem, including wallet funding, QR-based merchant checkout, in-app payment confirmation, and merchant order-completion experiences shown in Paypass materials.</p>
                        <p>Paypass is not a public cryptocurrency exchange, not a public digital asset marketplace, not a public venue for speculation or open-market token trading, and not a general-purpose cash-out service for the public. Nothing in the Services should be interpreted as offering a public exchange, public trading venue, public order book, investment service, or open peer-to-peer transfer network for unrestricted value movement outside the Paypass ecosystem.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">6. Token and Ecosystem Use Limitations</h2>
                        <p>Any token, balance representation, or ecosystem unit displayed or used in Paypass is intended solely for permitted activity within the Paypass ecosystem and only in connection with transactions allowed by Paypass between users and merchants. Paypass materials show PPTU balances, wallet funding screens, merchant payment flows, and blockchain confirmation experiences as part of this restricted ecosystem model.</p>
                        <p>Unless Paypass expressly provides otherwise in a separate written policy or merchant agreement, ecosystem tokens or balance representations are not intended for public listing, public exchange trading, open-market speculation, unrestricted off-platform use, or public transfer for external peer-to-peer value exchange. Users and merchants may not use Paypass or any related token or balance representation for external exchange activity, speculative dealing, public-market activity, or any use inconsistent with the closed-loop purpose of the platform.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">7. No Investment, Redemption, or Public Exchange Rights</h2>
                        <p>Paypass and any token or balance representation used within the Services are not offered as investment products, securities, speculative instruments, savings products, bank deposits, stored-value accounts for general public use, or vehicles for price appreciation. No statement in the app, website, merchant flow, screenshots, or marketing materials should be interpreted as an offer to invest, speculate, publicly trade, or obtain open-market liquidity in any digital asset used within Paypass.</p>
                        <p>Except where expressly provided under a separate written operational policy or merchant agreement, users do not have a public redemption right, public cash-out right, or open exchange right with respect to any ecosystem token or balance used in Paypass. Merchant settlement, where made available, is a limited platform-controlled function subject to merchant eligibility, compliance review, operational policies, processor availability, and other platform rules.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">8. Non-Custodial Features and User Control</h2>
                        <p>Certain Paypass features are presented as non-custodial wallet functions in which the user authorizes transactions from a wallet associated with the user's device and public blockchain address. Users retain responsibility for transaction authorization within the Paypass ecosystem and must maintain control of their devices, recovery materials, authentication factors, and backup credentials.</p>
                        <p>Paypass does not represent user balances as bank deposits, cash accounts, insured accounts, or general-purpose payment instruments. Loss of access to a device, recovery password, recovery materials, or security credentials may impair the user's ability to access wallet-related functionality.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">9. Funding Transactions</h2>
                        <p>Paypass may allow users to add cards, use Apple Pay or other supported methods, and fund wallet balances through card-based or tokenized funding methods shown in the app. Funding screens and receipts may display total processed amount, fees applied, payment method details, transaction identifiers, net amount credited, and blockchain records where applicable.</p>
                        <p>Funding transactions are user-authorized and Paypass does not initiate or control the transfer of value from the user wallet after the user has approved a transaction. By initiating a funding transaction, the user authorizes Paypass and its service providers to charge the selected payment method for the displayed amount, including disclosed fees. The user agrees that the amount charged, the amount credited, and the amount later used in merchant purchases may differ when platform fees, gas fees, network costs, or other disclosed charges apply.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">10. Merchant Payments and QR Transactions</h2>
                        <p>When using Paypass to pay a merchant, the user may scan a QR code or open a Paypass payment request from a compatible checkout flow. Before final approval, Paypass may display merchant details, order reference, base amount, gas or network fee, destination information, and total amount to be paid.</p>
                        <p>Once the user authorizes a payment through the required confirmation steps, the transaction may be broadcast, recorded, and confirmed through the applicable payment and blockchain infrastructure. Completion screens may show merchant details, destination wallet information, timestamps, transaction identifiers, and blockchain-explorer links.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">11. User Authorization, Authentication, and Finality</h2>
                        <p>The user is solely responsible for reviewing transaction details before approval. Use of one-time passcodes, biometric authentication, slide-to-confirm controls, device confirmation, buttons, or similar approval methods may be treated as evidence that the user approved the transaction, subject to applicable law, payment-network rules, and platform procedures.</p>
                        <p>Transactions approved by the user may be irreversible after submission or confirmation, particularly where blockchain confirmation, processor acceptance, or merchant fulfillment has occurred. Users must contact support promptly if unauthorized activity is suspected, but Paypass does not guarantee cancellation, reversal, or recovery of completed transactions.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">12. Fees and Amount Presentation</h2>
                        <p>Fees may include platform fees, funding fees, network fees, blockchain gas fees, or other disclosed charges. Paypass may show different amounts for order total, total processed, net credited, or total-to-pay figures depending on whether the screen is describing merchant purchase price, funding activity, or network costs.</p>
                        <p>The user is responsible for reviewing each displayed amount before approval. Continued use of the Services after fee disclosures or updates constitutes acceptance of the applicable fee structure, subject to applicable law.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">13. Merchant Settlement and Platform Controls</h2>
                        <p>Merchant settlement, where available, is subject to platform rules, eligibility requirements, processor availability, compliance review, fraud controls, reserve or risk procedures, and operational limitations. Merchant settlement is not a public exchange function and does not create a general redemption right for consumers or merchants.</p>
                        <p>Paypass may delay, limit, review, suspend, offset, or deny settlement where necessary to manage fraud, disputes, operational risk, legal compliance, sanctions, card-network obligations, processor requirements, or ecosystem integrity.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">14. Merchant and User Responsibility; Disputes and Refunds</h2>
                        <p>Paypass is a technology provider that supplies the technical layer used to facilitate transactions between users and merchants. Users and merchants are solely responsible for their own goods, services, listings, fulfillment, pricing, descriptions, quality, delivery, taxes, customer support, transaction performance, and compliance with applicable law.</p>
                        <p>Paypass does not control, endorse, inspect, warrant, or guarantee the quality, safety, legality, suitability, or performance of any goods or services offered by any merchant or purchased by any user through the Services. Paypass is not responsible for the underlying commercial relationship between users and merchants and, to the maximum extent permitted by law, does not act as the seller, supplier, retailer, manufacturer, or guarantor of merchant goods or services.</p>
                        <p>Except where mandatory law requires otherwise, refunds, chargebacks, adjustments, returns, and dispute resolution are matters to be resolved directly between the user and the merchant or other relevant transaction counterparties. Paypass is not responsible for issuing refunds or for the commercial resolution of disputes between users and merchants.</p>
                        <p>Because Paypass is non-custodial, Paypass does not hold, control, reverse, move, freeze, or have authority over user funds, and each user is solely responsible for the transactions they choose to authorize from their wallet. User approval of a transaction is a separate event from merchant fulfillment, and Paypass is not responsible for the timing, quality, or completion of merchant performance or the exchange of payment and goods or services.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">15. Account Security and Compliance Monitoring</h2>
                        <p>The user must maintain the confidentiality of credentials, device passcodes, authentication factors, recovery materials, and backup credentials. The user must promptly update profile information and immediately notify Paypass of suspected unauthorized access, lost devices, compromised credentials, fraudulent card activity, or suspicious transactions.</p>
                        <p>Paypass may apply ongoing compliance controls, security review, card reverification, reauthentication, biometric confirmation, velocity controls, fraud monitoring, and transaction review before permitting or completing certain actions.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">16. Prohibited Conduct</h2>
                        <p>The Services may not be used for any unlawful, fraudulent, deceptive, abusive, infringing, or harmful purpose. Prohibited conduct includes, without limitation:</p>
                        <ul className="list-disc pl-6 space-y-2 my-4">
                            <li>Using Paypass for money laundering, sanctions evasion, terrorist financing, fraud, or illegal commerce.</li>
                            <li>Using stolen cards, compromised devices, false identities, or unauthorized payment credentials.</li>
                            <li>Using Paypass as a public exchange, public trading venue, speculative token service, or off-platform transfer mechanism.</li>
                            <li>Attempting to cash out, transfer, or route value outside permitted Paypass ecosystem activity in violation of platform rules.</li>
                            <li>Testing cards, manipulating merchants, abusing dispute processes, or interfering with system integrity.</li>
                            <li>Reverse engineering, scraping, exploiting, bypassing security measures, or otherwise interfering with the Services.</li>
                            <li>Using Paypass to facilitate, purchase, sell, or process payments for any adult-related content, including but not limited to pornography, sexually explicit media, escort services, prostitution, live webcams, adult novelties, or any other goods or services classified as high-risk adult entertainment by payment card networks.</li>
                        </ul>
                        <p>Paypass may investigate misconduct, preserve records, block activity, cooperate with payment partners and authorities, and take any action reasonably necessary to protect the platform and its participants.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">17. Third-Party Services and Dependencies</h2>
                        <p>Paypass relies on external partners and third-party components, including cloud infrastructure, payment processors, card and tokenized-payment providers, blockchain infrastructure, merchant platforms, device operating systems, app stores, logging or monitoring systems, and external blockchain explorers.</p>
                        <p>Paypass does not control these third-party services and is not responsible for failures, outages, delays, restrictions, or errors caused by those third parties, except to the extent required by applicable law. Third-party services may impose separate terms, privacy notices, service limits, delays, outages, or restrictions.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">18. PCI and Security Statements</h2>
                        <p>The most recent PCI validation for MPOS Global was completed in August 2025, and MPOS Global is a PCI DSS v4.0.1 Level 1 service provider. Nothing in these Terms should be interpreted as a statement that every Paypass feature, market, release, merchant integration, or future operational change has been separately named, separately certified, or independently validated unless expressly stated in writing by MPOS Global.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">19. App Stores and Device Platforms</h2>
                        <p>Use of the Paypass app is also subject to the terms, conditions, technical limitations, and policies of Apple, Google, and other applicable platform providers. Apple and Google are not responsible for the Services, their support, maintenance, content, or legal claims relating to Paypass, except to the extent required by their platform terms.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">20. Suspension and Termination</h2>
                        <p>Paypass may suspend, limit, or terminate access to some or all Services at any time where reasonably necessary for legal compliance, fraud prevention, processor requirements, merchant risk management, account misuse, ecosystem protection, app-store compliance, or operational integrity. Users may stop using the Services at any time, but obligations that by their nature should survive termination will remain effective.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">21. Disclaimers</h2>
                        <p>THE SERVICES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS TO THE MAXIMUM EXTENT PERMITTED BY LAW. PAYPASS DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.</p>
                        <p>Paypass does not warrant uninterrupted availability, error-free operation, uninterrupted blockchain confirmation times, guaranteed merchant acceptance, guaranteed processor availability, guaranteed settlement timing, or compatibility with every device, network, payment method, merchant platform, or operating system. Delays, outages, failed transactions, rejected funding attempts, reversed funding events, or settlement interruptions may occur due to card-network, processor, blockchain, merchant, device, security, compliance, or third-party issues.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">22. Limitation of Liability</h2>
                        <p>To the maximum extent permitted by law, MPOS Global, its affiliates, licensors, service providers, officers, directors, employees, agents, and contractors will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, goodwill, data, use, business opportunity, digital assets, or expected savings, arising out of or related to the Services.</p>
                        <p>To the maximum extent permitted by law, the aggregate liability of MPOS Global and Paypass for claims relating to the Services will not exceed the greater of: (a) the amount of direct fees paid by the user to Paypass for the specific transaction giving rise to the claim during the three-month period before the event giving rise to liability, or (b) USD $100. Some jurisdictions do not allow certain liability limitations; if the user is located in or accesses the Services from a jurisdiction that prohibits these limitations, the user must immediately cease all use of Paypass. Continued use of the Services under such circumstances will be deemed an express waiver and will entirely void the user's right to claim any compensation, damages, or liability from Paypass, MPOS Global, or any of its affiliates.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">23. Indemnification</h2>
                        <p>The user agrees to indemnify and hold harmless MPOS Global, its affiliates, and their respective personnel, contractors, and service providers from claims, losses, liabilities, damages, costs, and expenses, including reasonable legal fees, arising out of or related to the user's misuse of the Services, violation of these Terms, violation of applicable law, infringement of third-party rights, or use of the Services in a manner inconsistent with the closed-loop ecosystem purpose described in these Terms.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">24. Changes to the Services or Terms</h2>
                        <p>Paypass may update the Services or these Terms from time to time. Updated Terms become effective when posted unless a later effective date is specified. Continued use of the Services after the effective date constitutes acceptance of the updated Terms.</p>

                        <h2 className="text-2xl font-bold text-on-surface mt-10 mb-4">25. Contact</h2>
                        <p>Questions about these Terms, account issues, support matters, or legal notices may be directed to legal@paypass.app.</p>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};