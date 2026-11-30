"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { TREATMENTS } from "@/data/treatments";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TreatmentsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".treatment-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.7,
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
          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
            Cuidado Odontológico Integral
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
            Nossas Especialidades
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            Da prevenção básica à reabilitação estética complexa. Conheça as
            soluções que a OdontoCompany Lapa oferece para transformar o seu sorriso.
          </p>
        </div>

        {/* Grade de Cards de Tratamentos */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.map((trat) => (
            <div
              key={trat.slug}
              className="treatment-card group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-[#181C1A]"
            >
              {/* Imagem do Tratamento */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src={trat.image}
                  alt={trat.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {trat.shortTitle}
                </span>
              </div>

              {/* Conteúdo do Card */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-[#1B5E20] dark:text-white dark:group-hover:text-[#4AB426]">
                  {trat.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-400">
                  {trat.subtitle}
                </p>

                {/* 2 Benefícios em Destaque */}
                <div className="mt-4 space-y-1.5 border-t border-gray-100 pt-3 dark:border-white/5">
                  {trat.benefits.slice(0, 2).map((ben, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4AB426]" />
                      <span className="truncate">{ben}</span>
                    </div>
                  ))}
                </div>

                {/* Link para Página do Tratamento */}
                <div className="mt-auto pt-5">
                  <Link
                    href={`/tratamentos/${trat.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20] transition-colors group-hover:text-[#4AB426] dark:text-[#4AB426]"
                  >
                    <span>Saiba mais e agende</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Inferior da Grade */}
        <div className="mt-14 text-center">
          <Link
            href="/tratamentos"
            className="btn-primary-accessible px-8 py-3.5 text-sm font-semibold"
          >
            <span>Ver Catálogo Completo de Tratamentos</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
