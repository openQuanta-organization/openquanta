"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Landmark, Bot } from "lucide-react";

const audiences = [
  {
    icon: Cpu,
    title: "AI & ML Benchmark Builders",
    role: "Supply • Researchers",
    content:
      "Stop giving away evaluation suites and clean fine-tuning datasets for free. Publish open summaries, lock raw datasets with ML-KEM, and earn 75% in Solana USDC every time an AI lab or agent licenses them.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: ShieldCheck,
    title: "PQC & Solana Security Researchers",
    role: "Supply • Genesis Vertical",
    content:
      "Benchmark ML-DSA, SLH-DSA, and Winternitz schemes or publish Rust crate audits. Objectively reproducible claims pair directly with USDC sponsor bounties and immutable soulbound provenance.",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    icon: Landmark,
    title: "Foundations & DeSci DAOs",
    role: "Demand • Grant Sponsors",
    content:
      "Fund fixed-pool USDC replication bounties tied to verifiable evidence instead of blind PDF grants. Track every payout, attestation, and dataset license transparently on-chain.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Bot,
    title: "AI Agents & R&D Teams",
    role: "Demand • x402 Buyers",
    content:
      "Discover provenance-verified scientific data via llms.txt and MCP endpoints. Pay per request in Solana USDC over HTTP 402 with an on-chain opt-in LicenseReceipt PDA — zero sales calls or subscriptions.",
    gradient: "from-emerald-500 to-teal-500",
  },
];

const Testimonials = () => {
  return (
    <section className="relative w-full py-24 px-6 bg-black text-white overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[100px] opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-900/10 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF4D00] text-sm uppercase tracking-widest font-semibold mb-4 block"
          >
            Target Ecosystem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-5"
          >
            Who openQuanta is built for
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Focused on objectively verifiable science and crypto-native AI licensing —
            before expanding to broader academic disciplines.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {audiences.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group relative h-full p-7 rounded-2xl bg-[#0A0A0A] border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} opacity-60 group-hover:opacity-100 transition-opacity rounded-t-2xl`}
                />
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 text-white">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                  {item.role}
                </p>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.content}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
