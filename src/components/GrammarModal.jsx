import React, { useState } from 'react';
import { X, Check, ShieldCheck, ArrowRight } from 'lucide-react';

export default function GrammarModal({ isOpen, originalText, onClose, onApprove }) {
  if (!isOpen) return null;

  const cleanGrammar = (text) => {
    if (!text) return '';
    let result = text.trim();

    result = result.replace(/(^\s*|[.?!]\s+)([a-z])/g, (m, p1, p2) => p1 + p2.toUpperCase());

    const dictionary = [
      [/\bi\b/g, 'I'],
      [/\bu\b/gi, 'you'],
      [/\bur\b/gi, 'your'],
      [/\br\b/gi, 'are'],
      [/\bplz\b/gi, 'please'],
      [/\bpls\b/gi, 'please'],
      [/\bbcz\b/gi, 'because'],
      [/\bgovt\b/gi, 'government'],
      [/\bdept\b/gi, 'department'],
      [/\btehsil\b/gi, 'Tehsil'],
      [/\bfir\b/gi, 'FIR'],
      [/\bragging\b/gi, 'ragging'],
      [/\bcoz\b/gi, 'because'],
      [/\bwont\b/gi, "won't"],
      [/\bcant\b/gi, "can't"],
      [/\bdidnt\b/gi, "didn't"],
      [/\bisnt\b/gi, "isn't"],
      [/\bsho\b/gi, 'SHO'],
      [/\brti\b/gi, 'RTI'],
      [/\bugc\b/gi, 'UGC'],
      [/\s{2,}/g, ' ']
    ];

    dictionary.forEach(([regex, replacement]) => {
      result = result.replace(regex, replacement);
    });

    if (!/[.!?]$/.test(result)) {
      result += '.';
    }

    return result;
  };

  const [correctedText, setCorrectedText] = useState(cleanGrammar(originalText));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white border border-[#E2DDD5] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-paper-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FAF8F5] text-[#6B7280] hover:text-[#111827] border border-[#E2DDD5]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#EBF2FA] text-[#1B365D] flex items-center justify-center font-bold text-sm">
            Aa
          </div>
          <div>
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#111827]">
              Grammar & Phrasing Review
            </h3>
            <p className="text-xs text-[#6B7280]">
              Only spelling and punctuation are refined. Your original facts remain untouched.
            </p>
          </div>
        </div>

        <div className="mb-4 px-3.5 py-2 rounded-lg bg-[#FAF8F5] border border-[#E2DDD5] text-xs text-[#374151] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
          <span>Factual Neutrality: We never insert accusations, names, or new assertions.</span>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-mono font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
              Original Phrasing:
            </label>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] text-[#4B5563] text-xs sm:text-sm italic leading-relaxed">
              "{originalText}"
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono font-bold text-[#1B365D] uppercase tracking-wider flex items-center justify-between mb-1">
              <span>Refined Version:</span>
              <span className="text-[10px] text-[#6B7280] font-normal font-sans">Editable</span>
            </label>
            <textarea
              value={correctedText}
              onChange={(e) => setCorrectedText(e.target.value)}
              rows={3}
              className="w-full bg-white border border-[#1B365D] rounded-xl p-3 text-xs sm:text-sm text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#1B365D] leading-relaxed resize-none"
            />
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E2DDD5] flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFEA] text-[#4B5563] text-xs font-semibold transition-colors"
          >
            Keep Original
          </button>
          <button
            onClick={() => {
              onApprove(correctedText);
              onClose();
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B365D] hover:bg-[#132845] text-white text-xs font-bold transition-colors shadow-sm"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Approve & Use Refined Version</span>
          </button>
        </div>

      </div>
    </div>
  );
}
