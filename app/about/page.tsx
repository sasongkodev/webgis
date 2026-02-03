"use client";

import { motion } from "framer-motion";
import { Info, Map, BarChart3, ShieldCheck, Code2, Globe, Database, Cpu } from "lucide-react";
import Link from "next/link";

const features = [
    {
        icon: Map,
        title: "Peta Interaktif",
        description: "Visualisasi data geospasial sebaran golongan darah di seluruh kelurahan Kota Surakarta dengan detail yang presisi."
    },
    {
        icon: BarChart3,
        title: "Analisis Statistik",
        description: "Dashboard statistik real-time yang menyajikan tren, demografi, dan ketersediaan stok darah secara komprehensif."
    },
    {
        icon: ShieldCheck,
        title: "Validitas Data",
        description: "Menggunakan data resmi yang terintegrasi untuk memastikan keakuratan informasi bagi masyarakat dan instansi terkait."
    },
    {
        icon: Globe,
        title: "Akses Publik",
        description: "Platform terbuka yang dapat diakses oleh masyarakat umum, rumah sakit, dan lembaga donor darah kapan saja."
    }
];

const techStack = [
    { name: "Next.js 15", icon: Globe, color: "text-slate-900 dark:text-white" },
    { name: "React Leaflet", icon: Map, color: "text-green-500" },
    { name: "Tailwind CSS", icon: Code2, color: "text-sky-500" },
    { name: "Recharts", icon: BarChart3, color: "text-red-500" },
];

export default function AboutPage() {
    return (
        <section className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 px-4 md:px-8 overflow-hidden">
            <div className="container mx-auto max-w-6xl">

                {/* Hero Section */}
                <div className="text-center mb-20 relative">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-3xl -z-10" />
                    <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10" />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-white dark:bg-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
                    >
                        <Info className="w-6 h-6 text-red-500 mr-2" />
                        <span className="font-semibold text-slate-800 dark:text-white">Tentang Project</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight"
                    >
                        Mendigitalkan Data <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">
                            Golongan Darah
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        WebGIS Golongan Darah Surakarta adalah inisiatif untuk memetakan potensi pendonor
                        dan distribusi golongan darah guna mendukung kesiapsiagaan layanan kesehatan.
                    </motion.p>
                </div>

                {/* Mission Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-red-500 to-rose-500 rounded-3xl rotate-3 opacity-20 blur-lg" />
                        <div className="relative bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-2xl">
                            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Misi Kami</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                                Kami berkomitmen untuk menyediakan platform yang transparan, mudah diakses, dan akurat
                                bagi Pemerintah Kota, PMI, dan Masyarakat luas. Dengan teknologi GIS, kami mengubah
                                data tabular menjadi wawasan visual yang berharga.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Mempercepat pencarian pendonor darah",
                                    "Pemetaan wilayah potensi donor",
                                    "Edukasi kesadaran donor darah"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-slate-700 dark:text-slate-300">
                                        <div className="w-2 h-2 rounded-full bg-red-500 mr-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-1 gap-6"
                    >
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex gap-4 p-4 rounded-2xl hover:bg-white dark:hover:bg-slate-900 transition-colors duration-300">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-red-50 dark:bg-slate-800 flex items-center justify-center text-red-500">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{feature.title}</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Tech Stack Section */}
                <div className="text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl font-bold text-slate-900 dark:text-white mb-10"
                    >
                        Dibangun dengan Teknologi Modern
                    </motion.h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {techStack.map((tech, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all"
                            >
                                <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center ${tech.color}`}>
                                    <tech.icon className="w-6 h-6" />
                                </div>
                                <h5 className="font-semibold text-slate-800 dark:text-white">{tech.name}</h5>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center p-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />

                    <h2 className="text-3xl font-bold text-white mb-6 relative z-10">Mulai Jelajahi Data</h2>
                    <p className="text-slate-300 mb-8 max-w-xl mx-auto relative z-10">
                        Lihat peta sebaran atau analisis statistik terkini untuk mendapatkan wawasan lebih dalam.
                    </p>
                    <div className="flex justify-center gap-4 relative z-10">
                        <Link
                            href="/peta"
                            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-red-500/30"
                        >
                            Buka Peta
                        </Link>
                        <Link
                            href="/statistics"
                            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-semibold backdrop-blur-sm transition-colors"
                        >
                            Lihat Statistik
                        </Link>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
