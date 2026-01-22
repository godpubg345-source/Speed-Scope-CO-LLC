"use client";

import Link from "next/link";
import { Ship, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed w-full z-50 px-8 py-6"
        >
            <div className="max-w-[1500px] mx-auto flex items-center justify-between">
                {/* Standalone Logo on the extreme left */}
                <Link href="/" className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-2xl gold-gradient flex items-center justify-center shadow-xl group-hover:scale-110 transition-all border border-white/20">
                        <Ship className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-outfit font-black text-2xl tracking-tighter gold-gradient-text uppercase">SPEEDSCOPE</span>
                </Link>

                {/* Navigation Strip on the extreme right */}
                <div className="glass-navbar rounded-full px-8 py-2.5 flex items-center gap-10 shadow-2xl border border-white/10">
                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-9">
                        <Link href="#home" className="text-[11px] font-black text-white hover:text-[#C9A050] transition-colors uppercase tracking-[0.25em]">Home</Link>
                        <Link href="#services" className="text-[11px] font-black text-white hover:text-[#C9A050] transition-colors uppercase tracking-[0.25em]">Services</Link>
                        <Link href="#process" className="text-[11px] font-black text-white hover:text-[#C9A050] transition-colors uppercase tracking-[0.25em]">Process</Link>
                        <Link href="/track" className="text-[11px] font-black text-white hover:text-[#C9A050] transition-colors uppercase tracking-[0.25em]">Network</Link>
                        <Link href="#footer" className="text-[11px] font-black text-white hover:text-[#C9A050] transition-colors uppercase tracking-[0.25em]">Contact</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="#quote" className="hidden sm:block btn-gold px-7 py-3 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] cursor-pointer shadow-lg hover:shadow-primary/20 transition-all active:scale-95 text-center">
                            Get a Quote
                        </Link>
                        <button className="lg:hidden text-white cursor-pointer p-1" onClick={() => setIsOpen(!isOpen)}>
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-24 left-6 right-6 glass-navbar p-8 rounded-3xl shadow-xl"
                    >
                        <div className="flex flex-col gap-6" onClick={() => setIsOpen(false)}>
                            <Link href="#home" className="text-lg font-bold text-white border-b border-white/10 pb-2">Home</Link>
                            <Link href="#services" className="text-lg font-bold text-white border-b border-white/10 pb-2">Services</Link>
                            <Link href="#process" className="text-lg font-bold text-white border-b border-white/10 pb-2">Process</Link>
                            <Link href="/track" className="text-lg font-bold text-white border-b border-white/10 pb-2">Track</Link>
                            <Link href="#quote" className="w-full btn-gold py-4 rounded-2xl font-bold cursor-pointer uppercase tracking-widest text-xs text-center">GET A QUOTE</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
