import type { Document } from "./types";

// Reference letters and certificates, shown as PDFs in Finder.
// Remove private details (birth date, private phone numbers or emails) before
// adding a file. The originals are in English; the translations are ours and
// are shown as unofficial. TODO(sam): check every translation.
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
    // The birth date is removed from the scan.
    file: "/sam/documents/reference-ef.pdf",
    language: "en",
    translation: {
      de: `**Arbeitszeugnis**

Frau Samantha Dolores Conus Zambrano, spanische Staatsangehörige,

war vom 16. Februar 2024 bis zum 31. August 2025 als Software Engineer bei der EF Education First International AG, Selnaustrasse 30, 8001 Zürich, Schweiz, angestellt.

EF ist weltweit führend in der internationalen Bildung. Unsere Mission ist es, die Welt durch Bildung zu öffnen. Bisher haben wir über 15 Millionen Menschen geholfen, eine Sprache zu lernen und die Welt zu entdecken. Wir haben fünfzehn Tochtergesellschaften und gemeinnützige Organisationen, Schulen und Büros in über 50 Ländern und beschäftigen über 52'000 Mitarbeitende und Lehrpersonen.

Frau Conus Zambranos Aufgaben als Software Engineer in der Abteilung Education Travel (Tours) waren:

- Erweiterungen und Verbesserungen an bestehender Software und Architektur entwickeln
- Kleine bis mittelgrosse Features selbständig umsetzen
- Die Robustheit und Zuverlässigkeit der Codebasis erhöhen
- Zu technischen Schätzungen und zur Dokumentation beitragen

Frau Conus Zambrano zeigte angemessene Fachkenntnisse und organisierte ihre Arbeit effektiv, um die Erwartungen zu erfüllen. Sie erledigte ihre Aufgaben zuverlässig und ging sie mit Hingabe und Engagement an. Sie trug stets zur Teamarbeit bei und pflegte eine sehr kooperative Haltung.

Wir haben Frau Conus Zambrano als motiviertes und engagiertes Teammitglied kennengelernt, das während der gesamten Anstellung positiv blieb. Sie ist eine kooperative, höfliche und zugängliche Kollegin, deren soziale Kompetenz und kollaborative Art von Kolleginnen, Kollegen und Vorgesetzten sehr geschätzt wurden.

Vorgesetzte und Stakeholder konnten sich stets auf ihre gewissenhafte und kooperative Arbeitsweise verlassen. Ihr professionelles und höfliches Auftreten wurde im ganzen Team geschätzt und trug positiv zu den Projektergebnissen bei.

Per 31. August 2025 verlässt Frau Conus Zambrano die EF Education First International AG. Wir danken ihr für ihren Beitrag und wünschen ihr beruflich und privat alles Gute.

Zürich, 31. August 2025

EF Education First International AG

Thomas Portal, Head of Engineering
Piero Bocale, Payroll Director, Global Process Owner`,
      es: `**Carta de referencia**

La Sra. Samantha Dolores Conus Zambrano, de nacionalidad española,

trabajó como Software Engineer en EF Education First International AG, Selnaustrasse 30, 8001 Zúrich, Suiza, desde el 16 de febrero de 2024 hasta el 31 de agosto de 2025.

EF es líder mundial en educación internacional. Nuestra misión es abrir el mundo a través de la educación y, hasta ahora, hemos ayudado a más de 15 millones de personas a aprender un idioma y descubrir el mundo. Tenemos quince filiales y organizaciones sin ánimo de lucro, escuelas y oficinas en más de 50 países, y empleamos a más de 52.000 personas entre personal y profesorado.

Las funciones de la Sra. Conus Zambrano como Software Engineer en el departamento de Education Travel (Tours) fueron:

- Desarrollar ampliaciones y mejoras del software y la arquitectura existentes
- Entregar de forma autónoma funcionalidades pequeñas y medianas
- Aumentar la robustez y la fiabilidad del código
- Contribuir a las estimaciones técnicas y a la documentación

La Sra. Conus Zambrano demostró unos conocimientos especializados adecuados y organizó su trabajo de forma eficaz para cumplir las expectativas. Cumplió sus responsabilidades con fiabilidad y abordó sus tareas con dedicación y compromiso. Contribuyó de forma constante al trabajo del equipo y mantuvo una actitud muy colaborativa.

Hemos conocido a la Sra. Conus Zambrano como una persona motivada y comprometida que se mantuvo positiva durante toda su etapa con nosotros. Es una compañera cooperativa, cortés y accesible, cuya competencia social y actitud colaborativa fueron muy valoradas tanto por sus compañeros como por la dirección.

La dirección y los stakeholders siempre pudieron confiar en su forma de trabajar concienzuda y colaborativa. Su conducta profesional y cortés fue apreciada en todo el equipo y contribuyó positivamente a los resultados de los proyectos.

A 31 de agosto de 2025, la Sra. Conus Zambrano deja EF Education First International AG. Queremos aprovechar esta ocasión para agradecerle sus contribuciones y le deseamos mucho éxito en su futuro profesional y personal.

Zúrich, 31 de agosto de 2025

EF Education First International AG

Thomas Portal, Head of Engineering
Piero Bocale, Payroll Director, Global Process Owner`,
      ca: `**Carta de referència**

La Sra. Samantha Dolores Conus Zambrano, de nacionalitat espanyola,

va treballar com a Software Engineer a EF Education First International AG, Selnaustrasse 30, 8001 Zuric, Suïssa, des del 16 de febrer de 2024 fins al 31 d'agost de 2025.

EF és líder mundial en educació internacional. La nostra missió és obrir el món a través de l'educació i, fins ara, hem ajudat més de 15 milions de persones a aprendre una llengua i descobrir el món. Tenim quinze filials i organitzacions sense ànim de lucre, escoles i oficines en més de 50 països, i hi treballen més de 52.000 persones entre personal i professorat.

Les funcions de la Sra. Conus Zambrano com a Software Engineer al departament d'Education Travel (Tours) van ser:

- Desenvolupar ampliacions i millores del programari i l'arquitectura existents
- Lliurar de manera autònoma funcionalitats petites i mitjanes
- Augmentar la robustesa i la fiabilitat del codi
- Contribuir a les estimacions tècniques i a la documentació

La Sra. Conus Zambrano va demostrar uns coneixements especialitzats adequats i va organitzar la seva feina de manera eficaç per complir les expectatives. Va complir les seves responsabilitats amb fiabilitat i va abordar les tasques amb dedicació i compromís. Va contribuir de manera constant a la feina de l'equip i va mantenir una actitud molt col·laborativa.

Hem conegut la Sra. Conus Zambrano com una persona motivada i compromesa que es va mantenir positiva durant tota la seva etapa amb nosaltres. És una companya cooperativa, cortesa i accessible, la competència social i l'actitud col·laborativa de la qual van ser molt valorades tant pels companys com per la direcció.

La direcció i els stakeholders sempre van poder confiar en la seva manera de treballar conscienciosa i col·laborativa. La seva conducta professional i cortesa va ser apreciada en tot l'equip i va contribuir positivament als resultats dels projectes.

A 31 d'agost de 2025, la Sra. Conus Zambrano deixa EF Education First International AG. Volem aprofitar l'ocasió per agrair-li les seves contribucions i li desitgem molt d'èxit en el seu futur professional i personal.

Zuric, 31 d'agost de 2025

EF Education First International AG

Thomas Portal, Head of Engineering
Piero Bocale, Payroll Director, Global Process Owner`,
      it: `**Lettera di referenza**

La Sig.ra Samantha Dolores Conus Zambrano, cittadina spagnola,

è stata impiegata come Software Engineer presso EF Education First International AG, Selnaustrasse 30, 8001 Zurigo, Svizzera, dal 16 febbraio 2024 al 31 agosto 2025.

EF è leader mondiale nell'educazione internazionale. La nostra missione è aprire il mondo attraverso l'educazione e finora abbiamo aiutato oltre 15 milioni di persone a imparare una lingua e scoprire il mondo. Abbiamo quindici filiali e organizzazioni senza scopo di lucro, scuole e uffici in oltre 50 paesi e impieghiamo oltre 52'000 persone tra personale e insegnanti.

I compiti della Sig.ra Conus Zambrano come Software Engineer nel reparto Education Travel (Tours) erano:

- Sviluppare estensioni e miglioramenti del software e dell'architettura esistenti
- Realizzare in autonomia funzionalità di piccole e medie dimensioni
- Aumentare la robustezza e l'affidabilità del codice
- Contribuire alle stime tecniche e alla documentazione

La Sig.ra Conus Zambrano ha dimostrato adeguate conoscenze specialistiche e ha organizzato il proprio lavoro in modo efficace per soddisfare le aspettative. Ha svolto le sue responsabilità in modo affidabile e ha affrontato i compiti con dedizione e impegno. Ha contribuito costantemente al lavoro di squadra e ha mantenuto un atteggiamento molto collaborativo.

Abbiamo conosciuto la Sig.ra Conus Zambrano come una persona motivata e impegnata, rimasta positiva per tutto il periodo di impiego. È una collega cooperativa, cortese e disponibile, la cui competenza sociale e il cui approccio collaborativo sono stati molto apprezzati sia dai colleghi sia dalla direzione.

La direzione e gli stakeholder hanno sempre potuto contare sul suo modo di lavorare coscienzioso e collaborativo. Il suo comportamento professionale e cortese è stato apprezzato in tutto il team e ha contribuito positivamente ai risultati dei progetti.

Al 31 agosto 2025 la Sig.ra Conus Zambrano lascia EF Education First International AG. Cogliamo l'occasione per ringraziarla del suo contributo e le auguriamo ogni successo per il suo futuro professionale e personale.

Zurigo, 31 agosto 2025

EF Education First International AG

Thomas Portal, Head of Engineering
Piero Bocale, Payroll Director, Global Process Owner`,
    },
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
    file: "/sam/documents/reference-ef-engineering-lead.pdf",
    language: "en",
    translation: {
      de: `28. Mai 2025

Sehr geehrte Damen und Herren

Ich hatte das Privileg, über ein Jahr lang mit Samantha zusammenzuarbeiten, in dieser Zeit als ihr Engineering Lead. Samantha stürzt sich mit Eifer direkt in Probleme und hilft, Lösungen zu finden. Ob bei der Arbeit mit unseren neuen GraphQL- und Node-APIs oder beim Debuggen von Problemen in unseren alten .NET-Systemen, Samantha zeigte stets echte Begeisterung für ihre Arbeit. Samantha bewies ausserdem grosse Flexibilität, indem sie in einem für sie völlig neuen Tech-Stack (TypeScript) arbeitete. Ob beim Abschliessen von Tickets, beim Brainstorming oder bei neuen Herausforderungen, Samantha hat sich stets als Teamplayerin erwiesen, und die Zusammenarbeit mit ihr war eine Freude.

Freundliche Grüsse

Brian Brennan
Staff Software Engineer, EF Education First, Land Operations Teams, Tour Digital Solutions`,
      es: `28 de mayo de 2025

A quien corresponda:

Tuve el privilegio de trabajar con Samantha durante más de un año, como su Engineering Lead durante ese tiempo. Samantha se lanza con ganas a los problemas y ayuda a encontrar soluciones. Ya fuera trabajando con nuestras nuevas API de GraphQL y Node o depurando problemas en nuestros sistemas .NET heredados, Samantha siempre mostró un entusiasmo genuino por su trabajo. Samantha también demostró una enorme flexibilidad al trabajar con un stack tecnológico completamente nuevo para ella (TypeScript). Ya fuera completando tickets, aportando ideas o asumiendo nuevos retos, Samantha siempre actuó como parte del equipo y fue un placer trabajar con ella.

Saludos cordiales,

Brian Brennan
Staff Software Engineer, EF Education First, Land Operations Teams, Tour Digital Solutions`,
      ca: `28 de maig de 2025

A qui correspongui:

Vaig tenir el privilegi de treballar amb la Samantha durant més d'un any, com el seu Engineering Lead durant aquell temps. La Samantha es llança amb ganes als problemes i ajuda a trobar solucions. Tant si treballava amb les nostres noves API de GraphQL i Node com si depurava problemes als nostres sistemes .NET heretats, la Samantha sempre va mostrar un entusiasme genuí per la seva feina. La Samantha també va demostrar una gran flexibilitat treballant amb un stack tecnològic completament nou per a ella (TypeScript). Tant si completava tiquets, aportava idees o assumia nous reptes, la Samantha sempre va actuar com a part de l'equip i va ser un plaer treballar amb ella.

Salutacions cordials,

Brian Brennan
Staff Software Engineer, EF Education First, Land Operations Teams, Tour Digital Solutions`,
      it: `28 maggio 2025

A chi di competenza,

ho avuto il privilegio di lavorare con Samantha per oltre un anno, come suo Engineering Lead in quel periodo. Samantha si getta con entusiasmo nei problemi e aiuta a trovare soluzioni. Che si trattasse di lavorare con le nostre nuove API GraphQL e Node o di fare debugging nei nostri sistemi .NET legacy, Samantha ha sempre mostrato un entusiasmo sincero per il suo lavoro. Samantha ha anche dimostrato un'enorme flessibilità lavorando con uno stack tecnologico per lei completamente nuovo (TypeScript). Che si trattasse di completare ticket, proporre idee o affrontare nuove sfide, Samantha ha sempre agito da vera componente del team ed è stato un piacere lavorare con lei.

Cordiali saluti,

Brian Brennan
Staff Software Engineer, EF Education First, Land Operations Teams, Tour Digital Solutions`,
    },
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
    file: "/sam/documents/reference-ntt-data.pdf",
    language: "en",
    translation: {
      de: `28. November 2022

Sehr geehrte Damen und Herren

Ich war von Juni 2021 bis November 2022 Samanthas Vorgesetzter bei NTT Data. Sie hat ein technisches Profil als .NET Software Developer. Sie arbeitet seit 17 Monaten bei uns, und ihre Leistung und Entwicklung waren hervorragend.

Während ihrer Anstellung hatte Samantha die Aufgabe, Softwarelösungen zu entwickeln. Sie hat bei jedem Projekt hervorragende Arbeit geleistet und all unsere Erwartungen übertroffen. In der Zeit, in der ich sie kenne, war Samantha stets in der Lage, die ihr übertragenen Aufgaben in die Hand zu nehmen und vollumfänglich umzusetzen. Samantha hat eine lösungsorientierte Haltung. Deshalb bin ich überzeugt, dass sie jede Herausforderung meistern kann, und ich glaube, dass Sie mit ihrer Arbeit äusserst zufrieden sein werden, falls Sie sich für sie entscheiden.

Ich empfehle Samantha als Mitarbeiterin in Ihrem Unternehmen wärmstens. Sie wäre für jede Organisation ein grosser Gewinn. Bei weiteren Fragen stehe ich Ihnen gerne zur Verfügung.

Freundliche Grüsse

Bernardo Santos Madruga
Application Management & Testing Manager, NTT Data, Barcelona`,
      es: `28 de noviembre de 2022

A quien corresponda:

He sido el responsable de Samantha en NTT Data desde junio de 2021 hasta noviembre de 2022. Tiene un perfil técnico de .NET Software Developer. Lleva 17 meses trabajando con nosotros y su rendimiento y su evolución han sido excelentes.

Durante su etapa con nosotros, Samantha se encargó de desarrollar soluciones de software, hizo un trabajo excelente en cada proyecto y superó todas nuestras expectativas. En el tiempo que la conozco, Samantha siempre ha sido capaz de hacerse cargo de las tareas asignadas y llevarlas a cabo al máximo. Samantha tiene una actitud resolutiva, por lo que estoy seguro de que puede afrontar cualquier reto que le planteen, y creo que quedarían muy satisfechos con su trabajo si deciden contratarla.

Recomiendo encarecidamente a Samantha como empleada en su empresa. Sería un gran activo para cualquier organización. No duden en ponerse en contacto conmigo si tienen cualquier pregunta.

Saludos cordiales,

Bernardo Santos Madruga
Application Management & Testing Manager, NTT Data, Barcelona`,
      ca: `28 de novembre de 2022

A qui correspongui:

He estat el responsable de la Samantha a NTT Data des del juny de 2021 fins al novembre de 2022. Té un perfil tècnic de .NET Software Developer. Fa 17 mesos que treballa amb nosaltres i el seu rendiment i la seva evolució han estat excel·lents.

Durant la seva etapa amb nosaltres, la Samantha s'encarregava de desenvolupar solucions de programari, va fer una feina excel·lent en cada projecte i va superar totes les nostres expectatives. En el temps que la conec, la Samantha sempre ha estat capaç de fer-se càrrec de les tasques assignades i dur-les a terme al màxim. La Samantha té una actitud resolutiva, de manera que estic segur que pot afrontar qualsevol repte que li plantegin, i crec que quedarien molt satisfets amb la seva feina si decideixen contractar-la.

Recomano molt la Samantha com a empleada a la seva empresa. Seria un gran actiu per a qualsevol organització. No dubtin a posar-se en contacte amb mi si tenen qualsevol pregunta.

Salutacions cordials,

Bernardo Santos Madruga
Application Management & Testing Manager, NTT Data, Barcelona`,
      it: `28 novembre 2022

A chi di competenza,

sono stato il responsabile di Samantha in NTT Data da giugno 2021 a novembre 2022. Ha un profilo tecnico da .NET Software Developer. Lavora con noi da 17 mesi e le sue prestazioni e la sua crescita sono state eccellenti.

Durante il suo impiego, Samantha si è occupata di sviluppare soluzioni software, ha svolto un lavoro eccellente in ogni progetto e ha superato ogni nostra aspettativa. Da quando la conosco, Samantha è sempre stata in grado di prendere in mano i compiti assegnati e portarli a termine al meglio. Samantha ha un atteggiamento orientato alla soluzione dei problemi, per cui sono certo che possa affrontare qualsiasi sfida le venga proposta, e credo che sareste estremamente soddisfatti del suo lavoro se decideste di assumerla.

Raccomando vivamente Samantha come dipendente della vostra azienda. Sarebbe una risorsa preziosa per qualsiasi organizzazione. Non esitate a contattarmi per qualsiasi domanda.

Cordiali saluti,

Bernardo Santos Madruga
Application Management & Testing Manager, NTT Data, Barcellona`,
    },
  },
];
