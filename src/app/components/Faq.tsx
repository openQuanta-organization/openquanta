"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CornerDownRight,
  Plus,
  Minus,
  Bot,
  CircleX,
  Loader2,
} from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatResponse, setChatResponse] = useState<string | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleChatSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    setChatLoading(true);
    setChatError(null);
    setChatResponse(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: chatInput }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setChatError(data.error || "Something went wrong");
      } else {
        setChatResponse(data.response);
      }
    } catch {
      setChatError("Failed to connect. Please try again.");
    } finally {
      setChatLoading(false);
    }
  };

  const resetChat = () => {
    setChatInput("");
    setChatResponse(null);
    setChatError(null);
  };

  const faqs = [
    {
      question: "Are papers free for human readers?",
      answer:
        "Yes — 100% free to read and cite forever. Human paywalls kill scientific reach. openQuanta stores papers permanently on Arweave and monetizes gated raw datasets, benchmarks, and commercial API access via AI agents and labs using x402 USDC.",
    },
    {
      question: "How does x402 USDC licensing work?",
      answer:
        "Every verified dataset exposes machine-readable metadata (llms.txt + MCP) behind an HTTP 402 Payment Required endpoint. When an AI agent or research team pays the exact price in Solana USDC, the protocol mints an on-chain LicenseReceipt PDA, unlocks the dataset key, and splits revenue automatically: 75% Authors, 20% Verified Reviewers, and 5% Protocol Treasury.",
    },
    {
      question: "How does NIST post-quantum encryption protect my work?",
      answer:
        "Gated datasets stored permanently on Arweave are encrypted client-side using Hybrid KEM (X25519 + NIST FIPS 203 ML-KEM-768) and AES-256-GCM to stop Harvest-Now-Decrypt-Later attacks. Authorship manifests commit SHA-3/BLAKE3 and ML-DSA-65 hashes (+64 bytes on-chain), aligning with Solana's 2027 PQC roadmap (SIMD-0759).",
    },
    {
      question: "How are peer reviewers paid without printing a token?",
      answer:
        "Sponsors fund fixed-pool USDC replication bounties for objectively reproducible claims (code, benchmarks, proofs, datasets). Verifiers stake USDC, attach reproducible proof on Arweave, earn bounties plus on-chain reputation, and share 20% of future commercial licensing royalties from verified datasets.",
    },
    {
      question: "Is there a $QPT token or Stripe checkout at launch?",
      answer:
        "No. v1 is strictly 100% Solana USDC native — zero inflationary token emissions and zero card chargebacks. Principal-protected No-Loss Yield Vaults (USDC & JitoSOL) arrive in v2 post-audit, and any token ($QPT) is deferred until recurring licensing revenue and real TVL are proven.",
    },
  ];

  return (
    <section
      id="faq"
      className="w-full bg-black text-white py-24 px-6 md:px-12 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-lg">
            Ask the openQuanta assistant about our architecture, x402 USDC licensing,
            or post-quantum provenance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-20"
        >
          <form onSubmit={handleChatSubmit} className="flex items-center gap-3 w-full">
            <div className="relative flex-1 group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-orange-500/20 to-purple-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="relative flex items-center w-full bg-[#0A0A0A] border border-white/10 rounded-full px-2 py-2 shadow-2xl">
                <div className="flex items-center pl-4 pr-3 gap-3">
                  <Search className="w-5 h-5 text-gray-500" />
                  <div className="h-6 w-px bg-gray-700/50" />
                </div>

                <input
                  type="text"
                  placeholder="Ask any question about openQuanta"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={chatLoading}
                  className="flex-1 bg-transparent text-white placeholder-gray-600 focus:outline-none text-base md:text-lg py-3 disabled:opacity-60"
                />

                <button
                  type="submit"
                  disabled={chatLoading || !chatInput.trim()}
                  aria-label="Ask openQuanta Assistant"
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-300 hover:bg-white transition-colors duration-200 group/btn disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {chatLoading ? (
                    <Loader2 className="w-5 h-5 text-black animate-spin" />
                  ) : (
                    <CornerDownRight className="w-5 h-5 text-black transition-transform duration-200 group-hover/btn:-rotate-90" />
                  )}
                </button>
              </div>
            </div>

            {(chatResponse || chatError) && (
              <button
                type="button"
                onClick={resetChat}
                aria-label="Clear chat"
                className="text-gray-400 hover:text-white transition-colors shrink-0"
              >
                <CircleX className="w-6 h-6" />
              </button>
            )}
          </form>

          <AnimatePresence mode="wait">
            {chatLoading && (
              <motion.div
                key="chat-loading"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-4 p-5 bg-[#0A0A0A] border border-white/10 rounded-2xl text-left"
              >
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-[#FF4D00]" />
                  <span>Thinking...</span>
                </div>
              </motion.div>
            )}

            {chatError && !chatLoading && (
              <motion.div
                key="chat-error"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-4 p-5 bg-red-500/10 border border-red-500/30 rounded-2xl text-left"
              >
                <p className="text-red-400 text-sm">{chatError}</p>
                <button
                  type="button"
                  onClick={() => handleChatSubmit()}
                  className="mt-2 text-xs text-gray-300 hover:text-white underline"
                >
                  Try again
                </button>
              </motion.div>
            )}

            {chatResponse && !chatLoading && (
              <motion.div
                key="chat-response"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-4 p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl text-left shadow-lg shadow-purple-900/5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Bot className="w-4 h-4 text-[#FF4D00]" />
                  <span className="text-xs font-medium text-gray-400">
                    openQuanta Assistant
                  </span>
                </div>
                <p className="text-gray-200 text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                  {chatResponse}
                </p>
                <button
                  type="button"
                  onClick={resetChat}
                  className="mt-4 text-xs text-gray-500 hover:text-white transition-colors"
                >
                  Ask another question
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="max-w-3xl mx-auto text-left space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`border rounded-2xl transition-all duration-300 ${
                openIndex === index
                  ? "bg-white/5 border-white/10 shadow-lg shadow-purple-900/5"
                  : "bg-transparent border-transparent hover:bg-white/[0.02]"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex items-center justify-between w-full p-6 text-left cursor-pointer focus:outline-none"
              >
                <span
                  className={`text-lg font-medium transition-colors duration-300 ${
                    openIndex === index
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {faq.question}
                </span>
                <span className="ml-4 shrink-0 flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 text-gray-400">
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                      <div className="pt-4">{faq.answer}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
