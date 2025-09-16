"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Ear, MessageSquare, Repeat } from 'lucide-react';

const steps = [
  { icon: Ear, title: "Primeira Consulta", description: "Um momento de escuta atenta para entender suas necessidades e definirmos juntos os objetivos da terapia." },
  { icon: MessageSquare, title: "Sessões Recorrentes", description: "Encontros semanais (ou quinzenais) para explorar questões, desenvolver novas habilidades e trabalhar em direção às suas metas." },
  { icon: Repeat, title: "Acompanhamento", description: "Avaliação contínua do seu progresso, ajustando a abordagem para garantir que a terapia seja sempre eficaz para você." },
];

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">A JORNADA</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Como é o Processo da Terapia
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Um caminho estruturado e acolhedor, do início ao fim.
          </p>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-purple-200 -translate-y-1/2" />
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-md z-10 relative">
                  <step.icon className="text-purple-600" size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
