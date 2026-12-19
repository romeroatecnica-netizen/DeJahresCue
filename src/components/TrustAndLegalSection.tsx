import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { CatalogAndTrustCopy } from '../i18n/catalogAndTrust';
import { CONTACT_EMAIL, PRIVACY_URL } from '../utils/seoConfig';

interface TrustAndLegalSectionProps {
  copy: CatalogAndTrustCopy;
}

export const TrustAndLegalSection: React.FC<TrustAndLegalSectionProps> = ({ copy }) => {
  return (
    <section className="space-y-5 print:hidden">
      {/* About Us / bastelar.com */}
      <article
        id="about-us"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-3"
      >
        <p className="text-xs font-medium text-slate-500">{copy.trustKicker}</p>
        <h2 className="text-lg font-bold text-slate-900 font-display">{copy.aboutTitle}</h2>
        <p className="text-sm leading-relaxed text-slate-600 max-w-4xl">{copy.aboutP1}</p>
        <p className="text-sm leading-relaxed text-slate-600 max-w-4xl">{copy.aboutP2}</p>
        <p className="text-sm leading-relaxed text-slate-600 max-w-4xl">{copy.aboutP3}</p>
      </article>

      {/* Clean Legal & Privacy Grid visible in initial DOM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article
          id="privacy-policy"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
        >
          <h3 className="text-sm font-semibold text-slate-900 font-display">{copy.privacyTitle}</h3>
          <p className="text-xs leading-relaxed text-slate-600">{copy.privacyBody}</p>
          <a
            href={PRIVACY_URL}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF] hover:underline pt-1"
          >
            <span>{copy.privacyExternalLabel}</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
        </article>

        <article
          id="cookies-policy"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
        >
          <h3 className="text-sm font-semibold text-slate-900 font-display">{copy.cookiesTitle}</h3>
          <p className="text-xs leading-relaxed text-slate-600">{copy.cookiesBody}</p>
        </article>

        <article
          id="legal-notice"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
        >
          <h3 className="text-sm font-semibold text-slate-900 font-display">{copy.legalTitle}</h3>
          <p className="text-xs leading-relaxed text-slate-600">{copy.legalBody}</p>
        </article>

        <article
          id="contact"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
        >
          <h3 className="text-sm font-semibold text-slate-900 font-display">{copy.contactTitle}</h3>
          <p className="text-xs leading-relaxed text-slate-600">{copy.contactBody}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline pt-1"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>{CONTACT_EMAIL}</span>
          </a>
        </article>
      </div>
    </section>
  );
};
