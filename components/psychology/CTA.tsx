"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { motion } from "framer-motion";

export default function CTA() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-800">
            Pronto para dar o primeiro passo?
          </h2>
          <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mt-4 mb-8">
            A jornada para o bem-estar começa com uma decisão. Estou aqui para te guiar nesse caminho.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-xl text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-all duration-300 group transform hover:scale-105"
            >
              Agendar uma conversa
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a 
              href="https://wa.me/5511987654321" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-lg font-semibold border-2 border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white px-8 py-4 transition-all duration-300 transform hover:scale-105"
            >
              Falar no WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
