"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Bot, ShieldCheck, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const MarketplacePage = () => {
  return (
    <div className="relative w-full min-h-screen bg-black text-white selection:bg-purple-500/30 flex flex-col">
      <Navbar />

      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-purple-900/25 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[10%] right-[-20%] w-[70vw] h-[70vw] rounded-full bg-orange-900/20 blur-[120px]"
        />
      </div>

      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 pt-32 pb-20">
        <div className="w-full max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-300 text-xs font-mono uppercase tracking-widest mb-8"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>x402 USDC &bull; v1 In Build</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white"
          >
            Dataset Licensing Hub
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Verified scientific datasets, PQC benchmarks, and AI evaluation suites —
            licensed per request over HTTP 402 in Solana USDC with automated 75/20/5
            royalty splits.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={siteConfig.getStartedUrl}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
            >
              View Protocol Status
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/5 border border-white/10 text-gray-200 hover:bg-white/10 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#FF4D00]" />
              Read Architecture
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MarketplacePage;
