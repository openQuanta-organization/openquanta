"use client";

import React from "react";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import LogosSlider from "@/app/components/LogosSlider";
import BuildingBlocks from "@/app/components/BuildingBlocks";
import HowItWorks from "@/app/components/howitworks";
import Features from "@/app/components/Features";
import About from "@/app/components/About";
import Testimonials from "@/app/components/Testimonials";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="w-full bg-black text-white selection:bg-orange-500/30">
      <Navbar />
      <Hero />
      <LogosSlider />
      <BuildingBlocks />
      <HowItWorks />
      <Features />
      <About />
      <Testimonials />
      <Footer />
    </main>
  );
}
