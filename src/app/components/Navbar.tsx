"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Architecture", href: "/#architecture" },
    { name: "FAQ & AI", href: "/#faq" },
    { name: "About", href: "/about" },
  ];

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.12, ease: "easeInOut", when: "afterChildren" },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.12,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants: Variants = {
    closed: {
      opacity: 0,
      x: 12,
      transition: { type: "spring", stiffness: 400, damping: 30, mass: 0.6 },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 400, damping: 30, mass: 0.6 },
    },
  };

  return (
    <>
      <nav className="fixed tracking-tighter top-0 left-0 right-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md text-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="z-10 shrink-0 cursor-pointer text-xl font-bold tracking-tight"
          >
            <Image
              src="/images/openquantalogo.svg"
              alt="openQuanta logo"
              width={130}
              height={50}
              priority
            />
          </Link>

          <div className="hidden absolute left-1/2 -translate-x-1/2 md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="z-10 flex items-center gap-4">
            <a
              href={siteConfig.signInUrl}
              className="hidden text-sm font-medium text-white transition-opacity hover:opacity-80 md:block"
            >
              Sign In
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-xs font-medium tracking-widest text-gray-300 md:hidden border border-gray-700 rounded-full px-3 py-1 hover:bg-white/10 hover:text-white transition"
            >
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? "Close" : "Menu"}
              </motion.span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="flex flex-col items-end space-y-4 border-b border-white/10 bg-black px-6 pb-6 pt-2 md:hidden overflow-hidden"
            >
              {links.map((link) => (
                <motion.div key={link.name} variants={itemVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-lg font-medium text-gray-300 hover:text-white"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <motion.a
                href={siteConfig.signInUrl}
                onClick={() => setIsOpen(false)}
                variants={itemVariants}
                className="mt-4 border-t border-white/10 pt-4 text-lg font-bold text-white w-full text-right"
              >
                Sign In
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="h-20" />
    </>
  );
};

export default Navbar;
