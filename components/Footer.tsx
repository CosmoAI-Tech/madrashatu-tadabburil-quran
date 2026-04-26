"use client";

import React from 'react';
import Link from 'next/link';
import { Facebook, Youtube, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { MADRASA_NAME, CONTACT_INFO, NAV_LINKS } from '@/data/lib';

export const Footer = () => {
    return (
        <footer className="bg-emerald-950 text-emerald-100 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                {/* Brand Section - Matches Navbar Logic */}
                <div className="space-y-8">
                    <div className="flex items-center group gap-4">
                        {/* Logo Container */}
                        <div className="relative w-14 h-14 flex-shrink-0">
                            <img
                                src="/images/logo.png"
                                alt="Logo"
                                className="w-full h-full object-contain filter drop-shadow-lg"
                                onError={(e) => {
                                    // Fallback icon if logo.png is missing
                                    e.currentTarget.src = "";
                                }}
                            />
                        </div>

                        {/* Title Section - Equipped with Same Space */}
                        <div className="flex flex-col justify-center border-l border-white/20 pl-4 h-12">
                            <div className="overflow-hidden">
                                <span
                                    dir="rtl"
                                    className="block text-xl font-bold font-arabic leading-none mb-1 text-white"
                                >
                                    {MADRASA_NAME.arabic}
                                </span>
                            </div>
                            <div className="overflow-hidden">
                                <span
                                    className="block text-[10px] font-black uppercase tracking-[0.15em] leading-none text-emerald-400"
                                >
                                    {MADRASA_NAME.english}
                                </span>
                            </div>
                        </div>
                    </div>

                    <p className="text-sm font-medium text-emerald-200/80 leading-relaxed font-bangla">
                        {MADRASA_NAME.bangla}
                        <br />
                        <span className="text-[11px] opacity-60 font-sans uppercase tracking-tighter">
                            Bangladesh's First Digital Academy
                        </span>
                    </p>

                    <div className="flex gap-4">
                        {[
                            { Icon: Facebook, url: "#" },
                            { Icon: Youtube, url: "#" }
                        ].map((social, idx) => (
                            <Link
                                key={idx}
                                href={social.url}
                                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500 transition-all cursor-pointer group"
                            >
                                <social.Icon size={18} className="text-white group-hover:scale-110 transition-transform" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        Quick Links
                    </h4>
                    <ul className="space-y-4 text-sm">
                        {NAV_LINKS.map(link => (
                            <li key={link.id}>
                                <Link href={link.id} className="hover:text-amber-500 transition-colors flex items-center gap-2 group">
                                    <ArrowUpRight size={14} className="text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        Contact Info
                    </h4>
                    <ul className="space-y-6 text-sm">
                        <li className="flex gap-4">
                            <MapPin size={22} className="text-amber-500 flex-shrink-0" />
                            <span className="leading-relaxed font-bangla">{CONTACT_INFO.address}</span>
                        </li>
                        <li className="flex gap-4 items-center">
                            <Phone size={18} className="text-amber-500 flex-shrink-0" />
                            <div className="flex flex-col">
                                <span className="font-bold text-white tracking-widest">{CONTACT_INFO.phonePrimary}</span>
                                <span className="text-[10px] opacity-50 uppercase tracking-tighter">Office / Principal</span>
                            </div>
                        </li>
                        <li className="flex gap-4 items-center">
                            <Mail size={18} className="text-amber-500 flex-shrink-0" />
                            <span className="font-medium">{CONTACT_INFO.email}</span>
                        </li>
                    </ul>
                </div>

                {/* Support/Donation Section */}
                <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden group">
                    <div className="relative z-10">
                        <h4 className="text-white font-bold mb-4 text-lg">Support Our Mission</h4>
                        <p className="text-xs text-emerald-200/60 mb-6 leading-relaxed font-medium">
                            Your Zakat and Sadaqah help provide quality education and digital facilities to deserving students.
                        </p>
                        <button className="w-full py-4 bg-amber-500 text-white font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-emerald-500 transition-all shadow-lg active:scale-95">
                            Donate Sadaqah
                        </button>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-colors"></div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-emerald-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-emerald-100/30 uppercase tracking-[0.2em] font-bold">
                <p>© 2024 {MADRASA_NAME.english}. All Rights Reserved.</p>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-emerald-100 transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-emerald-100 transition-colors">Terms & Conditions</Link>
                </div>
            </div>
        </footer>
    );
};