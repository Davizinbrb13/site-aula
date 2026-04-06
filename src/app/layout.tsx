import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const fontePrincipalMetaConsultoria = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metaconsultoria.com.br"),
  title: "Meta Consultoria | Engenharia e Gestao de Negocios em Niteroi - UFF",
  description:
    "Solucoes estrategicas em consultoria empresarial com foco em Engenharia e Gestao de Negocios na UFF. Impulsione o crescimento da sua empresa com a excelencia dos alunos da UFF e consultoria especializada em Niteroi.",
  icons: {
    icon: [{ url: "/assets/favicon-meta.png", type: "image/png" }],
    shortcut: "/assets/favicon-meta.png",
    apple: "/assets/favicon-meta.png",
  },
  alternates: {
    canonical: "https://metaconsultoria.com.br",
  },
  openGraph: {
    title: "Meta Consultoria | Estrategia e Proposito",
    description: "Empresa junior lider em Niteroi e regiao.",
    url: "https://metaconsultoria.com.br",
    siteName: "Meta Consultoria",
    locale: "pt_BR",
    type: "website",
    images: ["/assets/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meta Consultoria | Estrategia e Proposito",
    description: "Empresa junior lider em Niteroi.",
    images: ["/assets/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${fontePrincipalMetaConsultoria.variable} bg-background font-sans text-foreground antialiased`}
      >
        <Script
          id="meta-consultoria-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Meta Consultoria",
              url: "https://metaconsultoria.com.br",
              logo: "https://metaconsultoria.com.br/assets/Logo-Meta-Consultoria.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+55-21-99122-7278",
                contactType: "customer service",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Niteroi",
                addressRegion: "RJ",
                postalCode: "24210-350",
                addressCountry: "BR",
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
