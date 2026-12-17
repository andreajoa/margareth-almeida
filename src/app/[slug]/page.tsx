import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MegaMenuHeader } from "@/components/MegaMenuHeader";
import { ProfessionalFooter } from "@/components/ProfessionalFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { FloatingDoodles } from "@/components/FloatingDoodles";
import {
  buildWhatsAppUrl,
  CLINIC_ADDRESS,
  CONTACT_EMAIL,
  CONTENT_UPDATED_AT,
  PROFESSIONAL,
  SCOPE_ETHICAL_NOTICE,
  SITE_URL,
  WHATSAPP_DISPLAY,
} from "@/data/margarethData";
import { SEO_BY_SLUG, SEO_PAGES } from "@/data/seoPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_PAGES.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = SEO_BY_SLUG[slug];
  if (!p) return {};
  const url = `${SITE_URL}/${p.slug}/`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url,
      siteName: "Margareth Almeida · Neuropsicopedagogia em Santos",
      title: p.metaTitle,
      description: p.metaDescription,
      images: [{ url: "/images/margareth/margareth-almeida.webp", width: 800, height: 1000, alt: "Margareth Almeida, neuropsicopedagoga" }],
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.metaDescription },
  };
}

export default async function SeoLandingPage({ params }: Params) {
  const { slug } = await params;
  const p = SEO_BY_SLUG[slug];
  if (!p) notFound();
  const url = `${SITE_URL}/${p.slug}/`;
  const whatsapp = buildWhatsAppUrl(
    `Olá, Margareth! Vi a página "${p.h1}" e gostaria de conversar sobre um atendimento.`
  );
  const related = p.related.map((s) => SEO_BY_SLUG[s]).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        url,
        name: p.metaTitle,
        description: p.metaDescription,
        inLanguage: "pt-BR",
        dateModified: CONTENT_UPDATED_AT,
        about: { "@id": `${url}#servico` },
        author: { "@id": `${SITE_URL}/#margareth` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".seo-answer"] },
      },
      {
        "@type": "Service",
        "@id": `${url}#servico`,
        name: p.h1,
        serviceType: "Atendimento neuropsicopedagógico",
        description: p.answer,
        provider: { "@id": `${SITE_URL}/#consultorio` },
        areaServed: p.areaServed.map((c) => ({ "@type": "Place", name: c })),
        availableChannel: [
          {
            "@type": "ServiceChannel",
            name: "Presencial em Santos",
            serviceLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                streetAddress: CLINIC_ADDRESS.street,
                addressLocality: CLINIC_ADDRESS.city,
                addressRegion: CLINIC_ADDRESS.state,
                postalCode: CLINIC_ADDRESS.postalCode,
                addressCountry: "BR",
              },
            },
          },
          { "@type": "ServiceChannel", name: "Online a partir dos 10 anos", serviceUrl: whatsapp },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#perguntas`,
        mainEntity: p.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: p.kind === "tema" ? "Temas" : "Atendimento por região", item: `${SITE_URL}/#atendimento-regiao` },
          { "@type": "ListItem", position: 3, name: p.h1, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>
      <FloatingDoodles />
      <MegaMenuHeader />
      <main id="conteudo-principal" className="seo-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="container seo-wrap">
          <nav className="seo-crumbs" aria-label="Você está em">
            <a href="/">Início</a>
            <span aria-hidden="true">›</span>
            <a href="/#atendimento-regiao">{p.kind === "tema" ? "Temas" : "Atendimento por região"}</a>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{p.h1}</span>
          </nav>

          <header className="seo-hero">
            <span className="eyebrow-tag">{p.kicker}</span>
            <h1 className="seo-h1">{p.h1}</h1>
            <p className="seo-answer">{p.answer}</p>
            <div className="seo-cta">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Conversar no WhatsApp
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline">
                {CONTACT_EMAIL}
              </a>
            </div>
          </header>

          <div className="seo-grid">
            <article className="seo-body">
              {p.sections.map((s) => (
                <section key={s.h2} className="seo-section">
                  <h2 className="seo-h2">{s.h2}</h2>
                  {s.paragraphs.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                  {s.bullets && (
                    <ul className="seo-list">
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <section className="seo-section" aria-labelledby="seo-faq">
                <h2 id="seo-faq" className="seo-h2">Perguntas frequentes</h2>
                <div className="seo-faq">
                  {p.faqs.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              <p className="seo-scope"><strong>Aviso:</strong> {SCOPE_ETHICAL_NOTICE}</p>
            </article>

            <aside className="seo-aside" aria-label="Contato e endereço">
              <div className="seo-card">
                <img
                  src="/images/margareth/margareth-almeida.webp"
                  alt="Margareth Almeida, neuropsicopedagoga em Santos"
                  width={120}
                  height={150}
                  loading="lazy"
                />
                <p className="seo-card-name">{PROFESSIONAL.name}</p>
                <p className="seo-card-role">Neuropsicopedagoga · especialista em ABA</p>
                <p className="seo-card-cred">
                  Pedagoga, pós-graduada em Neuropsicopedagogia, Educação Inclusiva e ABA, mestranda em Educação
                  Inclusiva, com mais de 10 anos na educação regular e na Educação Especial.
                </p>
                <ul className="seo-card-facts">
                  <li>Presencial: {CLINIC_ADDRESS.shortLine}</li>
                  <li>Online a partir dos 10 anos</li>
                  <li>
                    WhatsApp:{" "}
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                      {WHATSAPP_DISPLAY}
                    </a>
                  </li>
                  <li>
                    E-mail: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  </li>
                </ul>
                <a href={CLINIC_ADDRESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="seo-card-map">
                  Ver rota no Google Maps
                </a>
              </div>

              {related.length > 0 && (
                <nav className="seo-related" aria-label="Páginas relacionadas">
                  <p className="seo-related-title">Veja também</p>
                  <ul>
                    {related.map((r) => (
                      <li key={r.slug}>
                        <a href={`/${r.slug}/`}>{r.h1}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </aside>
          </div>
        </div>
      </main>
      <ProfessionalFooter />
      <WhatsAppFloat />
    </>
  );
}
