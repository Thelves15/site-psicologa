"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Users, Puzzle } from 'lucide-react';
import Image from 'next/image';

export default function Approach() {
  return (
    <section id="approach" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-purple-600 font-semibold mb-2">COMO FUNCIONA</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
              Minha Abordagem Terapêutica
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              Minha prática é fundamentada na <strong>Terapia Cognitivo-Comportamental (TCC)</strong>, uma abordagem cientificamente comprovada e focada em resultados. A TCC nos ajuda a entender como nossos pensamentos, sentimentos e comportamentos estão interligados.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Juntos, identificaremos padrões de pensamento disfuncionais e desenvolveremos estratégias práticas para mudá-los, promovendo uma melhora significativa no seu bem-estar. O foco é no presente e na construção de um futuro mais saudável.
            </p>
          </div>
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
              <img 
                src="/imagens/mente.png" 
                alt="Cerebro e engrenagens simbolizando o pensamento" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}