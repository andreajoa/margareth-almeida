"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CaretDown,
  List,
  MapPin,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import {
  buildWhatsAppUrl,
  CLINIC_ADDRESS,
  MARGARETH_PROJECTS,
  SOCIAL_LINKS,
} from "@/data/margarethData";

type OpenMenu = "psicopedagogia" | "projetos" | null;

const PSICOPEDAGOGIA_ITEMS = [
  {
    title: "Por que passar em uma neuropsicopedagoga?",
    desc: "Entenda o papel da neuropsicopedagogia e o que muda com o atendimento especializado.",
    href: "/#por-que-procurar",
  },
  {
    title: "Quebra-Cabeça 3D da Aprendizagem",
    desc: "Veja como as peças cognitivas e emocionais se unem para a criança florescer.",
    href: "/#quebra-cabeca",
  },
  {
    title: "Sinais na prática (Autoavaliação)",
    desc: "Marque o que observa em casa ou na escola e receba orientação no WhatsApp.",
    href: "/#sinais",
  },
  {
    title: "Como funciona o atendimento",
    desc: "As 5 etapas presenciais: da escuta familiar à intervenção individualizada.",
    href: "/#como-funciona",
  },
] as const;

const FOCUS_AREAS = [
  {
    title: "Alfabetização, Leitura e Escrita",
    desc: "Troca de letras, leitura lenta, dislexia e bloqueios escolares.",
    href: "/#sinais",
  },
  {
    title: "TEA (Autismo) e TDAH",
    desc: "Apoio especializado com pós-graduação em ABA e Educação Inclusiva.",
    href: "/#como-funciona",
  },
  {
    title: "Consultório na Av. Ana Costa, 79A",
    desc: "Atendimento presencial na Vila Mathias, Santos, para todo o Litoral de SP.",
    href: "/#localizacao",
  },
  {
    title: "Perguntas Frequentes",
    desc: "Respostas claras sobre laudo, idades atendidas e agendamento.",
    href: "/#duvidas",
  },
] as const;

