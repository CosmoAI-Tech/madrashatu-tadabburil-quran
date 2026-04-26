"use client";
import React, { useState } from 'react';
import { SectionTitle } from './SharedUI';
import { VIDEOS, VideoItem } from '@/data/lib';
import { Play, X, Youtube } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const VideoSection = () => {
    const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle
                    subtitle="Visual Learning"
                    title="Our Digital Classroom in Action"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {VIDEOS.map((video) => (
                        <motion.div
                            key={video.id}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 group cursor-pointer"
                            onClick={() => setActiveVideo(video)}
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-emerald-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-amber-500 text-white p-5 rounded-full shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                                        <Play size={32} fill="currentColor" />
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4">
                                    <span className="bg-emerald-900 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                        <Youtube size={12} /> Lesson Video
                                    </span>
                                </div>
                            </div>
                            <div className="p-8 text-center md:text-left">
                                <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif group-hover:text-emerald-900 transition-colors">{video.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{video.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {activeVideo && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveVideo(null)} className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl">
                            <button onClick={() => setActiveVideo(null)} className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full"><X size={24} /></button>
                            <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`} title={activeVideo.title} frameBorder="0" allowFullScreen></iframe>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};