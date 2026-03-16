import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { FloatingChat } from "@/components/FloatingChat";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduCost.id — Transparansi Biaya Kuliah Indonesia",
  description:
    "Platform transparansi biaya kuliah Indonesia. Data UKT real dari sumber resmi universitas, AI-powered chatbot, dan prediksi biaya kuliah.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <FloatingChat />
      </body>
    </html>
  );
}