export function MegaMenuHeader() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const psicoPanelId = useId();
  const projetosPanelId = useId();

  const toolsProjects = MARGARETH_PROJECTS.filter(
    (p) => p.category === "Ferramentas & Loja"
  );
  const booksProjects = MARGARETH_PROJECTS.filter(
    (p) => p.category === "Livros & eBooks"
  );
  const materialsProjects = MARGARETH_PROJECTS.filter(
    (p) => p.category === "Materiais & Imprensa"
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const clearHoverTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearHoverTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 220);
  };

  const handleHoverOpen = (menu: OpenMenu) => {
    clearHoverTimer();
    if (openMenu !== menu) {
      hoverOpenedAtRef.current = Date.now();
      setOpenMenu(menu);
    }
  };

  const handleTriggerClick = (menu: Exclude<OpenMenu, null>) => {
    clearHoverTimer();
    const justHovered = Date.now() - hoverOpenedAtRef.current < 450;
    if (openMenu === menu && !justHovered) {
      setOpenMenu(null);
    } else {
      setOpenMenu(menu);
    }
  };

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div onMouseLeave={scheduleClose}>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a
            href="/#inicio"
            className="brand-mark"
            aria-label="Margareth Almeida, Neuropsicopedagoga em Santos"
          >
            <span className="brand-emblem" aria-hidden="true">
              MA
            </span>
            <span className="brand-text">
              <span className="brand-name">
                Margareth <em>Almeida</em>
              </span>
              <span className="brand-sub">Neuropsicopedagogia · Santos SP</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            <div
              className="nav-item"
              onMouseEnter={() => handleHoverOpen("psicopedagogia")}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openMenu === "psicopedagogia"}
                aria-controls={psicoPanelId}
                onClick={() => handleTriggerClick("psicopedagogia")}
              >
                <span>Neuropsicopedagogia</span>
                <CaretDown size={14} weight="bold" className="nav-chevron" />
              </button>
            </div>

            <div
              className="nav-item"
              onMouseEnter={() => handleHoverOpen("projetos")}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openMenu === "projetos"}
                aria-controls={projetosPanelId}
                onClick={() => handleTriggerClick("projetos")}
              >
                <span>Projetos &amp; Livros</span>
                <CaretDown size={14} weight="bold" className="nav-chevron" />
              </button>
            </div>

            <a
              href="/#localizacao"
              className="nav-link"
              onMouseEnter={() => setOpenMenu(null)}
            >
              Consultório Santos
            </a>

            <a
              href="/#como-funciona"
              className="nav-link"
              onMouseEnter={() => setOpenMenu(null)}
            >
              Sobre Margareth
            </a>

            <a
              href="/#duvidas"
              className="nav-link"
              onMouseEnter={() => setOpenMenu(null)}
            >
              Dúvidas
            </a>
          </nav>

          <div className="header-actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm header-cta-desktop"
            >
              <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
              <span>Agendar no WhatsApp</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X size={22} weight="bold" />
              ) : (
                <List size={22} weight="bold" />
              )}
            </button>
          </div>
        </div>
      </header>

      {openMenu && (
        <div
          className="mega-backdrop"
          aria-hidden="true"
          onClick={() => setOpenMenu(null)}
        />
      )}

      {openMenu === "psicopedagogia" && (
        <div
          id={psicoPanelId}
          className="mega-panel"
          role="region"
          aria-label="Menu Neuropsicopedagogia"
          onMouseEnter={clearHoverTimer}
          onMouseLeave={scheduleClose}
        >
          <div className="mega-grid-3">
            <div>
              <p className="mega-col-title">Entenda o acompanhamento</p>
              <ul className="mega-list">
                {PSICOPEDAGOGIA_ITEMS.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      className="mega-item-link"
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-item-title">
                        {item.title}
                        <ArrowRight size={14} weight="bold" />
                      </span>
                      <span className="mega-item-desc">{item.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mega-col-title">Especialidades e local</p>
              <ul className="mega-list">
                {FOCUS_AREAS.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      className="mega-item-link"
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-item-title">
                        {item.title}
                        <ArrowRight size={14} weight="bold" />
                      </span>
                      <span className="mega-item-desc">{item.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mega-feature-card">
              <span
                className="mega-item-badge"
                style={{
                  alignSelf: "flex-start",
                  background: "rgba(225,143,100,0.22)",
                  color: "#E18F64",
                }}
              >
                Atendimento Presencial
              </span>
              <h3 className="mega-feature-title">
                Consultório em Santos para todo o Litoral de SP
              </h3>
              <p className="mega-feature-copy">
                {CLINIC_ADDRESS.full}. Acesso facilitado para famílias de
                Santos, São Vicente, Praia Grande, Guarujá, Cubatão e Litoral
                Paulista.
              </p>
              <div className="mega-feature-actions">
                <a
                  href={CLINIC_ADDRESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-sm"
                >
                  <MapPin size={16} weight="fill" aria-hidden="true" />
                  <span>Traçar rota</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {openMenu === "projetos" && (
        <div
          id={projetosPanelId}
          className="mega-panel"
          role="region"
          aria-label="Menu Projetos e Livros de Margareth Almeida"
          onMouseEnter={clearHoverTimer}
          onMouseLeave={scheduleClose}
        >
          <div className="mega-grid-4">
            <div>
              <p className="mega-col-title">Ferramentas &amp; Loja</p>
              <ul className="mega-list">
                {toolsProjects.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mega-item-link"
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-item-title">
                        <span>{project.name}</span>
                        <span className="mega-item-badge">{project.badge}</span>
                      </span>
                      <span className="mega-item-desc">
                        {project.summary.slice(0, 84)}...
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={SOCIAL_LINKS.brTerapeutas}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mega-item-link"
                    onClick={() => setOpenMenu(null)}
                  >
                    <span className="mega-item-title">
                      <span>Perfil BR Terapeutas</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </span>
                    <span className="mega-item-desc">
                      Avaliações verificadas e página profissional.
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mega-col-title">Livros &amp; eBooks</p>
              <ul className="mega-list">
                {booksProjects.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mega-item-link"
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-item-title">
                        <span>{project.name}</span>
                        <ArrowUpRight size={14} weight="bold" />
                      </span>
                      <span className="mega-item-desc">{project.badge}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mega-col-title">Materiais &amp; Imprensa</p>
              <ul className="mega-list">
                {materialsProjects.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mega-item-link"
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-item-title">
                        <span>{project.name}</span>
                        <ArrowUpRight size={14} weight="bold" />
                      </span>
                      <span className="mega-item-desc">{project.badge}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mega-feature-card">
              <div className="mega-feature-cover">
                <img
                  src="/images/covers/os-dois-iguais-3d.webp"
                  alt="Capa do livro Os Dois Iguais e o Segredo do Coração"
                  width={82}
                  height={104}
                />
                <div>
                  <h3 className="mega-feature-title">
                    Os Dois Iguais e o Segredo do Coração
                  </h3>
                  <p className="mega-feature-copy" style={{ marginTop: 6 }}>
                    Obra autoral na Amazon sobre empatia, identidade e amizade.
                  </p>
                </div>
              </div>
              <div className="mega-feature-actions">
                <a
                  href="/#ecossistema"
                  className="btn btn-gold btn-sm"
                  onClick={() => setOpenMenu(null)}
                >
                  <span>Ver os 12 projetos</span>
                  <ArrowRight size={14} weight="bold" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div>
            <p className="mobile-section-title">Neuropsicopedagogia em Santos</p>
            <div className="mobile-nav-grid">
              {PSICOPEDAGOGIA_ITEMS.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.title}</span>
                  <ArrowRight size={16} weight="bold" />
                </a>
              ))}
              <a
                href="/#localizacao"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                <span>Mapa: Av. Ana Costa, 79A</span>
                <MapPin size={16} weight="fill" />
              </a>
              <a
                href="/#ecossistema"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                <span>Projetos, Livros e Imprensa (12)</span>
                <ArrowRight size={16} weight="bold" />
              </a>
              <a
                href="/#duvidas"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                <span>Perguntas Frequentes</span>
                <ArrowRight size={16} weight="bold" />
              </a>
            </div>
          </div>

          <div>
            <p className="mobile-section-title">Acesso rápido aos projetos</p>
            <div className="mobile-nav-grid">
              {MARGARETH_PROJECTS.slice(0, 6).map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{project.name}</span>
                  <ArrowUpRight size={16} weight="bold" />
                </a>
              ))}
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}
