// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Globe, MessageCircle } from 'lucide-react';
import Container from '../ui/Container';
import logo from '../../assets/images/Grow-logo.png';

export default function Footer() {
    return (
        <footer className="bg-[var(--color-footer)] text-white pt-20 md:pt-24 pb-10 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-heading)] rounded-full filter blur-[120px] opacity-50 -translate-y-1/2 translate-x-1/2 z-0 pointer-events-none"></div>

            <Container className="relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-[var(--color-border-light)]/20">
                    <div className="lg:col-span-2 pr-0 lg:pr-12">
                        <Link to="/" className="inline-flex items-center gap-2 group mb-6">
                            <div>
                                <img
                                    src={logo}
                                    alt="GrowUpLinks Logo"
                                    className="h-11 w-auto object-contain"
                                />
                            </div>
                            <span className="text-2xl font-bold text-white tracking-tight">
                                GrowUp<span className="text-[var(--color-button)]">Links</span>
                            </span>
                        </Link>

                        <p className="text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-md">
                            We build high-authority, contextual backlinks that improve SEO rankings and drive sustainable organic growth for enterprise and SaaS companies.
                        </p>

                        <div className="flex gap-4 mt-6">
                            <a
                                href="https://www.linkedin.com/in/priyanka-p-85512a408?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[var(--color-button)] hover:text-white transition-colors duration-300 shadow-sm"
                                aria-label="LinkedIn"
                            >
                                <span className="font-bold text-xl leading-none">in</span>
                            </a>
                            <a
                                href="https://www.facebook.com/profile.php?id=61571577280172"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[var(--color-button)] hover:text-white transition-colors duration-300 shadow-sm"
                                aria-label="Facebook"
                            >
                                <span className="font-bold text-xl leading-none">f</span>
                            </a>
                            <a
                                href="https://wa.me/917092030496"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[var(--color-button)] hover:text-white transition-colors duration-300 shadow-sm"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle size={22} strokeWidth={2.2} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Company</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-[var(--color-text-muted)] hover:text-[var(--color-hover)] transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-[var(--color-text-muted)] hover:text-[var(--color-hover)] transition-colors">Our Services</Link></li>
                            <li><Link to="/pricing" className="text-[var(--color-text-muted)] hover:text-[var(--color-hover)] transition-colors">Pricing</Link></li>
                            <li><Link to="/contact" className="text-[var(--color-text-muted)] hover:text-[var(--color-hover)] transition-colors">Contact</Link></li>
                            <li><Link to="/blog" className="text-[var(--color-text-muted)] hover:text-[var(--color-hover)] transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-[var(--color-text-muted)]">
                                <MapPin size={20} className="text-[var(--color-button)] mt-1 flex-shrink-0" />
                                <span>Tamil Nadu, India</span>
                            </li>
                            <li className="flex items-center gap-3 text-[var(--color-text-muted)]">
                                <Mail size={20} className="text-[var(--color-button)] flex-shrink-0" />
                                <a href="mailto:growuplinks@gmail.com" className="hover:text-[var(--color-hover)] transition-colors">growuplinks@gmail.com</a>
                            </li>
                        </ul>
                    </div>
                </div>


                <div className="pt-8 flex flex-col items-center justify-center gap-4 text-sm text-[var(--color-text-muted)] text-center">
                    <p>© {new Date().getFullYear()} GrowUpLinks. All rights reserved.</p>
                    <div className="flex gap-6 justify-center">
                        <Link
                            to="/privacy-policy"
                            className="text-white/60 hover:text-[var(--color-button)] transition-colors duration-300"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            to="/terms-conditions"
                            className="text-white/60 hover:text-[var(--color-button)] transition-colors duration-300"
                        >
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}