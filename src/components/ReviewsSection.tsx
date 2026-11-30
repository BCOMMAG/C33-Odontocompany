"use client";

import { useState, useRef, useEffect } from "react";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { CLINIC_DATA } from "@/data/clinic";
import { Star, Quote, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";
import { useMarqueeLoop } from "@/hooks/useMarqueeLoop";

// Lista duplicada para looping contínuo infinito das avaliações do Google
const LOOP_REVIEWS = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedReviewIdx, setSelectedReviewIdx] = useState<number | null>(null);

  const {
    trackRef,
    stepByPixels,
    clearTarget,
    cardInteractionProps,
  } = useMarqueeLoop({
    direction: "left", // Direita -> Esquerda
    speed: 44,
    isPaused: selectedReviewIdx !== null,
  });

  // Retoma o loop se o usuário sair da seção
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setSelectedReviewIdx(null);
          clearTarget();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [clearTarget]);

  return (
    <section
      id="avaliacoes"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#F4F7F5] dark:bg-[#121614] border-y border-[#E2E8F0] dark:border-[#4AB426]/15 relative overflow-hidden"
    >
      <GeometricLines variant="reviews" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabeçalho Limpo + Setas Discretas */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
              • Reputação Verificada
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#181C1A] dark:text-[#FFFFFF] font-semibold leading-tight">
              O que dizem nossos pacientes
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-2">
              Mais de 4 anos de atendimento atencioso e tratamentos sob supervisão clínica na Lapa/PR.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {selectedReviewIdx !== null ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedReviewIdx(null);
                  clearTarget();
                }}
                className="inline-flex items-center gap-1.5 text-[0.6875rem] px-3 py-1.5 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#4AB426]/40 text-[#181C1A] dark:text-[#FFFFFF] font-medium cursor-pointer"
              >
                <Pause className="w-3 h-3 text-[#1B5E20] dark:text-[#4AB426]" />
                <span>Pausado • Retomar</span>
              </button>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[0.6875rem] px-3 py-1.5 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/20 text-[#1B5E20] dark:text-[#4AB426] font-medium">
                <Play className="w-3 h-3" />
                <span>Em looping contínuo</span>
              </span>
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepByPixels(360)}
                className="p-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors shadow-2xs"
                aria-label="Avaliações anteriores"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepByPixels(-360)}
                className="p-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors shadow-2xs"
                aria-label="Próximas avaliações"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Esteira Horizontal Contínua Infinita (Direita -> Esquerda) */}
        <div className="relative w-full overflow-hidden py-2 mb-6">
          <div ref={trackRef} className="flex w-max will-change-transform">
            {LOOP_REVIEWS.map((rev, index) => {
              const realIdx = index % GOOGLE_REVIEWS.length;
              const isSelected = selectedReviewIdx === realIdx;
              return (
                <article
                  key={index}
                  {...cardInteractionProps}
                  onClick={() =>
                    setSelectedReviewIdx(isSelected ? null : realIdx)
                  }
                  className={`mr-4 sm:mr-5 w-[295px] sm:w-[350px] shrink-0 rounded-2xl transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between shadow-2xs cursor-pointer border ${
                    isSelected
                      ? "bg-[#FFFFFF] dark:bg-[#181C1A] border-[#4AB426] ring-1 ring-[#4AB426]/40 shadow-lg"
                      : "bg-[#FFFFFF] dark:bg-[#181C1A] border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426]/60"
                  }`}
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
              );
            })}
          </div>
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
