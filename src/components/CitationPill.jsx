import React from 'react';
import { BookOpen } from 'lucide-react';

export default function CitationPill({ citationId, label, onClick, variant = 'navy' }) {
  const isSaffron = variant === 'saffron';
  
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick(citationId);
      }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono font-bold leading-normal shrink-0 transition-all shadow-xs hover:scale-[1.02] active:scale-[0.98] cursor-pointer text-left ${
        isSaffron
          ? 'bg-[#FFF5EE] hover:bg-[#FDE7D9] text-[#C2592B] border border-[#F8D7C4]'
          : 'bg-[#EBF2FA] hover:bg-[#D9E7F6] text-[#1B365D] border border-[#B8CEE8]'
      }`}
      title="Click to view verified verbatim legal clause"
    >
      <BookOpen className="w-3.5 h-3.5 shrink-0" />
      <span className="leading-tight">{label || citationId}</span>
    </button>
  );
}
