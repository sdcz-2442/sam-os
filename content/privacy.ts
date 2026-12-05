import type { Localized } from "./types";
import { profile } from "./profile";

// Privacy notice, shown in Settings > Privacy. Keep it in sync with what the
// site really loads. Not legal advice; review it when something changes.
export interface PrivacySection {
  heading: Localized;
  text: Localized;
}

export const privacyTitle: Localized = {
  de: "Datenschutz",
  en: "Privacy",
  es: "Privacidad",
  ca: "Privacitat",
};

export const privacyUpdated = "2026-12";

export const privacySections: PrivacySection[] = [
  {
    heading: { de: "Verantwortlich", en: "Who is responsible", es: "Responsable", ca: "Responsable" },
    text: {
      de: `${profile.fullName}, ${profile.location}, Schweiz. Kontakt: ${profile.email}`,
      en: `${profile.fullName}, ${profile.location}, Switzerland. Contact: ${profile.email}`,
      es: `${profile.fullName}, ${profile.location}, Suiza. Contacto: ${profile.email}`,
      ca: `${profile.fullName}, ${profile.location}, Suïssa. Contacte: ${profile.email}`,
    },
  },
  {
    heading: { de: "Keine Cookies", en: "No cookies", es: "Sin cookies", ca: "Sense galetes" },
    text: {
      de: "Diese Website setzt keine Cookies. Im Speicher deines Browsers bleiben nur deine Sprache, dein Hintergrundbild, die Position der Symbole und ob der Startbildschirm schon lief. Diese Daten verlassen dein Gerät nicht.",
      en: "This site sets no cookies. Your browser storage keeps only your language, your wallpaper, the position of the icons and whether the boot screen already ran. This data never leaves your device.",
      es: "Esta web no usa cookies. El almacenamiento de tu navegador solo guarda tu idioma, tu fondo de pantalla, la posición de los iconos y si ya se mostró la pantalla de inicio. Estos datos no salen de tu dispositivo.",
      ca: "Aquest web no fa servir galetes. L'emmagatzematge del teu navegador només desa el teu idioma, el fons de pantalla, la posició de les icones i si ja s'ha mostrat la pantalla d'inici. Aquestes dades no surten del teu dispositiu.",
    },
  },
  {
    heading: { de: "Hosting", en: "Hosting", es: "Alojamiento", ca: "Allotjament" },
    text: {
      de: "Die Website liegt auf GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch nötige Daten wie deine IP-Adresse, um die Seite auszuliefern.",
      en: "The site is hosted on GitHub Pages (GitHub Inc., USA). When you visit, GitHub processes technically necessary data such as your IP address to deliver the page.",
      es: "La web está alojada en GitHub Pages (GitHub Inc., EE. UU.). Al visitarla, GitHub trata datos técnicamente necesarios, como tu dirección IP, para servir la página.",
      ca: "El web està allotjat a GitHub Pages (GitHub Inc., EUA). Quan el visites, GitHub tracta dades tècnicament necessàries, com la teva adreça IP, per servir la pàgina.",
    },
  },
  {
    heading: { de: "Wetter und Albumcover", en: "Weather and album covers", es: "Tiempo y portadas", ca: "Temps i portades" },
    text: {
      de: "Dein Browser lädt die Wettervorhersage direkt bei Open-Meteo und Albumcover von Apple (mzstatic.com). Diese Anbieter sehen dabei deine IP-Adresse.",
      en: "Your browser loads the weather forecast directly from Open-Meteo and album covers from Apple (mzstatic.com). These providers see your IP address when it does.",
      es: "Tu navegador carga la previsión del tiempo directamente de Open-Meteo y las portadas de los álbumes desde Apple (mzstatic.com). Estos proveedores ven tu dirección IP.",
      ca: "El teu navegador carrega la previsió del temps directament d'Open-Meteo i les portades dels àlbums des d'Apple (mzstatic.com). Aquests proveïdors veuen la teva adreça IP.",
    },
  },
  {
    heading: { de: "Musik und Videos", en: "Music and videos", es: "Música y vídeos", ca: "Música i vídeos" },
    text: {
      de: "Erst wenn du Play drückst oder ein Video öffnest, lädt die Seite YouTube im erweiterten Datenschutzmodus (Google, USA). Vorher wird YouTube nicht kontaktiert.",
      en: "Only when you press play or open a video does the page load YouTube in privacy enhanced mode (Google, USA). Before that, YouTube is not contacted.",
      es: "Solo cuando pulsas play o abres un vídeo, la página carga YouTube en modo de privacidad mejorada (Google, EE. UU.). Antes no se contacta con YouTube.",
      ca: "Només quan prems play o obres un vídeo, la pàgina carrega YouTube en mode de privadesa millorada (Google, EUA). Abans no es contacta amb YouTube.",
    },
  },
  {
    heading: { de: "Deine Rechte", en: "Your rights", es: "Tus derechos", ca: "Els teus drets" },
    text: {
      de: "Du kannst jederzeit Auskunft, Berichtigung oder Löschung verlangen. Schreib einfach eine E-Mail.",
      en: "You can ask for access, correction or deletion at any time. Just send an email.",
      es: "Puedes pedir acceso, rectificación o supresión en cualquier momento. Solo tienes que escribir un email.",
      ca: "Pots demanar accés, rectificació o supressió en qualsevol moment. Només cal que escriguis un correu.",
    },
  },
];
