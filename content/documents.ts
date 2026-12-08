import type { Document } from "./types";
import { asset } from "@/lib/asset";

// Reference letters and certificates, shown as PDFs in Finder.
// Remove private details (birth date, private phone numbers or emails) before
// adding a file. The originals are in English. The overlay translates the
// letter in place, block by block, like Google Lens: box is [left, top, width,
// height] as fractions of the page; signatures stay as they are.
// TODO(sam): check every translation.
export const documents: Document[] = [
  {
    id: "reference-ef",
    title: {
      de: "Arbeitszeugnis EF Education First (EN)",
      en: "Reference letter EF Education First (EN)",
      es: "Carta de referencia EF Education First (EN)",
      ca: "Carta de referència EF Education First (EN)",
      it: "Lettera di referenza EF Education First (EN)",
    },
    issuer: "EF Education First International AG",
    date: "2025",
    folder: "references",
    file: asset("/sam/documents/reference-ef.pdf"),
    language: "en",
    overlay: [
      {
        box: [0.132, 0.159, 0.187, 0.019],
        text: {
          de: "Arbeitszeugnis",
          es: "Carta de referencia",
          ca: "Carta de referència",
          it: "Lettera di referenza",
        },
      },
      {
        box: [0.132, 0.183, 0.569, 0.02],
        text: {
          de: "Frau Samantha Dolores Conus Zambrano, spanische Staatsangehörige,",
          es: "La Sra. Samantha Dolores Conus Zambrano, de nacionalidad española,",
          ca: "La Sra. Samantha Dolores Conus Zambrano, de nacionalitat espanyola,",
          it: "La Sig.ra Samantha Dolores Conus Zambrano, cittadina spagnola,",
        },
      },
      {
        box: [0.132, 0.225, 0.783, 0.036],
        text: {
          de: "war vom 16. Februar 2024 bis zum 31. August 2025 als Software Engineer bei der EF Education First International AG, Selnaustrasse 30, 8001 Zürich, Schweiz, angestellt.",
          es: "trabajó como Software Engineer en EF Education First International AG, Selnaustrasse 30, 8001 Zúrich, Suiza, desde el 16 de febrero de 2024 hasta el 31 de agosto de 2025.",
          ca: "va treballar com a Software Engineer a EF Education First International AG, Selnaustrasse 30, 8001 Zuric, Suïssa, des del 16 de febrer de 2024 fins al 31 d'agost de 2025.",
          it: "è stata impiegata come Software Engineer presso EF Education First International AG, Selnaustrasse 30, 8001 Zurigo, Svizzera, dal 16 febbraio 2024 al 31 agosto 2025.",
        },
      },
      {
        box: [0.132, 0.267, 0.783, 0.055],
        text: {
          de: "EF ist weltweit führend in der internationalen Bildung. Unsere Mission ist es, die Welt durch Bildung zu öffnen. Bisher haben wir über 15 Millionen Menschen geholfen, eine Sprache zu lernen und die Welt zu entdecken. Wir haben fünfzehn Tochtergesellschaften und gemeinnützige Organisationen, Schulen und Büros in über 50 Ländern und beschäftigen über 52'000 Mitarbeitende und Lehrpersonen.",
          es: "EF es líder mundial en educación internacional. Nuestra misión es abrir el mundo a través de la educación y, hasta ahora, hemos ayudado a más de 15 millones de personas a aprender un idioma y descubrir el mundo. Tenemos quince filiales y organizaciones sin ánimo de lucro, escuelas y oficinas en más de 50 países, y empleamos a más de 52.000 personas entre personal y profesorado.",
          ca: "EF és líder mundial en educació internacional. La nostra missió és obrir el món a través de l'educació i, fins ara, hem ajudat més de 15 milions de persones a aprendre una llengua i descobrir el món. Tenim quinze filials i organitzacions sense ànim de lucre, escoles i oficines en més de 50 països, i hi treballen més de 52.000 persones entre personal i professorat.",
          it: "EF è leader mondiale nell'educazione internazionale. La nostra missione è aprire il mondo attraverso l'educazione e finora abbiamo aiutato oltre 15 milioni di persone a imparare una lingua e scoprire il mondo. Abbiamo quindici filiali e organizzazioni senza scopo di lucro, scuole e uffici in oltre 50 paesi e impieghiamo oltre 52'000 persone tra personale e insegnanti.",
        },
      },
      {
        box: [0.132, 0.329, 0.783, 0.022],
        text: {
          de: "Frau Conus Zambranos Aufgaben als Software Engineer in der Abteilung Education Travel (Tours) waren:",
          es: "Las funciones de la Sra. Conus Zambrano como Software Engineer en el departamento de Education Travel (Tours) fueron:",
          ca: "Les funcions de la Sra. Conus Zambrano com a Software Engineer al departament d'Education Travel (Tours) van ser:",
          it: "I compiti della Sig.ra Conus Zambrano come Software Engineer nel reparto Education Travel (Tours) erano:",
        },
      },
      {
        box: [0.155, 0.357, 0.76, 0.072],
        text: {
          de: "- Erweiterungen und Verbesserungen an bestehender Software und Architektur entwickeln\n- Kleine bis mittelgrosse Features selbständig umsetzen\n- Die Robustheit und Zuverlässigkeit der Codebasis erhöhen\n- Zu technischen Schätzungen und zur Dokumentation beitragen",
          es: "- Desarrollar ampliaciones y mejoras del software y la arquitectura existentes\n- Entregar de forma autónoma funcionalidades pequeñas y medianas\n- Aumentar la robustez y la fiabilidad del código\n- Contribuir a las estimaciones técnicas y a la documentación",
          ca: "- Desenvolupar ampliacions i millores del programari i l'arquitectura existents\n- Lliurar de manera autònoma funcionalitats petites i mitjanes\n- Augmentar la robustesa i la fiabilitat del codi\n- Contribuir a les estimacions tècniques i a la documentació",
          it: "- Sviluppare estensioni e miglioramenti del software e dell'architettura esistenti\n- Realizzare in autonomia funzionalità di piccole e medie dimensioni\n- Aumentare la robustezza e l'affidabilità del codice\n- Contribuire alle stime tecniche e alla documentazione",
        },
      },
      {
        box: [0.132, 0.442, 0.783, 0.054],
        text: {
          de: "Frau Conus Zambrano zeigte angemessene Fachkenntnisse und organisierte ihre Arbeit effektiv, um die Erwartungen zu erfüllen. Sie erledigte ihre Aufgaben zuverlässig und ging sie mit Hingabe und Engagement an. Sie trug stets zur Teamarbeit bei und pflegte eine sehr kooperative Haltung.",
          es: "La Sra. Conus Zambrano demostró unos conocimientos especializados adecuados y organizó su trabajo de forma eficaz para cumplir las expectativas. Cumplió sus responsabilidades con fiabilidad y abordó sus tareas con dedicación y compromiso. Contribuyó de forma constante al trabajo del equipo y mantuvo una actitud muy colaborativa.",
          ca: "La Sra. Conus Zambrano va demostrar uns coneixements especialitzats adequats i va organitzar la seva feina de manera eficaç per complir les expectatives. Va complir les seves responsabilitats amb fiabilitat i va abordar les tasques amb dedicació i compromís. Va contribuir de manera constant a la feina de l'equip i va mantenir una actitud molt col·laborativa.",
          it: "La Sig.ra Conus Zambrano ha dimostrato adeguate conoscenze specialistiche e ha organizzato il proprio lavoro in modo efficace per soddisfare le aspettative. Ha svolto le sue responsabilità in modo affidabile e ha affrontato i compiti con dedizione e impegno. Ha contribuito costantemente al lavoro di squadra e ha mantenuto un atteggiamento molto collaborativo.",
        },
      },
      {
        box: [0.132, 0.506, 0.783, 0.05],
        text: {
          de: "Wir haben Frau Conus Zambrano als motiviertes und engagiertes Teammitglied kennengelernt, das während der gesamten Anstellung positiv blieb. Sie ist eine kooperative, höfliche und zugängliche Kollegin, deren soziale Kompetenz und kollaborative Art von Kolleginnen, Kollegen und Vorgesetzten sehr geschätzt wurden.",
          es: "Hemos conocido a la Sra. Conus Zambrano como una persona motivada y comprometida que se mantuvo positiva durante toda su etapa con nosotros. Es una compañera cooperativa, cortés y accesible, cuya competencia social y actitud colaborativa fueron muy valoradas tanto por sus compañeros como por la dirección.",
          ca: "Hem conegut la Sra. Conus Zambrano com una persona motivada i compromesa que es va mantenir positiva durant tota la seva etapa amb nosaltres. És una companya cooperativa, cortesa i accessible, la competència social i l'actitud col·laborativa de la qual van ser molt valorades tant pels companys com per la direcció.",
          it: "Abbiamo conosciuto la Sig.ra Conus Zambrano come una persona motivata e impegnata, rimasta positiva per tutto il periodo di impiego. È una collega cooperativa, cortese e disponibile, la cui competenza sociale e il cui approccio collaborativo sono stati molto apprezzati sia dai colleghi sia dalla direzione.",
        },
      },
      {
        box: [0.132, 0.568, 0.783, 0.04],
        text: {
          de: "Vorgesetzte und Stakeholder konnten sich stets auf ihre gewissenhafte und kooperative Arbeitsweise verlassen. Ihr professionelles und höfliches Auftreten wurde im ganzen Team geschätzt und trug positiv zu den Projektergebnissen bei.",
          es: "La dirección y los stakeholders siempre pudieron confiar en su forma de trabajar concienzuda y colaborativa. Su conducta profesional y cortés fue apreciada en todo el equipo y contribuyó positivamente a los resultados de los proyectos.",
          ca: "La direcció i els stakeholders sempre van poder confiar en la seva manera de treballar conscienciosa i col·laborativa. La seva conducta professional i cortesa va ser apreciada en tot l'equip i va contribuir positivament als resultats dels projectes.",
          it: "La direzione e gli stakeholder hanno sempre potuto contare sul suo modo di lavorare coscienzioso e collaborativo. Il suo comportamento professionale e cortese è stato apprezzato in tutto il team e ha contribuito positivamente ai risultati dei progetti.",
        },
      },
      {
        box: [0.132, 0.614, 0.783, 0.042],
        text: {
          de: "Per 31. August 2025 verlässt Frau Conus Zambrano die EF Education First International AG. Wir danken ihr für ihren Beitrag und wünschen ihr beruflich und privat alles Gute.",
          es: "A 31 de agosto de 2025, la Sra. Conus Zambrano deja EF Education First International AG. Queremos aprovechar esta ocasión para agradecerle sus contribuciones y le deseamos mucho éxito en su futuro profesional y personal.",
          ca: "A 31 d'agost de 2025, la Sra. Conus Zambrano deixa EF Education First International AG. Volem aprofitar l'ocasió per agrair-li les seves contribucions i li desitgem molt d'èxit en el seu futur professional i personal.",
          it: "Al 31 agosto 2025 la Sig.ra Conus Zambrano lascia EF Education First International AG. Cogliamo l'occasione per ringraziarla del suo contributo e le auguriamo ogni successo per il suo futuro professionale e personale.",
        },
      },
      {
        box: [0.132, 0.662, 0.293, 0.02],
        text: {
          de: "Zürich, 31. August 2025",
          es: "Zúrich, 31 de agosto de 2025",
          ca: "Zuric, 31 d'agost de 2025",
          it: "Zurigo, 31 agosto 2025",
        },
      },
    ],
  },
  {
    id: "reference-ef-engineering-lead",
    title: {
      de: "Empfehlung des Engineering Lead, EF (EN)",
      en: "Recommendation from the Engineering Lead, EF (EN)",
      es: "Recomendación del Engineering Lead, EF (EN)",
      ca: "Recomanació de l'Engineering Lead, EF (EN)",
      it: "Raccomandazione dell'Engineering Lead, EF (EN)",
    },
    issuer: "Brian Brennan, EF Education First",
    date: "2025",
    folder: "references",
    file: asset("/sam/documents/reference-ef-engineering-lead.pdf"),
    language: "en",
    overlay: [
      {
        box: [0.116, 0.263, 0.2, 0.022],
        text: {
          de: "28. Mai 2025",
          es: "28 de mayo de 2025",
          ca: "28 de maig de 2025",
          it: "28 maggio 2025",
        },
      },
      {
        box: [0.116, 0.314, 0.33, 0.023],
        text: {
          de: "Sehr geehrte Damen und Herren",
          es: "A quien corresponda:",
          ca: "A qui correspongui:",
          it: "A chi di competenza,",
        },
      },
      {
        box: [0.116, 0.365, 0.767, 0.215],
        text: {
          de: "Ich hatte das Privileg, über ein Jahr lang mit Samantha zusammenzuarbeiten, in dieser Zeit als ihr Engineering Lead. Samantha stürzt sich mit Eifer direkt in Probleme und hilft, Lösungen zu finden. Ob bei der Arbeit mit unseren neuen GraphQL- und Node-APIs oder beim Debuggen von Problemen in unseren alten .NET-Systemen, Samantha zeigte stets echte Begeisterung für ihre Arbeit. Samantha bewies ausserdem grosse Flexibilität, indem sie in einem für sie völlig neuen Tech-Stack (TypeScript) arbeitete. Ob beim Abschliessen von Tickets, beim Brainstorming oder bei neuen Herausforderungen, Samantha hat sich stets als Teamplayerin erwiesen, und die Zusammenarbeit mit ihr war eine Freude.",
          es: "Tuve el privilegio de trabajar con Samantha durante más de un año, como su Engineering Lead durante ese tiempo. Samantha se lanza con ganas a los problemas y ayuda a encontrar soluciones. Ya fuera trabajando con nuestras nuevas API de GraphQL y Node o depurando problemas en nuestros sistemas .NET heredados, Samantha siempre mostró un entusiasmo genuino por su trabajo. Samantha también demostró una enorme flexibilidad al trabajar con un stack tecnológico completamente nuevo para ella (TypeScript). Ya fuera completando tickets, aportando ideas o asumiendo nuevos retos, Samantha siempre actuó como parte del equipo y fue un placer trabajar con ella.",
          ca: "Vaig tenir el privilegi de treballar amb la Samantha durant més d'un any, com el seu Engineering Lead durant aquell temps. La Samantha es llança amb ganes als problemes i ajuda a trobar solucions. Tant si treballava amb les nostres noves API de GraphQL i Node com si depurava problemes als nostres sistemes .NET heretats, la Samantha sempre va mostrar un entusiasme genuí per la seva feina. La Samantha també va demostrar una gran flexibilitat treballant amb un stack tecnològic completament nou per a ella (TypeScript). Tant si completava tiquets, aportava idees o assumia nous reptes, la Samantha sempre va actuar com a part de l'equip i va ser un plaer treballar amb ella.",
          it: "ho avuto il privilegio di lavorare con Samantha per oltre un anno, come suo Engineering Lead in quel periodo. Samantha si getta con entusiasmo nei problemi e aiuta a trovare soluzioni. Che si trattasse di lavorare con le nostre nuove API GraphQL e Node o di fare debugging nei nostri sistemi .NET legacy, Samantha ha sempre mostrato un entusiasmo sincero per il suo lavoro. Samantha ha anche dimostrato un'enorme flessibilità lavorando con uno stack tecnologico per lei completamente nuovo (TypeScript). Che si trattasse di completare ticket, proporre idee o affrontare nuove sfide, Samantha ha sempre agito da vera componente del team ed è stato un piacere lavorare con lei.",
        },
      },
      {
        box: [0.116, 0.61, 0.2, 0.023],
        text: {
          de: "Freundliche Grüsse",
          es: "Saludos cordiales,",
          ca: "Salutacions cordials,",
          it: "Cordiali saluti,",
        },
      },
    ],
  },
  {
    id: "reference-ntt-data",
    title: {
      de: "Empfehlung NTT Data (EN)",
      en: "Recommendation NTT Data (EN)",
      es: "Recomendación NTT Data (EN)",
      ca: "Recomanació NTT Data (EN)",
      it: "Raccomandazione NTT Data (EN)",
    },
    issuer: "Bernardo Santos Madruga, NTT Data",
    date: "2022",
    folder: "references",
    file: asset("/sam/documents/reference-ntt-data.pdf"),
    language: "en",
    overlay: [
      {
        box: [0.6, 0.132, 0.258, 0.021],
        align: "right",
        text: {
          de: "28. November 2022",
          es: "28 de noviembre de 2022",
          ca: "28 de novembre de 2022",
          it: "28 novembre 2022",
        },
      },
      {
        box: [0.143, 0.335, 0.3, 0.021],
        text: {
          de: "Sehr geehrte Damen und Herren",
          es: "A quien corresponda:",
          ca: "A qui correspongui:",
          it: "A chi di competenza,",
        },
      },
      {
        box: [0.143, 0.367, 0.715, 0.052],
        text: {
          de: "Ich war von Juni 2021 bis November 2022 Samanthas Vorgesetzter bei NTT Data. Sie hat ein technisches Profil als .NET Software Developer. Sie arbeitet seit 17 Monaten bei uns, und ihre Leistung und Entwicklung waren hervorragend.",
          es: "He sido el responsable de Samantha en NTT Data desde junio de 2021 hasta noviembre de 2022. Tiene un perfil técnico de .NET Software Developer. Lleva 17 meses trabajando con nosotros y su rendimiento y su evolución han sido excelentes.",
          ca: "He estat el responsable de la Samantha a NTT Data des del juny de 2021 fins al novembre de 2022. Té un perfil tècnic de .NET Software Developer. Fa 17 mesos que treballa amb nosaltres i el seu rendiment i la seva evolució han estat excel·lents.",
          it: "sono stato il responsabile di Samantha in NTT Data da giugno 2021 a novembre 2022. Ha un profilo tecnico da .NET Software Developer. Lavora con noi da 17 mesi e le sue prestazioni e la sua crescita sono state eccellenti.",
        },
      },
      {
        box: [0.143, 0.43, 0.715, 0.1],
        text: {
          de: "Während ihrer Anstellung hatte Samantha die Aufgabe, Softwarelösungen zu entwickeln. Sie hat bei jedem Projekt hervorragende Arbeit geleistet und all unsere Erwartungen übertroffen. In der Zeit, in der ich sie kenne, war Samantha stets in der Lage, die ihr übertragenen Aufgaben in die Hand zu nehmen und vollumfänglich umzusetzen. Samantha hat eine lösungsorientierte Haltung. Deshalb bin ich überzeugt, dass sie jede Herausforderung meistern kann, und ich glaube, dass Sie mit ihrer Arbeit äusserst zufrieden sein werden, falls Sie sich für sie entscheiden.",
          es: "Durante su etapa con nosotros, Samantha se encargó de desarrollar soluciones de software, hizo un trabajo excelente en cada proyecto y superó todas nuestras expectativas. En el tiempo que la conozco, Samantha siempre ha sido capaz de hacerse cargo de las tareas asignadas y llevarlas a cabo al máximo. Samantha tiene una actitud resolutiva, por lo que estoy seguro de que puede afrontar cualquier reto que le planteen, y creo que quedarían muy satisfechos con su trabajo si deciden contratarla.",
          ca: "Durant la seva etapa amb nosaltres, la Samantha s'encarregava de desenvolupar solucions de programari, va fer una feina excel·lent en cada projecte i va superar totes les nostres expectatives. En el temps que la conec, la Samantha sempre ha estat capaç de fer-se càrrec de les tasques assignades i dur-les a terme al màxim. La Samantha té una actitud resolutiva, de manera que estic segur que pot afrontar qualsevol repte que li plantegin, i crec que quedarien molt satisfets amb la seva feina si decideixen contractar-la.",
          it: "Durante il suo impiego, Samantha si è occupata di sviluppare soluzioni software, ha svolto un lavoro eccellente in ogni progetto e ha superato ogni nostra aspettativa. Da quando la conosco, Samantha è sempre stata in grado di prendere in mano i compiti assegnati e portarli a termine al meglio. Samantha ha un atteggiamento orientato alla soluzione dei problemi, per cui sono certo che possa affrontare qualsiasi sfida le venga proposta, e credo che sareste estremamente soddisfatti del suo lavoro se decideste di assumerla.",
        },
      },
      {
        box: [0.143, 0.542, 0.715, 0.037],
        text: {
          de: "Ich empfehle Samantha als Mitarbeiterin in Ihrem Unternehmen wärmstens. Sie wäre für jede Organisation ein grosser Gewinn. Bei weiteren Fragen stehe ich Ihnen gerne zur Verfügung.",
          es: "Recomiendo encarecidamente a Samantha como empleada en su empresa. Sería un gran activo para cualquier organización. No duden en ponerse en contacto conmigo si tienen cualquier pregunta.",
          ca: "Recomano molt la Samantha com a empleada a la seva empresa. Seria un gran actiu per a qualsevol organització. No dubtin a posar-se en contacte amb mi si tenen qualsevol pregunta.",
          it: "Raccomando vivamente Samantha come dipendente della vostra azienda. Sarebbe una risorsa preziosa per qualsiasi organizzazione. Non esitate a contattarmi per qualsiasi domanda.",
        },
      },
      {
        box: [0.143, 0.589, 0.2, 0.021],
        text: {
          de: "Freundliche Grüsse",
          es: "Saludos cordiales,",
          ca: "Salutacions cordials,",
          it: "Cordiali saluti,",
        },
      },
    ],
  },
];
