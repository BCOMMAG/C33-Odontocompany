"use client";

import { useState } from "react";
import { FAQS_DATA } from "@/data/faqs";
import { getWhatsAppLink } from "@/data/clinic";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#1B5E20] dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-[#4AB426]">
            <HelpCircle className="h-3.5 w-3.5" />
            Tire Suas Dúvidas
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Perguntas Frequentes
          </h2>

          <p className="mt-3 text-base text-gray-600 dark:text-gray-300">
            Respostas claras sobre convênio UNIMED, pagamentos, avaliação e procedimentos.
          </p>
        </div>

        {/* Lista de Acordeons */}
        <div className="mt-12 space-y-4">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-all duration-200 dark:border-white/10 dark:bg-[#181C1A]"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="flex w-full items-center justify-between p-5 text-left text-base font-bold text-gray-900 transition-colors hover:text-[#1B5E20] focus:outline-none dark:text-white dark:hover:text-[#4AB426]"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#1B5E20] transition-transform duration-300 dark:text-[#4AB426] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-gray-600 dark:border-white/5 dark:text-gray-300">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Card CTA no Fim do FAQ */}
        <div className="mt-12 rounded-2xl border border-emerald-500/20 bg-emerald-50/60 p-6 text-center backdrop-blur-sm sm:p-8 dark:border-emerald-500/20 dark:bg-emerald-950/20">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Ainda tem alguma dúvida específica?
          </h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Nossa equipe de atendimento na Lapa está pronta para responder suas perguntas pelo WhatsApp.
          </p>

          <div className="mt-5">
            <a
              href={getWhatsAppLink("Olá! Tenho uma dúvida sobre o atendimento na OdontoCompany Lapa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible px-6 py-3 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Conversar com a Recepção</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
