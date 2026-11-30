"use client";

import { useState, useEffect } from "react";
import { getWhatsAppLink } from "@/data/clinic";
import { MessageCircle, X } from "lucide-react";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      setShowTooltip(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Tooltip de Balão de Conversa */}
      {showTooltip && (
        <div className="relative hidden max-w-xs rounded-2xl border border-gray-200 bg-white p-3.5 shadow-xl sm:block dark:border-white/10 dark:bg-[#181C1A]">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            aria-label="Fechar mensagem"
          >
            <X className="h-3 w-3" />
          </button>
          <p className="text-xs font-semibold text-gray-900 dark:text-white">
            Atendimento OdontoCompany Lapa
          </p>
          <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
            Precisa agendar uma avaliação ou tirar dúvidas sobre o convênio UNIMED? Fale conosco!
          </p>
        </div>
      )}

      {/* Botão Flutuante Pulsante do WhatsApp */}
      <a
        href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a OdontoCompany Lapa no WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/30 transition-transform duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
      >
        <span className="absolute -inset-1 animate-ping rounded-full bg-[#25D366]/40 duration-1000" />
        <MessageCircle className="relative h-7 w-7 fill-white" />
      </a>
    </div>
  );
}
