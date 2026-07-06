import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { erode, recia } from "./fonts";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Admrls BankingIQ",
  description: "An Admrls Project",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${erode.variable} ${recia.variable} ${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
