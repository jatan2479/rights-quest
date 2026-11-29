import React, { useState } from 'react';
import { 
  GraduationCap, 
  School, 
  ShieldAlert, 
  Landmark, 
  Briefcase, 
  Building2, 
  Scale, 
  UserX, 
  HelpCircle, 
  Lock, 
  ArrowRight, 
  Check, 
  AlertCircle 
} from 'lucide-react';
import { ISSUE_CATEGORIES } from '../data/categories';

export default function CategoryPicker({ selectedCategory, onSelectCategory, onProceed, chosenMode, onOpenGrammarModal }) {
  const [customText, setCustomText] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [errorNotice, setErrorNotice] = useState('');

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'School': return <School className="w-5 h-5" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5" />;
      case 'Landmark': return <Landmark className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'Scale': return <Scale className="w-5 h-5" />;
      case 'UserX': return <UserX className="w-5 h-5" />;
      default: return <HelpCircle className="w-5 h-5" />;
    }
  };

  const handleCardClick = (cat) => {
    if (cat.id === 'other_issue') {
      setShowOtherInput(true);
      onSelectCategory(cat);
    } else {
      setShowOtherInput(false);
      onSelectCategory(cat);
      setErrorNotice('');
    }
  };

  const handleGrammarAssist = () => {
    if (!customText.trim() || customText.length < 15) {
      setErrorNotice('Please provide at least a short sentence describing the problem.');
      return;
    }
    setErrorNotice('');
    onOpenGrammarModal(customText, (approvedText) => {
      setCustomText(approvedText);
    });
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#1B365D] font-bold block">
          Step 1 of 2 • Problem Identification
        </span>
        <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#111827]">
          What kind of issue are you facing?
        </h2>
        <p className="text-sm text-[#4B5563] leading-relaxed">
          Select the category that most closely matches your experience to load accurate Indian statutes and authorities.
        </p>
      </div>

      {/* Strict Privacy Warning Banner */}
      <div className="mb-8 p-4 rounded-xl bg-[#FFF5EE] border border-[#F8D7C4] text-[#7C2D12] text-xs flex items-start gap-3 shadow-sm">
        <Lock className="w-4 h-4 text-[#C2592B] shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold text-[#7C2D12]">
            Zero-Data Privacy & Confidentiality Rule:
          </p>
          <p className="leading-relaxed">
            Do not enter real personal names, residential addresses, phone numbers, email addresses, passwords, or government identity numbers (Aadhaar/PAN). Rights Quest operates strictly in an anonymous educational demonstration mode.
          </p>
        </div>
      </div>

      {/* 9 Selectable Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ISSUE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory?.id === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => handleCardClick(cat)}
              className={`p-5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-white border-[#1B365D] ring-2 ring-[#1B365D]/30 shadow-paper-md'
                  : 'bg-white border-[#E2DDD5] hover:border-[#1B365D] hover:shadow-paper'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isSelected 
                      ? 'bg-[#1B365D] text-white' 
                      : 'bg-[#F4EFEA] text-[#1B365D]'
                  }`}>
                    {getIcon(cat.icon)}
                  </div>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-[#FAF8F5] text-[#374151] border border-[#E2DDD5]">
                    {cat.badge}
                  </span>
                </div>

                <h3 className="font-editorial text-base font-bold text-[#111827] mb-1">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#4B5563] leading-relaxed mb-3">
                  {cat.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2DDD5] flex items-center justify-between text-[11px]">
                <span className={isSelected ? 'text-[#1B365D] font-bold' : 'text-[#6B7280]'}>
                  {isSelected ? 'Selected' : 'Click to choose'}
                </span>
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  isSelected ? 'bg-[#1B365D] text-white' : 'border border-[#C9C2B7]'
                }`}>
                  {isSelected && <Check className="w-3 h-3" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* "Other" Text Input Box with Grammar Correction */}
      {showOtherInput && (
        <div className="mt-8 p-6 rounded-2xl bg-white border border-[#E2DDD5] shadow-paper-md space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-[#111827] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#1B365D]" />
              Describe your issue in your own words (Factual statement):
            </label>
            <span className="text-[11px] font-mono text-[#6B7280]">
              Zero personal identifiers
            </span>
          </div>

          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            rows={3}
            placeholder="E.g., I applied for an official public service certificate 40 days ago, but the office staff is not issuing it and demanding extra cash without giving an official receipt..."
            className="w-full bg-[#FAF8F5] border border-[#E2DDD5] focus:border-[#1B365D] rounded-xl p-3.5 text-xs sm:text-sm text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#1B365D] leading-relaxed resize-none"
          />

          {errorNotice && (
            <p className="text-xs text-[#B91C1C] flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              {errorNotice}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleGrammarAssist}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFEA] border border-[#E2DDD5] text-[#1B365D] text-xs font-semibold transition-colors"
            >
              <span>Polish Spelling & Grammar (Preserves Meaning)</span>
            </button>
            <span className="text-[11px] text-[#6B7280]">
              Grammar assistant checks only spelling and phrasing without modifying facts.
            </span>
          </div>
        </div>
      )}

      {/* Continue Button */}
      <div className="mt-10 flex justify-center">
        <button
          onClick={() => {
            if (!selectedCategory) {
              setErrorNotice('Please choose one category above to proceed.');
              return;
            }
            onProceed(customText);
          }}
          disabled={!selectedCategory}
          className={`min-h-[48px] flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm ${
            selectedCategory
              ? 'bg-[#1B365D] hover:bg-[#132845] text-white cursor-pointer'
              : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
          }`}
        >
          <span>
            {chosenMode === 'mode_b' ? 'Begin The Rights Quest' : 'View Rights & Action Roadmap'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
