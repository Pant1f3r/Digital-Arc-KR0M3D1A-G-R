import React from 'react';
import { ShieldLockIcon } from './icons/ShieldLockIcon';

const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="border-b border-gray-700/50 pb-4 mb-4">
        <h3 className="text-lg font-semibold text-cyan-400 mb-2 font-mono uppercase tracking-wider">{title}</h3>
        <div className="text-sm text-gray-300 space-y-3 leading-relaxed">
            {children}
        </div>
    </div>
);

export const PrivacyPolicy: React.FC = () => {
    return (
        <main className="mt-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center gap-3 text-glow-main-title">
                    <ShieldLockIcon className="w-8 h-8 text-cyan-400" />
                    KR0M3D1A Protocol Privacy & Data Edict
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-mono">
                    [ VERBUM SIGNATURE: ECC // DIRECTIVE: DEJA_VU_7.4 // CLASSIFICATION: PUBLIC ]
                </p>
            </div>

            <div className="max-w-4xl mx-auto bg-gray-800 border border-gray-700 rounded-lg shadow-2xl p-6 prose prose-sm prose-invert max-w-none prose-headings:text-cyan-400 prose-strong:text-gray-100">
                <Section title="I. Preamble & Mandate">
                    <p>
                        This document constitutes a legally-binding edict under the DEJA' VU directive, outlining the principles of data privacy, security, and integrity for all users of the KR0M3D1A protocol. Our mandate is not merely to comply with existing regulations but to establish a new, superior standard of digital trust. Your privacy is not a feature; it is a foundational axiom of this protocol.
                    </p>
                </Section>
                
                <Section title="II. Data Collection (The 'Digital Footprint')">
                    <p>
                        The KR0M3D1A protocol interacts with specific, limited sets of data for the sole purpose of executing its mandate. We do not collect personally identifiable information (PII) for commercial purposes.
                    </p>
                    <ul>
                        <li><strong>Prompt & Interaction Data:</strong> All text, images, or other media submitted to the protocol are analyzed by our guardrails. This data is used to train our threat detection models and improve the efficacy of the 'spythagorithm' engine.</li>
                        <li><strong>Simulated Biometric & Network Data:</strong> Modules like A.V.A.T.A.R. and the SGL request access to your device's microphone or geolocation to run real-time, on-device simulations. This data is processed locally for the simulation and is not stored or transmitted, except in an anonymized, aggregated format for threat modeling.</li>
                        <li><strong>Feedback Submissions:</strong> Information provided via the feedback module is logged for internal review to address bugs and improve the protocol. Providing an email is optional and used only for direct follow-up on your submission.</li>
                    </ul>
                </Section>
                
                <Section title="III. Data Usage (The 'Pythagorithmic Mandate')">
                    <p>
                        Data processed by KR0M3D1A is used exclusively for the following purposes:
                    </p>
                    <ul>
                        <li><strong>Proactive Threat Neutralization:</strong> To identify, analyze, and neutralize digital threats, including but not limited to, algorithmic bias, misinformation, and cybersecurity vectors.</li>
                        <li><strong>Guardrail Evolution:</strong> To improve the accuracy and scope of our client-side guardrails and interventionist mandates (e.g., Digital Equity, Neurodiversity & Inclusion).</li>
                        <li><strong>Protocol Integrity:</strong> To monitor system health, performance, and security, ensuring the stability and reliability of the KR0M3D1A network.</li>
                    </ul>
                     <p>
                        <strong>Under no circumstances is your data sold, leased, or transferred to third-party marketing firms, data brokers, or any entity outside the direct operational purview of the KR0M3D1A protocol.</strong>
                    </p>
                </Section>
                
                <Section title="IV. Data Storage & Retention (The 'Digital Vault')">
                    <p>
                        All operational data is subject to our stringent retention and security protocols.
                    </p>
                     <ul>
                        <li><strong>Encryption:</strong> All data, both in transit and at rest, is encrypted using military-grade AES-256 and TLS 1.3 cryptographic standards.</li>
                        <li><strong>Anonymization:</strong> Wherever possible, data is stripped of any potential identifiers and aggregated before being stored for long-term analysis.</li>
                        <li><strong>Retention Period:</strong> Anonymized interaction data is retained only for the period necessary to conduct threat modeling and system analysis, typically not exceeding 180 days. After this period, it is cryptographically shredded.</li>
                    </ul>
                </Section>
                
                <Section title="V. User Rights & Protocol">
                    <p>
                        As a user of a DEJA' VU directive protocol, you are afforded certain inalienable digital rights.
                    </p>
                    <ul>
                        <li><strong>Right to Transparency:</strong> You have the right to understand how the protocol functions, as detailed in this edict and the Guardrail Glossary.</li>
                        <li><strong>Right to Redress:</strong> Should you believe the protocol has acted in error, you may submit feedback or a formal proposal through the Community Governance module.</li>
                    </ul>
                </Section>

                <div className="pt-4 mt-4 text-xs text-center text-gray-500 font-mono">
                    <p>This edict is subject to revision by the Architect. All modifications will be logged and made public.</p>
                    <p>END OF EDICT // VERBUM SIGNATURE: ECC</p>
                </div>
            </div>
        </main>
    );
};
