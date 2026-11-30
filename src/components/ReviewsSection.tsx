"use client";

import { useRef } from "react";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { CLINIC_DATA } from "@/data/clinic";
import { Star, Quote, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 350, behavior: "smooth" });
  };

  return (
    <section
      id="avaliacoes"
      className="py-16 sm:py-24 bg-[#FFFFFF] dark:bg-[#181C1A] border-y border-[#E2E8F0] dark:border-[#4AB426]/15 relative overflow-hidden"
    >
      <GeometricLines variant="reviews" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabeçalho + Selo Oficial Google à Direita (Estilo C31-RicardoToledo) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
              • Reputação Verificada
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#181C1A] dark:text-[#FFFFFF] font-semibold leading-tight">
              O que dizem nossos pacientes
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-2">
              Mais de 4 anos de atendimento atencioso e tratamentos sob supervisão do Dr. Nathan na Lapa/PR.
            </p>
          </div>

          {/* Badge Google 4.9 Estrelas + Setas de Controle */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/25 shrink-0">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-2xl sm:text-3xl font-bold text-[#181C1A] dark:text-[#FFFFFF]">
                  4.9
                </span>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-body text-[#4A5568] dark:text-[#CBD5E1] mt-0.5">
                <strong className="text-[#181C1A] dark:text-[#FFFFFF]">
                  {GOOGLE_REVIEWS.length}+ avaliações
                </strong>{" "}
                no Google
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                className="p-2 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors"
                aria-label="Avaliações anteriores"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                className="p-2 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors"
                aria-label="Próximas avaliações"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carrossel Horizontal Suave de Depoimentos Reais */}
        <div
          ref={trackRef}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth py-2 mb-6"
        >
          {GOOGLE_REVIEWS.map((rev, index) => (
            <article
              key={index}
              className="w-[295px] sm:w-[350px] shrink-0 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426]/60 transition-colors p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-[#4AB426]/50" />
                </div>

                <p className="font-body text-xs sm:text-sm text-[#181C1A] dark:text-[#FFFFFF] leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-white/10">
                <p className="font-heading text-sm font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
                  {rev.author}
                </p>
                <p className="text-[0.6875rem] font-body text-[#4A5568] dark:text-[#94A3B8]">
                  {rev.badge ? `${rev.badge} • ` : ""}
                  {rev.date}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <a
            href={CLINIC_DATA.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-body font-semibold text-[#1B5E20] dark:text-[#4AB426] hover:underline"
          >
            <span>Ver localização e avaliações completas no Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
