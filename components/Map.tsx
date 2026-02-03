"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { Search, MapPin, Droplets, Users, ChevronRight, Info, ArrowLeft, Crosshair } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Types ---
interface BloodTypeData {
    [key: string]: number;
}

interface RegionData {
    name: string;
    population: number;
    blood_type: BloodTypeData;
}

interface GeoData {
    type: "FeatureCollection";
    features: Array<{
        type: "Feature";
        properties: RegionData;
        geometry: any;
    }>;
}

// --- Map Controller Component ---
const MapController = ({ selectedRegion, geoData, setCenter }: { selectedRegion: string | null, geoData: GeoData | null, setCenter: (lat: number, lng: number) => void }) => {
    const map = useMap();

    useEffect(() => {
        if (selectedRegion && geoData) {
            const feature = geoData.features.find(f => f.properties.name === selectedRegion);
            if (feature) {
                // Calculate bounds
                let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;

                const processCoords = (coords: any[]) => {
                    coords.forEach((coord: any) => {
                        if (Array.isArray(coord[0])) { // Nested arrays (likely MultiPolygon or Polygon rings)
                            processCoords(coord);
                        } else {
                            // coord is [lng, lat]
                            const lng = coord[0];
                            const lat = coord[1];
                            if (lat < minLat) minLat = lat;
                            if (lat > maxLat) maxLat = lat;
                            if (lng < minLng) minLng = lng;
                            if (lng > maxLng) maxLng = lng;
                        }
                    });
                };

                processCoords(feature.geometry.coordinates);

                if (minLat !== 90) {
                    // Update map view with fitBounds
                    map.fitBounds(
                        [[minLat, minLng], [maxLat, maxLng]],
                        { padding: [50, 50], duration: 1.5, animate: true }
                    );

                    // Update UI center point
                    const centerLat = (minLat + maxLat) / 2;
                    const centerLng = (minLng + maxLng) / 2;
                    setCenter(centerLat, centerLng);
                }
            }
        }
    }, [selectedRegion, geoData, map, setCenter]);

    return null;
};

