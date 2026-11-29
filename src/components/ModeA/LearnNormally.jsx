import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Scale,
  FileText,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Copy,
  Check,
  Printer,
  Info,
  Lock,
  MapPin,
  ShieldCheck,
  FileCheck,
  MessageSquare,
  Shield,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { LEGAL_GUIDES } from '../../data/legalArticles';
import { INDIAN_JURISDICTIONS, generateJurisdictionDocuments } from '../../utils/documentGenerator';
import { ISSUE_CATEGORIES } from '../../data/categories';
import { scrubPII } from '../../utils/piiScrubber';
import { analyzeSituation, analyzeSituationAsync } from '../../utils/situationAnalyzer';
import CitationPill from '../CitationPill';
import LegalDrawer from '../LegalDrawer';
import VoiceInput from '../VoiceInput';
import HowItWorks from '../HowItWorks';

// Evidence checklist items per category
const EVIDENCE_CHECKLIST = {
  college_ragging: [
    'Written complaint submitted to Anti-Ragging Committee / Principal',
    'Screenshots / recordings of threatening WhatsApp chats or voice calls',
    'Names and hostel room numbers of witnesses (keep private list)',
    'Medical report / Medico-Legal Certificate (MLC) if physical assault occurred',
    'Exact date, timestamp, and campus / hostel location of the incident',
  ],
  police_misconduct: [
    'Note exact date, time, and police station where FIR was refused',
    'Name, designation, and badge number of the police officer if visible',
    'Written copy of Section 154(1) complaint submitted to the station',
    'Names and contact numbers of accompanying witnesses present at the station',
    'Call recordings or WhatsApp chat logs if officer demanded informal compromise',
  ],
  govt_misconduct: [
    'Original official application receipt / acknowledgement tracking token',
    'Chronological log of visits made, counters approached, and officer names',
    'RTI application copy filed under Section 6(1) for file movement inspection',
    'Contemporaneous written diary note recorded on the same day as the demand',
    'Documentary proof of arbitrary delay beyond citizen charter timeline',
  ],
  default: [
    'Written chronological record of the incident (dates, times, and venues)',
    'Names and contact details of supporting witnesses',
    'Documentary evidence (receipts, official emails, letters, text messages)',
    'Copies of previous written grievances submitted to the authority',
    'Medical or financial expense receipts directly resulting from the incident',
  ],
};

const ALL_ISSUES_LIST = [
  {
    num: '01',
    id: 'college_ragging',
    title: 'College Bullying & Ragging',
    law: 'UGC Anti-Ragging Regulations 2009',
    desc: 'Student mistreatment, hostel summons, intimidation, or campus harassment.'
  },
  {
    num: '02',
    id: 'police_misconduct',
    title: 'Police Misconduct & FIR Refusal',
    law: 'BNSS 2023 Sec. 173 (Zero FIR) & D.K. Basu',
    desc: 'Unlawful detention, refusal to register FIR, custodial abuse, or extortion.'
  },
  {
    num: '03',
    id: 'govt_misconduct',
    title: 'Government Official Misconduct',
    law: 'Prevention of Corruption Act & RTI Act 2005',
    desc: 'Bribery demands, deliberate inaction, harassment, or administrative injustice.'
  },
  {
    num: '04',
    id: 'college_staff_misuse',
    title: 'Withheld Admit Cards / Degrees',
    law: 'UGC Grievance Redressal Regs 2023',
    desc: 'Arbitrary withholding of examination hall tickets, degrees, or attendance coercion.'
  },
  {
    num: '05',
    id: 'workplace_bullying',
    title: 'Workplace Harassment / POSH',
    law: 'POSH Act 2013 & Industrial Disputes Act',
    desc: 'Sexual harassment at work, unpaid wages, toxic hostility, or unlawful termination.'
  },
  {
    num: '06',
    id: 'public_service_issues',
    title: 'Public Service & Civic Issues',
    law: 'Consumer Protection Act 2019 & NFSA',
    desc: 'Defective municipal services, denied ration, contaminated water, or civic neglect.'
  },
  {
    num: '07',
    id: 'discrimination',
    title: 'Discrimination & Unequal Treatment',
    law: 'Constitution Articles 14, 15, 17 & SC/ST Act',
    desc: 'Exclusion or harassment based on caste, religion, gender, disability, or origin.'
  },
  {
    num: '08',
    id: 'threats_intimidation',
    title: 'Online Harassment & Extortion',
    law: 'IT Act 2000 Sec. 66 & BNS Sec. 351',
    desc: 'Cyberstalking, blackmail, non-consensual image sharing, or criminal threats.'
  },
  {
    num: '09',
    id: 'other_issue',
    title: 'Custom Issue — Describe Yours',
    law: 'Direct Factual Assessment & Zero-FIR Match',
    desc: 'Type or speak what happened to generate tailored constitutional rights and complaint drafts.'
  }
];

