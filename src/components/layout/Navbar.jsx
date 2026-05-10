// src/components/layout/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../../data/content";
import Button from "../ui/Button";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-[var(--color-primary)] text-white text-center py-2 text-sm font-medium tracking-wide">
                <span className="text-[var(--color-accent-light)]">New:</span> Premium SaaS Link Building packages are now available. <Link to="/services/saas-backlinks" className="underline hover:text-[var(--color-accent)] transition-colors ml-1">Learn more</Link>
            </div>

            {/* Navbar */}
            <header 
                className={`sticky top-0 z-50 w-full transition-all duration-300 ${
                    isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
                }`}
            >
                <nav className="max-w-7xl mx-auto px-6 md:px-8 xl:px-12 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center group-hover:bg-[var(--color-accent)] transition-colors duration-300">
                            <span className="text-white font-bold text-xl leading-none">G</span>
                        </div>
                        <span className="text-2xl font-bold text-[var(--color-text-dark)] tracking-tight">
                            GrowUp<span className="text-[var(--color-accent)]">Links</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-8">
                        {navLinks.map((item, index) => {
                            const isActive = location.pathname === item.link;
                            return (
                                <li key={index}>
                                    <Link
                                        to={item.link}
                                        className={`text-sm font-medium transition-colors duration-200 ${
                                            isActive 
                                            ? "text-[var(--color-accent)]" 
                                            : "text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-4">
                        <Link to="/contact" className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
                            Login
                        </Link>
                        <Link to="/contact">
                            <Button variant="primary" className="!px-5 !py-2.5 text-sm rounded-full">
                                Get Started <ChevronRight size={16} className="ml-1" />
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        className="lg:hidden text-[var(--color-text-dark)] p-2 -mr-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-white border-t border-[var(--color-border-light)] overflow-hidden"
                        >
                            <div className="px-6 py-4 flex flex-col gap-4">
                                {navLinks.map((item, index) => (
                                    <Link
                                        key={index}
                                        to={item.link}
                                        className="text-base font-medium text-[var(--color-text-dark)] py-2 border-b border-[var(--color-border-light)]"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                                <div className="flex flex-col gap-3 mt-4">
                                    <Link to="/contact">
                                        <Button variant="outline" className="w-full justify-center">
                                            Login
                                        </Button>
                                    </Link>
                                    <Link to="/contact">
                                        <Button variant="primary" className="w-full justify-center">
                                            Get Started
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    );
}