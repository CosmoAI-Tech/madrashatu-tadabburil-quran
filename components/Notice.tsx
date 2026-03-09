"use client";
import React, { useState } from 'react';
import { SectionTitle } from './SharedUI';
import { NOTICES, NoticeItem } from '@/data/lib';
import { X, Bell, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Notice = () => {
    // We use 'NoticeItem' here which refers to the interface in lib.ts
    const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);

    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-4xl mx-auto px-4">
                <SectionTitle subtitle="Updates" title="Notice Board" />
                <div className="space-y-4">
                    {NOTICES.map((n) => (
                        <div
                            key={n.id}
                            onClick={() => setSelectedNotice(n)}
                            className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-6 cursor-pointer hover:border-emerald-500 transition-all group"
                        >
                            <div className="w-20 h-20 bg-emerald-900 rounded-2xl flex flex-col items-center justify-center text-white flex-shrink-0">
                                <span className="text-2xl font-black">{n.date}</span>
                                <span className="text-xs font-bold">{n.month}</span>
                            </div>
                            <div className="flex-1">
                                <span className="text-emerald-600 text-[10px] font-black uppercase tracking-widest">{n.tag}</span>
                                <h4 className="text-xl font-bold text-slate-900 group-hover:text-emerald-900">{n.title}</h4>
                            </div>
                            <ChevronRight className="text-slate-300 group-hover:text-emerald-500" />
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedNotice && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedNotice(null)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative bg-white rounded-[3rem] shadow-2xl w-full max-w-lg overflow-hidden"
                        >
                            <div className="p-8 bg-emerald-900 text-white flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <Bell className="text-amber-400" />
                                    <h3 className="font-bold">Notice Details</h3>
                                </div>
                                <button onClick={() => setSelectedNotice(null)} className="p-2 hover:bg-white/10 rounded-full">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="p-10">
                                <h2 className="text-2xl font-bold text-slate-900 mb-4 font-serif">{selectedNotice.title}</h2>
                                <p className="text-slate-600 leading-relaxed text-lg">{selectedNotice.content}</p>
                                <div className="mt-8 pt-6 border-t flex justify-between text-slate-400 text-sm">
                                    <span>Date: {selectedNotice.date} {selectedNotice.month}, 2024</span>
                                    <button onClick={() => setSelectedNotice(null)} className="text-emerald-900 font-bold underline">Close</button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};