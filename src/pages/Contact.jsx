import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Calendar } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        website: "",
        service: "",
        message: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First name is required";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (formData.website.trim() && !/^https?:\/\/.+\..+/.test(formData.website)) {
            newErrors.website = "Please enter a valid website URL starting with http:// or https://";
        }

        if (!formData.service) {
            newErrors.service = "Please select a service";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const whatsappNumber = "917092030496";

        const whatsappMessage = `
New GrowUpLinks Enquiry

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Website: ${formData.website || "Not provided"}
Service Interest: ${formData.service}

Message:
${formData.message}
        `.trim();

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappUrl, "_blank");

        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            website: "",
            service: "",
            message: "",
        });
    };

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
                                        <a href="mailto:growuplinks@gmail.com" className="text-[var(--color-text-dark)] font-medium hover:text-[var(--color-primary)] transition-colors">growuplinks@gmail.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                                        <MessageCircle size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">WhatsApp</p>
                                        <a href="https://wa.me/917092030496" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-dark)] font-medium hover:text-[var(--color-primary)] transition-colors">+91 70920 30496</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Office</p>
                                        <p className="text-[var(--color-text-dark)] font-medium">TamilNadu, India</p>
                                    </div>
                                </div>
                            </div>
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
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">First Name *</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.firstName ? "border-red-400" : "border-[var(--color-border-light)]"} focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors`}
                                            placeholder="John"
                                        />
                                        {errors.firstName && (
                                            <p className="text-sm text-red-500">{errors.firstName}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">Last Name *</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.lastName ? "border-red-400" : "border-[var(--color-border-light)]"} focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors`}
                                            placeholder="Doe"
                                        />
                                        {errors.lastName && (
                                            <p className="text-sm text-red-500">{errors.lastName}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-400" : "border-[var(--color-border-light)]"} focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors`}
                                            placeholder="john@company.com"
                                        />
                                        {errors.email && (
                                            <p className="text-sm text-red-500">{errors.email}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-[var(--color-text-dark)]">Website URL</label>
                                        <input
                                            type="url"
                                            name="website"
                                            value={formData.website}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.website ? "border-red-400" : "border-[var(--color-border-light)]"} focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors`}
                                            placeholder="https://example.com"
                                        />
                                        {errors.website && (
                                            <p className="text-sm text-red-500">{errors.website}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[var(--color-text-dark)]">Service of Interest *</label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.service ? "border-red-400" : "border-[var(--color-border-light)]"} focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors bg-white`}
                                    >
                                        <option value="" disabled>
                                            Select a service
                                        </option>
                                        <option value="Guest Posts">Guest Posts</option>
                                        <option value="Link Insertions / Niche Edits">
                                            Link Insertions / Niche Edits
                                        </option>
                                        <option value="SaaS Backlinks">SaaS Backlinks</option>

                                        <option value="Not Sure / Other">Not Sure / Other</option>
                                    </select>
                                    {errors.service && (
                                        <p className="text-sm text-red-500">{errors.service}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[var(--color-text-dark)]">Message *</label>
                                    <textarea
                                        rows="4"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-lg border ${errors.message ? "border-red-400" : "border-[var(--color-border-light)]"} focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-colors`}
                                        placeholder="Tell us about your SEO goals..."
                                    ></textarea>
                                    {errors.message && (
                                        <p className="text-sm text-red-500">{errors.message}</p>
                                    )}
                                </div>

                                <Button variant="primary" type="submit" className="w-full md:w-auto px-10">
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
