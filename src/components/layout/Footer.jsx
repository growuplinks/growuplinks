// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Globe, MessageCircle } from 'lucide-react';
import { trustPoints } from "../../data/content";
import Container from '../ui/Container';

export default function Footer() {
    return (
        <footer className="bg-[var(--color-primary)] text-white pt-24 pb-10 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-secondary)] rounded-full filter blur-[120px] opacity-50 -translate-y-1/2 translate-x-1/2 z-0 pointer-events-none"></div>

            <Container className="relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-[var(--color-border-light)]/20">
                    <div className="lg:col-span-2 pr-0 lg:pr-12">
                        <Link to="/" className="inline-flex items-center gap-2 group mb-6">
                            <div className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
                                <span className="text-white font-bold text-xl leading-none">G</span>
                            </div>
                            <span className="text-2xl font-bold text-white tracking-tight">
                                GrowUp<span className="text-[var(--color-accent)]">Links</span>
                            </span>
                        </Link>

                        <p className="text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-md">
                            We build high-authority, contextual backlinks that improve SEO rankings and drive sustainable organic growth for enterprise and SaaS companies.
                        </p>

                        <div className="flex gap-4 mt-6">
                            <a href="#" className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">
                                <Globe size={18} /> Website
                            </a>
                            <a href="#" className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">
                                <MessageCircle size={18} /> Support
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Company</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">Our Services</Link></li>
                            <li><Link to="/pricing" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">Pricing</Link></li>
                            <li><Link to="/contact" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">Contact</Link></li>
                            <li><Link to="/blog" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-[var(--color-text-muted)]">
                                <MapPin size={20} className="text-[var(--color-accent)] mt-1 flex-shrink-0" />
                                <span>Chennai, Tamil Nadu, India</span>
                            </li>
                            <li className="flex items-center gap-3 text-[var(--color-text-muted)]">
                                <Mail size={20} className="text-[var(--color-accent)] flex-shrink-0" />
                                <a href="mailto:hello@growuplinks.com" className="hover:text-[var(--color-accent)] transition-colors">hello@growuplinks.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 py-12 border-b border-[var(--color-border-light)]/20">
                    {trustPoints.map((item, index) => (
                        <div key={index} className="bg-[var(--color-secondary)] p-6 rounded-2xl border border-[var(--color-border-light)]/10">
                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--color-text-muted)]">
                    <p>© {new Date().getFullYear()} GrowUpLinks. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}