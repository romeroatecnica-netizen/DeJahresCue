export type Steuerklasse = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
export type FilingMode = 'single' | 'married_joint';

export interface DeJahresInputs {
  annualGrossIncome: number;
  steuerklasse: Steuerklasse;
  filingMode: FilingMode;
  werbungskostenAccumulated: number;
  werbungskostenPlanned: number;
  werbungskostenPauschbetrag: number;
  equityGainLoss: number;
  otherCapitalGainLoss: number;
  sparerPauschbetrag: number;
  capitalTaxRatePct: number;
  altersvorsorgeContribution: number;
  altersvorsorgeReliefPct: number;
  notes: string;
}

export interface PresetScenario {
  id: string;
  labelKey: 'preset1' | 'preset2' | 'preset3' | 'preset4';
  inputs: DeJahresInputs;
}

export const DEFAULT_INPUTS: DeJahresInputs = {
  annualGrossIncome: 78000,
  steuerklasse: 'I',
  filingMode: 'single',
  werbungskostenAccumulated: 1850,
  werbungskostenPlanned: 600,
  werbungskostenPauschbetrag: 1230,
  equityGainLoss: 0,
  otherCapitalGainLoss: 850,
  sparerPauschbetrag: 1000,
  capitalTaxRatePct: 26.375,
  altersvorsorgeContribution: 0,
  altersvorsorgeReliefPct: 42,
  notes: '',
};

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'pauschbetrag',
    labelKey: 'preset1',
    inputs: {
      annualGrossIncome: 78000,
      steuerklasse: 'I',
      filingMode: 'single',
      werbungskostenAccumulated: 1850,
      werbungskostenPlanned: 600,
      werbungskostenPauschbetrag: 1230,
      equityGainLoss: 0,
      otherCapitalGainLoss: 850,
      sparerPauschbetrag: 1000,
      capitalTaxRatePct: 26.375,
      altersvorsorgeContribution: 0,
      altersvorsorgeReliefPct: 42,
      notes: '',
    },
  },
  {
    id: 'verlustverrechnung',
    labelKey: 'preset2',
    inputs: {
      annualGrossIncome: 65000,
      steuerklasse: 'I',
      filingMode: 'single',
      werbungskostenAccumulated: 980,
      werbungskostenPlanned: 450,
      werbungskostenPauschbetrag: 1230,
      equityGainLoss: -3200,
      otherCapitalGainLoss: 2100,
      sparerPauschbetrag: 1000,
      capitalTaxRatePct: 26.375,
      altersvorsorgeContribution: 0,
      altersvorsorgeReliefPct: 39,
      notes: '',
    },
  },
  {
    id: 'altersvorsorge',
    labelKey: 'preset3',
    inputs: {
      annualGrossIncome: 92000,
      steuerklasse: 'I',
      filingMode: 'single',
      werbungskostenAccumulated: 1400,
      werbungskostenPlanned: 500,
      werbungskostenPauschbetrag: 1230,
      equityGainLoss: 1800,
      otherCapitalGainLoss: -600,
      sparerPauschbetrag: 1000,
      capitalTaxRatePct: 26.375,
      altersvorsorgeContribution: 3600,
      altersvorsorgeReliefPct: 42,
      notes: '',
    },
  },
  {
    id: 'joint_full',
    labelKey: 'preset4',
    inputs: {
      annualGrossIncome: 115000,
      steuerklasse: 'III',
      filingMode: 'married_joint',
      werbungskostenAccumulated: 2100,
      werbungskostenPlanned: 950,
      werbungskostenPauschbetrag: 1230,
      equityGainLoss: 4200,
      otherCapitalGainLoss: -1400,
      sparerPauschbetrag: 2000,
      capitalTaxRatePct: 26.375,
      altersvorsorgeContribution: 4800,
      altersvorsorgeReliefPct: 38,
      notes: '',
    },
  },
];

export interface AuditItemRow {
  id: string;
  category: 'werbungskosten' | 'capital' | 'altersvorsorge' | 'income';
  labelKey: string;
  thresholdEur: number | null;
  beforeEur: number;
  afterEur: number;
  status: 'exceeded' | 'headroom' | 'offset' | 'carryforward' | 'applied' | 'neutral';
  taxEffectEur: number;
}

