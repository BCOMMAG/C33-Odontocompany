"use client";

import Image from "next/image";
import Link from "next/link";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  MapPin,
  ArrowUpRight,
  Globe,
  ShieldCheck,
  BookOpen,
  Star,
  Sun,
  Moon,
  Sparkles,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { GeometricLines } from "@/components/ui/GeometricLines";

export function LinksClient() {
  const { theme, toggleTheme } = useTheme();

  const quickLinks = [
    {
      id: "whatsapp",
      title: "Agendar Avaliação no WhatsApp",
      subtitle: `${CLINIC_DATA.phone} • Atendimento direto com a recepção`,
      href: getWhatsAppLink("Olá! Vim pelo link da Bio e gostaria de agendar uma avaliação."),
      icon: WhatsAppIcon,
      highlight: true,
      external: true,
    },
    {
      id: "unimed",
      title: "Atendimento Convênio UNIMED",
      subtitle: "Consulte coberturas e libere sua guia sem complicação",
      href: getWhatsAppLink("Olá! Sou cliente UNIMED e gostaria de agendar uma consulta na OdontoCompany Lapa."),
      icon: ShieldCheck,
      highlight: false,
      external: true,
    },
    {
      id: "localizacao",
      title: "Traçar Rota (Google Maps)",
      subtitle: "Terminal Rodoviário José Ribas — 2º Andar, Lapa/PR",
      href: CLINIC_DATA.address.mapsDirectionsUrl,
      icon: MapPin,
      highlight: false,
      external: true,
    },
    {
      id: "tratamentos",
      title: "Especialidades & Tratamentos",
      subtitle: "Implantes, Aparelhos, Próteses, Canal e Clareamento",
      href: "/tratamentos",
      icon: Sparkles,
      highlight: false,
      external: false,
    },
    {
      id: "website",
      title: "Website Oficial da Clínica",
      subtitle: "Conheça a estrutura, equipe e avaliações no Google",
      href: "/",
      icon: Globe,
      highlight: false,
      external: false,
    },
    {
      id: "blog",
      title: "Blog & Dicas de Saúde Bucal",
      subtitle: "Artigos práticos preparados pelos nossos especialistas",
      href: "/blog",
      icon: BookOpen,
      highlight: false,
      external: false,
    },
  ];

  const pills = ["Implantes & Próteses", "Alinhadores", "UNIMED Odonto", "+4 Anos Lapa/PR"];

  return (
    <main className="h-[100dvh] max-h-[100dvh] w-screen max-w-full overflow-hidden bg-[#F4F7F5] dark:bg-[#181C1A] text-[#181C1A] dark:text-[#FFFFFF] select-none relative">
      {/* Botão Flutuante Discreto para Alternar Modo Claro/Escuro */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-50 p-2 rounded-full bg-[#FFFFFF]/90 dark:bg-[#1F2421]/90 border border-[#E2E8F0] dark:border-[#4AB426]/30 shadow-md cursor-pointer"
      >
        {theme === "dark" ? (
          <Sun className="w-4 h-4 text-[#4AB426]" />
        ) : (
          <Moon className="w-4 h-4 text-[#1B5E20]" />
        )}
      </button>

      {/* ===================== VERSÃO DESKTOP (Split Screen 50/50 Editorial — Inspirado em C31/C32) ===================== */}
      <div className="hidden lg:grid lg:grid-cols-2 h-full w-full overflow-hidden">
        {/* LADO ESQUERDO: Painel Institucional Escuro Sofisticado (Sem avatar circular de pessoa física, focado 100% na Logo) */}
        <div className="relative bg-[#181C1A] text-[#FFFFFF] flex flex-col justify-between p-10 xl:p-14 h-full border-r border-[#4AB426]/20 overflow-hidden">
          <GeometricLines variant="links" forceDark />

          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4AB426]/30 bg-[#1F2421] text-xs font-body">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>4.9 no Google • Parceria UNIMED</span>
            </div>
            <span className="text-xs font-body uppercase tracking-wider text-[#4AB426]">
              Lapa • Paraná
            </span>
          </div>

          <div className="relative z-10 my-auto flex flex-col items-center text-center space-y-6">
            {/* Logo Principal em Destaque Sem Avatar Redondo */}
            <Link
              href="/"
              className="relative block w-full max-w-[340px] mx-auto group focus:outline-none"
              aria-label={`Ir para o início — ${CLINIC_DATA.name}`}
            >
              <div className="relative w-full h-24 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo-dark.webp"
                  alt={CLINIC_DATA.name}
                  fill
                  priority
                  className="object-contain"
                  sizes="340px"
                />
              </div>
            </Link>

            <div className="space-y-2 max-w-md">
              <h1 className="font-heading text-3xl font-semibold text-white">
                OdontoCompany Lapa/PR
              </h1>
              <p className="font-body text-sm text-[#CBD5E1] leading-relaxed">
                Mais de 4 anos transformando sorrisos com excelência e tecnologia no Terminal Rodoviário José Ribas, sob supervisão clínica do Dr. Nathan.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 max-w-md">
              {pills.map((pill) => (
                <span
                  key={pill}
                  className="text-xs px-3 py-1 rounded-full bg-[#1F2421] text-[#4AB426] border border-[#4AB426]/25 font-body font-medium"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-[#94A3B8] pt-4 border-t border-white/10">
            <span>{CLINIC_DATA.address.locationName} (2º Andar)</span>
            <span className="inline-flex items-center gap-1.5 text-[#4AB426] font-medium">
              <Clock className="w-3.5 h-3.5" />
              Seg a Sex até 20h | Sáb até 12h
            </span>
          </div>
        </div>

        {/* LADO DIREITO: Botões de Acesso Rápido */}
        <div className="relative bg-[#F4F7F5] dark:bg-[#121614] flex flex-col justify-between p-10 xl:p-16 h-full overflow-y-auto">
          <div className="space-y-1">
            <span className="text-xs font-body uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-semibold">
              Canais Oficiais &amp; Acesso Rápido
            </span>
            <h2 className="font-heading text-2xl xl:text-3xl font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
              Como podemos ajudar hoje?
            </h2>
          </div>

          <div className="my-auto w-full max-w-md mx-auto space-y-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              const isHighlight = item.highlight;
              const cardClass = `relative overflow-hidden w-full p-3.5 xl:p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 text-left hover-lift ${
                isHighlight
                  ? "bg-[#1B5E20] text-white border-[#1B5E20] hover:bg-[#4AB426] hover:text-[#181C1A] dark:bg-[#4AB426] dark:text-[#181C1A] dark:border-[#4AB426] shadow-md"
                  : "bg-[#FFFFFF] dark:bg-[#181C1A] text-[#181C1A] dark:text-[#FFFFFF] border-[#E2E8F0] dark:border-[#4AB426]/20 hover:border-[#4AB426] shadow-2xs"
              }`;

              const inner = (
                <>
                  {isHighlight && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none"
                    />
                  )}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isHighlight
                          ? "bg-white/15 dark:bg-[#181C1A]/15"
                          : "bg-[#F4F7F5] dark:bg-[#1F2421] text-[#1B5E20] dark:text-[#4AB426]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-body text-sm font-semibold truncate">{item.title}</h3>
                      <p
                        className={`font-body text-xs truncate ${
                          isHighlight
                            ? "text-white/85 dark:text-[#181C1A]/80"
                            : "text-[#4A5568] dark:text-[#CBD5E1]"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </>
              );

              return item.external ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {inner}
                </a>
              ) : (
                <Link key={item.id} href={item.href} className={cardClass}>
                  {inner}
                </Link>
              );
            })}
          </div>

          <div className="text-center text-xs font-body text-[#4A5568] dark:text-[#94A3B8] pt-4 border-t border-[#E2E8F0] dark:border-white/10">
            {CLINIC_DATA.address.fullAddress}
          </div>
        </div>
      </div>

      {/* ===================== VERSÃO MOBILE (100% Fit Sem Scroll — Focado na Logo Sem Avatar Redondo) ===================== */}
      <div className="lg:hidden relative flex flex-col justify-between h-[100dvh] max-h-[100dvh] w-full px-4 pt-6 pb-3 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F7F5] to-[#E8F0EC] dark:from-[#181C1A] dark:via-[#181C1A] dark:to-[#121614]">
        <GeometricLines variant="links" />

        {/* Topo focado EXCLUSIVAMENTE na Logo Institucional (Sem bola de perfil) */}
        <div className="relative z-10 w-full flex flex-col items-center text-center shrink-0">
          <Link
            href="/"
            className="block cursor-pointer active:scale-98 transition-transform mb-2"
            aria-label={`Ir para o site da ${CLINIC_DATA.name}`}
          >
            <div className="relative w-52 h-16 sm:w-60 sm:h-18">
              <Image
                src="/logo-light.webp"
                alt={CLINIC_DATA.name}
                fill
                priority
                className="object-contain block dark:hidden"
                sizes="240px"
              />
              <Image
                src="/logo-dark.webp"
                alt={CLINIC_DATA.name}
                fill
                priority
                className="object-contain hidden dark:block"
                sizes="240px"
              />
            </div>
          </Link>

          <p className="text-[0.6875rem] font-body text-[#1B5E20] dark:text-[#4AB426] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span>4.9 Google • Parceria UNIMED • Lapa/PR</span>
          </p>
        </div>

        {/* Botões Principais 100% Ajustados na Tela */}
        <div className="relative z-10 w-full flex flex-col gap-2 max-w-sm mx-auto my-auto py-1">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            const isHighlight = item.highlight;

            const buttonClasses = `relative overflow-hidden w-full flex items-center justify-between px-3.5 py-2.5 sm:py-3 rounded-2xl border transition-all duration-200 active:scale-[0.98] ${
              isHighlight
                ? "bg-[#1B5E20] text-white border-[#1B5E20] dark:bg-[#4AB426] dark:text-[#181C1A] dark:border-[#4AB426] shadow-md"
                : "bg-[#FFFFFF]/95 dark:bg-[#1F2421]/95 border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] shadow-2xs"
            }`;

            const content = (
              <>
                {isHighlight && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none"
                  />
                )}
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isHighlight
                        ? "bg-white/15 dark:bg-[#181C1A]/15"
                        : "bg-[#F4F7F5] dark:bg-[#181C1A] text-[#1B5E20] dark:text-[#4AB426]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-body text-xs sm:text-sm font-semibold leading-tight truncate">
                      {item.title}
                    </p>
                    <p
                      className={`font-body text-[0.65rem] leading-tight truncate mt-0.5 ${
                        isHighlight
                          ? "text-white/85 dark:text-[#181C1A]/80"
                          : "text-[#4A5568] dark:text-[#CBD5E1]"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </>
            );

            return item.external ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses}
              >
                {content}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className={buttonClasses}>
                {content}
              </Link>
            );
          })}
        </div>

        {/* Rodapé Discreto Mobile */}
        <div className="relative z-10 flex items-center justify-between text-[0.625rem] font-body text-[#4A5568] dark:text-[#94A3B8] pt-2 border-t border-[#E2E8F0] dark:border-white/10 shrink-0 max-w-sm mx-auto w-full">
          <span>Terminal José Ribas • 2º Andar</span>
          <span>Seg–Sex até 20h</span>
        </div>
      </div>
    </main>
  );
}
