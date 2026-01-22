"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Check if user has already consented
        const consent = localStorage.getItem("cookie-consent");
        if (!consent) {
            // Delay showing banner for better UX
            const timer = setTimeout(() => setShowBanner(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const acceptAll = () => {
        localStorage.setItem("cookie-consent", "all");
        setShowBanner(false);
        // TODO: Initialize analytics here
    };

    const acceptEssential = () => {
        localStorage.setItem("cookie-consent", "essential");
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
            >
                <div className="max-w-4xl mx-auto bg-[#1A1A1A] rounded-2xl p-6 md:p-8 shadow-2xl border border-white/10">
                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-xl bg-[#C9A050]/20 flex items-center justify-center">
                                <Cookie className="w-6 h-6 text-[#C9A050]" />
                            </div>
                        </div>

                        <div className="flex-1">
                            <h3 className="text-white font-bold text-lg mb-2">We Value Your Privacy</h3>
                            <p className="text-white/60 text-sm leading-relaxed">
                                We use cookies to enhance your browsing experience, analyze site traffic, and personalize content.
                                By clicking "Accept All", you consent to our use of cookies.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <button
                                onClick={acceptEssential}
                                className="px-6 py-3 rounded-xl border border-white/20 text-white font-bold text-sm uppercase tracking-wider hover:bg-white/5 transition-all"
                            >
                                Essential Only
                            </button>
                            <button
                                onClick={acceptAll}
                                className="px-6 py-3 rounded-xl bg-[#C9A050] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#B08D40] transition-all"
                            >
                                Accept All
                            </button>
                        </div>

                        <button
                            onClick={() => setShowBanner(false)}
                            className="absolute top-4 right-4 md:static text-white/40 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
