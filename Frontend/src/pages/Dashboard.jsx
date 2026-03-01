import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Globe, Star, Download, Search, Loader2, Mail, SlidersHorizontal } from "lucide-react";
import axios from 'axios';

const API_URL = "http://127.0.0.1:5000/api";

export default function Dashboard() {
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("");
    const [city, setCity] = useState("");
    const [radius, setRadius] = useState(10);
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load categories from backend on first render
    useEffect(() => {
        axios.get(`${API_URL}/search/categories`)
            .then(res => {
                setCategories(res.data.data || []);
                setCategory(res.data.data?.[0]?.value || "");
            })
            .catch(() => setError("Failed to load categories from API."));
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!category || !city) return;
        setLoading(true);
        setError("");
        try {
            const { data } = await axios.post(`${API_URL}/search`, { category, city, radius });
            if (data.success) {
                setLeads(data.data);
                if (data.data.length === 0) setError("No businesses found. Try a different city or category.");
            } else {
                setError("Search failed. Please try again.");
            }
        } catch (err) {
            setError(err.response?.data?.error || "Unable to reach the API. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        if (leads.length === 0) return;
        try {
            const response = await axios.post(`${API_URL}/export/csv`, { leads }, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `leads-${city}-${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch {
            setError("Failed to export leads as CSV.");
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col font-sans">

            {/* Top Navbar */}
            <nav className="h-16 flex items-center justify-between border-b border-neutral-200 bg-white px-6 w-full shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-black text-white shadow-sm">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <span className="text-xl font-black tracking-tighter text-black">leadFind</span>
                    <span className="ml-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700 uppercase tracking-widest hidden sm:block">Dashboard</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-neutral-500">Pro Account</span>
                    <div className="h-9 w-9 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm ring-2 ring-white cursor-pointer">U</div>
                </div>
            </nav>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-6 py-8">
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6">

                    {/* ── Sidebar Controls ── */}
                    <div className="lg:col-span-1 space-y-5">
                        <div className="bg-white rounded-3xl border border-neutral-200 p-6 shadow-sm">
                            <h2 className="text-base font-extrabold text-neutral-900 mb-5 flex items-center gap-2">
                                <Search className="w-4 h-4 text-violet-500" /> Search Leads
                            </h2>
                            <form onSubmit={handleSearch} className="space-y-4">

                                {/* Category Dropdown */}
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">Category</label>
                                    <div className="relative">
                                        <select
                                            value={category}
                                            onChange={e => setCategory(e.target.value)}
                                            className="w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 pr-10 text-sm font-semibold text-neutral-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 transition-all cursor-pointer"
                                            required
                                        >
                                            {categories.length === 0 && <option value="">Loading categories...</option>}
                                            {categories.map(cat => (
                                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                                            ))}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                                            <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                    </div>
                                </div>

                                {/* City Input */}
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">City</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Austin, TX"
                                        value={city}
                                        onChange={e => setCity(e.target.value)}
                                        className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-semibold text-neutral-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 transition-all"
                                        required
                                    />
                                </div>

                                {/* Radius Slider */}
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">
                                        <SlidersHorizontal className="inline w-3.5 h-3.5 mr-1" />
                                        Radius — <span className="text-violet-600">{radius} km</span>
                                    </label>
                                    <input
                                        type="range"
                                        min={1}
                                        max={100}
                                        value={radius}
                                        onChange={e => setRadius(Number(e.target.value))}
                                        className="w-full h-2 appearance-none rounded-full bg-neutral-200 accent-violet-600 cursor-pointer"
                                    />
                                    <div className="flex justify-between text-xs text-neutral-400 font-medium mt-1">
                                        <span>1 km</span>
                                        <span>100 km</span>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || !category || !city}
                                    className="w-full flex h-12 items-center justify-center gap-2 rounded-xl bg-black text-white text-sm font-bold shadow-md transition-all hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
                                >
                                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Mining Data...</> : 'Extract Leads'}
                                </button>

                                {error && (
                                    <p className="text-xs font-semibold text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>
                                )}
                            </form>
                        </div>

                        {/* Stats + Export Panel */}
                        <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-3xl p-6 shadow-lg text-white">
                            <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Results Found</h3>
                            <div className="text-4xl font-black tracking-tight">{leads.length}</div>
                            <p className="text-sm font-medium opacity-80 mt-1">Qualified local leads.</p>
                            <button
                                onClick={handleExport}
                                disabled={leads.length === 0}
                                className="mt-5 w-full flex h-10 items-center justify-center gap-2 rounded-xl bg-white text-violet-700 text-sm font-extrabold transition-all hover:bg-neutral-50 disabled:opacity-50 hover:-translate-y-0.5"
                            >
                                <Download className="w-4 h-4" /> Export to CSV
                            </button>
                            <p className="text-xs opacity-60 text-center mt-2 font-medium">Works with Apollo, Hubspot, Lemlist</p>
                        </div>
                    </div>

                    {/* ── Results Table ── */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                            <div className="bg-neutral-50 border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
                                <h3 className="text-sm font-extrabold text-neutral-900">Extracted Leads</h3>
                                <span className={`rounded-full px-3 py-1 text-xs font-bold border ${leads.length > 0 ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-neutral-100 text-neutral-500 border-neutral-200'}`}>
                                    {leads.length > 0 ? `${leads.length} found` : 'Ready'}
                                </span>
                            </div>

                            <div className="flex-1 overflow-auto p-3">
                                {loading ? (
                                    <div className="h-full flex flex-col items-center justify-center py-32 gap-4 text-neutral-400">
                                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                                            <Loader2 className="w-10 h-10 text-violet-400 opacity-60" />
                                        </motion.div>
                                        <p className="font-semibold text-sm">Scanning location data...</p>
                                    </div>
                                ) : leads.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center py-32 text-neutral-400 gap-3">
                                        <div className="h-16 w-16 bg-neutral-100 rounded-full flex items-center justify-center mb-2">
                                            <MapPin className="w-8 h-8 text-neutral-300" />
                                        </div>
                                        <h4 className="font-extrabold text-neutral-800 text-lg">No leads extracted yet</h4>
                                        <p className="font-medium text-sm text-center">Select a category, enter a city, choose your radius and hit Extract.</p>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-2">
                                        {leads.map((lead, idx) => (
                                            <motion.div
                                                key={lead.placeId || idx}
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.25, delay: idx * 0.025 }}
                                                className="flex flex-col sm:flex-row sm:items-center justify-between bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 hover:border-neutral-300 rounded-2xl p-4 transition-colors"
                                            >
                                                {/* Left — Name & Address */}
                                                <div className="flex-1 min-w-0 mb-3 sm:mb-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="text-sm font-extrabold text-neutral-900 truncate">{lead.name}</h4>
                                                        {lead.rating > 0 && (
                                                            <span className="flex items-center gap-1 text-xs font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                                                                <Star className="w-3 h-3 fill-amber-500" />{lead.rating}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-neutral-500 font-semibold flex items-center gap-1 truncate">
                                                        <MapPin className="w-3 h-3 shrink-0" />{lead.address || "No address listed"}
                                                    </p>
                                                </div>

                                                {/* Right — Contact Badges */}
                                                <div className="flex flex-wrap items-center gap-2 shrink-0 sm:ml-4">
                                                    {lead.phone ? (
                                                        <a href={`tel:${lead.phone}`} className="flex h-8 items-center gap-1.5 rounded-lg bg-blue-50 border border-blue-100 px-3 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-colors whitespace-nowrap">
                                                            <Phone className="w-3 h-3" /> {lead.phone}
                                                        </a>
                                                    ) : (
                                                        <span className="flex h-8 items-center gap-1.5 rounded-lg bg-neutral-100 border border-neutral-200 px-3 text-xs font-bold text-neutral-400">
                                                            <Phone className="w-3 h-3" /> N/A
                                                        </span>
                                                    )}

                                                    {lead.email ? (
                                                        <a href={`mailto:${lead.email}`} className="flex h-8 items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-100 px-3 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors whitespace-nowrap max-w-[180px] truncate">
                                                            <Mail className="w-3 h-3 shrink-0" /> {lead.email}
                                                        </a>
                                                    ) : (
                                                        <span className="flex h-8 items-center gap-1.5 rounded-lg bg-neutral-100 border border-neutral-200 px-3 text-xs font-bold text-neutral-400">
                                                            <Mail className="w-3 h-3" /> N/A
                                                        </span>
                                                    )}

                                                    {lead.website ? (
                                                        <a href={lead.website.startsWith('http') ? lead.website : `https://${lead.website}`} target="_blank" rel="noreferrer" className="flex h-8 items-center gap-1.5 rounded-lg bg-neutral-800 px-3 text-xs font-bold text-white hover:bg-neutral-700 transition-colors whitespace-nowrap">
                                                            <Globe className="w-3 h-3" /> Visit
                                                        </a>
                                                    ) : (
                                                        <span className="flex h-8 items-center gap-1.5 rounded-lg bg-neutral-100 border border-neutral-200 px-3 text-xs font-bold text-neutral-400">
                                                            <Globe className="w-3 h-3" /> N/A
                                                        </span>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
