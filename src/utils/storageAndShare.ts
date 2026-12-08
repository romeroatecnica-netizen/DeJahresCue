import { DEFAULT_INPUTS, DeJahresInputs, DeJahresResult, FilingMode, Steuerklasse } from './deJahresEngine';
import { CANONICAL_ORIGIN, LangCode, isSupportedLang } from './seoConfig';

const STORAGE_STATE_KEY = 'dejahrescue_state_v1';
const STORAGE_LANG_KEY = 'dejahrescue_lang_v1';

const VALID_STEUERKLASSEN: Steuerklasse[] = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const VALID_FILING_MODES: FilingMode[] = ['single', 'married_joint'];

export function sanitizeInputs(partial: Partial<DeJahresInputs> | null | undefined): DeJahresInputs {
  if (!partial || typeof partial !== 'object') {
    return { ...DEFAULT_INPUTS };
  }
  const num = (val: unknown, fallback: number, min = -10_000_000, max = 50_000_000): number => {
    const parsed = typeof val === 'number' ? val : Number(val);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  };

  return {
    annualGrossIncome: num(partial.annualGrossIncome, DEFAULT_INPUTS.annualGrossIncome, 0),
    steuerklasse: VALID_STEUERKLASSEN.includes(partial.steuerklasse as Steuerklasse)
      ? (partial.steuerklasse as Steuerklasse)
      : DEFAULT_INPUTS.steuerklasse,
    filingMode: VALID_FILING_MODES.includes(partial.filingMode as FilingMode)
      ? (partial.filingMode as FilingMode)
      : DEFAULT_INPUTS.filingMode,
    werbungskostenAccumulated: num(partial.werbungskostenAccumulated, DEFAULT_INPUTS.werbungskostenAccumulated, 0),
    werbungskostenPlanned: num(partial.werbungskostenPlanned, DEFAULT_INPUTS.werbungskostenPlanned, 0),
    werbungskostenPauschbetrag: num(partial.werbungskostenPauschbetrag, DEFAULT_INPUTS.werbungskostenPauschbetrag, 0),
    equityGainLoss: num(partial.equityGainLoss, DEFAULT_INPUTS.equityGainLoss),
    otherCapitalGainLoss: num(partial.otherCapitalGainLoss, DEFAULT_INPUTS.otherCapitalGainLoss),
    sparerPauschbetrag: num(partial.sparerPauschbetrag, DEFAULT_INPUTS.sparerPauschbetrag, 0),
    capitalTaxRatePct: num(partial.capitalTaxRatePct, DEFAULT_INPUTS.capitalTaxRatePct, 0, 60),
    altersvorsorgeContribution: num(partial.altersvorsorgeContribution, DEFAULT_INPUTS.altersvorsorgeContribution, 0),
    altersvorsorgeReliefPct: num(partial.altersvorsorgeReliefPct, DEFAULT_INPUTS.altersvorsorgeReliefPct, 0, 60),
    notes: typeof partial.notes === 'string' ? partial.notes.slice(0, 600) : '',
  };
}

export function loadSavedInputs(): DeJahresInputs | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DeJahresInputs>;
    return sanitizeInputs(parsed);
  } catch {
    return null;
  }
}

export function saveInputsToStorage(inputs: DeJahresInputs): void {
  try {
    window.localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(inputs));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function detectInitialLang(): LangCode {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const queryLang = urlParams.get('lang')?.toLowerCase().slice(0, 2);
    if (isSupportedLang(queryLang)) {
      return queryLang;
    }

    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (isSupportedLang(saved)) {
      return saved;
    }

    const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const entry of navLangs) {
      const code = entry?.toLowerCase().split('-')[0];
      if (isSupportedLang(code)) {
        return code;
      }
    }
  } catch {
    // Default fallback
  }
  return 'en';
}

