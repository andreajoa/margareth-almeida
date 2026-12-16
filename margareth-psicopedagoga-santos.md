# Margareth Almeida — Psicopedagoga & Neuropsicopedagoga em Santos e Litoral de SP

## 1. Overview
Página institucional, educativa e de alta conversão para o consultório presencial de **Margareth Almeida** (**Psicopedagoga e Neuropsicopedagoga**) na **Avenida Ana Costa, 79A — Vila Mathias, Santos – SP (CEP 11060-001)**.

O projeto cumpre quatro missões simultâneas:
1. **Educar famílias que ainda não sabem por que precisam de uma psicopedagoga:** traduzir sinais cotidianos (bloqueios na leitura/escrita, esquecimento do que estudou, crises após a escola, camuflagem no autismo, desatenção no TDAH, dificuldades sem laudo) em clareza científica e acolhedora, diferenciando psicopedagogia/neuropsicopedagogia de simples reforço escolar.
2. **Experiência 3D, Motion Graphics & Scrollytelling ("O Quebra-Cabeça que se Une"):** ao rolar a página, 7 peças 3D em tempo real (Three.js WebGL + GSAP ScrollTrigger) que começam fragmentadas viajam pelo espaço e se encaixam progressivamente até formar uma escultura **Coração-Cérebro 3D (Ciência + Afeto)** que gira e revela em alto-relevo dourado a palavra **"FLORESCER"**, acompanhada por linha sináptica SVG contínua e tipografia que se preenche na rolagem.
3. **Consolidar todo o ecossistema de 12 projetos da Margareth em um MegaMenu e vitrine autoral:** CAA NEURO, Loja brinqueTEAndo, NeuroTriagem Pro, livros (*Os Dois Iguais e o Segredo do Coração*, *O Mundo Colorido de Léo*), eBooks/materiais (*Não Era Falta de Amor*, *Pequenos Gigantes*, *Descubra os Sentidos*, *5 Estratégias Secretas*, *Coleção de Apostilas*), 10 artigos publicados na imprensa e o *Programa Núcleo Afetar*.
4. **Dominar SEO Local & GEO no Litoral de São Paulo + Conversão no WhatsApp e Rotas:** mapa interativo clicável com botões diretos para **Google Maps** e **Waze** até a **Av. Ana Costa, 79A — Vila Mathias, Santos**, botão flutuante e CTAs para o WhatsApp oficial da Bio **`(13) 97814-1244`**, dados estruturados JSON-LD, `llms.txt`, `sitemap.xml` e `robots.txt`.

---

## 2. Project Type
- **Type:** `WEB` (Static-exported Next.js App Router + TypeScript + Three.js WebGL + GSAP ScrollTrigger, hospedado na borda do **NexaCloud** em `https://margareth-almeida.nexaclouds.online`).
- **Primary Agents:** `@frontend-specialist` + `@seo-specialist` (coordenados por `@orchestrator` e `@project-planner`).

---

## 3. 🎨 Design Commitment (Anti-Safe Harbor)
- **Selected Style:** *Editorial Architectural Scrollytelling & Tactile Ceramic 3D* (Clean, luminoso, científico e profundamente humano).
- **Topological Choice (Betraying the 50/50 Split):**
  - Hero em camadas reais no eixo Z (`z-0` tela arquitetônica marfim `#FFF8F3`, `z-10` palavra monumental serifada *"COMPREENDER"* passando **por trás** do recorte alfa real da Margareth `margareth-recorte.webp`, `z-20` retrato recortado da Margareth, `z-30` cartões táteis de diagnóstico rápido e endereço presencial em Santos).
  - Palco 3D sticky assimétrico com trilha sináptica SVG conectando cada seção da jornada.
- **Cliché Liquidation:**
  - **Zero Roxo/Violeta (Purple Ban 100% respeitado):** uso estrito da paleta real da marca de Margareth (`#FFF8F3` Creme Marfim, `#F7E9E0` Blush, `#09274B` / `#071B31` Azul Marinho Profundo, `#A64B2A` Terracota, `#C88664` Cobre, `#E8A060` Ouro Âmbar, `#58C59A` Verde Sálvia e `#2A7F8A` Teal).
  - **Zero shadcn/Radix/Material:** CSS/componentes autorais de alta precisão com bordas arquitetônicas nítidas, texturas sutis de papel editorial e física orgânica.
  - **Zero imagens inventadas/base64:** retrato real e capas 3D reais dos livros e materiais da Margareth.
