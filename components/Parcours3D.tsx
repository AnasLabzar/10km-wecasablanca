"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Crosshair, Activity, Compass, Zap, MapPin } from 'lucide-react';

const Parcours3D = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const pathLength = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);
    const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 1]);

    // Rotations officielles dyal la Map
    const MAP_ROTATE_X = 65;
    const MAP_ROTATE_Z = -30;

    // Tracé de style urbain m9ad
    const routePath = "M 100 800 L 250 600 L 400 650 L 550 450 L 450 300 L 650 200 L 850 250 L 900 450";

    const steps = [
        { id: 1, title: "DÉPART", subtitle: "TWIN CENTER", desc: "Le top départ sous les deux tours emblématiques.", x: "10%", y: "80%", showAt: 0.1, distance: "0 KM" },
        { id: 2, title: "LIAISON", subtitle: "BD D'ANFA", desc: "Accélération sur les grandes artères urbaines.", x: "40%", y: "65%", showAt: 0.3, distance: "3 KM" },
        { id: 3, title: "CORNICHE", subtitle: "HASSAN II", desc: "La brise marine et le monument majestueux.", x: "55%", y: "45%", showAt: 0.5, distance: "6 KM" },
        { id: 4, title: "RÉSISTANCE", subtitle: "ANFA SUP.", desc: "Les faux plats montants pour tester le cardio.", x: "65%", y: "20%", showAt: 0.7, distance: "8.5 KM" },
        { id: 5, title: "ARRIVÉE", subtitle: "L'APOTHÉOSE", desc: "Le sprint final et la médaille bien méritée.", x: "90%", y: "45%", showAt: 0.9, distance: "10 KM" },
    ];

    return (
        <section ref={containerRef} className="relative min-h-[400vh] bg-[#02040a] text-white">

            {/* --- L'INTERFACE HUD (Tech Overlay) --- */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 flex flex-col justify-between p-4 md:p-8">
                <div className="flex justify-between items-start opacity-80">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-[#00e5ff] bg-blue-900/20 px-3 py-1.5 rounded-sm border border-blue-500/30 backdrop-blur-sm">
                            <Crosshair size={16} className="animate-[spin_4s_linear_infinite]" />
                            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em]">SYS_NAV: ACTIVE</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400">
                            <Compass size={14} />
                            <span className="font-mono text-[10px] tracking-widest">CASA // MAROC</span>
                        </div>
                    </div>
                    <div className="text-right font-mono text-[10px] md:text-xs tracking-[0.1em] text-[#ef7b45] bg-[#ef7b45]/10 px-3 py-1.5 border border-[#ef7b45]/20 rounded-sm">
                        <p>ELEVATION: +24M</p>
                        <p>WIND: 14 KM/H NW</p>
                    </div>
                </div>

                <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 opacity-0 md:opacity-100 transition-opacity duration-1000">
                    <div className="h-48 w-1.5 bg-white/5 rounded-full relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 w-full bg-gradient-to-b from-[#00e5ff] to-[#ef7b45] rounded-full shadow-[0_0_10px_#ef7b45]"
                            style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                        />
                    </div>
                    <span className="font-['Anton'] tracking-widest text-gray-500 rotate-180 text-sm" style={{ writingMode: 'vertical-rl' }}>
                        DISTANCE
                    </span>
                </div>

                <div className="flex justify-between items-end opacity-80">
                    <div className="flex items-center gap-3">
                        <Activity size={24} className="text-[#00e5ff]" />
                        <div className="flex flex-col font-mono text-[10px]">
                            <span className="text-gray-400">HEART RATE P/M</span>
                            <span className="text-white text-sm">165 BPM</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <Zap size={16} className="text-[#ef7b45]" />
                        <span className="font-mono text-[10px] tracking-widest uppercase text-gray-400">10KM_INTL_DATA</span>
                    </div>
                </div>
            </div>

            {/* --- LA SCÈNE 3D --- */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center perspective-[2000px] bg-[radial-gradient(circle_at_center,#0a1128_0%,#02040a_100%)]">

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 0.05, scale: 1 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none w-full text-center"
                >
                    <h2 className="text-[120px] md:text-[250px] font-black text-white font-['Anton'] tracking-tighter leading-none">
                        PROCESS
                    </h2>
                </motion.div>

                {/* LE PLATEAU ISOMÉTRIQUE */}
                <motion.div
                    className="relative w-[180vw] h-[180vh] md:w-[130vw] md:h-[130vh] transform-style-preserve-3d flex items-center justify-center z-10"
                    style={{
                        rotateX: MAP_ROTATE_X,
                        rotateZ: MAP_ROTATE_Z,
                        scale: mapScale,
                    }}
                >
                    {/* Grille de fond */}
                    <div className="absolute inset-0 rounded-[100px] border border-blue-500/20 bg-[#050b14]/80 shadow-[0_0_100px_rgba(0,229,255,0.15)] overflow-hidden">
                        <div className="absolute inset-[-50%] opacity-20"
                            style={{
                                backgroundImage: `linear-gradient(rgba(0, 229, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.4) 1px, transparent 1px)`,
                                backgroundSize: '50px 50px'
                            }}
                        />
                    </div>

                    {/* SVG Tracé */}
                    <div className="absolute inset-0 w-full h-full pointer-events-none">
                        <svg viewBox="0 0 1000 1000" className="w-full h-full overflow-visible drop-shadow-[0_0_15px_rgba(239,123,69,0.5)]">
                            <path d="M 0 500 L 1000 300 M 200 0 L 600 1000 M 800 0 L 400 1000" stroke="rgba(0, 229, 255, 0.1)" strokeWidth="2" fill="none" />
                            <path d={routePath} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="square" strokeLinejoin="miter" />

                            <motion.path
                                d={routePath}
                                fill="transparent"
                                stroke="#ef7b45"
                                strokeWidth="8"
                                strokeLinecap="square"
                                strokeLinejoin="miter"
                                style={{ pathLength }}
                                className="drop-shadow-[0_0_15px_#ef7b45]"
                            />
                        </svg>

                        {/* LES POPUPS 3D RÉELS (L'Astuce Mathématique Parfaite) */}
                        {steps.map((step) => {
                            const showStart = step.showAt - 0.1;
                            const showEnd = step.showAt;

                            const opacity = useTransform(scrollYProgress, [showStart, showEnd], [0, 1]);
                            const scale = useTransform(scrollYProgress, [showStart, showEnd], [0, 1]);

                            return (
                                <div key={step.id} className="absolute w-0 h-0" style={{ left: step.x, top: step.y }}>

                                    {/* Le Point rouge sur la carte 2D */}
                                    <div className="absolute left-0 top-0 w-4 h-4 bg-[#ef7b45] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_#ef7b45]" />
                                    <div className="absolute left-0 top-0 w-16 h-16 bg-[#ef7b45]/30 rounded-full blur-md -translate-x-1/2 -translate-y-1/2 animate-pulse" />

                                    {/* ⚠️ LA MAGIE 3D : On force CSS pur à faire la counter-rotation dans l'ordre EXACT ⚠️ */}
                                    <div
                                        className="absolute bottom-0 left-0 flex flex-col items-center origin-bottom transform-style-preserve-3d"
                                        style={{
                                            // On annule Z d'abord, puis on annule X. Hadchi kikhli l'carte dima face l'utilisateur!
                                            transform: `rotateZ(${-MAP_ROTATE_Z}deg) rotateX(${-MAP_ROTATE_X}deg)`
                                        }}
                                    >
                                        <motion.div
                                            style={{ opacity, scale }}
                                            className="flex flex-col items-center pb-2" // pb-2 hia l'espace bin l'carte w l'ard
                                        >
                                            {/* Le "Bâton" (Hologram stem) li mlesseq l'carte b l'ard */}
                                            <div className="absolute bottom-0 w-0.5 h-32 bg-gradient-to-t from-[#ef7b45] to-transparent shadow-[0_0_10px_#ef7b45]" />

                                            {/* LA CARTE (Design Premium UI/UX) */}
                                            <div className="relative mb-32 z-10 w-[240px] md:w-[280px]">

                                                {/* Header Badge */}
                                                <div className="flex items-center gap-3 bg-[#0a1128]/95 border border-blue-500/50 p-2 rounded-t-2xl backdrop-blur-xl shadow-2xl">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ef7b45] to-red-600 text-white flex items-center justify-center font-black text-sm shadow-[0_0_15px_rgba(239,123,69,0.8)] border-2 border-white/10">
                                                        {step.id}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-['Anton'] tracking-widest text-white text-lg leading-none">
                                                            {step.title}
                                                        </span>
                                                        <span className="text-[#00e5ff] text-[9px] font-mono tracking-wider">
                                                            {step.distance}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Body de la carte */}
                                                <div className="bg-[#050b14]/90 border-x border-b border-blue-500/30 p-4 rounded-b-2xl backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                                                    <p className="text-gray-400 text-[9px] md:text-[10px] font-black tracking-[0.2em] uppercase mb-1 flex items-center gap-1">
                                                        <MapPin size={10} className="text-[#ef7b45]" />
                                                        {step.subtitle}
                                                    </p>
                                                    <p className="text-xs font-medium leading-relaxed text-gray-200 mt-2">
                                                        {step.desc}
                                                    </p>
                                                </div>

                                                {/* Le petit triangle sous la carte */}
                                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-t-[8px] border-t-blue-500/30 border-r-[8px] border-r-transparent" />
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Fade au fond */}
                <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[#02040a] to-transparent pointer-events-none z-40" />
            </div>
        </section>
    );
};

export default Parcours3D;