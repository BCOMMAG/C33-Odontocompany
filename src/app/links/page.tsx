import Image from "next/image";
import Link from "next/link";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  MessageCircle,
  ShieldCheck,
  MapPin,
  Sparkles,
  Globe,
  BookOpen,
  Phone,
  Clock,
  Award,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Central de Links Oficiais | OdontoCompany Lapa/PR",
  description:
    "Acesse todos os canais oficiais da OdontoCompany Lapa/PR: Agendamento de Consultas no WhatsApp, Convênio UNIMED, Localização no Terminal Rodoviário e Especialidades.",
  alternates: {
    canonical: "https://odontocompanylapapr.pages.dev/links",
  },
  openGraph: {
    title: "Central de Links Oficiais | OdontoCompany Lapa/PR",
    description:
      "Agende sua avaliação, consulte a parceria com o convênio UNIMED e fale direto com a recepção da OdontoCompany no Terminal Rodoviário da Lapa.",
    url: "https://odontocompanylapapr.pages.dev/links",
    siteName: "OdontoCompany Lapa",
    images: [
      {
        url: "https://odontocompanylapapr.pages.dev/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Central de Links Oficiais - OdontoCompany Lapa/PR",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Central de Links Oficiais | OdontoCompany Lapa/PR",
    description:
      "Acesse os canais de agendamento, convênio UNIMED e localização da OdontoCompany Lapa.",
    images: ["https://odontocompanylapapr.pages.dev/og-image.jpg"],
  },
};

export default function LinksPage() {
  const links = [
    {
      title: "Agendar Avaliação pelo WhatsApp",
      subtitle: "Fale direto com a recepção da clínica na Lapa",
      href: getWhatsAppLink("Olá! Vim pelo link da Bio e gostaria de agendar uma avaliação."),
      icon: <MessageCircle className="h-5 w-5 text-white" />,
      highlight: true,
      badge: "Mais Rápido",
    },
    {
      title: "Atendimento Convênio UNIMED",
      subtitle: "Consulte coberturas e agende sua consulta",
      href: getWhatsAppLink("Olá! Sou cliente UNIMED e gostaria de agendar um atendimento na OdontoCompany Lapa."),
      icon: <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
      badge: "UNIMED",
    },
    {
      title: "Como Chegar à Clínica (GPS)",
      subtitle: "Terminal Rodoviário José Ribas (2º Andar)",
      href: CLINIC_DATA.address.mapsUrl,
      icon: <MapPin className="h-5 w-5 text-[#4AB426]" />,
      badge: "Rota Maps",
    },
    {
      title: "Conhecer Nossos Tratamentos",
      subtitle: "Implantes, Aparelhos, Próteses, Canal e Clareamento",
      href: "/tratamentos",
      icon: <Sparkles className="h-5 w-5 text-[#4AB426]" />,
      isInternal: true,
    },
    {
      title: "Navegar no Website Oficial",
      subtitle: "História, equipe do Dr. Nathan e estrutura física",
      href: "/",
      icon: <Globe className="h-5 w-5 text-[#4AB426]" />,
      isInternal: true,
    },
    {
      title: "Blog & Dicas de Saúde Bucal",
      subtitle: "Artigos práticos e prevenção para o seu dia a dia",
      href: "/blog",
      icon: <BookOpen className="h-5 w-5 text-[#4AB426]" />,
      isInternal: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F7F5] via-white to-[#F4F7F5] px-4 py-10 transition-colors duration-300 dark:from-[#121614] dark:via-[#181C1A] dark:to-[#121614]">
      {/* Botão de Tema Discreto no Canto Superior */}
      <div className="mx-auto flex max-w-md justify-end">
        <ThemeToggle />
      </div>

      <div className="mx-auto max-w-md">
        {/* Topo Institucional Focado EXCLUSIVAMENTE na Logo (Sem foto de perfil redonda) */}
        <div className="mt-4 text-center">
          <Link href="/" className="inline-block transition-transform hover:scale-105">
            <div className="relative mx-auto h-16 w-60 sm:h-20 sm:w-72">
              <Image
                src="/logo-light.webp"
                alt="OdontoCompany Lapa"
                fill
                priority
                className="object-contain block dark:hidden"
                sizes="300px"
              />
              <Image
                src="/logo-dark.webp"
                alt="OdontoCompany Lapa"
                fill
                priority
                className="object-contain hidden dark:block"
                sizes="300px"
              />
            </div>
          </Link>

          {/* Badge de Tradição */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
              <Award className="h-3.5 w-3.5" />
              Mais de 4 Anos em Lapa/PR
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-300">
            {CLINIC_DATA.tagline}
          </p>
        </div>

        {/* Lista de Botões de Toque Rápido */}
        <div className="mt-8 space-y-3.5">
          {links.map((link, idx) => {
            const isExternal = !link.isInternal;

            return (
              <a
                key={idx}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`group relative flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 ${
                  link.highlight
                    ? "bg-[#1B5E20] text-white shadow-lg shadow-emerald-700/25 hover:bg-[#4AB426] hover:text-[#181C1A] hover:shadow-xl dark:bg-[#4AB426] dark:text-[#181C1A] dark:hover:bg-[#1B5E20] dark:hover:text-white"
                    : "border border-gray-200/80 bg-white text-gray-800 shadow-sm hover:border-[#1B5E20] hover:shadow-md dark:border-white/10 dark:bg-[#181C1A] dark:text-gray-200 dark:hover:border-[#4AB426]"
                }`}
              >
                {/* Ícone */}
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                    link.highlight
                      ? "bg-white/20 text-white dark:bg-black/10"
                      : "bg-[#F4F7F5] dark:bg-white/5"
                  }`}
                >
                  {link.icon}
                </div>

                {/* Textos do Botão */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold truncate">
                      {link.title}
                    </span>
                    {link.badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                          link.highlight
                            ? "bg-white/30 text-white dark:bg-black/20"
                            : "bg-emerald-100 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]"
                        }`}
                      >
                        {link.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-0.5 text-xs truncate ${
                      link.highlight
                        ? "text-emerald-100 dark:text-black/75"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {link.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Informações de Localização e Horários na Bio */}
        <div className="mt-8 rounded-2xl border border-gray-200/80 bg-white p-5 text-center shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-800 dark:text-white">
            <MapPin className="h-4 w-4 text-[#4AB426]" />
            <span>Terminal Rodoviário José Ribas (2º Andar)</span>
          </div>

          <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="h-3.5 w-3.5 text-[#4AB426]" />
            <span>Seg a Sex: 08h às 20h | Sáb: 08h às 12h</span>
          </div>

          <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
            <Phone className="h-3.5 w-3.5 text-[#4AB426]" />
            <span>{CLINIC_DATA.phone}</span>
          </div>
        </div>

        {/* Rodapé da Bio */}
        <div className="mt-6 text-center text-xs text-gray-400 dark:text-gray-400">
          <p>© {new Date().getFullYear()} OdontoCompany Lapa/PR</p>
          <p className="mt-0.5">Supervisão clínica: {CLINIC_DATA.technicalManager}</p>
        </div>
      </div>
    </div>
  );
}
