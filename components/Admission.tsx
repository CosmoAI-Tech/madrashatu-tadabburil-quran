"use client";
import React from 'react';
import { SectionTitle } from './SharedUI';

export const Admission = () => {
    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-4xl mx-auto px-4">
                <SectionTitle subtitle="Join Us" title="Admission Circular 2024-25" />
                <div
                    className="p-8 md:p-12 shadow-2xl relative overflow-hidden"
                    style={{ backgroundColor: '#064e3b', color: 'white', borderRadius: '3rem' }}
                >
                    <div className="relative z-10">
                        <h3 className="text-3xl font-bold mb-8 font-serif">Register Your Interest</h3>
                        <form className="space-y-6 font-sans">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input className="bg-white/10 border border-white/20 rounded-xl p-4 w-full placeholder:text-emerald-100 outline-none" placeholder="Student Name" />
                                <input className="bg-white/10 border border-white/20 rounded-xl p-4 w-full placeholder:text-emerald-100 outline-none" placeholder="Guardian Phone" />
                            </div>
                            <select className="bg-white/10 border border-white/20 rounded-xl p-4 w-full outline-none text-slate-900">
                                <option value="">Select Program</option>
                                <option value="hifz">Hifz Section</option>
                                <option value="alim">Alim Course</option>
                            </select>
                            <textarea rows={4} className="bg-white/10 border border-white/20 rounded-xl p-4 w-full placeholder:text-emerald-100 outline-none" placeholder="Message"></textarea>
                            <button type="button" className="w-full py-4 bg-amber-500 text-white font-bold rounded-xl text-lg hover:bg-amber-600 transition-all">Submit Application</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};