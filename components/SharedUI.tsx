import React from 'react';

export const SectionTitle = ({ title, subtitle, centered = true }: { title: string, subtitle: string, centered?: boolean }) => (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
        <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-sm block mb-3 font-sans">
            {subtitle}
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 relative inline-block font-serif">
            {title}
            <div className={`absolute -bottom-4 ${centered ? 'left-1/2 -translate-x-1/2' : 'left-0'} w-16 h-1 bg-amber-500 rounded-full`} />
        </h2>
    </div>
);