const MapComponent = () => {
    const [geoData, setGeoData] = useState<GeoData | null>(null);
    const [bpsData, setBpsData] = useState<RegionData[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
    const [selectedCoords, setSelectedCoords] = useState<{ lat: number, lng: number } | null>(null);

    // Fetch Data
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const geoRes = await fetch("/data/surakarta_mock.geojson");
                const geoJson = await geoRes.json();

                const bpsRes = await fetch("/api/bps");
                const bpsJson = await bpsRes.json();
                const bpsList = bpsJson.data || [];
                setBpsData(bpsList);

                if (Array.isArray(bpsList)) {
                    geoJson.features = geoJson.features.map((feature: any) => {
                        const bpsItem = bpsList.find((d: any) =>
                            d.name.toLowerCase() === feature.properties.name.toLowerCase()
                        );
                        if (bpsItem) {
                            feature.properties = { ...feature.properties, ...bpsItem };
                        }
                        return feature;
                    });
                }
                setGeoData(geoJson);
            } catch (err) {
                console.error("Failed to load map data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Filter Logic
    const filteredList = useMemo(() => {
        if (!searchQuery) return bpsData;
        return bpsData.filter(item =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [bpsData, searchQuery]);

    // Auto-select effect
    useEffect(() => {
        if (!searchQuery) return;
        const exactMatch = filteredList.find(item => item.name.toLowerCase() === searchQuery.toLowerCase());
        if (exactMatch) {
            setSelectedRegion(exactMatch.name);
        } else if (filteredList.length === 1) {
            setSelectedRegion(filteredList[0].name);
        }
    }, [searchQuery, filteredList]);

    const getColor = (population: number) => {
        return population > 15000 ? "#7f1d1d" :
            population > 12000 ? "#b91c1c" :
                population > 10000 ? "#dc2626" : "#ef4444";
    };

    const style = (feature: any) => {
        const isSelected = feature.properties.name === selectedRegion;
        return {
            fillColor: getColor(feature.properties.population),
            weight: isSelected ? 3 : 1,
            opacity: 1,
            color: isSelected ? "#fbbf24" : "white", // Amber-400 (Gold) for selection
            dashArray: isSelected ? "" : "3",
            fillOpacity: isSelected ? 0.8 : 0.6,
        };
    };

    // Derived state for Detail View
    const selectedItem = useMemo(() => {
        return bpsData.find(i => i.name === selectedRegion);
    }, [bpsData, selectedRegion]);

    const totalBloodRecorded = useMemo(() => {
        if (!selectedItem) return 0;
        return Object.values(selectedItem.blood_type).reduce((a, b) => a + b, 0);
    }, [selectedItem]);

    const getMaxBloodType = () => {
        if (!selectedItem) return 0;
        return Math.max(...Object.values(selectedItem.blood_type));
    };

    return (
        <div className="flex flex-col-reverse md:flex-row h-[calc(100vh-6rem)] md:h-[85vh] gap-4 md:gap-6 relative">
            {/* --- SIDEBAR --- */}
            <div className="w-full md:w-[400px] h-[40vh] md:h-auto flex flex-col bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-slate-800 overflow-hidden shrink-0 z-10 transition-all duration-300">

                <AnimatePresence mode="wait">
                    {/* DETAIL VIEW */}
                    {selectedRegion && selectedItem ? (
                        <motion.div
                            key="detail"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="flex flex-col h-full"
                        >
                            {/* Header */}
                            <div className="p-6 bg-gradient-to-r from-red-600 to-red-800 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
                                <button
                                    onClick={() => setSelectedRegion(null)}
                                    className="flex items-center gap-1 text-xs font-medium bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-full backdrop-blur-sm transition-colors w-fit mb-4"
                                >
                                    <ArrowLeft className="w-3 h-3" /> Kembali
                                </button>

                                <h2 className="text-3xl font-bold tracking-tight mb-1">{selectedItem.name}</h2>
                                <div className="flex items-center gap-4 text-red-100 text-sm">
                                    <span className="flex items-center gap-1.5">
                                        <Users className="w-4 h-4" /> {selectedItem.population.toLocaleString()} Jiwa
                                    </span>
                                    {selectedCoords && (
                                        <span className="flex items-center gap-1.5 font-mono text-xs opacity-80 bg-black/20 px-2 py-0.5 rounded">
                                            <Crosshair className="w-3 h-3" />
                                            {selectedCoords.lat.toFixed(4)}, {selectedCoords.lng.toFixed(4)}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-900/50">
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <Droplets className="w-4 h-4" /> Distribusi Golongan Darah
                                </h3>

                                <div className="grid gap-4">
                                    {Object.entries(selectedItem.blood_type).map(([type, count]) => {
                                        const percentage = totalBloodRecorded > 0 ? (count / totalBloodRecorded) * 100 : 0;
                                        const isMax = count === getMaxBloodType();

                                        return (
                                            <div key={type} className="group">
                                                <div className="flex justify-between items-end mb-1">
                                                    <span className={`font-bold text-lg ${isMax ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-300'}`}>
                                                        {type}
                                                    </span>
                                                    <div className="text-right">
                                                        <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{count.toLocaleString()}</span>
                                                        <span className="text-xs text-slate-400 ml-1">({percentage.toFixed(1)}%)</span>
                                                    </div>
                                                </div>
                                                <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${percentage}%` }}
                                                        transition={{ duration: 1, ease: "easeOut" }}
                                                        className={`h-full rounded-full ${isMax ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-slate-400'}`}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Coordinates Card */}
                                {selectedCoords && (
                                    <div className="mt-8 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-red-500 mt-0.5" />
                                            <div>
                                                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Titik Koordinat Pusat</h4>
                                                <p className="text-xs text-slate-500 mt-1 mb-2">Lokasi geografis pusat administratif kelurahan.</p>
                                                <div className="font-mono text-xs text-slate-600 bg-slate-100 dark:bg-slate-900/50 p-2 rounded border border-slate-200 dark:border-slate-700 inline-block">
                                                    {selectedCoords.lat}, {selectedCoords.lng}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        /* LIST VIEW */
                        <motion.div
                            key="list"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 20, opacity: 0 }}
                            className="flex flex-col h-full"
                        >
                            {/* Header & Search */}
                            <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
                                <h2 className="text-xl font-bold mb-1 text-slate-800 dark:text-white">Data Wilayah</h2>
                                <p className="text-sm text-slate-500 mb-4">Pilih kelurahan untuk melihat detail.</p>

                                <div className="relative group">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-red-500 transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="Cari kelurahan..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm font-medium"
                                    />
                                </div>
                            </div>

                            {/* List Content */}
                            <div className="flex-1 overflow-y-auto p-3 space-y-2 scroller">
                                {loading ? (
                                    <div className="p-8 text-center text-slate-400 flex flex-col items-center">
                                        <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                                        <p className="text-sm">Sinkronisasi Data BPS...</p>
                                    </div>
                                ) : filteredList.length === 0 ? (
                                    <div className="p-8 text-center text-slate-500 text-sm">
                                        Tidak ada hasil untuk "{searchQuery}"
                                    </div>
                                ) : (
                                    filteredList.map((region) => (
                                        <motion.div
                                            key={region.name}
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.99 }}
                                            onClick={() => setSelectedRegion(region.name)}
                                            className="group cursor-pointer p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-red-200 transition-all"
                                        >
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <h3 className="font-bold text-slate-700 dark:text-slate-200 group-hover:text-red-600 transition-colors">
                                                        {region.name}
                                                    </h3>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                                                            Pop. {region.population.toLocaleString()}
                                                        </span>
                                                    </div>
                                                </div>
                                                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-red-500 transition-colors" />
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* --- MAP --- */}
            <div className="flex-1 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 relative z-0">
                <MapContainer
                    center={[-7.56, 110.82]}
                    zoom={13}
                    scrollWheelZoom={true}
                    className="w-full h-full z-0 bg-slate-100 dark:bg-slate-900"
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <MapController
                        selectedRegion={selectedRegion}
                        geoData={geoData}
                        setCenter={(lat, lng) => setSelectedCoords({ lat, lng })}
                    />

                    {selectedCoords && (
                        <Marker position={[selectedCoords.lat, selectedCoords.lng]}>
                            <Popup offset={[0, -20]} className="font-sans">
                                <div className="font-bold text-sm text-center">
                                    {selectedRegion}<br />
                                    <span className="text-xs font-normal text-slate-500">
                                        {selectedCoords.lat.toFixed(4)}, {selectedCoords.lng.toFixed(4)}
                                    </span>
                                </div>
                            </Popup>
                        </Marker>
                    )}

                    {geoData && (
                        <GeoJSON
                            data={geoData as any}
                            style={style}
                            onEachFeature={(feature, layer) => {
                                layer.on({
                                    click: () => {
                                        setSelectedRegion(feature.properties.name);
                                    }
                                });
                            }}
                        />
                    )}
                </MapContainer>
            </div>
        </div>
    );
};

export default MapComponent;
