"use client";

import { useState } from "react";
import { FAQS_DATA } from "@/data/faqs";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GeometricLines } from "@/components/ui/GeometricLines";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="duvidas"
      className="relative py-16 sm:py-24 bg-[#FFFFFF] dark:bg-[#181C1A] border-t border-[#E2E8F0] dark:border-[#4AB426]/15 overflow-hidden"
    >
      <GeometricLines variant="faq" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-xs uppercase tracking-widest text-[#1B5E20] dark:text-[#4AB426] font-body font-semibold mb-2">
            • Esclarecimentos Frequentes
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl text-[#181C1A] dark:text-[#FFFFFF] font-semibold">
            Perguntas Frequentes
          </h2>
          <p className="font-body text-xs sm:text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-2">
            Respostas claras sobre convênio UNIMED, parcelamento, avaliação e localização.
          </p>
        </div>

        <div className="space-y-3 mb-10">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/20 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-heading text-base sm:text-lg font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border border-[#E2E8F0] dark:border-[#4AB426]/25 bg-[#FFFFFF] dark:bg-[#181C1A] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#1B5E20] dark:text-[#4AB426]" : "text-[#4A5568]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm font-body text-[#4A5568] dark:text-[#CBD5E1] leading-relaxed border-t border-[#E2E8F0] dark:border-white/10 animate-fade-in">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Box CTA Estilo C31 */}
        <div className="p-6 sm:p-7 rounded-2xl bg-[#F4F7F5] dark:bg-[#1F2421] border border-[#E2E8F0] dark:border-[#4AB426]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#181C1A] dark:text-[#FFFFFF]">
              Ainda tem alguma dúvida sobre o seu caso?
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-0.5">
              Fale diretamente com a recepção pelo WhatsApp {CLINIC_DATA.phone}.
            </p>
          </div>
          <MagneticButton strength={0.22} className="shrink-0">
            <a
              href={getWhatsAppLink("Olá! Tenho uma dúvida sobre o atendimento na OdontoCompany Lapa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill bg-[#1B5E20] text-white hover:bg-[#4AB426] hover:text-[#181C1A] dark:bg-[#4AB426] dark:text-[#181C1A] dark:hover:bg-[#1B5E20] dark:hover:text-white py-3 px-6 text-xs sm:text-sm font-semibold gap-2 shadow-sm hover-lift cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chamar no WhatsApp</span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
