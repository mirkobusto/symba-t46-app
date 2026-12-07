// Deutsch. Methodische Begriffe LCA/LCC/S-LCA + Akronyme ILCD/PEF/CSRD/MFCA
// /CBA/TEA unverändert (normativ).

import type { Locale } from './en'

const de: Locale = {
  common: {
    serverUnreachable: "der Server ist nicht erreichbar; prüfen Sie die Verbindung und versuchen Sie es erneut",
    actions: 'Aktionen',
    run: 'Ausführen',
    reset: 'Zurücksetzen',
    close: 'Schließen',
    pageLoading: 'Wird geladen…',
    add: 'Hinzufügen',
    remove: 'Entfernen',
    cancel: 'Abbrechen',
    confirm: 'Weiter',
    save: 'Speichern',
    notSet: '(keine Antwort)',
    optional: 'optional',
    skip: '(überspringen)',
    required: 'Erforderlich',
    examplesAndContext: 'Beispiele und Kontext',
    methodologicalNote: 'Vollständige methodische Anmerkung',
    yes: 'ja',
    no: 'nein',
  },

  // Funding acknowledgement, worded as on the SYMBA website footer.
  eu: {
    emblemAlt: 'Finanziert von der Europäischen Union',
    fundingStatement: 'Finanziert von der Europäischen Union im Rahmen der Finanzhilfevereinbarung Nr. 101135562.',
    disclaimer:
      'Die geäußerten Ansichten und Meinungen sind jedoch ausschließlich die der Autor(inn)en und spiegeln nicht unbedingt die der Europäischen Union wider. Weder die Europäische Union noch die Europäische Exekutivagentur für die Forschung können dafür verantwortlich gemacht werden.',
  },

  footer: {
    logoAlt: 'Symba Project',
    logoTitle: 'Zur Website des SYMBA-Projekts',
    toolLine: 'Monitoring- und Reporting-System · Aufgabe T4.6',
    followUs: 'Folgen Sie uns',
    projectInfo: 'Projektinformationen',
    projectWebsite: 'Projekt-Website',
    publicDeliverables: 'Öffentliche Deliverables',
    copyright: 'Copyright © {{year}} Symba Project, alle Rechte vorbehalten.',
    privacy: 'Datenschutzerklärung',
    cookies: 'Browser-Speicher',
    terms: "Nutzungsbedingungen",
  },

  siteHeader: {
    logoAlt: 'Symba Project',
    logoTitle: 'Zur Website des SYMBA-Projekts',
    navLabel: 'Website des SYMBA-Projekts',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    backToSite: 'Projekt-Website',
    tool: 'Monitoring-Tool',
    phoneGroup: 'Website des SYMBA-Projekts (auf Englisch)',
    // Labels of the sections of the project website, which is in English.
    nav: {
      about: 'About',
      project: 'Project',
      partners: 'Partners',
      news: 'News & Events',
      download: 'Download',
      contact: 'Contact Us',
    },
  },

  layout: {
    skipToMain: 'Zum Hauptinhalt springen',
    brand: 'SYMBA T4.6',
    brandTag: 'Monitoring- und Reporting-System für industrielle Symbiose',
    about: 'Über',
    footer: 'SYMBA T4.6 · Monitoring- und Reporting-System · MVP',
    shortcutsHint: 'Drücken Sie {{key}} für Tastenkürzel',
  },

  share: {
    buttonLabel: "Öffentlichen Link teilen", title: 'Diesen Bericht teilen',
    lead: 'Senden Sie einen dieser Links an eine interessierte Partei. Derselbe Fall, für jede Zielgruppe anders dargestellt; zum Öffnen ist keine Anmeldung nötig. Für ein Produktetikett teilen Sie den Link für Endnutzer.',
    close: 'Schließen', done: 'Fertig', copy: 'Kopieren', copied: 'Kopiert ✓',
    copyFailed: 'Kopieren nicht möglich: Bitte kopieren Sie die Adresse von Hand.',
    saveFirstTitle: 'Fall zuerst speichern',
    saveFirstBody: "Zum Teilen muss der Fall auf dem Server gespeichert sein, und zum Speichern braucht es ein Konto. Melden Sie sich an, speichern Sie den Fall mit „{{button}}“ und öffnen Sie dieses Fenster erneut.",
    audience: { industry: '🏭 Industrie', community: '🌳 Gemeinschaft', authority: '🏛 Lokale Behörde', enduser: '👤 Endnutzer' },
    publicToggle: 'Diesen Bericht für alle mit dem Link lesbar machen',
    preparedByLabel: 'Erstellt von (im Bericht angezeigt)',
    contactLabel: 'Kontakt für Fragen zu diesem Fall (optional)',
    contactHint: "An diese Adresse senden die Unternehmen auch die ausgefüllte Data Collection File zurück: Tragen Sie die Person ein, die die Studie durchführt.",
    saveSharing: 'Name und Kontakt speichern',
    notSharedBody: 'Der Bericht ist nicht öffentlich: Nur Sie können diesen Fall öffnen. Schalten Sie das Teilen ein, um die Links zu erhalten.',
    sharedBody: "Der Bericht ist öffentlich: Wer einen dieser Links hat, kann ihn lesen. Er zeigt die Austausche mit den Namen, die Sie ihnen gegeben haben, und die Länder der Unternehmen Ihres Netzwerks; er zeigt weder die Namen der Unternehmen noch die Notizen und Mengen der Stoffströme.",
    countryPage: "Ein geteilter Fall erscheint auch auf der öffentlichen Seite jedes Landes, in dem eines seiner Unternehmen liegt, sobald Sie das Netzwerk im Data Collection File mit dem Land jedes Unternehmens gezeichnet haben.",
    signInButton: 'Anmelden, um zu speichern und zu teilen',
    saveFirstBodySignedIn: "Zum Teilen muss der Fall auf dem Server gespeichert sein. Speichern Sie ihn zuerst mit „{{button}}“ auf der Ergebnisseite und öffnen Sie dieses Fenster dann erneut.",
  },

  reader: {
    thisCaseOnly: "Diese Seite gilt nur für diesen Fall; ein anderes Projekt wird nach seinen eigenen Antworten angelegt.",
    whoIsBehind: "Wer steht hinter SYMBA?",
    countries: "Standort der Anlagen: {{countries}}",
    flowsAsNamed: "Die Austausche, so benannt von der Person, die den Fall angelegt hat:",
    whatYouCanDoEndUser: "Diese Studie wird noch vorbereitet. Was sie für das Produkt bedeutet, das Sie gekauft haben, fragen Sie diejenigen, die diesen Link darauf gesetzt haben; zur Studie selbst schreiben Sie an die Person, die sie vorbereitet hat: {{contact}}. Die Ergebnisse erscheinen, sobald sie geladen sind, auf dieser Seite unter demselben Link.",
    tagline: 'Öffentlicher Bericht',
    // plain titles for the public views (decided by Fable, UX round 2026-11-03)
    verdict: {
      A: { title: 'Ein Austausch, zu klein, um die Wirtschaft insgesamt zu verändern, bewertet mit Durchschnittsdaten', body: 'Der Austausch ist klein im Vergleich zur Wirtschaft insgesamt: Die Studie beschreibt, was er ersetzt, mit durchschnittlichen Marktdaten (dem nationalen Strommix, dem durchschnittlichen Primärmaterial). Das sagt nichts darüber, wie groß seine Wirkungen auf die Anlagen oder die Region sind: Die misst die Studie.' },
      B: { title: 'Eine Entscheidung im großen Maßstab, bewertet mit den Marktveränderungen, die sie auslöst', body: 'Die Entscheidung ist groß genug, um zu verändern, was die Wirtschaft baut oder stilllegt: Die Studie modelliert diese Veränderungen statt Durchschnittsdaten zu verwenden.' },
      C1: { title: 'Ein bestehendes Netzwerk, beschrieben, wie es läuft', body: 'Es wird keine Entscheidung getroffen: Die Studie dokumentiert, was das Netzwerk bereits leistet, verglichen mit dem, was jedes Unternehmen ohne es täte.' },
      C2: { title: 'Die eigene Bilanz eines Unternehmens', body: 'Die Studie berichtet den Lastenanteil eines einzelnen Unternehmens, ohne Gutschrift für das, was sein Austausch anderswo einspart.' },
    },
    labelLine: 'Kommt dieser Link von einem Produktetikett? Diese Seite beschreibt, wie der Austausch zwischen den Unternehmen untersucht wird. Über das Produkt, das Sie gekauft haben, sagt sie noch nichts.',
    loading: 'Lade Bericht…',
    notFoundTitle: 'Bericht nicht gefunden',
    notFoundBody: "Dieser Bericht ist nicht verfügbar: Der Link ist vielleicht unvollständig, oder wer ihn geteilt hat, teilt ihn nicht mehr. Fragen Sie die Person, die ihn geschickt hat.",
    aboutLink: 'SYMBA kennenlernen',
    eyebrow: 'Geteilter Bericht · {{name}}',
    summaryTitle: "Wie die Bewertung durchgeführt wird",
    scoringTitle: "Ergebnisse",
    complianceTitle: 'Compliance-Signale',
    whatTitle: "Was diese Seite ist",
    whatBody: "Wie dieser Fall industrieller Symbiose zu bewerten ist: welche methodischen Entscheidungen gelten und welche Daten zu erheben sind. Sie enthält noch keine Ergebnisse (keine Emissionen, Kosten oder sozialen Kennzahlen) und ist keine Zertifizierung eines Unternehmens oder Produkts. Die Zahlen berechnet separat, wer die Studie durchführt.",
    caseTitle: "Der Fall",
    running: { yes: "Diese Austausche finden bereits statt.", no: "Diese Austausche sind geplant oder laufen gerade an." },
    market: "Referenzmarkt: {{market}}",
    updated: "Gespeichert am {{date}}",
    methodEyebrow: "Wie bewertet wird",
    sectorTag: "Sektor: {{sector}}",
    scaleTag: "Interaktionen: {{scale}}",
    compliance: {
      review: { name: "Unabhängige Prüfung der Studie", panel: "Vorgesehen: Ein Gremium aus mindestens drei unabhängigen Fachleuten prüft die Studie, bevor öffentlich etwas behauptet wird (ISO 14044).", journal: "Vorgesehen: Die Studie durchläuft das Peer-Review einer Fachzeitschrift.", none: "In dieser Studie nicht vorgesehen. Der vollständige technische Bericht bleibt verfügbar, falls eine Prüfung verlangt wird.", badge: { panel: "Gremium aus drei oder mehr Fachleuten", journal: "Peer-Review einer Fachzeitschrift", none: "in dieser Studie nicht vorgesehen" } },
      pef: { name: "EU-Produktumweltfußabdruck (PEF)", desc: "Die Studie folgt der EU-Fußabdruckmethode einschließlich der Circular Footprint Formula.", descC2: "Nicht anwendbar: die Bilanz eines einzelnen Unternehmens nutzt Allokation, nicht die Circular Footprint Formula (ILCD C2).", descB: 'Als Sensitivitätsanalyse durchgeführt: Situation B wird konsequenziell modelliert.' },
      public: { name: 'Zur Veröffentlichung bestimmte vergleichende Aussage', desc: "Öffentlich zu behaupten, ein Produkt sei besser als oder gleichwertig mit einem anderen, erfordert ein ISO-Prüfgremium." },
      dnsh: { name: "EU-Taxonomie „keine erhebliche Beeinträchtigung“ (DNSH)", desc: "Eine eigene Prüfung für Finanzierungen nach der EU-Taxonomie (Art. 17); dieses Tool führt sie nicht durch." },
      slcc: { name: 'Für eine öffentliche Entscheidung angelegt (gesellschaftliche LCC)', yes: 'Ja: Die Kostenrechnung enthält die gesellschaftliche Sicht, die eine öffentliche Entscheidung braucht (Steuern und Subventionen bereinigt, Umweltwirkungen bewertet; D4.2 §2.3).', no: 'Nein: Die Kostenrechnung bleibt auf Ebene von Unternehmen und Wertschöpfungskette. Soll eine öffentliche Stelle über diesen Fall entscheiden, bitten Sie den Analysten, die Studie für ein öffentliches Ziel anzulegen.', c2: 'Nicht zutreffend: Die Bilanz eines einzelnen Unternehmens wird nur auf Unternehmensebene gerechnet.', off: 'Nicht bewertet: Die Studie hat keine ökonomische Dimension.', undeclared: "Nicht angegeben: Die Studie sagt nicht, ob eine öffentliche Stelle über sie entscheiden soll. Fragen Sie den Analysten." },
      notPlanned: "in dieser Studie nicht vorgesehen",
      notAssessed: "von diesem Tool nicht bewertet",
    },
    audience: {
      choose: "Wer sind Sie? Wählen Sie Ihre Ansicht: Die Fakten sind in allen vier gleich.",
      showingFor: 'Ansicht für: {{name}}',
      industry: { short: '🏭 Industrie', name: 'Industrie', title: 'Betreiberansicht', body: 'Technische Übersicht über die methodische Konfiguration, für die Unternehmen, die die Symbiose betreiben.' },
      community: { short: '🌳 Gemeinschaft', name: 'Gemeinschaft', title: 'Lokale Auswirkungen', body: 'Wie die Wirkungen auf die Gegend und auf die Menschen in der Nähe der Anlagen untersucht werden: Transporte, lokale Luft, Wasser und Boden, was auf Felder ausgebracht wird, ob Anwohner gehört werden. Es gibt noch keine Ergebnisse.' },
      authority: { short: '🏛 Behörde', name: 'Lokale Behörde', title: 'Regulatorische Ansicht', body: "Wie die Bewertung angelegt ist: Kosten, gemeinsame Anlagen, Referenzszenario, öffentliche Aussagen, Zeithorizont, soziale Wirkungen." },
      enduser: { short: '👤 Endnutzer', name: 'Endnutzer', title: 'Zusammenfassung', body: "Worum es in diesem Fall geht und was bewertet wird. Ergebnisse gibt es noch nicht." },
    },
    note: "Jeder Reiter zeigt denselben Fall aus einem anderen Blickwinkel; die Fakten sind in allen vier gleich.",
    about: {
      isTitle: "Was ist industrielle Symbiose?",
      isBody: "Wenn die Reste eines Unternehmens (Molke, Sägemehl, Wärme, Wasser) zum Rohstoff eines anderen werden, statt weggeworfen zu werden.",
      eyebrow: 'Über SYMBA T4.6', title: 'Öffentliche Berichte', lead: 'Jemand hat einen Fall mit Ihnen geteilt.',
      whoTitle: 'Wer steckt dahinter?', whoBody: "SYMBA ist ein von der Europäischen Union gefördertes Forschungsprojekt (Horizon Europe, Finanzhilfevereinbarung 101135562), das offene Werkzeuge für industrielle Symbiose in der biobasierten Industrie entwickelt. Dieses Tool wurde von ENCO mit CIRCE und CET entwickelt; es gehört keinem der Unternehmen, deren Fälle es beschreibt.",
      whatTitle: 'Was ist ein Bericht?', whatBody: "Ein geteilter Bericht beschreibt, wie ein Fall industrieller Symbiose zu bewerten ist: welche Austausche zwischen Unternehmen er umfasst und welche methodischen Entscheidungen für seine ökologische, ökonomische und soziale Bewertung gelten. Die vier Reiter erzählen denselben Fall vier Arten von Lesern.",
      whereTitle: 'Mehr erfahren?', whereBody: 'Besuchen Sie die Projekt-Website',
      enterTool: 'Zum Tool',
      backToReport: "Zurück zum Bericht",
    },
    region: {
      unknownTitle: "Unbekannter Ländercode",
      unknownBody: "„{{code}}“ ist kein Ländercode. Die Adresse endet mit dem zweistelligen Code eines Landes, zum Beispiel /r/region/DE.",
      empty: "Noch kein geteilter Fall hat ein Unternehmen in diesem Land.",
      eyebrow: "Länderseite · {{code}}",
      title: "{{country}}: geteilte Fälle",
      lead: "Geteilte Fälle industrieller Symbiose mit mindestens einem Unternehmen in diesem Land.",
      howTitle: "Was gezählt wird",
      how: "Ein Fall wird hier gezählt, wenn sein Autor ihn geteilt und sein Netzwerk im Data Collection File gezeichnet hat, mit dem Land jedes Unternehmens. Ein nicht geteilter Fall oder ein Fall ohne gezeichnetes Netzwerk erscheint nicht; diese Seite kann also weniger Fälle zeigen, als es gibt. Ein Fall mit Unternehmen in mehreren Ländern erscheint auf der Seite jedes dieser Länder.",
      casesTitle: "Die Fälle",
      sharedOn: "geteilt am {{date}}",
      dashboardLink: "Alle im Tool gespeicherten Fälle, geteilt oder nicht, aus jedem Land: das Fall-Dashboard",
      total: 'Fälle', situations: 'ILCD-Situationen', sectors: 'Sektoren',
      bySituationTitle: 'Nach ILCD-Situation', bySectorTitle: 'Nach Sektor', tableKey: 'Wert', tableCount: 'Anzahl',
      errorTitle: "Länderseite nicht verfügbar",
      errorBody: "Die Daten dieses Landes konnten nicht geladen werden.",
    },
    preparedBy: 'Erstellt von {{name}}. Antworten vom Autor des Falls eingegeben, nicht von SYMBA geprüft.',
    contact: 'Für Fragen zu diesem Fall: {{contact}}',
    noContact: 'Für Fragen zu diesem Fall wenden Sie sich an die Person, die Ihnen den Link geschickt hat. SYMBA hat das Tool gebaut; es führt diese Studie nicht durch.',
    whatYouCanDo: 'Diese Studie wird noch vorbereitet. Wenn Anwohner gehört werden sollen (Interviews, Fragebögen) oder wenn Verkehr, Gerüche oder das Ausbringen auf Felder Sie beunruhigen, schreiben Sie an die Person, die sie vorbereitet hat: {{contact}}. Die Ergebnisse erscheinen, sobald sie geladen sind, auf dieser Seite unter demselben Link.',
    whatYouCanDoTitle: 'Was Sie tun können',
    dataRequestTitle: 'Wenn Daten von Ihnen verlangt werden',
    dataRequest: 'Wer die Studie durchführt, schickt jedem Unternehmen eine Excel-Arbeitsmappe, das Data Collection File: Ihre Zeilen sind die Stoffströme, die Ihr Unternehmen abgibt oder aufnimmt (Mengen, Transport, Kosten, beteiligte Anlagen). Füllen Sie sie aus und senden Sie sie an {{contact}} zurück. Nur wer die Studie durchführt, erstellt und ändert sie; sie wird nicht auf dieser Seite ausgefüllt.',
    dataRequestNoContact: 'Wer die Studie durchführt, schickt jedem Unternehmen eine Excel-Arbeitsmappe, das Data Collection File: Ihre Zeilen sind die Stoffströme, die Ihr Unternehmen abgibt oder aufnimmt (Mengen, Transport, Kosten, beteiligte Anlagen). Füllen Sie sie aus und senden Sie sie an die Person zurück, die sie Ihnen geschickt hat. Nur wer die Studie durchführt, erstellt und ändert sie; sie wird nicht auf dieser Seite ausgefüllt.',
  },

  adminShell: {
    navLabel: 'Hauptnavigation',
    menuOpen: "Menü",
    menuClose: "Schließen",
    footerGa: 'GA',
    footerProgramme: 'Horizon Europe · M22–M36',
    groups: {
      workspace: 'Arbeitsbereich',
      reports: 'Berichte',
      system: 'System',
    },
    nav: {
      home: 'Startseite',
      questionnaire: "Fragebogen",
      cases: 'Meine Fälle',
      recentResult: 'Letztes Ergebnis',
      stakeholder: 'Stakeholder-Berichte',
      aggregate: "Fall-Dashboard",
      dcf: 'Data Collection File',
      about: 'Über',
    },
  },

  health: {
    backendLabel: 'Backend',
    checking: 'wird geprüft',
    ok: 'OK',
    unreachable: 'nicht erreichbar',
    bannerPart1: 'Das Backend unter',
    bannerPart2:
      'ist nicht erreichbar. Der Fragebogen funktioniert, aber Pipeline-Läufe schlagen fehl, bis das Backend wieder online ist.',
  },

  savedStatus: {
    empty: 'Noch kein Entwurf',
    justNow: 'Entwurf gespeichert · gerade eben',
    secondsAgo: 'Entwurf gespeichert · vor {{n}}s',
    minutesAgo: 'Entwurf gespeichert · vor {{n}}m',
    hoursAgo: 'Entwurf gespeichert · vor {{n}}h',
  },

  home: {
    intro: {
      what: { title: "Was es tut", body: "Es sagt Ihnen, wie die Bewertung eines Austauschs industrieller Symbiose nach den SYMBA-Leitlinien anzulegen ist und welche Daten bei den beteiligten Unternehmen zu erheben sind." },
      not: { title: "Was es nicht tut", body: "Es berechnet keine Ergebnisse: keine Emissionen, Kosten oder sozialen Kennzahlen. Diese berechnet, wer die Studie durchführt, mit den Daten, die das Tool erfragt." },
      who: { title: "Für wen", body: "Nachhaltigkeitsanalysten und Berater legen hier ihre Studien an; Unternehmen, Behörden und Verbände lesen die Berichte und sehen, welche Daten von ihnen erfragt werden; Bürgerinnen und Bürger, die einen Link erhalten haben, etwa von einem Produktetikett, lesen den öffentlichen Bericht." },
    },
    title: "SYMBA: industrielle Symbiose bewerten",
    tagline: "Wie man die ökologische, ökonomische und soziale Bewertung eines Austauschs zwischen Unternehmen anlegt, und welche Daten zu erheben sind.",
    description: "Beantworten Sie Fragen zu Ihrem Fall: Abfall, Nebenprodukt, Wärme oder Wasser eines Unternehmens werden zum Rohstoff eines anderen. Sie erhalten die methodische Konfiguration, der die Studie folgen muss, und ein Data Collection File für die Partner.",
    startButton: "Neue Bewertung starten",
    modeLabel: "Wie Sie antworten möchten",
    modeExpert: 'Experte',
    modeGuided: 'Geführt',
    modeHint: {
      expert: 'Schneller Fragebogen für Fachleute der industriellen Symbiose und Prüfer, die mit der ILCD / LCSA-Terminologie vertraut sind.',
      guided: 'Schritt-für-Schritt-Modus für Industrielle, Gemeindevertreter und politische Entscheidungsträger. Jede Frage hat eine Erklärung in einfachen Worten; die vollständige methodische Anmerkung bleibt einen Klick entfernt.',
    },
    hero: { title: 'Neue Bewertung einer industriellen Symbiose starten' },
    openCasesLink: 'Oder gespeicherten Fall öffnen',
    presetsTitle: "Veröffentlichte Beispiele",
    presetsMeta: "13 Fälle aus begutachteten Fachartikeln",
  },

  // DRAFT: English until the notice has been through legal review and is translated.
  docxReport: {
    title: "Fallbericht",
    titleWithCase: "Fallbericht: {{name}}",
    about: "Was dieses Dokument ist: wie dieser Fall industrieller Symbiose zu bewerten ist, welche methodischen Entscheidungen gelten und was die Studie dokumentieren muss. Es enthält keine Ergebnisse (keine Emissionen, Kosten oder sozialen Kennzahlen) und ist keine Zertifizierung eines Unternehmens oder Produkts: Die Zahlen berechnet, wer die Studie durchführt. Erstellt mit dem SYMBA-Werkzeug aus den weiter unten aufgeführten Antworten.",
    cover: {
      case: "Fall",
      reference: "Fallkennung",
      preparedBy: "Erstellt von",
      contact: "Kontakt",
      generatedOn: "Erstellt am",
      answers: "Antworten",
      saved: "Stand der Speicherung vom {{date}}",
      savedNoDate: "wie im Werkzeug gespeichert",
      diverged: "mit noch nicht gespeicherten Änderungen (zuletzt gespeichert am {{date}})",
      divergedNoDate: "mit noch nicht gespeicherten Änderungen",
      unsaved: "nicht im Werkzeug gespeichert: der im Browser geöffnete Entwurf",
    },
    sections: {
      summary: "Zusammenfassung",
      answers: "Die Antworten",
      decisions: "Entscheidungspunkte",
      obligations: "Was die Studie dokumentieren muss",
      scenarios: "Alternative Szenarien",
    },
    meaning: "Was diese Konfiguration bedeutet",
    counts: "Zu dokumentierende Verpflichtungen: {{obligations}}. Zu prüfende Entscheidungspunkte: {{cdps}}. Beide sind weiter unten aufgeführt.",
    nextNone: "Für diese Antworten gilt keine methodische Verpflichtung, und es wurde kein kritischer Entscheidungspunkt aufgeworfen. Nächster Schritt: die Daten erheben (siehe Data Collection File).",
    blocked: "Blockiert: Die Antworten lösen die unten genannten Blockaden aus; überarbeiten Sie sie.",
    whyAlways: "jede Studie dieser Art",
    none: "(keine)",
    notSet: "(nicht beantwortet)",
    notes: "Anmerkungen zu den Antworten",
    decisionsLead: "Punkte, an denen die Methoden auseinanderlaufen könnten. Für jeden sagt das Werkzeug, wie er gelöst wird; wer die Studie durchführt, prüft, dass sie dem folgt.",
    obligationsLead: "{{count}} Verpflichtungen ({{groups}}), ausgelöst durch die Antworten. Jede Zeile sagt, was die Verpflichtung verlangt und welche Antworten sie gelten lassen. Das Data Collection File führt sie im Blatt für die Analyse erneut auf, mit den Verantwortlichen und dem Stand jeder einzelnen.",
    col: {
      obligation: "Verpflichtung",
      asks: "Was sie verlangt",
      why: "Warum sie hier gilt",
    },
    ruleBodyB07: "Abschneidungen an den Grenzen sind für jede aktive Dimension offen unter den bekannten blinden Flecken der Studie zu erklären (B-07).",
    cdpCase: {
      cdp01NotB: "Gleiches Referenzszenario und gleicher Qualitätsfaktor Q in der LCA und im E-LCC: dieselben ersetzten Produkte auf demselben Markt (IR-07, IR-09; D4.2 §5.1).",
      cdp08NoD: "Kein gewichteter oder einzelner Wert in der Veröffentlichung (IR-10); intern drei getrennte Dashboards (IR-04).",
    },
    scenario: {
      lead: "Jedes Szenario gibt einigen Antworten des Falls einen anderen Wert. Für jedes: was es an den Antworten ändert und was sich dadurch ändert. Auch für die Szenarien berechnet das Werkzeug keine Ergebnisse.",
      answers: "Was es an den Antworten ändert",
      noAnswer: "Es ändert keine Antwort.",
      effects: "Was sich dadurch ändert",
      same: "Die Konfiguration bleibt gleich.",
      situation: "Wie die Studie angelegt ist",
      flowQ5: "Wer zahlt wem für „{{flow}}“",
      change: "{{label}}: {{before}} → {{after}}",
      added: "Neue Verpflichtungen: {{list}}",
      removed: "Verpflichtungen, die nicht mehr gelten: {{list}}",
      network: "Was sich in seinem Netz ändert",
      error: "Das Szenario konnte nicht ausgeführt werden: {{error}}",
    },
    appendix: {
      title: "Anhang: technische Details für die Analyse",
      lead: "Für alle, die die Studie durchführen. Die Namen sind die Kennungen der methodischen Tabellen des Werkzeugs; die vollständige Ausgabe der Engine, Schlüssel für Schlüssel, steht in der Falldatei (.json), die sich auf der Ergebnisseite herunterladen lässt.",
      quotes: "Zitierte Passagen der Deliverables (auf Englisch, wie veröffentlicht)",
      fields: "Engine-Felder, auf die sich jede Verpflichtung bezieht",
      nodes: "Aktivierte Knoten",
      countsByPrefix: "Anzahl nach Präfix",
      advanced: "Erweiterte Einstellungen",
    },
    footer: "{{case}} · Seite {{page}} von {{pages}}",
    footerNoCase: "SYMBA-Fallbericht · Seite {{page}} von {{pages}}",
    q: {
      q0: "Q0 Art der Studie",
      q1: "Q1 was Sie untersuchen",
      q2: "Q2 die Austausche finden bereits statt",
      q2b: "Q2b langjähriges Netz",
      q3: "Q3 Dimensionen",
      q4: "Q4 Nutzung der Ergebnisse",
      q5: "Q5 wer wen bezahlt, je Stoffstrom",
      q5extra: "Je Stoffstrom: an Dritte verkaufbar / Sektorkapitel D4.1",
      q6a: "Q6a Sektor",
      q6b: "Q6b Technologiereife",
      q7: "Q7 Konzentration der Schlüsselinteraktionen",
      q7b: "Q7b Referenzmarkt",
      q8a: "Q8a Betriebsjahr",
      q8b: "Q8b Analysezeitraum (Jahre)",
      q8c: "Q8c Lebensdauer der Anlagen (Jahre)",
      q9: "Q9 Entscheidung und Ausmaß",
      q9b: "Q9b Marktanalyse dokumentiert",
      q10: "Q10 öffentliches Ziel",
      q11: "Q11 was die Studie vergleicht",
      q12: "Q12 eigens gebaute, gemeinsame Anlagen",
    },
  },
  privacy: {
    "title": "Privacy and data storage",
    "draft": "DRAFT for legal review, not yet the privacy notice of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft 3, 2026-12-03.",
    "languageNote": "Entwurf zur rechtlichen Prüfung, noch nicht verbindlich. Diese Seite gibt es vorerst nur auf Englisch.",
    "sections": [
      {
        "id": "controller",
        "title": "1. Who is responsible",
        "paragraphs": [
          "The controller of the data processed by this tool is ENCO S.r.l., Via Michelangelo Schipa 115, 80122 Napoli (Italy), VAT/tax code 05195140636. Contact for privacy requests: info@enco-consulting.it (certified email: enco-consulting@pec.it). No Data Protection Officer has been appointed [PLACEHOLDER: confirm].",
          "The project website https://www.symbaproject.eu/ has its own privacy policy, which covers the website. This page covers this tool."
        ],
        "items": []
      },
      {
        "id": "what",
        "title": "2. What this tool does",
        "paragraphs": [
          "It helps practitioners configure the methodology of a life-cycle study of an industrial symbiosis (Horizon Europe project SYMBA, Grant Agreement 101135562, task T4.6) and prepare the data collection file and reports. It does not compute environmental, cost or social results.",
          "Using it with an account is subject to the [Nutzungsbedingungen](/terms). You accept them, after reading this notice, when you create your account (accounts that existed before are asked at their next visit). The tool keeps the date and the version you accepted."
        ],
        "items": []
      },
      {
        "id": "data",
        "title": "3. What we keep",
        "paragraphs": [],
        "items": [
          "Your account: email address, a bcrypt hash of your password (never the password itself), your role, the creation date, and the date and version of the terms you accepted. Registration is open to anyone unless the operator has closed it.",
          "The cases you save: name, questionnaire answers, flows, optional sites (coordinates, country), the content of the data collection file (actor names, contact roles, costs), scoring data, the owner, and a public link name if you share a report.",
          "Technical logs: the access log of the application server records, for each request, the visitor's IP address, the time, the path and the status. Behind the proxy it is the address of the real visitor. It goes to the container log of the server, which keeps the last 5 files of 10 MB and overwrites the oldest, so how long a line stays depends on the traffic.",
          "The reverse proxy (Caddy) in front of the tool is set up without an access log: the Caddyfile of the project has no log directive. Its own container log (start-up, certificate renewal, errors) has the same rotation and may contain IP addresses. [PLACEHOLDER: confirm that the live server runs this configuration unchanged, or say how long the proxy keeps access logs.]",
          "In your browser (local storage, not cookies): symba-auth (your sign-in token, valid 12 hours, with your email and role), symba-case-draft and symba-dcf-draft (work not saved yet), symba-preferences (mode and closed hints) and symba-language. The session storage of the tab holds symba-stale-chunk-reload, a time stamp used to reload the page once after an update. Signing out removes your sign-in and empties the two drafts. The tool sets no cookies and loads its fonts from its own server, with no request to third parties."
        ]
      },
      {
        "id": "purposes",
        "title": "4. Why, and on what legal basis",
        "paragraphs": [
          "The tool processes your data to provide the service you ask for: the account, the saved cases, the reports and the data collection file. The legal basis is the provision of that service, GDPR article 6(1)(b) [to be confirmed by the controller].",
          "It also processes technical data (logs and backups) to keep the service secure. The legal basis is the legitimate interest of the controller in the security of the service, GDPR article 6(1)(f) [to be confirmed by the controller]."
        ],
        "items": []
      },
      {
        "id": "recipients",
        "title": "5. Who can see it",
        "paragraphs": [
          "Hosting: the tool runs on a virtual server rented from Contabo GmbH (Germany), in its \"Hub Europe\" location [PLACEHOLDER: confirm the data centre country]. The provider acts as processor [PLACEHOLDER: data processing agreement with the provider]. The operator of the tool, who runs the server, can also reach the database and its backups.",
          "A saved case is not public: its report can be read at a link of the form /r/… only after its owner turns sharing on in the Share dialog, and stops being readable when sharing is turned off. While shared, anyone who has the link can read the report: the answers and the names of the flows, without flow notes, quantities, sites or scenarios. The name and the contact written in \"Prepared by\" and \"Contact for this case\" are published on the report by the user's choice; leave them empty to publish neither.",
          "Saving a case on the server requires an account. Each saved case can be read and changed only by its owner and by the administrator. The administrator is the account of the email address fixed in the configuration of the tool. It can read and change every saved case: do not enter personal data of third parties."
        ],
        "items": []
      },
      {
        "id": "security",
        "title": "6. How it is protected",
        "paragraphs": [],
        "items": [
          "Passwords are stored only as bcrypt hashes, never in clear.",
          "The connection is encrypted (HTTPS) and the server tells browsers to use only HTTPS (HSTS, for one year).",
          "Sign-in tokens are valid for 12 hours; after that you sign in again.",
          "A saved case is private to its owner and the administrator until the owner shares it."
        ]
      },
      {
        "id": "storage",
        "title": "7. How long, and how to delete",
        "paragraphs": [
          "Nothing is deleted automatically. [PLACEHOLDER: how long the controller keeps the data, for instance until N years after the end of the project.]",
          "You delete the cases you saved, with their data collection content and scores, from the tool. On the [Mein Konto](/account) page you can also delete your whole account: your account, all your saved cases, their data collection content and their scores are removed. The administrator's account cannot be deleted there."
        ],
        "items": [
          "Backups: every night the database is copied. The last 14 nightly copies are kept on the server, and one copy is also pulled every day to a computer of the operator of the tool. [PLACEHOLDER: how long that copy is kept.]",
          "Data you delete disappear from the backups when the copies that contain them are overwritten: about 14 days on the server."
        ]
      },
      {
        "id": "rights",
        "title": "8. Your rights",
        "paragraphs": [
          "Under the GDPR (articles 15 to 22) you have rights over your personal data."
        ],
        "items": [
          "Access and portability: on the [Mein Konto](/account) page, \"Meine Daten herunterladen\" gives you everything the tool holds about you, as a JSON file.",
          "Erasure: on the same page, \"Mein Konto löschen\" removes your account, all your saved cases, their data collection content and their scores.",
          "Rectification, restriction of processing, objection and the other rights: write to info@enco-consulting.it (certified email: enco-consulting@pec.it).",
          "You can complain to the supervisory authority: the Garante per la protezione dei dati personali (Italy), www.garanteprivacy.it."
        ]
      }
    ]
  },
  about: {
    whoTitle: "Wer es gemacht hat",
    whoBody: "Das Tool wurde von ENCO mit CIRCE und CET als Task T4.6 von SYMBA entwickelt, einem vom Programm Horizon Europe der Europäischen Union geförderten Projekt (Finanzhilfevereinbarung 101135562). Es gehört keinem der Unternehmen, deren Fälle es bewertet.",
    sourcesTitle: "Worauf es beruht",
    sourcesBody: "Fragen, Regeln und Datenanforderungen folgen den methodischen Deliverables von Arbeitspaket 4 von SYMBA: D4.1 (Ökobilanz industrieller Symbiose, mit ihren Sektorkapiteln), D4.2 (Lebenszykluskosten) und D4.3 (soziale Ökobilanz). Jede Zeile des Ergebnisses nennt den Abschnitt, aus dem sie stammt.",
    notTitle: "Was es nicht tut",
    notBody: "Es berechnet keine ökologischen, ökonomischen oder sozialen Ergebnisse (keine kg CO2eq, keinen Kapitalwert, keine sozialen Indikatoren): Es sagt, wie die Studie anzulegen ist und welche Daten zu erheben sind. Die Zahlen berechnet, wer die Studie durchführt, mit eigener Software für LCA und Kostenrechnung.",
    divergencesTitle: "Wo es bewusst von den Deliverables abweicht",
    divergencesLead: "Einige Entscheidungen sind die des Tools, hier genannt, damit ein Gutachter sie sieht:",
    divergences: {
      c2: "Die Bilanz eines einzelnen Unternehmens (ILCD-Situation C2) wird nur auf Unternehmensebene gerechnet: eine Entscheidung des Tools, keine Regel von D4.2.",
      situation: 'Eine Studie über ein bestehendes Netzwerk, die eine Option dafür bewertet (eine Verbesserung, eine Erweiterung), gilt als Situation A; eine, die das Netzwerk nur dokumentiert, als Situation C1 (T4.6-Lesart von Tabelle 1 und §4.3.2 der D4.1).',
      uncertainty: 'Die Pedigree-Matrix ist verpflichtend, wenn die Ergebnisse an ein Review-Panel, an die Ausrichtung auf EU-Politiken oder in eine Veröffentlichung gehen (Q4 = C, D oder E), sonst empfohlen, und sie wird für LCA und LCC aktiviert, wenn der Austausch noch nicht stattfindet (Q2 = B, Regel CIR-02); Monte Carlo wird für die LCA unter eigenen Bedingungen verlangt (Q4 = C, D oder E oder Technologie unter TRL 9) und für die Kostenrechnung immer. D4.1 §13.3.2 und D4.2 §7.1, §10.3 verlangen beides in jeder Studie.',
      policy: "Die Ausrichtung an EU-Politik (Q4 = D) bringt CE-Delft-Preise und die Allokation nach Net Tax Factor, die D4.2 an das gesellschaftliche LCC knüpft.",
      assets: 'Q12 zählt die für den Austausch gebauten Anlagen, heute oder vor Jahren, auch wenn nur ein Unternehmen sie nutzt (D4.1 §6.3.3: dem Symbiose-Szenario eigen), wo D4.2 §4.2 von neuen, gemeinsam genutzten spricht.',
      interdependent: 'Für einen interdependenten Stoffstrom (Q5 = d) nennt D4.2 §6.2 einen Allokationsschlüssel in der E-LCC, während D4.1 §8.3.6 von der Substitution ausgeht; das Tool lässt die E-LCC der LCA folgen (D4.2 §6.3) und weist auf den Unterschied hin.',
      lccB: 'In Situation B ist die LCA konsequenziell, und die Circular Footprint Formula des PEF läuft, wenn verlangt (Q4 = D), als Sensitivitätsanalyse; kein Knoten der Kostenrechnung hat bisher eine konsequenzielle Fassung, daher folgt die LCC ihrem Typ (D4.2 §2.2 verlangt ein Paradigma je Studie).',
    },
    contactTitle: "Kontakt",
    contactBody: "Für Fragen zum Tool oder zum Projekt schreiben Sie über die Kontaktseite der SYMBA-Website:",
    technicalTitle: "Technische Details (für Fachleute)",
    title: 'Über',
    p1:
      'SYMBA T4.6 unterstützt alle, die eine Lebenszyklus-Nachhaltigkeitsbewertung einer industriellen Symbiose aufsetzen: aus einem Fragebogen zum Fall leitet es ab, welche Methodik gilt, welche Praktiken zu dokumentieren sind und welche Daten bei den Netzwerkpartnern zu erheben sind. Es berechnet die Ergebnisse nicht: Die Zahlen berechnet außerhalb des Werkzeugs, wer die Studie durchführt, und niemand berechnet sie automatisch; diese Version kann sie noch nicht in einen Fall laden.',
    p2:
      'Der Fragebogen (Q0-Q12; Q9 bestimmt die ILCD-Situation, Q10 die gesellschaftliche LCC) steuert die Aktivierung der 186 Phase-1-Knoten plus 40 Cross-Method-Validierungsregeln (18 IR + 10 CIR + 5 FU + 7 B). Die L3-Durchsetzung zur Reporting-Zeit (IR-04 + IR-10) plus 11 Critical Decision Points machen Cross-Method-Spannungen sichtbar.',
  },

  account: {
    menuLink: "Mein Konto",
    title: "Mein Konto",
    intro: "Was dieses Konto enthält, eine Datei mit allen Ihren Daten und wie Sie das Konto löschen.",
    roles: { admin: "Administrator", analyst: "Analyst" },
    facts: {
      title: "Ihr Konto",
      email: "E-Mail",
      role: "Rolle",
      created: "Erstellt am",
      cases: "Gespeicherte Fälle",
      casesValue: "{{count}} (per Link geteilt: {{shared}})",
      casesLoading: "Wird geladen…",
      casesUnknown: "Im Moment nicht verfügbar",
      casesNote: "Das sind die mit diesem Konto gespeicherten Fälle.",
      casesLink: "In „Meine Fälle“ ansehen",
    },
    download: {
      title: "Meine Daten herunterladen",
      body: "Eine einzige Datei (JSON) mit allem, was dieses Konto enthält: die Kontodaten und für jeden gespeicherten Fall die Antworten, den Inhalt des Data Collection File, gegebenenfalls die Scoring-Daten und ob der Fall geteilt ist, mit welchem Link. Das Passwort ist nie enthalten.",
      button: "Meine Daten herunterladen",
      working: "Datei wird vorbereitet…",
      done: "Die Datei wurde heruntergeladen.",
      error: "Die Datei konnte nicht heruntergeladen werden. {{detail}}",
    },
    delete: {
      title: "Mein Konto löschen",
      lead: "Beim Löschen des Kontos werden endgültig entfernt:",
      items: {
        account: "das Konto selbst: Sie können sich mit dieser E-Mail-Adresse und diesem Passwort nicht mehr anmelden;",
        cases: "alle mit dem Konto gespeicherten Fälle;",
        content: "der Inhalt des Data Collection File und die gespeicherten Scoring-Daten dieser Fälle;",
        shared: "die geteilten Links zu diesen Fällen, die sofort nicht mehr funktionieren;",
        browser: "der Fall und das Netzwerk, die in diesem Browser geöffnet sind, wie beim Abmelden.",
      },
      irreversible: "Danach lässt sich nichts wiederherstellen. Wenn Sie Ihre Daten behalten möchten, laden Sie sie vorher herunter.",
      backups: "Die Sicherungen des Servers werden mit der Zeit überschrieben; eine Kopie Ihrer Daten kann bis dahin darin bleiben.",
      privacyLink: "Datenschutzerklärung lesen",
      adminReason: "Dies ist das Administratorkonto dieser Website. Es lässt sich nicht über die Oberfläche löschen, damit die Website immer einen Administrator hat.",
      passwordLabel: "Ihr Passwort",
      confirmLabel: "Mir ist klar, dass mein Konto und alle seine Fälle endgültig gelöscht werden und sich nicht wiederherstellen lassen.",
      button: "Mein Konto löschen",
      working: "Wird gelöscht…",
      done: "Ihr Konto und seine Daten wurden gelöscht.",
      errors: {
        wrongPassword: "Falsches Passwort. Es wurde nichts gelöscht.",
        admin: "Dies ist das Administratorkonto dieser Website. Es lässt sich nicht über die Oberfläche löschen, damit die Website immer einen Administrator hat.",
        other: "Das Konto konnte nicht gelöscht werden. {{detail}}",
      },
    },
  },

  error: {
    title: 'Etwas ist schiefgelaufen',
    backHome: 'Zurück zur Startseite',
    fallback: 'Unerwarteter Fehler',
  },

  questionnaire: {
    parts: {
      study: 'Die Studie',
      exchanges: 'Die Austausche',
      description: 'Beschreibung des Falls',
    },
    scopeNote: "Dieses Werkzeug berechnet keine LCA-/LCC-/S-LCA-Zahlen. Es leitet die methodische Konfiguration Ihres Falls und die zu erhebenden Daten ab; die Zahlen berechnet außerhalb des Tools, wer die Studie durchführt, und diese Version kann sie noch nicht in den Fall laden.",
    title: 'Fragebogen',
    guidedBannerTitle: 'Geführter Modus aktiv',
    guidedBannerBody:
      "Jede Frage beginnt mit einer kurzen Erklärung in einfachen Worten. Die vollständige methodische Anmerkung, im Wortlaut der Projekt-Deliverables, bleibt unter jeder Frage einen Klick entfernt.",
    intro:
      'Fragen zu Ihrem Fall industrieller Symbiose, in drei Teilen: die Studie, die Austausche und eine Beschreibung des Falls. Pflicht: die Dimensionen (Q3), die Entscheidung und ihr Ausmaß (Q9), der Gegenstand (Q1) und, mit der ökonomischen Dimension, das öffentliche Ziel (Q10); der Rest ist optional und schärft die Konfiguration.',
    introPlain: "Fragen zu Ihrem Austausch zwischen Unternehmen, in drei Teilen. Die mit * sind Pflicht; die anderen machen das Ergebnis genauer. Unter jeder Frage finden Sie eine kurze Erklärung in einfachen Worten.",
    lead: "Die Fragen betreffen, wie die Studie aufgesetzt wird, nicht die technischen Daten der Unternehmen: Es antwortet, wer die Studie koordiniert, gegebenenfalls nach Rücksprache mit Kolleginnen und Kollegen (deshalb können Sie die Fragen ausdrucken). Das Ergebnis ist die Konfiguration der Studien, die Sie wählen (ökologisch LCA, ökonomisch LCC, sozial S-LCA), nach den SYMBA-Leitlinien und eine Datenerhebungsdatei (Excel oder Word) mit den technischen Fragen, die Sie an die Unternehmen weitergeben. Das Tool berechnet die Ergebnisse der Studie nicht (Wirkungen, Kosten, soziale Indikatoren). Ihre Antworten bleiben in diesem Browser; mit einem kostenlosen Konto können Sie den Fall auf der Ergebnisseite speichern und unter „Meine Fälle“ wieder aufnehmen.",
    leadPlain: "Die Fragen betreffen, wie die Studie aufgesetzt wird, nicht die technischen Daten der Unternehmen: Es antwortet, wer die Studie koordiniert, und kann vorher Kolleginnen und Kollegen fragen (deshalb können Sie die Fragen ausdrucken). Am Ende erfahren Sie, wie die Studie, die Sie wählen (ökologisch, ökonomisch oder sozial), nach den SYMBA-Leitlinien aufzusetzen ist, und erhalten eine Datei (Excel oder Word) mit den technischen Fragen, die Sie an die Unternehmen weitergeben. Das Tool rechnet nicht: Das macht danach eine Analystin oder ein Analyst. Ihre Antworten bleiben in diesem Browser; mit einem kostenlosen Konto können Sie den Fall speichern und jederzeit wieder aufnehmen.",
    runButton: 'Konfiguration ermitteln',
    runningButton: 'Wird berechnet…',
    resetButton: "Neue Bewertung starten",
    stepper: {
      progress: "Frage {{n}} von {{total}} · {{part}}",
      back: "← Zurück",
      next: "Weiter →",
      showAll: "Alle Fragen auf einer Seite zeigen",
      showSteps: "Eine Frage nach der anderen",
      navLabel: "Fragen",
      totalChanges: 'Die Zahl der Fragen ändert sich mit Ihren Antworten.',
    },
    examplesLink: "Wie antwortet eine echte Studie? Ein veröffentlichtes Beispiel laden",
    printButton: "Fragen drucken",
    printPick: "Eine Antwort wählen:",
    printPickPerFlow: "Je Stoffstrom eine Antwort wählen:",
    stillRequired: "Noch offen:",
    goToFirstMissing: "zur ersten",
    flowsMissingQ5: "wer wen bezahlt, für jeden Stoffstrom",
    shortcutTip: 'Tipp: Strg/⌘+Eingabe zum Ausführen',

    q0: {
      title: 'Q0 — Welche Art von Symbiose-Studie ist es: Analyse, Verbesserung, Erweiterung, Planung oder Umstrukturierung?',
      help: 'Optional. Die Art der Studie, wie D4.1 sie im Ziel anzugeben verlangt. Allein ändert sie nichts.',
      details: 'D4.1 §4.3.2 verlangt im Anschluss an Mattila et al. (2012), das Ziel nach einem etablierten Rahmen einzuordnen. Analyse bewertet ein bestehendes Netzwerk, um seine Leistung zu verstehen; Verbesserung ermittelt Hotspots in einem bestehenden Netzwerk, um es zu optimieren; Erweiterung bewertet die Wirkungen eines neuen Partners oder Austauschs; Planung vergleicht technische und logistische Optionen für ein neues, geplantes Netzwerk; Umstrukturierung bewertet eine größere Neuordnung eines etablierten Netzwerks. Die Antwort geht in den Bericht und das Data Collection File; wie die Studie modelliert wird, entscheiden weiterhin die folgenden Fragen. Die Engine meldet nur zwei Widersprüche: eine Analyse, deren Austausche noch nicht stattfinden, und eine Planung, deren Austausche bereits stattfinden (Q2).',
      options: {
        unset: { label: 'Keine Antwort' },
        analysis: { label: 'Analyse', description: 'Ein bestehendes Netzwerk bewerten, um seine Leistung zu verstehen.' },
        improvement: { label: 'Verbesserung', description: 'Die Schwachstellen (Hotspots) eines bestehenden Netzwerks finden, um es zu optimieren.' },
        expansion: { label: 'Erweiterung', description: 'Die Wirkungen eines neuen Partners oder Austauschs bewerten.' },
        design: { label: 'Planung', description: 'Technische und logistische Optionen für ein neues, geplantes Netzwerk vergleichen.' },
        restructuring: { label: 'Umstrukturierung', description: 'Eine größere Neuordnung eines etablierten Netzwerks bewerten.' },
      },
      plain:
        'Wählen Sie die Art der Studie: verstehen, wie ein bestehendes Netzwerk arbeitet, finden, wo es besser werden kann, einen Partner oder Austausch hinzufügen, ein neues Netzwerk planen oder ein etabliertes neu denken. Die Antwort wird mit der Studie festgehalten; allein ändert sie die Methode nicht.',
    },

    q1: {
      title: 'Q1 — Was analysieren Sie? *',
      help:
        'Wählen Sie die nächstliegende Option: Entscheidend ist der Gegenstand der Studie, nicht der Auftraggeber. Sie beschreibt das System und seine Grenze; wie die Studie modelliert wird, ergibt sich aus Q9 und den folgenden Fragen. (Pflichtfeld.)',
      details:
        'A. Bilateraler Austausch (z. B. Abwärme von Werk X zu Werk Y, oder Gips als Nebenprodukt von Kraftwerk zu Zementwerk). Subjekt ist der GETEILTE STOFFSTROM zwischen zwei Unternehmen. ' +
        'B. Öko-Industriepark oder symbiotisches Netzwerk mit 3+ Akteuren (z. B. Kalundborg, NISP-Cluster, Industriepark-Masterplan). Subjekt ist das NETZWERK als System. ' +
        'C. Politische oder programmatische Entscheidung auf regionaler/nationaler Ebene (z. B. ein Förderprogramm für industrielle Symbiose, ein Regulierungsrahmen, eine EU-Industriestrategie). Subjekt ist die ENTSCHEIDUNG/PROGRAMM, nicht eine spezifische Anlage. ' +
        'D. Ein einzelnes Unternehmen quantifiziert seinen symbiotischen Beitrag für ESG / CSRD / Nachhaltigkeitsberichte (z. B. „Wir haben 12 kt Schlacke an Zementhersteller verkauft, hier ist unsere Gutschrift"). Subjekt ist EIN UNTERNEHMEN. ' +
        'E. Periodisches Monitoring einer bereits laufenden Symbiose (jährliche Aktualisierung der Kennzahlen, Überwachung nach der Umsetzung). Subjekt ist die ZEITREIHE, nicht eine einmalige Studie.',
      options: {
        A: { label: 'A. Spezifischer Austausch', description: "Ein symbiotischer Austausch zwischen zwei Unternehmen, für sich betrachtet, bestehend oder geplant." },
        B: { label: 'B. Öko-Industriepark / Netzwerk', description: "Ein Öko-Industriepark oder ein symbiotisches Multi-Akteurs-Netzwerk, oder ein Unternehmen, das zwei oder mehr Partner beliefert." },
        C: { label: 'C. Politik / Programm', description: 'Eine Politik- oder Programmentscheidung auf regionaler oder nationaler Ebene.' },
        D: { label: 'D. Unternehmensbericht', description: 'Der symbiotische Beitrag eines einzelnen Unternehmens für seine Nachhaltigkeitsberichterstattung (ESG, CSRD).' },
        E: { label: 'E. Monitoring', description: 'Zeitliches Monitoring einer bereits operativen Symbiose.' },
      },
      plain:
        'Sagen Sie, was Sie untersuchen: einen Austausch, einen Park, ein Programm, ein Unternehmen, eine Symbiose, die Sie über die Zeit verfolgen. Die Antwort beschreibt das System und seine Grenze; wie die Studie modelliert wird, entscheiden die folgenden Fragen, beginnend mit dem Zweck der Studie. Wenn Sie zwischen zwei Optionen schwanken, nehmen Sie diejenige, die beschreibt, wessen Wirkungen Sie messen wollen. Ein Unternehmen, das zwei oder mehr Partner beliefert, zählt als Netzwerk: Wählen Sie „Öko-Industriepark / Netzwerk“.',
    },

    q2: {
      title: 'Q2 — Finden die Austausche, die die Studie misst, bereits statt?',
      details:
        'Antworten Sie zu den symbiotischen Austauschen, nicht zu den Anlagen: Eine Anlage kann existieren, während der untersuchte Austausch noch ein Plan ist. A. Ja: Die Austausche finden heute statt und ihre Stoffströme lassen sich messen (z. B. Kalundborg; das Gerbereicluster von Daddi 2017). Die Referenz ist, was jedes Unternehmen heute täte, wenn die Verbindungen getrennt würden (HNSRS, D4.1 §11.1). Läuft das Netzwerk seit vielen Jahren, ist diese Referenz ein modernes Kontrafaktum, nicht die Konfiguration der Unternehmen vor Jahrzehnten (D4.1 §11.2.2): Danach fragt die Folgefrage. B. Noch nicht: Die Austausche sind geplant, entworfen, hypothetisch oder beginnen gerade erst, auch zwischen bereits laufenden Anlagen. Die Referenz ist die heutige Situation ohne sie, einschließlich bereits laufender Austausche (CNSRS, D4.1 §11.1). Alternativen zu vergleichen (eine Erweiterung, eine neue Technologie) steht jeder Studie offen: Fügen Sie sie unten als Szenarien hinzu (D4.1 §4.3.3). Wann das System betrieben wird, fragt Q8.',
      options: {
        A: { label: 'A. Ja, sie finden bereits statt', description: 'Die Austausche laufen heute: Ihre Stoffströme lassen sich messen.' },
        B: { label: 'B. Noch nicht', description: 'Geplant, entworfen oder gerade erst beginnend, auch zwischen bereits bestehenden Anlagen. Auch wenn ein Teil des Austauschs läuft und ein anderer geplant ist.' },
      },
      longStanding: {
        label: "Läuft das Netz schon so lange, dass die Alternativen, die es ersetzt hat (z. B. die Kessel, die die Fernwärme sonst nutzen würde), heute nicht mehr gebaut würden?",
        yes: 'Ja: Die Referenz ist ein modernes Kontrafaktum, und die Situation vor der Symbiose ist ausgeschlossen (D4.1 §11.2.2)',
        no: 'Nein, das Netzwerk ist jung',
        unknown: 'Weiß nicht: Die Situation vor der Symbiose bleibt zulässig, wenn sie heute noch das wäre, was jedes Unternehmen vernünftigerweise täte',
      },
      plain:
        'Denken Sie an die Austausche, nicht an die Anlagen. Finden die Stoffströme zwischen den Unternehmen bereits statt, können Sie sie messen. Sind sie noch eine Idee, auch zwischen bereits laufenden Anlagen, können Sie sie nur schätzen. Sie möchten Alternativen vergleichen, etwa eine Erweiterung oder eine neue Technologie? Sie werden im Expertenmodus als Szenarien am Ende des Fragebogens hinzugefügt, unabhängig von Ihrer Antwort hier. Ein Teil des Austauschs läuft schon, ein anderer ist geplant? Antworten Sie „Noch nicht“: Die Studie misst dann, was der neue Austausch hinzufügt, und der laufende gehört zu der Lage, mit der sie vergleicht.',
    },

    q3: {
      title: 'Q3 — Welche Nachhaltigkeitsdimensionen einbeziehen? *',
      help: 'Mindestens eine ist erforderlich. Umwelt und Ökonomie sind die übliche Paarung.',
      details:
        'ENV: Ökobilanz (LCA, Life Cycle Assessment): Auswirkungen auf Klima, Ökosysteme, Ressourcennutzung. Fast immer ausgewählt. ' +
        'ECO: ökonomische Dimension, bewertet mit Lebenszykluskosten (Life Cycle Costing, LCC, D4.2). MFCA (Material Flow Cost Accounting, ISO 14051) ist eine Technik innerhalb des LCC, keine Alternative dazu; CBA und TEA bietet dieses Tool nicht an. ' +
        'SOC: soziale Ökobilanz (S-LCA). Die Auswahl fügt die sozialen Regeln hinzu (Stakeholder-Kategorien: Beschäftigte, lokale Gemeinschaft, Wertschöpfungskette). ' +
        'Die meisten veröffentlichten Studien zur industriellen Symbiose arbeiten nur mit ENV (z. B. Sokka, Daddi); einige koppeln ENV+ECO (Hashimoto, Wiktor); nur eine Handvoll fügt SOC hinzu.',
      warning: 'Mindestens eine Dimension auswählen, um fortzufahren.',
      env: 'Umwelt (LCA)',
      eco: 'Ökonomisch (LCC)',
      soc: 'Sozial (S-LCA)',
      plain:
        "Drei getrennte Bewertungen, jede mit eigener Methode und eigenen Daten: ökologisch, wirtschaftlich (Kosten über den ganzen Lebensweg, keine Kosten-Nutzen-Analyse) und sozial. Wählen Sie die, die Sie abliefern wollen. Die meisten veröffentlichten Studien machen nur die ökologische, und die ökonomische dazuzunehmen ist der übliche nächste Schritt; die soziale verlangt viel mehr Auskunft von den beteiligten Menschen, rechnen Sie also damit, sie einzuholen.",
    },

    q4: {
      title: "Q4 — Wie werden Sie die Ergebnisse nutzen und kommunizieren?",
      help: 'Mehrfachauswahl. Einige Verwendungen kombinieren sich (z. B. D + E für einen EU-PEF-Artikel).',
      details:
        'A. Interne Nutzung: Management-Kennzahlen, Vorauswahl in F&E, Entscheidungen auf Werksebene. Wenige methodische Einschränkungen. ' +
        'B. Externe Kommunikation OHNE vergleichende Aussagen (Nachhaltigkeitsberichte, Marketing-Broschüren ohne „besser als X"-Aussage). ' +
        'C. Öffentliche AUSSAGE, dass das System besser als eine Alternative mit derselben Funktion oder ihr gleichwertig ist (z. B. „dieser Zement ist grüner als OPC"), in jeder Form veröffentlicht: Bericht, Website oder wissenschaftlicher Artikel (vergleichende Aussage, ISO 14040 §3.6; D4.1 §15.3.4). Aktiviert die obligatorische kritische Prüfung nach ISO 14044 durch 3+ unabhängige Experten und deaktiviert Gewichtung. Mit Vorsicht verwenden. ' +
        'D. Ausrichtung auf Politikinstrumente der EU (digitaler Produktpass der ESPR, PEFCR-Kategorieregeln). Wendet die PEF Circular Footprint Formula via CIR-05 an (D4.1 §7.3.2: in PEF-Studien verpflichtend, für andere an der EU-Politik ausgerichtete Studien eine akzeptierte Alternative; in Situation B eine Sensitivitätsanalyse). Die strikte Berichterstattung eines einzelnen Unternehmens (CSRD, ESG) wird in Q9 angegeben, nicht hier: sie nutzt Allokation, nicht die CFF. ' +
        'E. Wissenschaftliche, begutachtete Veröffentlichung. Erfordert volle Transparenz (Datenquellen, Allokationsentscheidungen, Sensitivität). Oft mit B oder D kombiniert. Wenn der Artikel behauptet, ein System sei einer konkurrierenden Alternative überlegen oder gleichwertig, wählen Sie auch C; ein Vergleich ohne erklärten Sieger bleibt E (Lesart T4.6). ' +
        'Mehrfachauswahl möglich: Ein typischer PEF-Artikel wählt D + E.',
      options: {
        A: { label: 'A. Intern', description: 'Interne Nutzung (Management, F&E, Planung).' },
        B: { label: 'B. Extern (ohne Vergleich mit anderen Produkten)', description: 'Externe Kommunikation ohne vergleichende Aussagen.' },
        C: {
          label: 'C. Zur Veröffentlichung bestimmte vergleichende Aussage',
          description: 'Öffentliche Aussage der Überlegenheit oder Gleichwertigkeit gegenüber einer Alternative mit derselben Funktion, in jeder Form (auch Artikel).',
          warn: 'Aktiviert die OBLIGATORISCHE Panel-Review von 3+ unabhängigen Experten (ISO 14044), keine Gewichtung erlaubt.',
          warnPlain: 'Bevor die Ergebnisse veröffentlicht werden, muss ein Gremium aus mindestens drei unabhängigen Fachleuten die Studie prüfen, und die Ergebnisse dürfen nicht zu einer einzigen Note zusammengezählt werden.',
        },
        D: {
          label: 'D. EU-Politik-Alignment',
          description: 'Ausrichtung an EU-Regeln: der EU-Ökodesign-Verordnung für Produkte (ESPR) und der EU-Methode zum Umweltfußabdruck (PEF und ihre Kategorieregeln, PEFCR).',
          warn: 'Aktiviert die PEF Circular Footprint Formula (CIR-05).',
          warnPlain: 'Es gelten die EU-Regeln zum Umweltfußabdruck, nach denen recycelte und zurückgewonnene Materialien gezählt werden.',
        },
        E: { label: 'E. Akademische Publikation', description: 'Wissenschaftliche, begutachtete Veröffentlichung (zusätzlich C, wenn sie ein System über eine konkurrierende Alternative stellt oder ihr gleichstellt).' },
      },
      plain:
        "Wer das Ergebnis liest und was damit geschieht, entscheidet, wie streng die Methode sein muss. Eine interne Notiz ist der leichteste Fall. Die Ausrichtung an EU-Instrumenten (Produktpass, PEF) schreibt die EU-eigene Zählweise für recyceltes und zurückgewonnenes Material fest. Öffentlich zu behaupten, Ihr Produkt sei besser als ein anderes, ist der schwerste Fall: das verlangt eine unabhängige Prüfung durch externe Fachleute. Das gilt, wo immer Sie es sagen, auch in einem wissenschaftlichen Artikel. Mehrfachauswahl ist möglich.",
    },

    q5: {
      title: "Q5 — Wer zahlt wem, je Stoffstrom",
      help:
        "Fügen Sie pro symbiotischem Hauptstoffstrom eine Zeile hinzu und geben Sie an, wer wen bezahlt. Pflicht, wenn Sie einen Austausch, ein Netz oder ein einzelnes Unternehmen untersuchen (Q1 = A, B oder D); sonst optional.",
      details:
        "Wählen Sie für jeden Hauptstoffstrom zwischen Akteuren (Wärme, CO₂, Schlacke, Abwasser, Wasserstoff…), wer wem zahlt. Die Antwort legt fest, wie der Stoffstrom zunächst modelliert wird; seine rechtliche Einstufung wird hier nicht entschieden. " +
        "a. Wer es abgibt, zahlt dem Empfänger für die Abnahme (eine Annahmegebühr: negativer Marktwert, D4.1 §8.3.2): als Abfall modelliert, lastenfrei ab dem Punkt, an dem der Reststoff erstmals einen nicht negativen Wert erreicht, nicht am Werkstor. Zahlen heißt nicht unvermeidbar: D4.2 §6.2 verlangt zusätzlich den kausalen Vermeidbarkeitstest, je Stoffstrom im Data Collection File erklärt. " +
        "b. Niemand zahlt, oder es ist noch nicht klar: Der Test des wirtschaftlichen Werts entscheidet zwischen Nulllast und Substitution, mit Sensitivitätsanalyse (D4.1 §8.3.2). " +
        "c. Der Empfänger zahlt dem Abgebenden (positiver Marktwert, D4.1 §8.3.2): als Koppelprodukt modelliert, Substitution des verdrängten Primärmaterials mit qualitätskorrigiertem Verhältnis. Die PEF-Circular-Footprint-Formel hängt nicht an Q5: Sie kommt aus Q4=D. Würde kein Dritter für den Stoffstrom zahlen (Freedom-to-Act-Test, D4.1 §8.3.3), ist der Preis administrativ und der Stoffstrom wird als Abfall modelliert. " +
        "d. Die beiden Anlagen hängen voneinander ab: Wer es abgibt, hat seinen Prozess bewusst verändert (Qualität, Menge, Nachbehandlung), um den Empfänger zu beliefern; als bestimmendes Koppelprodukt modelliert, unabhängig vom Preis, nie lastenfrei (D4.1 §8.3.6 Schritt 2). " +
        "e. Nur eine Gesamtzahl für das ganze Netzwerk: Die Quelle liefert keine Details je Stoffstrom (typisch für aggregierte Arbeiten wie Sokka 2011). Das ist eine Grenze der Quelle, keine Modellierungsentscheidung: D4.1 §8.3.1 verbietet eine einzige netzwerkweite Regel, daher fragt das Data Collection File die Klassifikation jedes benennbaren Stoffstroms trotzdem ab. " +
        "Q5 hält fest, wer wem zahlt; die rechtlichen und wirtschaftlichen Tests (Freedom-to-Act, End-of-Waste, Nebenproduktklasse, Vermeidbarkeit, Punkt der Nulllast) werden je Stoffstrom im Abschnitt Flow classification des Data Collection File erklärt. Bei Politikstudien mit Q1=C ist Q5 meist optional.",
      plain:
        "Für jede Sache, die zwischen den Unternehmen bewegt wird (Wärme, Wasser, Schlacke, CO₂), lautet die Frage hier nur: Wer zahlt wem? Wer es abgibt, zahlt, um es loszuwerden; niemand zahlt; oder der Empfänger zahlt dafür. Hat, wer es abgibt, seinen eigenen Prozess absichtlich geändert, um es zu liefern, wählen Sie diese Option, was immer das Geld sagt. Aber Vorsicht: Ein Trockner, gebaut, um den Stoffstrom an beliebige Käufer zu verkaufen, ist keine Interdependenz. Wählen Sie dann „Der Empfänger zahlt dem Abgebenden“ und geben Sie den Trockner bei den eigens errichteten Anlagen an. Gibt Ihre Quelle nur eine Zahl für das ganze Netz, wählen Sie die letzte Option: Jeder benennbare Stoffstrom wird trotzdem abgefragt. Ob ein Stoffstrom rechtlich Abfall ist, klärt später das Data Collection File.",
    },

    q6a: {
      title: 'Q6a — Sektor',
      help: 'Der Hauptsektor des Falls, als Beschreibung. Die Sektorregeln von D4.1 §20-§24 folgen dem Sektor jedes ausgetauschten Stoffstroms, der in der Stoffstromtabelle angegeben wird.',
      details:
        'Der Sektor beschreibt den Fall und öffnet einige sektorspezifische Felder im Data Collection File; die Sektorregeln von D4.1 §20-§24 folgen dem für jeden Stoffstrom angegebenen Sektor, weil die Kapitel dem folgen, was ausgetauscht wird. Wählen Sie die nächste Übereinstimmung zum dominanten Sektor des Falls (Akteur mit größtem Beitrag in Masse/Energie/Wert). ' +
        'Beispiele: Zellstoff und Papier für Sokka 2011 (UPM Kymi); Zement / Bau für Hashimoto 2010 (Kawasaki); Textil / Leder für Daddi 2017 (Gerbereicluster); Abwasser / Schlamm / Biofabriken für Wiktor 2018; Chemie / Düngemittel für Leiva 2025 Escombreras; Biobasierte Polymere für Briassoulis. ' +
        'Für gemischte Fälle Multi-Sektor verwenden.',
      options: {
        none: '(keiner)',
        agriculture_agrifood_biorefineries: 'Landwirtschaft / Agri-Food / Bioraffinerien',
        biobased_polymers: 'Bio-basierte Polymere',
        plastics_packaging: 'Kunststoffe und Verpackung',
        pulp_paper: 'Zellstoff und Papier',
        chemicals_fertilizers: 'Chemie / Düngemittel',
        cement_construction: 'Zement / Bau',
        steel_metals: 'Stahl und Metalle',
        energy_utilities: 'Energie / Versorgung',
        wastewater_sludge_biofactories: 'Abwasser / Schlämme / Biofabriken',
        textile_leather: 'Textil / Leder',
        waste_valorization: 'Abfallvalorisierung',
        food_production: 'Lebensmittelproduktion',
        multi_tenant_urban_building: 'Mehrmieter-Stadtgebäude',
        multi_sector: 'Multi-Sektor',
        other: "Sonstige",
        wastewater_biofactories: 'Abwasser / Schlämme / Biofabriken (legacy)',
        agri_food: 'Agri-Food / Bioraffinerien (legacy)',
        process_industry: 'Prozessindustrie (legacy)',
      },
      plain:
        'Der Hauptsektor des Falls: die Tätigkeit des Unternehmens mit dem größten Anteil an Masse, Energie oder Wert. Er beschreibt den Fall; die Sektorregeln der Leitlinien folgen dem, was jeder Stoffstrom ist, und das geben Sie in der Stoffstromtabelle an. Erstreckt sich der Fall über mehrere Sektoren, wählen Sie Multi-Sektor.',
    },

    q6b: {
      title: 'Q6b — Technologiereife (TRL)',
      details:
        'TRL der dominanten oder kritischen Technologie im symbiotischen Netzwerk. Bestimmt die Wahl der Datenqualität im Sachbilanzinventar (gemessen, Literatur oder ingenieurtechnische Schätzung) und das nachgelagerte Unsicherheitsbudget. ' +
        'Gemeint ist der TRL der Schlüsseltechnologie selbst, nicht ihrer Einführung: eine ausgereifte Technologie, die dieselbe Art von Input im selben Maßstab wie anderswo behandelt und in diesem Netzwerk oder dieser Region erstmals eingesetzt wird, bleibt TRL 9, und die Neuheit zeigt sich in der Datenqualität (Lesart T4.6); ein ausgereiftes Verfahren, angewandt auf einen nie im großen Maßstab behandelten Input, ist ein Austausch mit niedrigem TRL (D4.1 §9.3.5). ' +
        'TRL 9 = voller kommerzieller Betrieb (Kalundborg, Sokka). ' +
        'TRL 7-8 = erste Pilotanlage ihrer Art / vorkommerzielle Einheit. ' +
        'TRL 5-6 = laborvalidierter Prototyp, Demo in relevantem Maßstab. ' +
        'TRL <5 = frühe F&E, nur im Labormaßstab; große Unsicherheit, Szenarien empfohlen.',
      options: {
        TRL9: 'TRL 9: voll in Betrieb',
        'TRL7-8': 'TRL 7-8: Pilot / vorkommerziell',
        'TRL5-6': 'TRL 5-6: Prototyp',
        'TRL<5': 'TRL <5: frühe Forschung und Entwicklung',
      },
      plain:
        "Wie ausgereift die Schlüsseltechnologie ist: im kommerziellen Betrieb, erste Pilotanlage, Prototyp, oder noch im Labor. Je weniger ausgereift, desto mehr sind Ihre Zahlen Schätzungen statt Messungen, und desto mehr muss das Ergebnis seine eigene Unsicherheit mittragen. Beurteilen Sie die Technologie selbst, nicht ob sie hier neu ist: ein erprobtes Verfahren, das in Ihrer Region erstmals eingesetzt wird, bleibt ausgereift, sofern es dieselbe Art von Material wie anderswo behandelt.",
    },

    q7: {
      title: 'Q7 — Wie konzentriert sind die wichtigsten Wechselwirkungen?',
      help: 'Sie bestimmt, wie die Wirkungsabschätzung regionalisiert wird. Der Transport wird für jeden Austausch explizit modelliert, unabhängig von der Antwort; die Break-even-Distanz wird im Data Collection File für jeden Stoffstrom abgefragt. Partner in verschiedenen Regionen oder Ländern: „Überregional“; „Regional“ nur, wenn alle Standorte in einer Region liegen.',
      envOnly: "Nur mit der ökologischen Dimension: Der erste Teil legt fest, wie die Wirkungsabschätzung regionalisiert wird; der Referenzmarkt unten dient auch der Kostenbewertung.",
      details:
        'D4.1 §12.2.3: Ein globaler oder nationaler Durchschnitts-Charakterisierungsfaktor erfasst die Bedeutung eines Systems nicht, dessen wichtigste Wechselwirkungen stark lokal sind (z. B. eine Wasserteilungs-Synergie in einer trockenen Region). A. Ein Standort oder benachbarte Anlagen: standortspezifische Faktoren für Wasserknappheit, Eutrophierung und Versauerung, und die Maßstabsabweichung wird angezeigt, wo regionale Faktoren auf Standortebene angewandt werden (§12.3.3). B. Innerhalb einer Region: regionalisierte Faktoren, z. B. die länderspezifischen Faktoren nach Seppälä / Posch für ein regionales Cluster (§12.3.3). C. Über Regionen oder Grenzen hinweg: räumlich explizite Faktoren am Ort jeder Emission. Der Transport hängt nie von dieser Antwort ab: Jede Verbindung ist ein eigener Prozess im Vordergrundsystem mit Primärdaten, und GIS oder Routenplanung wird für jeden Austausch empfohlen (§12.3.1). Der zweite Teil fragt nach dem Markt, aus dem die ersetzten Produkte stammen: Hintergrund-Mixe und Referenzszenario werden darauf bezogen, in der Regel national oder subnational, kontinental nur für weltweit gehandelte Güter ohne subkontinentalen Markt (§11.3.1).',
      options: {
        A: { label: 'A. Ein Standort', description: 'Ein Standort oder benachbarte Anlagen: Die Wechselwirkungen sind stark lokal.' },
        B: { label: 'B. Regional', description: 'Mehrere Standorte innerhalb einer Region.' },
        C: { label: 'C. Überregional', description: 'Standorte über Regionen oder Grenzen hinweg.' },
      },
      market: {
        label: 'Referenzmarkt: Woher kämen die ersetzten Produkte?',
        help: 'Wo die Unternehmen ohne die Austausche kaufen würden, was die Austausche ersetzen – nicht der Markt der Symbioseprodukte. Optional. Beispiel: Für ein Nebenprodukt, das als Futter dient, woher das Sojaschrot käme, das es ersetzt.',
        region: 'Land oder Region',
        regionPlaceholder: 'z. B. Italien, Katalonien, EU',
        scope: {
          unset: 'Keine Antwort',
          national: 'National',
          sub_national: 'Subnational (eine Region innerhalb eines Landes)',
          continental: 'Kontinental (nur für weltweit gehandelte Güter)',
        },
      },
      plain:
        'Wie nah die wichtigsten Wechselwirkungen zwischen den Unternehmen beieinander liegen: an einem Standort, innerhalb einer Region oder über Regionen oder Grenzen hinweg. Das entscheidet, wie lokal die Umweltwirkungen bewertet werden: Wasser- oder Luftverschmutzung neben einem Standort zählt anders als dieselbe Menge über ein Land verteilt. Der Transport wird in jedem Fall gezählt. Sagen Sie dann, woher die Produkte, die die Symbiose ersetzt, sonst kämen: aus einem Land, einer Region oder, bei weltweit gehandelten Gütern, einem Kontinent. Partner in verschiedenen Regionen oder Ländern: „Überregional“; „Regional“ nur, wenn alle Standorte in einer Region liegen.',
    },
    q8: {
      title: 'Q8 — Zeithorizont der Studie',
      invalid: "Geben Sie die Jahre als Zahl über 0 an (höchstens {{max}}); das Betriebsjahr zwischen 1900 und 2200.",
      invalidShort: "Jahre: eine Zahl über 0, höchstens 500",
      help: 'Optional. Ein Horizont für LCA und LCC gleichermaßen.',
      horizonWarning: 'Über {{threshold}} Jahre: Die Studie muss abschätzen, wie sich Energie und Märkte verändern (zukünftiger Hintergrund für LCA und LCC).',
      details: 'Die Deliverables verlangen einen Zeithorizont für LCA, LCC und S-LCA (D4.2 §11, D4.1 §14). Zukünftige Hintergrundszenarien (SSP/RCP) kommen in beiden hinzu, wenn das System in einem zukünftigen Jahr betrieben wird (D4.1 §9.3.5, §12.3.2), wenn die Schlüsseltechnologie unter TRL 7 liegt (Q6b) oder wenn der Analysezeitraum oder die Lebensdauer der Hauptanlagen 15 Jahre übersteigt (D4.2 §9.3, das den Wert ohne Quelle angibt; er lässt sich in den erweiterten Einstellungen ändern). Ohne Antwort gilt als Betriebsjahr das Jahr der Studie. Der Analysezeitraum ist die von der Studie abgedeckte Zeitspanne; in der Regel entspricht er der technischen Lebensdauer der Hauptanlagen (D4.2 §9). Die Lebensdauer der Hauptanlagen ist zugleich der Abschreibungszeitraum ihrer Investitionsgüter, gleich in LCA und LCC (D4.1 §6.3.3, §14.2.2); Anlagen mit anderer Lebensdauer gehören in die Datenerhebungsdatei.',
      start: {
        label: 'In welchem Jahr wird das System betrieben, oder in welchem Jahr soll es betrieben werden?',
        options: {
          unset: 'Keine Antwort',
          now: 'Jetzt: das Jahr der Studie',
          future: 'Ein zukünftiges Jahr',
        },
        yearPlaceholder: 'z. B. 2030',
      },
      period: {
        label: 'Wie viele Jahre verfolgt die Studie das System (Analysezeitraum oder Projekthorizont)?',
        placeholder: 'z. B. 25; leer für ein Bild eines Jahres',
      },
      lifetime: {
        label: 'Technische Lebensdauer der Hauptanlagen: wie lange die Anlagen physisch halten, nicht der Projekthorizont (zugleich ihr Abschreibungszeitraum)',
      },
      placeholder: 'z. B. 20',
      unit: 'Jahre',
      plain:
        'Über welche Jahre betrachtet die Studie das System? Beschreibt sie, wie die Dinge heute funktionieren, genügt ein Bild der Gegenwart. Geht es um eine Anlage, die erst in einem späteren Jahr läuft, oder verfolgt sie das System über Jahrzehnte, hängt das Ergebnis davon ab, wie sich Strom, Brennstoffe und Märkte verändern, und das Werkzeug bittet Sie um eine Einschätzung dieser Zukunft: dieselbe Zukunft für die ökologische und die wirtschaftliche Betrachtung. Halten die Anlagen länger als 15 Jahre, muss die Studie berücksichtigen, wie sich Energie und Märkte in diesen Jahren verändern.',
    },
    q9: {
      title: "Q9 — Welche Entscheidung unterstützt die Studie, und wie weit reichen ihre Folgen? *",
      help: 'Pflicht. Sie legt die Modellierungssituation fest (ILCD A, B, C1 oder C2); Q1 beschreibt nur den Gegenstand.',
      details: "Tabelle 1 in D4.1 klassifiziert die Studie nach der unterstützten Entscheidung und der Größenordnung ihrer Folgen, nicht nach ihrem Gegenstand (D4.1 §4.2.3). Mikro (Situation A) ist der Standard für Entscheidungen über einzelne Austausche und Anlagen. Strukturell (Situation B) gilt, wenn die Entscheidung die installierte Kapazität eines Marktes verändert: Das ILCD Handbook nimmt das an, wenn die jährliche Nachfrage oder das jährliche Angebot, das die Entscheidung einem Markt hinzufügt oder entzieht, die Kapazität übersteigt, die dieser Markt jedes Jahr erneuert, gerechnet mit höchstens 5 % (z. B. erneuern 10 Mt Anlagen mit 25 Jahren Lebensdauer 0,4 Mt pro Jahr). Die Planung eines neuen Parks, eine regionale Umstrukturierung oder ein Programm brauchen dieses Screening (Mattila et al. 2012); ohne es bleibt die Studie A, mit B als Sensitivitätsanalyse. Ein bestehendes Netzwerk zu dokumentieren, oder ein Unternehmensbericht, der anrechnet, was seine Austausche anderswo einsparen, ist Situation C1 (Substitution, §7.2.3); der Bericht eines einzelnen Unternehmens, der jede Gutschrift für seine Austausche ausschließt, ist C2 (Allokation, keine Gutschriften, §7.2.3), mit Kosten nur auf Unternehmensebene (Entwurfsentscheidung von T4.6).",
      examples: {
        micro: "Zum Beispiel: Sie möchten wissen, ob es sich lohnt, Ihr Sägemehl an das benachbarte Pelletwerk abzugeben, um den Austausch zu beginnen, fortzuführen oder zu ändern.",
        structural: "Zum Beispiel: ein regionales Programm, groß genug, um zu ändern, wie viel der Markt der Region produziert; der Analyst muss die Marktprüfung dokumentieren. Eine Region, die eine Biogasanlage für drei Unternehmen mitfinanziert, ist kein solcher Fall: Ihre Wirkungen bleiben in den Anlagen (die Antwort, deren Wirkungen in den Anlagen bleiben), es sei denn, der Analyst zeigt, dass sie verändert, was auf dem Gasmarkt gebaut wird.",
        none: "Zum Beispiel: Sie möchten beschreiben, was ein bestehendes Austauschnetz heute leistet, für einen Bericht, ohne etwas zu entscheiden.",
        corporate_report: "Zum Beispiel: der Nachhaltigkeitsbericht nur Ihres Unternehmens (CSRD, die EU-Richtlinie zur Nachhaltigkeitsberichterstattung): der Nutzen Ihrer Austausche für andere wird nicht gezählt.",
      },
      // guided mode: the one plain term for the ILCD market screening (Fable, UX round 6, P3-09, P4-17)
      optionsPlain: {
        structural: "Sie unterstützt eine Wahl, die verändert, wie viel ein Markt oder Sektor produziert, über die jährlich erneuerte Kapazität hinaus (die Marktprüfung muss dokumentiert sein)",
      },
      options: {
        micro: 'Sie untersucht oder unterstützt eine Wahl, auch eine hypothetische ohne benannten Entscheider, und ihre Wirkungen bleiben in den beteiligten Anlagen (Situation A)',
        structural: "Sie unterstützt eine Wahl, die verändert, wie viel ein Markt oder Sektor produziert, über die jährlich erneuerte Kapazität hinaus (Situation B; das Screening muss dokumentiert sein)",
        none: "Keine Wahl: Sie dokumentiert, was ein bestehendes Netzwerk oder System leistet, einschließlich dessen, was es anderswo einspart (Situation C1)",
        corporate_report: "Bericht eines einzelnen Unternehmens, der jede Gutschrift für das ausschließt, was seine Austausche anderswo vermeiden, z. B. strikte ESG-/CSRD-Bilanzierung (Situation C2)",
      },
      screening: {
        labelPlain: 'Ist die Marktprüfung dokumentiert? Das heißt: Übersteigt die jährliche Menge, die die Entscheidung dem betroffenen Markt hinzufügt oder entzieht, die Kapazität, die dieser Markt jedes Jahr erneuert (höchstens 5 %)? Ohne Antwort gilt sie als Nein.',
        label: 'Ist dokumentiert, dass die jährliche Menge, die die Entscheidung dem betroffenen Markt hinzufügt oder entzieht, die Kapazität übersteigt, die dieser Markt jedes Jahr erneuert (höchstens 5 %)? Ohne Antwort gilt sie als Nein.',
        yes: 'Ja, es ist dokumentiert (Situation B)',
        no: 'Nein (Situation A, mit Situation B als Sensitivitätsanalyse)',
      },
      plain:
        "Wozu dient die Studie? Meistens untersucht oder stützt sie eine Wahl, deren Wirkungen in den beteiligten Anlagen bleiben, auch wenn noch niemand entscheiden muss. Erst wenn die Änderung größer ist als das, was der Markt jedes Jahr erneuert, und Sie das zeigen können, ändert sich die Art der Studie; wenn Sie einen neuen Park planen, bitten Sie den Analysten um die Marktprüfung. Wenn Sie nur ein bereits laufendes Netzwerk beschreiben oder die Zahlen eines Unternehmens ohne Gutschrift für seine Austausche berichten, sagen Sie es: Jeder Fall wird anders modelliert.",
    },
    q10: {
      title: 'Q10 — Dient die Studie einem öffentlichen Ziel oder einem öffentlichen Entscheidungsträger? *',
      help: 'Pflicht, wenn die ökonomische Dimension aktiv ist: Sie entscheidet, ob die gesellschaftliche LCC ergänzt wird.',
      details: 'D4.2 §2.3 ergänzt eine gesellschaftliche LCC (Net Tax Factor, monetarisierte Externalitäten, sozialer Diskontsatz), wenn die Studie einem Ziel der öffentlichen Politik oder der Raumplanung dient, und §2.2 bindet die Wahl des LCC-Typs an die Perspektive des Entscheiders. Wer entscheidet: die Stelle, die die Studie beauftragt oder nutzen wird. Ein öffentlicher Partner im Netzwerk (ein kommunaler Fernwärmebetrieb, eine öffentliche Kläranlage) macht das Ziel nicht von sich aus öffentlich: Seine öffentlichen Kapitalkosten gehen auf Ebene der einzelnen Einheit (D4.2 §9.2) in eine Kostenrechnung auf Unternehmensebene ein. Antworten Sie mit Ja, wenn diese öffentliche Stelle über den Fall entscheidet oder ein öffentlicher Plan oder eine Politik die Studie nutzen wird. Eine Gemeinde, die einen Ökopark plant, oder ein Versorger, der eine Fernwärmeanbindung auslegt, antworten mit Ja. Die strikte Berichterstattung eines einzelnen Unternehmens (Q9: Unternehmensbericht, Situation C2) behält die Kostenrechnung auf Unternehmensebene (eine Designentscheidung von T4.6), und das Tool sagt es Ihnen.',
      options: {
        yes: 'Ja: ein Ziel der öffentlichen Politik oder Planung oder ein öffentlicher Entscheidungsträger (ergänzt die gesellschaftliche LCC)',
        no: 'Nein: eine private Entscheidung oder die eigene Rechnung eines Unternehmens, auch mit einer öffentlichen Stelle unter den Partnern',
      },
      plain:
        'Antworten Sie mit Ja, wenn die Studie eine öffentliche Entscheidung vorbereiten soll oder von einer öffentlichen Stelle beauftragt wird: einer Gemeinde, einer Region, einem öffentlichen Versorger, einer Regulierungsbehörde, einem Plan. Dann kommt eine zweite ökonomische Lesart aus Sicht der Gesellschaft hinzu: Steuern werden anders gezählt, und Wirkungen, die niemand in Geld bezahlt. Für die eigene Bilanz eines Unternehmens bleibt die ökonomische Lesart auf Unternehmensebene. Entscheidend ist, wer die Studie beauftragt oder nutzen wird, nicht ob eine öffentliche Stelle im Netzwerk ist. Beispiel: Ein Stahlwerk untersucht den Verkauf von Wärme an das kommunale Netz, Antwort nein; die Gemeinde entscheidet, ob sie sich anschließt, Antwort ja.',
    },

    q11: {
      title: "Q11 — Was vergleicht die Studie?",
      help: "Optional. Sie legt die Basis der funktionellen Einheit fest; ohne Antwort gilt die funktionsorientierte Einheit von D4.1 §5.3.1.",
      details: "D4.1 verlangt, dass die funktionelle Einheit die Hauptfunktion des Systems widerspiegelt (§20.3.2, §22.3.2, §24.3.1): eine inputbasierte Einheit (z. B. Behandlung von 1 Tonne Abfall), wenn die Studie Entsorgungswege oder die Leistung einer Anlage oder Dienstleistung vergleicht; eine outputbasierte Einheit (z. B. 1 kg Produkt, 1 MJ Energie), wenn sie Produkte mit Marktalternativen vergleicht oder eine Substitutionsaussage stützt; ein System funktioneller Einheiten, wenn beide Funktionen gleichrangig sind (D4.1 §5.3.2). D4.2 §3.1 verlangt für die LCC eine doppelte Einheit (behandelter Abfall + erzeugter Output), wenn die Produktsubstitution die Studie leitet: Die beiden Deliverables weichen ab; das Tool folgt für die LCA der D4.1 und weist auf den Unterschied hin.",
      options: {
        unset: 'Weiß nicht / nichts wird verglichen (das Tool nutzt eine Einheit, die auf der erbrachten Leistung beruht)',
        waste_treatment: "Wie ein Reststoff behandelt wird: Behandlungswege, Leistung einer Anlage oder Dienstleistung (inputbasierte Einheit)",
        product_substitution: "Produkte gegenüber Marktalternativen: was das zurückgewonnene Produkt ersetzt (outputbasierte Einheit)",
        co_primary: "Beides: Behandlungsleistung und Produkte zählen gleich viel (System funktioneller Einheiten)",
      },
      plain:
        "Worum geht es beim Vergleich wirklich? Lautet die Frage, wie ein Reststoff am besten behandelt wird (verbrennen, vergären, kompostieren), wird das Ergebnis pro Tonne behandelten Reststoffs gezählt. Lautet sie, ob das zurückgewonnene Produkt besser ist als das, was es ersetzt, wird pro Produkteinheit gezählt. Zählt beides gleich viel, werden beide nebeneinander gezählt.",
    },
    q12: {
      title: 'Q12 — Nutzt die Symbiose eigens errichtete Anlagen?',
      help: 'Optional, gefragt, wenn LCA oder LCC aktiv sind: Leitungen, Anlagen, Lager oder Ausrüstung, die für den Austausch gebaut wurden, heute oder vor Jahren, ob sie ein Unternehmen nutzt oder mehrere.',
      details: 'D4.2 §4.2 fragt, ob das Netzwerk neue, eigens errichtete und gemeinsam genutzte Anlagen braucht: Wenn ja, gehören deren CAPEX und laufende OPEX in die Kostenaufstellung und werden auf die begünstigten Partner verteilt. D4.1 §6.3.3 schließt die für das Symbioseszenario spezifischen Investitionsgüter und Infrastrukturen ein, abgeschrieben über die technische Lebensdauer jeder Anlage (Q8). Sind LCA und LCC beide aktiv, aktiviert ein Ja außerdem die Regeln, die Investitionsgüter zwischen beiden abgleichen (IR-13, B-06); für Parks und Programme mit sozialer Dimension die S-LCA-Indikatoren für gemeinsame Investitionen (CIR-08). Der profitierende Partner kann ein einzelnes Unternehmen sein.',
      options: {
        unset: 'Keine Antwort',
        yes: 'Ja: Für den Austausch wurde etwas gebaut (eine Leitung, eine Anlage, ein Trockner, ein Tank), auch wenn es nur ein Unternehmen nutzt',
        no: 'Nein: Der Austausch nutzt nur Anlagen, die es ohnehin gäbe',
      },
      plain:
        'Antworten Sie mit Ja, wenn etwas gebaut wurde oder gebaut werden muss, damit der Austausch stattfindet: eine Leitung, eine Aufbereitungsanlage, ein Tank, ein Trockner, auch wenn es vor Jahren gebaut wurde. Seine Kosten und sein Fußabdruck gehen dann in die Studie ein und werden dem zugerechnet, der davon profitiert: ganz einem Unternehmen, wenn nur es die Anlage nutzt, aufgeteilt, wenn mehrere sie nutzen.',
    },

    q2dCard: {
      title: 'Alternative Szenarien (optional)',
      help:
        'Jede Studie kann Alternativen mit ihrer Ausgangssituation vergleichen (D4.1 §4.3.3).',
    },

    advancedCard: {
      title: 'Erweiterte Overrides (Expertenmodus)',
      activeKeys_one: '{{count}} aktiver Schlüssel',
      activeKeys_other: '{{count}} aktive Schlüssel',
      invalid: "Erweiterte Einstellungen (ein Wert ist ungültig)",
    },
    scopeNotePlain: 'Das Tool rechnet nicht: Es sagt Ihnen, wie die Studie zu machen ist und welche Daten zu sammeln sind. Die Berechnungen macht danach ein Analyst.',
    editing: {
      saved: "Sie bearbeiten den gespeicherten Fall „{{name}}“.",
      notSaved: "Diese Antworten sind noch nicht gespeichert: Ermitteln Sie die Konfiguration und speichern Sie den Fall dann auf der Ergebnisseite.",
    },
  },

  flows: {
    // guided-mode wording of the flows table (UX round 2026-11-03)
    plainHeaders: {
      q5: 'Wer zahlt wem',
      sector: 'Sektor des Ausgetauschten (optional)',
      configuration: 'Art der Wiederverwendung (optional)',
    },
    q5Note: 'Antworten Sie mit der heutigen Regelung: vereinbart oder vorgesehen, wenn der Austausch noch nicht läuft. Das ist eine Ausgangsannahme, kein Ergebnis: ändert die Studie, wer wen bezahlt, kommen Sie zurück und passen Sie es an. Wählen Sie „Niemand zahlt, oder es ist noch nicht klar“, wenn es wirklich offen ist.',
    emptyHint: 'Keine Stoffströme. Fügen Sie mindestens einen hinzu, um Q5 pro Stoffstrom zu charakterisieren.',
    headers: { id: 'ID', name: 'Name', q5: "Wer zahlt wem (Q5)", sellable: 'An Dritte verkaufbar?', sector: 'Sektorkapitel der D4.1', configuration: "Konfiguration (D4.1)" },
    q5Unset: "— wählen, wer wen bezahlt",
    sellable: { unset: '— nicht beantwortet', yes: 'Ja', no: 'Nein' },
    sellableHint: "Würde der Partner diesen Stoffstrom nicht abnehmen, könnte der Abgebende ihn an jemand anderen zu einem positiven Preis verkaufen? Ja spricht für einen als Koppelprodukt modellierten Stoffstrom. Nein spricht für sich allein noch nicht für Abfall: Ein einziger Abnehmer, der zahlt, was ein unabhängiger Käufer zahlen würde (der Preis des Produkts, das der Stoffstrom ersetzt, abzüglich seiner Mehrkosten für die Nutzung), spricht trotzdem für ein Koppelprodukt; ein kostenlos abgegebener Stoffstrom oder eine Zahlung, die nur Kosten teilt, spricht für einen als Abfall modellierten Stoffstrom (D4.1 §8.3.3). Optional: Das Ergebnis vermerkt, wenn die Antwort nicht dazu passt, wer wem zahlt.",
    sectorHint: 'Wählen Sie das Sektorkapitel von D4.1 nach dem, was ausgetauscht wird, nicht nach dem Unternehmen: landwirtschaftliche und agroindustrielle Reststoffe gehören zu Agrar/Lebensmittel (§20); Siedlungs- oder gemischte Abfälle einschließlich Bioabfall (organische Fraktion des Restmülls, Lebensmittelabfälle aus Haushalten) zu Abfallverwertung (§24); Klärschlamm und behandeltes Abwasser, auch als Wasser wiederverwendet, zu Abwasser (§22); ein aus einem Stoffstrom gewonnenes Produkt oder ein Energieträger (Biomethan, Gärrest, Strom) zum Kapitel dieses Stoffstroms. Wo sich §20 und §24 beim Bioabfall überschneiden, entscheidet die Herkunft (Lesart T4.6 von D4.1 §19.3). Optional: Das Ergebnis listet die Regeln des Kapitels. D4.1 hat nur für diese biobasierten Sektoren Sektorkapitel: für Stahl, Zement, Wärme, Papier oder Chemie wählen Sie „— keiner davon“, dann gelten nur die allgemeinen Kapitel. Holz und Waldreststoffe (Sägemehl, Rinde, Lignin, Schwarzlauge) haben kein Sektorkapitel: Wählen Sie „— keiner davon“.',
    sectorNone: '— keiner davon',
    configurationHint: "Die typische Konfiguration des Stoffstroms in seinem Sektorkapitel (D4.1 §20.1-§24.1): Das Ergebnis nennt das konventionelle Produkt, das er ersetzt. Wählen Sie zuerst den Sektor. Passt keine Konfiguration zu Ihrem Stoffstrom (zum Beispiel Bioabfälle, die zu Materialien oder Biokunststoffen verarbeitet werden, was D4.1 nur für agroindustrielle Reststoffe beschreibt, §20.1), lassen Sie „keine davon / nicht beantwortet“: Sobald der Sektor gewählt ist, gelten die Regeln seines Kapitels trotzdem.",
    configurationNone: "— keine davon / nicht beantwortet",
    plainConfigurationHint: "„Art der Wiederverwendung“ ist optional. Passt keine der aufgeführten Arten zu Ihrem Austausch (zum Beispiel Bioabfälle, die zu Materialien oder Biokunststoffen verarbeitet werden), lassen Sie „keine davon / nicht beantwortet“: Die Regeln des gewählten Sektors gelten trotzdem.",
    configurations: {
      agrifood_ad_bioenergy_fertiliser: "Organische Abfälle zu Bioenergie und Dünger (Vergärung/Kompostierung)",
      agrifood_feed_bioconversion: "Agrar- und Lebensmittelnebenprodukte zu Futtermitteln (Biokonversion)",
      agrifood_platform_chemicals: "Agrarreststoffe zu Plattformchemikalien / Biokunststoffen",
      agrifood_high_value_compounds: "Agroindustrielle Reststoffe zu hochwertigen Verbindungen",
      agrifood_nutrient_recovery: "Nährstoffrückgewinnung als Bodenverbesserer / Dünger",
      plastics_mechanical_recycling: "Mechanisches Recycling (offener oder geschlossener Kreislauf)",
      plastics_chemical_recycling: "Chemisches Recycling (thermochemisch/Depolymerisation)",
      plastics_reusable_packaging: "Mehrwegverpackungssysteme (PSS)",
      plastics_biobased_packaging: "Biobasierte / biologisch abbaubare Verpackungen",
      plastics_upcycling: "Upcycling und Dekontamination für hochwertige Kreisläufe",
      wastewater_nutrient_recovery: "Nährstoffrückgewinnung (P und N) zu Düngern",
      wastewater_sludge_to_energy: "Abwasser/Klärschlamm zu Energie (Biogas/KWK oder Aufbereitung)",
      wastewater_sludge_pyrolysis: "Klärschlammpyrolyse zu Biokohle und Energieträgern",
      wastewater_water_reuse: "Wasserrückgewinnung und -wiederverwendung",
      wastewater_screening_srf: "Rechengut zu Ersatzbrennstoff für die Industrie",
      wastewater_microalgae: "Mikroalgen-Bioraffinerien auf Abwasser",
      textiles_fibre_to_fibre: "Faser-zu-Faser-Recycling (geschlossener Kreislauf)",
      textiles_downcycling: "Downcycling zu Vliesstoffen und Verbundwerkstoffen (offener Kreislauf)",
      textiles_chemical_valorisation: "Chemische Verwertung zu Biochemikalien/Monomeren",
      textiles_recycled_carbon_fibre: "Recycelte Carbonfaser für technische Textilien",
      textiles_pss_reuse: "Produkt-Service-Systeme (PSS) und Wiederverwendung",
      wv_srf_coprocessing: "Siedlungsabfall/EBS zu Energie (Mitverbrennung)",
      wv_biowaste_nutrients_energy: "Bioabfall zu Nährstoffen und Energie",
      wv_tailings_construction: "Industrielle Reststoffe/Bergbaurückstände zu Baustoffen und Metallen",
      wv_weee_urban_mining: "Elektroaltgeräte und Urban Mining",
      wv_plastic_upcycling: "Upcycling von Kunststoffabfällen (mechanisch/thermochemisch)",
    },
    namePlaceholder: 'z. B. Rinde, Sägewerk → Papierfabrik',
    addButton: 'Stoffstrom hinzufügen',
    removeAria: '{{id}} entfernen',
    options: {
      a: "a. Wer es abgibt, zahlt dem Empfänger für die Abnahme",
      b: "b. Niemand zahlt, oder es ist noch nicht klar",
      c: "c. Der Empfänger zahlt dem Abgebenden",
      d: "d. Die beiden Anlagen hängen voneinander ab (eine wurde für die Belieferung der anderen umgebaut)",
      e: "e. Nur eine Gesamtzahl für das ganze Netzwerk",
    },
    plainEmpty: 'Noch kein Austausch. Fügen Sie alles hinzu, was zwischen den Unternehmen fließt (Molke, Sägemehl, Wärme, Wasser …).',
    plainNameHint: 'Wer abgibt und wer empfängt, wird später im Netzeditor des Data Collection File gezeichnet; Sie können es schon in den Namen schreiben (z. B. „Rinde, Sägewerk → Papierfabrik“).',
    plainSectorHint: 'Optional. Wählen Sie einen Sektor nur, wenn das Ausgetauschte zu einem der aufgeführten biobasierten Sektoren gehört (Agrar/Lebensmittel, Kunststoffe, Abwasser, Textilien, Abfall). Für Holz, Sägemehl, Wald- oder Papierfabrikreststoffe, Stahl, Zement oder Wärme lassen Sie „— keiner davon“. Biogas, Biomethan oder Gärreste erhalten den Sektor dessen, woraus sie gemacht sind: Lebensmittelabfälle aus Haushalten oder Kommunen → „Abfallvalorisierung“; Reststoffe aus Landwirtschaft oder Lebensmittelindustrie → „Landwirtschaft / Agri-Food / Bioraffinerien“; Klärschlamm → „Abwasser / Schlämme / Biofabriken“. Im Zweifel lassen Sie es: Der Analyst kann es festlegen.',
  },

  scenarios: {
    intro: 'Ein Szenario ändert einige Antworten des Fragebogens, und die Engine rechnet es neben dem Fall: Die Ergebnisseite zeigt, was die Änderung an der Konfiguration und an den Pflichten bewirkt. Wer wem zahlt, kann sich je Stoffstrom ändern. Wohin die Stoffströme gehen (auf eine Deponie statt zu einem Partner, ein neuer Partner, ein Partner, der ausscheidet), wird als eigenes Netzwerk des Szenarios im Netzwerk-Editor des Data Collection File gezeichnet, und der Vergleich sagt, was sich ändert; Entfernungen und Preise bleiben in den Szenarioannahmen jedes Stoffstroms. Aus den Netzwerken wird kein Ergebnis berechnet.',
    emptyHint: 'Noch keine alternativen Szenarien.',
    headers: { id: 'ID', label: 'Bezeichnung' },
    labelPlaceholder: 'z. B. Zukünftige Erweiterung / TRL9 Ramp-up',
    addButton: 'Szenario hinzufügen',
    removeAria: '{{id}} entfernen',
    removeButton: 'Entfernen',
    removeConfirm_zero: 'Szenario „{{name}}“ entfernen?',
    removeConfirm_one: 'Szenario „{{name}}“ mit seiner Änderung entfernen?',
    removeConfirm_other: 'Szenario „{{name}}“ mit seinen {{count}} Änderungen entfernen?',
    removeConfirmNetwork: 'Das dafür im Data Collection File gezeichnete Netz bleibt gespeichert, wird aber von keinem Szenario mehr genutzt und nicht exportiert.',
    addChange: "Änderung hinzufügen",
    pickQuestion: "Frage",
    newAnswer: "Neue Antwort",
    flowQ5Title: 'Wer zahlt wem, je Stoffstrom',
    removeChange: "Diese Änderung entfernen",
    noChanges: "Noch keine Änderung: das Szenario entspricht dem Fall.",
    jsonToggle: "Als JSON bearbeiten (Fachleute)",
    otherKeys_one: "{{count}} weitere Änderung als JSON",
    otherKeys_other: "{{count}} weitere Änderungen als JSON",
    changesCount_one: "{{count}} Änderung",
    changesCount_other: "{{count}} Änderungen",
    questions: {
      screening: "Ist die Marktprüfung dokumentiert?",
      longStanding: "Läuft das Netz schon so lange, dass die ersetzten Alternativen heute nicht mehr gebaut würden?",
      startYear: "Betriebsjahr",
      marketRegion: "Referenzmarkt: Land oder Region",
      marketScope: "Referenzmarkt: Ausdehnung",
    },
    notAnswered: "nicht beantwortet",
    noneChosen: "keine",
    invalidJson: "Alternativszenarien: Das JSON von {{names}} ist nicht lesbar",
  },

  advanced: {
    intro: "Einstellungen im Expertenmodus: die drei, die die Engine liest. Eine leer gelassene Einstellung behält den Standardwert.",
    headers: { key: 'Schlüssel', value: 'Wert', hint: 'Hinweis', custom: 'custom' },
    examplePlaceholder: 'z. B. {{example}}',
    clearAria: '{{key}} löschen',
    removeAria: '{{key}} entfernen',
    hints: {
      slca_framework_override: "Auf 'absolute' setzen, um L1 BLOCK 2 zu testen (mit Q3.soc=true)",
      asset_lifetime: 'Jahre (alt; genutzt, wenn die Lebensdauer in Q8 leer ist); ein Horizont über der Schwelle (standardmäßig 15) ergänzt LCA und LCC um zukünftigen Hintergrund (lca_mc_21, lcc_hc_23, CIR-01)',
      future_background_threshold_years:
        'Jahre. Der Studienhorizont, ab dem LCA und LCC einen zukünftigen Hintergrund brauchen (lca_mc_21, lcc_hc_23, CIR-01). Standard 15, der Wert, den D4.2 §9.3 ohne Quelle angibt; wenn Sie ihn ändern, begründen Sie es in der methodischen Charta',
    },
    invalid: {
      years: "Jahre: eine Zahl über 0, höchstens 500.",
      absolute: "Gelesen wird nur der Wert „absolute“.",
    },
    notRead: "Die Engine liest ihn nicht: entfernen Sie ihn.",
  },

  narrative: {
    ilcd: {
      'ILCD Situation A': {
        title: 'Entscheidungsunterstützung mit begrenzten Folgen (ILCD-Situation A)',
        short: 'Entscheidungsunterstützung auf Mikroebene: der Austausch ist zu klein, um das Hintergrundsystem zu verändern. Attributionelle Modellierung mit Substitution am durchschnittlichen Marktmix.',
        detail: 'Der Austausch betrifft die beteiligten Akteure, nicht das, was die Wirtschaft insgesamt produziert oder wie. Modelliert wird daher mit durchschnittlichen, bilanziellen Daten, und was die Symbiose verdrängt, wird durch Substitution mit dem durchschnittlichen Marktmix abgebildet: dem nationalen Netzmix für Strom, der durchschnittlichen Primärproduktion für ein Material. D4.1 warnt ausdrücklich davor, nur deshalb zur konsequenziellen Modellierung zu greifen, weil eine Entscheidung getroffen wird.',
      },
      'ILCD Situation B': {
        title: 'Entscheidungsunterstützung mit strukturellen Folgen (ILCD-Situation B)',
        short: 'Entscheidungsunterstützung auf Meso-/Makroebene: die Entscheidung verändert das Hintergrundsystem strukturell, daher konsequenzielle Modellierung gegen die marginale Technologie. D4.1 verlangt den Nachweis dieser Größenordnung.',
        detail: 'Die Entscheidung ist groß genug, um installierte Kapazität oder die Produktion einer bestimmten Technologie zu verschieben. Die Modellierung wird konsequenziell, und was die Symbiose verdrängt, ist die marginale Technologie, ermittelt durch eine Marktanalyse statt als Durchschnittsmix angenommen. Die Beweislast liegt bei Ihnen: Dieser Weg muss belegt, nicht unterstellt werden.',
      },
      'ILCD Situation C1': {
        title: 'Dokumentation eines bestehenden Netzwerks (ILCD-Situation C1)',
        short: 'Bilanzierung mit Wechselwirkungen: dokumentiert, was ein bestehendes Netzwerk der Wirtschaft insgesamt bringt. Substitution am durchschnittlichen Marktmix, wie in Situation A.',
        detail: 'Sie dokumentieren ein bestehendes Netzwerk, statt eine Entscheidung zu unterstützen; die Studie ist also beschreibend. Da sie aber zeigen soll, was das Netzwerk der Wirtschaft insgesamt bringt, wird die Multifunktionalität trotzdem durch Substitution mit dem durchschnittlichen Marktmix aufgelöst, praktisch dieselbe Regel wie in Situation A.',
      },
      'ILCD Situation C2': {
        title: 'Strikte Bilanzierung eines einzelnen Unternehmens (ILCD-Situation C2)',
        short: 'Strenge Bilanzierung für einen einzelnen Partner isoliert: Allokation, keine Substitutionsgutschriften.',
        detail: 'Strikte Bilanzierung eines einzelnen Partners für sich, typischerweise Unternehmensberichterstattung. Die Multifunktionalität wird durch Allokation aufgelöst, und für das, was die Symbiose anderswo verdrängt, wird keine Gutschrift beansprucht: Die Zahl beschreibt den Lastenanteil dieses Partners, nicht den Nutzen, den das Netzwerk erzeugt.',
      },
    },
    lcc: {
      'deactivated': {
        short: 'Keine ökonomische Analyse: Die ökonomische Dimension ist in Q3 deaktiviert.',
        detail: 'In Q3 ist keine ökonomische Dimension gewählt, daher konfiguriert das Tool keine Kostenrechnung. Braucht der Fall einen Business Case, was bei einer Symbiose, die mehrere Unternehmen unterschreiben müssen, meist zutrifft, gehen Sie zurück zu Q3 und aktivieren Sie die ökonomische Dimension.',
      },
      'C+E': {
        short: 'Konventionelle LCC (die realen Zahlungsströme des Unternehmens) plus ökologische LCC (die Wertschöpfungskette, auf denselben Grenzen wie die LCA).',
        detail: 'Zwei Sichten laufen parallel. Die konventionelle LCC beantwortet, ob es sich für das einzelne Unternehmen rechnet: reale Zahlungsströme, Steuern und Gebühren als Kosten, Subventionen als Minderungen. Die ökologische LCC erweitert die Grenze auf alle Akteure im Lebenszyklus und bleibt mit der parallelen LCA konsistent, sodass beide nebeneinander gelesen werden können. Vorsicht vor Doppelzählung: Eine CO2- oder Deponiesteuer, die schon in den Zahlungsströmen steht, darf nicht noch einmal als monetarisierte Externalität auftauchen.',
      },
      'C+E+S': {
        short: 'Konventionelle und ökologische LCC plus gesellschaftliche LCC: Steuern und Subventionen über den Net Tax Factor angepasst, Umweltwirkungen monetarisiert.',
        detail: 'Zu Unternehmens- und Wertschöpfungskettensicht kommt die Wohlfahrtssicht. Steuern und Subventionen sind Transfers innerhalb der Gesellschaft und keine realen Kosten für sie; sie werden daher ausgeschlossen oder über den Net Tax Factor in Schattenpreise umgerechnet, und die Umweltwirkungen aus der parallelen LCA werden monetarisiert. Das ist die Konfiguration, die eine öffentliche Entscheidung braucht, und deshalb bringt ein öffentliches oder politisches Ziel sie mit.',
      },
      'C-LCC': {
        short: 'Nur konventionelle LCC: die Unternehmensperspektive, entspricht einer Total-Cost-of-Ownership-Analyse.',
        detail: 'Nur die Sicht des Unternehmens. Jedes Politikinstrument ist ein realer Zahlungsstrom: Steuern und Gebühren sind Kosten, Subventionen senken Capex oder Opex. Das ist der richtige Rahmen für die Unternehmensberichterstattung, und er sagt bewusst nichts über Wirkungen in der Wertschöpfungskette oder in der Gesellschaft: Sie zu behaupten, ginge über das hinaus, was eine Rechnung für einen einzelnen Akteur tragen kann.',
      },
      'C+N': {
        short: 'Konventionelle LCC je Partner, auf Netzwerkebene konsolidiert. Keine ökologische LCC: Der Fall hat keine LCA, mit der sie konsistent sein könnte.',
        detail: 'Zuerst die realen Zahlungsströme jedes Unternehmens, dann dieselben Konten über das Netzwerk summiert, wobei sich die Zahlungen zwischen Partnern aufheben. Die ökologische LCC entfällt, weil D4.2 sie auf der Systemgrenze einer parallelen LCA aufbaut und der Fall keine Umweltdimension bewertet. Aktivieren Sie die Umweltdimension in Q3, wenn die Studie die Sicht der Wertschöpfungskette braucht.',
      },
      'C+N+S': {
        short: 'Konventionelle LCC je Partner und für das Netzwerk, plus gesellschaftliche LCC mit dem Net Tax Factor. Ohne LCA werden Umweltwirkungen nicht monetarisiert.',
        detail: 'Unternehmens- und Netzwerkkonten wie oben, plus die Wohlfahrtssicht, die eine öffentliche Entscheidung braucht: Steuern und Subventionen über den Net Tax Factor umgerechnet, ein sozialer Diskontsatz und eine Systemgrenze bis zum Lebensende. Es fehlt die Monetarisierung der Umweltwirkungen, die die Ergebnisse einer parallelen LCA erfordert: Aktivieren Sie die Umweltdimension in Q3, um sie hinzuzufügen.',
      },
    },
    slca: {
      'active': {
        short: 'S-LCA aktiv: soziale Indikatoren je Stakeholder-Gruppe.',
        detail: 'Die soziale Dimension ist aktiv. Jede Stakeholdergruppe (Beschäftigte, Verbraucher, lokale Gemeinschaften, Akteure der Wertschöpfungskette) wird den Prozessen zugeordnet, die sie betreffen, und von dort den Wirkungsunterkategorien und Indikatoren. Diese Zuordnung ist nur so gut wie die Beteiligung dahinter: Mit den betroffenen Gruppen zu sprechen gehört zur Datenerhebung und ist kein optionaler Zusatz.',
      },
      'deactivated': {
        short: 'S-LCA nicht aktiviert: Die soziale Dimension ist in Q3 deaktiviert.',
        detail: 'In Q3 ist keine soziale Dimension gewählt, daher sind weder eine Stakeholder-Zuordnung noch soziale Indikatoren konfiguriert. Aktivieren Sie sie in Q3, wenn der Fall etwas über Beschäftigte oder lokale Gemeinschaften sagen muss, was meist zutrifft, wenn eine Symbiose einer Gemeinde oder einer Gemeinschaft vorgestellt wird.',
      },
    },
  },

  result: {
    // guided mode: notes in plain words (UX round 4)
    engineNotesPlain: {
      flow_freedom_to_act_settles: {
        co_product: "Stoffstrom „{{flow}}“: Sie sagten, niemand zahlt (oder es ist noch unklar), aber jemand anderes würde ihn kaufen: Dann wird die Studie ihn nicht als Abfall modellieren. Das ist in Ordnung; der Analyst entscheidet, wie er gezählt wird.",
        waste: "Stoffstrom „{{flow}}“: Sie sagten, niemand zahlt und niemand sonst würde ihn kaufen: Die Studie kann ihn als Abfall modellieren, ohne Last auf Ihrer Seite. Der Analyst prüft das.",
      },
      // guided wording of the notes on the answers (UX round 6, P2-11, P3-09, P3-10; decided by Fable)
      flow_sellable_but_waste: "Für „{{flow}}“ sagten Sie, dass der Abgebende für die Abnahme zahlt, aber auch, dass jemand anderes ihn kaufen würde. Die beiden Antworten passen nicht zusammen: Ein Stoffstrom, den jemand kaufen würde, ist kein Abfall und trägt einen Teil der Lasten seiner Herstellung. Prüfen Sie für diesen Stoffstrom noch einmal, wer wem zahlt.",
      flow_price_without_market: "Für „{{flow}}“ sagten Sie, dass der Empfänger dafür zahlt, aber dass niemand sonst ihn kaufen würde. Bei einem einzigen Käufer entscheidet der Preis: Zahlt der Empfänger, was der Stoffstrom anstelle des ersetzten Produkts wert ist, ist er ein Produkt; teilt die Zahlung nur Kosten, ist er ein Abfall. Der Analyst prüft den Preis.",
      flow_interdependent_but_marketable: "Für „{{flow}}“ sagten Sie, dass die beiden Anlagen voneinander abhängen (eine wurde für die Belieferung der anderen umgebaut), und auch, dass jemand anderes ihn kaufen würde. Beides kann stimmen. Wurde der Umbau für die Bedürfnisse dieses Partners gemacht, behalten Sie Ihre Antwort; wurde er gemacht, um den Stoffstrom an jeden zu verkaufen (ein Trockner, der aus dem Trester ein Futter macht, das jeder kaufen kann), zahlt der Empfänger für ein Produkt mit Wert, und die Anlage gilt als für den Austausch gebaut. Dieser Hinweis ändert Ihre Antworten nicht.",
      design_without_screening: "Diese Studie plant, erweitert oder baut ein Netz um. Bitten Sie den Analysten um die Marktprüfung: ob das Netz groß genug ist, um zu verändern, was der Markt insgesamt produziert. Solange das nicht gezeigt ist, behandelt die Studie die Wirkungen als auf die beteiligten Anlagen beschränkt und rechnet die Lesart im größeren Maßstab zur Kontrolle daneben.",
      structural_without_screening: "Sie sagten, die Entscheidung verändert, was ein Markt produziert, aber die Marktprüfung ist nicht dokumentiert. Solange sie es nicht ist, behandelt die Studie die Wirkungen als auf die beteiligten Anlagen beschränkt und rechnet die Lesart im größeren Maßstab zur Kontrolle daneben.",
      structural_screening_missing: "Sie sagten, die Entscheidung verändert, was ein Markt produziert, haben aber nicht angegeben, ob die Marktprüfung dokumentiert ist. Solange sie es nicht ist, behandelt die Studie die Wirkungen als auf die beteiligten Anlagen beschränkt und rechnet die Lesart im größeren Maßstab zur Kontrolle daneben. Beantworten Sie die Folgefrage, sobald sie es ist.",
      case_sector_without_flow: "Der Sektor, den Sie dem Fall gegeben haben ({{chapter}}), hat eigene Regeln, aber kein Stoffstrom in der Tabelle trägt diesen Sektor, deshalb werden sie nicht aufgeführt. Geben Sie ihn in der Stoffstromtabelle den Stoffströmen, die dazugehören (Stoffströme noch ohne Sektor: {{flows}}). Biogas, Biomethan oder Gärreste erhalten den Sektor dessen, woraus sie gemacht sind: Lebensmittelabfälle aus Haushalten oder Kommunen → „Abfallvalorisierung“; Reststoffe aus Landwirtschaft oder Lebensmittelindustrie → „Landwirtschaft / Agri-Food / Bioraffinerien“; Klärschlamm → „Abwasser / Schlämme / Biofabriken“.",
      study_purpose_vs_q2: {
        analysis: "Sie sagten, die Studie bewertet, wie ein bestehendes Netz funktioniert, aber auch, dass der Austausch, den sie misst, noch nicht stattfindet. Prüfen Sie die beiden Antworten.",
        design: "Sie sagten, die Studie plant ein neues Netz, aber auch, dass der Austausch, den sie misst, schon stattfindet. Prüfen Sie die beiden Antworten.",
      },
      running_but_future: "Sie sagten, der Austausch findet schon statt, aber auch, dass das System in einem künftigen Jahr läuft oder dass die Schlüsseltechnik noch ein Prototyp oder im Labor ist. Ein laufender Austausch wird heute gemessen: Prüfen Sie diese Antworten. Bis dahin folgt das, womit die Studie vergleicht, der ersten Antwort, und Strom, Brennstoffe und Materialien der Zukunft folgen den anderen.",
      documentation_vs_ex_ante: "Sie sagten, die Studie dokumentiert, was schon geschieht, ohne eine Entscheidung zu unterstützen, aber auch, dass der Austausch noch nicht stattfindet. Prüfen Sie, ob das gemeint ist.",
    },
    // guided mode: what the result means for a non-analyst (UX round 2026-11-03)
    guided: {
      title: 'Was das für Sie bedeutet',
      lead: 'Das Tool hat festgelegt, wie die Studie zu Ihrem Fall angelegt werden muss und welche Daten sie braucht. Es berechnet nicht, ob sich der Austausch lohnt oder der Umwelt nützt: Das macht ein Analyst oder Berater mit den Daten, die Sie sammeln.',
      step1: 'Speichern Sie den Fall, um ihn wiederzufinden. Dafür braucht es ein kostenloses Konto; ohne Konto bleibt der Fall nur in diesem Browser.',
      step2: 'Öffnen Sie das Data Collection File, zeichnen Sie die Unternehmen und die Austausche und laden Sie dann die Excel-Datei herunter: Ihre Fachleute füllen die Blätter zu Akteuren, Stoffströmen, Logistik und Kosten aus.',
      step3: 'Geben Sie Datei und Bericht an die Person, die die Studie durchführt (Analyst, Berater, Hochschule): Die technischen Punkte weiter unten sind für sie.',
      analystTitle: 'Entscheidungspunkte für den Analysten ({{count}})',
      obligationsTitle: 'Verpflichtungen für den Analysten ({{count}})',
      step1Saved: '✓ Gespeichert als „{{name}}“: Sie finden ihn unter Meine Fälle.',
      step1SignedIn: 'Speichern Sie den Fall, um ihn unter Meine Fälle wiederzufinden.',
    },
    // a study with no LCA is headed by its costing (decided by Fable, UX round 2026-11-03)
    lccTitle: {
      'C+N': 'Konventionelle LCC je Partner, auf Netzwerkebene konsolidiert',
      'C+N+S': 'Konventionelle LCC je Partner und Netzwerk, dazu gesellschaftliche LCC',
      'C-LCC': 'Konventionelle LCC eines einzelnen Unternehmens',
      'C+E': 'Konventionelle und ökologische LCC',
      'C+E+S': 'Konventionelle, ökologische und gesellschaftliche LCC',
    },
    lccBadge: {
      'C+E': 'C-LCC + E-LCC',
      'C+E+S': 'C-LCC + E-LCC + S-LCC',
      'C+N': 'C-LCC je Partner + Netzwerk',
      'C+N+S': 'C-LCC je Partner + Netzwerk + S-LCC',
      'C-LCC': 'C-LCC',
    },
    situationBadge: {
      A: 'ILCD-Situation A',
      B: 'ILCD-Situation B',
      C1: 'ILCD-Situation C1',
      C2: 'ILCD-Situation C2',
    },
    verdictWhy: "Warum: Sie haben „{{answer}}“ geantwortet (Q9)",
    verdictWhyQ1: "Warum: Q9 ist nicht beantwortet, daher folgt die Situation aus dem Untersuchungsgegenstand (Q1)",
    verdictWhyLcc: "Warum: {{reason}}",
    config: {
      title: 'Ihre Konfiguration',
      lead: 'Was Ihre Antworten entschieden haben, in den Begriffen der Deliverables. Öffnen Sie eine Zeile, um den Text der Engine auf Englisch mit seinem Abschnitt zu lesen.',
      nodeText: 'Text der Engine (Englisch)',
      labels: {
        environment: "Umweltwirkungen",
        review: "Unabhängige Prüfung",
        whatMeasured: "Was gemessen wird",
        flows: "Behandlung jedes Stoffstroms im Modell",
        claim: 'Vergleichende Aussage',
        purpose: 'Art der Studie',
        lcc: 'Kosten',
        slca: 'Soziale Bewertung',
        horizon: 'Studienhorizont',
        prospective: 'Prospektive Daten',
        reference: 'Referenzszenario',
        fu: 'Funktionelle Einheit',
        regional: 'Lokale Wirkungen',
        sectors: 'Sektorregeln',
        shared: 'Eigens errichtete Anlagen',
        claimPublic: 'Vergleiche',
        multifunctionality: 'Multifunktionalität',
        flowsLcc: 'Kosten jedes Stoffstroms',
        fuLcc: 'Funktionales Äquivalent',
        communityRegional: 'Wirkungen in der Nähe der Anlagen',
        transport: 'Transporte',
        fieldSpreading: 'Was auf Felder ausgebracht wird',
        notCovered: 'Nicht abgedeckt',
      },
      values: {
        endUser: {
          environmentOn: "Ja: Die Studie zählt die Emissionen und die Ressourcen des gesamten Austauschs, Transport eingeschlossen.",
          environmentOff: "Nein: Umweltwirkungen werden in dieser Studie nicht bewertet.",
          fu_waste_treatment: "Die Behandlung des Reststoffs, den ein Unternehmen abgibt, nicht das Produkt, das Sie kaufen",
          fu_product_substitution: "Die Produkte, die der Austausch erzeugt, und die Produkte, die sie ersetzen",
          fu_co_primary: "Beides: die Behandlung des Reststoffs und die Produkte, die daraus entstehen",
          fu_function: "Die Leistung, die der Austausch insgesamt erbringt",
          fuLcc_waste_treatment: "Die Behandlung des Reststoffs, den ein Unternehmen abgibt, nicht das Produkt, das Sie kaufen",
          fuLcc_dual: "Beides: der behandelte Reststoff und was der Austausch erzeugt",
          fuLcc_function: "Die Leistungen, die der Austausch insgesamt erbringt",
        },
        community: {
          slcaOn: 'Ja: Soziale Wirkungen werden Gruppe für Gruppe bewertet: Beschäftigte, lokale Gemeinschaft, Verbraucher. Welche Gruppen befragt werden, entscheidet, wer die Studie durchführt (D4.3 §5.1, §6.2).',
          slcaOff: "Nein: Soziale Wirkungen werden nicht bewertet. Wenn Anwohner gehört werden sollen, bitten Sie die Person, die die Studie durchführt, sie aufzunehmen.",
          regional: 'Lokale Wirkungen auf Luft, Wasser und Boden (Feinstaub, Versauerung, Nährstoffüberschuss, Wasserverbrauch) werden mit Daten {{where}} bewertet, nicht mit Weltdurchschnitten (D4.1 §13.3.3).',
          where_A: "des Standorts der Anlagen",
          where_B: "der Region oder des Landes der Anlagen",
          where_C: 'des Gebiets jeder Emission',
          where_unset: "des Landes der Anlagen",
          transport: 'Jeder Austausch wird mit seinem Transport untersucht: Lkw oder Leitungen, reale Routen und Entfernungen, Ladungen und Leerfahrten, und die Entfernung, ab der der Lkw-Transport den Nutzen aufhebt (D4.1 §13.3.1).',
          transportLcc: 'Die Transportkosten jedes Austauschs und die Entfernung, ab der er sich nicht mehr lohnt (D4.2 §4.3).',
          fieldSpreading: 'Die Studie zählt, was passiert, wenn Gärrest, Kompost oder zurückgewonnener Dünger auf Felder ausgebracht werden: Ammoniak in die Luft, Nitrat ins Wasser (D4.1 §20.3.3, §22.3.3).',
          notCovered: "Geruch und Lärm sind keine Wirkungskategorien dieser Leitlinien (D4.1 §25.3 nennt sie unter den meist ausgelassenen Wirkungen); lokale Luft, Wasser und Toxizität sind es. Geruch und Lärm werden meist bei der Genehmigung der Anlagen geprüft, nicht in dieser Studie: Fragen Sie dazu Ihre Gemeinde oder die Behörde, die die Genehmigung erteilt. Jede lokale Wirkung, die die Studie auslässt, muss als bekannter blinder Fleck erklärt werden (D4.1 §10.3.5): Sie können die Person, die die Studie vorbereitet hat, bitten, diese zu nennen.",
        },
        flowCost: {
          a: "Annahmegebühr: Wer es abgibt, zahlt die ausgehandelte Gebühr; die Vorkettenkosten bleiben nur dann außen vor (Nullkosten), wenn der Reststoff unvermeidbar ist (D4.2 §6.3)",
          b: "Verrechnungspreis null: Niemand zahlt; die Vorkettenkosten bleiben nur dann außen vor (Nullkosten), wenn der Reststoff unvermeidbar ist, sonst wird der Stoffstrom als Koppelprodukt modelliert",
          c: "positiver Preis: Der Empfänger zahlt den ausgehandelten Preis, und der Stoffstrom wird als Koppelprodukt modelliert",
          d: "ausgehandelter Verrechnungspreis: ein bestimmendes Koppelprodukt, daher gelten keine Nullkosten (D4.1 §8.3.6, Schritt 2)",
          e: "in der Quelle aggregiert: jeden benennbaren Stoffstrom bepreisen",
        },
        noChapter: "Kein Sektorkapitel von D4.1 (§20-§24) betrifft die angegebenen Stoffströme: es gelten nur die allgemeinen Kapitel",
        flowTreatment: {
          waste: "Nulllast: als Abfall modelliert, für den Empfänger lastenfrei ab dem Punkt, an dem der Reststoff erstmals einen nicht negativen Wert erreicht (D4.1 §8.3.6 Schritt 4); im E-LCC Nullkosten nur, wenn der Reststoff auch unvermeidbar ist (D4.2 §6.3)",
          wasteLca: "Nulllast: als Abfall modelliert, für den Empfänger lastenfrei ab dem Punkt, an dem der Reststoff erstmals einen nicht negativen Wert erreicht (D4.1 §8.3.6 Schritt 4)",
          evt: "Test des wirtschaftlichen Werts: Wer wem zahlt, ist nicht geklärt, daher werden beide Lesarten, Nulllast und Substitution, mit einer Sensitivitätsanalyse berichtet (D4.1 §8.3.2)",
          coproduct: "Substitution: als Koppelprodukt modelliert, keine Nulllast; es verdrängt das Produkt, das es ersetzt, korrigiert mit dem Qualitätsfaktor Q (D4.1 §8.3.6 Schritt 3)",
          integrated: "ein erweitertes multifunktionales System: als bestimmendes Koppelprodukt modelliert, nie Nulllast (D4.1 §8.3.6 Schritt 2); die E-LCC folgt derselben Aufteilung und bewertet den Stoffstrom zum Marktpreis dessen, was er ersetzt; die C-LCC nutzt den ausgehandelten Verrechnungspreis",
          integratedLca: "ein erweitertes multifunktionales System: als bestimmendes Koppelprodukt modelliert, nie Nulllast (D4.1 §8.3.6 Schritt 2)",
          allocation: "Allokation statt Substitution: keine Substitutionsgutschriften, die Bilanz eines einzelnen Unternehmens (D4.1 §7.2.3); ein eingehender Abfall behält seinen Nulllastpunkt (§8.3.6 Schritt 4)",
          aggregated: "in der Quelle aggregiert: jeden benennbaren Stoffstrom klassifizieren, keine netzwerkweite Regel (D4.1 §8.3.1)",
        },
        claim: 'Zur Veröffentlichung bestimmte vergleichende Aussage (Überlegenheit oder Gleichwertigkeit): kritische Prüfung durch ein Panel aus mindestens drei unabhängigen Fachleuten, keine Gewichtung',
        claimNone: 'Keine zur Veröffentlichung bestimmte vergleichende Aussage',
        claimPolicy: "Keine zur Veröffentlichung bestimmte vergleichende Aussage; Ausrichtung auf EU-Politiken (Q4 = D): ein unabhängiges Panel aus mindestens drei Fachleuten wird empfohlen, eine Wahl von T4.6 (verpflichtend nur für eine öffentliche vergleichende Aussage, D4.1 §15.3.4)",
        claimPublic: { none: 'Diese Studie soll nicht sagen, dass ein Produkt besser als ein anderes oder gleichwertig ist.', claim: 'Die Studie wird eine öffentliche Aussage stützen, dass dieser Austausch besser als eine Alternative oder gleichwertig ist; unabhängige Fachleute müssen sie zuerst prüfen.', policy: 'Die Studie folgt der EU-Methode des Umweltfußabdrucks; sie behauptet nicht, dass ein Produkt besser als ein anderes ist.' },
        scope_continental: 'kontinental',
        scope_sub_national: 'subnational',
        scope_national: 'national',
        slcaOff: 'Nicht enthalten',
        reference_c2: "Nicht für Gutschriften genutzt: Allokation, keine Substitution (D4.1 §7.2.3); nur zum Vergleich berichtet",
        reference_c2Lcc: "Nicht für Gutschriften in der LCA genutzt: Allokation, keine Substitution (D4.1 §7.2.3). Die Kostenbewertung stellt ihre vermiedenen Kosten trotzdem dem gegenüber, was das Unternehmen ohne den Austausch täte (D4.2 §5.3)",
        reference_c2LccOnly: "Was das Unternehmen ohne den Austausch täte: der Entsorgungsweg oder der Einkauf, den es vermeidet (D4.2 §5.3)",
        horizonFuture: 'Zukünftiger Hintergrund: Strom, Brennstoffe und Materialien, wie sie in den kommenden Jahren erwartet werden (Klima- und Wirtschaftsszenarien SSP/RCP)',
        prospectiveScaleUp: 'Labor- oder Pilotdaten auf industriellen Maßstab hochgerechnet, nicht linear',
        prospectivePedigree: 'Qualität jedes Eintrags auf den fünf Pedigree-Indikatoren bewertet',
        horizonPresent: 'Heutiger Hintergrund',
        reference_hnsrs: 'Was jedes Unternehmen heute ohne die Verbindungen täte (hypothetisches nicht-symbiotisches Referenzszenario, HNSRS)',
        reference_modern: 'Ein modernes Kontrafaktum: was jedes Unternehmen heute ohne die Verbindungen täte (hypothetisches nicht-symbiotisches Referenzszenario, HNSRS)',
        reference_cnsrs: 'Das Szenario ohne die Symbiose, über den Studienhorizont (aktuelles nicht-symbiotisches Referenzszenario, CNSRS)',
        market: 'Markt: {{market}}',
        fu_waste_treatment: "Inputbasiert: die Behandlung des eingehenden Reststoffs",
        fu_product_substitution: 'Outputbasiert: die Produkte und was sie ersetzen',
        fu_co_primary: 'Ein System funktioneller Einheiten: Behandlung und Produkte zusammen',
        fu_function: 'Funktionsorientiert, um die erbrachte Leistung',
        regional_A: 'Standortspezifische Charakterisierungsfaktoren für Wasser, Eutrophierung und Versauerung',
        regional_B: 'Regionale oder länderspezifische Charakterisierungsfaktoren',
        regional_C: 'Länder- oder regionsspezifische Faktoren für das Gebiet jeder Emission',
        regional_unset: 'Standortspezifische Faktoren, wo die wichtigsten Wechselwirkungen stark lokal sind',
        shared: 'Deren Investitions- und Betriebskosten (CAPEX und OPEX) in der Kostenaufstellung, den Partnern zugerechnet, die davon profitieren (ganz einem Unternehmen, wenn nur dieses sie nutzt)',
        sharedLca: 'Ihre Herstellung und ihr Lebensende werden in der LCA inventarisiert und über die technische Lebensdauer jedes Guts abgeschrieben (D4.1 §6.3.3)',
        multiSubstitution: 'Substitution (Systemerweiterung) gegen den durchschnittlichen Marktmix, mit dem Qualitätsfaktor Q',
        multiConsequential: 'Konsequenziell: Substitution gegen die marginale Technologie',
        multiAllocation: 'Allokation: keine Substitutionsgutschriften',
        multiPefSubstitutionFull: "Circular Footprint Formula des PEF (Q4 = D): Lasten und Gutschriften mit den Parametern A, B, Q und R aufgeteilt, der Mittelweg zwischen Allokation und vollständiger Substitution (D4.1 §7.3.3). D4.1 §7.3.2 nennt sie in PEF-Studien verpflichtend und für andere an der EU-Politik ausgerichtete Studien eine akzeptierte Alternative; T4.6 wendet sie auf jede Studie mit Q4 = D in dieser Situation an",
        multiPefConsequential: "; die Circular Footprint Formula des PEF, die D4.1 §7.3.2 in PEF-Studien als verpflichtend und für andere an der EU-Politik ausgerichtete Studien als akzeptierte Alternative bezeichnet, läuft als Sensitivitätsanalyse: eine Wahl von T4.6 für Situation B, in der das konsequenzielle Modell Vorrang hat (Q4 = D). Q4 = D unterscheidet eine PEF-Studie nicht von einer anderen an der EU-Politik ausgerichteten Studie, daher erklärt eine PEF-Studie diese Wahl als Abweichung von §7.3.2",
        multiPefAllocation: "; die CFF wird nicht angewendet: die Bilanz eines einzelnen Unternehmens alloziert und nimmt keine Gutschriften (D4.1 §7.2.3)",
        fuLcc_waste_treatment: "Inputbasiert: die Behandlung des eingehenden Reststoffs (D4.2 §3.1)",
        fuLcc_dual: "Doppelt: der behandelte Reststoff und das erzeugte Produkt, jeweils mit vermiedenen Kosten und Erlösen (D4.2 §3.1)",
        fuLcc_function: 'Das Bündel der Funktionen, die das Netzwerk erbringt, jeweils mit vermiedenen Kosten und Erlösen (D4.2 §3.1)',
      },
      why: {
        noChapter: "D4.1 §20-§24 deckt fünf biobasierte Sektoren ab, und kein Stoffstrom ist einem davon zugeordnet",
        flows: "wer wen bezahlt, je Stoffstrom (Q5)",
        horizonUnanswered: "kein Betriebsjahr, Zeitraum, Lebensdauer oder Technologiereife angegeben, daher wird die Gegenwart angenommen; laufen die Anlagen länger als {{threshold}} Jahre, beantworten Sie Q8",
        lccNoPolicyNoLca: "kein öffentliches Ziel (Q10): die Kosten jedes Partners, für das Netz konsolidiert",
        slcaOff: 'die soziale Dimension ist nicht ausgewählt (Q3)',
        claim: 'die Ergebnisse stützen eine zur Veröffentlichung bestimmte vergleichende Aussage über Überlegenheit oder Gleichwertigkeit (Q4 = C)',
        horizonFutureGeneric: 'der Studienhorizont reicht in die Zukunft',
        horizonFutureYear: 'das System wird in einem zukünftigen Jahr betrieben',
        label: 'Warum:',
        lccC2: 'strikte Bilanzierung eines einzelnen Unternehmens: nur Kosten auf Unternehmensebene',
        referenceC2: "strikte Bilanzierung eines einzelnen Unternehmens: Allokation, keine Gutschrift für das, was die Symbiose ersetzt (D4.1 §7.2.3)",
        referenceC2LccOnly: "strikte Bilanzierung eines einzelnen Unternehmens: die vermiedenen Kosten seiner eigenen Rechnung, keine Gutschrift für das, was die Symbiose ersetzt (D4.2 §5.3)",
        claimPolicy: "die Ergebnisse sollen die Ausrichtung an der EU-Politik stützen (Q4 = D)",
        lccNoLca: 'keine Umweltdimension: keine ökologische LCC abzugleichen',
        lccPolicy: 'Sie haben angegeben, dass die Studie einem öffentlichen Ziel dient (Q10)',
        lccPolicyInferred: 'aus Q1 abgeleitet, da Q10 nicht beantwortet ist',
        lccNoPolicy: 'kein öffentliches Ziel (Q10): Sicht von Unternehmen und Wertschöpfungskette',
        horizonYear: 'das System wird {{year}} betrieben',
        horizonTrl: 'die Schlüsseltechnologie liegt unter TRL 7',
        horizonPeriod: 'die Studie verfolgt das System {{years}} Jahre, mehr als {{threshold}}',
        horizonLifetime: 'die Anlagen halten {{years}} Jahre, mehr als {{threshold}}',
        horizonPresentYear: "Betrieb im heutigen Jahr",
        horizonPresentTrl: "Technologie ab TRL 7 (Q6b)",
        horizonPresentPeriod: "ein Betrachtungszeitraum von {{years}} Jahren, innerhalb von {{threshold}}",
        horizonPresentLifetime: "Anlagen mit {{years}} Jahren Lebensdauer, innerhalb von {{threshold}}",
        horizonPresentMissing: "kein Betrachtungszeitraum und keine Lebensdauer der Anlagen angegeben: Beantworten Sie Q8, wenn die Anlagen länger als {{threshold}} Jahre laufen",
        referenceNotYet: 'die Austausche finden noch nicht statt (Q2)',
        referenceRunning: 'die Austausche finden bereits statt (Q2)',
        referenceLongStanding: 'das Netzwerk läuft seit vielen Jahren (Q2)',
        fuGoal: 'die Studie vergleicht: {{goal}}',
        fuDefault: 'was die Studie vergleicht, ist nicht beantwortet (Q11)',
        regionalUnset: 'die Konzentration der Wechselwirkungen ist nicht beantwortet (Q7)',
        sectors: 'die Kapitel folgen dem für jeden Stoffstrom angegebenen Sektor',
        shared: 'die Symbiose nutzt eigens errichtete Anlagen (Q12)',
        multifunctionality: 'die ILCD-Situation (Q9)',
        horizonLifetimeOnly: 'die Anlagen halten {{years}} Jahre, mehr als {{threshold}}: Der Hintergrund wird über ihre Abschreibung projiziert, auch wenn die Studie das aktuelle Jahr beschreibt (D4.2 §9.3; die Schwelle lässt sich in den erweiterten Einstellungen ändern)',
        referenceNoLca: 'die Kostenrechnung nutzt das Referenzszenario, das eine LCA in ILCD-Situation {{situation}} verwenden würde (D4.2 §4.1); die Situation schreibt kein Kostenmodell vor',
      },
    },
    notes: { title: 'Hinweise zu Ihren Antworten' },
    // guided mode: the configuration rows in plain words (UX round 6, P3-12; decided by Fable)
    configPlain: {
      lcc: {
        'C+E': "Die Kosten, die jedes Unternehmen tatsächlich zahlt und einnimmt, und die Kosten entlang der ganzen Wertschöpfungskette, mit derselben Grenze wie die Umweltstudie.",
        'C+E+S': "Die Kosten jedes Unternehmens, der Wertschöpfungskette und der Gesellschaft als Ganzes: Steuern und Subventionen bereinigt, weil sie nur Geld innerhalb der Gesellschaft verschieben, und die Umweltschäden in Euro beziffert.",
        'C-LCC': "Nur die eigenen Kosten des Unternehmens, über die ganze Lebensdauer seiner Anlagen.",
        'C+N': "Die Kosten jedes Unternehmens, dann für das ganze Netz zusammengezählt; keine Kosten der Wertschöpfungskette, weil keine Umweltstudie da ist, auf der sie sich aufbauen ließen.",
        'C+N+S': "Die Kosten jedes Unternehmens und des Netzes, dazu die Kosten für die Gesellschaft als Ganzes (Steuern und Subventionen bereinigt, weil sie nur Geld innerhalb der Gesellschaft verschieben); ohne Umweltstudie werden die Umweltschäden nicht in Euro beziffert.",
      },
      noChapter: "Für die angegebenen Stoffströme gelten keine Sektorregeln: nur die allgemeinen Regeln",
      slcaOn: "Ja: die Wirkungen auf Beschäftigte, die Gemeinde vor Ort und andere Gruppen, jede für sich bewertet",
      horizonFuture: "Strom, Brennstoffe und Materialien so, wie sie in den kommenden Jahren erwartet werden, nicht wie sie heute sind, nach veröffentlichten Szenarien zu Klima und Wirtschaft",
      horizonPresent: "Strom, Brennstoffe und Materialien so, wie sie heute sind",
      prospectiveScaleUp: "Zahlen aus dem Labor oder einer Pilotanlage, auf die Größe einer echten Anlage umgerechnet (nicht einfach multipliziert)",
      prospectivePedigree: "Jede Zahl erhält eine Qualitätsnote in fünf Punkten: wie sie gewonnen wurde, wie vollständig, wie aktuell, für welchen Ort und für welche Technik sie gilt",
      reference_hnsrs: "Was jedes Unternehmen heute täte, wenn der Austausch aufhörte",
      reference_modern: "Was jedes Unternehmen heute ohne den Austausch täte, mit der Technik von heute, nicht mit der Aufstellung, die es vor dem Netz hatte",
      reference_cnsrs: "Wie es ohne den neuen Austausch weiterginge, über dieselben Jahre wie die Studie (der Austausch, der schon läuft, gehört dazu)",
      reference_c2: "Nicht für Gutschriften genutzt: die eigenen Zahlen des Unternehmens, ohne Gutschrift für das, was sein Austausch anderswo einspart",
      reference_c2Lcc: "Nicht für Gutschriften in der Umweltstudie genutzt; die Kosten werden trotzdem mit dem verglichen, was das Unternehmen ohne den Austausch täte",
      reference_c2LccOnly: "Was das Unternehmen ohne den Austausch täte: wie es den Reststoff loswürde oder was es stattdessen kaufen würde",
      multiSubstitution: "Jedes Produkt der Symbiose erhält die Gutschrift des durchschnittlichen Produkts, das es auf dem Markt ersetzt, nach seiner Qualität bereinigt",
      multiConsequential: "Jedes Produkt der Symbiose erhält die Gutschrift der Produktion, die es tatsächlich verdrängt: der, die als Folge wachsen oder schrumpfen würde",
      multiAllocation: "Die Lasten werden auf die Produkte aufgeteilt; keine Gutschrift für das, was anderswo vermieden wird",
      multiPefConsequential: "; die EU-Regeln zum Umweltfußabdruck für recycelte und zurückgewonnene Materialien werden zusätzlich gerechnet, um zu sehen, wie stark sie das Ergebnis ändern (eine Entscheidung dieses Tools)",
      multiPefSubstitutionFull: "Lasten und Gutschriften nach den EU-Regeln zum Umweltfußabdruck für recycelte und zurückgewonnene Materialien aufgeteilt, ein Mittelweg zwischen Aufteilen der Lasten und Gutschrift für das Ersetzte",
      multiPefAllocation: "; die EU-Regeln zum Umweltfußabdruck für recycelte und zurückgewonnene Materialien werden nicht angewandt",
      flowTreatment: {
        waste: "ein Abfall: seine Lasten bleiben bei dem, der ihn erzeugt hat, bis zu dem Punkt, ab dem seine Entsorgung kein Geld mehr kostet; in den Kosten der Wertschöpfungskette zählt er nur dann als kostenlos, wenn er nicht vermeidbar war",
        wasteLca: "ein Abfall: seine Lasten bleiben bei dem, der ihn erzeugt hat, bis zu dem Punkt, ab dem seine Entsorgung kein Geld mehr kostet",
        evt: "noch nicht entschieden: es wird geprüft, ob er sich verkaufen ließe, und beide Lesarten werden getestet",
        coproduct: "ein Produkt mit Wert: es trägt einen Teil der Lasten seiner Herstellung und erhält die Gutschrift des Produkts, das es ersetzt, nach seiner Qualität bereinigt",
        integrated: "eigens für den Partner hergestellt: es trägt immer einen Teil der Lasten, und die beiden Prozesse werden als einer untersucht; bei den Kosten bewertet die Sicht der Wertschöpfungskette es wie das ersetzte Produkt, die Sicht des Unternehmens zum vereinbarten Preis",
        integratedLca: "eigens für den Partner hergestellt: es trägt immer einen Teil der Lasten, und die beiden Prozesse werden als einer untersucht",
        allocation: "die Lasten werden auf die Produkte des Unternehmens aufgeteilt, keine Gutschrift; ein Abfall, den es aufnimmt, kommt trotzdem ohne Lasten an",
        aggregated: "die Quelle nennt keine Einzelheiten: jeder Stoffstrom, der sich benennen lässt, wird einzeln eingeordnet",
      },
      flowCost: {
        a: "ein Abfall: zur vereinbarten Gebühr für die Abholung gerechnet; er gilt nur dann als kostenlos erzeugt, wenn er nicht vermeidbar war",
        b: "kostenlos: kein Preis zwischen den Partnern; er gilt nur dann als kostenlos erzeugt, wenn er nicht vermeidbar war, sonst ist er ein Produkt mit Wert",
        c: "ein Produkt mit Wert: zum vereinbarten Preis gerechnet",
        d: "eigens für den Partner hergestellt: zum vereinbarten Preis gerechnet; er gilt nie als kostenlos erzeugt",
        e: "nur eine Gesamtzahl: jeder Stoffstrom, der sich benennen lässt, erhält einen eigenen Preis",
      },
      fu_waste_treatment: "Pro Tonne behandelten Abfalls",
      fu_product_substitution: "Pro Einheit zurückgewonnenen Produkts, verglichen mit dem Produkt, das es ersetzt",
      fu_co_primary: "Pro behandelte Tonne und pro Produkteinheit, nebeneinander",
      fu_function: "Pro Einheit der Leistung, die der Austausch erbringt",
      fuLcc_waste_treatment: "Pro Tonne behandelten Abfalls",
      fuLcc_dual: "Pro Tonne behandelten Abfalls und pro Produkteinheit, nebeneinander, jeweils mit den vermiedenen Kosten und den Erlösen",
      fuLcc_function: "Pro Einheit der Leistung, die das Netz erbringt, jede Funktion mit den vermiedenen Kosten und den Erlösen",
      regional_A: "Wasser, Versauerung und Nährstoffüberschuss mit Daten des Standorts selbst bewertet",
      regional_B: "Wasser, Versauerung und Nährstoffüberschuss mit Daten Ihrer Region oder Ihres Landes bewertet",
      regional_C: "Wasser, Versauerung und Nährstoffüberschuss mit Daten des Gebiets jeder Emission bewertet",
      regional_unset: "Nicht angegeben: Wo sich das Zusammenspiel der Unternehmen an einem Ort ballt, nutzt die Studie Daten dieses Orts; wer die Studie durchführt, entscheidet, wie örtlich die Daten sein müssen",
      shared: "Was ihr Bau und ihr Betrieb kosten, getragen von den Unternehmen, die davon profitieren (alles von einem Unternehmen, wenn nur es sie nutzt)",
      sharedLca: "Was ihr Bau und ihre Entsorgung erfordern, verteilt auf die Jahre, die sie halten",
      claim: "Ja: Bevor sie veröffentlicht wird, muss ein Gremium aus mindestens drei unabhängigen Fachleuten die Studie prüfen, und die Ergebnisse dürfen nicht zu einer einzigen Note zusammengezählt werden",
      claimNone: "Keine öffentliche Aussage, dass ein Produkt besser als ein anderes oder gleich gut ist",
      claimPolicy: "Keine solche Aussage; die Studie folgt den EU-Regeln zum Umweltfußabdruck, deshalb wird die Prüfung durch ein Gremium unabhängiger Fachleute empfohlen (eine Entscheidung dieses Tools, keine EU-Vorschrift)",
      why: {
        horizonUnanswered: "kein Betriebsjahr, keine Studiendauer, keine Lebensdauer der Anlagen und kein Reifegrad der Technik angegeben, daher wird die Gegenwart angenommen; laufen die Anlagen länger als {{threshold}} Jahre, beantworten Sie die Frage zum Zeithorizont",
        horizonPresentYear: "Betrieb im laufenden Jahr",
        horizonPresentTrl: "eine Technik, die über den Prototyp hinaus ist",
        horizonPresentPeriod: "eine Studiendauer von {{years}} Jahren, innerhalb von {{threshold}}",
        horizonPresentLifetime: "Anlagen, die {{years}} Jahre halten, innerhalb von {{threshold}}",
        horizonPresentMissing: "keine Studiendauer und keine Lebensdauer der Anlagen angegeben: Beantworten Sie die Frage zum Zeithorizont, wenn die Anlagen länger als {{threshold}} Jahre laufen",
        horizonLifetimeOnly: "die Anlagen halten {{years}} Jahre, mehr als {{threshold}}: Strom, Brennstoffe und Materialien werden über ihre Lebensdauer fortgeschrieben, obwohl die Studie das laufende Jahr beschreibt",
        lccPolicyInferred: "abgeleitet aus dem, was Sie untersuchen, weil die Frage nach einem öffentlichen Ziel nicht beantwortet ist",
        lccNoLca: "keine Umweltstudie: keine Kosten der Wertschöpfungskette, die sich darauf aufbauen ließen",
        lccC2: "die eigene Bilanz eines einzigen Unternehmens: nur seine eigenen Kosten",
        referenceNoLca: "die Kosten werden mit der Lage verglichen, die eine Umweltstudie verwenden würde; die Art der Entscheidung schreibt für die Kosten nichts weiter vor",
        referenceC2: "die eigene Bilanz eines einzigen Unternehmens: die Lasten werden aufgeteilt, ohne Gutschrift für das, was die Symbiose anderswo ersetzt",
        referenceC2LccOnly: "die eigene Bilanz eines einzigen Unternehmens: die Kosten, die es vermeidet, ohne Gutschrift für das, was die Symbiose anderswo ersetzt",
        noChapter: "die Sektorregeln decken fünf biobasierte Sektoren ab, und kein Stoffstrom ist einem davon zugeordnet",
        horizonTrl: "die Schlüsseltechnik ist noch ein Prototyp oder im Labor",
        multifunctionality: "die Art der Entscheidung, die die Studie unterstützt, und wie weit ihre Folgen reichen",
        regionalUnset: "die Frage, wie nah die Unternehmen beieinander arbeiten, ist nicht beantwortet",
      },
    },
    engineNotes: {
      study_purpose_vs_q2: {
        analysis: "Zweck der Studie: die Studie bewertet ein bestehendes Netzwerk, aber Q2 sagt, dass die gemessenen Austausche noch nicht stattfinden. Prüfen Sie die beiden Antworten (D4.1 §4.3.2).",
        design: "Zweck der Studie: die Studie vergleicht Optionen für ein neues, geplantes Netzwerk, aber Q2 sagt, dass die Austausche bereits stattfinden. Prüfen Sie die beiden Antworten (D4.1 §4.3.2).",
      },
      q9_unanswered: "Q9 ist nicht beantwortet, daher wird die ILCD-Situation (Situation {{situation}}) aus Q1 abgeleitet, wie bei Fällen, die vor Q9 gespeichert wurden. Beantworten Sie Q9: D4.1 Tabelle 1 bestimmt die Situation nach der Entscheidung und dem Ausmaß ihrer Folgen, nicht nach dem Gegenstand der Studie.",
      q10_unanswered: {
        yes: "Q10 ist nicht beantwortet, daher wird aus Q1 abgeleitet, ob die Studie einem öffentlichen Ziel dient: Die gesellschaftliche LCC wird ergänzt, wie bei Fällen, die vor Q10 gespeichert wurden. Beantworten Sie Q10: D4.2 §2.3 ergänzt die gesellschaftliche LCC für ein Ziel der öffentlichen Politik oder Planung oder einen öffentlichen Entscheidungsträger, unabhängig vom Gegenstand der Studie.",
        no: "Q10 ist nicht beantwortet, daher wird aus Q1 abgeleitet, ob die Studie einem öffentlichen Ziel dient: Die gesellschaftliche LCC wird nicht ergänzt, wie bei Fällen, die vor Q10 gespeichert wurden. Beantworten Sie Q10: D4.2 §2.3 ergänzt die gesellschaftliche LCC für ein Ziel der öffentlichen Politik oder Planung oder einen öffentlichen Entscheidungsträger, unabhängig vom Gegenstand der Studie.",
      },
      structural_without_screening: "Q9 nennt strukturelle Auswirkungen, aber das Markt-Screening ist nicht dokumentiert: Die Studie wird als ILCD-Situation A behandelt, und Situation B muss als Sensitivitätsanalyse geprüft werden (ILCD Handbook 2010, §5.3).",
      structural_screening_missing: 'Q9 nennt strukturelle Wirkungen, aber ob das Markt-Screening dokumentiert ist, ist nicht beantwortet: Die Studie wird als ILCD-Situation A behandelt, mit Situation B als Sensitivitätsanalyse, bis das Screening dokumentiert ist (D4.1 §4.3.4; ILCD Handbook 2010, §5.3). Beantworten Sie die Folgefrage zu Q9, sobald es so weit ist.',
      decision_scale_vs_q1: {
        c_micro: "Q1 (sektorweite Vorstudie) bedeutet meist Folgen in struktureller Größenordnung; Sie haben begrenzte Folgen angegeben, daher wird die Studie als ILCD-Situation A behandelt. D4.1 §4.3.4: Wählen Sie die konsequenzielle LCA nicht allein deshalb, weil eine Entscheidung getroffen wird.",
        e_micro: "Q1=E (Monitoring) setzt keine Entscheidung voraus; Sie haben angegeben, dass die Studie eine Entscheidung mit begrenzten Folgen stützt, daher wird sie als ILCD-Situation A behandelt.",
        e_structural: "Q1=E (Monitoring) setzt keine Entscheidung voraus; Sie haben angegeben, dass die Studie eine Entscheidung mit strukturellen Folgen stützt, daher wird sie als ILCD-Situation B behandelt.",
      },
      q1_d_not_corporate: "Q1=D beschreibt die Nachhaltigkeitsberichterstattung eines Unternehmens, aber laut Q9 ist die Studie kein Unternehmensbericht; die ILCD-Situation folgt Q9. Strikte Unternehmensberichterstattung (Allokation, keine Gutschriften) ist ILCD-Situation C2 (D4.1 §7.2.3).",
      documentation_vs_ex_ante: 'ILCD-Situation C dokumentiert Austausche, die bereits stattfinden, aber Q2 sagt, dass sie noch nicht stattfinden. Prüfen Sie, ob die Situation die gemeinte ist.',
      c2_keeps_c_lcc: "Die strikte Berichterstattung eines einzelnen Unternehmens (ILCD-Situation C2) behält die Kostenrechnung auf Unternehmensebene (nur C-LCC), was immer Q10 sagt: eine Entwurfsentscheidung von T4.6, da ein einzelnes Unternehmen keine Netzwerkebene hat.",
      policy_no_but_q1_c: "Q1=C (sektorweite Vorstudie) dient meist einer öffentlichen Politik; Sie haben dies verneint, daher wird die gesellschaftliche Kostenrechnung (S-LCC, Net Tax Factor, sozialer Diskontsatz) nicht hinzugefügt.",
      lcc_without_lca: {
        plain: "Q3 enthält keine Umweltdimension, es gibt also keine parallele LCA: Die Kostenrechnung ist die konventionelle LCC jedes Partners, auf Netzwerkebene konsolidiert (D4.2 §4.1), ohne die ökologische LCC, die D4.2 auf der Systemgrenze der LCA aufbaut.",
        policy: "Q3 enthält keine Umweltdimension, es gibt also keine parallele LCA: Die Kostenrechnung ist die konventionelle LCC jedes Partners, auf Netzwerkebene konsolidiert (D4.2 §4.1), ohne die ökologische LCC, die D4.2 auf der Systemgrenze der LCA aufbaut. Die gesellschaftliche LCC behält Net Tax Factor und sozialen Diskontsatz, aber ohne LCA-Ergebnisse lassen sich Externalitäten nicht monetarisieren (D4.2 §11.2).",
      },
      c2_allocation_over_pef: "Die strikte Berichterstattung eines einzelnen Unternehmens (ILCD-Situation C2) verwendet Allokation und keine Substitutionsgutschriften (D4.1 §7.2.3); die von Q4=D verlangte Circular Footprint Formula der PEF wird daher nicht angewandt: Die CFF ist eine Produktmethode. Ist die Studie ein Produkt-Fußabdruck und kein Unternehmensbericht, prüfen Sie Q9.",
      slca_alone: "Q3 wählt nur die soziale Dimension. D4.3 §3.1 baut die S-LCA auf der funktionellen Einheit und den Systemgrenzen einer LCA oder LCC auf; ist keine gewählt, dokumentieren Sie Bezugseinheit und Systemgrenze in der methodischen Charta.",
      flow_sellable_but_waste: "Stoffstrom „{{flow}}“: Laut Q5 zahlt, wer es abgibt, für die Abnahme (als Abfall modelliert), aber ein Dritter würde dafür bezahlen. D4.1 §8.3.3 und §8.3.6 Schritt 1: Ein Stoffstrom mit unabhängigem positivem Marktwert ist ein Koppelprodukt, und seine Vorkettenlast wird geteilt (Substitution oder Allokation), nicht abgeschnitten. Prüfen Sie Q5 für diesen Stoffstrom.",
      flow_price_without_market: "Stoffstrom „{{flow}}“: Laut Q5 zahlt der Empfänger (als Koppelprodukt modelliert), aber kein Dritter würde ihn kaufen. Bei einem einzigen Abnehmer entscheidet der Preis (D4.1 §8.3.3): Der Stoffstrom ist ein Koppelprodukt, wenn der Empfänger zahlt, was ein unabhängiger Käufer zahlen würde, also den Preis des Produkts, das der Stoffstrom ersetzt, abzüglich seiner Mehrkosten für die Nutzung; teilt die Zahlung nur Kosten, wird der Stoffstrom als Abfall modelliert, lastenfrei ab dem Punkt, an dem er erstmals einen nicht negativen Wert erreicht (§8.3.6 Schritt 4). Prüfen Sie den Preis gegen diesen Maßstab.",
      flow_freedom_to_act_settles: {
        co_product: "Stoffstrom „{{flow}}“: Q5 lässt offen, wer wen bezahlt, und die Freedom-to-Act-Antwort (D4.1 §8.3.3) deutet auf ein Koppelprodukt (§8.3.2, Last geteilt). Die Konfiguration behält den ökonomischen Werttest mit Sensitivitätsanalyse, bis die Studie es bestätigt: Ändern Sie nicht, wer wen bezahlt; halten Sie diese Lesart in der Stoffstromklassifizierung des Data Collection File fest (Freedom-to-Act und Schritt des Entscheidungsbaums), die die Studie dokumentiert.",
        waste: "Stoffstrom „{{flow}}“: Q5 lässt offen, wer wen bezahlt, und die Freedom-to-Act-Antwort (D4.1 §8.3.3) deutet auf Abfall (lastenfrei ab dem Punkt, an dem er erstmals einen nicht negativen Wert erreicht, §8.3.6 Schritt 4). Die Konfiguration behält den ökonomischen Werttest mit Sensitivitätsanalyse, bis die Studie es bestätigt: Ändern Sie nicht, wer wen bezahlt; halten Sie diese Lesart in der Stoffstromklassifizierung des Data Collection File fest (Freedom-to-Act und Schritt des Entscheidungsbaums), die die Studie dokumentiert.",
      },
      running_but_future: "Q2 sagt, dass die Austausche bereits stattfinden, aber Q8 legt den Betrieb in ein künftiges Jahr oder Q6b stuft die Schlüsseltechnologie unter TRL 7 ein. Ein laufender Austausch wird heute gemessen: prüfen Sie Q2, Q8 und Q6b. Bis dahin folgen das Referenzszenario und der Zeitpunkt der Kostenbewertung Q2, der künftige Hintergrund Q8 und Q6b.",
      design_without_screening: "Die Studie plant, erweitert oder restrukturiert ein Netz und wird als Situation A modelliert. D4.1 §4.2.3: solche Studien brauchen das ILCD-Marktscreening (Mattila et al. 2012); ohne es bleibt die Studie A, mit Situation B als Sensitivitätsanalyse. Dokumentieren Sie das Screening oder rechnen Sie B als Sensitivität.",
      flow_part2_chapter: "Stoffstrom „{{flow}}“: Für ihn gelten die Sektorregeln von D4.1 {{chapter}}; sie stehen unter Sektorregeln.",
      case_sector_without_flow: "Der Sektor des Falls gehört zu D4.1 {{chapter}}, aber kein Stoffstrom gibt dieses Kapitel an, daher werden seine Sektorregeln nicht aufgeführt. Die Kapitel folgen dem, was ausgetauscht wird: Geben Sie in der Stoffstromtabelle für jeden Stoffstrom das Sektorkapitel an.",
      flow_configuration_unknown: "Stoffstrom „{{flow}}“: Die Konfiguration „{{configuration}}“ gehört nicht zu den typischen Konfigurationen von D4.1 §20-§24.",
      flow_configuration_other_chapter: "Stoffstrom „{{flow}}“: Seine Konfiguration gehört zu {{chapter}}, nicht zum angegebenen {{declared}}; die Regeln beider Kapitel werden aufgeführt.",
      b_consequential_over_pef: "Situation B verlangt eine konsequenzielle Modellierung gegen die marginale Technologie (D4.1 Tabelle 1), während die Ausrichtung auf EU-Politiken (Q4 = D) die Circular Footprint Formula des PEF verlangt, eine attributive Aufteilung, die D4.1 §7.3.2 in PEF-Studien als verpflichtend und für andere an der EU-Politik ausgerichtete Studien als akzeptierte Alternative bezeichnet. Wahl von T4.6: Das konsequenzielle Modell hat Vorrang und die CFF läuft als Sensitivitätsanalyse; ist die Studie eine PEF-Studie, erklären Sie diese Wahl als Abweichung von §7.3.2, und erklären Sie beide Modelle in der Methodencharta (D4.1 §7.3.3; D4.2 §2.2).",
      b_lcc_not_consequential: 'Situation B: Die LCA substituiert die marginale Technologie (D4.1 Tabelle 1), während die ökologische LCC verdrängte Produkte zum durchschnittlichen Marktpreis dessen bewertet, was sie ersetzen (D4.2 §6.2): Dieses Tool hat keine konsequenzielle Fassung der Kostenrechnung. D4.2 §2.2 verlangt ein Paradigma, identisch zwischen LCA und LCC: Erklären Sie den Unterschied in der Methodencharta als methodische Abweichung und bewerten Sie die verdrängten Produkte in einer Sensitivitätsanalyse zum Preis des marginalen Anbieters.',
      flow_interdependent_but_marketable: 'Stoffstrom „{{flow}}“: Q5 sagt, der Abgebende habe seinen Prozess für diesen Partner geändert, und der Stoffstrom würde sich auch an andere verkaufen. Beides kann bei einem bestimmenden Koppelprodukt zutreffen (D4.1 §8.3.6, Schritt 2). Prüfen Sie: Wurde die Änderung für die Spezifikation dieses Partners vorgenommen, bleibt d; wurde sie für beliebige Käufer vorgenommen (ein Trockner, der die Pülpe zu handelbarem Futter macht), ist der Stoffstrom ein abhängiges Koppelprodukt (Q5 = c, Substitution mit dem Qualitätsfaktor Q) und die Anlage eine eigens errichtete Anlage (Q12). Eine Notiz ändert Q5 nie.',
    },
    sectorChapters: { '§20': "§20 Agrar, Lebensmittel und Bioraffinerien", '§21': "§21 Kunststoffe und Verpackungen", '§22': "§22 Abwasser und Biofabriken", '§23': "§23 Textil und technische Textilien", '§24': "§24 Abfallverwertung" },
    sectorRules: {
      title: 'Sektorregeln (D4.1 §20-§25)',
      lead: "Die Regeln, die D4.1 (§20-§25) für die Sektoren Ihres Falls vorgibt. Das Tool wendet sie nicht für Sie an: Dokumentieren Sie in der Studie, wie jede eingehalten wurde. Nennt eine Regel eine Bedingung, entscheidet die Studie, ob sie zutrifft: Das Tool listet die Regel, es prüft die Bedingung nicht.",
      appliesWhen: "Gilt, wenn: {{condition}}",
      activatedBy: 'Gelten wegen: {{reasons}}',
      byFlow: 'den Stoffstrom „{{name}}“',
      byCaseSector: 'den Sektor des Falls (Q6a)',
      configurationLine: "Stoffstrom „{{flow}}“ ({{configuration}}): Das konventionelle Produkt, das er ersetzt, ist {{substitutes}}.",
      c2NoCredit: "Situation C2: Es wird keine Substitutionsgutschrift angewandt (D4.1 §7.2.3); das Produkt beschreibt nur die Konfiguration.",
      count: '{{count}} Regeln',
      strength: { must: 'Pflicht', should: 'empfohlen', descriptive: 'Praxis' },
    },
    verdict: {
      moreInfo: 'Mehr zu dieser Konfiguration',
    },
    next: {
      obligations: "{{count}} zu dokumentierende Verpflichtungen ({{groups}}), ausgelöst durch Ihre Antworten. Sie stehen unten, nach Familien geordnet; auch das Data Collection File listet sie mit ihrem Auslöser auf, zusammen mit den Praktiken, die die Methode von jeder solchen Studie verlangt.",
      families: {
        IR: '{{count}} zur Integration der Methoden',
        CIR: '{{count}} durch Ihre Antworten ausgelöst',
        FU: '{{count}} zur funktionellen Einheit',
        B: '{{count}} zu den Grenzen',
      },
      title: 'Was jetzt zu tun ist',
      lead:
        'Methodische Praktiken, die Ihre Antworten verbindlich machen, plus offene Entscheidungen. Jede nennt den Grund für Ihren Fall.',
      countDecisions_one: '{{count}} Entscheidungspunkt',
      countDecisions_other: '{{count}} Entscheidungspunkte',
      countObligations_one: '{{count}} Verpflichtung',
      countObligations_other: '{{count}} Verpflichtungen',
      familyOther: '{{count}} weitere',
      provenance:
        "Die Bezeichnungen der Regeln und Entscheidungspunkte sind aus der englischen Tabelle des Motors übersetzt. Der Code neben jedem Eintrag (IR-01, CDP-02) ist die Referenz, die in allen Sprachen gleich bleibt, und der englische Name steht daneben.",
      noTensions:
        "Für diese Antworten wurde kein kritischer Entscheidungspunkt zwischen den Methoden aufgeworfen. Die unten aufgeführten Verpflichtungen gelten trotzdem.",
      allClear:
        'Für diese Antworten gilt keine methodische Verpflichtung, und es wurde kein kritischer Entscheidungspunkt aufgeworfen. Nächster Schritt: Öffnen Sie das Data Collection File.',
      ctaHint: 'Das Data Collection File ist auf diese Konfiguration kalibriert: es fragt nur ab, was Ihr Fall braucht.',
      glossary: 'Drei Arten von Punkten, überall gleich benannt: Verpflichtungen sind Praktiken, die Ihre Antworten auslösen; Standardpraktiken werden von jeder Studie verlangt und im Data Collection File aufgeführt; Entscheidungspunkte sind Spannungen zwischen den Methoden, jeweils mit der Konvention, die das Tool vorschlägt.',
    },
    actionKind: {
      block: 'Blockierend',
      obligation: 'Zu dokumentieren',
      decision: 'Zu entscheiden',
      decisionResolved: 'Vom Tool vorgeschlagene Konvention: Bestätigen Sie sie oder begründen Sie eine andere Wahl',
    },
    severity: {
      HIGH: 'Hoch',
      MEDIUM: 'Mittel',
      LOW: 'Niedrig',
    },
    action: {
      appliesToCase: "Gilt für diesen Fall.",
      resolution: "Wie das aufgelöst wird",
      why: 'Warum es Sie betrifft',
      todo: 'Was zu dokumentieren ist',
    },
    technical: {
      title: 'Technisches Detail (Engine-Ausgabe)',
      lead: 'Alles, was die Engine erzeugt hat, zur Prüfung und Nachvollziehbarkeit.',
    },
    title: 'Ihr Ergebnis',
    summary: {
      ilcdSituation: 'ILCD-Situation',
      lccType: 'LCC-Typ',
      slca: 'S-LCA',
      activatedNodes: 'Aktivierte Knoten',
      l1Blocks: 'Ausgelöste L1-BLOCK',
      obligations: 'Zu dokumentierende Pflichten',
      l3Cdps: 'L3-CDPs aufgetreten',
      extended: '(erweitert)',
    },
    blocked: {
      title: 'Pipeline bei L1 blockiert',
      desc: 'Die Engine hat bei L1 gestoppt. Keine Aktivierung, L2 oder L3 Logik wurde ausgeführt. Lösen Sie die blockierende(n) Constraint(s) unten und führen Sie erneut aus:',
    },
    toggleShow: 'Reasoning anzeigen',
    toggleHide: 'Reasoning ausblenden',
    rawJson: 'Rohe JSON-Antwort',
    actions: {
      adjust: 'Antworten anpassen',
      startFresh: "Neue Bewertung starten",
      downloadJson: 'Fall herunterladen (.json)',
      downloadReport: "Word-Bericht herunterladen (.docx)",
      downloadingReport: 'Bericht wird generiert…',
      reportError: 'Berichtserstellung fehlgeschlagen',
      runScenarios: 'Szenarien ausführen',
      runningScenarios: 'Szenarien werden ausgeführt…',
    },
    noResult: { title: 'Noch kein Ergebnis', desc: 'Senden Sie einen Fragebogen ab, um die Engine-Ausgabe hier zu sehen.', cta: 'Fragebogen öffnen' },
    error: { title: 'Pipeline-Fehler', back: 'Zurück zum Fragebogen' },
    saveHint: 'Um den Fall auf dem Server zu behalten, braucht es ein kostenloses Konto; ohne Konto bleibt er nur in diesem Browser.',
    scenariosBox: 'Definierte Alternativszenarien: {{count}}. Vergleichen Sie sie mit dem Fall:',
  },

  scenariosResult: {
    title: 'Szenarienvergleich',
    flowQ5Row: 'Wer zahlt wem: {{flow}}',
    networkTitle: 'Das Netzwerk',
    networkSame: 'Dasselbe Netzwerk wie der Fall.',
    networkNone: 'Dieses Szenario nutzt das Netzwerk des Falls: Zeichnen Sie im Netzwerk-Editor des Data Collection File ein eigenes, um zu vergleichen, wohin die Stoffströme gehen.',
    networkActorAdded: 'Akteur hinzugefügt: {{actor}}',
    networkActorRemoved: 'Akteur entfernt: {{actor}}',
    networkActorRenamed: '{{before}} heißt jetzt {{after}}',
    networkFlowRerouted: '{{flow}}: {{fromBefore}} → {{toBefore}} wird zu {{fromAfter}} → {{toAfter}}',
    networkFlowDropped: '{{flow}} findet in diesem Szenario nicht statt',
    networkFlowOnlyHere: '{{flow}}: {{from}} → {{to}}, nur in diesem Szenario',
    networkValue: '{{flow}}, {{field}}: {{before}} → {{after}}',
    networkField_quantity_measured: 'gemessene Menge',
    networkField_quantity_projected: 'geplante Menge',
    networkField_unit: 'Einheit',
    networkField_type: 'Art',
    empty: 'Noch kein Szenariovergleich. Definieren Sie im Fragebogen ein oder mehrere alternative Szenarien und klicken Sie dann auf der Ergebnisseite auf „Szenarien ausführen“.',
    description: "Der Fall und {{n}} alternative(s) Szenario(s), jeweils von der Engine gerechnet. Zellen, die vom Fall abweichen, sind hervorgehoben.",
    backToResult: 'Zurück zum Einzelergebnis',
    columns: {
      scenario: 'Szenario',
      ilcd: 'ILCD',
      lccType: 'LCC-Typ',
      slca: 'S-LCA',
      activated: "Methodische Knoten",
      blocks: "Blockaden",
      obligations: 'Zu dokumentierende Pflichten',
      cdps: "Entscheidungspunkte",
    },
    baselineLabel: "Der Fall",
    diffSuffix: '(Diff)',
    overridesPlaceholder: "z. B. {\"q2\": \"B\"} oder {\"q3\": {\"env\": true, \"eco\": true}}",
    overridesParseError: "Das JSON von {{id}} ist nicht lesbar. Solange es nicht korrigiert ist, lässt sich die Konfiguration nicht ermitteln: Das Szenario liefe mit seinen bisherigen Änderungen.",
    overridesNotAllowed: 'Ein Szenario ändert Antworten des Fragebogens (die unter „Frage“ aufgeführten, Wer zahlt wem je Stoffstrom eingeschlossen): Die Stoffströme selbst und das, was die Engine schreibt, lassen sich hier nicht ändern. Um einen Stoffstrom anderswohin zu schicken, zeichnen Sie das eigene Netzwerk des Szenarios im Netzwerk-Editor des Data Collection File.',
    failed: 'Dieses Szenario konnte nicht berechnet werden, es gibt also nichts zu vergleichen: {{detail}}',
    whatChanges: "was sich gegenüber dem Fall ändert",
    noChange: "Diese Antworten ändern weder die Konfiguration noch die Verpflichtungen dieses Falls.",
    addedRules: "Hinzugekommene Verpflichtungen",
    removedRules: "Weggefallene Verpflichtungen",
    description_one: 'Der Fall und {{count}} Alternativszenario, jeweils vom Motor berechnet. Zellen, die vom Fall abweichen, sind hervorgehoben.',
    description_other: 'Der Fall und {{count}} Alternativszenarien, jeweils vom Motor berechnet. Zellen, die vom Fall abweichen, sind hervorgehoben.',
    answersTitle: "Geänderte Antworten",
    sameAnswers: "Dieselben Antworten wie im Fall.",
    configTitle: "Konfiguration und Verpflichtungen",
    whyTitle: "Warum",
    noChangeWhy: "Jede Zeile der Konfiguration hängt von mehreren Antworten ab: Die Ergebnisseite sagt Zeile für Zeile, welche sie bestimmen.",
    hints: {
      screening: "Weiterhin Situation A: Eine Entscheidung mit strukturellen Folgen führt nur dann zu Situation B, wenn die Marktprüfung dokumentiert ist. Um Situation B zu testen, fügen Sie diesem Szenario „{{question}}“ mit der Antwort „{{yes}}“ hinzu.",
      screeningPlain: "Die Anlage der Studie bleibt gleich: Eine Entscheidung, die verändert, wie viel ein Markt produziert, zählt erst dann als solche, wenn die Marktprüfung dokumentiert ist. Die Analystin oder der Analyst kann diese Antwort dem Szenario hinzufügen.",
      screeningNotAsked: "„{{question}}“ zählt nur, wenn die Entscheidung strukturelle Folgen hat; hier ändert diese Antwort nichts.",
      longStandingNotAsked: "„{{question}}“ zählt nur, wenn der Austausch schon stattfindet, und nicht im Bericht eines einzelnen Unternehmens; hier ändert diese Antwort nichts.",
      policyWithoutEco: "„{{question}}“ zählt nur mit der ökonomischen Dimension (LCC): Fügen Sie auch diese dem Szenario hinzu, um die Wirkung zu sehen.",
      policyOneCompany: "Im Bericht eines einzelnen Unternehmens bleiben die Kosten auf Unternehmensebene, wie auch immer „{{question}}“ beantwortet wird (eine Designentscheidung von T4.6).",
      needsLcaOrLcc: "„{{question}}“ zählt nur mit der Umwelt- oder der ökonomischen Dimension; hier ändert diese Antwort nichts.",
      marketOneCompany: "Der Bericht eines einzelnen Unternehmens hat kein Referenzszenario; hier ändert der Referenzmarkt nichts.",
    },
    nodes: {
      lead: "Die Praktiken hinter der Konfiguration, mit ihrem Text auf Englisch wie in den Deliverables:",
      before: "Im Fall:",
      added_one: "{{count}} Praxis hinzugekommen",
      added_other: "{{count}} Praktiken hinzugekommen",
      removed_one: "{{count}} Praxis weggefallen",
      removed_other: "{{count}} Praktiken weggefallen",
      changed_one: "{{count}} Praxis anders formuliert",
      changed_other: "{{count}} Praktiken anders formuliert",
    },
  },

  reasoning: {
    activatedNodes: 'Aktivierte Knoten ({{count}})',
    pillarConfigs: 'Pillar-Konfigurationen',
    noPillarValues: 'Keine Pillar-Werte geschrieben.',
    l3Cdps: 'L3 Critical Decision Points ({{count}})',
    noCdps: 'Keine CDPs aufgetreten.',
    pillarKeys: '{{count}} Schlüssel',
    resolution: 'Lösung',
    filterPlaceholder: 'Nach Knoten-ID filtern…',
    noMatch: 'Keine Knoten entsprechen dem Filter.',
    showingFiltered: '{{shown}} von {{total}} angezeigt',
  },

  loading: { default: 'Pipeline läuft…' },

  shortcuts: {
    title: 'Tastenkürzel',
    closeHint: 'Drücken Sie {{esc}} oder klicken Sie außerhalb, um zu schließen.',
    items: {
      help: 'Diese Tastenkürzel-Hilfe anzeigen',
      run: 'Konfiguration ermitteln',
      runContext: 'Fragebogen',
      toggleReasoning: 'Reasoning-Panel umschalten',
      toggleReasoningContext: 'Ergebnis',
      print: 'Ergebnisseite drucken',
      printContext: 'Ergebnis',
      esc: 'Diesen Dialog schließen',
    },
  },

  preset: {
    title: "Ein veröffentlichtes Beispiel laden",
    help: "Lädt die Antworten eines veröffentlichten Falls in den Fragebogen, damit Sie sehen, was das Tool aus einer echten Studie ableitet.",
    loadButton: 'Beispiel laden',
    rationaleToggle: 'Warum diese Antworten? (auf Englisch)',
    loaded: "Beispiel geladen: {{name}}",
    examples: {
      sokka_2011: { label: "1. Sokka 2011, Kymenlaakso (FI, Zellstoff und Papier)", description: "Sechs Akteure, nur ökologische LCA, Verbesserungsszenario RS3." },
      hashimoto_2010: { label: "2. Hashimoto 2010, Kawasaki (JP, Zement)", description: "Netzwerk eines Öko-Industrieparks, mit dem heutigen und künftigen Szenarien." },
      daddi_2017: { label: "3. Daddi 2017, Gerbereien von Santa Croce (IT)", description: "Cluster aus 6 Gemeinden mit der Kläranlage, Wasserwiederverwendung S3a/S3b." },
      paulu_2022: { label: "4. Paulu 2022, tschechische Industrie insgesamt (CZ, Politik)", description: "Bewertung einer nationalen Politik, EU-PEF und wissenschaftliche Veröffentlichung." },
      arce_bastias_2023: { label: "5. Arce Bastias 2023, Mendoza (AR, Kunststoffe)", description: "Netzwerk aus 3 Akteuren, ex post, drei Allokationsmethoden im Vergleich." },
      wiktor_2018: { label: "6. Wiktor 2018, VA Syd Malmö (SE, Abwasser)", description: "13 Szenarien (1 Basisszenario und 12 Planungsvarianten)." },
      leiva_2025_escombreras: { label: "7a. Leiva 2025 Escombreras, Optimierung von KNO3 (ES)", description: "Austausch an einem Standort zwischen QSr und Nachbarn, nur ökonomische Dimension." },
      leiva_2025_frovi: { label: "7b. Leiva 2025 Frövi, Papierfabrik und Gewächshaus (SE)", description: "Öko-Industriepark mit mehreren Akteuren und WA3RM als Vermittler, CCU bei TRL 7-8." },
      danielsson_2018: { label: "8. Danielsson 2018, Kalundborg (DK, 8 Mitglieder)", description: "Das bekannteste Netzwerk industrieller Symbiose, öffentlicher Bericht (Q4 = B)." },
      kerdlap_2024: { label: "9. Kerdlap 2022, fiktive städtische Lebensmittelwirtschaft", description: "Demonstrationsnetzwerk aus 5 Akteuren in der Planungsphase (doi:10.1007/s11367-022-02024-1)." },
      subramanian_2021: { label: "10. Subramanian 2021, The Plant Chicago (USA)", description: "Gebäude mit mehreren Mietern, vollständige LCSA (ENV+ECO+SOC)." },
      zhu_2013: { label: "11. Zhu 2013, allgemeiner Austausch zwischen 2 Unternehmen (NL)", description: "Planungsphase, 19 Szenarien." },
      briassoulis_2023: { label: "12. Briassoulis 2023, Rahmen für Biopolymere (EU)", description: "Vorschlagsrahmen für eine ganze Branche, vollständige LCSA und TEA." },
    },
  },

  toast: {
    region: 'Benachrichtigungen',
    dismiss: 'Benachrichtigung schließen',
    pipelineCompleted: "Konfiguration bereit",
    pipelineError: 'Fehler der Engine: {{detail}}',
    scenariosCompleted: '{{n}} Szenarien ausgeführt',
    scenariosError: 'Berechnung der Szenarien fehlgeschlagen: {{detail}}',
  },

  language: {
    label: 'Sprache',
    en: 'English',
    it: 'Italiano',
    fr: 'Français',
    de: 'Deutsch',
    es: 'Español',
  },

  auth: {
    sessionExpired: "Ihre Sitzung ist abgelaufen: Melden Sie sich erneut an. Der Fall bleibt in diesem Browser.",
    title: 'Anmelden',
    subtitle: 'Zum Speichern von Fällen auf dem Server und zum Teilen braucht es ein Konto. Einen gespeicherten Fall liest nur, wer seinen Link hat, und erst nachdem Sie ihn geteilt haben.',
    tabLogin: 'Anmelden',
    tabRegister: 'Konto erstellen',
    emailLabel: 'E-Mail',
    passwordLabel: 'Passwort',
    passwordHelp: 'Mindestens 8 Zeichen.',
    privacyLink: "Lesen, wie Ihre Daten verarbeitet werden",
    acceptTerms: "Ich habe die <privacy>Datenschutzerklärung</privacy> gelesen und akzeptiere die <terms>Nutzungsbedingungen</terms>.",
    submitLogin: 'Anmelden',
    submitRegister: 'Konto erstellen',
    submitting: 'Senden…',
    skipLink: 'Ohne Anmeldung fortfahren',
    signIn: 'Anmelden',
    logout: 'Abmelden',
    errors: {
      registrationClosed: 'Die Registrierung ist auf dieser Instanz geschlossen. Bitten Sie den Administrator um ein Konto.',
      emailTaken: 'Mit dieser E-Mail-Adresse existiert bereits ein Konto. Versuchen Sie, sich anzumelden.',
      invalidCredentials: 'E-Mail oder Passwort falsch.',
      invalidEmail: 'Ungültige E-Mail-Adresse: Prüfen Sie den Teil nach dem @ (z. B. name@firma.de).',
      invalidInput: 'Prüfen Sie E-Mail und Passwort (mindestens 8 Zeichen).',
      termsRequired: "Um ein Konto zu erstellen, setzen Sie das Häkchen, mit dem Sie die Nutzungsbedingungen und die Datenschutzerklärung akzeptieren.",
    },
    termsGate: {
      title: "Nutzungsbedingungen und Datenschutzerklärung",
      body: "Um Ihr Konto weiter zu nutzen, lesen Sie die <privacy>Datenschutzerklärung</privacy> und die <terms>Nutzungsbedingungen</terms> und akzeptieren Sie beide. Ihre gespeicherten Fälle bleiben unverändert.",
      accept: "Ich akzeptiere",
      accepting: "Wird gespeichert…",
      signOut: "Abmelden",
      failed: "Ihre Zustimmung konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    },
    roles: {
      admin: 'Administrator',
      analyst: 'Konto',
    },
  },

  compliance: {
    status: {
      ok: "ja",
      no: "nicht angegeben",
      pending: "ausstehend",
      na: "nicht zutreffend",
    },
  },
  stakeholder: {
    noCaseReader: "Kein Fall ist geöffnet: Sehen Sie sich einen Beispielfall an, um zu sehen, was diese Ansichten zeigen.",
    seeExample: "Ein Beispiel ansehen",
    audience: {
      industry: {
        whatYouSee:
          "Was diese Seite Ihnen heute sagt: welcher Methodik die Bewertung folgt und welche Daten deshalb von Ihnen verlangt werden. Die Abfrage selbst ist das Data Collection File.",
      },
      community: {
        whatYouSee:
          "Was diese Seite Ihnen heute sagt: welche Stoffströme die Unternehmen austauschen, und ob diese Studie soziale Wirkungen überhaupt untersucht.",
      },
      authority: {
        whatYouSee:
          "Was diese Seite Ihnen heute sagt: wie die Bewertung angelegt ist, welche Compliance-Signale der Fall angibt und wie konzentriert die wichtigsten Wechselwirkungen sind.",
        scope: "Wie konzentriert die wichtigsten Wechselwirkungen sind: {{scope}}",
      },
      'end-user': {
        whatYouSee:
          "Was diese Seite Ihnen heute sagt: welche Materialien diese Symbiose wieder in Umlauf bringt und ob ökologische und soziale Wirkungen untersucht werden.",
        productCaveat:
          "Diese Bewertung beschreibt den Austausch zwischen den Unternehmen, nicht das Endprodukt, das Sie kaufen: das Werkzeug fragt nie, welches Produkt es ist.",
      },
    },
    noVerdict: "Kein Fall geöffnet. Füllen Sie den Fragebogen aus oder laden Sie einen gespeicherten Fall, um diese Ansicht zu sehen.",
    notAssessed: {
      environmental: 'Diese Studie bewertet keine Umweltwirkungen: Die Umweltdimension wurde beim Anlegen des Falls ausgeschaltet.',
      social: "Diese Studie bewertet keine sozialen Wirkungen: die soziale Dimension wurde bei der Fallkonfiguration deaktiviert. Bitten Sie die Analystin oder den Analysten, sie zu aktivieren, wenn Beschäftigte oder die lokale Gemeinschaft zur Frage gehören.",
      economic: "Diese Studie bewertet keine Kosten: die ökonomische Dimension wurde bei der Fallkonfiguration deaktiviert.",
    },
    flowsLine_one: "{{count}} ausgetauschter Stoffstrom: {{names}}.",
    flowsLine_other: "{{count}} ausgetauschte Stoffströme: {{names}}.",
    navLink: 'Stakeholder-Bericht',
    title: 'Stakeholder-Bericht',
    subtitle:
      'Multi-Stakeholder-Ansicht des Falls. Wechseln Sie die Registerkarten, um Informationen zu sehen, die auf jede Zielgruppe entlang der biobasierten Wertschöpfungskette zugeschnitten sind.',
    openButton: "Ansichten nach Zielgruppe",
    backToResult: 'Zurück zum Ergebnis',
    openDcf: 'Data Collection File öffnen',
    loadingScoring: 'Scoring-Daten werden geladen…',
    tabs: {
      industry: 'Industrie',
      community: 'Gemeinschaft',
      authority: 'Lokale Behörde',
      'end-user': 'Endnutzer',
    },
    framing: {
      industry:
        'Technische Sicht auf die methodische Konfiguration. Die Zahlen (Emissionen, Kosten) entstehen nicht hier: Wer die Studie durchführt, berechnet sie aus dem Data Collection File; diese Version des Tools kann sie noch nicht in den Fall laden.',
      community:
        'Wie die Wirkungen auf die Gegend und auf die Menschen in der Nähe der Anlagen untersucht werden: Transporte, lokale Luft, Wasser und Boden, was auf Felder ausgebracht wird, ob Anwohner gehört werden. Es gibt noch keine Ergebnisse.',
      authority:
        'Wie die Bewertung angelegt ist: Kosten, gemeinsame Anlagen, Referenzszenario, öffentliche Aussagen, Zeithorizont, soziale Wirkungen.',
      'end-user':
        'Worum es in diesem Fall geht und was bewertet wird. Ergebnisse gibt es noch nicht.',
    },
    verdictTitle: 'Methodische Konfiguration',
    configTitle: 'Worauf diese Studie ausgelegt ist',
    labels: {
      ilcd: 'ILCD-Situation',
      lcc: 'LCC-Typ',
      slca: 'S-LCA-Aktivierung',
    },
    scoringTitle: 'Ergebnisse',
    scoringPendingBody:
      'Dieses Tool berechnet keine Umwelt-, Kosten- oder Sozialkennzahlen. Wer die Studie durchführt, berechnet sie außerhalb des Tools; diese Version hat noch keine Seite, um sie in den Fall zu laden.',
    scoringEmpty: 'Keine für diesen Stakeholder relevanten Indikatoren.',
    indicatorPending: 'ausstehend',
    engineDetailsTitle: 'Was die Analyse für Sie dokumentiert',
    obligations_one: "{{count}} zu dokumentierende Verpflichtung",
    obligations_other: "{{count}} zu dokumentierende Verpflichtungen",
    cdpFlagsCount_one: '{{count}} Entscheidungspunkt, den die Analyse klären muss',
    cdpFlagsCount_other: '{{count}} Entscheidungspunkte, die die Analyse klären muss',
    complianceTitle: 'Compliance-Signale',
  },

  aggregate: {
    navLink: "Fall-Dashboard",
    title: "Dashboard der gespeicherten Fälle",
    subtitle: "Wie sich die in diesem Tool gespeicherten Fälle auf Situationen, Kostenrechnungstypen, Sektoren und die Konzentration der Interaktionen verteilen. Gezählt wird jeder gespeicherte Fall, geteilt oder nicht, aus jedem Land; die Länderseiten weiter unten zählen nur die geteilten Fälle.",
    openButton: "Fall-Dashboard öffnen",
    backToCases: 'Zurück zu den Fällen',
    loading: 'Aggregierte Daten werden geladen…',
    errorTitle: 'Aggregierte Daten konnten nicht geladen werden',
    errorNoData: 'Der Server hat keine Daten zurückgegeben.',
    totalLabel: 'Gespeicherte Fälle insgesamt',
    noData: '(keine Daten)',
    tableKey: 'Wert',
    tableCount: 'Anzahl',
    breakdownTitle: {
      byLccType: 'Nach Kostenrechnungstyp',
      bySector: 'Nach Sektor',
      byScope: 'Nach Konzentration der Interaktionen',
      byIlcd: 'Nach ILCD-Situation',
    },
    mostCommon: 'Am häufigsten',
    mostCommonGiven: "Am häufigsten, ohne Fälle ohne Angabe",
    noneTop: "Kein Fall macht eine Angabe",
    noneKey: "nicht beantwortet",
    noCosting: "keine Kostenrechnung",
    noLca: "keine Umweltbewertung (nur Kosten)",
    noSector: "kein Sektor angegeben",
    noneLine_one: "{{count}} Fall oben nicht gezählt: {{label}}.",
    noneLine_other: "{{count}} Fälle oben nicht gezählt: {{label}}.",
    hint: {
      byIlcd: "Wie die Umweltbewertung modelliert wird: A, eine Entscheidung, deren Wirkungen in den Anlagen bleiben; B, eine Entscheidung, die verändert, was ein Markt produziert; C1, ein bestehendes Netzwerk dokumentieren; C2, der Bericht eines einzelnen Unternehmens ohne Gutschriften für seine Austausche.",
      byLccType: "Welche Kostensichten die Studie verbindet: die konventionelle LCC (C-LCC, die Zahlungsströme jedes Unternehmens), die ökologische LCC (E-LCC, die Wertschöpfungskette in der Systemgrenze der LCA) und die gesellschaftliche LCC (S-LCC, die Kosten für die Gesellschaft).",
      bySector: "Der Sektor des Falls und der Sektor jedes ausgetauschten Stoffstroms. Ein Fall zählt einmal für jeden Sektor, den er nennt; die Summe kann daher größer sein als die Zahl der Fälle.",
      byScope: "Wo die wichtigsten Interaktionen zwischen den Unternehmen stattfinden: an einem Standort, in einer Region oder über Regionen hinweg.",
    },
    countries: {
      title: "Länderseiten",
      lead: "Jedes Land hat eine öffentliche Seite mit den geteilten Fällen, die dort mindestens ein Unternehmen haben. Ein Fall erscheint dort, sobald sein Autor ihn geteilt und sein Netzwerk im Data Collection File gezeichnet hat, mit dem Land jedes Unternehmens.",
      empty: "Noch kein geteilter Fall hat ein Unternehmen mit Länderangabe, daher listet noch keine Länderseite einen Fall.",
      link_one: "{{country}}: {{count}} Fall",
      link_other: "{{country}}: {{count}} Fälle",
    },
  },

  obligations: {
    empty: "Für diesen Fall ist nichts zu dokumentieren.",
    lead:
      "{{total}} zu dokumentierende Punkte für diesen Fall: die {{rules}} durch Ihre Antworten ausgelösten Verpflichtungen (die auf der Ergebnisseite gezählten) und {{mandates}} Praktiken, die die Methode von jeder solchen Studie verlangt. Jeder ist eine Verpflichtung, im LCSA-Bericht dokumentiert zu werden.",
    because: "Gilt, weil:",
    notApplicable: "Hier nicht anwendbar, weil diese Methode in Q3 deaktiviert ist: {{fields}}.",
    origin: {
      mandate: 'Von der Methode verlangt',
      rule: 'Zwischen den Methoden verlangt',
    },
  },
  dcf: {
    viewer: {
      notActive: "Dieser Abschnitt ist für diesen Fall nicht aktiv.",
      nodeId: "Code",
      method: "Methode",
      statement: "Aussage (Text der Deliverables, Englisch)",
      seeAbove: "Siehe das Diagramm oben.",
      fieldsCount_one: "({{count}} Feld)",
      fieldsCount_other: "({{count}} Felder)",
      colField: "Angabe",
      colRequired: "Pflicht",
      colValues: "Mögliche Werte",
      colWhy: "Warum gefragt",
      always: "immer",
      whoCompanies: 'Wird von den Mitarbeitenden der Unternehmen ausgefüllt',
      whoAnalyst: 'Entscheidet der Analyst, der die Studie durchführt',
      whoBoth: 'Die Unternehmen antworten, es entscheidet die Person, die die Studie durchführt',
      forAnalyst: 'für die Person, die die Studie durchführt',
    },
    diagram: { whoGives: "Wer gibt es ab?\n({{flow}})", whoReceives: "Wer nimmt es an?\n({{flow}})" },
    noCase: { title: 'Noch kein Fall', desc: 'Das Data Collection File wird aus Ihrer Bewertung erstellt: Füllen Sie zuerst den Fragebogen aus (oder öffnen Sie einen gespeicherten Fall) und kommen Sie dann hierher zurück.', cta: 'Fragebogen öffnen' },
    derivedField: "von der Engine gefüllt",
    obligationsTitle: "Zu dokumentierende methodische Entscheidungen",
    navLink: 'Datenerhebung',
    title: 'Data Collection File',
    subtitle:
      'Auf die abgeleitete Konfiguration abgestimmt. Laden Sie die Excel-Datei herunter, um mit den Partnern die Daten zum Austausch und zur Referenz jedes Akteurs zu erheben; das Prozessinventar jeder Anlage wird getrennt erhoben.',
    loading: 'Erstelle Data Collection File…',
    errorTitle: 'Erstellung des Data Collection File fehlgeschlagen',
    errorNoPayload: 'Der Server hat keine Antwort zurückgegeben.',
    backToResult: 'Zurück zum Ergebnis',
    networkTitle: 'Netzwerkdiagramm',
    downloadXlsx: 'Excel (.xlsx) herunterladen',
    downloadingXlsx: 'Excel wird vorbereitet…',
    downloadDocx: 'Begleitdokument (.docx) herunterladen',
    downloadingDocx: 'Dokument wird vorbereitet…',
    downloadError: 'Download fehlgeschlagen',
    footerNote:
      'Das Data Collection File beschreibt den Austausch, nicht die Prozesse: Füllen Sie die leeren Zeilen offline aus (oder verteilen Sie sie an die Partner) und geben Sie die Datei an den Analysten zurück, der die Studie leitet und die Anlageninventare mit der LCA- und Kostensoftware erhebt.',
    openButton: 'Data Collection File öffnen',
    tabOverview: 'Übersicht',
    tabNetworkBuilder: 'Netzwerk-Editor',
    socialDeferred: 'Das soziale Inventar wird nicht in dieser Datei erhoben: Es folgt D4.3 mit eigenen Instrumenten (Fragebögen, Interviews je Stakeholdergruppe).',
    guidedIntro: 'Hier sehen Sie die Fragen, die die Excel-Datei den Unternehmen stellt. Sie müssen sie jetzt nicht ausfüllen: Laden Sie die Datei herunter und geben Sie sie weiter.',
    unsavedCase: 'Das Netzwerk, das Sie zeichnen, kommt in die Dateien, bleibt aber vorerst nur in diesem Browser: Speichern Sie den Fall (ein Konto ist nötig), um es auf dem Server zu behalten.',
    unsavedNetwork: 'Das Netzwerk hat ungespeicherte Änderungen: Speichern Sie das Netzwerk, um sie in die Dateien aufzunehmen.',
    filesNote: 'Excel: die Arbeitsmappe, die die Unternehmen ausfüllen (mit Excel oder LibreOffice öffnen, am besten am Computer). Word: das Begleitdokument, das sie erklärt.',
    saveBeforeDownloadFailed: "Das Netz konnte nicht gespeichert werden, deshalb wurden die Dateien nicht erstellt: Sie enthielten das alte Netz. Öffnen Sie den Netz-Editor, beheben Sie, was er anzeigt, und laden Sie erneut herunter.",
    sending: {
      title: "Bevor Sie die Dateien versenden",
      intro: "Was Sie hier eintragen, steht auf dem Deckblatt und in der Anleitung von Excel und Word, damit die Unternehmen wissen, bis wann und an wen sie ihre Daten senden.",
      returnBy: "Zurück bis",
      contact: "Wer die ausgefüllten Dateien erhält",
      contactPlaceholder: "Name und E-Mail",
      contactHint: "Die Person, die die Studie durchführt: Die Unternehmen senden ihre Daten, Kosten eingeschlossen, an diese Adresse.",
      contactFallback: "Bleibt das Feld leer, verwenden die Dateien den Kontakt des geteilten Berichts: {{contact}}. Ändern Sie ihn, wenn diese Person die Studie nicht durchführt.",
      version: "Version",
      noDate: "Ohne Datum nennen die Dateien keine Frist.",
      noContact: "Ohne Kontakt sagen die Dateien, die Daten an den Absender zurückzusenden.",
    },
    savedDiverged: 'Diese Dateien folgen der gespeicherten Version des Falls. Speichern Sie Ihre Änderungen auf der Ergebnisseite, um Dateien herunterzuladen, die dieser Seite entsprechen.',
    changes: 'Gegenüber der gespeicherten Version: {{removed}} zu dokumentierende Entscheidungen entfallen, {{added}} kommen hinzu.',
    changesFieldsGone: 'Nicht mehr abgefragte Felder: {{fields}}. Die eingegebenen Werte bleiben erhalten, werden aber nicht exportiert.',
    changesFieldsNew: 'Jetzt abgefragte Felder: {{fields}}.',
    changesNone: "Die Fragen an die Unternehmen sind dieselben wie in der gespeicherten Version; die methodischen Entscheidungen in den Dateien folgen aber noch der gespeicherten Version.",
    goSaveChanges: 'Zum Ergebnis, um die Änderungen zu speichern',
  },

  flowControls: {
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    fitView: 'Ganzes Netzwerk anzeigen',
    lock: 'Diagramm sperren',
    unlock: 'Diagramm entsperren',
  },
  networkDiagram: {
    counts: '{{actors}} Akteure · {{flows}} Stoffströme',
    actors_one: '{{count}} Akteur',
    actors_other: '{{count}} Akteure',
    flows_one: '{{count}} Stoffstrom',
    flows_other: '{{count}} Stoffströme',
    inactive: 'Das Netzwerkdiagramm gehört nicht zur Konfiguration dieses Falls.',
    placeholder:
      'Nur Vorschau: Dies ist ein Platzhalter aus den im Fragebogen deklarierten Stoffströmen. Zeichnen Sie das echte Netzwerk im Tab Netzwerk-Editor, dann erscheint es hier, in der Excel-Datei und im Bericht.',
  },

  networkBuilder: {
    loadExample: 'Beispiel laden',
    exampleReplaceConfirm: "Das Beispiel ersetzt das Netzwerk auf der Arbeitsfläche. Das für diesen Fall gespeicherte Netzwerk bleibt auf dem Server, bis Sie „Netzwerk speichern“ drücken: „{{button}}“ holt es zurück. Fortfahren?",
    whyAsked: 'Abgefragt, weil:',
    hint: {
      step1: 'Fügen Sie je einen Akteur pro Teilnehmer der Symbiose hinzu: ein Werk, einen Versorger, eine Kommune.',
      step2: 'Klicken Sie einen Stoffstrom in der Liste unter der Zeichnung an und ziehen Sie dann vom unteren Punkt des abgebenden Akteurs zum oberen Punkt des aufnehmenden: Dieser Pfeil ist eine Zeile der Stoffstrommatrix. Um einen schon gezeichneten Pfeil zu verschieben, klicken Sie ihn an und ändern Sie Herkunfts- oder Zielakteur im Seitenbereich.',
      step3: 'Wählen Sie einen Knoten oder einen Pfeil und füllen Sie die Felder im Seitenpanel aus. Angezeigt werden nur die Felder, die Ihre Konfiguration benötigt.',
      dismiss: 'Verstanden',
    },
    empty: {
      title: 'Noch nichts gezeichnet',
      body: 'Fügen Sie den ersten Akteur hinzu, oder laden Sie ein Beispiel mit drei Akteuren und zwei Stoffströmen, um den Aufbau eines Netzwerks zu sehen.',
    },
    example: {
      producer: 'Erzeugerwerk',
      consumer: 'Empfangendes Werk',
      facilitator: 'Betreiber des Industrieparks',
      flow: 'Beispiel-Stoffstrom',
    },
    title: 'Netzwerk-Editor',
    subtitle:
      'Zeichnen Sie das Symbiose-Netzwerk: jeder Knoten ist ein Akteur, jeder Pfeil eine Zeile der Stoffstrommatrix. Was Sie hier zeichnen, landet in der Excel-Datei und im Bericht.',
    addActor: 'Akteur hinzufügen',
    actor: 'Akteur',
    noRole: 'Rolle nicht gesetzt',
    save: 'Netzwerk speichern',
    saving: 'Wird gespeichert…',
    synced: 'Auf dem Server gespeichert',
    unsavedChanges: 'Nicht gespeicherte Änderungen',
    unsavedCase: 'Lokaler Entwurf: Speichern Sie den Fall, um ihn zu synchronisieren',
    saveCaseFirst:
      'Dieser Fall ist noch nicht auf dem Server gespeichert: Das Netzwerk, das Sie zeichnen, bleibt nur in diesem Browser, und die heruntergeladenen Dateien enthalten es. Speichern Sie den Fall auf der Ergebnisseite (ein Konto ist nötig), um es auf dem Server zu behalten.',
    missingRequired_one: '{{count}} Pflichtfeld noch leer',
    missingRequired_other: '{{count}} Pflichtfelder noch leer',
    whichFlow: 'Welcher Stoffstrom ist dieser Pfeil?',
    allDrawn: 'Alle Stoffströme des Fragebogens sind gezeichnet. Um einen hinzuzufügen, ergänzen Sie ihn in der Stoffstromtabelle des Fragebogens und ermitteln Sie die Konfiguration neu. Um einen schon gezeichneten Pfeil zu verschieben, klicken Sie ihn an und ändern Sie Herkunfts- oder Zielakteur im Seitenbereich.',
    sameActor: 'Ein Pfeil führt von einem Akteur zu einem anderen: Herkunft und Ziel müssen verschiedene Akteure sein.',
    armed: 'Nächster Pfeil: „{{name}}“. Ziehen Sie vom unteren Punkt des abgebenden Akteurs zum oberen Punkt des aufnehmenden Akteurs, oder wählen Sie die beiden Akteure im Seitenfeld.',
    drawnTitle: 'Gezeichnete Stoffströme',
    strayTitle: 'Nicht im Fragebogen',
    strayHint: 'Die Konfiguration deckt diese Stoffströme nicht ab. Ergänzen Sie sie in der Stoffstromtabelle des Fragebogens oder entfernen Sie sie.',
    fromQuestionnaire: 'Name und „wer zahlt wen“ werden im Fragebogen festgelegt: Ändern Sie sie dort und ermitteln Sie die Konfiguration neu.',
    notInQuestionnaire: 'Nicht im Fragebogen: Die Konfiguration deckt diesen Stoffstrom nicht ab. Ergänzen Sie ihn dort und entfernen Sie diesen Pfeil.',
    reverse: 'Richtung umkehren',
    unwire: 'Pfeil aus der Zeichnung nehmen',
    confirmRemoveFlow: '„{{name}}“ und die eingegebenen Werte entfernen?',
    confirmRemoveActor: '„{{name}}“ entfernen?',
    confirmRemoveActorFlows_one: '„{{name}}“ entfernen? Sein Pfeil kommt mit seinen Werten zurück zu den noch nicht gezeichneten Stoffströmen.',
    confirmRemoveActorFlows_other: '„{{name}}“ entfernen? Seine {{count}} Pfeile kommen mit ihren Werten zurück zu den noch nicht gezeichneten Stoffströmen.',
    panelActor: 'Akteur',
    panelFlow: 'Stoffstrom',
    scenarioPick: 'Netzwerk von',
    scenarioCase: 'Der Fall',
    scenarioOrphan: '{{id}} (nicht mehr im Fragebogen)',
    scenarioReadThrough: 'Dieses Szenario nutzt das Netzwerk des Falls. Ändern Sie etwas (einen Akteur, wohin ein Stoffstrom geht, eine Menge), um ihm ein eigenes zu geben: Das Netzwerk des Falls bleibt, wie es ist.',
    scenarioOwn: 'Dieses Szenario hat ein eigenes Netzwerk: Änderungen hier berühren das des Falls nicht, und Änderungen am Fall werden nicht übernommen. Einstufung und Substitution gehören zum Fall. Wer wem zahlt, wird für einen Stoffstrom in den Antworten des Szenarios geändert (Wer zahlt wem, je Stoffstrom).',
    scenarioDrop: 'Wieder das Netzwerk des Falls nutzen',
    scenarioDropConfirm: 'Das eigene Netzwerk dieses Szenarios löschen? Es nutzt dann wieder das Netzwerk des Falls.',
    arrange: 'Automatisch anordnen',
    arrangeConfirm: 'Das Diagramm nach Richtung der Stoffströme anordnen? Das ersetzt die Positionen, die Sie von Hand gesetzt haben.',
    panelClassification: 'Einstufung und Substitution (entscheidet die Analyse)',
    classificationNote: 'Rechtliche und wirtschaftliche Prüfungen dieses Stoffstroms und, falls er ein Produkt ersetzt, was er ersetzt. Dieselben Spalten stehen in der Excel-Datei.',
    signInToSave: 'Melden Sie sich mit dem Konto an, das diesen Fall gespeichert hat, um das Netzwerk zu speichern.',
    missingGoTo: 'Zum ersten leeren Pflichtfeld',
    givesReceives: 'gibt {{gives}} ab · nimmt {{receives}} auf',
    selectHint:
      'Wählen Sie einen Akteur oder einen Stoffstrom, um dessen Felder zu bearbeiten.',
    removeRow: 'Entfernen',
    unwiredTitle: 'Noch nicht gezeichnete Stoffströme',
    unwiredHint: 'Diese Stoffströme stammen aus dem Fragebogen. Klicken Sie einen an und verbinden Sie dann den abgebenden mit dem aufnehmenden Akteur, oder klicken Sie ihn an und wählen Sie die beiden Akteure im Seitenfeld (so geht es auf dem Telefon).',
    roles: {
      partner: 'Partner',
      producer: 'Erzeuger',
      consumer: 'Abnehmer',
      facilitator: 'Vermittler',
      regulator: 'Behörde',
      intermediary: 'Zwischenhändler',
    },
    exampleReplaceConfirmLocal: "Das Beispiel ersetzt das Netzwerk auf der Arbeitsfläche. Fortfahren?",
    discard: "Ungespeicherte Änderungen verwerfen",
    discardConfirm: "Die ungespeicherten Änderungen verwerfen und das für diesen Fall gespeicherte Netzwerk zurückholen?",
    countryInvalid: "Verwenden Sie den zweistelligen ISO-Code des Landes, z. B. CZ.",
    countryBlocksSave: "Ein Land ist kein zweistelliger ISO-Code ({{actors}}): Korrigieren Sie es, um das Netzwerk zu speichern.",
  },

  discard: {
    savedCase: "Die noch nicht gespeicherten Änderungen an „{{name}}“ gehen verloren; die gespeicherte Kopie bleibt in Meine Fälle.",
    notSaved: "Woran Sie arbeiten, ist nicht gespeichert und geht verloren: die Antworten und, falls gezeichnet, das Netzwerk. Um es zu behalten, speichern Sie den Fall zuerst auf der Ergebnisseite.",
    newAssessment: {
      lead: "Eine neue Bewertung starten?",
      button: "Neue Bewertung starten",
    },
    signOut: {
      lead: "Beim Abmelden werden Fall und Netzwerk in diesem Browser geleert, damit die nächste Person sie nicht vorfindet.",
      button: "Abmelden",
    },
    loadCase: {
      lead: "Das Öffnen dieses Falls ersetzt die Antworten, an denen Sie arbeiten.",
      button: "Fall öffnen",
    },
    loadExample: {
      lead: "Das Laden dieses Beispiels ersetzt die Antworten, an denen Sie arbeiten.",
      button: "Beispiel laden",
    },
  },

  notFound: {
    title: "Seite nicht gefunden",
    body: "Diese Seite gibt es nicht: Der Link ist vielleicht unvollständig oder veraltet.",
    home: "Zur Startseite",
    cases: "Meine Fälle",
  },

  cases: {
    signInToSave: 'Zum Speichern eines Falls auf dem Server braucht es ein Konto. Melden Sie sich hier an oder registrieren Sie sich; Ihr Entwurf bleibt in diesem Browser. Ein gespeicherter Fall ist nur öffentlich, wenn Sie ihn teilen.',
    signInToList: "Ihre gespeicherten Fälle erscheinen hier nach der Anmeldung. Geteilte Berichte öffnen Sie über den erhaltenen Link.",
    publicLink: "Öffentlicher Link",
    navLink: 'Meine Fälle',
    title: 'Meine Fälle',
    intro: 'Auf dem Server gespeicherte Fälle. „Öffnen“ zeigt den Fall (sein Ergebnis, wenn es schon ermittelt ist); „Antworten anpassen“ öffnet seinen Fragebogen, und „Änderungen speichern“ im Ergebnis sichert, was Sie ändern. Löschen entfernt einen Fall endgültig.',
    empty: "Noch keine gespeicherten Fälle. Speichern Sie einen auf der Ergebnisseite.",
    columns: {
      name: 'Name',
      situation: 'ILCD-Situation',
      updated: 'Aktualisiert',
    },
    loadButton: 'Öffnen',
    editButton: 'Antworten anpassen',
    deleteButton: 'Löschen',
    confirmDelete: "„{{name}}“ aus Meine Fälle löschen? Das lässt sich nicht rückgängig machen.",
    saveButton: 'Fall speichern',
    saveAsButton: 'Als neu speichern…',
    saveTitle: 'Fall speichern',
    namePlaceholder: 'Name meines Falls',
    saveDialog: 'Aktuellen Fall auf dem Server speichern. Wählen Sie einen Namen zur späteren Identifikation.',
    saving: 'Speichern…',
    saveError: 'Speichern fehlgeschlagen: {{detail}}',
    saveSuccess: 'Gespeichert als "{{name}}"',
    loadError: 'Laden fehlgeschlagen: {{detail}}',
    deleteError: 'Löschen fehlgeschlagen: {{detail}}',
    saveFirstButton: 'Fall speichern…',
    saveChanges: 'Änderungen speichern',
    saveChangesConfirm: 'Den gespeicherten Fall „{{name}}“ mit dieser Konfiguration überschreiben? Das gezeichnete Netzwerk bleibt erhalten.',
    saveChangesSuccess: 'Änderungen in „{{name}}“ gespeichert',
    saveChangesForbidden: 'Sie können nur Ihre eigenen Fälle aktualisieren: Speichern Sie ihn als neuen Fall.',
    saveAsDialog: 'Als neuen Fall speichern. Das für „{{name}}“ gezeichnete Netzwerk wird mitkopiert. Wählen Sie einen Namen für den neuen Fall.',
    networkNotCopied: 'Der Fall ist gespeichert, aber das Netzwerk konnte nicht kopiert werden: Öffnen Sie das Data Collection File und speichern Sie das Netzwerk.',
    sharedYes: 'Geteilt: öffentlicher Link aktiv',
    sharedNo: 'Privat',
    confirmDeleteShared: "Der dafür geteilte öffentliche Link funktioniert dann nicht mehr.",
    confirmDeleteOpen: "Es ist der gerade geöffnete Fall: Seine Antworten bleiben in diesem Browser als noch nicht gespeicherter Fall.",
    deletedOpen: "Der Fall „{{name}}“ wurde aus Meine Fälle gelöscht. Seine Antworten sind noch in diesem Browser: Speichern Sie sie mit „{{button}}“ erneut, um weiter daran zu arbeiten.",
  },

  // Terms of use (TermsPage): a draft for legal review, like `privacy`. TERMS_VERSION in
  // backend/app/auth/terms.py is the date in `updated`; a backend test keeps them equal.
  terms: {
    "title": "Terms of use",
    "draft": "DRAFT for legal review, not yet the terms of use of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft, 2026-12-03.",
    "languageNote": "Entwurf zur rechtlichen Prüfung, noch nicht verbindlich. Diese Seite gibt es vorerst nur auf Englisch.",
    "sections": [
      {
        "id": "controller",
        "title": "1. Who operates the tool",
        "paragraphs": [
          "The tool is operated by ENCO S.r.l., Via Michelangelo Schipa 115, 80122 Napoli (Italy), VAT/tax code 05195140636, which answers for it and is the controller named in the [privacy notice](/privacy). Contact: info@enco-consulting.it (certified email: enco-consulting@pec.it).",
          "These terms cover this tool. They do not cover the project website https://www.symbaproject.eu/."
        ],
        "items": []
      },
      {
        "id": "what",
        "title": "2. What the tool is, and what it is not",
        "paragraphs": [
          "The tool helps practitioners configure the methodology of life-cycle studies of industrial symbioses (LCA, LCC and S-LCA) and prepare the data collection file and the reports that go with them. It was made in the Horizon Europe project SYMBA (Grant Agreement 101135562, task T4.6).",
          "It does not compute environmental, cost or social results. It tells you how a study should be set up and which data to collect; the figures come from the people and the software that carry the study out.",
          "What the tool shows (the configuration, the notes, the obligations, the reports) follows the methodology of the SYMBA deliverables and is provided as it is. There is no warranty that it is correct, complete or fit for a particular purpose, and the decisions you take or publish on the basis of it are yours. It is not legal, financial or investment advice.",
          "As in the footer of every page: views and opinions expressed are those of the author(s) only and do not necessarily reflect those of the European Union or of the European Research Executive Agency, which cannot be held responsible for them."
        ],
        "items": []
      },
      {
        "id": "account",
        "title": "3. Your account",
        "paragraphs": [],
        "items": [
          "An account is for one person. Do not share it, and do not create accounts for other people.",
          "Keep your password private. What is done with your account is taken to be done by you; if you think someone else is using it, write to info@enco-consulting.it.",
          "Give an email address that is yours and that you can read, and keep it accurate: it is the only way to reach you.",
          "Registration can be closed or limited by the operator of the deployment."
        ]
      },
      {
        "id": "content",
        "title": "4. What you enter",
        "paragraphs": [
          "You are responsible for what you enter and save: answers, names of flows and of actors, costs, notes, and the files you load."
        ],
        "items": [
          "Do not enter personal data of third parties.",
          "Do not enter information you are not allowed to share. Company data such as costs, quantities and prices may be confidential: enter them only if you may, bearing in mind who can see them (next section).",
          "Do not use the tool to publish content you have no right to publish, to reach other people's accounts or cases, or to overload or disturb the service."
        ]
      },
      {
        "id": "visibility",
        "title": "5. Who can see what you save",
        "paragraphs": [],
        "items": [
          "A case you save is private to you and to the administrator of this deployment, who can read and change every case.",
          "A report becomes public only when you turn sharing on in the Share dialog. From then on anyone who has the link can read it, until you turn sharing off.",
          "If you fill in \"Prepared by\" and \"Contact for this case\", the name and the contact you write are published on the shared report. Leave them empty to publish neither.",
          "Work that you do not save stays in your browser. The privacy notice says what else is kept, where and for how long."
        ]
      },
      {
        "id": "suspension",
        "title": "6. Closing or suspending an account",
        "paragraphs": [
          "The operator can suspend or close an account, and take down a shared report, when the service is misused: to break the law, to harm other people or the service, or against these terms. The operator will try to tell you at the email address of the account, unless that is not possible or not allowed.",
          "[PLACEHOLDER: notice and appeal. To be completed by the controller.]",
          "[PLACEHOLDER: availability of the service. To be completed by the controller.]",
          "[PLACEHOLDER: what happens to the saved data when the SYMBA project ends. To be completed by the controller.]"
        ],
        "items": []
      },
      {
        "id": "deletion",
        "title": "7. Deleting your account",
        "paragraphs": [
          "You can download your data and delete your account at any time from \"[Mein Konto](/account)\". The [privacy notice](/privacy) says what is deleted and what is kept."
        ],
        "items": []
      },
      {
        "id": "changes",
        "title": "8. Changes to these terms",
        "paragraphs": [
          "These terms carry a version date. When they change, the version changes: the next time you open the tool you are asked to read the new version and accept it before you go on. If you do not accept, you can sign out or delete your account."
        ],
        "items": []
      },
      {
        "id": "law",
        "title": "9. Applicable law",
        "paragraphs": [
          "These terms are governed by Italian law. [PLACEHOLDER: competent courts. To be completed by the controller.]"
        ],
        "items": []
      }
    ]
  },
}

export default de
