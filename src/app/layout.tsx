import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BaseProvider } from "@/providers/BaseProvider";
import { Header } from "@/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { BaseMeta } from "@/components/shared/BaseMeta";

export const metadata: Metadata = BaseMeta({
  title: "GifNova",
  description: "Explore currently trending GIFs and stickers",

});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <BaseProvider>
          <Header />
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
        </BaseProvider>
      </body>
    </html>
  );
}
