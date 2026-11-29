import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  INDIAN_JURISDICTIONS,
  generateJurisdictionDocuments
} from '../../utils/documentGenerator';
import CharacterPortrait from './CharacterPortrait';
import {
  Trophy,
  FileText,
  Printer,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  FolderCheck,
  MapPin,
  BookOpen
} from 'lucide-react';

/**
 * Stage 5: Victory Summary, Collected Evidence Audit & 1-Click Pre-Filled PDF Generator
 * Fits cleanly inside the full-screen Theater Viewport with internal scrollability so nothing is ever cut off.
 */
export default function Stage5Roadmap({
  scenario,
  caseStrength = 95,
  collectedEvidence = [],
  chosenAuthority = '',
  onRestart,
  onSwitchToModeA,
  onOpenDrawer
}) {
  const { stage5, protagonist } = scenario;
  const [selectedJurisdiction, setSelectedJurisdiction] = useState(INDIAN_JURISDICTIONS[0]);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [activeDocTab, setActiveDocTab] = useState('complaint');
  const [copiedTab, setCopiedTab] = useState(null);

  useEffect(() => {
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.55 }
      });
    } catch {
      // safe no-op if canvas confetti fails in headless browser
    }
  }, []);

  const { refCode, complaintDraft, rtiDraft } = generateJurisdictionDocuments({
    categoryTitle: stage5.categoryTitle || scenario.title,
    incidentText:
      scenario.customSituationText ||
      `${scenario.title} — ${scenario.subtitle}. Escalation Authority: ${chosenAuthority || 'Competent Statutory Authority'}.`,
    jurisdiction: selectedJurisdiction,
    complainantName: `[${protagonist.name} / Citizen Complainant]`,
    statutes: scenario.statutesSummary
  });

  const handleCopy = (text, tabName) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(tabName);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const handlePrintPdf = () => {
    setShowPdfPreview(true);
    setTimeout(() => {
      window.print();
    }, 120);
  };

  return (
    <div className="relative w-full h-full flex-1 overflow-y-auto bg-gradient-to-b from-[#1D2538] via-[#242F46] to-[#1E273B] px-4 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto space-y-6 pb-8">
        {/* TOP VICTORY HERO BANNER */}
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-[#FAF8F5] border-2 border-[#1B365D] rounded-2xl p-5 sm:p-7 shadow-2xl text-[#111827] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="hidden sm:block shrink-0 -mb-5 overflow-hidden h-36 w-32">
              <div className="scale-[0.52] origin-top-left -mt-2 -ml-4">
                <CharacterPortrait
                  variant={protagonist.variant}
                  side="left"
                  mood="triumphant"
                  isSpeaking={true}
                  shieldActive={true}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#065F46] text-[11px] font-mono font-bold uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Quest Completed • Reference {refCode}</span>
              </div>

              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                Case Compiled & Constitutional Safeguards Armed
              </h2>

              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed max-w-xl">
                {scenario.customSituationText
                  ? `Custom scenario parsed & compiled cleanly. Your evidence checklist, verified laws, and pre-filled complaint/RTI drafts are ready below.`
                  : `You uncovered admissible facts, deflected unlawful pressure using Indian statutes, avoided evidentiary traps, and locked your escalation path.`}
              </p>
            </div>
          </div>

          {/* Score Badge + 1-Click PDF Trigger */}
          <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-3 shrink-0 w-full md:w-auto">
            <div className="px-4 py-2.5 rounded-xl bg-[#EBF2FA] border border-[#B8CEE8] flex items-center justify-between md:justify-end gap-4">
              <div className="text-left md:text-right">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B7280] block">
                  Final Case Strength
                </span>
                <span className="font-editorial text-2xl font-bold text-[#1B365D]">
                  {caseStrength}%
                </span>
              </div>
              <ShieldCheck className="w-8 h-8 text-[#10B981]" />
            </div>

            <button
              type="button"
              onClick={() => setShowPdfPreview(true)}
              className="px-5 py-3 rounded-xl bg-[#C2592B] hover:bg-[#a3461e] text-white text-xs sm:text-sm font-bold tracking-wide shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Generate Pre-Filled Complaint & RTI PDF</span>
            </button>
          </div>
        </motion.div>

        {/* MIDDLE TWO-COLUMN SUMMARY: ROADMAP STEPS + COLLECTED EVIDENCE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Action Roadmap (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#E2DDD5] rounded-2xl p-5 sm:p-6 shadow-xl text-[#111827] space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3">
              <h3 className="font-editorial text-base sm:text-lg font-bold text-[#111827]">
                4-Step Execution Action Roadmap
              </h3>
              <span className="text-[10px] font-mono font-bold uppercase text-[#C2592B]">
                {chosenAuthority || 'Priority Statutory Channels'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(stage5.roadmapSteps || []).map((step, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-white border border-[#E2DDD5] space-y-1"
                >
                  <span className="text-[10px] font-mono font-bold text-[#C2592B] block">
                    STEP 0{i + 1}
                  </span>
                  <h4 className="text-xs font-bold text-[#1B365D]">{step.title}</h4>
                  <p className="text-[11px] text-[#4B5563] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>

            {/* Verified National Redressal Portals */}
            <div className="pt-2 border-t border-[#E2DDD5]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6B7280] block mb-2">
                Verified Official Redressal Portals & Helplines:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {(stage5.portals || []).map((p, idx) => (
                  <a
                    key={idx}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF2FA] hover:bg-[#dce8f6] border border-[#B8CEE8] text-xs font-semibold text-[#1B365D] transition-colors"
                  >
                    <span>{p.name}</span>
                    {p.phone && <span className="font-mono text-[10px] text-[#C2592B]">({p.phone})</span>}
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Evidence Collected Summary (5 cols) */}
          <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#E2DDD5] rounded-2xl p-5 sm:p-6 shadow-xl text-[#111827] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3 mb-3">
                <h3 className="font-editorial text-base sm:text-lg font-bold flex items-center gap-2">
                  <FolderCheck className="w-4 h-4 text-[#1B365D]" />
                  <span>Collected Evidence ({collectedEvidence.length})</span>
                </h3>
                <span className="text-[10px] font-mono text-[#065F46] bg-[#ECFDF5] border border-[#6EE7B7] px-2 py-0.5 rounded font-bold">
                  BSA Sec. 63 Ready
                </span>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {collectedEvidence.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-white border border-[#E2DDD5] text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#1B365D] leading-snug">
                        {item.title}
                      </span>
                      {item.citationId && onOpenDrawer && (
                        <button
                          type="button"
                          onClick={() => onOpenDrawer(item.citationId)}
                          className="shrink-0 text-[10px] font-mono text-[#C2592B] hover:underline flex items-center gap-0.5"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>Law</span>
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-[#4B5563] line-clamp-2">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2DDD5] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onRestart}
                className="text-xs font-mono font-bold text-[#6B7280] hover:text-[#1B365D] flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Scenario</span>
              </button>

              <button
                type="button"
                onClick={onSwitchToModeA}
                className="text-xs font-bold text-[#1B365D] hover:text-[#C2592B] underline underline-offset-4 cursor-pointer"
              >
                Open Full Reference in Direct Help →
              </button>
            </div>
          </div>
        </div>

        {/* PRE-FILLED COMPLAINT & RTI PDF WORKSPACE */}
        {showPdfPreview && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-2 border-[#1B365D] rounded-2xl p-5 sm:p-7 shadow-2xl text-[#111827] space-y-4"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2DDD5] pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C2592B] block">
                  Jurisdiction-Aware Pre-Filled Statutory Drafts
                </span>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#111827]">
                  Complaint / Zero FIR & RTI Act 2005 Application
                </h3>
              </div>

              {/* City/State Jurisdiction Picker */}
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C2592B] shrink-0" />
                <select
                  value={`${selectedJurisdiction.state}|${selectedJurisdiction.city}`}
                  onChange={(e) => {
                    const [state, city] = e.target.value.split('|');
                    const found = INDIAN_JURISDICTIONS.find(
                      (j) => j.state === state && j.city === city
                    );
                    if (found) setSelectedJurisdiction(found);
                  }}
                  className="bg-[#FAF8F5] border border-[#DFD9CE] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1B365D]"
                >
                  {INDIAN_JURISDICTIONS.map((j, idx) => (
                    <option key={idx} value={`${j.state}|${j.city}`}>
                      {j.city}, {j.state}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Draft Tabs + Copy / Print Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveDocTab('complaint')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                    activeDocTab === 'complaint'
                      ? 'bg-[#1B365D] text-white'
                      : 'bg-[#FAF8F5] text-[#4B5563] border border-[#E2DDD5]'
                  }`}
                >
                  1. Formal Complaint / Zero FIR (BNSS 173)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDocTab('rti')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                    activeDocTab === 'rti'
                      ? 'bg-[#1B365D] text-white'
                      : 'bg-[#FAF8F5] text-[#4B5563] border border-[#E2DDD5]'
                  }`}
                >
                  2. RTI Application (Sec. 6(1))
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(activeDocTab === 'complaint' ? complaintDraft : rtiDraft, activeDocTab)
                  }
                  className="px-3.5 py-2 rounded-lg bg-[#FAF8F5] hover:bg-[#F3EFE8] border border-[#DFD9CE] text-xs font-bold text-[#1B365D] flex items-center gap-1.5"
                >
                  {copiedTab === activeDocTab ? (
                    <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedTab === activeDocTab ? 'Copied!' : 'Copy Text'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="px-4 py-2 rounded-lg bg-[#C2592B] hover:bg-[#a3461e] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
              </div>
            </div>

            <pre className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] text-xs font-mono text-[#111827] whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
              {activeDocTab === 'complaint' ? complaintDraft : rtiDraft}
            </pre>
          </motion.div>
        )}
      </div>
    </div>
  );
}
