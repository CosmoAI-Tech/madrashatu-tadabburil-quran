import React from 'react';

export const MosqueIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2 20h20" /><path d="M7 20v-5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5" /><path d="M12 11V7" /><path d="M12 3a3 3 0 0 0-3 3v1h6V6a3 3 0 0 0-3-3Z" />
        <path d="M4 20v-3a1 1 0 0 1 1-1h2" /><path d="M20 20v-3a1 1 0 0 0-1-1h-2" />
    </svg>
);