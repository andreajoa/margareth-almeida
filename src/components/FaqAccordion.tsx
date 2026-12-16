"use client";

import { useState } from "react";
import { CaretDown, WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl, LOCAL_FAQS } from "@/data/margarethData";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="duvidas"
      className="faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-layout">
          <div>
            <h2 id="faq-heading" className="section-h2">
              Dúvidas frequentes de famílias em <em>Santos e Litoral</em>
            </h2>
            <p className="section-lead">
              Respostas diretas para quem busca entender pela primeira vez como
              funciona o atendimento neuropsicopedagógico.
            </p>
            <div style={{ marginTop: 28 }}>
              <a
                href={buildWhatsAppUrl(
                  "Olá, Margareth! Tenho uma dúvida sobre o atendimento neuropsicopedagógico presencial em Santos."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy"
              >
                <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                <span>Agendar no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="faq-list">
            {LOCAL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article
                  key={item.question}
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon-wrap" aria-hidden="true">
                      <CaretDown size={15} weight="bold" />
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
