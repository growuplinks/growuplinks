// src/components/sections/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-[var(--color-bg-light)] pt-20 pb-28 lg:pt-28 lg:pb-36">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--color-accent-light)] rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
                <div className="absolute top-1/2 -left-24 w-72 h-72 bg-[var(--color-accent-light)] rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            </div>

            <Container className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="max-w-2xl"
                    >
                        <Badge className="mb-6">
                            ⭐ #1 SEO Backlink Agency
                        </Badge>
                        
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[var(--color-text-dark)] mb-6">
                            Build Powerful Backlinks That <span className="text-[var(--color-accent)]">Dominate</span> Search
                        </h1>

                        <p className="text-lg md:text-xl text-[var(--color-text-muted)] mb-8 leading-relaxed">
                            High-authority, contextual backlinks crafted for SaaS companies, agencies, and growing brands. Stop guessing, start ranking.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <Link to="/contact">
                                <Button variant="primary" className="w-full sm:w-auto text-lg !px-8 !py-4 rounded-xl">
                                    Start Scaling Now <ArrowRight size={20} className="ml-2" />
                                </Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline" className="w-full sm:w-auto text-lg !px-8 !py-4 rounded-xl">
                                    View Our Services
                                </Button>
                            </Link>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[var(--color-text-dark)]">
                            <div className="flex items-center gap-2">
                                <CheckCircle size={18} className="text-[var(--color-accent)]" />
                                <span>1700+ Vetted Sites</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle size={18} className="text-[var(--color-accent)]" />
                                <span>Real Outreach</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle size={18} className="text-[var(--color-accent)]" />
                                <span>Zero PBNs</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative rounded-2xl shadow-2xl border border-[var(--color-border-light)] bg-white p-2">
                            <img
                                src="/images/dashboard.png"
                                alt="SEO Growth Dashboard"
                                className="w-full h-auto rounded-xl"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/800x600/F8FAFC/071B34?text=SEO+Growth+Dashboard";
                                }}
                            />
                            {/* Floating element 1 */}
                            <motion.div 
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                                className="absolute -left-4 top-12 bg-white p-4 rounded-xl shadow-xl border border-[var(--color-border-light)] flex items-center gap-4"
                            >
                                <div className="w-10 h-10 rounded-full bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)]">
                                    🚀
                                </div>
                                <div>
                                    <p className="text-xs text-[var(--color-text-muted)] font-medium">Traffic Growth</p>
                                    <p className="text-sm font-bold text-[var(--color-text-dark)]">+145%</p>
                                </div>
                            </motion.div>
                            
                            {/* Floating element 2 */}
                            <motion.div 
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                                className="absolute -right-4 bottom-12 bg-white p-4 rounded-xl shadow-xl border border-[var(--color-border-light)] flex items-center gap-4"
                            >
                                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white">
                                    ⭐
                                </div>
                                <div>
                                    <p className="text-xs text-[var(--color-text-muted)] font-medium">Domain Rating</p>
                                    <p className="text-sm font-bold text-[var(--color-text-dark)]">75+</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}