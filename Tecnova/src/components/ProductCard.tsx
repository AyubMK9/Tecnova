import React from "react";
import { Product } from "../types";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-tecnova-yellow/50 transition-all duration-300">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <button
            onClick={handleAdd}
            className={`w-full py-2 ${added ? 'bg-emerald-500' : 'bg-tecnova-yellow'} text-black font-bold rounded-lg flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform`}
          >
            {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            {added ? "¡Añadido!" : "Añadir al carrito"}
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-display font-bold group-hover:text-tecnova-yellow transition-colors">
            {product.name}
          </h3>
          <span className="text-tecnova-yellow font-mono font-bold">
            ${product.price.toLocaleString()}
          </span>
        </div>
        <p className="text-sm text-white/60 line-clamp-2">
          {product.description}
        </p>
      </div>
    </div>
  );
};
