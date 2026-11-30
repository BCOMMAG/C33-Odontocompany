"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { ArrowRight, ShieldCheck, Sparkles, Smile, HeartPulse } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const desktopImgRef = useRef<HTMLDivElement>(null);
  const mobileImgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (desktopImgRef.current) {
        gsap.to(desktopImgRef.current, {
          y: 45,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (mobileImgRef.current) {
        gsap.to(mobileImgRef.current, {
          y: 25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power2.out", delay: 0.1 }
        );
      }
    },
    { scope: heroRef }
  );

  const quickIntents = [
    {
      label: "Implantes & Próteses",
      href: "/tratamentos/implantes-dentarios",
      icon: Sparkles,
    },
    {
      label: "Aparelhos & Alinhadores",
      href: "/tratamentos/ortodontia-aparelhos",
      icon: Smile,
    },
    {
      label: "Atendimento UNIMED",
      href: "/convenios",
      icon: ShieldCheck,
    },
    {
      label: "Canal, Limpeza & Dor",
      href: "/tratamentos/endodontia-canal",
      icon: HeartPulse,
    },
  ];

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative w-full h-[100dvh] min-h-[640px] flex flex-col justify-between pt-20 sm:pt-24 lg:pt-24 pb-4 sm:pb-8 lg:pb-10 overflow-hidden bg-[#FFFFFF] dark:bg-[#181C1A]"
    >
      {/* Imagens Full-Bleed de Fundo (Desktop & Mobile) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Desktop Hero */}
        <div
          ref={desktopImgRef}
          className="hidden lg:block absolute inset-0 -top-6 -bottom-6 will-change-transform"
        >
          <Image
            src="/hero_desktop.webp"
            alt={`${CLINIC_DATA.name} — Clínica Odontológica em Lapa/PR`}
            fill
            priority
            quality={92}
            className="object-cover object-right"
            sizes="100vw"
          />
        </div>

        {/* Mobile Hero */}
        <div
          ref={mobileImgRef}
          className="block lg:hidden absolute inset-0 -top-4 -bottom-4 will-change-transform"
        >
          <Image
            src="/hero_mobile.webp"
            alt={`${CLINIC_DATA.name} — Sorriso saudável e acolhimento`}
            fill
            priority
            quality={92}
            className="object-cover object-[center_20%]"
            sizes="100vw"
          />
        </div>

        {/* Gradientes Dual-Theme para Legibilidade Impecável mantendo o Rosto Livre à Direita */}
        {/* Modo Claro Desktop */}
        <div className="hidden lg:block dark:lg:hidden absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/90 via-48% to-transparent" />
        <div className="hidden lg:block dark:lg:hidden absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/85 via-transparent to-[#FFFFFF]/25" />

        {/* Modo Escuro Desktop */}
        <div className="hidden dark:lg:block absolute inset-0 bg-gradient-to-r from-[#181C1A] via-[#181C1A]/92 via-50% to-[#181C1A]/35" />
        <div className="hidden dark:lg:block absolute inset-0 bg-gradient-to-t from-[#181C1A]/90 via-transparent to-[#181C1A]/55" />

        {/* Modo Claro Mobile: Topo leve + centro livre para o rosto + base suave para botões */}
        <div className="block lg:hidden dark:hidden absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/65 via-transparent via-45% to-[#FFFFFF]/95" />

        {/* Modo Escuro Mobile */}
        <div className="hidden dark:block dark:lg:hidden absolute inset-0 bg-gradient-to-b from-[#181C1A]/80 via-[#181C1A]/25 via-48% to-[#181C1A]/95" />
      </div>

      {/* Conteúdo Principal: Alinhado à Esquerda no Desktop / Topo + Base no Mobile */}
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-between lg:justify-center"
      >
        <div className="max-w-xl xl:max-w-2xl flex-1 lg:flex-initial flex flex-col justify-between lg:justify-center py-1 sm:py-4">
          {/* Bloco Superior: Título Limpo e Subtítulo */}
          <div className="text-center lg:text-left pt-2 sm:pt-4 lg:pt-0">
            <h1 className="font-heading text-[1.75rem] sm:text-4xl lg:text-[3.35rem] xl:text-[3.75rem] leading-[1.08] tracking-tight text-[#181C1A] dark:text-[#FFFFFF] font-semibold mb-3 sm:mb-5 drop-shadow-[0_1px_12px_rgba(255,255,255,0.9)] dark:drop-shadow-none">
              Tecnologia e cuidado que transformam o seu{" "}
              <span className="text-[#1B5E20] dark:text-[#4AB426] font-medium">
                sorriso com segurança
              </span>
              .
            </h1>

            <p className="font-body text-xs sm:text-base md:text-lg text-[#364754] dark:text-[#CBD5E1] max-w-lg lg:max-w-xl mx-auto lg:mx-0 leading-snug sm:leading-relaxed mb-4 lg:mb-7 drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)] dark:drop-shadow-none">
              Há mais de 4 anos na Lapa/PR cuidando da saúde bucal de toda a família no Terminal Rodoviário José Ribas, com equipe especializada e convênio UNIMED.
            </p>
          </div>

          {/* Bloco Inferior: CTAs + Faixa de Atalhos Rápidos */}
          <div className="mt-auto lg:mt-0 space-y-3 sm:space-y-5">
            {/* Botões Principais */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-4">
              <MagneticButton strength={0.28}>
                <a
                  href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden btn-pill w-full sm:w-auto bg-[#1B5E20] hover:bg-[#4AB426] text-white hover:text-[#181C1A] dark:bg-[#4AB426] dark:hover:bg-[#1B5E20] dark:text-[#181C1A] dark:hover:text-white gap-2 py-2.5 sm:py-3.5 px-5 sm:px-7 text-xs sm:text-sm font-semibold shadow-md hover-lift cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none"
                  />
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Agendar Avaliação no WhatsApp</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.22}>
                <Link
                  href="#tratamentos"
                  className="btn-pill w-full sm:w-auto bg-[#FFFFFF]/95 dark:bg-[#1F2421]/95 text-[#181C1A] dark:text-[#FFFFFF] border border-[#E2E8F0] dark:border-[#4AB426]/30 hover:border-[#4AB426] gap-2 py-2.5 sm:py-3.5 px-5 sm:px-6 text-xs sm:text-sm font-semibold shadow-xs hover-lift cursor-pointer"
                >
                  <span>Conhecer Tratamentos</span>
                  <ArrowRight className="w-4 h-4 text-[#1B5E20] dark:text-[#4AB426]" />
                </Link>
              </MagneticButton>
            </div>

            {/* Atalho Rápido por Necessidade (Estilo C31) */}
            <div className="pt-3 border-t border-[#E2E8F0]/90 dark:border-[#4AB426]/20 pr-12 sm:pr-0">
              <p className="text-[0.625rem] sm:text-[0.6875rem] uppercase tracking-wider font-body font-semibold text-[#4A5568] dark:text-[#94A3B8] mb-2">
                Como podemos cuidar do seu sorriso hoje?
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2">
                {quickIntents.map((intent) => {
                  const Icon = intent.icon;
                  return (
                    <Link
                      key={intent.label}
                      href={intent.href}
                      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-[#FFFFFF]/90 dark:bg-[#1F2421]/90 border border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426] text-[0.625rem] sm:text-xs font-body font-medium text-[#181C1A] dark:text-[#FFFFFF] transition-all hover:shadow-xs"
                    >
                      <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#1B5E20] dark:text-[#4AB426] shrink-0" />
                      <span className="truncate">{intent.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
