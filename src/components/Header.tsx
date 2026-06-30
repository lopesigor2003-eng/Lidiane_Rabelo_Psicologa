/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROFESSIONAL_INFO } from "../data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 md:px-8 ${
        scrolled
          ? "bg-brand-light/95 backdrop-blur-md shadow-neo-flat-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo styled elegantly with subtle Neumorphism */}
        <a
          href="#home"
          id="header-logo"
          aria-label="Ir para a página inicial de Lidiane Rabelo"
          className="flex flex-col items-start px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-neo-pressed-sm group bg-brand-light/40"
        >
          <span className="font-serif font-bold text-lg md:text-xl text-brand-coffee tracking-tight">
            Lidiane Rabelo
          </span>
          <span className="text-xs font-sans tracking-widest text-brand-coffee-light uppercase font-medium flex items-center gap-1">
            Psicóloga <span className="text-xs text-amber-600">★</span> <span className="font-mono text-[10px]">{PROFESSIONAL_INFO.crp}</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          id="desktop-nav"
          className="hidden md:flex items-center gap-2 p-1.5 bg-brand-light/60 rounded-full shadow-neo-pressed-sm"
          aria-label="Navegação principal"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-5 py-2 rounded-full text-sm font-semibold text-brand-coffee-light hover:text-brand-coffee transition-all duration-300 hover:shadow-neo-flat-sm active:shadow-neo-pressed-sm focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <a
            href={PROFESSIONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="desktop-header-cta"
            aria-label="Agendar Consulta com Lidiane Rabelo via WhatsApp"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-beige text-brand-coffee font-semibold text-sm rounded-full shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:translate-y-[1px] active:shadow-neo-beige-pressed transition-all duration-300 hover:text-brand-coffee-dark focus:outline-none focus:ring-2 focus:ring-brand-coffee/30"
          >
            <Phone size={14} className="animate-pulse text-brand-coffee" />
            Agendar Consulta
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="mobile-menu-toggle"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="p-3 md:hidden rounded-xl bg-brand-light text-brand-coffee shadow-neo-flat hover:shadow-neo-flat-sm active:shadow-neo-pressed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 mt-2 mx-4 p-5 rounded-2xl bg-brand-light shadow-neo-flat border border-brand-cream/50 md:hidden z-40 flex flex-col gap-4"
          >
            <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-semibold text-brand-coffee-light hover:text-brand-coffee transition-all duration-300 hover:shadow-neo-pressed-sm hover:bg-brand-cream/40 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-2 border-t border-brand-cream/80 flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-xs text-brand-coffee-light/80 px-4">
                <Star size={12} className="text-amber-500 fill-amber-500" />
                <span>+100 Avaliações 5 Estrelas no Google</span>
              </div>
              <a
                href={PROFESSIONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-brand-beige text-brand-coffee font-semibold text-sm rounded-xl shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:shadow-neo-beige-pressed transition-all duration-300"
              >
                <Phone size={14} className="text-brand-coffee" />
                Agendar Consulta
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
