import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Band 4: How It Works — Additive Stacking Stepper
export default function HowItWorks() {
  const { t } = useLanguage();
  const [openSteps, setOpenSteps] = useState([0]);
  const steps = t.stepperSteps || [];

  const toggleStep = (stepIdx) => {
    setOpenSteps((prev) => {
      if (prev.includes(stepIdx)) {
        return prev.filter((i) => i !== stepIdx);
      } else {
        return [...prev, stepIdx].sort((a, b) => a - b);
      }
    });
  };

  return (
    <section className="bg-[#FAF8F5] border-b border-[#E5DFD5]">
      <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">

        {/* Section header */}
        <div className="mb-8">
          <span className="text-xs font-semibold text-[#C2592B] block mb-2">
            {t.stepperTag}
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111827]">
            {t.stepperHeading}
          </h2>
          <p className="text-[15px] text-[#4B5563] mt-1.5 max-w-2xl leading-relaxed">
            {t.stepperSub}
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
                    : 'bg-white/80 hover:bg-white border-[#E5DFD5]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-semibold ${isOpen ? 'text-[#1B365D]' : 'text-[#6B7280]'}`}>
                    {s.num}
                  </span>
                  <div className={`w-2 h-2 rounded-full transition-colors ${isOpen ? 'bg-[#1B365D]' : 'bg-[#D6CFC2]'}`} />
                </div>
                <div className={`font-editorial text-[15px] font-bold leading-snug flex items-center justify-between gap-2 ${isOpen ? 'text-[#111827]' : 'text-[#374151]'}`}>
                  <span>{s.heading}</span>
                  <span className="text-xs opacity-60">{isOpen ? '▼' : '►'}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── ACTIVE STEP PANELS ── */}
        <div className="space-y-4">
          {steps.map((s) => {
            if (!openSteps.includes(s.idx)) return null;

            return (
              <div
                key={s.num}
                className="bg-white border border-[#E5DFD5] rounded-xl p-6 sm:p-8 space-y-3 shadow-xs animate-fadeIn"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-2xl sm:text-3xl font-bold text-[#1B365D] tabular-nums">
                      {s.num}
                    </span>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                      {s.heading}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStep(s.idx)}
                    className="text-xs font-semibold text-[#6B7280] hover:text-[#1B365D] transition-colors cursor-pointer"
                  >
                    {t.stepperCollapse} ↑
                  </button>
                </div>

                <p className="text-[15px] sm:text-[16px] text-[#1F2937] leading-relaxed max-w-3xl">
                  {s.body}
                </p>

                <div className="pt-3 border-t border-[#E5DFD5] text-xs text-[#4B5563]">
                  {s.detail}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
