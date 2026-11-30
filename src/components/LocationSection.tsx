"use client";

import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Building2,
  CalendarCheck,
} from "lucide-react";

export function LocationSection() {
  return (
    <section className="border-t border-gray-200/80 bg-[#F4F7F5] py-20 transition-colors duration-300 lg:py-28 dark:border-white/10 dark:bg-[#121614]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Informações de Localização e Horários (5 colunas) */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-white px-3.5 py-1 text-xs font-semibold text-[#1B5E20] shadow-sm dark:border-emerald-500/20 dark:bg-white/5 dark:text-[#4AB426]">
              <MapPin className="h-3.5 w-3.5" />
              Localização Privilegiada
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Como Chegar à OdontoCompany Lapa
            </h2>

            <p className="mt-3 text-base text-gray-600 dark:text-gray-300">
              Estamos no coração da Lapa, no segundo andar do Terminal Rodoviário José Ribas.
              Acesso prático, seguro e próximo a todas as linhas de ônibus e serviços da cidade.
            </p>

            <div className="mt-8 space-y-4">
              {/* Endereço */}
              <div className="flex items-start gap-3.5 rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase dark:text-gray-400">
                    Endereço Oficial
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-white">
                    {CLINIC_DATA.address.fullAddress}
                  </p>
                </div>
              </div>

              {/* Horários de Atendimento */}
              <div className="flex items-start gap-3.5 rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <h3 className="text-xs font-bold text-gray-500 uppercase dark:text-gray-400">
                    Horários de Funcionamento
                  </h3>
                  <div className="mt-1 space-y-1 text-xs text-gray-700 dark:text-gray-300">
                    <div className="flex justify-between">
                      <span>Segunda a Sexta:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        08:00 às 20:00 (Estendido)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        08:00 às 12:00
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Domingo:</span>
                      <span>Fechado</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Telefone e WhatsApp */}
              <div className="flex items-start gap-3.5 rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase dark:text-gray-400">
                    Telefone e WhatsApp
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-white">
                    {CLINIC_DATA.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CLINIC_DATA.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible px-6 py-3 text-sm font-semibold"
              >
                <Navigation className="h-4 w-4" />
                <span>Traçar Rota no Google Maps</span>
              </a>

              <a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 shadow-sm transition-colors hover:border-[#1B5E20] hover:text-[#1B5E20] dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-[#4AB426] dark:hover:text-[#4AB426]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Agendar Avaliação</span>
              </a>
            </div>
          </div>

          {/* Mapa do Google Embed (7 colunas) */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-[#181C1A]">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
                <iframe
                  title="Mapa OdontoCompany Lapa - Terminal Rodoviário José Ribas"
                  src={CLINIC_DATA.address.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
