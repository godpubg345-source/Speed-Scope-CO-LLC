"use client";

import { motion } from "framer-motion";
import { Globe, MapPin, Navigation, Box, ChevronRight } from "lucide-react";
import { Map, MapMarker, MapControls } from "@/components/ui/map";
import { useRef } from "react";

const locations = [
    { name: "Dubai HQ", coords: [55.2708, 25.2048] as [number, number], type: "hq" },
    { label: "UK", name: "London", coords: [-0.1276, 51.5074] as [number, number], type: "office" },
    { label: "USA", name: "New York", coords: [-74.0060, 40.7128] as [number, number], type: "office" },
    { label: "ASIA", name: "Singapore", coords: [103.8198, 1.3521] as [number, number], type: "office" },
    { label: "Oceania", name: "Sydney", coords: [151.2093, -33.8688] as [number, number], type: "office" },
];

export default function GlobalNetwork() {
    const mapRef = useRef<any>(null);

    const flyToLocation = (coords: [number, number]) => {
        if (mapRef.current) {
            mapRef.current.flyTo({
                center: coords,
                zoom: 4,
                duration: 2000,
                essential: true
            });
        }
    };
    return (
        <section className="py-24 px-6 bg-[#1A1A1A] relative overflow-hidden text-white border-y border-white/5">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>

            <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Text Content */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[#C9A050] font-bold tracking-[0.2em] uppercase text-sm block mb-3">
                            Global Reach
                        </span>
                        <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            Connecting <span className="text-[#C9A050]">Dubai</span> to <br />
                            the World
                        </h2>
                        <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">
                            From our central hub in the UAE, we orchestrate complex logistics across 150+ countries. Our strategic network ensures your cargo reaches any destination, on time and secure.
                        </p>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 md:gap-4 mb-8">
                        {[
                            { label: "Dubai HQ", value: "HQ", coords: locations[0].coords },
                            { label: "Europe Axis", value: "LON", coords: locations[1].coords },
                            { label: "America Port", value: "NYC", coords: [-74.0060, 40.7128] },
                            { label: "Asia Hub", value: "SGP", coords: [103.8198, 1.3521] },
                        ].map((hub, i) => (
                            <motion.button
                                key={i}
                                onClick={() => flyToLocation(hub.coords as [number, number])}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + (i * 0.1) }}
                                viewport={{ once: true }}
                                className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-[#C9A050]/10 hover:border-[#C9A050]/50 transition-all group flex flex-col items-start text-left"
                            >
                                <div className="flex items-center justify-between w-full mb-1">
                                    <h4 className="font-playfair text-2xl font-bold text-[#C9A050] ">{hub.value}</h4>
                                    <ChevronRight size={14} className="text-[#C9A050] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                </div>
                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-white/80 transition-colors">{hub.label}</p>
                            </motion.button>
                        ))}
                    </div>

                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">
                        * Click to inspect key logistics hubs
                    </p>
                </div>

                {/* Interactive Map Visualization */}
                <div className="relative h-[550px] w-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(201,160,80,0.1)] group/map">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,160,80,0.05)_0%,transparent_70%)] pointer-events-none" />

                    <Map
                        ref={mapRef}
                        center={[55.2708, 25.2048]}
                        zoom={2}
                        theme="dark"
                        projection={{ type: "globe" }}
                        className="opacity-90 group-hover/map:opacity-100 transition-opacity duration-700"
                    >
                        <MapControls position="bottom-right" />

                        {locations.map((loc, i) => (
                            <MapMarker
                                key={i}
                                longitude={loc.coords[0]}
                                latitude={loc.coords[1]}
                            >
                                <div className="group relative flex items-center justify-center">
                                    {/* Command Center Marker Style */}
                                    {loc.type === 'hq' ? (
                                        <>
                                            <div className="absolute w-12 h-12 rounded-full bg-[#C9A050]/40 blur-md animate-pulse"></div>
                                            <div className="absolute w-6 h-6 rounded-full bg-[#C9A050]/20 border border-[#C9A050]/50 animate-ping"></div>
                                            <div className="w-4 h-4 rounded-full bg-[#C9A050] border-2 border-white shadow-[0_0_15px_rgba(201,160,80,0.8)] relative z-10 scale-125"></div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="absolute w-6 h-6 rounded-full bg-white/10 border border-white/20 animate-ping [animation-duration:3s]"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-white border border-[#1A1A1A] shadow-md relative z-10 group-hover:bg-[#C9A050] group-hover:scale-125 transition-all"></div>
                                        </>
                                    )}

                                    {/* High-End Tooltip */}
                                    <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black/80 backdrop-blur-xl border border-white/20 rounded-lg text-[9px] uppercase font-black tracking-widest text-white whitespace-nowrap opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-2xl">
                                        <div className="flex flex-col items-center gap-1">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${loc.type === 'hq' ? 'bg-[#C9A050]' : 'bg-white'}`} />
                                                {loc.name}
                                            </div>
                                            {loc.type === 'hq' && (
                                                <span className="font-arabic text-[#C9A050] text-[10px] lowercase normal-case">المقر الرئيسي - دبي</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </MapMarker>
                        ))}
                    </Map>
                </div>
            </div>
        </section>
    );
}
