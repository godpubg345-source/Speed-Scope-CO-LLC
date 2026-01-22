
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Loader2 } from "lucide-react";

const features = [
    "Real-time shipment tracking",
    "Dedicated account manager",
    "24/7 customer support",
    "Competitive pricing",
    "Customs documentation assistance",
    "Insurance coverage options",
];

export default function QuoteSection() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        serviceType: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const [referenceId, setReferenceId] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            const response = await fetch("/api/quote", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (result.success) {
                setSubmitStatus("success");
                setReferenceId(result.data.referenceId);
                setFormData({ firstName: "", lastName: "", email: "", phone: "", serviceType: "", message: "" });
            } else {
                setSubmitStatus("error");
            }
        } catch (error) {
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="py-28 px-6 bg-elegant relative overflow-hidden">
            {/* Decorative Background Blurs */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C9A050]/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#C9A050]/3 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-xs mb-4 block flex items-center gap-2">
                            <span className="w-8 h-[1px] bg-[#C9A050]"></span> Get Started Today
                        </span>
                        <h2 className="font-playfair text-5xl md:text-6xl font-bold text-foreground tracking-tight mb-6">
                            Request Your Free <span className="gold-gradient-text">Quote</span>
                        </h2>
                        <p className="text-foreground-muted text-lg font-medium leading-relaxed mb-10 max-w-lg">
                            Get a customized logistics solution tailored to your business needs. Our team will provide you with competitive rates within 24 hours.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="flex items-center gap-3 group"
                                >
                                    <div className="w-6 h-6 rounded-full bg-[#C9A050]/10 flex items-center justify-center group-hover:bg-[#C9A050] transition-colors duration-300">
                                        <CheckCircle className="w-4 h-4 text-[#C9A050] group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <span className="text-foreground font-medium text-sm">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="glass-gold p-10 rounded-[2.5rem] shadow-2xl relative"
                    >
                        <div className="absolute inset-0 bg-white/40 rounded-[2.5rem] -z-10" />

                        {submitStatus === "success" ? (
                            <div className="text-center py-10">
                                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-600" />
                                </div>
                                <h3 className="font-playfair text-3xl font-bold text-foreground mb-4">Thank You!</h3>
                                <p className="text-foreground-muted mb-2">Your quote request has been submitted successfully.</p>
                                <p className="text-[#C9A050] font-bold text-sm">Reference: {referenceId}</p>
                                <p className="text-foreground-muted text-sm mt-4">Our team will contact you within 24 hours.</p>
                                <button
                                    onClick={() => setSubmitStatus("idle")}
                                    className="mt-8 text-[#C9A050] font-bold uppercase tracking-widest text-xs hover:underline"
                                >
                                    Submit Another Request
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3 className="font-playfair text-3xl font-bold text-foreground mb-2">Quick Quote Request</h3>
                                <p className="text-foreground-muted text-sm mb-8">Fill out the details below and we will get back to you shortly.</p>

                                <form className="space-y-5" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-2 gap-5">
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="First Name"
                                            required
                                            className="w-full px-6 py-4 rounded-xl bg-white/80 border border-white/50 focus:border-[#C9A050] focus:ring-2 focus:ring-[#C9A050]/20 focus:outline-none transition-all placeholder:text-gray-400 text-foreground"
                                        />
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Last Name"
                                            required
                                            className="w-full px-6 py-4 rounded-xl bg-white/80 border border-white/50 focus:border-[#C9A050] focus:ring-2 focus:ring-[#C9A050]/20 focus:outline-none transition-all placeholder:text-gray-400 text-foreground"
                                        />
                                    </div>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email Address"
                                        required
                                        className="w-full px-6 py-4 rounded-xl bg-white/80 border border-white/50 focus:border-[#C9A050] focus:ring-2 focus:ring-[#C9A050]/20 focus:outline-none transition-all placeholder:text-gray-400 text-foreground"
                                    />

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Phone Number"
                                        className="w-full px-6 py-4 rounded-xl bg-white/80 border border-white/50 focus:border-[#C9A050] focus:ring-2 focus:ring-[#C9A050]/20 focus:outline-none transition-all placeholder:text-gray-400 text-foreground"
                                    />

                                    <select
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-6 py-4 rounded-xl bg-white/80 border border-white/50 focus:border-[#C9A050] focus:ring-2 focus:ring-[#C9A050]/20 focus:outline-none transition-all text-gray-500 cursor-pointer"
                                    >
                                        <option value="">Select Service Type</option>
                                        <option value="air">Air Freight</option>
                                        <option value="sea">Sea Freight</option>
                                        <option value="land">Land Freight</option>
                                        <option value="customs">Customs Clearance</option>
                                        <option value="warehousing">Warehousing</option>
                                    </select>

                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your shipment..."
                                        rows={4}
                                        className="w-full px-6 py-4 rounded-xl bg-white/80 border border-white/50 focus:border-[#C9A050] focus:ring-2 focus:ring-[#C9A050]/20 focus:outline-none transition-all placeholder:text-gray-400 text-foreground resize-none"
                                    />

                                    {submitStatus === "error" && (
                                        <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full btn-gold px-8 py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 cursor-pointer shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                                            </>
                                        ) : (
                                            <>
                                                Submit Request <ArrowRight className="w-5 h-5" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
