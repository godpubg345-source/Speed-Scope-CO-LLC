"use client";

import Navbar from "@/components/navbar";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Contact form:", formData);
        setSubmitted(true);
        setIsSubmitting(false);
    };

    const contactInfo = [
        {
            icon: <Phone className="w-6 h-6" />,
            label: "Phone",
            value: "+971 50 123 4567",
            href: "tel:+971501234567",
        },
        {
            icon: <Mail className="w-6 h-6" />,
            label: "Email",
            value: "info@speedscopelogistics.com",
            href: "mailto:info@speedscopelogistics.com",
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            label: "Address",
            value: "Dubai, United Arab Emirates",
            href: "https://maps.google.com/?q=Dubai",
        },
        {
            icon: <Clock className="w-6 h-6" />,
            label: "Hours",
            value: "Sun - Thu: 8AM - 6PM",
            href: null,
        },
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <section className="pt-32 pb-20 px-6 bg-[#0A0B10] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(201,160,80,0.1)_0%,transparent_50%)]" />

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-playfair text-5xl md:text-7xl font-black text-white mb-6"
                    >
                        Get In <span className="gold-gradient-text">Touch</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-white/60"
                    >
                        We're here to help with your logistics needs 24/7
                    </motion.p>
                </div>
            </section>

            {/* Contact Grid */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h2 className="font-playfair text-3xl font-bold text-[#1A1A1A] mb-8">
                            Contact Information
                        </h2>

                        <div className="space-y-6 mb-12">
                            {contactInfo.map((item, index) => (
                                <motion.a
                                    key={index}
                                    href={item.href || undefined}
                                    target={item.href?.startsWith("http") ? "_blank" : undefined}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center gap-5 p-5 rounded-xl border border-[#E5E2DB] hover:border-[#C9A050] hover:shadow-lg transition-all group"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-[#C9A050]/10 flex items-center justify-center text-[#C9A050] group-hover:bg-[#C9A050] group-hover:text-white transition-all">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-[#999] uppercase tracking-wider">{item.label}</p>
                                        <p className="text-lg font-bold text-[#1A1A1A]">{item.value}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Map Placeholder */}
                        <div className="aspect-video rounded-2xl bg-[#F5F5F5] flex items-center justify-center border border-[#E5E2DB] overflow-hidden">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462118.02491053584!2d54.89782829208983!3d25.07628045538498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1642345678901!5m2!1sen!2s"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <h2 className="font-playfair text-3xl font-bold text-[#1A1A1A] mb-8">
                            Send Us a Message
                        </h2>

                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-12 rounded-2xl border border-green-200 bg-green-50 text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                    <MessageSquare className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-green-700 mb-2">Message Sent!</h3>
                                <p className="text-green-600">We'll get back to you within 24 hours.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="px-5 py-4 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none focus:ring-2 focus:ring-[#C9A050]/20"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="px-5 py-4 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none focus:ring-2 focus:ring-[#C9A050]/20"
                                    />
                                </div>

                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full px-5 py-4 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none focus:ring-2 focus:ring-[#C9A050]/20"
                                />

                                <input
                                    type="text"
                                    placeholder="Subject"
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-5 py-4 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none focus:ring-2 focus:ring-[#C9A050]/20"
                                />

                                <textarea
                                    placeholder="Your Message"
                                    rows={5}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-5 py-4 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none focus:ring-2 focus:ring-[#C9A050]/20 resize-none"
                                />

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full btn-gold py-5 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-3 disabled:opacity-70"
                                >
                                    {isSubmitting ? "Sending..." : (
                                        <>
                                            Send Message <Send className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
