import { getWhatsAppLink } from "@/data/clinic";
import {
  ShieldCheck,
  CheckCircle2,
  CalendarCheck,
  CreditCard,
  FileCheck,
  PhoneCall,
  Clock,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Convênio UNIMED Odonto na Lapa/PR | OdontoCompany",
  description:
    "Atendimento credenciado UNIMED Odonto na OdontoCompany Lapa/PR. Consultas, limpeza, prevenção e tratamentos com agilidade e sem burocracia.",
};

export default function ConveniosPage() {
  const unimedWhatsApp = getWhatsAppLink(
    "Olá! Sou cliente UNIMED e gostaria de agendar uma consulta na OdontoCompany Lapa."
  );

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
            <ShieldCheck className="h-4 w-4" />
            <span>Rede Credenciada na Lapa/PR</span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Parceria Oficial UNIMED Odonto
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            A OdontoCompany Lapa oferece atendimento preferencial para clientes
            UNIMED. Utilize seu plano odontológico com comodidade, tecnologia e carinho.
          </p>
        </div>

        {/* Como Funciona o Atendimento Unimed */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
              <PhoneCall className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
              1. Contato pelo WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              Envie uma mensagem informando que possui o plano UNIMED Odonto e o número da sua carteirinha digital.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
              <FileCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
              2. Liberação de Guia Ágil
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              Nossa recepção cuida de toda a autorização do procedimento junto à operadora, sem filas e sem complicação para você.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
              <CalendarCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
              3. Consulta com Especialista
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              Atendimento em consultório moderno e climatizado no Terminal Rodoviário com a equipe liderada pelo Dr. Nathan.
            </p>
          </div>
        </div>

        {/* Benefícios e Procedimentos Cobertos */}
        <div className="mt-16 rounded-3xl border border-gray-200/80 bg-[#F4F7F5] p-8 sm:p-12 dark:border-white/10 dark:bg-[#121614]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
                Procedimentos Realizados com a UNIMED
              </h2>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                A depender da categoria contratada do seu plano Unimed Odonto, você pode usufruir de:
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Consultas diagnósticas e avaliações",
                  "Limpeza profilática e remoção de tártaro",
                  "Restaurações em resina estética",
                  "Tratamento de gengivite e periodontia",
                  "Tratamento e desinfecção de canal (Endodontia)",
                  "Extrações simples e cirurgias orais menores",
                  "Radiografias periapicais de diagnóstico",
                  "Condições especiais para implantes e próteses",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4AB426]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-[#181C1A] lg:col-span-5">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Agende Seu Horário UNIMED
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed dark:text-gray-300">
                Apresente sua carteirinha digital no WhatsApp e garanta seu horário com nossos cirurgiões-dentistas.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={unimedWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-accessible w-full py-3.5 text-sm font-bold shadow-md"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Agendar Consulta UNIMED</span>
                </a>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <Clock className="h-3.5 w-3.5 text-[#4AB426]" />
                <span>Horário estendido até 20h para seu conforto</span>
              </div>
            </div>
          </div>
        </div>

        {/* Facilidades de Pagamento para Procedimentos Particulares */}
        <div className="mt-16 rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm sm:p-12 dark:border-white/10 dark:bg-[#181C1A]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
              E se o procedimento não tiver cobertura pelo plano?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-300">
              Para procedimentos estéticos complementares (como clareamento a laser,
              facetas ou implantes) que não estejam no rol do seu convênio, a OdontoCompany
              Lapa oferece facilidades exclusivas:
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-[#F4F7F5] p-6 text-center dark:border-white/5 dark:bg-white/5">
              <CreditCard className="mx-auto h-8 w-8 text-[#1B5E20] dark:text-[#4AB426]" />
              <h3 className="mt-3 text-base font-bold text-gray-900 dark:text-white">
                Cartão de Crédito
              </h3>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                Parcelamento em até 12x ou 24x com taxas reduzidas.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-[#F4F7F5] p-6 text-center dark:border-white/5 dark:bg-white/5">
              <FileCheck className="mx-auto h-8 w-8 text-[#1B5E20] dark:text-[#4AB426]" />
              <h3 className="mt-3 text-base font-bold text-gray-900 dark:text-white">
                Carnê da Clínica
              </h3>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                Opção de parcelamento próprio direto com a OdontoCompany.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-[#F4F7F5] p-6 text-center dark:border-white/5 dark:bg-white/5">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#1B5E20] dark:text-[#4AB426]" />
              <h3 className="mt-3 text-base font-bold text-gray-900 dark:text-white">
                Desconto à Vista / Pix
              </h3>
              <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                Condições e descontos especiais para quitação à vista.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
