// Rule, decision-point and block wording, in five languages.
//
// This text is not written here: it lives in the engine's rule table
// (backend/app/schemas/cross_method_rules.json) and reaches the client
// through the pipeline response, in English only. Before this module the
// result page showed it raw, so a reader working in German or Spanish
// met a page half in their language and half not.
//
// What is traceable is the CODE — IR-01, CDP-02, block_… — which the
// card keeps next to every item. The English names are the project's own
// labels, taken from docs/implementation/PHASE1_NODE_MAPPING_v2.md, not
// wording quoted from D4.1 or D4.2, so translating them loses no
// reference a reviewer could follow. (Contrast i18n/narrativeSources.ts,
// where the quotes stay English because a citation in translation is not
// a citation.)
//
// The `en` entries below must match the schema verbatim: a vitest fails
// if they drift, which is the signal that a translation needs revisiting.

export interface SchemaTerm {
  name: string
  body: string
  /** CDPs only: how the engine resolves the tension. */
  resolution?: string
}

export type SchemaTermKind = 'rule' | 'cdp' | 'block'

type Bag = Record<string, SchemaTerm>

export interface SchemaTerms {
  rule: Bag
  cdp: Bag
  block: Bag
}

export const SCHEMA_TERMS: Record<string, SchemaTerms> = {
  en: {
    rule: {
      'IR-01': {
        name: 'Shared Functional Unit',
        body: 'Functional Unit must be identical across active dimensions per IR-01.',
      },
      'IR-02': {
        name: 'Consistent System Boundaries',
        body: 'LCA system boundary and E-LCC physical boundary must be identical per IR-02.',
      },
      'IR-03': {
        name: 'S-LCA Comparative',
        body: 'S-LCA must be Comparative when active in IS context (no Absolute mode in user-mode) per IR-03.',
      },
      'IR-04': {
        name: 'Parallel Interpretation',
        body: 'Parallel interpretation enforced: no single-score aggregation across dimensions per IR-04.',
      },
      'IR-05': {
        name: 'Methodological Autonomy',
        body: 'Each dimension must retain its own units per IR-05 (no cross-dimensional unit normalization).',
      },
      'IR-06': {
        name: 'Unified Data Governance',
        body: 'Confidential data from two or more companies, pooled for two or more dimensions: a neutral facilitator collects it under signed NDAs before data collection starts (D4.2 §2.3; D4.1 §9.3.2). Two companies are enough; only one company\'s own accounts (Situation C2) are exempt (IR-06).',
      },
      'IR-07': {
        name: 'Identical Reference Scenarios',
        body: 'Reference scenario type (FU+boundary+temporal+geographic) must be identical across active dimensions per IR-07.',
      },
      'IR-08': {
        name: 'MFCA/MFA Common Backbone',
        body: 'When LCA and LCC both active, MFA/MFCA must be the common physical backbone per IR-08.',
      },
      'IR-09': {
        name: 'Multifunctionality Alignment',
        body: 'Quality correction factor must be identical across LCA and LCC for substitution flows per IR-09.',
      },
      'IR-10': {
        name: 'Anti-Aggregation',
        body: 'Public-facing reports cannot use aggregated single scores per IR-10.',
      },
      'IR-11': {
        name: 'Layered Reporting Isomorphism',
        body: 'Three-layer reporting structure must be isomorphic across active dimensions per IR-11.',
      },
      'IR-12': {
        name: 'Transport-Spatial Co-Modeling',
        body: 'Transport modeling must be coupled across all active dimensions, whatever the geographic spread, per IR-12.',
      },
      'IR-13': {
        name: 'Capital Goods Alignment',
        body: 'IS-unique capital goods must be amortized identically across LCA and LCC per IR-13.',
      },
      'IR-14': {
        name: 'Uncertainty Complementarity',
        body: 'Each dimension must use its proper uncertainty paradigm; cross-dim normalization not allowed per IR-14.',
      },
      'IR-15': {
        name: 'Zero-Valuation Hierarchy',
        body: 'LCA 4-step zero-burden hierarchy and LCC avoidable/unavoidable test must yield same classification per flow per IR-15.',
      },
      'IR-16': {
        name: 'Entity-First Calculation',
        body: 'Calculation must proceed entity-first within each method per IR-16.',
      },
      'IR-17': {
        name: 'Screening Before Detail',
        body: 'Screening study must precede detailed study per IR-17.',
      },
      'IR-18': {
        name: 'Critical Review for Public Assertions',
        body: 'Public superiority claims (Q4=C) require panel of 3+ independent experts covering all active dimensions per IR-18.',
      },
      'IR-19': {
        name: 'Comparative Framing',
        body: 'Results are reported relative to the reference scenario: the benefit of the symbiosis is the difference between the symbiotic system and the non-symbiotic reference, never an absolute figure on its own (IR-19; D4.1 §11.1; D4.2 §8.3 Step 4; D4.3 §13.1).',
      },
      'IR-20': {
        name: 'Three-Level Analytical Isomorphism',
        body: 'Each method must expose three analytical levels for cross-method comparison per IR-20.',
      },
      'CIR-01': {
        name: 'Dynamic Climate Scenarios LCA-LCC',
        body: 'The study reaches into the future (exchanges that do not take place yet, operation in a future year, technology below TRL 7, or an analysis period or asset lifetime beyond 15 years): LCA background datasets and LCC prices and energy costs follow the same SSP/RCP scenario over the same horizon, with SSP2 tested against an ambitious-mitigation pathway (CIR-01; D4.1 §9.3.5, §12.3.2; D4.2 §9.3, §11).',
      },
      'CIR-02': {
        name: 'Pedigree Matrix LCA+LCC',
        body: 'The exchanges do not take place yet: every flow entering the LCA model is scored on the five Pedigree indicators, and the LCC documents the source tier of each major inventory parameter and scores its uncertainty on the same five indicators, so that both methods propagate the same data-quality uncertainty (CIR-02; D4.1 §9.3.5, §13.3.2; D4.2 §7.1).',
      },
      'CIR-03': {
        name: 'GIS-Coupled Spatial Modeling',
        body: '',
      },
      'CIR-04': {
        name: 'Percolation Counterparty Risk',
        body: '',
      },
      'CIR-05': {
        name: 'PEF CFF Activation',
        body: 'The study is aligned with EU policy: the LCA applies the PEF Circular Footprint Formula and the E-LCC mirrors it with the same A factor, Qs/Qp ratio and R1/R2/R3 rates, so that burdens and costs refer to one multifunctional partition; the CFF is a sensitivity in Situation B, a T4.6 reading of D4.1 Table 1, and is not applied in Situation C2. EF 3.1 as impact method is T4.6\'s reading of the PEF Recommendation. Except in a company-level C-LCC, the LCC applies the Net Tax Factor and, where a parallel LCA exists, monetises externalities at EU environmental prices (CE Delft): a T4.6 choice tied to this rule, while D4.2 links both to the S-LCC (CIR-05; D4.1 §7.2.3, §7.3.2, §7.3.3; D4.2 §5.1, §11.2).',
      },
      'CIR-06': {
        name: 'Frontier Categories Cascade',
        body: '',
      },
      'CIR-07': {
        name: 'Engineering Scale-up Frameworks',
        body: 'A technology below TRL 7: the LCA does not scale lab or pilot inventories linearly but applies and documents one of the four techniques (stoichiometric recalculation, step-to-equipment mapping with Lang factors, batch-to-continuous conversion, learning curves), and the LCC estimates CAPEX with the six-tenths rule, CEPCI indices to the reference year and Lang factors for total installed cost (CIR-07; D4.1 §9.3.5; D4.2 §7.3).',
      },
      'CIR-08': {
        name: 'Shared CAPEX Stakeholder Indicators',
        body: 'New dedicated shared assets and a social assessment: next to the CAPEX and amortisation shared by LCA and LCC (D4.1 §6.3.3; D4.2 §4.2), the S-LCA reports per stakeholder group who carries the investment and who benefits from the shared infrastructure — a T4.6 reading; D4.3 §5.1 defines the groups (CIR-08).',
      },
      'CIR-09': {
        name: 'Iterative Update Protocol',
        body: 'The study is ex ante: the exchanges do not take place yet (Q2) or the key technology is below TRL 9 (Q6b), so no industrial-scale operating data exists (D4.2 §7.1). The LCC methodological charter sets at the outset the trigger conditions for updating the model with operational data: at network commissioning, at the end of the ramp-up period and at each major contract renewal (CIR-09; D4.2 §7.1).',
      },
      'CIR-10': {
        name: 'Real-World Failure Modes',
        body: 'The LCC interpretation discusses the documented failure modes of real symbioses — end-of-life undercosting of shared infrastructure, supply-chain and logistics failures, biological variability (5-66 % production losses), commodity price discontinuities — as part of the assessment, not in a risk appendix, with the stress tests D4.2 asks for: production losses of 20 %, 50 % and 66 %, end-of-life costs two to five times the base case. Where an LCA or an S-LCA runs alongside, the same failure scenarios are carried into their interpretation, so that the methods stress one network — a T4.6 reading, since D4.1 and D4.3 do not name these failure modes (CIR-10; D4.2 §12.3, §13).',
      },
      'FU-01': {
        name: 'Function-Oriented FU Default',
        body: 'LCA Functional Unit must be function-oriented (LCA MC-07 authoritative) per FU-01.',
      },
      'FU-02': {
        name: 'System of Functional Units (co-primary functions)',
        body: 'When the treatment service and the products are co-primary functions, the LCA requires a System of Functional Units (SFU) per FU-02.',
      },
      'FU-03': {
        name: 'FE-FU Equality (LCA+LCC)',
        body: 'When LCA+LCC active, FE must be documented in charter and identical to LCA FU per FU-03.',
      },
      'FU-04': {
        name: 'S-LCA Dual Unit Layer',
        body: 'S-LCA must populate both shared FU and stakeholder-based unit per FU-04.',
      },
      'FU-05': {
        name: 'Reference Scenario Uniformity',
        body: 'Reference scenario type must be uniform across active methods for FU benchmarks per FU-05.',
      },
      'B-01': {
        name: 'E-LCC Physical Boundary Equals LCA',
        body: 'E-LCC physical boundary must equal LCA system boundary per B-01.',
      },
      'B-02': {
        name: 'Cross-Method System Boundary Consistency',
        body: 'System boundaries across active methods must be consistent per B-02.',
      },
      'B-03': {
        name: 'S-LCA Boundary Alignment',
        body: 'S-LCA boundary must be aligned with LCA system boundary and LCC physical boundary when E-LCC active per B-03.',
      },
      'B-04': {
        name: 'S-LCA Territorial Dimension Mandatory',
        body: 'S-LCA territorial dimension is mandatory in addition to organizational per B-04.',
      },
      'B-05': {
        name: 'Geographic Spread Transport Coupling',
        body: 'Transport is modelled explicitly in every active dimension: as foreground unit processes in the LCA (D4.1 §12.3.1) and as a distance-sensitive cost in the LCC (D4.2 §4.3), whatever the geographic spread (B-05).',
      },
      'B-06': {
        name: 'Capital Goods Amortization Alignment',
        body: 'Capital goods must be included in both LCA and LCC AND amortization periods must match per B-06.',
      },
      'B-07': {
        name: 'Boundary Truncation Documentation',
        body: 'Boundary truncations must be transparently declared in blind_spots for each active dimension per B-07.',
      },
    },
    cdp: {
      'CDP-01': {
        name: 'Displaced Products Divergence',
        body: 'LCA/LCC system expansion may use different displaced products',
        resolution: 'Identical reference scenario and quality factor Q (IR-07, IR-09); in Situation B the LCA substitutes the marginal technology while the E-LCC prices at the average market: declared as a deviation (D4.2 §2.2), see the case note',
      },
      'CDP-02': {
        name: 'Discounting Mismatch',
        body: 'LCA sums impacts over time undiscounted (no consensus on discounting them); LCC discounts monetary flows: the \'discounting firewall\' of D4.1 §14.2.2',
        resolution: 'Each keeps its convention (IR-05): impacts undiscounted as a time series, costs discounted at a stated rate with a sensitivity sweep; any ratio labelled \'discounted cost per undiscounted impact\' (D4.1 §14.2.2)',
      },
      'CDP-03': {
        name: 'Single-Score vs NPV',
        body: 'D4.3 presents social results disaggregated by stakeholder group and discourages a single social score (§9.3); the LCC produces one NPV',
        resolution: 'Parallel interpretation (IR-04): the NPV is the economic result, the social results stay by group and indicator; no sum across the two',
      },
      'CDP-04': {
        name: 'Uncertainty Paradigm Mismatch',
        body: 'Different uncertainty propagation paradigms',
        resolution: 'Quantitative for LCA/LCC, qualitative for S-LCA reported side-by-side',
      },
      'CDP-05': {
        name: 'Zero-Burden vs Avoidable Test',
        body: 'LCA zero-burden hierarchy vs LCC avoidable test divergence',
        resolution: 'Four-step decision tree of D4.1 §8.3.6 applied to every flow, the E-LCC following the LCA classification (D4.2 §6.3); an interdependent flow is a co-product in both (IR-15)',
      },
      'CDP-06': {
        name: 'FU Definition Tri-Method Divergence',
        body: 'LCA function-oriented vs LCC flow-oriented vs S-LCA stakeholder-based FU',
        resolution: 'FU-01 to FU-05 applied; LCA function-oriented authoritative',
      },
      'CDP-07': {
        name: 'Reporting Architecture Divergence',
        body: 'Three different reporting architectures',
        resolution: 'Unified 3-layer reporting per IR-11 + multi-level disaggregation per IR-20',
      },
      'CDP-08': {
        name: 'Weighting/Aggregation Tension',
        body: 'ISO 14044 excludes weighting from comparative assertions disclosed to the public and D4.1 §10.3.4 discourages it elsewhere; D4.3 §9.3 discourages a single social score; readers ask for one number',
        resolution: 'No weighted or single score in public disclosure (IR-10); internally, three dashboards kept apart (IR-04). Under EU policy alignment (Q4 = D) the EF single score may be reported as the PEF method requires, next to the disaggregated results',
      },
      'CDP-09': {
        name: 'Futurization Asymmetry',
        body: 'LCA/LCC futurization paradigms differ; S-LCA has no futurization',
        resolution: 'LCA and LCC use identical SSP/RCP per CIR-01; S-LCA uses current-period',
      },
      'CDP-10': {
        name: 'Computational Intensity Variance',
        body: 'Different computational intensity across methods',
        resolution: 'Runs are additive, not multiplicative',
      },
      'CDP-11': {
        name: 'Governance Structure Divergence',
        body: 'Three different governance structures (panel, facilitator, engagement)',
        resolution: 'Facilitator coordinates; panel reviews independently; engagement parallel',
      },
      'CDP-12': {
        name: 'MFCA/MFA Cross-Method Alignment',
        body: 'MFCA/MFA may not match LCA process tree or S-LCA stakeholder groups',
        resolution: 'MFCA/MFA for LCA-LCC only; S-LCA uses parallel interpretation',
      },
    },
    block: {
      'block_C2_plus_E-LCC': {
        name: '',
        body: 'Strict reporting of one company (ILCD Situation C2) is costed at company level only (C-LCC) in this tool, so network-level E-LCC cannot be combined with it. This is a T4.6 design choice. To cost the network, choose another answer to Q9.',
      },
      'block_anyQ1_plus_AbsoluteSLCA': {
        name: '',
        body: 'S-LCA in Industrial Symbiosis context must be Comparative (default). Absolute mode disables IS-specific methodology. Select Comparative S-LCA or remove SOC from Q3.',
      },
      'block_Q3_emptySelection': {
        name: '',
        body: 'Select at least one sustainability dimension (Environmental, Economic, or Social) to proceed.',
      },
      'block_Q1A_plus_Q5e': {
        name: '',
        body: 'A specific exchange between two companies cannot be analyzed as black-box aggregated. Say who pays whom for each flow (a/b/c/d) in Q5, or change Q1 to B/C.',
      },
    },
  },
  it: {
    rule: {
      'IR-01': {
        name: 'Unità funzionale condivisa',
        body: 'L\'unità funzionale deve essere identica in tutte le dimensioni attive (IR-01).',
      },
      'IR-02': {
        name: 'Confini del sistema coerenti',
        body: 'Il confine del sistema dell\'LCA e il confine fisico dell\'E-LCC devono coincidere (IR-02).',
      },
      'IR-03': {
        name: 'S-LCA comparativa',
        body: 'In contesto di simbiosi industriale l\'S-LCA deve essere comparativa: la modalità assoluta non è disponibile (IR-03).',
      },
      'IR-04': {
        name: 'Interpretazione parallela',
        body: 'Interpretazione parallela obbligatoria: nessun punteggio unico che aggreghi dimensioni diverse (IR-04).',
      },
      'IR-05': {
        name: 'Autonomia metodologica',
        body: 'Ogni dimensione mantiene le proprie unità di misura: nessuna normalizzazione fra dimensioni (IR-05).',
      },
      'IR-06': {
        name: 'Governance unificata dei dati',
        body: 'Dati riservati di due o più aziende, messi insieme per due o più dimensioni: li raccoglie un facilitatore neutrale con accordi di riservatezza firmati, prima della raccolta dati (D4.2 §2.3; D4.1 §9.3.2). Bastano due aziende; è esente solo il rendiconto di una sola azienda (Situazione C2) (IR-06).',
      },
      'IR-07': {
        name: 'Scenari di riferimento identici',
        body: 'Il tipo di scenario di riferimento (unità funzionale, confini, orizzonte temporale, ambito geografico) deve essere identico in tutte le dimensioni attive (IR-07).',
      },
      'IR-08': {
        name: 'Ossatura comune MFCA/MFA',
        body: 'Quando LCA e LCC sono entrambe attive, l\'MFA/MFCA deve essere l\'ossatura fisica comune (IR-08).',
      },
      'IR-09': {
        name: 'Allineamento della multifunzionalità',
        body: 'Il fattore di correzione della qualità deve essere identico in LCA e LCC per i flussi di sostituzione (IR-09).',
      },
      'IR-10': {
        name: 'Divieto di aggregazione',
        body: 'I report destinati al pubblico non possono usare punteggi unici aggregati (IR-10).',
      },
      'IR-11': {
        name: 'Isomorfismo del reporting a strati',
        body: 'La struttura di reporting a tre strati deve essere la stessa in tutte le dimensioni attive (IR-11).',
      },
      'IR-12': {
        name: 'Modellazione congiunta di trasporto e spazio',
        body: 'Il trasporto va modellato in modo coordinato in tutte le dimensioni attive, qualunque sia la distribuzione geografica (IR-12).',
      },
      'IR-13': {
        name: 'Allineamento dei beni capitali',
        body: 'I beni capitali propri della simbiosi vanno ammortizzati allo stesso modo in LCA e in LCC (IR-13).',
      },
      'IR-14': {
        name: 'Complementarità dell\'incertezza',
        body: 'Ogni dimensione usa il proprio paradigma di incertezza; non è ammessa una normalizzazione fra dimensioni (IR-14).',
      },
      'IR-15': {
        name: 'Gerarchia del valore nullo',
        body: 'La gerarchia zero-burden in quattro passi dell\'LCA e il test di evitabilità dell\'LCC devono portare alla stessa classificazione, flusso per flusso (IR-15).',
      },
      'IR-16': {
        name: 'Calcolo per entità',
        body: 'Il calcolo procede per entità all\'interno di ciascun metodo (IR-16).',
      },
      'IR-17': {
        name: 'Screening prima del dettaglio',
        body: 'Lo studio di screening deve precedere lo studio di dettaglio (IR-17).',
      },
      'IR-18': {
        name: 'Revisione critica per le affermazioni pubbliche',
        body: 'Le affermazioni pubbliche di superiorità (Q4=C) richiedono un panel di almeno 3 esperti indipendenti che copra tutte le dimensioni attive (IR-18).',
      },
      'IR-19': {
        name: 'Impostazione comparativa',
        body: 'I risultati si riportano rispetto allo scenario di riferimento: il beneficio della simbiosi è la differenza tra il sistema simbiotico e il riferimento senza simbiosi, mai una cifra assoluta presa da sola (IR-19; D4.1 §11.1; D4.2 §8.3 passo 4; D4.3 §13.1).',
      },
      'IR-20': {
        name: 'Isomorfismo analitico su tre livelli',
        body: 'Ogni metodo deve esporre tre livelli analitici, perché i metodi siano confrontabili fra loro (IR-20).',
      },
      'CIR-01': {
        name: 'Scenari climatici dinamici LCA-LCC',
        body: 'Lo studio guarda al futuro (scambi che non avvengono ancora, esercizio in un anno futuro, tecnologia sotto TRL 7, o periodo di analisi o vita dei beni oltre 15 anni): i dataset di background dell\'LCA e i prezzi e i costi energetici dell\'LCC seguono lo stesso scenario SSP/RCP sullo stesso orizzonte, con SSP2 messo a confronto con un percorso di mitigazione ambizioso (CIR-01; D4.1 §9.3.5, §12.3.2; D4.2 §9.3, §11).',
      },
      'CIR-02': {
        name: 'Matrice pedigree LCA+LCC',
        body: 'Gli scambi non avvengono ancora: ogni flusso che entra nel modello LCA riceve un punteggio sui cinque indicatori della matrice pedigree, e l\'LCC documenta il livello della fonte di ogni parametro principale dell\'inventario e ne valuta l\'incertezza sugli stessi cinque indicatori, così che i due metodi propaghino la stessa incertezza sulla qualità dei dati (CIR-02; D4.1 §9.3.5, §13.3.2; D4.2 §7.1).',
      },
      'CIR-03': {
        name: 'Modellazione spaziale con GIS',
        body: '',
      },
      'CIR-04': {
        name: 'Rischio di controparte e percolazione',
        body: '',
      },
      'CIR-05': {
        name: 'Attivazione della formula PEF (CFF)',
        body: 'Lo studio è allineato alla politica UE: l\'LCA applica la Circular Footprint Formula del PEF e l\'E-LCC la rispecchia con lo stesso fattore A, lo stesso rapporto Qs/Qp e gli stessi tassi R1/R2/R3, così che oneri e costi si riferiscano a un\'unica ripartizione multifunzionale; nella Situazione B la CFF è un\'analisi di sensibilità, una lettura di T4.6 della Tabella 1 della D4.1, e nella Situazione C2 non si applica. EF 3.1 come metodo di impatto è la lettura di T4.6 della Raccomandazione PEF. Tranne che in un C-LCC aziendale, l\'LCC applica il Net Tax Factor e, dove c\'è un\'LCA parallela, monetizza le esternalità ai prezzi ambientali UE (CE Delft): una scelta di T4.6 legata a questa regola, mentre la D4.2 li lega entrambi all\'S-LCC (CIR-05; D4.1 §7.2.3, §7.3.2, §7.3.3; D4.2 §5.1, §11.2).',
      },
      'CIR-06': {
        name: 'Cascata delle categorie di frontiera',
        body: '',
      },
      'CIR-07': {
        name: 'Metodi di scale-up ingegneristico',
        body: 'Una tecnologia sotto TRL 7: l\'LCA non scala linearmente gli inventari di laboratorio o di impianto pilota, ma applica e documenta una delle quattro tecniche (ricalcolo stechiometrico, mappatura dei passi di processo sulle apparecchiature con i fattori di Lang, conversione da batch a continuo, curve di apprendimento), e l\'LCC stima il CAPEX con la regola dei sei decimi, gli indici CEPCI riportati all\'anno di riferimento e i fattori di Lang per il costo di installazione totale (CIR-07; D4.1 §9.3.5; D4.2 §7.3).',
      },
      'CIR-08': {
        name: 'Indicatori per stakeholder su CAPEX condiviso',
        body: 'Beni condivisi dedicati e valutazione sociale: accanto al CAPEX e all\'ammortamento condivisi da LCA e LCC (D4.1 §6.3.3; D4.2 §4.2), l\'S-LCA riporta per gruppo di stakeholder chi sostiene l\'investimento e chi beneficia dell\'infrastruttura condivisa (una lettura di T4.6); i gruppi li definisce la D4.3 §5.1 (CIR-08).',
      },
      'CIR-09': {
        name: 'Protocollo di aggiornamento iterativo',
        body: 'Lo studio è ex ante: gli scambi non avvengono ancora (Q2) o la tecnologia chiave è sotto TRL 9 (Q6b), quindi non esistono dati di esercizio su scala industriale (D4.2 §7.1). La carta metodologica dell\'LCC fissa all\'inizio quando aggiornare il modello con i dati di esercizio: alla messa in esercizio della rete, alla fine del periodo di avviamento e a ogni rinnovo dei contratti principali (CIR-09; D4.2 §7.1).',
      },
      'CIR-10': {
        name: 'Modalità di guasto nel mondo reale',
        body: 'L\'interpretazione dell\'LCC discute le modalità di guasto documentate delle simbiosi reali (sottostima dei costi di fine vita delle infrastrutture condivise, guasti logistici e di fornitura, variabilità biologica (perdite di produzione del 5-66 %), discontinuità dei prezzi) come parte della valutazione e non in un\'appendice sui rischi, con le prove di stress della D4.2: perdite del 20, 50 e 66 %, costi di fine vita da due a cinque volte il caso base. Dove un\'LCA o un\'S-LCA corre in parallelo, gli stessi scenari di guasto entrano nella loro interpretazione, così che i metodi mettano alla prova una sola rete. È una lettura di T4.6, perché D4.1 e D4.3 non nominano queste modalità di guasto (CIR-10; D4.2 §12.3, §13).',
      },
      'FU-01': {
        name: 'Unità funzionale orientata alla funzione',
        body: 'L\'unità funzionale dell\'LCA deve essere orientata alla funzione (fa fede il nodo LCA MC-07) (FU-01).',
      },
      'FU-02': {
        name: 'Sistema di unità funzionali (funzioni co-primarie)',
        body: 'Quando il servizio di trattamento e i prodotti sono funzioni co-primarie, l\'LCA richiede un sistema di unità funzionali (SFU) (FU-02).',
      },
      'FU-03': {
        name: 'Uguaglianza FE-UF (LCA+LCC)',
        body: 'Con LCA e LCC attive, l\'equivalente funzionale va documentato nella charter e deve coincidere con l\'unità funzionale dell\'LCA (FU-03).',
      },
      'FU-04': {
        name: 'Doppio strato di unità per l\'S-LCA',
        body: 'L\'S-LCA deve riempire sia l\'unità funzionale condivisa sia l\'unità riferita agli stakeholder (FU-04).',
      },
      'FU-05': {
        name: 'Uniformità dello scenario di riferimento',
        body: 'Il tipo di scenario di riferimento deve essere uniforme fra i metodi attivi, perché i confronti sull\'unità funzionale siano validi (FU-05).',
      },
      'B-01': {
        name: 'Confine fisico E-LCC uguale all\'LCA',
        body: 'Il confine fisico dell\'E-LCC deve coincidere con il confine del sistema dell\'LCA (B-01).',
      },
      'B-02': {
        name: 'Coerenza dei confini fra i metodi',
        body: 'I confini del sistema devono essere coerenti fra tutti i metodi attivi (B-02).',
      },
      'B-03': {
        name: 'Allineamento del confine S-LCA',
        body: 'Il confine dell\'S-LCA va allineato al confine del sistema dell\'LCA e, con E-LCC attiva, al suo confine fisico (B-03).',
      },
      'B-04': {
        name: 'Dimensione territoriale obbligatoria nell\'S-LCA',
        body: 'Nell\'S-LCA la dimensione territoriale è obbligatoria, oltre a quella organizzativa (B-04).',
      },
      'B-05': {
        name: 'Trasporto esplicito qualunque sia la distribuzione geografica',
        body: 'Il trasporto si modella esplicitamente in ogni dimensione attiva: come processi unitari di foreground nell\'LCA (D4.1 §12.3.1) e come costo sensibile alla distanza nell\'LCC (D4.2 §4.3), qualunque sia la distribuzione geografica (B-05).',
      },
      'B-06': {
        name: 'Allineamento dell\'ammortamento dei beni capitali',
        body: 'I beni capitali vanno inclusi sia nell\'LCA sia nell\'LCC, e i periodi di ammortamento devono coincidere (B-06).',
      },
      'B-07': {
        name: 'Documentazione dei troncamenti di confine',
        body: 'I troncamenti dei confini vanno dichiarati apertamente, per ogni dimensione attiva, fra i punti ciechi noti dello studio (B-07).',
      },
    },
    cdp: {
      'CDP-01': {
        name: 'Divergenza sui prodotti sostituiti',
        body: 'LCA e LCC, espandendo il sistema, possono usare prodotti sostituiti diversi',
        resolution: 'Stesso scenario di riferimento e stesso fattore di qualità Q (IR-07, IR-09); in Situazione B l\'LCA sostituisce la tecnologia marginale mentre l\'E-LCC usa il prezzo medio di mercato: dichiarato come deviazione (D4.2 §2.2), vedi la nota del caso',
      },
      'CDP-02': {
        name: 'Disaccordo sull\'attualizzazione',
        body: 'L\'LCA somma gli impatti nel tempo senza attualizzarli (non c\'è consenso sull\'attualizzarli); l\'LCC attualizza i flussi monetari: il \'muro sull\'attualizzazione\' della D4.1 §14.2.2',
        resolution: 'Ognuno tiene la sua convenzione (IR-05): impatti non attualizzati come serie temporale, costi attualizzati a un tasso dichiarato con analisi di sensibilità; ogni rapporto etichettato \'costo attualizzato per impatto non attualizzato\' (D4.1 §14.2.2)',
      },
      'CDP-03': {
        name: 'Punteggio unico contro VAN',
        body: 'La D4.3 presenta i risultati sociali per gruppo di stakeholder e sconsiglia un punteggio sociale unico (§9.3); l\'LCC produce un solo VAN',
        resolution: 'Interpretazione parallela (IR-04): il VAN è il risultato economico, i risultati sociali restano per gruppo e indicatore; nessuna somma fra i due',
      },
      'CDP-04': {
        name: 'Paradigmi di incertezza diversi',
        body: 'I metodi propagano l\'incertezza in modi diversi',
        resolution: 'Quantitativa per LCA e LCC, qualitativa per l\'S-LCA, riportate affiancate',
      },
      'CDP-05': {
        name: 'Zero-burden contro test di evitabilità',
        body: 'La gerarchia zero-burden dell\'LCA e il test di evitabilità dell\'LCC possono divergere',
        resolution: 'Albero decisionale in quattro passi della D4.1 §8.3.6 applicato a ogni flusso, con l\'E-LCC che segue la classificazione dell\'LCA (D4.2 §6.3); un flusso interdipendente è un co-prodotto in entrambi (IR-15)',
      },
      'CDP-06': {
        name: 'Unità funzionale divergente fra i tre metodi',
        body: 'LCA orientata alla funzione, LCC al flusso, S-LCA agli stakeholder',
        resolution: 'Si applicano FU-01…FU-05; fa fede l\'unità funzionale orientata alla funzione dell\'LCA',
      },
      'CDP-07': {
        name: 'Architetture di reporting divergenti',
        body: 'Tre architetture di reporting diverse',
        resolution: 'Reporting unico a 3 strati secondo IR-11, con disaggregazione su più livelli secondo IR-20',
      },
      'CDP-08': {
        name: 'Tensione su pesatura e aggregazione',
        body: 'La ISO 14044 esclude la pesatura dalle asserzioni comparative divulgate al pubblico e la D4.1 §10.3.4 la sconsiglia negli altri casi; la D4.3 §9.3 sconsiglia un punteggio sociale unico; i lettori chiedono un numero solo',
        resolution: 'Nessun punteggio pesato o unico nella divulgazione pubblica (IR-10); internamente, tre cruscotti tenuti separati (IR-04). Con l\'allineamento alle politiche UE (Q4 = D) il punteggio unico EF si può riportare come chiede il metodo PEF, accanto ai risultati disaggregati',
      },
      'CDP-09': {
        name: 'Asimmetria nella proiezione al futuro',
        body: 'LCA e LCC proiettano al futuro in modo diverso; l\'S-LCA non lo fa affatto',
        resolution: 'LCA e LCC usano gli stessi scenari SSP/RCP secondo CIR-01; l\'S-LCA resta al periodo corrente',
      },
      'CDP-10': {
        name: 'Costo di calcolo diverso fra i metodi',
        body: 'I metodi hanno un costo di calcolo molto diverso',
        resolution: 'Le esecuzioni si sommano, non si moltiplicano',
      },
      'CDP-11': {
        name: 'Strutture di governance divergenti',
        body: 'Tre strutture di governance diverse (panel, facilitatore, coinvolgimento)',
        resolution: 'Il facilitatore coordina; il panel rivede in modo indipendente; il coinvolgimento procede in parallelo',
      },
      'CDP-12': {
        name: 'Allineamento MFCA/MFA fra i metodi',
        body: 'L\'MFCA/MFA può non corrispondere all\'albero di processo dell\'LCA né ai gruppi di stakeholder dell\'S-LCA',
        resolution: 'MFCA/MFA solo per LCA e LCC; l\'S-LCA resta in interpretazione parallela',
      },
    },
    block: {
      'block_C2_plus_E-LCC': {
        name: '',
        body: 'In questo strumento il rendiconto di una sola azienda (Situazione ILCD C2) è calcolato solo a livello di impresa (C-LCC), quindi non si può combinare con un E-LCC di rete. È una scelta di progetto di T4.6. Per calcolare i costi della rete, scegli un\'altra risposta a Q9.',
      },
      'block_anyQ1_plus_AbsoluteSLCA': {
        name: '',
        body: 'In contesto di simbiosi industriale l\'S-LCA deve essere comparativa (impostazione predefinita). La modalità assoluta disattiva la metodologia specifica della simbiosi. Scegli l\'S-LCA comparativa oppure togli SOC da Q3.',
      },
      'block_Q3_emptySelection': {
        name: '',
        body: 'Seleziona almeno una dimensione della sostenibilità (ambientale, economica o sociale) per procedere.',
      },
      'block_Q1A_plus_Q5e': {
        name: '',
        body: 'Uno scambio specifico fra due aziende non può essere analizzato come aggregato a scatola nera. Indica chi paga chi per ogni flusso (a/b/c/d) in Q5, oppure cambia Q1 in B/C.',
      },
    },
  },
  fr: {
    rule: {
      'IR-01': {
        name: 'Unité fonctionnelle partagée',
        body: 'L\'unité fonctionnelle doit être identique dans toutes les dimensions actives (IR-01).',
      },
      'IR-02': {
        name: 'Frontières du système cohérentes',
        body: 'La frontière du système de la LCA et la frontière physique de l\'E-LCC doivent coïncider (IR-02).',
      },
      'IR-03': {
        name: 'S-LCA comparative',
        body: 'En contexte de symbiose industrielle, la S-LCA doit être comparative : le mode absolu n\'est pas disponible (IR-03).',
      },
      'IR-04': {
        name: 'Interprétation parallèle',
        body: 'Interprétation parallèle obligatoire : aucun score unique agrégeant plusieurs dimensions (IR-04).',
      },
      'IR-05': {
        name: 'Autonomie méthodologique',
        body: 'Chaque dimension conserve ses propres unités : aucune normalisation entre dimensions (IR-05).',
      },
      'IR-06': {
        name: 'Gouvernance unifiée des données',
        body: 'Données confidentielles de deux entreprises ou plus, mises en commun pour deux dimensions ou plus : un facilitateur neutre les recueille sous accords de confidentialité signés avant la collecte (D4.2 §2.3 ; D4.1 §9.3.2). Deux entreprises suffisent ; seuls les comptes d\'une seule entreprise (Situation C2) en sont exemptés (IR-06).',
      },
      'IR-07': {
        name: 'Scénarios de référence identiques',
        body: 'Le type de scénario de référence (unité fonctionnelle, frontières, horizon temporel, périmètre géographique) doit être identique dans toutes les dimensions actives (IR-07).',
      },
      'IR-08': {
        name: 'Ossature commune MFCA/MFA',
        body: 'Lorsque la LCA et la LCC sont toutes deux actives, la MFA/MFCA doit être l\'ossature physique commune (IR-08).',
      },
      'IR-09': {
        name: 'Alignement de la multifonctionnalité',
        body: 'Le facteur de correction de la qualité doit être identique en LCA et en LCC pour les flux de substitution (IR-09).',
      },
      'IR-10': {
        name: 'Interdiction d\'agrégation',
        body: 'Les rapports destinés au public ne peuvent pas utiliser de score unique agrégé (IR-10).',
      },
      'IR-11': {
        name: 'Isomorphisme du reporting en couches',
        body: 'La structure de reporting en trois couches doit être la même dans toutes les dimensions actives (IR-11).',
      },
      'IR-12': {
        name: 'Modélisation conjointe du transport et de l\'espace',
        body: 'Le transport doit être modélisé de façon coordonnée dans toutes les dimensions actives, quelle que soit la répartition géographique (IR-12).',
      },
      'IR-13': {
        name: 'Alignement des biens d\'équipement',
        body: 'Les biens d\'équipement propres à la symbiose doivent être amortis de la même manière en LCA et en LCC (IR-13).',
      },
      'IR-14': {
        name: 'Complémentarité de l\'incertitude',
        body: 'Chaque dimension utilise son propre paradigme d\'incertitude ; aucune normalisation entre dimensions n\'est admise (IR-14).',
      },
      'IR-15': {
        name: 'Hiérarchie de la valeur nulle',
        body: 'La hiérarchie zero-burden en quatre étapes de la LCA et le test d\'évitabilité de la LCC doivent aboutir à la même classification, flux par flux (IR-15).',
      },
      'IR-16': {
        name: 'Calcul par entité',
        body: 'Le calcul procède par entité à l\'intérieur de chaque méthode (IR-16).',
      },
      'IR-17': {
        name: 'Screening avant le détail',
        body: 'L\'étude de screening doit précéder l\'étude détaillée (IR-17).',
      },
      'IR-18': {
        name: 'Revue critique pour les affirmations publiques',
        body: 'Les affirmations publiques de supériorité (Q4=C) exigent un panel d\'au moins 3 experts indépendants couvrant toutes les dimensions actives (IR-18).',
      },
      'IR-19': {
        name: 'Cadrage comparatif',
        body: 'Les résultats sont présentés par rapport au scénario de référence : le bénéfice de la symbiose est la différence entre le système symbiotique et la référence sans symbiose, jamais un chiffre absolu pris seul (IR-19 ; D4.1 §11.1 ; D4.2 §8.3 étape 4 ; D4.3 §13.1).',
      },
      'IR-20': {
        name: 'Isomorphisme analytique à trois niveaux',
        body: 'Chaque méthode doit exposer trois niveaux d\'analyse, afin que les méthodes soient comparables entre elles (IR-20).',
      },
      'CIR-01': {
        name: 'Scénarios climatiques dynamiques LCA-LCC',
        body: 'L\'étude se projette dans le futur (échanges qui n\'ont pas encore lieu, exploitation une année future, technologie sous TRL 7, ou période d\'analyse ou durée de vie des biens au-delà de 15 ans) : les jeux de données d\'arrière-plan de la LCA et les prix et coûts énergétiques du LCC suivent le même scénario SSP/RCP sur le même horizon, avec SSP2 confronté à une trajectoire d\'atténuation ambitieuse (CIR-01 ; D4.1 §9.3.5, §12.3.2 ; D4.2 §9.3, §11).',
      },
      'CIR-02': {
        name: 'Matrice pedigree LCA+LCC',
        body: 'Les échanges n\'ont pas encore lieu : chaque flux qui entre dans le modèle LCA est noté sur les cinq indicateurs de la matrice pedigree, et le LCC documente le niveau de source de chaque paramètre principal de l\'inventaire et note son incertitude sur les cinq mêmes indicateurs, pour que les deux méthodes propagent la même incertitude sur la qualité des données (CIR-02 ; D4.1 §9.3.5, §13.3.2 ; D4.2 §7.1).',
      },
      'CIR-03': {
        name: 'Modélisation spatiale couplée au SIG',
        body: '',
      },
      'CIR-04': {
        name: 'Risque de contrepartie et percolation',
        body: '',
      },
      'CIR-05': {
        name: 'Activation de la formule PEF (CFF)',
        body: 'L\'étude est alignée sur la politique de l\'UE : la LCA applique la Circular Footprint Formula du PEF et l\'E-LCC la reproduit avec le même facteur A, le même rapport Qs/Qp et les mêmes taux R1/R2/R3, pour que charges et coûts se rapportent à une seule partition multifonctionnelle ; en Situation B la CFF est une analyse de sensibilité, une lecture de T4.6 du tableau 1 de la D4.1, et en Situation C2 elle ne s\'applique pas. EF 3.1 comme méthode d\'impact est la lecture de T4.6 de la Recommandation PEF. Sauf dans un C-LCC d\'entreprise, le LCC applique le Net Tax Factor et, lorsqu\'une LCA parallèle existe, monétise les externalités aux prix environnementaux de l\'UE (CE Delft) : un choix de T4.6 lié à cette règle, alors que la D4.2 les rattache tous deux au S-LCC (CIR-05 ; D4.1 §7.2.3, §7.3.2, §7.3.3 ; D4.2 §5.1, §11.2).',
      },
      'CIR-06': {
        name: 'Cascade des catégories de frontière',
        body: '',
      },
      'CIR-07': {
        name: 'Méthodes d\'extrapolation d\'échelle',
        body: 'Une technologie sous TRL 7 : la LCA ne met pas à l\'échelle linéairement les inventaires de laboratoire ou de pilote, mais applique et documente l\'une des quatre techniques (recalcul stœchiométrique, correspondance des étapes avec les équipements par les facteurs de Lang, conversion du discontinu au continu, courbes d\'apprentissage), et le LCC estime le CAPEX avec la règle des six dixièmes, les indices CEPCI ramenés à l\'année de référence et les facteurs de Lang pour le coût total installé (CIR-07 ; D4.1 §9.3.5 ; D4.2 §7.3).',
      },
      'CIR-08': {
        name: 'Indicateurs parties prenantes sur CAPEX partagé',
        body: 'Biens partagés dédiés et évaluation sociale : à côté du CAPEX et de l\'amortissement partagés par la LCA et le LCC (D4.1 §6.3.3 ; D4.2 §4.2), la S-LCA indique par groupe de parties prenantes qui porte l\'investissement et qui bénéficie de l\'infrastructure partagée (une lecture de T4.6) ; la D4.3 §5.1 définit les groupes (CIR-08).',
      },
      'CIR-09': {
        name: 'Protocole de mise à jour itérative',
        body: 'L\'étude est ex ante : les échanges n\'ont pas encore lieu (Q2) ou la technologie clé est en dessous de TRL 9 (Q6b), il n\'existe donc pas de données d\'exploitation à l\'échelle industrielle (D4.2 §7.1). La charte méthodologique du LCC fixe dès le départ quand mettre à jour le modèle avec les données d\'exploitation : à la mise en service du réseau, à la fin de la montée en régime et à chaque renouvellement des contrats principaux (CIR-09 ; D4.2 §7.1).',
      },
      'CIR-10': {
        name: 'Modes de défaillance en conditions réelles',
        body: 'L\'interprétation du LCC discute, comme partie de l\'évaluation et non dans une annexe sur les risques, les modes de défaillance documentés des symbioses réelles : sous-estimation des coûts de fin de vie des infrastructures partagées, défaillances d\'approvisionnement et de logistique, variabilité biologique (pertes de production de 5 à 66 %), discontinuités des prix des matières premières. Elle applique les tests de résistance demandés par la D4.2 : pertes de production de 20 %, 50 % et 66 %, coûts de fin de vie de deux à cinq fois le cas de base. Lorsqu\'une LCA ou une S-LCA est menée en parallèle, les mêmes scénarios de défaillance entrent dans leur interprétation, pour que les méthodes éprouvent un seul réseau. C\'est une lecture de T4.6, car la D4.1 et la D4.3 ne nomment pas ces modes de défaillance (CIR-10 ; D4.2 §12.3, §13).',
      },
      'FU-01': {
        name: 'Unité fonctionnelle orientée fonction',
        body: 'L\'unité fonctionnelle de la LCA doit être orientée fonction (le nœud LCA MC-07 fait foi) (FU-01).',
      },
      'FU-02': {
        name: 'Système d\'unités fonctionnelles (fonctions co-primaires)',
        body: 'Quand le service de traitement et les produits sont des fonctions co-primaires, la LCA exige un système d\'unités fonctionnelles (SFU) (FU-02).',
      },
      'FU-03': {
        name: 'Égalité EF-UF (LCA+LCC)',
        body: 'Avec LCA et LCC actives, l\'équivalent fonctionnel doit être documenté dans la charte et coïncider avec l\'unité fonctionnelle de la LCA (FU-03).',
      },
      'FU-04': {
        name: 'Double couche d\'unités pour la S-LCA',
        body: 'La S-LCA doit renseigner à la fois l\'unité fonctionnelle partagée et l\'unité rapportée aux parties prenantes (FU-04).',
      },
      'FU-05': {
        name: 'Uniformité du scénario de référence',
        body: 'Le type de scénario de référence doit être uniforme entre les méthodes actives, pour que les comparaisons sur l\'unité fonctionnelle soient valides (FU-05).',
      },
      'B-01': {
        name: 'Frontière physique E-LCC égale à la LCA',
        body: 'La frontière physique de l\'E-LCC doit être égale à la frontière du système de la LCA (B-01).',
      },
      'B-02': {
        name: 'Cohérence des frontières entre méthodes',
        body: 'Les frontières du système doivent être cohérentes entre toutes les méthodes actives (B-02).',
      },
      'B-03': {
        name: 'Alignement de la frontière S-LCA',
        body: 'La frontière de la S-LCA doit être alignée sur la frontière du système de la LCA et, si l\'E-LCC est active, sur sa frontière physique (B-03).',
      },
      'B-04': {
        name: 'Dimension territoriale obligatoire en S-LCA',
        body: 'En S-LCA, la dimension territoriale est obligatoire, en plus de la dimension organisationnelle (B-04).',
      },
      'B-05': {
        name: 'Transport explicite quelle que soit la répartition géographique',
        body: 'Le transport est modélisé explicitement dans chaque dimension active : comme procédés élémentaires d\'avant-plan dans la LCA (D4.1 §12.3.1) et comme coût sensible à la distance dans le LCC (D4.2 §4.3), quelle que soit la répartition géographique (B-05).',
      },
      'B-06': {
        name: 'Alignement de l\'amortissement des biens d\'équipement',
        body: 'Les biens d\'équipement doivent être inclus en LCA comme en LCC, et les durées d\'amortissement doivent coïncider (B-06).',
      },
      'B-07': {
        name: 'Documentation des troncatures de frontière',
        body: 'Les troncatures de frontière doivent être déclarées ouvertement, pour chaque dimension active, parmi les angles morts connus de l\'étude (B-07).',
      },
    },
    cdp: {
      'CDP-01': {
        name: 'Divergence sur les produits substitués',
        body: 'En élargissant le système, la LCA et la LCC peuvent retenir des produits substitués différents',
        resolution: 'Même scénario de référence et même facteur de qualité Q (IR-07, IR-09) ; en Situation B la LCA substitue la technologie marginale tandis que l\'E-LCC valorise au prix moyen du marché : déclaré comme écart (D4.2 §2.2), voir la note du cas',
      },
      'CDP-02': {
        name: 'Désaccord sur l\'actualisation',
        body: 'La LCA additionne les impacts dans le temps sans les actualiser (pas de consensus sur leur actualisation) ; le LCC actualise les flux monétaires : le « pare-feu d\'actualisation » de la D4.1 §14.2.2',
        resolution: 'Chacun garde sa convention (IR-05) : impacts non actualisés en série temporelle, coûts actualisés à un taux déclaré avec analyse de sensibilité ; tout ratio étiqueté « coût actualisé par impact non actualisé » (D4.1 §14.2.2)',
      },
      'CDP-03': {
        name: 'Score unique contre VAN',
        body: 'La D4.3 présente les résultats sociaux par groupe de parties prenantes et déconseille un score social unique (§9.3) ; le LCC produit une seule VAN',
        resolution: 'Interprétation parallèle (IR-04) : la VAN est le résultat économique, les résultats sociaux restent par groupe et par indicateur ; aucune somme entre les deux',
      },
      'CDP-04': {
        name: 'Paradigmes d\'incertitude différents',
        body: 'Les méthodes propagent l\'incertitude différemment',
        resolution: 'Quantitative pour la LCA et la LCC, qualitative pour la S-LCA, présentées côte à côte',
      },
      'CDP-05': {
        name: 'Zero-burden contre test d\'évitabilité',
        body: 'La hiérarchie zero-burden de la LCA et le test d\'évitabilité de la LCC peuvent diverger',
        resolution: 'Arbre de décision en quatre étapes de la D4.1 §8.3.6 appliqué à chaque flux, l\'E-LCC suivant la classification de la LCA (D4.2 §6.3) ; un flux interdépendant est un coproduit dans les deux (IR-15)',
      },
      'CDP-06': {
        name: 'Unité fonctionnelle divergente entre les trois méthodes',
        body: 'LCA orientée fonction, LCC orientée flux, S-LCA orientée parties prenantes',
        resolution: 'FU-01 à FU-05 s\'appliquent ; l\'unité fonctionnelle orientée fonction de la LCA fait foi',
      },
      'CDP-07': {
        name: 'Architectures de reporting divergentes',
        body: 'Trois architectures de reporting différentes',
        resolution: 'Reporting unique en 3 couches selon IR-11, avec désagrégation à plusieurs niveaux selon IR-20',
      },
      'CDP-08': {
        name: 'Tension sur la pondération et l\'agrégation',
        body: 'L\'ISO 14044 exclut la pondération des affirmations comparatives divulguées au public et la D4.1 §10.3.4 la déconseille ailleurs ; la D4.3 §9.3 déconseille un score social unique ; les lecteurs demandent un seul chiffre',
        resolution: 'Aucun score pondéré ou unique dans la divulgation publique (IR-10) ; en interne, trois tableaux de bord séparés (IR-04). Avec l\'alignement sur les politiques de l\'UE (Q4 = D), le score unique EF peut être présenté comme l\'exige la méthode PEF, à côté des résultats désagrégés',
      },
      'CDP-09': {
        name: 'Asymétrie de la projection dans le futur',
        body: 'La LCA et la LCC projettent différemment dans le futur ; la S-LCA ne le fait pas',
        resolution: 'LCA et LCC utilisent les mêmes scénarios SSP/RCP selon CIR-01 ; la S-LCA reste sur la période courante',
      },
      'CDP-10': {
        name: 'Coût de calcul inégal entre méthodes',
        body: 'Les méthodes n\'ont pas le même coût de calcul',
        resolution: 'Les exécutions s\'additionnent, elles ne se multiplient pas',
      },
      'CDP-11': {
        name: 'Structures de gouvernance divergentes',
        body: 'Trois structures de gouvernance différentes (panel, facilitateur, engagement)',
        resolution: 'Le facilitateur coordonne ; le panel examine de façon indépendante ; l\'engagement se déroule en parallèle',
      },
      'CDP-12': {
        name: 'Alignement MFCA/MFA entre méthodes',
        body: 'La MFCA/MFA peut ne correspondre ni à l\'arbre de procédés de la LCA ni aux groupes de parties prenantes de la S-LCA',
        resolution: 'MFCA/MFA pour la LCA et la LCC uniquement ; la S-LCA reste en interprétation parallèle',
      },
    },
    block: {
      'block_C2_plus_E-LCC': {
        name: '',
        body: 'Dans cet outil, le rapport d\'une seule entreprise (Situation ILCD C2) est chiffré au seul niveau de l\'entreprise (C-LCC) ; il ne peut donc pas être combiné à une E-LCC de réseau. C\'est un choix de conception de T4.6. Pour chiffrer le réseau, choisissez une autre réponse à Q9.',
      },
      'block_anyQ1_plus_AbsoluteSLCA': {
        name: '',
        body: 'En contexte de symbiose industrielle, la S-LCA doit être comparative (réglage par défaut). Le mode absolu désactive la méthodologie propre à la symbiose. Choisissez la S-LCA comparative ou retirez SOC de Q3.',
      },
      'block_Q3_emptySelection': {
        name: '',
        body: 'Sélectionnez au moins une dimension de la durabilité (environnementale, économique ou sociale) pour continuer.',
      },
      'block_Q1A_plus_Q5e': {
        name: '',
        body: 'Un échange précis entre deux entreprises ne peut pas être analysé comme un agrégat en boîte noire. Indiquez qui paie qui pour chaque flux (a/b/c/d) en Q5, ou changez Q1 en B/C.',
      },
    },
  },
  de: {
    rule: {
      'IR-01': {
        name: 'Gemeinsame funktionelle Einheit',
        body: 'Die funktionelle Einheit muss in allen aktiven Dimensionen identisch sein (IR-01).',
      },
      'IR-02': {
        name: 'Übereinstimmende Systemgrenzen',
        body: 'Die Systemgrenze der LCA und die physische Grenze der E-LCC müssen übereinstimmen (IR-02).',
      },
      'IR-03': {
        name: 'Vergleichende S-LCA',
        body: 'Im Kontext industrieller Symbiose muss die S-LCA vergleichend sein; der absolute Modus steht nicht zur Verfügung (IR-03).',
      },
      'IR-04': {
        name: 'Parallele Auswertung',
        body: 'Parallele Auswertung ist zwingend: kein Einzelwert, der mehrere Dimensionen zusammenfasst (IR-04).',
      },
      'IR-05': {
        name: 'Methodische Eigenständigkeit',
        body: 'Jede Dimension behält ihre eigenen Einheiten; eine Normierung über Dimensionen hinweg ist ausgeschlossen (IR-05).',
      },
      'IR-06': {
        name: 'Einheitliche Daten-Governance',
        body: 'Vertrauliche Daten von zwei oder mehr Unternehmen, für zwei oder mehr Dimensionen zusammengeführt: Ein neutraler Vermittler erhebt sie unter unterzeichneten Vertraulichkeitsvereinbarungen vor der Datenerhebung (D4.2 §2.3; D4.1 §9.3.2). Zwei Unternehmen reichen; ausgenommen ist nur die eigene Bilanz eines einzelnen Unternehmens (Situation C2) (IR-06).',
      },
      'IR-07': {
        name: 'Identische Referenzszenarien',
        body: 'Der Typ des Referenzszenarios (funktionelle Einheit, Grenzen, Zeithorizont, geografischer Bezug) muss in allen aktiven Dimensionen identisch sein (IR-07).',
      },
      'IR-08': {
        name: 'Gemeinsames Rückgrat MFCA/MFA',
        body: 'Sind LCA und LCC beide aktiv, muss die MFA/MFCA das gemeinsame physische Rückgrat bilden (IR-08).',
      },
      'IR-09': {
        name: 'Abstimmung der Multifunktionalität',
        body: 'Der Qualitätskorrekturfaktor muss für Substitutionsflüsse in LCA und LCC identisch sein (IR-09).',
      },
      'IR-10': {
        name: 'Aggregationsverbot',
        body: 'Für die Öffentlichkeit bestimmte Berichte dürfen keine aggregierten Einzelwerte verwenden (IR-10).',
      },
      'IR-11': {
        name: 'Isomorphie der geschichteten Berichterstattung',
        body: 'Die dreischichtige Berichtsstruktur muss in allen aktiven Dimensionen dieselbe sein (IR-11).',
      },
      'IR-12': {
        name: 'Gemeinsame Modellierung von Transport und Raum',
        body: 'Der Transport ist in allen aktiven Dimensionen abgestimmt zu modellieren, unabhängig von der räumlichen Verteilung (IR-12).',
      },
      'IR-13': {
        name: 'Abstimmung der Investitionsgüter',
        body: 'Die symbiosespezifischen Investitionsgüter sind in LCA und LCC gleich abzuschreiben (IR-13).',
      },
      'IR-14': {
        name: 'Komplementarität der Unsicherheit',
        body: 'Jede Dimension verwendet ihr eigenes Unsicherheitsparadigma; eine Normierung über Dimensionen hinweg ist nicht zulässig (IR-14).',
      },
      'IR-15': {
        name: 'Hierarchie der Nullbewertung',
        body: 'Die vierstufige Zero-Burden-Hierarchie der LCA und der Vermeidbarkeitstest der LCC müssen je Stoffstrom zur selben Einstufung führen (IR-15).',
      },
      'IR-16': {
        name: 'Berechnung nach Entitäten',
        body: 'Die Berechnung erfolgt innerhalb jeder Methode entitätsweise (IR-16).',
      },
      'IR-17': {
        name: 'Screening vor Detailstudie',
        body: 'Die Screening-Studie muss der Detailstudie vorausgehen (IR-17).',
      },
      'IR-18': {
        name: 'Kritische Prüfung öffentlicher Aussagen',
        body: 'Öffentliche Überlegenheitsaussagen (Q4=C) verlangen ein Gremium aus mindestens 3 unabhängigen Fachleuten, das alle aktiven Dimensionen abdeckt (IR-18).',
      },
      'IR-19': {
        name: 'Vergleichende Rahmung',
        body: 'Die Ergebnisse werden relativ zum Referenzszenario berichtet: Der Nutzen der Symbiose ist die Differenz zwischen dem symbiotischen System und der Referenz ohne Symbiose, nie eine absolute Zahl für sich allein (IR-19; D4.1 §11.1; D4.2 §8.3 Schritt 4; D4.3 §13.1).',
      },
      'IR-20': {
        name: 'Analytische Isomorphie auf drei Ebenen',
        body: 'Jede Methode muss drei Analyseebenen ausweisen, damit die Methoden untereinander vergleichbar sind (IR-20).',
      },
      'CIR-01': {
        name: 'Dynamische Klimaszenarien LCA-LCC',
        body: 'Die Studie reicht in die Zukunft (Austausche, die noch nicht stattfinden, Betrieb in einem künftigen Jahr, Technologie unter TRL 7 oder Analysezeitraum bzw. Lebensdauer der Anlagen über 15 Jahre): Hintergrunddatensätze der LCA sowie Preise und Energiekosten der LCC folgen demselben SSP/RCP-Szenario über denselben Horizont, wobei SSP2 gegen einen ambitionierten Minderungspfad getestet wird (CIR-01; D4.1 §9.3.5, §12.3.2; D4.2 §9.3, §11).',
      },
      'CIR-02': {
        name: 'Pedigree-Matrix LCA+LCC',
        body: 'Die Austausche finden noch nicht statt: Jeder Stoffstrom im Modell der LCA wird auf den fünf Indikatoren der Pedigree-Matrix bewertet, und die LCC dokumentiert die Quellenstufe jedes wichtigen Inventarparameters und bewertet dessen Unsicherheit auf denselben fünf Indikatoren, damit beide Methoden dieselbe Unsicherheit der Datenqualität fortpflanzen (CIR-02; D4.1 §9.3.5, §13.3.2; D4.2 §7.1).',
      },
      'CIR-03': {
        name: 'GIS-gekoppelte räumliche Modellierung',
        body: '',
      },
      'CIR-04': {
        name: 'Gegenparteirisiko und Perkolation',
        body: '',
      },
      'CIR-05': {
        name: 'Aktivierung der PEF-Formel (CFF)',
        body: 'Die Studie ist auf die EU-Politik ausgerichtet: Die LCA wendet die Circular Footprint Formula des PEF an, und die E-LCC bildet sie mit demselben A-Faktor, demselben Verhältnis Qs/Qp und denselben Raten R1/R2/R3 nach, sodass sich Lasten und Kosten auf eine einzige multifunktionale Aufteilung beziehen; in Situation B ist die CFF eine Sensitivitätsanalyse, eine Lesart von T4.6 zu Tabelle 1 der D4.1, in Situation C2 wird sie nicht angewendet. EF 3.1 als Wirkungsabschätzungsmethode ist die Lesart von T4.6 der PEF-Empfehlung. Außer in einer unternehmensbezogenen C-LCC wendet die LCC den Net Tax Factor an und monetarisiert, wo eine parallele LCA besteht, Externalitäten zu EU-Umweltpreisen (CE Delft): eine Entscheidung von T4.6, die an diese Regel gebunden ist, während D4.2 beide der S-LCC zuordnet (CIR-05; D4.1 §7.2.3, §7.3.2, §7.3.3; D4.2 §5.1, §11.2).',
      },
      'CIR-06': {
        name: 'Kaskade der Grenzkategorien',
        body: '',
      },
      'CIR-07': {
        name: 'Verfahren zur technischen Hochskalierung',
        body: 'Eine Technologie unter TRL 7: Die LCA skaliert Labor- oder Pilotinventare nicht linear, sondern wendet eine der vier Techniken an und dokumentiert sie (stöchiometrische Neuberechnung, Zuordnung der Prozessschritte zu Apparaten mit Lang-Faktoren, Umstellung von Batch- auf kontinuierlichen Betrieb, Lernkurven), und die LCC schätzt den CAPEX mit der Sechs-Zehntel-Regel, mit auf das Bezugsjahr umgerechneten CEPCI-Indizes und mit Lang-Faktoren für die Gesamtanlagenkosten (CIR-07; D4.1 §9.3.5; D4.2 §7.3).',
      },
      'CIR-08': {
        name: 'Stakeholder-Indikatoren für gemeinsames CAPEX',
        body: 'Neue gemeinsam genutzte Anlagen und eine soziale Bewertung: Neben CAPEX und Abschreibung, die LCA und Kostenrechnung teilen (D4.1 §6.3.3; D4.2 §4.2), berichtet die S-LCA je Stakeholdergruppe, wer die Investition trägt und wer von der gemeinsamen Infrastruktur profitiert (eine Lesart von T4.6); die Gruppen definiert D4.3 §5.1 (CIR-08).',
      },
      'CIR-09': {
        name: 'Protokoll der iterativen Aktualisierung',
        body: 'Die Studie ist ex ante: Die Austausche finden noch nicht statt (Q2) oder die Schlüsseltechnologie liegt unter TRL 9 (Q6b), es gibt also keine Betriebsdaten im industriellen Maßstab (D4.2 §7.1). Die methodische Charta der LCC legt von Anfang an fest, wann das Modell mit Betriebsdaten aktualisiert wird: bei der Inbetriebnahme des Netzwerks, am Ende der Anlaufphase und bei jeder Erneuerung der wichtigsten Verträge (CIR-09; D4.2 §7.1).',
      },
      'CIR-10': {
        name: 'Ausfallarten im realen Betrieb',
        body: 'Die Interpretation der LCC erörtert als Teil der Bewertung, nicht in einem Risikoanhang, die dokumentierten Versagensarten realer Symbiosen: Unterschätzung der Rückbaukosten gemeinsamer Infrastruktur, Ausfälle in Lieferkette und Logistik, biologische Variabilität (Produktionsverluste von 5-66 %), Brüche bei Rohstoffpreisen. Dazu gehören die Stresstests, die D4.2 verlangt: Produktionsverluste von 20 %, 50 % und 66 %, Rückbaukosten vom Zwei- bis Fünffachen des Basisfalls. Läuft parallel eine LCA oder eine S-LCA, gehen dieselben Ausfallszenarien in deren Interpretation ein, damit die Methoden ein und dasselbe Netzwerk auf die Probe stellen. Das ist eine Lesart von T4.6, da D4.1 und D4.3 diese Versagensarten nicht nennen (CIR-10; D4.2 §12.3, §13).',
      },
      'FU-01': {
        name: 'Funktionsorientierte funktionelle Einheit',
        body: 'Die funktionelle Einheit der LCA muss funktionsorientiert sein (maßgeblich ist der Knoten LCA MC-07) (FU-01).',
      },
      'FU-02': {
        name: 'System funktioneller Einheiten (gleichrangige Funktionen)',
        body: 'Sind Behandlungsleistung und Produkte gleichrangige Funktionen, verlangt die LCA ein System funktioneller Einheiten (SFU) (FU-02).',
      },
      'FU-03': {
        name: 'Gleichheit von FE und funktioneller Einheit (LCA+LCC)',
        body: 'Sind LCA und LCC aktiv, ist das funktionelle Äquivalent in der Charta zu dokumentieren und muss mit der funktionellen Einheit der LCA übereinstimmen (FU-03).',
      },
      'FU-04': {
        name: 'Doppelte Einheitenebene der S-LCA',
        body: 'Die S-LCA muss sowohl die gemeinsame funktionelle Einheit als auch die stakeholderbezogene Einheit füllen (FU-04).',
      },
      'FU-05': {
        name: 'Einheitlichkeit des Referenzszenarios',
        body: 'Der Typ des Referenzszenarios muss über die aktiven Methoden hinweg einheitlich sein, damit Vergleiche über die funktionelle Einheit tragen (FU-05).',
      },
      'B-01': {
        name: 'Physische E-LCC-Grenze gleich der LCA-Grenze',
        body: 'Die physische Grenze der E-LCC muss der Systemgrenze der LCA entsprechen (B-01).',
      },
      'B-02': {
        name: 'Grenzkonsistenz zwischen den Methoden',
        body: 'Die Systemgrenzen müssen über alle aktiven Methoden hinweg konsistent sein (B-02).',
      },
      'B-03': {
        name: 'Abstimmung der S-LCA-Grenze',
        body: 'Die Grenze der S-LCA ist auf die Systemgrenze der LCA und, bei aktiver E-LCC, auf deren physische Grenze auszurichten (B-03).',
      },
      'B-04': {
        name: 'Territoriale Dimension in der S-LCA verpflichtend',
        body: 'In der S-LCA ist die territoriale Dimension zusätzlich zur organisatorischen verpflichtend (B-04).',
      },
      'B-05': {
        name: 'Expliziter Transport unabhängig von der räumlichen Verteilung',
        body: 'Der Transport wird in jeder aktiven Dimension explizit modelliert: als Vordergrundprozesse in der LCA (D4.1 §12.3.1) und als entfernungsabhängige Kosten in der Kostenrechnung (D4.2 §4.3), unabhängig von der geografischen Verteilung (B-05).',
      },
      'B-06': {
        name: 'Abstimmung der Abschreibung von Investitionsgütern',
        body: 'Investitionsgüter sind in LCA und LCC einzubeziehen, und die Abschreibungszeiträume müssen übereinstimmen (B-06).',
      },
      'B-07': {
        name: 'Dokumentation abgeschnittener Grenzen',
        body: 'Abschneidungen an den Grenzen sind für jede aktive Dimension offen unter den bekannten blinden Flecken der Studie zu erklären (B-07).',
      },
    },
    cdp: {
      'CDP-01': {
        name: 'Abweichung bei den verdrängten Produkten',
        body: 'LCA und LCC können bei der Systemerweiterung unterschiedliche verdrängte Produkte ansetzen',
        resolution: 'Gleiches Referenzszenario und gleicher Qualitätsfaktor Q (IR-07, IR-09); in Situation B substituiert die LCA die marginale Technologie, während die E-LCC zum durchschnittlichen Marktpreis bewertet: als Abweichung erklärt (D4.2 §2.2), siehe die Fallnotiz',
      },
      'CDP-02': {
        name: 'Uneinigkeit über die Diskontierung',
        body: 'Die LCA summiert Wirkungen über die Zeit ohne Diskontierung (kein Konsens über deren Diskontierung); die LCC diskontiert Geldflüsse: die „Diskontierungs-Firewall“ der D4.1 §14.2.2',
        resolution: 'Jede behält ihre Konvention (IR-05): Wirkungen undiskontiert als Zeitreihe, Kosten zu einem angegebenen Satz diskontiert mit Sensitivitätsanalyse; jedes Verhältnis als „diskontierte Kosten je undiskontierter Wirkung“ gekennzeichnet (D4.1 §14.2.2)',
      },
      'CDP-03': {
        name: 'Einzelwert gegen Kapitalwert',
        body: 'D4.3 stellt soziale Ergebnisse nach Stakeholdergruppe dar und rät von einem einzigen sozialen Wert ab (§9.3); die LCC liefert einen Kapitalwert',
        resolution: 'Parallele Interpretation (IR-04): Der Kapitalwert ist das ökonomische Ergebnis, die sozialen Ergebnisse bleiben nach Gruppe und Indikator; keine Summe aus beiden',
      },
      'CDP-04': {
        name: 'Unterschiedliche Unsicherheitsparadigmen',
        body: 'Die Methoden pflanzen Unsicherheit unterschiedlich fort',
        resolution: 'Quantitativ für LCA und LCC, qualitativ für die S-LCA, nebeneinander berichtet',
      },
      'CDP-05': {
        name: 'Zero-Burden gegen Vermeidbarkeitstest',
        body: 'Die Zero-Burden-Hierarchie der LCA und der Vermeidbarkeitstest der LCC können auseinandergehen',
        resolution: 'Vierstufiger Entscheidungsbaum der D4.1 §8.3.6 für jeden Stoffstrom, wobei die E-LCC der Klassifizierung der LCA folgt (D4.2 §6.3); ein interdependenter Stoffstrom ist in beiden ein Koppelprodukt (IR-15)',
      },
      'CDP-06': {
        name: 'Funktionelle Einheit in den drei Methoden verschieden',
        body: 'LCA funktionsorientiert, LCC flussorientiert, S-LCA stakeholderbezogen',
        resolution: 'FU-01 bis FU-05 greifen; maßgeblich ist die funktionsorientierte funktionelle Einheit der LCA',
      },
      'CDP-07': {
        name: 'Abweichende Berichtsarchitekturen',
        body: 'Drei verschiedene Berichtsarchitekturen',
        resolution: 'Einheitliche dreischichtige Berichterstattung nach IR-11, mit mehrstufiger Aufgliederung nach IR-20',
      },
      'CDP-08': {
        name: 'Spannung um Gewichtung und Aggregation',
        body: 'ISO 14044 schließt Gewichtung bei zur Veröffentlichung bestimmten vergleichenden Aussagen aus und D4.1 §10.3.4 rät sonst davon ab; D4.3 §9.3 rät von einem einzigen sozialen Wert ab; Leser wollen eine Zahl',
        resolution: 'Kein gewichteter oder einzelner Wert in der Veröffentlichung (IR-10); intern drei getrennte Dashboards (IR-04). Bei Ausrichtung auf EU-Politiken (Q4 = D) darf der EF-Einzelwert so angegeben werden, wie die PEF-Methode es verlangt, neben den aufgeschlüsselten Ergebnissen',
      },
      'CDP-09': {
        name: 'Asymmetrie der Zukunftsprojektion',
        body: 'LCA und LCC projizieren unterschiedlich in die Zukunft; die S-LCA tut es gar nicht',
        resolution: 'LCA und LCC nutzen dieselben SSP/RCP-Szenarien nach CIR-01; die S-LCA bleibt im laufenden Zeitraum',
      },
      'CDP-10': {
        name: 'Ungleicher Rechenaufwand der Methoden',
        body: 'Die Methoden haben sehr unterschiedlichen Rechenaufwand',
        resolution: 'Die Läufe addieren sich, sie multiplizieren sich nicht',
      },
      'CDP-11': {
        name: 'Abweichende Governance-Strukturen',
        body: 'Drei verschiedene Governance-Strukturen (Gremium, Moderation, Beteiligung)',
        resolution: 'Die moderierende Stelle koordiniert; das Gremium prüft unabhängig; die Beteiligung läuft parallel',
      },
      'CDP-12': {
        name: 'Abstimmung von MFCA/MFA zwischen den Methoden',
        body: 'MFCA/MFA passen womöglich weder zum Prozessbaum der LCA noch zu den Stakeholdergruppen der S-LCA',
        resolution: 'MFCA/MFA nur für LCA und LCC; die S-LCA bleibt bei der parallelen Auswertung',
      },
    },
    block: {
      'block_C2_plus_E-LCC': {
        name: '',
        body: 'In diesem Werkzeug wird die Berichterstattung eines einzelnen Unternehmens (ILCD-Situation C2) allein auf Unternehmensebene erfasst (C-LCC) und lässt sich daher nicht mit einer E-LCC auf Netzebene verbinden. Das ist eine Entwurfsentscheidung von T4.6. Um die Kosten des Netzes zu erfassen, wählen Sie eine andere Antwort auf Q9.',
      },
      'block_anyQ1_plus_AbsoluteSLCA': {
        name: '',
        body: 'Im Kontext industrieller Symbiose muss die S-LCA vergleichend sein (Voreinstellung). Der absolute Modus schaltet die symbiosespezifische Methodik ab. Wählen Sie die vergleichende S-LCA oder nehmen Sie SOC aus Q3 heraus.',
      },
      'block_Q3_emptySelection': {
        name: '',
        body: 'Wählen Sie mindestens eine Nachhaltigkeitsdimension (Umwelt, Ökonomie oder Soziales), um fortzufahren.',
      },
      'block_Q1A_plus_Q5e': {
        name: '',
        body: 'Ein konkreter Austausch zwischen zwei Unternehmen lässt sich nicht als aggregierte Black Box analysieren. Geben Sie in Q5 für jeden Stoffstrom an, wer wem zahlt (a/b/c/d), oder ändern Sie Q1 auf B/C.',
      },
    },
  },
  es: {
    rule: {
      'IR-01': {
        name: 'Unidad funcional compartida',
        body: 'La unidad funcional debe ser idéntica en todas las dimensiones activas (IR-01).',
      },
      'IR-02': {
        name: 'Límites del sistema coherentes',
        body: 'El límite del sistema del LCA y el límite físico del E-LCC deben coincidir (IR-02).',
      },
      'IR-03': {
        name: 'S-LCA comparativo',
        body: 'En contexto de simbiosis industrial el S-LCA debe ser comparativo: el modo absoluto no está disponible (IR-03).',
      },
      'IR-04': {
        name: 'Interpretación paralela',
        body: 'Interpretación paralela obligatoria: ninguna puntuación única que agregue dimensiones distintas (IR-04).',
      },
      'IR-05': {
        name: 'Autonomía metodológica',
        body: 'Cada dimensión conserva sus propias unidades: ninguna normalización entre dimensiones (IR-05).',
      },
      'IR-06': {
        name: 'Gobernanza unificada de los datos',
        body: 'Datos confidenciales de dos o más empresas, reunidos para dos o más dimensiones: un facilitador neutral los recoge bajo acuerdos de confidencialidad firmados antes de la recogida de datos (D4.2 §2.3; D4.1 §9.3.2). Bastan dos empresas; solo están exentas las cuentas propias de una sola empresa (Situación C2) (IR-06).',
      },
      'IR-07': {
        name: 'Escenarios de referencia idénticos',
        body: 'El tipo de escenario de referencia (unidad funcional, límites, horizonte temporal, ámbito geográfico) debe ser idéntico en todas las dimensiones activas (IR-07).',
      },
      'IR-08': {
        name: 'Armazón común MFCA/MFA',
        body: 'Cuando el LCA y el LCC están ambos activos, el MFA/MFCA debe ser el armazón físico común (IR-08).',
      },
      'IR-09': {
        name: 'Alineación de la multifuncionalidad',
        body: 'El factor de corrección de la calidad debe ser idéntico en LCA y LCC para los flujos de sustitución (IR-09).',
      },
      'IR-10': {
        name: 'Prohibición de agregar',
        body: 'Los informes dirigidos al público no pueden usar puntuaciones únicas agregadas (IR-10).',
      },
      'IR-11': {
        name: 'Isomorfismo del reporte por capas',
        body: 'La estructura de reporte en tres capas debe ser la misma en todas las dimensiones activas (IR-11).',
      },
      'IR-12': {
        name: 'Modelización conjunta de transporte y espacio',
        body: 'El transporte debe modelizarse de forma coordinada en todas las dimensiones activas, sea cual sea la distribución geográfica (IR-12).',
      },
      'IR-13': {
        name: 'Alineación de los bienes de capital',
        body: 'Los bienes de capital propios de la simbiosis deben amortizarse igual en LCA y en LCC (IR-13).',
      },
      'IR-14': {
        name: 'Complementariedad de la incertidumbre',
        body: 'Cada dimensión usa su propio paradigma de incertidumbre; no se admite normalización entre dimensiones (IR-14).',
      },
      'IR-15': {
        name: 'Jerarquía de la valoración nula',
        body: 'La jerarquía zero-burden de cuatro pasos del LCA y la prueba de evitabilidad del LCC deben dar la misma clasificación, flujo por flujo (IR-15).',
      },
      'IR-16': {
        name: 'Cálculo por entidad',
        body: 'El cálculo procede por entidad dentro de cada método (IR-16).',
      },
      'IR-17': {
        name: 'Screening antes del detalle',
        body: 'El estudio de screening debe preceder al estudio detallado (IR-17).',
      },
      'IR-18': {
        name: 'Revisión crítica para afirmaciones públicas',
        body: 'Las afirmaciones públicas de superioridad (Q4=C) exigen un panel de al menos 3 personas expertas independientes que cubra todas las dimensiones activas (IR-18).',
      },
      'IR-19': {
        name: 'Encuadre comparativo',
        body: 'Los resultados se presentan respecto al escenario de referencia: el beneficio de la simbiosis es la diferencia entre el sistema simbiótico y la referencia sin simbiosis, nunca una cifra absoluta por sí sola (IR-19; D4.1 §11.1; D4.2 §8.3 paso 4; D4.3 §13.1).',
      },
      'IR-20': {
        name: 'Isomorfismo analítico de tres niveles',
        body: 'Cada método debe exponer tres niveles de análisis, para que los métodos sean comparables entre sí (IR-20).',
      },
      'CIR-01': {
        name: 'Escenarios climáticos dinámicos LCA-LCC',
        body: 'El estudio mira al futuro (intercambios que todavía no ocurren, operación en un año futuro, tecnología por debajo de TRL 7, o periodo de análisis o vida de los activos de más de 15 años): los datos de fondo del LCA y los precios y costes energéticos del LCC siguen el mismo escenario SSP/RCP en el mismo horizonte, con SSP2 contrastado con una trayectoria de mitigación ambiciosa (CIR-01; D4.1 §9.3.5, §12.3.2; D4.2 §9.3, §11).',
      },
      'CIR-02': {
        name: 'Matriz pedigree LCA+LCC',
        body: 'Los intercambios aún no tienen lugar: cada flujo que entra en el modelo LCA se puntúa con los cinco indicadores de la matriz pedigree, y el LCC documenta el nivel de fuente de cada parámetro principal del inventario y puntúa su incertidumbre con los mismos cinco indicadores, para que ambos métodos propaguen la misma incertidumbre sobre la calidad de los datos (CIR-02; D4.1 §9.3.5, §13.3.2; D4.2 §7.1).',
      },
      'CIR-03': {
        name: 'Modelización espacial acoplada a SIG',
        body: '',
      },
      'CIR-04': {
        name: 'Riesgo de contraparte y percolación',
        body: '',
      },
      'CIR-05': {
        name: 'Activación de la fórmula PEF (CFF)',
        body: 'El estudio está alineado con la política de la UE: el LCA aplica la Circular Footprint Formula del PEF y el E-LCC la refleja con el mismo factor A, la misma relación Qs/Qp y las mismas tasas R1/R2/R3, para que cargas y costes se refieran a una única partición multifuncional; en la Situación B la CFF es un análisis de sensibilidad, una lectura de T4.6 de la tabla 1 de la D4.1, y en la Situación C2 no se aplica. EF 3.1 como método de impacto es la lectura de T4.6 de la Recomendación PEF. Salvo en un C-LCC de empresa, el LCC aplica el Net Tax Factor y, donde existe un LCA paralelo, monetiza las externalidades a precios ambientales de la UE (CE Delft): una elección de T4.6 ligada a esta regla, mientras que la D4.2 vincula ambos al S-LCC (CIR-05; D4.1 §7.2.3, §7.3.2, §7.3.3; D4.2 §5.1, §11.2).',
      },
      'CIR-06': {
        name: 'Cascada de las categorías de frontera',
        body: '',
      },
      'CIR-07': {
        name: 'Métodos de escalado de ingeniería',
        body: 'Una tecnología por debajo de TRL 7: el LCA no escala linealmente los inventarios de laboratorio o piloto, sino que aplica y documenta una de las cuatro técnicas (recálculo estequiométrico, correspondencia de las etapas con los equipos mediante factores de Lang, conversión de discontinuo a continuo, curvas de aprendizaje), y el LCC estima el CAPEX con la regla de las seis décimas, los índices CEPCI llevados al año de referencia y los factores de Lang para el coste total instalado (CIR-07; D4.1 §9.3.5; D4.2 §7.3).',
      },
      'CIR-08': {
        name: 'Indicadores de partes interesadas sobre CAPEX compartido',
        body: 'Activos compartidos dedicados y evaluación social: junto al CAPEX y la amortización que comparten LCA y LCC (D4.1 §6.3.3; D4.2 §4.2), el S-LCA indica por grupo de partes interesadas quién soporta la inversión y quién se beneficia de la infraestructura compartida (una lectura de T4.6); los grupos los define la D4.3 §5.1 (CIR-08).',
      },
      'CIR-09': {
        name: 'Protocolo de actualización iterativa',
        body: 'El estudio es ex ante: los intercambios aún no tienen lugar (Q2) o la tecnología clave está por debajo de TRL 9 (Q6b), así que no hay datos de operación a escala industrial (D4.2 §7.1). La carta metodológica del LCC fija desde el inicio cuándo actualizar el modelo con datos de operación: en la puesta en marcha de la red, al final del periodo de arranque y en cada renovación de los contratos principales (CIR-09; D4.2 §7.1).',
      },
      'CIR-10': {
        name: 'Modos de fallo en condiciones reales',
        body: 'La interpretación del LCC discute, como parte de la evaluación y no en un anexo de riesgos, los modos de fallo documentados de las simbiosis reales: subestimación de los costes de fin de vida de las infraestructuras compartidas, fallos de suministro y logística, variabilidad biológica (pérdidas de producción del 5-66 %), discontinuidades en los precios de las materias primas. Incluye las pruebas de estrés que pide la D4.2: pérdidas de producción del 20 %, 50 % y 66 %, costes de fin de vida de dos a cinco veces el caso base. Cuando un LCA o un S-LCA se realiza en paralelo, los mismos escenarios de fallo entran en su interpretación, para que los métodos pongan a prueba una sola red. Es una lectura de T4.6, ya que la D4.1 y la D4.3 no nombran estos modos de fallo (CIR-10; D4.2 §12.3, §13).',
      },
      'FU-01': {
        name: 'Unidad funcional orientada a la función',
        body: 'La unidad funcional del LCA debe estar orientada a la función (manda el nodo LCA MC-07) (FU-01).',
      },
      'FU-02': {
        name: 'Sistema de unidades funcionales (funciones coprimarias)',
        body: 'Cuando el servicio de tratamiento y los productos son funciones coprimarias, el LCA exige un sistema de unidades funcionales (SFU) (FU-02).',
      },
      'FU-03': {
        name: 'Igualdad EF-UF (LCA+LCC)',
        body: 'Con LCA y LCC activos, el equivalente funcional debe documentarse en la carta del estudio y coincidir con la unidad funcional del LCA (FU-03).',
      },
      'FU-04': {
        name: 'Doble capa de unidades en el S-LCA',
        body: 'El S-LCA debe cumplimentar tanto la unidad funcional compartida como la unidad referida a las partes interesadas (FU-04).',
      },
      'FU-05': {
        name: 'Uniformidad del escenario de referencia',
        body: 'El tipo de escenario de referencia debe ser uniforme entre los métodos activos, para que las comparaciones sobre la unidad funcional sean válidas (FU-05).',
      },
      'B-01': {
        name: 'Límite físico del E-LCC igual al del LCA',
        body: 'El límite físico del E-LCC debe ser igual al límite del sistema del LCA (B-01).',
      },
      'B-02': {
        name: 'Coherencia de límites entre métodos',
        body: 'Los límites del sistema deben ser coherentes entre todos los métodos activos (B-02).',
      },
      'B-03': {
        name: 'Alineación del límite del S-LCA',
        body: 'El límite del S-LCA debe alinearse con el límite del sistema del LCA y, con E-LCC activo, con su límite físico (B-03).',
      },
      'B-04': {
        name: 'Dimensión territorial obligatoria en el S-LCA',
        body: 'En el S-LCA la dimensión territorial es obligatoria, además de la organizativa (B-04).',
      },
      'B-05': {
        name: 'Transporte explícito sea cual sea la distribución geográfica',
        body: 'El transporte se modela explícitamente en cada dimensión activa: como procesos unitarios de primer plano en el LCA (D4.1 §12.3.1) y como coste sensible a la distancia en el LCC (D4.2 §4.3), sea cual sea la distribución geográfica (B-05).',
      },
      'B-06': {
        name: 'Alineación de la amortización de los bienes de capital',
        body: 'Los bienes de capital deben incluirse tanto en el LCA como en el LCC, y los periodos de amortización deben coincidir (B-06).',
      },
      'B-07': {
        name: 'Documentación de los truncamientos de límite',
        body: 'Los truncamientos de los límites deben declararse abiertamente, para cada dimensión activa, entre los puntos ciegos conocidos del estudio (B-07).',
      },
    },
    cdp: {
      'CDP-01': {
        name: 'Divergencia en los productos desplazados',
        body: 'Al ampliar el sistema, el LCA y el LCC pueden usar productos desplazados distintos',
        resolution: 'Mismo escenario de referencia y mismo factor de calidad Q (IR-07, IR-09); en la Situación B el LCA sustituye la tecnología marginal mientras que el E-LCC valora al precio medio de mercado: declarado como desviación (D4.2 §2.2), ver la nota del caso',
      },
      'CDP-02': {
        name: 'Desacuerdo sobre el descuento',
        body: 'El LCA suma los impactos en el tiempo sin descontarlos (no hay consenso sobre descontarlos); el LCC descuenta los flujos monetarios: el «cortafuegos del descuento» de la D4.1 §14.2.2',
        resolution: 'Cada uno mantiene su convención (IR-05): impactos sin descontar como serie temporal, costes descontados a una tasa declarada con análisis de sensibilidad; toda razón etiquetada «coste descontado por impacto sin descontar» (D4.1 §14.2.2)',
      },
      'CDP-03': {
        name: 'Puntuación única frente a VAN',
        body: 'La D4.3 presenta los resultados sociales por grupo de partes interesadas y desaconseja una puntuación social única (§9.3); el LCC produce un único VAN',
        resolution: 'Interpretación paralela (IR-04): el VAN es el resultado económico, los resultados sociales se quedan por grupo e indicador; ninguna suma entre ambos',
      },
      'CDP-04': {
        name: 'Paradigmas de incertidumbre distintos',
        body: 'Los métodos propagan la incertidumbre de maneras distintas',
        resolution: 'Cuantitativa para LCA y LCC, cualitativa para el S-LCA, presentadas una al lado de la otra',
      },
      'CDP-05': {
        name: 'Zero-burden frente a prueba de evitabilidad',
        body: 'La jerarquía zero-burden del LCA y la prueba de evitabilidad del LCC pueden divergir',
        resolution: 'Árbol de decisión en cuatro pasos de la D4.1 §8.3.6 aplicado a cada flujo, con el E-LCC siguiendo la clasificación del LCA (D4.2 §6.3); un flujo interdependiente es un coproducto en ambos (IR-15)',
      },
      'CDP-06': {
        name: 'Unidad funcional divergente entre los tres métodos',
        body: 'LCA orientado a la función, LCC al flujo, S-LCA a las partes interesadas',
        resolution: 'Se aplican FU-01 a FU-05; manda la unidad funcional orientada a la función del LCA',
      },
      'CDP-07': {
        name: 'Arquitecturas de reporte divergentes',
        body: 'Tres arquitecturas de reporte distintas',
        resolution: 'Reporte único de 3 capas según IR-11, con desagregación en varios niveles según IR-20',
      },
      'CDP-08': {
        name: 'Tensión sobre ponderación y agregación',
        body: 'La ISO 14044 excluye la ponderación de las aseveraciones comparativas divulgadas al público y la D4.1 §10.3.4 la desaconseja en otros casos; la D4.3 §9.3 desaconseja una puntuación social única; los lectores piden un solo número',
        resolution: 'Ninguna puntuación ponderada o única en la divulgación pública (IR-10); internamente, tres paneles separados (IR-04). Con la alineación con las políticas de la UE (Q4 = D), la puntuación única EF puede presentarse como exige el método PEF, junto a los resultados desagregados',
      },
      'CDP-09': {
        name: 'Asimetría en la proyección al futuro',
        body: 'El LCA y el LCC proyectan al futuro de forma distinta; el S-LCA no lo hace',
        resolution: 'LCA y LCC usan los mismos escenarios SSP/RCP según CIR-01; el S-LCA se queda en el periodo actual',
      },
      'CDP-10': {
        name: 'Coste de cálculo desigual entre métodos',
        body: 'Los métodos tienen un coste de cálculo muy distinto',
        resolution: 'Las ejecuciones se suman, no se multiplican',
      },
      'CDP-11': {
        name: 'Estructuras de gobernanza divergentes',
        body: 'Tres estructuras de gobernanza distintas (panel, facilitador, participación)',
        resolution: 'El facilitador coordina; el panel revisa de forma independiente; la participación va en paralelo',
      },
      'CDP-12': {
        name: 'Alineación MFCA/MFA entre métodos',
        body: 'El MFCA/MFA puede no corresponder al árbol de procesos del LCA ni a los grupos de partes interesadas del S-LCA',
        resolution: 'MFCA/MFA solo para LCA y LCC; el S-LCA se queda en interpretación paralela',
      },
    },
    block: {
      'block_C2_plus_E-LCC': {
        name: '',
        body: 'En esta herramienta el informe de una sola empresa (Situación ILCD C2) se calcula solo a nivel de empresa (C-LCC), así que no puede combinarse con un E-LCC de red. Es una decisión de diseño de T4.6. Para calcular los costes de la red, elige otra respuesta a Q9.',
      },
      'block_anyQ1_plus_AbsoluteSLCA': {
        name: '',
        body: 'En contexto de simbiosis industrial el S-LCA debe ser comparativo (ajuste por defecto). El modo absoluto desactiva la metodología propia de la simbiosis. Elige el S-LCA comparativo o quita SOC de Q3.',
      },
      'block_Q3_emptySelection': {
        name: '',
        body: 'Selecciona al menos una dimensión de la sostenibilidad (ambiental, económica o social) para continuar.',
      },
      'block_Q1A_plus_Q5e': {
        name: '',
        body: 'Un intercambio concreto entre dos empresas no puede analizarse como un agregado de caja negra. Indica quién paga a quién en cada flujo (a/b/c/d) en Q5, o cambia Q1 a B/C.',
      },
    },
  },
}

/** Two-letter code: i18next may hand back `it-IT` or `de-AT`. */
function base(lang: string): string {
  return (lang || 'en').split('-')[0].toLowerCase()
}

/**
 * The wording for one schema item in the reader's language, falling back
 * to English for a language we do not carry and for an id the table does
 * not know (a rule added to the schema before this file catches up).
 */
export function schemaTerm(
  lang: string,
  kind: SchemaTermKind,
  id: string,
): SchemaTerm | null {
  const table = SCHEMA_TERMS[base(lang)] ?? SCHEMA_TERMS.en
  return table[kind][id] ?? SCHEMA_TERMS.en[kind][id] ?? null
}