export interface DeJahresResult {
  // Werbungskosten & Pauschbetrag
  werbungskostenTotal: number;
  pauschbetragExceededBefore: boolean;
  pauschbetragExceeded: boolean;
  excessDeductionAbovePauschbetrag: number;
  remainingToPauschbetrag: number;
  effectiveWerbungskostenBefore: number;
  effectiveWerbungskostenAfter: number;
  incrementalWerbungskostenDeductible: number;
  werbungskostenTaxAdvantageOverPauschbetrag: number;
  werbungskostenPlannedTaxSavings: number;

  // Capital & Verlustverrechnung (§ 20 Abs. 6 EStG)
  grossPositiveCapitalGains: number;
  offsetAppliedAmount: number;
  crossBucketBlockedEquityLoss: number;
  equityLossCarryforward: number;
  otherLossCarryforward: number;
  netTaxableCapitalBeforeSparer: number;
  sparerPauschbetragUsed: number;
  sparerPauschbetragRemaining: number;
  taxableCapitalAfterSparer: number;
  capitalTaxBeforeOptimization: number;
  capitalTaxAfterOptimization: number;
  lossOffsetSavings: number;
  sparerTaxSavings: number;

  // Income Tax & Altersvorsorge
  socialAllowanceProxy: number;
  taxableIncomeBefore: number;
  taxableIncomeAfter: number;
  marginalTaxRatePct: number;
  incomeTaxBefore: number;
  incomeTaxAfter: number;
  altersvorsorgeTaxSavings: number;
  estimatedPayrollWithholdingProxy: number;

  // Totals (Vorher vs Nachher Jahresende)
  estimatedTaxBefore: number;
  estimatedTaxAfter: number;
  netYearEndTaxSavings: number;
  totalActionOutflow: number;
  netCashImpact: number;

  // Audit table rows
  auditRows: AuditItemRow[];
}

