import { LangCode } from '../utils/seoConfig';

export interface CatalogAndTrustCopy {
  backToCatalog: string;

  // Step-by-step & practical examples (editorial depth)
  guideStepsTitle: string;
  guideSteps: Array<{ title: string; body: string }>;
  guideExamplesTitle: string;
  guideExamples: Array<{ title: string; body: string }>;

  // Related tools block
  relatedTitle: string;
  relatedSubtitle: string;
  openToolLabel: string;
  relGridSplitDesc: string;
  relCaseTrailDesc: string;
  relFollowAuditDesc: string;
  relRoofSolarDesc: string;

  // Trust & Legal sections (visible in initial DOM)
  trustKicker: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  privacyTitle: string;
  privacyBody: string;
  privacyExternalLabel: string;
  cookiesTitle: string;
  cookiesBody: string;
  legalTitle: string;
  legalBody: string;
  contactTitle: string;
  contactBody: string;

  // Footer links
  footerCatalog: string;
  footerPrivacy: string;
  footerCookies: string;
  footerLegal: string;
  footerContact: string;
  footerAbout: string;

  // Conditional banner copy
  bannerTitle: string;
  bannerBody: string;
  bannerAccept: string;
  bannerReject: string;
}

const EN_COPY: CatalogAndTrustCopy = {
  backToCatalog: '← bastelar.com',

  guideStepsTitle: 'Step-by-Step Year-End Check Workflow',
  guideSteps: [
    {
      title: '1. Set income and filing basis',
      body: 'Enter gross annual income, select your payroll Steuerklasse (I–VI), and choose Einzelveranlagung or Zusammenveranlagung. This establishes the baseline tariff and marginal relief rate.',
    },
    {
      title: '2. Compare Werbungskosten vs. Pauschbetrag',
      body: 'Add already incurred work-related expenses plus planned pre-December 31 purchases. Only amounts above the editable Pauschbetrag reduce taxable income euro-for-euro.',
    },
    {
      title: '3. Audit Verlustverrechnung and Altersvorsorge',
      body: 'Separate individual equity gains/losses from fund, dividend, or interest results under § 20 Abs. 6 EStG, review remaining Sparer-Pauschbetrag headroom, and test an Altersvorsorge top-up before bank cut-off.',
    },
  ],
  guideExamplesTitle: 'Practical Year-End Scenarios (Illustrative Examples)',
  guideExamples: [
    {
      title: 'Crossing the €1,230 Werbungskosten threshold',
      body: 'With €78,000 gross income and €1,850 accumulated expenses, an employee already beats the €1,230 Pauschbetrag by €620. Paying a €600 eligible work-equipment invoice before the bank cut-off pushes total expenses to €2,450 and trims taxable income by an extra €600.',
    },
    {
      title: 'Equity loss bucket separation (§ 20 Abs. 6 EStG)',
      body: 'A -€3,200 realized loss on individual shares cannot offset +€2,100 in ETF or dividend distributions. Even after applying a €1,000 Sparer-Pauschbetrag, €1,100 of the non-equity gain remains taxable while the €3,200 equity loss carries forward until future equity gains appear.',
    },
    {
      title: 'Altersvorsorge top-up before December 31',
      body: 'At €92,000 single income (estimated 42% marginal rate), a €3,600 qualifying retirement transfer executed before the bank cut-off generates roughly €1,512 in modeled tax relief, lowering the net cash outflow to €2,088.',
    },
  ],

  relatedTitle: 'Related Tools in bastelar.com',
  relatedSubtitle: 'Practical browser-local guides, simulators, and comparison sheets from the Bastelar catalog.',
  openToolLabel: 'Open tool',
  relGridSplitDesc: 'Structured grid organizer and cost-splitting comparison utility running locally in your browser.',
  relCaseTrailDesc: 'Timeline checklist and dossier organization guide for keeping supporting records ready.',
  relFollowAuditDesc: 'Clear review sheet and audit checklist to track open action items and follow-up dates.',
  relRoofSolarDesc: 'Deterministic residential photovoltaic self-consumption and storage payback simulator.',

  trustKicker: 'Transparency & Legal Information',
  aboutTitle: 'About bastelar.com',
  aboutP1:
    'bastelar.com (operated by Bastelar Digital) publishes focused, browser-local guides, comparison tables, and decision simulators designed to clarify complex everyday finance, administrative, and technical workflows without unnecessary bloat or account sign-ups.',
  aboutP2:
    'Every tool follows a practical verification workflow anchored in documented rules, transparent editable thresholds, and clear side-by-side scenarios so readers can inspect the math directly and export clean records to CSV, JSON, or A4 print.',
  aboutP3:
    'Methodological note: DeJahresCue is an orientative educational simulator executing entirely inside your browser. It does not upload personal data to any server and does not constitute binding legal or tax advice. Always confirm individual filings with a qualified Steuerberater.',
  privacyTitle: 'Privacy Policy',
  privacyBody:
    'DeJahresCue runs 100% client-side with zero server uploads, no user accounts, no active advertising scripts, and no third-party tracking cookies. Never enter Steuer-ID, Steuernummer, real names, street addresses, or IBAN numbers. Any scenarios or notes remain solely in your browser memory or localStorage unless you export or share a link yourself.',
  privacyExternalLabel: 'Read full bastelar.com Privacy Policy',
  cookiesTitle: 'Cookies & Local Storage Policy',
  cookiesBody:
    'This site does not set advertising or analytics cookies. It only uses strictly technical browser localStorage keys (dejahrescue_state_v1 for your saved scenario inputs and notes, and dejahrescue_lang_v1 for your selected interface language). You can clear both at any time using the Reset button or your browser settings.',
  legalTitle: 'Legal Notice',
  legalBody:
    'Publisher: Bastelar Digital · Official catalog: https://bastelar.com/ · Tool canonical URL: https://bastelar.com/de/dejahrescue/. Informational and educational utility for exploring German year-end tax rules; all statutory thresholds remain editable and subject to legislative updates.',
  contactTitle: 'Contact & Privacy Rights',
  contactBody:
    'For support, technical feedback, content corrections, or privacy/GDPR inquiries (access, rectification, erasure), contact the editorial and technical team directly:',

  footerCatalog: 'bastelar.com',
  footerPrivacy: 'Privacy Policy',
  footerCookies: 'Cookies & Local Storage',
  footerLegal: 'Legal Notice',
  footerContact: 'Contact',
  footerAbout: 'About us',

  bannerTitle: 'Privacy & Storage Notice',
  bannerBody: 'We only store technical preferences locally in your browser. Choose whether to enable optional storage.',
  bannerAccept: 'Accept',
  bannerReject: 'Essential only',
};

