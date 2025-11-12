import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // escolha os pesos que for usar
});

export const metadata = {
  title: "GhostLab",
  description: "Site oficial da GhostLab",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