function clampNonNegative(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

function sanitizeNumber(n: number): number {
  return Number.isFinite(n) ? n : 0;
}

/**
 * Educational EStG § 32a progressive income tax tariff (2025/2026 baseline) + SolZ.
 */
function calcSingleIncomeTaxAndSolz(zveInput: number): { tax: number; marginalRatePct: number } {
  const zve = Math.max(0, Math.floor(zveInput));
  let est = 0;
  let marginal = 0;

  if (zve <= 12096) {
    est = 0;
    marginal = 0;
  } else if (zve <= 17443) {
    const y = (zve - 12096) / 10000;
    est = (932.3 * y + 1400) * y;
    marginal = (2 * 932.3 * y + 1400) / 10000;
  } else if (zve <= 68480) {
    const z = (zve - 17443) / 10000;
    est = (176.64 * z + 2397) * z + 1015.13;
    marginal = (2 * 176.64 * z + 2397) / 10000;
  } else if (zve <= 277825) {
    est = 0.42 * zve - 10911.82;
    marginal = 0.42;
  } else {
    est = 0.45 * zve - 19246.57;
    marginal = 0.45;
  }

  // Solidaritätszuschlag (5.5% above exemption threshold 19,950 € ESt with 11.9% phase-in)
  const solzThreshold = 19950;
  let solz = 0;
  if (est > solzThreshold) {
    solz = Math.min(est * 0.055, (est - solzThreshold) * 0.119);
  }

  return {
    tax: Math.max(0, est + solz),
    marginalRatePct: Math.round(marginal * 1000) / 10,
  };
}

export function estimateGermanIncomeTax(
  zveInput: number,
  filingMode: FilingMode
): { tax: number; marginalRatePct: number } {
  if (filingMode === 'married_joint') {
    const half = calcSingleIncomeTaxAndSolz(zveInput / 2);
    return {
      tax: half.tax * 2,
      marginalRatePct: half.marginalRatePct,
    };
  }
  return calcSingleIncomeTaxAndSolz(zveInput);
}

function estimatePayrollWithholdingProxy(
  annualGrossIncome: number,
  steuerklasse: Steuerklasse,
  baseSingleTax: number,
  jointTax: number
): number {
  if (annualGrossIncome <= 0) return 0;
  switch (steuerklasse) {
    case 'I':
    case 'IV':
      return baseSingleTax;
    case 'II':
      return Math.max(0, baseSingleTax * 0.91);
    case 'III':
      return jointTax;
    case 'V':
      return baseSingleTax * 1.38;
    case 'VI':
      return Math.max(baseSingleTax * 1.48, annualGrossIncome * 0.24);
  }
}

export function calculateDeJahresCheck(rawInputs: DeJahresInputs): DeJahresResult {
  const annualGrossIncome = clampNonNegative(rawInputs.annualGrossIncome);
  const werbungskostenAccumulated = clampNonNegative(rawInputs.werbungskostenAccumulated);
  const werbungskostenPlanned = clampNonNegative(rawInputs.werbungskostenPlanned);
  const werbungskostenPauschbetrag = clampNonNegative(rawInputs.werbungskostenPauschbetrag);
  const equityGainLoss = sanitizeNumber(rawInputs.equityGainLoss);
  const otherCapitalGainLoss = sanitizeNumber(rawInputs.otherCapitalGainLoss);
  const sparerPauschbetrag = clampNonNegative(rawInputs.sparerPauschbetrag);
  const capitalTaxRatePct = Math.min(60, clampNonNegative(rawInputs.capitalTaxRatePct));
  const altersvorsorgeContribution = clampNonNegative(rawInputs.altersvorsorgeContribution);
  const altersvorsorgeReliefPct = Math.min(60, clampNonNegative(rawInputs.altersvorsorgeReliefPct));

  // 1. Werbungskosten vs. Pauschbetrag
  const werbungskostenTotal = werbungskostenAccumulated + werbungskostenPlanned;
  const pauschbetragExceededBefore = werbungskostenAccumulated > werbungskostenPauschbetrag;
  const pauschbetragExceeded = werbungskostenTotal > werbungskostenPauschbetrag;
  const excessDeductionAbovePauschbetrag = Math.max(0, werbungskostenTotal - werbungskostenPauschbetrag);
  const remainingToPauschbetrag = Math.max(0, werbungskostenPauschbetrag - werbungskostenTotal);

  const effectiveWerbungskostenBefore = Math.max(werbungskostenAccumulated, werbungskostenPauschbetrag);
  const effectiveWerbungskostenAfter = Math.max(werbungskostenTotal, werbungskostenPauschbetrag);
  const incrementalWerbungskostenDeductible = Math.max(
    0,
    effectiveWerbungskostenAfter - effectiveWerbungskostenBefore
  );

  // 2. Social allowance proxy (pension/health base deduction proxy for realistic zvE)
  const socialAllowanceProxy = Math.min(annualGrossIncome * 0.16, rawInputs.filingMode === 'married_joint' ? 24000 : 15500);

  // Baseline income tax with ONLY Pauschbetrag (for evaluating overall Pauschbetrag exceedance value)
  const zvePauschbetragOnly = Math.max(0, annualGrossIncome - socialAllowanceProxy - werbungskostenPauschbetrag);
  const taxPauschbetragOnly = estimateGermanIncomeTax(zvePauschbetragOnly, rawInputs.filingMode);

  // Before year-end planned actions (using accumulated expenses so far)
  const taxableIncomeBefore = Math.max(0, annualGrossIncome - socialAllowanceProxy - effectiveWerbungskostenBefore);
  const beforeTaxResult = estimateGermanIncomeTax(taxableIncomeBefore, rawInputs.filingMode);

  // After planned Werbungskosten (before Altersvorsorge)
  const taxableIncomeAfterWerb = Math.max(0, annualGrossIncome - socialAllowanceProxy - effectiveWerbungskostenAfter);
  const afterWerbTaxResult = estimateGermanIncomeTax(taxableIncomeAfterWerb, rawInputs.filingMode);

  const werbungskostenTaxAdvantageOverPauschbetrag = Math.max(
    0,
    taxPauschbetragOnly.tax - afterWerbTaxResult.tax
  );
  const werbungskostenPlannedTaxSavings = Math.max(
    0,
    beforeTaxResult.tax - afterWerbTaxResult.tax
  );

  // Altersvorsorge tax effect: uses configurable altersvorsorgeReliefPct for direct deterministic modeling
  // and reduces taxable income accordingly in display
  const taxableIncomeAfter = Math.max(0, taxableIncomeAfterWerb - altersvorsorgeContribution);
  const altersvorsorgeTaxSavings =
    altersvorsorgeContribution * (altersvorsorgeReliefPct / 100);

  const incomeTaxBefore = beforeTaxResult.tax;
  const incomeTaxAfter = Math.max(0, afterWerbTaxResult.tax - altersvorsorgeTaxSavings);

  // Payroll withholding comparison proxy
  const singleProxy = estimateGermanIncomeTax(taxableIncomeBefore, 'single').tax;
  const jointProxy = estimateGermanIncomeTax(taxableIncomeBefore, 'married_joint').tax;
  const estimatedPayrollWithholdingProxy = estimatePayrollWithholdingProxy(
    annualGrossIncome,
    rawInputs.steuerklasse,
    singleProxy,
    jointProxy
  );

  // 3. Capital Gains & Verlustverrechnung (§ 20 Abs. 6 EStG)
  // Rule:
  // - Equity losses (Aktienverlusttopf) can ONLY offset Equity gains.
  // - Other capital losses (Sonstiger Verlusttopf) can offset BOTH Other capital gains AND Equity gains.
  const capitalRate = capitalTaxRatePct / 100;
  const equityPositive = Math.max(0, equityGainLoss);
  const equityNegative = Math.max(0, -equityGainLoss);
  const otherPositive = Math.max(0, otherCapitalGainLoss);
  const otherNegative = Math.max(0, -otherCapitalGainLoss);

  const grossPositiveCapitalGains = equityPositive + otherPositive;

  // Step A: Other losses offset other gains first, then any remaining other losses offset equity gains
  const offsetOtherOnOther = Math.min(otherNegative, otherPositive);
  const remainingOtherLossAfterOther = otherNegative - offsetOtherOnOther;
  const remainingOtherGain = otherPositive - offsetOtherOnOther;

  const offsetOtherOnEquity = Math.min(remainingOtherLossAfterOther, equityPositive);
  const otherLossCarryforward = remainingOtherLossAfterOther - offsetOtherOnEquity;
  const remainingEquityGainAfterOtherLoss = equityPositive - offsetOtherOnEquity;

  // Step B: Equity losses can only offset equity gains (which occur if equityGainLoss > 0, so here 0 if equityGainLoss < 0)
  const offsetEquityOnEquity = Math.min(equityNegative, remainingEquityGainAfterOtherLoss);
  const equityLossCarryforward = equityNegative - offsetEquityOnEquity;
  const remainingEquityGain = remainingEquityGainAfterOtherLoss - offsetEquityOnEquity;

  const offsetAppliedAmount = offsetOtherOnOther + offsetOtherOnEquity + offsetEquityOnEquity;
  const crossBucketBlockedEquityLoss =
    equityNegative > 0 && remainingOtherGain > 0 ? Math.min(equityNegative, remainingOtherGain) : 0;

  const netTaxableCapitalBeforeSparer = remainingEquityGain + remainingOtherGain;
  const sparerPauschbetragUsed = Math.min(netTaxableCapitalBeforeSparer, sparerPauschbetrag);
  const sparerPauschbetragRemaining = Math.max(0, sparerPauschbetrag - sparerPauschbetragUsed);
  const taxableCapitalAfterSparer = Math.max(0, netTaxableCapitalBeforeSparer - sparerPauschbetragUsed);

  // Unoptimized baseline capital tax (before loss offset across buckets / before applying Sparer-Pauschbetrag)
  const grossTaxableWithoutLossOffset = Math.max(0, grossPositiveCapitalGains - Math.min(grossPositiveCapitalGains, sparerPauschbetrag));
  const capitalTaxBeforeOptimization = grossTaxableWithoutLossOffset * capitalRate;
  const capitalTaxAfterOptimization = taxableCapitalAfterSparer * capitalRate;

  const lossOffsetSavings = Math.max(0, capitalTaxBeforeOptimization - capitalTaxAfterOptimization);
  const sparerTaxSavings = sparerPauschbetragUsed * capitalRate;

  // 4. Totals (Before vs After Year-End Actions)
  const estimatedTaxBefore = incomeTaxBefore + capitalTaxBeforeOptimization;
  const estimatedTaxAfter = incomeTaxAfter + capitalTaxAfterOptimization;
  const netYearEndTaxSavings = Math.max(0, estimatedTaxBefore - estimatedTaxAfter);

  const totalActionOutflow = werbungskostenPlanned + altersvorsorgeContribution;
  const netCashImpact = totalActionOutflow - netYearEndTaxSavings;

  // 5. Audit Table Rows
  const auditRows: AuditItemRow[] = [
    {
      id: 'werbungskosten_accumulated',
      category: 'werbungskosten',
      labelKey: 'rowWerbAccumulated',
      thresholdEur: werbungskostenPauschbetrag,
      beforeEur: werbungskostenAccumulated,
      afterEur: werbungskostenAccumulated,
      status: pauschbetragExceededBefore ? 'exceeded' : 'headroom',
      taxEffectEur: Math.max(0, taxPauschbetragOnly.tax - beforeTaxResult.tax),
    },
    {
      id: 'werbungskosten_planned',
      category: 'werbungskosten',
      labelKey: 'rowWerbPlanned',
      thresholdEur: werbungskostenPauschbetrag,
      beforeEur: 0,
      afterEur: werbungskostenPlanned,
      status: werbungskostenPlanned > 0 ? (pauschbetragExceeded ? 'exceeded' : 'headroom') : 'neutral',
      taxEffectEur: werbungskostenPlannedTaxSavings,
    },
    {
      id: 'werbungskosten_excess',
      category: 'werbungskosten',
      labelKey: 'rowWerbExcess',
      thresholdEur: werbungskostenPauschbetrag,
      beforeEur: Math.max(0, werbungskostenAccumulated - werbungskostenPauschbetrag),
      afterEur: excessDeductionAbovePauschbetrag,
      status: pauschbetragExceeded ? 'exceeded' : 'headroom',
      taxEffectEur: werbungskostenTaxAdvantageOverPauschbetrag,
    },
    {
      id: 'equity_bucket',
      category: 'capital',
      labelKey: 'rowEquityBucket',
      thresholdEur: 0,
      beforeEur: equityGainLoss,
      afterEur: equityLossCarryforward > 0 ? -equityLossCarryforward : remainingEquityGain,
      status:
        equityLossCarryforward > 0
          ? 'carryforward'
          : offsetOtherOnEquity > 0
            ? 'offset'
            : 'neutral',
      taxEffectEur: offsetOtherOnEquity * capitalRate,
    },
    {
      id: 'other_capital_bucket',
      category: 'capital',
      labelKey: 'rowOtherCapitalBucket',
      thresholdEur: 0,
      beforeEur: otherCapitalGainLoss,
      afterEur: otherLossCarryforward > 0 ? -otherLossCarryforward : remainingOtherGain,
      status:
        otherLossCarryforward > 0
          ? 'carryforward'
          : offsetAppliedAmount > 0
            ? 'offset'
            : 'neutral',
      taxEffectEur: lossOffsetSavings,
    },
    {
      id: 'sparer_pauschbetrag',
      category: 'capital',
      labelKey: 'rowSparerPauschbetrag',
      thresholdEur: sparerPauschbetrag,
      beforeEur: Math.min(grossPositiveCapitalGains, sparerPauschbetrag),
      afterEur: sparerPauschbetragUsed,
      status: sparerPauschbetragUsed > 0 ? 'applied' : 'headroom',
      taxEffectEur: sparerTaxSavings,
    },
    {
      id: 'altersvorsorge_topup',
      category: 'altersvorsorge',
      labelKey: 'rowAltersvorsorge',
      thresholdEur: null,
      beforeEur: 0,
      afterEur: altersvorsorgeContribution,
      status: altersvorsorgeContribution > 0 ? 'applied' : 'neutral',
      taxEffectEur: altersvorsorgeTaxSavings,
    },
  ];

  return {
    werbungskostenTotal,
    pauschbetragExceededBefore,
    pauschbetragExceeded,
    excessDeductionAbovePauschbetrag,
    remainingToPauschbetrag,
    effectiveWerbungskostenBefore,
    effectiveWerbungskostenAfter,
    incrementalWerbungskostenDeductible,
    werbungskostenTaxAdvantageOverPauschbetrag,
    werbungskostenPlannedTaxSavings,

    grossPositiveCapitalGains,
    offsetAppliedAmount,
    crossBucketBlockedEquityLoss,
    equityLossCarryforward,
    otherLossCarryforward,
    netTaxableCapitalBeforeSparer,
    sparerPauschbetragUsed,
    sparerPauschbetragRemaining,
    taxableCapitalAfterSparer,
    capitalTaxBeforeOptimization,
    capitalTaxAfterOptimization,
    lossOffsetSavings,
    sparerTaxSavings,

    socialAllowanceProxy,
    taxableIncomeBefore,
    taxableIncomeAfter,
    marginalTaxRatePct: afterWerbTaxResult.marginalRatePct,
    incomeTaxBefore,
    incomeTaxAfter,
    altersvorsorgeTaxSavings,
    estimatedPayrollWithholdingProxy,

    estimatedTaxBefore,
    estimatedTaxAfter,
    netYearEndTaxSavings,
    totalActionOutflow,
    netCashImpact,

    auditRows,
  };
}
