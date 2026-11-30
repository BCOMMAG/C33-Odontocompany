"use client";

import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function UnimedBanner() {
  const unimedWhatsApp = getWhatsAppLink(
    "Olá! Sou cliente UNIMED e gostaria de agendar uma consulta na OdontoCompany Lapa."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1B5E20] via-[#216E27] to-[#1B5E20] py-14 sm:py-16 text-white shadow-inner">
      <GeometricLines variant="pillars" forceDark />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-body font-semibold text-[#8CE66B] mb-2">
              <ShieldCheck className="h-4 w-4 text-[#4AB426]" />
              <span>Convênio Credenciado na Lapa/PR</span>
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Você tem UNIMED? Cuide do seu sorriso na OdontoCompany
            </h2>

            <p className="mt-3 font-body text-sm sm:text-base text-emerald-50/90 max-w-2xl leading-relaxed">
              Oferecemos atendimento odontológico humanizado e ágil para beneficiários
              UNIMED Odonto. Realize sua avaliação preventiva, limpeza e procedimentos
              cobertos sem complicação.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CLINIC_DATA.unimed.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-emerald-50">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-center lg:col-span-4 lg:items-end">
            <div className="w-full rounded-2xl border border-white/20 bg-[#181C1A]/35 p-6 backdrop-blur-md shadow-xl lg:max-w-sm">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8CE66B] uppercase">
                Agendamento Prioritário
              </p>
              <h3 className="mt-1 font-heading text-xl font-semibold text-white">
                Carteirinha Digital UNIMED
              </h3>
              <p className="mt-2 font-body text-xs text-emerald-50/85 leading-relaxed">
                Envie uma foto ou o número da sua carteirinha pelo WhatsApp para liberarmos sua consulta com agilidade.
              </p>

              <MagneticButton strength={0.22} className="w-full mt-5">
                <a
                  href={unimedWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill w-full bg-white text-[#1B5E20] hover:bg-[#F4F7F5] py-3 px-5 text-xs sm:text-sm font-bold shadow-md gap-2 flex items-center justify-center cursor-pointer"
                >
                  <span>Agendar com UNIMED</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
