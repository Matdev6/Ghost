"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 border-b border-purple-700/20 ${scrolled
                    ? "backdrop-blur-xl bg-[#0a0012]/80 shadow-[0_0_25px_rgba(187,0,255,0.25)]"
                    : "bg-transparent"
                }`}
        >
            <div className="w-4/5 mx-auto h-20 flex justify-between items-center px-6">
                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center gap-3 hover:opacity-90 transition"
                    aria-label="Página inicial"
                >
                    <img
                        src="/ghost.png"
                        alt="Logo Ghost Lab"
                        className="w-14 h-14 rounded-xl object-cover shadow-[0_0_25px_rgba(187,0,255,0.6)]"
                    />
                    <div className="flex flex-col leading-tight">
                        <span className="hidden md:block text-xl font-bold text-white tracking-wide">
                            Ghost<span className="text-[#BB00FF]">Lab</span>
                        </span>
                        <span className="hidden md:block text-xs text-neutral-400 tracking-widest">
                            Beats & Production Studio
                        </span>
                    </div>
                </a>

                {/* Navegação desktop */}
                <nav className="hidden md:flex" aria-label="Navegação principal">
                    <ul className="flex gap-10 text-base font-medium">
                        {[
                            { label: "Beats", href: "#beats" },
                            { label: "Estilos", href: "#generos" },
                            { label: "Informações", href: "#info" },
                            { label: "Social", href: "#social" },
                        ].map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="relative text-neutral-200 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#BB00FF] after:left-0 after:bottom-0 after:transition-all after:duration-300 hover:after:w-full hover:text-[#BB00FF]"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Botão login desktop */}
                <a
                    href="/login"
                    className="hidden md:inline-block bg-[#BB00FF] hover:bg-[#9b00e6] transition text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-[0_0_15px_rgba(187,0,255,0.4)]"
                >
                    Entrar
                </a>

                {/* Menu mobile */}
                <div className="md:hidden flex items-center">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white focus:outline-none"
                        aria-label="Abrir menu"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Menu mobile dropdown */}
            <nav
                className={`md:hidden bg-[#0a0012]/95 backdrop-blur-md border-t border-purple-800/30 w-full absolute top-20 left-0 transition-all duration-500 ${isOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
            >
                <ul className="flex flex-col gap-4 px-6 py-4 text-white font-medium">
                    {[
                        { label: "Beats", href: "#beats" },
                        { label: "Estilos e Gêneros", href: "#generos" },
                        { label: "Informações", href: "#info" },
                        { label: "Social", href: "#social" },
                    ].map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                className="hover:text-[#BB00FF] transition"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="/login"
                            className="block bg-[#BB00FF] hover:bg-[#9b00e6] transition text-white px-4 py-2 rounded-md text-sm font-semibold text-center shadow-[0_0_15px_rgba(187,0,255,0.4)]"
                            onClick={() => setIsOpen(false)}
                        >
                            Entrar
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
