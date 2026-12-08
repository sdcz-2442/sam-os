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
  it: "Privacy",
};

export const privacyUpdated = "2026-12";

// Statistics sections appear only while analytics is really on.
const analyticsOn = Boolean(profile.analytics.umamiWebsiteId);

const statistics: PrivacySection = {
  heading: { de: "Statistik", en: "Statistics", es: "Estadísticas", ca: "Estadístiques", it: "Statistiche" },
  text: {
    de: "Für anonyme Besuchsstatistiken nutzt die Website Umami Cloud (Umami Software Inc., USA), ohne Cookies. Erfasst werden aufgerufene Seiten und Fenster, Klicks wie CV herunterladen oder Kontakt, die Seite, von der du kommst, Land, Sprache, Gerät und Browser. Umami speichert deine IP-Adresse nicht und bildet kein Profil über dich. Kommst du über einen Link mit ?ref=, wird diese Kennzeichnung mitgeschickt; sie steht für eine Bewerbung, nicht für eine Person.",
    en: "For anonymous visit statistics the site uses Umami Cloud (Umami Software Inc., USA), without cookies. It records pages and windows opened, clicks such as downloading the CV or getting in touch, the page you came from, country, language, device and browser. Umami does not store your IP address and builds no profile of you. If you arrive through a link with ?ref=, that label is sent too; it stands for an application, not for a person.",
    es: "Para estadísticas anónimas de visitas, la web usa Umami Cloud (Umami Software Inc., EE. UU.), sin cookies. Registra las páginas y ventanas abiertas, clics como descargar el CV o contactar, la página de la que vienes, país, idioma, dispositivo y navegador. Umami no guarda tu dirección IP ni crea un perfil sobre ti. Si llegas con un enlace con ?ref=, también se envía esa etiqueta; corresponde a una candidatura, no a una persona.",
    ca: "Per a estadístiques anònimes de visites, el web fa servir Umami Cloud (Umami Software Inc., EUA), sense galetes. Registra les pàgines i finestres obertes, clics com descarregar el CV o contactar, la pàgina d'on vens, país, idioma, dispositiu i navegador. Umami no desa la teva adreça IP ni crea cap perfil sobre tu. Si arribes amb un enllaç amb ?ref=, també s'envia aquesta etiqueta; correspon a una candidatura, no a una persona.",
    it: "Per statistiche anonime sulle visite il sito usa Umami Cloud (Umami Software Inc., USA), senza cookie. Registra le pagine e le finestre aperte, clic come scaricare il CV o mettersi in contatto, la pagina da cui arrivi, paese, lingua, dispositivo e browser. Umami non salva il tuo indirizzo IP e non crea alcun profilo su di te. Se arrivi da un link con ?ref=, viene inviata anche questa etichetta; indica una candidatura, non una persona.",
  },
};

const returningVisits: PrivacySection = {
  heading: { de: "Wiederkehrende Besuche", en: "Returning visits", es: "Visitas repetidas", ca: "Visites repetides", it: "Visite ripetute" },
  text: {
    de: "Dein Browser merkt sich eine Besuchsnummer, den Tag des letzten Besuchs und, falls vorhanden, die ref-Kennzeichnung. Bei jedem neuen Besuch gehen diese Angaben ohne Kennung an die Statistik. So sehen wir, ob jemand wiederkommt, aber nicht wer. Löschst du die Websitedaten in deinem Browser, ist alles weg.",
    en: "Your browser remembers a visit number, the day of the last visit and, if there is one, the ref label. With each new visit these values go to the statistics, without any id. That shows us whether someone comes back, but not who. Clearing this site's data in your browser removes them.",
    es: "Tu navegador recuerda un número de visita, el día de la última visita y, si la hay, la etiqueta ref. En cada visita nueva estos datos se envían a las estadísticas, sin ningún identificador. Así vemos si alguien vuelve, pero no quién. Si borras los datos de esta web en tu navegador, desaparecen.",
    ca: "El teu navegador recorda un número de visita, el dia de l'última visita i, si n'hi ha, l'etiqueta ref. A cada visita nova aquestes dades s'envien a les estadístiques, sense cap identificador. Així veiem si algú torna, però no qui. Si esborres les dades d'aquest web al teu navegador, desapareixen.",
    it: "Il tuo browser ricorda un numero di visita, il giorno dell'ultima visita e, se c'è, l'etichetta ref. A ogni nuova visita questi dati vanno alle statistiche, senza alcun identificativo. Così vediamo se qualcuno torna, ma non chi. Cancellando i dati di questo sito nel browser, spariscono.",
  },
};

