import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Lock, ShieldCheck, Loader2 } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { scrubPII } from '../utils/piiScrubber';
import { analyzeSituationAsync } from '../utils/situationAnalyzer';
import { useLanguage } from '../context/LanguageContext';

export default function HomeHero({ onDirectHelpWithText, onQuestWithText, onOpenEmergency, onPiiScrubbed }) {
  const [situationText, setSituationText] = useState('');
  const [selectedChip, setSelectedChip] = useState('');
  const [piiStatus, setPiiStatus] = useState({ hasRedacted: false, totalRedacted: 0 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { language, t } = useLanguage();
  const quickChips = t.quickChips;

  const handleTextChange = (e) => {
    const raw = e.target.value;
    const result = scrubPII(raw);
    setSituationText(result.scrubbedText);
    setPiiStatus({ hasRedacted: result.hasRedacted, totalRedacted: result.totalRedacted });
    setSelectedChip('');
    if (result.hasRedacted && onPiiScrubbed) onPiiScrubbed(result.totalRedacted);
  };

  // Receives full streaming text from VoiceInput (preserving existing prefix)
  const handleVoiceTranscript = (fullTranscript) => {
    const result = scrubPII(fullTranscript);
    setSituationText(result.scrubbedText);
    setPiiStatus({ hasRedacted: result.hasRedacted, totalRedacted: result.totalRedacted });
    setSelectedChip('');
    if (result.hasRedacted && onPiiScrubbed) onPiiScrubbed(result.totalRedacted);
  };

  const handleChipClick = (chip) => {
    setSelectedChip(chip.id);
    const result = scrubPII(chip.prompt);
    setSituationText(result.scrubbedText);
    setPiiStatus({ hasRedacted: false, totalRedacted: 0 });
  };

  const handleDirectSubmit = async () => {
    let categoryId = selectedChip
      ? quickChips.find((c) => c.id === selectedChip)?.categoryId
      : null;

    let analyzed = null;

    if (!categoryId && situationText.trim()) {
      setIsAnalyzing(true);
      try {
        analyzed = await analyzeSituationAsync(situationText, 'Maharashtra');
        categoryId = analyzed?.id || 'other_issue';
      } catch (e) {
        console.warn('Analysis error:', e);
      } finally {
        setIsAnalyzing(false);
      }
    }
    onDirectHelpWithText(situationText, categoryId || 'other_issue', analyzed);
  };

  const handleQuestSubmit = async () => {
    let categoryId = selectedChip
      ? quickChips.find((c) => c.id === selectedChip)?.categoryId
      : null;

    let analyzed = null;

    if (!categoryId && situationText.trim()) {
      setIsAnalyzing(true);
      try {
        analyzed = await analyzeSituationAsync(situationText, 'Maharashtra');
        categoryId = analyzed?.id || 'other_issue';
      } catch (e) {
        console.warn('Analysis error:', e);
      } finally {
        setIsAnalyzing(false);
      }
    }
    onQuestWithText(situationText, categoryId || 'other_issue', analyzed);
  };

  return (
    /* Band 1: Even 50/50 Split Hero — full-width, archival paper */
    <section className="bg-[#FAF8F5] border-b border-[#E5DFD5] relative">

      {/* Analysis Loading Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-50 bg-[#111827]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5DFD5] rounded-xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-4 animate-scaleUp">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF2FA] border border-[#B8CEE8] flex items-center justify-center">
              <Loader2 className="w-7 h-7 text-[#1B365D] animate-spin" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#C2592B] block mb-1">
                {t.analyzingOverlayBadge}
              </span>
              <h3 className="font-editorial text-xl font-bold text-[#111827]">
                {t.analyzingOverlayTitle}
              </h3>
            </div>
            <p className="text-[15px] text-[#1F2937] leading-relaxed">
              {t.analyzingOverlayDesc}
            </p>
            <div className="pt-2 border-t border-[#E5DFD5] flex items-center justify-center gap-2 text-xs text-[#6B7280]">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
              <span>{t.analyzingOverlayFooter}</span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* ── LEFT COLUMN: Editorial Headline (50% width) ── */}
          <div className="pb-10 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#E5DFD5] lg:pr-12">

            {/* Large editorial headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] leading-[1.12] tracking-tight mb-6">
              {language === 'hi' ? (
                <>अपने अधिकार<br />जानें।<br /><span className="text-[#1B365D]">अपना रास्ता<br />चुनें।</span></>
              ) : language === 'mr' ? (
                <>तुमचे हक्क<br />जाणून घ्या.<br /><span className="text-[#1B365D]">योग्य पाऊल<br />उचला.</span></>
              ) : (
                <>Know your<br />rights.<br /><span className="text-[#1B365D]">Know your<br />next step.</span></>
              )}
            </h1>

            <p className="text-[16px] text-[#1F2937] leading-relaxed max-w-lg mb-10 font-sans">
              {t.heroSubtitle}
            </p>

            {/* Three trust indicators */}
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-0 text-sm text-[#1F2937]">
              <div className="sm:pr-6 sm:border-r border-[#E5DFD5]">
                <div className="font-semibold text-[#111827] mb-0.5">
                  {language === 'hi' ? 'सत्यापित कानून' : language === 'mr' ? 'सत्यापित कायदे' : 'Verified Statutes'}
                </div>
                <div className="text-xs text-[#6B7280] leading-relaxed">
                  {language === 'hi' ? 'भारतीय संवैधानिक प्रावधानों पर आधारित' : language === 'mr' ? 'भारतीय संवैधानिक तरतुदींवर आधारित' : 'Grounded in official Indian law'}
                </div>
              </div>
              <div className="sm:px-6 sm:border-r border-[#E5DFD5]">
                <div className="font-semibold text-[#111827] mb-0.5">
                  {language === 'hi' ? 'गोपनीयता सुरक्षा' : language === 'mr' ? 'गोपनीयता संरक्षण' : 'Privacy Protected'}
                </div>
                <div className="text-xs text-[#6B7280] leading-relaxed">
                  {language === 'hi' ? 'फोन और आधार नंबर स्वतः छुपते हैं' : language === 'mr' ? 'फोन व आधार क्रमांक आपोआप लपतात' : 'Personal numbers hidden automatically'}
                </div>
              </div>
              <div className="sm:pl-6">
                <div className="font-semibold text-[#111827] mb-0.5">
                  {language === 'hi' ? 'शहर-विशिष्ट प्रारूप' : language === 'mr' ? 'शहर-विशिष्ट मसुदे' : 'Local Authorities'}
                </div>
                <div className="text-xs text-[#6B7280] leading-relaxed">
                  {language === 'hi' ? 'आपके शहर के लिए शिकायत व RTI पत्र' : language === 'mr' ? 'तुमच्या शहरासाठी तक्रार व RTI अर्ज' : 'Complaint & RTI drafts for your city'}
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Situation Input Area (50% width) ── */}
          <div className="w-full bg-white rounded-2xl px-6 py-7 border border-[#E5DFD5] shadow-paper space-y-5">

            <div>
              <h2 className="font-editorial text-xl font-bold text-[#111827] mb-1">
                {t.describeTitle}
              </h2>
              <p className="text-[15px] text-[#4B5563] leading-relaxed">
                {t.describeSubtitle}
              </p>
            </div>

            {/* Common situations */}
            <div>
              <span className="text-xs font-semibold text-[#6B7280] block mb-2.5">
                {t.commonSituationsLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {quickChips.map((chip) => {
                  const isSelected = selectedChip === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#1B365D] text-white border-[#1B365D] font-semibold'
                          : 'bg-[#FAF8F5] text-[#1F2937] border-[#E5DFD5] hover:border-[#1B365D] hover:bg-white'
                      }`}
                    >
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Textarea with live streaming voice input */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#1F2937]">
                  {t.typeFreelyLabel}
                </span>
                <VoiceInput
                  onTranscript={handleVoiceTranscript}
                  currentText={situationText}
                  currentLanguage={language}
                />
              </div>
              <textarea
                value={situationText}
                onChange={handleTextChange}
                rows={4}
                placeholder={t.typePlaceholder}
                className="w-full bg-[#FAF8F5] border border-[#E5DFD5] focus:bg-white focus:border-[#1B365D] rounded-xl px-3.5 py-2.5 text-[15px] text-[#1F2937] focus:outline-none leading-relaxed resize-none placeholder:text-[#9CA3AF] transition-colors"
              />

              {/* Privacy reassurance */}
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-[#6B7280]">
                  <Lock className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
                  <span>{t.privacyNotice}</span>
                </span>
                {piiStatus.hasRedacted && (
                  <span className="flex items-center gap-1 text-[#166534] font-semibold shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {piiStatus.totalRedacted} {t.redactedCount}
                  </span>
                )}
              </div>
            </div>

            {/* Two clear action buttons */}
            <div className="grid grid-cols-1 gap-3 pt-1">
              <button
                type="button"
                onClick={handleDirectSubmit}
                disabled={isAnalyzing}
                className="min-h-[48px] w-full px-5 py-3 bg-[#1B365D] hover:bg-[#132845] disabled:opacity-80 text-white font-bold text-sm flex items-center justify-between gap-2 transition-colors rounded-xl group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {isAnalyzing ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#FBBF24]" />
                  ) : (
                    <BookOpen className="w-4 h-4 opacity-80" />
                  )}
                  {isAnalyzing ? t.analyzingBtn : t.btnDirectMode}
                </span>
                {!isAnalyzing && <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />}
              </button>

              <button
                type="button"
                onClick={handleQuestSubmit}
                disabled={isAnalyzing}
                className="min-h-[48px] w-full px-5 py-3 bg-white hover:bg-[#FAF8F5] disabled:opacity-80 text-[#1B365D] border border-[#1B365D] font-bold text-sm flex items-center justify-between gap-2 transition-colors rounded-xl group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {isAnalyzing ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#C2592B]" />
                  ) : (
                    <Compass className="w-4 h-4 text-[#C2592B]" />
                  )}
                  {isAnalyzing ? t.analyzingBtn : t.btnQuestMode}
                </span>
                {!isAnalyzing && <ArrowRight className="w-4 h-4 text-[#C2592B] opacity-70 group-hover:translate-x-0.5 transition-transform" />}
              </button>
            </div>

            {/* Emergency link */}
            <div className="pt-2 border-t border-[#E5DFD5] flex items-center justify-between text-xs">
              <span className="text-[#6B7280]">
                {t.emergencyPrompt}
              </span>
              <button
                type="button"
                onClick={onOpenEmergency}
                className="text-[#B91C1C] font-bold hover:underline underline-offset-2 cursor-pointer"
              >
                {t.emergencyLink}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
