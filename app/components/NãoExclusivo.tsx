"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Play, Pause } from "lucide-react";
import NaoExclusivosModal from "./NaoExclusivosModal";
import Player from "./Player";

type BeatsType = {
    name: string;
    price: string;
    img: string;
    audio: string;
};

export default function NaoExclusivos() {
    const [openModal, setOpenModal] = useState(false);
    const [selectedBeat, setSelectedBeat] = useState<BeatsType | null>(null);
    const [currentAudio, setCurrentAudio] = useState<string | null>(null);
    const [activeBeat, setActiveBeat] = useState<BeatsType | null>(null);

    const beats: BeatsType[] = [
        {
            name: "Dark Trap 137 bpm",
            price: "80,00",
            img: "/beat1.jfif",
            audio: "/beats/darktrap.wav",
        },
        {
            name: "Type Tz da Coronel x Raflow",
            price: "80,00",
            img: "/beat2.jfif",
            audio: "/beats/BEAT 134BPM TYPE TZ.wav",
        },
        {
            name: "Type Js da Torre x Pdrin",
            price: "80,00",
            img: "/beat3.jfif",
            audio: "/beats/BEAT 134BPM TYPE TZ.wav",
        },
    ];

    const openModalFunc = (beat: BeatsType) => {
        setSelectedBeat(beat);
        setOpenModal(true);
    };

    const handlePlay = (beat: BeatsType) => {
        if (activeBeat?.audio === beat.audio) {
            setActiveBeat(null);
            setCurrentAudio(null);
        } else {
            setActiveBeat(beat);
            setCurrentAudio(beat.audio);
        }
    };

    return (
        <>
            <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center bg-linear-to-b from-[#f7f3ff] via-[#e9d9ff] to-[#d8c2ff] text-neutral-900 overflow-hidden">
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#BB00FF]/20 rounded-full blur-[120px]" />

                <div className="relative z-10 w-4/5 mx-auto py-20">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-6 text-[#2b0047] drop-shadow-[0_2px_8px_rgba(187,0,255,0.15)]">
                        Beats <span className="text-[#BB00FF]">Não Exclusivos</span>
                    </h2>
                    <p className="text-center text-neutral-700 text-lg mb-16 max-w-2xl mx-auto">
                        Produzidos com qualidade de estúdio. Escolha o som que combina com sua vibe.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {beats.map((beat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group bg-white/70 border border-[#d4bfff] backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-[0_0_25px_rgba(187,0,255,0.25)] transition-all duration-300 flex flex-col items-center hover:-translate-y-2"
                            >
                                <div className="w-full aspect-square bg-linear-to-b from-[#f3e1ff] to-[#e1caff] rounded-xl flex items-center justify-center overflow-hidden mb-4">
                                    <img
                                        src={beat.img}
                                        alt={beat.name}
                                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                <h3 className="text-lg font-semibold mb-1 text-[#2b0047]">{beat.name}</h3>
                                <span className="text-[#BB00FF] font-semibold mb-4">R$ {beat.price}</span>

                                <button
                                    onClick={() => openModalFunc(beat)}
                                    className="w-40 py-2 rounded-lg bg-[#BB00FF] hover:bg-[#9b00d9] transition font-bold text-white shadow-md mb-2"
                                >
                                    Ver opções
                                </button>

                                <button
                                    onClick={() => handlePlay(beat)}
                                    className={`w-40 py-2 rounded-lg border transition font-medium flex items-center justify-center gap-2
                                        ${activeBeat?.audio === beat.audio
                                            ? "bg-[#BB00FF] text-white border-[#BB00FF]"
                                            : "border-[#BB00FF] text-[#BB00FF] hover:bg-[#BB00FF]/10"
                                        }`}
                                >
                                    {activeBeat?.audio === beat.audio ? (
                                        <>
                                            <Pause size={18} /> Pausar
                                        </>
                                    ) : (
                                        <>
                                            <Play size={18} /> Ouvir prévia
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {openModal && selectedBeat && (
                    <NaoExclusivosModal
                        setOpenModal={setOpenModal}
                        name={selectedBeat.name}
                        price={selectedBeat.price}
                        img={selectedBeat.img}
                    />
                )}
            </AnimatePresence>

            {/* Player fixo */}
            <Player src={currentAudio} />
        </>
    );
}
