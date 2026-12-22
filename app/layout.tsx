import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk, VT323 } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const jb = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"] });
const vt = VT323({ variable: "--font-vt", subsets: ["latin"], weight: "400" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "SRISHTY.OS — Full Stack Developer",
  description:
    "Portfolio of Srishty — Full Stack Engineer (MERN), BCA '27, Jamshedpur. Interactive 3D, live GitHub projects, and a robotic boot sequence.",
  keywords: ["Srishty", "Full Stack Developer", "MERN", "Next.js", "React", "Node.js", "Jamshedpur", "portfolio"],
  authors: [{ name: "Srishty", url: "https://github.com/Srishty-cmd" }],
  openGraph: {
    title: "SRISHTY.OS — Full Stack Developer",
    description: "Interactive developer portfolio: 3D robot, boot sequence, live GitHub feed.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "SRISHTY.OS — Full Stack Developer" },
};

export const viewport: Viewport = { themeColor: "#04060a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${jb.variable} ${vt.variable}`}>
      <body suppressHydrationWarning>
        <a href="#home" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
