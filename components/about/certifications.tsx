"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, CheckCircle2 } from "lucide-react";

const certs = [
    { name: "ISO 9001:2015", desc: "Quality Management Certified", icon: <Award className="w-8 h-8" /> },
    { name: "IATA Accredited", desc: "International Air Transport Association", icon: <PlaneIcon className="w-8 h-8" /> },
    { name: "FIATA Member", desc: "Intl. Federation of Freight Forwarders", icon: <GlobeIcon className="w-8 h-8" /> },
    { name: "NAFL Member", desc: "National Assoc. of Freight & Logistics", icon: <ShieldCheck className="w-8 h-8" /> },
];

// Simple Icon Wrappers to avoid import errors if lucide icons missing
function PlaneIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h20" /><path d="m19 15 3-3-3-3" /><path d="M12 4h10" /><path d="m19 7 3-3-3-3" />
        </svg>
    )
}
function GlobeIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" />
        </svg>
    )
}

export default function Certifications() {
    return (
        <section className="py-20 px-6 bg-[#1A1A1A] text-white">
            <div className="max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Accrediations & Memberships</h2>
                    <p className="text-white/60">We adhere to the highest international standards of safety and quality.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {certs.map((cert, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all flex flex-col items-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-[#C9A050]/20 flex items-center justify-center text-[#C9A050] mb-6">
                                {cert.icon}
                            </div>
                            <h3 className="font-bold text-xl mb-2">{cert.name}</h3>
                            <p className="text-sm text-white/50">{cert.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
