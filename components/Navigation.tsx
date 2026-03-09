"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { MosqueIcon } from './CustomIcon';
import { NAV_LINKS, MADRASA_NAME, CONTACT_INFO } from '@/data/lib';

export const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center group">
                        <div className="w-12 h-12 bg-emerald-900 rounded-full flex items-center justify-center text-white mr-3 shadow-lg group-hover:scale-110 transition-transform">
                            <MosqueIcon size={28} />
                        </div>
                        <div className="flex flex-col">
                            <span
                                dir="rtl"
                                className={`text-lg font-bold leading-none mb-1 font-arabic ${scrolled ? 'text-emerald-900' : 'text-white'
                                    }`}
                            >
                                {MADRASA_NAME.arabic}
                            </span>
                            <span className={`text-[10px] uppercase font-bold tracking-[0.1em] ${scrolled ? 'text-slate-500' : 'text-emerald-100'
                                }`}>
                                {MADRASA_NAME.english}
                            </span>
                        </div>
                    </Link>

                    <div className="hidden lg:flex space-x-6 items-center">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.id}
                                href={link.id}
                                className={`text-xs font-bold uppercase tracking-widest transition-all duration-200 hover:text-amber-500 relative group ${pathname === link.id
                                        ? (scrolled ? 'text-emerald-900 font-black' : 'text-white font-black')
                                        : (scrolled ? 'text-slate-800' : 'text-white/90')
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full ${pathname === link.id ? 'w-full' : ''
                                    }`} />
                            </Link>
                        ))}
                        <button className="bg-amber-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg hover:bg-emerald-800 transition-all flex items-center gap-2">
                            <PhoneCall size={14} /> {CONTACT_INFO.phonePrimary}
                        </button>
                    </div>

                    <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-emerald-900' : 'text-white'}`}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-2xl transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
                }`}>
                <div className="px-6 py-8 space-y-4">
                    <div className="pb-4 mb-4 border-b border-slate-100">
                        <p className="text-emerald-900 font-bold mb-1 font-arabic text-xl" dir="rtl">{MADRASA_NAME.arabic}</p>
                        <p className="text-slate-500 text-[10px] font-bold uppercase">{MADRASA_NAME.bangla}</p>
                    </div>
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.id}
                            href={link.id}
                            onClick={() => setIsOpen(false)}
                            className={`block w-full p-4 rounded-2xl text-sm font-bold uppercase tracking-widest ${pathname === link.id ? 'bg-emerald-900 text-white' : 'bg-slate-50 text-slate-700'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-4">
                        <a href={`tel:${CONTACT_INFO.phonePrimary}`} className="w-full bg-amber-500 text-white p-4 rounded-2xl flex items-center justify-center gap-3 font-bold">
                            <PhoneCall size={18} /> Call Office
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};