- **Typography:** `Cormorant Garamond` (Display Editorial / Títulos com ênfase itálica em Terracota e Ouro) + `Plus Jakarta Sans` & `Montserrat` (Leitura clínica limpa e acessível, WCAG AA+).

---

## 4. Success Criteria
- [ ] MegaMenu desktop interativo (4 pilares + cartões visuais com capas reais) e menu mobile categorizado acessível por teclado (`Escape`, `aria-expanded`, foco visível).
- [ ] Cena 3D WebGL real (Three.js) controlada pelo scroll (GSAP ScrollTrigger) unindo 7 peças de quebra-cabeça em uma escultura **Coração-Cérebro 3D** que revela a palavra **"FLORESCER"**, com fallback estático/acessível para `prefers-reduced-motion` e WebGL indisponível.
- [ ] Jornada educativa completa explicando **por que e quando procurar uma psicopedagoga** + autoavaliação interativa para pais que gera mensagem personalizada para o WhatsApp `(13) 97814-1244`.
- [ ] Todos os 12 projetos, livros, eBooks, app gratuito, e-commerce e artigos de imprensa da Margareth integrados com links reais verificados.
- [ ] Seção de localização presencial na **Avenida Ana Costa, 79A — Vila Mathias, Santos – SP** com mapa interativo clicável e abertura direta no **Google Maps** e no **Waze**, mais rotas para as cidades da Baixada Santista e Litoral de SP.
- [ ] Rodapé institucional completo + botão flutuante do WhatsApp `(13) 97814-1244`.
- [ ] SEO Local + GEO completo (`JSON-LD @graph`, `llms.txt`, `sitemap.xml`, `robots.txt`, OpenGraph, tags canônicas).
- [ ] Deploy verificado e publicado em produção no **NexaCloud** (`https://margareth-almeida.nexaclouds.online`).

---

## 5. Tech Stack
- **Framework:** Next.js 15/16 (App Router, `output: "export"` para performance máxima na borda Cloudflare do NexaCloud) + React 19 + TypeScript Strict.
- **3D & Motion Graphics:** `three` (`@types/three`) WebGL nativo otimizado + `gsap` (`ScrollTrigger`) + SVG `stroke-dashoffset` scroll connectors + efeitos de preenchimento tipográfico progressivo.
- **Styling:** CSS autoral estruturado por tokens da paleta oficial da Margareth (zero dependência de bibliotecas UI genéricas).
- **SEO & GEO:** Schema.org JSON-LD (`MedicalBusiness` / `EducationalOrganization`, `Person`, `FAQPage`, `ItemList`), `public/llms.txt`, `app/sitemap.ts`, `app/robots.ts`.

---

## 6. File Structure
```plaintext
/Users/andrealmeida/Projects/margareth-almeida/
├── margareth-psicopedagoga-santos.md   # Este plano técnico
├── package.json
├── tsconfig.json
├── next.config.ts
├── public/
│   ├── llms.txt                        # Índice estruturado GEO para ChatGPT/Claude/Perplexity/Gemini
│   └── images/
│       ├── margareth/
│       │   ├── margareth-almeida.webp
│       │   └── margareth-recorte.webp
│       └── covers/
│           ├── os-dois-iguais-3d.webp
│           ├── nao-era-falta-de-amor-3d.webp
│           ├── descubra-os-sentidos-3d.webp
│           ├── pequenos-gigantes.webp
│           └── mundo-colorido-de-leo.webp
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── sitemap.ts
    │   └── robots.ts
    ├── components/
    │   ├── MegaMenuHeader.tsx          # MegaMenu 4 colunas + drawer mobile acessível
    │   ├── DimensionalHero.tsx         # Hero Z-axis com tipografia atrás do recorte alfa real
    │   ├── ScrollThread.tsx            # Linha sináptica SVG contínua que conecta a página
    │   ├── WhyPsychopedagogue.tsx      # Manifesto preenchido no scroll + matriz Reforço vs Psicopedagogia
    │   ├── PuzzleScrollStage.tsx       # Palco 3D Three.js + GSAP ScrollTrigger (7 peças → Coração-Cérebro + FLORESCER)
    │   ├── ParentSelfCheck.tsx         # Autoavaliação interativa dos sinais em casa/escola → WhatsApp sob medida
    │   ├── ClinicalMethodSteps.tsx     # Linha do tempo que se desenha no scroll (5 etapas clínicas + credenciais)
    │   ├── EcosystemShowcase.tsx       # Todos os 12 projetos, livros, app CAA Neuro, brinqueTEAndo e imprensa
    │   ├── SantosLocationMap.tsx       # Mapa clicável Av. Ana Costa 79A + botões Google Maps e Waze + cidades do Litoral
    │   ├── FaqAccordion.tsx            # Perguntas reais de SEO/GEO local na Baixada Santista e Litoral de SP
    │   ├── ProfessionalFooter.tsx      # Rodapé institucional completo
    │   └── WhatsAppFloat.tsx           # Botão flutuante seguro com número oficial da Bio
    └── data/
        └── margarethData.ts            # Fonte única de verdade: bio, endereço, 12 projetos, artigos, cidades e FAQs
```

