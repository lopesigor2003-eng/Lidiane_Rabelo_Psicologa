/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Phone, MapPin, Clock, ExternalLink, MessageCircle, Send } from "lucide-react";
import { motion } from "motion/react";
import { PROFESSIONAL_INFO } from "../data";

export default function ContactSection() {
  const [userName, setUserName] = useState("");
  const [userMessage, setUserMessage] = useState("");

  const handleSendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    
    // Construct pre-filled WhatsApp message
    const intro = `Olá Lidiane, meu nome é ${userName || "Visitante"}.`;
    const body = userMessage ? ` ${userMessage}` : " Gostaria de saber mais informações sobre agendamento de consultas.";
    const fullText = encodeURIComponent(`${intro}${body}`);
    
    const whatsappLink = `https://wa.me/5548996171745?text=${fullText}`;
    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contato"
      className="py-20 px-4 md:px-8 bg-brand-cream relative"
      aria-labelledby="contact-heading"
    >
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-brand-beige/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header content */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 gap-3">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-coffee-light">
            Canais de Atendimento
          </span>
          <h2
            id="contact-heading"
            className="font-serif text-3xl md:text-4xl text-brand-coffee font-bold tracking-tight"
          >
            Entre em Contato
          </h2>
          <div className="w-16 h-[3px] bg-brand-coffee-light/30 rounded-full my-1" />
          <p className="text-sm md:text-base text-brand-coffee-light/90 leading-relaxed font-light">
            Sinta-se à vontade para entrar em contato, tirar dúvidas e agendar um horário para sua sessão.
          </p>
        </div>

        {/* Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Info list & WhatsApp Pre-filler (802 Center) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            
            {/* Quick Contact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* WhatsApp Card */}
              <div className="p-6 rounded-2xl bg-brand-cream shadow-neo-beige-flat flex flex-col items-start gap-3 text-left border border-white/50">
                <div className="w-10 h-10 rounded-xl bg-brand-cream shadow-neo-beige-pressed flex items-center justify-center text-brand-coffee">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-brand-coffee">WhatsApp</h3>
                  <a
                    href={PROFESSIONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-brand-coffee-light hover:text-brand-coffee transition-colors duration-300 mt-1 block hover:underline"
                    aria-label="Ligar ou enviar mensagem no WhatsApp"
                  >
                    {PROFESSIONAL_INFO.whatsappDisplay}
                  </a>
                  <p className="text-[10px] text-brand-coffee-light/70 mt-1">Respostas em até poucas horas</p>
                </div>
              </div>

              {/* Working Hours Card */}
              <div className="p-6 rounded-2xl bg-brand-cream shadow-neo-beige-flat flex flex-col items-start gap-3 text-left border border-white/50">
                <div className="w-10 h-10 rounded-xl bg-brand-cream shadow-neo-beige-pressed flex items-center justify-center text-brand-coffee">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-brand-coffee">Horário</h3>
                  <p className="text-xs font-semibold text-brand-coffee-light mt-1">
                    {PROFESSIONAL_INFO.hours}
                  </p>
                  <p className="text-[10px] text-brand-coffee-light/70 mt-1">Apenas com hora marcada</p>
                </div>
              </div>

              {/* Address Card (Full Span on mobile/small screen) */}
              <div className="p-6 rounded-2xl bg-brand-cream shadow-neo-beige-flat flex flex-col items-start gap-3 text-left border border-white/50 sm:col-span-2">
                <div className="w-10 h-10 rounded-xl bg-brand-cream shadow-neo-beige-pressed flex items-center justify-center text-brand-coffee">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-brand-coffee">Consultório Presencial</h3>
                  <p className="text-xs text-brand-coffee-light leading-relaxed mt-1.5 font-light">
                    {PROFESSIONAL_INFO.address}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Rua+Coronel+Pedro+Benedet,+488+-+Pio+Corr%C3%AAa,+Crici%C3%BAma+-+SC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8B5E5A] hover:text-brand-coffee transition-colors duration-300 mt-2 hover:underline"
                    aria-label="Abrir localização do consultório no Google Maps em nova aba"
                  >
                    Ver no Google Maps externo <ExternalLink size={10} />
                  </a>
                </div>
              </div>

            </div>

            {/* Interactive WhatsApp Form to build higher conversion */}
            <form
              onSubmit={handleSendWhatsApp}
              className="p-8 rounded-3xl bg-brand-cream shadow-neo-beige-flat border border-white/50 text-left flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="font-serif font-bold text-base text-brand-coffee flex items-center gap-2">
                  <MessageCircle size={18} className="text-brand-coffee" />
                  Agendamento Rápido
                </h3>
                <p className="text-[11px] text-brand-coffee-light/80 leading-normal">
                  Preencha para iniciar sua conversa de forma personalizada e direta no WhatsApp da psicóloga.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="form-name" className="text-xs font-bold text-brand-coffee">
                  Seu Nome
                </label>
                <input
                  type="text"
                  id="form-name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Como gostaria de ser chamada?"
                  className="w-full px-4 py-3 rounded-xl bg-brand-cream shadow-neo-beige-pressed border-0 focus:ring-2 focus:ring-brand-coffee-light/25 focus:outline-none text-xs text-brand-coffee placeholder-brand-coffee-light/50 transition-all font-medium"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="form-message" className="text-xs font-bold text-brand-coffee">
                  Mensagem ou Dúvida (Opcional)
                </label>
                <textarea
                  id="form-message"
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  placeholder="Ex: Quero entender melhor o atendimento corporal ou agendar um horário..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-brand-cream shadow-neo-beige-pressed border-0 focus:ring-2 focus:ring-brand-coffee-light/25 focus:outline-none text-xs text-brand-coffee placeholder-brand-coffee-light/50 transition-all font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-beige text-brand-coffee font-bold text-xs sm:text-sm rounded-xl shadow-neo-beige-flat hover:shadow-neo-beige-flat-sm active:shadow-neo-beige-pressed transition-all duration-300"
              >
                <Send size={14} />
                Iniciar Contato no WhatsApp
              </button>
            </form>

          </div>

          {/* Right Column: Embedded Google Maps frame */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="p-4 md:p-6 rounded-[36px] bg-brand-cream shadow-neo-beige-flat border border-white/50 h-full flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-coffee-light">
                    Consultório Físico (Centro)
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-brand-coffee-light/60">
                  Edifício Centro Profissional
                </span>
              </div>

              {/* Embedded Maps IFrame with high rounded borders */}
              <div className="relative w-full h-[280px] sm:h-[350px] md:h-full min-h-[300px] rounded-2xl overflow-hidden bg-brand-coffee/5 shadow-inner border border-brand-cream">
                <iframe
                  title="Localização do consultório da Psicóloga Lidiane Rabelo em Criciúma, SC"
                  src={PROFESSIONAL_INFO.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full grayscale-[10%] contrast-[110%] saturate-[95%]"
                />
              </div>

              {/* Navigation button under the map */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <p className="text-[11px] text-brand-coffee-light text-left font-light leading-snug">
                  Local de fácil acesso, com elevadores de alta capacidade, portaria física e facilidades de estacionamento.
                </p>
                <a
                  href="https://maps.google.com/?q=Rua+Coronel+Pedro+Benedet,+488+-+Pio+Corr%C3%AAa,+Crici%C3%BAma+-+SC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-cream text-brand-coffee-light font-bold text-xs shadow-neo-beige-flat hover:shadow-neo-beige-pressed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-coffee-light/10"
                >
                  <ExternalLink size={12} />
                  Traçar Rota no Google Maps
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
