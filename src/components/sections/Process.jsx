import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Send, BarChart, ChevronRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const processSteps = [
    {
        title: "Deep Prospecting",
        desc: "We analyze your niche and find high-authority, relevant websites with real organic traffic.",
        icon: <Search />
    },
    {
        title: "Content Creation",
        desc: "Our native writers craft engaging, SEO-optimized content that naturally incorporates your links.",
        icon: <PenTool />
    },
    {
        title: "Manual Outreach",
        desc: "We build genuine relationships with webmasters to secure premium placements for your brand.",
        icon: <Send />
    },
    {
        title: "Tracking & Reporting",
        desc: "Monitor your success with detailed reports showing live links, metrics, and traffic growth.",
        icon: <BarChart />
    }
];

export default function Process() {
    return (
        <section className="py-16 md:py-20 lg:py-24 bg-white">
            <Container>
                <SectionHeading
                    title="Our Proven Link Building Process"
                    subtitle="How We Work"
                    align="center"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative z-10 mt-16">
                    {processSteps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative"
                        >
                            {/* Smooth animated arrow between cards — desktop only */}
                            {index < processSteps.length - 1 && (
                                <motion.div
                                    className="hidden lg:flex absolute top-10 -right-6 z-20 h-10 w-10 items-center justify-center rounded-full bg-[#E9FFF2] text-[var(--color-button)] shadow-sm border border-[#D6F5E2]"
                                    animate={{
                                        opacity: [0.45, 1, 0.45],
                                        x: [0, 6, 0],
                                    }}
                                    transition={{
                                        duration: 1.8,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: index * 0.25,
                                    }}
                                >
                                    <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
                                </motion.div>
                            )}

                            {/* Step card */}
                            <div className="group text-center bg-white p-6 rounded-2xl border border-transparent hover:border-[var(--color-border)] hover:-translate-y-1 hover:shadow-md transition-all duration-300 h-full">
                                <div className="w-20 h-20 mx-auto bg-[#E5F9ED] border-4 border-white rounded-full flex items-center justify-center shadow-sm mb-6 relative text-[var(--color-button)] transition-all duration-300 group-hover:bg-[var(--color-button)] group-hover:text-white">
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[var(--color-heading)] text-white text-sm font-bold flex items-center justify-center shadow-md">
                                        {index + 1}
                                    </div>

                                    {React.cloneElement(step.icon, {
                                        className: "w-7 h-7 stroke-current",
                                    })}
                                </div>

                                <h3 className="text-xl font-bold text-[var(--color-text-dark)] mb-3">
                                    {step.title}
                                </h3>

                                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
