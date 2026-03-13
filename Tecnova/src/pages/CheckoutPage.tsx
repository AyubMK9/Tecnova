import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Package, User, Mail, MapPin, Phone, ArrowRight, CheckCircle } from "lucide-react";

export const CheckoutPage: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    city: "",
    zipCode: ""
  });

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-display font-bold mb-4">Tu carrito está vacío</h2>
        <button 
          onClick={() => navigate("/products")}
          className="px-8 py-3 bg-tecnova-yellow text-black font-bold rounded-xl hover:scale-105 transition-transform"
        >
          Ir a la tienda
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderData = {
      customer: formData,
      items: cart,
      total: totalPrice,
      date: new Date().toISOString()
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        setIsSuccess(true);
        clearCart();
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Hubo un error al procesar tu pedido. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto"
        >
          <CheckCircle className="w-12 h-12 text-green-500" />
        </motion.div>
        <div className="space-y-4">
          <h2 className="text-4xl font-display font-bold">¡PEDIDO <span className="text-tecnova-yellow">REALIZADO</span>!</h2>
          <p className="text-white/60 max-w-md mx-auto">
            Gracias por tu compra. Hemos recibido tu pedido y nos pondremos en contacto contigo pronto para coordinar la entrega.
          </p>
        </div>
        <button 
          onClick={() => navigate("/")}
          className="px-8 py-4 bg-tecnova-yellow text-black font-bold rounded-xl hover:scale-105 transition-transform"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-display font-bold mb-12">FINALIZAR <span className="text-tecnova-yellow">PEDIDO</span></h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Formulario */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-tecnova-yellow" />
              Datos de Envío
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Nombre Completo</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                    placeholder="Juan Pérez"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                      placeholder="juan@ejemplo.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Teléfono</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                      placeholder="+34 600 000 000"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Dirección</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                    placeholder="Calle Mayor, 123"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Ciudad</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                    placeholder="Madrid"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Código Postal</label>
                  <input
                    type="text"
                    required
                    value={formData.zipCode}
                    onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-tecnova-yellow outline-none transition-colors"
                    placeholder="28001"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-tecnova-yellow text-black font-bold rounded-xl mt-4 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? "Procesando..." : "Confirmar Pedido"}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Resumen */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sticky top-24">
            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Package className="w-5 h-5 text-tecnova-yellow" />
              Resumen del Pedido
            </h2>
            
            <div className="space-y-4 mb-8">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-white/40">Cant: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-mono text-tecnova-yellow">${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-4">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Envío</span>
                <span className="text-green-500 font-bold">GRATIS</span>
              </div>
              <div className="flex justify-between text-xl font-display font-bold pt-4 border-t border-white/10">
                <span>TOTAL</span>
                <span className="text-tecnova-yellow">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
