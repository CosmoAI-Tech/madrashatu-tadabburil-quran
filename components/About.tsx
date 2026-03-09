"use client";
import React from 'react';
import { SectionTitle } from './SharedUI';
import { Monitor, Cpu, Clock, CheckCircle } from 'lucide-react';

export const About = () => {
    const highlights = [
        { icon: <Cpu />, text: "First Digital Madrasha in Bangladesh" },
        { icon: <Monitor />, text: "Computer & Projector Based Lessons" },
        { icon: <Clock />, text: "Saves 4 Years of Study Time" },
        { icon: <CheckCircle />, text: "60% Quran Understanding Guarantee" },
    ];

    return (
        <div className="pt-32 pb-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-emerald-100 rounded-[3rem] -rotate-3 scale-105"></div>
                        <img
                            src="https://images.unsplash.com/photo-1577891776191-c244793269b6?q=80&w=1200"
                            className="relative rounded-[3rem] shadow-2xl border-8 border-white object-cover h-[500px] w-full"
                            alt="Digital Class"
                        />
                    </div>
                    <div>
                        <SectionTitle subtitle="About Us" title="Madrashatu Tadabburil Quran" centered={false} />
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Located at 58 East Badda, Dhaka, we are a pioneering institution
                            dedicated to modernizing Islamic education. Under the direction of
                            <strong> Maulana Bashirullah Qasemi</strong>, we utilize "Magic Techniques"
                            to teach the Quran.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                            {highlights.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                                    <div className="text-emerald-700">{item.icon}</div>
                                    <span className="font-bold text-slate-800 text-sm">{item.text}</span>
                                </div>
                            ))}
                        </div>
                        <div className="p-8 bg-emerald-900 rounded-[2.5rem] text-white shadow-xl">
                            <h4 className="text-xl font-bold mb-4 font-serif">Why Choose Us?</h4>
                            <p className="text-emerald-100/80 text-sm leading-relaxed italic">
                                "Our unique method ensures that students don't just memorize words,
                                but understand the soul of the Quran. By the time they reach 20 Para,
                                they are competent in understanding the Arabic language."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};