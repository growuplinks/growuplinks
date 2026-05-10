import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Calendar } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

export default function Contact() {
    return (
        <div className="pt-32 pb-24 bg-[var(--color-bg-light)] min-h-screen">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text-dark)] mb-6">
                        Let's Talk About Your <span className="text-[var(--color-accent)]">Growth</span>
                    </h1>
                    <p className="text-lg text-[var(--color-text-muted)]">
                        Whether you need a custom backlink strategy or have questions about our services, our team is ready to help you dominate search results.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Contact Information */}
                    <div className="lg:col-span-1 space-y-6">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-[var(--color-border-light)]"
                        >
                            <h3 className="text-xl font-bold mb-6 text-[var(--color-text-dark)]">Direct Contact</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Email</p>
                                        <a href="mailto:hello@growuplinks.com" className="text-[var(--color-text-dark)] font-medium hover:text-[var(--color-primary)] transition-colors">hello@growuplinks.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                                        <MessageCircle size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">WhatsApp</p>
                                        <a href="#" className="text-[var(--color-text-dark)] font-medium hover:text-[var(--color-primary)] transition-colors">+91 98765 43210</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Office</p>
                                        <p className="text-[var(--color-text-dark)] font-medium">Chennai, Tamil Nadu, India</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-[var(--color-primary)] p-8 rounded-2xl shadow-lg text-white"
                        >
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Calendar size={24} className="text-[var(--color-accent)]" /> 
                                Book a Strategy Call
                            </h3>
                            <p className="text-[var(--color-accent-light)] opacity-90 mb-6 text-sm leading-relaxed">
                                Pick a time that works for you. We'll audit your current backlink profile and suggest a customized roadmap.
                            </p>
                            <Button variant="accent" className="w-full bg-[var(--color-accent)] text-white hover:bg-white hover:text-[var(--color-primary)] transition-colors duration-300">
                                Schedule on Calendly
                            </Button>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-[var(--color-border-light)] h-full"
                        >
                            <h3 className="text-2xl font-bold mb-8 text-[var(--color-text-dark)]">Send Us a Message</h3>
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">First Name *</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-[var(--color-border-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors" placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">Last Name *</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-[var(--color-border-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors" placeholder="Doe" />
                                    </div>
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">Email Address *</label>
                                        <input type="email" className="w-full px-4 py-3 rounded-lg border border-[var(--color-border-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors" placeholder="john@company.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">Website URL</label>
                                        <input type="url" className="w-full px-4 py-3 rounded-lg border border-[var(--color-border-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors" placeholder="https://example.com" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[var(--color-text-dark)]">Service of Interest</label>
                                    <select className="w-full px-4 py-3 rounded-lg border border-[var(--color-border-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors bg-white">
                                        <option>Link Insertions / Niche Edits</option>
                                        <option>SaaS Backlinks</option>
                                        <option>Guest Posts</option>
                                        <option>Digital PR</option>
                                        <option>Not Sure / Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[var(--color-text-dark)]">Message</label>
                                    <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-[var(--color-border-light)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors" placeholder="Tell us about your SEO goals..."></textarea>
                                </div>

                                <Button variant="primary" type="button" className="w-full md:w-auto px-10">
                                    Send Message
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
