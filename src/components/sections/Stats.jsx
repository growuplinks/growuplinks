// src/components/sections/Stats.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';

export const stats = [
    { number: "3,500+", text: "Websites Prospected" },
    { number: "150+", text: "Active Clients" },
    { number: "17K+", text: "Links Built" },
    { number: "98%", text: "Success Rate" }
];

export default function Stats() {
    return (
        <section className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden border-y border-[var(--color-border)]">

            <Container className="relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 divide-x-0 md:divide-x divide-[var(--color-border)]">
                    {stats.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center px-4"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-heading)] mb-2 tracking-tight">
                                {item.number}
                            </h2>
                            <div className="w-12 h-1 bg-[var(--color-button)] mx-auto mb-4 rounded-full"></div>
                            <p className="text-[var(--color-text-muted)] text-sm md:text-base font-medium uppercase tracking-wide">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}