import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Lock, ShieldCheck, Loader2 } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { scrubPII } from '../utils/piiScrubber';
import { TRANSLATIONS } from '../data/translations';
import { analyzeSituationAsync } from '../utils/situationAnalyzer';

export default function HomeHero({ onDirectHelpWithText, onQuestWithText, onOpenEmergency, currentLanguage = 'en', onPiiScrubbed }) {
  const [situationText, setSituationText] = useState('');
  const [selectedChip, setSelectedChip] = useState('');
  const [piiStatus, setPiiStatus] = useState({ hasRedacted: false, totalRedacted: 0 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const quickChips = [
    {
      id: 'ragging',
      label: currentLanguage === 'hi' ? 'कॉलेज रैगिंग' : 'College Ragging',
      categoryId: 'college_ragging',
      law: 'UGC Regs 2009',
      prompt: currentLanguage === 'hi'
        ? 'प्रथम वर्ष के छात्र को देर रात हॉस्टल में बुलाया गया, डराया गया और सीनियर्स द्वारा मौखिक उत्पीड़न किया गया।'
        : 'First-year student subjected to late-night hostel summons, intimidation, and verbal harassment by senior students.'
    },
    {
      id: 'police',
      label: currentLanguage === 'hi' ? 'FIR इनकार' : 'FIR Refusal',
      categoryId: 'police_misconduct',
      law: 'BNSS Sec. 173',
      prompt: currentLanguage === 'hi'
        ? 'पुलिस स्टेशन के अधिकारी ने संज्ञेय अपराध के लिए FIR दर्ज करने से मना कर दिया।'
        : 'Police station officer refusing to register an FIR for a reported cognisable incident.'
    },
    {
      id: 'admit_card',
      label: currentLanguage === 'hi' ? 'एडमिट कार्ड रोकना' : 'Withheld Admit Card',
      categoryId: 'college_staff_misuse',
      law: 'UGC GR Regs 2023',
      prompt: currentLanguage === 'hi'
        ? 'कॉलेज प्रबंधन ने मनमाने ढंग से परीक्षा प्रवेश पत्र और मूल अंकतालिकाएं रोक ली हैं।'
        : 'College management arbitrarily withholding examination admit card and original marksheets.'
    },
    {
      id: 'bribery',
      label: currentLanguage === 'hi' ? 'रिश्वत / लापरवाही' : 'Bribery / Inaction',
      categoryId: 'govt_misconduct',
      law: 'RTI Act 2005',
      prompt: currentLanguage === 'hi'
        ? 'सरकारी कार्यालय का क्लर्क वैधानिक प्रमाण पत्र जारी करने में जानबूझकर देरी कर रहा है।'
        : 'Public revenue clerk deliberately stalling legitimate permit and demanding unofficial payment.'
    }
  ];

  const handleTextChange = (e) => {
    const raw = e.target.value;
    const result = scrubPII(raw);
    setSituationText(result.scrubbedText);
    setPiiStatus({ hasRedacted: result.hasRedacted, totalRedacted: result.totalRedacted });
    if (result.hasRedacted && onPiiScrubbed) onPiiScrubbed(result.totalRedacted);
  };

  const handleVoiceTranscript = (transcript) => {
    const combined = situationText ? `${situationText} ${transcript}` : transcript;
    const result = scrubPII(combined);
    setSituationText(result.scrubbedText);
    setPiiStatus({ hasRedacted: result.hasRedacted, totalRedacted: result.totalRedacted });
    if (result.hasRedacted && onPiiScrubbed) onPiiScrubbed(result.totalRedacted);
  };

  const handleChipClick = (chip) => {
    setSelectedChip(chip.id);
    const result = scrubPII(chip.prompt);
    setSituationText(result.scrubbedText);
  };

  const handleDirectSubmit = async () => {
    const chipObj = quickChips.find(c => c.id === selectedChip);
    let categoryId = chipObj ? chipObj.categoryId : null;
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
    const chipObj = quickChips.find(c => c.id === selectedChip);
    let categoryId = chipObj ? chipObj.categoryId : null;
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
    <section className="bg-[#FAF8F5] border-b border-[#DFD9CE] relative">

      {/* Bedrock Live Analysis Loading Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-50 bg-[#111827]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] border-2 border-[#1B365D] rounded-xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-4 animate-scaleUp">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF2FA] border border-[#B8CEE8] flex items-center justify-center">
              <Loader2 className="w-7 h-7 text-[#1B365D] animate-spin" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-1">
                AWS Lambda + Amazon Bedrock
              </span>
              <h3 className="font-editorial text-xl font-bold text-[#111827]">
                Analyzing Your Situation
              </h3>
            </div>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              Evaluating Indian constitutional rights, BNS/BNSS penal provisions, competent redressal authorities, and admissible evidence requirements...
            </p>
            <div className="pt-2 border-t border-[#DFD9CE] flex items-center justify-center gap-2 text-[11px] font-mono text-[#6B7280]">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
              <span>Zero-Hallucination Statute Match</span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* ── LEFT COLUMN: Editorial Headline (50% width) ── */}
          <div className="pb-10 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#DFD9CE] lg:pr-12">

            {/* Large editorial headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] leading-[1.1] tracking-tight mb-6">
              {currentLanguage === 'hi'
                ? <>अपने अधिकार<br />जानें।<br /><span className="text-[#1B365D]">अपना रास्ता<br />चुनें।</span></>
                : <>Know your<br />rights.<br /><span className="text-[#1B365D]">Know your<br />next step.</span></>
              }
            </h1>

            <p className="text-base sm:text-lg text-[#374151] leading-relaxed max-w-lg mb-10">
              {currentLanguage === 'hi'
                ? 'भारतीय नागरिकों के लिए एक संवैधानिक और कानूनी मार्गदर्शन मंच — कॉलेज उत्पीड़न, पुलिस कदाचार, सरकारी अन्याय, या भेदभाव के मामलों में।'
                : 'A constitutional and legal awareness platform for Indian citizens facing college harassment, police misconduct, administrative injustice, or discrimination. Grounded in verified Indian statutes.'
              }
            </p>

            {/* Three trust indicators — inline with hairline dividers, no checkmark boxes */}
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-0 text-sm text-[#374151]">
              <div className="sm:pr-6 sm:border-r border-[#DFD9CE]">
                <div className="font-semibold text-[#111827] mb-0.5">
                  {currentLanguage === 'hi' ? 'सत्यापित उद्धरण' : 'Verified Citations'}
                </div>
                <div className="text-xs text-[#6B7280]">
                  {currentLanguage === 'hi' ? 'संसदीय गजट से शब्दशः' : 'Verbatim from Parliamentary Gazette'}
                </div>
              </div>
              <div className="sm:px-6 sm:border-r border-[#DFD9CE]">
                <div className="font-semibold text-[#111827] mb-0.5">
                  {currentLanguage === 'hi' ? 'PII सुरक्षा' : 'Live PII Shield'}
                </div>
                <div className="text-xs text-[#6B7280]">
                  {currentLanguage === 'hi' ? 'आधार / फोन रीयल-टाइम में हटाए जाते हैं' : 'Aadhaar & phones auto-redacted'}
                </div>
              </div>
              <div className="sm:pl-6">
                <div className="font-semibold text-[#111827] mb-0.5">
                  {currentLanguage === 'hi' ? 'क्षेत्राधिकार-जागरूक' : 'Jurisdiction-Aware'}
                </div>
                <div className="text-xs text-[#6B7280]">
                  {currentLanguage === 'hi' ? 'Zero FIR + RTI ड्राफ्ट आपके शहर के लिए' : 'Zero FIR & RTI drafts for your city'}
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Situation Input Area (50% width) ── */}
          {/* Borderless-feeling — anchored only by bottom hairline + warm tint */}
          <div className="w-full bg-[#F5F1EB] rounded-none lg:rounded-2xl px-6 py-7 border-b-2 border-[#1B365D] space-y-5">

            <div>
              <h2 className="font-editorial text-xl font-bold text-[#111827] mb-1">
                {currentLanguage === 'hi' ? 'अपनी स्थिति बताएं' : 'Describe your situation'}
              </h2>
              <p className="text-xs text-[#6B7280]">
                {currentLanguage === 'hi'
                  ? 'असली नाम, आधार या फोन नंबर न डालें — यह एक शैक्षिक मोड है।'
                  : 'Do not enter real names, Aadhaar, or phone numbers — fictionalized educational mode.'
                }
              </p>
            </div>

            {/* Quick-select links — not chip buttons, more editorial */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-semibold block mb-2">
                {currentLanguage === 'hi' ? 'जल्दी चुनें:' : 'Quick-select a scenario:'}
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {quickChips.map((chip) => {
                  const isSelected = selectedChip === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className={`text-xs transition-all group ${
                        isSelected
                          ? 'text-[#1B365D] font-bold border-b border-[#1B365D]'
                          : 'text-[#374151] hover:text-[#1B365D] border-b border-transparent hover:border-[#1B365D]'
                      }`}
                    >
                      {chip.label}
                      <span className="ml-1.5 font-mono text-[9px] text-[#9CA3AF] group-hover:text-[#C2592B]">
                        {chip.law}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Textarea with voice input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#9CA3AF] uppercase tracking-widest font-semibold">
                  {currentLanguage === 'hi' ? 'या टाइप करें:' : 'Or type freely:'}
                </span>
                <VoiceInput onTranscript={handleVoiceTranscript} currentLanguage={currentLanguage} />
              </div>
              <textarea
                value={situationText}
                onChange={handleTextChange}
                rows={3}
                placeholder={currentLanguage === 'hi'
                  ? 'उदा. मैं प्रथम वर्ष का छात्र हूँ। सीनियर्स ने हॉस्टल का दरवाज़ा बंद कर दिया...'
                  : 'E.g., I am a first-year student. Seniors locked the hostel door and are threatening us...'
                }
                className="w-full bg-white border-0 border-b-2 border-[#DFD9CE] focus:border-[#1B365D] rounded-none px-0 py-2 text-sm text-[#111827] focus:outline-none leading-relaxed resize-none placeholder:text-[#C4BAB0] transition-colors"
              />

              {/* PII shield indicator — inline, minimal */}
              <div className="flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1 text-[#9CA3AF]">
                  <Lock className="w-2.5 h-2.5 text-[#C2592B]" />
                  {currentLanguage === 'hi' ? 'PII स्वतः हटाई जाती है' : 'PII auto-redacted'}
                </span>
                {piiStatus.hasRedacted && (
                  <span className="flex items-center gap-1 font-mono text-[#166534] font-semibold">
                    <ShieldCheck className="w-2.5 h-2.5" />
                    {piiStatus.totalRedacted} {currentLanguage === 'hi' ? 'हटाए गए' : 'redacted'}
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
                className="min-h-[48px] w-full px-5 py-3 bg-[#1B365D] hover:bg-[#132845] disabled:opacity-80 text-white font-bold text-sm flex items-center justify-between gap-2 transition-colors rounded-lg group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {isAnalyzing ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#FBBF24]" />
                  ) : (
                    <BookOpen className="w-4 h-4 opacity-80" />
                  )}
                  {isAnalyzing
                    ? 'Analyzing Indian statutes with Amazon Bedrock...'
                    : (currentLanguage === 'hi' ? 'चरण-दर-चरण मार्गदर्शन पाएं' : 'Get Step-by-Step Guidance')}
                </span>
                {!isAnalyzing && <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />}
              </button>

              <button
                type="button"
                onClick={handleQuestSubmit}
                disabled={isAnalyzing}
                className="min-h-[48px] w-full px-5 py-3 bg-white hover:bg-[#FAF8F5] disabled:opacity-80 text-[#1B365D] border border-[#1B365D] font-bold text-sm flex items-center justify-between gap-2 transition-colors rounded-lg group cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {isAnalyzing ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#C2592B]" />
                  ) : (
                    <Compass className="w-4 h-4 text-[#C2592B]" />
                  )}
                  {isAnalyzing
                    ? 'Analyzing Indian statutes with Amazon Bedrock...'
                    : (currentLanguage === 'hi' ? 'Rights Quest खेलें (5 चरण)' : 'Play The Rights Quest (5 Stages)')}
                </span>
                {!isAnalyzing && <ArrowRight className="w-4 h-4 text-[#C2592B] opacity-70 group-hover:translate-x-0.5 transition-transform" />}
              </button>
            </div>

            {/* Emergency link — minimal, no box */}
            <div className="pt-1 border-t border-[#DFD9CE] flex items-center justify-between text-xs">
              <span className="text-[#9CA3AF]">
                {currentLanguage === 'hi' ? 'तत्काल खतरे में?' : 'In immediate danger?'}
              </span>
              <button
                type="button"
                onClick={onOpenEmergency}
                className="text-[#B91C1C] font-bold hover:underline underline-offset-2"
              >
                {currentLanguage === 'hi' ? '112 / 1930 आपातकालीन लाइनें →' : '112 / 1930 Emergency Lines →'}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
