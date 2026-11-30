import { TeamSection } from "@/components/TeamSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nossa Equipe | Profissionais Especialistas | OdontoCompany Lapa/PR",
  description:
    "Conheça os dentistas, técnicos em prótese e equipe de atendimento da OdontoCompany Lapa/PR. Profissionais capacitados para cuidar do seu sorriso.",
};

export default function EquipePage() {
  return (
    <div className="pt-20">
      <TeamSection />
    </div>
  );
}
