import React from 'react';
import { X, Scale, BookOpen, ShieldCheck, ExternalLink, CheckCircle } from 'lucide-react';
import { LEGAL_CITATIONS } from '../data/legalCitations';

export default function LegalDrawer({ isOpen, citationId, onClose }) {
  if (!isOpen || !citationId) return null;

  const citation = LEGAL_CITATIONS[citationId] || Object.values(LEGAL_CITATIONS).find(
    c => c.code.toLowerCase().includes(citationId.toLowerCase()) || c.id === citationId
  );

  if (!citation) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs transition-opacity animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          className="w-screen max-w-lg bg-white border-l border-[#E2DDD5] shadow-paper-lg p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DDD5]">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#EBF2FA] text-[#1B365D] flex items-center justify-center font-bold">
                  <Scale className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C2592B] block">
                    Zero-Hallucination Verification
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    Official Statutory Reference Drawer
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-[#FAF8F5] text-[#6B7280] hover:text-[#111827] border border-[#E2DDD5] transition-colors"
                aria-label="Close legal drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Citation Details */}
            <div className="py-6 space-y-6">
              
              {/* Act & Section Code */}
              <div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#EBF2FA] border border-[#B8CEE8] text-[#1B365D] inline-block mb-2">
                  {citation.code}
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#111827] leading-tight">
                  {citation.title}
                </h3>
                <p className="text-xs text-[#6B7280] font-mono mt-1">
                  Enactment: {citation.act}
                </p>
              </div>

              {/* Official Verbatim Clause */}
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1B365D]">
                    Official Statute Text (Gazette Verbatim):
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#166534] border border-[#86EFAC] font-semibold">
                    ✓ Verified Clause
                  </span>
                </div>
                <blockquote className="text-xs font-mono text-[#374151] italic leading-relaxed border-l-2 border-[#1B365D] pl-3 py-1 bg-white/60 rounded-r">
                  "{citation.verbatimClause}"
                </blockquote>
              </div>

              {/* Plain-English Citizen Meaning */}
              <div className="space-y-1.5">
                <h4 className="font-editorial text-sm font-bold text-[#111827]">
                  Plain-Language Meaning for Citizens:
                </h4>
                <p className="text-xs text-[#374151] leading-relaxed">
                  {citation.plainSummary}
                </p>
              </div>

              {/* How It Protects You */}
              <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#86EFAC] space-y-1.5">
                <h4 className="text-xs font-bold text-[#166534] flex items-center gap-1.5 uppercase tracking-wide">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                  <span>How It Shields You in Practice:</span>
                </h4>
                <p className="text-xs text-[#166534] leading-relaxed font-medium">
                  {citation.howItProtects}
                </p>
              </div>

              {/* Landmark Judicial Precedent (if available) */}
              {citation.benchmarkCase && (
                <div className="p-3.5 rounded-xl bg-[#FFF5EE] border border-[#F8D7C4] space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C2592B] block">
                    Landmark Supreme Court Precedent:
                  </span>
                  <p className="text-xs text-[#7C2D12] font-medium leading-relaxed">
                    {citation.benchmarkCase}
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Footer note */}
          <div className="pt-4 border-t border-[#E2DDD5] flex items-center justify-between text-[11px] text-[#6B7280]">
            <span>Statute verified from Indian Code & Law Commission</span>
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-[#1B365D] text-white font-bold text-xs hover:bg-[#132845] transition-colors"
            >
              Done Reading
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
