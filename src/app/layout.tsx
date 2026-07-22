import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ankur — Creative Web Developer & UI/UX Designer",
  description:
    "Portfolio of Ankur, a self-taught creative web developer and UI/UX designer building immersive, cinematic web experiences with React, Three.js and modern web technology.",
  keywords: [
    "Ankur portfolio",
    "creative developer",
    "UI UX designer",
    "React developer",
    "Three.js portfolio",
    "frontend engineer India",
  ],
  openGraph: {
    title: "Ankur — Creative Web Developer & UI/UX Designer",
    description:
      "Immersive 3D portfolio showcasing web development and design work.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased bg-obsidian text-pearl">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
