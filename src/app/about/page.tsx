"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const sections = [
  {
    id: "provenance",
    title: "Soulbound Provenance",
    index: "01",
    summary:
      "Every paper submitted on openQuanta stays permanently readable on Arweave and mints a non-transferable Metaplex Core Authorship NFT on Solana tied to the author and up to 5 co-authors.",
    artifacts: [
      "AuthorProfile & ReviewerProfile PDAs",
      "Paper PDA with sequential OQ-XXXXXXX ID",
      "Soulbound Metaplex Core Asset (FreezeDelegate)",
    ],
  },
  {
    id: "pqc",
    title: "NIST PQC Security",
    index: "02",
    summary:
      "Permanent Arweave data faces Harvest-Now-Decrypt-Later exposure. openQuanta uses exclusively audited NIST primitives — zero custom cryptography — keeping on-chain overhead to +64 bytes per paper.",
    artifacts: [
      "FIPS 203 (ML-KEM-768) + X25519 + AES-256-GCM dataset encryption",
      "FIPS 204 (ML-DSA-65) / FIPS 205 (SLH-DSA) manifest attestation",
      "pqc_pubkey_hash aligned with Solana 2027 SIMD-0759",
    ],
  },
  {
    id: "verification",
    title: "USDC Verification Bounties",
    index: "03",
    summary:
      "Instead of printing inflationary tokens for subjective reviews, sponsors escrow fixed USDC bounties for objectively reproducible claims (code, benchmarks, proofs, datasets).",
    artifacts: [
      "VerificationBounty escrow PDA",
      "ReviewSubmission with Arweave proof URI + stake",
      "On-chain ReviewerProfile reputation & slash tracking",
    ],
  },
  {
    id: "x402-licensing",
    title: "x402 USDC Licensing",
    index: "04",
    summary:
      "Verified datasets publish llms.txt, MCP discovery metadata, and HTTP 402 Payment Required endpoints. Autonomous AI agents and labs settle in Solana USDC with zero signup or chargebacks.",
    artifacts: [
      "On-chain LicenseReceipt PDA (opt-in legal clarity)",
      "Short-lived signed download URL + KMS key unwrap",
      "Sub-second finality, zero card processing fees",
    ],
  },
  {
    id: "royalties",
    title: "Automated Royalty Splitter",
    index: "05",
    summary:
      "Every commercial USDC license payment credits a pull-based RoyaltySplitter PDA so contributors withdraw directly with zero unbounded loops.",
    artifacts: [
      "75% Authors & Co-Authors",
      "20% Verified Reviewers",
      "5% Protocol Treasury (v2 adds No-Loss Vault patrons: 60/20/15/5)",
    ],
  },
];

const AboutPage = () => {
  const [activeSection, setActiveSection] = useState(sections[0].id);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />

      <div className="absolute top-0 left-0 w-full h-[100vh] pointer-events-none z-0 overflow-hidden">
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
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-24 max-w-3xl"
        >
          <span className="text-[#FF4D00] text-xs font-mono uppercase tracking-widest mb-4 block">
            Protocol Overview &bull; v1 Standard
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            How openQuanta Works
          </h1>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
            A lean, 100% Solana &amp; Arweave protocol built around quantum-safe
            authorship provenance, objective USDC verification bounties, and automated
            x402 licensing for AI agents and labs.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={siteConfig.getStartedUrl}
              className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors"
            >
              Start Building
            </a>
            <Link
              href="/#faq"
              className="text-gray-300 border border-white/15 px-6 py-3 rounded-full hover:text-white hover:bg-white/5 transition-colors font-medium"
            >
              Ask the AI Assistant
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 relative z-10">
          <div className="hidden lg:block lg:col-span-4 relative">
            <div className="sticky top-32 pl-6 border-l border-gray-800">
              <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">
                Protocol Layers
              </h3>
              <ul className="space-y-5">
                {sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li key={section.id} className="relative">
                      {isActive && (
                        <motion.div
                          layoutId="activeDot"
                          className="absolute -left-[27px] top-2 w-1.5 h-1.5 rounded-full bg-[#FF4D00]"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`text-left transition-all duration-200 ${
                          isActive
                            ? "text-white font-semibold pl-2"
                            : "text-gray-500 hover:text-gray-300"
                        }`}
                      >
                        <span className="text-base mr-2.5">{section.title}</span>
                        <span className="text-[10px] font-mono opacity-60">
                          {section.index}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-8 space-y-12">
            {sections.map((section) => (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5 }}
                className="scroll-mt-32 rounded-2xl bg-[#0A0A0A] border border-white/10 p-8 md:p-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono text-[#FF4D00] font-bold">
                    {section.index}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                  {section.summary}
                </p>
                <ul className="space-y-2.5 pt-5 border-t border-white/10">
                  {section.artifacts.map((artifact) => (
                    <li
                      key={artifact}
                      className="flex items-center gap-3 text-sm font-mono text-gray-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] shrink-0" />
                      {artifact}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;
