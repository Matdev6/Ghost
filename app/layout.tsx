import "./globals.css";
import { Poppins } from "next/font/google";
import { PlayerProvider } from "./components/usePlayer";
import Player from "./components/Player";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

export const metadata = {
	title: "GhostLab",
	description: "Site oficial da GhostLab",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="pt-BR">
			<body className={`${poppins.className} antialiased`}>
				<PlayerProvider>
					{children}
					<Player /> {/* Player fixo no rodapé */}
				</PlayerProvider>
			</body>
		</html>
	);
}
