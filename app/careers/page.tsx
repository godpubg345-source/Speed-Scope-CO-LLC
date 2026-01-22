"use client";

import Navbar from "@/components/navbar";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

const jobs = [
    {
        title: "Senior Operations Manager",
        department: "Operations",
        location: "Dubai, UAE",
        type: "Full-time",
        description: "Lead our operations team and optimize supply chain processes across the GCC region.",
        requirements: ["10+ years logistics experience", "Team leadership skills", "Supply chain certification"],
    },
    {
        title: "Air Freight Coordinator",
        department: "Air Freight",
        location: "Dubai, UAE",
        type: "Full-time",
        description: "Coordinate air shipments, manage carrier relationships, and ensure timely deliveries.",
        requirements: ["5+ years air freight experience", "Carrier negotiation skills", "IATA certification preferred"],
    },
    {
        title: "Customs Clearance Specialist",
        department: "Customs",
        location: "Dubai, UAE",
        type: "Full-time",
        description: "Handle import/export documentation and ensure regulatory compliance.",
        requirements: ["3+ years customs experience", "UAE customs regulations knowledge", "Attention to detail"],
    },
    {
        title: "Business Development Executive",
        department: "Sales",
        location: "Dubai, UAE",
        type: "Full-time",
        description: "Identify new business opportunities and build relationships with enterprise clients.",
        requirements: ["5+ years B2B sales", "Logistics industry knowledge", "Strong network in UAE"],
    },
    {
        title: "Digital Marketing Specialist",
        department: "Marketing",
        location: "Remote",
        type: "Full-time",
        description: "Drive our digital presence and lead generation through SEO, PPC, and content marketing.",
        requirements: ["3+ years digital marketing", "SEO/SEM expertise", "Analytics proficiency"],
    },
];

const benefits = [
    "Competitive salary packages",
    "Health insurance coverage",
    "Annual flight allowance",
    "Professional development budget",
    "Flexible working hours",
    "Team building events",
];

export default function CareersPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <section className="pt-32 pb-20 px-6 bg-[#0A0B10] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,_rgba(201,160,80,0.15)_0%,transparent_50%)]" />

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[#C9A050] font-bold tracking-[0.3em] uppercase text-xs mb-6 block"
                    >
                        Join Our Team
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-playfair text-5xl md:text-7xl font-black text-white mb-6"
                    >
                        Build Your <span className="gold-gradient-text">Career</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-white/60 max-w-2xl mx-auto"
                    >
                        Join a fast-growing logistics company and be part of the team that's redefining global trade.
                    </motion.p>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-16 px-6 bg-[#FAFAF8] border-b border-[#E5E2DB]">
                <div className="max-w-6xl mx-auto">
                    <h2 className="font-playfair text-2xl font-bold text-center text-[#1A1A1A] mb-10">
                        Why Work With Us?
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E5E2DB]"
                            >
                                <CheckCircle className="w-5 h-5 text-[#C9A050] flex-shrink-0" />
                                <span className="text-sm font-medium text-[#1A1A1A]">{benefit}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Job Listings */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="font-playfair text-3xl font-bold text-[#1A1A1A] mb-12 text-center">
                        Open Positions
                    </h2>

                    <div className="space-y-6">
                        {jobs.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl border border-[#E5E2DB] p-8 hover:shadow-xl hover:border-[#C9A050]/30 transition-all group"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className="px-3 py-1 rounded-full bg-[#C9A050]/10 text-[#C9A050] text-xs font-bold">
                                                {job.department}
                                            </span>
                                            <span className="px-3 py-1 rounded-full bg-[#E5E2DB] text-[#666] text-xs font-bold">
                                                {job.type}
                                            </span>
                                        </div>

                                        <h3 className="font-playfair text-2xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#C9A050] transition-colors">
                                            {job.title}
                                        </h3>

                                        <div className="flex items-center gap-4 text-sm text-[#666] mb-4">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" /> {job.location}
                                            </span>
                                        </div>

                                        <p className="text-[#666] mb-4">{job.description}</p>

                                        <ul className="flex flex-wrap gap-2">
                                            {job.requirements.map((req, i) => (
                                                <li key={i} className="text-xs text-[#999] px-3 py-1 rounded-full bg-[#F5F5F5]">
                                                    {req}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link
                                        href={`/contact?subject=Application: ${job.title}`}
                                        className="flex-shrink-0 btn-gold px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center gap-2"
                                    >
                                        Apply <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Don't See a Fit */}
            <section className="py-16 px-6 bg-[#1A1A1A]">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="font-playfair text-3xl font-bold text-white mb-4">
                        Don't See a Perfect Fit?
                    </h2>
                    <p className="text-white/60 mb-8">
                        We're always interested in meeting talented people. Send us your CV and we'll keep you in mind for future opportunities.
                    </p>
                    <a
                        href="mailto:careers@speedscopelogistics.com"
                        className="inline-block border border-[#C9A050] text-[#C9A050] px-10 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-[#C9A050] hover:text-white transition-all"
                    >
                        Send Your CV
                    </a>
                </div>
            </section>
        </main>
    );
}
