import React from 'react';
import { Scale, Phone, ExternalLink } from 'lucide-react';

export default function Footer({ isHomePage = false }) {
  const helplines = [
    { title: 'National Emergency', desc: 'Police, Fire, and Medical Services (24x7 Immediate Dispatch)', number: '112', highlight: 'crimson' },
    { title: 'National Cyber Crime Reporting Helpline', desc: 'Financial fraud, online extortion, and cyber harassment reporting', number: '1930', highlight: 'saffron' },
    { title: 'National Anti-Ragging Helpline', desc: 'University Grants Commission (UGC) 24x7 Toll-Free Campus Support', number: '1800-180-5522', highlight: 'navy' },
    { title: 'National Legal Aid Helpline (NALSA)', desc: 'Free legal counseling, representation & DLSA advocate assistance', number: '15100', highlight: 'navy' },
    { title: 'Women Helpline', desc: 'Emergency response for domestic violence, distress, & public safety', number: '181 / 1091', highlight: 'crimson' },
    { title: 'Childline', desc: 'Ministry of Women & Child Development 24-hour child protection', number: '1098', highlight: 'crimson' },
    { title: 'Tele-MANAS', desc: 'National tele-mental health assistance & psychological counseling', number: '14416 / 1800-891-4416', highlight: 'saffron' },
  ];

  const portals = [
    { name: 'CPGRAMS (Prime Minister’s Public Grievance Portal)', url: 'https://pgportal.gov.in', desc: 'Centralized administrative grievance redressal for inaction, delayed public services & corruption.' },
    { name: 'UGC National Anti-Ragging Portal', url: 'https://antiragging.in', desc: 'Mandatory nationwide 24-hour compliance and complaint escalation for higher education campuses.' },
    { name: 'National Cybercrime Reporting Portal', url: 'https://cybercrime.gov.in', desc: 'Official reporting for financial fraud, online extortion, cyberstalking, and identity theft.' },
    { name: 'NALSA Free Legal Services Portal', url: 'https://nalsa.gov.in', desc: 'Free legal aid advocates and counseling for eligible citizens under Legal Services Authorities Act.' },
  ];

  return (
    <footer className="bg-white border-t border-[#DFD9CE] pt-12 pb-10 text-[#4B5563] text-xs">
      <div className="max-w-6xl mx-auto px-6 space-y-10">

        {/* =========================================================================
            HOMEPAGE ONLY: Sequentially Stacked Full-Width Sections
            ========================================================================= */}
        {isHomePage && (
          <div className="space-y-12 pb-10 border-b border-[#DFD9CE]">

            {/* Section 1: National Emergency Helplines (Full-Width Hairline Rows) */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#DFD9CE] pb-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#B91C1C]" />
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[#111827]">
                    National Emergency Helplines
                  </h3>
                </div>
                <span className="text-xs text-[#6B7280]">
                  24x7 Toll-Free Indian Emergency Numbers
                </span>
              </div>

              {/* Full-width horizontal hairline rows */}
              <div className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
                {helplines.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 hover:bg-[#FAF8F5]/80 transition-colors"
                  >
                    <span className="text-xs font-semibold text-[#111827] sm:w-1/3">
                      {item.title}
                    </span>
                    <span className="text-xs text-[#4B5563] sm:flex-1">
                      {item.desc}
                    </span>
                    <span className={`font-mono text-xs sm:text-sm font-bold sm:text-right shrink-0 ${
                      item.highlight === 'crimson'
                        ? 'text-[#B91C1C]'
                        : item.highlight === 'saffron'
                          ? 'text-[#C2592B]'
                          : 'text-[#1B365D]'
                    }`}>
                      {item.number}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Verified Official Redressal Portals (Full-Width Hairline Rows) */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#DFD9CE] pb-3">
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-[#1B365D]" />
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[#111827]">
                    Verified Official Redressal Portals
                  </h3>
                </div>
                <span className="text-xs text-[#6B7280]">
                  Direct Statutory Portals for Filing Complaints & Grievances
                </span>
              </div>

              {/* Full-width horizontal hairline rows */}
              <div className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
                {portals.map((portal, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 hover:bg-[#FAF8F5]/80 transition-colors group"
                  >
                    <div className="sm:flex-1">
                      <span className="font-semibold text-xs text-[#111827] group-hover:text-[#1B365D] transition-colors">
                        {portal.name}
                      </span>
                      <p className="text-[11px] text-[#4B5563] mt-0.5 leading-relaxed">
                        {portal.desc}
                      </p>
                    </div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B365D] hover:text-[#C2592B] group-hover:underline shrink-0"
                    >
                      <span>Visit Portal</span>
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
              <h4 className="font-editorial text-sm font-bold text-[#111827]">
                Legal Disclaimer
              </h4>
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed max-w-4xl">
              RIGHTS QUEST is an educational civic literacy platform. It provides structured guidance based on Indian constitutional and statutory provisions. It does not constitute formal legal counsel. Formal advocacy representation requires a licensed advocate or the District Legal Services Authority (DLSA).
            </p>
          </div>

          <div className="border-t border-[#DFD9CE] pt-6 text-[11px] text-[#6B7280]">
            <p>© 2026 RIGHTS QUEST • Constitutional & Legal Awareness</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
