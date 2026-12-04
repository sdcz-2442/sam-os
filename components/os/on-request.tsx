"use client";

import { profile } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { tx } from "@/lib/i18n";
import { useOsLanguage } from "./os-i18n";

// Shown where a document is not online yet (CV, references, certificates):
// it is available on request, by email.
export default function OnRequest({ what }: { what: "cv" | "references" | "certificates" }) {
  const language = useOsLanguage();
  const text = {
    cv: tx(
      language,
      "Mein Lebenslauf wird gerade aktualisiert. Schreib mir, und ich schicke ihn dir.",
      "My CV is being updated. Write to me and I will send it to you.",
      "Estoy actualizando mi CV. Escríbeme y te lo envío.",
      "Estic actualitzant el meu CV. Escriu-me i te l'envio.",
    ),
    references: tx(
      language,
      "Referenzen gibt es auf Anfrage.",
      "References are available on request.",
      "Referencias disponibles bajo petición.",
      "Referències disponibles a petició.",
    ),
    certificates: tx(
      language,
      "Zertifikate gibt es auf Anfrage.",
      "Certificates are available on request.",
      "Certificados disponibles bajo petición.",
      "Certificats disponibles a petició.",
    ),
  }[what];
  const subject = {
    cv: "CV",
    references: tx(language, "Referenzen", "References", "Referencias", "Referències"),
    certificates: tx(language, "Zertifikate", "Certificates", "Certificados", "Certificats"),
  }[what];

  return (
    <div className="on-request">
      <p>{text}</p>
      <a
        href={`mailto:${profile.email}?subject=${encodeURIComponent(subject)}`}
        onClick={() => trackEvent("document_request", { what })}
      >
        {tx(language, "E-Mail schreiben", "Write an email", "Escribir un email", "Escriure un correu")}
      </a>
    </div>
  );
}
