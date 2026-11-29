import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Peta Wisata Solo - Jelajahi Kota Solo",
  description:
    "Peta interaktif wisata Kota Solo (Surakarta). Temukan tempat sejarah, budaya, kuliner, alam, dan belanja di Solo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-jakarta-sans)]">
        {children}
      </body>
    </html>
  );
}
