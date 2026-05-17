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

const TermsConditions = () => {
    return (
        <main className="bg-[var(--color-background)] pt-32 pb-20 min-h-screen">
            <Container>
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-[var(--color-border)] p-6 md:p-10 space-y-8">
                    {/* Header */}
                    <div className="border-b border-[var(--color-border)] pb-6 space-y-2">
                        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)]">
                            Growuplinks – Terms & Conditions
                        </h1>
                        <p className="text-sm text-[var(--color-text-muted)]">
                            Last updated: January 2026
                        </p>
                    </div>

                    {/* Intro */}
                    <p className="text-[var(--color-text-muted)] leading-relaxed">
                        These Terms & Conditions govern all services provided by Growuplinks, including guest posting, link insertion, outreach, and SEO-related services.
                    </p>

                    {/* Section 1 */}
                    <Section title="1. Order Confirmation & Payment Terms">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            To confirm and process an order, clients are required to make an advance payment of either 25% or 50% of the total order value, depending on the project size and requirements.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            The remaining payment must be completed after the order has been successfully completed and the final live links/report have been delivered.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Growuplinks reserves the right to pause or delay work if advance payment is not received.
                        </p>
                    </Section>

                    {/* Section 2 */}
                    <Section title="2. Guest Post & Link Insertion Services">
                        <List items={[
                            "All placements are subject to website/editor approval.",
                            "Turnaround time may vary depending on publisher response and website policies.",
                            "Prices may change based on niche, traffic, domain authority, and content requirements.",
                            "Some websites may allow only one do-follow link, while others may allow multiple links."
                        ]} />
                    </Section>

                    {/* Section 3 */}
                    <Section title="3. Content Guidelines">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Clients may provide their own content or request content writing services from Growuplinks.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            All submitted content must comply with legal and ethical standards. We reserve the right to reject content related to spam, illegal activities, gambling restrictions, adult content, or harmful topics.
                        </p>
                    </Section>

                    {/* Section 4 */}
                    <Section title="4. Refund Policy">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Refunds will only be considered under the following conditions:
                        </p>
                        <List items={[
                            "If a published link becomes unavailable, deleted, or shows page errors such as “Page Not Found” within one year of publication.",
                            "If Growuplinks is unable to rectify or restore the placement after reasonable efforts."
                        ]} />
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            In such cases, we may:
                        </p>
                        <List items={[
                            "Provide a replacement placement on a similar website, or",
                            "Issue a refund for the affected placement."
                        ]} />
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            Refunds will not be applicable for:
                        </p>
                        <List items={[
                            "Changes made by publishers beyond our control",
                            "Ranking fluctuations in search engines",
                            "Client-requested cancellations after work has started",
                            "Delays caused by publisher approval processes"
                        ]} />
                    </Section>

                    {/* Section 5 */}
                    <Section title="5. Indexing Guarantee">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Growuplinks provides indexing support and monitoring for published links.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            We offer indexing support for up to 6 months.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            We may provide indexing assistance and monitoring for up to 1 year where applicable.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            If a link is not indexed within the support period, we may offer:
                        </p>
                        <List items={[
                            "A replacement placement, or",
                            "Additional indexing support based on the situation."
                        ]} />
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            However, indexing is ultimately controlled by search engines, and we cannot guarantee permanent indexing or ranking positions.
                        </p>
                    </Section>

                    {/* Section 6 */}
                    <Section title="6. Reporting & Delivery">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Once the order is completed, clients will receive:
                        </p>
                        <List items={[
                            "Live URL/report",
                            "Anchor text details",
                            "Placement confirmation"
                        ]} />
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            Clients are advised to verify placements within a reasonable timeframe after delivery.
                        </p>
                    </Section>

                    {/* Section 7 */}
                    <Section title="7. Limitation of Liability">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            Growuplinks shall not be held responsible for:
                        </p>
                        <List items={[
                            "Search engine algorithm updates",
                            "Ranking changes",
                            "Traffic fluctuations",
                            "Publisher-side modifications or removals after the guarantee period"
                        ]} />
                        <p className="text-[var(--color-text-muted)] leading-relaxed pt-2">
                            Our liability is limited only to the amount paid for the affected service.
                        </p>
                    </Section>

                    {/* Section 8 */}
                    <Section title="8. Agreement">
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            By placing an order with Growuplinks, the client agrees to all Terms & Conditions mentioned above.
                        </p>
                    </Section>

                    {/* Section: Contact Information */}
                    <Section title="Contact Information">
                        <p className="text-[var(--color-text-muted)] leading-relaxed font-semibold text-[var(--color-heading)]">
                            Growuplinks
                        </p>
                        <div className="space-y-1 text-[var(--color-text-muted)] pt-1">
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

export default TermsConditions;
