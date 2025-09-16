"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Gem } from 'lucide-react';

const MissionItem = ({ icon: Icon, title, text, delay }: { icon: any, title: string, text: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="bg-white p-8 rounded-2xl shadow-lg border border-purple-100/50 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
  >
    <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
      <Icon className="text-purple-600" size={32} />
    </div>
    <h3 className="text-2xl font-bold text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{text}</p>
  </motion.div>
);

export default function Mission() {
  return (
    <section id="mission" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <MissionItem
            icon={Target}
            title="Missão"
            text="Promover saúde mental e bem-estar, oferecendo um espaço terapêutico seguro, acolhedor e transformador para todos."
            delay={0.1}
          />
          <MissionItem
            icon={Eye}
            title="Visão"
            text="Ser referência em psicoterapia humanizada, contribuindo para uma sociedade onde o cuidado com a saúde emocional seja uma prioridade."
            delay={0.2}
          />
          <MissionItem
            icon={Gem}
            title="Valores"
            text="Ética, empatia, respeito à individualidade, confidencialidade, e compromisso com o desenvolvimento de cada paciente."
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}