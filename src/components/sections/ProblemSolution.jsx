import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { problems } from "../../data/content";

const solutions = [
    "100% safe, white-hat link building",
    "Real websites with organic traffic",
    "Strictly vetted manual outreach",
    "Transparent reporting and ROI"
];

export default function ProblemSolution() {
    return (
        <section className="py-24 bg-white">
            <Container>
                <SectionHeading 
                    title="Stop Wasting Budget on Bad Links"
                    subtitle="The Industry Problem"
                    align="center"
                />

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mt-16 max-w-5xl mx-auto">
                    {/* Problem Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-red-50 p-8 md:p-10 rounded-3xl border border-red-100"
                    >
                        <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-3">
                            <XCircle className="text-red-500" /> The Old Way
                        </h3>
                        <ul className="space-y-5">
                            {problems.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <XCircle size={20} className="text-red-400 mt-1 flex-shrink-0" />
                                    <span className="text-red-900/80 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Solution Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-[var(--color-accent-light)] p-8 md:p-10 rounded-3xl border border-[var(--color-accent)]/20 shadow-lg shadow-[var(--color-accent)]/10"
                    >
                        <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-6 flex items-center gap-3">
                            <CheckCircle className="text-[var(--color-accent)]" /> The GrowUpLinks Way
                        </h3>
                        <ul className="space-y-5">
                            {solutions.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle size={20} className="text-[var(--color-accent)] mt-1 flex-shrink-0" />
                                    <span className="text-[var(--color-text-dark)] font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
