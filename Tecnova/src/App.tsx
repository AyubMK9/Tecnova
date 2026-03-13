/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { LoginPage } from "./pages/LoginPage";
import { AdminPanel } from "./pages/AdminPanel";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsPage } from "./pages/TermsPage";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <Router>
      <div className="min-h-screen bg-tecnova-black text-white selection:bg-tecnova-yellow selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </main>
        
        <footer className="border-t border-white/10 py-12 mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="text-xl font-display font-bold tracking-tighter">
                TEC<span className="text-tecnova-yellow">NOVA</span>
              </span>
              <span className="text-white/40 text-sm">© 2024 Todos los derechos reservados.</span>
            </div>
            <div className="flex gap-8 text-sm text-white/60">
              <Link to="/privacy" className="hover:text-tecnova-yellow transition-colors">Privacidad</Link>
              <Link to="/terms" className="hover:text-tecnova-yellow transition-colors">Términos</Link>
              <Link to="/contact" className="hover:text-tecnova-yellow transition-colors">Contacto</Link>
            </div>
          </div>
        </footer>
      </div>
    </Router>
    </CartProvider>
  );
}

