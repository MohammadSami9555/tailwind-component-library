import "./globals.css";
import Navbar from "./components/Navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tailwind Component Library",
  description: "Reusable Tailwind CSS UI components built with Next.js + Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased 
          min-h-screen 
          bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 
          dark:from-neutral-900 dark:via-neutral-950 dark:to-black
          text-neutral-900 dark:text-neutral-100
        `}
      >
        {/* navbar fixed at top */}
        <Navbar />

        {/* page container */}
        <main className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
