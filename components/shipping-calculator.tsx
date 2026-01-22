"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Package, Plane, Ship, Truck, ArrowRight } from "lucide-react";

export default function ShippingCalculator() {
    const [formData, setFormData] = useState({
        weight: "",
        length: "",
        width: "",
        height: "",
        origin: "",
        destination: "",
        mode: "air",
    });
    const [estimate, setEstimate] = useState<number | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setEstimate(null);
    };

    const calculateEstimate = (e: React.FormEvent) => {
        e.preventDefault();

        const weight = parseFloat(formData.weight) || 0;
        const volume = (parseFloat(formData.length) * parseFloat(formData.width) * parseFloat(formData.height)) / 6000;
        const chargeableWeight = Math.max(weight, volume);

        // Base rates per kg (simplified calculation)
        const rates: Record<string, number> = {
            air: 8.5,
            sea: 2.5,
            land: 4.0,
        };

        const baseRate = rates[formData.mode] || rates.air;
        const estimatedCost = chargeableWeight * baseRate;

        setEstimate(Math.round(estimatedCost * 100) / 100);
    };

    const modeIcons = {
        air: <Plane className="w-5 h-5" />,
        sea: <Ship className="w-5 h-5" />,
        land: <Truck className="w-5 h-5" />,
    };

    return (
        <section className="py-24 px-6 bg-[#FAFAF8]">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                        Instant Estimate
                    </span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-4">
                        Shipping <span className="gold-gradient-text">Calculator</span>
                    </h2>
                    <p className="text-[#666] text-lg max-w-xl mx-auto">
                        Get an instant estimate for your shipment. Final pricing may vary based on specific requirements.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-[#E5E2DB]"
                >
                    <form onSubmit={calculateEstimate} className="space-y-8">
                        {/* Transport Mode */}
                        <div>
                            <label className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-wider mb-4">
                                Transport Mode
                            </label>
                            <div className="grid grid-cols-3 gap-4">
                                {["air", "sea", "land"].map((mode) => (
                                    <label
                                        key={mode}
                                        className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.mode === mode
                                                ? "border-[#C9A050] bg-[#C9A050]/10 text-[#C9A050]"
                                                : "border-[#E5E2DB] hover:border-[#C9A050]/50"
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="mode"
                                            value={mode}
                                            checked={formData.mode === mode}
                                            onChange={handleChange}
                                            className="sr-only"
                                        />
                                        {modeIcons[mode as keyof typeof modeIcons]}
                                        <span className="font-bold capitalize">{mode}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Dimensions */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-[#666] uppercase tracking-wider mb-2">
                                    Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    name="weight"
                                    value={formData.weight}
                                    onChange={handleChange}
                                    placeholder="0"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none text-center text-lg font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#666] uppercase tracking-wider mb-2">
                                    Length (cm)
                                </label>
                                <input
                                    type="number"
                                    name="length"
                                    value={formData.length}
                                    onChange={handleChange}
                                    placeholder="0"
                                    className="w-full px-4 py-3 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none text-center text-lg font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#666] uppercase tracking-wider mb-2">
                                    Width (cm)
                                </label>
                                <input
                                    type="number"
                                    name="width"
                                    value={formData.width}
                                    onChange={handleChange}
                                    placeholder="0"
                                    className="w-full px-4 py-3 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none text-center text-lg font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#666] uppercase tracking-wider mb-2">
                                    Height (cm)
                                </label>
                                <input
                                    type="number"
                                    name="height"
                                    value={formData.height}
                                    onChange={handleChange}
                                    placeholder="0"
                                    className="w-full px-4 py-3 rounded-xl border border-[#E5E2DB] focus:border-[#C9A050] focus:outline-none text-center text-lg font-bold"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            <button
                                type="submit"
                                className="w-full md:w-auto btn-gold px-10 py-4 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-3"
                            >
                                <Calculator className="w-5 h-5" />
                                Calculate Estimate
                            </button>

                            {estimate !== null && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex items-center gap-4 px-8 py-4 rounded-xl bg-green-50 border border-green-200"
                                >
                                    <Package className="w-6 h-6 text-green-600" />
                                    <div>
                                        <p className="text-xs text-green-600 font-bold uppercase">Estimated Cost</p>
                                        <p className="text-2xl font-playfair font-black text-green-700">
                                            ${estimate.toFixed(2)} <span className="text-sm font-normal">USD</span>
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </form>

                    <p className="mt-8 text-center text-xs text-[#999]">
                        * This is an estimate only. Contact us for accurate pricing based on your specific requirements.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
