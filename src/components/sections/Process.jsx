import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Send, BarChart } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const processSteps = [
    {
        title: "Deep Prospecting",
        desc: "We analyze your niche and find high-authority, relevant websites with real organic traffic.",
        icon: <Search size={24} className="text-[var(--color-primary)]" />
    },
    {
        title: "Content Creation",
        desc: "Our native writers craft engaging, SEO-optimized content that naturally incorporates your links.",
        icon: <PenTool size={24} className="text-[var(--color-accent)]" />
    },
    {
        title: "Manual Outreach",
        desc: "We build genuine relationships with webmasters to secure premium placements for your brand.",
        icon: <Send size={24} className="text-purple-600" />
    },
    {
        title: "Tracking & Reporting",
        desc: "Monitor your success with detailed reports showing live links, metrics, and traffic growth.",
        icon: <BarChart size={24} className="text-orange-500" />
    }
];

export default function Process() {
    return (
        <section className="py-24 bg-white">
            <Container>
                <SectionHeading 
                    title="Our Proven Link Building Process"
                    subtitle="How We Work"
                    align="center"
                />

                <div className="relative mt-16 max-w-5xl mx-auto">
                    {/* Connecting line for desktop */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-[var(--color-border-light)] -translate-y-1/2 z-0"></div>

                    <div className="grid md:grid-cols-4 gap-8 relative z-10">
                        {processSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="w-20 h-20 mx-auto bg-white border-4 border-[var(--color-bg-light)] rounded-full flex items-center justify-center shadow-lg mb-6 relative">
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold flex items-center justify-center">
                                        {index + 1}
                                    </div>
                                    {step.icon}
                                </div>
                                
                                <h3 className="text-xl font-bold text-[var(--color-text-dark)] mb-3">
                                    {step.title}
                                </h3>
                                
                                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
