import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Melbourne Tax & Accounting | Trusted Tax and Advisory Services",
  description:
    "Premium accounting and tax services in Melbourne for individuals, SMEs, and growing businesses.",
  keywords: ["Melbourne accountant", "tax returns", "bookkeeping", "BAS lodgements", "payroll"],
  openGraph: {
    title: "Melbourne Tax & Accounting",
    description: "Modern accounting support for ambitious businesses across Melbourne.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-950">{children}</body>
    </html>
  );
}
