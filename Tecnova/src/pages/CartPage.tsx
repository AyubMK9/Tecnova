import React from "react";
import { useCart } from "../context/CartContext";
import { Trash2, Minus, Plus, ShoppingCart, ArrowLeft, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 px-4">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center">
          <ShoppingCart className="w-12 h-12 text-white/20" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-display font-bold">Tu carrito está <span className="text-tecnova-yellow">vacío</span></h2>
          <p className="text-white/40">Parece que aún no has añadido ningún componente a tu pedido.</p>
        </div>
        <Link
          to="/products"
          className="px-8 py-4 bg-tecnova-yellow text-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <ArrowLeft className="w-5 h-5" />
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-display font-bold mb-12">TU <span className="text-tecnova-yellow">CARRITO</span></h1>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-6 p-6 bg-white/5 border border-white/10 rounded-3xl items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 space-y-1">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-tecnova-yellow font-mono">${item.price.toLocaleString()}</p>
              </div>
              
              <div className="flex items-center gap-4 bg-black/40 p-2 rounded-xl border border-white/5">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 hover:text-tecnova-yellow transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-8 text-center font-bold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 hover:text-tecnova-yellow transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="p-3 text-white/20 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
              >
                <Trash2 className="w-6 h-6" />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 sticky top-24">
            <h2 className="text-2xl font-display font-bold">Resumen del <span className="text-tecnova-yellow">Pedido</span></h2>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Productos ({totalItems})</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Envío</span>
                <span className="text-emerald-500 font-bold">GRATIS</span>
              </div>
              <div className="h-px bg-white/10 pt-4" />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-tecnova-yellow">${totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <Link 
              to="/checkout"
              className="w-full py-4 bg-tecnova-yellow text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95 shadow-lg shadow-tecnova-yellow/20"
            >
              <CreditCard className="w-5 h-5" />
              Finalizar Compra
            </Link>

            <p className="text-[10px] text-center text-white/20 uppercase tracking-widest">
              Pago seguro garantizado por Tecnova Systems
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
