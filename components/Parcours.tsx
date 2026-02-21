"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

const Parcours = () => {
    // Les repères du parcours avec alignement ajusté pour le responsive
    const landmarks = [
        { id: 1, name: "DÉPART: Twin Center", x: 700, y: 380, delay: 0.2, align: "start" },
        { id: 2, name: "Mosquée Hassan II", x: 450, y: 80, delay: 1.2, align: "middle" },
        { id: 3, name: "La Corniche", x: 150, y: 180, delay: 1.8, align: "end" },
        { id: 4, name: "Quartier d'Anfa", x: 300, y: 350, delay: 2.4, align: "end" },
    ];

    const realRoutePath = "M 700 380 L 650 330 L 580 260 L 450 80 L 250 120 L 150 180 L 180 280 L 300 350 L 450 400 L 580 360 Z";

    return (
        <section className="relative min-h-screen bg-[#070707] text-white py-20 md:py-32 px-4 md:px-12 overflow-hidden flex flex-col justify-center border-t border-white/5">

            {/* Background Grille GPS Technique */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]"
                style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }}
            />
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-screen"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            {/* HEADER SECTION */}
            <div className="flex flex-col md:flex-row justify-between items-start w-full max-w-7xl mx-auto relative z-20 mb-16 md:mb-0">
                <div className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-6 md:mb-0 flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/5 w-fit">
                    <Navigation size={14} className="text-red-600" />
                    Le Tracé Officiel
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20, filter: "blur(5px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-xl text-xs md:text-sm text-gray-400 leading-relaxed uppercase font-bold tracking-wide"
                >
                    <span className="text-red-600 mr-2 text-base">✕</span>
                    Un parcours urbain et emblématique. Le départ se fait sous l'ombre du Twin Center (Bd Zerktouni).
                    Nous traverserons le Bd d'Anfa pour plonger vers la majestueuse Mosquée Hassan II via Moulay Youssef.
                    Après avoir épousé la brise de l'océan sur la Corniche, le retour se fera par les avenues d'Anfa Supérieur.
                    <span className="text-white ml-1">Nous courons pour le rythme de la ville blanche.</span>
                </motion.div>
            </div>

            {/* L'ÉLÉMENT CENTRAL (SVG + GIANT TEXT) */}
            <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center py-20 md:py-40 my-10">

                {/* ANIMATION IN-TO-OUT (Scale + Blur) dyal 10 KM */}
                <motion.h2
                    initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // Courbe d'animation Apple-like
                    className="text-[140px] tracking-normal sm:text-[180px] md:text-[250px] lg:text-[340px] font-['Anton'] text-[#111111] leading-none select-none z-0 tracking-tighter"
                >
                    10 KM
                </motion.h2>

                {/* SVG MAP */}
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-2">
                    <svg viewBox="0 0 900 450" className="w-full h-auto max-w-5xl overflow-visible">

                        {/* 1. Ghost Track (Khet gris ghame9 wral l'khet l'7mer) */}
                        <path
                            d={realRoutePath}
                            fill="transparent"
                            stroke="#222222"
                            strokeWidth="5"
                            strokeLinejoin="miter"
                            strokeLinecap="square"
                        />

                        {/* 2. Animated Red Track avec Glow effect */}
                        <motion.path
                            d={realRoutePath}
                            fill="transparent"
                            stroke="#dc2626"
                            strokeWidth="5"
                            strokeLinejoin="miter"
                            strokeLinecap="square"
                            style={{ filter: 'drop-shadow(0px 0px 10px rgba(220, 38, 38, 0.6))' }}
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true, margin: "-150px" }}
                            transition={{ duration: 3.5, ease: "easeInOut" }}
                        />

                        {/* 3. Landmarks (Points & Textes) */}
                        {landmarks.map((point) => (
                            <g key={point.id}>
                                {/* Point central */}
                                <motion.circle
                                    cx={point.x} cy={point.y} r="6" fill="#dc2626"
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: point.delay, duration: 0.5, type: "spring", bounce: 0.5 }}
                                />
                                {/* Effet de Pulsation (Radar) */}
                                <motion.circle
                                    cx={point.x} cy={point.y} r="16" fill="transparent" stroke="rgba(220,38,38,0.4)" strokeWidth="2"
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1.5, opacity: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: point.delay + 0.2, duration: 1.5, repeat: Infinity }}
                                />
                                {/* Texte */}
                                <motion.text
                                    x={point.x} y={point.y - 20} fill="white" fontSize="14" fontWeight="bold" textAnchor={point.align as "start" | "middle" | "end"}
                                    className="font-sans tracking-widest uppercase drop-shadow-lg"
                                    initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    viewport={{ once: true }}
                                    transition={{ delay: point.delay + 0.3, duration: 0.6 }}
                                >
                                    {point.name}
                                </motion.text>
                            </g>
                        ))}
                    </svg>
                </div>

                {/* MICRO-COPY TEXTS */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="absolute left-4 md:left-0 bottom-[-20px] md:bottom-10 text-[9px] md:text-xs text-gray-500 font-bold uppercase tracking-[0.2em] max-w-[180px] md:max-w-[220px]"
                >
                    Ensemble, nous transformons<br />les kilomètres en souvenirs.
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="absolute right-4 md:right-0 bottom-[-50px] md:bottom-10 text-[9px] md:text-xs text-gray-500 font-bold uppercase tracking-[0.2em] text-right max-w-[180px] md:max-w-[220px]"
                >
                    Et les rues de Casablanca en<br />histoires éternelles.
                </motion.div>
            </div>

            {/* GRAND TITRE FIN DE SECTION (In-to-out reveal) */}
            <div className="w-full max-w-7xl mx-auto relative z-20 mt-32 md:mt-24">
                <motion.h3
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-5xl tracking-normal sm:text-7xl md:text-8xl lg:text-[110px] font-black uppercase text-white leading-[0.85] font-['Anton'] tracking-tight"
                >
                    WE RUN CASA — <br />
                    <span className="text-transparent tracking-normal bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-300 relative inline-block">
                        FROM START TO FINISH.
                        {/* Ligne de soulignement design */}
                        <motion.span
                            initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 1 }}
                            className="absolute -bottom-2 md:-bottom-4 left-0 h-1 md:h-2 bg-gradient-to-r from-blue-500 to-cyan-400"
                        />
                    </span>
                </motion.h3>
            </div>
        </section>
    );
};

export default Parcours;