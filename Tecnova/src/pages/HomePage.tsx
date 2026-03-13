import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Globe, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-tecnova-black via-tecnova-black/80 to-transparent z-10" />
          <img
            src="/Fotos/baner.avif"
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-none tracking-tighter">
              EL FUTURO ES <br />
              <span className="text-tecnova-yellow">AHORA MISMO</span>
            </h1>
            <p className="text-xl text-white/70 max-w-lg">
              En Tecnova, impulsamos la innovación tecnológica para transformar ideas en realidades digitales. Soluciones de vanguardia para un mundo en constante evolución.
            </p>
            <div className="flex gap-4">
              <Link
                to="/products"
                className="px-8 py-4 bg-tecnova-yellow text-black font-bold rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
              >
                Explorar Productos
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/10 transition-colors">
                Nuestros Servicios
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: Zap, title: "Velocidad", desc: "Optimización extrema en cada proceso." },
            { icon: ShieldCheck, title: "Seguridad", desc: "Protección robusta para tus activos." },
            { icon: Globe, title: "Global", desc: "Alcance internacional sin fronteras." },
            { icon: Cpu, title: "Innovación", desc: "Tecnología de última generación." },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors"
            >
              <feature.icon className="w-12 h-12 text-tecnova-yellow mb-6" />
              <h3 className="text-xl font-display font-bold mb-2">{feature.title}</h3>
              <p className="text-white/60 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-tecnova-yellow/20 blur-3xl rounded-full" />
          <img
            src="/Fotos/robot.avif"
            alt="About Tecnova"
            className="rounded-3xl relative z-10 border border-white/10"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl font-display font-bold">Liderando la Revolución Tecnológica</h2>
          <p className="text-white/70 leading-relaxed">
            Con más de una década de experiencia, Tecnova se ha consolidado como el socio tecnológico preferido para empresas que buscan dar el salto hacia la digitalización total. Nuestro equipo de expertos trabaja incansablemente para ofrecer productos que no solo cumplen expectativas, sino que las superan.
          </p>
          <ul className="space-y-4">
            {["Hardware de alto rendimiento", "Software a medida", "Consultoría estratégica", "Soporte 24/7"].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-tecnova-yellow rounded-full" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
