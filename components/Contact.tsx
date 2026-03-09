"use client";
import React from 'react';
import { SectionTitle } from './SharedUI';
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, MADRASA_NAME } from '@/data/lib';

export const Contact = () => {
    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <SectionTitle subtitle="Get in Touch" title="Connect with Our Office" />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-emerald-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold mb-4 font-serif">Office Info</h3>
                                <p className="text-emerald-200 text-sm mb-8">{MADRASA_NAME.bangla}</p>

                                <div className="space-y-8">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 transition-colors">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-amber-500 text-xs uppercase mb-1">Our Address</h5>
                                            <p className="text-sm text-white/90 leading-relaxed">{CONTACT_INFO.address}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 transition-colors">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-amber-500 text-xs uppercase mb-1">Phone Numbers</h5>
                                            <p className="text-sm text-white/90 font-bold">{CONTACT_INFO.phonePrimary}</p>
                                            <p className="text-sm text-white/90 font-bold">{CONTACT_INFO.phoneSecondary}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 transition-colors">
                                            <Mail size={20} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-amber-500 text-xs uppercase mb-1">Email</h5>
                                            <p className="text-sm text-white/90">{CONTACT_INFO.email}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                        </div>

                        <a
                            href={`https://wa.me/${CONTACT_INFO.phonePrimary}`}
                            className="flex items-center justify-between p-6 bg-emerald-50 border border-emerald-100 rounded-[2rem] hover:bg-emerald-100 transition-colors group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white">
                                    <MessageCircle size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-emerald-900">WhatsApp Us</h4>
                                    <p className="text-xs text-emerald-600 font-bold">Quick Admission Support</p>
                                </div>
                            </div>
                            <ArrowUpRight className="text-emerald-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>

                    <div className="lg:col-span-2 bg-white p-10 md:p-14 rounded-[3.5rem] shadow-sm border border-slate-100">
                        <h3 className="text-3xl font-bold mb-4 text-slate-900 font-serif">Admission & Query</h3>
                        <p className="text-slate-500 mb-10">Have questions about our digital curriculum? Send us a message and our counselor will get back to you.</p>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                    <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all" placeholder="Enter name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                    <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all" placeholder="Enter email" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Message</label>
                                <textarea rows={6} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all resize-none" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="button" className="w-full py-5 bg-emerald-900 text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-900 transition-colors shadow-2xl active:scale-[0.98]">
                                <Send size={20} /> Send Inquiry
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};