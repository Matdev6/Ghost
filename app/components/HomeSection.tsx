"use client";

import { motion } from "framer-motion";
import { Instagram, Youtube, Music2 } from "lucide-react";

export default function HomeSection() {
	return (
		<main className="flex-1 flex items-center justify-center px-6 py-20 relative overflow-hidden min-h-screen bg-linear-to-b from-[#150025] via-[#320064] to-[#7a2bff] text-neutral-50">
			{/* Gradiente animado sutil */}
			<motion.div
				className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(187,0,255,0.25)_0%,transparent_70%)]"
				animate={{
					backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
				}}
				transition={{
					duration: 20,
					repeat: Infinity,
					ease: "easeInOut",
				}}
			/>

			{/* Glow central */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] sm:w-[900px] sm:h-[900px] bg-[#BB00FF]/30 rounded-full blur-[160px]" />

			{/* Conteúdo principal */}
			<div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row justify-between items-center gap-20 md:gap-16">
				{/* Texto à esquerda */}
				<motion.div
					initial={{ opacity: 0, x: -60 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="flex flex-col justify-center text-center md:text-left px-4 md:w-1/2 gap-5"
				>
					<p className="uppercase tracking-[0.25em] text-[#BB00FF] text-sm font-semibold mt-4 sm:mt-0 ">
						Produção musical independente
					</p>

					<h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
						<span className="text-[#BB00FF] drop-shadow-[0_0_15px_rgba(187,0,255,0.6)]">
							Ghost
						</span>
						Lab Produções
					</h1>

					<p className="text-base sm:text-lg md:text-xl text-neutral-200 leading-relaxed font-medium max-w-md mx-auto md:mx-0">
						Transforme suas ideias em som com beats únicos, mixagem profissional e
						uma identidade sonora que marca presença.
					</p>

					{/* Botões */}
					<div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.97 }}
							className="w-full sm:w-44 py-3 rounded-lg bg-[#BB00FF] hover:bg-purple-800 transition font-bold shadow-lg hover:shadow-[#BB00FF]/40"
						>
							Fale Conosco
						</motion.button>

						<motion.button
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.97 }}
							className="w-full sm:w-44 py-3 rounded-lg border border-[#BB00FF] hover:bg-[#BB00FF]/10 transition font-bold"
						>
							Ouça Samples
						</motion.button>
					</div>

					{/* Ícones sociais */}
					<div className="flex justify-center md:justify-start gap-6 mt-8">
						{[
							{ icon: <Instagram size={28} />, href: "#" },
							{ icon: <Youtube size={28} />, href: "#" },
							{ icon: <Music2 size={28} />, href: "#" },
						].map((item, i) => (
							<motion.a
								key={i}
								href={item.href}
								whileHover={{ scale: 1.2 }}
								transition={{ type: "spring", stiffness: 300 }}
								className="text-neutral-300 hover:text-[#BB00FF] transition"
							>
								{item.icon}
							</motion.a>
						))}
					</div>
				</motion.div>

				{/* Mockup do celular */}
				<motion.div
					initial={{ opacity: 0, x: 60 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="relative flex justify-center items-center md:w-1/2"
				>
					<div className="relative bg-linear-to-b from-neutral-900 to-black rounded-[2.5rem] border-[6px] border-neutral-800 shadow-[0_0_60px_rgba(187,0,255,0.3)] p-2 w-[260px] sm:w-[320px] md:w-[360px] h-[520px] sm:h-[580px] md:h-[640px] flex items-center justify-center overflow-hidden group">
						<video
							src="zero.mp4"
							autoPlay
							muted
							loop
							playsInline
							className="rounded-4xl w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
						/>

						<div className="absolute top-4 left-1/2 -translate-x-1/2 bg-neutral-800 w-20 sm:w-24 h-5 sm:h-6 rounded-full" />

						<div className="absolute inset-0 rounded-[2.5rem] border border-[#BB00FF]/40 blur-md opacity-80" />
					</div>
				</motion.div>
			</div>
		</main>
	);
}
