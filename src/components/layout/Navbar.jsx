// src/components/layout/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../../data/content";
import Button from "../ui/Button";
import logo from "../../assets/images/Grow-logo.png";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const [showAnnouncement, setShowAnnouncement] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            {showAnnouncement && (
                <div className="relative bg-[#001B3A] text-white text-sm py-2 px-10 text-center">
                    <span className="font-semibold text-[#00C853]">New:</span>{" "}
                    Premium SaaS Link Building packages are now available.{" "}
                    <Link
                        to="/pricing"
                        className="underline underline-offset-2 hover:text-[#00E676] transition-colors"
                    >
                        Learn more
                    </Link>

                    <button
                        type="button"
                        onClick={() => setShowAnnouncement(false)}
                        aria-label="Close announcement"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-[#00E676] text-xl leading-none"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Navbar */}
            <header
                className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-white py-4"
                    }`}
            >
                <nav className="max-w-7xl mx-auto px-6 md:px-8 xl:px-12 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3">
                        <img
                            src={logo}
                            alt="GrowUpLinks Logo"
                            className="h-11 w-auto object-contain"
                        />

                        <div className="leading-none">
                            <div className="text-2xl font-bold tracking-tight text-[#002B5B]">
                                GrowUp<span className="text-[#00C853]">Links</span>
                            </div>

                            <div className="hidden lg:block mt-1 text-[6px] tracking-[0.22em] uppercase text-[#0F172A]/70 font-semibold">
                                Smarter Backlinks for Faster SEO Growth
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-8">
                        {navLinks.map((item, index) => (
                            <li key={index}>
                                <NavLink
                                    to={item.link}
                                    className={({ isActive }) =>
                                        `text-sm font-medium transition-colors duration-200 ${isActive
                                            ? "text-[var(--color-button)]"
                                            : "text-[var(--color-text-muted)] hover:text-[var(--color-heading)]"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-4">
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
                                    <NavLink
                                        key={index}
                                        to={item.link}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `text-base font-medium py-2 border-b border-[var(--color-border)] ${isActive
                                                ? "text-[var(--color-button)]"
                                                : "text-[var(--color-text-dark)]"
                                            }`
                                        }
                                    >
                                        {item.name}
                                    </NavLink>
                                ))}
                                <div className="flex flex-col gap-3 mt-4">
                                    <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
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