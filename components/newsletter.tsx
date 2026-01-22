"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus("loading");

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // TODO: Connect to actual newsletter service (Mailchimp, ConvertKit, etc.)
        console.log("Newsletter signup:", email);

        setStatus("success");
        setEmail("");

        // Reset after 3 seconds
        setTimeout(() => setStatus("idle"), 3000);
    };

    return (
        <section className="py-20 px-6 bg-[#0A0B10] relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C9A050]/10 blur-[150px] rounded-full" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#C9A050]/5 blur-[120px] rounded-full" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="w-16 h-16 rounded-2xl bg-[#C9A050]/20 flex items-center justify-center mx-auto mb-8">
                        <Mail className="w-8 h-8 text-[#C9A050]" />
                    </div>

                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
                        Stay <span className="gold-gradient-text">Informed</span>
                    </h2>
                    <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
                        Get the latest updates on shipping rates, industry news, and exclusive offers delivered to your inbox.
                    </p>

                    {status === "success" ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center justify-center gap-3 text-green-400"
                        >
                            <CheckCircle className="w-6 h-6" />
                            <span className="font-bold">Thank you for subscribing!</span>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                                required
                                className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:border-[#C9A050] focus:outline-none focus:ring-2 focus:ring-[#C9A050]/20 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="px-8 py-4 rounded-xl bg-[#C9A050] text-white font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-[#B08D40] transition-all disabled:opacity-70"
                            >
                                {status === "loading" ? (
                                    "Subscribing..."
                                ) : (
                                    <>
                                        Subscribe <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    <p className="text-white/40 text-xs mt-6">
                        No spam, unsubscribe anytime. Read our Privacy Policy.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
