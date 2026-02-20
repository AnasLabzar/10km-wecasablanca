"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ArrowRight, Ticket, ChevronDown } from 'lucide-react';

const Hero = () => {
    const calculateTimeLeft = () => {
        const difference = +new Date('2026-05-17T08:30:00') - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                Jours: Math.floor(difference / (1000 * 60 * 60 * 24)),
                Heures: Math.floor((difference / (1000 * 60 * 60)) % 24),
                Minutes: Math.floor((difference / 1000 / 60) % 60),
                Secondes: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    if (!mounted) return null;

    return (
        <section className="relative min-h-screen flex items-center justify-center p-4 sm:p-8 overflow-hidden">

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-black/80 to-gray-900/90 z-10 mix-blend-multiply" />
                <img
                    src="/hero-bg.jpg"
                    alt="10KM Casablanca Background"
                    className="w-full h-full object-cover object-center transform scale-105"
                />
            </div>

            {/* Ambient Glowing Orbs */}
            <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-64 h-64 md:w-96 md:h-96 bg-blue-600/30 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[10%] right-[20%] w-64 h-64 md:w-96 md:h-96 bg-cyan-400/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            {/* Main Glassmorphism Container */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-20 w-full max-w-5xl overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-10 md:p-14 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] border border-white/10 bg-white/10 backdrop-blur-2xl mt-8 md:mt-0"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />

                {/* Badges Info */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-8 relative z-30"
                >
                    <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-5 py-2.5 md:px-6 rounded-full border border-white/10 text-white text-sm md:text-base font-medium tracking-wide shadow-inner">
                        <Calendar size={18} className="text-blue-300" />
                        <span>Dimanche 17 Mai 2026</span>
                    </div>
                    <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-5 py-2.5 md:px-6 rounded-full border border-white/10 text-white text-sm md:text-base font-medium tracking-wide shadow-inner">
                        <MapPin size={18} className="text-blue-300" />
                        <span>Départ: Bd Al Massira</span>
                    </div>
                </motion.div>

                {/* LE NOUVEAU LOGO OFFICIEL 10KM */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="relative z-30 flex justify-center mb-10 md:mb-14"
                >
                    {/* Daw khfif wral logo bach yban mzyan */}
                    <div className="absolute inset-0 bg-blue-400/10 blur-[60px] rounded-full scale-150" />
                    <img
                        src="/img/logo-10km.png"
                        alt="Logo 10KM WeCasablanca"
                        className="relative z-10 w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg h-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                    />
                </motion.div>

                {/* Countdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 max-w-4xl mx-auto mb-10 relative z-30"
                >
                    {Object.keys(timeLeft).length > 0 ? Object.entries(timeLeft).map(([unit, value]) => (
                        <div key={unit} className="group relative bg-black/40 hover:bg-black/50 transition-colors duration-300 backdrop-blur-md border border-white/5 p-4 md:p-6 rounded-2xl flex flex-col items-center shadow-xl">
                            <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white tabular-nums drop-shadow-md">
                                {String(value).padStart(2, '0')}
                            </span>
                            <span className="text-blue-200 text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.2em] font-medium mt-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                {unit}
                            </span>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    )) : <div className="col-span-4 text-white text-2xl md:text-3xl font-bold">L'événement a commencé !</div>}
                </motion.div>

                {/* Bouton d'Action */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="relative z-30 flex justify-center"
                >
                    <a
                        href="https://www.casawe.ma"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden flex items-center justify-center gap-3 bg-blue-600 text-white w-full sm:w-auto px-10 py-4 md:px-14 md:py-5 rounded-full font-bold text-lg md:text-xl transition-all duration-300 hover:scale-105 hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:shadow-[0_0_50px_rgba(37,99,235,0.7)]"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
                        <Ticket size={22} className="relative z-10" />
                        <span className="relative z-10 tracking-wide">S'inscrire Maintenant</span>
                        <ArrowRight size={22} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>

            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer hidden md:flex"
            >
                <span className="text-white text-[10px] font-bold tracking-[0.3em] uppercase mb-2">Découvrir le parcours</span>
                <ChevronDown size={20} className="text-white" />
            </motion.div>

        </section>
    );
};

export default Hero;