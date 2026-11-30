"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface Slide {
  title: string;
  desc: string;
  img: string;
}

export function BlogCarouselReader({ slides }: { slides: Slide[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const current = slides[currentIndex];

  return (
    <div className="my-8 overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-[#181C1A] sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3 dark:border-white/5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1B5E20] dark:text-[#4AB426]">
          <Sparkles className="h-4 w-4" />
          <span>Carrossel Oficial OdontoCompany Lapa</span>
        </div>
        <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
          Lâmina {currentIndex + 1} de {slides.length}
        </span>
      </div>

      {/* Área da Imagem do Slide */}
      <div className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-2xl bg-gray-100 shadow-inner dark:bg-gray-800">
        <Image
          src={current.img}
          alt={current.title}
          fill
          priority
          className="object-contain object-center"
          sizes="(max-width: 768px) 100vw, 550px"
        />

        {/* Botão Anterior */}
        <button
          onClick={prevSlide}
          type="button"
          aria-label="Slide anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur-md transition-all hover:bg-black/90 focus:outline-none"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Botão Próximo */}
        <button
          onClick={nextSlide}
          type="button"
          aria-label="Próximo slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur-md transition-all hover:bg-black/90 focus:outline-none"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Descrição do Slide Atual */}
      <div className="mt-5 text-center">
        <h3 className="text-base font-bold text-gray-900 dark:text-white">
          {current.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-300">
          {current.desc}
        </p>

        {/* Bullets de Navegação */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para a lâmina ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? "w-8 bg-[#1B5E20] dark:bg-[#4AB426]"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
