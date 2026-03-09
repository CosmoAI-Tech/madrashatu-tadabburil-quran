"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { MosqueIcon } from './CustomIcon';
import { NAV_LINKS } from '@/data/lib';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center">
                        <div className="w-10 h-10 bg-emerald-900 rounded-full flex items-center justify-center text-white mr-3 shadow-lg">
                            <MosqueIcon size={24} />
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-xl font-bold tracking-tight leading-none ${scrolled ? 'text-emerald-900' : 'text-white'}`}>DARUL HIKMAH</span>
                            <p className={`text-[10px] uppercase tracking-[0.2em] font-medium mt-1 font-sans ${scrolled ? 'text-slate-500' : 'text-emerald-100'}`}>Academy</p>
                        </div>
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.id}
                                href={link.id}
                                className={`text-sm font-medium font-sans transition-all hover:text-amber-600 ${pathname === link.id ? (scrolled ? 'text-emerald-900 font-bold' : 'text-white font-bold') : (scrolled ? 'text-slate-800' : 'text-white/90')}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-emerald-900' : 'text-white'}`}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-xl p-4 space-y-2">
                    {NAV_LINKS.map(link => (
                        <Link key={link.id} href={link.id} onClick={() => setIsOpen(false)} className="block p-3 text-slate-800 font-medium hover:bg-emerald-50 rounded-xl">
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};