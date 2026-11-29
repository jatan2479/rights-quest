import React from 'react';
import { Shield, Lock } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="bg-[#F4EFEA] border-b border-[#E2DDD5] py-2 px-4 text-xs text-[#374151]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-[#1B365D] shrink-0" />
          <span>
            <strong className="text-[#111827] font-semibold">Civic Awareness Initiative:</strong> Educational guidance based on Indian constitutional & statutory provisions. Does not constitute formal legal representation.
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-[11px] text-[#6B7280]">
          <Lock className="w-3 h-3 text-[#C2592B]" />
          <span>Fictionalized Educational Mode • Zero Personal Data Stored</span>
        </div>
      </div>
    </div>
  );
}
