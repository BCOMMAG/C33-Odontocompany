import { LinksClient } from "@/components/LinksClient";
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
  return <LinksClient />;
}
