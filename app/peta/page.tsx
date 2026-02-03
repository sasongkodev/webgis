"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/Map"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[600px] flex items-center justify-center bg-slate-100 rounded-xl animate-pulse">
            <p className="text-slate-500 font-medium">Memuat Peta...</p>
        </div>
    ),
});

export default function PetaPage() {
    return (
        <section className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 px-6">
            <div className="container mx-auto max-w-7xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
                        Peta Sebaran Golongan Darah
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Peta interaktif yang menampilkan data demografi dan distribusi golongan darah
                        di wilayah Kota Surakarta. Klik pada area kelurahan untuk melihat detail data.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800">
                    <Map />
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <div className="w-4 h-4 bg-[#800026] rounded-full"></div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">Populasi Tinggi ({">"} 15k)</span>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <div className="w-4 h-4 bg-[#BD0026] rounded-full"></div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">Populasi Menengah ({">"} 12k)</span>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <div className="w-4 h-4 bg-[#E31A1C] rounded-full"></div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">Populasi Sedang ({">"} 10k)</span>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <div className="w-4 h-4 bg-[#FC4E2A] rounded-full"></div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">Populasi Rendah</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
