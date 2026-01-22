"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
    end: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
    label: string;
}

function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2, label }: CounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!isInView) return;

        let startTime: number;
        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * end));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center group"
        >
            <div className="font-playfair text-5xl md:text-6xl font-black text-[#C9A050] mb-2 group-hover:scale-110 transition-transform">
                {prefix}{count.toLocaleString()}{suffix}
            </div>
            <div className="text-foreground-muted font-bold text-sm uppercase tracking-widest">{label}</div>
        </motion.div>
    );
}

export default function StatsCounter() {
    const stats = [
        { end: 15, suffix: "+", label: "Years Experience" },
        { end: 5000, suffix: "+", label: "Shipments Delivered" },
        { end: 150, suffix: "+", label: "Global Destinations" },
        { end: 99, suffix: "%", label: "Client Satisfaction" },
    ];

    return (
        <section className="py-20 px-6 bg-[#FAFAF8] border-y border-[#E5E2DB]">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
                    {stats.map((stat, index) => (
                        <AnimatedCounter
                            key={index}
                            end={stat.end}
                            suffix={stat.suffix}
                            label={stat.label}
                            duration={2 + index * 0.3}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
