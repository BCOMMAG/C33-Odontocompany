import { LocationSection } from "@/components/LocationSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato & Localização no Terminal Rodoviário | OdontoCompany Lapa/PR",
  description:
    "Endereço, mapa interativo com botão de rotas, telefones e horários da OdontoCompany Lapa. Localizada no Terminal Rodoviário José Ribas (2º Andar). WhatsApp (41) 99999-7166.",
};

export default function ContatoPage() {
  return (
    <div className="pt-20">
      <LocationSection />
    </div>
  );
}
