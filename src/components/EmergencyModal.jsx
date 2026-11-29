import React from 'react';
import { X, PhoneCall, AlertTriangle, ShieldAlert } from 'lucide-react';
import { EMERGENCY_HELPLINES } from '../data/categories';

export default function EmergencyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white border border-[#E2DDD5] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-paper-lg relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FAF8F5] text-[#6B7280] hover:text-[#111827] border border-[#E2DDD5] transition-colors"
          aria-label="Close emergency modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] flex items-center justify-center text-[#B91C1C] shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#FEF2F2] border border-[#FCA5A5] text-[#B91C1C] text-[10px] font-mono font-bold uppercase tracking-wider mb-0.5">
              <AlertTriangle className="w-3 h-3" />
              Immediate Assistance
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
              Emergency Helplines (India)
            </h3>
          </div>
        </div>

        {/* Warning Message */}
        <div className="bg-[#FEF2F2] border border-[#FCA5A5] rounded-xl p-3.5 mb-5 text-xs text-[#7F1D1D] leading-relaxed">
          <strong>Immediate Safety Notice:</strong> If you or someone near you is in immediate physical danger, experiencing active violence, or being unlawfully detained, <strong>do not fill out forms or browse the game</strong>. Contact police emergency dispatch at <strong>112</strong> or the appropriate crisis helpline below immediately.
        </div>

        {/* Helplines List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
          {EMERGENCY_HELPLINES.map((item, idx) => (
            <div 
              key={idx}
              className={`p-3.5 rounded-xl border transition-all ${
                item.urgent 
                  ? 'bg-[#FEF2F2]/60 border-[#FCA5A5]' 
                  : 'bg-[#FAF8F5] border-[#E2DDD5]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="font-editorial font-bold text-[#111827] text-xs sm:text-sm">
                  {item.title}
                </span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  item.urgent ? 'bg-[#FEE2E2] text-[#B91C1C]' : 'bg-white text-[#1B365D] border border-[#E2DDD5]'
                }`}>
                  {item.urgent ? '24x7 Urgent' : 'Toll-Free'}
                </span>
              </div>
              <p className="text-[11px] text-[#6B7280] mb-2.5 line-clamp-2">
                {item.description}
              </p>
              <a
                href={`tel:${item.number.replace(/[^0-9]/g, '')}`}
                className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white font-mono font-bold text-xs transition-colors shadow-sm active:scale-95"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call {item.number}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-5 pt-4 border-t border-[#E2DDD5] flex items-center justify-between">
          <p className="text-[11px] text-[#6B7280]">
            All helplines are verified Indian Government statutory services.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F4EFEA] text-[#111827] border border-[#E2DDD5] text-xs font-semibold transition-colors"
          >
            Return to Portal
          </button>
        </div>

      </div>
    </div>
  );
}
