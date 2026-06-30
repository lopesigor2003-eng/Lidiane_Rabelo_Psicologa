/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { Phone } from "lucide-react";
import { motion } from "motion/react";
import { PROFESSIONAL_INFO } from "./data";

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-light flex flex-col selection:bg-brand-beige selection:text-brand-coffee-dark overflow-x-hidden">
      {/* 1. Header (Navigation & Identity) */}
      <Header />

      {/* Main Content Wrapper using semantic <main> tag */}
      <main className="flex-grow">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. About Section (Sobre Lidiane) */}
        <AboutSection />

        {/* 4. Services Section (Abordagem e Especialidades) */}
        <ServicesSection />

        {/* 5. Gallery Section (Espaço Físico) */}
        <GallerySection />

        {/* 6. Testimonials Section (Relato de Pacientes) */}
        <Testimonials />

        {/* 7. Contact Section (Formulários & Mapas) */}
        <ContactSection />
      </main>

      {/* 8. Footer (Rodapé com Acessibilidade e Links) */}
      <Footer />

      {/* Floating Neumorphic WhatsApp button for fast conversion */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <a
          href={PROFESSIONAL_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Iniciar atendimento por WhatsApp"
          className="flex items-center gap-2 p-3.5 sm:p-4 rounded-full bg-brand-beige text-brand-coffee shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:shadow-neo-beige-pressed transition-all duration-300 group hover:scale-105"
        >
          <Phone size={20} className="stroke-[2.5] animate-pulse group-hover:rotate-12 transition-transform duration-300" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-xs font-bold uppercase tracking-wider whitespace-nowrap block">
            Fale Comigo
          </span>
        </a>
      </motion.div>
    </div>
  );
}
