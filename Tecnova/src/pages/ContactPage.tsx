import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-16">
      <div className="text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-display font-bold"
        >
          PONTE EN <span className="text-tecnova-yellow">CONTACTO</span>
        </motion.h1>
        <p className="text-xl text-white/60">Estamos aquí para resolver tus dudas y potenciar tus proyectos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="space-y-8">
            <h2 className="text-3xl font-display font-bold">Información de Contacto</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-tecnova-yellow transition-colors">
                  <Mail className="w-6 h-6 text-tecnova-yellow" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Email</p>
                  <p className="text-lg">contacto@tecnova.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-tecnova-yellow transition-colors">
                  <Phone className="w-6 h-6 text-tecnova-yellow" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Teléfono</p>
                  <p className="text-lg">+34 900 123 456</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-tecnova-yellow transition-colors">
                  <MapPin className="w-6 h-6 text-tecnova-yellow" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Ubicación</p>
                  <p className="text-lg">Tech District, Madrid, España</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-tecnova-yellow rounded-3xl text-black">
            <h3 className="text-2xl font-display font-bold mb-2">Horario de Atención</h3>
            <p className="font-medium">Lunes a Viernes: 09:00 - 18:00</p>
            <p className="font-medium">Sábados: 10:00 - 14:00</p>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 space-y-8">
          <h2 className="text-3xl font-display font-bold">Envíanos un mensaje</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Nombre</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                  placeholder="tu@email.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">Asunto</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                placeholder="¿En qué podemos ayudarte?"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">Mensaje</label>
              <textarea 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors h-32 resize-none"
                placeholder="Escribe tu mensaje aquí..."
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-tecnova-yellow text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95"
            >
              <Send className="w-5 h-5" />
              Enviar Mensaje
            </button>
          </form>

          {submitted && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 text-center"
            >
              ¡Mensaje enviado con éxito! Te contactaremos pronto.
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
