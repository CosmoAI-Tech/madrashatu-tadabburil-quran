"use client";
import React, { useState } from 'react';
import { SectionTitle } from './SharedUI';
import { TEACHERS, Teacher as TeacherType } from '@/data/lib';
import { Phone, X, Mail, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Teachers = () => {
    const [selectedTeacher, setSelectedTeacher] = useState<TeacherType | null>(null);

    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle subtitle="Our Mentors" title="Visionary Faculty" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {TEACHERS.map((t) => (
                        <div key={t.id} className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm text-center group hover:shadow-xl transition-all">
                            <div className="relative w-32 h-32 mx-auto mb-6">
                                <img src={t.image} className="rounded-full border-4 border-emerald-50 object-cover w-full h-full" alt={t.name} />
                                <div className="absolute bottom-0 right-0 bg-amber-500 text-white p-1.5 rounded-full border-4 border-white"><ShieldCheck size={14} /></div>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 font-serif">{t.name}</h3>
                            <p className="text-emerald-700 font-bold text-sm uppercase mb-6 tracking-wide">{t.role}</p>
                            <button
                                onClick={() => setSelectedTeacher(t)}
                                className="w-full py-3 bg-emerald-900 text-white rounded-2xl font-bold hover:bg-slate-900 transition-colors flex items-center justify-center gap-2"
                            >
                                <Phone size={16} /> Contact Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedTeacher && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedTeacher(null)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white rounded-[3rem] shadow-2xl w-full max-w-md p-10 text-center">
                            <button onClick={() => setSelectedTeacher(null)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900"><X size={24} /></button>
                            <img src={selectedTeacher.image} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-emerald-50" alt="" />
                            <h3 className="text-2xl font-bold text-slate-900 font-serif">{selectedTeacher.name}</h3>
                            <p className="text-emerald-700 font-bold text-xs uppercase mb-6">{selectedTeacher.role}</p>
                            <div className="space-y-4 text-left">
                                <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                                    <div className="flex items-center gap-3"><Phone className="text-emerald-600" /><span className="font-bold">{selectedTeacher.phone}</span></div>
                                    <a href={`tel:${selectedTeacher.phone}`} className="text-xs font-bold text-emerald-900 underline">Call Now</a>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                                    <Mail className="text-emerald-600" /><span className="text-sm font-medium">principal@tadabburilquran.edu</span>
                                </div>
                            </div>
                            <p className="mt-8 text-slate-500 text-sm leading-relaxed italic">"{selectedTeacher.bio}"</p>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};