"use client";

import { useRef, useEffect } from "react";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { CLINIC_DATA } from "@/data/clinic";
import { Star, Quote, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";

// Lista duplicada para looping contínuo infinito das avaliações do Google
const LOOP_REVIEWS = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posXRef = useRef<number>(0);
  const targetXRef = useRef<number | null>(null);
  const isHoveredRef = useRef<boolean>(false);

  // Looping contínuo suave via GPU translate3d
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId: number;
    let lastTime = performance.now();
    const speedPxPerSec = 38; // Deslizamento sereno de leitura confortável

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (halfWidth > 0) {
        if (targetXRef.current !== null) {
          const diff = targetXRef.current - posXRef.current;
          posXRef.current += diff * Math.min(1, dt * 8);
          if (Math.abs(diff) < 0.8) {
            posXRef.current = targetXRef.current;
            targetXRef.current = null;
          }
        } else if (!prefersReduced && !isHoveredRef.current) {
          posXRef.current -= speedPxPerSec * dt;
        }

        if (posXRef.current <= -halfWidth) {
          posXRef.current += halfWidth;
          if (targetXRef.current !== null) targetXRef.current += halfWidth;
        } else if (posXRef.current > 0) {
          posXRef.current -= halfWidth;
          if (targetXRef.current !== null) targetXRef.current -= halfWidth;
        }

        track.style.transform = `translate3d(${posXRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const stepReviews = (dir: number) => {
    const base = targetXRef.current ?? posXRef.current;
    targetXRef.current = base - dir * 360;
  };

  return (
    <section
      id="avaliacoes"
      className="py-16 sm:py-24 bg-[#F4F7F5] dark:bg-[#121614] border-y border-[#E2E8F0] dark:border-[#4AB426]/15 relative overflow-hidden"
    >
      <GeometricLines variant="reviews" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabeçalho Limpo Sem Card 4.9 Riscado + Setas Discretas */}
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

          {/* Controles Discretos de Navegação */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => stepReviews(-1)}
              className="p-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors shadow-2xs"
              aria-label="Avaliações anteriores"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepReviews(1)}
              className="p-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors shadow-2xs"
              aria-label="Próximas avaliações"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Esteira Horizontal Contínua Infinita das Avaliações */}
        <div
          className="relative w-full overflow-hidden py-2 mb-6"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={() => {
            isHoveredRef.current = true;
          }}
          onTouchEnd={() => {
            isHoveredRef.current = false;
          }}
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            {LOOP_REVIEWS.map((rev, index) => (
              <article
                key={index}
                className="mr-4 sm:mr-5 w-[295px] sm:w-[350px] shrink-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#181C1A] border border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426]/60 transition-colors p-5 sm:p-6 flex flex-col justify-between shadow-2xs"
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
