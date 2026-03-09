import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { MosqueIcon } from './CustomIcon';
import { MADRASA_NAME, CONTACT_INFO, NAV_LINKS } from '@/data/lib';

export const Footer = () => {
    return (
        <footer className="bg-emerald-950 text-emerald-100 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="col-span-1 md:col-span-1 space-y-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-900 shadow-xl">
                                <MosqueIcon size={28} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-white font-bold leading-none text-lg">{MADRASA_NAME.english}</span>
                                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-1">Digital Academy</span>
                            </div>
                        </div>
                        <p
                            dir="rtl"
                            className="text-2xl font-bold text-white/90 font-arabic border-t border-white/10 pt-4"
                        >
                            {MADRASA_NAME.arabic}
                        </p>
                        <p className="text-sm font-bold text-emerald-200">{MADRASA_NAME.bangla}</p>
                    </div>
                    <div className="flex gap-4">
                        {[Facebook, Twitter, Youtube].map((Icon, idx) => (
                            <div key={idx} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500 transition-all cursor-pointer">
                                <Icon size={18} className="text-white" />
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span> Quick Links
                    </h4>
                    <ul className="grid grid-cols-1 gap-4 text-sm">
                        {NAV_LINKS.map(link => (
                            <li key={link.id}>
                                <Link href={link.id} className="hover:text-amber-500 transition-colors flex items-center gap-2">
                                    <ArrowUpRight size={14} className="text-emerald-500" /> {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-8 text-lg flex items-center gap-2">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span> Contact Office
                    </h4>
                    <ul className="space-y-6 text-sm">
                        <li className="flex gap-4">
                            <MapPin size={22} className="text-amber-500 flex-shrink-0" />
                            <span className="leading-relaxed">{CONTACT_INFO.address}</span>
                        </li>
                        <li className="flex gap-4 items-center">
                            <Phone size={18} className="text-amber-500 flex-shrink-0" />
                            <div className="flex flex-col">
                                <span className="font-bold text-white">{CONTACT_INFO.phonePrimary}</span>
                                <span className="text-[10px] opacity-60">General Query</span>
                            </div>
                        </li>
                        <li className="flex gap-4 items-center">
                            <Mail size={18} className="text-amber-500 flex-shrink-0" />
                            <span>{CONTACT_INFO.email}</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden">
                    <div className="relative z-10">
                        <h4 className="text-white font-bold mb-4 text-lg">Support Education</h4>
                        <p className="text-xs text-emerald-200/60 mb-6 leading-relaxed">
                            Invest in the future of Quranic scholars. We provide free education for many deserving students.
                        </p>
                        <button className="w-full py-4 bg-amber-500 text-white font-bold rounded-2xl hover:bg-emerald-500 transition-all shadow-lg active:scale-95">
                            Donate Sadaqah
                        </button>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"></div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-emerald-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-emerald-100/30 uppercase tracking-[0.2em] font-bold">
                <p>© 2024 {MADRASA_NAME.english}. All Rights Reserved.</p>
                <div className="flex gap-6">
                    <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
                    <span className="cursor-pointer hover:text-white transition-colors">Terms of Use</span>
                </div>
            </div>
        </footer>
    );
};