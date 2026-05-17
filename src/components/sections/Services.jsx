// src/components/sections/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Link as LinkIcon, Rocket, PenTool } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import SectionHeading from '../ui/SectionHeading';
import servicesImage from '../../assets/images/Services-image.png';

// Services data
const services = [
    {
        title: "Link Insertions (Niche Edits)",
        description:
            "Get contextual backlinks naturally placed into aged, indexed articles on high-authority websites. The fastest way to boost rankings with existing link juice.",
        icon: LinkIcon,
        link: "/services/link-insertions",
    },
    {
        title: "SaaS Backlinks",
        description:
            "High-quality, relevant links built specifically for B2B SaaS companies. We secure placements on top-tier tech blogs, review sites, and industry publications.",
        icon: Rocket,
        link: "/services/saas-backlinks",
    },
    {
        title: "Guest Posts",
        description:
            "Premium, human-written content published on strictly vetted sites in your niche. We handle the outreach, writing, and publication end-to-end.",
        icon: PenTool,
        link: "/services/guest-posts",
    },
];

export default function Services() {
    return (
        <section className="bg-[#F8FAFC] py-20 md:py-24">
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                {/* Section Heading */}
                <SectionHeading
                    title="Enterprise-Grade Link Building Solutions"
                    subtitle="Our Core Services"
                    align="center"
                />

                {/* Two-column layout: Image left, Cards right */}
                <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* Left — Service Illustration */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="relative lg:sticky lg:top-28"
                    >
                        {/* Glow behind image */}
                        <div className="absolute -inset-4 rounded-[2rem] bg-[#00C853]/10 blur-2xl"></div>

                        <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-xl">
                            <img
                                src={servicesImage}
                                alt="GrowUpLinks link building services illustration"
                                className="w-full rounded-2xl object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* Right — Service Cards */}
                    <div className="space-y-6">
                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, x: 40 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.12 }}
                                >
                                    <RouterLink
                                        to={service.link}
                                        className="group block rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00C853] hover:shadow-xl"
                                    >
                                        <div className="flex gap-5 items-start">
                                            {/* Icon */}
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9FFF2] text-[#00C853] transition-all duration-300 group-hover:bg-[#00C853] group-hover:text-white">
                                                <Icon className="h-6 w-6" />
                                            </div>

                                            {/* Content */}
                                            <div>
                                                <h3 className="text-xl font-bold text-[#002B5B]">
                                                    {service.title}
                                                </h3>

                                                <p className="mt-2 text-sm md:text-base leading-relaxed text-[#64748B]">
                                                    {service.description}
                                                </p>

                                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#002B5B] transition-colors group-hover:text-[#00C853]">
                                                    Explore Service
                                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </span>
                                            </div>
                                        </div>
                                    </RouterLink>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}