export const privacySections: PrivacySection[] = [
  {
    heading: { de: "Verantwortlich", en: "Who is responsible", es: "Responsable", ca: "Responsable", it: "Titolare" },
    text: {
      de: `${profile.fullName}, ${profile.location}, Schweiz. Kontakt: ${profile.email}`,
      en: `${profile.fullName}, ${profile.location}, Switzerland. Contact: ${profile.email}`,
      es: `${profile.fullName}, ${profile.location}, Suiza. Contacto: ${profile.email}`,
      ca: `${profile.fullName}, ${profile.location}, Suïssa. Contacte: ${profile.email}`,
      it: `${profile.fullName}, ${profile.location}, Svizzera. Contatto: ${profile.email}`,
    },
  },
  {
    heading: { de: "Keine Cookies", en: "No cookies", es: "Sin cookies", ca: "Sense galetes", it: "Nessun cookie" },
    text: {
      de: "Diese Website setzt keine Cookies. Im Speicher deines Browsers bleiben deine Sprache, dein Hintergrundbild, die Position der Symbole und ob der Startbildschirm schon lief. Diese Daten verlassen dein Gerät nicht.",
      en: "This site sets no cookies. Your browser storage keeps your language, your wallpaper, the position of the icons and whether the boot screen already ran. This data never leaves your device.",
      es: "Esta web no usa cookies. El almacenamiento de tu navegador guarda tu idioma, tu fondo de pantalla, la posición de los iconos y si ya se mostró la pantalla de inicio. Estos datos no salen de tu dispositivo.",
      ca: "Aquest web no fa servir galetes. L'emmagatzematge del teu navegador desa el teu idioma, el fons de pantalla, la posició de les icones i si ja s'ha mostrat la pantalla d'inici. Aquestes dades no surten del teu dispositiu.",
      it: "Questo sito non usa cookie. La memoria del tuo browser conserva la lingua, lo sfondo, la posizione delle icone e se la schermata di avvio è già apparsa. Questi dati non lasciano il tuo dispositivo.",
    },
  },
  {
    heading: { de: "Hosting", en: "Hosting", es: "Alojamiento", ca: "Allotjament", it: "Hosting" },
    text: {
      de: "Die Website liegt auf GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch nötige Daten wie deine IP-Adresse, um die Seite auszuliefern.",
      en: "The site is hosted on GitHub Pages (GitHub Inc., USA). When you visit, GitHub processes technically necessary data such as your IP address to deliver the page.",
      es: "La web está alojada en GitHub Pages (GitHub Inc., EE. UU.). Al visitarla, GitHub trata datos técnicamente necesarios, como tu dirección IP, para servir la página.",
      ca: "El web està allotjat a GitHub Pages (GitHub Inc., EUA). Quan el visites, GitHub tracta dades tècnicament necessàries, com la teva adreça IP, per servir la pàgina.",
      it: "Il sito è ospitato su GitHub Pages (GitHub Inc., USA). Quando lo visiti, GitHub tratta i dati tecnicamente necessari, come il tuo indirizzo IP, per consegnare la pagina.",
    },
  },
  {
    heading: { de: "Wetter und Albumcover", en: "Weather and album covers", es: "Tiempo y portadas", ca: "Temps i portades", it: "Meteo e copertine" },
    text: {
      de: "Dein Browser lädt die Wettervorhersage direkt bei Open-Meteo und Albumcover von Apple (mzstatic.com). Diese Anbieter sehen dabei deine IP-Adresse.",
      en: "Your browser loads the weather forecast directly from Open-Meteo and album covers from Apple (mzstatic.com). These providers see your IP address when it does.",
      es: "Tu navegador carga la previsión del tiempo directamente de Open-Meteo y las portadas de los álbumes desde Apple (mzstatic.com). Estos proveedores ven tu dirección IP.",
      ca: "El teu navegador carrega la previsió del temps directament d'Open-Meteo i les portades dels àlbums des d'Apple (mzstatic.com). Aquests proveïdors veuen la teva adreça IP.",
      it: "Il tuo browser carica le previsioni del tempo direttamente da Open-Meteo e le copertine degli album da Apple (mzstatic.com). Questi fornitori vedono il tuo indirizzo IP.",
    },
  },
  {
    heading: { de: "Musik und Videos", en: "Music and videos", es: "Música y vídeos", ca: "Música i vídeos", it: "Musica e video" },
    text: {
      de: "Erst wenn du Play drückst oder ein Video öffnest, lädt die Seite YouTube im erweiterten Datenschutzmodus (Google, USA). Vorher wird YouTube nicht kontaktiert.",
      en: "Only when you press play or open a video does the page load YouTube in privacy enhanced mode (Google, USA). Before that, YouTube is not contacted.",
      es: "Solo cuando pulsas play o abres un vídeo, la página carga YouTube en modo de privacidad mejorada (Google, EE. UU.). Antes no se contacta con YouTube.",
      ca: "Només quan prems play o obres un vídeo, la pàgina carrega YouTube en mode de privadesa millorada (Google, EUA). Abans no es contacta amb YouTube.",
      it: "Solo quando premi play o apri un video, la pagina carica YouTube in modalità privacy avanzata (Google, USA). Prima YouTube non viene contattato.",
    },
  },
  ...(analyticsOn ? [statistics] : []),
  ...(analyticsOn && profile.analytics.returningVisitors ? [returningVisits] : []),
  {
    heading: { de: "Deine Rechte", en: "Your rights", es: "Tus derechos", ca: "Els teus drets", it: "I tuoi diritti" },
    text: {
      de: "Du kannst jederzeit Auskunft, Berichtigung oder Löschung verlangen. Schreib einfach eine E-Mail.",
      en: "You can ask for access, correction or deletion at any time. Just send an email.",
      es: "Puedes pedir acceso, rectificación o supresión en cualquier momento. Solo tienes que escribir un email.",
      ca: "Pots demanar accés, rectificació o supressió en qualsevol moment. Només cal que escriguis un correu.",
      it: "Puoi chiedere accesso, rettifica o cancellazione in qualsiasi momento. Basta scrivere un'email.",
    },
  },
];
