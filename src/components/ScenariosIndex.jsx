import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Band 5: Common Scenarios — Clean Numbered Editorial Index List
const SCENARIOS = [
  {
    num: '01',
    title: 'College Ragging & Hostel Harassment',
    law: 'UGC Anti-Ragging Regulations 2009 — Reg. 3, 7',
    authority: 'College Anti-Ragging Committee · UGC National Helpline 1800-180-5522',
    categoryId: 'college_ragging',
  },
  {
    num: '02',
    title: 'Police Station Refusing to Register FIR',
    law: 'BNSS 2023 Sec. 173 — Zero FIR · Article 21',
    authority: 'Superintendent of Police · State Police Complaints Authority',
    categoryId: 'police_misconduct',
  },
  {
    num: '03',
    title: 'College Withholding Admit Card or Marksheet',
    law: 'UGC Grievance Redressal Regulations 2023 · Article 21A',
    authority: 'Student Grievance Redressal Committee · University Ombudsperson',
    categoryId: 'college_staff_misuse',
  },
  {
    num: '04',
    title: 'Government Official Demanding Bribe / Inaction',
    law: 'Prevention of Corruption Act 1988 · RTI Act 2005 Sec. 6(1)',
    authority: 'State Lokayukta · Central Vigilance Commission · CPGRAMS',
    categoryId: 'govt_misconduct',
  },
  {
    num: '05',
    title: 'Workplace Sexual Harassment (POSH)',
    law: 'POSH Act 2013 Sec. 4, 9, 12 · Article 21 (Vishaka Guidelines)',
    authority: 'Internal Complaints Committee (ICC) · National Commission for Women',
    categoryId: 'workplace_bullying',
  },
  {
    num: '06',
    title: 'Discrimination Based on Caste, Religion, or Gender',
    law: 'Articles 14, 15, 17 · SC/ST (Prevention of Atrocities) Act',
    authority: 'National Commission for SC/ST · Equal Opportunity Cell · District Magistrate',
    categoryId: 'discrimination',
  },
  {
    num: '07',
    title: 'Online Harassment, Cyberstalking & Extortion',
    law: 'IT Act 2000 Sec. 66C, 66E, 67 · BNS Sec. 351',
    authority: 'National Cybercrime Portal (1930) · cybercrime.gov.in',
    categoryId: 'threats_intimidation',
  },
  {
    num: '08',
    title: 'Unlawful Detention or Arrest Without Warrant',
    law: 'BNSS 2023 Sec. 35/36 · Articles 21, 22 · D.K. Basu Guidelines',
    authority: 'State Human Rights Commission (SHRC) · High Court (Habeas Corpus)',
    categoryId: 'police_misconduct',
  },
  {
    num: '09',
    title: 'Denied Municipal Services — Ration, Water, Sanitation',
    law: 'National Food Security Act 2013 · Consumer Protection Act 2019',
    authority: 'District Magistrate · Municipal Commissioner · District Consumer Commission',
    categoryId: 'public_service_issues',
  },
];

export default function ScenariosIndex({ onLaunchScenario }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section className="bg-[#FAF8F5] border-b border-[#DFD9CE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">

        {/* Section header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#DFD9CE] pb-8">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-semibold block mb-3">
              Common Real-World Scenarios
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111827]">
              Which situation matches yours?
            </h2>
          </div>
          <p className="text-sm text-[#6B7280] max-w-xs text-right hidden sm:block">
            Hover to see the governing law. Click to launch direct guidance.
          </p>
        </div>

        {/* Numbered editorial index list */}
        <div>
          {SCENARIOS.map((s, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => onLaunchScenario && onLaunchScenario(s.categoryId)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`w-full text-left border-b border-[#DFD9CE] transition-all duration-200 group ${
                  isHovered ? 'bg-[#1B365D]' : 'bg-transparent hover:bg-[#F3EFE8]'
                }`}
              >
                <div className="flex items-center gap-6 py-4 px-2 sm:px-4">

                  {/* Row number */}
                  <span className={`font-mono text-sm font-bold w-8 shrink-0 transition-colors ${
                    isHovered ? 'text-[#8BAFD4]' : 'text-[#C4BAB0]'
                  }`}>
                    {s.num}
                  </span>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <span className={`font-editorial text-sm sm:text-base font-bold transition-colors block ${
                      isHovered ? 'text-white' : 'text-[#111827]'
                    }`}>
                      {s.title}
                    </span>

                    {/* Governing law — reveals on hover */}
                    <span className={`font-mono text-[10px] transition-all duration-200 block mt-0.5 ${
                      isHovered ? 'text-[#8BAFD4] opacity-100 max-h-10' : 'text-transparent opacity-0 max-h-0 overflow-hidden'
                    }`}>
                      {s.law}
                    </span>
                  </div>

                  {/* Authority — hidden on mobile, visible md+ */}
                  <span className={`hidden md:block text-xs font-mono flex-shrink-0 max-w-xs text-right transition-colors ${
                    isHovered ? 'text-[#A8C4E0]' : 'text-[#9CA3AF]'
                  }`}>
                    {isHovered ? s.authority : s.law.split('·')[0].trim()}
                  </span>

                  {/* Arrow */}
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                    isHovered ? 'text-[#C2592B] translate-x-0.5' : 'text-[#DFD9CE]'
                  }`} />

                </div>
              </button>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-8 text-xs font-mono text-[#9CA3AF]">
          All guidance is educational — grounded in verified Indian statute text. Not a substitute for qualified legal advice.
        </div>

      </div>
    </section>
  );
}
