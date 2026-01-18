import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  variable: "--font-vt323",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MEIHUA Y2K | 梅花易數",
  description: "Cyber-Psychic Divination System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${vt323.variable} antialiased bg-black text-[#39ff14] selection:bg-[#ff00ff] selection:text-white overflow-x-hidden`}
      >
        <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        <div className="min-h-screen relative">
          <div className="scanline fixed inset-0 pointer-events-none z-40"></div>
          {children}
        </div>
      </body>
    </html>
  );
}
