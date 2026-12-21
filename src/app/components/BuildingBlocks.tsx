"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const BuildingBlocks = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const blocks = [
    {
      stat: "$20M+",
      title: "AI Licensing Extraction",
      problem:
        "Legacy publishers sign $20M–$250M AI dataset licensing deals while the scientists who produced the research receive nearly $0.",
      approach:
        "Reading stays 100% free for humans. AI agents and labs license clean, raw datasets in Solana USDC via x402, routing 75% directly to authors with an on-chain LicenseReceipt PDA.",
    },
    {
      stat: "90%",
      title: "Unpaid, Broken Peer Review",
      problem:
        "Traditional peer review pays researchers $0 and struggles to stop AI paper-mill fraud and irreproducible claims.",
      approach:
        "Objective claims (code, benchmarks, proofs, datasets) are verified through fixed-pool USDC replication bounties. Accurate verifiers earn bounties, 20% of licensing royalties, and portable on-chain reputation.",
    },
    {
      stat: "2027",
      title: "Post-Quantum Urgency",
      problem:
        "Permanent research datasets face Harvest-Now-Decrypt-Later risks ahead of Solana's 2027 PQC transition and NIST 2030/2035 deprecation timelines.",
      approach:
        "Gated datasets are encrypted client-side with NIST FIPS 203 (ML-KEM-768) + X25519, while authorship manifests commit FIPS 204 (ML-DSA-65) hashes on-chain (+64 bytes).",
    },
  ];

  return (
    <section className="w-full bg-black py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF4D00] text-sm uppercase tracking-widest font-semibold mb-4 block"
          >
            Why openQuanta
          </motion.span>

          <div className="flex flex-col gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl text-white max-w-3xl tracking-tighter leading-[1.08]"
            >
              Built for the real bottlenecks in modern science
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg max-w-2xl leading-relaxed"
            >
              Human paywalls killed earlier DeSci platforms. openQuanta keeps papers open
              for everyone and aligns incentives through real USDC settlement, verifiable
              proofs, and quantum-safe data custody.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {blocks.map((block, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={block.title}
                className="relative p-8 rounded-2xl transition-colors duration-300 border border-white/10 bg-[#0A0A0A] hover:border-white/20"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-5xl font-light text-white tracking-tighter">
                    {block.stat}
                  </h3>
                  <button
                    onClick={() => toggleIndex(index)}
                    aria-label={`Toggle details for ${block.title}`}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    {isOpen ? (
                      <Minus size={18} strokeWidth={1.5} />
                    ) : (
                      <Plus size={18} strokeWidth={1.5} />
                    )}
                  </button>
                </div>

                <h4 className="text-sm font-semibold text-white mb-3">{block.title}</h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {block.problem}
                </p>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-6 border-t border-white/10">
                        <span className="text-[#FF4D00] text-xs font-bold uppercase tracking-wider mb-2 block">
                          The openQuanta Fix
                        </span>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {block.approach}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BuildingBlocks;
