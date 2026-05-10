// src/components/sections/WhyUs.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, Users, Target } from 'lucide-react';
import { whyUs } from "../../data/content";
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const icons = [
    <Shield size={28} className="text-[var(--color-primary)]" />,
    <Users size={28} className="text-[var(--color-accent)]" />,
    <TrendingUp size={28} className="text-purple-600" />,
    <Target size={28} className="text-orange-500" />
];

export default function WhyUs() {
    return (
        <section className="py-24 bg-[var(--color-bg-light)]">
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
                            className="flex gap-6 bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg border border-[var(--color-border-light)] transition-all duration-300"
                        >
                            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[var(--color-bg-light)] flex items-center justify-center">
                                {icons[index % icons.length]}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-[var(--color-text-dark)] mb-3">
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