"use client";

import { motion } from "framer-motion";
import { X, Music2, FileAudio, Radio, PlayCircle } from "lucide-react";

interface InfoModalProps {
    setOpenModal: (value: boolean) => void;
    name: string;
    price: string;
    img: string;
}

export default function NaoExclusivosModal({ setOpenModal, name, price, img }: InfoModalProps) {
    return (
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={() => setOpenModal(false)}
        >
            <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative bg-linear-to-b from-[#1b002c]/90 via-[#25003f]/90 to-[#350063]/90 border border-white/10 shadow-2xl rounded-2xl overflow-hidden w-full max-w-3xl text-neutral-100"
            >
                <button
                    onClick={() => setOpenModal(false)}
                    className="absolute top-4 right-4 text-neutral-400 hover:text-white transition"
                >
                    <X size={26} />
                </button>

                <div className="flex flex-col md:flex-row items-center gap-6 p-8 border-b border-white/10 bg-black/20">
                    <div className="relative">
                        <img
                            src={img}
                            alt={name}
                            className="w-40 h-40 object-cover rounded-xl shadow-lg border border-white/10"
                        />
                        <div className="absolute inset-0 rounded-xl bg-linear-to-t from-[#BB00FF]/40 to-transparent" />
                    </div>

                    <div className="flex flex-col text-center md:text-left">
                        <h2 className="text-3xl font-extrabold tracking-tight">{name}</h2>
                        <p className="text-[#BB00FF] font-semibold text-2xl mt-1">R$ {price}</p>
                        <p className="uppercase text-sm tracking-wide text-neutral-300 mt-1">
                            Licença Não Exclusiva
                        </p>
                        <div className="h-0.5 bg-linear-to-r from-[#BB00FF]/40 to-transparent mt-3" />
                        <p className="mt-4 text-neutral-300 text-sm max-w-sm">
                            Beat entregue em <strong>MP3 e WAV</strong>. Pode ser usado em múltiplos projetos.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 p-8 text-sm">
                    {[
                        { icon: <FileAudio size={20} />, text: "MP3 + WAV incluídos" },
                        { icon: <Music2 size={20} />, text: "Distribuição e streams ilimitados" },
                        { icon: <PlayCircle size={20} />, text: "Vídeos e clipes ilimitados" },
                        { icon: <Radio size={20} />, text: "Uso em rádios e shows pagos" },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2">
                            <div className="text-[#BB00FF]">{item.icon}</div>
                            <span>{item.text}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
