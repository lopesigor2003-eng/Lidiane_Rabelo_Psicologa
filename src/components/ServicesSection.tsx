/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ComponentType } from "react";
import {
  Activity,
  Heart,
  Brain,
  Sun,
  Sparkles,
  Users,
  Award,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  Globe
} from "lucide-react";
import { motion } from "motion/react";
import { SERVICES_CONTENT } from "../data";

// Map dynamic string labels to verified, high-quality Lucide components
const iconMap: Record<string, ComponentType<{ size: number; className?: string }>> = {
  Activity,
  Heart,
  Brain,
  Sun,
  Sparkles,
  Users,
  Award,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  Globe
};

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="py-20 px-4 md:px-8 bg-brand-light relative"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 gap-3">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-coffee-light">
            Especialidades Clínicas
          </span>
          <h2
            id="services-heading"
            className="font-serif text-3xl md:text-4xl text-brand-coffee font-bold tracking-tight"
          >
            {SERVICES_CONTENT.title}
          </h2>
          <div className="w-16 h-[3px] bg-brand-coffee-light/30 rounded-full my-1" />
          <p className="text-sm md:text-base text-brand-coffee-light/90 leading-relaxed font-light">
            {SERVICES_CONTENT.description}
          </p>
        </div>

        {/* Specialties Neumorphic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES_CONTENT.specialties.map((spec, index) => {
            const IconComp = iconMap[spec.icon] || Activity;
            return (
              <motion.div
                key={spec.title}
                className="p-8 rounded-[28px] bg-brand-light shadow-neo-flat flex flex-col items-start text-left gap-4 hover:shadow-neo-pressed border border-brand-cream/30 transition-all duration-500 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Neumorphic Pressed Icon Frame */}
                <div className="w-14 h-14 rounded-2xl bg-brand-light shadow-neo-pressed flex items-center justify-center text-brand-coffee group-hover:text-brand-coffee-light transition-colors duration-300">
                  <IconComp size={24} className="stroke-[1.75]" />
                </div>
                
                <h3 className="font-serif font-bold text-lg text-brand-coffee group-hover:text-brand-coffee-dark transition-colors duration-300">
                  {spec.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-brand-coffee-light leading-relaxed font-light">
                  {spec.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Values and Differentials Showcase Section */}
        <div className="rounded-[36px] bg-brand-beige/25 p-8 md:p-12 shadow-neo-pressed border border-white/40">
          <div className="text-center mb-10">
            <h3 className="font-serif text-xl md:text-2xl font-bold text-brand-coffee">
              Diferenciais, Valores e Inclusão
            </h3>
            <p className="text-xs text-brand-coffee-light/70 mt-1 uppercase tracking-wider font-semibold">
              Espaço Seguro e Credibilidade para Todos os Corpos
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {SERVICES_CONTENT.diferenciais.map((diff, index) => {
              const IconComp = iconMap[diff.icon] || HeartHandshake;
              return (
                <motion.div
                  key={diff.label}
                  className="p-5 rounded-2xl bg-brand-light shadow-neo-flat flex flex-col items-center text-center gap-3 border border-brand-cream/40"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="w-11 h-11 rounded-full bg-brand-beige/50 shadow-neo-pressed-sm flex items-center justify-center text-brand-coffee">
                    <IconComp size={18} className="stroke-[2]" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-xs font-bold text-brand-coffee font-sans leading-snug">
                      {diff.label}
                    </h4>
                    <p className="text-[10px] text-brand-coffee-light/80 leading-normal">
                      {diff.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
