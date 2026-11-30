"use client";

import { useEffect, useRef } from "react";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { Star, Quote, CheckCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ReviewsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".review-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-900 dark:border-amber-500/20 dark:bg-amber-950/40 dark:text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            <span>Nota 4.9 no Google Avaliações</span>
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
            O que Nossos Pacientes Dizem
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            Mais de 4 anos de carinho, dedicação e confiança comprovados por quem já
            transformou o sorriso conosco na Lapa.
          </p>
        </div>

        {/* Grade de Depoimentos Reais */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((rev, index) => (
            <div
              key={index}
              className="review-card relative flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-white/10 dark:bg-[#181C1A]"
            >
              <div>
                {/* Estrelas & Ícone de Aspas */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-gray-300 dark:text-gray-700" />
                </div>

                {/* Texto do Comentário */}
                <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Autor e Dados */}
              <div className="mt-6 border-t border-gray-100 pt-4 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                      {rev.author}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      {rev.badge && <span>{rev.badge}</span>}
                    </div>
                  </div>

                  <span className="text-[11px] text-gray-400 dark:text-gray-400">
                    {rev.date}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#1B5E20] dark:text-[#4AB426]">
                  <CheckCircle className="h-3 w-3" />
                  <span>Avaliação verificada no Google</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
