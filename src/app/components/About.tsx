"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const AboutUs = () => {
  return (
    <section className="relative w-full bg-black text-white py-24 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.4, 0.25], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/25 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-900/20 blur-[100px]"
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
            About openQuanta
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl text-white mb-6 tracking-tight leading-tight max-w-3xl"
          >
            Built for scientists, verified by code, priced in USDC
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mb-8"
          >
            Quality research dies behind paywalls while AI labs scrape open work for free.
            openQuanta flips the incentive stack: keep knowledge open for human readers,
            protect datasets with NIST post-quantum encryption, and pay authors and
            verifiers directly when commercial or agentic systems consume their data.
          </motion.p>

          <a
            href={siteConfig.getStartedUrl}
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Explore Protocol
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative lg:row-span-2 h-[380px] md:h-[460px] lg:h-full rounded-2xl border border-white/10 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/40 to-black/80">
              <Image
                src="/images/story.png"
                alt="Why we built openQuanta"
                fill
                className="object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-full p-8 md:p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                Genesis Vertical
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md">
                Instead of targeting all of academia on day one, we launch where claims
                are objectively verifiable and sponsor budgets already exist:
                Post-Quantum Cryptography, Solana/ZK Security Audits, and Reproducible
                AI/ML Benchmarks.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative h-[280px] rounded-2xl border border-white/10 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/85">
              <Image
                src="/images/mission.png"
                alt="Our Mission"
                fill
                className="object-cover mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                Our Mission
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Keep papers free to read worldwide while returning 95% of commercial
                dataset licensing value to authors and independent verifiers.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative h-[280px] rounded-2xl border border-white/10 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-amber-900/40 to-black/85">
              <Image
                src="/images/vision.png"
                alt="Phase 2 Roadmap"
                fill
                className="object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                v2 Roadmap
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                After v1 licensing traction and an external smart-contract audit, add
                principal-protected No-Loss Yield Vaults (USDC &amp; JitoSOL) that fund
                milestone-gated research grants.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="relative md:col-span-2 h-[260px] rounded-2xl border border-white/10 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/85">
              <Image
                src="/images/value.png"
                alt="Engineering Standards"
                fill
                className="object-cover mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative h-full p-8 md:p-10 flex flex-col justify-end">
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                Engineering Standards
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl">
                No custom cryptography. No inflationary token printing. No fake hashes.
                Strictly audited NIST PQC primitives, Solana USDC native settlement,
                open-source verification gates, and Squads multisig governance before
                mainnet TVL.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
