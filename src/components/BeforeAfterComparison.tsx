import React from 'react';
import { TranslationBundle } from '../i18n';
import { DeJahresResult } from '../utils/deJahresEngine';

interface BeforeAfterComparisonProps {
  result: DeJahresResult;
  t: TranslationBundle;
  formatEur: (val: number) => string;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  result,
  t,
  formatEur,
}) => {
  const rows = [
    {
      label: t.compRowEffectiveWerb,
      before: result.effectiveWerbungskostenBefore,
      after: result.effectiveWerbungskostenAfter,
      delta: result.effectiveWerbungskostenAfter - result.effectiveWerbungskostenBefore,
      positiveIsGood: true,
    },
    {
      label: t.compRowTaxableIncome,
      before: result.taxableIncomeBefore,
      after: result.taxableIncomeAfter,
      delta: result.taxableIncomeAfter - result.taxableIncomeBefore,
      positiveIsGood: false,
    },
    {
      label: t.compRowIncomeTax,
      before: result.incomeTaxBefore,
      after: result.incomeTaxAfter,
      delta: result.incomeTaxAfter - result.incomeTaxBefore,
      positiveIsGood: false,
    },
    {
      label: t.compRowCapitalTax,
      before: result.capitalTaxBeforeOptimization,
      after: result.capitalTaxAfterOptimization,
      delta: result.capitalTaxAfterOptimization - result.capitalTaxBeforeOptimization,
      positiveIsGood: false,
    },
    {
      label: t.compRowTotalTax,
      before: result.estimatedTaxBefore,
      after: result.estimatedTaxAfter,
      delta: result.estimatedTaxAfter - result.estimatedTaxBefore,
      positiveIsGood: false,
      isTotal: true,
    },
  ];

  return (
    <section id="comparison" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900 font-display">{t.comparisonTitle}</h2>
        <p className="text-xs text-slate-500 mt-0.5">{t.comparisonSubtitle}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500">
              <th className="py-2.5 pe-3 text-start font-medium">{t.colMetric}</th>
              <th className="py-2.5 px-3 text-end font-medium">{t.colBefore}</th>
              <th className="py-2.5 px-3 text-end font-medium">{t.colAfter}</th>
              <th className="py-2.5 ps-3 text-end font-medium">{t.colDelta}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isBeneficial = row.positiveIsGood ? row.delta > 0.5 : row.delta < -0.5;
              return (
                <tr
                  key={row.label}
                  className={`border-b border-slate-100 last:border-b-0 ${
                    row.isTotal ? 'bg-slate-50/80 font-semibold' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <td className="py-2.5 pe-3 text-slate-800">{row.label}</td>
                  <td className="py-2.5 px-3 text-end font-mono tabular-nums text-slate-600">
                    {formatEur(row.before)}
                  </td>
                  <td className="py-2.5 px-3 text-end font-mono tabular-nums text-slate-900">
                    {formatEur(row.after)}
                  </td>
                  <td
                    className={`py-2.5 ps-3 text-end font-mono tabular-nums ${
                      isBeneficial ? 'text-[#059669] font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {row.delta > 0 ? `+${formatEur(row.delta)}` : formatEur(row.delta)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>{t.compRowWithholdingNote}</span>
        <span className="font-mono tabular-nums text-slate-700">
          {formatEur(result.estimatedPayrollWithholdingProxy)}
        </span>
      </div>
    </section>
  );
};
