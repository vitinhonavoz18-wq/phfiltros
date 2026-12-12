import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site, tracking } from "@/config/site";
import { defaultDescription, defaultTitle, JsonLd, localBusinessJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactDock } from "@/components/layout/ContactDock";
import { SearchDialog } from "@/components/catalog/SearchDialog";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { PendingNotice } from "@/components/ui/PendingNotice";
import { Tracking } from "@/components/tracking/Tracking";
import { CookieConsent } from "@/components/tracking/CookieConsent";
import { consentDefaultsScript } from "@/components/tracking/consent";
import { campaignBootScript } from "@/config/campaigns";
import { CampaignClock } from "@/components/campaign/CampaignClock";

// Fontes hospedadas no próprio site (Sora e Manrope, licença OFL): sem dependência do Google no build ou no acesso.
const sora = localFont({ src: "../fonts/sora-latin-wght-normal.woff2", variable: "--font-sora", display: "swap", weight: "100 800" });
const manrope = localFont({ src: "../fonts/manrope-latin-wght-normal.woff2", variable: "--font-manrope", display: "swap", weight: "200 800" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s | PH Filtros" },
  description: defaultDescription,
  applicationName: site.name,
  alternates: { canonical: "/" },
  keywords: [
    "assistência técnica purificador de água Salvador",
    "conserto de purificador de água",
    "manutenção de purificador IBBL",
    "filtros de água em Salvador",
    "purificador de água Salvador",
    "refil para purificador",
    "refil IBBL",
    "purificador IBBL",
    "purificador Soft Everest",
    "refil Soft Everest",
    "Superzon purificador",
    "elemento filtrante",
    "manutenção de purificador Salvador",
    "troca de refil Salvador",
    "instalação de purificador Salvador",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: defaultDescription },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: tracking.googleSiteVerification ? { google: tracking.googleSiteVerification } : undefined,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#020810",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: campaignBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />
        <JsonLd data={localBusinessJsonLd()} />
      </head>
      <body>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <ContactDock />
        <SearchDialog />
        <CookieConsent />
        <PendingNotice />
        <RevealObserver />
        <CampaignClock />
        <Tracking />
      </body>
    </html>
  );
}