const ES_COPY: CatalogAndTrustCopy = {
  backToCatalog: '← bastelar.com',

  guideStepsTitle: 'Recorrido práctico paso a paso',
  guideSteps: [
    {
      title: '1. Define ingresos y régimen declarativo',
      body: 'Introduce el ingreso bruto anual, la Steuerklasse (I–VI) de nómina y si declaras en Einzelveranlagung o Zusammenveranlagung para fijar la tarifa orientativa y el tipo marginal.',
    },
    {
      title: '2. Compara Werbungskosten frente a Pauschbetrag',
      body: 'Suma los gastos laborales acumulados y los previstos antes del 31 de diciembre. Solo el exceso sobre el Pauschbetrag editable reduce la base imponible.',
    },
    {
      title: '3. Audita Verlustverrechnung y Altersvorsorge',
      body: 'Separa acciones frente a fondos, dividendos e intereses bajo § 20 Abs. 6 EStG, revisa el Sparer-Pauschbetrag disponible y simula una aportación a Altersvorsorge antes del corte bancario.',
    },
  ],
  guideExamplesTitle: 'Ejemplos prácticos antes del cierre anual',
  guideExamples: [
    {
      title: 'Superar el umbral de 1.230 € en Werbungskosten',
      body: 'Con 78.000 € brutos y 1.850 € acumulados ya se supera el Pauschbetrag en 620 €. Pagar antes del corte bancario una factura deducible de 600 € eleva el total a 2.450 € y reduce la base adicionalmente en 600 €.',
    },
    {
      title: 'Separación de pérdidas en acciones (§ 20 Abs. 6 EStG)',
      body: 'Una pérdida realizada de -3.200 € en acciones individuales no compensa +2.100 € en ETF o dividendos. Tras aplicar un Sparer-Pauschbetrag de 1.000 €, tributan 1.100 € mientras los 3.200 € se arrastran a futuros años.',
    },
    {
      title: 'Aportación a Altersvorsorge antes del 31 de diciembre',
      body: 'Con 92.000 € de ingreso individual (tipo marginal est. 42 %), una transferencia previsional cualificada de 3.600 € antes del corte bancario genera cerca de 1.512 € de alivio fiscal estimado, dejando el desembolso neto en 2.088 €.',
    },
  ],

  relatedTitle: 'Herramientas relacionadas',
  relatedSubtitle: 'Guías prácticas, simuladores y comparadores locales del catálogo bastelar.com.',
  openToolLabel: 'Abrir herramienta',
  relGridSplitDesc: 'Esquema práctico para organizar cuadrículas y repartir gastos de forma transparente en local.',
  relCaseTrailDesc: 'Guía cronológica y lista de control para ordenar expedientes, plazos y justificantes.',
  relFollowAuditDesc: 'Hoja de revisión estructurada para auditar tareas pendientes y fechas de seguimiento.',
  relRoofSolarDesc: 'Simulador determinista de autoconsumo fotovoltaico residencial, baterías y amortización.',

  trustKicker: 'Transparencia e información legal',
  aboutTitle: 'Sobre nosotros',
  aboutP1:
    'bastelar.com (operado por Bastelar Digital) desarrolla guías prácticas, comparadores y simuladores de ejecución local pensados para aclarar trámites financieros, fiscales y técnicos sin registros ni ruido innecesario.',
  aboutP2:
    'Cada utilidad se diseña con reglas documentadas, umbrales editables y comparativas directas antes/después para que puedas auditar cada cifra en tu navegador y exportar resúmenes limpios en CSV, JSON o impresión A4.',
  aboutP3:
    'Nota metodológica: DeJahresCue es un simulador orientativo de carácter educativo que se ejecuta al 100 % en el navegador. No envía datos a servidores externos ni sustituye el asesoramiento oficial vinculante de un Steuerberater.',
  privacyTitle: 'Política de Privacidad',
  privacyBody:
    'DeJahresCue funciona íntegramente en el cliente sin subidas al servidor, sin cuentas de usuario, sin anuncios activos y sin cookies publicitarias de terceros. No introduzcas nunca Steuer-ID, Steuernummer, nombres reales, direcciones exactas ni IBAN. Los escenarios y notas permanecen únicamente en tu navegador.',
  privacyExternalLabel: 'Ver Política de Privacidad completa de bastelar.com',
  cookiesTitle: 'Política de Cookies / Almacenamiento local',
  cookiesBody:
    'Esta página no instala cookies de seguimiento ni publicidad. Solo utiliza claves estrictamente técnicas de localStorage (dejahrescue_state_v1 para conservar tu escenario y dejahrescue_lang_v1 para recordar el idioma elegido). Puedes borrarlas en cualquier momento con el botón Restablecer o desde tu navegador.',
  legalTitle: 'Aviso Legal',
  legalBody:
    'Responsable: Bastelar Digital · Catálogo matriz: https://bastelar.com/ · URL canónica de esta utilidad: https://bastelar.com/de/dejahrescue/. Recurso informativo y educativo sujeto a la normativa vigente en Alemania; los umbrales pueden editarse y contrastarse con un asesor fiscal.',
  contactTitle: 'Contacto',
  contactBody:
    'Para soporte técnico, sugerencias de mejora, correcciones de contenido o ejercicio de derechos de privacidad (RGPD), escribe directamente a:',

  footerCatalog: 'bastelar.com',
  footerPrivacy: 'Privacidad',
  footerCookies: 'Cookies / Local',
  footerLegal: 'Aviso Legal',
  footerContact: 'Contacto',
  footerAbout: 'Sobre nosotros',

  bannerTitle: 'Aviso de privacidad y almacenamiento',
  bannerBody: 'Solo guardamos preferencias técnicas locales en tu navegador. Elige si deseas habilitar almacenamiento opcional.',
  bannerAccept: 'Aceptar',
  bannerReject: 'Solo esencial',
};

