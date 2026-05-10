// src/components/sections/Stats.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';

export const stats = [
    { number: "1,700+", text: "Websites Prospected" },
    { number: "150+", text: "Active Clients" },
    { number: "17K+", text: "Links Built" },
    { number: "98%", text: "Success Rate" }
];

export default function Stats() {
    return (
        <section className="py-20 bg-[var(--color-primary)] relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute top-10 left-10 w-32 h-32 bg-[var(--color-accent)] rounded-full mix-blend-screen filter blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-48 h-48 bg-[var(--color-accent)] rounded-full mix-blend-screen filter blur-3xl"></div>
            </div>

            <Container className="relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 divide-x-0 md:divide-x divide-[var(--color-border-light)]/20">
                    {stats.map((item, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center px-4"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                                {item.number}
                            </h2>
                            <p className="text-[var(--color-accent-light)] text-sm md:text-base font-medium opacity-80 uppercase tracking-wide">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}