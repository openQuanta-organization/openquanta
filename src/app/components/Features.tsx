"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Features = () => {
  const featureData = [
    {
      title: "Open-Access Publishing & Soulbound Provenance",
      description:
        "Publish papers free for humans on Arweave and mint a non-transferable Metaplex Core Authorship NFT with SHA-3/BLAKE3 and ML-DSA-65 commitments on Solana.",
      imageSrc: "/images/publish.svg",
      width: 800,
      height: 600,
    },
    {
      title: "Staked USDC Verification Bounties",
      description:
        "Sponsors fund fixed-pool USDC bounties for objectively reproducible claims — code, proofs, and benchmarks. Verifiers stake USDC, submit evidence, and earn portable on-chain reputation.",
      imageSrc: "/images/review-card.svg",
      width: 800,
      height: 600,
    },
    {
      title: "x402 USDC Licensing for AI Agents & Labs",
      description:
        "Verified datasets expose llms.txt, MCP metadata, and HTTP 402 Payment Required endpoints. Agents pay per dataset in Solana USDC and receive an opt-in LicenseReceipt PDA.",
      imageSrc: "/images/share.svg",
      width: 800,
      height: 600,
    },
    {
      title: "Automated On-Chain Royalty Splitter",
      description:
        "Pull-based Solana smart contract accounting eliminates manual payouts and splits every USDC license automatically: 75% Authors & Co-Authors, 20% Verified Reviewers, 5% Protocol Treasury.",
      imageSrc: "/images/user-profile.svg",
      width: 800,
      height: 600,
    },
  ];

  return (
    <section
      id="architecture"
      className="relative w-full bg-black text-white py-24 px-6 md:px-12 overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/20 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-900/15 blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF4D00] text-sm uppercase tracking-widest font-semibold mb-4 block"
          >
            Core v1 Architecture
          </motion.span>

          <div className="flex flex-col gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl text-white max-w-3xl tracking-tighter leading-[1.08]"
            >
              Four primitives. Zero filler.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg max-w-2xl leading-relaxed"
            >
              Every layer of openQuanta v1 runs natively on Solana &amp; Arweave with
              real USDC settlement — no inflationary token emissions, no chargebacks, and
              no hidden intermediaries.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {featureData.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex flex-col group"
            >
              <div className="relative w-full rounded-2xl bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/10 overflow-hidden mb-6 transition-all duration-300 group-hover:border-white/20">
                <Image
                  src={feature.imageSrc}
                  alt={feature.title}
                  width={feature.width}
                  height={feature.height}
                  className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="text-center md:text-left space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-lg mx-auto md:mx-0">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
