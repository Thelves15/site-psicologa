"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { motion } from "framer-motion";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-600 font-semibold mb-2">VAMOS CONVERSAR</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Seu primeiro passo para o bem-estar pode ser dado aqui. Envie uma mensagem ou me chame no WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-2xl border border-purple-100/50"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Envie sua mensagem</h3>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input type="text" placeholder="Seu nome" required className="py-6"/>
                <Input type="email" placeholder="Seu e-mail" required className="py-6"/>
                <Input type="tel" placeholder="Telefone/WhatsApp" required className="py-6"/>
                <Textarea placeholder="Como posso te ajudar?" required rows={4} />
                <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  Enviar Mensagem
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Mensagem Enviada!</h3>
                <p className="text-slate-600">Agradeço seu contato. Retornarei em breve.</p>
              </motion.div>
            )}
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              <a href="tel:5511987654321" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-200 transition-colors rounded-lg flex items-center justify-center">
                  <Phone size={24} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Telefone</p>
                  <p className="text-slate-600">(11) 98765-4321</p>
                </div>
              </a>
              <a href="mailto:contato@marianaalves.com.br" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-purple-100 group-hover:bg-purple-200 transition-colors rounded-lg flex items-center justify-center">
                  <Mail size={24} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">E-mail</p>
                  <p className="text-slate-600">contato@marianaalves.com.br</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <MapPin size={24} className="text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Endereço (Presencial)</p>
                  <p className="text-slate-600">Rua das Flores, 456, Sala 12 - Vila Madalena, São Paulo - SP</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl h-64 border border-purple-100/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.145944933923!2d-46.65657158447614!3d-23.56309946763863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1626359996593!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
