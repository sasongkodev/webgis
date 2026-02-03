import Link from "next/link";
import { Droplets, Github, Mail, Map, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 border-t border-white/10">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
                    {/* Brand & Description */}
                    <div className="max-w-sm">
                        <Link href="/" className="flex items-center space-x-3 mb-4">
                            <div className="p-1.5 bg-red-600 rounded-lg shadow-lg">
                                <Droplets className="w-5 h-5 text-white" />
                            </div>
                            <span className="self-center text-xl font-bold whitespace-nowrap text-white">
                                WebGIS <span className="text-red-500">Golongan Darah</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-6 text-slate-400">
                            Platform pemetaan digital untuk memvisualisasikan persebaran data golongan darah
                            di seluruh kelurahan Kota Surakarta. Mendukung pengambilan keputusan berbasis data.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white text-center md:text-left">Navigasi</h3>
                        <ul role="list" className="mt-4 gap-4 flex flex-col items-center md:items-start">
                            {[
                                { name: "Beranda", href: "/" },
                                { name: "Peta Sebaran", href: "/map" },
                                { name: "Statistik", href: "/statistics" },
                                { name: "Tentang Kami", href: "/about" },
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-sm leading-6 hover:text-red-500 transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white text-center md:text-left">Kontak</h3>
                        <ul role="list" className="mt-4 gap-4 flex flex-col items-center md:items-start">
                            <li className="flex items-center gap-2 text-sm">
                                <Map className="w-4 h-4 text-red-500" />
                                <span>Surakarta, Jawa Tengah</span>
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <Mail className="w-4 h-4 text-red-500" />
                                <a href="mailto:info@webgis-solo.id" className="hover:text-white transition-colors">
                                    info@webgis-solo.id
                                </a>
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <Phone className="w-4 h-4 text-red-500" />
                                <span>(0271) 123-4567</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs leading-5 text-slate-500">
                        &copy; {new Date().getFullYear()} WebGIS GolDarah Surakarta. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <a href="https://github.com/wahyupuji" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
