import React from 'react';
import Container from '../components/ui/Container';

const Section = ({ title, children }) => (
    <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--color-heading)]">{title}</h2>
        {children}
    </section>
);

const List = ({ items }) => (
    <ul className="list-disc pl-6 space-y-2 text-[var(--color-text-muted)]">
        {items.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
    </ul>
);

const PrivacyPolicy = () => {
    return (
        <main className="bg-[var(--color-background)] pt-32 pb-20 min-h-screen">
            <Container>
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-[var(--color-border)] p-6 md:p-10 space-y-8">
                    {/* Header */}
                    <div className="border-b border-[var(--color-border)] pb-6 space-y-2">
                        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)]">
                            Growuplinks – Privacy Policy
                        </h1>
                        <p className="text-sm text-[var(--color-text-muted)]">
                            Last updated: January 2026
                        </p>
                    </div>

                    {/* Intro */}
                    <p className="text-[var(--color-text-muted)] leading-relaxed">
                        At Growuplinks, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and protect the information shared with us through our website, email, social media, and communication channels.
                    </p>

                    {/* Section: Information We Collect */}
                    <Section title="Information We Collect">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            We may collect the following information from clients and website visitors:
                        </p>
                        <List items={[
                            "Name and company details",
                            "Email address and phone number",
                            "Website URLs and project details",
                            "Payment and billing information",
                            "Communication records related to orders and support"
                        ]} />
                    </Section>

                    {/* Section: How We Use Your Information */}
                    <Section title="How We Use Your Information">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            The information collected is used only for business purposes, including:
                        </p>
                        <List items={[
                            "Processing guest post and link insertion orders",
                            "Providing customer support",
                            "Sending order updates and reports",
                            "Improving our services and communication",
                            "Maintaining internal business records"
                        ]} />
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            We do not sell, trade, or share your personal information with third parties except where required for order fulfillment or legal compliance.
                        </p>
                    </Section>

                    {/* Section: Data Protection */}
                    <Section title="Data Protection">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            We take reasonable security measures to protect your information from unauthorized access, misuse, or disclosure. However, while we strive to protect your information, no online platform can guarantee complete security.
                        </p>
                    </Section>

                    {/* Section: Third-Party Websites */}
                    <Section title="Third-Party Websites">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Our services may involve links to third-party websites. We are not responsible for the privacy practices, content, or policies of those external websites.
                        </p>
                    </Section>

                    {/* Section: Cookies and Tracking */}
                    <Section title="Cookies and Tracking">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Our website may use cookies or analytics tools to improve user experience and monitor website performance.
                        </p>
                    </Section>

                    {/* Section: Policy Updates */}
                    <Section title="Policy Updates">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Growuplinks reserves the right to update or modify this Privacy Policy at any time. Changes will be reflected on this page.
                        </p>
                    </Section>

                    {/* Section: Contact Us */}
                    <Section title="Contact Us">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            If you have any questions regarding this Privacy Policy, you may contact us:
                        </p>
                        <div className="space-y-1 text-[var(--color-text-muted)] pt-2">
                            <p>
                                <strong className="text-[var(--color-heading)] font-semibold">Email:</strong>{' '}
                                <a href="mailto:growuplinks@gmail.com" className="text-[var(--color-button)] hover:text-[var(--color-hover)] transition-colors duration-300">
                                    growuplinks@gmail.com
                                </a>
                            </p>
                            <p>
                                <strong className="text-[var(--color-heading)] font-semibold">Phone:</strong>{' '}
                                <a href="tel:+917092030496" className="text-[var(--color-button)] hover:text-[var(--color-hover)] transition-colors duration-300">
                                    +91 7092030496
                                </a>
                            </p>
                        </div>
                    </Section>
                </div>
            </Container>
        </main>
    );
};

export default PrivacyPolicy;
