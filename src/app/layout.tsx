import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kargo Takip Otomasyon Sistemi",
  description: "Modern ve Hızlı Kargo Takip Çözümü",
};

import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-50/50`}
      >
        <Toaster position="bottom-right" />
        {children}
      </body>
    </html>
  );
}
