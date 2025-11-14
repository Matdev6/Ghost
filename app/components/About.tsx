import { motion } from "framer-motion";
import { Mail, Instagram, Youtube, Linkedin, Music, AudioLines, Phone } from "lucide-react";
import { ReactNode } from "react";

type RedesType = {
    icon: ReactNode;
    name: string;
    value: string;
    url: string;
    color: string;
};

const redes: RedesType[] = [
    {
        icon: <Phone className="h-6 w-6" />,
        name: "WhatsApp",
        value: "contato@ghostlab.com",
        url: "#",
        color: "from-green-400 to-green-600",
    },
    {
        icon: <Instagram className="h-6 w-6" />,
        name: "Instagram",
        value: "@ghostlab",
        url: "#",
        color: "from-pink-400 to-purple-500",
    },
    {
        icon: <Youtube className="h-6 w-6" />,
        name: "YouTube",
        value: "GhostLab Studio",
        url: "#",
        color: "from-red-400 to-red-600",
    },
    {
        icon: <AudioLines className="h-6 w-6" />,
        name: "Spotify",
        value: "Zero.og",
        url: "#",
        color: "from-green-400 to-green-600",
    },
];

export default function About() {
    return (
        <section className="relative min-h-[calc(100vh-120px)] flex items-center justify-center bg-linear-to-b from-white via-[#f0e8ff] to-[#e0d6f5] text-neutral-900 overflow-hidden">
            {/* Glow suave de fundo */}
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#BB00FF]/10 rounded-full blur-[120px]" />

            <div className="relative z-10 w-11/12 lg:w-4/5 flex flex-col lg:flex-row items-center justify-between gap-20 py-20">
                {/* Texto */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="flex-1 text-center lg:text-left"
                >
                    <h2 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-10 drop-shadow-md">
                        O que é a <span className="text-[#BB00FF]">GhostLab?</span>
                    </h2>

                    <p className="text-lg md:text-xl text-neutral-800 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        A <span className="font-extrabold text-[#BB00FF]">GhostLab</span> é um estúdio de produção musical criado para artistas que buscam
                        <strong> identidade sonora e qualidade profissional</strong>.
                        Nossa missão é transformar ideias em músicas completas, com{" "}
                        <strong>mixagem, masterização e beats exclusivos</strong>.
                    </p>

                    <p className="text-lg md:text-xl text-neutral-800 leading-relaxed mt-6 max-w-2xl mx-auto lg:mx-0">
                        Mais do que um estúdio, somos um <strong>laboratório criativo</strong>, onde cada som é construído com propósito, tecnologia e emoção.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-10 bg-[#BB00FF] text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:bg-[#a411da] transition-all hover:shadow-xl hover:shadow-[#BB00FF]/50"
                    >
                        Conheça Nossos Serviços
                    </motion.button>
                </motion.div>

                {/* Contatos & Redes */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="flex-1 flex flex-col items-center"
                >
                    <h2 className="text-5xl font-semibold text-[#BB00FF] mb-6 text-center">
                        Contatos & Redes
                    </h2>

                    <span className="mb-4">Acompanhe em todas as redes sociais</span>

                    <div className="flex flex-col gap-5 w-60 ">
                        {redes.map((rede, i) => (
                            <motion.a
                                key={i}
                                href={rede.url}
                                target="_blank"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.97 }}
                                className={`flex items-center gap-3 p-2 rounded-2xl bg-white/20 backdrop-blur-md shadow-md border border-white/40 hover:bg-linear-to-r ${rede.color} hover:text-white transition-all`}
                            >
                                <span className="p-2 bg-white/30 rounded-full shadow-sm">{rede.icon}</span>
                                <div>
                                    <span className="font-medium text-lg">{rede.name}</span>
                                    <p className="text-sm opacity-80">{rede.value}</p>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
