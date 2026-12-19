import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationBundle } from '../i18n';

import { CatalogAndTrustCopy } from '../i18n/catalogAndTrust';

interface SeoEditorialAndFaqProps {
  t: TranslationBundle;
  copy: CatalogAndTrustCopy;
}

export const SeoEditorialAndFaq: React.FC<SeoEditorialAndFaqProps> = ({ t, copy }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id="guide" className="space-y-8">
      {/* Editorial SEO Guide (hidden on A4 print) */}
      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 print:hidden">
        <div className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900 font-display text-balance">
            {t.seoH2_1}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-4xl">
            {t.seoP1_1}
          </p>
          <h3 className="text-base font-semibold text-slate-800 font-display pt-2">
            {t.seoH3_1a}
          </h3>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-4xl">
            {t.seoP1_2}
          </p>
        </div>

        <hr className="border-slate-100" />

        {/* Step-by-step walkthrough */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-display text-balance">
            {copy.guideStepsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {copy.guideSteps.map((step) => (
              <div key={step.title} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 font-display mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">{step.body}</p>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-slate-100" />

        <div className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900 font-display text-balance">
            {t.seoH2_2}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-4xl">
            {t.seoP2_1}
          </p>
          <h3 className="text-base font-semibold text-slate-800 font-display pt-2">
            {t.seoH3_2a}
          </h3>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-4xl">
            {t.seoP2_2}
          </p>
        </div>

        <hr className="border-slate-100" />

        {/* Practical Concrete Examples */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 font-display text-balance">
            {copy.guideExamplesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {copy.guideExamples.map((ex) => (
              <div key={ex.title} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-slate-900 font-display mb-1.5">
                  {ex.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">{ex.body}</p>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-slate-100" />

        <div className="space-y-2.5">
          <h2 className="text-xl font-bold text-slate-900 font-display text-balance">
            {t.seoH2_3}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-4xl">
            {t.seoP3_1}
          </p>
          <h3 className="text-base font-semibold text-slate-800 font-display pt-2">
            {t.seoH3_3a}
          </h3>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 max-w-4xl">
            {t.seoP3_2}
          </p>
        </div>
      </article>

      {/* Interactive FAQ Accordion (hidden on A4 print) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print:hidden">
        <h2 className="text-xl font-bold text-slate-900 font-display mb-4">{t.faqTitle}</h2>
        <div className="divide-y divide-slate-100">
          {t.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="py-3.5 first:pt-1 last:pb-1">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 text-sm sm:text-[15px] font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 max-w-4xl">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparent Disclaimer (visible both on screen and in clean A4 print) */}
      <section className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
        <h2 className="text-xs font-semibold text-slate-700 mb-1.5 font-display">
          {t.disclaimerTitle}
        </h2>
        <p className="text-xs leading-relaxed text-slate-600">{t.disclaimerBody}</p>
      </section>
    </div>
  );
};
