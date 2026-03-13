import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Settings, ShoppingBag, Home, Info, PhoneCall, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "motion/react";

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("adminToken");
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <nav className="border-b border-white/10 bg-tecnova-black/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo con imagen */}
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/Fotos/logo1.png" 
              alt="Logo Tecnova" 
              className="w-12 h-12 object-contain" 
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium hover:text-tecnova-yellow transition-colors flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Inicio
            </Link>
            <Link
              to="/products"
              className="text-sm font-medium hover:text-tecnova-yellow transition-colors flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Productos
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium hover:text-tecnova-yellow transition-colors flex items-center gap-2"
            >
              <Info className="w-4 h-4" />
              Sobre Nosotros
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium hover:text-tecnova-yellow transition-colors flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              Contacto
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="relative p-2 hover:bg-white/5 rounded-full transition-colors group"
            >
              <ShoppingCart className="w-6 h-6 group-hover:text-tecnova-yellow transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-tecnova-yellow text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-tecnova-black">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Desktop Admin/Login */}
            <div className="hidden md:flex items-center gap-4 border-l border-white/10 pl-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/admin"
                    className="text-sm font-medium hover:text-tecnova-yellow transition-colors flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    Admin
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium hover:text-red-500 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Salir
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 bg-tecnova-yellow text-black text-sm font-bold rounded-full hover:scale-105 transition-transform"
                >
                  Admin Login
                </Link>
              )}
            </div>

            {/* Hamburger Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-white/5 rounded-xl transition-colors text-tecnova-yellow"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-tecnova-black overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <Home className="w-5 h-5 text-tecnova-yellow" />
                <span className="font-medium">Inicio</span>
              </Link>
              <Link
                to="/products"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <ShoppingBag className="w-5 h-5 text-tecnova-yellow" />
                <span className="font-medium">Productos</span>
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <Info className="w-5 h-5 text-tecnova-yellow" />
                <span className="font-medium">Sobre Nosotros</span>
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <PhoneCall className="w-5 h-5 text-tecnova-yellow" />
                <span className="font-medium">Contacto</span>
              </Link>
              
              <div className="pt-4 border-t border-white/5">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <Link
                      to="/admin"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <Settings className="w-5 h-5 text-tecnova-yellow" />
                      <span className="font-medium">Admin</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-red-500/10 text-red-500 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">Salir</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full py-4 bg-tecnova-yellow text-black text-center font-bold rounded-xl"
                  >
                    Admin Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};