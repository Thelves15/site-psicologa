"use client";

import React, { useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Juliana M.",
      text: "Encontrei na Mariana uma profissional incrível, que me ajudou a ver minhas questões por outra perspectiva. Sou muito grata pela transformação que a terapia trouxe para minha vida.",
      rating: 5,
    },
    {
      name: "Ricardo e Bia",
      text: "A terapia de casal salvou nosso relacionamento. Aprendemos a nos comunicar melhor e a resolver nossos conflitos com mais maturidade. Recomendamos de olhos fechados.",
      rating: 5,
    },
    {
      name: "Felipe Costa",
      text: "Eu era cético em relação à terapia online, mas a experiência foi surpreendentemente positiva. A Mariana cria um ambiente seguro e acolhedor, mesmo à distância.",
      rating: 5,
    }
  ];
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">DEPOIMENTOS</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Histórias que Inspiram
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Relatos de quem já trilhou a jornada do autoconhecimento.
          </p>
        </div>

        <div className="relative h-80">
          <AnimatePresence>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col justify-center items-center text-center"
            >
              <Quote size={40} className="absolute top-6 left-6 opacity-10" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-300 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg lg:text-xl font-medium mb-6 italic leading-relaxed max-w-2xl">
                "{testimonials[currentIndex].text}"
              </blockquote>
              <p className="text-lg font-semibold text-white/90">
                - {testimonials[currentIndex].name}
              </p>
              <Quote size={40} className="absolute bottom-6 right-6 opacity-10 transform rotate-180" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-purple-500 scale-125' : 'bg-purple-200'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
