import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import SnowfallEffect from "./components/snowfall";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "openQuanta — Quantum-Safe Science & x402 USDC Licensing on Solana",
  description:
    "Publish papers free for humans on Solana & Arweave. Encrypt datasets with NIST ML-KEM-768, verify claims via USDC bounties, and earn 75% automatically whenever AI agents or labs license your work via x402.",
  icons: {
    icon: "/icons/siteicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top" className={`${montserrat.className} ${montserrat.variable} antialiased tracking-tighter`}>
        <SnowfallEffect />
        {children}
      </body>
    </html>
  );
}
