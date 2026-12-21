"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, Lock, BadgeCheck, Coins } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const GridBeam = ({
  left,
  delay,
  duration,
  color,
}: {
  left: string;
  delay: number;
  duration: number;
  color: string;
}) => (
  <motion.div
    initial={{ top: "-20%", opacity: 0 }}
    animate={{ top: "120%", opacity: [0, 1, 0] }}
    transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
    className={`absolute w-[1px] h-[200px] bg-gradient-to-b ${color} to-transparent z-0 opacity-50`}
    style={{ left }}
  />
);

const settlementSteps = [
  {
    step: "01",
    label: "Free Paper + Soulbound Core NFT",
    detail: "Arweave permanent record • SHA-3 content hash • ML-DSA-65 attestation",
    icon: ShieldCheck,
    accent: "text-orange-400 border-orange-500/30 bg-orange-500/10",
  },
  {
    step: "02",
    label: "ML-KEM-768 Encrypted Dataset",
    detail: "Hybrid X25519 + FIPS 203 envelope stops Harvest-Now-Decrypt-Later",
    icon: Lock,
    accent: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  },
  {
    step: "03",
    label: "Verified USDC Bounty",
    detail: "Fixed-pool sponsor bounties for reproducible code, proofs & benchmarks",
    icon: BadgeCheck,
    accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  {
    step: "04",
    label: "x402 HTTP 402 USDC Split",
    detail: "On-chain LicenseReceipt PDA • Instant pull-based RoyaltySplitter",
    icon: Coins,
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
];

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden min-h-screen flex flex-col justify-center items-center bg-black"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:40px_40px]"
          style={{
            maskImage: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent)`,
            WebkitMaskImage: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent)`,
          }}
        />
        <GridBeam left="10%" delay={0} duration={3} color="from-purple-500" />
        <GridBeam left="25%" delay={2} duration={4} color="from-blue-500" />
        <GridBeam left="50%" delay={1} duration={2.5} color="from-orange-500" />
        <GridBeam left="75%" delay={3} duration={3.5} color="from-purple-500" />
        <GridBeam left="90%" delay={1.5} duration={4.5} color="from-blue-500" />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none -z-10 mix-blend-screen" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300 backdrop-blur-md mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-[#FF4D00] animate-pulse" />
          <span>Solana Native &bull; x402 USDC &bull; NIST PQC</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-5xl text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-[1.08]"
        >
          Open Science. Quantum-Safe IP.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D00] via-orange-300 to-white">
            Paid by AI.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-base md:text-lg text-gray-400 mb-10 leading-relaxed"
        >
          Publish papers free for humans on Solana &amp; Arweave. Encrypt commercial
          datasets with NIST ML-KEM, verify claims with USDC bounties, and earn 75%
          automatically whenever AI agents or labs license your work via x402.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center sm:flex-row gap-4 mb-16 w-full sm:w-auto"
        >
          <a
            href={siteConfig.getStartedUrl}
            className="h-12 px-8 rounded-full w-full sm:w-auto bg-white text-black font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_-5px_rgba(255,255,255,0.4)]"
          >
            Start Building
            <ChevronRight className="w-4 h-4" />
          </a>
          <a
            href="#how-it-works"
            className="h-12 px-8 rounded-full justify-center w-full sm:w-auto bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-sm flex items-center gap-2"
          >
            How It Works
          </a>
        </motion.div>

        {/* Honest Protocol Settlement Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="relative w-full max-w-5xl text-left"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF4D00]/20 via-purple-500/20 to-blue-500/20 rounded-2xl blur-2xl opacity-50" />
          <div className="relative rounded-2xl bg-[#0A0A0A] border border-white/10 shadow-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-white/[0.03] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D00]" />
                <span className="text-xs font-mono uppercase tracking-wider text-gray-300">
                  openQuanta v1 Protocol Settlement Flow
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                Anchor v1 Devnet Live &bull; v2 x402 + PQC In Build
              </span>
            </div>

            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {settlementSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-5 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border ${item.accent}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-mono text-gray-500">{item.step}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white leading-snug">
                      {item.label}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{item.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="px-6 md:px-8 pb-6 md:pb-8">
              <div className="rounded-xl bg-black/60 border border-white/10 p-4">
                <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
                  <span>ON-CHAIN ROYALTY SPLITTER (SOLANA USDC &bull; V1 STANDARD)</span>
                  <span className="text-white">Zero $QPT Emissions</span>
                </div>
                <div className="flex w-full h-3 rounded-full overflow-hidden gap-1">
                  <div className="bg-[#FF4D00]" style={{ width: "75%" }} title="75% Authors & Co-Authors" />
                  <div className="bg-blue-500" style={{ width: "20%" }} title="20% Verified Reviewers" />
                  <div className="bg-gray-500" style={{ width: "5%" }} title="5% Protocol Treasury" />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-300">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF4D00]" />
                    <strong>75%</strong> Authors &amp; Co-Authors
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <strong>20%</strong> Verified Reviewers
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gray-500" />
                    <strong>5%</strong> Protocol Treasury
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
