"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  EnvelopeSimple,
  MapPin,
  NavigationArrow,
  Path,
} from "@phosphor-icons/react";
import { CLINIC_ADDRESS, COASTAL_REGIONS, CONTACT_EMAIL } from "@/data/margarethData";

export function SantosLocationMap() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_ADDRESS.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="localizacao"
      className="location-section"
      aria-labelledby="location-heading"
    >
      <div className="container">
        <div style={{ maxWidth: 740 }}>
          <p className="eyebrow-tag">
            <MapPin size={15} weight="fill" aria-hidden="true" />
            <span>Consultório Presencial em Santos · Litoral de SP</span>
          </p>
          <h2 id="location-heading" className="section-h2">
            Como chegar à <em>Avenida Ana Costa, 79A</em>
          </h2>
          <p className="section-lead">
            Localização central na Vila Mathias, em Santos, pronta para receber
            famílias de toda a Baixada Santista e do Litoral de São Paulo. Toque
            abaixo para abrir a rota direto no Google Maps ou no Waze.
          </p>
        </div>

        <div className="location-grid">
          <div className="location-card">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div className="address-highlight">
                <p className="address-street">{CLINIC_ADDRESS.street}</p>
                <p className="address-city">
                  {CLINIC_ADDRESS.neighborhood} · {CLINIC_ADDRESS.city},{" "}
                  {CLINIC_ADDRESS.state} · CEP {CLINIC_ADDRESS.postalCode}
                </p>
                <p className="address-meta">{CLINIC_ADDRESS.hours}</p>
                <p className="address-meta">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, wordBreak: "break-all" }}
                  >
                    <EnvelopeSimple size={16} weight="fill" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </p>
              </div>

              <div className="route-buttons">
                <a
                  href={CLINIC_ADDRESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="route-btn route-btn--gmaps"
                >
                  <NavigationArrow size={19} weight="fill" aria-hidden="true" />
                  <span>Ir com Google Maps</span>
                </a>

                <a
                  href={CLINIC_ADDRESS.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="route-btn route-btn--waze"
                >
                  <Path size={19} weight="bold" aria-hidden="true" />
                  <span>Ir com o Waze</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="copy-address-btn"
              >
                {copied ? (
                  <>
                    <Check size={16} weight="bold" color="#1D8A55" />
                    <span>Endereço copiado com sucesso</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} weight="regular" />
                    <span>Copiar endereço completo</span>
                  </>
                )}
              </button>
            </div>

            <div className="coastal-cities-box">
              {COASTAL_REGIONS.map((group) => (
                <div key={group.region}>
                  <p className="coastal-group-title">
                    Famílias recebidas · {group.region}
                  </p>
                  <div className="city-chips">
                    {group.cities.map((city) => (
                      <span key={city} className="city-chip">
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="map-frame-card">
            <iframe
              title="Mapa do consultório de Margareth Almeida na Avenida Ana Costa, 79A, Vila Mathias, Santos, SP"
              src={CLINIC_ADDRESS.embedUrl}
              className="map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-bottom-bar">
              <span>
                <strong>Av. Ana Costa, 79A, Conj. 12, Sala 1</strong> · Vila Mathias, Santos, SP
              </span>
              <div className="map-bottom-links">
                <a
                  href={CLINIC_ADDRESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir Google Maps
                </a>
                <a
                  href={CLINIC_ADDRESS.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir Waze
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
