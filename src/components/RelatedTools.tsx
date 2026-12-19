import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CatalogAndTrustCopy } from '../i18n/catalogAndTrust';
import { RELATED_TOOLS } from '../utils/seoConfig';

interface RelatedToolsProps {
  copy: CatalogAndTrustCopy;
}

export const RelatedTools: React.FC<RelatedToolsProps> = ({ copy }) => {
  return (
    <section
      aria-labelledby="related-tools-heading"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 print:hidden"
    >
      <div className="mb-5">
        <h2
          id="related-tools-heading"
          className="text-lg font-bold text-slate-900 font-display"
        >
          {copy.relatedTitle}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">{copy.relatedSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {RELATED_TOOLS.map((tool) => (
          <a
            key={tool.id}
            href={tool.url}
            className="group flex flex-col justify-between p-4 bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-[#1E40AF] rounded-xl transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF] font-display transition-colors">
                  {tool.name}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1E40AF] shrink-0 transition-colors" />
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {copy[tool.descKey]}
              </p>
            </div>
            <span className="mt-3 text-xs font-medium text-[#1E40AF] inline-flex items-center gap-1">
              {copy.openToolLabel}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};