export default function LearnNormally({
  selectedCategory = null,
  customDescription = '',
  initialAnalysis = null,
  onSwitchToQuest,
  onBackToCategories
}) {
  // If selectedCategory is provided, start in detail view; otherwise start in list view
  const [activeCategory, setActiveCategory] = useState(selectedCategory || null);

  useEffect(() => {
    setActiveCategory(selectedCategory || null);
  }, [selectedCategory]);

  // 4-Tab Workspace State inside Issue Detail View
  const [activeDetailTab, setActiveDetailTab] = useState('rights_laws'); // 'rights_laws' | 'authorities' | 'evidence' | 'complaint'

  const [copiedDoc, setCopiedDoc] = useState('');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState(INDIAN_JURISDICTIONS[0]);
  const [activeDraftDoc, setActiveDraftDoc] = useState('complaint'); // 'complaint' | 'rti'
  const [checkedItems, setCheckedItems] = useState({});

  // Custom issue state
  const [customText, setCustomText] = useState(customDescription || '');
  const [piiStatus, setPiiStatus] = useState({ hasRedacted: false, totalRedacted: 0 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [asyncAnalysis, setAsyncAnalysis] = useState(initialAnalysis || null);

  useEffect(() => {
    if (initialAnalysis) {
      setAsyncAnalysis(initialAnalysis);
    }
  }, [initialAnalysis]);

  // Legal Verification Drawer
  const [activeCitationId, setActiveCitationId] = useState(null);
  const [isLegalDrawerOpen, setIsLegalDrawerOpen] = useState(false);

  const isCustomIssue = activeCategory?.id === 'other_issue' || Boolean(customText || customDescription);
  const guide = activeCategory ? (LEGAL_GUIDES[activeCategory.id] || LEGAL_GUIDES.other_issue) : null;

  // Dynamically analyze the situation text if user entered custom facts
  const effectiveCustomText = (customText || customDescription || '').trim();

  // Trigger Live AWS Lambda Bedrock Analysis when user types / updates custom text
  useEffect(() => {
    let isCancelled = false;
    if (effectiveCustomText.length > 5) {
      setIsAnalyzing(true);
      analyzeSituationAsync(effectiveCustomText, selectedJurisdiction?.state || 'Maharashtra', activeCategory)
        .then((res) => {
          if (!isCancelled && res) {
            setAsyncAnalysis(res);
          }
        })
        .catch((err) => {
          console.warn('[LearnNormally] Async analysis error:', err);
        })
        .finally(() => {
          if (!isCancelled) setIsAnalyzing(false);
        });
    } else {
      setAsyncAnalysis(null);
      setIsAnalyzing(false);
    }
    return () => {
      isCancelled = true;
    };
  }, [effectiveCustomText, selectedJurisdiction?.state, activeCategory?.id]);

  const dynamicAnalysis = asyncAnalysis || (effectiveCustomText.length > 3
    ? analyzeSituation(effectiveCustomText, activeCategory)
    : (activeCategory ? analyzeSituation('', activeCategory) : null));

  const checklist = dynamicAnalysis?.evidenceChecklist
    ? dynamicAnalysis.evidenceChecklist
    : (activeCategory ? (EVIDENCE_CHECKLIST[activeCategory.id] || EVIDENCE_CHECKLIST.default) : []);

  // Active incident text for draft generator
  const effectiveIncidentText = effectiveCustomText || guide?.overview?.summary || '';

  const effectiveStatutes = dynamicAnalysis
    ? [
        ...dynamicAnalysis.constitutionalRights.map(r => r.title),
        ...dynamicAnalysis.statutoryViolations.map(s => s.title)
      ]
    : isCustomIssue
      ? ['Article 14 (Equality)', 'Article 21 (Dignity & Life)', 'BNSS Sec. 173 (Zero FIR)', 'RTI Act 2005 Sec. 6']
      : guide
        ? [
            ...guide.constitutionalRights.map(r => r.title),
            ...guide.statutoryViolations.map(s => s.title)
          ]
        : [];

  const localDocs = generateJurisdictionDocuments({
    categoryTitle: dynamicAnalysis?.customTitle || (isCustomIssue ? 'Citizen Grievance & Rights Assessment' : (activeCategory?.title || 'Citizen Grievance')),
    incidentText: effectiveIncidentText,
    jurisdiction: selectedJurisdiction,
    statutes: effectiveStatutes
  });

  const refCode = localDocs.refCode;
  const complaintDraft = dynamicAnalysis?.complaintDraft || localDocs.complaintDraft;
  const rtiDraft = dynamicAnalysis?.rtiDraft || localDocs.rtiDraft;

  const handleCopy = (text, docType) => {
    navigator.clipboard.writeText(text);
    setCopiedDoc(docType);
    setTimeout(() => setCopiedDoc(''), 2500);
  };

  const handlePrint = () => window.print();

  const handleOpenCitation = (id) => {
    setActiveCitationId(id);
    setIsLegalDrawerOpen(true);
  };

  const handleSelectCategory = (catId) => {
    const cat = ISSUE_CATEGORIES.find(c => c.id === catId) || { id: catId, title: 'Custom Issue' };
    setActiveCategory(cat);
    setActiveDetailTab('rights_laws');
    setCheckedItems({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomTextChange = (e) => {
    const raw = e.target.value;
    const result = scrubPII(raw);
    setCustomText(result.scrubbedText);
    setPiiStatus({ hasRedacted: result.hasRedacted, totalRedacted: result.totalRedacted });
  };

  const handleCustomVoiceTranscript = (transcript) => {
    const combined = customText ? `${customText} ${transcript}` : transcript;
    const result = scrubPII(combined);
    setCustomText(result.scrubbedText);
    setPiiStatus({ hasRedacted: result.hasRedacted, totalRedacted: result.totalRedacted });
  };

  const toggleCheck = (idx) => {
    setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#FAF8F5]">

      {/* =========================================================================
          VIEW 1: FULL ISSUE DIRECTORY LIST (When activeCategory is null)
          ========================================================================= */}
      {!activeCategory && (
        <div className="animate-fadeIn">
          {/* Top Horizontal Stepper */}
          <HowItWorks />

          {/* Issue Categories Directory */}
          <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">
            
            {/* Header + State/City Selector */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DFD9CE] pb-8 mb-8">
              <div className="max-w-xl">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-2">
                  Step 2 • Select Issue Category
                </span>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111827]">
                  What situation are you facing?
                </h1>
                <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                  Select any category to read your constitutional protections, identify violated rules, view authorities to approach, and download an official complaint letter.
                </p>
              </div>

              {/* State/City Selector Aligned to Right */}
              <div className="shrink-0 bg-white border border-[#DFD9CE] p-3.5 rounded-lg space-y-1.5 md:w-80 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs text-[#1B365D] font-bold">
                  <MapPin className="w-3.5 h-3.5 text-[#C2592B]" />
                  <span>Your Jurisdiction:</span>
                </div>
                <select
                  value={`${selectedJurisdiction.state}|${selectedJurisdiction.city}`}
                  onChange={(e) => {
                    const [state, city] = e.target.value.split('|');
                    const found = INDIAN_JURISDICTIONS.find(j => j.state === state && j.city === city);
                    if (found) setSelectedJurisdiction(found);
                  }}
                  className="w-full bg-[#FAF8F5] border border-[#DFD9CE] px-2.5 py-2 text-xs font-semibold text-[#1B365D] focus:outline-none focus:ring-1 focus:ring-[#1B365D]"
                >
                  {INDIAN_JURISDICTIONS.map((j, i) => (
                    <option key={i} value={`${j.state}|${j.city}`}>{j.city}, {j.state}</option>
                  ))}
                </select>
                <span className="text-[10px] text-[#6B7280] block">
                  Tailors complaint drafts to your police & legal aid HQ.
                </span>
              </div>
            </div>

            {/* List of 9 Categories — Full Width Spanning Left to Right */}
            <div className="border-t border-[#DFD9CE] w-full">
              {ALL_ISSUES_LIST.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectCategory(item.id)}
                  className="w-full text-left py-5 px-3 sm:px-4 border-b border-[#DFD9CE] transition-all hover:bg-white group cursor-pointer flex items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0 pr-4">
                    <span className="font-mono text-sm sm:text-base font-bold text-[#C4BAB0] group-hover:text-[#1B365D] transition-colors pt-0.5 shrink-0">
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-editorial text-base sm:text-lg font-bold text-[#111827] group-hover:text-[#1B365D] transition-colors mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-4">
                    <span className="hidden md:inline-block font-mono text-[11px] text-[#C2592B] bg-[#FFF5EE] px-3 py-1 border border-[#F8D7C4] whitespace-nowrap">
                      {item.law}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1B365D] group-hover:text-[#C2592B] transition-colors whitespace-nowrap">
                      <span>View Law</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Privacy note */}
            <div className="mt-8 pt-4 flex items-center gap-2 text-xs text-[#6B7280]">
              <Lock className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
              <span>
                Educational guidance mode. No private data is logged or shared. Free from legal jargon and hallucinations.
              </span>
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 2: CALM, EDITORIAL 4-TAB ISSUE DETAIL WORKSPACE (max-w-4xl, centered)
          ========================================================================= */}
      {activeCategory && (
        <div className="max-w-4xl mx-auto px-6 py-8 sm:py-10 animate-fadeIn space-y-8">

          {/* ── TOP BAR: Back Button + Quick Jurisdiction Indicator ── */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E2DDD5] pb-4">
            <button
              onClick={handleBackToList}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white hover:bg-[#FAF8F5] border border-[#1B365D] text-[#1B365D] hover:text-[#C2592B] text-xs font-bold rounded-md transition-all shadow-xs cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>← Back to All Issues</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <MapPin className="w-3.5 h-3.5 text-[#C2592B]" />
              <span>Jurisdiction: <strong className="text-[#111827]">{selectedJurisdiction.city}, {selectedJurisdiction.state}</strong></span>
            </div>
          </div>

          {/* ── CONCISE ISSUE HEADER: Tag + Bold Serif Title + 2-Line Summary ── */}
          <div className="space-y-3 pb-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-[#C2592B] bg-[#FFF5EE] px-2.5 py-0.5 border border-[#F8D7C4] rounded">
                {dynamicAnalysis?.badge || activeCategory.badge || 'Verified Indian Law'}
              </span>
              <span className="text-xs font-mono text-[#9CA3AF]">
                Statutory Reference Guide
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
              {dynamicAnalysis?.customTitle || (isCustomIssue ? 'Custom Citizen Issue Assessment' : activeCategory.title)}
            </h1>

            <p className="max-w-2xl text-base text-[#374151] leading-[1.7]">
              {dynamicAnalysis?.customSummary || (isCustomIssue 
                ? 'Type or speak your factual scenario below to extract matching fundamental rights, statutory violations, competent authorities, and produce tailored complaint drafts.'
                : (guide?.overview?.summary || 'Structured guidance covering applicable constitutional rights, statutory violations, authorities to approach, and official complaint templates.'))}
            </p>
          </div>

          {/* If Custom Issue, show statement input bar right under header */}
          {isCustomIssue && (
            <div className="bg-[#F5F1EB] p-5 sm:p-6 border-b-2 border-[#1B365D] rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#1B365D] uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C2592B]" />
                  <span>Your Statement of Facts:</span>
                </span>
                <VoiceInput onTranscript={handleCustomVoiceTranscript} currentLanguage="en" />
              </div>

              <textarea
                value={customText}
                onChange={handleCustomTextChange}
                rows={3}
                placeholder="E.g., An officer demanded cash to clear my trade permit, or college authorities withheld my exam admit card over unverified fees..."
                className="w-full bg-white border border-[#DFD9CE] focus:border-[#1B365D] p-3.5 text-sm text-[#111827] focus:outline-none leading-relaxed resize-none rounded shadow-xs"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6B7280]">
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
                  <span>Client-side PII Shield active (Aadhaar & phone numbers scrubbed automatically).</span>
                </div>
                <div className="flex items-center gap-2">
                  {isAnalyzing && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#1B365D] bg-[#EBF2FA] px-2.5 py-0.5 border border-[#B8CEE8] font-semibold rounded">
                      <Loader2 className="w-3 h-3 animate-spin text-[#C2592B]" />
                      <span>Analyzing Indian statutes with Amazon Bedrock...</span>
                    </span>
                  )}
                  {piiStatus.hasRedacted && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#166534] bg-[#F0FDF4] px-2 py-0.5 border border-[#86EFAC] font-semibold rounded">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>{piiStatus.totalRedacted} identifiers redacted</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── 4-TAB HORIZONTAL ACTION WORKSPACE ── */}
          <div className="border-b border-[#E2DDD5] flex flex-wrap sm:flex-nowrap gap-1 sm:gap-2">
            {[
              { id: 'rights_laws', label: '1. Your Rights & Laws', icon: Scale },
              { id: 'authorities', label: '2. Who to Approach', icon: Shield },
              { id: 'evidence', label: '3. Evidence Checklist', icon: CheckCircle2 },
              { id: 'complaint', label: '4. Complaint & RTI Draft', icon: FileText }
            ].map((tab) => {
              const isActive = activeDetailTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveDetailTab(tab.id);
                  }}
                  className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px whitespace-nowrap cursor-pointer rounded-t-md ${
                    isActive
                      ? 'border-[#1B365D] text-[#1B365D] bg-white shadow-xs'
                      : 'border-transparent text-[#6B7280] hover:text-[#111827] hover:border-[#DFD9CE]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#C2592B]' : 'text-[#9CA3AF]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* =========================================================================
              TAB 1: YOUR RIGHTS & LAWS
              ========================================================================= */}
          {activeDetailTab === 'rights_laws' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Constitutional Protections */}
              <div className="space-y-4">
                <div className="border-b border-[#E2DDD5] pb-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-1">
                    Part A • Constitutional Guarantees
                  </span>
                  <h2 className="font-editorial text-xl font-bold text-[#111827]">
                    Fundamental Protections Under the Constitution of India
                  </h2>
                </div>

                <div className="divide-y divide-[#E2DDD5]">
                  {(dynamicAnalysis?.constitutionalRights || (isCustomIssue 
                    ? [
                        { id: 'art-14', title: 'Article 14 — Equality Before the Law & Equal Protection', type: 'Fundamental Right', exp: 'The State cannot act arbitrarily. Guarantees equal treatment and protects every person from arbitrary administrative abuse or disparate treatment without reasonable classification.' },
                        { id: 'art-21', title: 'Article 21 — Protection of Life, Dignity & Personal Liberty', type: 'Inalienable Right', exp: 'Encompasses right to a dignified existence, privacy, and protection against coercion, physical intimidation, unlawful harassment, or extortion of basic entitlements.' },
                        { id: 'art-22', title: 'Article 22 — Safeguards Against Arbitrary Detention', type: 'Fundamental Protection', exp: 'Guarantees the right to know the grounds of arrest immediately, access to legal counsel of choice, and production before a judicial magistrate within 24 hours.' }
                      ]
                    : guide?.constitutionalRights || []
                  )).map((item, idx) => {
                    const citationKey = item.id || (item.title.includes('21') ? 'art-21'
                      : item.title.includes('14') ? 'art-14'
                      : item.title.includes('19') ? 'art-19'
                      : item.title.includes('39') ? 'art-14'
                      : 'art-22');

                    return (
                      <div key={idx} className="py-6 space-y-3">
                        {/* Top row: Badge + Tag + "Read exact law →" */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <CitationPill
                              citationId={citationKey}
                              label={item.title}
                              onClick={handleOpenCitation}
                              variant="navy"
                            />
                            {item.type && (
                              <span className="font-mono text-[10px] text-[#6B7280] bg-[#F3EFE8] px-2 py-0.5 border border-[#DFD9CE] rounded">
                                {item.type}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => handleOpenCitation(citationKey)}
                            className="text-xs font-mono font-semibold text-[#1B365D] hover:text-[#C2592B] transition-colors underline underline-offset-4 flex items-center gap-1 cursor-pointer"
                          >
                            <span>Read exact law</span>
                            <span>→</span>
                          </button>
                        </div>

                        {/* Bottom row: Full explanation paragraph constrained to max-w-2xl with 1.7 line-height */}
                        <p className="max-w-2xl text-base text-[#374151] leading-[1.7]">
                          {item.explanation || item.exp}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Statutory Violations */}
              <div className="space-y-4 pt-4">
                <div className="border-b border-[#E2DDD5] pb-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-1">
                    Part B • Governing Statutes & Penal Provisions
                  </span>
                  <h2 className="font-editorial text-xl font-bold text-[#111827]">
                    Rules, Enactments or Regulations Potentially Violated
                  </h2>
                </div>

                <div className="divide-y divide-[#E2DDD5]">
                  {(dynamicAnalysis?.statutoryViolations || (isCustomIssue 
                    ? [
                        { id: 'bnss-173', title: 'BNSS 2023 Section 173 — Mandatory Registration of Zero FIR', type: 'Criminal Procedure', exp: 'Any police station is legally required to record information of any cognisable offence and issue a free copy of the FIR immediately, even if the incident occurred outside their jurisdiction.' },
                        { id: 'rti-sec-6', title: 'RTI Act 2005 Section 6(1) — Right to Information Request', type: 'Transparency Statute', exp: 'Empowers any citizen to demand certified file movement records, written justifications, and progress logs from public authorities within a strict 30-day statutory window.' },
                        { id: 'bnss-35', title: 'BNSS 2023 Section 35 & 36 — Arrest Safeguards & Guidelines', type: 'Judicial Directive', exp: 'Codifies D.K. Basu safeguards: written memo of arrest, mandatory notification to family or legal representative, and right to medical examination.' }
                      ]
                    : guide?.statutoryViolations || []
                  )).map((item, idx) => {
                    const citationKey = item.id || (item.title.toLowerCase().includes('ugc') ? 'ugc-reg-7'
                      : item.title.toLowerCase().includes('173') || item.title.toLowerCase().includes('166') ? 'bnss-173'
                      : item.title.toLowerCase().includes('posh') ? 'posh-sec-4'
                      : item.title.toLowerCase().includes('rti') ? 'rti-sec-6'
                      : 'bnss-35');

                    return (
                      <div key={idx} className="py-6 space-y-3">
                        {/* Top row: Badge + Tag + "Read exact law →" */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <CitationPill
                              citationId={citationKey}
                              label={item.title}
                              onClick={handleOpenCitation}
                              variant="saffron"
                            />
                            {item.type && (
                              <span className="font-mono text-[10px] text-[#6B7280] bg-[#F3EFE8] px-2 py-0.5 border border-[#DFD9CE] rounded">
                                {item.type}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => handleOpenCitation(citationKey)}
                            className="text-xs font-mono font-semibold text-[#1B365D] hover:text-[#C2592B] transition-colors underline underline-offset-4 flex items-center gap-1 cursor-pointer"
                          >
                            <span>Read exact law</span>
                            <span>→</span>
                          </button>
                        </div>

                        {/* Bottom row: Full explanation paragraph */}
                        <p className="max-w-2xl text-base text-[#374151] leading-[1.7]">
                          {item.explanation || item.exp}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Next Step Primary Button */}
              <div className="pt-6 border-t border-[#E2DDD5] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDetailTab('authorities');
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B365D] hover:bg-[#132845] text-white text-sm font-bold rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  <span>Next: Who to Approach</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =========================================================================
              TAB 2: WHO TO APPROACH
              ========================================================================= */}
          {activeDetailTab === 'authorities' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2DDD5] pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-1">
                    Competent Forums & Officers
                  </span>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                    Authorities with Jurisdiction in Your Case
                  </h2>
                </div>

                <div className="bg-[#FAF8F5] border border-[#DFD9CE] px-3 py-1.5 rounded text-xs font-semibold text-[#1B365D] flex items-center gap-1.5 self-start">
                  <MapPin className="w-3.5 h-3.5 text-[#C2592B]" />
                  <span>{selectedJurisdiction.city}, {selectedJurisdiction.state}</span>
                </div>
              </div>

              <div className="divide-y divide-[#E2DDD5]">
                {(dynamicAnalysis?.authorities
                  ? dynamicAnalysis.authorities.map((auth, idx) => ({
                      ...auth,
                      priorityBadge: idx === 0
                        ? 'Priority 1 • Immediate Statutory Authority'
                        : idx === 1
                          ? 'Priority 2 • Free Legal Representation / Emergency Response'
                          : 'Priority 3 • Oversight & Independent Commission'
                    }))
                  : isCustomIssue 
                    ? [
                        { 
                          name: `Station House Officer / ${selectedJurisdiction.policeHQ}`, 
                          role: 'Immediate Statutory Authority', 
                          priorityBadge: 'Priority 1 • Police Station / Zero FIR',
                          action: `Direct filing of formal complaint or Zero FIR under Section 173 BNSS in ${selectedJurisdiction.city}. Officer is statutorily mandated to issue free copy with GD / Entry token.` 
                        },
                        { 
                          name: selectedJurisdiction.dlsa, 
                          role: 'Legal Aid & Protection Body', 
                          priorityBadge: 'Priority 2 • Free Legal Representation',
                          action: 'Provides pro bono advocates and confidential legal aid under Section 12 of the Legal Services Authorities Act for eligible citizens without fee.' 
                        },
                        { 
                          name: 'CPGRAMS Central Public Grievance Portal', 
                          role: 'Executive Oversight & Escalation', 
                          priorityBadge: 'Priority 3 • National Administrative Escalation',
                          action: 'Online escalation portal directly monitored by the Department of Administrative Reforms & Public Grievances for executive inaction or corruption.' 
                        }
                      ]
                    : (guide?.appropriateAuthorities || []).map((auth, idx) => ({
                        ...auth,
                        priorityBadge: idx === 0 
                          ? 'Priority 1 • Immediate Internal Forum' 
                          : idx === 1 
                            ? 'Priority 2 • Police / Statutory Authority' 
                            : 'Priority 3 • Commission / Oversight Body'
                      }))
                ).map((auth, idx) => (
                  <div key={idx} className="py-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#C2592B] bg-[#FFF5EE] px-2.5 py-0.5 border border-[#F8D7C4] rounded">
                        #{idx + 1}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#1B365D] bg-[#EBF2FA] px-2.5 py-0.5 rounded border border-[#B8CEE8]">
                        {auth.priorityBadge || auth.role}
                      </span>
                      <span className="text-[11px] font-mono text-[#9CA3AF]">
                        {auth.role}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#111827]">
                      {auth.name}
                    </h3>

                    <p className="max-w-2xl text-base text-[#374151] leading-[1.7]">
                      {auth.action || auth.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Next Step Primary Button */}
              <div className="pt-6 border-t border-[#E2DDD5] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDetailTab('evidence');
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B365D] hover:bg-[#132845] text-white text-sm font-bold rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  <span>Next: Evidence Checklist</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =========================================================================
              TAB 3: EVIDENCE CHECKLIST
              ========================================================================= */}
          {activeDetailTab === 'evidence' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="border-b border-[#E2DDD5] pb-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold">
                    Admissible Evidence Portfolio
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1B365D] bg-[#EBF2FA] px-3 py-1 rounded border border-[#B8CEE8]">
                    {checkedCount} of {checklist.length} items ready
                  </span>
                </div>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                  Preserve Critical Evidence Before Filing
                </h2>
                <p className="max-w-2xl text-sm text-[#4B5563] leading-relaxed">
                  Under the Bharatiya Sakshya Adhiniyam (BSA 2023), early preservation of contemporaneous records ensures strong legal admissibility before inquiry committees and courts.
                </p>
              </div>

              {/* Interactive Roomy Checklist */}
              <div className="bg-[#FAF8F5] border border-[#E2DDD5] rounded-xl p-6 sm:p-8 space-y-4">
                <div className="space-y-3.5">
                  {checklist.map((item, idx) => (
                    <label 
                      key={idx} 
                      className={`flex items-start gap-3.5 p-3.5 rounded-lg border transition-all cursor-pointer ${
                        checkedItems[idx] 
                          ? 'bg-white border-[#1B365D] shadow-xs' 
                          : 'bg-[#FAF8F5] hover:bg-white border-[#E2DDD5]'
                      }`}
                    >
                      <div className={`w-5 h-5 shrink-0 mt-0.5 rounded border transition-all flex items-center justify-center ${
                        checkedItems[idx]
                          ? 'bg-[#1B365D] border-[#1B365D]'
                          : 'bg-white border-[#DFD9CE]'
                      }`}>
                        {checkedItems[idx] && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                      </div>
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={!!checkedItems[idx]} 
                        onChange={() => toggleCheck(idx)} 
                      />
                      <span className={`text-sm sm:text-base leading-[1.6] transition-colors ${
                        checkedItems[idx] ? 'text-[#6B7280] line-through' : 'text-[#111827] font-medium'
                      }`}>
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Plain-English Practical Evidence Tips */}
              <div className="bg-white border border-[#E2DDD5] rounded-xl p-6 space-y-3">
                <h4 className="font-editorial font-bold text-sm text-[#111827] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                  <span>Plain-Language Rules for Digital Evidence (BSA 2023 Sec. 63)</span>
                </h4>
                <ul className="text-xs text-[#4B5563] space-y-2 list-disc pl-4 leading-relaxed">
                  <li><strong>Do not crop screenshots:</strong> Always take full device screen captures showing the top status bar (date, time, battery) and sender contact details.</li>
                  <li><strong>Export chat history with media:</strong> Back up chats as raw <code>.txt</code> export files before blocking numbers so message hashes remain verifiable.</li>
                  <li><strong>Keep medical slips:</strong> Any prescription, outpatient slip, or casualty receipt is admissible as objective contemporaneous injury evidence.</li>
                </ul>
              </div>

              {/* Next Step Primary Button */}
              <div className="pt-6 border-t border-[#E2DDD5] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDetailTab('complaint');
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B365D] hover:bg-[#132845] text-white text-sm font-bold rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  <span>Next: Complaint & RTI Draft</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =========================================================================
              TAB 4: COMPLAINT & RTI DRAFT
              ========================================================================= */}
          {activeDetailTab === 'complaint' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2DDD5] pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C2592B] font-bold block mb-1">
                    Ready-To-File Official Templates
                  </span>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                    Jurisdiction-Aware Complaint & RTI Application
                  </h2>
                </div>

                {/* State/City Quick Selector */}
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
                  <select
                    value={`${selectedJurisdiction.state}|${selectedJurisdiction.city}`}
                    onChange={(e) => {
                      const [state, city] = e.target.value.split('|');
                      const found = INDIAN_JURISDICTIONS.find(j => j.state === state && j.city === city);
                      if (found) setSelectedJurisdiction(found);
                    }}
                    className="bg-white border border-[#DFD9CE] px-2.5 py-1 text-xs font-semibold text-[#1B365D] rounded focus:outline-none focus:ring-1 focus:ring-[#1B365D]"
                  >
                    {INDIAN_JURISDICTIONS.map((j, i) => (
                      <option key={i} value={`${j.state}|${j.city}`}>{j.city}, {j.state}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Document Selector Tabs */}
              <div className="flex items-center gap-2 border-b border-[#E2DDD5] pb-3">
                <button
                  type="button"
                  onClick={() => setActiveDraftDoc('complaint')}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeDraftDoc === 'complaint'
                      ? 'bg-[#1B365D] text-white shadow-xs'
                      : 'bg-[#FAF8F5] text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>1. Formal Grievance / Zero FIR (BNSS 173)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveDraftDoc('rti')}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeDraftDoc === 'rti'
                      ? 'bg-[#1B365D] text-white shadow-xs'
                      : 'bg-[#FAF8F5] text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>2. RTI Act 2005 Follow-Up Application</span>
                </button>
              </div>

              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F5] p-3.5 rounded-lg border border-[#E2DDD5]">
                <div className="text-xs text-[#6B7280]">
                  Addressed Authority: <strong className="text-[#111827]">{selectedJurisdiction.policeHQ}</strong>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(activeDraftDoc === 'complaint' ? complaintDraft : rtiDraft, activeDraftDoc)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1B365D] hover:bg-[#132845] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shadow-xs"
                  >
                    {copiedDoc === activeDraftDoc ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedDoc === activeDraftDoc ? 'Copied to Clipboard!' : 'Copy Draft'}</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-[#FAF8F5] text-[#111827] border border-[#DFD9CE] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Save as PDF / Print</span>
                  </button>
                </div>
              </div>

              {/* High-Contrast Paper Document Preview */}
              <div className="bg-white border border-[#E2DDD5] rounded-xl p-6 sm:p-8 shadow-sm">
                <pre className="text-xs font-mono text-[#111827] whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                  {activeDraftDoc === 'complaint' ? complaintDraft : rtiDraft}
                </pre>
              </div>

              {/* Official Portals Links */}
              <div className="pt-4 border-t border-[#E2DDD5] space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold block">
                  Submit Online at Verified National Portals:
                </span>
                <div className="flex flex-wrap gap-4 text-xs font-semibold">
                  <a href="https://pgportal.gov.in" target="_blank" rel="noreferrer" className="text-[#1B365D] hover:text-[#C2592B] underline underline-offset-4 flex items-center gap-1">
                    CPGRAMS Portal <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a href="https://antiragging.in" target="_blank" rel="noreferrer" className="text-[#1B365D] hover:text-[#C2592B] underline underline-offset-4 flex items-center gap-1">
                    UGC Anti-Ragging Cell <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="text-[#1B365D] hover:text-[#C2592B] underline underline-offset-4 flex items-center gap-1">
                    National Cybercrime Reporting <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a href="https://nalsa.gov.in" target="_blank" rel="noreferrer" className="text-[#1B365D] hover:text-[#C2592B] underline underline-offset-4 flex items-center gap-1">
                    NALSA Free Legal Aid <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

      {/* Slide-over Legal Verification Drawer */}
      <LegalDrawer
        isOpen={isLegalDrawerOpen}
        citationId={activeCitationId}
        onClose={() => setIsLegalDrawerOpen(false)}
      />
    </div>
  );
}
