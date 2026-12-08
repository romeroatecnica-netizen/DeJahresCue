export interface TranslationBundle {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  navCalculator: string;
  navComparison: string;
  navThresholds: string;
  navGuide: string;
  printA4: string;

  presetsTitle: string;
  preset1: string;
  preset2: string;
  preset3: string;
  preset4: string;

  sectionIncomeTitle: string;
  annualGrossIncome: string;
  steuerklasse: string;
  filingMode: string;
  filingSingle: string;
  filingMarriedJoint: string;

  sectionWerbTitle: string;
  werbungskostenAccumulated: string;
  werbungskostenPlanned: string;
  werbungskostenPauschbetrag: string;
  werbHint: string;

  sectionCapitalTitle: string;
  equityGainLoss: string;
  otherCapitalGainLoss: string;
  sparerPauschbetrag: string;
  capitalTaxRatePct: string;
  capitalHint: string;

  sectionAltersTitle: string;
  altersvorsorgeContribution: string;
  altersvorsorgeReliefPct: string;
  syncMarginalBtn: string;
  marginalRateLabel: string;

  sectionNotesTitle: string;
  notesPlaceholder: string;
  privacyInlineHint: string;

  kpiPauschbetragTitle: string;
  kpiPauschbetragExceeded: string;
  kpiPauschbetragRemaining: string;
  kpiLossOffsetTitle: string;
  kpiLossOffsetSub: string;
  kpiTaxBeforeAfterTitle: string;
  kpiTaxBeforeLabel: string;
  kpiTaxAfterLabel: string;
  kpiNetSavingsTitle: string;
  kpiNetCashImpactLabel: string;

  bucketWarningTitle: string;
  bucketWarningBody: string;

  actExportCsv: string;
  actExportJson: string;
  actImportJson: string;
  actCopyLink: string;
  actCopied: string;
  actShareWa: string;
  actReset: string;
  importErrorMsg: string;
  waSummaryPrefix: string;

  comparisonTitle: string;
  comparisonSubtitle: string;
  colMetric: string;
  colBefore: string;
  colAfter: string;
  colDelta: string;
  compRowTaxableIncome: string;
  compRowEffectiveWerb: string;
  compRowIncomeTax: string;
  compRowCapitalTax: string;
  compRowTotalTax: string;
  compRowWithholdingNote: string;

  chartTitle: string;
  chartSubtitle: string;
  chartWerbBar: string;
  chartPauschLine: string;
  chartSavingsByLever: string;
  chartLeverWerb: string;
  chartLeverLoss: string;
  chartLeverSparer: string;
  chartLeverAlters: string;

  svgDiagramTitle: string;
  svgDiagramSubtitle: string;
  svgStep1Title: string;
  svgStep1Sub: string;
  svgStep2Title: string;
  svgStep2Sub: string;
  svgStep3Title: string;
  svgStep3Sub: string;
  svgOutcomeTitle: string;
  svgOutcomeSub: string;

  tableTitle: string;
  tableSubtitle: string;
  filterAll: string;
  filterWerb: string;
  filterCapital: string;
  filterAlters: string;
  searchPlaceholder: string;
  colItem: string;
  colThreshold: string;
  colStatus: string;
  colTaxEffect: string;
  emptyTableMsg: string;
  clearFilters: string;

  rowWerbAccumulated: string;
  rowWerbPlanned: string;
  rowWerbExcess: string;
  rowEquityBucket: string;
  rowOtherCapitalBucket: string;
  rowSparerPauschbetrag: string;
  rowAltersvorsorge: string;

  statusExceeded: string;
  statusHeadroom: string;
  statusOffset: string;
  statusCarryforward: string;
  statusApplied: string;
  statusNeutral: string;

  printHeaderTitle: string;
  printGeneratedOn: string;
  printNotesLabel: string;

  seoH2_1: string;
  seoP1_1: string;
  seoH3_1a: string;
  seoP1_2: string;
  seoH2_2: string;
  seoP2_1: string;
  seoH3_2a: string;
  seoP2_2: string;
  seoH2_3: string;
  seoP3_1: string;
  seoH3_3a: string;
  seoP3_2: string;

  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;

  disclaimerTitle: string;
  disclaimerBody: string;
}
