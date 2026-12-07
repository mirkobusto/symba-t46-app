// English locale — source of truth. Other locales mirror this structure.
// Keys are flat with dot-notation; nested objects below are organisational.
//
// Methodology terms kept in English in all locales (LCA/LCC/S-LCA acronyms,
// "function-oriented", PEF, ILCD, MFCA/CBA/TEA, etc.).

const en = {
  common: {
    serverUnreachable: "the server cannot be reached; check the connection and try again",
    actions: 'Actions',
    run: 'Run',
    reset: 'Reset',
    close: 'Close',
    pageLoading: 'Loading…',
    add: 'Add',
    remove: 'Remove',
    cancel: 'Cancel',
    confirm: 'Continue',
    save: 'Save',
    notSet: '(not set)',
    optional: 'optional',
    skip: '(skip)',
    required: 'Required',
    examplesAndContext: 'Examples & context',
    methodologicalNote: 'Full methodological note',
    yes: 'yes',
    no: 'no',
  },

  layout: {
    skipToMain: 'Skip to main content',
    brand: 'SYMBA T4.6',
    brandTag: 'Monitoring & Reporting System for Industrial Symbiosis',
    about: 'About',
    footer: 'SYMBA T4.6 · Monitoring & Reporting System · MVP',
    shortcutsHint: 'Press {{key}} for shortcuts',
  },

  share: {
    buttonLabel: "Share the public link",
    title: 'Share this report',
    lead: 'Send one of these URLs to a stakeholder. Same case, different framing for each audience; no login is required to open it. For a product label, share the End-user link.',
    close: 'Close',
    done: 'Done',
    copy: 'Copy',
    copied: 'Copied ✓',
    copyFailed: 'Could not copy. Please copy the URL manually.',
    saveFirstTitle: 'Save the case first',
    saveFirstBody: "Sharing needs the case saved on the server, and saving needs an account. Sign in, save the case with “{{button}}”, then reopen this dialog.",
    audience: {
      industry: '🏭 Industry',
      community: '🌳 Community',
      authority: '🏛 Local authority',
      enduser: '👤 End user',
    },
    publicToggle: 'Make this report readable by anyone with the link',
    preparedByLabel: 'Prepared by (shown on the report)',
    contactLabel: 'Contact for questions about this case (optional)',
    contactHint: "The companies also send the filled-in Data Collection File back to this address: write the person who carries out the study.",
    saveSharing: 'Save name and contact',
    notSharedBody: 'The report is not public: only you can open this case. Turn sharing on to get the links.',
    sharedBody: "The report is public: anyone with one of these links can read it. It shows the exchanges as you named them and the countries of the companies in your network; it does not show company names, flow notes or quantities.",
    countryPage: 'A shared case also appears on the public page of each country where one of its companies is, once you have drawn the network in the Data Collection File with the country of each company.',
    signInButton: 'Sign in to save and share',
    saveFirstBodySignedIn: "Sharing needs the case saved on the server. Save it first with “{{button}}” on the result page, then reopen this dialog.",
  },

  reader: {
    thisCaseOnly: "This page applies to this case only; another project is set up from its own answers.",
    whoIsBehind: "Who is behind SYMBA?",
    countries: "Where the plants are: {{countries}}",
    flowsAsNamed: "The exchanges, as named by whoever prepared the case:",
    whatYouCanDoEndUser: "This study is still being set up. For what it means for the product you bought, ask whoever put this link on it; for the study itself, write to whoever prepared it: {{contact}}. Results, once loaded, appear on this same page at this same link.",
    tagline: 'Public report',
    // plain titles for the public views (decided by Fable, UX round 2026-11-03)
    verdict: {
      A: { title: 'An exchange too small to change the wider economy, assessed with average data', body: 'The exchange is small compared with the wider economy, so the study describes what it replaces with average market data (the national electricity mix, the average virgin material). This says nothing about how large its effects are on the plants or the area: those are what the study will measure.' },
      B: { title: 'A large-scale decision, assessed with the market changes it causes', body: 'The decision is big enough to change what the wider economy builds or shuts down, so the study models those changes instead of average data.' },
      C1: { title: 'An existing network, described as it runs', body: 'No decision is being taken: the study documents what the network already gives, compared with what each company would do without it.' },
      C2: { title: 'One company\'s own accounts', body: 'The study reports one company\'s share of the burdens, with no credit for what its exchanges save elsewhere.' },
    },
    labelLine: 'Did this link come from a product label? This page describes how the companies\' exchanges will be studied. It says nothing yet about the product you bought.',
    loading: 'Loading the report…',
    notFoundTitle: 'Report not found',
    notFoundBody: "This report is not available: the link may be incomplete, or whoever shared it has stopped sharing it. Ask whoever sent it.",
    aboutLink: 'Learn about SYMBA',
    eyebrow: 'Shared report · {{name}}',
    summaryTitle: "How the assessment will be done",
    scoringTitle: "Results",
    complianceTitle: 'Compliance signals',
    whatTitle: "What this page is",
    whatBody: "How this case of industrial symbiosis is to be assessed: which methodological choices apply and which data must be collected. It contains no results yet (no emissions, costs or social figures) and it is not a certification of any company or product. The figures are calculated separately by whoever carries out the study.",
    caseTitle: "The case",
    running: { yes: "These exchanges already take place.", no: "These exchanges are planned or just starting." },
    market: "Reference market: {{market}}",
    updated: "Saved on {{date}}",
    methodEyebrow: "How it will be assessed",
    sectorTag: "Sector: {{sector}}",
    scaleTag: "Interactions: {{scale}}",
    compliance: {
      review: { name: "Independent review of the study", panel: "Planned: a panel of at least three independent experts reviews the study before anything is claimed in public (ISO 14044).", journal: "Planned: the study is peer-reviewed for a scientific journal.", none: "Not planned in this study. The full technical report stays available should a review be asked for.", badge: { panel: "panel of three or more experts", journal: "journal peer review", none: "not planned in this study" } },
      pef: { name: "EU Product Environmental Footprint (PEF)", desc: "The study follows the EU footprint method, including its Circular Footprint Formula.", descC2: "Not applicable: one company's accounts use allocation, not the Circular Footprint Formula (ILCD C2).", descB: 'Run as a sensitivity: Situation B is modelled consequentially.' },
      public: { name: 'Comparative assertion disclosed to the public', desc: "A public claim that a product is better than, or equivalent to, an alternative needs an ISO review panel." },
      dnsh: { name: "EU Taxonomy \"Do No Significant Harm\" (DNSH)", desc: "A separate screening for EU-taxonomy funding (art. 17); this tool does not perform it." },
      slcc: { name: 'Set up for a public decision (societal LCC)', yes: 'Yes: the costing includes the societal view a public policy or planning decision needs, with taxes and subsidies corrected and environmental effects priced (D4.2 §2.3).', no: 'No: the costing stays at company and value-chain level. If a public body is to decide on this case, ask the analyst to set the study up for a public objective.', c2: 'Not applicable: one company\'s own accounts are costed at company level only.', off: 'Not assessed: the study has no economic dimension.', undeclared: "Not declared: the study does not say whether a public body is to decide on it. Ask the analyst." },
      notPlanned: "not planned in this study",
      notAssessed: "not assessed by this tool",
    },
    audience: {
      choose: "Who are you reading as? Pick your view: the facts are the same in all four.",
      showingFor: 'Showing for: {{name}}',
      industry: {
        short: '🏭 Industry',
        name: 'Industry',
        title: 'Operator view',
        body: 'Full technical picture of the methodological configuration for the operators running the symbiosis.',
      },
      community: {
        short: '🌳 Community',
        name: 'Community',
        title: 'Local-impact view',
        body: 'How the effects on the area and on the people near the plants will be studied: transport, local air, water and soil, what is spread on fields, whether residents are heard. There are no results yet.',
      },
      authority: {
        short: '🏛 Authority',
        name: 'Local authority',
        title: 'Regulatory and policy view',
        body: "How the assessment is framed: costs, shared assets, reference scenario, public claims, time horizon, social effects.",
      },
      enduser: {
        short: '👤 End user',
        name: 'End user',
        title: 'End-user summary',
        body: "What this case is about and what will be assessed. There are no results yet.",
      },
    },
    note: "Each tab shows the same case from a different point of view; the facts are the same in all four.",
    about: {
      isTitle: "What is industrial symbiosis?",
      isBody: "When one company's leftovers (whey, sawdust, heat, water) become another company's raw material instead of being thrown away.",
      eyebrow: 'About SYMBA T4.6',
      title: 'Public reports · at a glance',
      lead:
        'Someone shared a case with you.',
      whoTitle: 'Who\'s behind this?',
      whoBody: "SYMBA is a research project funded by the European Union (Horizon Europe, Grant Agreement 101135562) that develops open tools for industrial symbiosis in bio-based industry. This tool was developed by ENCO, with CIRCE and CET; it belongs to none of the companies whose cases it describes.",
      whatTitle: 'What is a "report"?',
      whatBody: "A shared report describes how one case of industrial symbiosis is to be assessed: which exchanges between companies it covers, and which method choices apply to its environmental, economic and social assessment. The four tabs tell the same case to four kinds of reader.",
      whereTitle: 'Where can I learn more?',
      whereBody: 'Visit the project website or read the deliverables at',
      enterTool: 'Enter the tool',
      backToReport: "Back to the report",
    },
    region: {
      unknownTitle: "Unknown country code",
      unknownBody: "“{{code}}” is not a country code. The address ends with the two-letter code of a country, such as /r/region/IT.",
      empty: "No shared case has a company in this country yet.",
      eyebrow: 'Country page · {{code}}',
      title: '{{country}}: shared cases',
      lead: 'Shared industrial-symbiosis cases with at least one company in this country.',
      howTitle: 'What is counted',
      how: "A case is counted here when its author has shared it and has drawn its network in the Data Collection File, giving the country of each company. A case that is not shared, or whose network is not drawn, does not appear, so this page can show fewer cases than exist. A case with companies in several countries appears on the page of each.",
      casesTitle: 'The cases',
      sharedOn: 'shared on {{date}}',
      dashboardLink: 'All the cases saved in the tool, shared or not, from every country: the cases dashboard',
      total: 'Cases',
      situations: 'ILCD situations',
      sectors: 'Sectors covered',
      bySituationTitle: 'By ILCD situation',
      bySectorTitle: 'By sector',
      tableKey: 'Value',
      tableCount: 'Count',
      errorTitle: 'Country page not available',
      errorBody: 'Could not fetch the data for this country.',
    },
    preparedBy: 'Prepared by {{name}}. Answers entered by the author of the case, not checked by SYMBA.',
    contact: 'For questions about this case: {{contact}}',
    noContact: 'For questions about this case, ask whoever sent you the link. SYMBA built the tool; it does not carry out this study.',
    whatYouCanDo: 'This study is still being set up. If you want residents to be heard (interviews, questionnaires), or if traffic, odours or what is spread on fields worry you, write to whoever prepared it: {{contact}}. Results, once loaded, appear on this same page at this same link.',
    whatYouCanDoTitle: 'What you can do',
    dataRequestTitle: 'If you are asked for data',
    dataRequest: 'Whoever carries out the study sends each company an Excel workbook, the Data Collection File: your rows are the flows your company gives or receives (quantities, transport, costs, the equipment involved). Fill it in and send it back to {{contact}}. Only whoever carries out the study creates and changes it; it is not filled in on this page.',
    dataRequestNoContact: 'Whoever carries out the study sends each company an Excel workbook, the Data Collection File: your rows are the flows your company gives or receives (quantities, transport, costs, the equipment involved). Fill it in and send it back to whoever sent it to you. Only whoever carries out the study creates and changes it; it is not filled in on this page.',
  },

  adminShell: {
    navLabel: 'Main navigation',
    menuOpen: "Menu",
    menuClose: "Close",
    footerGa: 'GA',
    footerProgramme: 'Horizon Europe · M22–M36',
    groups: {
      workspace: 'Workspace',
      reports: 'Reports',
      system: 'System',
    },
    nav: {
      home: 'Home',
      questionnaire: "Questionnaire",
      cases: 'My cases',
      recentResult: 'Recent result',
      stakeholder: 'Stakeholder views',
      aggregate: 'Cases dashboard',
      dcf: 'Data Collection File',
      about: 'About',
    },
  },

  // Funding acknowledgement, worded as on the SYMBA website footer.
  eu: {
    emblemAlt: 'Funded by the European Union',
    fundingStatement: 'Funded by the European Union under G.A. 101135562.',
    disclaimer:
      'Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union. Neither the European Union nor the European Research Executive Agency can be held responsible for them.',
  },

  // Footer (EuFooter) — mirrors the structure of the project website footer.
  footer: {
    logoAlt: 'Symba Project',
    logoTitle: 'Go to the SYMBA project website',
    toolLine: 'Monitoring & Reporting System · Task T4.6',
    followUs: 'Follow us',
    projectInfo: 'Project information',
    projectWebsite: 'Project website',
    publicDeliverables: 'Public deliverables',
    copyright: 'Copyright © {{year}} Symba Project, All Rights Reserved.',
    privacy: 'Privacy policy',
    cookies: 'Browser storage',
    terms: "Terms of use",
  },

  // Header (SiteHeader) — website-style navigation back to symbaproject.eu.
  siteHeader: {
    logoAlt: 'Symba Project',
    logoTitle: 'Go to the SYMBA project website',
    navLabel: 'SYMBA project website',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    backToSite: 'Project website',
    tool: 'Monitoring tool',
    // heading of the website links in the phone menu (UX round 6, P4-09)
    phoneGroup: 'SYMBA project website (in English)',
    nav: {
      about: 'About',
      project: 'Project',
      partners: 'Partners',
      news: 'News & Events',
      download: 'Download',
      contact: 'Contact Us',
    },
  },

  health: {
    backendLabel: 'Backend',
    checking: 'checking',
    ok: 'OK',
    unreachable: 'unreachable',
    bannerPart1: 'Backend at',
    bannerPart2:
      'is unreachable. The questionnaire works but pipeline runs will fail until the backend is back online.',
  },

  savedStatus: {
    empty: 'No draft yet',
    justNow: 'Draft saved · just now',
    secondsAgo: 'Draft saved · {{n}}s ago',
    minutesAgo: 'Draft saved · {{n}}m ago',
    hoursAgo: 'Draft saved · {{n}}h ago',
  },

  home: {
    intro: {
      what: { title: "What it does", body: "Tells you how the assessment of an industrial-symbiosis exchange has to be set up, following the SYMBA guidelines, and which data to collect from the companies involved." },
      not: { title: "What it does not do", body: "It does not compute the results: no emissions, costs or social figures. Whoever carries out the study calculates them with the data the tool asks for." },
      who: { title: "Who it is for", body: "Sustainability analysts and consultants set up their studies here; companies, public bodies and associations read the reports and see which data they will be asked for; citizens who received a link, for example from a product label, read the public report." },
    },
    title: "SYMBA: assessing industrial symbiosis",
    tagline: "How to set up the environmental, cost and social assessment of an exchange between companies, and which data to collect.",
    description: "Answer questions about your case: one company's waste, by-product, heat or water becoming another's input. You get the methodological configuration the study has to follow and a Data Collection File to send to the partners.",
    startButton: "Start a new assessment",
    modeLabel: "How you want to answer",
    modeExpert: 'Expert',
    modeGuided: 'Guided',
    modeHint: {
      expert: 'Fast questionnaire for IS analysts and reviewers familiar with ILCD / LCSA terminology.',
      guided: 'Step-by-step mode for industrial managers, community representatives and policymakers. Each question comes with a plain-language explanation; the full methodological note stays one click away.',
    },
    hero: {
      title: 'Start a new IS assessment',
    },
    openCasesLink: 'Or open a saved case',
    presetsTitle: "Published examples",
    presetsMeta: "13 cases from peer-reviewed papers",
  },

  docxReport: {
    title: "Case report",
    titleWithCase: "Case report: {{name}}",
    about: "What this document is: how this case of industrial symbiosis is to be assessed, which methodological choices apply and what the study has to document. It contains no results (no emissions, costs or social figures) and it is not a certification of any company or product: whoever carries out the study calculates the figures. Generated by the SYMBA tool from the answers below.",
    cover: {
      case: "Case",
      reference: "Case reference",
      preparedBy: "Prepared by",
      contact: "Contact",
      generatedOn: "Generated on",
      answers: "Answers",
      saved: "as saved on {{date}}",
      savedNoDate: "as saved in the tool",
      diverged: "with changes not yet saved (last saved on {{date}})",
      divergedNoDate: "with changes not yet saved",
      unsaved: "not saved in the tool: the draft open in the browser",
    },
    sections: {
      summary: "Summary",
      answers: "The answers",
      decisions: "Decision points",
      obligations: "What the study has to document",
      scenarios: "Alternative scenarios",
    },
    meaning: "What this configuration means",
    counts: "Obligations to document: {{obligations}}. Decision points to check: {{cdps}}. Both are listed further on.",
    nextNone: "No methodological obligation applies to these answers and no critical decision point was surfaced. Next step: collect the data (see the Data Collection File).",
    blocked: "Blocked: the answers trigger the blocks listed below; revise them.",
    whyAlways: "every study of this kind",
    none: "(none)",
    notSet: "(not answered)",
    notes: "Notes on the answers",
    decisionsLead: "Points where the methods could pull apart. For each one the tool states how it is resolved; whoever carries out the study checks that the study follows it.",
    obligationsLead: "{{count}} obligations ({{groups}}), switched on by the answers. Each row says what the obligation asks and which answers make it apply. The Data Collection File lists them again in the sheet for the analyst, with who is responsible and the status of each one.",
    col: {
      obligation: "Obligation",
      asks: "What it asks",
      why: "Why it applies here",
    },
    ruleBodyB07: "Boundary truncations must be declared openly, for each active dimension, among the study's known blind spots (B-07).",
    cdpCase: {
      cdp01NotB: "Identical reference scenario and quality factor Q in the LCA and in the E-LCC: the same displaced products on the same market (IR-07, IR-09; D4.2 §5.1).",
      cdp08NoD: "No weighted or single score in public disclosure (IR-10); internally, three dashboards kept apart (IR-04).",
    },
    scenario: {
      lead: "Each scenario gives some answers of the case a different value. For each one: what it changes in the answers, and what changes as a result. The tool computes no results for the scenarios either.",
      answers: "What it changes in the answers",
      noAnswer: "It changes no answer.",
      effects: "What changes as a result",
      same: "The configuration stays the same.",
      situation: "How the study is set up",
      flowQ5: "Who pays whom for “{{flow}}”",
      change: "{{label}}: {{before}} → {{after}}",
      added: "Obligations it adds: {{list}}",
      removed: "Obligations that no longer apply: {{list}}",
      network: "What changes in its network",
      error: "The scenario could not be run: {{error}}",
    },
    appendix: {
      title: "Appendix: technical detail for the analyst",
      lead: "For whoever carries out the study. The names are the identifiers of the tool's methodological tables; the engine's full output, key by key, is in the case file (.json) downloaded from the result page.",
      quotes: "Deliverable passages quoted (in English, as published)",
      fields: "Engine fields each obligation governs",
      nodes: "Activated nodes",
      countsByPrefix: "Count by prefix",
      advanced: "Advanced settings",
    },
    footer: "{{case}} · page {{page}} of {{pages}}",
    footerNoCase: "SYMBA case report · page {{page}} of {{pages}}",
    q: {
      q0: "Q0 kind of study",
      q1: "Q1 what you are analysing",
      q2: "Q2 the exchanges already take place",
      q2b: "Q2b long-standing network",
      q3: "Q3 dimensions",
      q4: "Q4 use of the results",
      q5: "Q5 who pays whom, per flow",
      q5extra: "Per flow: sellable to others / D4.1 sector chapter",
      q6a: "Q6a sector",
      q6b: "Q6b technology maturity",
      q7: "Q7 concentration of the key interactions",
      q7b: "Q7b reference market",
      q8a: "Q8a operating year",
      q8b: "Q8b analysis period (years)",
      q8c: "Q8c asset lifetime (years)",
      q9: "Q9 decision and scale",
      q9b: "Q9b market screening documented",
      q10: "Q10 public objective",
      q11: "Q11 what the study compares",
      q12: "Q12 dedicated shared assets",
    },
  },
  privacy: {
    "title": "Privacy and data storage",
    "draft": "DRAFT for legal review, not yet the privacy notice of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft 3, 2026-12-03.",
    "languageNote": "",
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
          "Using it with an account is subject to the [Terms of use](/terms). You accept them, after reading this notice, when you create your account (accounts that existed before are asked at their next visit). The tool keeps the date and the version you accepted."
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
          "Technical logs: the access log of the application server records, for each request, the visitor's IP address, the time, the path and the status. Behind the proxy it is the address of the real visitor. It goes to the container log of the server, which keeps the last 5 files of 10 MB and overwrites the oldest, so how long a line stays depends on the traffic. To limit repeated sign-in and registration attempts, the tool also keeps in memory the IP address and the time of those attempts, for five minutes (sign-in) or one hour (registration); this is not written to disk and is lost when the server restarts.",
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
          "The cases dashboard is open to anyone, with or without an account. It shows only counts over all saved cases, shared or not: the total and the number of cases by ILCD situation, costing type, sector and concentration of the interactions. It never shows the content of a case or who saved it. The country pages count and list only shared cases.",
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
          "You delete the cases you saved, with their data collection content and scores, from the tool. On the [My account](/account) page you can also delete your whole account: your account, all your saved cases, their data collection content and their scores are removed. The administrator's account cannot be deleted there."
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
          "Access and portability: on the [My account](/account) page, \"Download my data\" gives you everything the tool holds about you, as a JSON file.",
          "Erasure: on the same page, \"Delete my account\" removes your account, all your saved cases, their data collection content and their scores.",
          "Rectification, restriction of processing, objection and the other rights: write to info@enco-consulting.it (certified email: enco-consulting@pec.it).",
          "You can complain to the supervisory authority: the Garante per la protezione dei dati personali (Italy), www.garanteprivacy.it."
        ]
      }
    ]
  },
  about: {
    whoTitle: "Who made it",
    whoBody: "The tool was developed by ENCO, with CIRCE and CET, as task T4.6 of SYMBA, a project funded by the European Union's Horizon Europe programme (Grant Agreement 101135562). It belongs to none of the companies whose cases it assesses.",
    sourcesTitle: "What it rests on",
    sourcesBody: "The questions, rules and data requests follow the methodological deliverables of SYMBA work package 4: D4.1 (life cycle assessment of industrial symbiosis, with its sector chapters), D4.2 (life cycle costing) and D4.3 (social life cycle assessment). Every row of the result names the section it comes from.",
    notTitle: "What it does not do",
    notBody: "It does not compute environmental, cost or social results (no kg CO2eq, no NPV, no social indicators): it says how the study has to be set up and which data to collect. The figures are calculated by whoever carries out the study, with dedicated LCA and costing software.",
    divergencesTitle: "Where it departs from the deliverables, on purpose",
    divergencesLead: "A few choices are the tool's own, stated here so that a reviewer can see them:",
    divergences: {
      c2: "One company's accounts (ILCD Situation C2) are costed at company level only: a choice of this tool, not a rule of D4.2.",
      situation: 'A study of an existing network that evaluates an option for it (an improvement, an expansion) is read as Situation A; one that only documents the network is Situation C1 (T4.6 reading of D4.1 Table 1 and §4.3.2).',
      uncertainty: 'The Pedigree matrix is written as mandatory when the results go to a review panel, to EU policy alignment or to a publication (Q4 = C, D or E) and as recommended otherwise, and it is switched on for both LCA and LCC when the exchanges do not take place yet (Q2 = B, rule CIR-02); Monte Carlo is asked for the LCA with its own conditions (Q4 = C, D or E, or technology below TRL 9) and always for the costing. D4.1 §13.3.2 and D4.2 §7.1, §10.3 ask both in every study.',
      policy: "EU policy alignment (Q4 = D) brings in CE Delft prices and net-tax-factor allocation, which D4.2 ties to the societal LCC.",
      assets: 'Q12 counts the assets built for the exchanges, now or years ago, even when only one company uses them (D4.1 §6.3.3: unique to the IS scenario), where D4.2 §4.2 speaks of new shared ones.',
      interdependent: 'For an interdependent flow (Q5 = d) D4.2 §6.2 names an allocation key in the E-LCC, while D4.1 §8.3.6 defaults to substitution; the tool asks the E-LCC to follow the LCA (D4.2 §6.3) and reports the difference.',
      lccB: 'In Situation B the LCA is consequential and the PEF Circular Footprint Formula, when asked (Q4 = D), runs as a sensitivity; no costing node has a consequential formulation yet, so the LCC follows its type (D4.2 §2.2 asks one paradigm per study).',
    },
    contactTitle: "Contact",
    contactBody: "For questions about the tool or the project, write through the contact page of the SYMBA website:",
    technicalTitle: "Technical details (for specialists)",
    title: 'About',
    p1:
      'SYMBA T4.6 helps whoever sets up a life-cycle sustainability assessment of an industrial symbiosis: it derives, from a questionnaire about the case, which methodology applies, which practices have to be documented, and which data to collect from the partners of the network. It does not compute the results: whoever carries out the study calculates the figures outside the tool, and nobody calculates them automatically; this version cannot load them into a case yet.',
    p2:
      'The questionnaire (Q0-Q12; Q9 sets the ILCD situation, Q10 the societal LCC) drives the activation of 186 Phase 1 nodes plus 40 cross-method validation rules (18 IR + 10 CIR + 5 FU + 7 B). Reporting-time L3 enforcement (IR-04 + IR-10) plus 11 Critical Decision Points surface cross-method tensions to the user.',
  },

  account: {
    menuLink: "My account",
    title: "My account",
    intro: "What this account holds, a file with all of it, and how to delete the account.",
    roles: { admin: "Administrator", analyst: "Analyst" },
    facts: {
      title: "Your account",
      email: "Email",
      role: "Role",
      created: "Created on",
      cases: "Saved cases",
      casesValue: "{{count}} (shared by link: {{shared}})",
      casesLoading: "Loading…",
      casesUnknown: "Not available right now",
      casesNote: "These are the cases saved under this account.",
      casesLink: "See them in My cases",
    },
    download: {
      title: "Download my data",
      body: "One file (JSON) with everything this account holds: the account details and, for each saved case, its answers, the content of its Data Collection File, any scoring data, and whether it is shared and under which link. The password is never included.",
      button: "Download my data",
      working: "Preparing the file…",
      done: "The file has been downloaded.",
      error: "The file could not be downloaded. {{detail}}",
    },
    delete: {
      title: "Delete my account",
      lead: "Deleting the account removes for good:",
      items: {
        account: "the account itself: you can no longer sign in with this email and password;",
        cases: "every case saved under it;",
        content: "the Data Collection File content and the scoring data stored for those cases;",
        shared: "the shared links to those cases, which stop working at once;",
        browser: "the case and the network open in this browser, as when you sign out.",
      },
      irreversible: "Nothing can be recovered afterwards. If you want to keep your data, download it first.",
      backups: "Server backups are overwritten over time, so a copy of your data may remain in them until then.",
      privacyLink: "Read the privacy notice",
      adminReason: "This is the administrator account of this site. It cannot be deleted from the interface, so that the site always has an administrator.",
      passwordLabel: "Your password",
      confirmLabel: "I understand that my account and all its cases will be deleted for good and cannot be recovered.",
      button: "Delete my account",
      working: "Deleting…",
      done: "Your account and its data have been deleted.",
      errors: {
        wrongPassword: "Wrong password. Nothing has been deleted.",
        admin: "This is the administrator account of this site. It cannot be deleted from the interface, so that the site always has an administrator.",
        other: "The account could not be deleted. {{detail}}",
      },
    },
  },

  error: {
    title: 'Something went wrong',
    backHome: 'Back home',
    fallback: 'Unexpected error',
  },

  questionnaire: {
    parts: {
      study: 'The study',
      exchanges: 'The exchanges',
      description: 'Description of the case',
    },
    scopeNote: "This tool does not compute LCA/LCC/S-LCA numbers. It derives the methodological configuration your case requires and the data you have to collect; the figures are calculated outside the tool by whoever carries out the study, and this version cannot load them into the case yet.",
    title: 'Questionnaire',
    intro:
      'Questions about your industrial-symbiosis case, in three parts: the study, the exchanges, and a description of the case. Required: the dimensions (Q3), the decision and its scale (Q9), the subject (Q1) and, with the economic dimension, the public objective (Q10); the rest is optional and sharpens the configuration.',
    introPlain: "Questions about your exchange between companies, in three parts. Those marked * are required; the others make the result more precise. Under each question you find a short explanation in plain words.",
    lead: "The questions are about how the study is set up, not about the companies' technical data: whoever coordinates the study answers, gathering colleagues' views where needed (that is why you can print the questions). The outcome is the configuration of the studies you choose (environmental LCA, economic LCC, social S-LCA) following the SYMBA guidelines, and a data-collection file (Excel or Word) with the technical questions to pass to the companies. The tool does not compute the results of the study (impacts, costs, social indicators). Your answers stay in this browser; with a free account you can save the case from the result page and pick it up again from “My cases”.",
    leadPlain: "These questions are about how the study is set up, not about the companies' technical data: whoever coordinates the study answers, and can ask colleagues first (that is why you can print the questions). At the end you get how the study you choose (environmental, economic or social) has to be set up, following the SYMBA guidelines, and a file (Excel or Word) with the technical questions to pass to the companies. The tool does not do the calculations: an analyst does them afterwards. Your answers stay in this browser; with a free account you can save the case and pick it up again whenever you like.",
    guidedBannerTitle: 'Guided mode active',
    guidedBannerBody:
      'Each question opens with a short explanation in plain words. The full methodological note, in the wording of the project deliverables, stays one click away under each question.',
    runButton: 'Work out the configuration',
    runningButton: 'Working it out…',
    resetButton: "Start a new assessment",
    stepper: {
      progress: "Question {{n}} of {{total}} · {{part}}",
      back: "← Back",
      next: "Next →",
      showAll: "Show all the questions on one page",
      showSteps: "One question at a time",
      navLabel: "Questions",
      totalChanges: 'The number of questions changes with your answers.',
    },
    examplesLink: "Want to see how a real study answers? Load a published example",
    printButton: "Print the questions",
    printPick: "Pick one:",
    printPickPerFlow: "Pick one for each flow:",
    stillRequired: "Still to answer:",
    // phone: the count replaces the list of titles in the fixed bar (UX round 6, P4-02)
    goToFirstMissing: "go to the first",
    flowsMissingQ5: "who pays whom, for every flow",
    shortcutTip: 'Tip: Ctrl/⌘+Enter to run',

    q0: {
      title: 'Q0 — Which kind of IS study is it: analysis, improvement, expansion, design or restructuring?',
      help: 'Optional. The kind of study, as D4.1 asks to declare it in the goal. It changes nothing by itself.',
      details: 'D4.1 §4.3.2, after Mattila et al. (2012), asks to classify the goal according to an established framework. Analysis evaluates an existing network to understand its performance; Improvement identifies hotspots within an existing network to optimise it; Expansion assesses the impacts of adding a new partner or exchange; Design compares technological and logistical options for a new, planned network; Restructuring evaluates a major reconfiguration of an established network. The answer goes into the report and the Data Collection File; how the study is modelled is still decided by the questions that follow. The engine notes only two contradictions: an analysis whose exchanges do not take place yet, and a design whose exchanges already do (Q2).',
      options: {
        unset: { label: 'Not answered' },
        analysis: { label: 'Analysis', description: 'Evaluate an existing network to understand its performance.' },
        improvement: { label: 'Improvement', description: 'Find the weak points (hotspots) of an existing network to optimise it.' },
        expansion: { label: 'Expansion', description: 'Assess the impacts of adding a new partner or exchange.' },
        design: { label: 'Design', description: 'Compare technological and logistical options for a new, planned network.' },
        restructuring: { label: 'Restructuring', description: 'Evaluate a major reconfiguration of an established network.' },
      },
      plain:
        'Pick the kind of study: understanding how an existing network performs, finding where it can improve, adding a partner or an exchange, designing a new network, or rethinking an established one. The answer is recorded with the study; it does not change the method by itself.',
    },

    q1: {
      title: 'Q1 — What are you analyzing? *',
      help:
        'Pick the closest match: what counts is the subject of the study, not who commissioned it. It describes the system and its boundary; how the study is modelled comes from Q9 and the questions after it. (Required.)',
      details:
        'A. Bilateral exchange (e.g. waste heat from Plant X to Plant Y, or by-product gypsum from a power plant to a cement kiln). The subject is the SHARED FLOW between two companies. ' +
        'B. Eco-industrial park or symbiotic network with 3+ actors (e.g. Kalundborg, NISP cluster, an industrial park master plan). The subject is the NETWORK as a system. ' +
        'C. Public-policy or programme decision at regional/national scale (e.g. an IS subsidy scheme, a regulatory framework, an EU industrial strategy). The subject is the DECISION/PROGRAMME, not a specific plant. ' +
        'D. A single company quantifying its symbiotic contribution for ESG / CSRD / sustainability reporting (e.g. "we sold 12 kt of slag to cement makers, here is our credit"). The subject is ONE COMPANY. ' +
        'E. Periodic monitoring of an already-operating symbiosis (annual KPI updates, post-implementation surveillance). The subject is the TIME SERIES, not a one-off study.',
      options: {
        A: { label: 'A. Specific exchange', description: "A symbiotic exchange between two companies, studied on its own, existing or planned." },
        B: { label: 'B. Eco-park / network', description: "An eco-industrial park or multi-actor symbiotic network, or one company supplying two or more partners." },
        C: { label: 'C. Policy / programme', description: 'A policy or programme decision at regional or national scale.' },
        D: { label: 'D. Corporate report', description: "A single company's symbiotic contribution for its sustainability reporting (ESG, CSRD)." },
        E: { label: 'E. Monitoring', description: 'Time-series monitoring of an already operational symbiosis.' },
      },
      plain:
        'Say what you are examining: one exchange, a park, a programme, one company, a symbiosis you follow over time. The answer describes the system and its boundary; how the study is modelled is decided by the questions that follow, starting with what the study is for. If you hesitate between two options, keep the one that describes the thing whose effects you want to measure. One company supplying two or more partners counts as a network: pick “Eco-park / network”.',
    },

    q2: {
      title: 'Q2 — Do the exchanges the study measures already take place?',
      details:
        'Answer about the symbiotic exchanges, not about the plants: a plant can exist while the exchange you study is still a plan. A. Yes: the exchanges run today and their flows can be measured (e.g. Kalundborg; the tannery cluster of Daddi 2017). The reference is what each firm would do today if the links were severed (HNSRS, D4.1 §11.1). If the network has run for many years, that reference is a modern counterfactual, not the firms\' configuration of decades ago (D4.1 §11.2.2): the follow-up question asks this. B. Not yet: the exchanges are planned, designed, hypothetical or only just starting, even between plants that already run. The reference is today\'s business-as-usual without them, including any exchanges that already run (CNSRS, D4.1 §11.1). Comparing alternatives (an expansion, a new technology) is open to every study: add them as scenarios below (D4.1 §4.3.3). When the system operates is asked in Q8.',
      options: {
        A: { label: 'A. Yes, they already take place', description: 'The exchanges run today: their flows can be measured.' },
        B: { label: 'B. Not yet', description: 'Planned, designed or only just starting, even between plants that already exist. Also when some exchanges run and others are planned.' },
      },
      longStanding: {
        label: "Has the network run for so long that the alternatives it replaced (e.g. the boilers the district heating would otherwise use) would no longer be built today?",
        yes: 'Yes: the reference is a modern counterfactual, and the pre-symbiosis set-up is excluded (D4.1 §11.2.2)',
        no: 'No, the network is recent',
        unknown: 'I don\'t know: the pre-symbiosis set-up stays admissible if it is still what each firm would rationally do today',
      },
      plain:
        'Think of the exchanges, not of the plants. If the flows between the companies already happen, you can measure them. If they are still an idea, even between plants that already run, you can only estimate them. Want to compare alternatives, such as an expansion or a new technology? They are added as scenarios in expert mode, at the bottom of the questionnaire, whatever you answer here. Some exchanges already run and others are planned? Answer “Not yet”: the study then measures what the new ones add, and the ones that already run count as part of the situation it compares with.',
    },

    q3: {
      title: 'Q3 — Which sustainability dimensions to include? *',
      help: 'At least one is required. Environmental and economic are the usual pairing.',
      details:
        'ENV: Environmental Life Cycle Assessment (LCA), covering impacts on climate, ecosystems, resource use. Almost always selected. ' +
        'ECO: economic dimension, assessed with Life Cycle Costing (LCC, D4.2). MFCA (Material Flow Cost Accounting, ISO 14051) is a technique used inside the LCC, not an alternative to it; CBA and TEA are not offered by this tool. ' +
        'SOC: Social LCA. Selecting it adds the social rules (worker, local-community and value-chain stakeholder categories). ' +
        'Most published IS papers run ENV-only (e.g. Sokka, Daddi); a few couple ENV+ECO (Hashimoto, Wiktor); only a handful add SOC.',
      warning: 'Select at least one dimension to proceed.',
      env: 'Environmental (LCA)',
      eco: 'Economic (LCC)',
      soc: 'Social (S-LCA)',
      plain:
        "Three separate assessments, each with its own method and its own data: environmental, economic (costs over the whole life cycle, not a cost-benefit analysis) and social. Pick the ones you intend to deliver. Most published studies cover the environmental one alone, and adding the economic one is the usual next step; the social one needs a great deal more information from the people involved, so expect to go and collect it.",
    },

    q4: {
      title: "Q4 — How will you use and communicate the results?",
      help: 'Multi-select. Some uses combine (e.g. D + E for an EU PEF paper).',
      details:
        'A. Internal use: management dashboards, R&D screening, plant-level decisions. Few methodological constraints. ' +
        'B. External communication WITHOUT comparative claims (sustainability reports, marketing brochures with no "better than X" statement). ' +
        'C. Public CLAIM that the system is better than, or equivalent to, an alternative with the same function (e.g. "this cement is greener than OPC"), disclosed to the public in any form: report, website or scientific article (comparative assertion, ISO 14040 §3.6; D4.1 §15.3.4). Activates the mandatory ISO 14044 critical review by 3+ independent experts and disables weighting. Use with care. ' +
        'D. Alignment with EU policy instruments (ESPR digital product passport, PEFCR category rules). Applies the PEF Circular Footprint Formula via CIR-05 (D4.1 §7.3.2: mandatory in PEF studies, an accepted alternative for other EU policy-aligned studies; a sensitivity in Situation B). Strict reporting of one company (CSRD, ESG) is declared in Q9, not here: it uses allocation, not the CFF. ' +
        'E. Academic peer-reviewed publication. Requires full transparency (data sources, allocation choices, sensitivity). Often combined with B or D. If the paper claims that one system is better than or equivalent to a competing alternative, also select C; a comparison that does not declare a winner stays E (T4.6 reading). ' +
        'You can multi-select: a typical PEF paper picks D + E.',
      options: {
        A: { label: 'A. Internal', description: 'Internal use (managerial, R&D, planning).' },
        B: { label: 'B. External (no comparison with other products)', description: 'External communication without comparative claims.' },
        C: {
          label: 'C. Comparative assertion disclosed to the public',
          description: 'Public claim of superiority or equivalence over an alternative with the same function, in any form (papers included).',
          warn: 'Activates MANDATORY panel review of 3+ independent experts (ISO 14044), no weighting allowed.',
          warnPlain: 'Before the results are made public, a panel of at least three independent experts must review the study, and the results cannot be summed into a single score.',
        },
        D: {
          label: 'D. EU policy alignment',
          description: 'Alignment with EU rules: the EU ecodesign regulation for products (ESPR) and the EU environmental footprint method (PEF and its category rules, PEFCR).',
          warn: 'Activates PEF Circular Footprint Formula (CIR-05).',
          warnPlain: 'The EU footprint rules for counting recycled and recovered materials come into play.',
        },
        E: { label: 'E. Academic publication', description: 'Academic peer-reviewed publication (add C if it claims one system beats or matches a competing one).' },
      },
      plain:
        "Who will read the result, and what they will do with it, decides how strict the method has to be. An internal note is the lightest. Aligning with EU instruments (the product passport, PEF) locks in the EU's own way of counting recycled and recovered material. Stating in public that your product is better than someone else's is the heaviest: it requires an independent review by outside experts. That holds wherever you say it, a scientific article included. You can pick more than one.",
    },

    q5: {
      title: "Q5 — Who pays whom for each flow",
      help:
        "Add one row per main symbiotic flow and say who pays whom. Required when you analyse an exchange, a network or one company (Q1 = A, B or D); optional otherwise.",
      details:
        "For each main flow exchanged between actors (heat, CO₂, slag, wastewater, hydrogen…) pick who pays whom. The answer sets how the flow is modelled to start with; its legal class is not decided here. " +
        "a. Whoever gives it pays the receiver to take it away (a gate fee: negative market value, D4.1 §8.3.2): modelled as a waste, with zero burden from the point where the residue first reaches non-negative value, not at the gate. Paying is not the same as unavoidable: D4.2 §6.2 also requires the causal avoidability test, declared per flow in the Data Collection File. " +
        "b. Nobody pays, or it is not clear yet: the economic value test decides between zero burden and substitution, with a sensitivity analysis (D4.1 §8.3.2). " +
        "c. The receiver pays whoever gives it (positive market value, D4.1 §8.3.2): modelled as a co-product, substitution against the displaced virgin material with a quality-corrected ratio. The PEF Circular Footprint Formula is not tied to Q5: it comes from Q4=D. If no third party would pay for the flow (Freedom-to-Act test, D4.1 §8.3.3), the price is administrative and the flow is modelled as a waste. " +
        "d. The two plants depend on each other: whoever gives it deliberately altered its process (quality, quantity, post-treatment) to supply the receiver; modelled as a determining co-product whatever the price, never zero burden (D4.1 §8.3.6 Step 2). " +
        "e. Only one total figure for the whole network: the source gives no per-flow detail (typical of aggregate IES papers like Sokka 2011). That is a limitation of the source, not a modelling choice: D4.1 §8.3.1 forbids one network-wide rule, so the Data Collection File still asks for the classification of every flow you can name. " +
        "Q5 records who pays whom; the legal and economic tests (Freedom-to-Act, End-of-Waste, by-product class, avoidability, zero-burden point) are declared per flow in the Flow classification section of the Data Collection File. For policy-level Q1=C studies, Q5 is usually optional.",
      plain:
        'For each thing that moves between the companies (heat, water, slag, CO₂), the question here is only who pays whom: whoever gives it pays to be rid of it, nobody pays, or the receiver pays for it. If whoever gives it deliberately changed its own process in order to supply it, pick that whatever the money says. For that partner, though, a dryer built to sell the flow to anyone is not interdependence: pick “The receiver pays whoever gives it” and declare the dryer under dedicated assets. If your source gives one figure for the whole network, pick the last option; you will still be asked about every flow you can name, because one rule for the whole network is not allowed. Whether a flow counts as waste in law is settled later, in the data collection file, not here.',
    },

    q6a: {
      title: 'Q6a — Sector',
      help: 'The main sector of the case, as a description. The sector rules of D4.1 §20-§24 follow the sector of each exchanged flow, declared in the flows table.',
      details:
        'The sector describes the case and opens a few sector-specific fields in the Data Collection File; the sector rules of D4.1 §20-§24 follow the sector declared for each flow, because the chapters follow what is exchanged. Pick the closest match to the dominant sector of the case (the actor that contributes most mass/energy/value). ' +
        'Examples: Pulp & paper for Sokka 2011 (UPM Kymi); Cement / construction for Hashimoto 2010 (Kawasaki); Textile / leather for Daddi 2017 (tannery cluster); Wastewater / sludge / biofactories for Wiktor 2018; Chemicals / fertilizers for Leiva 2025 Escombreras; Bio-based polymers for Briassoulis. ' +
        'For mixed cases use Multi-sector.',
      options: {
        none: '(none)',
        agriculture_agrifood_biorefineries: 'Agriculture / agri-food / biorefineries',
        biobased_polymers: 'Bio-based polymers',
        plastics_packaging: 'Plastics & packaging',
        pulp_paper: 'Pulp & paper',
        chemicals_fertilizers: 'Chemicals / fertilizers',
        cement_construction: 'Cement / construction',
        steel_metals: 'Steel & metals',
        energy_utilities: 'Energy / utilities',
        wastewater_sludge_biofactories: 'Wastewater / sludge / biofactories',
        textile_leather: 'Textile / leather',
        waste_valorization: 'Waste valorization',
        food_production: 'Food production',
        multi_tenant_urban_building: 'Multi-tenant urban building',
        multi_sector: 'Multi-sector',
        other: "Other",
        wastewater_biofactories: 'Wastewater / sludge / biofactories (legacy)',
        agri_food: 'Agri-food / biorefineries (legacy)',
        process_industry: 'Process industry (legacy)',
      },
      plain:
        'The main sector of the case: the activity of the company that contributes most of the mass, energy or value. It describes the case; the sector rules of the guidelines follow what each flow is, which you declare in the flows table. If the case straddles several sectors, pick Multi-sector.',
    },

    q6b: {
      title: 'Q6b — Technology maturity (TRL)',
      details:
        'TRL of the dominant or critical technology in the symbiotic network. Drives the choice of inventory data quality (measured vs literature vs engineering estimate) and the uncertainty budget downstream. ' +
        'It is the TRL of the key technology itself, not of its adoption: a mature technology that treats the same kind of input at the same scale as elsewhere, used for the first time in this network or region, is still TRL 9, and the novelty shows in the data quality (T4.6 reading); a mature process applied to an input never treated at scale is a low-TRL exchange (D4.1 §9.3.5). ' +
        'TRL 9 = full commercial operation (Kalundborg, Sokka). ' +
        'TRL 7-8 = first-of-a-kind pilot / pre-commercial unit. ' +
        'TRL 5-6 = lab-validated prototype, demo at relevant scale. ' +
        'TRL <5 = early R&D, bench-scale only; large uncertainty, scenarios recommended.',
      options: {
        TRL9: 'TRL 9: fully operational',
        'TRL7-8': 'TRL 7-8: pilot / pre-commercial',
        'TRL5-6': 'TRL 5-6: prototype',
        'TRL<5': 'TRL <5: early research and development',
      },
      plain:
        "How mature the key technology is: in commercial operation, a first pilot, a prototype, or still in the laboratory. The less mature it is, the more your figures will be estimates rather than measurements, and the more the result has to carry its own uncertainty. Judge the technology itself, not whether it is new here: a proven process used for the first time in your region is still mature, as long as it treats the same kind of material as elsewhere.",
    },

    q7: {
      title: 'Q7 — How concentrated are the key interactions?',
      help: 'It sets how the impact assessment is regionalised. Transport is modelled explicitly for every exchange whatever you answer; the break-even distance is asked for every flow in the Data Collection File. Partners in different regions or countries: “Across regions”; “Regional” only if every site is in one region.',
      envOnly: "Only with the environmental dimension: the first part sets how the impact assessment is regionalised; the reference market below also serves the costing.",
      details:
        'D4.1 §12.2.3: a global or national average characterisation factor fails to capture the significance of a system whose key interactions are intensely local (e.g. a water-sharing synergy in an arid region). A. One site or adjacent plants: spatially specific factors for water scarcity, eutrophication and acidification, and the scale mismatch flagged where regional factors are applied at site level (§12.3.3). B. Within one region: regionalised factors, e.g. the Seppälä / Posch country-dependent factors for a regional cluster (§12.3.3). C. Across regions or borders: spatially explicit factors at the location of each emission. Transport never depends on this answer: every link is a distinct foreground unit process with primary data, and GIS or routing is recommended for every exchange (§12.3.1). The second part asks for the market the replaced products come from: background mixes and the reference scenario are resolved on it, national or sub-national as a rule, continental only for globally traded commodities with no sub-continental market (§11.3.1).',
      options: {
        A: { label: 'A. One site', description: 'One site or adjacent plants: the interactions are intensely local.' },
        B: { label: 'B. Regional', description: 'Several sites within one region.' },
        C: { label: 'C. Across regions', description: 'Sites across regions or borders.' },
      },
      market: {
        label: 'Reference market: where would the replaced products come from?',
        help: 'Where the companies would buy, without the exchanges, what the exchanges replace, not the market of the symbiosis products. Optional. Example: for a by-product used as feed, where the soy meal it replaces would come from.',
        region: 'Country or region',
        regionPlaceholder: 'e.g. Italy, Catalonia, EU',
        scope: {
          unset: 'Not answered',
          national: 'National',
          sub_national: 'Sub-national (a region inside a country)',
          continental: 'Continental (only for goods traded worldwide)',
        },
      },
      plain:
        'How close together the companies\' key interactions happen: on one site, within one region, or across regions or borders. It decides how locally the environmental impacts are assessed: water or air pollution next to one site counts differently from the same amount spread over a country. Transport is counted whatever you answer. Then say where the products the symbiosis replaces would otherwise come from: a country, a region or, for goods traded worldwide, a continent. Partners in different regions or countries: “Across regions”; “Regional” only if every site is in one region.',
    },
    q8: {
      title: 'Q8 — Time horizon of the study',
      invalid: "Write the years as a number above 0 (at most {{max}}); the year of operation between 1900 and 2200.",
      invalidShort: "years: a number above 0, at most 500",
      help: 'Optional. One horizon for LCA and LCC alike.',
      horizonWarning: 'Over {{threshold}} years: the study will have to take a view on how energy and markets change (future background for LCA and LCC).',
      details: 'The deliverables require one time horizon for LCA, LCC and S-LCA (D4.2 §11, D4.1 §14). Future background scenarios (SSP/RCP) are added to both when the system operates in a future year (D4.1 §9.3.5, §12.3.2), when the key technology is below TRL 7 (Q6b), or when the analysis period or the lifetime of the main assets exceeds 15 years (D4.2 §9.3, which gives the figure without a source; it can be changed among the advanced settings). Left unanswered, the operating year counts as the year of the study. The analysis period is the time span the study covers; as a rule it matches the technical lifetime of the main assets (D4.2 §9). The lifetime of the main assets is also the period over which their capital goods are amortised, the same in LCA and LCC (D4.1 §6.3.3, §14.2.2); assets with a different lifetime go in the data collection file.',
      start: {
        label: 'In which year does the system operate, or is it assumed to operate?',
        options: {
          unset: 'Not answered',
          now: 'Now: the year of the study',
          future: 'A future year',
        },
        yearPlaceholder: 'e.g. 2030',
      },
      period: {
        label: 'For how many years does the study follow the system (analysis period or project horizon)?',
        placeholder: 'e.g. 25; empty for a one-year picture',
      },
      lifetime: {
        label: 'Technical lifetime of the main assets: how long the plants physically last, not the project horizon (also their amortisation period)',
      },
      placeholder: 'e.g. 20',
      unit: 'years',
      plain:
        'Over which years does the study look at the system? If it describes how things work today, a picture of the present is enough. If it is about a plant that will run in a later year, or it follows the system for decades, the result depends on how electricity, fuels and markets will change, and the tool asks you to take a view on that future: the same future for the environmental and the economic reading. If the plants last more than 15 years, the study has to consider how energy and markets will change over those years.',
    },
    q9: {
      title: "Q9 — Which decision does the study support, and how far do its consequences reach? *",
      help: 'Required. It sets the modelling situation (ILCD A, B, C1 or C2); Q1 only describes the subject.',
      details: "D4.1 Table 1 classifies the study by the decision it supports and the scale of its consequences, not by its subject (D4.1 §4.2.3). Micro (Situation A) is the default for decisions on single exchanges and plants. Structural (Situation B) applies when the decision changes the capacity installed in a market: the ILCD Handbook assumes it when the yearly demand or supply the decision adds to or withdraws from a market exceeds the capacity that market replaces every year, counting at most 5 % (e.g. 10 Mt of plants lasting 25 years replace 0.4 Mt a year). The design of a new park, a regional restructuring or a programme needs this screening (Mattila et al. 2012); without it the study stays A, with B as a sensitivity. Documenting an existing network, or a company report that counts what its exchanges save elsewhere, is Situation C1 (substitution, §7.2.3); a report of one company that excludes any credit for its exchanges is C2 (allocation, no credits, §7.2.3), costed at company level only (a T4.6 design choice).",
      examples: {
        micro: "For example: you want to know whether giving your sawdust to the pellet plant next door is worth it, to start, keep or change the exchange.",
        structural: "For example: a regional programme large enough to change how much the region's market produces; the analyst has to document the market check. A region co-funding one biogas plant for three companies is not such a case: its effects stay within the plants (the answer whose effects stay within the plants), unless the analyst shows that it changes what gets built in the gas market.",
        none: "For example: you want to describe what an existing network of exchanges delivers today, for a report, with nothing to decide.",
        corporate_report: "For example: your own company's sustainability report (CSRD, the EU directive on sustainability reporting): the benefits your exchanges bring to others are not counted.",
      },
      // guided mode: the one plain term for the ILCD market screening (Fable, UX round 6, P3-09, P4-17)
      optionsPlain: {
        structural: "It supports a choice that changes how much a market or sector produces, beyond the capacity it replaces every year (the market check must be documented)",
      },
      options: {
        micro: 'It explores or supports a choice, even a hypothetical one with no named decision-maker, and its effects stay within the plants involved (Situation A)',
        structural: "It supports a choice that changes how much a market or sector produces, beyond the capacity it replaces every year (Situation B; the screening must be documented)",
        none: "No choice: it documents what an existing network or system delivers, including what it saves elsewhere (Situation C1)",
        corporate_report: "Reporting of one company that excludes any credit for what its exchanges avoid elsewhere, e.g. strict ESG / CSRD accounting (Situation C2)",
      },
      screening: {
        labelPlain: 'Has the market check been documented: does the yearly quantity the decision adds to or withdraws from the affected market exceed the capacity that market replaces every year (at most 5 %)? Left unanswered, it counts as no.',
        label: 'Is it documented that the yearly quantity the decision adds to or withdraws from the affected market exceeds the capacity that market replaces every year (at most 5 %)? Left unanswered, it counts as no.',
        yes: 'Yes, it is documented (Situation B)',
        no: 'No (Situation A, with Situation B tested as a sensitivity)',
      },
      plain:
        "What is the study for? Most studies explore or back a choice whose effects stay inside the plants involved, even when nobody has to decide yet. Only when the change is bigger than what the market renews every year, and you can show it, does the study change kind; if you are designing a new park, ask the analyst to make the market check. If you are only describing a network that already runs, or reporting one company's own figures without crediting its exchanges, say so: each case is modelled differently.",
    },
    q10: {
      title: 'Q10 — Does the study serve a public objective or a public decision-maker? *',
      help: 'Required when the economic dimension is on: it decides whether the societal LCC is added.',
      details: 'D4.2 §2.3 adds a societal LCC (net tax factor, monetised externalities, social discount rate) when the study serves a public policy or territorial planning objective, and §2.2 ties the choice of LCC type to the perspective of the decision-maker. Who decides: the body that commissions or will use the study. A public partner inside the network (a municipal district-heating company, a public treatment plant) does not by itself make the objective public: its public cost of capital enters at entity level (D4.2 §9.2) inside a company-level costing. Answer yes when that public body is the one deciding on the case, or when a public plan or policy will use the study. A municipality planning an eco-park or a utility sizing a district-heating link answers yes. Strict reporting of one company (Q9: corporate report, Situation C2) keeps the company-level costing (a T4.6 design choice), and the tool tells you.',
      options: {
        yes: 'Yes: a public policy or planning objective, or a public decision-maker (adds the societal LCC)',
        no: 'No: a private decision or a company\'s own account, even with a public body among the partners',
      },
      plain:
        'Answer yes if the study is meant to feed a public decision, or is commissioned by a public body: a municipality, a region, a public utility, a regulator, a plan. It then adds a second economic reading taken from the point of view of society: taxes counted differently, and effects nobody pays for in money. For a company\'s own account the economic reading stays at company level. Example: a steelworks commissions a study on selling heat to the municipal network: answer no. The municipality decides whether to connect: answer yes.',
    },

    q11: {
      title: "Q11 — What does the study compare?",
      help: "Optional. It sets the basis of the functional unit; unanswered, the function-oriented unit of D4.1 §5.3.1 applies.",
      details: "D4.1 asks the functional unit to reflect the primary function of the system (§20.3.2, §22.3.2, §24.3.1): an input-based unit (e.g. treatment of 1 tonne of waste) when the study compares waste management routes or the performance of a plant or service; an output-based unit (e.g. 1 kg of product, 1 MJ of energy) when it compares products against market alternatives or supports a substitution claim; a system of functional units when both functions are co-primary (D4.1 §5.3.2). D4.2 §3.1 asks a dual unit (waste treated + output generated) for the LCC when product substitution drives the study: the two deliverables differ, and the tool follows D4.1 for the LCA and reports the difference.",
      options: {
        unset: 'I don\'t know / nothing is compared (the tool uses a unit built on the service delivered)',
        waste_treatment: "How a residue is managed: treatment routes, plant or service performance (input-based unit)",
        product_substitution: "Products against market alternatives: what the recovered output replaces (output-based unit)",
        co_primary: "Both: the treatment service and the products matter equally (system of functional units)",
      },
      plain:
        "What is the comparison about? If the question is how best to deal with a residue (burn it, digest it, compost it), the result is counted per tonne of residue treated. If the question is whether the recovered product is better than the one it replaces, it is counted per unit of product. If both matter equally, both are counted side by side.",
    },
    q12: {
      title: 'Q12 — Does the symbiosis use dedicated assets?',
      help: 'Optional, asked when LCA or LCC is on: pipelines, plants, storage or equipment built for the exchanges, now or years ago, whether one company or several use them.',
      details: 'D4.2 §4.2 asks whether the network requires new dedicated shared assets: if it does, their CAPEX and ongoing OPEX must be included in the cost breakdown and allocated among the partners that benefit from them. D4.1 §6.3.3 includes the capital goods and infrastructure unique to the IS scenario, amortised over each asset\'s technical lifetime (Q8). With both LCA and LCC on, a yes also switches on the rules that align capital goods between the two (IR-13, B-06); for parks and programmes with the social dimension, the S-LCA indicators for shared investment (CIR-08). One company can be the only benefiting partner.',
      options: {
        unset: 'Not answered',
        yes: 'Yes: something was built for the exchanges (a pipeline, a plant, a dryer, a tank), even if only one company uses it',
        no: 'No: the exchanges use only assets that would exist anyway',
      },
      plain:
        'Answer yes if something was built, or has to be built, for the exchanges to happen: a pipeline, a treatment plant, a storage tank, a dryer, even one built years ago. Its cost and its footprint are then counted in the study and charged to whoever benefits from it: all to one company if only it uses it, shared if several do.',
    },

    q2dCard: {
      title: 'Alternative scenarios (optional)',
      help:
        'Every study can compare alternatives with its baseline (D4.1 §4.3.3).',
    },

    advancedCard: {
      title: 'Advanced overrides (expert mode)',
      activeKeys_one: '{{count}} active key',
      activeKeys_other: '{{count}} active keys',
      invalid: "Advanced settings (a value is not valid)",
    },
    scopeNotePlain: 'The tool does not do the calculations: it tells you how the study has to be done and which data to collect. An analyst does the calculations afterwards.',
    editing: {
      saved: "You are editing the saved case “{{name}}”.",
      notSaved: "These answers are not saved yet: work out the configuration, then save the case from the result page.",
    },
  },

  flows: {
    // guided-mode wording of the flows table (UX round 2026-11-03)
    plainHeaders: {
      q5: 'Who pays whom',
      sector: 'Sector of what is exchanged (optional)',
      configuration: 'Type of reuse (optional)',
    },
    q5Note: 'Answer with the arrangement as it stands today, agreed or intended if the exchange is not running yet. It is a starting assumption, not a finding: if the study changes who pays whom, come back and change it. Pick “Nobody pays, or it is not clear yet” when it is undecided rather than forcing a direction.',
    emptyHint: 'No flows yet. Add at least one to characterise per-flow Q5.',
    headers: { id: 'ID', name: 'Name', q5: "Who pays whom (Q5)", sellable: 'Sellable to others?', sector: 'Sector chapter of D4.1', configuration: "Configuration (D4.1)" },
    q5Unset: "— choose who pays whom",
    sellable: { unset: '— not answered', yes: 'Yes', no: 'No' },
    sellableHint: "If the partner did not take this flow, could whoever gives it sell it to someone else at a positive price? Yes points to a flow modelled as a co-product. No does not point to a waste by itself: a single taker that pays what an independent buyer would pay (the price of the product the flow replaces, net of its extra costs to use it) still points to a co-product; a free flow, or a payment that only shares costs, points to a flow modelled as a waste (D4.1 §8.3.3). Optional: the result notes when it disagrees with who pays whom.",
    sectorHint: 'Pick the D4.1 sector chapter of what is exchanged, not of the company: agricultural and agro-industrial residues go to Agri-food (§20); municipal or mixed waste, biowaste included (organic fraction of MSW, household food waste), to Waste valorisation (§24); sludge and treated wastewater, also when reused as water, to Wastewater (§22); a product or energy carrier made from a flow (biomethane, digestate, electricity) to the chapter of that flow. Where §20 and §24 overlap on biowaste, the origin decides (T4.6 reading of D4.1 §19.3). Optional: the result lists the rules of the chapter. D4.1 has sector chapters only for these bio-based sectors: for steel, cement, heat, pulp and paper or chemicals pick "— none of these", and only its general chapters apply. Wood and forest residues (sawdust, bark, lignin, black liquor) have no sector chapter: pick "— none of these".',
    sectorNone: '— none of these',
    configurationHint: "The typical configuration of the flow within its sector chapter (D4.1 §20.1-§24.1): the result names the conventional product it substitutes. Pick the sector first. If none of the configurations fits your flow (for example biowaste turned into materials or bioplastics, which D4.1 describes only for agro-industrial residues, §20.1), leave “none of these / not answered”: once the sector is picked, the rules of its chapter apply anyway.",
    configurationNone: "— none of these / not answered",
    plainConfigurationHint: "“Type of reuse” is optional. If none of the listed types fits your exchange (for example biowaste turned into materials or bioplastics), leave “none of these / not answered”: the rules for the sector you picked still apply.",
    configurations: {
      agrifood_ad_bioenergy_fertiliser: "Organic waste to bioenergy & fertiliser (AD/composting)",
      agrifood_feed_bioconversion: "Food/agri by-products to animal feed (bioconversion)",
      agrifood_platform_chemicals: "Agro-residues to platform chemicals / bioplastics",
      agrifood_high_value_compounds: "Agro-industrial residues to high-value compounds",
      agrifood_nutrient_recovery: "Nutrient recovery to soil amendment / fertiliser",
      plastics_mechanical_recycling: "Mechanical recycling (open-/closed-loop)",
      plastics_chemical_recycling: "Chemical recycling (thermochemical/depolymerisation)",
      plastics_reusable_packaging: "Reusable packaging systems (PSS)",
      plastics_biobased_packaging: "Bio-based / biodegradable packaging",
      plastics_upcycling: "Upcycling and decontamination for high-value loops",
      wastewater_nutrient_recovery: "Nutrient recovery (P & N) to fertiliser products",
      wastewater_sludge_to_energy: "Wastewater/sludge to energy (biogas/CHP or upgrading)",
      wastewater_sludge_pyrolysis: "Sludge pyrolysis to biochar + energy carriers",
      wastewater_water_reuse: "Water reclamation and reuse",
      wastewater_screening_srf: "Screening waste to SRF for industry",
      wastewater_microalgae: "Microalgae-based wastewater biorefineries",
      textiles_fibre_to_fibre: "Fibre-to-fibre recycling (closed-loop)",
      textiles_downcycling: "Downcycling to non-wovens and composites (open-loop)",
      textiles_chemical_valorisation: "Chemical valorisation to biochemicals/monomers",
      textiles_recycled_carbon_fibre: "Recycled carbon fibre for technical textiles",
      textiles_pss_reuse: "Product-service systems (PSS) and reuse",
      wv_srf_coprocessing: "MSW/RDF/SRF to energy (co-processing)",
      wv_biowaste_nutrients_energy: "Biowaste to nutrients and energy",
      wv_tailings_construction: "Industrial residues/tailings to construction materials and metals",
      wv_weee_urban_mining: "WEEE and urban mining",
      wv_plastic_upcycling: "Plastic waste upcycling (mechanical/thermochemical)",
    },
    namePlaceholder: 'e.g. Bark, sawmill → pulp mill',
    addButton: 'Add flow',
    removeAria: 'Remove {{id}}',
    options: {
      a: "a. Whoever gives it pays the receiver to take it away",
      b: "b. Nobody pays, or it is not clear yet",
      c: "c. The receiver pays whoever gives it",
      d: "d. The two plants depend on each other (one was changed to supply the other)",
      e: "e. Only one total figure for the whole network",
    },
    plainEmpty: 'No exchanges yet. Add each thing that moves between the companies (whey, sawdust, heat, water…).',
    plainNameHint: 'Who gives and who receives is drawn later, in the network editor of the Data Collection File; you can already write it in the name (e.g. “Bark, sawmill → pulp mill”).',
    plainSectorHint: 'Optional. Pick a sector only if what is exchanged belongs to one of the listed bio-based sectors (agri-food, plastics, wastewater, textiles, waste). For wood, sawdust, forest or paper-mill residues, steel, cement or heat, leave “— none of these”. Biogas, biomethane or digestate take the sector of what they are made from: household or municipal food waste → “Waste valorization”; farm or food-factory residues → “Agriculture / agri-food / biorefineries”; sewage sludge → “Wastewater / sludge / biofactories”. If you are not sure, leave it: the analyst can set it.',
  },

  scenarios: {
    intro: 'A scenario changes a few answers of the questionnaire, and the engine runs it next to the case: the result page then shows what the change does to the configuration and to the obligations. Who pays whom can change per flow. Where the flows go (to a landfill instead of a partner, a new partner, a partner that leaves) is drawn as the scenario\'s own network in the network editor of the Data Collection File, and the comparison says what changes; distances and prices stay in the scenario assumptions of each flow. No result is computed from the networks.',
    emptyHint: 'No alternative scenarios yet.',
    headers: { id: 'ID', label: 'Label' },
    labelPlaceholder: 'e.g. Future expansion / TRL9 ramp-up',
    addButton: 'Add scenario',
    removeAria: 'Remove {{id}}',
    removeButton: 'Remove',
    removeConfirm_zero: 'Remove the scenario “{{name}}”?',
    removeConfirm_one: 'Remove the scenario “{{name}}” and its {{count}} change?',
    removeConfirm_other: 'Remove the scenario “{{name}}” and its {{count}} changes?',
    removeConfirmNetwork: 'The network drawn for it in the Data Collection File is kept, but no scenario uses it any more and it is not exported.',
    addChange: "Add a change",
    pickQuestion: "Question",
    newAnswer: "New answer",
    flowQ5Title: 'Who pays whom, per flow',
    removeChange: "Remove this change",
    noChanges: "No change yet: the scenario is the same as the case.",
    jsonToggle: "Edit as JSON (experts)",
    otherKeys_one: "{{count}} other change set as JSON",
    otherKeys_other: "{{count}} other changes set as JSON",
    changesCount_one: "{{count}} change",
    changesCount_other: "{{count}} changes",
    questions: {
      screening: "Is the market screening documented?",
      longStanding: "Has the network run for so long that the alternatives it replaced would no longer be built today?",
      startYear: "Year of operation",
      marketRegion: "Reference market: country or region",
      marketScope: "Reference market: scope",
    },
    notAnswered: "not answered",
    noneChosen: "none",
    invalidJson: "Alternative scenarios: the JSON of {{names}} cannot be read",
  },

  advanced: {
    intro: "Expert-mode overrides: the three settings the engine reads. A setting left empty keeps the default.",
    headers: { key: 'Key', value: 'Value', hint: 'Hint', custom: 'custom' },
    examplePlaceholder: 'e.g. {{example}}',
    clearAria: 'Clear {{key}}',
    removeAria: 'Remove {{key}}',
    hints: {
      slca_framework_override: "Set to 'absolute' to test L1 BLOCK 2 (with Q3.soc=true)",
      asset_lifetime: 'Years (legacy; used when the Q8 lifetime is empty); a horizon beyond the threshold (15 by default) adds future background to LCA and LCC (lca_mc_21, lcc_hc_23, CIR-01)',
      future_background_threshold_years:
        'Years. The study horizon above which LCA and LCC need future background (lca_mc_21, lcc_hc_23, CIR-01). Default 15, the figure D4.2 §9.3 gives without a source; change it and justify it in the methodological charter',
    },
    invalid: {
      years: "Years: a number above 0, at most 500.",
      absolute: "The only value read is “absolute”.",
    },
    notRead: "Not read by the engine: remove it.",
  },

  narrative: {
    ilcd: {
      'ILCD Situation A': {
        title: 'Decision support with limited consequences (ILCD Situation A)',
        short: 'Micro-level decision support: the exchange is too small to change the background system. Attributional modelling, with substitution against the average market mix.',
        detail: 'The exchange affects the actors involved, not what the wider economy produces or how. You therefore model with average, accounting-style data, and represent what the symbiosis displaces by substituting the average market mix: the national grid mix for electricity, average virgin production for a material. D4.1 warns against reaching for consequential modelling merely because a decision is being taken.',
      },
      'ILCD Situation B': {
        title: 'Decision support with structural consequences (ILCD Situation B)',
        short: 'Meso/macro-level decision support: the decision causes structural change in the background system, so consequential modelling against the marginal technology. D4.1 asks you to prove that scale before choosing it.',
        detail: 'The decision is large enough to shift installed capacity or the output of a specific technology. Modelling goes consequential, and what the symbiosis displaces is the marginal technology, identified through a market analysis rather than taken as the average mix. The burden of proof is on you: this route has to be demonstrated, not assumed.',
      },
      'ILCD Situation C1': {
        title: 'Documenting an existing network (ILCD Situation C1)',
        short: 'Accounting with interactions: documenting what an existing network gives the wider economy. Substitution at the average market mix, as in Situation A.',
        detail: 'You are documenting a network that exists rather than supporting a decision, so the study is descriptive. But since the point is to show what the network gives the wider economy, multifunctionality is still resolved by substitution at the average market mix, operationally the same rule as Situation A.',
      },
      'ILCD Situation C2': {
        title: 'Strict reporting of one company (ILCD Situation C2)',
        short: 'Strict accounting for one partner in isolation: allocation, and no substitution credits.',
        detail: 'Strict accounting for a single partner on its own, typically corporate reporting. Multifunctionality is resolved by allocation, and no credit is claimed for what the symbiosis displaces elsewhere: the number describes that partner\'s share of the burdens, not the benefit the network produces.',
      },
    },
    lcc: {
      'deactivated': {
        short: 'No economic analysis: the economic dimension is off in Q3.',
        detail: 'Q3 has no economic dimension selected, so the engine configures no costing at all. If the case needs a business case (and for a symbiosis that has to be signed by several firms it usually does), go back to Q3 and switch the economic dimension on.',
      },
      'C+E': {
        short: 'Conventional LCC (the firm\'s real cash flows) plus environmental LCC (the value chain, on the same boundary as the LCA).',
        detail: 'Two views run together. The conventional LCC answers whether it pays for the individual firm: real cash flows, taxes and fees as costs, subsidies as reductions. The environmental LCC widens the boundary to every actor in the life cycle and is kept consistent with the parallel LCA, so the two can be read side by side. Watch for double counting: a carbon or landfill tax already in the cash flows must not reappear as a monetised externality.',
      },
      'C+E+S': {
        short: 'Conventional and environmental LCC plus societal LCC: taxes and subsidies adjusted through the Net Tax Factor, environmental impacts monetised.',
        detail: 'On top of the firm and value-chain views comes the welfare view. Taxes and subsidies are transfers inside society rather than real costs to it, so they are excluded or converted into shadow prices through the Net Tax Factor, and the environmental impacts from the parallel LCA are monetised. This is the configuration a public decision needs, which is why a public or policy objective brings it in.',
      },
      'C-LCC': {
        short: 'Conventional LCC only: the firm perspective, equivalent to a total cost of ownership analysis.',
        detail: 'Only the firm\'s own perspective. Every policy instrument is a real cash flow: taxes and fees are costs, subsidies reduce capex or opex. It is the right frame for corporate reporting, and it says nothing about value-chain or societal effects: claiming those would overstate what a single-actor account can support.',
      },
      'C+N': {
        short: 'Conventional LCC for each partner, consolidated at network level. No environmental LCC: the case has no LCA to keep it consistent with.',
        detail: 'Each firm\'s real cash flows first, then the same accounts added up across the network, where the payments between partners cancel out. The environmental LCC is left out because D4.2 builds it on the boundary of a parallel LCA, and the case assesses no environmental dimension. Switch the environmental dimension on in Q3 if the study needs the value-chain view.',
      },
      'C+N+S': {
        short: 'Conventional LCC per partner and for the network, plus societal LCC with the Net Tax Factor. Without an LCA, environmental impacts are not monetised.',
        detail: 'The firm and network accounts as above, plus the welfare view a public decision needs: taxes and subsidies converted through the Net Tax Factor, a social discount rate, and a boundary that reaches end of life. What is missing is the monetisation of environmental impacts, which needs the results of a parallel LCA: switch the environmental dimension on in Q3 to add it.',
      },
    },
    slca: {
      'active': {
        short: 'S-LCA active: social indicators per stakeholder group.',
        detail: 'The social dimension is on. Each stakeholder group (workers, consumers, local communities, value-chain actors) is mapped to the processes it is affected by, and from there to impact subcategories and indicators. The mapping is only as good as the engagement behind it, so talking to the groups involved is part of the data collection, not an optional extra.',
      },
      'deactivated': {
        short: 'S-LCA not activated: the social dimension is off in Q3.',
        detail: 'Q3 has no social dimension selected, so no stakeholder mapping and no social indicator are configured. Switch it on in Q3 if the case has to say anything about workers or local communities, which is usually the case when a symbiosis is presented to a municipality or a community.',
      },
    },
  },

  result: {
    // guided mode: notes in plain words (UX round 4)
    engineNotesPlain: {
      flow_freedom_to_act_settles: {
        co_product: "Flow '{{flow}}': you said nobody pays (or it is not clear yet), but that someone else would buy it: then the study will not model it as a waste. That is fine; the analyst decides how to count it.",
        waste: "Flow '{{flow}}': you said nobody pays and nobody else would buy it: the study may model it as a waste, with no burden from your side. The analyst checks it.",
      },
      // guided wording of the notes on the answers (UX round 6, P2-11, P3-09, P3-10; decided by Fable)
      flow_sellable_but_waste: "For '{{flow}}' you said that whoever gives it pays to have it taken away, but also that someone else would buy it. The two answers do not agree: a flow someone would buy is not a waste, and carries part of the burdens of making it. Check who pays whom for this flow.",
      flow_price_without_market: "For '{{flow}}' you said the receiver pays for it, but that nobody else would buy it. With a single buyer the price decides: if the receiver pays what the flow is worth as a stand-in for the product it replaces, it is a product; if the payment only shares costs, it is a waste. The analyst checks the price.",
      flow_interdependent_but_marketable: "For '{{flow}}' you said the two plants depend on each other (one was changed to supply the other), and also that someone else would buy it. Both can be true. If the change was made to meet this partner's needs, keep your answer; if it was made to sell the flow to anyone (a dryer that turns the pulp into a feed anyone can buy), the receiver pays for a product with a value, and the equipment counts as built for the exchanges. This note does not change your answers.",
      design_without_screening: "This study designs, expands or reshapes a network. Ask the analyst to make the market check: whether it is big enough to change what the wider market produces. Until that is shown, the study treats its effects as staying within the plants involved, and runs the larger-scale reading alongside as a check.",
      structural_without_screening: "You said the decision changes what a market produces, but the market check is not documented. Until it is, the study treats the effects as staying within the plants involved, and runs the larger-scale reading alongside as a check.",
      structural_screening_missing: "You said the decision changes what a market produces, but you have not said whether the market check is documented. Until it is, the study treats the effects as staying within the plants involved, and runs the larger-scale reading alongside as a check. Answer the follow-up question once it is.",
      case_sector_without_flow: "The sector you gave the case ({{chapter}}) has its own rules, but no flow in the table carries that sector, so they are not listed. Give it, in the flows table, to the flows that belong to it (flows with no sector now: {{flows}}). Biogas, biomethane or digestate take the sector of what they are made from: household or municipal food waste → “Waste valorization”; farm or food-factory residues → “Agriculture / agri-food / biorefineries”; sewage sludge → “Wastewater / sludge / biofactories”.",
      study_purpose_vs_q2: {
        analysis: "You said the study looks at how an existing network performs, but also that the exchanges it measures do not take place yet. Check the two answers.",
        design: "You said the study designs a new, planned network, but also that the exchanges it measures already take place. Check the two answers.",
      },
      running_but_future: "You said the exchanges already take place, but also that the system runs in a future year, or that the key technology is still a prototype or in the laboratory. An exchange that already runs is measured today: check these answers. Meanwhile what the study compares with follows the first answer, and the future electricity, fuels and materials follow the others.",
      documentation_vs_ex_ante: "You said the study documents what already happens, with no decision to support, but also that the exchanges do not take place yet. Check that this is what you mean.",
    },
    // guided mode: what the result means for a non-analyst (UX round 2026-11-03)
    guided: {
      title: 'What this means for you',
      lead: 'The tool has worked out how the study of your case has to be set up and which data it needs. It does not calculate whether the exchange pays off or helps the environment: an analyst or a consultant does that, with the data you collect.',
      step1: 'Save the case so you can find it again. It needs a free account; without one, the case stays only in this browser.',
      step2: 'Open the Data Collection File, draw the companies and the exchanges, then download the Excel: your staff fill in the sheets on the actors, the flows, logistics and costs.',
      step3: 'Give the file and the report to whoever will carry out the study (an analyst, a consultant, a university): the technical points further down are for them.',
      analystTitle: 'Decision points for the analyst ({{count}})',
      obligationsTitle: 'Obligations for the analyst ({{count}})',
      step1Saved: '✓ Saved as «{{name}}»: you find it in My cases.',
      step1SignedIn: 'Save the case so you can find it again in My cases.',
    },
    // a study with no LCA is headed by its costing (decided by Fable, UX round 2026-11-03)
    lccTitle: {
      'C+N': 'Conventional LCC per partner, consolidated at network level',
      'C+N+S': 'Conventional LCC per partner and network, plus societal LCC',
      'C-LCC': 'Conventional LCC of one company',
      'C+E': 'Conventional and environmental LCC',
      'C+E+S': 'Conventional, environmental and societal LCC',
    },
    lccBadge: {
      'C+E': 'C-LCC + E-LCC',
      'C+E+S': 'C-LCC + E-LCC + S-LCC',
      'C+N': 'C-LCC per partner + network',
      'C+N+S': 'C-LCC per partner + network + S-LCC',
      'C-LCC': 'C-LCC',
    },
    situationBadge: {
      A: 'ILCD Situation A',
      B: 'ILCD Situation B',
      C1: 'ILCD Situation C1',
      C2: 'ILCD Situation C2',
    },
    verdictWhy: "Why: you answered “{{answer}}” (Q9)",
    verdictWhyQ1: "Why: Q9 is not answered, so the situation is read off what you are analysing (Q1)",
    verdictWhyLcc: "Why: {{reason}}",
    config: {
      title: 'Your configuration',
      lead: 'What your answers decided, in the terms of the deliverables. Open a row to read the engine\'s text, in English, with the section it comes from.',
      nodeText: 'Engine text (English)',
      labels: {
        environment: "Environmental effects",
        review: "Independent check",
        whatMeasured: "What is measured",
        flows: "Treatment of each flow in the model",
        claim: 'Comparative assertion',
        purpose: 'Kind of study',
        lcc: 'Costing',
        slca: 'Social assessment',
        horizon: 'Study horizon',
        prospective: 'Prospective data',
        reference: 'Reference scenario',
        fu: 'Functional unit',
        regional: 'Local impacts',
        sectors: 'Sector rules',
        shared: 'Dedicated assets',
        claimPublic: 'Comparisons',
        multifunctionality: 'Multifunctionality',
        flowsLcc: 'Cost of each flow',
        fuLcc: 'Functional equivalent',
        communityRegional: 'Effects near the plants',
        transport: 'Transport',
        fieldSpreading: 'What is spread on fields',
        notCovered: 'Not covered',
      },
      values: {
        endUser: {
          environmentOn: "Yes: the study counts the emissions and the resources used by the whole exchange, transport included.",
          environmentOff: "No: environmental effects are not assessed in this study.",
          fu_waste_treatment: "The treatment of the residue one company hands over, not the product you buy",
          fu_product_substitution: "The products the exchange makes and the products they replace",
          fu_co_primary: "Both: the treatment of the residue and the products it yields",
          fu_function: "The service the exchange delivers as a whole",
          fuLcc_waste_treatment: "The treatment of the residue one company hands over, not the product you buy",
          fuLcc_dual: "Both: the residue treated and what the exchange produces",
          fuLcc_function: "The services the exchange delivers as a whole",
        },
        community: {
          slcaOn: 'Yes: social effects are assessed group by group (workers, the local community, consumers). Which groups are interviewed is decided by whoever carries out the study (D4.3 §5.1, §6.2).',
          slcaOff: "No: social effects are not assessed. If residents want to be heard, ask whoever carries out the study to add them.",
          regional: 'Local air, water and soil effects (fine particles, acidification, excess nutrients, water use) are assessed with data for {{where}}, not world averages (D4.1 §13.3.3).',
          where_A: "the site of the plants",
          where_B: "the region or country where the plants are",
          where_C: 'the territory of each emission',
          where_unset: "the country where the plants are",
          transport: 'Every exchange is studied with its own transport: lorries or pipelines, real routes and distances, loads and empty return trips, and the distance beyond which trucking cancels the benefit (D4.1 §13.3.1).',
          transportLcc: 'The cost of transporting every exchange, and the distance beyond which it no longer pays (D4.2 §4.3).',
          fieldSpreading: 'The study counts what happens when digestate, compost or recovered fertiliser is spread on fields: ammonia to the air, nitrates to water (D4.1 §20.3.3, §22.3.3).',
          notCovered: "Odour and noise are not impact categories of these guidelines (D4.1 §25.3 lists them among the effects usually left out); local air, water and toxicity are. Odour and noise are usually dealt with when the plants are permitted, not in this study: for them, ask your municipality or the authority that issues the permit. Any local effect the study leaves out must be declared as a known blind spot (D4.1 §10.3.5): you can ask whoever prepared the study to name these ones.",
        },
        flowCost: {
          a: "gate fee: whoever gives it pays the negotiated fee; upstream costs are left out (zero cost) only if the residue is unavoidable (D4.2 §6.3)",
          b: "zero transfer price: nobody pays; upstream costs are left out (zero cost) only if the residue is unavoidable, otherwise the flow is modelled as a co-product",
          c: "positive price: the receiver pays the negotiated price, and the flow is modelled as a co-product",
          d: "negotiated transfer price: a determining co-product, so zero cost does not apply (D4.1 §8.3.6 Step 2)",
          e: "aggregated in the source: price each flow that can be named",
        },
        noChapter: "No sector chapter of D4.1 (§20-§24) covers the declared flows: only its general chapters apply",
        flowTreatment: {
          waste: "zero burden: modelled as a waste, burden-free for the receiver from the point where the residue first reaches a non-negative value (D4.1 §8.3.6 Step 4); in the E-LCC, zero cost only if the residue is also unavoidable (D4.2 §6.3)",
          wasteLca: "zero burden: modelled as a waste, burden-free for the receiver from the point where the residue first reaches a non-negative value (D4.1 §8.3.6 Step 4)",
          evt: "economic value test: who pays whom is not settled, so both readings, zero burden and substitution, are reported with a sensitivity analysis (D4.1 §8.3.2)",
          coproduct: "substitution: modelled as a co-product, no zero burden; it displaces the product it replaces, corrected with the quality factor Q (D4.1 §8.3.6 Step 3)",
          integrated: "one expanded multifunctional system: modelled as a determining co-product, never zero burden (D4.1 §8.3.6 Step 2); the E-LCC follows the same partition, valuing the flow at the market price of what it replaces; the C-LCC uses the negotiated transfer price",
          integratedLca: "one expanded multifunctional system: modelled as a determining co-product, never zero burden (D4.1 §8.3.6 Step 2)",
          allocation: "allocation in place of substitution: no substitution credits, one company's accounts (D4.1 §7.2.3); a waste input keeps its zero-burden point (§8.3.6 Step 4)",
          aggregated: "aggregated in the source: classify each flow that can be named, no network-wide rule (D4.1 §8.3.1)",
        },
        claim: 'Comparative assertion disclosed to the public (superiority or equivalence): critical review by a panel of at least three independent experts, no weighting',
        claimNone: 'No comparative assertion disclosed to the public',
        claimPolicy: "No comparative assertion disclosed to the public; EU policy alignment (Q4 = D): an independent panel of at least three experts is recommended, a T4.6 choice (mandatory only for a public comparative assertion, D4.1 §15.3.4)",
        claimPublic: { none: 'This study is not meant to say that one product is better than, or as good as, another.', claim: 'The study will support a public claim that this exchange is better than, or as good as, an alternative; independent experts must review it first.', policy: 'The study follows the EU footprint method; it makes no claim that one product is better than another.' },
        scope_continental: 'continental',
        scope_sub_national: 'sub-national',
        scope_national: 'national',
        slcaOff: 'Not included',
        reference_c2: "Not used for credits: allocation, no substitution (D4.1 §7.2.3); reported only for comparison",
        reference_c2Lcc: "Not used for LCA credits: allocation, no substitution (D4.1 §7.2.3). The costing still sets its avoided costs against what the company would do without the exchange (D4.2 §5.3)",
        reference_c2LccOnly: "What the company would do without the exchange: the disposal route or the purchase it avoids (D4.2 §5.3)",
        horizonFuture: 'Future background: electricity, fuels and materials as expected in the years ahead (SSP/RCP climate-economic scenarios)',
        prospectiveScaleUp: 'Lab or pilot data scaled up to industrial scale, not linearly',
        prospectivePedigree: 'Data quality of every entry scored on the five Pedigree indicators',
        horizonPresent: 'Present-day background',
        reference_hnsrs: 'What each firm would do today without the links (Hypothetical Non-Symbiotic Reference Scenario, HNSRS)',
        reference_modern: 'A modern counterfactual: what each firm would do today without the links (Hypothetical Non-Symbiotic Reference Scenario, HNSRS)',
        reference_cnsrs: 'Business as usual without the symbiosis, over the study\'s time horizon (Current Non-Symbiotic Reference Scenario, CNSRS)',
        market: 'market: {{market}}',
        fu_waste_treatment: "Input-based: the treatment of the incoming residue",
        fu_product_substitution: 'Output-based: the products and what they replace',
        fu_co_primary: 'A system of functional units: treatment and products together',
        fu_function: 'Function-oriented, around the service delivered',
        regional_A: 'Site-specific characterisation factors for water, eutrophication and acidification',
        regional_B: 'Regional or country-dependent characterisation factors',
        regional_C: 'Country- or region-dependent factors for the territory of each emission',
        regional_unset: 'Site-specific factors where the key interactions are intensely local',
        shared: 'Their CAPEX and OPEX in the cost breakdown, charged to the partners that benefit from them (all to one company when only it uses them)',
        sharedLca: 'Their production and end of life inventoried in the LCA and amortised over each asset\'s technical lifetime (D4.1 §6.3.3)',
        multiSubstitution: 'Substitution (system expansion) against the average market mix, with the quality factor Q',
        multiConsequential: 'Consequential: substitution against the marginal technology',
        multiAllocation: 'Allocation: no substitution credits',
        multiPefSubstitutionFull: "PEF Circular Footprint Formula (Q4 = D): burdens and credits partitioned with the A, B, Q and R parameters, the middle ground between allocation and full substitution (D4.1 §7.3.3). D4.1 §7.3.2 calls it mandatory in PEF studies and an accepted alternative for other EU policy-aligned studies; T4.6 applies it for every Q4 = D study in this situation",
        multiPefConsequential: "; the PEF Circular Footprint Formula, which D4.1 §7.3.2 calls mandatory in PEF studies and an accepted alternative for other EU policy-aligned studies, is run as a sensitivity: a T4.6 choice for Situation B, where the consequential model governs (Q4 = D). Q4 = D does not tell a PEF study from another EU policy-aligned study, so a PEF study declares this choice as a departure from §7.3.2",
        multiPefAllocation: "; the CFF is not applied: one company's account allocates and takes no credits (D4.1 §7.2.3)",
        fuLcc_waste_treatment: "Input-based: the treatment of the incoming residue (D4.2 §3.1)",
        fuLcc_dual: "Dual: the residue treated and the output generated, each with its avoided costs and revenues (D4.2 §3.1)",
        fuLcc_function: 'The portfolio of functions the network delivers, each with its avoided costs and revenues (D4.2 §3.1)',
      },
      why: {
        noChapter: "D4.1 §20-§24 cover five bio-based sectors; no flow is declared in one of them",
        flows: "who pays whom for each flow (Q5)",
        horizonUnanswered: "no operating year, analysis period, asset lifetime or technology maturity given, so the present is assumed; if the plants will run beyond {{threshold}} years, answer Q8",
        lccNoPolicyNoLca: "no public objective (Q10): each partner's costs, consolidated for the network",
        slcaOff: 'the social dimension is not selected (Q3)',
        claim: 'the results will support a comparative assertion disclosed to the public, of superiority or equivalence (Q4 = C)',
        horizonFutureGeneric: 'the study horizon reaches the future',
        horizonFutureYear: 'the system operates in a future year',
        label: 'Why:',
        lccC2: 'strict reporting of one company: company-level costing only',
        referenceC2: "strict reporting of one company: allocation, no credit for what the symbiosis displaces (D4.1 §7.2.3)",
        referenceC2LccOnly: "strict reporting of one company: the avoided costs of its own account, no credit for what the symbiosis displaces (D4.2 §5.3)",
        claimPolicy: "the results will support EU policy alignment (Q4 = D)",
        lccNoLca: 'no environmental dimension: no environmental LCC to align',
        lccPolicy: 'you answered that the study serves a public objective (Q10)',
        lccPolicyInferred: 'read off Q1, since Q10 is not answered',
        lccNoPolicy: 'no public objective (Q10): firm and value-chain views',
        horizonYear: 'the system operates in {{year}}',
        horizonTrl: 'the key technology is below TRL 7',
        horizonPeriod: 'the study follows the system for {{years}} years, more than {{threshold}}',
        horizonLifetime: 'the assets last {{years}} years, more than {{threshold}}',
        horizonPresentYear: "operation in the present year",
        horizonPresentTrl: "technology at TRL 7 or above (Q6b)",
        horizonPresentPeriod: "an analysis period of {{years}} years, within {{threshold}}",
        horizonPresentLifetime: "assets lasting {{years}} years, within {{threshold}}",
        horizonPresentMissing: "no analysis period or asset lifetime given: answer Q8 if the plants or the assets run beyond {{threshold}} years",
        referenceNotYet: 'the exchanges do not take place yet (Q2)',
        referenceRunning: 'the exchanges already take place (Q2)',
        referenceLongStanding: 'the network has run for many years (Q2)',
        fuGoal: 'the study compares: {{goal}}',
        fuDefault: 'what the study compares is not answered (Q11)',
        regionalUnset: 'the concentration of the interactions is not answered (Q7)',
        sectors: 'the chapters follow the sector declared on each flow',
        shared: 'the symbiosis uses dedicated assets (Q12)',
        multifunctionality: 'the ILCD situation (Q9)',
        horizonLifetimeOnly: 'the assets last {{years}} years, more than {{threshold}}: the background is projected over their amortisation even though the study describes the present year (D4.2 §9.3; the threshold can be changed in the advanced settings)',
        referenceNoLca: 'the costing uses the reference scenario an LCA in ILCD Situation {{situation}} would use (D4.2 §4.1); the situation prescribes no costing model',
      },
    },
    notes: { title: 'Notes on your answers' },
    // guided mode: the configuration rows in plain words (UX round 6, P3-12; decided by Fable)
    configPlain: {
      lcc: {
        'C+E': "The costs each company actually pays and receives, and the costs along the whole value chain, drawn on the same boundary as the environmental study.",
        'C+E+S': "The costs of each company, of the value chain and of society as a whole: taxes and subsidies corrected, since they only move money within society, and the environmental damage priced in euros.",
        'C-LCC': "Only the company's own costs, over the whole life of its plants.",
        'C+N': "The costs of each company, then added up for the whole network; no value-chain costing, because there is no environmental study to draw it on.",
        'C+N+S': "The costs of each company and of the network, plus the costs for society as a whole (taxes and subsidies corrected, since they only move money within society); without an environmental study, the environmental damage is not priced in euros.",
      },
      noChapter: "No sector rules apply to the declared flows: only the general rules",
      slcaOn: "Yes: the effects on workers, the local community and other groups, each assessed on its own",
      horizonFuture: "Electricity, fuels and materials as they are expected to be in the years ahead, not as they are today, following published scenarios of climate and economy",
      horizonPresent: "Electricity, fuels and materials as they are today",
      prospectiveScaleUp: "Figures from a lab or a pilot plant, converted to the size of a full plant (not simply multiplied)",
      prospectivePedigree: "Every figure gets a quality score on five points: how it was obtained, how complete it is, how recent, from which place and for which technology",
      reference_hnsrs: "What each company would do today if the exchanges stopped",
      reference_modern: "What each company would do today without the exchanges, with today's technology, not the set-up it had before the network started",
      reference_cnsrs: "How things would go on without the new exchanges, over the same years as the study (the exchanges that already run are part of it)",
      reference_c2: "Not used for credits: the company's own figures, with no credit for what its exchanges save elsewhere",
      reference_c2Lcc: "Not used for credits in the environmental study; the costs are still compared with what the company would do without the exchange",
      reference_c2LccOnly: "What the company would do without the exchange: how it would get rid of the residue, or what it would buy instead",
      multiSubstitution: "Each product of the symbiosis is credited with the average product it replaces on the market, corrected for its quality",
      multiConsequential: "Each product of the symbiosis is credited with the production it actually displaces: the one that would expand or shrink in response",
      multiAllocation: "The burdens are shared between the products; no credit for what is avoided elsewhere",
      multiPefConsequential: "; the EU footprint rules for recycled and recovered materials are also run alongside, to see how much they change the result (a choice of this tool)",
      multiPefSubstitutionFull: "Burdens and credits shared out with the EU footprint rules for recycled and recovered materials, a middle way between sharing the burdens and crediting what is replaced",
      multiPefAllocation: "; the EU footprint rules for recycled and recovered materials are not applied",
      flowTreatment: {
        waste: "a waste: its burdens stay with whoever produced it, up to the point where it no longer costs money to get rid of it; in the value-chain costs it counts as costing nothing only if producing it could not have been avoided",
        wasteLca: "a waste: its burdens stay with whoever produced it, up to the point where it no longer costs money to get rid of it",
        evt: "not decided yet: the analyst checks whether it could be sold, and tests both readings",
        coproduct: "a product with a value: it shares the burdens of making it, and is credited with the product it replaces, corrected for its quality",
        integrated: "made on purpose for the partner: it always shares the burdens, and the two processes are studied as one; in the costs, the value-chain view prices it as the product it replaces, the company view at the price agreed between the partners",
        integratedLca: "made on purpose for the partner: it always shares the burdens, and the two processes are studied as one",
        allocation: "the burdens are shared between the company's products, no credit; a waste it takes in still arrives with no burdens",
        aggregated: "the source gives no detail: each flow that can be named is classified on its own",
      },
      flowCost: {
        a: "a waste: counted at the fee agreed for taking it away; it counts as costing nothing to make only if producing it could not have been avoided",
        b: "free: no price between the partners; it counts as costing nothing to make only if producing it could not have been avoided, otherwise it is a product with a value",
        c: "a product with a value: counted at the agreed price",
        d: "made on purpose for the partner: counted at the agreed price; it never counts as costing nothing to make",
        e: "only one total figure: the analyst prices each flow that can be named",
      },
      fu_waste_treatment: "Per tonne of waste treated",
      fu_product_substitution: "Per unit of recovered product, compared with the product it replaces",
      fu_co_primary: "Per tonne treated and per unit of product, side by side",
      fu_function: "Per unit of the service the exchange delivers",
      fuLcc_waste_treatment: "Per tonne of waste treated",
      fuLcc_dual: "Per tonne of waste treated and per unit of product, side by side, each with the costs it avoids and the revenues it brings",
      fuLcc_function: "Per unit of the service the network delivers, each function with the costs it avoids and the revenues it brings",
      regional_A: "Water, acidification and excess nutrients assessed with data for the site itself",
      regional_B: "Water, acidification and excess nutrients assessed with data for your region or country",
      regional_C: "Water, acidification and excess nutrients assessed with data for the territory of each emission",
      regional_unset: "Not stated: where the companies' interactions are concentrated in one place, the study uses data for that place; whoever carries out the study decides how local the data must be",
      shared: "What it costs to build and run them, charged to the companies that benefit from them (all to one company if only it uses them)",
      sharedLca: "What it takes to build them and dispose of them, spread over the years they last",
      claim: "Yes: before it is made public, a panel of at least three independent experts must review the study, and the results cannot be summed into a single score",
      claimNone: "No public claim that one product is better than, or as good as, another",
      claimPolicy: "No such claim; the study is aligned with EU footprint rules, so a review by a panel of independent experts is recommended (a choice of this tool, not an EU rule)",
      why: {
        horizonUnanswered: "no year of operation, length of the study, asset lifetime or technology maturity given, so the present is assumed; if the plants will run beyond {{threshold}} years, answer the question on the time horizon",
        horizonPresentYear: "operation in the present year",
        horizonPresentTrl: "a technology already past the prototype stage",
        horizonPresentPeriod: "a study length of {{years}} years, within {{threshold}}",
        horizonPresentLifetime: "assets lasting {{years}} years, within {{threshold}}",
        horizonPresentMissing: "no study length or asset lifetime given: answer the question on the time horizon if the plants or assets run beyond {{threshold}} years",
        horizonLifetimeOnly: "the assets last {{years}} years, more than {{threshold}}: electricity, fuels and materials are projected over their lifetime even though the study describes the present year",
        lccPolicyInferred: "worked out from what you are analysing, since the question on a public objective is not answered",
        lccNoLca: "no environmental study: no value-chain costing to draw on it",
        lccC2: "one company's own accounts: only its own costs",
        referenceNoLca: "the costing compares with the situation an environmental study would use; the kind of decision prescribes nothing more for the costs",
        referenceC2: "one company's own accounts: the burdens are shared, with no credit for what the symbiosis replaces elsewhere",
        referenceC2LccOnly: "one company's own accounts: the costs it avoids, with no credit for what the symbiosis replaces elsewhere",
        noChapter: "the sector rules cover five bio-based sectors, and no flow is declared in one of them",
        horizonTrl: "the key technology is still a prototype or in the laboratory",
        multifunctionality: "the kind of decision the study supports and how far its effects reach",
        regionalUnset: "the question on how close together the companies work is not answered",
      },
    },
    engineNotes: {
      study_purpose_vs_q2: {
        analysis: "Study purpose: the study evaluates an existing network, but Q2 says the exchanges it measures do not take place yet. Check the two answers (D4.1 §4.3.2).",
        design: "Study purpose: the study compares options for a new, planned network, but Q2 says the exchanges already take place. Check the two answers (D4.1 §4.3.2).",
      },
      q9_unanswered: "Q9 is not answered, so the ILCD situation (Situation {{situation}}) is read off Q1, as for cases saved before Q9 existed. Answer Q9: D4.1 Table 1 sets the situation by the decision and the scale of its consequences, not by the subject of the study.",
      q10_unanswered: {
        yes: "Q10 is not answered, so whether the study serves a public objective is read off Q1: the societal LCC is added, as for cases saved before Q10 existed. Answer Q10: D4.2 §2.3 adds the societal LCC for a public policy or planning objective or a public decision-maker, whatever the subject of the study.",
        no: "Q10 is not answered, so whether the study serves a public objective is read off Q1: the societal LCC is not added, as for cases saved before Q10 existed. Answer Q10: D4.2 §2.3 adds the societal LCC for a public policy or planning objective or a public decision-maker, whatever the subject of the study.",
      },
      structural_without_screening: "Q9 says the effects are structural, but the market screening is not documented: the study is treated as ILCD Situation A, and Situation B must be tested as a sensitivity (ILCD Handbook 2010, §5.3).",
      structural_screening_missing: 'Q9 says the effects are structural, but whether the market screening is documented is not answered: the study is treated as ILCD Situation A, with Situation B as a sensitivity, until the screening is documented (D4.1 §4.3.4; ILCD Handbook 2010, §5.3). Answer the follow-up to Q9 once it is.',
      decision_scale_vs_q1: {
        c_micro: "Q1 (sector-wide pre-feasibility) usually means consequences at structural scale; you answered limited consequences, so the study is treated as ILCD Situation A. D4.1 §4.3.4: do not choose Consequential LCA simply because a decision is being made.",
        e_micro: "Q1=E (monitoring) implies no decision; you answered that a decision with limited consequences is supported, so the study is treated as ILCD Situation A.",
        e_structural: "Q1=E (monitoring) implies no decision; you answered that a decision with structural consequences is supported, so the study is treated as ILCD Situation B.",
      },
      q1_d_not_corporate: "Q1=D describes one company's sustainability reporting, but Q9 says the study is not a corporate report; the ILCD situation follows Q9. Strict corporate reporting (allocation, no credits) is ILCD Situation C2 (D4.1 §7.2.3).",
      documentation_vs_ex_ante: 'ILCD Situation C documents exchanges that already take place, but Q2 says they do not take place yet. Check that the situation is the one you mean.',
      c2_keeps_c_lcc: "Strict reporting of one company (ILCD Situation C2) keeps the company-level costing (C-LCC only) whatever Q10 says: it is a T4.6 design choice, since a single company has no network level.",
      policy_no_but_q1_c: "Q1=C (sector-wide pre-feasibility) usually serves a public policy; you answered that it does not, so the societal costing (S-LCC, net tax factor, social discount rate) is not added.",
      lcc_without_lca: {
        plain: "Q3 has no environmental dimension, so there is no parallel LCA: the costing is the conventional LCC of each partner, consolidated at network level (D4.2 §4.1), without the environmental LCC, which D4.2 builds on the LCA boundary.",
        policy: "Q3 has no environmental dimension, so there is no parallel LCA: the costing is the conventional LCC of each partner, consolidated at network level (D4.2 §4.1), without the environmental LCC, which D4.2 builds on the LCA boundary. The societal LCC keeps the net tax factor and the social discount rate, but externalities cannot be monetised without the LCA results (D4.2 §11.2).",
      },
      c2_allocation_over_pef: "Strict reporting of one company (ILCD Situation C2) uses allocation and no substitution credits (D4.1 §7.2.3), so the PEF Circular Footprint Formula asked by Q4=D is not applied: the CFF is a product method. If the study is a product footprint rather than a corporate report, review Q9.",
      slca_alone: "Q3 selects the social dimension only. D4.3 §3.1 builds the S-LCA on the functional unit and the boundaries of an LCA or LCC; with none selected, document the reference unit and the boundary in the methodological charter.",
      flow_sellable_but_waste: "Flow '{{flow}}': Q5 says whoever gives it pays to get rid of it (modelled as a waste), but a third party would pay for it. D4.1 §8.3.3 and §8.3.6 Step 1: a flow with an independent positive market value is a co-product, and its upstream burden is shared (substitution or allocation), not cut off. Check Q5 for this flow.",
      flow_price_without_market: "Flow '{{flow}}': Q5 says the receiver pays for it (modelled as a co-product), but no third party would. With a single taker the price decides (D4.1 §8.3.3): the flow is a co-product if the receiver pays what an independent buyer would pay, the price of the product the flow replaces net of its extra costs to use it; if the payment only shares costs, the flow is modelled as a waste, with zero burden from where it first reaches a non-negative value (§8.3.6 Step 4). Check the price against that benchmark.",
      flow_freedom_to_act_settles: {
        co_product: "Flow '{{flow}}': Q5 leaves who pays whom open, and the Freedom-to-Act answer (D4.1 §8.3.3) points to a co-product (§8.3.2, burden shared). The configuration keeps the economic value test with a sensitivity analysis until the study confirms it: do not change who pays whom; record this reading in the flow classification of the Data Collection File (Freedom-to-Act and the step of the decision tree), which the study documents.",
        waste: "Flow '{{flow}}': Q5 leaves who pays whom open, and the Freedom-to-Act answer (D4.1 §8.3.3) points to a waste (zero burden from where it first reaches a non-negative value, §8.3.6 Step 4). The configuration keeps the economic value test with a sensitivity analysis until the study confirms it: do not change who pays whom; record this reading in the flow classification of the Data Collection File (Freedom-to-Act and the step of the decision tree), which the study documents.",
      },
      running_but_future: "Q2 says the exchanges already take place, but Q8 places operation in a future year or Q6b puts the key technology below TRL 7. A running exchange is measured today: check Q2, Q8 and Q6b. Meanwhile the reference scenario and the timing of the costing follow Q2, the future background follows Q8 and Q6b.",
      design_without_screening: "The study designs, expands or restructures a network and is modelled as Situation A. D4.1 §4.2.3: such studies need the ILCD market screening (Mattila et al. 2012); without it the study stays A, with Situation B as a sensitivity analysis. Document the screening, or run B as a sensitivity.",
      flow_part2_chapter: "Flow '{{flow}}': the sector rules of D4.1 {{chapter}} apply to it; they are listed under Sector rules.",
      case_sector_without_flow: "The case sector belongs to D4.1 {{chapter}}, but no flow declares that chapter, so its sector rules are not listed. The chapters follow what is exchanged: declare the sector chapter of each flow in the flows table.",
      flow_configuration_unknown: "Flow '{{flow}}': configuration '{{configuration}}' is not one of the typical configurations of D4.1 §20-§24.",
      flow_configuration_other_chapter: "Flow '{{flow}}': its configuration belongs to {{chapter}}, not to the declared {{declared}}; the rules of both chapters are listed.",
      b_consequential_over_pef: "Situation B asks for consequential modelling against the marginal technology (D4.1 Table 1), while EU policy alignment (Q4 = D) asks for the PEF Circular Footprint Formula, an attributional partition that D4.1 §7.3.2 calls mandatory in PEF studies and an accepted alternative for other EU policy-aligned studies. T4.6 choice: the consequential model governs and the CFF is run as a sensitivity; if the study is a PEF study, declare this choice as a departure from §7.3.2, and declare both models in the methodological charter (D4.1 §7.3.3; D4.2 §2.2).",
      b_lcc_not_consequential: 'Situation B: the LCA substitutes the marginal technology (D4.1 Table 1), while the environmental LCC values displaced products at the average market price of what they replace (D4.2 §6.2): this tool has no consequential costing formulation. D4.2 §2.2 asks one paradigm, identical between LCA and LCC: declare the difference in the methodological charter as a methodological deviation, and price the displaced products at the marginal supplier\'s price in a sensitivity.',
      flow_interdependent_but_marketable: 'Flow \'{{flow}}\': Q5 says the sender changed its process for this partner, and the flow would also sell to others. Both can be true for a determining co-product (D4.1 §8.3.6 Step 2). Check which it is: if the change was made to meet this partner\'s specification, keep d; if it was made to reach any buyer (a dryer that turns the pulp into a tradable feed), the flow is a dependent co-product (Q5 = c, substitution with the quality factor Q) and the equipment is a dedicated asset (Q12). A note never changes Q5.',
    },
    sectorChapters: { '§20': "§20 Agri-Food and Biorefineries", '§21': "§21 Plastics and Packaging", '§22': "§22 Wastewater and Biofactories", '§23': "§23 Textile and Technical Textiles", '§24': "§24 Waste Valorisation" },
    sectorRules: {
      title: 'Sector rules (D4.1 §20-§25)',
      lead: "The rules D4.1 (§20-§25) gives for the sectors your case touches. The tool does not apply them for you: document in the study how each one was met. Where a rule names a condition, the study decides whether it holds: the tool lists the rule, it does not check the condition.",
      appliesWhen: "Applies when: {{condition}}",
      activatedBy: 'Applies because of: {{reasons}}',
      byFlow: 'the flow “{{name}}”',
      byCaseSector: 'the case sector (Q6a)',
      configurationLine: "Flow “{{flow}}” ({{configuration}}): the conventional product it substitutes is {{substitutes}}.",
      c2NoCredit: "Situation C2: no substitution credit is applied (D4.1 §7.2.3); the product only describes the configuration.",
      count: '{{count}} rules',
      strength: { must: 'must', should: 'should', descriptive: 'practice' },
    },
    verdict: {
      moreInfo: 'More on this configuration',
    },
    next: {
      obligations: "{{count}} obligations to document ({{groups}}), triggered by your answers. They are listed below by family; the Data Collection File lists them too, with what triggered each one, together with the practices the method asks of every study like yours.",
      families: {
        IR: '{{count}} on integrating the methods',
        CIR: '{{count}} switched on by your answers',
        FU: '{{count}} on the functional unit',
        B: '{{count}} on boundaries',
      },
      title: 'What to do next',
      lead: 'Items the engine raised on your answers. Each one says why it applies to your case and, where the engine settles it, how.',
      countDecisions_one: '{{count}} decision point',
      countDecisions_other: '{{count}} decision points',
      countObligations_one: '{{count}} obligation',
      countObligations_other: '{{count}} obligations',
      familyOther: '{{count}} other',
      provenance:
        "Rule and decision wording is translated from the engine's English table. The code next to each item (IR-01, CDP-02) is the reference that does not change between languages.",
      noTensions:
        "No critical decision point between the methods was surfaced for these answers. The obligations listed below still apply.",
      allClear:
        'No methodological obligation applies to these answers, and no critical decision point was surfaced. Next step: open the Data Collection File.',
      ctaHint: 'The Data Collection File is calibrated on this configuration: it only asks for what your case needs.',
      glossary: 'Three kinds of item, named the same everywhere: obligations are practices your answers switch on; standard practices are asked of every study and listed in the Data Collection File; decision points are tensions between the methods, each with the convention the tool proposes.',
    },
    actionKind: {
      block: 'Blocking',
      obligation: 'To document',
      decision: 'To decide',
      decisionResolved: 'Convention proposed by the tool: confirm it or justify another choice',
    },
    severity: {
      HIGH: 'High',
      MEDIUM: 'Medium',
      LOW: 'Low',
    },
    action: {
      appliesToCase: "Applies to this case.",
      resolution: "How it is resolved",
      why: 'Why it applies to you',
      todo: 'What to document',
    },
    technical: {
      title: 'Technical detail (engine output)',
      lead: 'Everything the pipeline produced, for review and traceability.',
    },
    title: 'Your result',
    summary: {
      ilcdSituation: 'ILCD situation',
      lccType: 'LCC type',
      slca: 'S-LCA',
      activatedNodes: 'Activated nodes',
      l1Blocks: 'L1 blocks fired',
      obligations: 'Obligations to document',
      l3Cdps: 'L3 CDPs surfaced',
      extended: '(extended)',
    },
    blocked: {
      title: 'Pipeline blocked at L1',
      desc: 'The engine stopped at L1. No activation, L2 or L3 logic ran. Resolve the blocking constraint(s) below and re-run:',
    },
    toggleShow: 'Show reasoning',
    toggleHide: 'Hide reasoning',
    rawJson: 'Raw JSON response',
    actions: {
      adjust: 'Adjust answers',
      startFresh: "Start a new assessment",
      downloadJson: 'Download case (.json)',
      downloadReport: "Download the Word report (.docx)",
      downloadingReport: 'Generating report…',
      reportError: 'Report generation failed',
      runScenarios: 'Run scenarios',
      runningScenarios: 'Running scenarios…',
    },
    noResult: { title: 'No result yet', desc: 'Submit a questionnaire to see the engine output here.', cta: 'Open questionnaire' },
    error: { title: 'Pipeline error', back: 'Back to questionnaire' },
    saveHint: 'To keep the case on the server you need a free account; without one it stays only in this browser.',
    scenariosBox: 'Alternative scenarios defined: {{count}}. Compare them with the case:',
  },

  scenariosResult: {
    title: 'Scenario comparison',
    flowQ5Row: 'Who pays whom: {{flow}}',
    networkTitle: 'The network',
    networkSame: 'Same network as the case.',
    networkNone: 'This scenario uses the case\'s network: draw its own in the network editor of the Data Collection File to compare where the flows go.',
    networkActorAdded: 'Actor added: {{actor}}',
    networkActorRemoved: 'Actor removed: {{actor}}',
    networkActorRenamed: '{{before}} is now {{after}}',
    networkFlowRerouted: '{{flow}}: {{fromBefore}} → {{toBefore}} becomes {{fromAfter}} → {{toAfter}}',
    networkFlowDropped: '{{flow}} does not take place in this scenario',
    networkFlowOnlyHere: '{{flow}}: {{from}} → {{to}}, only in this scenario',
    networkValue: '{{flow}}, {{field}}: {{before}} → {{after}}',
    networkField_quantity_measured: 'measured quantity',
    networkField_quantity_projected: 'projected quantity',
    networkField_unit: 'unit',
    networkField_type: 'type',
    empty: 'No scenarios result yet. In the questionnaire, define one or more alternative scenarios, then click "Run scenarios" on the result page.',
    description: "The case and {{n}} alternative scenario(s), each run through the engine. Cells that differ from the case are highlighted.",
    backToResult: 'Back to single result',
    columns: {
      scenario: 'Scenario',
      ilcd: 'ILCD',
      lccType: 'LCC type',
      slca: 'S-LCA',
      activated: "Methodological nodes",
      blocks: "Blocks",
      obligations: 'Obligations to document',
      cdps: "Decision points",
    },
    baselineLabel: "The case",
    diffSuffix: '(diff)',
    overridesPlaceholder: "e.g. {\"q2\": \"B\"} or {\"q3\": {\"env\": true, \"eco\": true}}",
    overridesParseError: "The JSON of {{id}} cannot be read. Until it is fixed the configuration cannot be worked out: the scenario would run with its previous changes.",
    overridesNotAllowed: 'A scenario changes answers of the questionnaire (the ones listed under "Question", who pays whom per flow included): the flows themselves and what the engine writes cannot be changed here. To send a flow elsewhere, draw the scenario\'s own network in the network editor of the Data Collection File.',
    failed: 'This scenario could not be run, so there is nothing to compare: {{detail}}',
    whatChanges: "what changes compared with the case",
    noChange: "These answers do not change the configuration or the obligations of this case.",
    addedRules: "Obligations added",
    removedRules: "Obligations removed",
    description_one: 'The case and {{count}} alternative scenario, each run through the engine. Cells that differ from the case are highlighted.',
    description_other: 'The case and {{count}} alternative scenarios, each run through the engine. Cells that differ from the case are highlighted.',
    answersTitle: "Answers that change",
    sameAnswers: "Same answers as the case.",
    configTitle: "Configuration and obligations",
    whyTitle: "Why",
    noChangeWhy: "Each row of the configuration depends on several answers: the result page says, row by row, which ones decide it.",
    hints: {
      screening: "Still Situation A: a decision with structural effects leads to Situation B only when the market screening is documented. To test Situation B, add “{{question}}” to this scenario with the answer “{{yes}}”.",
      screeningPlain: "The way the study is modelled stays the same: a decision that changes how much a market produces counts as such only once the market check is documented. The analyst can add that answer to this scenario.",
      screeningNotAsked: "“{{question}}” counts only when the decision has structural effects, so this answer changes nothing here.",
      longStandingNotAsked: "“{{question}}” counts only when the exchanges already take place, and not in one company's report, so this answer changes nothing here.",
      policyWithoutEco: "“{{question}}” counts only with the economic dimension (LCC): add it to this scenario as well to see the effect.",
      policyOneCompany: "In one company's report the costing stays at company level whatever the answer to “{{question}}” (a T4.6 design choice).",
      needsLcaOrLcc: "“{{question}}” counts only with the environmental or the economic dimension, so this answer changes nothing here.",
      marketOneCompany: "One company's report has no reference scenario, so the reference market changes nothing here.",
    },
    nodes: {
      lead: "The practices behind the configuration, with their text in English as in the deliverables:",
      before: "In the case:",
      added_one: "{{count}} practice added",
      added_other: "{{count}} practices added",
      removed_one: "{{count}} practice removed",
      removed_other: "{{count}} practices removed",
      changed_one: "{{count}} practice worded differently",
      changed_other: "{{count}} practices worded differently",
    },
  },

  reasoning: {
    activatedNodes: 'Activated nodes ({{count}})',
    pillarConfigs: 'Pillar configurations',
    noPillarValues: 'No pillar values written.',
    l3Cdps: 'L3 critical decision points ({{count}})',
    noCdps: 'No CDPs surfaced.',
    pillarKeys: '{{count}} keys',
    resolution: 'Resolution',
    filterPlaceholder: 'Filter by node ID…',
    noMatch: 'No nodes match the filter.',
    showingFiltered: '{{shown}} of {{total}} shown',
  },

  loading: { default: 'Running pipeline…' },

  shortcuts: {
    title: 'Keyboard shortcuts',
    closeHint: 'Press {{esc}} or click outside to close.',
    items: {
      help: 'Show this shortcuts help',
      run: 'Work out the configuration',
      runContext: 'Questionnaire',
      toggleReasoning: 'Toggle reasoning panel',
      toggleReasoningContext: 'Result',
      print: 'Print result page',
      printContext: 'Result',
      esc: 'Close this dialog',
    },
  },

  preset: {
    title: "Load a published example",
    help: "Loads the answers of a published case into the questionnaire, so you can see what the tool derives from a real study.",
    loadButton: 'Load the example',
    rationaleToggle: 'Why these answers?',
    loaded: "Example loaded: {{name}}",
    examples: {
      sokka_2011: { label: "1. Sokka 2011, Kymenlaakso (FI, pulp & paper)", description: "Six-actor IES, ENV-only LCA, RS3 improvement scenario." },
      hashimoto_2010: { label: "2. Hashimoto 2010, Kawasaki (JP, cement)", description: "Eco-park network with current + future scenarios." },
      daddi_2017: { label: "3. Daddi 2017, Santa Croce tannery (IT)", description: "Cluster of 6 municipalities + WWT, S3a/S3b water reuse." },
      paulu_2022: { label: "4. Paulu 2022, Czech industry-wide (CZ, policy)", description: "National policy assessment, EU PEF + academic publication." },
      arce_bastias_2023: { label: "5. Arce Bastias 2023, Mendoza (AR, plastics)", description: "3-entity network, ex-post, three allocation methods tested." },
      wiktor_2018: { label: "6. Wiktor 2018, VA Syd Malmö (SE, wastewater)", description: "13 scenarios (1 baseline + 12 design alternatives)." },
      leiva_2025_escombreras: { label: "7a. Leiva 2025 Escombreras, KNO3 optimisation (ES)", description: "Single-site exchange QSr + neighbours, ECO-only." },
      leiva_2025_frovi: { label: "7b. Leiva 2025 Frövi, paper mill + greenhouse (SE)", description: "Multi-actor eco-park with WA3RM facilitator, CCU at TRL 7-8." },
      danielsson_2018: { label: "8. Danielsson 2018, Kalundborg (DK, 8-member)", description: "Iconic IS network, public report (Q4 = B)." },
      kerdlap_2024: { label: "9. Kerdlap 2022, fictional urban agri-food", description: "Demonstrative 5-entity network in design phase (doi:10.1007/s11367-022-02024-1)." },
      subramanian_2021: { label: "10. Subramanian 2021, The Plant Chicago (USA)", description: "Multi-tenant building, full LCSA (ENV+ECO+SOC)." },
      zhu_2013: { label: "11. Zhu 2013, generic 2-firm exchange (NL)", description: "Design-phase, 19 scenarios." },
      briassoulis_2023: { label: "12. Briassoulis 2023, bio-polymers framework (EU)", description: "Industry-wide propositional framework, full LCSA + TEA." },
    },
  },

  toast: {
    region: 'Notifications',
    dismiss: 'Dismiss notification',
    pipelineCompleted: "Configuration ready",
    pipelineError: 'Pipeline error: {{detail}}',
    scenariosCompleted: '{{n}} scenarios run',
    scenariosError: 'Scenarios run failed: {{detail}}',
  },

  language: {
    label: 'Language',
    en: 'English',
    it: 'Italiano',
    fr: 'Français',
    de: 'Deutsch',
    es: 'Español',
  },

  auth: {
    sessionExpired: "Your session has expired: sign in again. The case stays in this browser.",
    title: 'Sign in',
    subtitle:
      'An account is needed to save cases on the server and to share them. A saved case is read only by people who have its link, and only after you share it.',
    tabLogin: 'Sign in',
    tabRegister: 'Create account',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    passwordHelp: 'At least 8 characters.',
    privacyLink: 'Read how your data are handled',
    acceptTerms: "I have read the <privacy>privacy notice</privacy> and accept the <terms>terms of use</terms>.",
    submitLogin: 'Sign in',
    submitRegister: 'Create account',
    submitting: 'Submitting…',
    skipLink: 'Continue without signing in',
    signIn: 'Sign in',
    logout: 'Sign out',
    errors: {
      registrationClosed: 'Registration is closed on this instance. Ask the administrator for an account.',
      emailTaken: 'An account with this email already exists. Try signing in.',
      invalidCredentials: 'Wrong email or password.',
      invalidEmail: 'This email address is not valid: check the part after the @ (e.g. name@company.com).',
      invalidInput: 'Check the email and the password (at least 8 characters).',
      termsRequired: "To create an account, tick the box to accept the terms of use and the privacy notice.",
      tooManyAttempts_one: "Too many attempts from this connection. Wait {{count}} minute and try again.",
      tooManyAttempts_other: "Too many attempts from this connection. Wait {{count}} minutes and try again.",
      tooManyAttemptsNoWait: "Too many attempts from this connection. Wait a few minutes and try again.",
    },
    termsGate: {
      title: "Terms of use and privacy notice",
      body: "To go on using your account, read the <privacy>privacy notice</privacy> and the <terms>terms of use</terms> and accept them. Your saved cases are not changed.",
      accept: "I accept",
      accepting: "Saving…",
      signOut: "Sign out",
      failed: "Your acceptance could not be recorded. Try again.",
    },
    roles: {
      admin: 'administrator',
      analyst: 'account',
    },
  },

  compliance: {
    status: {
      ok: "yes",
      no: "not declared",
      pending: "pending",
      na: "not applicable",
    },
  },
  stakeholder: {
    noCaseReader: "No case is open: look at an example case to see what these views show.",
    seeExample: "See an example",
    audience: {
      industry: {
        whatYouSee:
          "What this page tells you today: which methodology the assessment will follow, and therefore which data you will be asked for. The data request itself is the Data Collection File.",
      },
      community: {
        whatYouSee:
          "What this page tells you today: which flows the companies exchange, and whether this study examines social effects at all.",
      },
      authority: {
        whatYouSee:
          "What this page tells you today: how the assessment is framed, which compliance signals the case declares, and how concentrated the key interactions are.",
        scope: "How concentrated the key interactions are: {{scope}}",
      },
      'end-user': {
        whatYouSee:
          "What this page tells you today: which materials this symbiosis puts back into use, and whether environmental and social effects are examined.",
        productCaveat:
          "This assessment describes the exchange between the companies, not the final product you buy: the tool does not ask what the product is.",
      },
    },
    noVerdict: "No case is open. Answer the questionnaire or load a saved case to see this view.",
    notAssessed: {
      environmental: 'This study does not assess environmental impacts: the environmental dimension was switched off when the case was set up.',
      social: "This study does not assess social impacts: the social dimension was switched off when the case was set up. Ask the analyst to turn it on if workers or the local community are part of the question.",
      economic: "This study does not assess costs: the economic dimension was switched off when the case was set up.",
    },
    flowsLine_one: "{{count}} flow exchanged: {{names}}.",
    flowsLine_other: "{{count}} flows exchanged: {{names}}.",
    navLink: 'Stakeholder report',
    title: 'Stakeholder report',
    subtitle:
      'Multi-stakeholder view of the case. Switch tabs to see the information tailored for each audience along the bio-based value chain.',
    openButton: "See the views by audience",
    backToResult: 'Back to result',
    openDcf: 'Open Data Collection File',
    loadingScoring: 'Loading scoring data…',
    tabs: {
      industry: 'Industry',
      community: 'Community',
      authority: 'Local authority',
      'end-user': 'End user',
    },
    framing: {
      industry:
        'Full technical view of the methodological configuration. The figures (emissions, costs) are not produced here: whoever carries out the study calculates them from the Data Collection File; this version of the tool cannot load them into the case yet.',
      community:
        'How the effects on the area and on the people near the plants will be studied: transport, local air, water and soil, what is spread on fields, whether residents are heard. There are no results yet.',
      authority:
        'How the assessment is framed: costs, shared assets, reference scenario, public claims, time horizon, social effects.',
      'end-user':
        'What this case is about and what will be assessed. There are no results yet.',
    },
    verdictTitle: 'Methodological configuration',
    configTitle: 'What this study is set up to look at',
    labels: {
      ilcd: 'ILCD Situation',
      lcc: 'LCC type',
      slca: 'S-LCA activation',
    },
    scoringTitle: 'Results',
    scoringPendingBody:
      'This tool does not calculate the environmental, cost or social figures. Whoever carries out the study calculates them outside the tool; this version has no page to load them into the case yet.',
    scoringEmpty: 'No indicators relevant for this stakeholder.',
    indicatorPending: 'pending',
    engineDetailsTitle: 'What the analyst will document for you',
    obligations_one: "{{count}} obligation to document",
    obligations_other: "{{count}} obligations to document",
    cdpFlagsCount_one: '{{count}} decision point the analyst must settle',
    cdpFlagsCount_other: '{{count}} decision points the analyst must settle',
    complianceTitle: 'Compliance signals',
  },

  aggregate: {
    navLink: 'Cases dashboard',
    title: 'Dashboard of the saved cases',
    subtitle:
      'How the cases saved in this tool are spread across situations, costing types, sectors and concentration of the interactions. It counts every saved case, shared or not, from every country; the country pages below count only the shared ones.',
    openButton: 'Open the cases dashboard',
    backToCases: 'Back to cases',
    loading: 'Loading aggregate data…',
    errorTitle: 'Could not load aggregate data',
    errorNoData: 'No data returned by the server.',
    totalLabel: 'Total saved cases',
    noData: '(no data)',
    tableKey: 'Value',
    tableCount: 'Count',
    breakdownTitle: {
      byLccType: 'By costing type',
      bySector: 'By sector',
      byScope: 'By concentration of the interactions',
      byIlcd: 'By ILCD situation',
    },
    mostCommon: 'Most common',
    mostCommonGiven: 'Most common, cases without a value left out',
    noneTop: 'No case states one',
    noneKey: 'not answered',
    noCosting: 'no costing',
    noLca: 'no environmental assessment (costing only)',
    noSector: 'no sector stated',
    noneLine_one: '{{count}} case not counted above: {{label}}.',
    noneLine_other: '{{count}} cases not counted above: {{label}}.',
    hint: {
      byIlcd: "How the environmental assessment is modelled: A, a choice whose effects stay within the plants; B, a choice that changes what a market produces; C1, documenting an existing network; C2, one company's report without credits for its exchanges.",
      byLccType: "Which cost views the study combines: the conventional LCC (C-LCC, each company's own cash flows), the environmental LCC (E-LCC, the value chain on the boundary of the LCA) and the societal LCC (S-LCC, the costs for society).",
      bySector: 'The sector of the case and the sector of each exchanged flow. A case counts once for each sector it names, so the counts can add up to more than the cases.',
      byScope: 'Where the key interactions between the companies take place: one site, one region, or across regions.',
    },
    countries: {
      title: 'Country pages',
      lead: 'Each country has a public page with the shared cases that have at least one company there. A case appears on it once its author has shared it and has drawn its network in the Data Collection File, with the country of each company.',
      empty: 'No shared case has a company with a country yet, so no country page lists a case.',
      link_one: '{{country}}: {{count}} case',
      link_other: '{{country}}: {{count}} cases',
    },
  },

  obligations: {
    empty: "Nothing to document for this case.",
    lead:
      "{{total}} items to document for this case: the {{rules}} obligations triggered by your answers (the ones counted on the result page) and {{mandates}} practices the method asks of every study like this one. Each one is a commitment to document in the LCSA report.",
    because: "Applies because:",
    notApplicable: "Does not apply here, because that method is switched off in Q3: {{fields}}.",
    origin: {
      mandate: 'Required by the method',
      rule: 'Required between the methods',
    },
  },
  dcf: {
    viewer: {
      notActive: "This section is not active for this case.",
      nodeId: "Code",
      method: "Method",
      statement: "Statement (deliverable text, English)",
      seeAbove: "See the diagram above.",
      fieldsCount_one: "({{count}} field)",
      fieldsCount_other: "({{count}} fields)",
      colField: "Field",
      colRequired: "Required",
      colValues: "Possible values",
      colWhy: "Why it is asked",
      always: "always",
      whoCompanies: 'Filled in by the companies\' staff',
      whoAnalyst: 'Decided by the analyst who carries out the study',
      whoBoth: 'Answered by the companies, decided by the analyst who carries out the study',
      forAnalyst: 'for the analyst',
    },
    diagram: { whoGives: "Who gives it?\n({{flow}})", whoReceives: "Who receives it?\n({{flow}})" },
    noCase: { title: 'No case yet', desc: 'The Data Collection File is built from your assessment: answer the questionnaire first (or open a saved case), then come back here.', cta: 'Open questionnaire' },
    derivedField: "engine-filled",
    obligationsTitle: "Methodological choices to document",
    navLink: 'Data Collection',
    title: 'Data Collection File',
    subtitle:
      'Calibrated on the derived configuration. Download the Excel to collect, with the partners, the data on the exchanges and on each actor\'s reference; the process inventory of each plant is collected separately.',
    loading: 'Composing the Data Collection File…',
    errorTitle: 'Could not generate Data Collection File',
    errorNoPayload: 'No payload returned by the server.',
    backToResult: 'Back to result',
    networkTitle: 'Network diagram',
    downloadXlsx: 'Download Excel (.xlsx)',
    downloadingXlsx: 'Preparing Excel…',
    downloadDocx: 'Download companion document (.docx)',
    downloadingDocx: 'Preparing document…',
    downloadError: 'Download failed',
    footerNote:
      'The Data Collection File describes the exchanges, not the processes: fill the empty rows offline (or distribute them to the partners) and return the file to the analyst leading the study, who collects the plant inventories with the LCA and costing software.',
    openButton: 'Open Data Collection File',
    tabOverview: 'Overview',
    tabNetworkBuilder: 'Network builder',
    socialDeferred: 'Social inventory is not collected in this file: it follows D4.3 with its own instruments (questionnaires, interviews per stakeholder group).',
    guidedIntro: 'Here you see the questions the Excel file will ask the companies. You do not have to fill them in now: download the file and pass it on.',
    unsavedCase: 'The network you draw goes into the files, but for now it is kept only in this browser: save the case (an account is needed) to keep it on the server.',
    unsavedNetwork: 'The network has unsaved changes: save the network to include them in the files.',
    filesNote: 'Excel: the workbook the companies fill in (open it with Excel or LibreOffice, better on a computer). Word: the companion document that explains it.',
    saveBeforeDownloadFailed: "The network could not be saved, so the files were not made: they would carry the old network. Open the network editor, fix what it points out and download again.",
    sending: {
      title: "Before you send the files",
      intro: "What you write here goes on the cover and in the instructions of the Excel and the Word, so the companies know by when and to whom to send their data.",
      returnBy: "Return by",
      contact: "Who receives the filled-in files",
      contactPlaceholder: "Name and e-mail",
      contactHint: "The person who carries out the study: the companies send their data, costs included, to this address.",
      contactFallback: "Left empty, the files use the contact of the shared report: {{contact}}. Change it if that person does not carry out the study.",
      version: "Version",
      noDate: "Without a date the files give no deadline.",
      noContact: "Without a contact the files say to send the data back to whoever sent them.",
    },
    savedDiverged: 'These files follow the saved version of the case. Save your changes on the result page to download files that match this page.',
    changes: 'Since the saved version: {{removed}} choices to document no longer apply, {{added}} added.',
    changesFieldsGone: 'Fields no longer asked: {{fields}}. The values entered are kept but not exported.',
    changesFieldsNew: 'Fields now asked: {{fields}}.',
    changesNone: "The questions to the companies are the same as in the saved version; the methodological choices written in the files still follow the saved version.",
    goSaveChanges: 'Go to the result to save the changes',
  },

  flowControls: {
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fitView: 'Fit the whole network',
    lock: 'Lock the diagram',
    unlock: 'Unlock the diagram',
  },
  networkDiagram: {
    counts: '{{actors}} actors · {{flows}} flows',
    actors_one: '{{count}} actor',
    actors_other: '{{count}} actors',
    flows_one: '{{count}} flow',
    flows_other: '{{count}} flows',
    inactive: 'The network diagram is not part of this case\'s configuration.',
    placeholder:
      'Preview only: this is a placeholder built from the flows declared in the questionnaire. Draw the real network in the Network builder tab and it appears here, in the Excel and in the report.',
  },

  networkBuilder: {
    loadExample: 'Load example',
    exampleReplaceConfirm: "This replaces the network on the canvas with the example. The network saved for this case stays on the server until you press “Save network”: “{{button}}” brings it back. Continue?",
    whyAsked: 'Asked because:',
    hint: {
      step1: 'Add one actor per participant in the symbiosis: a plant, a utility, a municipality.',
      step2: 'Click a flow in the list below the canvas, then drag from the bottom dot of the actor that gives it to the top dot of the actor that receives it: that arrow is a row of the Flow Matrix. To move an arrow already drawn, click it and change its origin or destination actor in the side panel.',
      step3: 'Select a node or an arrow and fill its fields in the side panel. Only the fields your configuration needs are shown.',
      dismiss: 'Got it',
    },
    empty: {
      title: 'Nothing drawn yet',
      body: 'Add your first actor, or load a worked example with three actors and two flows to see how a network is put together.',
    },
    example: {
      producer: 'Producer plant',
      consumer: 'Receiving plant',
      facilitator: 'Industrial park operator',
      flow: 'Example flow',
    },
    title: 'Network builder',
    subtitle:
      'Draw the symbiosis network: every node is an actor, every arrow a row of the Flow Matrix. What you draw here is what the Excel and the report will carry.',
    addActor: 'Add actor',
    actor: 'Actor',
    noRole: 'role not set',
    save: 'Save network',
    saving: 'Saving…',
    synced: 'Saved on the server',
    unsavedChanges: 'Unsaved changes',
    unsavedCase: 'Local draft: save the case to sync',
    saveCaseFirst:
      'This case is not saved on the server yet: the network you draw is kept only in this browser, and the files you download carry it. Save the case from the result page (an account is needed) to keep it on the server.',
    missingRequired_one: '{{count}} required field still empty',
    missingRequired_other: '{{count}} required fields still empty',
    whichFlow: 'Which flow is this arrow?',
    allDrawn: 'All the flows of the questionnaire are drawn. To add one, add it to the flows table of the questionnaire and work out the configuration again. To move an arrow already drawn, click it and change its origin or destination actor in the side panel.',
    sameActor: 'An arrow goes from one actor to another: origin and destination must be different actors.',
    armed: 'Next arrow: "{{name}}". Drag from the bottom dot of the actor that gives it to the top dot of the actor that receives it, or pick the two actors in the panel.',
    drawnTitle: 'Flows drawn',
    strayTitle: 'Not in the questionnaire',
    strayHint: 'The configuration does not cover these flows. Add them to the flows table of the questionnaire, or remove them.',
    fromQuestionnaire: 'Name and "who pays whom" are set in the questionnaire: change them there and work out the configuration again.',
    notInQuestionnaire: 'Not in the questionnaire: the configuration does not cover this flow. Add it there and remove this arrow.',
    reverse: 'Reverse direction',
    unwire: 'Take the arrow off the canvas',
    confirmRemoveFlow: 'Remove "{{name}}" and the values entered for it?',
    confirmRemoveActor: 'Remove "{{name}}"?',
    confirmRemoveActorFlows_one: 'Remove "{{name}}"? Its {{count}} arrow goes back to the flows not yet drawn, with its values.',
    confirmRemoveActorFlows_other: 'Remove "{{name}}"? Its {{count}} arrows go back to the flows not yet drawn, with their values.',
    panelActor: 'Actor',
    panelFlow: 'Flow',
    scenarioPick: 'Network of',
    scenarioCase: 'The case',
    scenarioOrphan: '{{id}} (no longer in the questionnaire)',
    scenarioReadThrough: 'This scenario uses the case\'s network. Change something (an actor, where a flow goes, a quantity) to give it its own: the case\'s network stays as it is.',
    scenarioOwn: 'This scenario has its own network: changes here do not touch the case\'s, and changes to the case\'s do not carry over. Classification and substitution belong to the case. Who pays whom for a flow is changed in the scenario\'s answers (Who pays whom, per flow).',
    scenarioDrop: 'Use the case\'s network again',
    scenarioDropConfirm: 'Drop this scenario\'s own network? It will use the case\'s network again.',
    arrange: 'Arrange automatically',
    arrangeConfirm: 'Arrange the diagram by flow direction? It replaces the positions you set by hand.',
    panelClassification: 'Classification and substitution (the analyst decides)',
    classificationNote: 'Legal and economic tests of this flow and, if it replaces a product, what it replaces. The same columns are in the Excel file.',
    signInToSave: 'Sign in with the account that saved this case to save the network.',
    missingGoTo: 'Go to the first empty required field',
    givesReceives: 'gives {{gives}} · receives {{receives}}',
    selectHint: 'Select an actor or a flow to edit its fields.',
    removeRow: 'Remove',
    unwiredTitle: 'Flows not yet drawn',
    unwiredHint: 'These flows come from the questionnaire. Click one, then connect the actor that gives it to the one that receives it, or click it and pick the two actors in the panel (the way to do it on a phone).',
    roles: {
      partner: 'partner',
      producer: 'producer',
      consumer: 'consumer',
      facilitator: 'facilitator',
      regulator: 'regulator',
      intermediary: 'intermediary',
    },
    exampleReplaceConfirmLocal: "This replaces the network on the canvas with the example. Continue?",
    discard: "Discard unsaved changes",
    discardConfirm: "Discard the changes not saved and bring back the network saved for this case?",
    countryInvalid: "Use the two-letter ISO code of the country, e.g. CZ.",
    countryBlocksSave: "A country is not a two-letter ISO code ({{actors}}): fix it to save the network.",
  },

  discard: {
    savedCase: "The changes to “{{name}}” not saved yet will be lost; the saved copy stays in My cases.",
    notSaved: "What you are working on is not saved and will be lost: the answers, and the network if you drew one. To keep it, save the case from the result page first.",
    newAssessment: {
      lead: "Start a new assessment?",
      button: "Start a new assessment",
    },
    signOut: {
      lead: "Signing out empties this browser's case and network, so the next person does not find them.",
      button: "Sign out",
    },
    loadCase: {
      lead: "Opening this case replaces the answers you are working on.",
      button: "Open the case",
    },
    loadExample: {
      lead: "Loading this example replaces the answers you are working on.",
      button: "Load the example",
    },
  },

  notFound: {
    title: "Page not found",
    body: "This page does not exist: the link may be incomplete or out of date.",
    home: "Go to the Home page",
    cases: "My cases",
  },

  cases: {
    signInToSave: 'Saving a case on the server needs an account. Sign in or register here; your draft stays in this browser. A saved case is public only if you share it.',
    signInToList: "Your saved cases appear here once you sign in. Shared reports open from the link you received.",
    publicLink: "Public link",
    navLink: 'My cases',
    title: 'My cases',
    intro: 'Cases saved on the server. "Open" shows the case (its result, once worked out); "Adjust answers" opens its questionnaire, and "Save changes" on the result stores what you change. Delete removes a case permanently.',
    empty: "No saved cases yet. Save one from the result page.",
    columns: {
      name: 'Name',
      situation: 'ILCD situation',
      updated: 'Updated',
    },
    loadButton: 'Open',
    editButton: 'Adjust answers',
    deleteButton: 'Delete',
    confirmDelete: "Delete “{{name}}” from My cases? This cannot be undone.",
    saveButton: 'Save case',
    saveAsButton: 'Save as new…',
    saveTitle: 'Save case',
    namePlaceholder: 'My case name',
    saveDialog: 'Save the current case to the server. Pick a name to identify it later.',
    saving: 'Saving…',
    saveError: 'Save failed: {{detail}}',
    saveSuccess: 'Saved as "{{name}}"',
    loadError: 'Load failed: {{detail}}',
    deleteError: 'Delete failed: {{detail}}',
    saveFirstButton: 'Save the case…',
    saveChanges: 'Save changes',
    saveChangesConfirm: 'Overwrite the saved case "{{name}}" with this configuration? The network drawn for it stays.',
    saveChangesSuccess: 'Changes saved in "{{name}}"',
    saveChangesForbidden: 'You can only update your own cases: save it as a new case.',
    saveAsDialog: 'Save as a new case. The network drawn for "{{name}}" is copied with it. Pick a name for the new case.',
    networkNotCopied: 'The case is saved, but the network could not be copied: open the Data Collection File and save the network.',
    sharedYes: 'Shared: public link on',
    sharedNo: 'Private',
    confirmDeleteShared: "The public link shared for it will stop working.",
    confirmDeleteOpen: "It is the case open now: its answers stay in this browser as a case not saved yet.",
    deletedOpen: "The case “{{name}}” was deleted from My cases. Its answers are still in this browser: save them again with “{{button}}” to keep working on them.",
  },

  // Terms of use (TermsPage): a draft for legal review, like `privacy`. TERMS_VERSION in
  // backend/app/auth/terms.py is the date in `updated`; a backend test keeps them equal.
  terms: {
    "title": "Terms of use",
    "draft": "DRAFT for legal review, not yet the terms of use of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft, 2026-12-03.",
    "languageNote": "",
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
          "You can download your data and delete your account at any time from \"[My account](/account)\". The [privacy notice](/privacy) says what is deleted and what is kept."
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

export default en
export type Locale = typeof en
