"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Monitor, MapPin, CheckCircle2 } from 'lucide-react';
import { SectionTitle } from './SharedUI';
import { VideoSection } from './VideoSection';
import { MADRASA_NAME } from '@/data/lib';

export const HomePage = () => {
    // Function to scroll down to the video section for the tour
    const scrollToTour = () => {
        const element = document.getElementById('digital-tour');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 to-emerald-900/50 z-10" />
                    <img
                        src="/images/cover2.jpg"
                        className="w-full h-full object-cover"
                        alt="Madrasa Interior"
                    />
                </div>
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl">

                        <h1
                            dir="rtl"
                            className="text-6xl md:text-8xl font-bold text-white mb-6 font-arabic leading-[1.2]"
                        >
                            {MADRASA_NAME.arabic}
                        </h1>

                        <h2 className="text-3xl md:text-5xl font-black text-amber-500 mb-6 uppercase tracking-tight font-sans">
                            {MADRASA_NAME.bangla}
                        </h2>

                        <p className="text-xl text-emerald-50 mb-10 leading-relaxed max-w-2xl font-sans">
                            A pioneer in Islamic education. We are the first to use computers and projectors
                            to teach Quran translation from the very beginning of the Hifz journey.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            {/* FIXED: Using Link for proper client-side routing */}
                            <Link
                                href="/admission"
                                className="bg-amber-500 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-emerald-800 transition-all shadow-xl active:scale-95"
                            >
                                Enroll Your Child <ArrowRight size={20} />
                            </Link>

                            {/* FIXED: Added onClick to scroll to the video/tour section */}
                            <button
                                onClick={scrollToTour}
                                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all active:scale-95"
                            >
                                <PlayCircle size={20} /> Digital Campus Tour
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Quick Highlights */}
            <section className="py-20 bg-white relative z-10 -mt-10">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Digital Methodology", desc: "First in Bangladesh to use visual aid projectors for Quran Translation classes.", icon: <Monitor className="text-emerald-600" /> },
                        { title: "Time Optimization", desc: "Save up to 4 years of study time with our intensive Madani Nisab curriculum.", icon: <CheckCircle2 className="text-emerald-600" /> },
                        { title: "Badda Location", desc: "Centrally located at 958 East Badda with standard residential systems.", icon: <MapPin className="text-emerald-600" /> },
                    ].map((feature, i) => (
                        <div key={i} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                            <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center mb-6">{feature.icon}</div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif">{feature.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Added ID for the smooth scroll anchor */}
            <div id="digital-tour">
                <VideoSection />
            </div>
        </div>
    );
};