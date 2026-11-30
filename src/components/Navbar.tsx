"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { TREATMENTS } from "@/data/treatments";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Menu, X, ChevronDown, Sun, Moon, Phone, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState(false);
  const [clinicSubmenuOpen, setClinicSubmenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [mobileClinicOpen, setMobileClinicOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.location.pathname === "/" || window.location.pathname === "")
    ) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FFFFFF]/95 dark:bg-[#181C1A]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(24,28,26,0.08)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.45)] border-b border-[#E2E8F0] dark:border-[#4AB426]/20 py-2 sm:py-2.5"
            : "bg-transparent backdrop-blur-none border-b border-transparent py-3 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            {/* Logotipo adaptada ao tema Claro / Escuro com retorno suave ao início */}
            <Link
              href="/"
              onClick={handleLogoClick}
              className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AB426] rounded-lg shrink-0"
              aria-label={`Ir para o início — ${CLINIC_DATA.name}`}
            >
              <div className="relative h-12 sm:h-14 md:h-16 w-44 sm:w-52 md:w-56 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/logo-light.webp"
                  alt={CLINIC_DATA.name}
                  fill
                  priority
                  className="object-contain object-left block dark:hidden"
                  sizes="(max-width: 640px) 180px, 240px"
                />
                <Image
                  src="/logo-dark.webp"
                  alt={CLINIC_DATA.name}
                  fill
                  priority
                  className="object-contain object-left hidden dark:block"
                  sizes="(max-width: 640px) 180px, 240px"
                />
              </div>
            </Link>

            {/* Navegação Desktop */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-xs font-body font-semibold uppercase tracking-wider text-[#181C1A] dark:text-[#FFFFFF]">
              <Link href="/#inicio" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors">
                Início
              </Link>

              {/* Dropdown de Tratamentos */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopSubmenuOpen(true)}
                onMouseLeave={() => setDesktopSubmenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDesktopSubmenuOpen((prev) => !prev)}
                  className="flex items-center gap-1 hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors uppercase cursor-pointer py-2"
                  aria-expanded={desktopSubmenuOpen}
                >
                  <span>Tratamentos</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      desktopSubmenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {desktopSubmenuOpen && (
                  <div className="absolute top-full left-0 w-72 pt-1.5 z-50">
                    <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 shadow-xl p-2 space-y-1">
                      <Link
                        href="/#tratamentos"
                        onClick={() => setDesktopSubmenuOpen(false)}
                        className="block px-3.5 py-2 rounded-xl text-[0.75rem] font-semibold text-[#1B5E20] dark:text-[#4AB426] hover:bg-[#F4F7F5] dark:hover:bg-[#181C1A] transition-colors"
                      >
                        Vitrine de Tratamentos
                      </Link>
                      <Link
                        href="/tratamentos"
                        onClick={() => setDesktopSubmenuOpen(false)}
                        className="block px-3.5 py-2 rounded-xl text-[0.75rem] font-semibold text-[#181C1A] dark:text-[#FFFFFF] hover:bg-[#F4F7F5] dark:hover:bg-[#181C1A] transition-colors"
                      >
                        Catálogo Completo
                      </Link>
                      <div className="h-px bg-[#E2E8F0] dark:bg-white/10 my-1" />
                      {TREATMENTS.map((trat) => (
                        <Link
                          key={trat.slug}
                          href={`/tratamentos/${trat.slug}`}
                          onClick={() => setDesktopSubmenuOpen(false)}
                          className="block px-3.5 py-2 rounded-xl text-[0.75rem] normal-case tracking-normal font-medium text-[#181C1A] dark:text-[#E2E8F0] hover:bg-[#F4F7F5] dark:hover:bg-[#181C1A] hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors"
                        >
                          {trat.shortTitle}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link href="/convenios" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors">
                UNIMED
              </Link>

              {/* Dropdown de A Clínica com Submenu Nossa Equipe */}
              <div
                className="relative"
                onMouseEnter={() => setClinicSubmenuOpen(true)}
                onMouseLeave={() => setClinicSubmenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setClinicSubmenuOpen((prev) => !prev)}
                  className="flex items-center gap-1 hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors uppercase cursor-pointer py-2"
                  aria-expanded={clinicSubmenuOpen}
                >
                  <span>A Clínica</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      clinicSubmenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {clinicSubmenuOpen && (
                  <div className="absolute top-full left-0 w-56 pt-1.5 z-50">
                    <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 shadow-xl p-2 space-y-1">
                      <Link
                        href="/sobre"
                        onClick={() => setClinicSubmenuOpen(false)}
                        className="block px-3.5 py-2 rounded-xl text-[0.75rem] normal-case tracking-normal font-medium text-[#181C1A] dark:text-[#E2E8F0] hover:bg-[#F4F7F5] dark:hover:bg-[#181C1A] hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors"
                      >
                        Sobre a Clínica
                      </Link>
                      <Link
                        href="/equipe"
                        onClick={() => setClinicSubmenuOpen(false)}
                        className="block px-3.5 py-2 rounded-xl text-[0.75rem] normal-case tracking-normal font-semibold text-[#1B5E20] dark:text-[#4AB426] hover:bg-[#F4F7F5] dark:hover:bg-[#181C1A] transition-colors"
                      >
                        Nossa Equipe
                      </Link>
                      <Link
                        href="/#clinica"
                        onClick={() => setClinicSubmenuOpen(false)}
                        className="block px-3.5 py-2 rounded-xl text-[0.75rem] normal-case tracking-normal font-medium text-[#181C1A] dark:text-[#E2E8F0] hover:bg-[#F4F7F5] dark:hover:bg-[#181C1A] hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors"
                      >
                        Estrutura &amp; Consultórios
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/#avaliacoes" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors">
                Avaliações
              </Link>
              <Link href="/blog" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors">
                Blog
              </Link>
              <Link href="/contato" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426] transition-colors">
                Contato
              </Link>
            </nav>

            {/* Controles Direitos */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"}
                title={theme === "dark" ? "Modo Claro" : "Modo Escuro"}
                className="p-2 sm:p-2.5 rounded-full bg-[#FFFFFF]/90 dark:bg-[#1F2421]/90 border border-[#E2E8F0] dark:border-[#4AB426]/25 text-[#181C1A] dark:text-[#FFFFFF] hover:border-[#4AB426] transition-all cursor-pointer shadow-2xs"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-[#4AB426]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#1B5E20]" />
                )}
              </button>

              <a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill bg-[#1B5E20] hover:bg-[#4AB426] text-white hover:text-[#181C1A] dark:bg-[#4AB426] dark:hover:bg-[#1B5E20] dark:text-[#181C1A] dark:hover:text-white gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-3.5 sm:px-5 text-xs font-semibold shadow-sm hover-lift cursor-pointer"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Agendar</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-full text-[#181C1A] dark:text-[#FFFFFF] hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421] transition-colors cursor-pointer"
                aria-label="Abrir menu de navegação"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Drawer Menu Mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#181C1A]/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-[#FFFFFF] dark:bg-[#181C1A] text-[#181C1A] dark:text-[#FFFFFF] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto border-l border-[#E2E8F0] dark:border-[#4AB426]/20">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E2E8F0] dark:border-white/10">
                <div className="relative h-11 w-40">
                  <Image
                    src="/logo-light.webp"
                    alt={CLINIC_DATA.name}
                    fill
                    className="object-contain object-left block dark:hidden"
                    sizes="160px"
                  />
                  <Image
                    src="/logo-dark.webp"
                    alt={CLINIC_DATA.name}
                    fill
                    className="object-contain object-left hidden dark:block"
                    sizes="160px"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421] transition-colors cursor-pointer"
                  aria-label="Fechar menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 py-5 text-sm font-body font-semibold">
                <Link
                  href="/#inicio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421]"
                >
                  Início
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileSubmenuOpen((prev) => !prev)}
                    className="w-full py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421] flex items-center justify-between cursor-pointer"
                  >
                    <span>Tratamentos</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileSubmenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileSubmenuOpen && (
                    <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#4AB426]/50 ml-3 mt-1">
                      <Link
                        href="/tratamentos"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 px-2 text-xs font-bold text-[#1B5E20] dark:text-[#4AB426]"
                      >
                        Todos os Tratamentos
                      </Link>
                      {TREATMENTS.map((trat) => (
                        <Link
                          key={trat.slug}
                          href={`/tratamentos/${trat.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 px-2 text-xs font-medium text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1B5E20]"
                        >
                          {trat.shortTitle}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/convenios"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421]"
                >
                  Convênio UNIMED
                </Link>

                {/* Submenu Mobile de A Clínica com Nossa Equipe */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileClinicOpen((prev) => !prev)}
                    className="w-full py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421] flex items-center justify-between cursor-pointer"
                  >
                    <span>A Clínica</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileClinicOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileClinicOpen && (
                    <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#4AB426]/50 ml-3 mt-1">
                      <Link
                        href="/sobre"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 px-2 text-xs font-medium text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1B5E20]"
                      >
                        Sobre a Clínica
                      </Link>
                      <Link
                        href="/equipe"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 px-2 text-xs font-bold text-[#1B5E20] dark:text-[#4AB426]"
                      >
                        Nossa Equipe
                      </Link>
                      <Link
                        href="/#clinica"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 px-2 text-xs font-medium text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1B5E20]"
                      >
                        Estrutura &amp; Consultórios
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  href="/#avaliacoes"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421]"
                >
                  Avaliações no Google
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421]"
                >
                  Blog &amp; Dicas
                </Link>
                <Link
                  href="/contato"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421]"
                >
                  Contato &amp; Mapa
                </Link>
                <Link
                  href="/links"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-[#F4F7F5] dark:hover:bg-[#1F2421] flex items-center justify-between text-[#1B5E20] dark:text-[#4AB426]"
                >
                  <span>Central de Links</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </nav>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 space-y-3">
              <div className="text-xs text-[#4A5568] dark:text-[#CBD5E1] flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#4AB426]" />
                <span>{CLINIC_DATA.phone} • Lapa/PR</span>
              </div>
              <a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary-accessible w-full py-3.5 text-sm font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Agendar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
