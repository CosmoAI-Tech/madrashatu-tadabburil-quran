export const MADRASA_NAME = {
    arabic: "مَدْرَسَةُ تَدَبُّرِ الْقُرْآنِ",
    bangla: "মাদরাসাতু তাদাব্বুরিল কুরআন",
    english: "Madrasatu Tadabburil Qur'an"
};

export const CONTACT_INFO = {
    address: "৯৫৮ পূর্ব বাড্ডা, পোস্ট অফিস রোড, ঢাকা-১২১২",
    phonePrimary: "01731321420",
    phoneSecondary: "01933852144",
    email: "info@tadabburilquran.edu"
};

export const NAV_LINKS = [
    { name: 'Home', id: '/' },
    { name: 'About', id: '/about' },
    { name: 'Academics', id: '/academics' },
    { name: 'Admission', id: '/admission' },
    { name: 'Teachers', id: '/teachers' },
    { name: 'Notice', id: '/notice' },
    { name: 'Contact', id: '/contact' },
];

// --- VIDEO DATA ---
export interface VideoItem {
    id: number;
    title: string;
    description: string;
    youtubeId: string;
    thumbnail: string;
}

export const VIDEOS: VideoItem[] = [
    {
        id: 1,
        title: "Digital Hifz Methodology",
        description: "Experience our unique projector-based Quranic memorization technique.",
        youtubeId: "dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800"
    },
    {
        id: 2,
        title: "Principal's Message",
        description: "Maulana Bashirullah Qasemi on the importance of Tadabbur.",
        youtubeId: "dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?q=80&w=800"
    },
    {
        id: 3,
        title: "Magic Technique Tutorial",
        description: "A demonstration of how students understand 60% of Quran translation.",
        youtubeId: "dQw4w9WgXcQ",
        thumbnail: "https://images.unsplash.com/photo-1523240715639-99a2f057b0ee?q=80&w=800"
    }
];

// --- TEACHER DATA ---
export interface Teacher {
    id: number;
    name: string;
    role: string;
    edu: string;
    bio: string;
    expert: string[];
    image: string;
    phone: string;
}

export const TEACHERS: Teacher[] = [
    {
        id: 1,
        name: "Maulana Bashirullah Qasemi",
        role: "Principal",
        edu: "Senior Islamic Scholar",
        bio: "Visionary leader and pioneer of digital Quranic education. Developer of the 'Magic Technique'.",
        expert: ["Tafseer", "Arabic Linguistics", "Digital Pedagogy"],
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
        phone: CONTACT_INFO.phonePrimary
    },
    {
        id: 2,
        name: "Ustadh Abu Rayhan",
        role: "Hifz Coordinator",
        edu: "Hafez-e-Quran",
        bio: "Specialist in visual-aid Hifz coaching and Tajweed mastery.",
        expert: ["Hifz", "Tajweed", "Visual Learning"],
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200",
        phone: CONTACT_INFO.phoneSecondary
    }
];

// --- NOTICE DATA ---
export interface NoticeItem {
    id: number;
    date: string;
    month: string;
    title: string;
    tag: string;
    content: string;
}

export const NOTICES: NoticeItem[] = [
    {
        id: 1,
        date: '25',
        month: 'OCT',
        title: `Admission Open 2024-25: ${MADRASA_NAME.english}`,
        tag: 'Admission',
        content: 'Admission is now open for Hifz and Madani Nisab using modern digital tools.'
    }
];

// --- ACADEMIC DATA ---
export const DEPARTMENTS = [
    {
        title: "Digital Nazira & Hifz",
        desc: "Memorization using computers and projectors—a first in Bangladesh.",
        icon: "Book"
    },
    {
        title: "Madani Nisab (Accelerated)",
        desc: "Reaching Class 10 (Kafia) level in just 2 years with 60% translation understanding.",
        icon: "GraduationCap"
    }
];