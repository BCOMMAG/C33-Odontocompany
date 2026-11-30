"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { getWhatsAppLink } from "@/data/clinic";
import { CalendarCheck, ShieldCheck, Star, ArrowRight, Award } from "lucide-react";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.from(".hero-title", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.15,
        ease: "power2.out",
      });
      gsap.from(".hero-desc", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        delay: 0.3,
        ease: "power2.out",
      });
      gsap.from(".hero-actions", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.45,
        ease: "power2.out",
      });
      gsap.from(".hero-features", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.6,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-b from-[#F4F7F5]/70 via-white to-white py-12 lg:min-h-[92vh] lg:py-20 dark:from-[#121614] dark:via-[#181C1A] dark:to-[#181C1A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Coluna de Texto (7 colunas) */}
          <div ref={textRef} className="lg:col-span-7">
            {/* Badges de Destaque */}
            <div className="hero-badge flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] shadow-sm dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
                <Award className="h-3.5 w-3.5" />
                Mais de 4 Anos em Lapa/PR
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 shadow-sm dark:border-blue-500/20 dark:bg-blue-950/40 dark:text-blue-300">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Parceria Oficial UNIMED
              </span>
            </div>

            {/* Título Principal de Alto Impacto */}
            <h1 className="hero-title mt-6 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[1.12] dark:text-white">
              Tecnologia e cuidado que transformam o seu sorriso na{" "}
              <span className="text-[#1B5E20] dark:text-[#4AB426]">
                Lapa
              </span>
            </h1>

            {/* Subtítulo Descritivo com Autoridade */}
            <p className="hero-desc mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300">
              Tratamentos odontológicos modernos em um ambiente acolhedor no
              Terminal Rodoviário José Ribas. Implantes, alinhadores invisíveis,
              próteses e atendimento clínico para você e sua família sorrirem sem medo.
            </p>

            {/* Ações (CTAs) */}
            <div className="hero-actions mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible px-7 py-3.5 text-base font-semibold shadow-lg shadow-emerald-600/20"
              >
                <CalendarCheck className="h-5 w-5" />
                <span>Agendar Minha Avaliação</span>
              </a>

              <Link
                href="/tratamentos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white/80 px-6 py-3.5 text-base font-semibold text-gray-800 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-[#1B5E20] hover:text-[#1B5E20] dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-[#4AB426] dark:hover:text-[#4AB426]"
              >
                <span>Conhecer Tratamentos</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Prova Social Rápida */}
            <div className="hero-features mt-10 flex flex-wrap items-center gap-6 border-t border-gray-200/80 pt-6 dark:border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  4.9 no Google
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (+15 avaliações verificadas)
                </span>
              </div>

              <div className="h-4 w-px bg-gray-300 dark:bg-gray-700 hidden sm:block" />

              <div className="text-xs font-medium text-gray-600 dark:text-gray-300">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Equipe Multidisciplinar
                </span>{" "}
                liderada pelo Dr. Nathan
              </div>
            </div>
          </div>

          {/* Coluna da Imagem Hero (5 colunas) */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-gray-200/80 bg-gradient-to-tr from-[#1B5E20]/20 to-transparent p-2 shadow-2xl dark:border-white/10">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
                {/* Imagem Desktop */}
                <Image
                  src="/hero_desktop.webp"
                  alt="Atendimento de excelência na OdontoCompany Lapa/PR"
                  fill
                  priority
                  className="hidden object-cover object-center md:block"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                {/* Imagem Mobile */}
                <Image
                  src="/hero_mobile.webp"
                  alt="Atendimento de excelência na OdontoCompany Lapa/PR"
                  fill
                  priority
                  className="block object-cover object-center md:hidden"
                  sizes="(max-width: 768px) 100vw, 400px"
                />

                {/* Card Flutuante de Credibilidade UNIMED */}
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/40 bg-white/90 p-3.5 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#181C1A]/90">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">
                        Atendimento UNIMED Odonto
                      </p>
                      <p className="text-[11px] text-gray-600 dark:text-gray-300">
                        Agende com facilidade informando sua carteirinha.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
