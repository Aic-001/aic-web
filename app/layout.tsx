import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Associazione Ingegneri del Calatino",
  description:
    "Una comunità professionale consolidata che guarda al futuro: formazione, innovazione e dialogo al servizio degli ingegneri e del comprensorio calatino.",
  keywords: ["ingegneri", "calatino", "caltagirone", "sicilia", "associazione"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="it"
      className={inter.variable}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