export function saveLangToStorage(lang: LangCode): void {
  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const binary = atob(normalized + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeShareHash(inputs: DeJahresInputs, lang: LangCode): string {
  const payload = { ...inputs, lang };
  return `#de=${toBase64Url(JSON.stringify(payload))}`;
}

export function parseShareHash(hash: string): { inputs: DeJahresInputs; lang?: LangCode } | null {
  try {
    if (!hash || !hash.includes('de=')) return null;
    const match = hash.match(/de=([A-Za-z0-9\-_]+)/);
    if (!match?.[1]) return null;
    const decoded = fromBase64Url(match[1]);
    const parsed = JSON.parse(decoded) as Partial<DeJahresInputs> & { lang?: string };
    const lang = isSupportedLang(parsed.lang) ? parsed.lang : undefined;
    return {
      inputs: sanitizeInputs(parsed),
      lang,
    };
  } catch {
    return null;
  }
}

export function buildCanonicalShareUrl(inputs: DeJahresInputs, lang: LangCode): string {
  const base = lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
  return `${base}${encodeShareHash(inputs, lang)}`;
}

export function buildWhatsAppShareUrl(
  inputs: DeJahresInputs,
  result: DeJahresResult,
  lang: LangCode,
  summaryLabel: string
): string {
  const shareUrl = buildCanonicalShareUrl(inputs, lang);
  const savingsFormatted = Math.round(result.netYearEndTaxSavings).toLocaleString('en-US');
  const text = `${summaryLabel}: €${savingsFormatted} | Werbungskosten €${Math.round(
    result.werbungskostenTotal
  ).toLocaleString('en-US')} vs. Pauschbetrag €${Math.round(
    inputs.werbungskostenPauschbetrag
  ).toLocaleString('en-US')} — ${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function downloadCsvReport(
  inputs: DeJahresInputs,
  result: DeJahresResult,
  rowLabels: Record<string, string>
): void {
  const escapeCsv = (v: string | number): string => {
    const s = String(v);
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const lines: string[] = [
    ['Section', 'Item', 'Threshold (EUR)', 'Before Year-End (EUR)', 'After Year-End (EUR)', 'Status', 'Tax Effect (EUR)']
      .map(escapeCsv)
      .join(','),
  ];

  for (const row of result.auditRows) {
    lines.push(
      [
        row.category,
        rowLabels[row.labelKey] ?? row.labelKey,
        row.thresholdEur !== null ? row.thresholdEur.toFixed(2) : '-',
        row.beforeEur.toFixed(2),
        row.afterEur.toFixed(2),
        row.status,
        row.taxEffectEur.toFixed(2),
      ]
        .map(escapeCsv)
        .join(',')
    );
  }

  lines.push('');
  lines.push(['Summary', 'Annual Gross Income (EUR)', inputs.annualGrossIncome.toFixed(2)].map(escapeCsv).join(','));
  lines.push(['Summary', 'Steuerklasse', inputs.steuerklasse].map(escapeCsv).join(','));
  lines.push(['Summary', 'Filing Mode', inputs.filingMode].map(escapeCsv).join(','));
  lines.push(['Summary', 'Estimated Tax Before (EUR)', result.estimatedTaxBefore.toFixed(2)].map(escapeCsv).join(','));
  lines.push(['Summary', 'Estimated Tax After (EUR)', result.estimatedTaxAfter.toFixed(2)].map(escapeCsv).join(','));
  lines.push(['Summary', 'Net Year-End Tax Savings (EUR)', result.netYearEndTaxSavings.toFixed(2)].map(escapeCsv).join(','));
  lines.push(['Summary', 'Net Cash Impact After Relief (EUR)', result.netCashImpact.toFixed(2)].map(escapeCsv).join(','));

  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dejahrescue-year-end-check-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadJsonReport(inputs: DeJahresInputs, result: DeJahresResult): void {
  const payload = {
    app: 'DeJahresCue',
    canonicalOrigin: CANONICAL_ORIGIN,
    exportedAt: new Date().toISOString(),
    inputs,
    summary: {
      werbungskostenTotal: result.werbungskostenTotal,
      pauschbetragExceeded: result.pauschbetragExceeded,
      excessDeductionAbovePauschbetrag: result.excessDeductionAbovePauschbetrag,
      remainingToPauschbetrag: result.remainingToPauschbetrag,
      lossOffsetSavings: result.lossOffsetSavings,
      equityLossCarryforward: result.equityLossCarryforward,
      otherLossCarryforward: result.otherLossCarryforward,
      sparerPauschbetragUsed: result.sparerPauschbetragUsed,
      altersvorsorgeTaxSavings: result.altersvorsorgeTaxSavings,
      estimatedTaxBefore: result.estimatedTaxBefore,
      estimatedTaxAfter: result.estimatedTaxAfter,
      netYearEndTaxSavings: result.netYearEndTaxSavings,
      netCashImpact: result.netCashImpact,
    },
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dejahrescue-scenario-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
