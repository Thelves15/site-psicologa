"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { User, Users, Heart, Baby } from 'lucide-react';

const audiences = [
  { icon: User, title: "Adultos", description: "Busca por autoconhecimento, gestão de carreira, ansiedade, depressão e questões existenciais.", img: "/imagens/adulto.png" },
  { icon: Baby, title: "Adolescentes", description: "Desafios da idade, orientação vocacional, questões de identidade e relacionamento com os pais.", img: "/imagens/adolescente.png" },
  { icon: Heart, title: "Casais", description: "Melhora na comunicação, resolução de conflitos e fortalecimento do vínculo afetivo.", img: "/imagens/casal.png" },
  { icon: Users, title: "Famílias", description: "Mediação de conflitos, melhora na dinâmica familiar e apoio em transições.", img: "/imagens/familia.png" },
];

export default function Audience() {
  return (
    <section id="audience" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">PARA QUEM</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Público Atendido
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Um atendimento especializado e acolhedor para diferentes jornadas e momentos de vida.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg"
            >
              <img src={audience.img} alt={audience.title} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <audience.icon size={28} className="mb-2 text-purple-300" />
                <h3 className="text-2xl font-bold">{audience.title}</h3>
                <p className="opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-300 mt-2">{audience.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
