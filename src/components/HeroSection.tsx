/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Star, ShieldCheck, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";
import { HERO_CONTENT, PROFESSIONAL_INFO } from "../data";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-brand-light"
      aria-label="Introdução e Boas-vindas"
    >
      {/* Decorative organic background blobs styled with soft neumorphism */}
      <div className="absolute top-1/4 left-5 w-72 h-72 rounded-full bg-brand-beige/20 blur-3xl -z-10 animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-1/4 right-5 w-96 h-96 rounded-full bg-brand-cream/30 blur-3xl -z-10 animate-pulse duration-[12000ms]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start gap-6 text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Rating Trust Badge */}
          <div
            id="hero-rating-badge"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-light shadow-neo-flat-sm text-sm text-brand-coffee font-medium hover:shadow-neo-pressed-sm transition-all duration-300"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-amber-500 fill-amber-500" />
              ))}
            </div>
            <span className="font-bold text-brand-coffee-dark font-mono">{PROFESSIONAL_INFO.rating}</span>
            <span className="text-xs text-brand-coffee-light/80 border-l border-brand-coffee/10 pl-2">
              {PROFESSIONAL_INFO.reviewsCount}
            </span>
          </div>

          {/* Heading 1 (The single H1 on the page for SEO optimization) */}
          <h1 className="font-serif text-3.5xl sm:text-4xl md:text-5xl lg:text-[42px] xl:text-[46px] text-brand-coffee font-bold leading-[1.15] tracking-tight">
            Lidiane Rabelo: <br />
            <span className="text-brand-coffee-light font-normal italic font-serif">
              Cuidando da Sua Saúde Mental
            </span>{" "}
            com Acolhimento e Expertise.
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-brand-coffee-light leading-relaxed max-w-xl font-light">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Small Feature Tags for Fast Trust */}
          <div className="flex flex-wrap gap-3 mt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-coffee-light font-semibold px-3 py-1.5 rounded-full bg-brand-cream shadow-neo-flat-sm">
              <ShieldCheck size={13} className="text-[#8B5E5A]" />
              CRP Ativo 12/15181
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-coffee-light font-semibold px-3 py-1.5 rounded-full bg-brand-cream shadow-neo-flat-sm">
              <HeartHandshake size={13} className="text-[#8B5E5A]" />
              Público Feminino 18-65 anos
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-coffee-light font-semibold px-3 py-1.5 rounded-full bg-brand-cream shadow-neo-flat-sm">
              💡 Espaço Acolhedor e Sigiloso
            </span>
          </div>

          {/* CTA Button Wrapper */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 w-full sm:w-auto">
            <a
              href={PROFESSIONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta-primary"
              aria-label="Agende sua Consulta pelo WhatsApp"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-beige text-brand-coffee font-bold text-base rounded-full shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:shadow-neo-beige-pressed transition-all duration-300 hover:text-brand-coffee-dark focus:outline-none focus:ring-2 focus:ring-brand-coffee/30"
            >
              <Phone size={18} className="text-brand-coffee animate-bounce" />
              Agende sua Consulta
            </a>
            <a
              href="#sobre"
              id="hero-cta-secondary"
              aria-label="Saiba mais sobre Lidiane Rabelo e sua abordagem"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-light text-brand-coffee-light font-bold text-base rounded-full shadow-neo-flat hover:shadow-neo-pressed-sm hover:text-brand-coffee transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
            >
              Conhecer a Abordagem
            </a>
          </div>
        </motion.div>

        {/* Right column: Image Frame with Neumorphic Floating Style */}
        <motion.div
          className="lg:col-span-5 flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <div
            id="hero-image-frame"
            className="p-4 rounded-[32px] bg-brand-light shadow-neo-flat border border-brand-cream/40"
          >
            <div className="rounded-[24px] overflow-hidden bg-brand-beige/20 relative group">
              {/* Main portrait image (Critical LCP, no lazy load is appropriate, decoding sync or async is fine) */}
              <img
                src={HERO_CONTENT.imageUrl}
                alt="Psicóloga Lidiane Rabelo sorrindo de forma acolhedora em seu consultório"
                decoding="async"
                className="w-full h-[320px] sm:h-[380px] md:h-[420px] lg:h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Subtle warm overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-coffee/10 to-transparent pointer-events-none" />
              
              {/* Absolute Trust badge inside the image */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-brand-light/90 backdrop-blur-md shadow-neo-flat flex items-center justify-between border border-white/50">
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-brand-coffee-light">
                    Atendimento Presencial
                  </p>
                  <p className="text-xs font-serif font-semibold text-brand-coffee">
                    Criciúma - Santa Catarina
                  </p>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-bold bg-green-100 text-green-800 rounded-full animate-pulse">
                  ● Disponível
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
