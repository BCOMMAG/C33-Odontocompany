import Image from "next/image";
import Link from "next/link";
import { getWhatsAppLink } from "@/data/clinic";
import {
  MapPin,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a Clínica | Mais de 4 Anos na Lapa/PR | OdontoCompany",
  description:
    "Conheça a história, a equipe e a estrutura da OdontoCompany Lapa/PR. Mais de 4 anos de excelência, supervisão do Dr. Nathan e parceria UNIMED.",
};

export default function SobrePage() {
  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Topo com Título */}
        <div className="text-center">
          <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
            • Nossa História na Lapa
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Mais de 4 Anos Cuidando dos Sorrisos da Lapa
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            Uma clínica completa, moderna e acolhedora, construída com profissionais
            qualificados e materiais de primeira linha para atender você e sua família.
          </p>
        </div>

        {/* Bloco 1: História e Propósito */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-base leading-relaxed text-gray-700 lg:col-span-7 dark:text-gray-300">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
              Tradição, Tecnologia e Humanização
            </h2>
            <p>
              Instalada no coração da cidade da Lapa, no segundo andar do Terminal
              Rodoviário José Ribas, a OdontoCompany Lapa nasceu com a missão de
              democratizar a odontologia de alto padrão, combinando tecnologia digital,
              profissionais altamente qualificados e condições acessíveis de pagamento.
            </p>
            <p>
              Ao longo desses mais de 4 anos de atividade ininterrupta, já realizamos
              mais de 12.000 atendimentos e reabilitamos milhares de sorrisos com
              implantes, próteses fixas, alinhadores transparentes e tratamentos
              preventivos.
            </p>
            <p>
              Sob a supervisão clínica do <strong className="text-gray-900 dark:text-white">Dr. Nathan</strong>,
              nossa equipe multidisciplinar de dentistas e colaboradores atua pautada
              pela ética, biossegurança rigorosa e respeito incondicional a cada paciente.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  Materiais de 1ª Qualidade
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  Parceria Oficial UNIMED
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  Ambiente Sem Medo e Sem Dor
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  Horário Estendido até às 20h
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-gray-200/80 shadow-2xl dark:border-white/10">
              <Image
                src="/fotos da clínica/recepção.webp"
                alt="Recepção da OdontoCompany Lapa"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>
        </div>

        {/* Bloco 2: Galeria Visual da Estrutura */}
        <div className="mt-20 border-t border-gray-200/80 pt-16 dark:border-white/10">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
              Nossa Estrutura e Atendimento
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Ambientes climatizados e projetados para o seu bem-estar no 2º andar do Terminal Rodoviário.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200/80 shadow-md dark:border-white/10">
              <Image
                src="/fotos da clínica/local de atendimento do paciente.webp"
                alt="Consultório de Atendimento OdontoCompany Lapa"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200/80 shadow-md dark:border-white/10">
              <Image
                src="/fotos da clínica/recepção 3.webp"
                alt="Equipe de atendimento OdontoCompany Lapa"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200/80 shadow-md dark:border-white/10">
              <Image
                src="/fotos da clínica/Exterior-rua.webp"
                alt="Fachada no Terminal Rodoviário José Ribas"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </div>

        {/* Card CTA de Contato */}
        <div className="mt-16 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-[#1B5E20] to-[#25732c] p-8 text-white shadow-xl sm:p-12 text-center">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Venha nos Fazer uma Visita na Lapa
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-emerald-100">
            Estamos de portas abertas no Terminal Rodoviário José Ribas para avaliar
            sua saúde bucal e indicar o melhor plano de cuidado para você.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na clínica.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible bg-white text-[#1B5E20] hover:bg-emerald-50 px-8 py-3.5 text-sm font-bold shadow-lg"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Agendar Minha Consulta</span>
            </a>

            <Link
              href="/equipe"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <span>Conhecer Nossa Equipe</span>
            </Link>

            <Link
              href="/contato"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <MapPin className="h-4 w-4" />
              <span>Ver Mapa e Como Chegar</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
