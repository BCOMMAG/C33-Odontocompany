import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Building2,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato & Localização no Terminal Rodoviário | OdontoCompany Lapa/PR",
  description:
    "Endereço, mapa interativo, telefones e horários da OdontoCompany Lapa. Localizada no Terminal Rodoviário José Ribas (2º Andar). WhatsApp (41) 99999-7166.",
};

export default function ContatoPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
            <MapPin className="h-3.5 w-3.5" />
            Fale Conosco
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Contato & Localização
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            Estamos prontos para acolher você e cuidar do seu sorriso. Venha nos visitar
            ou tire suas dúvidas diretamente pelo WhatsApp.
          </p>
        </div>

        {/* Grade de Informações de Contato */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Card 1: Endereço */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
              Endereço Físico
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {CLINIC_DATA.address.fullAddress}
            </p>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              *Ponto de Referência: Segundo andar do Terminal Rodoviário da Lapa, acima dos comércios centrais.
            </p>
            <div className="mt-5">
              <a
                href={CLINIC_DATA.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20] hover:underline dark:text-[#4AB426]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Abrir rota no Google Maps</span>
              </a>
            </div>
          </div>

          {/* Card 2: Horários */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
              Horários de Atendimento
            </h3>
            <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex justify-between border-b border-gray-100 pb-1.5 dark:border-white/5">
                <span>Segunda a Sexta:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  08h às 20h
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1.5 dark:border-white/5">
                <span>Sábado:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  08h às 12h
                </span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Domingo e Feriados:</span>
                <span>Fechado</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#1B5E20] font-semibold dark:text-[#4AB426]">
              Atendimento noturno até 20h para quem trabalha durante o dia!
            </p>
          </div>

          {/* Card 3: WhatsApp & Telefone */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#181C1A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#1B5E20] dark:bg-emerald-950 dark:text-[#4AB426]">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
              WhatsApp & Ligações
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              {CLINIC_DATA.phone}
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Agendamentos, convênio UNIMED e esclarecimento de dúvidas.
            </p>
            <div className="mt-6">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible w-full py-3 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Iniciar Conversa no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mapa Interativo em Destaque */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-[#181C1A]">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-100 sm:aspect-[21/9] dark:bg-gray-800">
            <iframe
              title="Localização OdontoCompany Lapa - Terminal Rodoviário"
              src={CLINIC_DATA.address.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
