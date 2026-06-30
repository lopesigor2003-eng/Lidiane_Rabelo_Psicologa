/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Quote, Heart } from "lucide-react";
import { motion } from "motion/react";
import { TESTIMONIALS_CONTENT } from "../data";

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-20 px-4 md:px-8 bg-brand-light relative"
      aria-labelledby="testimonials-heading"
    >
      {/* Decorative ambient elements */}
      <div className="absolute top-1/2 left-10 w-48 h-48 rounded-full bg-brand-beige/25 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 gap-3">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-coffee-light">
            Depoimentos & Vivências
          </span>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl md:text-4xl text-brand-coffee font-bold tracking-tight"
          >
            {TESTIMONIALS_CONTENT.title}
          </h2>
          <div className="w-16 h-[3px] bg-brand-coffee-light/30 rounded-full my-1" />
          <p className="text-sm md:text-base text-brand-coffee-light/80 leading-relaxed font-light">
            O relato daqueles que trilharam o caminho de autoconhecimento, libertação corporal e acolhimento em nosso espaço.
          </p>
        </div>

        {/* Testimonials Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS_CONTENT.list.map((test, index) => {
            return (
              <motion.div
                key={test.id}
                className="p-8 rounded-[32px] bg-brand-light shadow-neo-flat flex flex-col justify-between text-left gap-6 border border-brand-cream/40 relative hover:shadow-neo-pressed transition-all duration-500 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Quote decoration */}
                <div className="absolute top-6 right-6 text-brand-beige group-hover:text-brand-coffee/10 transition-colors duration-500">
                  <Quote size={40} className="opacity-40 stroke-[1.25]" />
                </div>

                <div className="flex flex-col gap-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1" aria-label="Avaliação: 5 de 5 estrelas">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className="text-amber-500 fill-amber-500 stroke-[1.5]"
                      />
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-xs sm:text-sm text-brand-coffee-light leading-relaxed font-light italic relative z-10">
                    "{test.text}"
                  </p>
                </div>

                {/* Profile Meta info */}
                <div className="flex items-center gap-4.5 border-t border-brand-coffee/5 pt-4 mt-2">
                  <div className="relative">
                    {/* Outer Neumorphic ring for Avatar */}
                    <div className="p-1 rounded-full bg-brand-light shadow-neo-pressed-sm">
                      <img
                        src={test.avatar}
                        alt={`Foto de perfil de ${test.name}`}
                        loading="lazy"
                        decoding="async"
                        className="w-11 h-11 rounded-full object-cover shadow-sm bg-brand-beige"
                      />
                    </div>
                    {/* Tiny heart icon on avatar badge to emphasize feminine target audience and care */}
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#8B5E5A] text-white flex items-center justify-center shadow-md">
                      <Heart size={10} className="fill-white text-white" />
                    </span>
                  </div>

                  <div className="flex flex-col text-left">
                    <span className="font-serif font-bold text-sm text-brand-coffee leading-tight">
                      {test.name}
                    </span>
                    <span className="text-[10px] text-brand-coffee-light/60 font-semibold uppercase tracking-wider">
                      {test.role}
                    </span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Highlight trust summary */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-xs text-brand-coffee-light/70 font-semibold bg-brand-cream/40 py-3.5 px-6 rounded-full max-w-lg mx-auto shadow-neo-flat-sm">
          <span>Google Avaliações</span>
          <span className="h-4 w-[1px] bg-brand-coffee/10 hidden sm:block" />
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className="text-amber-500 fill-amber-500" />
            ))}
            <span className="ml-1 font-bold font-mono">5.0 / 5.0</span>
          </div>
          <span className="h-4 w-[1px] bg-brand-coffee/10 hidden sm:block" />
          <span>+100 avaliações de pacientes reais</span>
        </div>

      </div>
    </section>
  );
}
