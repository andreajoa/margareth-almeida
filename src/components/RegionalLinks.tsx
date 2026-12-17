// Links internos para as páginas de cauda longa (cidade e tema). Ajuda quem busca pela própria cidade
// e dá aos buscadores e às IAs um mapa claro de onde e com o que Margareth atende.
import { SEO_PAGES } from "@/data/seoPages";

export function RegionalLinks() {
  const cidades = SEO_PAGES.filter((p) => p.kind !== "tema");
  const temas = SEO_PAGES.filter((p) => p.kind === "tema");
  return (
    <section id="atendimento-regiao" className="regional-links" aria-labelledby="regional-heading">
      <div className="container">
        <h2 id="regional-heading" className="section-h2">
          Atendimento por <em>cidade e por tema</em>
        </h2>
        <p className="section-lead">
          Presencial na Baixada Santista, no consultório da Av. Ana Costa, 79A, em Santos. Online a partir dos 10 anos
          para todo o litoral, a capital e a Grande São Paulo.
        </p>
        <div className="regional-grid">
          <nav aria-label="Atendimento por região e formato">
            <p className="regional-title">Por região e formato</p>
            <ul>
              {cidades.map((p) => (
                <li key={p.slug}>
                  <a href={`/${p.slug}/`}>{p.h1}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Atendimento por tema">
            <p className="regional-title">Por tema</p>
            <ul>
              {temas.map((p) => (
                <li key={p.slug}>
                  <a href={`/${p.slug}/`}>{p.h1}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
