"use client";
import React from 'react';
import { SectionTitle } from './SharedUI';
import { DEPARTMENTS } from '@/data/lib';
import { BookOpen, GraduationCap, Globe, Users, MonitorCheck } from 'lucide-react';

const icons: { [key: string]: any } = {
    Book: BookOpen,
    GraduationCap: GraduationCap,
    Globe: Globe,
    Users: Users
};

export const Academics = () => {
    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle subtitle="Unique Methodology" title="Academic Excellence" />

                {/* Special Highlight Section */}
                <div className="mb-20 bg-emerald-900 rounded-[3rem] p-10 md:p-16 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-3xl font-bold mb-6 font-serif">First-of-its-Kind Digital Quran Learning</h3>
                        <p className="text-emerald-100 leading-relaxed mb-8">
                            We bridge the gap between Hifz and understanding. By utilizing visual projectors,
                            students correlate Arabic text with immediate visual meanings, leading to
                            retaining 60% translation capability by the time they reach 20 Para.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-3"><MonitorCheck className="text-amber-400" /> Projector-based Daily Lessons</li>
                            <li className="flex gap-3"><MonitorCheck className="text-amber-400" /> Digital Translation Drills</li>
                            <li className="flex gap-3"><MonitorCheck className="text-amber-400" /> Magic Accelerated Techniques</li>
                        </ul>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                        <div className="text-center">
                            <span className="text-amber-400 font-black text-6xl">4 YEARS</span>
                            <p className="mt-2 text-xl font-medium">Saved per Alim course student</p>
                            <p className="mt-4 text-sm text-emerald-200">Our intensive Madani Nisab covers Class 10 (Kafia) levels in just 2 years with higher comprehension rates.</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {DEPARTMENTS.map((dept, i) => {
                        const IconComponent = icons[dept.icon];
                        return (
                            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-900 mb-6 group-hover:bg-emerald-900 group-hover:text-white transition-colors">
                                    <IconComponent size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4 font-serif">{dept.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{dept.desc}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};