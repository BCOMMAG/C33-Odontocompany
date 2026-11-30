"use client";

import Link from "next/link";
import Image from "next/image";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { TREATMENTS } from "@/data/treatments";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-[#F4F7F5] text-gray-700 transition-colors duration-300 dark:border-white/10 dark:bg-[#121614] dark:text-gray-300">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Coluna 1: Apresentação da Clínica */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-48">
                <Image
                  src="/logo-light.webp"
                  alt="OdontoCompany Lapa"
                  fill
                  className="object-contain object-left block dark:hidden"
                  sizes="200px"
                />
                <Image
                  src="/logo-dark.webp"
                  alt="OdontoCompany Lapa"
                  fill
                  className="object-contain object-left hidden dark:block"
                  sizes="200px"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Mais de 4 anos cuidando com dedicação e tecnologia do sorriso da
              população da Lapa e região. Atendimento humanizado, equipe
              multidisciplinar e estrutura completa.
            </p>
            {/* Box Unimed no Footer */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/80 p-3.5 backdrop-blur-sm dark:border-emerald-500/20 dark:bg-emerald-950/20">
              <div className="flex items-center gap-2 font-semibold text-[#1B5E20] dark:text-[#4AB426]">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs">Atendimento UNIMED Odonto</span>
              </div>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                Cobertura de procedimentos clínicos e profilaxia pelo seu plano.
              </p>
            </div>
          </div>

          {/* Coluna 2: Principais Tratamentos */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase dark:text-white">
              Especialidades
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TREATMENTS.slice(0, 6).map((trat) => (
                <li key={trat.slug}>
                  <Link
                    href={`/tratamentos/${trat.slug}`}
                    className="flex items-center gap-1.5 text-gray-600 transition-colors hover:text-[#1B5E20] dark:text-gray-400 dark:hover:text-[#4AB426]"
                  >
                    <ChevronRight className="h-3 w-3 text-[#4AB426]" />
                    <span>{trat.shortTitle}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tratamentos"
                  className="inline-block pt-1 text-xs font-semibold text-[#1B5E20] hover:underline dark:text-[#4AB426]"
                >
                  Ver todos os tratamentos →
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Links Úteis & Páginas */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase dark:text-white">
              Institucional
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/sobre"
                  className="text-gray-600 transition-colors hover:text-[#1B5E20] dark:text-gray-400 dark:hover:text-[#4AB426]"
                >
                  Nossa História & Equipe
                </Link>
              </li>
              <li>
                <Link
                  href="/convenios"
                  className="text-gray-600 transition-colors hover:text-[#1B5E20] dark:text-gray-400 dark:hover:text-[#4AB426]"
                >
                  Convênios & UNIMED
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-600 transition-colors hover:text-[#1B5E20] dark:text-gray-400 dark:hover:text-[#4AB426]"
                >
                  Blog & Dicas de Saúde
                </Link>
              </li>
              <li>
                <Link
                  href="/links"
                  className="text-gray-600 transition-colors hover:text-[#1B5E20] dark:text-gray-400 dark:hover:text-[#4AB426]"
                >
                  Central de Links (Bio)
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-gray-600 transition-colors hover:text-[#1B5E20] dark:text-gray-400 dark:hover:text-[#4AB426]"
                >
                  Como Chegar & Mapa
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Responsável Técnico:
              </span>
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                {CLINIC_DATA.technicalManager}
              </p>
            </div>
          </div>

          {/* Coluna 4: Localização & Atendimento */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase dark:text-white">
              Onde Estamos
            </h3>
            <div className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                <span className="leading-snug">{CLINIC_DATA.address.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#4AB426]" />
                <span>Seg a Sex: 08h às 20h | Sáb: 08h às 12h</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#4AB426]" />
                <span>{CLINIC_DATA.phone}</span>
              </div>
            </div>

            <div className="mt-5">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible w-full py-2.5 text-xs"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Linha Inferior com Copyright */}
        <div className="mt-12 border-t border-gray-200/80 pt-6 text-center text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
          <p>
            © {currentYear} {CLINIC_DATA.fullName}. Todos os direitos reservados.
          </p>
          <p className="mt-1">
            Localizado no Terminal Rodoviário José Ribas — Lapa / Paraná.
          </p>
        </div>
      </div>
    </footer>
  );
}
