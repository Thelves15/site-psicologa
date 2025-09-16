"use client";

import React from "react";
import { Instagram, Facebook, Linkedin, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Linkedin, href: "#" }
  ];
  
  return (
    <footer className="bg-slate-800 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 text-center lg:text-left">
          {/* Brand */}
          <div className="space-y-4 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-2 font-bold text-2xl text-white">
              <Heart className="text-purple-400"/>
              Mariana Alves Psicologia
            </div>
            <p className="text-slate-400 max-w-sm">
              Cuidado, acolhimento e técnica para sua jornada de bem-estar emocional.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Informações</h4>
            <div className="space-y-2 text-slate-400">
              <p>(11) 98765-4321</p>
              <p>contato@marianaalves.com.br</p>
              <p>CRP: 06/123456</p>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Siga-me</h4>
            <div className="flex gap-4 justify-center lg:justify-start">
              {socialLinks.map(({ icon: Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-slate-700 hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} Mariana Alves Psicologia. Todos os direitos reservados.
          </p>
           <p className="mt-2">Site desenvolvido com <Heart className="inline h-4 w-4 text-purple-500" /> por Thelves.</p>
        </div>
      </div>
    </footer>
  );
}
