import type { Metadata, Viewport } from "next";
import { Outfit, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LayoutShell } from "@/components/LayoutShell";
import { generateClinicSchema } from "@/lib/schema";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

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
  title: {
    default: "OdontoCompany Lapa/PR | Clínica Odontológica & Parceria UNIMED",
    template: "%s | OdontoCompany Lapa/PR",
  },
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
      { url: "/favicon.ico" },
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
    <html lang="pt-BR" className={`${outfit.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-screen font-body bg-[#FFFFFF] text-[#181C1A] dark:bg-[#181C1A] dark:text-[#FFFFFF] antialiased transition-colors duration-300">
        <ThemeProvider>
          <CustomCursor />
          <SmoothScroll>
            <LayoutShell>{children}</LayoutShell>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
