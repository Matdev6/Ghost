import { motion } from "framer-motion";
import ExclusivosModal from "./ExclusivosModal";
import { useState } from "react";

export default function BeatsExclusivos() {
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [selectedBeat, setSelectedBeat] = useState<{ name: string; price: string; img: string } | null>(null);

    const openModalFunc = (name: string, price: string, img: string) => {
        setSelectedBeat({ name, price, img });
        setOpenModal(true);
    };

    return (
        <section
            id="beats"
            className="relative min-h-[calc(100vh-80px)] flex items-center justify-center bg-linear-to-b from-[#f7f3ff] via-[#e9d9ff] to-[#d8c2ff] text-neutral-900 overflow-hidden"
        >
            {/* Glow de fundo suave */}
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#BB00FF]/20 rounded-full blur-[120px]" />

            <div className="relative z-10 w-4/5 mx-auto py-20">
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-6 text-[#2b0047] drop-shadow-[0_2px_8px_rgba(187,0,255,0.15)]">
                    Beats <span className="text-[#BB00FF]">Exclusivos</span>
                </h2>
                <p className="text-center text-neutral-700 text-lg mb-16 max-w-2xl mx-auto">
                    Produzidos com qualidade de estúdio. Escolha o som que combina com sua vibe.
                </p>

                {/* Grid de cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {[1, 2, 3, 4].map((beat, i) => {
                        const name = `Trap Vision ${i + 1}`;
                        const price = "R$ 120,00";
                        const img = `/beat${i + 1}.jfif`;

                        return (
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
                                        src={img}
                                        alt={name}
                                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                <h3 className="text-xl font-semibold mb-1 text-[#2b0047]">{name}</h3>
                                <span className="text-[#BB00FF] font-semibold mb-4">{price}</span>

                                <button
                                    onClick={() => openModalFunc(name, price, img)}
                                    className="w-40 py-2 rounded-lg bg-[#BB00FF] hover:bg-[#9b00d9] transition font-bold text-white shadow-md"
                                >
                                    Ver Informações
                                </button>

                                <button className="w-40 py-2 mt-2 rounded-lg border border-[#BB00FF] text-[#BB00FF] hover:bg-[#BB00FF]/10 transition font-medium">
                                    Ouvir prévia
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Modal */}
            {openModal && selectedBeat && (
                <ExclusivosModal
                    setOpenModal={setOpenModal}
                    name={selectedBeat.name}
                    price={selectedBeat.price}
                    img={selectedBeat.img}
                />
            )}
        </section>
    );
}
