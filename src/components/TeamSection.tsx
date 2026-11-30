"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { TEAM_MEMBERS } from "@/data/team";
import { getWhatsAppLink } from "@/data/clinic";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { useMarqueeLoop } from "@/hooks/useMarqueeLoop";

// Duplica a base para cobrir confortavelmente telas 4K em uma única linha contínua
const BASE_TEAM = [...TEAM_MEMBERS, ...TEAM_MEMBERS];
const LOOP_TEAM = [...BASE_TEAM, ...BASE_TEAM];

export function TeamSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const {
    trackRef,
    stepByPixels,
    cardInteractionProps,
  } = useMarqueeLoop({
    direction: "right", // Esquerda -> Direita
    speed: 48,
    isPaused: selectedIndex !== null,
  });

  const closeModal = useCallback(() => setSelectedIndex(null), []);
  const nextMember = useCallback(
    () =>
      setSelectedIndex((p) =>
        p !== null ? (p + 1) % TEAM_MEMBERS.length : null
      ),
    []
  );
  const prevMember = useCallback(
    () =>
      setSelectedIndex((p) =>
        p !== null ? (p - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length : null
      ),
    []
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextMember();
      if (e.key === "ArrowLeft") prevMember();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, closeModal, nextMember, prevMember]);

  return (
    <section
      id="nossa-equipe"
      className="relative py-16 sm:py-24 bg-[#FFFFFF] dark:bg-[#181C1A] border-t border-[#E2E8F0] dark:border-[#4AB426]/15 overflow-hidden"
    >
      <GeometricLines variant="clinic" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
              • Equipe Multidisciplinar
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#181C1A] dark:text-[#FFFFFF] font-semibold leading-tight">
              Conheça Nossa Equipe
            </h2>
            <p className="font-body text-sm sm:text-base text-[#4A5568] dark:text-[#CBD5E1] mt-2">
              Profissionais dedicados, qualificados e preparados para oferecer um atendimento acolhedor e completo na Lapa/PR.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepByPixels(290)}
                className="p-2.5 rounded-full bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors"
                aria-label="Integrante anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepByPixels(-290)}
                className="p-2.5 rounded-full bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] cursor-pointer transition-colors"
                aria-label="Próximo integrante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <MagneticButton strength={0.2} className="hidden sm:inline-flex">
              <a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta com a equipe da OdontoCompany Lapa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill bg-[#1B5E20] text-white hover:bg-[#4AB426] hover:text-[#181C1A] dark:bg-[#4AB426] dark:text-[#181C1A] dark:hover:bg-[#1B5E20] dark:hover:text-white py-3 px-6 text-xs sm:text-sm font-semibold gap-2 shadow-sm hover-lift cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Agendar com Nossa Equipe</span>
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Esteira Horizontal Contínua Infinita em ÚNICA LINHA (Esquerda -> Direita) */}
        <div className="relative w-full overflow-hidden py-2">
          <div ref={trackRef} className="flex w-max will-change-transform">
            {LOOP_TEAM.map((member, loopIdx) => {
              const realIdx = loopIdx % TEAM_MEMBERS.length;
              return (
                <button
                  key={`${member.id}-${loopIdx}`}
                  type="button"
                  {...cardInteractionProps}
                  onClick={() => setSelectedIndex(realIdx)}
                  className="mr-4 sm:mr-6 w-[235px] sm:w-[260px] md:w-[275px] shrink-0 group relative flex flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-[#4AB426]/20 bg-[#F4F7F5] dark:bg-[#1F2421] shadow-sm hover:shadow-xl hover:border-[#4AB426] transition-all duration-300 hover-lift text-left cursor-pointer"
                >
                  <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#181C1A]">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="280px"
                    />
                    <span className="absolute top-3 right-3 p-2 rounded-full bg-white/85 dark:bg-[#181C1A]/85 text-[#181C1A] dark:text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal Lightbox da Equipe */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181C1A]/90 backdrop-blur-md animate-fade-in"
          onClick={closeModal}
        >
          <div
            className="relative max-w-md w-full rounded-3xl overflow-hidden bg-[#181C1A] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
              aria-label="Fechar visualização"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[9/16] max-h-[78vh] w-full bg-black">
              <Image
                src={TEAM_MEMBERS[selectedIndex].image}
                alt={TEAM_MEMBERS[selectedIndex].name}
                fill
                className="object-contain"
                sizes="500px"
              />

              <button
                type="button"
                onClick={prevMember}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                aria-label="Membro anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextMember}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                aria-label="Próximo membro"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 bg-[#181C1A] text-white flex items-center justify-between gap-3 border-t border-white/10">
              <div className="min-w-0">
                <h3 className="font-heading text-base font-semibold truncate">
                  {TEAM_MEMBERS[selectedIndex].name}
                </h3>
                <p className="text-xs text-[#4AB426] font-medium">
                  {TEAM_MEMBERS[selectedIndex].role}
                </p>
              </div>
              <span className="text-xs text-gray-400 shrink-0">
                {selectedIndex + 1} / {TEAM_MEMBERS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
