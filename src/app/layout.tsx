import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  CLINIC_ADDRESS,
  COASTAL_REGIONS,
  CONTENT_UPDATED_AT,
  LOCAL_FAQS,
  MARGARETH_PROJECTS,
  PROFESSIONAL,
  SITE_URL,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
} from "@/data/margarethData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#102D47",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Margareth Almeida | Neuropsicopedagoga em Santos (Av. Ana Costa, 79A)",
  description:
    "Atendimento neuropsicopedagógico presencial em Santos, na Av. Ana Costa, 79A (Vila Mathias), para crianças, adolescentes e famílias de toda a Baixada Santista e Litoral de SP.",
  keywords: [
    "neuropsicopedagoga em Santos",
    "atendimento neuropsicopedagógico Santos",
    "neuropsicopedagoga Baixada Santista",
    "neuropsicopedagoga Litoral de São Paulo",
    "neuropsicopedagoga Vila Mathias Santos",
    "neuropsicopedagoga Avenida Ana Costa Santos",
    "Margareth Almeida neuropsicopedagoga",
    "psicopedagoga em Santos",
    "dificuldade de aprendizagem Santos",
    "neuropsicopedagoga autismo TEA TDAH Santos",
    "avaliação neuropsicopedagógica Santos SP",
  ],
  authors: [{ name: PROFESSIONAL.name, url: SITE_URL }],
  creator: PROFESSIONAL.name,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: "/images/margareth/perfil.jpg",
    apple: "/images/margareth/perfil.jpg",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE_URL}/`,
    siteName: "Margareth Almeida · Neuropsicopedagogia em Santos",
    title:
      "Margareth Almeida | Neuropsicopedagoga em Santos e Litoral de SP",
    description:
      "Entenda como funciona o atendimento neuropsicopedagógico presencial na Av. Ana Costa, 79A, Vila Mathias, Santos, SP.",
    images: [
      {
        url: "/images/margareth/margareth-almeida.webp",
        width: 800,
        height: 1000,
        alt: "Margareth Almeida, Neuropsicopedagoga em Santos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Margareth Almeida | Neuropsicopedagoga em Santos (Av. Ana Costa, 79A)",
    description:
      "Atendimento neuropsicopedagógico com ciência e afeto para dificuldades de aprendizagem, TEA, TDAH e alfabetização em Santos e Litoral de SP.",
    images: ["/images/margareth/margareth-almeida.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function buildStructuredData() {
  const allCities = COASTAL_REGIONS.flatMap((group) =>
    group.cities.map((city) => ({
      "@type": "City",
      name: `${city}, SP`,
    }))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "EducationalOrganization"],
        "@id": `${SITE_URL}/#consultorio`,
        name: "Margareth Almeida · Atendimento Neuropsicopedagógico em Santos",
        description: PROFESSIONAL.bio,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/margareth/margareth-almeida.webp`,
        telephone: `+55 ${WHATSAPP_DISPLAY}`,
        email: CONTACT_EMAIL,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: CLINIC_ADDRESS.street,
          addressLocality: CLINIC_ADDRESS.city,
          addressRegion: CLINIC_ADDRESS.state,
          postalCode: CLINIC_ADDRESS.postalCode,
          addressCountry: "BR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CLINIC_ADDRESS.latitude,
          longitude: CLINIC_ADDRESS.longitude,
        },
        hasMap: CLINIC_ADDRESS.googleMapsViewUrl,
        areaServed: allCities,
        founder: { "@id": `${SITE_URL}/#margareth` },
        sameAs: [
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.tiktok,
          SOCIAL_LINKS.threads,
          SOCIAL_LINKS.linkHub,
          SOCIAL_LINKS.brTerapeutas,
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#margareth`,
        name: PROFESSIONAL.name,
        jobTitle: PROFESSIONAL.title,
        description: PROFESSIONAL.bio,
        image: `${SITE_URL}/images/margareth/margareth-almeida.webp`,
        url: `${SITE_URL}/`,
        worksFor: { "@id": `${SITE_URL}/#consultorio` },
        email: CONTACT_EMAIL,
        knowsAbout: [
          "Psicopedagogia",
          "Neuropsicopedagogia",
          "Educação Inclusiva",
          "Transtorno do Espectro Autista (TEA)",
          "TDAH",
          "Dislexia",
          "Discalculia",
          "Análise do Comportamento Aplicada (ABA)",
          "Comunicação Alternativa e Aumentativa (CAA)",
          "Orientação Parental",
        ],
        sameAs: [
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.tiktok,
          SOCIAL_LINKS.threads,
          SOCIAL_LINKS.brTerapeutas,
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        dateModified: CONTENT_UPDATED_AT,
        mainEntity: LOCAL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#ecossistema`,
        name: "Projetos, livros, aplicativos e publicações de Margareth Almeida",
        numberOfItems: MARGARETH_PROJECTS.length,
        itemListElement: MARGARETH_PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          description: project.summary,
          url: project.url,
        })),
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
