"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./ui/ThemeToggle";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { Menu, X, CalendarCheck, ShieldCheck, PhoneCall } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "/" },
    { label: "Tratamentos", href: "/tratamentos" },
    { label: "Sobre a Clínica", href: "/sobre" },
    { label: "Convênio UNIMED", href: "/convenios" },
    { label: "Blog", href: "/blog" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <>
      {/* Topbar Institucional com Aviso de Unimed e Horários */}
      <div className="hidden border-b border-emerald-900/10 bg-[#1B5E20] py-2 text-xs font-medium text-white md:block dark:border-white/10 dark:bg-[#121614]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4AB426]" />
              Atendimento UNIMED Odonto & Particular em Lapa/PR
            </span>
            <span className="text-white/40">•</span>
            <span className="text-emerald-100">
              Terminal Rodoviário José Ribas (2º Andar)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-emerald-100">Seg a Sex até 20h | Sáb até 12h</span>
            <span className="text-white/40">•</span>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-white hover:text-emerald-200"
            >
              <PhoneCall className="h-3 w-3 text-[#4AB426]" />
              {CLINIC_DATA.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Header Principal Fixo */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-gray-200/80 bg-white/95 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#181C1A]/95 dark:shadow-black/20"
            : "border-b border-transparent bg-white/80 backdrop-blur-sm dark:bg-[#181C1A]/80"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Desacoplada com Retorno à Home */}
          <Link
            href="/"
            className="group relative flex items-center focus:outline-none"
            aria-label="OdontoCompany Lapa - Voltar para a página inicial"
          >
            <div className="relative h-12 w-44 sm:h-14 sm:w-52 md:w-56 transition-transform duration-300 group-hover:scale-[1.02]">
              {/* Logo Modo Claro */}
              <Image
                src="/logo-light.webp"
                alt="OdontoCompany Lapa"
                fill
                priority
                className="object-contain object-left block dark:hidden"
                sizes="(max-width: 768px) 180px, 240px"
              />
              {/* Logo Modo Escuro */}
              <Image
                src="/logo-dark.webp"
                alt="OdontoCompany Lapa"
                fill
                priority
                className="object-contain object-left hidden dark:block"
                sizes="(max-width: 768px) 180px, 240px"
              />
            </div>
          </Link>

          {/* Links Desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-[#1B5E20] dark:text-gray-200 dark:hover:text-[#4AB426]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Ações Direitas (Tema + Botão CTA) */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible hidden px-5 py-2.5 text-sm sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Agendar Avaliação</span>
            </a>

            {/* Botão Hambúrguer Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white/80 p-2 text-gray-700 shadow-sm transition-colors hover:bg-gray-100 focus:outline-none lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile Dropdown */}
        {isOpen && (
          <div className="border-b border-gray-200 bg-white px-4 pt-3 pb-6 shadow-xl lg:hidden dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-4 py-2.5 text-base font-medium text-gray-800 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-white/10">
                <a
                  href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary-accessible w-full py-3 text-center text-sm font-semibold"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Agendar Avaliação pelo WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
