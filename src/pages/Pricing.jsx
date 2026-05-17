import React from 'react';
import { motion } from 'framer-motion';
import { 
    Check, 
    ShieldCheck,
    ShoppingCart,
    Link as LinkIcon,
    Search,
    PencilLine,
    Send,
    BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../components/ui/Container';
import { pricingPackages, trustPoints } from '../data/pricing';

import Button from '../components/ui/Button';

const howItWorks = [
  {
    number: "1",
    title: "Choose Your Package",
    description: "Select the guest post package based on your DR and traffic requirements.",
    icon: ShoppingCart,
  },
  {
    number: "2",
    title: "Share Target URL & Anchor",
    description: "Send your target page URL, anchor text, and niche preferences.",
    icon: LinkIcon,
  },
  {
    number: "3",
    title: "Website Selection",
    description: "Our team will shortlist relevant websites from our publisher network.",
    icon: Search,
  },
  {
    number: "4",
    title: "Content & Outreach",
    description: "We prepare or publish the content and coordinate with publishers for placement.",
    icon: PencilLine,
  },
  {
    number: "5",
    title: "Live Placement",
    description: "Your guest post or link insertion goes live on the selected website.",
    icon: Send,
  },
  {
    number: "6",
    title: "Reporting & Delivery",
    description: "You receive the live link, website metrics, and placement confirmation report.",
    icon: BarChart3,
  },
];

const Pricing = () => {
    return (
        <div className="bg-[var(--color-background)] py-16 md:py-20 lg:py-24">
            {/* 1. Hero Section */}
            <Container className="text-center mb-16 md:mb-20">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[var(--color-heading)]">
                    Guest Post Pricing by DR
                </h1>
                <p className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto mb-10">
                    Choose a high-quality guest post package based on your domain authority, traffic, and niche requirements. All placements are manually reviewed, niche-relevant, and built for long-term SEO value.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a href="#pricing-cards">
                        <Button variant="primary" className="w-full sm:w-auto text-lg !px-8 !py-3">
                            Get Started
                        </Button>
                    </a>
                    <Link to="/contact">
                        <Button variant="outline" className="w-full sm:w-auto text-lg !px-8 !py-3">
                            Contact Us
                        </Button>
                    </Link>
                </div>
            </Container>

            {/* 3. Trust Strip Section (Placed before cards as requested implicitly or usually looks good, or can be below hero) */}
            <Container className="mb-20">
                <div className="flex flex-wrap justify-center gap-6 md:gap-12 items-center bg-white py-6 px-8 rounded-2xl shadow-sm border border-[var(--color-border)]">
                    {trustPoints.map((point, index) => (
                        <div key={index} className="flex items-center gap-2 text-[var(--color-heading)] font-semibold">
                            <ShieldCheck size={20} className="text-[var(--color-button)]" />
                            <span>{point}</span>
                        </div>
                    ))}
                </div>
            </Container>

            {/* 2. Pricing Cards Section */}
            <Container id="pricing-cards" className="mb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pt-6">
                    {pricingPackages.map((pkg, index) => {
                        const CardWrapper = pkg.recommended ? motion.div : "div";

                        return (
                        <CardWrapper 
                            key={index} 
                            {...(pkg.recommended && {
                                animate: { y: [0, -8, 0] },
                                transition: {
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                },
                            })}
                            className={`relative overflow-visible bg-white rounded-2xl p-8 transition-all duration-300 flex flex-col h-full ${
                                pkg.recommended 
                                ? 'border-2 border-[var(--color-button)] shadow-xl md:scale-[1.03] hover:shadow-2xl' 
                                : 'border border-[var(--color-border)] shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-[var(--color-button)]'
                            }`}
                        >
                            {pkg.recommended && (
                                <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2 bg-[var(--color-button)] text-white px-5 py-2 rounded-full text-xs font-bold tracking-wide shadow-md">
                                    RECOMMENDED
                                </div>
                            )}
                            
                            <div className={`flex flex-col flex-grow ${pkg.recommended ? "mt-4" : ""}`}>
                                <h3 className="text-2xl font-bold text-[var(--color-heading)] mb-2 text-center md:text-left">{pkg.title}</h3>
                                <div className="text-4xl font-extrabold text-[var(--color-text-dark)] mb-6 text-center md:text-left">
                                    {pkg.price} <span className="text-lg font-medium text-[var(--color-text-muted)]">/ post</span>
                                </div>
                                
                                <ul className="space-y-4 mb-8 flex-grow">
                                    {pkg.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-[var(--color-text-muted)] font-medium">
                                            <Check size={20} className="text-[var(--color-button)] flex-shrink-0 mt-0.5" strokeWidth={3} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link to="/contact" className="w-full mt-auto">
                                    <Button variant={pkg.recommended ? "primary" : "outline"} className="w-full">
                                        Order Now
                                    </Button>
                                </Link>
                            </div>
                        </CardWrapper>
                    )})}
                </div>
            </Container>

            {/* 4. How It Works Section */}
            <Container className="mb-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-heading)] mb-4">How It Works</h2>
                    <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto text-lg">A simple, transparent process to get your high-quality backlinks placed efficiently.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {howItWorks.map((step) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="group relative overflow-hidden bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#00C853]"
                            >
                                <span className="absolute top-4 right-6 text-8xl font-bold text-[#002B5B]/5 select-none">
                                    {step.number}
                                </span>

                                <div className="relative z-10">
                                    <div className="w-14 h-14 rounded-full bg-[#E9FFF2] text-[#00C853] flex items-center justify-center shadow-sm group-hover:bg-[#00C853] group-hover:text-white transition-all duration-300">
                                        <Icon className="w-7 h-7" />
                                    </div>

                                    <h3 className="mt-8 text-xl font-bold text-[#002B5B]">
                                        {step.title}
                                    </h3>

                                    <p className="mt-4 text-[#64748B] leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>

            {/* 5. Final CTA Section */}
            <Container>
                <div className="bg-[var(--color-heading)] rounded-[2rem] md:rounded-[3rem] p-10 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
                    {/* Background decorations */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                        <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[var(--color-button)] blur-[100px] mix-blend-screen"></div>
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[var(--color-button)] blur-[100px] mix-blend-screen"></div>
                    </div>
                    
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                            Ready to Build Authority <br className="hidden md:block" /> With Quality Guest Posts?
                        </h2>
                        <p className="text-lg md:text-xl text-[var(--color-border)] max-w-2xl mx-auto mb-10">
                            Share your website and target niche. Our team will help you choose the right placement package.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/contact">
                                <Button variant="primary" className="w-full sm:w-auto text-lg !px-8 !py-4 font-bold">
                                    Book a Strategy Call
                                </Button>
                            </Link>
                            <Link to="/contact">
                                <Button variant="outline" className="w-full sm:w-auto text-lg !px-8 !py-4 !bg-transparent !border-white/30 !text-white hover:!bg-[var(--color-button)] hover:!border-[var(--color-button)] font-bold">
                                    Contact Us
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Pricing;
