"use client";

import { useState } from "react";
import { Check, WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl, SELF_CHECK_SIGNALS } from "@/data/margarethData";

export function ParentSelfCheck() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "leitura",
    "licao-choro",
  ]);

  const toggleSignal = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = SELF_CHECK_SIGNALS.filter((item) =>
    selectedIds.includes(item.id)
  );

  const count = selectedItems.length;

  const guidanceTitle =
    count === 0
      ? "Selecione os sinais que você reconhece"
      : count <= 2
      ? "Vale uma escuta preventiva com clareza"
      : "Esses sinais merecem avaliação neuropsicopedagógica";

  const guidanceCopy =
    count === 0
      ? "Toque nos cartões ao lado para identificar situações presentes em casa ou na escola. Você receberá uma mensagem pronta para conversar com Margareth sem precisar saber termos técnicos."
      : count <= 2
      ? "Mesmo sinais pontuais costumam responder muito mais rápido quando acolhidos cedo. Uma conversa inicial em Santos ajuda a diferenciar uma fase passageira de um bloqueio que pede estratégia."
      : "Quando vários sinais caminham juntos, a criança gasta muita energia tentando acompanhar a turma sozinha. O olhar neuropsicopedagógico mapeia a causa real e traz alívio para o estudante e para toda a família.";

  const customWhatsAppMessage =
    count === 0
      ? "Olá, Margareth! Gostaria de entender se meu filho precisa de atendimento neuropsicopedagógico presencial em Santos."
      : `Olá, Margareth! Fiz o checklist na sua página e reconheci ${count} sinal(is) no meu filho:\n${selectedItems
          .map((s) => `- ${s.statement}`)
          .join(
            "\n"
          )}\n\nGostaria de saber sobre o atendimento neuropsicopedagógico presencial na Av. Ana Costa, 79A, em Santos.`;

  return (
    <section
      id="sinais"
      className="selfcheck-section"
      aria-labelledby="selfcheck-heading"
    >
      <div className="container">
        <div style={{ maxWidth: 740 }}>
          <h2 id="selfcheck-heading" className="section-h2">
            Como saber se chegou a hora de passar em uma <em>neuropsicopedagoga?</em>
          </h2>
          <p className="section-lead">
            Você não precisa ter laudo médico nem saber o nome técnico do que
            acontece. Marque abaixo os sinais que mais parecem com a rotina do
            seu filho hoje.
          </p>
        </div>

        <div className="selfcheck-layout">
          <div className="signals-grid">
            {SELF_CHECK_SIGNALS.map((signal) => {
              const isSelected = selectedIds.includes(signal.id);
              return (
                <button
                  key={signal.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleSignal(signal.id)}
                  className={`signal-card${isSelected ? " is-selected" : ""}`}
                >
                  <div className="signal-card-top">
                    <span className="signal-category">{signal.category}</span>
                    <span className="signal-check" aria-hidden="true">
                      <Check size={14} weight="bold" />
                    </span>
                  </div>
                  <p className="signal-statement">{signal.statement}</p>
                  <p className="signal-insight">{signal.insight}</p>
                </button>
              );
            })}
          </div>

          <aside className="selfcheck-summary-panel" aria-live="polite">
            <div className="summary-count-row">
              <span className="summary-count-num">{count}</span>
              <span className="summary-count-label">
                {count === 1 ? "sinal reconhecido" : "sinais reconhecidos"}
              </span>
            </div>

            <h3 className="summary-title">{guidanceTitle}</h3>
            <p className="summary-copy">{guidanceCopy}</p>

            {count > 0 && (
              <ul className="summary-selected-list">
                {selectedItems.slice(0, 4).map((item) => (
                  <li key={item.id}>
                <Check
                  size={16}
                  weight="bold"
                  color="#E18F64"
                  style={{ flexShrink: 0, marginTop: 3 }}
                  aria-hidden="true"
                />
                    <span>{item.statement}</span>
                  </li>
                ))}
                {count > 4 && (
                  <li style={{ color: "#E18F64", fontWeight: 600 }}>
                    + {count - 4} outro(s) ponto(s) incluídos na mensagem
                  </li>
                )}
              </ul>
            )}

            <a
              href={buildWhatsAppUrl(customWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{ width: "100%", marginTop: 8 }}
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>Agendar no WhatsApp</span>
            </a>

            <p className="summary-note">
              Ao clicar, sua mensagem já abre estruturada no WhatsApp oficial de
              Margareth Almeida, (13) 97814-1244, com sigilo e sem compromisso.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
