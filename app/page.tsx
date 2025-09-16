"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { motion } from "framer-motion";

// Importando todos os componentes da página
import Header from "@/components/psychology/Header";
import Hero from "@/components/psychology/Hero";
import About from "@/components/psychology/About";
import Mission from "@/components/psychology/Mission";
import Services from "@/components/psychology/Services";
import Benefits from "@/components/psychology/Benefits";
import Audience from "@/components/psychology/Audience";
import Approach from "@/components/psychology/Approach";
import Process from "@/components/psychology/Process";
import FAQ from "@/components/psychology/FAQ";
import Testimonials from "@/components/psychology/Testimonials";
import CTA from "@/components/psychology/CTA";
import Contact from "@/components/psychology/Contact";
import Footer from "@/components/psychology/Footer";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-purple-50/30 text-slate-700">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      <main>
        <Hero />
        <About />
        <Mission />
        <Services />
        <Benefits />
        <Audience />
        <Approach />
        <Process />
        <FAQ />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      
      <Footer />
      
      {/* Botão Flutuante do WhatsApp */}
      <motion.a
        href="https://wa.me/5511987654321"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 2, type: "spring", stiffness: 100 }}
        whileHover={{ scale: 1.1, rotate: 10 }}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl flex items-center justify-center"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </motion.a>
    </div>
  );
}