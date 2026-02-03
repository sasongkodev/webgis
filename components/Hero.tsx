"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Map as MapIcon } from "lucide-react";
import { WorldMap } from "@/components/ui/world-map";
import Image from "next/image";

export default function Hero() {
    return (
        <div className="py-20 md:py-40 dark:bg-black bg-white w-full min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
            <motion.div
                className="absolute inset-[-50%] w-[200%] h-[200%] pointer-events-none opacity-10 dark:opacity-20"
                animate={{
                    x: ["0%", "2%", "-2%", "1%", "-2%", "-1%", "2%", "0%"],
                    y: ["0%", "2%", "-2%", "2%", "-1%", "2%", "-1%", "0%"]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "linear", // Smooth transition between points is better for "seolah bergeser" (sifting) than hard jumps usually
                    // If user wants abrupt change: ease: "step-end"
                    // "seolah bergeser" implies moving. Let's make it move significantly every 1 second.
                    times: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 1]
                }}
            >
                <Image
                    src="/map.png"
                    alt="World Map Background"
                    fill
                    className="object-cover"
                    priority
                />
            </motion.div>
            <div className="max-w-7xl mx-auto text-center px-6 relative z-10">
                <p className="font-bold text-3xl md:text-5xl dark:text-white text-black mb-4 tracking-tighter">
                    Web GIS{" "}
                    <span className="text-neutral-400">
                        {"Persebaran".split("").map((word, idx) => (
                            <motion.span
                                key={idx}
                                className="inline-block"
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.5, delay: idx * 0.04 }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>
                    <br />
                    <span className="text-red-500">
                        Golongan Darah
                    </span>
                </p>
                <p className="text-sm md:text-lg text-neutral-500 max-w-2xl mx-auto py-4 leading-relaxed">
                    Visualisasi cerdas data demografi kesehatan. Pantau dan analisis distribusi golongan darah
                    di setiap kelurahan Kota Surakarta melalui peta interaktif berteknologi modern.
                </p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="/peta"
                        className="group relative px-8 py-3 rounded-xl bg-red-600 text-white font-semibold shadow-lg shadow-red-500/25 hover:bg-red-500 hover:-translate-y-1 transition-all duration-200 flex items-center gap-2"
                    >
                        <MapIcon className="w-5 h-5" />
                        Jelajahi Peta
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a
                        href="https://github.com/wahyupuji/webgis"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group px-8 py-3 rounded-xl bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-all duration-200 font-semibold flex items-center gap-2 text-gray-900"
                    >
                        <Github className="w-5 h-5" />
                        Dokumentasi
                    </a>
                </motion.div>
            </div>

            <WorldMap
                dots={[
                    {
                        start: { lat: -6.2088, lng: 106.8456 }, // Jakarta
                        end: { lat: -7.5755, lng: 110.8243 }, // Surakarta
                    },
                    {
                        start: { lat: 1.3521, lng: 103.8198 }, // Singapore
                        end: { lat: -7.5755, lng: 110.8243 }, // Surakarta
                    },
                    {
                        start: { lat: -33.8688, lng: 151.2093 }, // Sydney
                        end: { lat: -7.5755, lng: 110.8243 }, // Surakarta
                    },
                    {
                        start: { lat: 35.6762, lng: 139.6503 }, // Tokyo
                        end: { lat: -7.5755, lng: 110.8243 }, // Surakarta
                    },
                    {
                        start: { lat: 51.5074, lng: -0.1278 }, // London
                        end: { lat: -7.5755, lng: 110.8243 }, // Surakarta
                    },
                ]}
                lineColor="#cbd5e1"
            />
        </div>
    );
}
