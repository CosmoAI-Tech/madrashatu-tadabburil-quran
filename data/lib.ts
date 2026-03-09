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
        bio: "Visionary leader and pioneer of digital Quranic education. Developer of the 'Magic Technique' for Quranic translation.",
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

// Renamed from 'Notice' to 'NoticeItem' to avoid naming collisions with the Component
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
        content: 'Admission is now open for Hifz and Madani Nisab. We use projectors to teach translation from the very beginning of the Hifz journey.'
    },
    {
        id: 2,
        date: '20',
        month: 'OCT',
        title: 'Quran Translation Guarantee Workshop',
        tag: 'Academic',
        content: 'Special workshop ensuring 60% understanding of the Quran for students who have reached 20 Para Hifz.'
    }
];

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
    },
    {
        title: "Tafseer & Research",
        desc: "Deep research into Quranic meanings and classical Arabic linguistics.",
        icon: "Globe"
    },
    {
        title: "Language Mastery",
        desc: "Intensive training in Fusha Arabic followed by English proficiency.",
        icon: "Users"
    }
];