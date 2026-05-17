import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Target, Users, Zap, Globe, FileText } from 'lucide-react';
import Container from '../components/ui/Container';
import { niches, whatWeOffer, whyChooseUs } from '../data/about';

import Button from '../components/ui/Button';

const About = () => {
    return (
        <div className="bg-[var(--color-background)] py-16 md:py-20 lg:py-24">
            {/* 1. About Hero */}
            <Container className="text-center mb-20 md:mb-28">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[var(--color-heading)]">
                    About GrowUpLinks
                </h1>
                <p className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto mb-10">
                    Trusted guest posting, link insertion, and SEO outreach partner for brands, agencies, and startups.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/contact">
                        <Button variant="primary" className="w-full sm:w-auto text-lg !px-8 !py-3">
                            Contact Us
                        </Button>
                    </Link>
                    <Link to="/pricing">
                        <Button variant="outline" className="w-full sm:w-auto text-lg !px-8 !py-3">
                            View Pricing
                        </Button>
                    </Link>
                </div>
            </Container>

            {/* 2. Mission Section */}
            <Container className="mb-24">
                <div className="bg-white rounded-3xl p-8 md:p-12 lg:p-16 shadow-sm border border-[var(--color-border)] flex flex-col lg:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)] mb-4">Our Mission</h2>
                        <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
                            Welcome to Growuplinks: your trusted partner for high-quality guest posting, link insertions, and strategic SEO outreach solutions.
                        </p>
                        <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
                            At Growuplinks, we help brands, startups, SEO agencies, and businesses improve their online visibility through powerful backlink strategies and niche-relevant placements. Our mission is simple: to provide reliable, transparent, and result-driven link-building services that help websites grow organically and build long-term authority.
                        </p>
                        <p className="text-[var(--color-text-muted)] text-lg leading-relaxed font-medium">
                            We specialize in connecting businesses with real websites that have genuine traffic, strong metrics, and relevant audiences. Unlike low-quality backlink providers, we focus on quality over quantity. Every placement is carefully selected to ensure relevance, authority, and SEO value.
                        </p>
                    </div>
                    <div className="flex-1 w-full relative">
                        <div className="absolute inset-0 bg-[var(--color-button)]/10 transform translate-x-4 translate-y-4 rounded-3xl"></div>
                        <div className="bg-[var(--color-heading)] rounded-3xl p-10 text-white relative z-10 shadow-xl h-full flex flex-col justify-center">
                            <Target size={48} className="text-[var(--color-button)] mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Quality Over Quantity</h3>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                Whether you are a startup looking to improve search engine rankings, an SEO agency managing multiple clients, or a business aiming to increase brand visibility, Growuplinks provides scalable solutions tailored to your goals.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>

            {/* 3. Niches Section */}
            <Container className="mb-24 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)] mb-6">Our Publisher Network</h2>
                <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto mb-12 text-lg">
                    Our network includes websites across multiple niches to ensure highly relevant, contextual placements.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    {niches.map((niche, index) => (
                        <div 
                            key={index} 
                            className="bg-white border border-[var(--color-border)] text-[var(--color-heading)] font-semibold px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:border-[var(--color-button)] transition-all duration-300"
                        >
                            {niche}
                        </div>
                    ))}
                </div>
            </Container>

            {/* 4. What We Offer Section */}
            <Container className="mb-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)] mb-4">What We Offer</h2>
                    <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto text-lg">Comprehensive link-building and outreach services tailored to your SEO goals.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {whatWeOffer.map((offer, index) => {
                        const icons = [
                            <Globe size={32} className="text-[var(--color-button)]" />,
                            <FileText size={32} className="text-[var(--color-button)]" />,
                            <Users size={32} className="text-[var(--color-button)]" />,
                            <Zap size={32} className="text-[var(--color-button)]" />
                        ];
                        
                        return (
                            <div key={index} className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-[var(--color-border)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                                <div className="w-16 h-16 bg-[var(--color-background)] rounded-2xl flex items-center justify-center mb-6">
                                    {icons[index % icons.length]}
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--color-heading)] mb-4">{offer.title}</h3>
                                <p className="text-[var(--color-text-muted)] leading-relaxed flex-grow">
                                    {offer.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </Container>

            {/* 5. Why Choose GrowUpLinks Section */}
            <Container className="mb-24">
                <div className="bg-white rounded-3xl shadow-sm border border-[var(--color-border)] p-8 md:p-12 lg:p-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)] mb-4">Why Choose GrowUpLinks?</h2>
                        <p className="text-[var(--color-text-muted)] max-w-3xl mx-auto text-lg leading-relaxed">
                            At Growuplinks, we believe strong backlinks should come from real relationships and valuable content, not spammy tactics. Our goal is to help brands grow safely, strategically, and sustainably in today’s competitive digital landscape.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyChooseUs.map((reason, index) => (
                            <div key={index} className="flex items-start gap-4 p-6 bg-[var(--color-background)] rounded-2xl border border-[var(--color-border)]">
                                <CheckCircle size={24} className="text-[var(--color-button)] flex-shrink-0 mt-0.5" />
                                <span className="text-[var(--color-heading)] font-semibold text-lg">{reason}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-12 text-center max-w-4xl mx-auto">
                        <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
                            We are continuously expanding our publisher network and building partnerships with agencies and businesses worldwide. As we grow, our commitment remains the same: delivering smarter backlinks for faster SEO growth.
                        </p>
                        <p className="text-[var(--color-heading)] font-bold mt-6 text-xl">
                            If you are looking for trusted guest posting and link-building solutions, Growuplinks is here to help.
                        </p>
                        <p className="text-[var(--color-button)] font-bold mt-4 text-2xl">
                            Let’s grow together.
                        </p>
                    </div>
                </div>
            </Container>

            {/* 6. Final CTA Section */}
            <Container>
                <div className="bg-[var(--color-heading)] rounded-[2rem] md:rounded-[3rem] p-10 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
                    {/* Subtle background overlay elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-button)] rounded-full mix-blend-screen filter blur-[100px] opacity-40 transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-button)] rounded-full mix-blend-screen filter blur-[100px] opacity-40 transform -translate-x-1/2 translate-y-1/2"></div>
                    
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                            Let’s Grow Your Website Authority Together
                        </h2>
                        <p className="text-lg md:text-xl text-[var(--color-border)] max-w-2xl mx-auto mb-10">
                            Partner with GrowUpLinks for safe, strategic, and scalable link-building solutions.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/contact">
                                <Button variant="primary" className="w-full sm:w-auto text-lg !px-8 !py-4 font-bold">
                                    Contact Us
                                </Button>
                            </Link>
                            <Link to="/pricing">
                                <Button variant="outline" className="w-full sm:w-auto text-lg !px-8 !py-4 !bg-transparent !border-white/30 !text-white hover:!bg-[var(--color-button)] hover:!border-[var(--color-button)] font-bold">
                                    View Pricing
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default About;
