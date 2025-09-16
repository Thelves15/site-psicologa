"use client";

import React from "react";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-24 pb-16 lg:pt-32 lg:pb-24 relative overflow-hidden bg-white">
      <div className="absolute -z-10 top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_rgba(192,132,252,0.1),_transparent_40%)]" />
      <div className="absolute -z-10 bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_rgba(129,140,248,0.1),_transparent_40%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-slate-800 leading-tight mb-6"
            >
              Cuidando da sua{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                saúde emocional
              </span>{" "}
              com empatia e profissionalismo.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed"
            >
              Um espaço seguro e acolhedor onde você pode encontrar o equilíbrio e o bem-estar que busca.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-xl text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg transition-all duration-300 group transform hover:scale-105"
              >
                Agende sua consulta
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square lg:aspect-[4/5]">
              <img
                src="/imagens/mariana-hero.png"
                alt="Psicóloga em ambiente acolhedor"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}