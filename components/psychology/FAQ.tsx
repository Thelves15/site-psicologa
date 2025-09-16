"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/app/components/ui/accordion";

const faqs = [
  {
    question: "Quanto tempo dura uma sessão de terapia?",
    answer: "Cada sessão tem a duração de 50 minutos. É um tempo pensado para que possamos explorar suas questões com profundidade e cuidado."
  },
  {
    question: "A terapia online realmente funciona?",
    answer: "Sim! Diversos estudos e a prática clínica comprovam que a terapia online tem a mesma eficácia da presencial. Oferece mais flexibilidade e conforto, mantendo a total segurança e confidencialidade."
  },
  {
    question: "Aceita plano de saúde?",
    answer: "No momento, não atendo diretamente por planos de saúde. No entanto, forneço recibo para que você possa solicitar o reembolso junto ao seu convênio, de acordo com as políticas do seu plano."
  },
  {
    question: "Qual a frequência das sessões?",
    answer: "A frequência ideal é geralmente semanal, principalmente no início do processo, para criarmos um bom vínculo e ritmo de trabalho. Conforme o progresso, podemos ajustar para sessões quinzenais."
  },
  {
    question: "Tudo o que eu disser será confidencial?",
    answer: "Absolutamente. O sigilo é um princípio fundamental da psicologia e é protegido por lei e pelo Código de Ética Profissional. Tudo o que for discutido na sessão é estritamente confidencial."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">DÚVIDAS COMUNS</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Esclarecendo os principais pontos para você começar sua jornada com tranquilidade.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem value={`item-${index}`} className="bg-white rounded-xl shadow-sm border border-purple-100/80 px-6">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-slate-600 text-base leading-relaxed pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