---

## 7. Task Breakdown
1. **T1 — Ativos Reais & Bootstrap Next.js (`@frontend-specialist`)**
   - *INPUT:* Retratos reais locais + capas 3D do repo `linktr.ee-margareth`.
   - *OUTPUT:* Projeto Next.js TypeScript configurado com `three` e `gsap`, imagens `.webp` otimizadas em `public/images/`.
   - *VERIFY:* `ls -lh public/images/**/*` sem base64 e todas < 300 KB.
2. **T2 — Base de Dados Estruturada & SEO/GEO Local (`@seo-specialist`)**
   - *INPUT:* Todos os 12 projetos, 10 artigos na imprensa, endereço Av. Ana Costa 79A (Vila Mathias, Santos), WhatsApp `(13) 97814-1244` e cobertura das cidades do Litoral de SP.
   - *OUTPUT:* `src/data/margarethData.ts`, `public/llms.txt`, `sitemap.ts`, `robots.ts` e JSON-LD `@graph`.
   - *VERIFY:* Validação de tipos TypeScript e presença de Schema válido no HTML gerado.
3. **T3 — MegaMenu, Hero Dimensional Z-Axis & Design System (`@frontend-specialist`)**
   - *INPUT:* Paleta oficial (`#FFF8F3`, `#09274B`, `#A64B2A`, `#C88664`, `#E8A060`, `#58C59A`) + `margareth-recorte.webp`.
   - *OUTPUT:* `globals.css`, `MegaMenuHeader.tsx`, `DimensionalHero.tsx`.
   - *VERIFY:* Navegação por teclado, zero overflow horizontal em 375px e contraste WCAG AA.
4. **T4 — Palco 3D WebGL "Quebra-Cabeça FLORESCER" & Motion Graphics (`@frontend-specialist`)**
   - *INPUT:* Three.js + GSAP ScrollTrigger + `js-scroll-effects`.
   - *OUTPUT:* `PuzzleScrollStage.tsx`, `ScrollThread.tsx`, `WhyPsychopedagogue.tsx`, `ParentSelfCheck.tsx`, `ClinicalMethodSteps.tsx`.
   - *VERIFY:* Peças 3D se unem suavemente de 0% a 100% do scroll revelando a figura Coração-Cérebro e a palavra **"FLORESCER"**, com suporte a `prefers-reduced-motion`.
5. **T5 — Ecossistema 12 Projetos, Mapa Clicável (Google Maps + Waze), FAQ & Rodapé (`@frontend-specialist`)**
   - *INPUT:* Dados de `margarethData.ts` e coordenadas da Av. Ana Costa, 79A (`-23.9562, -46.3316`).
   - *OUTPUT:* `EcosystemShowcase.tsx`, `SantosLocationMap.tsx`, `FaqAccordion.tsx`, `ProfessionalFooter.tsx`, `WhatsAppFloat.tsx`.
   - *VERIFY:* Links Google Maps, Waze, WhatsApp e dos 12 projetos testados.
6. **T6 — Auditoria Completa, Build Estático & Deploy NexaCloud (`@orchestrator`)**
   - *INPUT:* Build `out/` + scripts `.agent/skills/...` + Playwright visual verification + NexaCloud API/GitHub.
   - *OUTPUT:* Repositório no GitHub `@andreajoa` e site online em `https://margareth-almeida.nexaclouds.online`.
   - *VERIFY:* `HTTP 200` na URL pública do NexaCloud + screenshots desktop/mobile verificados.

---

## 8. Phase X: Verification Checklist
- [ ] `npx tsc --noEmit` & `npm run build` sem erros
- [ ] Zero códigos roxos/violetas na identidade visual (Purple Ban)
- [ ] Scripts de auditoria executados (`security_scan.py`, `ux_audit.py`, `seo_checker.py`, `geo_checker.py`)
- [ ] Teste visual em navegador headless (Desktop 1440px, Mobile 390px, Scroll 3D Puzzle 0% → 50% → 100%, MegaMenu aberto, Mapa Google Maps/Waze)
- [ ] Deploy ao vivo verificado em `https://margareth-almeida.nexaclouds.online`
