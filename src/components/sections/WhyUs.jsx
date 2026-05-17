// src/components/sections/WhyUs.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, Users, Target } from 'lucide-react';
import { whyUs } from "../../data/content";
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const icons = [
    <Shield size={28} className="text-[var(--color-button)]" />,
    <Users size={28} className="text-[var(--color-button)]" />,
    <TrendingUp size={28} className="text-[var(--color-button)]" />,
    <Target size={28} className="text-[var(--color-button)]" />
];

export default function WhyUs() {
    return (
        <section className="py-16 md:py-20 lg:py-24 bg-[var(--color-background)]">
            <Container>
                <SectionHeading
                    title="Why Top Brands Trust GrowUpLinks"
                    subtitle="The GrowUpLinks Advantage"
                    align="center"
                />

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mt-16">
                    {whyUs.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col md:flex-row gap-6 bg-white p-8 rounded-2xl shadow-sm border border-[var(--color-border)] hover:border-[var(--color-button)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full group"
                        >

                            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#E5F9ED] text-[var(--color-button)] group-hover:bg-[var(--color-button)] group-hover:text-white transition-all duration-300 flex items-center justify-center">
                                {React.cloneElement(icons[index % icons.length], {
                                    className: "w-7 h-7 stroke-current",
                                })}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-[var(--color-heading)] mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-[var(--color-text-muted)] leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}