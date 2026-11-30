import Link from "next/link";
import Image from "next/image";
import { TREATMENTS } from "@/data/treatments";
import { getWhatsAppLink } from "@/data/clinic";
import { ArrowRight, CheckCircle2, CalendarCheck, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tratamentos & Especialidades Odontológicas | OdontoCompany Lapa/PR",
  description:
    "Conheça todos os tratamentos da OdontoCompany Lapa: Implantes Dentários, Ortodontia com Alinhadores Invisíveis, Próteses, Canal, Clareamento e Parceria UNIMED.",
};

export default function TratamentosPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Topo da Página */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
            Odontologia de Alta Performance
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Nossos Tratamentos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            Tecnologia de ponta, materiais de primeira linha e atendimento
            humanizado para transformar seu sorriso na Lapa/PR.
          </p>
        </div>

        {/* Grade Completa */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((trat) => (
            <div
              key={trat.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#181C1A]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src={trat.image}
                  alt={trat.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {trat.shortTitle}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#1B5E20] dark:text-white dark:group-hover:text-[#4AB426]">
                  {trat.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-400">
                  {trat.subtitle}
                </p>

                <div className="mt-4 space-y-2 border-t border-gray-100 pt-3 dark:border-white/5">
                  {trat.benefits.slice(0, 3).map((ben, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4AB426]" />
                      <span className="truncate">{ben}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 flex items-center justify-between">
                  <Link
                    href={`/tratamentos/${trat.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20] group-hover:text-[#4AB426] dark:text-[#4AB426]"
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={getWhatsAppLink(`Olá! Gostaria de agendar uma avaliação para o tratamento de ${trat.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#1B5E20] hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-[#4AB426]"
                  >
                    Agendar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Banner Inferior com Destaque Unimed */}
        <div className="mt-16 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-[#1B5E20] to-[#25732c] p-8 text-white shadow-xl sm:p-12">
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 text-[#4AB426]" />
                <span>Atendimento UNIMED Odonto</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Tem convênio UNIMED? Seu tratamento pode estar coberto!
              </h3>
              <p className="mt-2 text-sm text-emerald-100 max-w-xl">
                Entre em contato pelo WhatsApp e confira a cobertura do seu plano odontológico na OdontoCompany Lapa.
              </p>
            </div>

            <a
              href={getWhatsAppLink("Olá! Sou cliente Unimed e gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible whitespace-nowrap bg-white text-[#1B5E20] hover:bg-emerald-50 px-7 py-3.5 text-sm font-bold shadow-lg"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Agendar Avaliação UNIMED</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