const DE_COPY: CatalogAndTrustCopy = {
  backToCatalog: '← bastelar.com',

  guideStepsTitle: 'Schritt-für-Schritt-Prüfung vor dem Jahresende',
  guideSteps: [
    {
      title: '1. Einkommen und Veranlagung festlegen',
      body: 'Geben Sie das Bruttojahreseinkommen, die Steuerklasse (I–VI) sowie Einzel- oder Zusammenveranlagung an, um den geschätzten Tarif und Grenzsteuersatz zu bestimmen.',
    },
    {
      title: '2. Werbungskosten mit dem Pauschbetrag vergleichen',
      body: 'Erfassen Sie bisherige und vor dem 31. Dezember geplante berufliche Ausgaben. Erst der Betrag oberhalb des editierbaren Pauschbetrags senkt das zu versteuernde Einkommen.',
    },
    {
      title: '3. Verlustverrechnung und Altersvorsorge prüfen',
      body: 'Trennen Sie Aktien von Fonds, Dividenden und Zinsen nach § 20 Abs. 6 EStG, prüfen Sie den offenen Sparer-Pauschbetrag und testen Sie eine Altersvorsorge-Einzahlung vor dem Bank-Cut-off.',
    },
  ],
  guideExamplesTitle: 'Praxisbeispiele für den Jahresend-Check',
  guideExamples: [
    {
      title: 'Pauschbetrag von 1.230 € überschreiten',
      body: 'Bei 78.000 € Brutto und 1.850 € bisherigen Ausgaben liegt der Überhang bereits bei 620 €. Eine noch vor dem Bank-Cut-off bezahlte Arbeitsmittel-Rechnung über 600 € erhöht die Summe auf 2.450 € und mindert das zvE um weitere 600 €.',
    },
    {
      title: 'Getrennter Aktienverlusttopf (§ 20 Abs. 6 EStG)',
      body: 'Ein realisierter Aktienverlust von -3.200 € darf nicht mit +2.100 € ETF- oder Dividendenerträgen verrechnet werden. Nach 1.000 € Sparer-Pauschbetrag bleiben 1.100 € steuerpflichtig, während die 3.200 € vorgetragen werden.',
    },
    {
      title: 'Altersvorsorge-Zuzahlung vor dem 31. Dezember',
      body: 'Bei 92.000 € Einzeleinkommen (ca. 42 % Grenzsteuersatz) bewirkt eine förderfähige Einzahlung von 3.600 € vor dem Bank-Cut-off rund 1.512 € Steuerentlastung und senkt die Nettobelastung auf 2.088 €.',
    },
  ],

  relatedTitle: 'Ähnliche Tools',
  relatedSubtitle: 'Praktische, lokal im Browser laufende Leitfäden, Vergleicher und Simulatoren von bastelar.com.',
  openToolLabel: 'Tool öffnen',
  relGridSplitDesc: 'Übersichtliches Raster-Tool für transparente Kostenaufteilung und Tabellenplanung im Browser.',
  relCaseTrailDesc: 'Strukturierter Zeitplan- und Aktenleitfaden zur geordneten Ablage wichtiger Nachweise.',
  relFollowAuditDesc: 'Klare Prüf- und Nachverfolgungsliste für offene Aufgaben, Fristen und Kontrollen.',
  relRoofSolarDesc: 'Deterministischer Simulator für PV-Eigenverbrauch, Batteriespeicher und Amortisation.',

  trustKicker: 'Transparenz & Rechtliches',
  aboutTitle: 'Über uns',
  aboutP1:
    'bastelar.com (betrieben von Bastelar Digital) bietet praxisnahe, vollständig lokal im Browser ausgeführte Leitfäden, Vergleiche und Simulatoren für Finanz-, Verwaltungs- und Technikfragen ohne Registrierungszwang.',
  aboutP2:
    'Alle Inhalte folgen einem klaren Prüfprozess mit nachvollziehbaren Regeln, editierbaren Schwellenwerten und sauberen Vorher-Nachher-Ansichten samt CSV-, JSON- und A4-Export.',
  aboutP3:
    'Methodischer Hinweis: DeJahresCue dient ausschließlich der orientierenden Bildungssimulation im Browser. Es findet keine Serverübertragung statt und es wird keine verbindliche Steuerberatung erbracht.',
  privacyTitle: 'Datenschutz',
  privacyBody:
    'DeJahresCue läuft zu 100 % lokal im Browser ohne Server-Uploads, ohne Benutzerkonten, ohne aktive Werbung und ohne Werbe-Cookies Dritter. Geben Sie niemals Steuer-ID, Steuernummer, Klarnamen, Wohnadressen oder IBAN ein.',
  privacyExternalLabel: 'Vollständige Datenschutzerklärung auf bastelar.com',
  cookiesTitle: 'Cookies & Lokaler Speicher',
  cookiesBody:
    'Es werden keine Tracking- oder Werbe-Cookies gesetzt. Genutzt werden ausschließlich technisch notwendige localStorage-Einträge (dejahrescue_state_v1 für Ihre Szenario-Werte und dejahrescue_lang_v1 für die gewählte Sprache). Beide lassen sich jederzeit zurücksetzen.',
  legalTitle: 'Impressum & Rechtlicher Hinweis',
  legalBody:
    'Verantwortlich: Bastelar Digital · Hauptkatalog: https://bastelar.com/ · Kanonische URL dieses Tools: https://bastelar.com/de/dejahrescue/. Informationsangebot ohne Gewähr für Einzelfallentscheidungen.',
  contactTitle: 'Kontakt',
  contactBody:
    'Für Support, Hinweise, inhaltliche Korrekturen oder Datenschutzanfragen (Auskunft, Berichtigung, Löschung) erreichen Sie uns direkt unter:',

  footerCatalog: 'bastelar.com',
  footerPrivacy: 'Datenschutz',
  footerCookies: 'Cookies / Lokal',
  footerLegal: 'Impressum',
  footerContact: 'Kontakt',
  footerAbout: 'Über uns',

  bannerTitle: 'Datenschutz- & Speicherhinweis',
  bannerBody: 'Wir speichern ausschließlich technische Einstellungen lokal in Ihrem Browser.',
  bannerAccept: 'Akzeptieren',
  bannerReject: 'Nur essenziell',
};

