"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { CLINIC_DATA } from "@/data/clinic";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";

const CLINIC_PHOTOS = [
  {
    src: "/fotos da clínica/recepção.webp",
    title: "Recepção Moderna e Acolhedora",
    desc: "Balcão de atendimento com a identidade visual luminosa da OdontoCompany.",
  },
  {
    src: "/fotos da clínica/local de atendimento do paciente.webp",
    title: "Consultório de Alta Tecnologia",
    desc: "Cadeira odontológica ergonômica, ambiente climatizado e diagnóstico digital.",
  },
  {
    src: "/fotos da clínica/Exterior-rua.webp",
    title: "Fachada no Terminal Rodoviário",
    desc: "Localização privilegiada no segundo andar do Terminal José Ribas na Lapa.",
  },
  {
    src: "/fotos da clínica/recepção 3.webp",
    title: "Equipe Especializada",
    desc: "Profissionais capacitados e atenciosos prontos para acolher você e sua família.",
  },
  {
    src: "/fotos da clínica/recepção 4.webp",
    title: "Entrada e Vista Panorâmica",
    desc: "Acesso facilitado com ampla visão do centro da Lapa e biossegurança rigorosa.",
  },
];

const TIMELINE_STEPS = [
  {
    step: "01",
    title: "Avaliação & Diagnóstico",
    desc: "Escuta atenta e exame clínico minucioso com apoio visual e radiográfico.",
  },
  {
    step: "02",
    title: "Plano Transparente",
    desc: "Apresentação clara das etapas, opções UNIMED e parcelamento acessível.",
  },
  {
    step: "03",
    title: "Execução Confortável",
    desc: "Consultórios climatizados, biossegurança rigorosa e atendimento sem dor.",
  },
  {
    step: "04",
    title: "Acompanhamento Contínuo",
    desc: "Revisões preventivas e manutenção para longevidade do seu sorriso.",
  },
];

export function ClinicGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const closePhoto = useCallback(() => setActivePhotoIndex(null), []);
  const nextPhoto = useCallback(
    () =>
      setActivePhotoIndex((p) =>
        p !== null ? (p + 1) % CLINIC_PHOTOS.length : null
      ),
    []
  );
  const prevPhoto = useCallback(
    () =>
      setActivePhotoIndex((p) =>
        p !== null ? (p - 1 + CLINIC_PHOTOS.length) % CLINIC_PHOTOS.length : null
      ),
    []
  );

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhoto();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePhotoIndex, closePhoto, nextPhoto, prevPhoto]);

  return (
    <section
      id="clinica"
      className="py-16 sm:py-24 bg-[#F4F7F5] dark:bg-[#121614] relative overflow-hidden"
    >
      <GeometricLines variant="clinic" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Coluna de Texto + Timeline Vertical (Estilo C31) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
                • Estrutura no {CLINIC_DATA.address.locationName}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#181C1A] dark:text-[#FFFFFF] leading-tight">
                Conheça Nossa Clínica na Lapa
              </h2>
            </div>

            <p className="font-body text-sm sm:text-base text-[#4A5568] dark:text-[#CBD5E1] leading-relaxed">
              Localizada no segundo andar do Terminal Rodoviário José Ribas, nossa
              estrutura prioriza conforto, consultórios equipados com tecnologia de
              ponta e acolhimento humano liderado pelo Dr. Nathan.
            </p>

            {/* Processo de Atendimento em Linha Vertical Limpa */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider font-body font-semibold text-[#1B5E20] dark:text-[#4AB426] mb-4">
                Como funciona o atendimento
              </p>
              <div className="relative border-l border-[#4AB426]/50 ml-3 pl-5 space-y-4">
                {TIMELINE_STEPS.map((st) => (
                  <div key={st.step} className="relative">
                    <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#4AB426] ring-4 ring-[#F4F7F5] dark:ring-[#121614]" />
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-xs font-bold text-[#1B5E20] dark:text-[#4AB426]">
                        {st.step}
                      </span>
                      <h3 className="font-heading text-sm sm:text-base font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
                        {st.title}
                      </h3>
                    </div>
                    <p className="font-body text-xs text-[#4A5568] dark:text-[#CBD5E1] mt-0.5 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Galeria Interativa de Fotos Reais (7 colunas) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {CLINIC_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActivePhotoIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#4AB426]/20 bg-gray-200 dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer ${
                  idx === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181C1A]/85 via-[#181C1A]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <span className="absolute top-3 right-3 p-2 rounded-full bg-white/85 dark:bg-[#181C1A]/85 text-[#181C1A] dark:text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-heading text-sm sm:text-base font-semibold">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 font-body text-[11px] sm:text-xs text-gray-200 line-clamp-1">
                    {photo.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Lightbox para Ampliação das Fotos */}
      {activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181C1A]/90 backdrop-blur-md animate-fade-in"
          onClick={closePhoto}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#181C1A] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closePhoto}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
              aria-label="Fechar foto"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={CLINIC_PHOTOS[activePhotoIndex].src}
                alt={CLINIC_PHOTOS[activePhotoIndex].title}
                fill
                className="object-contain"
                sizes="1000px"
              />

              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 bg-[#181C1A] text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-lg font-semibold">
                  {CLINIC_PHOTOS[activePhotoIndex].title}
                </h3>
                <p className="text-xs text-gray-300 mt-0.5">
                  {CLINIC_PHOTOS[activePhotoIndex].desc}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#4AB426] shrink-0">
                {activePhotoIndex + 1} / {CLINIC_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
