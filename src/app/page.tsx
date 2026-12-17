import { FloatingDoodles } from "@/components/FloatingDoodles";
import {
  BookOpenText,
  Brain,
  GraduationCap,
  MapPin,
} from "@phosphor-icons/react/dist/ssr";
import { MegaMenuHeader } from "@/components/MegaMenuHeader";
import { DimensionalHero } from "@/components/DimensionalHero";
import { ScrollThread } from "@/components/ScrollThread";
import { WhyPsychopedagogue } from "@/components/WhyPsychopedagogue";
import { PuzzleScrollStage } from "@/components/PuzzleScrollStage";
import { ParentSelfCheck } from "@/components/ParentSelfCheck";
import { ClinicalMethodSteps } from "@/components/ClinicalMethodSteps";
import { EcosystemShowcase } from "@/components/EcosystemShowcase";
import { SantosLocationMap } from "@/components/SantosLocationMap";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RegionalLinks } from "@/components/RegionalLinks";
import { ProfessionalFooter } from "@/components/ProfessionalFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <ScrollThread />
      <FloatingDoodles />
      <MegaMenuHeader />

      <main id="conteudo-principal">
        <DimensionalHero />

        <div
          className="authority-strip"
          aria-label="Credenciais e região atendida"
        >
          <div className="authority-strip-grid">
            <div className="authority-item">
              <span className="authority-icon" aria-hidden="true">
                <GraduationCap size={20} weight="duotone" />
              </span>
              <div>
                <div className="authority-label">Mestranda em Inclusão</div>
                <div className="authority-sub">
                  Pós em Neuropsicopedagogia e ABA
                </div>
              </div>
            </div>

            <div className="authority-item">
              <span className="authority-icon" aria-hidden="true">
                <Brain size={20} weight="duotone" />
              </span>
              <div>
                <div className="authority-label">Mais de 10 anos de atuação</div>
                <div className="authority-sub">
                  Ensino Regular e Educação Especial
                </div>
              </div>
            </div>

            <div className="authority-item">
              <span className="authority-icon" aria-hidden="true">
                <BookOpenText size={20} weight="duotone" />
              </span>
              <div>
                <div className="authority-label">12 Projetos &amp; 10 Artigos</div>
                <div className="authority-sub">
                  Livros, App CAA NEURO e Imprensa
                </div>
              </div>
            </div>

            <div className="authority-item">
              <span className="authority-icon" aria-hidden="true">
                <MapPin size={20} weight="duotone" />
              </span>
              <div>
                <div className="authority-label">Av. Ana Costa, 79A</div>
                <div className="authority-sub">
                  Vila Mathias, Santos · Litoral de SP
                </div>
              </div>
            </div>
          </div>
        </div>

        <WhyPsychopedagogue />
        <PuzzleScrollStage />
        <ParentSelfCheck />
        <ClinicalMethodSteps />
        <EcosystemShowcase />
        <SantosLocationMap />
        <RegionalLinks />
        <FaqAccordion />
      </main>

      <ProfessionalFooter />
      <WhatsAppFloat />
    </>
  );
}
