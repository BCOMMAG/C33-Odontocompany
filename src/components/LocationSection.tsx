"use client";

import Image from "next/image";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { MapPin, Clock, Phone, Navigation, ArrowUpRight, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GeometricLines } from "@/components/ui/GeometricLines";

export function LocationSection() {
  return (
    <section
      id="contato"
      className="relative py-16 sm:py-24 bg-[#F4F7F5] dark:bg-[#121614] border-t border-[#E2E8F0] dark:border-[#4AB426]/15 overflow-hidden"
    >
      <GeometricLines variant="contact" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
            • Localização &amp; Agendamentos
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#181C1A] dark:text-[#FFFFFF] font-semibold leading-tight">
            Visite a nossa clínica no {CLINIC_DATA.address.locationName}
          </h2>
          <p className="font-body text-sm sm:text-base text-[#4A5568] dark:text-[#CBD5E1] mt-3">
            Acesso facilitado no segundo andar do Terminal Rodoviário da Lapa/PR, com horário estendido até às 20h durante a semana.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 p-5 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Coluna 1: Canais, Horários e Endereço (5 colunas) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
                    {CLINIC_DATA.name}
                  </h3>
                  <p className="text-xs font-body text-[#4A5568] dark:text-[#CBD5E1] mt-0.5">
                    {CLINIC_DATA.technicalManager} • Mais de 4 anos na Lapa/PR
                  </p>
                </div>

                {/* Endereço */}
                <div className="p-4 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1B5E20] dark:text-[#4AB426] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-[#181C1A] dark:text-[#FFFFFF]">
                      Endereço
                    </h4>
                    <p className="font-body text-xs sm:text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-0.5 leading-snug">
                      {CLINIC_DATA.address.fullAddress}
                    </p>
                  </div>
                </div>

                {/* Horários */}
                <div className="p-4 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#1B5E20] dark:text-[#4AB426] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs sm:text-sm font-body text-[#4A5568] dark:text-[#CBD5E1] w-full">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#181C1A] dark:text-[#FFFFFF] mb-1">
                      Horário de Funcionamento
                    </h4>
                    <div className="flex justify-between">
                      <span>Segunda a Sexta:</span>
                      <span className="font-semibold text-[#181C1A] dark:text-[#FFFFFF]">08:00 – 20:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado:</span>
                      <span className="font-semibold text-[#181C1A] dark:text-[#FFFFFF]">08:00 – 12:00</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#6C7D8A] dark:text-[#94A3B8]">
                      <span>Domingo:</span>
                      <span>Fechado</span>
                    </div>
                  </div>
                </div>

                {/* Telefone / WhatsApp e Convênio UNIMED */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:+${CLINIC_DATA.phoneRaw}`}
                    className="p-3.5 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426] flex items-center gap-2.5 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#1B5E20] dark:text-[#4AB426] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[0.625rem] uppercase font-semibold text-[#4A5568] dark:text-[#94A3B8]">
                        Telefone / WhatsApp
                      </span>
                      <span className="text-xs font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
                        {CLINIC_DATA.phone}
                      </span>
                    </div>
                  </a>

                  <a
                    href={getWhatsAppLink("Olá! Sou cliente UNIMED e gostaria de agendar uma consulta na OdontoCompany Lapa.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426] flex items-center gap-2.5 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#1B5E20] dark:text-[#4AB426] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[0.625rem] uppercase font-semibold text-[#4A5568] dark:text-[#94A3B8]">
                        Convênio Aceito
                      </span>
                      <span className="text-xs font-semibold text-[#181C1A] dark:text-[#FFFFFF] truncate block">
                        UNIMED Odonto
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Botão Principal Único de WhatsApp */}
              <MagneticButton strength={0.2} className="w-full">
                <a
                  href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill w-full bg-[#1B5E20] hover:bg-[#4AB426] text-white hover:text-[#181C1A] dark:bg-[#4AB426] dark:text-[#181C1A] dark:hover:bg-[#1B5E20] dark:hover:text-white py-3.5 px-6 text-sm font-semibold gap-2.5 shadow-md hover-lift flex items-center justify-center cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Agendar pelo WhatsApp: {CLINIC_DATA.phone}</span>
                </a>
              </MagneticButton>
            </div>

            {/* Coluna 2: Mapa Interativo + Foto Fachada para Referência + Traçar Rota (7 colunas) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative w-full h-[380px] sm:h-[440px] lg:h-full min-h-[380px] rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-[#4AB426]/25 shadow-md bg-[#F4F7F5] dark:bg-[#1F2421]">
                <iframe
                  title="Mapa da OdontoCompany Lapa - Terminal Rodoviário José Ribas"
                  src={CLINIC_DATA.address.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />

                {/* Miniatura da Fachada Real no Terminal Rodoviário */}
                <div className="hidden sm:flex items-center gap-2.5 absolute top-3 left-3 p-2 pr-3.5 rounded-2xl bg-[#FFFFFF]/95 dark:bg-[#181C1A]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-[#4AB426]/30 shadow-lg pointer-events-none">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src="/fotos da clínica/Exterior-rua.webp"
                      alt="Fachada da OdontoCompany no Terminal Rodoviário José Ribas"
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="text-left">
                    <span className="font-heading text-xs font-bold text-[#181C1A] dark:text-[#FFFFFF] block">
                      2º Andar • Terminal Rodoviário
                    </span>
                    <span className="font-body text-[0.6875rem] text-[#4A5568] dark:text-[#CBD5E1]">
                      Av. Manoel Pedro, 1741 — Centro
                    </span>
                  </div>
                </div>

                {/* Barra Flutuante de Rota Rápida com Botão de Rotas */}
                <div className="absolute bottom-3 inset-x-3 sm:left-auto sm:right-4 p-2 rounded-2xl bg-[#FFFFFF]/95 dark:bg-[#181C1A]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-[#4AB426]/30 shadow-lg flex items-center justify-between gap-3">
                  <MagneticButton strength={0.2} className="w-full sm:w-auto">
                    <a
                      href={CLINIC_DATA.address.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill w-full sm:w-auto bg-[#1B5E20] text-white hover:bg-[#4AB426] hover:text-[#181C1A] dark:bg-[#4AB426] dark:text-[#181C1A] dark:hover:bg-[#1B5E20] dark:hover:text-white py-2.5 px-5 text-xs font-semibold gap-2 flex items-center justify-center cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Traçar Rota no Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
