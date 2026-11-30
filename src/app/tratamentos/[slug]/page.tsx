import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { TREATMENTS } from "@/data/treatments";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import {
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  HelpCircle,
  Clock,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return TREATMENTS.map((trat) => ({
    slug: trat.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    return { title: "Tratamento Não Encontrado | OdontoCompany Lapa" };
  }

  return {
    title: `${treatment.title} em Lapa/PR | OdontoCompany`,
    description: treatment.description.slice(0, 160),
    openGraph: {
      title: `${treatment.title} | OdontoCompany Lapa/PR`,
      description: treatment.subtitle,
      images: [{ url: treatment.image }],
    },
  };
}

export default async function TreatmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const whatsappMsg = getWhatsAppLink(
    `Olá! Gostaria de agendar uma avaliação para o tratamento de ${treatment.title} na OdontoCompany Lapa.`
  );

  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
          <Link href="/" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426]">
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/tratamentos" className="hover:text-[#1B5E20] dark:hover:text-[#4AB426]">
            Tratamentos
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-900 font-semibold dark:text-white">
            {treatment.shortTitle}
          </span>
        </nav>

        {/* Hero do Tratamento */}
        <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
              Especialidade OdontoCompany Lapa
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
              {treatment.title}
            </h1>

            <p className="mt-4 text-lg font-medium text-[#1B5E20] dark:text-[#4AB426]">
              {treatment.subtitle}
            </p>

            <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
              {treatment.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible px-8 py-3.5 text-base font-semibold shadow-lg shadow-emerald-600/20"
              >
                <CalendarCheck className="h-5 w-5" />
                <span>Agendar Avaliação para {treatment.shortTitle}</span>
              </a>

              <a
                href={getWhatsAppLink(`Olá! Tenho convênio UNIMED e gostaria de saber sobre a cobertura para ${treatment.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-50/80 px-6 py-3.5 text-sm font-semibold text-blue-900 shadow-sm transition-colors hover:bg-blue-100 dark:border-blue-500/20 dark:bg-blue-950/40 dark:text-blue-300"
              >
                <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Consultar Cobertura UNIMED</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-gray-200/80 shadow-2xl dark:border-white/10">
              <Image
                src={treatment.image}
                alt={treatment.title}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>
        </div>

        {/* Grade de Benefícios e Indicações */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Benefícios */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Principais Benefícios do Tratamento
            </h2>
            <div className="mt-6 space-y-3.5">
              {treatment.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#4AB426]" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Para quem é indicado */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Para Quem Este Procedimento é Indicado?
            </h2>
            <div className="mt-6 space-y-3.5">
              {treatment.indications.map((ind, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#1B5E20] dark:text-[#4AB426]" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {ind}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dúvidas Frequentes do Tratamento */}
        {treatment.faq && treatment.faq.length > 0 && (
          <div className="mt-16 rounded-3xl border border-gray-200/80 bg-[#F4F7F5] p-8 dark:border-white/10 dark:bg-[#121614] sm:p-12">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1B5E20] dark:text-[#4AB426]">
              <HelpCircle className="h-4 w-4" />
              <span>Dúvidas Comuns</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
              Perguntas sobre {treatment.shortTitle}
            </h2>

            <div className="mt-8 space-y-4">
              {treatment.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#181C1A]"
                >
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Informações da Unidade Lapa */}
        <div className="mt-16 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#181C1A]">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Atendimento OdontoCompany Lapa
              </h3>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                Supervisão clínica: {CLINIC_DATA.technicalManager}
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-300">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#4AB426]" />
                  {CLINIC_DATA.address.locationName} (2º Andar)
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#4AB426]" />
                  Seg a Sex até 20h | Sáb até 12h
                </span>
              </div>
            </div>

            <a
              href={whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible px-6 py-3 text-sm font-semibold"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Agendar Avaliação Agora</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
