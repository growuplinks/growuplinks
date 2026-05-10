import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { Link as LinkIcon, Rocket, PenTool, Edit, ArrowRight, CheckCircle } from 'lucide-react';

const serviceDetails = [
    {
        id: "link-insertions",
        title: "Link Insertions (Niche Edits)",
        tagline: "The fastest way to pass authority",
        desc: "We secure contextual backlinks in aged, indexed articles on high-authority websites. Instead of waiting for a new post to index, you get instant link juice from a page that Google already trusts and ranks.",
        icon: <LinkIcon size={40} className="text-[var(--color-primary)]" />,
        features: [
            "DR 40+ to DR 80+ Placements",
            "Aged & Indexed Articles",
            "Relevant Contextual Surrounding",
            "Fastest ROI for Link Building"
        ],
        benefits: "Perfect for quick wins, boosting existing rankings, and diversifying your backlink profile with mature pages.",
        color: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
        id: "saas-backlinks",
        title: "SaaS Backlinks",
        tagline: "Built for software growth",
        desc: "High-quality, relevant links built specifically for B2B SaaS companies. We secure placements on top-tier tech blogs, review sites, and software industry publications that your ideal customers actually read.",
        icon: <Rocket size={40} className="text-[var(--color-accent)]" />,
        features: [
            "Tech & SaaS Niche Sites",
            "High Traffic Publications",
            "Listicle & Review Placements",
            "Brand Mention Integration"
        ],
        benefits: "Ideal for B2B software companies looking to dominate high-intent keywords and drive qualified referral traffic.",
        color: "bg-green-50 text-green-600 border-green-200"
    },
    {
        id: "guest-posts",
        title: "Premium Guest Posts",
        tagline: "Authority through content",
        desc: "We write and publish high-quality, human-written content on strictly vetted sites in your niche. We handle the entire process from ideation and outreach to writing and publication.",
        icon: <PenTool size={40} className="text-purple-600" />,
        features: [
            "100% Human-Written Content",
            "Strictly Vetted Websites (Zero PBNs)",
            "DoFollow Contextual Links",
            "Full Outreach Management"
        ],
        benefits: "The gold standard for safe, white-hat link building. Great for establishing topical authority and brand awareness.",
        color: "bg-purple-50 text-purple-600 border-purple-200"
    }
];

export default function ServicesPage() {
    return (
        <div className="pt-24 pb-24 bg-[var(--color-bg-light)] min-h-screen">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-dark)] mb-6 tracking-tight">
                        Our <span className="text-[var(--color-accent)]">Premium</span> Link Building Services
                    </h1>
                    <p className="text-lg md:text-xl text-[var(--color-text-muted)] leading-relaxed">
                        We don't do mass spam or cheap PBNs. We build high-authority, contextual backlinks that move the needle for your business.
                    </p>
                </div>

                <div className="space-y-16 lg:space-y-24">
                    {serviceDetails.map((service, index) => (
                        <div 
                            key={service.id} 
                            id={service.id}
                            className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-[var(--color-border-light)]`}
                        >
                            <div className="w-full lg:w-1/2">
                                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 ${service.color.split(' ')[0]}`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-[var(--color-accent)] font-semibold uppercase tracking-wider text-sm mb-2">
                                    {service.tagline}
                                </h3>
                                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-dark)] mb-6">
                                    {service.title}
                                </h2>
                                <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-8">
                                    {service.desc}
                                </p>
                                
                                <div className="bg-[var(--color-bg-light)] p-6 rounded-xl mb-8 border border-[var(--color-border-light)]">
                                    <h4 className="font-bold text-[var(--color-text-dark)] mb-4 flex items-center gap-2">
                                        <ArrowRight size={18} className="text-[var(--color-accent)]" /> 
                                        Why choose this?
                                    </h4>
                                    <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                                        {service.benefits}
                                    </p>
                                </div>

                                <Link to="/contact">
                                    <Button variant="primary" className="!px-8">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>

                            <div className="w-full lg:w-1/2">
                                <div className={`p-8 rounded-2xl border ${service.color.split(' ')[2]} bg-white shadow-md`}>
                                    <h3 className="text-xl font-bold text-[var(--color-text-dark)] mb-6">Key Features</h3>
                                    <ul className="space-y-5">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-4">
                                                <div className={`mt-0.5 rounded-full bg-white p-1 shadow-sm border ${service.color.split(' ')[2]}`}>
                                                    <CheckCircle size={18} className={service.color.split(' ')[1]} />
                                                </div>
                                                <span className="text-[var(--color-text-dark)] font-medium text-lg">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}
