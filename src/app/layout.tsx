import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lakshmi Suhas | Senior SDET Portfolio",
  description: "Portfolio of Nuvusetty Lakshmi Suhas, Senior QA Automation Engineer & Playwright Specialist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased selection:bg-purple-500/30 selection:text-purple-200`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
