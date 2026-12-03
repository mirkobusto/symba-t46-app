// Français. Termes méthodologiques LCA/LCC/S-LCA + sigles ILCD/PEF/CSRD/MFCA
// /CBA/TEA conservés (normatifs).

import type { Locale } from './en'

const fr: Locale = {
  common: {
    serverUnreachable: "le serveur est injoignable ; vérifiez la connexion et réessayez",
    actions: 'Actions',
    run: 'Exécuter',
    reset: 'Réinitialiser',
    close: 'Fermer',
    pageLoading: 'Chargement…',
    add: 'Ajouter',
    remove: 'Supprimer',
    cancel: 'Annuler',
    confirm: 'Continuer',
    save: 'Enregistrer',
    notSet: '(non défini)',
    optional: 'optionnel',
    skip: '(passer)',
    required: 'Requis',
    examplesAndContext: 'Exemples et contexte',
    methodologicalNote: 'Note méthodologique complète',
    yes: 'oui',
    no: 'non',
  },

  // Funding acknowledgement, worded as on the SYMBA website footer.
  eu: {
    emblemAlt: 'Financé par l\'Union européenne',
    fundingStatement: 'Financé par l\'Union européenne au titre de la convention de subvention N. 101135562.',
    disclaimer:
      'Les opinions exprimées ne sont toutefois que celles du ou des auteurs et ne reflètent pas nécessairement celles de l\'Union européenne. Ni l\'Union européenne ni l\'Agence exécutive européenne pour la recherche ne peuvent en être tenues responsables.',
  },

  footer: {
    logoAlt: 'Symba Project',
    logoTitle: 'Aller au site du projet SYMBA',
    toolLine: 'Système de suivi et de reporting · Tâche T4.6',
    followUs: 'Suivez-nous',
    projectInfo: 'Informations sur le projet',
    projectWebsite: 'Site du projet',
    publicDeliverables: 'Livrables publics',
    copyright: 'Copyright © {{year}} Symba Project, tous droits réservés.',
    privacy: 'Politique de confidentialité',
    cookies: 'Stockage dans le navigateur',
    terms: "Conditions d'utilisation",
  },

  siteHeader: {
    logoAlt: 'Symba Project',
    logoTitle: 'Aller au site du projet SYMBA',
    navLabel: 'Site du projet SYMBA',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    backToSite: 'Site du projet',
    tool: 'Outil de suivi',
    phoneGroup: 'Site du projet SYMBA (en anglais)',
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
    skipToMain: 'Aller au contenu principal',
    brand: 'SYMBA T4.6',
    brandTag: 'Système de suivi et de reporting pour la symbiose industrielle',
    about: 'À propos',
    footer: 'SYMBA T4.6 · Système de suivi et de reporting · MVP',
    shortcutsHint: 'Appuyez sur {{key}} pour les raccourcis',
  },

  share: {
    buttonLabel: "Partager le lien public", title: 'Partager ce rapport',
    lead: 'Envoyez l\'une de ces adresses à une partie prenante. Même cas, présenté différemment pour chaque public ; aucune connexion n\'est nécessaire pour l\'ouvrir. Pour une étiquette de produit, partagez le lien Utilisateur final.',
    close: 'Fermer', done: 'Terminé', copy: 'Copier', copied: 'Copié ✓',
    copyFailed: 'Copie impossible : copiez l\'adresse manuellement.',
    saveFirstTitle: 'Enregistrez d\'abord le cas',
    saveFirstBody: "Pour partager, le cas doit être enregistré sur le serveur, et l'enregistrement demande un compte. Connectez-vous, enregistrez le cas avec « {{button}} », puis rouvrez cette fenêtre.",
    audience: { industry: '🏭 Industrie', community: '🌳 Communauté', authority: '🏛 Autorité locale', enduser: '👤 Utilisateur' },
    publicToggle: 'Rendre ce rapport lisible par toute personne qui a le lien',
    preparedByLabel: 'Préparé par (affiché sur le rapport)',
    contactLabel: 'Contact pour les questions sur ce cas (facultatif)',
    contactHint: "Les entreprises renvoient aussi le Data Collection File rempli à cette adresse : indiquez la personne qui réalise l'étude.",
    saveSharing: 'Enregistrer le nom et le contact',
    notSharedBody: 'Le rapport n\'est pas public : vous seul pouvez ouvrir ce cas. Activez le partage pour obtenir les liens.',
    sharedBody: "Le rapport est public : toute personne qui a l'un de ces liens peut le lire. Il montre les échanges avec les noms que vous leur avez donnés et les pays des entreprises de votre réseau ; il ne montre ni les noms des entreprises, ni les notes et les quantités des flux.",
    countryPage: "Un cas partagé apparaît aussi sur la page publique de chaque pays où se trouve l'une de ses entreprises, une fois que vous avez dessiné le réseau dans le Data Collection File avec le pays de chaque entreprise.",
    signInButton: 'Se connecter pour enregistrer et partager',
    saveFirstBodySignedIn: "Pour partager, le cas doit être enregistré sur le serveur. Enregistrez-le d'abord avec « {{button}} » sur la page de résultat, puis rouvrez cette fenêtre.",
  },

  reader: {
    thisCaseOnly: "Cette page ne vaut que pour ce cas ; un autre projet se configure à partir de ses propres réponses.",
    whoIsBehind: "Qui est derrière SYMBA ?",
    countries: "Où sont les installations : {{countries}}",
    flowsAsNamed: "Les échanges, avec les noms donnés par la personne qui a préparé le cas :",
    whatYouCanDoEndUser: "Cette étude est encore en préparation. Pour savoir ce qu'elle signifie pour le produit que vous avez acheté, demandez à qui a mis ce lien dessus ; pour l'étude elle-même, écrivez à la personne qui l'a préparée : {{contact}}. Les résultats, une fois chargés, apparaîtront sur cette même page, au même lien.",
    tagline: 'Rapport public',
    // plain titles for the public views (decided by Fable, UX round 2026-11-03)
    verdict: {
      A: { title: 'Un échange trop petit pour changer l\'économie dans son ensemble, évalué avec des données moyennes', body: 'L\'échange est petit par rapport à l\'économie dans son ensemble : l\'étude décrit ce qu\'il remplace avec des données moyennes de marché (le mix électrique national, la matière vierge moyenne). Cela ne dit rien de l\'ampleur de ses effets sur les installations ou sur le territoire : c\'est ce que l\'étude mesurera.' },
      B: { title: 'Une décision à grande échelle, évaluée avec les changements de marché qu\'elle provoque', body: 'La décision est assez grande pour changer ce que l\'économie construit ou ferme : l\'étude modélise ces changements au lieu d\'utiliser des données moyennes.' },
      C1: { title: 'Un réseau existant, décrit tel qu\'il fonctionne', body: 'Aucune décision n\'est prise : l\'étude documente ce que le réseau apporte déjà, par rapport à ce que chaque entreprise ferait sans lui.' },
      C2: { title: 'Les comptes d\'une seule entreprise', body: 'L\'étude rapporte la part des charges d\'une seule entreprise, sans crédit pour ce que ses échanges font économiser ailleurs.' },
    },
    labelLine: 'Ce lien vient d\'une étiquette de produit ? Cette page décrit comment les échanges entre les entreprises seront étudiés. Elle ne dit encore rien du produit que vous avez acheté.',
    loading: 'Chargement du rapport…',
    notFoundTitle: 'Rapport introuvable',
    notFoundBody: "Ce rapport n'est pas disponible : le lien est peut-être incomplet, ou la personne qui l'a partagé a cessé de le partager. Demandez à la personne qui vous l'a envoyé.",
    aboutLink: 'Découvrir SYMBA',
    eyebrow: 'Rapport partagé · {{name}}',
    summaryTitle: "Comment l'évaluation sera menée",
    scoringTitle: "Résultats",
    complianceTitle: 'Signaux de conformité',
    whatTitle: "Ce qu'est cette page",
    whatBody: "Comment ce cas de symbiose industrielle doit être évalué : quels choix de méthode s'appliquent et quelles données collecter. Elle ne contient pas encore de résultats (ni émissions, ni coûts, ni données sociales) et n'est la certification d'aucune entreprise ni d'aucun produit. Les chiffres sont calculés à part par qui réalise l'étude.",
    caseTitle: "Le cas",
    running: { yes: "Ces échanges ont déjà lieu.", no: "Ces échanges sont prévus ou viennent de commencer." },
    market: "Marché de référence : {{market}}",
    updated: "Enregistré le {{date}}",
    methodEyebrow: "Comment il sera évalué",
    sectorTag: "Secteur : {{sector}}",
    scaleTag: "Interactions : {{scale}}",
    compliance: {
      review: { name: "Revue indépendante de l'étude", panel: "Prévue : un panel d'au moins trois experts indépendants revoit l'étude avant toute affirmation publique (ISO 14044).", journal: "Prévue : l'étude passe la relecture par les pairs d'une revue scientifique.", none: "Non prévue dans cette étude. Le rapport technique complet reste disponible si une revue est demandée.", badge: { panel: "panel de trois experts ou plus", journal: "relecture par les pairs d'une revue", none: "non prévue dans cette étude" } },
      pef: { name: "Empreinte environnementale de produit UE (PEF)", desc: "L'étude suit la méthode européenne d'empreinte, y compris la Circular Footprint Formula.", descC2: "Non applicable : les comptes d'une seule entreprise utilisent l'allocation, pas la Circular Footprint Formula (ILCD C2).", descB: 'Exécutée comme analyse de sensibilité : la Situation B est modélisée de façon conséquentielle.' },
      public: { name: 'Affirmation comparative divulguée au public', desc: "Affirmer publiquement qu'un produit est meilleur ou équivalent à un autre exige un panel de revue ISO." },
      dnsh: { name: "Taxonomie UE « ne pas causer de préjudice important » (DNSH)", desc: "Un contrôle distinct pour les financements liés à la taxonomie (art. 17) ; cet outil ne le réalise pas." },
      slcc: { name: 'Conçu pour une décision publique (LCC sociétal)', yes: 'Oui : le calcul des coûts inclut la lecture de la société qu\'exige une décision publique (taxes et subventions corrigées, effets environnementaux valorisés ; D4.2 §2.3).', no: 'Non : le calcul des coûts reste au niveau de l\'entreprise et de la chaîne de valeur. Si un organisme public doit décider de ce cas, demandez à l\'analyste de configurer l\'étude pour un objectif public.', c2: 'Sans objet : les comptes d\'une seule entreprise sont calculés au niveau de l\'entreprise seulement.', off: 'Non évalué : l\'étude n\'a pas de dimension économique.', undeclared: "Non déclaré : l'étude ne dit pas si un organisme public doit décider sur elle. Demandez à l'analyste." },
      notPlanned: "non prévue dans cette étude",
      notAssessed: "non évaluée par cet outil",
    },
    audience: {
      choose: "Qui êtes-vous ? Choisissez votre vue : les faits sont les mêmes dans les quatre.",
      showingFor: 'Vue pour : {{name}}',
      industry: { short: '🏭 Industrie', name: 'Industrie', title: 'Vue opérateur', body: 'Vue technique de la configuration méthodologique, pour les entreprises qui font fonctionner la symbiose.' },
      community: { short: '🌳 Communauté', name: 'Communauté', title: 'Vue impact local', body: 'Comment seront étudiés les effets sur la zone et sur les personnes proches des installations : transports, air, eau et sol locaux, ce qui est épandu sur les champs, si les habitants sont entendus. Il n\'y a pas encore de résultats.' },
      authority: { short: '🏛 Autorité', name: 'Autorité locale', title: 'Vue réglementaire', body: "Comment l'évaluation est cadrée : coûts, biens partagés, scénario de référence, affirmations publiques, horizon, effets sociaux." },
      enduser: { short: '👤 Utilisateur', name: 'Utilisateur final', title: 'Résumé', body: "De quoi parle ce cas et ce qui sera évalué. Il n'y a pas encore de résultats." },
    },
    note: "Chaque onglet montre le même cas sous un angle différent ; les faits sont les mêmes dans les quatre.",
    about: {
      isTitle: "Qu'est-ce que la symbiose industrielle ?",
      isBody: "Quand les restes d'une entreprise (lactosérum, sciure, chaleur, eau) deviennent la matière première d'une autre au lieu d'être jetés.",
      eyebrow: 'À propos de SYMBA T4.6',
      title: 'Rapports publics · en bref',
      lead:
        "Quelqu'un a partagé un cas avec vous.",
      whoTitle: 'Qui est derrière ?',
      whoBody: "SYMBA est un projet de recherche financé par l'Union européenne (Horizon Europe, convention de subvention 101135562) qui développe des outils ouverts pour la symbiose industrielle dans l'industrie biosourcée. Cet outil a été développé par ENCO, avec CIRCE et CET ; il n'appartient à aucune des entreprises dont il décrit les cas.",
      whatTitle: 'Qu\'est-ce qu\'un rapport ?',
      whatBody: "Un rapport partagé décrit comment un cas de symbiose industrielle doit être évalué : quels échanges entre entreprises il couvre et quels choix de méthode s'appliquent à son évaluation environnementale, économique et sociale. Les quatre onglets racontent le même cas à quatre types de lecteurs.",
      whereTitle: 'Où en savoir plus ?',
      whereBody: 'Visitez le site du projet',
      enterTool: 'Entrer dans l\'outil',
      backToReport: "Retour au rapport",
    },
    region: {
      unknownTitle: "Code pays inconnu",
      unknownBody: "« {{code}} » n'est pas un code de pays. L'adresse se termine par le code à deux lettres d'un pays, par exemple /r/region/FR.",
      empty: "Aucun cas partagé n'a encore d'entreprise dans ce pays.",
      eyebrow: "Page du pays · {{code}}",
      title: "{{country}} : cas partagés",
      lead: "Cas de symbiose industrielle partagés qui ont au moins une entreprise dans ce pays.",
      howTitle: "Ce qui est compté",
      how: "Un cas est compté ici quand son auteur l'a partagé et a dessiné son réseau dans le Data Collection File, en indiquant le pays de chaque entreprise. Un cas non partagé, ou dont le réseau n'est pas dessiné, n'apparaît pas : cette page peut donc montrer moins de cas qu'il n'en existe. Un cas qui a des entreprises dans plusieurs pays apparaît sur la page de chacun.",
      casesTitle: "Les cas",
      sharedOn: "partagé le {{date}}",
      dashboardLink: "Tous les cas enregistrés dans l'outil, partagés ou non, de tous les pays : le tableau de bord des cas",
      total: 'Cas', situations: 'Situations ILCD', sectors: 'Secteurs couverts',
      bySituationTitle: 'Par situation ILCD', bySectorTitle: 'Par secteur', tableKey: 'Valeur', tableCount: 'Nombre',
      errorTitle: "Page du pays indisponible",
      errorBody: "Impossible de charger les données de ce pays.",
    },
    preparedBy: 'Préparé par {{name}}. Réponses saisies par l\'auteur du cas, non vérifiées par SYMBA.',
    contact: 'Pour les questions sur ce cas : {{contact}}',
    noContact: 'Pour les questions sur ce cas, adressez-vous à la personne qui vous a envoyé le lien. SYMBA a construit l\'outil ; il ne réalise pas cette étude.',
    whatYouCanDo: 'Cette étude est encore en préparation. Si vous voulez que les habitants soient entendus (entretiens, questionnaires), ou si le trafic, les odeurs ou ce qui est épandu sur les champs vous inquiètent, écrivez à la personne qui l\'a préparée : {{contact}}. Les résultats, une fois chargés, apparaîtront sur cette même page, au même lien.',
    whatYouCanDoTitle: 'Ce que vous pouvez faire',
    dataRequestTitle: 'Si l\'on vous demande des données',
    dataRequest: 'La personne qui réalise l\'étude envoie à chaque entreprise un classeur Excel, le Data Collection File : vos lignes sont les flux que votre entreprise cède ou reçoit (quantités, transport, coûts, équipements concernés). Remplissez-le et renvoyez-le à {{contact}}. Seule la personne qui réalise l\'étude le crée et le modifie ; il ne se remplit pas sur cette page.',
    dataRequestNoContact: 'La personne qui réalise l\'étude envoie à chaque entreprise un classeur Excel, le Data Collection File : vos lignes sont les flux que votre entreprise cède ou reçoit (quantités, transport, coûts, équipements concernés). Remplissez-le et renvoyez-le à qui vous l\'a envoyé. Seule la personne qui réalise l\'étude le crée et le modifie ; il ne se remplit pas sur cette page.',
  },

  adminShell: {
    navLabel: 'Navigation principale',
    menuOpen: "Menu",
    menuClose: "Fermer",
    footerGa: 'GA',
    footerProgramme: 'Horizon Europe · M22–M36',
    groups: {
      workspace: 'Espace de travail',
      reports: 'Rapports',
      system: 'Système',
    },
    nav: {
      home: 'Accueil',
      questionnaire: "Questionnaire",
      cases: 'Mes cas',
      recentResult: 'Résultat récent',
      stakeholder: 'Rapports parties prenantes',
      aggregate: "Tableau de bord des cas",
      dcf: 'Data Collection File',
      about: 'À propos',
    },
  },

  health: {
    backendLabel: 'Backend',
    checking: 'vérification',
    ok: 'OK',
    unreachable: 'inaccessible',
    bannerPart1: 'Le backend à',
    bannerPart2:
      "est inaccessible. Le questionnaire fonctionne mais les exécutions de pipeline échoueront tant que le backend n'est pas en ligne.",
  },

  savedStatus: {
    empty: 'Aucun brouillon',
    justNow: 'Brouillon enregistré · à l\'instant',
    secondsAgo: 'Brouillon enregistré · il y a {{n}}s',
    minutesAgo: 'Brouillon enregistré · il y a {{n}}m',
    hoursAgo: 'Brouillon enregistré · il y a {{n}}h',
  },

  home: {
    intro: {
      what: { title: "Ce qu'il fait", body: "Il vous dit comment organiser l'évaluation d'un échange de symbiose industrielle, selon les lignes directrices SYMBA, et quelles données collecter auprès des entreprises concernées." },
      not: { title: "Ce qu'il ne fait pas", body: "Il ne calcule pas les résultats : ni émissions, ni coûts, ni données sociales. Qui réalise l'étude les calcule avec les données que l'outil demande." },
      who: { title: "Pour qui", body: "Les analystes de durabilité et les consultants y organisent leurs études ; entreprises, organismes publics et associations lisent les rapports et voient quelles données leur seront demandées ; les citoyens qui ont reçu un lien, par exemple sur l'étiquette d'un produit, lisent le rapport public." },
    },
    title: "SYMBA : évaluer la symbiose industrielle",
    tagline: "Comment organiser l'évaluation environnementale, économique et sociale d'un échange entre entreprises, et quelles données collecter.",
    description: "Répondez à des questions sur votre cas : le déchet, le sous-produit, la chaleur ou l'eau d'une entreprise qui deviennent la matière première d'une autre. Vous obtenez la configuration méthodologique que l'étude doit suivre et un Data Collection File à envoyer aux partenaires.",
    startButton: "Démarrer une nouvelle évaluation",
    modeLabel: "Comment vous voulez répondre",
    modeExpert: 'Expert',
    modeGuided: 'Guidé',
    modeHint: {
      expert: "Questionnaire rapide pour les analystes de la symbiose industrielle et les relecteurs familiers de la terminologie ILCD / LCSA.",
      guided: "Mode pas-à-pas pour les industriels, représentants de communautés et décideurs. Chaque question est accompagnée d'une explication en mots simples ; la note méthodologique complète reste à un clic.",
    },
    hero: { title: 'Démarrer une nouvelle évaluation de symbiose industrielle' },
    openCasesLink: 'Ou ouvrir un cas sauvegardé',
    presetsTitle: "Exemples publiés",
    presetsMeta: "13 cas tirés d'articles scientifiques évalués par les pairs",
  },

  // DRAFT: English until the notice has been through legal review and is translated.
  docxReport: {
    title: "Rapport du cas",
    titleWithCase: "Rapport du cas : {{name}}",
    about: "Ce qu'est ce document : comment évaluer ce cas de symbiose industrielle, quels choix méthodologiques s'appliquent et ce que l'étude doit documenter. Il ne contient aucun résultat (ni émissions, ni coûts, ni indicateurs sociaux) et ce n'est la certification d'aucune entreprise ni d'aucun produit : les chiffres sont calculés par qui réalise l'étude. Généré par l'outil SYMBA à partir des réponses présentées plus loin.",
    cover: {
      case: "Cas",
      reference: "Référence du cas",
      preparedBy: "Préparé par",
      contact: "Contact",
      generatedOn: "Généré le",
      answers: "Réponses",
      saved: "telles qu'enregistrées le {{date}}",
      savedNoDate: "telles qu'enregistrées dans l'outil",
      diverged: "avec des modifications pas encore enregistrées (dernier enregistrement le {{date}})",
      divergedNoDate: "avec des modifications pas encore enregistrées",
      unsaved: "non enregistrées dans l'outil : le brouillon ouvert dans le navigateur",
    },
    sections: {
      summary: "Synthèse",
      answers: "Les réponses",
      decisions: "Points de décision",
      obligations: "Ce que l'étude doit documenter",
      scenarios: "Scénarios alternatifs",
    },
    meaning: "Ce que signifie cette configuration",
    counts: "Obligations à documenter : {{obligations}}. Points de décision à vérifier : {{cdps}}. Ils sont détaillés plus loin.",
    nextNone: "Aucune obligation méthodologique ne s'applique à ces réponses et aucun point de décision critique n'est apparu. Étape suivante : collecter les données (voir le Data Collection File).",
    blocked: "Bloqué : les réponses déclenchent les blocages ci-dessous ; revoyez-les.",
    whyAlways: "toute étude de ce type",
    none: "(aucun)",
    notSet: "(sans réponse)",
    notes: "Notes sur les réponses",
    decisionsLead: "Points où les méthodes pourraient diverger. Pour chacun, l'outil indique comment il se résout ; qui réalise l'étude vérifie qu'elle s'y conforme.",
    obligationsLead: "{{count}} obligations ({{groups}}), déclenchées par les réponses. Chaque ligne dit ce que demande l'obligation et quelles réponses la font s'appliquer. Le Data Collection File les reprend dans la feuille de l'analyste, avec le responsable et l'état de chacune.",
    col: {
      obligation: "Obligation",
      asks: "Ce qu'elle demande",
      why: "Pourquoi elle s'applique ici",
    },
    ruleBodyB07: "Les troncatures de frontière doivent être déclarées ouvertement, pour chaque dimension active, parmi les angles morts connus de l'étude (B-07).",
    cdpCase: {
      cdp01NotB: "Même scénario de référence et même facteur de qualité Q dans la LCA et dans l'E-LCC : les mêmes produits remplacés sur le même marché (IR-07, IR-09 ; D4.2 §5.1).",
      cdp08NoD: "Aucun score pondéré ou unique dans la divulgation publique (IR-10) ; en interne, trois tableaux de bord séparés (IR-04).",
    },
    scenario: {
      lead: "Chaque scénario donne à certaines réponses du cas une autre valeur. Pour chacun : ce qu'il change dans les réponses, et ce qui change en conséquence. L'outil ne calcule pas non plus de résultats pour les scénarios.",
      answers: "Ce qu'il change dans les réponses",
      noAnswer: "Il ne change aucune réponse.",
      effects: "Ce qui change en conséquence",
      same: "La configuration reste la même.",
      situation: "Comment l'étude est posée",
      flowQ5: "Qui paie qui pour « {{flow}} »",
      change: "{{label}} : {{before}} → {{after}}",
      added: "Obligations ajoutées : {{list}}",
      removed: "Obligations qui ne s'appliquent plus : {{list}}",
      network: "Ce qui change dans son réseau",
      error: "Le scénario n'a pas pu être exécuté : {{error}}",
    },
    appendix: {
      title: "Annexe : détail technique pour l'analyste",
      lead: "Pour qui réalise l'étude. Les noms sont les identifiants des tables méthodologiques de l'outil ; la sortie complète du moteur, clé par clé, se trouve dans le fichier du cas (.json) téléchargeable depuis la page de résultat.",
      quotes: "Passages des livrables cités (en anglais, tels que publiés)",
      fields: "Champs du moteur visés par chaque obligation",
      nodes: "Nœuds activés",
      countsByPrefix: "Décompte par préfixe",
      advanced: "Réglages avancés",
    },
    footer: "{{case}} · page {{page}} sur {{pages}}",
    footerNoCase: "Rapport de cas SYMBA · page {{page}} sur {{pages}}",
    q: {
      q0: "Q0 type d'étude",
      q1: "Q1 ce que vous analysez",
      q2: "Q2 les échanges ont déjà lieu",
      q2b: "Q2b réseau ancien",
      q3: "Q3 dimensions",
      q4: "Q4 usage des résultats",
      q5: "Q5 qui paie qui, par flux",
      q5extra: "Par flux : vendable à d'autres / secteur Part 2",
      q6a: "Q6a secteur",
      q6b: "Q6b maturité technologique",
      q7: "Q7 concentration des interactions clés",
      q7b: "Q7b marché de référence",
      q8a: "Q8a année d'exploitation",
      q8b: "Q8b période d'analyse (années)",
      q8c: "Q8c durée de vie des actifs (années)",
      q9: "Q9 décision et échelle",
      q9b: "Q9b analyse de marché documentée",
      q10: "Q10 objectif public",
      q11: "Q11 ce que compare l'étude",
      q12: "Q12 biens dédiés et partagés",
    },
  },
  privacy: {
    "title": "Privacy and data storage",
    "draft": "DRAFT for legal review, not yet the privacy notice of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft 2, 2026-11-03.",
    "languageNote": "Version provisoire en cours de relecture juridique, sans valeur définitive. Cette page n'existe pour l'instant qu'en anglais.",
    "sections": [
      {
        "id": "controller",
        "title": "1. Who is responsible",
        "paragraphs": [
          "[PLACEHOLDER: the SYMBA partner that operates this subdomain: name, address, contact. To be completed by the owner.]",
          "The project website https://www.symbaproject.eu/ has its own privacy policy, which covers the website. This page covers this tool."
        ],
        "items": []
      },
      {
        "id": "what",
        "title": "2. What this tool does",
        "paragraphs": [
          "It helps practitioners configure the methodology of a life-cycle study of an industrial symbiosis (Horizon Europe project SYMBA, Grant Agreement 101135562, task T4.6) and prepare the data collection file and reports. It does not compute environmental, cost or social results."
        ],
        "items": []
      },
      {
        "id": "data",
        "title": "3. What we keep",
        "paragraphs": [],
        "items": [
          "Your account: email address, a bcrypt hash of your password (never the password itself), your role and the creation date. The email also sits inside the sign-in token (valid 12 hours) that your browser keeps. Registration is open to anyone unless the operator has closed it; only the operator's address becomes administrator.",
          "The cases you save: name, questionnaire answers, flows, optional sites (coordinates, country), the content of the data collection file (actor names, contact roles, costs), scoring data, the owner, and a public link name if you share a report.",
          "Technical logs: the server's access log records the visitor's IP address, the time, the path and the status of each request; it goes to the container log of the host, rotated at 5 files of 10 MB. [PLACEHOLDER: logs of the reverse proxy or TLS terminator in front of the tool.]",
          "In your browser (local storage, not cookies): symba-auth (sign-in), symba-case-draft and symba-dcf-draft (unsaved work), symba-preferences and symba-language. The tool sets no cookies and loads its fonts from its own server, with no request to third parties."
        ]
      },
      {
        "id": "purposes",
        "title": "4. Why, and on what legal basis",
        "paragraphs": [
          "[PLACEHOLDER: purposes and legal basis, to be completed by the controller: operating the tool and its accounts for the SYMBA project (GA 101135562), security of the service.]"
        ],
        "items": []
      },
      {
        "id": "recipients",
        "title": "5. Who can see it",
        "paragraphs": [
          "Hosting provider: [PLACEHOLDER]. A saved case is not public: its report can be read at a link of the form /r/… only after its owner turns sharing on in the Share dialog, and stops being readable when sharing is turned off. While shared, anyone who has the link can read the report: the answers and the names of the flows, without flow notes, quantities, sites or scenarios. The name and the contact written in \"Prepared by\" and \"Contact for this case\" are published on the report by the user's choice; leave them empty to publish neither. Saving a case on the server requires an account; each saved case can be read and changed only by its owner and by the administrator (the first account registered), who can read and change every case: do not enter personal data of third parties."
        ],
        "items": []
      },
      {
        "id": "storage",
        "title": "6. How long, and how to delete",
        "paragraphs": [
          "Nothing is deleted automatically. You can delete your cases and the data collection content of a case from the tool. Deleting your account is not self-service yet: write to [PLACEHOLDER: contact]. Backups: [PLACEHOLDER: frequency and retention]."
        ],
        "items": []
      },
      {
        "id": "rights",
        "title": "7. Your rights",
        "paragraphs": [
          "Under the GDPR (articles 15 to 22) you can ask for access, rectification, erasure, restriction, portability and object to processing: [PLACEHOLDER: contact]. You can complain to the supervisory authority: [PLACEHOLDER: authority]."
        ],
        "items": []
      }
    ]
  },
  about: {
    whoTitle: "Qui l'a fait",
    whoBody: "L'outil a été développé par ENCO, avec CIRCE et CET, comme tâche T4.6 de SYMBA, un projet financé par le programme Horizon Europe de l'Union européenne (convention de subvention 101135562). Il n'appartient à aucune des entreprises dont il évalue les cas.",
    sourcesTitle: "Sur quoi il repose",
    sourcesBody: "Questions, règles et demandes de données suivent les livrables méthodologiques du work package 4 de SYMBA : D4.1 (analyse du cycle de vie de la symbiose industrielle, avec ses chapitres sectoriels), D4.2 (coût du cycle de vie) et D4.3 (analyse sociale du cycle de vie). Chaque ligne du résultat cite la section dont elle vient.",
    notTitle: "Ce qu'il ne fait pas",
    notBody: "Il ne calcule pas de résultats environnementaux, économiques ou sociaux (ni kg CO2eq, ni VAN, ni indicateurs sociaux) : il dit comment organiser l'étude et quelles données collecter. Les chiffres sont calculés par qui réalise l'étude, avec des logiciels de LCA et de coûts dédiés.",
    divergencesTitle: "Où il s'écarte des livrables, volontairement",
    divergencesLead: "Quelques choix sont propres à l'outil, indiqués ici pour qu'un relecteur les voie :",
    divergences: {
      c2: "Les comptes d'une seule entreprise (Situation ILCD C2) ne sont évalués qu'au niveau de l'entreprise : un choix de l'outil, pas une règle de la D4.2.",
      situation: 'Une étude d\'un réseau existant qui en évalue une option (une amélioration, une extension) est lue comme Situation A ; une étude qui se borne à documenter le réseau est Situation C1 (lecture T4.6 du tableau 1 et du §4.3.2 de la D4.1).',
      uncertainty: 'La matrice Pedigree est écrite comme obligatoire quand les résultats vont à un panel de revue, à l\'alignement sur les politiques de l\'UE ou à une publication (Q4 = C, D ou E) et comme recommandée sinon, et elle s\'active pour la LCA comme pour le LCC quand les échanges n\'ont pas encore lieu (Q2 = B, règle CIR-02) ; le Monte Carlo est demandé pour la LCA sous ses propres conditions (Q4 = C, D ou E, ou technologie sous TRL 9) et toujours pour le calcul des coûts. La D4.1 §13.3.2 et la D4.2 §7.1, §10.3 demandent les deux dans toute étude.',
      policy: "L'alignement sur les politiques de l'UE (Q4 = D) introduit les prix CE Delft et l'allocation par net tax factor, que la D4.2 associe au LCC sociétal.",
      assets: 'Q12 compte les biens construits pour les échanges, aujourd\'hui ou il y a des années, même quand une seule entreprise les utilise (D4.1 §6.3.3 : propres au scénario de symbiose), là où la D4.2 §4.2 parle de biens nouveaux et partagés.',
      interdependent: 'Pour un flux interdépendant (Q5 = d), la D4.2 §6.2 indique une clé d\'allocation dans l\'E-LCC, tandis que la D4.1 §8.3.6 part de la substitution ; l\'outil demande à l\'E-LCC de suivre la LCA (D4.2 §6.3) et signale la différence.',
      lccB: 'En Situation B, la LCA est conséquentielle et la Circular Footprint Formula du PEF, quand elle est demandée (Q4 = D), s\'exécute comme analyse de sensibilité ; aucun nœud du calcul des coûts n\'a encore de formulation conséquentielle, donc le LCC suit son type (la D4.2 §2.2 demande un seul paradigme par étude).',
    },
    contactTitle: "Contact",
    contactBody: "Pour toute question sur l'outil ou le projet, écrivez via la page de contact du site SYMBA :",
    technicalTitle: "Détails techniques (pour spécialistes)",
    title: 'À propos',
    p1:
      'SYMBA T4.6 aide celui qui met en place une évaluation de durabilité du cycle de vie d\'une symbiose industrielle : à partir d\'un questionnaire sur le cas, il déduit quelle méthodologie s\'applique, quelles pratiques documenter et quelles données collecter auprès des partenaires du réseau. Il ne calcule pas les résultats : les chiffres sont calculés hors de l\'outil par la personne qui réalise l\'étude, et personne ne les calcule automatiquement ; cette version ne permet pas encore de les charger dans un cas.',
    p2:
      "Le questionnaire (Q0-Q12 ; Q9 fixe la situation ILCD, Q10 le S-LCC) déclenche l'activation des 186 nœuds Phase 1 plus 40 règles cross-method (18 IR + 10 CIR + 5 FU + 7 B). L'enforcement L3 au moment du reporting (IR-04 + IR-10) plus 11 Critical Decision Points font émerger les tensions cross-method.",
  },

  error: {
    title: "Quelque chose s'est mal passé",
    backHome: "Retour à l'accueil",
    fallback: 'Erreur inattendue',
  },

  questionnaire: {
    parts: {
      study: 'L\'étude',
      exchanges: 'Les échanges',
      description: 'Description du cas',
    },
    scopeNote: "Cet outil ne calcule pas les chiffres LCA/LCC/S-LCA. Il dérive la configuration méthodologique requise par votre cas et les données à collecter ; les chiffres sont calculés hors de l'outil par la personne qui réalise l'étude, et cette version ne permet pas encore de les charger dans le cas.",
    title: 'Questionnaire',
    guidedBannerTitle: 'Mode guidé actif',
    guidedBannerBody:
      "Chaque question s'ouvre sur une explication courte, en mots simples. La note méthodologique complète, dans la formulation des livrables du projet, reste à un clic sous chaque question.",
    intro:
      'Des questions sur votre cas de symbiose industrielle, en trois parties : l\'étude, les échanges et une description du cas. Obligatoires : les dimensions (Q3), la décision et son ampleur (Q9), le sujet (Q1) et, avec la dimension économique, l\'objectif public (Q10) ; le reste est facultatif et précise la configuration.',
    introPlain: "Des questions sur votre échange entre entreprises, en trois parties. Celles marquées * sont obligatoires ; les autres rendent le résultat plus précis. Sous chaque question, une courte explication en mots simples.",
    lead: "Les questions portent sur la manière dont l'étude est conçue, pas sur les données techniques des entreprises : répond la personne qui coordonne l'étude, qui peut recueillir l'avis de ses collègues (c'est pourquoi vous pouvez imprimer les questions). Vous obtenez la configuration des études que vous choisissez (environnementale LCA, économique LCC, sociale S-LCA) selon les lignes directrices SYMBA, et un fichier de collecte de données (Excel ou Word) avec les questions techniques à transmettre aux entreprises. L'outil ne calcule pas les résultats de l'étude (impacts, coûts, indicateurs sociaux). Vos réponses restent dans ce navigateur ; avec un compte gratuit, vous pouvez enregistrer le cas depuis la page du résultat et le reprendre depuis « Mes cas ».",
    leadPlain: "Les questions portent sur la manière de concevoir l'étude, pas sur les données techniques des entreprises : répond la personne qui coordonne l'étude, qui peut d'abord demander l'avis de ses collègues (c'est pourquoi vous pouvez imprimer les questions). À la fin, vous recevez la façon de concevoir l'étude que vous choisissez (environnementale, économique ou sociale), selon les lignes directrices SYMBA, et un fichier (Excel ou Word) avec les questions techniques à transmettre aux entreprises. L'outil ne fait pas les calculs : un analyste les fait ensuite. Vos réponses restent dans ce navigateur ; avec un compte gratuit, vous pouvez enregistrer le cas et le reprendre quand vous voulez.",
    runButton: 'Calculer la configuration',
    runningButton: 'Calcul en cours…',
    resetButton: "Démarrer une nouvelle évaluation",
    stepper: {
      progress: "Question {{n}} sur {{total}} · {{part}}",
      back: "← Retour",
      next: "Suivant →",
      showAll: "Afficher toutes les questions sur une page",
      showSteps: "Une question à la fois",
      navLabel: "Questions",
      totalChanges: 'Le nombre de questions change selon vos réponses.',
    },
    examplesLink: "Voir comment répond une vraie étude ? Chargez un exemple publié",
    printButton: "Imprimer les questions",
    printPick: "Choisissez une réponse :",
    printPickPerFlow: "Choisissez une réponse par flux :",
    stillRequired: "Il reste à répondre :",
    goToFirstMissing: "aller à la première",
    flowsMissingQ5: "qui paie qui, pour chaque flux",
    shortcutTip: 'Astuce : Ctrl/⌘+Entrée pour exécuter',

    q0: {
      title: 'Q0 — De quel type d\'étude de symbiose s\'agit-il : analyse, amélioration, extension, conception ou restructuration ?',
      help: 'Facultative. Le type d\'étude, tel que la D4.1 demande de le déclarer dans l\'objectif. Seul, il ne change rien.',
      details: 'La D4.1 §4.3.2, d\'après Mattila et al. (2012), demande de classer l\'objectif selon un cadre établi. Analyse : évaluer un réseau existant pour comprendre ses performances ; Amélioration : identifier les points chauds d\'un réseau existant pour l\'optimiser ; Extension : évaluer les impacts de l\'ajout d\'un nouveau partenaire ou échange ; Conception : comparer des options technologiques et logistiques pour un réseau nouveau, planifié ; Restructuration : évaluer une reconfiguration majeure d\'un réseau établi. La réponse va dans le rapport et le Data Collection File ; la modélisation de l\'étude reste décidée par les questions suivantes. Le moteur ne signale que deux contradictions : une analyse dont les échanges n\'ont pas encore lieu, et une conception dont les échanges ont déjà lieu (Q2).',
      options: {
        unset: { label: 'Sans réponse' },
        analysis: { label: 'Analyse', description: 'Évaluer un réseau existant pour comprendre ses performances.' },
        improvement: { label: 'Amélioration', description: 'Trouver les points faibles (points chauds) d\'un réseau existant pour l\'optimiser.' },
        expansion: { label: 'Extension', description: 'Évaluer les impacts de l\'ajout d\'un nouveau partenaire ou échange.' },
        design: { label: 'Conception', description: 'Comparer des options technologiques et logistiques pour un réseau nouveau, planifié.' },
        restructuring: { label: 'Restructuration', description: 'Évaluer une reconfiguration majeure d\'un réseau établi.' },
      },
      plain:
        'Choisissez le type d\'étude : comprendre comment fonctionne un réseau existant, trouver où il peut s\'améliorer, ajouter un partenaire ou un échange, concevoir un nouveau réseau ou repenser un réseau établi. La réponse est enregistrée avec l\'étude ; seule, elle ne change pas la méthode.',
    },

    q1: {
      title: "Q1 — Qu'analysez-vous ? *",
      help:
        'Choisissez la correspondance la plus proche : ce qui compte est le sujet de l\'étude, pas son commanditaire. Elle décrit le système et sa frontière ; la modélisation de l\'étude découle de Q9 et des questions suivantes. (Obligatoire.)',
      details:
        "A. Échange bilatéral (ex. chaleur fatale de l'Usine X vers l'Usine Y, ou gypse co-produit d'une centrale thermique vers une cimenterie). Le sujet est le FLUX PARTAGÉ entre deux entreprises. " +
        'B. Parc éco-industriel ou réseau symbiotique avec 3+ acteurs (ex. Kalundborg, cluster NISP, plan directeur de parc industriel). Le sujet est le RÉSEAU comme système. ' +
        "C. Décision de politique ou programme public à l'échelle régionale/nationale (ex. programme d'aides à la symbiose industrielle, cadre réglementaire, stratégie industrielle UE). Le sujet est la DÉCISION/PROGRAMME, pas une usine spécifique. " +
        'D. Entreprise unique quantifiant sa contribution symbiotique pour un reporting ESG / CSRD / durabilité (ex. « nous avons vendu 12 kt de laitier aux cimentiers, voici notre crédit »). Le sujet est UNE SEULE ENTREPRISE. ' +
        "E. Suivi périodique d'une symbiose déjà opérationnelle (mises à jour annuelles des indicateurs, surveillance après la mise en œuvre). Le sujet est la SÉRIE TEMPORELLE, pas une étude ponctuelle.",
      options: {
        A: { label: 'A. Échange spécifique', description: "Un échange symbiotique entre deux entreprises, étudié seul, existant ou en projet." },
        B: { label: 'B. Parc éco-industriel / réseau', description: "Un parc éco-industriel ou un réseau symbiotique multi-acteurs, ou une entreprise qui fournit deux partenaires ou plus." },
        C: { label: 'C. Politique / programme', description: "Une décision de politique ou programme à l'échelle régionale ou nationale." },
        D: { label: 'D. Rapport entreprise', description: "La contribution symbiotique d'une seule entreprise pour son rapport de durabilité (ESG, CSRD)." },
        E: { label: 'E. Suivi', description: "Suivi temporel d'une symbiose déjà opérationnelle." },
      },
      plain:
        'Dites ce que vous examinez : un échange, un parc, un programme, une entreprise, une symbiose suivie dans le temps. La réponse décrit le système et sa frontière ; la manière de modéliser l\'étude est décidée par les questions suivantes, à commencer par la finalité de l\'étude. Si vous hésitez entre deux options, gardez celle qui décrit la chose dont vous voulez mesurer les effets. Une entreprise qui fournit deux partenaires ou plus compte comme un réseau : choisissez « Parc éco-industriel / réseau ».',
    },

    q2: {
      title: 'Q2 — Les échanges mesurés par l\'étude ont-ils déjà lieu ?',
      details:
        'Répondez sur les échanges symbiotiques, pas sur les installations : une installation peut exister alors que l\'échange étudié n\'est encore qu\'un projet. A. Oui : les échanges ont lieu aujourd\'hui et leurs flux peuvent être mesurés (ex. Kalundborg ; le district des tanneries de Daddi 2017). La référence est ce que chaque entreprise ferait aujourd\'hui si les liens étaient rompus (HNSRS, D4.1 §11.1). Si le réseau fonctionne depuis de nombreuses années, cette référence est un contrefactuel moderne, pas la configuration des entreprises d\'il y a des décennies (D4.1 §11.2.2) : la question de suivi le demande. B. Pas encore : les échanges sont prévus, conçus, hypothétiques ou tout juste démarrés, même entre des installations qui fonctionnent déjà. La référence est la situation actuelle sans eux, y compris les échanges qui fonctionnent déjà (CNSRS, D4.1 §11.1). Comparer des alternatives (une extension, une nouvelle technologie) est ouvert à toute étude : ajoutez-les comme scénarios ci-dessous (D4.1 §4.3.3). Le moment où le système fonctionne est demandé en Q8.',
      options: {
        A: { label: 'A. Oui, ils ont déjà lieu', description: 'Les échanges ont lieu aujourd\'hui : leurs flux peuvent être mesurés.' },
        B: { label: 'B. Pas encore', description: 'Prévus, conçus ou tout juste démarrés, même entre des installations qui existent déjà. Aussi quand certains échanges fonctionnent et d\'autres sont prévus.' },
      },
      longStanding: {
        label: "Le réseau fonctionne-t-il depuis si longtemps que les alternatives qu'il a remplacées (par ex. les chaudières que le chauffage urbain utiliserait) ne seraient plus construites aujourd'hui ?",
        yes: 'Oui : la référence est un contrefactuel moderne, et la configuration d\'avant la symbiose est exclue (D4.1 §11.2.2)',
        no: 'Non, le réseau est récent',
        unknown: 'Je ne sais pas : la configuration d\'avant la symbiose reste admise si c\'est encore ce que chaque entreprise ferait rationnellement aujourd\'hui',
      },
      plain:
        'Pensez aux échanges, pas aux installations. Si les flux entre les entreprises ont déjà lieu, vous pouvez les mesurer. S\'ils ne sont encore qu\'une idée, même entre des installations qui fonctionnent déjà, vous pouvez seulement les estimer. Vous voulez comparer des alternatives, comme une extension ou une nouvelle technologie ? Elles s\'ajoutent comme scénarios en mode expert, en bas du questionnaire, quelle que soit votre réponse ici. Certains échanges ont déjà lieu et d\'autres sont prévus ? Répondez « Pas encore » : l\'étude mesure alors ce qu\'apportent les nouveaux, et ceux qui fonctionnent déjà font partie de la situation à laquelle elle compare.',
    },

    q3: {
      title: 'Q3 — Quelles dimensions de durabilité inclure ? *',
      help: "Au moins une est requise. Environnementale et économique sont l'appariement habituel.",
      details:
        "ENV : analyse du cycle de vie environnementale (LCA ; en français souvent ACV) : impacts climat, écosystèmes, ressources. Presque toujours sélectionnée. " +
        "ECO : dimension économique, évaluée par le coût du cycle de vie (Life Cycle Costing, LCC, D4.2). La MFCA (Material Flow Cost Accounting, ISO 14051) est une technique utilisée dans le LCC, pas une alternative ; l'ACB et la TEA ne sont pas proposées par cet outil. " +
        "SOC : analyse sociale du cycle de vie (S-LCA). La sélectionner ajoute les règles sociales (catégories de parties prenantes : travailleurs, communauté locale, chaîne de valeur). " +
        "La plupart des articles publiés sur la symbiose industrielle ne traitent que ENV (ex. Sokka, Daddi) ; quelques-uns couplent ENV+ECO (Hashimoto, Wiktor) ; rares sont ceux qui ajoutent SOC.",
      warning: 'Sélectionnez au moins une dimension pour continuer.',
      env: 'Environnementale (LCA)',
      eco: 'Économique (LCC)',
      soc: 'Sociale (S-LCA)',
      plain:
        "Trois évaluations distinctes, chacune avec sa méthode et ses données : environnementale, économique (les coûts sur tout le cycle de vie, pas une analyse coûts-bénéfices) et sociale. Choisissez celles que vous comptez livrer. La plupart des études publiées ne font que l'environnementale, et ajouter l'économique est l'étape suivante habituelle ; la sociale demande bien plus d'informations auprès des personnes concernées, prévoyez donc d'aller les recueillir.",
    },

    q4: {
      title: "Q4 — Comment utiliserez-vous et communiquerez-vous les résultats ?",
      help: 'Multi-sélection. Certains usages se combinent (ex. D + E pour un papier EU PEF).',
      details:
        "A. Usage interne : tableaux de bord de gestion, présélection en R&D, décisions au niveau de l'usine. Peu de contraintes méthodologiques. " +
        "B. Communication externe SANS affirmation comparative (rapports de durabilité, brochures marketing sans phrase « meilleur que X »). " +
        "C. AFFIRMATION publique que le système est meilleur qu'une alternative de même fonction, ou équivalent à elle (ex. « ce ciment est plus vert que l'OPC »), rendu public sous quelque forme que ce soit : rapport, site ou article scientifique (affirmation comparative, ISO 14040 §3.6 ; D4.1 §15.3.4). Active la revue critique obligatoire ISO 14044 par 3+ experts indépendants et désactive la pondération. À utiliser avec précaution. " +
        "D. Alignement avec les instruments de politique de l'UE (passeport numérique des produits de l'ESPR, règles de catégorie PEFCR). Force la PEF Circular Footprint Formula via CIR-05. Le rapport strict d'une seule entreprise (CSRD, ESG) se déclare en Q9, pas ici : il utilise l'allocation, pas la CFF. " +
        "E. Publication académique évaluée par les pairs. Exige une transparence totale (sources de données, choix d'allocation, sensibilité). Souvent combinée avec B ou D. Si l'article affirme qu'un système est meilleur qu'une alternative concurrente ou équivalent à elle, cochez aussi C ; une comparaison qui ne désigne pas de gagnant reste E (lecture T4.6). " +
        "Multi-sélection possible : un article PEF typique choisit D + E.",
      options: {
        A: { label: 'A. Interne', description: 'Usage interne (managérial, R&D, planification).' },
        B: { label: 'B. Externe (sans comparaison avec d\'autres produits)', description: 'Communication externe sans affirmations comparatives.' },
        C: {
          label: 'C. Affirmation comparative divulguée au public',
          description: 'Affirmation publique de supériorité ou d\'équivalence face à une alternative de même fonction, sous toute forme (articles compris).',
          warn: 'Active la revue OBLIGATOIRE par panel de 3+ experts indépendants (ISO 14044), pondération non autorisée.',
          warnPlain: 'Avant que les résultats soient rendus publics, un panel d\'au moins trois experts indépendants doit revoir l\'étude, et les résultats ne peuvent pas être additionnés en une note unique.',
        },
        D: {
          label: "D. Alignement politique UE",
          description: 'Alignement sur les règles de l\'UE : le règlement européen sur l\'écoconception des produits (ESPR) et la méthode européenne de l\'empreinte environnementale (PEF et ses règles par catégorie, PEFCR).',
          warn: 'Active la PEF Circular Footprint Formula (CIR-05).',
          warnPlain: 'Les règles européennes de l\'empreinte environnementale pour compter les matériaux recyclés et valorisés entrent en jeu.',
        },
        E: { label: 'E. Publication académique', description: 'Publication académique évaluée par les pairs (ajoutez C si elle affirme qu\'un système l\'emporte sur une alternative concurrente ou l\'égale).' },
      },
      plain:
        "Qui lira le résultat, et ce qu'il en fera, détermine la sévérité de la méthode. Une note interne est le cas le plus léger. S'aligner sur les instruments de l'UE (passeport produit, PEF) impose la manière européenne de compter la matière recyclée et récupérée. Affirmer publiquement que votre produit est meilleur qu'un autre est le cas le plus lourd : cela exige une revue indépendante par des experts extérieurs. Cela vaut où que vous le disiez, y compris dans un article scientifique. Vous pouvez en choisir plusieurs.",
    },

    q5: {
      title: "Q5 — Qui paie qui pour chaque flux",
      help:
        "Ajoutez une ligne par flux symbiotique principal et indiquez qui paie qui. Obligatoire quand vous analysez un échange, un réseau ou une seule entreprise (Q1 = A, B ou D) ; facultatif sinon.",
      details:
        "Pour chaque flux principal échangé entre acteurs (chaleur, CO₂, laitier, eaux usées, hydrogène…), indiquez qui paie qui. La réponse fixe la façon dont le flux est modélisé au départ ; sa classe juridique ne se décide pas ici. " +
        "a. Qui le cède paie qui le reçoit pour s'en débarrasser (un tarif de prise en charge : valeur de marché négative, D4.1 §8.3.2) : modélisé comme un déchet, à charge nulle à partir du point où le résidu atteint pour la première fois une valeur non négative, pas à la porte. Payer ne veut pas dire inévitable : D4.2 §6.2 exige aussi le test causal d'évitabilité, déclaré par flux dans le Data Collection File. " +
        "b. Personne ne paie, ou ce n'est pas encore clair : le test de valeur économique tranche entre charge nulle et substitution, avec une analyse de sensibilité (D4.1 §8.3.2). " +
        "c. Qui le reçoit paie qui le cède (valeur de marché positive, D4.1 §8.3.2) : modélisé comme un coproduit, substitution de la matière vierge déplacée avec un ratio corrigé de la qualité. La Circular Footprint Formula du PEF n'est pas liée à Q5 : elle vient de Q4=D. Si aucun tiers ne voulait payer le flux (test de Freedom-to-Act, D4.1 §8.3.3), le prix est administratif et le flux est modélisé comme un déchet. " +
        "d. Les deux installations dépendent l'une de l'autre : celui qui le cède a délibérément modifié son procédé (qualité, quantité, post-traitement) pour fournir celui qui le reçoit ; modélisé comme un coproduit déterminant quel que soit le prix, jamais à charge nulle (D4.1 §8.3.6 étape 2). " +
        "e. Un seul chiffre total pour tout le réseau : la source ne donne pas de détail par flux (typique des travaux agrégés comme Sokka 2011). C'est une limite de la source, pas un choix de modélisation : D4.1 §8.3.1 interdit une règle unique pour tout le réseau, le Data Collection File demande donc quand même la classification de chaque flux que vous pouvez nommer. " +
        "Q5 enregistre qui paie qui ; les tests juridiques et économiques (Freedom-to-Act, End-of-Waste, classe de sous-produit, évitabilité, point de charge nulle) se déclarent par flux dans la section Flow classification du Data Collection File. Pour les études de politique Q1=C, Q5 est généralement facultative.",
      plain:
        "Pour chaque chose qui circule entre les entreprises (chaleur, eau, scories, CO₂), la question ici est seulement qui paie qui : celui qui le cède paie pour s'en débarrasser, personne ne paie, ou celui qui le reçoit le paie. Si celui qui le cède a délibérément modifié son propre procédé pour le fournir, choisissez cette option quoi que dise l'argent. Attention toutefois, un séchoir construit pour vendre le flux à n'importe qui n'est pas une interdépendance : choisissez alors « Qui le reçoit paie qui le cède » et déclarez le séchoir parmi les biens dédiés. Si votre source ne donne qu'un chiffre pour tout le réseau, choisissez la dernière option ; on vous demandera quand même chaque flux que vous savez nommer. Le statut juridique de déchet se décide plus tard, dans le fichier de collecte.",
    },

    q6a: {
      title: 'Q6a — Secteur',
      help: 'Le secteur principal du cas, à titre descriptif. Les règles sectorielles de la D4.1 Part 2 suivent le secteur de chaque flux échangé, déclaré dans le tableau des flux.',
      details:
        'Le secteur décrit le cas et ouvre quelques champs spécifiques dans le Data Collection File ; les règles sectorielles de la D4.1 Part 2 suivent le secteur déclaré pour chaque flux, car les chapitres suivent ce qui est échangé. Choisissez la correspondance la plus proche du secteur dominant du cas (l\'acteur qui contribue le plus en masse/énergie/valeur). ' +
        'Exemples : Pâte et papier pour Sokka 2011 (UPM Kymi) ; Ciment / construction pour Hashimoto 2010 (Kawasaki) ; Textile / cuir pour Daddi 2017 (district de tannerie) ; Eaux usées / boues / bio-usines pour Wiktor 2018 ; Chimie / engrais pour Leiva 2025 Escombreras ; Polymères biosourcés pour Briassoulis. ' +
        'Pour les cas mixtes, utilisez Multi-secteur.',
      options: {
        none: '(aucun)',
        agriculture_agrifood_biorefineries: 'Agriculture / agroalimentaire / bioraffineries',
        biobased_polymers: 'Polymères bio-sourcés',
        plastics_packaging: 'Plastiques et emballages',
        pulp_paper: 'Pâte et papier',
        chemicals_fertilizers: 'Chimie / engrais',
        cement_construction: 'Ciment / construction',
        steel_metals: 'Acier et métaux',
        energy_utilities: 'Énergie / services publics',
        wastewater_sludge_biofactories: 'Eaux usées / boues / bio-usines',
        textile_leather: 'Textile / cuir',
        waste_valorization: 'Valorisation des déchets',
        food_production: 'Production alimentaire',
        multi_tenant_urban_building: 'Bâtiment urbain multi-locataires',
        multi_sector: 'Multi-secteur',
        other: "Autre",
        wastewater_biofactories: 'Eaux usées / boues / bio-usines (legacy)',
        agri_food: 'Agroalimentaire / bioraffineries (legacy)',
        process_industry: 'Industrie de process (legacy)',
      },
      plain:
        'Le secteur principal du cas : l\'activité de l\'entreprise qui pèse le plus en masse, énergie ou valeur. Il décrit le cas ; les règles sectorielles des lignes directrices suivent la nature de chaque flux, que vous déclarez dans le tableau des flux. Si le cas couvre plusieurs secteurs, choisissez Multi-secteur.',
    },

    q6b: {
      title: 'Q6b — Maturité de la technologie (TRL)',
      details:
        "TRL de la technologie dominante ou critique du réseau symbiotique. Détermine le choix de la qualité des données d'inventaire (mesurées vs littérature vs estimation d'ingénierie) et le budget d'incertitude en aval. " +
        "C'est le TRL de la technologie clé elle-même, non de son adoption : une technologie mature qui traite le même type d'intrant à la même échelle qu'ailleurs, utilisée pour la première fois dans ce réseau ou cette région, reste TRL 9, et la nouveauté se voit dans la qualité des données (lecture T4.6) ; un procédé mature appliqué à un intrant jamais traité à l'échelle est un échange à faible TRL (D4.1 §9.3.5). " +
        "TRL 9 = pleine exploitation commerciale (Kalundborg, Sokka). " +
        "TRL 7-8 = premier pilote de son genre / unité pré-commerciale. " +
        "TRL 5-6 = prototype validé en laboratoire, démo à l'échelle pertinente. " +
        "TRL <5 = R&D précoce, paillasse uniquement ; grande incertitude, scénarios recommandés.",
      options: {
        TRL9: 'TRL 9 : pleinement opérationnel',
        'TRL7-8': 'TRL 7-8 : pilote / pré-commercial',
        'TRL5-6': 'TRL 5-6 : prototype',
        'TRL<5': 'TRL <5 : recherche et développement à un stade précoce',
      },
      plain:
        "Le degré de maturité de la technologie clé : en exploitation commerciale, premier pilote, prototype, ou encore en laboratoire. Moins elle est mature, plus vos chiffres seront des estimations et non des mesures, et plus le résultat doit porter sa propre incertitude. Jugez la technologie elle-même, non sa nouveauté ici : un procédé éprouvé utilisé pour la première fois dans votre région reste mature, pourvu qu'il traite le même type de matière qu'ailleurs.",
    },

    q7: {
      title: 'Q7 — À quel point les interactions clés sont-elles concentrées ?',
      help: 'Elle fixe la régionalisation de l\'évaluation des impacts. Le transport est modélisé explicitement pour chaque échange, quelle que soit la réponse ; la distance d\'équilibre est demandée pour chaque flux dans le Data Collection File. Partenaires dans des régions ou des pays différents : « Entre régions » ; « Régional » seulement si tous les sites sont dans une même région.',
      envOnly: "Seulement avec la dimension environnementale : la première partie fixe la régionalisation de l'évaluation des impacts ; le marché de référence ci-dessous sert aussi à l'évaluation des coûts.",
      details:
        'D4.1 §12.2.3 : un facteur de caractérisation moyen mondial ou national ne saisit pas la portée d\'un système dont les interactions clés sont intensément locales (ex. une synergie de partage d\'eau dans une région aride). A. Un site ou des installations adjacentes : facteurs spécifiques au lieu pour la rareté de l\'eau, l\'eutrophisation et l\'acidification, et le décalage d\'échelle signalé là où des facteurs régionaux sont appliqués au niveau du site (§12.3.3). B. Au sein d\'une région : facteurs régionalisés, ex. les facteurs par pays de Seppälä / Posch pour un cluster régional (§12.3.3). C. Entre régions ou par-delà les frontières : facteurs spatialement explicites au lieu de chaque émission. Le transport ne dépend jamais de cette réponse : chaque liaison est un processus unitaire distinct du premier plan avec des données primaires, et un SIG ou un outil de calcul d\'itinéraires est recommandé pour chaque échange (§12.3.1). La seconde partie demande le marché d\'où viennent les produits remplacés : les mix d\'arrière-plan et le scénario de référence s\'y rapportent, national ou infranational en règle générale, continental seulement pour les produits échangés à l\'échelle mondiale sans marché infra-continental (§11.3.1).',
      options: {
        A: { label: 'A. Un site', description: 'Un site ou des installations adjacentes : les interactions sont intensément locales.' },
        B: { label: 'B. Régional', description: 'Plusieurs sites au sein d\'une région.' },
        C: { label: 'C. Entre régions', description: 'Sites entre régions ou par-delà les frontières.' },
      },
      market: {
        label: 'Marché de référence : d\'où viendraient les produits remplacés ?',
        help: 'Où les entreprises achèteraient, sans les échanges, ce que les échanges remplacent : pas le marché des produits de la symbiose. Facultatif. Exemple : pour un sous-produit utilisé comme aliment pour animaux, d\'où viendrait le tourteau de soja qu\'il remplace.',
        region: 'Pays ou région',
        regionPlaceholder: 'ex. Italie, Catalogne, UE',
        scope: {
          unset: 'Sans réponse',
          national: 'National',
          sub_national: 'Infranational (une région dans un pays)',
          continental: 'Continental (seulement pour les biens échangés dans le monde entier)',
        },
      },
      plain:
        'À quel point les interactions clés entre les entreprises sont proches : sur un site, au sein d\'une région, ou entre régions ou par-delà les frontières. Cela décide à quelle échelle locale les impacts environnementaux sont évalués : une pollution de l\'eau ou de l\'air à côté d\'un site ne pèse pas comme la même quantité répartie sur un pays. Le transport est compté dans tous les cas. Indiquez ensuite d\'où viendraient sinon les produits que la symbiose remplace : un pays, une région ou, pour les biens échangés dans le monde entier, un continent. Partenaires dans des régions ou des pays différents : « Entre régions » ; « Régional » seulement si tous les sites sont dans une même région.',
    },
    q8: {
      title: 'Q8 — Horizon temporel de l\'étude',
      invalid: "Indiquez les années par un nombre supérieur à 0 (au plus {{max}}) ; l'année d'exploitation entre 1900 et 2200.",
      invalidShort: "années : un nombre supérieur à 0, au plus 500",
      help: 'Facultative. Un seul horizon pour la LCA et le LCC.',
      horizonWarning: 'Au-delà de {{threshold}} ans : l\'étude devra prévoir l\'évolution de l\'énergie et des marchés (arrière-plan futur pour la LCA et le LCC).',
      details: 'Les livrables exigent un seul horizon temporel pour la LCA, le LCC et la S-LCA (D4.2 §11, D4.1 §14). Des scénarios d\'arrière-plan futurs (SSP/RCP) sont ajoutés aux deux lorsque le système fonctionne une année future (D4.1 §9.3.5, §12.3.2), lorsque la technologie clé est en dessous de TRL 7 (Q6b) ou lorsque la période d\'analyse ou la durée de vie des actifs principaux dépasse 15 ans (D4.2 §9.3, qui donne ce chiffre sans source ; il peut être modifié dans les réglages avancés). Sans réponse, l\'année d\'exploitation est celle de l\'étude. La période d\'analyse est la durée couverte par l\'étude ; en règle générale, elle coïncide avec la durée de vie technique des actifs principaux (D4.2 §9). La durée de vie des actifs principaux est aussi la période d\'amortissement de leurs biens d\'équipement, la même en LCA et en LCC (D4.1 §6.3.3, §14.2.2) ; les actifs d\'une autre durée de vie vont dans le fichier de collecte de données.',
      start: {
        label: 'En quelle année le système fonctionne-t-il, ou est-il censé fonctionner ?',
        options: {
          unset: 'Sans réponse',
          now: 'Maintenant : l\'année de l\'étude',
          future: 'Une année future',
        },
        yearPlaceholder: 'ex. 2030',
      },
      period: {
        label: 'Pendant combien d\'années l\'étude suit-elle le système (période d\'analyse ou horizon du projet) ?',
        placeholder: 'ex. 25 ; vide pour une photographie d\'une année',
      },
      lifetime: {
        label: 'Durée de vie technique des actifs principaux : combien de temps les installations durent physiquement, pas l\'horizon du projet (aussi leur période d\'amortissement)',
      },
      placeholder: 'ex. 20',
      unit: 'ans',
      plain:
        'Sur quelles années l\'étude regarde-t-elle le système ? Si elle décrit comment les choses fonctionnent aujourd\'hui, une photographie du présent suffit. Si elle porte sur une installation qui fonctionnera une année ultérieure, ou suit le système sur des décennies, le résultat dépend de l\'évolution de l\'électricité, des carburants et des marchés, et l\'outil vous demande de vous prononcer sur cet avenir : le même avenir pour la lecture environnementale et pour la lecture économique. Si les installations durent plus de 15 ans, l\'étude doit tenir compte de l\'évolution de l\'énergie et des marchés pendant ces années.',
    },
    q9: {
      title: "Q9 — Quelle décision l'étude soutient-elle, et jusqu'où vont ses conséquences ? *",
      help: 'Obligatoire. Elle fixe la situation de modélisation (ILCD A, B, C1 ou C2) ; Q1 décrit seulement le sujet.',
      details: "Le Tableau 1 de D4.1 classe l'étude selon la décision qu'elle soutient et l'échelle de ses conséquences, non selon son objet (D4.1 §4.2.3). Micro (Situation A) est le cas par défaut pour les décisions sur des échanges ou des installations. Structurel (Situation B) s'applique quand la décision change la capacité installée d'un marché : l'ILCD Handbook le suppose quand la demande ou l'offre annuelle que la décision ajoute ou retire à un marché dépasse la capacité que ce marché renouvelle chaque année, en comptant au plus 5 % (ex. 10 Mt d'installations d'une durée de 25 ans renouvellent 0,4 Mt par an). La conception d'un nouveau parc, une restructuration régionale ou un programme exigent ce criblage (Mattila et al. 2012) ; sans lui l'étude reste A, avec B en analyse de sensibilité. Documenter un réseau existant, ou un rapport d'entreprise qui compte ce que ses échanges font économiser ailleurs, relève de la Situation C1 (substitution, §7.2.3) ; le rapport d'une seule entreprise qui exclut tout crédit pour ses échanges relève de la C2 (allocation, sans crédit, §7.2.3), avec des coûts au seul niveau de l'entreprise (choix de conception T4.6).",
      examples: {
        micro: "Par exemple : vous voulez savoir s'il vaut la peine de céder votre sciure à l'usine de granulés voisine, pour lancer, poursuivre ou modifier l'échange.",
        structural: "Par exemple : un programme régional assez grand pour changer ce que produit le marché de la région ; l'analyste doit documenter la vérification du marché. Une Région qui cofinance un méthaniseur pour trois entreprises n'est pas un tel cas : ses effets restent dans les installations (la réponse dont les effets restent dans les installations), sauf si l'analyste montre qu'il change ce qui se construit sur le marché du gaz.",
        none: "Par exemple : vous voulez décrire ce qu'un réseau d'échanges existant rapporte aujourd'hui, pour un rapport, sans rien à décider.",
        corporate_report: "Par exemple : le rapport de durabilité de votre seule entreprise (CSRD, la directive européenne sur le reporting de durabilité) : les bénéfices que vos échanges apportent à d'autres ne sont pas comptés.",
      },
      // guided mode: the one plain term for the ILCD market screening (Fable, UX round 6, P3-09, P4-17)
      optionsPlain: {
        structural: "Elle soutient un choix qui change ce que produit un marché ou un secteur, au-delà de la capacité qu'il renouvelle chaque année (la vérification du marché doit être documentée)",
      },
      options: {
        micro: 'Elle explore ou soutient un choix, même hypothétique et sans décideur nommé, et ses effets restent dans les installations concernées (Situation A)',
        structural: "Elle soutient un choix qui change ce que produit un marché ou un secteur, au-delà de la capacité qu'il renouvelle chaque année (Situation B ; le criblage doit être documenté)",
        none: "Aucun choix : elle documente ce qu'un réseau ou un système existant apporte, y compris ce qu'il fait économiser ailleurs (Situation C1)",
        corporate_report: "Rapport d'une seule entreprise qui exclut tout crédit pour ce que ses échanges évitent ailleurs, p. ex. une comptabilité ESG / CSRD stricte (Situation C2)",
      },
      screening: {
        labelPlain: 'La vérification du marché est-elle documentée ? Autrement dit : la quantité annuelle que la décision ajoute ou retire au marché concerné dépasse-t-elle la capacité que ce marché renouvelle chaque année (au plus 5 %) ? Sans réponse, cela vaut non.',
        label: 'Est-il documenté que la quantité annuelle que la décision ajoute ou retire au marché concerné dépasse la capacité que ce marché renouvelle chaque année (au plus 5 %) ? Sans réponse, cela vaut non.',
        yes: 'Oui, c\'est documenté (Situation B)',
        no: 'Non (Situation A, avec la Situation B en analyse de sensibilité)',
      },
      plain:
        "À quoi sert l'étude ? Le plus souvent, elle explore ou soutient un choix dont les effets restent dans les installations concernées, même quand personne ne doit encore décider. C'est seulement quand le changement dépasse ce que le marché renouvelle chaque année, et que vous pouvez le montrer, que l'étude change de nature ; si vous concevez un nouveau parc, demandez à l'analyste de faire la vérification du marché. Si vous décrivez seulement un réseau qui fonctionne déjà, ou le rapport d'une entreprise sans crédit pour ses échanges, dites-le : chaque cas se modélise différemment.",
    },
    q10: {
      title: 'Q10 — L\'étude sert-elle un objectif public ou un décideur public ? *',
      help: 'Obligatoire quand la dimension économique est active : elle décide si le S-LCC est ajouté.',
      details: 'La D4.2 §2.3 ajoute un LCC sociétal (net tax factor, externalités monétisées, taux d\'actualisation social) quand l\'étude sert un objectif de politique publique ou d\'aménagement du territoire, et le §2.2 lie le choix du type de LCC à la perspective du décideur. Qui décide : l\'organisme qui commande ou utilisera l\'étude. Un partenaire public au sein du réseau (une régie municipale de chauffage urbain, une station d\'épuration publique) ne rend pas à lui seul l\'objectif public : son coût public du capital entre au niveau de l\'entité (D4.2 §9.2) dans un calcul de coûts au niveau de l\'entreprise. Répondez oui quand c\'est cet organisme public qui décide du cas, ou quand un plan ou une politique publique utilisera l\'étude. Une commune qui planifie un éco-parc ou un service public qui dimensionne un raccordement de chauffage urbain répondent oui. Le reporting strict d\'une seule entreprise (Q9 : rapport d\'entreprise, Situation C2) garde le calcul de coûts au niveau de l\'entreprise (choix de conception T4.6), et l\'outil vous le dit.',
      options: {
        yes: 'Oui : un objectif de politique publique ou d\'aménagement, ou un décideur public (ajoute le S-LCC)',
        no: 'Non : une décision privée ou le compte d\'une entreprise, même avec un organisme public parmi les partenaires',
      },
      plain:
        'Répondez oui si l\'étude doit alimenter une décision publique, ou si un organisme public la commande : une municipalité, une région, un service public, un régulateur, un plan. Une seconde lecture économique s\'ajoute alors, du point de vue de la société : les taxes comptées autrement, et les effets que personne ne paie en argent. Pour le compte propre d\'une entreprise, la lecture économique reste au niveau de l\'entreprise. Ce qui compte, c\'est qui commande ou utilisera l\'étude, pas la présence d\'un organisme public dans le réseau. Exemple : une aciérie étudie la vente de chaleur au réseau municipal, répondez non ; la commune décide de se raccorder, répondez oui.',
    },

    q11: {
      title: "Q11 — Que compare l'étude ?",
      help: "Facultative. Elle fixe la base de l'unité fonctionnelle ; sans réponse, l'unité orientée fonction de la D4.1 Part 1 s'applique.",
      details: "La D4.1 Part 2 demande que l'unité fonctionnelle reflète la fonction principale du système (§4.3, §6.3, §8.3) : une unité basée sur l'intrant (p. ex. traitement d'une tonne de déchet) lorsque l'étude compare des filières de gestion d'un déchet ou la performance d'une installation ou d'un service ; une unité basée sur l'extrant (p. ex. 1 kg de produit, 1 MJ d'énergie) lorsqu'elle compare des produits à leurs alternatives de marché ou étaye une allégation de substitution ; un système d'unités fonctionnelles lorsque les deux fonctions sont co-principales (Part 1 §5.3.2). La D4.2 §3.1 demande pour la LCC une unité double (déchet traité + produit obtenu) lorsque la substitution de produit guide l'étude : les deux livrables divergent, l'outil suit la Part 2 pour la LCA et signale l'écart.",
      options: {
        unset: 'Je ne sais pas / rien n\'est comparé (l\'outil utilise une unité fondée sur le service rendu)',
        waste_treatment: "La gestion d'un résidu : filières de traitement, performance d'une installation ou d'un service (unité basée sur l'intrant)",
        product_substitution: "Des produits face aux alternatives du marché : ce que remplace le produit récupéré (unité basée sur l'extrant)",
        co_primary: "Les deux : le service de traitement et les produits comptent autant (système d'unités fonctionnelles)",
      },
      plain:
        "Sur quoi porte vraiment la comparaison ? Si la question est de savoir comment traiter au mieux un résidu (le brûler, le méthaniser, le composter), le résultat se compte par tonne de résidu traité. Si la question est de savoir si le produit récupéré vaut mieux que celui qu'il remplace, il se compte par unité de produit. Si les deux comptent autant, on les compte côte à côte.",
    },
    q12: {
      title: 'Q12 — La symbiose utilise-t-elle des biens dédiés ?',
      help: 'Facultative, posée quand la LCA ou le LCC sont actifs : canalisations, installations, stockages ou équipements construits pour les échanges, aujourd\'hui ou il y a des années, qu\'une seule entreprise ou plusieurs les utilisent.',
      details: 'La D4.2 §4.2 demande si le réseau nécessite de nouveaux actifs dédiés et partagés : dans ce cas, leur CAPEX et leur OPEX courant doivent figurer dans la décomposition des coûts et être répartis entre les partenaires qui en bénéficient. La D4.1 §6.3.3 inclut les biens d\'équipement et infrastructures propres au scénario de symbiose, amortis sur la durée de vie technique de chaque actif (Q8). Avec la LCA et le LCC actives, un oui active aussi les règles qui alignent les biens d\'équipement entre les deux (IR-13, B-06) ; pour les parcs et programmes avec la dimension sociale, les indicateurs S-LCA pour l\'investissement partagé (CIR-08). Le partenaire bénéficiaire peut être une seule entreprise.',
      options: {
        unset: 'Sans réponse',
        yes: 'Oui : quelque chose a été construit pour les échanges (une canalisation, une installation, un séchoir, une cuve), même si une seule entreprise l\'utilise',
        no: 'Non : les échanges n\'utilisent que des biens qui existeraient de toute façon',
      },
      plain:
        'Répondez oui si quelque chose a été construit, ou doit l\'être, pour que les échanges aient lieu : une canalisation, une installation de traitement, une cuve, un séchoir, même construit il y a des années. Son coût et son empreinte entrent alors dans l\'étude et sont imputés à qui en bénéficie : tout à une seule entreprise si elle seule l\'utilise, partagés si plusieurs l\'utilisent.',
    },

    q2dCard: {
      title: 'Scénarios alternatifs (facultatif)',
      help:
        'Toute étude peut comparer des alternatives à sa situation de départ (D4.1 §4.3.3).',
    },

    advancedCard: {
      title: 'Overrides avancés (mode expert)',
      activeKeys_one: '{{count}} clé active',
      activeKeys_other: '{{count}} clés actives',
      invalid: "Paramètres avancés (une valeur n'est pas valide)",
    },
    scopeNotePlain: 'L\'outil ne fait pas les calculs : il vous dit comment l\'étude doit être faite et quelles données collecter. Un analyste fait ensuite les calculs.',
    editing: {
      saved: "Vous modifiez le cas enregistré « {{name}} ».",
      notSaved: "Ces réponses ne sont pas encore enregistrées : établissez la configuration, puis enregistrez le cas depuis la page de résultat.",
    },
  },

  flows: {
    // guided-mode wording of the flows table (UX round 2026-11-03)
    plainHeaders: {
      q5: 'Qui paie qui',
      sector: 'Secteur de ce qui est échangé (facultatif)',
      configuration: 'Type de réemploi (facultatif)',
    },
    q5Note: 'Répondez selon l\'arrangement actuel : convenu, ou prévu si l\'échange n\'existe pas encore. C\'est une hypothèse de départ, pas un résultat : si l\'étude change qui paie qui, revenez le modifier. Choisissez « Personne ne paie, ou ce n\'est pas encore clair » quand c\'est réellement indécis.',
    emptyHint: 'Aucun flux. Ajoutez-en au moins un pour caractériser la Q5 par-flux.',
    headers: { id: 'ID', name: 'Nom', q5: "Qui paie qui (Q5)", sellable: 'Vendable à d\'autres ?', sector: 'Secteur (Partie 2)', configuration: "Configuration (Partie 2)" },
    q5Unset: "— choisir qui paie qui",
    sellable: { unset: '— sans réponse', yes: 'Oui', no: 'Non' },
    sellableHint: "Si le partenaire ne prenait pas ce flux, celui qui le cède pourrait-il le vendre à quelqu'un d'autre à un prix positif ? Oui indique un flux modélisé comme un coproduit. Non n'indique pas à lui seul un déchet : un preneur unique qui paie ce que paierait un acheteur indépendant (le prix du produit que le flux remplace, net de ses coûts supplémentaires pour l'utiliser) indique quand même un coproduit ; un flux cédé gratuitement, ou un paiement qui ne fait que partager les coûts, indique un flux modélisé comme un déchet (D4.1 §8.3.3). Facultatif : le résultat signale quand il ne concorde pas avec qui paie qui.",
    sectorHint: 'Choisissez le chapitre de la D4.1 Part 2 de ce qui est échangé, pas de l\'entreprise : les résidus agricoles et agro-industriels vont en Agroalimentaire (§4) ; les déchets municipaux ou mélangés, biodéchets compris (fraction organique des OMR, déchets alimentaires ménagers), en Valorisation des déchets (§8) ; les boues et eaux usées traitées, même réutilisées comme eau, en Eaux usées (§6) ; un produit ou vecteur énergétique tiré d\'un flux (biométhane, digestat, électricité), dans le chapitre de ce flux. Là où §4 et §8 se recoupent pour les biodéchets, l\'origine décide (lecture T4.6 de la Part 2 §3.3). Facultatif : le résultat liste les règles du chapitre. La D4.1 Part 2 n\'a de chapitres que pour ces secteurs biosourcés : pour l\'acier, le ciment, la chaleur, le papier ou la chimie, choisissez « — aucun de ceux-ci » et seule la Part 1 s\'applique. Le bois et les résidus forestiers (sciure, écorce, lignine, liqueur noire) n\'ont pas de chapitre dans la Part 2 : choisissez « — aucun de ceux-ci ».',
    sectorNone: '— aucun de ceux-ci',
    configurationHint: "La configuration type du flux dans son chapitre de la Part 2 (D4.1 Part 2 §4.1-§8.1) : le résultat indique le produit conventionnel qu'il remplace. Choisissez d'abord le secteur. Si aucune configuration ne correspond à votre flux (par exemple des biodéchets transformés en matériaux ou en bioplastiques, que la Part 2 ne décrit que pour les résidus agro-industriels, §4.1), laissez « aucune de celles-ci / pas de réponse » : une fois le secteur choisi, les règles de son chapitre s'appliquent quand même.",
    configurationNone: "— aucune de celles-ci / pas de réponse",
    plainConfigurationHint: "« Type de réemploi » est facultatif. Si aucun des types listés ne correspond à votre échange (par exemple des biodéchets transformés en matériaux ou en bioplastiques), laissez « aucune de celles-ci / pas de réponse » : les règles du secteur choisi s'appliquent quand même.",
    configurations: {
      agrifood_ad_bioenergy_fertiliser: "Déchets organiques en bioénergie et engrais (méthanisation/compostage)",
      agrifood_feed_bioconversion: "Coproduits agroalimentaires en alimentation animale (bioconversion)",
      agrifood_platform_chemicals: "Résidus agricoles en produits chimiques de base / bioplastiques",
      agrifood_high_value_compounds: "Résidus agro-industriels en composés à haute valeur",
      agrifood_nutrient_recovery: "Récupération de nutriments en amendement / engrais",
      plastics_mechanical_recycling: "Recyclage mécanique (boucle ouverte ou fermée)",
      plastics_chemical_recycling: "Recyclage chimique (thermochimique/dépolymérisation)",
      plastics_reusable_packaging: "Emballages réutilisables (PSS)",
      plastics_biobased_packaging: "Emballages biosourcés / biodégradables",
      plastics_upcycling: "Surcyclage et décontamination pour boucles à haute valeur",
      wastewater_nutrient_recovery: "Récupération de nutriments (P et N) en engrais",
      wastewater_sludge_to_energy: "Eaux usées/boues en énergie (biogaz/cogénération ou épuration)",
      wastewater_sludge_pyrolysis: "Pyrolyse des boues en biochar et vecteurs énergétiques",
      wastewater_water_reuse: "Récupération et réutilisation de l'eau",
      wastewater_screening_srf: "Refus de dégrillage en CSR pour l'industrie",
      wastewater_microalgae: "Bioraffineries de microalgues sur eaux usées",
      textiles_fibre_to_fibre: "Recyclage fibre à fibre (boucle fermée)",
      textiles_downcycling: "Décyclage en non-tissés et composites (boucle ouverte)",
      textiles_chemical_valorisation: "Valorisation chimique en produits biochimiques/monomères",
      textiles_recycled_carbon_fibre: "Fibre de carbone recyclée pour textiles techniques",
      textiles_pss_reuse: "Systèmes produit-service (PSS) et réemploi",
      wv_srf_coprocessing: "OMR/CSR en énergie (co-incinération)",
      wv_biowaste_nutrients_energy: "Biodéchets en nutriments et énergie",
      wv_tailings_construction: "Résidus industriels/stériles en matériaux de construction et métaux",
      wv_weee_urban_mining: "DEEE et mine urbaine",
      wv_plastic_upcycling: "Surcyclage de déchets plastiques (mécanique/thermochimique)",
    },
    namePlaceholder: 'ex. Écorce, scierie → papeterie',
    addButton: 'Ajouter un flux',
    removeAria: 'Supprimer {{id}}',
    options: {
      a: "a. Qui le cède paie qui le reçoit pour s'en débarrasser",
      b: "b. Personne ne paie, ou ce n'est pas encore clair",
      c: "c. Qui le reçoit paie qui le cède",
      d: "d. Les deux installations dépendent l'une de l'autre (l'une a été modifiée pour alimenter l'autre)",
      e: "e. Un seul chiffre total pour tout le réseau",
    },
    plainEmpty: 'Aucun échange. Ajoutez chaque chose qui passe entre les entreprises (lactosérum, sciure, chaleur, eau…).',
    plainNameHint: 'Qui cède et qui reçoit se dessine plus tard, dans l\'éditeur de réseau du Data Collection File ; vous pouvez déjà l\'écrire dans le nom (ex. « Écorce, scierie → papeterie »).',
    plainSectorHint: 'Facultatif. Choisissez un secteur seulement si ce qui est échangé relève d\'un des secteurs biosourcés listés (agroalimentaire, plastiques, eaux usées, textile, déchets). Pour le bois, la sciure, les résidus forestiers ou papetiers, l\'acier, le ciment ou la chaleur, laissez « — aucun de ceux-ci ». Le biogaz, le biométhane ou le digestat prennent le secteur de ce dont ils sont faits : déchets alimentaires ménagers ou municipaux → « Valorisation des déchets » ; résidus agricoles ou agroalimentaires → « Agriculture / agroalimentaire / bioraffineries » ; boues d\'épuration → « Eaux usées / boues / bio-usines ». En cas de doute, laissez : l\'analyste le fixera.',
  },

  scenarios: {
    intro: 'Un scénario change quelques réponses du questionnaire et le moteur le calcule à côté du cas : la page de résultats montre ce que le changement fait à la configuration et aux obligations. Qui paie qui peut changer par flux. Où vont les flux (en décharge au lieu d\'un partenaire, un nouveau partenaire, un partenaire qui part) se dessine comme réseau propre du scénario dans l\'éditeur de réseau du Data Collection File, et la comparaison dit ce qui change ; distances et prix restent dans les hypothèses de scénario de chaque flux. Aucun résultat n\'est calculé à partir des réseaux.',
    emptyHint: 'Aucun scénario alternatif.',
    headers: { id: 'ID', label: 'Étiquette' },
    labelPlaceholder: 'ex. Expansion future / TRL9 ramp-up',
    addButton: 'Ajouter un scénario',
    removeAria: 'Supprimer {{id}}',
    removeButton: 'Supprimer',
    removeConfirm_zero: 'Supprimer le scénario « {{name}} » ?',
    removeConfirm_one: 'Supprimer le scénario « {{name}} » et sa modification ?',
    removeConfirm_other: 'Supprimer le scénario « {{name}} » et ses {{count}} modifications ?',
    removeConfirmNetwork: 'Le réseau dessiné pour ce scénario dans le Data Collection File est conservé, mais aucun scénario ne l\'utilise plus et il ne figure pas dans les fichiers.',
    addChange: "Ajouter une modification",
    pickQuestion: "Question",
    newAnswer: "Nouvelle réponse",
    flowQ5Title: 'Qui paie qui, par flux',
    removeChange: "Retirer cette modification",
    noChanges: "Aucune modification : le scénario est identique au cas.",
    jsonToggle: "Modifier en JSON (experts)",
    otherKeys_one: "{{count}} autre modification en JSON",
    otherKeys_other: "{{count}} autres modifications en JSON",
    changesCount_one: "{{count}} modification",
    changesCount_other: "{{count}} modifications",
    questions: {
      screening: "L'analyse du marché est-elle documentée ?",
      longStanding: "Le réseau fonctionne-t-il depuis si longtemps que les alternatives qu'il a remplacées ne seraient plus construites aujourd'hui ?",
      startYear: "Année d'exploitation",
      marketRegion: "Marché de référence : pays ou région",
      marketScope: "Marché de référence : étendue",
    },
    notAnswered: "sans réponse",
    noneChosen: "aucune",
    invalidJson: "Scénarios alternatifs : le JSON de {{names}} est illisible",
  },

  advanced: {
    intro: "Réglages du mode expert : les trois paramètres que le moteur lit. Un paramètre laissé vide garde la valeur par défaut.",
    headers: { key: 'Clé', value: 'Valeur', hint: 'Astuce', custom: 'custom' },
    examplePlaceholder: 'ex. {{example}}',
    clearAria: 'Effacer {{key}}',
    removeAria: 'Supprimer {{key}}',
    hints: {
      slca_framework_override: "Mettre à 'absolute' pour tester L1 BLOCK 2 (avec Q3.soc=true)",
      asset_lifetime: 'Années (ancien ; utilisé si la durée de vie de Q8 est vide) ; un horizon au-delà du seuil (15 par défaut) ajoute l\'arrière-plan futur à la LCA et au LCC (lca_mc_21, lcc_hc_23, CIR-01)',
      future_background_threshold_years:
        'Années. L\'horizon d\'étude au-delà duquel la LCA et le LCC exigent un arrière-plan futur (lca_mc_21, lcc_hc_23, CIR-01). Par défaut 15, le chiffre que le D4.2 §9.3 donne sans source ; si vous le changez, justifiez-le dans la charte méthodologique',
    },
    invalid: {
      years: "Années : un nombre supérieur à 0, au plus 500.",
      absolute: "La seule valeur lue est « absolute ».",
    },
    notRead: "Le moteur ne le lit pas : supprimez-le.",
  },

  narrative: {
    ilcd: {
      'ILCD Situation A': {
        title: 'Aide à la décision aux conséquences limitées (situation ILCD A)',
        short: 'Aide à la décision au niveau micro : l\'échange est trop petit pour modifier le système d\'arrière-plan. Modélisation attributionnelle, avec substitution sur le mix de marché moyen.',
        detail: 'L\'échange concerne les acteurs impliqués, pas ce que l\'économie dans son ensemble produit ni la manière de le produire. On modélise donc avec des données moyennes, de type comptable, et on représente ce que la symbiose remplace par substitution du mix moyen du marché : le mix électrique national pour l\'électricité, la production vierge moyenne pour une matière. La D4.1 met explicitement en garde contre le recours à la modélisation conséquentielle au seul motif qu\'une décision est prise.',
      },
      'ILCD Situation B': {
        title: 'Aide à la décision aux conséquences structurelles (situation ILCD B)',
        short: 'Aide à la décision au niveau méso/macro : la décision provoque un changement structurel de l\'arrière-plan, donc modélisation conséquentielle sur la technologie marginale. Le D4.1 demande de prouver cette échelle avant de la choisir.',
        detail: 'La décision est assez grande pour déplacer la capacité installée ou la production d\'une technologie donnée. La modélisation devient conséquentielle, et ce que la symbiose remplace est la technologie marginale, identifiée par une analyse de marché plutôt que prise comme mix moyen. La charge de la preuve vous revient : cette voie doit être démontrée, pas supposée.',
      },
      'ILCD Situation C1': {
        title: 'Documenter un réseau existant (situation ILCD C1)',
        short: 'Comptabilité avec interactions : documenter ce qu\'un réseau existant apporte à l\'économie au sens large. Substitution sur le mix de marché moyen, comme en Situation A.',
        detail: 'Vous documentez un réseau qui existe au lieu d\'appuyer une décision : l\'étude est donc descriptive. Mais comme il s\'agit de montrer ce que le réseau apporte à l\'économie au sens large, la multifonctionnalité se résout quand même par substitution au mix moyen du marché, soit en pratique la même règle que la Situation A.',
      },
      'ILCD Situation C2': {
        title: 'Comptabilité stricte d’une seule entreprise (situation ILCD C2)',
        short: 'Comptabilité stricte pour un seul partenaire isolé : allocation, sans crédits de substitution.',
        detail: 'Comptabilité stricte d\'un seul partenaire pris isolément, typiquement le reporting d\'entreprise. La multifonctionnalité se résout par allocation, et aucun crédit n\'est revendiqué pour ce que la symbiose remplace ailleurs : le chiffre décrit la part des charges de ce partenaire, pas le bénéfice produit par le réseau.',
      },
    },
    lcc: {
      'deactivated': {
        short: 'Pas d\'analyse économique : la dimension économique est désactivée en Q3.',
        detail: 'Aucune dimension économique n\'est sélectionnée en Q3 : l\'outil ne configure donc aucun calcul de coûts. Si le cas a besoin d\'un business case, ce qui est généralement le cas pour une symbiose que plusieurs entreprises doivent signer, revenez à Q3 et activez la dimension économique.',
      },
      'C+E': {
        short: 'LCC conventionnel (les flux de trésorerie réels de l\'entreprise) plus LCC environnemental (la chaîne de valeur, sur les mêmes frontières que la LCA).',
        detail: 'Deux vues en parallèle. Le LCC conventionnel dit si l\'opération est rentable pour chaque entreprise : flux de trésorerie réels, taxes et redevances comptées comme coûts, subventions comme réductions. Le LCC environnemental élargit le périmètre à tous les acteurs du cycle de vie et reste cohérent avec la LCA parallèle, pour que les deux se lisent côte à côte. Attention au double comptage : une taxe carbone ou une taxe de mise en décharge déjà présente dans les flux de trésorerie ne doit pas réapparaître comme externalité monétisée.',
      },
      'C+E+S': {
        short: 'LCC conventionnel et environnemental plus LCC sociétal : taxes et subventions ajustées par le Net Tax Factor, impacts environnementaux monétisés.',
        detail: 'Aux vues de l\'entreprise et de la chaîne de valeur s\'ajoute la vue du bien-être collectif. Les taxes et les subventions sont des transferts au sein de la société et non des coûts réels pour elle : elles sont exclues ou converties en prix fictifs au moyen du Net Tax Factor, et les impacts environnementaux de la LCA parallèle sont monétisés. C\'est la configuration qu\'exige une décision publique, et c\'est pourquoi un objectif public ou politique l\'introduit.',
      },
      'C-LCC': {
        short: 'LCC conventionnel uniquement : la perspective de l\'entreprise, équivalente à une analyse du coût total de possession.',
        detail: 'Seule la perspective de l\'entreprise. Chaque instrument de politique est un flux de trésorerie réel : taxes et redevances sont des coûts, les subventions réduisent le capex ou l\'opex. C\'est le bon cadre pour le reporting d\'entreprise, et il ne dit volontairement rien des effets sur la chaîne de valeur ou sur la société : les revendiquer dépasserait ce qu\'un compte à acteur unique peut soutenir.',
      },
      'C+N': {
        short: 'LCC conventionnel pour chaque partenaire, consolidé au niveau du réseau. Pas de LCC environnemental : le cas n\'a pas de LCA avec laquelle rester cohérent.',
        detail: 'D\'abord les flux de trésorerie réels de chaque entreprise, puis les mêmes comptes additionnés sur le réseau, où les paiements entre partenaires s\'annulent. Le LCC environnemental est laissé de côté car le D4.2 le construit sur la frontière d\'une LCA parallèle, et le cas n\'évalue pas la dimension environnementale. Activez la dimension environnementale en Q3 si l\'étude a besoin de la vue chaîne de valeur.',
      },
      'C+N+S': {
        short: 'LCC conventionnel par partenaire et pour le réseau, plus LCC sociétal avec le Net Tax Factor. Sans LCA, les impacts environnementaux ne sont pas monétisés.',
        detail: 'Les comptes de l\'entreprise et du réseau comme ci-dessus, plus la vue du bien-être dont une décision publique a besoin : taxes et subventions converties par le Net Tax Factor, un taux d\'actualisation social et une frontière qui va jusqu\'à la fin de vie. Il manque la monétisation des impacts environnementaux, qui exige les résultats d\'une LCA parallèle : activez la dimension environnementale en Q3 pour l\'ajouter.',
      },
    },
    slca: {
      'active': {
        short: 'S-LCA active : indicateurs sociaux par groupe de parties prenantes.',
        detail: 'La dimension sociale est active. Chaque groupe de parties prenantes (travailleurs, consommateurs, communautés locales, acteurs de la chaîne de valeur) est relié aux processus qui le concernent, puis aux sous-catégories d\'impact et aux indicateurs. Ce rattachement ne vaut que par la concertation qui le sous-tend : parler avec les groupes concernés fait partie de la collecte des données, ce n\'est pas un supplément facultatif.',
      },
      'deactivated': {
        short: 'S-LCA non activée : la dimension sociale est désactivée en Q3.',
        detail: 'Aucune dimension sociale n\'est sélectionnée en Q3 : ni cartographie des parties prenantes ni indicateur social ne sont configurés. Activez-la en Q3 si le cas doit dire quelque chose des travailleurs ou des communautés locales, ce qui est généralement le cas quand une symbiose est présentée à une commune ou à une communauté.',
      },
    },
  },

  result: {
    // guided mode: notes in plain words (UX round 4)
    engineNotesPlain: {
      flow_freedom_to_act_settles: {
        co_product: "Flux « {{flow}} » : vous avez dit que personne ne paie (ou que ce n'est pas encore clair), mais que quelqu'un d'autre l'achèterait : l'étude ne le modélisera donc pas comme un déchet. C'est correct ; l'analyste décide comment le compter.",
        waste: "Flux « {{flow}} » : vous avez dit que personne ne paie et que personne d'autre ne l'achèterait : l'étude peut le modéliser comme un déchet, sans charge de votre côté. L'analyste le vérifie.",
      },
      // guided wording of the notes on the answers (UX round 6, P2-11, P3-09, P3-10; decided by Fable)
      flow_sellable_but_waste: "Pour « {{flow}} », vous avez dit que qui le cède paie pour qu'on l'enlève, mais aussi que quelqu'un d'autre l'achèterait. Les deux réponses ne concordent pas : un flux que quelqu'un achèterait n'est pas un déchet, et porte une part des charges de sa production. Revérifiez qui paie qui pour ce flux.",
      flow_price_without_market: "Pour « {{flow}} », vous avez dit que qui le reçoit le paie, mais que personne d'autre ne l'achèterait. Avec un seul acheteur, c'est le prix qui décide : si qui le reçoit paie ce que vaut le flux à la place du produit qu'il remplace, c'est un produit ; si le paiement ne fait que partager des coûts, c'est un déchet. L'analyste vérifie le prix.",
      flow_interdependent_but_marketable: "Pour « {{flow}} », vous avez dit que les deux installations dépendent l'une de l'autre (l'une a été modifiée pour alimenter l'autre), et aussi que quelqu'un d'autre l'achèterait. Les deux peuvent être vrais. Si la modification a été faite pour les besoins de ce partenaire, gardez votre réponse ; si elle a été faite pour vendre le flux à n'importe qui (un séchoir qui fait de la pulpe un aliment pour animaux que tout le monde peut acheter), qui le reçoit paie un produit qui a une valeur, et l'équipement compte comme construit pour les échanges. Cette remarque ne change pas vos réponses.",
      design_without_screening: "Cette étude conçoit, élargit ou réorganise un réseau. Demandez à l'analyste de faire la vérification du marché : le réseau est-il assez grand pour changer ce que produit le marché dans son ensemble ? Tant que ce n'est pas montré, l'étude traite les effets comme limités aux installations concernées, et mène à côté, comme contrôle, la lecture à plus grande échelle.",
      structural_without_screening: "Vous avez dit que la décision change ce que produit un marché, mais la vérification du marché n'est pas documentée. Tant qu'elle ne l'est pas, l'étude traite les effets comme limités aux installations concernées, et mène à côté, comme contrôle, la lecture à plus grande échelle.",
      structural_screening_missing: "Vous avez dit que la décision change ce que produit un marché, mais vous n'avez pas dit si la vérification du marché est documentée. Tant qu'elle ne l'est pas, l'étude traite les effets comme limités aux installations concernées, et mène à côté, comme contrôle, la lecture à plus grande échelle. Répondez à la question qui suit quand elle le sera.",
      case_sector_without_flow: "Le secteur que vous avez donné au cas ({{chapter}}) a ses propres règles, mais aucun flux du tableau ne porte ce secteur : elles ne sont donc pas listées. Attribuez-le, dans le tableau des flux, aux flux qui en relèvent (flux encore sans secteur : {{flows}}). Le biogaz, le biométhane ou le digestat prennent le secteur de ce dont ils sont faits : déchets alimentaires ménagers ou municipaux → « Valorisation des déchets » ; résidus agricoles ou agroalimentaires → « Agriculture / agroalimentaire / bioraffineries » ; boues d'épuration → « Eaux usées / boues / bio-usines ».",
      study_purpose_vs_q2: {
        analysis: "Vous avez dit que l'étude évalue le fonctionnement d'un réseau existant, mais aussi que les échanges qu'elle mesure n'ont pas encore lieu. Revérifiez les deux réponses.",
        design: "Vous avez dit que l'étude conçoit un réseau nouveau, planifié, mais aussi que les échanges qu'elle mesure ont déjà lieu. Revérifiez les deux réponses.",
      },
      running_but_future: "Vous avez dit que les échanges ont déjà lieu, mais aussi que le système fonctionne une année future, ou que la technologie clé est encore un prototype ou au stade du laboratoire. Un échange qui fonctionne déjà se mesure aujourd'hui : revérifiez ces réponses. En attendant, ce à quoi l'étude compare suit la première réponse, et l'électricité, les combustibles et les matériaux futurs suivent les autres.",
      documentation_vs_ex_ante: "Vous avez dit que l'étude documente ce qui se passe déjà, sans décision à soutenir, mais aussi que les échanges n'ont pas encore lieu. Vérifiez que c'est bien ce que vous voulez dire.",
    },
    // guided mode: what the result means for a non-analyst (UX round 2026-11-03)
    guided: {
      title: 'Ce que cela signifie pour vous',
      lead: 'L\'outil a établi comment l\'étude de votre cas doit être conçue et de quelles données elle a besoin. Il ne calcule pas si l\'échange est rentable ou bon pour l\'environnement : c\'est le travail d\'un analyste ou d\'un consultant, avec les données que vous collectez.',
      step1: 'Enregistrez le cas pour le retrouver. Il faut un compte gratuit ; sans compte, le cas reste seulement dans ce navigateur.',
      step2: 'Ouvrez le Data Collection File, dessinez les entreprises et les échanges, puis téléchargez l\'Excel : vos équipes remplissent les feuilles sur les acteurs, les flux, la logistique et les coûts.',
      step3: 'Remettez le fichier et le rapport à qui réalisera l\'étude (un analyste, un consultant, une université) : les points techniques plus bas sont pour lui.',
      analystTitle: 'Points de décision pour l\'analyste ({{count}})',
      obligationsTitle: 'Obligations pour l\'analyste ({{count}})',
      step1Saved: '✓ Enregistré sous « {{name}} » : vous le retrouvez dans Mes cas.',
      step1SignedIn: 'Enregistrez le cas pour le retrouver dans Mes cas.',
    },
    // a study with no LCA is headed by its costing (decided by Fable, UX round 2026-11-03)
    lccTitle: {
      'C+N': 'LCC conventionnel par partenaire, consolidé au niveau du réseau',
      'C+N+S': 'LCC conventionnel par partenaire et réseau, plus LCC sociétal',
      'C-LCC': 'LCC conventionnel d\'une seule entreprise',
      'C+E': 'LCC conventionnel et environnemental',
      'C+E+S': 'LCC conventionnel, environnemental et sociétal',
    },
    lccBadge: {
      'C+E': 'C-LCC + E-LCC',
      'C+E+S': 'C-LCC + E-LCC + S-LCC',
      'C+N': 'C-LCC par partenaire + réseau',
      'C+N+S': 'C-LCC par partenaire + réseau + S-LCC',
      'C-LCC': 'C-LCC',
    },
    situationBadge: {
      A: 'Situation ILCD A',
      B: 'Situation ILCD B',
      C1: 'Situation ILCD C1',
      C2: 'Situation ILCD C2',
    },
    verdictWhy: "Pourquoi : vous avez répondu « {{answer}} » (Q9)",
    verdictWhyQ1: "Pourquoi : Q9 n'a pas de réponse, la situation est donc déduite de ce que vous analysez (Q1)",
    verdictWhyLcc: "Pourquoi : {{reason}}",
    config: {
      title: 'Votre configuration',
      lead: 'Ce que vos réponses ont décidé, dans les termes des livrables. Ouvrez une ligne pour lire le texte du moteur, en anglais, avec la section dont il provient.',
      nodeText: 'Texte du moteur (anglais)',
      labels: {
        environment: "Effets environnementaux",
        review: "Contrôle indépendant",
        whatMeasured: "Ce qui est mesuré",
        flows: "Traitement de chaque flux dans le modèle",
        claim: 'Affirmation comparative',
        purpose: 'Type d\'étude',
        lcc: 'Coûts',
        slca: 'Évaluation sociale',
        horizon: 'Horizon de l\'étude',
        prospective: 'Données prospectives',
        reference: 'Scénario de référence',
        fu: 'Unité fonctionnelle',
        regional: 'Impacts locaux',
        sectors: 'Règles sectorielles',
        shared: 'Biens dédiés',
        claimPublic: 'Comparaisons',
        multifunctionality: 'Multifonctionnalité',
        flowsLcc: 'Coût de chaque flux',
        fuLcc: 'Équivalent fonctionnel',
        communityRegional: 'Effets près des installations',
        transport: 'Transports',
        fieldSpreading: 'Ce qui est épandu sur les champs',
        notCovered: 'Ce qui n\'est pas couvert',
      },
      values: {
        endUser: {
          environmentOn: "Oui : l'étude compte les émissions et les ressources utilisées par tout l'échange, transport compris.",
          environmentOff: "Non : les effets environnementaux ne sont pas évalués dans cette étude.",
          fu_waste_treatment: "Le traitement du résidu qu'une entreprise cède, pas le produit que vous achetez",
          fu_product_substitution: "Les produits que l'échange fabrique et les produits qu'ils remplacent",
          fu_co_primary: "Les deux : le traitement du résidu et les produits qui en sont tirés",
          fu_function: "Le service que l'échange rend dans son ensemble",
          fuLcc_waste_treatment: "Le traitement du résidu qu'une entreprise cède, pas le produit que vous achetez",
          fuLcc_dual: "Les deux : le résidu traité et ce que l'échange produit",
          fuLcc_function: "Les services que l'échange rend dans son ensemble",
        },
        community: {
          slcaOn: 'Oui : les effets sociaux sont évalués groupe par groupe : travailleurs, communauté locale, consommateurs. Les groupes interrogés sont choisis par la personne qui réalise l\'étude (D4.3 §5.1, §6.2).',
          slcaOff: "Non : les effets sociaux ne sont pas évalués. Si les habitants veulent être entendus, demandez à la personne qui réalise l'étude de les ajouter.",
          regional: 'Les effets locaux sur l\'air, l\'eau et le sol (particules fines, acidification, excès de nutriments, consommation d\'eau) sont évalués avec des données {{where}}, pas des moyennes mondiales (D4.1 §13.3.3).',
          where_A: "du site des installations",
          where_B: "de la région ou du pays des installations",
          where_C: 'du territoire de chaque émission',
          where_unset: "du pays des installations",
          transport: 'Chaque échange est étudié avec son transport : camions ou canalisations, itinéraires et distances réels, chargements et retours à vide, et la distance au-delà de laquelle le camionnage annule le bénéfice (D4.1 §13.3.1).',
          transportLcc: 'Le coût du transport de chaque échange, et la distance au-delà de laquelle il n\'est plus rentable (D4.2 §4.3).',
          fieldSpreading: 'L\'étude compte ce qui se passe quand le digestat, le compost ou l\'engrais récupéré sont épandus sur les champs : ammoniac dans l\'air, nitrates dans l\'eau (D4.1 Part 2 §4.3.3, §6.3.3).',
          notCovered: "Les odeurs et le bruit ne sont pas des catégories d'impact de ces lignes directrices (la D4.1 Part 2 §9.3 les cite parmi les effets habituellement laissés de côté) ; l'air, l'eau et la toxicité locaux le sont. Les odeurs et le bruit sont en général examinés lors de l'autorisation des installations, pas dans cette étude : pour eux, adressez-vous à votre commune ou à l'autorité qui délivre l'autorisation. Tout effet local que l'étude laisse de côté doit être déclaré comme angle mort connu (D4.1 §12.3.5) : vous pouvez demander à la personne qui a préparé l'étude de les nommer.",
        },
        flowCost: {
          a: "tarif de prise en charge : celui qui le cède paie le tarif négocié ; les coûts amont restent hors du calcul (coût nul) seulement si le résidu est inévitable (D4.2 §6.3)",
          b: "prix de cession nul : personne ne paie ; les coûts amont restent hors du calcul (coût nul) seulement si le résidu est inévitable, sinon le flux est modélisé comme un coproduit",
          c: "prix positif : celui qui le reçoit paie le prix négocié, et le flux est modélisé comme un coproduit",
          d: "prix de cession négocié : un coproduit déterminant, donc le coût nul ne s'applique pas (D4.1 §8.3.6, étape 2)",
          e: "agrégé dans la source : donner un prix à chaque flux que l'on peut nommer",
        },
        noChapter: "Aucun chapitre de la D4.1 Part 2 ne concerne les flux déclarés : seule la Part 1 s'applique",
        flowTreatment: {
          waste: "charge nulle : modélisé comme un déchet, sans charge pour celui qui le reçoit à partir du point où le résidu atteint pour la première fois une valeur non négative (D4.1 §8.3.6 étape 4) ; dans l'E-LCC, coût nul seulement si le résidu est aussi inévitable (D4.2 §6.3)",
          wasteLca: "charge nulle : modélisé comme un déchet, sans charge pour celui qui le reçoit à partir du point où le résidu atteint pour la première fois une valeur non négative (D4.1 §8.3.6 étape 4)",
          evt: "test de valeur économique : qui paie qui n'est pas fixé, donc les deux lectures, charge nulle et substitution, sont présentées avec une analyse de sensibilité (D4.1 §8.3.2)",
          coproduct: "substitution : modélisé comme un coproduit, pas de charge nulle ; il déplace le produit qu'il remplace, corrigé par le facteur de qualité Q (D4.1 §8.3.6 étape 3)",
          integrated: "un seul système multifonctionnel étendu : modélisé comme un coproduit déterminant, jamais à charge nulle (D4.1 §8.3.6 étape 2) ; l'E-LCC suit la même répartition et valorise le flux au prix de marché de ce qu'il remplace ; le C-LCC utilise le prix de cession négocié",
          integratedLca: "un seul système multifonctionnel étendu : modélisé comme un coproduit déterminant, jamais à charge nulle (D4.1 §8.3.6 étape 2)",
          allocation: "allocation au lieu de la substitution : pas de crédits de substitution, la comptabilité d'une seule entreprise (D4.1 §7.2.3) ; un déchet entrant garde son point de charge nulle (§8.3.6 étape 4)",
          aggregated: "agrégé dans la source : classer chaque flux qui peut être nommé, pas de règle pour tout le réseau (D4.1 §8.3.1)",
        },
        claim: 'Affirmation comparative divulguée au public (supériorité ou équivalence) : revue critique par un panel d\'au moins trois experts indépendants, pas de pondération',
        claimNone: 'Pas d\'affirmation comparative divulguée au public',
        claimPolicy: "Pas d'affirmation comparative divulguée au public ; alignement sur les politiques de l'UE (Q4 = D) : un panel indépendant d'au moins trois experts est recommandé, choix de T4.6 (obligatoire seulement pour une affirmation comparative publique, D4.1 §15.3.4)",
        claimPublic: { none: 'Cette étude n\'a pas pour but de dire qu\'un produit est meilleur qu\'un autre, ou équivalent.', claim: 'L\'étude soutiendra une affirmation publique selon laquelle cet échange est meilleur qu\'une alternative, ou équivalent ; des experts indépendants doivent d\'abord la revoir.', policy: 'L\'étude suit la méthode européenne d\'empreinte environnementale ; elle n\'affirme pas qu\'un produit soit meilleur qu\'un autre.' },
        scope_continental: 'continental',
        scope_sub_national: 'infranational',
        scope_national: 'national',
        slcaOff: 'Non incluse',
        reference_c2: "Non utilisé pour des crédits : allocation, pas de substitution (D4.1 §7.2.3) ; présenté seulement pour comparaison",
        reference_c2Lcc: "Non utilisé pour des crédits dans la LCA : allocation, pas de substitution (D4.1 §7.2.3). L'évaluation des coûts confronte quand même ses coûts évités à ce que l'entreprise ferait sans l'échange (D4.2 §5.3)",
        reference_c2LccOnly: "Ce que l'entreprise ferait sans l'échange : la filière d'élimination ou l'achat qu'elle évite (D4.2 §5.3)",
        horizonFuture: 'Arrière-plan futur : électricité, combustibles et matériaux tels qu\'attendus dans les années à venir (scénarios climatiques et économiques SSP/RCP)',
        prospectiveScaleUp: 'Données de laboratoire ou de pilote portées à l\'échelle industrielle, pas de façon linéaire',
        prospectivePedigree: 'Qualité de chaque donnée notée sur les cinq indicateurs Pedigree',
        horizonPresent: 'Arrière-plan actuel',
        reference_hnsrs: 'Ce que ferait aujourd\'hui chaque entreprise sans les liens (scénario de référence non symbiotique hypothétique, HNSRS)',
        reference_modern: 'Un contrefactuel moderne : ce que ferait aujourd\'hui chaque entreprise sans les liens (scénario de référence non symbiotique hypothétique, HNSRS)',
        reference_cnsrs: 'Le scénario sans la symbiose, sur l\'horizon de l\'étude (scénario de référence non symbiotique actuel, CNSRS)',
        market: 'marché : {{market}}',
        fu_waste_treatment: "Fondée sur l'entrée : le traitement du résidu entrant",
        fu_product_substitution: 'Fondée sur la sortie : les produits et ce qu\'ils remplacent',
        fu_co_primary: 'Un système d\'unités fonctionnelles : traitement et produits ensemble',
        fu_function: 'Orientée fonction, autour du service rendu',
        regional_A: 'Facteurs de caractérisation propres au site pour l\'eau, l\'eutrophisation et l\'acidification',
        regional_B: 'Facteurs de caractérisation régionaux ou par pays',
        regional_C: 'Facteurs par pays ou région pour le territoire de chaque émission',
        regional_unset: 'Facteurs propres au site là où les interactions clés sont intensément locales',
        shared: 'Leur CAPEX et leur OPEX dans la ventilation des coûts, imputés aux partenaires qui en bénéficient (tout à une seule entreprise si elle seule les utilise)',
        sharedLca: 'Leur production et leur fin de vie inventoriées dans la LCA et amorties sur la durée de vie technique de chaque bien (D4.1 §6.3.3)',
        multiSubstitution: 'Substitution (extension du système) au mix moyen du marché, avec le facteur de qualité Q',
        multiConsequential: 'Conséquentiel : substitution à la technologie marginale',
        multiAllocation: 'Allocation : aucun crédit de substitution',
        multiPefSubstitutionFull: "Circular Footprint Formula du PEF (Q4 = D) : charges et crédits répartis avec les paramètres A, B, Q et R, la voie médiane entre allocation et substitution complète (D4.1 §7.3.3), obligatoire pour les études alignées sur les politiques de l'UE (§7.3.2)",
        multiPefConsequential: "; la Circular Footprint Formula du PEF, que la D4.1 §7.3.2 dit obligatoire pour les études alignées sur les politiques de l'UE, est exécutée comme analyse de sensibilité : un choix de T4.6 pour la situation B, où le modèle conséquentiel prévaut (Q4 = D)",
        multiPefAllocation: "; la CFF ne s'applique pas : la comptabilité d'une seule entreprise alloue et ne prend pas de crédits (D4.1 §7.2.3)",
        fuLcc_waste_treatment: "Fondé sur l'entrée : le traitement du résidu entrant (D4.2 §3.1)",
        fuLcc_dual: "Double : le résidu traité et le produit généré, chacun avec ses coûts évités et ses recettes (D4.2 §3.1)",
        fuLcc_function: 'Le portefeuille de fonctions que le réseau assure, chacune avec ses coûts évités et ses recettes (D4.2 §3.1)',
      },
      why: {
        noChapter: "la Part 2 couvre cinq secteurs biosourcés et aucun flux n'est déclaré dans l'un d'eux",
        flows: "qui paie qui pour chaque flux (Q5)",
        horizonUnanswered: "aucune année d'exploitation, période, durée de vie ou maturité technologique indiquée : le présent est supposé ; si les installations fonctionneront au-delà de {{threshold}} ans, répondez à Q8",
        lccNoPolicyNoLca: "pas d'objectif public (Q10) : les coûts de chaque partenaire, consolidés pour le réseau",
        slcaOff: 'la dimension sociale n\'est pas sélectionnée (Q3)',
        claim: 'les résultats soutiendront une affirmation comparative divulguée au public, de supériorité ou d\'équivalence (Q4 = C)',
        horizonFutureGeneric: 'l\'horizon de l\'étude atteint le futur',
        horizonFutureYear: 'le système fonctionne une année future',
        label: 'Pourquoi :',
        lccC2: 'rapport strict d\'une seule entreprise : coûts au niveau de l\'entreprise seulement',
        referenceC2: "reporting strict d'une seule entreprise : allocation, aucun crédit pour ce que la symbiose remplace (D4.1 §7.2.3)",
        referenceC2LccOnly: "reporting strict d'une seule entreprise : les coûts évités de ses propres comptes, aucun crédit pour ce que la symbiose remplace (D4.2 §5.3)",
        claimPolicy: "les résultats appuieront l'alignement sur les politiques de l'UE (Q4 = D)",
        lccNoLca: 'sans dimension environnementale : pas d\'E-LCC à aligner',
        lccPolicy: 'vous avez répondu que l\'étude sert un objectif public (Q10)',
        lccPolicyInferred: 'déduit de Q1, car Q10 est sans réponse',
        lccNoPolicy: 'pas d\'objectif public (Q10) : points de vue de l\'entreprise et de la chaîne de valeur',
        horizonYear: 'le système fonctionne en {{year}}',
        horizonTrl: 'la technologie clé est sous TRL 7',
        horizonPeriod: 'l\'étude suit le système pendant {{years}} ans, plus de {{threshold}}',
        horizonLifetime: 'les actifs durent {{years}} ans, plus de {{threshold}}',
        horizonPresentYear: "exploitation dans l'année actuelle",
        horizonPresentTrl: "technologie à TRL 7 ou plus (Q6b)",
        horizonPresentPeriod: "une période d'analyse de {{years}} ans, dans les {{threshold}}",
        horizonPresentLifetime: "des biens qui durent {{years}} ans, dans les {{threshold}}",
        horizonPresentMissing: "aucune période d'analyse ni durée de vie des biens indiquée : répondez à Q8 si les installations ou les biens fonctionnent au-delà de {{threshold}} ans",
        referenceNotYet: 'les échanges n\'ont pas encore lieu (Q2)',
        referenceRunning: 'les échanges ont déjà lieu (Q2)',
        referenceLongStanding: 'le réseau fonctionne depuis de nombreuses années (Q2)',
        fuGoal: 'l\'étude compare : {{goal}}',
        fuDefault: 'ce que l\'étude compare est sans réponse (Q11)',
        regionalUnset: 'la concentration des interactions est sans réponse (Q7)',
        sectors: 'les chapitres suivent le secteur déclaré pour chaque flux',
        shared: 'la symbiose utilise des biens dédiés (Q12)',
        multifunctionality: 'la situation ILCD (Q9)',
        horizonLifetimeOnly: 'les biens durent {{years}} ans, plus de {{threshold}} : l\'arrière-plan est projeté sur leur amortissement même si l\'étude décrit l\'année actuelle (D4.2 §9.3 ; le seuil se modifie dans les paramètres avancés)',
        referenceNoLca: 'le calcul des coûts utilise le scénario de référence qu\'utiliserait une LCA en Situation ILCD {{situation}} (D4.2 §4.1) ; la situation ne prescrit aucun modèle de coûts',
      },
    },
    notes: { title: 'Remarques sur vos réponses' },
    // guided mode: the configuration rows in plain words (UX round 6, P3-12; decided by Fable)
    configPlain: {
      lcc: {
        'C+E': "Les coûts que chaque entreprise paie et encaisse réellement, et les coûts le long de toute la chaîne de valeur, tracés avec la même limite que l'étude environnementale.",
        'C+E+S': "Les coûts de chaque entreprise, de la chaîne de valeur et de la société dans son ensemble : impôts et subventions corrigés, puisqu'ils ne font que déplacer de l'argent au sein de la société, et les dommages environnementaux chiffrés en euros.",
        'C-LCC': "Seulement les coûts propres de l'entreprise, sur toute la vie de ses installations.",
        'C+N': "Les coûts de chaque entreprise, puis additionnés pour tout le réseau ; pas de coûts de chaîne de valeur, faute d'étude environnementale sur laquelle les tracer.",
        'C+N+S': "Les coûts de chaque entreprise et du réseau, plus les coûts pour la société dans son ensemble (impôts et subventions corrigés, puisqu'ils ne font que déplacer de l'argent au sein de la société) ; sans étude environnementale, les dommages environnementaux ne sont pas chiffrés en euros.",
      },
      noChapter: "Aucune règle de secteur ne vaut pour les flux déclarés : seulement les règles générales",
      slcaOn: "Oui : les effets sur les travailleurs, la communauté locale et d'autres groupes, évalués chacun à part",
      horizonFuture: "L'électricité, les combustibles et les matériaux tels qu'on les attend dans les années à venir, pas tels qu'ils sont aujourd'hui, selon des scénarios publiés sur le climat et l'économie",
      horizonPresent: "L'électricité, les combustibles et les matériaux tels qu'ils sont aujourd'hui",
      prospectiveScaleUp: "Des chiffres de laboratoire ou d'unité pilote, ramenés à la taille d'une vraie installation (pas simplement multipliés)",
      prospectivePedigree: "Chaque chiffre reçoit une note de qualité sur cinq points : comment il a été obtenu, s'il est complet, s'il est récent, de quel lieu et de quelle technologie il vient",
      reference_hnsrs: "Ce que chaque entreprise ferait aujourd'hui si les échanges s'arrêtaient",
      reference_modern: "Ce que chaque entreprise ferait aujourd'hui sans les échanges, avec la technologie d'aujourd'hui, et non l'organisation qu'elle avait avant la naissance du réseau",
      reference_cnsrs: "Comment les choses continueraient sans les nouveaux échanges, sur les mêmes années que l'étude (les échanges qui fonctionnent déjà en font partie)",
      reference_c2: "Ne sert pas aux crédits : les chiffres propres de l'entreprise, sans crédit pour ce que ses échanges font économiser ailleurs",
      reference_c2Lcc: "Ne sert pas aux crédits dans l'étude environnementale ; les coûts sont quand même comparés à ce que l'entreprise ferait sans l'échange",
      reference_c2LccOnly: "Ce que l'entreprise ferait sans l'échange : comment elle se débarrasserait du résidu, ou ce qu'elle achèterait à la place",
      multiSubstitution: "Chaque produit de la symbiose reçoit le crédit du produit moyen qu'il remplace sur le marché, corrigé selon sa qualité",
      multiConsequential: "Chaque produit de la symbiose reçoit le crédit de la production qu'il déplace réellement : celle qui augmenterait ou diminuerait en réponse",
      multiAllocation: "Les charges sont réparties entre les produits ; aucun crédit pour ce qui est évité ailleurs",
      multiPefConsequential: " ; les règles européennes de l'empreinte environnementale pour les matériaux recyclés et valorisés sont aussi appliquées à part, pour voir combien elles changent le résultat (un choix de cet outil)",
      multiPefSubstitutionFull: "Charges et crédits répartis avec les règles européennes de l'empreinte environnementale pour les matériaux recyclés et valorisés, une voie médiane entre répartir les charges et créditer ce qui est remplacé",
      multiPefAllocation: " ; les règles européennes de l'empreinte environnementale pour les matériaux recyclés et valorisés ne s'appliquent pas",
      flowTreatment: {
        waste: "un déchet : ses charges restent à celui qui l'a produit, jusqu'au point où s'en débarrasser ne coûte plus d'argent ; dans les coûts de la chaîne de valeur, il ne compte comme gratuit que si on ne pouvait pas éviter de le produire",
        wasteLca: "un déchet : ses charges restent à celui qui l'a produit, jusqu'au point où s'en débarrasser ne coûte plus d'argent",
        evt: "pas encore décidé : l'analyste vérifie s'il pourrait être vendu, et teste les deux lectures",
        coproduct: "un produit qui a une valeur : il partage les charges de sa production, et reçoit le crédit du produit qu'il remplace, corrigé selon sa qualité",
        integrated: "fait exprès pour le partenaire : il partage toujours les charges, et les deux procédés sont étudiés comme un seul ; dans les coûts, la vue de la chaîne de valeur le chiffre comme le produit qu'il remplace, la vue de l'entreprise au prix convenu entre les partenaires",
        integratedLca: "fait exprès pour le partenaire : il partage toujours les charges, et les deux procédés sont étudiés comme un seul",
        allocation: "les charges sont réparties entre les produits de l'entreprise, sans crédit ; un déchet qu'elle reçoit arrive quand même sans charges",
        aggregated: "la source ne donne pas de détail : chaque flux que l'on peut nommer est classé à part",
      },
      flowCost: {
        a: "un déchet : compté au tarif convenu pour son enlèvement ; il ne compte comme ne coûtant rien à produire que si sa production ne pouvait pas être évitée",
        b: "gratuit : pas de prix entre les partenaires ; il ne compte comme ne coûtant rien à produire que si sa production ne pouvait pas être évitée, sinon c'est un produit qui a une valeur",
        c: "un produit qui a une valeur : compté au prix convenu",
        d: "fait exprès pour le partenaire : compté au prix convenu ; il ne compte jamais comme ne coûtant rien à produire",
        e: "un seul chiffre global : l'analyste chiffre chaque flux que l'on peut nommer",
      },
      fu_waste_treatment: "Par tonne de déchet traité",
      fu_product_substitution: "Par unité de produit valorisé, comparé au produit qu'il remplace",
      fu_co_primary: "Par tonne traitée et par unité de produit, côte à côte",
      fu_function: "Par unité du service que l'échange rend",
      fuLcc_waste_treatment: "Par tonne de déchet traité",
      fuLcc_dual: "Par tonne de déchet traité et par unité de produit, côte à côte, chacune avec les coûts qu'elle évite et les recettes qu'elle apporte",
      fuLcc_function: "Par unité du service que le réseau rend, chaque fonction avec les coûts qu'elle évite et les recettes qu'elle apporte",
      regional_A: "L'eau, l'acidification et l'excès de nutriments évalués avec des données du site lui-même",
      regional_B: "L'eau, l'acidification et l'excès de nutriments évalués avec des données de votre région ou de votre pays",
      regional_C: "L'eau, l'acidification et l'excès de nutriments évalués avec des données du territoire de chaque émission",
      regional_unset: "Non indiqué : là où les interactions entre les entreprises se concentrent en un seul lieu, l'étude utilise des données de ce lieu ; la personne qui réalise l'étude décide à quel point les données doivent être locales",
      shared: "Ce que coûtent leur construction et leur fonctionnement, à la charge des entreprises qui en profitent (tout à une seule entreprise si elle seule les utilise)",
      sharedLca: "Ce qu'il faut pour les construire et les éliminer, réparti sur les années de leur durée de vie",
      claim: "Oui : avant d'être rendue publique, l'étude doit être revue par un panel d'au moins trois experts indépendants, et les résultats ne peuvent pas être additionnés en une note unique",
      claimNone: "Aucune affirmation publique qu'un produit est meilleur qu'un autre, ou aussi bon",
      claimPolicy: "Aucune affirmation de ce type ; l'étude suit les règles européennes de l'empreinte environnementale, et une revue par un panel d'experts indépendants est donc recommandée (un choix de cet outil, pas une règle européenne)",
      why: {
        horizonUnanswered: "aucune année de fonctionnement, durée de l'étude, durée de vie des installations ou maturité de la technologie indiquée : le présent est donc retenu ; si les installations fonctionneront plus de {{threshold}} ans, répondez à la question sur l'horizon de l'étude",
        horizonPresentYear: "exploitation dans l'année en cours",
        horizonPresentTrl: "une technologie déjà au-delà du prototype",
        horizonPresentPeriod: "une durée d'étude de {{years}} ans, dans les {{threshold}}",
        horizonPresentLifetime: "des biens qui durent {{years}} ans, dans les {{threshold}}",
        horizonPresentMissing: "aucune durée d'étude ni durée de vie des biens indiquée : répondez à la question sur l'horizon temporel si les installations ou les biens fonctionnent au-delà de {{threshold}} ans",
        horizonLifetimeOnly: "les installations durent {{years}} ans, plus de {{threshold}} : l'électricité, les combustibles et les matériaux sont projetés sur leur durée de vie, même si l'étude décrit l'année en cours",
        lccPolicyInferred: "déduit de ce que vous analysez, car la question sur un objectif public n'a pas de réponse",
        lccNoLca: "pas d'étude environnementale : pas de coûts de chaîne de valeur à tracer dessus",
        lccC2: "les comptes d'une seule entreprise : seulement ses propres coûts",
        referenceNoLca: "les coûts se comparent à la situation qu'utiliserait une étude environnementale ; le type de décision ne prescrit rien de plus pour les coûts",
        referenceC2: "les comptes d'une seule entreprise : les charges sont réparties, sans crédit pour ce que la symbiose remplace ailleurs",
        referenceC2LccOnly: "les comptes d'une seule entreprise : les coûts qu'elle évite, sans crédit pour ce que la symbiose remplace ailleurs",
        noChapter: "les règles de secteur couvrent cinq secteurs biosourcés, et aucun flux n'est déclaré dans l'un d'eux",
        horizonTrl: "la technologie clé est encore un prototype ou au stade du laboratoire",
        multifunctionality: "le type de décision que l'étude soutient et jusqu'où vont ses effets",
        regionalUnset: "la question sur la proximité entre les entreprises n'a pas de réponse",
      },
    },
    engineNotes: {
      study_purpose_vs_q2: {
        analysis: "Finalité de l'étude : l'étude évalue un réseau existant, mais Q2 indique que les échanges mesurés n'ont pas encore lieu. Vérifiez les deux réponses (D4.1 §4.3.2).",
        design: "Finalité de l'étude : l'étude compare des options pour un réseau nouveau, planifié, mais Q2 indique que les échanges ont déjà lieu. Vérifiez les deux réponses (D4.1 §4.3.2).",
      },
      q9_unanswered: "Q9 est sans réponse : la situation ILCD (situation {{situation}}) est donc déduite de Q1, comme pour les cas enregistrés avant l'existence de Q9. Répondez à Q9 : le tableau 1 de la D4.1 fixe la situation selon la décision et l'ampleur de ses conséquences, pas selon le sujet de l'étude.",
      q10_unanswered: {
        yes: "Q10 est sans réponse : le fait que l'étude serve un objectif public est donc déduit de Q1 : le S-LCC est ajouté, comme pour les cas enregistrés avant l'existence de Q10. Répondez à Q10 : la D4.2 §2.3 ajoute le S-LCC pour un objectif de politique publique ou d'aménagement ou pour un décideur public, quel que soit le sujet de l'étude.",
        no: "Q10 est sans réponse : le fait que l'étude serve un objectif public est donc déduit de Q1 : le S-LCC n'est pas ajouté, comme pour les cas enregistrés avant l'existence de Q10. Répondez à Q10 : la D4.2 §2.3 ajoute le S-LCC pour un objectif de politique publique ou d'aménagement ou pour un décideur public, quel que soit le sujet de l'étude.",
      },
      structural_without_screening: "Q9 indique des effets structurels, mais le criblage de marché n'est pas documenté : l'étude est traitée comme Situation ILCD A, et la Situation B doit être testée en analyse de sensibilité (ILCD Handbook 2010, §5.3).",
      structural_screening_missing: 'Q9 indique des effets structurels, mais il n\'est pas précisé si le criblage du marché est documenté : l\'étude est traitée en Situation ILCD A, avec la Situation B en analyse de sensibilité, jusqu\'à ce que le criblage soit documenté (D4.1 §4.3.4 ; ILCD Handbook 2010, §5.3). Répondez à la question de suivi de Q9 quand il l\'est.',
      decision_scale_vs_q1: {
        c_micro: "Q1 (préfaisabilité sectorielle) implique d'ordinaire des conséquences à l'échelle structurelle ; vous avez répondu conséquences limitées, l'étude est donc traitée en Situation ILCD A. D4.1 §4.3.4 : ne pas choisir la LCA conséquentielle au seul motif qu'une décision est prise.",
        e_micro: "Q1=E (suivi) n'implique aucune décision ; vous avez répondu que l'étude appuie une décision aux conséquences limitées, elle est donc traitée en Situation ILCD A.",
        e_structural: "Q1=E (suivi) n'implique aucune décision ; vous avez répondu que l'étude appuie une décision aux conséquences structurelles, elle est donc traitée en Situation ILCD B.",
      },
      q1_d_not_corporate: "Q1=D décrit le reporting de durabilité d'une entreprise, mais Q9 indique que l'étude n'est pas un rapport d'entreprise ; la situation ILCD suit Q9. Le reporting d'entreprise strict (allocation, sans crédits) est la Situation ILCD C2 (D4.1 §7.2.3).",
      documentation_vs_ex_ante: 'La situation ILCD C documente des échanges qui ont déjà lieu, mais Q2 indique qu\'ils n\'ont pas encore lieu. Vérifiez que la situation est bien celle que vous visez.',
      c2_keeps_c_lcc: "Le reporting strict d'une seule entreprise (Situation ILCD C2) conserve le coût au niveau de l'entreprise (C-LCC seul) quelle que soit la réponse à Q10 : c'est un choix de conception T4.6, une seule entreprise n'ayant pas de niveau réseau.",
      policy_no_but_q1_c: "Q1=C (préfaisabilité sectorielle) sert d'ordinaire une politique publique ; vous avez répondu que non, le coût sociétal (S-LCC, net tax factor, taux d'actualisation social) n'est donc pas ajouté.",
      lcc_without_lca: {
        plain: "Q3 n'inclut pas la dimension environnementale, il n'y a donc pas de LCA parallèle : le coût est la LCC conventionnelle de chaque partenaire, consolidée au niveau du réseau (D4.2 §4.1), sans LCC environnementale, que la D4.2 construit sur la frontière de la LCA.",
        policy: "Q3 n'inclut pas la dimension environnementale, il n'y a donc pas de LCA parallèle : le coût est la LCC conventionnelle de chaque partenaire, consolidée au niveau du réseau (D4.2 §4.1), sans LCC environnementale, que la D4.2 construit sur la frontière de la LCA. La LCC sociétale conserve le net tax factor et le taux d'actualisation social, mais sans résultats de LCA les externalités ne peuvent pas être monétisées (D4.2 §11.2).",
      },
      c2_allocation_over_pef: "Le reporting strict d'une seule entreprise (Situation ILCD C2) utilise l'allocation sans crédits de substitution (D4.1 §7.2.3) ; la Circular Footprint Formula de la PEF demandée par Q4=D ne s'applique donc pas : la CFF est une méthode produit. Si l'étude est une empreinte de produit et non un rapport d'entreprise, revoyez Q9.",
      slca_alone: "Q3 ne sélectionne que la dimension sociale. La D4.3 §3.1 construit la S-LCA sur l'unité fonctionnelle et les frontières d'une LCA ou d'une LCC ; si aucune n'est sélectionnée, documentez l'unité de référence et la frontière dans la charte méthodologique.",
      flow_sellable_but_waste: "Flux « {{flow}} » : Q5 indique que celui qui le cède paie pour s'en débarrasser (modélisé comme un déchet), mais un tiers le paierait. D4.1 §8.3.3 et §8.3.6 étape 1 : un flux ayant une valeur de marché positive et indépendante est un coproduit, et sa charge amont est partagée (substitution ou allocation), pas coupée. Vérifiez Q5 pour ce flux.",
      flow_price_without_market: "Flux « {{flow}} » : Q5 indique que celui qui le reçoit paie (modélisé comme un coproduit), mais aucun tiers ne l'achèterait. Avec un preneur unique, c'est le prix qui décide (D4.1 §8.3.3) : le flux est un coproduit si celui qui le reçoit paie ce que paierait un acheteur indépendant, soit le prix du produit que le flux remplace net de ses coûts supplémentaires pour l'utiliser ; si le paiement ne fait que partager les coûts, le flux est modélisé comme un déchet, à charge nulle à partir du point où il atteint pour la première fois une valeur non négative (§8.3.6 étape 4). Comparez le prix à cette référence.",
      flow_freedom_to_act_settles: {
        co_product: "Flux « {{flow}} » : Q5 laisse ouvert qui paie qui, et la réponse Freedom-to-Act (D4.1 §8.3.3) indique un coproduit (§8.3.2, charge partagée). La configuration garde le test de valeur économique avec analyse de sensibilité tant que l'étude ne l'a pas confirmé : ne changez pas qui paie qui ; consignez cette lecture dans la classification des flux du Data Collection File (Freedom-to-Act et étape de l'arbre de décision), que l'étude documente.",
        waste: "Flux « {{flow}} » : Q5 laisse ouvert qui paie qui, et la réponse Freedom-to-Act (D4.1 §8.3.3) indique un déchet (charge nulle à partir du point où il atteint pour la première fois une valeur non négative, §8.3.6 étape 4). La configuration garde le test de valeur économique avec analyse de sensibilité tant que l'étude ne l'a pas confirmé : ne changez pas qui paie qui ; consignez cette lecture dans la classification des flux du Data Collection File (Freedom-to-Act et étape de l'arbre de décision), que l'étude documente.",
      },
      running_but_future: "Q2 indique que les échanges ont déjà lieu, mais Q8 place l'exploitation dans une année future ou Q6b met la technologie clé sous TRL 7. Un échange en cours se mesure aujourd'hui : vérifiez Q2, Q8 et Q6b. En attendant, le scénario de référence et le calendrier de l'évaluation des coûts suivent Q2, l'arrière-plan futur suit Q8 et Q6b.",
      design_without_screening: "L'étude conçoit, étend ou restructure un réseau et elle est modélisée en Situation A. D4.1 §4.2.3 : ces études demandent l'analyse de marché ILCD (Mattila et al. 2012) ; sans elle, l'étude reste A, avec la Situation B en analyse de sensibilité. Documentez cette analyse, ou faites B en sensibilité.",
      flow_part2_chapter: "Flux « {{flow}} » : les règles sectorielles de la D4.1 Part 2 {{chapter}} s'y appliquent ; elles figurent sous Règles sectorielles.",
      case_sector_without_flow: "Le secteur du cas relève de la D4.1 Part 2 {{chapter}}, mais aucun flux ne déclare ce chapitre : ses règles sectorielles ne sont donc pas listées. Les chapitres suivent ce qui est échangé : déclarez le secteur de la Part 2 de chaque flux dans le tableau des flux.",
      flow_configuration_unknown: "Flux « {{flow}} » : la configuration « {{configuration}} » ne fait pas partie de la D4.1 Part 2.",
      flow_configuration_other_chapter: "Flux « {{flow}} » : sa configuration relève de {{chapter}}, pas du chapitre déclaré {{declared}} ; les règles des deux chapitres sont listées.",
      b_consequential_over_pef: "La situation B demande une modélisation conséquentielle sur la technologie marginale (D4.1 tableau 1), tandis que l'alignement sur les politiques de l'UE (Q4 = D) demande la Circular Footprint Formula du PEF, une répartition attributionnelle que la D4.1 §7.3.2 dit obligatoire pour les études alignées sur les politiques de l'UE. Choix de T4.6 : le modèle conséquentiel prévaut et la CFF est exécutée comme analyse de sensibilité ; déclarez les deux dans la charte méthodologique (D4.1 §7.3.3 ; D4.2 §2.2).",
      b_lcc_not_consequential: 'Situation B : la LCA substitue la technologie marginale (D4.1 tableau 1), tandis que le LCC environnemental valorise les produits déplacés au prix moyen du marché de ce qu\'ils remplacent (D4.2 §6.2) : cet outil n\'a pas de formulation conséquentielle du calcul des coûts. La D4.2 §2.2 demande un seul paradigme, identique entre LCA et LCC : déclarez la différence dans la charte méthodologique comme écart méthodologique, et valorisez les produits déplacés au prix du fournisseur marginal dans une analyse de sensibilité.',
      flow_interdependent_but_marketable: 'Flux « {{flow}} » : Q5 indique que l\'expéditeur a modifié son procédé pour ce partenaire, et le flux se vendrait aussi à d\'autres. Les deux peuvent être vrais pour un coproduit déterminant (D4.1 §8.3.6, étape 2). Vérifiez : si la modification visait les spécifications de ce partenaire, gardez d ; si elle visait n\'importe quel acheteur (un séchoir qui rend la pulpe commercialisable comme aliment), le flux est un coproduit dépendant (Q5 = c, substitution avec le facteur de qualité Q) et l\'équipement est un bien dédié (Q12). Une note ne change jamais Q5.',
    },
    sectorChapters: { '§4': "§4 Agroalimentaire et bioraffineries", '§5': "§5 Plastiques et emballages", '§6': "§6 Eaux usées et bio-usines", '§7': "§7 Textile et textiles techniques", '§8': "§8 Valorisation des déchets" },
    sectorRules: {
      title: 'Règles sectorielles (D4.1 Part 2)',
      lead: "Les règles que la D4.1 Part 2 donne pour les secteurs touchés par votre cas. L'outil ne les applique pas à votre place : documentez dans l'étude comment chacune a été respectée. Quand une règle nomme une condition, c'est l'étude qui décide si elle est remplie : l'outil liste la règle, il ne vérifie pas la condition.",
      appliesWhen: "S'applique quand : {{condition}}",
      activatedBy: 'S’appliquent en raison de : {{reasons}}',
      byFlow: 'le flux « {{name}} »',
      byCaseSector: 'le secteur du cas (Q6a)',
      configurationLine: "Flux « {{flow}} » ({{configuration}}) : le produit conventionnel qu'il remplace est {{substitutes}}.",
      c2NoCredit: "Situation C2 : aucun crédit de substitution n'est appliqué (D4.1 §7.2.3) ; le produit ne fait que décrire la configuration.",
      count: '{{count}} règles',
      strength: { must: 'obligatoire', should: 'recommandé', descriptive: 'pratique' },
    },
    verdict: {
      moreInfo: 'En savoir plus sur cette configuration',
    },
    next: {
      obligations: "{{count}} obligations à documenter ({{groups}}), déclenchées par vos réponses. Elles sont listées ci-dessous par famille ; le Data Collection File les liste aussi, avec ce qui a déclenché chacune, et avec les pratiques que la méthode demande à toute étude comme la vôtre.",
      families: {
        IR: '{{count}} sur l\'intégration des méthodes',
        CIR: '{{count}} activées par vos réponses',
        FU: '{{count}} sur l\'unité fonctionnelle',
        B: '{{count}} sur les frontières',
      },
      title: 'Que faire maintenant',
      lead:
        "Pratiques méthodologiques rendues obligatoires par vos réponses, plus les décisions encore ouvertes. Chacune indique pourquoi elle concerne votre cas.",
      countDecisions_one: '{{count}} point de décision',
      countDecisions_other: '{{count}} points de décision',
      countObligations_one: '{{count}} obligation',
      countObligations_other: '{{count}} obligations',
      familyOther: '{{count}} autres',
      provenance:
        "Les intitulés des règles et des points de décision sont traduits depuis la table anglaise du moteur. Le code à côté de chaque élément (IR-01, CDP-02) est la référence qui ne change pas d'une langue à l'autre, et le nom anglais reste à côté.",
      noTensions:
        "Aucun point de décision critique entre les méthodes n'est apparu pour ces réponses. Les obligations listées ci-dessous s'appliquent quand même.",
      allClear:
        'Aucune obligation méthodologique ne s\'applique à ces réponses et aucun point de décision critique n\'est apparu. Prochaine étape : ouvrez le Data Collection File.',
      ctaHint: 'Le Data Collection File est calibré sur cette configuration : il ne demande que ce dont votre cas a besoin.',
      glossary: 'Trois types d\'éléments, nommés de la même façon partout : les obligations sont des pratiques que vos réponses déclenchent ; les pratiques standard sont demandées à toute étude et listées dans le Data Collection File ; les points de décision sont des tensions entre les méthodes, chacun avec la convention que l\'outil propose.',
    },
    actionKind: {
      block: 'Bloquant',
      obligation: 'À documenter',
      decision: 'À décider',
      decisionResolved: 'Convention proposée par l\'outil : confirmez-la ou justifiez un autre choix',
    },
    severity: {
      HIGH: 'Élevée',
      MEDIUM: 'Moyenne',
      LOW: 'Faible',
    },
    action: {
      appliesToCase: "S'applique à ce cas.",
      resolution: "Comment cela se résout",
      why: 'Pourquoi cela vous concerne',
      todo: "Ce qu'il faut documenter",
    },
    technical: {
      title: 'Détail technique (sortie du moteur)',
      lead: 'Tout ce que le pipeline a produit, pour revue et traçabilité.',
    },
    title: 'Votre résultat',
    summary: {
      ilcdSituation: 'Situation ILCD',
      lccType: 'Type LCC',
      slca: 'S-LCA',
      activatedNodes: 'Nœuds activés',
      l1Blocks: 'BLOCK L1 déclenchés',
      obligations: 'Obligations à documenter',
      l3Cdps: 'CDP L3 émergés',
      extended: '(étendu)',
    },
    blocked: {
      title: 'Pipeline bloquée à L1',
      desc: "Le moteur s'est arrêté à L1. Aucune logique d'activation, L2 ou L3 n'a tourné. Résolvez la/les contrainte(s) bloquante(s) ci-dessous et ré-exécutez :",
    },
    toggleShow: 'Afficher le raisonnement',
    toggleHide: 'Masquer le raisonnement',
    rawJson: 'Réponse JSON brute',
    actions: {
      adjust: 'Modifier les réponses',
      startFresh: "Démarrer une nouvelle évaluation",
      downloadJson: 'Télécharger le cas (.json)',
      downloadReport: "Télécharger le rapport Word (.docx)",
      downloadingReport: 'Génération du rapport…',
      reportError: 'Échec de la génération du rapport',
      runScenarios: 'Exécuter les scénarios',
      runningScenarios: 'Exécution des scénarios…',
    },
    noResult: { title: 'Aucun résultat', desc: 'Soumettez un questionnaire pour voir la sortie du moteur ici.', cta: 'Ouvrir le questionnaire' },
    error: { title: 'Erreur de pipeline', back: 'Retour au questionnaire' },
    saveHint: 'Pour garder le cas sur le serveur, il faut un compte gratuit ; sans compte, il reste seulement dans ce navigateur.',
    scenariosBox: 'Scénarios alternatifs définis : {{count}}. Comparez-les avec le cas :',
  },

  scenariosResult: {
    title: 'Comparaison de scénarios',
    flowQ5Row: 'Qui paie qui : {{flow}}',
    networkTitle: 'Le réseau',
    networkSame: 'Même réseau que le cas.',
    networkNone: 'Ce scénario utilise le réseau du cas : dessinez-en un propre dans l\'éditeur de réseau du Data Collection File pour comparer où vont les flux.',
    networkActorAdded: 'Acteur ajouté : {{actor}}',
    networkActorRemoved: 'Acteur retiré : {{actor}}',
    networkActorRenamed: '{{before}} s\'appelle maintenant {{after}}',
    networkFlowRerouted: '{{flow}} : {{fromBefore}} → {{toBefore}} devient {{fromAfter}} → {{toAfter}}',
    networkFlowDropped: '{{flow}} n\'a pas lieu dans ce scénario',
    networkFlowOnlyHere: '{{flow}} : {{from}} → {{to}}, seulement dans ce scénario',
    networkValue: '{{flow}}, {{field}} : {{before}} → {{after}}',
    networkField_quantity_measured: 'quantité mesurée',
    networkField_quantity_projected: 'quantité prévue',
    networkField_unit: 'unité',
    networkField_type: 'type',
    empty: 'Pas encore de comparaison de scénarios. Dans le questionnaire, définissez un ou plusieurs scénarios alternatifs, puis cliquez sur « Exécuter les scénarios » sur la page de résultat.',
    description: "Le cas et {{n}} scénario(s) alternatif(s), chacun exécuté par le moteur. Les cellules qui diffèrent du cas sont surlignées.",
    backToResult: 'Retour au résultat unique',
    columns: {
      scenario: 'Scénario',
      ilcd: 'ILCD',
      lccType: 'Type LCC',
      slca: 'S-LCA',
      activated: "Nœuds méthodologiques",
      blocks: "Blocages",
      obligations: 'Obligations à documenter',
      cdps: "Points de décision",
    },
    baselineLabel: "Le cas",
    diffSuffix: '(diff)',
    overridesPlaceholder: "ex. {\"q2\": \"B\"} ou {\"q3\": {\"env\": true, \"eco\": true}}",
    overridesParseError: "Le JSON de {{id}} est illisible. Tant qu'il n'est pas corrigé, la configuration ne peut pas être établie : le scénario tournerait avec ses modifications précédentes.",
    overridesNotAllowed: 'Un scénario change des réponses du questionnaire (celles listées sous « Question », qui paie qui par flux compris) : les flux eux-mêmes et ce qu\'écrit le moteur ne se modifient pas ici. Pour envoyer un flux ailleurs, dessinez le réseau propre du scénario dans l\'éditeur de réseau du Data Collection File.',
    failed: 'Ce scénario n\'a pas pu être calculé, il n\'y a donc rien à comparer : {{detail}}',
    whatChanges: "ce qui change par rapport au cas",
    noChange: "Ces réponses ne changent ni la configuration ni les obligations de ce cas.",
    addedRules: "Obligations ajoutées",
    removedRules: "Obligations retirées",
    description_one: 'Le cas et {{count}} scénario alternatif, chacun passé par le moteur. Les cellules qui diffèrent du cas sont mises en évidence.',
    description_other: 'Le cas et {{count}} scénarios alternatifs, chacun passé par le moteur. Les cellules qui diffèrent du cas sont mises en évidence.',
    answersTitle: "Réponses qui changent",
    sameAnswers: "Mêmes réponses que le cas.",
    configTitle: "Configuration et obligations",
    whyTitle: "Pourquoi",
    noChangeWhy: "Chaque ligne de la configuration dépend de plusieurs réponses : la page du résultat indique, ligne par ligne, lesquelles la décident.",
    hints: {
      screening: "Toujours la Situation A : une décision aux effets structurels mène à la Situation B seulement si l'analyse du marché est documentée. Pour tester la Situation B, ajoutez à ce scénario « {{question}} » avec la réponse « {{yes}} ».",
      screeningPlain: "La façon dont l'étude est menée reste la même : une décision qui change ce qu'un marché produit ne compte comme telle qu'une fois le contrôle du marché documenté. L'analyste peut ajouter cette réponse au scénario.",
      screeningNotAsked: "« {{question}} » ne compte que si la décision a des effets structurels : ici, cette réponse ne change rien.",
      longStandingNotAsked: "« {{question}} » ne compte que si les échanges ont déjà lieu, et pas dans le rapport d'une seule entreprise : ici, cette réponse ne change rien.",
      policyWithoutEco: "« {{question}} » ne compte qu'avec la dimension économique (LCC) : ajoutez-la aussi à ce scénario pour en voir l'effet.",
      policyOneCompany: "Dans le rapport d'une seule entreprise, les coûts restent au niveau de l'entreprise quelle que soit la réponse à « {{question}} » (un choix de conception de T4.6).",
      needsLcaOrLcc: "« {{question}} » ne compte qu'avec la dimension environnementale ou économique : ici, cette réponse ne change rien.",
      marketOneCompany: "Le rapport d'une seule entreprise n'a pas de scénario de référence : ici, le marché de référence ne change rien.",
    },
    nodes: {
      lead: "Les pratiques derrière la configuration, avec leur texte en anglais comme dans les livrables :",
      before: "Dans le cas :",
      added_one: "{{count}} pratique ajoutée",
      added_other: "{{count}} pratiques ajoutées",
      removed_one: "{{count}} pratique retirée",
      removed_other: "{{count}} pratiques retirées",
      changed_one: "{{count}} pratique formulée autrement",
      changed_other: "{{count}} pratiques formulées autrement",
    },
  },

  reasoning: {
    activatedNodes: 'Nœuds activés ({{count}})',
    pillarConfigs: 'Configurations par pillar',
    noPillarValues: 'Aucune valeur de pillar écrite.',
    l3Cdps: 'Critical Decision Points L3 ({{count}})',
    noCdps: 'Aucun CDP émergé.',
    pillarKeys: '{{count}} clés',
    resolution: 'Résolution',
    filterPlaceholder: 'Filtrer par ID de nœud…',
    noMatch: 'Aucun nœud ne correspond au filtre.',
    showingFiltered: '{{shown}} sur {{total}} affichés',
  },

  loading: { default: 'Exécution de la pipeline…' },

  shortcuts: {
    title: 'Raccourcis clavier',
    closeHint: 'Appuyez sur {{esc}} ou cliquez à l\'extérieur pour fermer.',
    items: {
      help: "Afficher cette aide raccourcis",
      run: 'Calculer la configuration',
      runContext: 'Questionnaire',
      toggleReasoning: 'Afficher/masquer le panneau reasoning',
      toggleReasoningContext: 'Résultat',
      print: 'Imprimer la page de résultat',
      printContext: 'Résultat',
      esc: 'Fermer cette boîte de dialogue',
    },
  },

  preset: {
    title: "Charger un exemple publié",
    help: "Charge dans le questionnaire les réponses d'un cas publié, pour voir ce que l'outil tire d'une vraie étude.",
    loadButton: 'Charger l\'exemple',
    rationaleToggle: 'Pourquoi ces réponses ? (en anglais)',
    loaded: "Exemple chargé : {{name}}",
    examples: {
      sokka_2011: { label: "1. Sokka 2011, Kymenlaakso (FI, pâte et papier)", description: "Six acteurs industriels, LCA environnementale seule, scénario d'amélioration RS3." },
      hashimoto_2010: { label: "2. Hashimoto 2010, Kawasaki (JP, ciment)", description: "Réseau d'un parc éco-industriel, avec le scénario actuel et des scénarios futurs." },
      daddi_2017: { label: "3. Daddi 2017, tanneries de Santa Croce (IT)", description: "District de 6 communes avec la station d'épuration, réutilisation de l'eau S3a/S3b." },
      paulu_2022: { label: "4. Paulu 2022, ensemble de l'industrie tchèque (CZ, politique)", description: "Évaluation d'une politique nationale, PEF de l'UE et publication académique." },
      arce_bastias_2023: { label: "5. Arce Bastias 2023, Mendoza (AR, plastiques)", description: "Réseau de 3 acteurs, ex post, trois méthodes d'allocation comparées." },
      wiktor_2018: { label: "6. Wiktor 2018, VA Syd Malmö (SE, eaux usées)", description: "13 scénarios (1 de base et 12 variantes de conception)." },
      leiva_2025_escombreras: { label: "7a. Leiva 2025 Escombreras, optimisation du KNO3 (ES)", description: "Échange sur un seul site entre QSr et ses voisins, dimension économique seule." },
      leiva_2025_frovi: { label: "7b. Leiva 2025 Frövi, papeterie et serre (SE)", description: "Parc éco-industriel à plusieurs acteurs avec WA3RM comme facilitateur, CCU au TRL 7-8." },
      danielsson_2018: { label: "8. Danielsson 2018, Kalundborg (DK, 8 membres)", description: "Le réseau de symbiose industrielle le plus connu, rapport public (Q4 = B)." },
      kerdlap_2024: { label: "9. Kerdlap 2022, agroalimentaire urbain fictif", description: "Réseau de démonstration à 5 acteurs, en phase de conception (doi:10.1007/s11367-022-02024-1)." },
      subramanian_2021: { label: "10. Subramanian 2021, The Plant Chicago (USA)", description: "Bâtiment partagé par plusieurs entreprises, LCSA complète (ENV+ECO+SOC)." },
      zhu_2013: { label: "11. Zhu 2013, échange générique entre 2 entreprises (NL)", description: "Phase de conception, 19 scénarios." },
      briassoulis_2023: { label: "12. Briassoulis 2023, cadre pour les biopolymères (UE)", description: "Cadre de propositions pour tout un secteur, LCSA complète et TEA." },
    },
  },

  toast: {
    region: 'Notifications',
    dismiss: 'Fermer la notification',
    pipelineCompleted: "Configuration prête",
    pipelineError: 'Erreur du moteur : {{detail}}',
    scenariosCompleted: '{{n}} scénarios exécutés',
    scenariosError: 'Échec de l\'exécution des scénarios : {{detail}}',
  },

  language: {
    label: 'Langue',
    en: 'English',
    it: 'Italiano',
    fr: 'Français',
    de: 'Deutsch',
    es: 'Español',
  },

  auth: {
    sessionExpired: "Votre session a expiré : reconnectez-vous. Le cas reste dans ce navigateur.",
    title: 'Se connecter',
    subtitle: 'Un compte est nécessaire pour enregistrer des cas sur le serveur et pour les partager. Un cas enregistré n\'est lu que par les personnes qui ont son lien, et seulement après que vous l\'avez partagé.',
    tabLogin: 'Se connecter',
    tabRegister: 'Créer un compte',
    emailLabel: 'Email',
    passwordLabel: 'Mot de passe',
    passwordHelp: 'Au moins 8 caractères.',
    privacyLink: "Lire comment vos données sont traitées",
    acceptTerms: "J'ai lu la <privacy>politique de confidentialité</privacy> et j'accepte les <terms>conditions d'utilisation</terms>.",
    submitLogin: 'Se connecter',
    submitRegister: 'Créer un compte',
    submitting: 'Envoi…',
    skipLink: 'Continuer sans se connecter',
    signIn: 'Se connecter',
    logout: 'Se déconnecter',
    errors: {
      registrationClosed: 'L\'inscription est fermée sur cette instance. Demandez un compte à l\'administrateur.',
      emailTaken: 'Un compte existe déjà avec cet email. Essayez de vous connecter.',
      invalidCredentials: 'Email ou mot de passe incorrect.',
      invalidEmail: 'Adresse e-mail non valide : vérifiez la partie après le @ (par ex. nom@entreprise.fr).',
      invalidInput: 'Vérifiez l\'e-mail et le mot de passe (au moins 8 caractères).',
      termsRequired: "Pour créer un compte, cochez la case par laquelle vous acceptez les conditions d'utilisation et la politique de confidentialité.",
    },
    termsGate: {
      title: "Conditions d'utilisation et politique de confidentialité",
      body: "Pour continuer à utiliser votre compte, lisez la <privacy>politique de confidentialité</privacy> et les <terms>conditions d'utilisation</terms>, puis acceptez-les. Vos cas enregistrés ne changent pas.",
      accept: "J'accepte",
      accepting: "Enregistrement…",
      signOut: "Se déconnecter",
      failed: "Votre acceptation n'a pas pu être enregistrée. Réessayez.",
    },
    roles: {
      admin: 'administrateur',
      analyst: 'compte',
    },
  },

  compliance: {
    status: {
      ok: "oui",
      no: "non déclaré",
      pending: "en attente",
      na: "sans objet",
    },
  },
  stakeholder: {
    noCaseReader: "Aucun cas n'est ouvert : regardez un cas d'exemple pour voir ce que montrent ces vues.",
    seeExample: "Voir un exemple",
    audience: {
      industry: {
        whatYouSee:
          "Ce que cette page vous dit aujourd'hui : quelle méthodologie l'évaluation suivra, et donc quelles données vous seront demandées. La demande elle-même, c'est le Data Collection File.",
      },
      community: {
        whatYouSee:
          "Ce que cette page vous dit aujourd'hui : quels flux les entreprises échangent, et si cette étude examine ou non les effets sociaux.",
      },
      authority: {
        whatYouSee:
          "Ce que cette page vous dit aujourd'hui : comment l'évaluation est cadrée, quels signaux de conformité le cas déclare, et à quel point les interactions clés sont concentrées.",
        scope: "Concentration des interactions clés : {{scope}}",
      },
      'end-user': {
        whatYouSee:
          "Ce que cette page vous dit aujourd'hui : quels matériaux cette symbiose remet en usage, et si les effets environnementaux et sociaux sont examinés.",
        productCaveat:
          "Cette évaluation décrit l'échange entre les entreprises, pas le produit final que vous achetez : l'outil ne demande jamais quel est le produit.",
      },
    },
    noVerdict: "Aucun cas n'est ouvert. Remplissez le questionnaire ou chargez un cas enregistré pour voir cette vue.",
    notAssessed: {
      environmental: 'Cette étude n\'évalue pas les impacts environnementaux : la dimension environnementale a été désactivée lors de la configuration du cas.',
      social: "Cette étude n'évalue pas les impacts sociaux : la dimension sociale a été désactivée à la configuration du cas. Demandez à l'analyste de l'activer si les travailleurs ou la communauté locale font partie de la question.",
      economic: "Cette étude n'évalue pas les coûts : la dimension économique a été désactivée à la configuration du cas.",
    },
    flowsLine_one: "{{count}} flux échangé : {{names}}.",
    flowsLine_other: "{{count}} flux échangés : {{names}}.",
    navLink: 'Rapport parties prenantes',
    title: 'Rapport parties prenantes',
    subtitle:
      'Vue multi-parties prenantes du cas. Changez d\'onglet pour voir les informations adaptées à chaque public le long de la chaîne de valeur bio-sourcée.',
    openButton: "Voir les vues par public",
    backToResult: 'Retour au résultat',
    openDcf: 'Ouvrir Data Collection File',
    loadingScoring: 'Chargement des données de notation…',
    tabs: {
      industry: 'Industrie',
      community: 'Communauté',
      authority: 'Autorité locale',
      'end-user': 'Utilisateur final',
    },
    framing: {
      industry:
        'Vue technique de la configuration méthodologique. Les chiffres (émissions, coûts) ne sont pas produits ici : la personne qui réalise l\'étude les calcule à partir du Data Collection File ; cette version de l\'outil ne permet pas encore de les charger dans le cas.',
      community:
        'Comment seront étudiés les effets sur la zone et sur les personnes proches des installations : transports, air, eau et sol locaux, ce qui est épandu sur les champs, si les habitants sont entendus. Il n\'y a pas encore de résultats.',
      authority:
        'Comment l\'évaluation est cadrée : coûts, biens partagés, scénario de référence, affirmations publiques, horizon, effets sociaux.',
      'end-user':
        'De quoi parle ce cas et ce qui sera évalué. Il n\'y a pas encore de résultats.',
    },
    verdictTitle: 'Configuration méthodologique',
    configTitle: 'Ce que cette étude est prévue pour examiner',
    labels: {
      ilcd: 'Situation ILCD',
      lcc: 'Type LCC',
      slca: 'Activation S-LCA',
    },
    scoringTitle: 'Résultats',
    scoringPendingBody:
      'Cet outil ne calcule pas les chiffres environnementaux, économiques ou sociaux. La personne qui réalise l\'étude les calcule hors de l\'outil ; cette version n\'a pas encore de page pour les charger dans le cas.',
    scoringEmpty: 'Aucun indicateur pertinent pour cette partie prenante.',
    indicatorPending: 'en attente',
    engineDetailsTitle: 'Ce que l\'analyste documentera pour vous',
    obligations_one: "{{count}} obligation à documenter",
    obligations_other: "{{count}} obligations à documenter",
    cdpFlagsCount_one: '{{count}} point de décision que l\'analyste doit trancher',
    cdpFlagsCount_other: '{{count}} points de décision que l\'analyste doit trancher',
    complianceTitle: 'Signaux de conformité',
  },

  aggregate: {
    navLink: "Tableau de bord des cas",
    title: "Tableau de bord des cas enregistrés",
    subtitle: "Comment les cas enregistrés dans cet outil se répartissent entre situations, types de calcul des coûts, secteurs et concentration des interactions. Il compte tous les cas enregistrés, partagés ou non, de tous les pays ; les pages par pays ci-dessous ne comptent que les cas partagés.",
    openButton: "Ouvrir le tableau de bord des cas",
    backToCases: 'Retour aux cas',
    loading: 'Chargement des données agrégées…',
    errorTitle: 'Échec du chargement des données agrégées',
    errorNoData: 'Le serveur n\'a pas renvoyé de données.',
    totalLabel: 'Total des cas sauvegardés',
    noData: '(aucune donnée)',
    tableKey: 'Valeur',
    tableCount: 'Nombre',
    breakdownTitle: {
      byLccType: 'Par type de calcul des coûts',
      bySector: 'Par secteur',
      byScope: 'Par concentration des interactions',
      byIlcd: 'Par situation ILCD',
    },
    mostCommon: 'Le plus fréquent',
    mostCommonGiven: "Le plus fréquent, sans les cas qui n'indiquent rien",
    noneTop: "Aucun cas ne l'indique",
    noneKey: "sans réponse",
    noCosting: "aucun calcul des coûts",
    noLca: "pas d'évaluation environnementale (coûts seulement)",
    noSector: "aucun secteur indiqué",
    noneLine_one: "{{count}} cas non compté ci-dessus : {{label}}.",
    noneLine_other: "{{count}} cas non comptés ci-dessus : {{label}}.",
    hint: {
      byIlcd: "Comment l'évaluation environnementale est modélisée : A, un choix dont les effets restent dans les installations ; B, un choix qui change ce que produit un marché ; C1, documenter un réseau existant ; C2, le bilan d'une seule entreprise sans crédit pour ses échanges.",
      byLccType: "Quels volets des coûts l'étude combine : le LCC conventionnel (C-LCC, les flux de trésorerie de chaque entreprise), le LCC environnemental (E-LCC, la chaîne de valeur dans le périmètre de la LCA) et le LCC sociétal (S-LCC, les coûts pour la société).",
      bySector: "Le secteur du cas et celui de chaque flux échangé. Un cas compte une fois pour chaque secteur qu'il nomme : le total des lignes peut donc dépasser le nombre de cas.",
      byScope: "Où se déroulent les interactions clés entre les entreprises : sur un site, dans une région ou entre plusieurs régions.",
    },
    countries: {
      title: "Pages par pays",
      lead: "Chaque pays a une page publique avec les cas partagés qui y ont au moins une entreprise. Un cas y apparaît une fois que son auteur l'a partagé et a dessiné son réseau dans le Data Collection File, avec le pays de chaque entreprise.",
      empty: "Aucun cas partagé n'a encore d'entreprise avec un pays indiqué : aucune page par pays ne liste de cas.",
      link_one: "{{country}} : {{count}} cas",
      link_other: "{{country}} : {{count}} cas",
    },
  },

  obligations: {
    empty: "Rien à documenter pour ce cas.",
    lead:
      "{{total}} éléments à documenter pour ce cas : les {{rules}} obligations déclenchées par vos réponses (celles comptées sur la page de résultat) et {{mandates}} pratiques que la méthode demande à toute étude comme celle-ci. Chacun est un engagement à documenter dans le rapport LCSA.",
    because: "S'applique parce que :",
    notApplicable: "Ne s'applique pas ici, car cette méthode est désactivée en Q3 : {{fields}}.",
    origin: {
      mandate: 'Exigé par la méthode',
      rule: 'Exigé entre les méthodes',
    },
  },
  dcf: {
    viewer: {
      notActive: "Cette section n'est pas active pour ce cas.",
      nodeId: "Code",
      method: "Méthode",
      statement: "Énoncé (texte des livrables, en anglais)",
      seeAbove: "Voir le diagramme ci-dessus.",
      fieldsCount_one: "({{count}} champ)",
      fieldsCount_other: "({{count}} champs)",
      colField: "Donnée",
      colRequired: "Obligatoire",
      colValues: "Valeurs possibles",
      colWhy: "Pourquoi on le demande",
      always: "toujours",
      whoCompanies: 'Rempli par le personnel des entreprises',
      whoAnalyst: 'Décidé par l\'analyste qui réalise l\'étude',
      whoBoth: 'Les entreprises répondent, l\'analyste qui réalise l\'étude décide',
      forAnalyst: 'pour l\'analyste',
    },
    diagram: { whoGives: "Qui le cède ?\n({{flow}})", whoReceives: "Qui le reçoit ?\n({{flow}})" },
    noCase: { title: 'Aucun cas pour l\'instant', desc: 'Le Data Collection File se construit à partir de votre évaluation : remplissez d\'abord le questionnaire (ou ouvrez un cas enregistré), puis revenez ici.', cta: 'Ouvrir le questionnaire' },
    derivedField: "rempli par le moteur",
    obligationsTitle: "Choix méthodologiques à documenter",
    navLink: 'Collecte de données',
    title: 'Data Collection File',
    subtitle:
      'Calibré sur la configuration dérivée. Téléchargez l\'Excel pour collecter, avec les partenaires, les données sur les échanges et sur la référence de chaque acteur ; l\'inventaire de procédés de chaque installation se collecte à part.',
    loading: 'Composition du Data Collection File…',
    errorTitle: 'Échec de la génération du Data Collection File',
    errorNoPayload: 'Le serveur n\'a pas renvoyé de payload.',
    backToResult: 'Retour au résultat',
    networkTitle: 'Diagramme de réseau',
    downloadXlsx: 'Télécharger Excel (.xlsx)',
    downloadingXlsx: 'Préparation Excel…',
    downloadDocx: 'Télécharger le document (.docx)',
    downloadingDocx: 'Préparation document…',
    downloadError: 'Échec du téléchargement',
    footerNote:
      'Le Data Collection File décrit les échanges, pas les procédés : remplissez les lignes vides hors ligne (ou distribuez-les aux partenaires) et rendez le fichier à l\'analyste qui conduit l\'étude, qui collecte les inventaires des installations avec les logiciels de LCA et de calcul des coûts.',
    openButton: 'Ouvrir Data Collection File',
    tabOverview: "Vue d'ensemble",
    tabNetworkBuilder: 'Éditeur de réseau',
    socialDeferred: 'L\'inventaire social n\'est pas collecté dans ce fichier : il suit la D4.3 avec ses propres instruments (questionnaires, entretiens par groupe de parties prenantes).',
    guidedIntro: 'Vous voyez ici les questions que le fichier Excel posera aux entreprises. Vous n\'avez pas à les remplir maintenant : téléchargez le fichier et transmettez-le.',
    unsavedCase: 'Le réseau que vous dessinez figure dans les fichiers, mais pour l\'instant il reste uniquement dans ce navigateur : enregistrez le cas (un compte est nécessaire) pour le conserver sur le serveur.',
    unsavedNetwork: 'Le réseau a des modifications non enregistrées : enregistrez le réseau pour les inclure dans les fichiers.',
    filesNote: 'Excel : le classeur que remplissent les entreprises (à ouvrir avec Excel ou LibreOffice, plutôt sur un ordinateur). Word : le document qui l\'accompagne et l\'explique.',
    saveBeforeDownloadFailed: "Le réseau n'a pas pu être enregistré, donc les fichiers n'ont pas été créés : ils contiendraient l'ancien réseau. Ouvrez l'éditeur du réseau, corrigez ce qu'il signale et téléchargez de nouveau.",
    sending: {
      title: "Avant d'envoyer les fichiers",
      intro: "Ce que vous écrivez ici figure sur la couverture et dans les instructions de l'Excel et du Word, pour que les entreprises sachent pour quand et à qui envoyer leurs données.",
      returnBy: "À renvoyer avant le",
      contact: "Qui reçoit les fichiers remplis",
      contactPlaceholder: "Nom et e-mail",
      contactHint: "La personne qui réalise l'étude : les entreprises envoient leurs données à cette adresse, coûts compris.",
      contactFallback: "Laissé vide, les fichiers utilisent le contact du rapport partagé : {{contact}}. Modifiez-le si cette personne ne réalise pas l'étude.",
      version: "Version",
      noDate: "Sans date, les fichiers ne donnent pas d'échéance.",
      noContact: "Sans contact, les fichiers indiquent de renvoyer les données à la personne qui les a envoyés.",
    },
    savedDiverged: 'Ces fichiers suivent la version enregistrée du cas. Enregistrez vos modifications depuis la page du résultat pour télécharger des fichiers conformes à cette page.',
    changes: 'Par rapport à la version enregistrée : {{removed}} choix à documenter ne s\'appliquent plus, {{added}} ajoutés.',
    changesFieldsGone: 'Champs qui ne sont plus demandés : {{fields}}. Les valeurs saisies sont conservées mais ne sont pas exportées.',
    changesFieldsNew: 'Champs désormais demandés : {{fields}}.',
    changesNone: "Les questions aux entreprises sont les mêmes que dans la version enregistrée ; les choix méthodologiques écrits dans les fichiers suivent encore la version enregistrée.",
    goSaveChanges: 'Aller au résultat pour enregistrer les modifications',
  },

  flowControls: {
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    fitView: 'Afficher tout le réseau',
    lock: 'Verrouiller le diagramme',
    unlock: 'Déverrouiller le diagramme',
  },
  networkDiagram: {
    counts: '{{actors}} acteurs · {{flows}} flux',
    actors_one: '{{count}} acteur',
    actors_other: '{{count}} acteurs',
    flows_one: '{{count}} flux',
    flows_other: '{{count}} flux',
    inactive: 'Le diagramme du réseau ne fait pas partie de la configuration de ce cas.',
    placeholder:
      "Aperçu seulement : ceci est un substitut construit à partir des flux déclarés dans le questionnaire. Dessinez le vrai réseau dans l'onglet Éditeur de réseau et il apparaîtra ici, dans l'Excel et dans le rapport.",
  },

  networkBuilder: {
    loadExample: 'Charger un exemple',
    exampleReplaceConfirm: "L'exemple remplace le réseau affiché. Le réseau enregistré pour ce cas reste sur le serveur tant que vous n'appuyez pas sur « Enregistrer le réseau » : « {{button}} » le fait revenir. Continuer ?",
    whyAsked: 'Demandé parce que :',
    hint: {
      step1: "Ajoutez un acteur par participant à la symbiose : une usine, un service public, une commune.",
      step2: 'Cliquez sur un flux dans la liste sous le dessin, puis tirez depuis le point du bas de l\'acteur qui le cède vers le point du haut de l\'acteur qui le reçoit : cette flèche est une ligne de la Matrice des flux. Pour déplacer une flèche déjà dessinée, cliquez dessus et changez l\'acteur d\'origine ou de destination dans le panneau latéral.',
      step3: 'Sélectionnez un nœud ou une flèche et remplissez ses champs dans le panneau latéral. Seuls les champs utiles à votre configuration sont affichés.',
      dismiss: "J'ai compris",
    },
    empty: {
      title: "Rien n'a encore été dessiné",
      body: "Ajoutez votre premier acteur, ou chargez un exemple avec trois acteurs et deux flux pour voir comment un réseau se construit.",
    },
    example: {
      producer: 'Usine productrice',
      consumer: 'Usine réceptrice',
      facilitator: 'Gestionnaire du parc industriel',
      flow: 'Flux exemple',
    },
    title: 'Éditeur de réseau',
    subtitle:
      'Dessinez le réseau de symbiose : chaque nœud est un acteur, chaque flèche une ligne de la matrice des flux. Ce que vous dessinez ici alimente l\'Excel et le rapport.',
    addActor: 'Ajouter un acteur',
    actor: 'Acteur',
    noRole: 'rôle non défini',
    save: 'Enregistrer le réseau',
    saving: 'Enregistrement…',
    synced: 'Enregistré sur le serveur',
    unsavedChanges: 'Modifications non enregistrées',
    unsavedCase: 'Brouillon local : enregistrez le cas pour synchroniser',
    saveCaseFirst:
      "Ce cas n'est pas encore enregistré sur le serveur : le réseau que vous dessinez reste uniquement dans ce navigateur, et les fichiers que vous téléchargez le contiennent. Enregistrez le cas depuis la page de résultat (un compte est nécessaire) pour le conserver sur le serveur.",
    missingRequired_one: '{{count}} champ obligatoire encore vide',
    missingRequired_other: '{{count}} champs obligatoires encore vides',
    whichFlow: 'Quel flux représente cette flèche ?',
    allDrawn: 'Tous les flux du questionnaire sont dessinés. Pour en ajouter un, ajoutez-le au tableau des flux du questionnaire et recalculez la configuration. Pour déplacer une flèche déjà dessinée, cliquez dessus et changez l\'acteur d\'origine ou de destination dans le panneau latéral.',
    sameActor: 'Une flèche va d\'un acteur à un autre : l\'origine et la destination doivent être des acteurs différents.',
    armed: 'Prochaine flèche : « {{name}} ». Tirez depuis le point du bas de l\'acteur qui le cède vers le point du haut de l\'acteur qui le reçoit, ou choisissez les deux acteurs dans le panneau.',
    drawnTitle: 'Flux dessinés',
    strayTitle: 'Absents du questionnaire',
    strayHint: 'La configuration ne couvre pas ces flux. Ajoutez-les au tableau des flux du questionnaire, ou supprimez-les.',
    fromQuestionnaire: 'Le nom et « qui paie qui » se règlent dans le questionnaire : modifiez-les là-bas et recalculez la configuration.',
    notInQuestionnaire: 'Absent du questionnaire : la configuration ne couvre pas ce flux. Ajoutez-le là-bas et supprimez cette flèche.',
    reverse: 'Inverser le sens',
    unwire: 'Retirer la flèche du dessin',
    confirmRemoveFlow: 'Supprimer « {{name}} » et les valeurs saisies ?',
    confirmRemoveActor: 'Supprimer « {{name}} » ?',
    confirmRemoveActorFlows_one: 'Supprimer « {{name}} » ? Sa flèche retourne parmi les flux à dessiner, avec ses valeurs.',
    confirmRemoveActorFlows_other: 'Supprimer « {{name}} » ? Ses {{count}} flèches retournent parmi les flux à dessiner, avec leurs valeurs.',
    panelActor: 'Acteur',
    panelFlow: 'Flux',
    scenarioPick: 'Réseau de',
    scenarioCase: 'Le cas',
    scenarioOrphan: '{{id}} (plus dans le questionnaire)',
    scenarioReadThrough: 'Ce scénario utilise le réseau du cas. Modifiez quelque chose (un acteur, la destination d\'un flux, une quantité) pour lui donner son propre réseau : celui du cas reste tel quel.',
    scenarioOwn: 'Ce scénario a son propre réseau : les modifications ici ne touchent pas celui du cas, et celles du cas ne s\'y reportent pas. La classification et la substitution appartiennent au cas. Qui paie qui pour un flux se change dans les réponses du scénario (Qui paie qui, par flux).',
    scenarioDrop: 'Revenir au réseau du cas',
    scenarioDropConfirm: 'Supprimer le réseau propre de ce scénario ? Il utilisera de nouveau le réseau du cas.',
    arrange: 'Disposer automatiquement',
    arrangeConfirm: 'Disposer le schéma selon le sens des flux ? Cela remplace les positions que vous avez choisies à la main.',
    panelClassification: 'Classification et substitution (l\'analyste décide)',
    classificationNote: 'Tests juridiques et économiques de ce flux et, s\'il remplace un produit, ce qu\'il remplace. Les mêmes colonnes figurent dans le fichier Excel.',
    signInToSave: 'Connectez-vous avec le compte qui a enregistré ce cas pour enregistrer le réseau.',
    missingGoTo: 'Aller au premier champ obligatoire vide',
    givesReceives: 'cède {{gives}} · reçoit {{receives}}',
    selectHint: 'Sélectionnez un acteur ou un flux pour modifier ses champs.',
    removeRow: 'Supprimer',
    unwiredTitle: 'Flux pas encore dessinés',
    unwiredHint: 'Ces flux viennent du questionnaire. Cliquez sur l\'un d\'eux, puis reliez l\'acteur qui le cède à celui qui le reçoit, ou cliquez dessus et choisissez les deux acteurs dans le panneau (la façon de faire sur un téléphone).',
    roles: {
      partner: 'partenaire',
      producer: 'producteur',
      consumer: 'utilisateur',
      facilitator: 'facilitateur',
      regulator: 'régulateur',
      intermediary: 'intermédiaire',
    },
    exampleReplaceConfirmLocal: "L'exemple remplace le réseau affiché. Continuer ?",
    discard: "Annuler les modifications non enregistrées",
    discardConfirm: "Annuler les modifications non enregistrées et revenir au réseau enregistré pour ce cas ?",
    countryInvalid: "Utilisez le code ISO du pays à deux lettres, par exemple CZ.",
    countryBlocksSave: "Un pays n'est pas un code ISO à deux lettres ({{actors}}) : corrigez-le pour enregistrer le réseau.",
  },

  discard: {
    savedCase: "Les modifications de « {{name}} » pas encore enregistrées seront perdues ; la copie enregistrée reste dans Mes cas.",
    notSaved: "Ce sur quoi vous travaillez n'est pas enregistré et sera perdu : les réponses, et le réseau si vous l'avez dessiné. Pour le garder, enregistrez d'abord le cas depuis la page de résultat.",
    newAssessment: {
      lead: "Démarrer une nouvelle évaluation ?",
      button: "Démarrer une nouvelle évaluation",
    },
    signOut: {
      lead: "La déconnexion vide le cas et le réseau de ce navigateur, pour que la personne suivante ne les trouve pas.",
      button: "Se déconnecter",
    },
    loadCase: {
      lead: "Ouvrir ce cas remplace les réponses sur lesquelles vous travaillez.",
      button: "Ouvrir le cas",
    },
    loadExample: {
      lead: "Charger cet exemple remplace les réponses sur lesquelles vous travaillez.",
      button: "Charger l'exemple",
    },
  },

  notFound: {
    title: "Page introuvable",
    body: "Cette page n'existe pas : le lien est peut-être incomplet ou périmé.",
    home: "Aller à l'accueil",
    cases: "Mes cas",
  },

  cases: {
    signInToSave: 'Enregistrer un cas sur le serveur demande un compte. Connectez-vous ou inscrivez-vous ici ; votre brouillon reste dans ce navigateur. Un cas enregistré n\'est public que si vous le partagez.',
    signInToList: "Vos cas enregistrés apparaissent ici une fois connecté. Les rapports partagés s'ouvrent depuis le lien reçu.",
    publicLink: "Lien public",
    navLink: 'Mes cas',
    title: 'Mes cas',
    intro: 'Cas enregistrés sur le serveur. « Ouvrir » affiche le cas (son résultat, s\'il est déjà calculé) ; « Modifier les réponses » ouvre son questionnaire, et « Enregistrer les modifications » sur le résultat conserve ce que vous changez. Supprimer retire un cas définitivement.',
    empty: "Aucun cas enregistré. Enregistrez-en un depuis la page de résultat.",
    columns: {
      name: 'Nom',
      situation: 'Situation ILCD',
      updated: 'Mis à jour',
    },
    loadButton: 'Ouvrir',
    editButton: 'Modifier les réponses',
    deleteButton: 'Supprimer',
    confirmDelete: "Supprimer « {{name}} » de Mes cas ? Cette action est irréversible.",
    saveButton: 'Enregistrer',
    saveAsButton: 'Enregistrer comme nouveau…',
    saveTitle: 'Enregistrer le cas',
    namePlaceholder: 'Nom de mon cas',
    saveDialog: 'Enregistrer le cas actuel sur le serveur. Choisissez un nom pour l\'identifier plus tard.',
    saving: 'Enregistrement…',
    saveError: 'Échec de l\'enregistrement : {{detail}}',
    saveSuccess: 'Enregistré sous « {{name}} »',
    loadError: 'Échec du chargement : {{detail}}',
    deleteError: 'Échec de la suppression : {{detail}}',
    saveFirstButton: 'Enregistrer le cas…',
    saveChanges: 'Enregistrer les modifications',
    saveChangesConfirm: 'Remplacer le cas enregistré « {{name}} » par cette configuration ? Le réseau dessiné est conservé.',
    saveChangesSuccess: 'Modifications enregistrées dans « {{name}} »',
    saveChangesForbidden: 'Vous ne pouvez mettre à jour que vos propres cas : enregistrez-le comme nouveau cas.',
    saveAsDialog: 'Enregistrer comme nouveau cas. Le réseau dessiné pour « {{name}} » est copié avec lui. Choisissez un nom pour le nouveau cas.',
    networkNotCopied: 'Le cas est enregistré, mais le réseau n\'a pas pu être copié : ouvrez le Data Collection File et enregistrez le réseau.',
    sharedYes: 'Partagé : lien public actif',
    sharedNo: 'Privé',
    confirmDeleteShared: "Le lien public partagé pour ce cas cessera de fonctionner.",
    confirmDeleteOpen: "C'est le cas ouvert en ce moment : ses réponses restent dans ce navigateur comme un cas pas encore enregistré.",
    deletedOpen: "Le cas « {{name}} » a été supprimé de Mes cas. Ses réponses sont toujours dans ce navigateur : enregistrez-les de nouveau avec « {{button}} » pour continuer à y travailler.",
  },

  // Terms of use (TermsPage): a draft for legal review, like `privacy`. TERMS_VERSION in
  // backend/app/auth/terms.py is the date in `updated`; a backend test keeps them equal.
  terms: {
    "title": "Terms of use",
    "draft": "DRAFT for legal review, not yet the terms of use of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft, 2026-12-03.",
    "languageNote": "Version provisoire en cours de relecture juridique, sans valeur définitive. Cette page n'existe pour l'instant qu'en anglais.",
    "sections": [
      {
        "id": "controller",
        "title": "1. Who operates the tool",
        "paragraphs": [
          "[PLACEHOLDER: the SYMBA partner that operates this subdomain and answers for it: name, address, contact. It is the same controller as in the privacy notice. To be completed by the owner.]",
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
          "Keep your password private. What is done with your account is taken to be done by you; if you think someone else is using it, write to [PLACEHOLDER: contact].",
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
          "[PLACEHOLDER: notice and appeal, availability of the service, and what happens to saved data when the SYMBA project ends. To be completed by the controller.]"
        ],
        "items": []
      },
      {
        "id": "deletion",
        "title": "7. Deleting your account",
        "paragraphs": [
          "You can delete your account at any time from \"My account\". The privacy notice says what is deleted and what is kept."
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
          "[PLACEHOLDER: applicable law and competent courts. To be completed by the controller.]"
        ],
        "items": []
      }
    ]
  },
}

export default fr
