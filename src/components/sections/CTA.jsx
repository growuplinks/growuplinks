// src/components/sections/CTA.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';

export default function CTA() {
    return (
        <section className="py-16 md:py-20 lg:py-24 bg-white relative">
            <Container>
                <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-gradient-to-r from-[var(--color-footer)] via-[var(--color-heading)] to-[var(--color-footer)] shadow-xl">
                    {/* Background Gradients */}
                    <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute -top-[50%] -right-[10%] w-[80%] h-[150%] bg-[var(--color-footer)] rotate-12 origin-top-right"></div>
                        <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-[var(--color-button)] rounded-full mix-blend-screen filter blur-[100px] opacity-40"></div>
                        <div className="absolute bottom-[-10%] left-[10%] w-64 h-64 bg-[var(--color-button)] rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
                    </div>

                    <div className="relative z-10 px-8 py-16 md:py-24 md:px-16 text-center max-w-4xl mx-auto">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                        >
                            Ready to Dominate Search Results?
                        </motion.h2>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-lg md:text-xl text-[var(--color-accent-light)] mb-10 leading-relaxed max-w-2xl mx-auto opacity-90"
                        >
                            Stop wasting time and money on low-quality links. Partner with GrowUpLinks to build high-authority backlinks that actually move the needle.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link to="/contact">
                                <Button variant="primary" className="w-full sm:w-auto text-lg !px-10 !py-4 rounded-xl font-bold">
                                    Get Started Today <ArrowRight size={20} className="ml-2" />
                                </Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline" className="w-full sm:w-auto text-lg !px-10 !py-4 rounded-xl !bg-transparent !border-white/30 !text-white hover:!bg-[var(--color-button)] hover:!border-[var(--color-button)] transition-all duration-300">
                                    View Pricing
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </section>
    );
}