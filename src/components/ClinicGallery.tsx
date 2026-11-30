"use client";

import Image from "next/image";
import { Sparkles, MapPin } from "lucide-react";

export function ClinicGallery() {
  const photos = [
    {
      src: "/fotos da clínica/recepção.webp",
      title: "Recepção Moderna e Acolhedora",
      desc: "Balcão de atendimento com a identidade visual luminosa da OdontoCompany.",
      span: "md:col-span-2 md:row-span-2 aspect-[4/3]",
    },
    {
      src: "/fotos da clínica/local de atendimento do paciente.webp",
      title: "Consultório de Alta Tecnologia",
      desc: "Cadeira odontológica ergonômica, ambiente climatizado e diagnóstico digital.",
      span: "aspect-square",
    },
    {
      src: "/fotos da clínica/Exterior-rua.webp",
      title: "Fachada no Terminal Rodoviário",
      desc: "Localização privilegiada no segundo andar do Terminal José Ribas na Lapa.",
      span: "aspect-square",
    },
    {
      src: "/fotos da clínica/recepção 3.webp",
      title: "Equipe Especializada",
      desc: "Profissionais capacitados e atenciosos prontos para acolher você e sua família.",
      span: "aspect-square",
    },
    {
      src: "/fotos da clínica/recepção 4.webp",
      title: "Entrada e Vista Panorâmica",
      desc: "Acesso facilitado com ampla visão do centro da Lapa e biossegurança rigorosa.",
      span: "aspect-square",
    },
  ];

  return (
    <section className="bg-[#F4F7F5] py-20 transition-colors duration-300 lg:py-28 dark:bg-[#121614]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-white px-3.5 py-1 text-xs font-semibold text-[#1B5E20] shadow-sm dark:border-emerald-500/20 dark:bg-white/5 dark:text-[#4AB426]">
              <Sparkles className="h-3.5 w-3.5" />
              Estrutura Física de Ponta
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Conheça Nossa Clínica na Lapa
            </h2>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-300">
              Ambientes planejados para oferecer conforto, tranquilidade e o mais alto padrão de biossegurança.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200/80 bg-white px-4 py-2 text-xs font-medium text-gray-700 shadow-sm dark:border-white/10 dark:bg-[#181C1A] dark:text-gray-300">
            <MapPin className="h-4 w-4 text-[#4AB426]" />
            <span>Terminal Rodoviário José Ribas (2º Andar)</span>
          </div>
        </div>

        {/* Grade de Fotos Reais */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl border border-gray-200/80 bg-gray-200 shadow-sm transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:bg-gray-800 ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="text-sm font-bold sm:text-base">{photo.title}</h3>
                <p className="mt-1 text-xs text-gray-200 line-clamp-2">{photo.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
