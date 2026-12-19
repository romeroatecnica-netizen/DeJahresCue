import React, { useEffect, useState } from 'react';
import { CatalogAndTrustCopy } from '../i18n/catalogAndTrust';

interface ConditionalPrivacyBannerProps {
  copy: CatalogAndTrustCopy;
}

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
  }
}

const CONSENT_STORAGE_KEY = 'dejahrescue_consent_v1';
const HAS_NON_TECHNICAL_TRACKING = false;

export const ConditionalPrivacyBanner: React.FC<ConditionalPrivacyBannerProps> = ({ copy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      // If Google Funding Choices or TCF CMP is present, yield control and never duplicate banners.
      if (typeof window.googlefc !== 'undefined' || typeof window.__tcfapi !== 'undefined') {
        setVisible(false);
        return;
      }

      // No analytics, no ads, no third-party tracking cookies: only strictly technical localStorage is used.
      if (!HAS_NON_TECHNICAL_TRACKING) {
        setVisible(false);
        return;
      }

      try {
        const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!saved) {
          setVisible(true);
        }
      } catch {
        setVisible(true);
      }
    }, 1300);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label={copy.bannerTitle}
      className="fixed bottom-4 inset-x-4 max-w-xl mx-auto z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-4 print:hidden"
    >
      <h2 className="text-sm font-semibold text-slate-900 font-display">{copy.bannerTitle}</h2>
      <p className="text-xs text-slate-600 mt-1">{copy.bannerBody}</p>
      <div className="flex items-center justify-end gap-2 mt-3">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          {copy.bannerReject}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
        >
          {copy.bannerAccept}
        </button>
      </div>
    </div>
  );
};
