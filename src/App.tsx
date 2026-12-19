import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Download,
  FileSpreadsheet,
  Link2,
  MessageCircle,
  Printer,
  RefreshCw,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { BeforeAfterComparison } from './components/BeforeAfterComparison';
import { ConditionalPrivacyBanner } from './components/ConditionalPrivacyBanner';
import { DeJahresCueSvg } from './components/DeJahresCueSvg';
import { ItemsThresholdsTable } from './components/ItemsThresholdsTable';
import { RelatedTools } from './components/RelatedTools';
import { SeoEditorialAndFaq } from './components/SeoEditorialAndFaq';
import { TrustAndLegalSection } from './components/TrustAndLegalSection';
import { YearEndTaxChart } from './components/YearEndTaxChart';
import { TRANSLATIONS } from './i18n';
import { CATALOG_AND_TRUST } from './i18n/catalogAndTrust';
import {
  DEFAULT_INPUTS,
  DeJahresInputs,
  FilingMode,
  PRESET_SCENARIOS,
  Steuerklasse,
  calculateDeJahresCheck,
} from './utils/deJahresEngine';
import {
  CANONICAL_ORIGIN,
  CONTACT_EMAIL,
  LANG_LABELS,
  LangCode,
  MAIN_DOMAIN_URL,
  PRIVACY_URL,
  SUPPORTED_LANGS,
  getCanonicalUrlForLang,
} from './utils/seoConfig';
import {
  buildCanonicalShareUrl,
  buildWhatsAppShareUrl,
  detectInitialLang,
  downloadCsvReport,
  downloadJsonReport,
  encodeShareHash,
  loadSavedInputs,
  parseShareHash,
  sanitizeInputs,
  saveInputsToStorage,
  saveLangToStorage,
} from './utils/storageAndShare';

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => {
    const hashParsed = parseShareHash(window.location.hash);
    if (hashParsed?.lang) return hashParsed.lang;
    return detectInitialLang();
  });

  const [inputs, setInputs] = useState<DeJahresInputs>(() => {
    const hashParsed = parseShareHash(window.location.hash);
    if (hashParsed?.inputs) return hashParsed.inputs;
    const saved = loadSavedInputs();
    return saved ?? DEFAULT_INPUTS;
  });

  const [copied, setCopied] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const t = TRANSLATIONS[lang];
  const trustCopy = CATALOG_AND_TRUST[lang];
  const isRtl = Boolean(LANG_LABELS[lang].rtl);
  const result = useMemo(() => calculateDeJahresCheck(inputs), [inputs]);

  // Persist inputs locally
  useEffect(() => {
    saveInputsToStorage(inputs);
  }, [inputs]);

  // Persist language & sync SEO meta, canonical, hreflang, dir, and JSON-LD
  useEffect(() => {
    saveLangToStorage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = t.metaTitle;

    const canonicalUrl = getCanonicalUrlForLang(lang);

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', t.metaDescription);
    setMeta('meta[property="og:title"]', t.metaTitle);
    setMeta('meta[property="og:description"]', t.metaDescription);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', t.metaTitle);
    setMeta('meta[name="twitter:description"]', t.metaDescription);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': `${canonicalUrl}#webapp`,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          name: 'DeJahresCue',
          inLanguage: lang,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
          description: t.metaDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Bastelar Digital',
            url: MAIN_DOMAIN_URL,
          },
        },
        {
          '@type': 'HowTo',
          '@id': `${canonicalUrl}#howto`,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          name: t.heroTitle,
          description: t.heroSubtitle,
          step: [
            { '@type': 'HowToStep', name: t.svgStep1Title, text: t.svgStep1Sub },
            { '@type': 'HowToStep', name: t.svgStep2Title, text: t.svgStep2Sub },
            { '@type': 'HowToStep', name: t.svgStep3Title, text: t.svgStep3Sub },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          mainEntity: t.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        },
      ],
    };

    let scriptEl = document.getElementById('dejahrescue-jsonld') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'dejahrescue-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [lang, isRtl, t]);

  const formatEur = (val: number): string => {
    const abs = Math.abs(Math.round(val));
    const formatted = abs.toLocaleString('en-US');
    return val < -0.5 ? `-€${formatted}` : `€${formatted}`;
  };

  const updateNum = (field: keyof DeJahresInputs, raw: string) => {
    if (raw === '' || raw === '-') {
      setInputs((prev) => ({ ...prev, [field]: 0 }));
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      setInputs((prev) => ({ ...prev, [field]: parsed }));
    }
  };

  const handleFilingModeChange = (mode: FilingMode) => {
    setInputs((prev) => {
      let nextSparer = prev.sparerPauschbetrag;
      if (mode === 'married_joint' && prev.sparerPauschbetrag === 1000) {
        nextSparer = 2000;
      } else if (mode === 'single' && prev.sparerPauschbetrag === 2000) {
        nextSparer = 1000;
      }
      return { ...prev, filingMode: mode, sparerPauschbetrag: nextSparer };
    });
  };

  const handleCopyShareLink = async () => {
    const url = buildCanonicalShareUrl(inputs, lang);
    try {
      window.history.replaceState(null, '', encodeShareHash(inputs, lang));
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.history.replaceState(null, '', encodeShareHash(inputs, lang));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const candidate = parsed?.inputs ? parsed.inputs : parsed;
        setInputs(sanitizeInputs(candidate));
        setImportError(null);
      } catch {
        setImportError(t.importErrorMsg);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const rowLabels: Record<string, string> = {
    rowWerbAccumulated: t.rowWerbAccumulated,
    rowWerbPlanned: t.rowWerbPlanned,
    rowWerbExcess: t.rowWerbExcess,
    rowEquityBucket: t.rowEquityBucket,
    rowOtherCapitalBucket: t.rowOtherCapitalBucket,
    rowSparerPauschbetrag: t.rowSparerPauschbetrag,
    rowAltersvorsorge: t.rowAltersvorsorge,
  };

  const waShareUrl = buildWhatsAppShareUrl(inputs, result, lang, t.waSummaryPrefix);

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar Contract: 3 zones (wordmark — single-line nav links — language + primary Print A4 CTA) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 print:hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand + real <a href="https://bastelar.com/"> catalog return link (visible on mobile & desktop) */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <a
              href={MAIN_DOMAIN_URL}
              className="text-xs font-medium text-slate-600 hover:text-[#1E40AF] underline-offset-4 hover:underline whitespace-nowrap shrink-0 transition-colors"
            >
              {trustCopy.backToCatalog}
            </a>
            <span className="text-slate-300 select-none" aria-hidden="true">|</span>
            <a
              href="#simulator"
              className="text-base sm:text-lg font-extrabold tracking-tight text-[#1E40AF] font-display whitespace-nowrap shrink-0"
            >
              DeJahresCue
            </a>
          </div>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#simulator"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              {t.navCalculator}
            </a>
            <a
              href="#comparison"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              {t.navComparison}
            </a>
            <a
              href="#thresholds"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              {t.navThresholds}
            </a>
            <a
              href="#guide"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              {t.navGuide}
            </a>
          </nav>

          {/* Zone 3: Quick ES | EN + 10-language selector + primary A4 Print CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center bg-slate-100 rounded-lg p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'es' ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as LangCode)}
              className="h-9 px-2.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-[#1E40AF] cursor-pointer"
            >
              {SUPPORTED_LANGS.map((code) => (
                <option key={code} value={code}>
                  {LANG_LABELS[code].code} · {LANG_LABELS[code].native}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>{t.printA4}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Clean A4 Print Header (only visible when printing) */}
      <div className="hidden print:block mb-6 pb-4 border-b border-slate-300">
        <h1 className="text-lg font-bold text-slate-900 font-display">{t.printHeaderTitle}</h1>
        <p className="text-xs text-slate-600 mt-1">
          {t.printGeneratedOn} {new Date().toLocaleDateString(lang)} · {CANONICAL_ORIGIN} ·{' '}
          {t.annualGrossIncome}: {formatEur(inputs.annualGrossIncome)} · {t.steuerklasse}: {inputs.steuerklasse} ·{' '}
          {inputs.filingMode === 'single' ? t.filingSingle : t.filingMarriedJoint}
        </p>
      </div>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero Header + 1-Click Presets (hidden on print) */}
        <section id="simulator" className="print:hidden space-y-4">
          <div className="max-w-4xl space-y-2">
            <p className="text-xs font-medium text-slate-500">{t.heroKicker}</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display text-balance">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">{t.heroSubtitle}</p>
          </div>

          {/* 1-Click Preset Scenarios */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-medium text-slate-500 me-1">{t.presetsTitle}:</span>
            {PRESET_SCENARIOS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setInputs({ ...preset.inputs })}
                className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 hover:border-[#1E40AF] hover:text-[#1E40AF] text-slate-700 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {t[preset.labelKey]}
              </button>
            ))}
          </div>
        </section>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Structured Inputs (hidden on print for a clean A4 summary) */}
          <aside className="lg:col-span-5 space-y-5 print:hidden">
            {/* Block 1: Income & Filing */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 font-display">
                {t.sectionIncomeTitle}
              </h2>

              <div>
                <label
                  htmlFor="annualGrossIncome"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.annualGrossIncome}
                </label>
                <input
                  id="annualGrossIncome"
                  type="number"
                  min={0}
                  step={500}
                  value={inputs.annualGrossIncome}
                  onChange={(e) => updateNum('annualGrossIncome', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="steuerklasse"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.steuerklasse}
                  </label>
                  <select
                    id="steuerklasse"
                    value={inputs.steuerklasse}
                    onChange={(e) =>
                      setInputs((prev) => ({
                        ...prev,
                        steuerklasse: e.target.value as Steuerklasse,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white cursor-pointer"
                  >
                    {(['I', 'II', 'III', 'IV', 'V', 'VI'] as Steuerklasse[]).map((cls) => (
                      <option key={cls} value={cls}>
                        Steuerklasse {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filingMode"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.filingMode}
                  </label>
                  <select
                    id="filingMode"
                    value={inputs.filingMode}
                    onChange={(e) => handleFilingModeChange(e.target.value as FilingMode)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white cursor-pointer"
                  >
                    <option value="single">{t.filingSingle}</option>
                    <option value="married_joint">{t.filingMarriedJoint}</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Block 2: Werbungskosten & Pauschbetrag */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 font-display">
                {t.sectionWerbTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="werbungskostenAccumulated"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.werbungskostenAccumulated}
                  </label>
                  <input
                    id="werbungskostenAccumulated"
                    type="number"
                    min={0}
                    step={50}
                    value={inputs.werbungskostenAccumulated}
                    onChange={(e) => updateNum('werbungskostenAccumulated', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="werbungskostenPlanned"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.werbungskostenPlanned}
                  </label>
                  <input
                    id="werbungskostenPlanned"
                    type="number"
                    min={0}
                    step={50}
                    value={inputs.werbungskostenPlanned}
                    onChange={(e) => updateNum('werbungskostenPlanned', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="werbungskostenPauschbetrag"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.werbungskostenPauschbetrag}
                </label>
                <input
                  id="werbungskostenPauschbetrag"
                  type="number"
                  min={0}
                  step={10}
                  value={inputs.werbungskostenPauschbetrag}
                  onChange={(e) => updateNum('werbungskostenPauschbetrag', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                />
                <p className="text-xs text-slate-500 mt-1.5">{t.werbHint}</p>
              </div>
            </section>

            {/* Block 3: Capital Gains & Verlustverrechnung */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 font-display">
                {t.sectionCapitalTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="equityGainLoss"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.equityGainLoss}
                  </label>
                  <input
                    id="equityGainLoss"
                    type="number"
                    step={100}
                    value={inputs.equityGainLoss}
                    onChange={(e) => updateNum('equityGainLoss', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="otherCapitalGainLoss"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.otherCapitalGainLoss}
                  </label>
                  <input
                    id="otherCapitalGainLoss"
                    type="number"
                    step={100}
                    value={inputs.otherCapitalGainLoss}
                    onChange={(e) => updateNum('otherCapitalGainLoss', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="sparerPauschbetrag"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.sparerPauschbetrag}
                  </label>
                  <input
                    id="sparerPauschbetrag"
                    type="number"
                    min={0}
                    step={100}
                    value={inputs.sparerPauschbetrag}
                    onChange={(e) => updateNum('sparerPauschbetrag', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="capitalTaxRatePct"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.capitalTaxRatePct}
                  </label>
                  <input
                    id="capitalTaxRatePct"
                    type="number"
                    min={0}
                    max={60}
                    step={0.125}
                    value={inputs.capitalTaxRatePct}
                    onChange={(e) => updateNum('capitalTaxRatePct', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
              </div>
              <p className="text-xs text-slate-500">{t.capitalHint}</p>
            </section>

            {/* Block 4: Altersvorsorge Before Year-End */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 font-display">
                  {t.sectionAltersTitle}
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {t.marginalRateLabel}: {result.marginalTaxRatePct}%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="altersvorsorgeContribution"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.altersvorsorgeContribution}
                  </label>
                  <input
                    id="altersvorsorgeContribution"
                    type="number"
                    min={0}
                    step={100}
                    value={inputs.altersvorsorgeContribution}
                    onChange={(e) => updateNum('altersvorsorgeContribution', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="altersvorsorgeReliefPct"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.altersvorsorgeReliefPct}
                  </label>
                  <input
                    id="altersvorsorgeReliefPct"
                    type="number"
                    min={0}
                    max={60}
                    step={0.5}
                    value={inputs.altersvorsorgeReliefPct}
                    onChange={(e) => updateNum('altersvorsorgeReliefPct', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setInputs((prev) => ({
                    ...prev,
                    altersvorsorgeReliefPct: result.marginalTaxRatePct,
                  }))
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF] hover:underline cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>
                  {t.syncMarginalBtn} ({result.marginalTaxRatePct}%)
                </span>
              </button>
            </section>

            {/* Block 5: Local Notes */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <label
                htmlFor="scenarioNotes"
                className="block text-sm font-semibold text-slate-900 font-display"
              >
                {t.sectionNotesTitle}
              </label>
              <textarea
                id="scenarioNotes"
                rows={3}
                value={inputs.notes}
                onChange={(e) =>
                  setInputs((prev) => ({ ...prev, notes: e.target.value.slice(0, 600) }))
                }
                placeholder={t.notesPlaceholder}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:bg-white resize-y"
              />
              <p className="text-[11px] text-slate-500">{t.privacyInlineHint}</p>
            </section>
          </aside>

          {/* Right Column: KPIs, Action Bar, Bucket Alert, Before/After, SVG Chart, Flowchart, Audit Table */}
          <div className="lg:col-span-7 space-y-5">
            {/* 4-Column KPI Strip */}
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {/* KPI 1: Pauschbetrag Status */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                <div className="text-xs font-medium text-slate-500">{t.kpiPauschbetragTitle}</div>
                <div
                  className={`mt-2 text-xl font-bold font-mono tabular-nums ${
                    result.pauschbetragExceeded ? 'text-[#059669]' : 'text-[#D97706]'
                  }`}
                >
                  {result.pauschbetragExceeded
                    ? `+${formatEur(result.excessDeductionAbovePauschbetrag)}`
                    : formatEur(result.remainingToPauschbetrag)}
                </div>
                <div className="mt-1.5 text-xs text-slate-600 tabular-nums">
                  {result.pauschbetragExceeded ? t.kpiPauschbetragExceeded : t.kpiPauschbetragRemaining}{' '}
                  <span className="font-mono">({formatEur(result.werbungskostenTotal)})</span>
                </div>
              </div>

              {/* KPI 2: Loss-Offset & Capital Tax */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                <div className="text-xs font-medium text-slate-500">{t.kpiLossOffsetTitle}</div>
                <div className="mt-2 text-xl font-bold font-mono tabular-nums text-[#D97706]">
                  {formatEur(result.lossOffsetSavings + result.sparerTaxSavings)}
                </div>
                <div className="mt-1.5 text-xs text-slate-600 tabular-nums">
                  {t.kpiLossOffsetSub}:{' '}
                  <span className="font-mono">{formatEur(result.sparerPauschbetragUsed)}</span>
                </div>
              </div>

              {/* KPI 3: Estimated Tax Before -> After */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                <div className="text-xs font-medium text-slate-500">{t.kpiTaxBeforeAfterTitle}</div>
                <div className="mt-2 text-xl font-bold font-mono tabular-nums text-[#1E40AF]">
                  {formatEur(result.estimatedTaxAfter)}
                </div>
                <div className="mt-1.5 text-xs text-slate-600 tabular-nums">
                  {t.kpiTaxBeforeLabel}: <span className="font-mono">{formatEur(result.estimatedTaxBefore)}</span>
                </div>
              </div>

              {/* KPI 4: Net Year-End Tax Savings */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                <div className="text-xs font-medium text-slate-500">{t.kpiNetSavingsTitle}</div>
                <div className="mt-2 text-xl font-bold font-mono tabular-nums text-[#059669]">
                  {formatEur(result.netYearEndTaxSavings)}
                </div>
                <div className="mt-1.5 text-xs text-slate-600 tabular-nums">
                  {t.kpiNetCashImpactLabel}: <span className="font-mono">{formatEur(result.netCashImpact)}</span>
                </div>
              </div>
            </section>

            {/* German § 20 Abs. 6 EStG Equity Loss Bucket Callout when equity loss meets non-equity gain */}
            {result.crossBucketBlockedEquityLoss > 0 && (
              <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed text-slate-700">
                  <div className="font-semibold text-slate-900 mb-0.5">{t.bucketWarningTitle}</div>
                  <p>{t.bucketWarningBody}</p>
                </div>
              </section>
            )}

            {/* Action Toolbar: Export CSV / Export JSON / Import JSON / Copy Link / WhatsApp / Print A4 / Reset */}
            <section className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={() => downloadCsvReport(inputs, result, rowLabels)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span>{t.actExportCsv}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadJsonReport(inputs, result)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#1E40AF]" />
                <span>{t.actExportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-slate-600" />
                <span>{t.actImportJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleCopyShareLink}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  copied
                    ? 'bg-emerald-50 border-[#059669] text-[#059669]'
                    : 'bg-amber-50/70 border-amber-300 text-[#D97706] hover:bg-amber-100/70'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copied ? t.actCopied : t.actCopyLink}</span>
              </button>

              <a
                href={waShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#059669] bg-emerald-50/70 hover:bg-emerald-100/70 border border-emerald-200 rounded-lg whitespace-nowrap shrink-0 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.actShareWa}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setInputs(DEFAULT_INPUTS);
                  setImportError(null);
                  window.history.replaceState(null, '', window.location.pathname + window.location.search);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg whitespace-nowrap shrink-0 transition-colors ms-auto cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.actReset}</span>
              </button>

              {importError && (
                <p className="w-full text-xs text-red-600 pt-1">{importError}</p>
              )}
            </section>

            {/* Before vs After Year-End Comparison */}
            <BeforeAfterComparison result={result} t={t} formatEur={formatEur} />

            {/* SVG Thresholds & Savings Breakdown Chart */}
            <YearEndTaxChart inputs={inputs} result={result} t={t} formatEur={formatEur} />

            {/* Static Explanatory SVG Flowchart (DeJahresCueSvg) */}
            <DeJahresCueSvg t={t} />
          </div>
        </div>

        {/* Full-Width Audit Table */}
        <ItemsThresholdsTable result={result} t={t} formatEur={formatEur} />

        {/* Print-only Scenario Notes if provided */}
        {inputs.notes.trim().length > 0 && (
          <section className="hidden print:block bg-white border border-slate-200 rounded-xl p-4">
            <h2 className="text-xs font-semibold text-slate-700 mb-1">{t.printNotesLabel}</h2>
            <p className="text-xs text-slate-800 whitespace-pre-wrap">{inputs.notes}</p>
          </section>
        )}

        {/* Editorial SEO Guide, Step-by-Step, Practical Examples, Interactive FAQ & Disclaimer */}
        <SeoEditorialAndFaq t={t} copy={trustCopy} />

        {/* Related Tools in bastelar.com (3-4 canonical links visible in initial DOM) */}
        <RelatedTools copy={trustCopy} />

        {/* About Us, Privacy Policy, Cookies / Local Storage, Legal Notice & Contact (visible in initial DOM) */}
        <TrustAndLegalSection copy={trustCopy} />
      </main>

      {/* Footer with 1-click access to matrix, clean Privacy URL, Cookies, Legal Notice, Contact, and About Us */}
      <footer className="border-t border-slate-200 bg-white mt-12 py-6 print:hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="font-semibold text-slate-800">DeJahresCue</span>
            <span aria-hidden="true">·</span>
            <a href={MAIN_DOMAIN_URL} className="hover:text-[#1E40AF] transition-colors">
              {trustCopy.footerCatalog}
            </a>
            <span aria-hidden="true">·</span>
            <span className="text-slate-500">{CANONICAL_ORIGIN}</span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-4">
            <a href={PRIVACY_URL} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">
              {trustCopy.footerPrivacy}
            </a>
            <a href="#cookies-policy" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">
              {trustCopy.footerCookies}
            </a>
            <a href="#legal-notice" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">
              {trustCopy.footerLegal}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap"
            >
              {trustCopy.footerContact}
            </a>
            <a href="#about-us" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">
              {trustCopy.footerAbout}
            </a>
          </nav>
        </div>
      </footer>

      {/* Conditional privacy/cookies banner (does NOT render without non-technical tracking) */}
      <ConditionalPrivacyBanner copy={trustCopy} />
    </div>
  );
}
