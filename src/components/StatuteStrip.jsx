import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';

// Band 2: Full-bleed Constitutional Navy Statute Strip
// Statutes are clickable; parent passes onOpenCitation handler
export default function StatuteStrip({ onOpenCitation }) {
  const statutes = [
    { id: 'art-14',    label: 'Article 14',              note: 'Equality before law' },
    { id: 'art-19',   label: 'Article 19',              note: 'Freedom of expression' },
    { id: 'art-21',   label: 'Article 21',              note: 'Right to life & dignity' },
    { id: 'bnss-173', label: 'BNSS Sec. 173',           note: 'Zero FIR — file at any station' },
    { id: 'ugc-reg-7',label: 'UGC Anti-Ragging 2009',  note: 'Reg. 7 — institutional duty' },
    { id: 'posh-sec-4',label: 'POSH Act 2013',         note: 'Sec. 4 — Internal Complaints Committee' },
    { id: 'rti-sec-6', label: 'RTI Act 2005',           note: 'Sec. 6(1) — right to information' },
    { id: 'art-22',   label: 'Article 22',              note: 'Protection against arbitrary detention' },
    { id: 'bnss-35',  label: 'BNSS Sec. 35/36',         note: 'Arrest safeguards — D.K. Basu' },
  ];

  return (
    <section className="bg-[#1B365D] border-b border-[#132845]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5">

        {/* Label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#8BAFD4] font-semibold shrink-0">
            Verified Statutes — click to read the exact provision
          </span>
          <div className="flex-1 border-t border-[#2A4D7A]" />
        </div>

        {/* Statute pills — horizontal scrolling row */}
        <div className="flex flex-wrap gap-x-0 gap-y-0 overflow-x-auto">
          {statutes.map((s, idx) => (
            <React.Fragment key={s.id}>
              <button
                type="button"
                onClick={() => onOpenCitation && onOpenCitation(s.id)}
                className="group flex flex-col items-start px-5 py-2.5 hover:bg-[#132845] transition-colors text-left"
              >
                <span className="font-mono text-xs font-bold text-white group-hover:text-[#C2592B] transition-colors">
                  {s.label}
                </span>
                <span className="text-[10px] text-[#8BAFD4] mt-0.5 group-hover:text-[#A8C4E0] transition-colors whitespace-nowrap">
                  {s.note}
                </span>
              </button>
              {idx < statutes.length - 1 && (
                <div className="w-px self-stretch bg-[#2A4D7A] my-1" />
              )}
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}
