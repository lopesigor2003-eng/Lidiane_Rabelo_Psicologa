/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_CONTENT } from "../data";

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => {
      const isFirstSlide = prevIndex === 0;
      return isFirstSlide ? GALLERY_CONTENT.images.length - 1 : prevIndex - 1;
    });
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => {
      const isLastSlide = prevIndex === GALLERY_CONTENT.images.length - 1;
      return isLastSlide ? 0 : prevIndex + 1;
    });
  }, []);

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  // Auto-rotation every 5 seconds (5000ms)
  useEffect(() => {
    const slideTimer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => {
      clearInterval(slideTimer);
    };
  }, [nextSlide]);

  return (
    <section
      id="galeria"
      className="py-20 px-4 md:px-8 bg-brand-cream relative"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header content */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 gap-3">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-coffee-light">
            Presença e Acolhimento
          </span>
          <h2
            id="gallery-heading"
            className="font-serif text-3xl md:text-4xl text-brand-coffee font-bold tracking-tight"
          >
            {GALLERY_CONTENT.title}
          </h2>
          <div className="w-16 h-[3px] bg-brand-coffee-light/30 rounded-full my-1" />
          <p className="text-sm md:text-base text-brand-coffee-light/90 leading-relaxed font-light">
            {GALLERY_CONTENT.description}
          </p>
        </div>

        {/* Carousel Framework */}
        <div className="relative group max-w-4xl mx-auto">
          {/* Main Photo Container - Neumorphically Elevated */}
          <div className="p-4 md:p-6 rounded-[32px] bg-brand-cream shadow-neo-beige-flat border border-white/50">
            {/* The background here is clean so that with object-contain we see the full original uncropped image beautifully */}
            <div className="relative h-[320px] sm:h-[450px] md:h-[550px] w-full rounded-2xl overflow-hidden bg-brand-light/35 shadow-inner flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={GALLERY_CONTENT.images[currentIndex]}
                  alt={`Foto profissional da psicóloga Lidiane Rabelo - Imagem ${currentIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="max-w-full max-h-full object-contain pointer-events-none"
                />
              </AnimatePresence>

              {/* Photo description overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-coffee/60 via-brand-coffee/20 to-transparent p-5 text-left text-white">
                <div className="flex items-center gap-1.5 text-xs text-brand-beige font-semibold mb-1">
                  <User size={12} className="text-brand-beige" />
                  <span>Lidiane Rabelo • CRP 12/15181</span>
                </div>
                <p className="text-xs sm:text-sm font-medium">
                  Prática clínica pautada no afeto, ética e no profundo respeito à singularidade de cada mulher.
                </p>
              </div>

              {/* Number overlay */}
              <div className="absolute top-4 right-4 bg-brand-light/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-mono font-bold text-brand-coffee shadow-sm z-10">
                {currentIndex + 1} / {GALLERY_CONTENT.images.length}
              </div>
            </div>
          </div>

          {/* Neumorphic Control Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-6 z-10">
            <button
              onClick={prevSlide}
              aria-label="Foto anterior da psicóloga"
              className="p-3 sm:p-4 rounded-full bg-brand-cream text-brand-coffee shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:shadow-neo-beige-pressed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
            >
              <ChevronLeft size={20} className="stroke-[2.5]" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-6 z-10">
            <button
              onClick={nextSlide}
              aria-label="Próxima foto da psicóloga"
              className="p-3 sm:p-4 rounded-full bg-brand-cream text-brand-coffee shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:shadow-neo-beige-pressed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
            >
              <ChevronRight size={20} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Indicator dots (Interactive Neumorphic indicators) */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {GALLERY_CONTENT.images.map((_, slideIndex) => (
            <button
              key={slideIndex}
              onClick={() => goToSlide(slideIndex)}
              aria-label={`Ir para foto ${slideIndex + 1}`}
              className={`h-3 rounded-full transition-all duration-500 focus:outline-none ${
                currentIndex === slideIndex
                  ? "w-8 bg-brand-coffee shadow-neo-beige-pressed"
                  : "w-3 bg-brand-beige hover:bg-brand-coffee/40 shadow-neo-beige-flat"
              }`}
            />
          ))}
        </div>

        {/* Small accessibility advice text */}
        <p className="text-[11px] text-brand-coffee-light/60 mt-4 text-center italic">
          O carrossel de fotos avança automaticamente a cada 5 segundos. Use as setas laterais para navegar manualmente.
        </p>

      </div>
    </section>
  );
}
