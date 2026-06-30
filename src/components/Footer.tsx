/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Instagram, Facebook, Linkedin, ShieldAlert, CheckCircle2, Star } from "lucide-react";
import { ACCESSIBILITY_INFO, PROFESSIONAL_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      url: PROFESSIONAL_INFO.instagramUrl,
      label: "Acessar Instagram da Psicóloga Lidiane Rabelo"
    },
    {
      icon: Facebook,
      url: PROFESSIONAL_INFO.facebookUrl,
      label: "Acessar Facebook da Psicóloga Lidiane Rabelo"
    },
    {
      icon: Linkedin,
      url: PROFESSIONAL_INFO.linkedinUrl,
      label: "Acessar LinkedIn da Psicóloga Lidiane Rabelo"
    }
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Sobre Mim", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" }
  ];

  return (
    <footer
      id="main-footer"
      className="bg-brand-light pt-16 pb-8 border-t border-brand-cream/80 px-4 md:px-8 relative"
      aria-label="Rodapé Institucional"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Upper Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          
          {/* Logo Brand Descriptor */}
          <div className="lg:col-span-4 flex flex-col items-start text-left gap-4">
            <div>
              <span className="font-serif font-bold text-xl text-brand-coffee tracking-tight">
                Lidiane Rabelo
              </span>
              <p className="text-xs font-semibold tracking-widest text-brand-coffee-light uppercase font-sans mt-0.5">
                Psicóloga Clínica • {PROFESSIONAL_INFO.crp}
              </p>
            </div>
            
            <p className="text-xs text-brand-coffee-light leading-relaxed max-w-sm font-light">
              Atendimento clínico individualizado, integrando escuta ética e vivências da Psicoterapia Corporal Reichiana para restaurar sua vitalidade física e emocional.
            </p>

            {/* Social Icons Container with Neumorphism */}
            <div className="flex gap-4.5 mt-2">
              {socialLinks.map((social, index) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-3 rounded-full bg-brand-light text-brand-coffee shadow-neo-flat hover:shadow-neo-pressed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/20"
                  >
                    <IconComp size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Navigation Column */}
          <div className="lg:col-span-2 flex flex-col items-start text-left gap-4">
            <h3 className="font-serif font-bold text-sm text-brand-coffee uppercase tracking-wider">
              Navegação
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-brand-coffee-light hover:text-brand-coffee transition-colors duration-200 font-medium hover:underline"
                    aria-label={`Ir para seção ${link.label}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Info Summary Column */}
          <div className="lg:col-span-3 flex flex-col items-start text-left gap-4">
            <h3 className="font-serif font-bold text-sm text-brand-coffee uppercase tracking-wider">
              Consultório
            </h3>
            <div className="flex flex-col gap-3 text-xs text-brand-coffee-light leading-relaxed font-light">
              <p>
                <strong>Endereço:</strong> {PROFESSIONAL_INFO.addressShort}
              </p>
              <p>
                <strong>WhatsApp:</strong> {PROFESSIONAL_INFO.whatsappDisplay}
              </p>
              <p>
                <strong>Atendimento:</strong> {PROFESSIONAL_INFO.hours}
              </p>
            </div>
          </div>

          {/* Google Star Badge Column */}
          <div className="lg:col-span-3 flex flex-col items-start text-left gap-4">
            <h3 className="font-serif font-bold text-sm text-brand-coffee uppercase tracking-wider">
              Credibilidade
            </h3>
            <div className="p-4 rounded-2xl bg-brand-light shadow-neo-pressed border border-white/50 w-full flex flex-col gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="text-amber-500 fill-amber-500" />
                ))}
              </div>
              <span className="text-xs font-bold text-brand-coffee">5 Estrelas no Google</span>
              <span className="text-[10px] text-brand-coffee-light leading-snug">
                +100 avaliações de pacientes acompanhadas ao longo dos anos.
              </span>
            </div>
          </div>

        </div>

        {/* Accessibility parameters segment (Neumorphic Card) */}
        <div className="rounded-3xl bg-brand-light p-6 md:p-8 shadow-neo-pressed border border-brand-cream/40 text-left">
          <div className="flex items-center gap-2 mb-4 border-b border-brand-coffee/5 pb-2.5">
            <CheckCircle2 size={16} className="text-[#8B5E5A]" />
            <h3 className="font-serif text-xs sm:text-sm font-bold text-brand-coffee uppercase tracking-wider">
              Acessibilidade, Comodidades e Planejamento
            </h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-brand-coffee uppercase tracking-wide">
                Acessibilidade
              </span>
              <p className="text-[11px] text-brand-coffee-light leading-relaxed font-light">
                {ACCESSIBILITY_INFO.acessibilidade}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-brand-coffee uppercase tracking-wide">
                Comodidades
              </span>
              <p className="text-[11px] text-brand-coffee-light leading-relaxed font-light">
                {ACCESSIBILITY_INFO.comodidades}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-brand-coffee uppercase tracking-wide">
                Planejamento
              </span>
              <p className="text-[11px] text-brand-coffee-light leading-relaxed font-light">
                {ACCESSIBILITY_INFO.planejamento}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-brand-coffee uppercase tracking-wide">
                Estacionamento
              </span>
              <p className="text-[11px] text-brand-coffee-light leading-relaxed font-light">
                {ACCESSIBILITY_INFO.estacionamento}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright and Legal bottom line */}
        <div className="border-t border-brand-coffee/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-[11px] text-brand-coffee-light/70 font-medium">
            &copy; {currentYear} Lidiane Rabelo Psicóloga Clínica. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-[10px] text-brand-coffee-light/60 font-mono">
            <span>Inscrição CRP 12/15181</span>
            <span>•</span>
            <span>Criciúma / SC</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
