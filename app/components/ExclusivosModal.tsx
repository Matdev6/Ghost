import { motion } from "framer-motion";
import { X, Music2, FileAudio, Radio, PlayCircle } from "lucide-react";

interface InfoModalProps {
    setOpenModal: (value: boolean) => void;
    name: string;
    price: string;
    img: string;
}

export default function ExclusivosModal({ setOpenModal, name, price, img }: InfoModalProps) {
    const whatsappMessage = `Olá! Tenho interesse no beat "${name}" com a licença exclusiva por ${price}.`;
    const whatsappUrl = `https://wa.me/5599999999999?text=${encodeURIComponent(whatsappMessage)}`;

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
                {/* botão fechar */}
                <button
                    onClick={() => setOpenModal(false)}
                    className="absolute top-4 right-4 text-neutral-400 hover:text-white transition"
                >
                    <X size={26} />
                </button>

                {/* cabeçalho visual */}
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
                        <p className="text-[#BB00FF] font-semibold text-2xl mt-1">{price}</p>
                        <p className="uppercase text-sm tracking-wide text-neutral-300 mt-1">
                            Licença Exclusiva
                        </p>
                        <div className="h-0.5 bg-linear-to-r from-[#BB00FF]/40 to-transparent mt-3" />
                        <p className="mt-4 text-neutral-300 text-sm max-w-sm">
                            Beat entregue em <strong>MP3, WAV e STEMS</strong>. Após a compra, ele é removido do catálogo.
                        </p>
                    </div>
                </div>

                {/* benefícios */}
                <div className="grid md:grid-cols-2 gap-6 p-8 text-sm">
                    {[
                        { icon: <FileAudio size={20} />, text: "MP3 + WAV + STEMS incluídos" },
                        { icon: <Music2 size={20} />, text: "Distribuição e streams ilimitados" },
                        { icon: <PlayCircle size={20} />, text: "Vídeos e clipes ilimitados" },
                        { icon: <Radio size={20} />, text: "Direito de transmissão em rádios e shows pagos" },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2">
                            <div className="text-[#BB00FF]">{item.icon}</div>
                            <span>{item.text}</span>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="border-t border-white/10 bg-black/20 px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-neutral-300 text-sm">
                        Garantia de exclusividade total e entrega profissional.
                    </p>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 rounded-lg bg-[#BB00FF] text-white font-semibold shadow-lg hover:shadow-[#BB00FF]/40 hover:bg-[#9b00d9] transition"
                    >
                        Comprar via WhatsApp
                    </a>
                </div>
            </motion.div>
        </div>
    );
}
