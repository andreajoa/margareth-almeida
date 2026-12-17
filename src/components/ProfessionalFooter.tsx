import {
  EnvelopeSimple,
  InstagramLogo,
  MapPin,
  NavigationArrow,
  Path,
  ThreadsLogo,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import {
  buildWhatsAppUrl,
  CLINIC_ADDRESS,
  CONTACT_EMAIL,
  MARGARETH_PROJECTS,
  PROFESSIONAL,
  SCOPE_ETHICAL_NOTICE,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
} from "@/data/margarethData";

export function ProfessionalFooter() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-cta">
          <div style={{ maxWidth: 640 }}>
            <h2 className="footer-cta-title">
              Seu filho não precisa enfrentar as dificuldades <em>sozinho.</em>
            </h2>
            <p className="footer-cta-sub">
              Converse diretamente com Margareth Almeida pelo WhatsApp e dê o
              primeiro passo com ciência, acolhimento e clareza em Santos.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>

        <div className="footer-columns">
          <div>
            <div className="footer-brand-name">
              Margareth <em>Almeida</em>
            </div>
            <p className="footer-brand-role">
              Neuropsicopedagoga · Atendimento Clínico
            </p>
            <p className="footer-brand-bio">
              {PROFESSIONAL.tagline} Pós-graduada em Neuropsicopedagogia,
              Educação Inclusiva e ABA, mestranda em Educação Inclusiva.
            </p>
            <div className="footer-socials" aria-label="Redes sociais oficiais">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
              >
                <InstagramLogo size={16} weight="bold" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
              >
                <TiktokLogo size={16} weight="bold" aria-hidden="true" />
                <span>TikTok</span>
              </a>
              <a
                href={SOCIAL_LINKS.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
              >
                <ThreadsLogo size={16} weight="bold" aria-hidden="true" />
                <span>Threads</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-col-heading">Navegação</h3>
            <ul className="footer-link-list">
              <li>
                <a href="/#por-que-procurar">Por que uma neuropsicopedagoga?</a>
              </li>
              <li>
                <a href="/#quebra-cabeca">Experiência 3D da Aprendizagem</a>
              </li>
              <li>
                <a href="/#sinais">Checklist de sinais</a>
              </li>
              <li>
                <a href="/#como-funciona">Como funciona o atendimento</a>
              </li>
              <li>
                <a href="/#ecossistema">Projetos, livros e imprensa</a>
              </li>
              <li>
                <a href="/#localizacao">Mapa e rotas em Santos</a>
              </li>
              <li>
                <a href="/#duvidas">Perguntas frequentes</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-heading">Projetos &amp; Publicações</h3>
            <ul className="footer-link-list">
              {MARGARETH_PROJECTS.slice(0, 7).map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SOCIAL_LINKS.linkHub}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Central de Links da Bio
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.brTerapeutas}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Perfil BR Terapeutas
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-heading">Consultório em Santos</h3>
            <div className="footer-address-block">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <MapPin
                  size={18}
                  weight="fill"
                  color="#E18F64"
                  style={{ flexShrink: 0, marginTop: 3 }}
                  aria-hidden="true"
                />
                <span>
                  {CLINIC_ADDRESS.street}
                  <br />
                  {CLINIC_ADDRESS.neighborhood}, {CLINIC_ADDRESS.city}, SP
                  <br />
                  CEP {CLINIC_ADDRESS.postalCode}
                </span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#FBECDF",
                  fontWeight: 700,
                }}
              >
                <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#FBECDF",
                  fontWeight: 700,
                  wordBreak: "break-all",
                }}
              >
                <EnvelopeSimple size={18} weight="fill" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 4 }}>
                <a
                  href={CLINIC_ADDRESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#E18F64",
                    fontWeight: 600,
                  }}
                >
                  <NavigationArrow size={15} weight="fill" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={CLINIC_ADDRESS.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#E18F64",
                    fontWeight: 600,
                  }}
                >
                  <Path size={15} weight="bold" aria-hidden="true" />
                  <span>Waze</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="footer-scope-notice">{SCOPE_ETHICAL_NOTICE}</p>

        <div className="footer-bottom-bar">
          <span>
            © 2026 Margareth Almeida · Atendimento Neuropsicopedagógico em
            Santos e Litoral de SP.
          </span>
          <span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · @neuromargarethapoio
          </span>
        </div>
      </div>
    </footer>
  );
}
