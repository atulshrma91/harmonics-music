import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { PlayerProvider } from "@/components/PlayerProvider";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harmonics Music",
  description: "A modern music listening experience built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        <PlayerProvider>
          <FavoritesProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </FavoritesProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
