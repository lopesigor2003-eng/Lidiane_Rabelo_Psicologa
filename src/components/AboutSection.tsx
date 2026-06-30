/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Star, Award, Heart } from "lucide-react";
import { motion } from "motion/react";
import { ABOUT_CONTENT, PROFESSIONAL_INFO } from "../data";

export default function AboutSection() {
  return (
    <section
      id="sobre"
      className="py-20 px-4 md:px-8 bg-brand-cream relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-brand-beige/30 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Pillars & Review Trust Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
            {/* Neumorphic Review Card */}
            <motion.div
              className="p-6 rounded-3xl bg-brand-cream shadow-neo-flat flex flex-col gap-4 text-left border border-white/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-beige shadow-neo-pressed-sm flex items-center justify-center">
                  <Star className="text-amber-600 fill-amber-600" size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-brand-coffee text-base">
                    Excelência Comprovada
                  </h3>
                  <p className="text-xs text-brand-coffee-light/80">Avaliação Geral do Consultório</p>
                </div>
              </div>
              <div className="py-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-serif font-bold text-brand-coffee">5.0</span>
                  <span className="text-sm font-semibold text-brand-coffee-light/60">/ 5.0</span>
                </div>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-500 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-brand-coffee-light leading-relaxed border-t border-brand-coffee/5 pt-3">
                Com <strong>{PROFESSIONAL_INFO.reviewsCount}</strong>, Lidiane Rabelo é referência em atendimento acolhedor e integrativo em Criciúma.
              </p>
            </motion.div>

            {/* Pillar badges with Neumorphism */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-brand-cream shadow-neo-flat-sm text-left flex flex-col gap-2">
                <Award size={18} className="text-brand-coffee-light" />
                <h4 className="text-xs font-bold text-brand-coffee">Formação Sólida</h4>
                <p className="text-[11px] text-brand-coffee-light leading-snug">Instituto Hollon</p>
              </div>
              <div className="p-4 rounded-2xl bg-brand-cream shadow-neo-flat-sm text-left flex flex-col gap-2">
                <Shield size={18} className="text-brand-coffee-light" />
                <h4 className="text-xs font-bold text-brand-coffee">Registro Ético</h4>
                <p className="text-[11px] text-brand-coffee-light leading-snug">CRP ativo e regulamentado</p>
              </div>
              <div className="p-4 rounded-2xl bg-brand-cream shadow-neo-flat-sm text-left flex flex-col gap-2 col-span-2">
                <div className="flex items-center gap-2">
                  <Heart size={16} className="text-brand-coffee-light animate-pulse" />
                  <h4 className="text-xs font-bold text-brand-coffee">Abordagem Integral (Mente e Corpo)</h4>
                </div>
                <p className="text-[11px] text-brand-coffee-light leading-snug">
                  Superação de barreiras corporais e resgate do fluxo de energia vital.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Biography */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left gap-6 order-1 lg:order-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase font-bold tracking-widest text-brand-coffee-light">
                Sobre Mim
              </span>
              <h2 id="about-heading" className="font-serif text-3xl md:text-4xl text-brand-coffee font-bold tracking-tight">
                {ABOUT_CONTENT.title}
              </h2>
              <div className="w-16 h-[3px] bg-brand-coffee-light/30 rounded-full mt-1" />
            </div>

            {/* Structured Article as requested */}
            <article className="prose prose-stone text-brand-coffee-light text-base md:text-lg leading-relaxed font-light space-y-4">
              <p>
                <strong>Lidiane Rabelo</strong>, psicóloga clínica com registro profissional sob o número{" "}
                <span className="font-semibold text-brand-coffee">{ABOUT_CONTENT.crp}</span>, possui ampla formação em{" "}
                <strong>Psicoterapia Corporal Reichiana</strong> pelo prestigiado <em>Instituto Hollon</em>.
              </p>
              <p>
                Na abordagem terapêutica corporal, o ser humano é compreendido em sua totalidade de forma <strong>holística</strong>,
                compreendendo que mente e corpo não se separam, mas se manifestam simultaneamente. Suas tensões, dores e dificuldades
                emocionais criam couraças físicas que afetam o seu fluir diário.
              </p>
              <p>
                Por esse motivo, além de proporcionar uma escuta verbal extremamente atenta, livre de qualquer tipo de julgamento e altamente sigilosa,
                as sessões clínicas também contam com a realização de <strong>trabalhos corporais específicos</strong>, como exercícios de respiração regulada,
                <em>actings</em> e massagens com toques clínicos orientados, visando liberar com suavidade e profundidade as emoções que foram reprimidas ao longo do tempo.
              </p>
            </article>

            {/* Inner quote box in Neumorphic Pressed style */}
            <div className="w-full p-5 rounded-2xl bg-brand-cream shadow-neo-pressed border border-white/20 text-left">
              <p className="text-xs md:text-sm italic font-serif text-brand-coffee-light leading-relaxed">
                "O corpo fala aquilo que as palavras muitas vezes não conseguem formular. Libertar o corpo é dar voz às profundezas da nossa alma."
              </p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
