import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Sparkles,
  ArrowRight,
  FastForward,
  AlertTriangle,
  BookOpen,
  RotateCcw
} from 'lucide-react';

/**
 * VisualNovelDialogueBox
 * Refined Editorial Narrative Script Box:
 * - Warm archival paper booklet (#FAF8F5) with crisp 1px border (#D6CFC2)
 * - Tracked uppercase speaker typography (#C2592B / #1B365D) with no cartoonish pill box
 * - Crisp 17px editorial serif text (#1C1917) with natural line-height
 * - Sharp-cornered rounded-md editorial buttons (#1B365D solid fill or #FFFFFF with 1px border)
 */
export default function VisualNovelDialogueBox({
  speaker = 'Protagonist',
  speakerRole = 'Citizen',
  speakerType = 'protagonist', // 'protagonist' | 'antagonist' | 'system'
  dialogue = '',
  choices = [],
  hint = null,
  statusBanner = null
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    setIsTypingComplete(false);

    if (!dialogue) {
      setIsTypingComplete(true);
      return;
    }

    const speed = 12;
    const timer = setInterval(() => {
      if (index <= dialogue.length) {
        setDisplayedText(dialogue.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [dialogue]);

  const handleSkip = () => {
    setDisplayedText(dialogue);
    setIsTypingComplete(true);
  };

  const speakerTextColor =
    speakerType === 'antagonist'
      ? 'text-[#991B1B]'
      : speakerType === 'system'
      ? 'text-[#C2592B]'
      : 'text-[#1B365D]';

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="relative md:absolute bottom-0 md:bottom-5 left-0 right-0 md:left-6 md:right-6 z-30 pointer-events-auto p-3 sm:p-0"
    >
      <div className="max-w-5xl mx-auto">
        {/* Warm Elevated Pure-White Narrative Dialogue Box */}
        <div
          onClick={() => {
            if (!isTypingComplete) handleSkip();
          }}
          className="bg-white border border-[#E5DFD5] rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-[0_10px_32px_rgba(17,24,39,0.12)] text-[#1F2937]"
        >
          {/* Header row: Speaker Name + Role + Hint */}
          <div className="flex items-center justify-between gap-3 border-b border-[#E5DFD5] pb-2.5 mb-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`font-editorial font-bold text-sm sm:text-base tracking-tight ${speakerTextColor}`}
              >
                {speaker}
              </span>
              {speakerRole && (
                <span className="text-xs text-[#6B7280] font-medium">
                  · {speakerRole}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {hint && (
                <span className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5DFD5] text-xs text-[#4B5563]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
                  <span>{hint}</span>
                </span>
              )}

              {!isTypingComplete && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSkip();
                  }}
                  className="shrink-0 text-xs font-semibold text-[#4B5563] hover:text-[#1B365D] px-2.5 py-1 rounded-md border border-[#E5DFD5] bg-[#FAF8F5] flex items-center gap-1 hover:bg-white cursor-pointer"
                >
                  <FastForward className="w-3 h-3" />
                  <span>Skip</span>
                </button>
              )}
            </div>
          </div>

          {/* Status Feedback Banner */}
          {statusBanner && (
            <div
              className={`mb-3.5 px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 border ${
                statusBanner.type === 'success'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                  : statusBanner.type === 'danger'
                  ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                  : 'bg-[#FFF5EE] border-[#FED7AA] text-[#9A3412]'
              }`}
            >
              <span>{statusBanner.text}</span>
              {statusBanner.citationId && statusBanner.onInspectLaw && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    statusBanner.onInspectLaw(statusBanner.citationId);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5DFD5] text-xs font-bold text-[#1B365D] hover:bg-[#FAF8F5] shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3 h-3 text-[#C2592B]" />
                  <span>Read Official Law</span>
                </button>
              )}
            </div>
          )}

          {/* Typewriter Text Row — Clean Plus Jakarta Sans 15-16px */}
          <div className="min-h-[56px] max-h-[125px] overflow-y-auto mb-3.5 pr-1">
            <p className="font-sans text-[15px] sm:text-[16px] text-[#1F2937] leading-[1.65] select-text">
              {displayedText}
              {!isTypingComplete && (
                <span className="inline-block w-2 h-4 bg-[#C2592B] ml-1.5 animate-pulse align-middle" />
              )}
            </p>
          </div>

          {/* Interactive Editorial Choice Trays */}
          {choices && choices.length > 0 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="pt-3 border-t border-[#E8E2D8] flex flex-wrap items-center gap-2 max-h-[150px] overflow-y-auto"
            >
              {choices.map((choice, idx) => {
                const isObjection = choice.variant === 'objection';
                const isDanger = choice.variant === 'danger';
                const isPrimary = choice.variant === 'primary';
                const isRewind = choice.variant === 'rewind';

                const btnStyle = isObjection
                  ? 'bg-[#C2592B] hover:bg-[#a3461e] text-white border border-[#a3461e] font-bold shadow-sm'
                  : isDanger
                  ? 'bg-white hover:bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] font-medium'
                  : isRewind
                  ? 'bg-[#991B1B] hover:bg-[#7F1D1D] text-white border border-[#7F1D1D] font-bold shadow-sm'
                  : isPrimary
                  ? 'bg-[#1B365D] hover:bg-[#132742] text-white border border-[#132742] font-bold shadow-sm'
                  : 'bg-white hover:bg-[#F3EFE8] text-[#1B365D] border border-[#C8C0B4] font-medium shadow-xs';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={choice.onClick}
                    disabled={choice.disabled}
                    className={`px-4 py-2.5 rounded-md text-xs sm:text-[13px] font-sans min-h-[44px] transition-all active:scale-[0.99] disabled:opacity-45 disabled:pointer-events-none flex items-center gap-2 text-left cursor-pointer ${btnStyle}`}
                  >
                    {isObjection && <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-white" />}
                    {isDanger && <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-[#991B1B]" />}
                    {isRewind && <RotateCcw className="w-3.5 h-3.5 shrink-0 text-white" />}
                    <span>{choice.label}</span>
                    {!isRewind && <ArrowRight className="w-3.5 h-3.5 opacity-70 shrink-0 ml-auto" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
