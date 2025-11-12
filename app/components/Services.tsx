import { motion } from "framer-motion";
import { Mic, SlidersHorizontal, AudioWaveform, LucideIcon, Drum, Music } from "lucide-react";
import { ReactElement } from "react";

// 1. Tipo de serviço simplificado para usar apenas o componente de Ícone Lucide
type ServicesType = {
    title: string;
    description: string;
    // O LucideIcon é um tipo do próprio Lucide React para componentes de ícone
    IconComponent: LucideIcon;
};

export default function Services() {
    // Definindo os serviços usando apenas ícones Lucide
    const services: ServicesType[] = [
        {
            title: "Mix e Master",
            IconComponent: SlidersHorizontal, // Ícone Lucide
            description:
                "Leve sua música ao padrão profissional com balanceamento de frequências, compressão e loudness perfeitos para todas as plataformas.",
        },
        {
            title: "Captação",
            IconComponent: Mic, // Ícone Lucide
            description:
                "Capture voz e instrumentos com clareza cristalina. Qualidade de áudio impecável desde o primeiro take.",
        },
        {
            title: "Produção de Beats",
            IconComponent: AudioWaveform, // Ícone Lucide
            description:
                "Crie beats exclusivos e personalizados para elevar sua música, dos clássicos aos mais inovadores.",
        },
         {
            title: "Produção de Beats",
            IconComponent: AudioWaveform, // Ícone Lucide
            description:
                "Crie beats exclusivos e personalizados para elevar sua música, dos clássicos aos mais inovadores.",
        }
    ];

    // Estilos comuns e padronizados para o container do ícone
    const IconBaseClasses = "w-14 h-14 md:w-16 md:h-16 flex items-center justify-center text-[#BB00FF] rounded-xl border border-[#BB00FF]/50 p-2 shadow-md bg-white/50 group-hover:bg-white transition-all";

    return (
        <section
            id="services"
            // Ajuste no gradiente
            className="relative min-h-[calc(100vh-80px)] flex items-center justify-center bg-linear-to-b from-[#f7f0ff] via-[#eee4ff] to-[#e4d8ff] text-neutral-900 overflow-hidden"
        >
            {/* Glow de fundo */}
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#BB00FF]/20 rounded-full blur-[120px]" />

            <div className="relative z-10 w-11/12 max-w-4/5 mx-auto py-16 md:py-24">
                {/* Título */}
                <h2 className="text-4xl md:text-6xl font-black text-center mb-4 text-[#2b0047] drop-shadow-[0_4px_10px_rgba(187,0,255,0.1)]">
                    Nossos <span className="text-[#BB00FF]">Serviços</span>
                </h2>
                <p className="text-center text-neutral-600 text-lg md:text-xl mb-16 max-w-3xl mx-auto">
                    Experiência profissional com qualidade e dedicação em cada detalhe, impulsionando o seu som.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            viewport={{ once: true, amount: 0.4 }}
                            className="group bg-white/80 backdrop-blur-sm flex flex-col justify-between gap-6 shadow-xl rounded-2xl border border-white/50 p-6 md:p-7 w-full max-w-[400px] min-h-[350px] transform hover:bg-white hover:shadow-[0_0_30px_rgba(187,0,255,0.3)] hover:-translate-y-2 transition-all duration-300 ease-out"
                        >
                            {/* Cabeçalho */}
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-2xl md:text-3xl font-extrabold text-[#3a005f] group-hover:text-[#BB00FF] transition-colors">{service.title}</h3>

                                {/* Renderização do Ícone Lucide */}
                                <div className={IconBaseClasses}>
                                    <service.IconComponent size={32} strokeWidth={2.5} className="group-hover:text-[#a411da] transition-colors" />
                                </div>
                            </div>

                            {/* Descrição */}
                            <p className="text-neutral-700 text-base md:text-lg flex-1 leading-relaxed border-t pt-4 border-neutral-100">{service.description}</p>

                            {/* Botão */}
                            <a
                                href="#" // Ajuste o link conforme necessário
                                className="mt-4 inline-block text-center bg-[#BB00FF] py-3 px-6 rounded-xl font-bold text-white shadow-lg shadow-[#BB00FF]/30 hover:scale-[1.02] hover:bg-[#a411da] transition-all duration-300 ease-in-out transform"
                            >
                                Saiba Mais &rarr;
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}