export const CATALOG_AND_TRUST: Record<LangCode, CatalogAndTrustCopy> = {
  en: EN_COPY,
  es: ES_COPY,
  de: DE_COPY,
  fr: {
    ...EN_COPY,
    backToCatalog: '← bastelar.com',
    relatedTitle: 'Outils associés',
    relatedSubtitle: 'Guides pratiques, comparateurs et simulateurs locaux du catalogue bastelar.com.',
    openToolLabel: 'Ouvrir',
    footerPrivacy: 'Confidentialité',
    footerCookies: 'Cookies / Local',
    footerLegal: 'Mentions légales',
    footerContact: 'Contact',
    footerAbout: 'À propos',
  },
  pt: {
    ...ES_COPY,
    backToCatalog: '← bastelar.com',
    relatedTitle: 'Ferramentas relacionadas',
    relatedSubtitle: 'Guias práticos, comparadores e simuladores locais do catálogo bastelar.com.',
    openToolLabel: 'Abrir',
    footerPrivacy: 'Privacidade',
    footerCookies: 'Cookies / Local',
    footerLegal: 'Aviso Legal',
    footerContact: 'Contacto',
    footerAbout: 'Sobre nós',
  },
  ar: {
    ...EN_COPY,
    backToCatalog: 'bastelar.com →',
    relatedTitle: 'أدوات ذات صلة',
    footerPrivacy: 'الخصوصية',
    footerCookies: 'التخزين المحلي',
    footerLegal: 'إشعار قانوني',
    footerContact: 'اتصل بنا',
    footerAbout: 'من نحن',
  },
  hi: {
    ...EN_COPY,
    backToCatalog: '← bastelar.com',
    relatedTitle: 'संबंधित उपकरण',
    footerPrivacy: 'गोपनीयता नीति',
    footerCookies: 'स्थानीय स्टोरेज',
    footerLegal: 'कानूनी सूचना',
    footerContact: 'संपर्क करें',
    footerAbout: 'हमारे बारे में',
  },
  ru: {
    ...EN_COPY,
    backToCatalog: '← bastelar.com',
    relatedTitle: 'Похожие инструменты',
    footerPrivacy: 'Конфиденциальность',
    footerCookies: 'Cookies / Локально',
    footerLegal: 'Правовая информация',
    footerContact: 'Контакты',
    footerAbout: 'О нас',
  },
  zh: {
    ...EN_COPY,
    backToCatalog: '← bastelar.com',
    relatedTitle: '相关工具',
    footerPrivacy: '隐私政策',
    footerCookies: '本地存储',
    footerLegal: '法律声明',
    footerContact: '联系我们',
    footerAbout: '关于我们',
  },
  ja: {
    ...EN_COPY,
    backToCatalog: '← bastelar.com',
    relatedTitle: '関連ツール',
    footerPrivacy: 'プライバシー',
    footerCookies: 'ローカル保存',
    footerLegal: '法的通知',
    footerContact: 'お問い合わせ',
    footerAbout: '運営について',
  },
};
