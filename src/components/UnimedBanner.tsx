"use client";

import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";

export function UnimedBanner() {
  const unimedWhatsApp = getWhatsAppLink(
    "Olá! Sou cliente UNIMED e gostaria de agendar uma consulta na OdontoCompany Lapa."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1B5E20] via-[#236B29] to-[#1B5E20] py-14 text-white shadow-inner">
      {/* Detalhes Sutis de Fundo */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-[#4AB426] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Coluna de Texto e Apresentação (8 colunas) */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-[#4AB426]" />
              <span>Convênio Credenciado na Lapa/PR</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Você tem UNIMED? Cuide do seu sorriso na OdontoCompany
            </h2>

            <p className="mt-3 text-base text-emerald-100 sm:text-lg">
              Oferecemos atendimento odontológico humanizado e ágil para beneficiários
              UNIMED Odonto. Venha realizar sua avaliação preventiva, limpeza e procedimentos
              cobertos sem complicação.
            </p>

            {/* Lista de Vantagens da Parceria */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CLINIC_DATA.unimed.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-emerald-50">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coluna de Ação Direta (4 colunas) */}
          <div className="flex flex-col items-start justify-center lg:col-span-4 lg:items-end">
            <div className="w-full rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-xl lg:max-w-sm">
              <p className="text-xs font-semibold tracking-wider text-emerald-200 uppercase">
                Agendamento Rápido
              </p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Carteirinha Digital Unimed
              </h3>
              <p className="mt-2 text-xs text-emerald-100 leading-relaxed">
                Envie uma foto ou o número da sua carteirinha pelo WhatsApp para liberarmos sua consulta de forma imediata.
              </p>

              <a
                href={unimedWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#1B5E20] shadow-md transition-all duration-300 hover:bg-emerald-50 hover:shadow-lg focus:outline-none"
              >
                <span>Agendar com UNIMED</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
