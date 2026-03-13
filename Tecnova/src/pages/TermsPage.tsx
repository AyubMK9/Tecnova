import React from "react";
import { motion } from "motion/react";
import { FileText } from "lucide-react";

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-tecnova-black text-white pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-tecnova-yellow rounded-2xl">
              <FileText className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-4xl font-display font-bold tracking-tighter">
              Términos y <span className="text-tecnova-yellow">Condiciones</span>
            </h1>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Aceptación de los Términos</h2>
              <p>
                Al acceder y utilizar el sitio web de TECNOVA, usted acepta cumplir y estar sujeto a los siguientes términos y condiciones de uso. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestro sitio.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Productos y Precios</h2>
              <p>
                Nos esforzamos por mostrar con precisión los colores y detalles de nuestros productos informáticos. Sin embargo, no garantizamos que la visualización en su monitor sea exacta. Los precios están sujetos a cambios sin previo aviso y TECNOVA se reserva el derecho de modificar o discontinuar productos en cualquier momento.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Garantía de Hardware</h2>
              <p>
                Todos nuestros componentes y equipos cuentan con la garantía legal vigente. La garantía cubre defectos de fabricación pero no daños causados por uso indebido, manipulación interna por personal no autorizado o sobretensiones eléctricas.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Envíos y Devoluciones</h2>
              <p>
                Los plazos de entrega son estimativos. TECNOVA no se hace responsable por retrasos ajenos a nuestra gestión. Para devoluciones, el producto debe estar en su embalaje original, sin signos de uso y con todos sus accesorios, dentro del plazo de 14 días naturales tras la recepción.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Propiedad Intelectual</h2>
              <p>
                Todo el contenido de este sitio, incluyendo textos, gráficos, logos e imágenes, es propiedad de TECNOVA o de sus proveedores de contenido y está protegido por las leyes de propiedad intelectual.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Limitación de Responsabilidad</h2>
              <p>
                TECNOVA no será responsable de ningún daño directo, indirecto o incidental que resulte del uso o la incapacidad de usar nuestros productos o servicios.
              </p>
            </section>

            <p className="text-sm pt-8 border-t border-white/10">
              Última actualización: 13 de marzo de 2026
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
