"use client";

import { motion } from "framer-motion";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    Area
} from "recharts";
import { Users, Droplets, Activity, Map as MapIcon, TrendingUp } from "lucide-react";

// Mock Data
const bloodTypeData = [
    { name: "Golongan A", value: 24500, color: "#EF4444" }, // Red-500
    { name: "Golongan B", value: 28000, color: "#F97316" }, // Orange-500
    { name: "Golongan AB", value: 8500, color: "#8B5CF6" }, // Violet-500
    { name: "Golongan O", value: 32000, color: "#3B82F6" }, // Blue-500
];

const populationData = [
    { name: "Jebres", pop: 15000, donors: 1200 },
    { name: "Laweyan", pop: 12000, donors: 980 },
    { name: "Pasar Kliwon", pop: 11000, donors: 850 },
    { name: "Banjarsari", pop: 18000, donors: 1450 },
    { name: "Serengan", pop: 9000, donors: 720 },
];

const monthlyTrendData = [
    { name: "Jan", active: 4000 },
    { name: "Feb", active: 3000 },
    { name: "Mar", active: 2000 },
    { name: "Apr", active: 2780 },
    { name: "May", active: 1890 },
    { name: "Jun", active: 2390 },
    { name: "Jul", active: 3490 },
];

const StatCard = ({ title, value, icon: Icon, color, delay }: { title: string, value: string, icon: any, color: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow"
    >
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
            <div className={`p-2 rounded-lg ${color} bg-opacity-10 dark:bg-opacity-20`}>
                <Icon className={`w-5 h-5 ${color.replace("bg-", "text-")}`} />
            </div>
        </div>
        <div className="flex items-baseline">
            <span className="text-3xl font-bold text-slate-800 dark:text-white">{value}</span>
        </div>
    </motion.div>
);

export default function StatisticsPage() {
    return (
        <section className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 px-4 md:px-8">
            <div className="container mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10 text-center space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-slate-900 dark:text-white"
                    >
                        Statistik & Analisis
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
                    >
                        Data visualisasi sebaran golongan darah dan demografi penduduk di Kota Surakarta.
                        Update terakhir: <span className="font-semibold text-slate-800 dark:text-slate-200">Februari 2026</span>
                    </motion.p>
                </div>

                {/* Stat Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard
                        title="Total Penduduk"
                        value="522,364"
                        icon={Users}
                        color="bg-blue-500 text-blue-500"
                        delay={0.1}
                    />
                    <StatCard
                        title="Total Pendonor"
                        value="4,821"
                        icon={Droplets}
                        color="bg-red-500 text-red-500"
                        delay={0.2}
                    />
                    <StatCard
                        title="Kecamatan"
                        value="5"
                        icon={MapIcon}
                        color="bg-emerald-500 text-emerald-500"
                        delay={0.3}
                    />
                    <StatCard
                        title="Partisipasi"
                        value="12.5%"
                        icon={Activity}
                        color="bg-violet-500 text-violet-500"
                        delay={0.4}
                    />
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Population & Donors Chart */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-blue-500" />
                                Populasi vs Pendonor
                            </h2>
                        </div>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={populationData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        itemStyle={{ color: '#1e293b' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="pop" name="Populasi" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                                    <Bar dataKey="donors" name="Pendonor" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Blood Type Distribution */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <Droplets className="w-5 h-5 text-red-500" />
                                Distribusi Golongan Darah
                            </h2>
                        </div>
                        <div className="h-[350px] w-full flex justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={bloodTypeData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={120}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {bloodTypeData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                {/* Trend Chart (Full Width) */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-8 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            <Activity className="w-5 h-5 text-violet-500" />
                            Tren Partisipasi Bulanan
                        </h2>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="active" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
