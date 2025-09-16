"use client";

import React from "react";
import { Heart, Baby, Users, Video } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/app/components/ui/button";

export default function Services() {
  const services = [
    {
      icon: Heart,
      title: "Psicoterapia Individual",
      description: "Um espaço seu, para autoconhecimento, gestão de emoções e desenvolvimento pessoal."
    },
    {
      icon: Baby,
      title: "Psicoterapia Infantil",
      description: "Acolhimento e técnicas lúdicas para ajudar crianças a expressarem seus sentimentos."
    },
    {
      icon: Users,
      title: "Terapia de Casal",
      description: "Fortaleça a comunicação, resolva conflitos e reencontre a harmonia no relacionamento."
    },
    {
      icon: Video,
      title: "Atendimento Online",
      description: "Terapia com a mesma qualidade e segurança, no conforto da sua casa."
    }
  ];
  
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">COMO POSSO AJUDAR</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Serviços Terapêuticos
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Cuidado especializado para cada fase e necessidade da sua vida.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50/50 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:bg-white border border-transparent hover:border-purple-200 transition-all duration-300 flex flex-col text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <service.icon size={32} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex-grow">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6 flex-grow">
                {service.description}
              </p>
              <Button
                variant="outline"
                onClick={scrollToContact}
                className="mt-auto border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white"
              >
                Saiba mais
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}