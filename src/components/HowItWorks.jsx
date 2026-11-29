import React, { useState } from 'react';

// Band 4: How It Works — Additive Stacking Stepper
export default function HowItWorks() {
  // Step 01 expanded by default
  const [openSteps, setOpenSteps] = useState([0]);

  const steps = [
    {
      idx: 0,
      num: '01',
      heading: 'Describe Anonymously',
      body: 'Type or speak your situation. The live PII scrubber automatically removes phone numbers, Aadhaar IDs, and email addresses before anything is processed. No personal data leaves your browser.',
      detail: 'Uses Web Speech API (en-IN / hi-IN) · Client-side regex PII scrubber · Zero server storage',
    },
    {
      idx: 1,
      num: '02',
      heading: 'Grounded Law Match',
      body: 'Your issue is matched against a local verified legal knowledge base of 20+ Indian statutes — Constitution Articles 14, 19, 21, 22; BNSS 2023; UGC Regulations; POSH Act; RTI Act — with verbatim gazette text.',
      detail: 'Zero-hallucination · Parliamentary Gazette verbatim · Offline-capable citation drawer',
    },
    {
      idx: 2,
      num: '03',
      heading: 'Authority & Evidence',
      body: 'You receive a prioritised list of the exact authorities with legal jurisdiction in your case — from campus Anti-Ragging Committees to State Police Complaints Authorities to CPGRAMS — plus an evidence checklist.',
      detail: 'Jurisdiction-aware authorities · D.K. Basu safeguards · Admissible evidence portfolio',
    },
    {
      idx: 3,
      num: '04',
      heading: 'Ready Complaint & RTI',
      body: 'Generate a city-specific formal Complaint (Zero FIR under BNSS Sec. 173) or RTI Act 2005 follow-up application addressed to the exact competent authority. Copy or print-to-PDF in one click.',
      detail: 'CPGRAMS · UGC e-Samadhan · Cybercrime Portal · NALSA Free Legal Aid',
    },
  ];

  const toggleStep = (stepIdx) => {
    setOpenSteps((prev) => {
      if (prev.includes(stepIdx)) {
        // Collapse if already open
        return prev.filter((i) => i !== stepIdx);
      } else {
        // Expand and stack in sequential order (01 -> 02 -> 03 -> 04)
        return [...prev, stepIdx].sort((a, b) => a - b);
      }
    });
  };

  return (
    <section className="bg-[#F3EFE8] border-b border-[#DFD9CE]">
      <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">

        {/* Section header */}
        <div className="mb-8">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-2">
            Process Walkthrough
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111827]">
            From incident to action — four clear steps
          </h2>
          <p className="text-xs text-[#6B7280] mt-1">
            Click any step to reveal its breakdown below. Steps stack additively.
          </p>
        </div>

        {/* ── STEP TABS (TOP ROW) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {steps.map((s) => {
            const isOpen = openSteps.includes(s.idx);
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => toggleStep(s.idx)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isOpen
                    ? 'bg-white border-[#1B365D] shadow-sm ring-1 ring-[#1B365D]'
                    : 'bg-[#FAF8F5] hover:bg-white border-[#DFD9CE]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`font-mono text-xs font-bold ${isOpen ? 'text-[#1B365D]' : 'text-[#9CA3AF]'}`}>
                    Step {s.num}
                  </span>
                  <div className={`w-2.5 h-2.5 rounded-full transition-colors ${isOpen ? 'bg-[#1B365D]' : 'bg-[#DFD9CE]'}`} />
                </div>
                <div className={`font-editorial text-sm font-bold leading-snug flex items-center justify-between ${isOpen ? 'text-[#111827]' : 'text-[#4B5563]'}`}>
                  <span>{s.heading}</span>
                  <span className="text-xs font-mono opacity-60">{isOpen ? '▼' : '►'}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── ACTIVE STEP PANELS (STACKED ADDITIVELY BELOW IN NUMERICAL ORDER) ── */}
        <div className="space-y-4">
          {steps.map((s) => {
            if (!openSteps.includes(s.idx)) return null;

            return (
              <div
                key={s.num}
                className="bg-white border border-[#DFD9CE] rounded-xl p-6 sm:p-8 space-y-3 shadow-xs animate-fadeIn"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-3xl sm:text-4xl font-bold text-[#1B365D]">
                      {s.num}
                    </span>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                      {s.heading}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStep(s.idx)}
                    className="text-xs font-mono text-[#9CA3AF] hover:text-[#1B365D] transition-colors cursor-pointer"
                  >
                    Collapse step ↑
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#374151] leading-relaxed max-w-3xl">
                  {s.body}
                </p>

                <div className="pt-3 border-t border-[#DFD9CE] text-[11px] font-mono text-[#6B7280]">
                  {s.detail}
                </div>
              </div>
            );
          })}

          {openSteps.length === 0 && (
            <div className="p-6 text-center text-xs font-mono text-[#9CA3AF] border border-dashed border-[#DFD9CE] rounded-xl bg-[#FAF8F5]">
              All steps collapsed. Click any step above to inspect details.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
