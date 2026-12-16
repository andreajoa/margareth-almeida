"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/data/margarethData";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float-btn"
      aria-label={`Conversar com Margareth Almeida no WhatsApp ${WHATSAPP_DISPLAY}`}
    >
      <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
      <span className="wa-float-label">WhatsApp {WHATSAPP_DISPLAY}</span>
    </a>
  );
}
