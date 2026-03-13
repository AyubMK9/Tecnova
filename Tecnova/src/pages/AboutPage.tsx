import React from "react";
import { motion } from "motion/react";
import { Users, Target, Award, Rocket } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-24">
      <section className="text-center space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-display font-bold"
        >
          SOBRE <span className="text-tecnova-yellow">NOSOTROS</span>
        </motion.h1>
        <p className="text-xl text-white/60 max-w-3xl mx-auto">
          En Tecnova, no solo vendemos tecnología; construimos el puente hacia el futuro digital. Somos un equipo apasionado por la innovación y la excelencia.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl font-display font-bold">Nuestra Misión</h2>
          <p className="text-white/70 leading-relaxed text-lg">
            Nuestra misión es democratizar el acceso a la tecnología de vanguardia, proporcionando soluciones que potencien la creatividad y la productividad de nuestros clientes. Creemos que la tecnología debe ser una herramienta de empoderamiento.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <Users className="w-8 h-8 text-tecnova-yellow mb-4" />
              <h3 className="font-bold mb-1">+5000</h3>
              <p className="text-xs text-white/40 uppercase tracking-widest">Clientes Felices</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <Award className="w-8 h-8 text-tecnova-yellow mb-4" />
              <h3 className="font-bold mb-1">10 Años</h3>
              <p className="text-xs text-white/40 uppercase tracking-widest">De Experiencia</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="/Fotos/stock.avif" 
            alt="Team" 
            className="rounded-3xl border border-white/10 shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Target, title: "Visión", desc: "Ser el referente global en innovación tecnológica y soluciones digitales integrales." },
          { icon: Rocket, title: "Innovación", desc: "Constantemente exploramos nuevas fronteras para ofrecer lo último en hardware y software." },
          { icon: Award, title: "Calidad", desc: "Cada producto en nuestro catálogo pasa por rigurosos estándares de excelencia." },
        ].map((item, i) => (
          <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center space-y-4">
            <item.icon className="w-12 h-12 text-tecnova-yellow mx-auto" />
            <h3 className="text-2xl font-display font-bold">{item.title}</h3>
            <p className="text-white/60">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
