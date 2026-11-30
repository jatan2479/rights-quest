import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Stage1Story from './Stage1Story';
import Stage2Rights from './Stage2Rights';
import Stage3ChoosePath from './Stage3ChoosePath';
import Stage4BuildCase from './Stage4BuildCase';
import Stage5Roadmap from './Stage5Roadmap';
import LegalDrawer from '../LegalDrawer';
import { QUEST_PRESETS, resolveDynamicScenario } from './questScenarios';
import { awsBackendService } from '../../services/mockAwsService';
import { useLanguage } from '../../context/LanguageContext';
import {
  ShieldCheck,
  Briefcase,
  X,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Compass,
  ChevronDown,
  LogOut,
  Maximize2,
  Minimize2
} from 'lucide-react';

/**
 * QuestGame — True Full-Screen Graphic-Novel Courtroom Theater Mode (100vw x 100vh)
 * Features:
 * - Native Browser Fullscreen API support (document.documentElement.requestFullscreen() / document.exitFullscreen())
 * - Clean "Exit Quest (Esc)" button in top-right corner
 * - Sleek, minimal translucent HUD bar with clean typographic stage indicators (01 The Incident, 02 Your Rights, etc.)
 * - Rich graphic-novel palette & dynamic multi-scenario adaptiveness
 */
