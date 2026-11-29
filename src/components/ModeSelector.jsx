import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Check } from 'lucide-react';

// Band 3: Two Ways to Navigate — editorial 2-col split, NOT two cards
export default function ModeSelector({ onSelectMode, onOpenEmergency }) {
  const [hoveredMode, setHoveredMode] = useState(null);

  return (
    <section className="bg-[#FAF8F5] border-b border-[#DFD9CE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">

        {/* Section header — left-aligned, editorial */}
        <div className="mb-12 border-b border-[#DFD9CE] pb-8">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-semibold block mb-3">
            Two Ways to Navigate Your Rights
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111827]">
            Choose your path
          </h2>
        </div>

        {/* Two-column editorial split, divided by a single 1px vertical hairline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

          {/* ── OPTION 01: Direct Help ── */}
          <div
            className={`pr-0 md:pr-16 pb-10 md:pb-0 border-b md:border-b-0 md:border-r border-[#DFD9CE] transition-opacity duration-200 ${hoveredMode === 'mode_b' ? 'opacity-50' : 'opacity-100'}`}
            onMouseEnter={() => setHoveredMode('mode_a')}
            onMouseLeave={() => setHoveredMode(null)}
          >
            {/* Large oversized editorial numeral */}
            <div className="font-mono text-7xl sm:text-8xl font-bold text-[#E8E2DA] leading-none mb-6 select-none">
              01
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-semibold block mb-2">
                  Option A — Practical Reference
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111827] leading-tight">
                  Get Help — What Should<br className="hidden sm:block" /> I Do Next?
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-sm">
                Get direct, structured information about your constitutional rights, the specific laws that may have been violated, the authorities to approach, and a formal complaint letter ready to file — without playing a game.
              </p>

              {/* Typographic bullet list — no checkmark boxes */}
              <ul className="space-y-2.5 text-sm text-[#374151]">
                {[
                  'Structured 4-part legal breakdown',
                  'Jurisdiction-aware Zero FIR complaint draft',
                  'RTI Act 2005 follow-up application',
                  'Clickable statutory citation drawer',
                ].map((item, i) => (
                  <li key={i} className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-[#C2592B] shrink-0 mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Text-arrow link — no button box */}
              <div className="pt-4">
                <button
                  onClick={() => onSelectMode('mode_a')}
                  className="group inline-flex items-center gap-2 font-bold text-[#1B365D] text-sm border-b-2 border-[#1B365D] pb-0.5 hover:border-[#C2592B] hover:text-[#C2592B] transition-colors"
                >
                  Proceed with Direct Mode
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <div className="text-[11px] font-mono text-[#9CA3AF] mt-1.5">Approx. 3 – 5 minutes</div>
              </div>
            </div>
          </div>

          {/* ── OPTION 02: Interactive Quest ── */}
          <div
            className={`pl-0 md:pl-16 pt-10 md:pt-0 transition-opacity duration-200 ${hoveredMode === 'mode_a' ? 'opacity-50' : 'opacity-100'}`}
            onMouseEnter={() => setHoveredMode('mode_b')}
            onMouseLeave={() => setHoveredMode(null)}
          >
            <div className="font-mono text-7xl sm:text-8xl font-bold text-[#E8E2DA] leading-none mb-6 select-none">
              02
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-semibold block mb-2">
                  Option B — Story-Driven Adventure
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111827] leading-tight">
                  Enter The Rights<br className="hidden sm:block" /> Quest
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-sm">
                Turn your situation into an interactive story. Discover your rights through meaningful decisions, explore real consequence scenarios, collect admissible evidence, and complete your complaint roadmap through 5 connected stages.
              </p>

              <ul className="space-y-2.5 text-sm text-[#374151]">
                {[
                  '5 stages: Incident, Rights, Violations, Authority, Complaint',
                  'Wrong-turn consequences with pedagogical rewinds',
                  'Admissible Evidence Portfolio unlocked stage by stage',
                  'Same verified statutes — in story form',
                ].map((item, i) => (
                  <li key={i} className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-[#C2592B] shrink-0 mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <button
                  onClick={() => onSelectMode('mode_b')}
                  className="group inline-flex items-center gap-2 font-bold text-[#1B365D] text-sm border-b-2 border-[#1B365D] pb-0.5 hover:border-[#C2592B] hover:text-[#C2592B] transition-colors"
                >
                  Enter The Rights Quest
                  <ArrowRight className="w-4 h-4 text-[#C2592B] group-hover:translate-x-0.5 transition-transform" />
                </button>
                <div className="text-[11px] font-mono text-[#9CA3AF] mt-1.5">Interactive · 5 stages · ~10 minutes</div>
              </div>
            </div>
          </div>

        </div>

        {/* Emergency notice — inline, no box */}
        <div className="mt-12 pt-6 border-t border-[#DFD9CE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#374151]">
            <strong className="text-[#B91C1C]">In immediate physical danger?</strong>{' '}
            Do not complete forms — call emergency services immediately.
          </p>
          <button
            onClick={onOpenEmergency}
            className="shrink-0 px-5 py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold text-xs rounded transition-colors"
          >
            Emergency Lines: 112 / 1930 / 1091 →
          </button>
        </div>

      </div>
    </section>
  );
}
