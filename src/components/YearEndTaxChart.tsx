import React from 'react';
import { TranslationBundle } from '../i18n';
import { DeJahresInputs, DeJahresResult } from '../utils/deJahresEngine';

interface YearEndTaxChartProps {
  inputs: DeJahresInputs;
  result: DeJahresResult;
  t: TranslationBundle;
  formatEur: (val: number) => string;
}

export const YearEndTaxChart: React.FC<YearEndTaxChartProps> = ({
  inputs,
  result,
  t,
  formatEur,
}) => {
  const maxWerbScale = Math.max(
    inputs.werbungskostenPauschbetrag * 1.35,
    result.werbungskostenTotal * 1.15,
    1800
  );
  const accPct = Math.min(100, (inputs.werbungskostenAccumulated / maxWerbScale) * 100);
  const planPct = Math.min(100 - accPct, (inputs.werbungskostenPlanned / maxWerbScale) * 100);
  const pauschMarkerPct = Math.min(96, (inputs.werbungskostenPauschbetrag / maxWerbScale) * 100);

  const levers = [
    {
      id: 'werb',
      label: t.chartLeverWerb,
      value: result.werbungskostenTaxAdvantageOverPauschbetrag,
      color: '#1E40AF',
    },
    {
      id: 'loss',
      label: t.chartLeverLoss,
      value: result.lossOffsetSavings,
      color: '#D97706',
    },
    {
      id: 'sparer',
      label: t.chartLeverSparer,
      value: result.sparerTaxSavings,
      color: '#0EA5E9',
    },
    {
      id: 'alters',
      label: t.chartLeverAlters,
      value: result.altersvorsorgeTaxSavings,
      color: '#059669',
    },
  ];

  const maxLever = Math.max(100, ...levers.map((l) => l.value));

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900 font-display">{t.chartTitle}</h2>
        <p className="text-xs text-slate-500 mt-0.5">{t.chartSubtitle}</p>
      </div>

      {/* Part 1: Werbungskosten vs Pauschbetrag SVG Threshold Bar */}
      <div className="pb-5 border-b border-slate-100">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <span className="text-xs font-medium text-slate-700">{t.chartWerbBar}</span>
          <span className="text-xs font-mono tabular-nums text-slate-700">
            {formatEur(result.werbungskostenTotal)} / {formatEur(inputs.werbungskostenPauschbetrag)}{' '}
            <span className={result.pauschbetragExceeded ? 'text-[#059669] font-semibold' : 'text-[#D97706] font-semibold'}>
              ({result.pauschbetragExceeded
                ? `+${formatEur(result.excessDeductionAbovePauschbetrag)}`
                : `-${formatEur(result.remainingToPauschbetrag)}`})
            </span>
          </span>
        </div>

        <svg viewBox="0 0 640 58" className="w-full h-auto" role="img" aria-label={t.chartWerbBar}>
          {/* Track */}
          <rect x="0" y="18" width="640" height="20" rx="4" fill="#F1F5F9" />
          {/* Accumulated YTD */}
          <rect
            x="0"
            y="18"
            width={Math.max(0, (accPct / 100) * 640)}
            height="20"
            rx="4"
            fill="#1E40AF"
          />
          {/* Planned before Dec 31 */}
          {planPct > 0 && (
            <rect
              x={(accPct / 100) * 640}
              y="18"
              width={Math.max(0, (planPct / 100) * 640)}
              height="20"
              rx="2"
              fill={result.pauschbetragExceeded ? '#059669' : '#D97706'}
            />
          )}
          {/* Pauschbetrag Vertical Threshold Marker */}
          <line
            x1={(pauschMarkerPct / 100) * 640}
            y1="10"
            x2={(pauschMarkerPct / 100) * 640}
            y2="46"
            stroke="#0F172A"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <text
            x={Math.min(540, Math.max(4, (pauschMarkerPct / 100) * 640 + 6))}
            y="12"
            fill="#0F172A"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {t.chartPauschLine}: {formatEur(inputs.werbungskostenPauschbetrag)}
          </text>
        </svg>
      </div>

      {/* Part 2: Tax Relief by Year-End Lever SVG Chart */}
      <div className="pt-5">
        <div className="text-xs font-medium text-slate-700 mb-3">{t.chartSavingsByLever}</div>
        <svg viewBox="0 0 640 156" className="w-full h-auto" role="img" aria-label={t.chartSavingsByLever}>
          {levers.map((lever, idx) => {
            const y = idx * 38 + 6;
            const barMaxW = 330;
            const barW = Math.max(lever.value > 0 ? 4 : 0, (lever.value / maxLever) * barMaxW);
            return (
              <g key={lever.id}>
                <text
                  x="0"
                  y={y + 16}
                  fill="#334155"
                  fontSize="11.5"
                  fontWeight="500"
                  fontFamily="DM Sans, sans-serif"
                >
                  {lever.label}
                </text>
                <rect x="215" y={y + 4} width={barMaxW} height="16" rx="3" fill="#F1F5F9" />
                {barW > 0 && (
                  <rect x="215" y={y + 4} width={barW} height="16" rx="3" fill={lever.color} />
                )}
                <text
                  x="638"
                  y={y + 16}
                  textAnchor="end"
                  fill="#0F172A"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatEur(lever.value)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};
