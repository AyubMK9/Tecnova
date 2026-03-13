import React from "react";
import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";

export const PrivacyPolicy: React.FC = () => {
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
              <ShieldCheck className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-4xl font-display font-bold tracking-tighter">
              Política de <span className="text-tecnova-yellow">Privacidad</span>
            </h1>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Información que recopilamos</h2>
              <p>
                En TECNOVA, recopilamos información personal que usted nos proporciona directamente al realizar una compra, crear una cuenta o contactarnos. Esto incluye nombre, dirección de correo electrónico, dirección de envío, número de teléfono e información de pago procesada de forma segura.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Uso de la información</h2>
              <p>
                Utilizamos su información para procesar sus pedidos, gestionar su cuenta, mejorar nuestros servicios y, si usted lo autoriza, enviarle comunicaciones promocionales sobre nuestros productos informáticos y ofertas especiales.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Protección de datos</h2>
              <p>
                Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos personales contra acceso no autorizado, alteración o divulgación. Sus transacciones se realizan a través de pasarelas de pago seguras con cifrado SSL.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Cookies</h2>
              <p>
                Nuestro sitio utiliza cookies para mejorar su experiencia de navegación, recordar sus preferencias y analizar el tráfico del sitio. Puede configurar su navegador para rechazar las cookies, aunque esto podría afectar la funcionalidad de la tienda.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Sus derechos</h2>
              <p>
                Usted tiene derecho a acceder, rectificar o eliminar sus datos personales en cualquier momento. Para ejercer estos derechos, puede contactarnos a través de nuestro formulario de contacto o enviando un correo a soporte@tecnova.com.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Cambios en esta política</h2>
              <p>
                Nos reservamos el derecho de actualizar esta política de privacidad. Cualquier cambio será publicado en esta página con la fecha de actualización correspondiente.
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
