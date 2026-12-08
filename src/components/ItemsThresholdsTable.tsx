import React, { useMemo, useState } from 'react';
import { ArrowRightLeft, CheckCircle2, Clock, Minus, Search } from 'lucide-react';
import { TranslationBundle } from '../i18n';
import { AuditItemRow, DeJahresResult } from '../utils/deJahresEngine';

interface ItemsThresholdsTableProps {
  result: DeJahresResult;
  t: TranslationBundle;
  formatEur: (val: number) => string;
}

type CategoryFilter = 'all' | 'werbungskosten' | 'capital' | 'altersvorsorge';

export const ItemsThresholdsTable: React.FC<ItemsThresholdsTableProps> = ({
  result,
  t,
  formatEur,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');

  const labelMap: Record<string, string> = useMemo(
    () => ({
      rowWerbAccumulated: t.rowWerbAccumulated,
      rowWerbPlanned: t.rowWerbPlanned,
      rowWerbExcess: t.rowWerbExcess,
      rowEquityBucket: t.rowEquityBucket,
      rowOtherCapitalBucket: t.rowOtherCapitalBucket,
      rowSparerPauschbetrag: t.rowSparerPauschbetrag,
      rowAltersvorsorge: t.rowAltersvorsorge,
    }),
    [t]
  );

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return result.auditRows.filter((row) => {
      if (filter !== 'all' && row.category !== filter) return false;
      if (!q) return true;
      const label = (labelMap[row.labelKey] ?? row.labelKey).toLowerCase();
      return label.includes(q) || row.category.includes(q);
    });
  }, [result.auditRows, filter, search, labelMap]);

  const renderStatus = (status: AuditItemRow['status']) => {
    switch (status) {
      case 'exceeded':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{t.statusExceeded}</span>
          </span>
        );
      case 'headroom':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D97706] whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{t.statusHeadroom}</span>
          </span>
        );
      case 'offset':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#059669] whitespace-nowrap">
            <ArrowRightLeft className="w-3.5 h-3.5 shrink-0" />
            <span>{t.statusOffset}</span>
          </span>
        );
      case 'carryforward':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D97706] whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{t.statusCarryforward}</span>
          </span>
        );
      case 'applied':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF] whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{t.statusApplied}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap">
            <Minus className="w-3.5 h-3.5 shrink-0" />
            <span>{t.statusNeutral}</span>
          </span>
        );
    }
  };

  return (
    <section id="thresholds" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900 font-display">{t.tableTitle}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.tableSubtitle}</p>
        </div>

        {/* Search input (hidden in print) */}
        <div className="relative w-full md:w-56 print:hidden">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="w-full ps-8 pe-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Interactive segmented filter tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit mb-4 print:hidden">
        {(
          [
            ['all', t.filterAll],
            ['werbungskosten', t.filterWerb],
            ['capital', t.filterCapital],
            ['altersvorsorge', t.filterAlters],
          ] as Array<[CategoryFilter, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === key
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredRows.length === 0 ? (
        <div className="py-8 text-center border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-3">{t.emptyTableMsg}</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setSearch('');
            }}
            className="px-3 py-1.5 text-xs font-medium text-[#1E40AF] border border-[#1E40AF]/30 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            {t.clearFilters}
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pe-3 text-start font-medium">{t.colItem}</th>
                <th className="py-2.5 px-3 text-end font-medium">{t.colThreshold}</th>
                <th className="py-2.5 px-3 text-end font-medium">{t.colBefore}</th>
                <th className="py-2.5 px-3 text-end font-medium">{t.colAfter}</th>
                <th className="py-2.5 px-3 text-start font-medium">{t.colStatus}</th>
                <th className="py-2.5 ps-3 text-end font-medium">{t.colTaxEffect}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-2.5 pe-3 text-slate-800 font-medium">
                    {labelMap[row.labelKey] ?? row.labelKey}
                  </td>
                  <td className="py-2.5 px-3 text-end font-mono tabular-nums text-slate-500">
                    {row.thresholdEur !== null ? formatEur(row.thresholdEur) : '—'}
                  </td>
                  <td className="py-2.5 px-3 text-end font-mono tabular-nums text-slate-600">
                    {formatEur(row.beforeEur)}
                  </td>
                  <td className="py-2.5 px-3 text-end font-mono tabular-nums text-slate-900">
                    {formatEur(row.afterEur)}
                  </td>
                  <td className="py-2.5 px-3">{renderStatus(row.status)}</td>
                  <td
                    className={`py-2.5 ps-3 text-end font-mono tabular-nums ${
                      row.taxEffectEur > 0.5 ? 'text-[#059669] font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {row.taxEffectEur > 0 ? `+${formatEur(row.taxEffectEur)}` : formatEur(row.taxEffectEur)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