export default function QuestGame({
  selectedCategory,
  customDescription = '',
  initialAnalysis = null,
  onExitQuest,
  onSwitchToModeA
}) {
  const { t } = useLanguage();
  const [manualPresetId, setManualPresetId] = useState(null);
  const [isCaseMenuOpen, setIsCaseMenuOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));

  const scenario = manualPresetId
    ? QUEST_PRESETS[manualPresetId]
    : resolveDynamicScenario({ selectedCategory, customDescription, initialAnalysis });

  const [currentStage, setCurrentStage] = useState(1);
  const [caseStrength, setCaseStrength] = useState(25);
  const [discoveredClues, setDiscoveredClues] = useState([]);
  const [collectedEvidence, setCollectedEvidence] = useState([]);
  const [chosenAuthority, setChosenAuthority] = useState('');

  // Drawers
  const [activeCitationId, setActiveCitationId] = useState(null);
  const [isLegalDrawerOpen, setIsLegalDrawerOpen] = useState(false);
  const [isEvidenceDrawerOpen, setIsEvidenceDrawerOpen] = useState(false);

  const resetQuestState = () => {
    setCurrentStage(1);
    setCaseStrength(25);
    setDiscoveredClues([]);
    setCollectedEvidence([]);
    setChosenAuthority('');
  };

  useEffect(() => {
    resetQuestState();
  }, [selectedCategory?.id, customDescription, manualPresetId]);

  // Sync session anonymously
  useEffect(() => {
    awsBackendService
      .saveUserProgress({
        scenarioId: scenario.id,
        currentStage,
        category: selectedCategory?.id,
        caseStrength
      })
      .catch(() => {});
  }, [currentStage, scenario.id, selectedCategory?.id, caseStrength]);

  // Lock page body scroll
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Listen to fullscreen changes (e.g. user pressing Esc or F11)
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  // Keyboard shortcut: Esc exits fullscreen or quest
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isLegalDrawerOpen) {
          setIsLegalDrawerOpen(false);
        } else if (isEvidenceDrawerOpen) {
          setIsEvidenceDrawerOpen(false);
        } else if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onExitQuest();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLegalDrawerOpen, isEvidenceDrawerOpen, onExitQuest]);

  // Toggle native browser fullscreen
  const toggleNativeFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleExitQuest = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onExitQuest();
  };

  const handleOpenDrawer = (citationId) => {
    if (!citationId) return;
    setActiveCitationId(citationId);
    setIsLegalDrawerOpen(true);
  };

  const handleUnlockEvidence = (evidenceItem) => {
    setCollectedEvidence((prev) => {
      if (prev.some((e) => e.id === evidenceItem.id)) return prev;
      return [...prev, evidenceItem];
    });
  };

  const handleDiscoverClue = (clueId) => {
    setDiscoveredClues((prev) => (prev.includes(clueId) ? prev : [...prev, clueId]));
  };

  // Clean stage indicators (localized)
  const stageSteps = t.questStages || [
    { num: '01', id: 1, label: 'The Incident' },
    { num: '02', id: 2, label: 'Your Rights' },
    { num: '03', id: 3, label: 'Strategic Choice' },
    { num: '04', id: 4, label: 'Build The Case' },
    { num: '05', id: 5, label: 'Action Roadmap' }
  ];

  return (
    <div className="fixed inset-0 z-50 w-screen min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col overflow-y-auto md:overflow-hidden select-none font-sans">
      {/* =====================================================================
          WARM ARCHIVAL EDITORIAL HUD BAR
          ===================================================================== */}
      <header className="shrink-0 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-[#E5DFD5] px-3 sm:px-6 flex items-center justify-between gap-3 sm:gap-6 z-40 shadow-xs">
        
        {/* LEFT: Scenario Selector */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex w-8 h-8 rounded-md bg-[#1B365D] items-center justify-center shrink-0 shadow-xs">
            <Compass className="w-4 h-4 text-[#FAF8F5]" />
          </div>

          <div className="min-w-0 relative">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCaseMenuOpen((o) => !o)}
                className="flex items-center gap-1.5 text-left group cursor-pointer"
                title="Switch Quest Scenario"
              >
                <span className="font-editorial text-xs sm:text-sm font-bold text-[#111827] truncate max-w-[170px] sm:max-w-[260px] group-hover:text-[#C2592B] transition-colors">
                  {scenario.title}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
              </button>

              {scenario.isAdaptedCustom && !manualPresetId && (
                <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#F8D7C4] text-[11px] font-semibold text-[#C2592B]">
                  <Sparkles className="w-2.5 h-2.5 text-[#C2592B]" />
                  {t.questAdaptedBadge}
                </span>
              )}
            </div>

            <p className="hidden md:block text-xs text-[#6B7280] truncate max-w-[340px]">
              {scenario.subtitle}
            </p>

            {/* Dropdown Case Selector */}
            {isCaseMenuOpen && (
              <div className="absolute left-0 top-11 w-72 bg-white border border-[#E5DFD5] rounded-xl shadow-paper-lg p-2.5 z-50 text-[#1F2937]">
                <div className="px-2.5 py-1.5 border-b border-[#E5DFD5] mb-1">
                  <span className="text-xs font-semibold text-[#C2592B]">
                    {t.questSelectScenario}
                  </span>
                </div>
                {Object.values(QUEST_PRESETS).map((preset) => {
                  const isActive = scenario.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setManualPresetId(preset.id);
                        setIsCaseMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex flex-col gap-0.5 cursor-pointer ${
                        isActive
                          ? 'bg-[#1B365D] text-white font-bold'
                          : 'hover:bg-[#F3EFE8] text-[#111827] font-medium'
                      }`}
                    >
                      <span>{preset.shortLabel}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          isActive ? 'text-sky-200' : 'text-[#6B7280]'
                        }`}
                      >
                        {preset.subtitle.split('•')[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* CENTER: Minimalist Typographic Stage Tracker */}
        <nav className="hidden xl:flex items-center gap-5">
          {stageSteps.map((st, idx) => {
            const isCurrent = currentStage === st.id;
            const isDone = currentStage > st.id;
            const canJump = st.id <= currentStage;

            return (
              <React.Fragment key={st.id}>
                <button
                  type="button"
                  disabled={!canJump}
                  onClick={() => canJump && setCurrentStage(st.id)}
                  className={`group flex items-baseline gap-1.5 text-xs font-mono transition-all pb-1 border-b-2 cursor-pointer disabled:cursor-default ${
                    isCurrent
                      ? 'border-[#C2592B] text-[#1B365D] font-bold'
                      : isDone
                      ? 'border-[#86EFAC] text-[#166534] hover:text-[#111827]'
                      : 'border-transparent text-[#9CA3AF]'
                  }`}
                >
                  <span className={isCurrent ? 'text-[#C2592B]' : isDone ? 'text-[#16A34A]' : 'text-[#9CA3AF]'}>
                    {st.num}
                  </span>
                  <span className="font-sans font-medium tracking-wide">
                    {st.label}
                  </span>
                </button>

                {idx < stageSteps.length - 1 && (
                  <span className="text-[#D5CEC3] text-xs select-none">—</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Compact Stage pill for mobile */}
        <div className="xl:hidden text-[11px] font-mono font-bold text-[#1B365D] bg-[#EBF2FA] border border-[#B8CEE8] px-2.5 py-1 rounded-md">
          Stage {currentStage}/5
        </div>

        {/* RIGHT: Clean 1px Bordered Subtle Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          
          {/* Case Strength Meter (Clean Minimal Archival Pill) */}
          <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-[#FAF8F5] border border-[#DFD8CC]">
            <ShieldCheck
              className={`w-4 h-4 shrink-0 ${
                caseStrength >= 75
                  ? 'text-[#16A34A]'
                  : caseStrength >= 45
                  ? 'text-[#D97706]'
                  : 'text-[#1B365D]'
              }`}
            />
            <div className="w-20">
              <div className="flex items-center justify-between text-[9px] font-mono uppercase text-[#6B7280] mb-0.5">
                <span>Strength</span>
                <strong className="text-[#111827]">{caseStrength}%</strong>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#E2DDD5] overflow-hidden">
                <motion.div
                  animate={{ width: `${caseStrength}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className={`h-full rounded-full ${
                    caseStrength >= 75
                      ? 'bg-[#16A34A]'
                      : caseStrength >= 45
                      ? 'bg-[#D97706]'
                      : 'bg-[#1B365D]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Evidence Button */}
          <button
            type="button"
            onClick={() => setIsEvidenceDrawerOpen(true)}
            className="px-2.5 sm:px-3 py-1.5 rounded-md bg-[#FAF8F5] hover:bg-[#F3EFE8] text-[#111827] text-xs font-mono font-semibold border border-[#DFD8CC] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
            title="View Collected Evidence Bag"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#C2592B] shrink-0" />
            <span className="hidden md:inline">Evidence</span>
            <span className="text-[11px] font-bold text-[#1B365D]">
              ({collectedEvidence.length}/3)
            </span>
          </button>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={toggleNativeFullscreen}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-md bg-[#FAF8F5] hover:bg-[#F3EFE8] text-[#374151] hover:text-[#111827] border border-[#DFD8CC] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden lg:inline">{isFullscreen ? 'Exit Full' : 'Fullscreen'}</span>
          </button>

          {/* Exit Quest Button */}
          <button
            type="button"
            onClick={handleExitQuest}
            className="px-2.5 sm:px-3 py-1.5 rounded-md bg-white hover:bg-[#FEF2F2] text-[#B91C1C] border border-[#E2DDD5] hover:border-[#FCA5A5] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
            title="Exit Quest (Esc)"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.questExit}</span>
          </button>
        </div>
      </header>

      {/* Click-away overlay for Case Switcher */}
      {isCaseMenuOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsCaseMenuOpen(false)}
        />
      )}

      {/* =====================================================================
          CENTER FULL-HEIGHT GAME STAGE VIEWPORT
          ===================================================================== */}
      <main className="flex-1 relative flex flex-col overflow-y-auto md:overflow-hidden">
        {currentStage === 1 && (
          <Stage1Story
            scenario={scenario}
            discoveredClues={discoveredClues}
            onDiscoverClue={handleDiscoverClue}
            onNextStage={() => setCurrentStage(2)}
            onUnlockEvidence={handleUnlockEvidence}
            onOpenDrawer={handleOpenDrawer}
            setCaseStrength={setCaseStrength}
          />
        )}

        {currentStage === 2 && (
          <Stage2Rights
            scenario={scenario}
            onNextStage={() => setCurrentStage(3)}
            onOpenDrawer={handleOpenDrawer}
            onUnlockEvidence={handleUnlockEvidence}
            setCaseStrength={setCaseStrength}
          />
        )}

        {currentStage === 3 && (
          <Stage3ChoosePath
            scenario={scenario}
            onNextStage={() => setCurrentStage(4)}
            onOpenDrawer={handleOpenDrawer}
            onUnlockEvidence={handleUnlockEvidence}
            setCaseStrength={setCaseStrength}
          />
        )}

        {currentStage === 4 && (
          <Stage4BuildCase
            scenario={scenario}
            onNextStage={(auth) => {
              if (auth) setChosenAuthority(auth);
              setCurrentStage(5);
            }}
            onUnlockEvidence={handleUnlockEvidence}
            onOpenDrawer={handleOpenDrawer}
            setCaseStrength={setCaseStrength}
          />
        )}

        {currentStage === 5 && (
          <Stage5Roadmap
            scenario={scenario}
            caseStrength={caseStrength}
            collectedEvidence={collectedEvidence}
            chosenAuthority={chosenAuthority}
            onRestart={resetQuestState}
            onSwitchToModeA={onSwitchToModeA}
            onOpenDrawer={handleOpenDrawer}
          />
        )}
      </main>

      {/* =====================================================================
          EVIDENCE BAG DRAWER (Warm Archival Paper Overlay)
          ===================================================================== */}
      <AnimatePresence>
        {isEvidenceDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsEvidenceDrawerOpen(false)}
            className="fixed inset-0 z-[60] bg-[#0F172A]/70 backdrop-blur-xs flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FDFBF7] border-l-2 border-[#1C1917] h-full flex flex-col shadow-2xl text-[#1C1917]"
            >
              <div className="p-5 border-b-2 border-[#1C1917] bg-[#FAF8F5] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#1B365D] text-white flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-base font-bold text-[#1C1917]">
                      Admissible Evidence Bag
                    </h3>
                    <span className="text-[10px] font-mono text-[#6B7280]">
                      Preserved under BSA 2023 Sec. 63
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsEvidenceDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-white border border-[#DFD9CE] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 overflow-y-auto space-y-3">
                {collectedEvidence.length === 0 ? (
                  <div className="p-6 text-center rounded-2xl bg-white border-2 border-dashed border-[#DFD9CE] text-xs text-[#6B7280] space-y-2">
                    <Briefcase className="w-6 h-6 mx-auto text-[#C2592B] opacity-70" />
                    <p>
                      Your evidence bag is empty. Click the glowing clue pins in Stage 1 to collect material facts!
                    </p>
                  </div>
                ) : (
                  collectedEvidence.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border-2 border-[#1C1917] shadow-[2px_2px_0_#1C1917] space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-[#1B365D] flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                          <span>{item.title}</span>
                        </span>
                        {item.citationId && (
                          <button
                            type="button"
                            onClick={() => handleOpenDrawer(item.citationId)}
                            className="shrink-0 text-[10px] font-mono font-bold text-[#C2592B] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>Read Law</span>
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-[#4B5563] leading-relaxed">{item.description}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="p-4 border-t-2 border-[#1C1917] bg-[#FAF8F5]">
                <button
                  type="button"
                  onClick={() => setIsEvidenceDrawerOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#132742] text-white text-xs font-bold border-2 border-[#1C1917] shadow-[2px_2px_0_#1C1917] transition-all cursor-pointer"
                >
                  Return to Case
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legal Drawer */}
      <div className="relative z-[70]">
        <LegalDrawer
          citationId={activeCitationId}
          isOpen={isLegalDrawerOpen}
          onClose={() => setIsLegalDrawerOpen(false)}
        />
      </div>
    </div>
  );
}
