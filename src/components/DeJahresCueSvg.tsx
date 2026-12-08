import React from 'react';
import { TranslationBundle } from '../i18n';

interface DeJahresCueSvgProps {
  t: TranslationBundle;
}

export const DeJahresCueSvg: React.FC<DeJahresCueSvgProps> = ({ t }) => {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900 font-display">
          {t.svgDiagramTitle}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">{t.svgDiagramSubtitle}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 210"
          className="w-full min-w-[620px] h-auto select-none"
          role="img"
          aria-label={t.svgDiagramTitle}
        >
          <defs>
            <marker
              id="de-arrow-indigo"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
            <marker
              id="de-arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>

          {/* Background subtle timeline rule */}
          <line x1="28" y1="105" x2="852" y2="105" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

          {/* Node 1: Werbungskosten */}
          <rect x="20" y="24" width="220" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="34" y="45" fill="#1E40AF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {t.svgStep1Title}
          </text>
          <text x="34" y="63" fill="#475569" fontSize="11" fontFamily="DM Sans, sans-serif">
            {t.svgStep1Sub}
          </text>

          {/* Node 2: Verlustverrechnung */}
          <rect x="20" y="84" width="220" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="34" y="105" fill="#D97706" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {t.svgStep2Title}
          </text>
          <text x="34" y="123" fill="#475569" fontSize="11" fontFamily="DM Sans, sans-serif">
            {t.svgStep2Sub}
          </text>

          {/* Node 3: Altersvorsorge */}
          <rect x="20" y="144" width="220" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="34" y="165" fill="#059669" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {t.svgStep3Title}
          </text>
          <text x="34" y="183" fill="#475569" fontSize="11" fontFamily="DM Sans, sans-serif">
            {t.svgStep3Sub}
          </text>

          {/* Routing paths to Bank Cut-Off Gate */}
          <path d="M 240 49 C 310 49, 310 105, 365 105" fill="none" stroke="#1E40AF" strokeWidth="1.5" markerEnd="url(#de-arrow-indigo)" />
          <path d="M 240 109 L 365 109" fill="none" stroke="#1E40AF" strokeWidth="1.5" markerEnd="url(#de-arrow-indigo)" />
          <path d="M 240 169 C 310 169, 310 113, 365 113" fill="none" stroke="#1E40AF" strokeWidth="1.5" markerEnd="url(#de-arrow-indigo)" />

          {/* Bank Cut-Off Gate */}
          <rect x="372" y="54" width="188" height="106" rx="10" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.5" />
          <text x="466" y="84" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            DEC 31 · § 11 EStG
          </text>
          <text x="466" y="104" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            BANK CUT-OFF GATE
          </text>
          <line x1="396" y1="118" x2="536" y2="118" stroke="#E2E8F0" strokeWidth="1" />
          <text x="466" y="138" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            Pauschbetrag · Töpfe · Top-Up
          </text>

          {/* Arrow to Outcome */}
          <path d="M 560 107 L 628 107" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#de-arrow-emerald)" />

          {/* Outcome Node */}
          <rect x="636" y="58" width="224" height="98" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="748" y="92" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {t.svgOutcomeTitle}
          </text>
          <text x="748" y="114" textAnchor="middle" fill="#047857" fontSize="11.5" fontFamily="DM Sans, sans-serif">
            {t.svgOutcomeSub}
          </text>
          <text x="748" y="136" textAnchor="middle" fill="#065F46" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            CSV · JSON · A4 PRINT
          </text>
        </svg>
      </div>
    </section>
  );
};
