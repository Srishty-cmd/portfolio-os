import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk, VT323 } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const jb = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"] });
const vt = VT323({ variable: "--font-vt", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "SRISHTY.OS — MERN Full Stack Developer",
  description:
    "Portfolio of Srishty — BCA '27, MERN full-stack developer. Interactive 3D, live GitHub projects, and a robotic boot sequence.",
};

export const viewport: Viewport = { themeColor: "#04060a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jb.variable} ${vt.variable}`}>
      <body>{children}</body>
    </html>
  );
}
