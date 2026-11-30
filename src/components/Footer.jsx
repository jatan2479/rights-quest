import React from 'react';
import { Scale, Phone, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ isHomePage = false }) {
  const { t } = useLanguage();
  const helplines = t.helplinesList || [];
  const portals = t.portalsList || [];

  return (
    <footer className="bg-white border-t border-[#E5DFD5] pt-12 pb-10 text-[#1F2937] text-sm">
      <div className="max-w-6xl mx-auto px-6 space-y-10">

        {/* =========================================================================
            HOMEPAGE ONLY: Sequentially Stacked Full-Width Sections
            ========================================================================= */}
        {isHomePage && (
          <div className="space-y-12 pb-10 border-b border-[#E5DFD5]">

            {/* Section 1: National Emergency Helplines (Full-Width Hairline Rows) */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#E5DFD5] pb-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#B91C1C]" />
                  <h3 className="font-editorial text-lg font-bold text-[#111827]">
                    {t.helplinesHeading}
                  </h3>
                </div>
                <span className="text-xs text-[#6B7280]">
                  {t.helplinesSub}
                </span>
              </div>

              {/* Full-width horizontal hairline rows */}
              <div className="divide-y divide-[#E5DFD5] border-b border-[#E5DFD5]">
                {helplines.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 px-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-4 hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="text-[15px] font-semibold text-[#111827] sm:w-1/3">
                      {item.title}
                    </span>
                    <span className="text-sm text-[#4B5563] sm:flex-1">
                      {item.desc}
                    </span>
                    <span
                      className={`font-sans text-sm sm:text-[15px] font-bold tabular-nums sm:text-right shrink-0 ${
                        item.highlight === 'crimson'
                          ? 'text-[#B91C1C]'
                          : item.highlight === 'saffron'
                            ? 'text-[#C2592B]'
                            : 'text-[#1B365D]'
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Verified Official Redressal Portals (Full-Width Hairline Rows) */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#E5DFD5] pb-3">
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-[#1B365D]" />
                  <h3 className="font-editorial text-lg font-bold text-[#111827]">
                    {t.portalsHeading}
                  </h3>
                </div>
                <span className="text-xs text-[#6B7280]">
                  {t.portalsSub}
                </span>
              </div>

              {/* Full-width horizontal hairline rows */}
              <div className="divide-y divide-[#E5DFD5] border-b border-[#E5DFD5]">
                {portals.map((portal, idx) => (
                  <div
                    key={idx}
                    className="py-4 px-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 sm:gap-4 hover:bg-[#FAF8F5] transition-colors group"
                  >
                    <div className="sm:flex-1">
                      <span className="font-semibold text-[15px] text-[#111827] group-hover:text-[#1B365D] transition-colors">
                        {portal.name}
                      </span>
                      <p className="text-sm text-[#4B5563] mt-0.5 leading-relaxed">
                        {portal.desc}
                      </p>
                    </div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:text-[#C2592B] group-hover:underline shrink-0"
                    >
                      <span>{t.visitPortal}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* =========================================================================
            BOTTOM LEGAL DISCLAIMER & COPYRIGHT LINE (Present on All Views)
            ========================================================================= */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#1B365D]" />
              <h4 className="font-editorial text-base font-bold text-[#111827]">
                {t.disclaimerHeading}
              </h4>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed max-w-4xl">
              {t.disclaimerText}
            </p>
          </div>

          <div className="border-t border-[#E5DFD5] pt-6 text-xs text-[#6B7280]">
            <p>{t.copyright}</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
