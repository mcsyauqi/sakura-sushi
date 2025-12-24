import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SakuraPetals from "@/components/SakuraPetals";

export const metadata: Metadata = {
  title: "Sakura Sushi | Restoran Jepang Terbaik Jakarta | Omakase & Sushi Bar",
  description: "Pengalaman kuliner Jepang autentik dengan sushi segar, bahan import langsung dari Tsukiji Market. Omakase experience dengan chef berpengalaman lebih dari 20 tahun.",
  keywords: "sushi jakarta, restoran jepang, omakase jakarta, sashimi, japanese restaurant, sakura sushi",
  openGraph: {
    title: "Sakura Sushi | Restoran Jepang Terbaik Jakarta",
    description: "Otentik Jepang, Cita Rasa Istimewa. Pengalaman kuliner Jepang autentik di Jakarta.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased bg-[#FFFBF0] text-[#1F2937]">
        <SakuraPetals />
        <Header />
        <main className="pt-20 relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
