"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, User, ChevronRight } from "lucide-react";
import Link from "next/link";

const articles = [
    {
        title: "Navigating Global Supply Chains in 2024",
        excerpt: "Key strategies for optimizing logistics amidst rising fuel costs and geopolitical shifts.",
        date: "October 12, 2024",
        author: "Logistics Team",
        category: "Industry Insights",
        image: "bg-[#F0EBE0]"
    },
    {
        title: "The Future of Sustainable Freight",
        excerpt: "How eco-friendly shipping practices are reshaping the industry and reducing carbon footprints.",
        date: "September 28, 2024",
        author: "Sarah Jenkins",
        category: "Sustainability",
        image: "bg-[#E5E2DB]"
    },
    {
        title: "Customs Compliance Updates for UAE Importers",
        excerpt: "Essential regulatory changes every importer needs to know to avoid delays at the border.",
        date: "September 15, 2024",
        author: "Ahmed Al-Fayed",
        category: "Regulations",
        image: "bg-[#FAFAF8]"
    },
];

export default function BlogPreview() {
    return (
        <section className="py-24 px-6 bg-[#FAFAF8] border-t border-[#E5E2DB]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm block mb-3"
                        >
                            Latest News
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="font-playfair text-4xl md:text-5xl font-bold text-foreground"
                        >
                            Insights & <span className="gold-gradient-text">Updates</span>
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <Link href="/blog" className="btn-outline-gold px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider flex items-center gap-2 group">
                            View All Articles <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles.map((article, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#E5E2DB] hover:border-[#C9A050]/30"
                        >
                            {/* Image Placeholder */}
                            <div className={`h-60 w-full ${article.image} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-[#C9A050] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#C9A050] uppercase tracking-wider shadow-sm">
                                    {article.category}
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex items-center gap-4 text-xs text-foreground-muted font-bold uppercase tracking-wider mb-4">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> {article.date}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User className="w-3 h-3" /> {article.author}
                                    </div>
                                </div>

                                <h3 className="font-playfair font-bold text-2xl text-foreground mb-3 leading-tight group-hover:text-[#C9A050] transition-colors">
                                    {article.title}
                                </h3>

                                <p className="text-foreground-muted text-sm leading-relaxed mb-6 line-clamp-3">
                                    {article.excerpt}
                                </p>

                                <div className="flex items-center gap-2 text-[#C9A050] font-bold text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                                    Read More <ChevronRight className="w-3 h-3" />
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
