"use client";

import React from "react";
import { GraduationCap, Award, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-[4/5]">
              <img
                src="/imagens/marina-sobre.png"
                alt="Mariana Alves - Psicóloga"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent" />
            </div>
             <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <p className="text-purple-600 font-semibold mb-2">SOBRE MIM</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Mariana Alves, Psicóloga Clínica
              </h2>
              
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Olá! Sou apaixonada por entender a mente humana e ajudar pessoas a encontrarem seu caminho para uma vida mais plena e feliz. Minha jornada na psicologia começou com o desejo de oferecer um espaço de escuta e acolhimento.
              </p>

              <p className="text-lg text-slate-600 leading-relaxed">
                Acredito que a terapia é uma poderosa ferramenta de autoconhecimento e transformação. Meu compromisso é caminhar ao seu lado, com ética, respeito e uma abordagem totalmente focada nas suas necessidades.
              </p>
            </div>

            {/* Credentials */}
            <div className="space-y-6 pt-4 border-t border-purple-100">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">Formação de Excelência</h3>
                  <p className="text-slate-600">Graduação em Psicologia e Pós-graduação em Terapia Cognitivo-Comportamental.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HeartHandshake size={24} className="text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">Valores Pessoais</h3>
                  <p className="text-slate-600">Empatia, respeito, ética e compromisso com seu bem-estar são os pilares do meu trabalho.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}