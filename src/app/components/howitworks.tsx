"use client";

import React from "react";
import { motion } from "framer-motion";
import { Upload, Lock, BadgeCheck, Bot } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Publish Free & Mint Provenance",
    desc: "Upload your paper PDF and metadata permanently to Arweave. Mint a non-transferable Metaplex Core Authorship NFT linked to your Solana wallet.",
    artifact: "Arweave Tx + Core NFT + Paper PDA",
    icon: Upload,
  },
  {
    num: "02",
    title: "Encrypt & Attest (NIST PQC)",
    desc: "Optionally encrypt commercial datasets client-side with ML-KEM-768 + X25519 + AES-256-GCM, and commit SHA-3 + ML-DSA-65 attestation hashes on-chain.",
    artifact: "+64 Bytes On-Chain • SIMD-0759 Ready",
    icon: Lock,
  },
  {
    num: "03",
    title: "Verify for Real USDC Bounties",
    desc: "Sponsors post fixed-pool USDC bounties for reproducible code, benchmarks, or proofs. Reviewers stake USDC, attach evidence, and earn payouts + reputation.",
    artifact: "VerificationBounty + ReviewerProfile",
    icon: BadgeCheck,
  },
  {
    num: "04",
    title: "License via x402 USDC",
    desc: "AI agents and labs discover verified datasets via llms.txt & MCP, pay HTTP 402 in Solana USDC, receive a LicenseReceipt PDA, and trigger instant auto-splits.",
    artifact: "75% Author • 20% Reviewer • 5% Protocol",
    icon: Bot,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-black py-24 px-6 border-t border-white/5 scroll-mt-20"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF4D00] text-sm uppercase tracking-widest font-semibold mb-4 block"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl text-white max-w-3xl tracking-tighter leading-[1.08] mb-5"
          >
            From raw research to automated USDC royalties
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl leading-relaxed"
          >
            No Stripe fees, no chargebacks, no human paywalls. Every step produces an
            auditable Solana or Arweave artifact.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl bg-[#0A0A0A] border border-white/10 p-6 flex flex-col justify-between gap-6 hover:border-[#FF4D00]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF4D00]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs text-gray-500">{s.num}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
                <div className="pt-4 border-t border-white/10 font-mono text-[11px] text-gray-300">
                  {s.artifact}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
