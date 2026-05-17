// src/components/sections/Testimonials.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from "../../data/content";
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

export default function Testimonials() {
    return (
        <section className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-[var(--color-background)] rounded-full -z-10"></div>
            
            <Container>
                <SectionHeading 
                    title="Don't Just Take Our Word For It"
                    subtitle="Client Success Stories"
                    align="center"
                />

                <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mt-16">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white border border-[var(--color-border)] p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative h-full flex flex-col group"
                        >
                            <Quote size={40} className="text-[var(--color-background)] absolute top-6 right-6 opacity-80 group-hover:text-[var(--color-button)] transition-colors duration-300" />
                            
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} className="fill-[#F59E0B] text-[#F59E0B]" />
                                ))}
                            </div>

                            <p className="text-[var(--color-text-dark)] text-lg mb-8 relative z-10 font-medium leading-relaxed">
                                "{item.review}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-heading)] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-[var(--color-text-dark)]">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-[var(--color-text-muted)]">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}