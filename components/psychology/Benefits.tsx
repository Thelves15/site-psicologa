"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Smile, Leaf, HeartHandshake, Compass, Sun } from 'lucide-react';

const benefits = [
  { icon: BrainCircuit, text: "Autoconhecimento profundo" },
  { icon: Smile, text: "Equilíbrio emocional" },
  { icon: Leaf, text: "Redução de estresse e ansiedade" },
  { icon: HeartHandshake, text: "Melhora nos relacionamentos" },
  { icon: Compass, text: "Mais clareza para decisões" },
  { icon: Sun, text: "Aumento da autoestima e bem-estar" },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">TRANSFORMAÇÃO</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Benefícios da Terapia
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Investir em sua saúde mental é investir em uma vida com mais qualidade e significado.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg border border-purple-100">
                <benefit.icon className="text-purple-500" size={36} />
              </div>
              <p className="font-semibold text-slate-700">{benefit.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
