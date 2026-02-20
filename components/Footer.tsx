import React from 'react';
import { Facebook, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative bg-[#05070a] text-white pt-20 pb-10 border-t border-white/5 overflow-hidden">
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #ffffff 10px, #ffffff 11px)'
                }}
            />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="flex justify-center gap-10 mb-14">
                    <a href="https://www.facebook.com/share/185uvieTtA/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-500 hover:scale-110 transition-all duration-300">
                        <Facebook strokeWidth={1.5} size={28} />
                    </a>
                    <a href="https://www.instagram.com/urba.events?igsh=ZDFvaWl0ZGliYjVw&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-500 hover:scale-110 transition-all duration-300">
                        <Instagram strokeWidth={1.5} size={28} />
                    </a>
                    <a href="mailto:contact@urbagroupe.ma" className="text-gray-500 hover:text-white hover:scale-110 transition-all duration-300">
                        <Mail strokeWidth={1.5} size={28} />
                    </a>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

                <div className="flex flex-col lg:flex-row items-center justify-center relative w-full gap-8 lg:gap-0">
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left">

                        <div className="flex flex-col items-center md:items-start select-none group cursor-pointer">
                            <img
                                src="/img/image.png"
                                alt="URBA EVENTS INTERNATIONAL Logo"
                                className="w-28 md:w-36 h-auto opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </div>

                        <div className="hidden md:block w-px h-12 bg-white/10" />

                        <div className="flex flex-col gap-2 text-xs md:text-sm text-gray-500 font-medium tracking-wide">
                            <p className="opacity-80">© 2026 10KM INTERNATIONAL BY WECASABLANCA. TOUS DROITS RÉSERVÉS.</p>
                            <p>
                                DESIGNED & DEVELOPED BY{' '}
                                <a href="https://urbagroupe.ma" target="_blank" rel="noopener noreferrer" className="text-white font-bold tracking-widest hover:text-blue-400 transition-colors duration-300">
                                    URBA EVENTS INTERNATIONAL
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;