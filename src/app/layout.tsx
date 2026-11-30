import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { generateClinicSchema } from "@/lib/schema";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#181C1A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://odontocompanylapapr.pages.dev"),
  title: "OdontoCompany Lapa/PR | Clínica Odontológica & Parceria UNIMED",
  description:
    "Clínica Odontológica OdontoCompany na Lapa/PR. Mais de 4 anos de tradição no Terminal Rodoviário José Ribas (2º Andar). Implantes, Aparelhos, Próteses, Canal e Atendimento UNIMED Odonto.",
  keywords: [
    "OdontoCompany Lapa",
    "Dentista na Lapa PR",
    "Clínica Odontológica Lapa Paraná",
    "Dentista Unimed Lapa",
    "Implantes Dentários Lapa",
    "Aparelho Ortodôntico Lapa PR",
    "Terminal Rodoviário Lapa Odontologia",
  ],
  authors: [{ name: "OdontoCompany Lapa/PR" }],
  alternates: {
    canonical: "https://odontocompanylapapr.pages.dev",
  },
  openGraph: {
    title: "OdontoCompany Lapa/PR | Transforme seu Sorriso com Confiança",
    description:
      "Mais de 4 anos de tradição em odontologia de ponta na Lapa/PR. Atendimento facilitado para clientes UNIMED Odonto e equipe de especialistas no Terminal Rodoviário.",
    url: "https://odontocompanylapapr.pages.dev",
    siteName: "OdontoCompany Lapa",
    images: [
      {
        url: "https://odontocompanylapapr.pages.dev/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OdontoCompany Lapa/PR - Clínica Odontológica & UNIMED",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OdontoCompany Lapa/PR | Clínica Odontológica & Parceria UNIMED",
    description:
      "Mais de 4 anos de tradição em odontologia de ponta na Lapa/PR. Atendimento facilitado para clientes UNIMED Odonto.",
    images: ["https://odontocompanylapapr.pages.dev/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon-apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = generateClinicSchema();

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased transition-colors duration-300">
        <ThemeProvider>
          <SmoothScroll>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <FloatingWhatsApp />
            </div>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
