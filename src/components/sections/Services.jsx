// src/components/sections/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Link as LinkIcon, Rocket, Edit, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

// Enhanced services data for the section
const services = [
    {
        title: "Link Insertions (Niche Edits)",
        desc: "Get contextual backlinks naturally placed into aged, indexed articles on high-authority websites. The fastest way to boost rankings with existing link juice.",
        icon: <LinkIcon size={32} className="text-[var(--color-primary)]" />,
        link: "/services/link-insertions",
        color: "bg-blue-50"
    },
    {
        title: "SaaS Backlinks",
        desc: "High-quality, relevant links built specifically for B2B SaaS companies. We secure placements on top-tier tech blogs, review sites, and industry publications.",
        icon: <Rocket size={32} className="text-[var(--color-accent)]" />,
        link: "/services/saas-backlinks",
        color: "bg-[var(--color-accent-light)]"
    },
    {
        title: "Guest Posts",
        desc: "Premium, human-written content published on strictly vetted sites in your niche. We handle the outreach, writing, and publication end-to-end.",
        icon: <PenTool size={32} className="text-purple-600" />,
        link: "/services",
        color: "bg-purple-50"
    },
    {
        title: "Digital PR",
        desc: "Earn high-tier links from top news sites and publications through data-driven campaigns and expert quote placements.",
        icon: <Edit size={32} className="text-orange-500" />,
        link: "/services",
        color: "bg-orange-50"
    }
];

export default function Services() {
    return (
        <section className="py-24 bg-white relative">
            <Container>
                <SectionHeading 
                    title="Enterprise-Grade Link Building Solutions"
                    subtitle="Our Core Services"
                    align="center"
                />

                <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mt-16">
                    {services.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group rounded-3xl p-8 lg:p-10 border border-[var(--color-border-light)] bg-white hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col h-full"
                        >
                            {/* Hover background effect */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[var(--color-bg-light)] to-transparent rounded-bl-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${item.color}`}>
                                {item.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-[var(--color-text-dark)] mb-4">
                                {item.title}
                            </h3>

                            <p className="text-[var(--color-text-muted)] leading-relaxed mb-8 flex-grow">
                                {item.desc}
                            </p>

                            <div className="mt-auto">
                                <Link to={item.link}>
                                    <Button variant="ghost" className="!px-0 text-[var(--color-primary)] font-semibold group-hover:text-[var(--color-accent)]">
                                        Explore Service <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}