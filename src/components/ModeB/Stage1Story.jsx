import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IllustratedEnvironment from './IllustratedEnvironment';
import CharacterPortrait from './CharacterPortrait';
import VisualNovelDialogueBox from './VisualNovelDialogueBox';
import { Search, CheckCircle2, BookOpen, X, MapPin } from 'lucide-react';

/**
 * Stage 1: Scene Investigation (Interactive 2.5D Hotspots + Smooth Camera Zoom)
 * Player reads the 2-line opening scene confrontation and clicks 3 glowing hotspots
 * positioned over architectural props in the scene. Each click smoothly zooms
 * the 2.5D camera in and unlocks admissible evidence into the player's bag.
 */
export default function Stage1Story({
  scenario,
  onNextStage,
  onUnlockEvidence,
  onOpenDrawer,
  discoveredClues = [],
  onDiscoverClue,
  setCaseStrength
}) {
  const { stage1, protagonist, antagonist, environment } = scenario;
  const [dialogueStep, setDialogueStep] = useState(0);
  const [activeZoomClue, setActiveZoomClue] = useState(null);

  // Reset step when scenario changes
  useEffect(() => {
    setDialogueStep(0);
    setActiveZoomClue(null);
  }, [scenario.id]);

  const introLines = stage1.introLines || [];
  const hotspots = stage1.hotspots || [];
  const allCluesFound = discoveredClues.length >= hotspots.length;

  const activeLine =
    allCluesFound && dialogueStep >= introLines.length
      ? {
          speaker: 'protagonist',
          name: `${protagonist.name} (You)`,
          role: protagonist.role,
          mood: 'determined',
          text: stage1.readyLine
        }
      : introLines[Math.min(dialogueStep, introLines.length - 1)] || introLines[0];

  const handleClueClick = (clue) => {
    setActiveZoomClue(clue);
    if (!discoveredClues.includes(clue.id)) {
      if (onDiscoverClue) onDiscoverClue(clue.id);
      if (setCaseStrength) setCaseStrength((prev) => Math.min(prev + 12, 100));
      if (onUnlockEvidence) {
        onUnlockEvidence({
          id: clue.id,
          title: clue.title,
          description: clue.description,
          statutoryRef: clue.legalRule,
          citationId: clue.citationId
        });
      }
    }
  };

  const closeZoomModal = () => {
    setActiveZoomClue(null);
    if (discoveredClues.length >= hotspots.length) {
      setDialogueStep(introLines.length);
    }
  };

  return (
    <div className="relative w-full h-full flex-1 flex flex-col md:block overflow-hidden">
      {/* 2.5D Architectural Scene with Hotspots & Smooth Clue Zoom */}
      <div className="w-full h-[40vh] max-h-[42vh] md:h-full md:max-h-none relative shrink-0">
        <IllustratedEnvironment
          environment={environment}
          speakerFocus={activeLine.speaker === 'protagonist' ? 'left' : 'right'}
          zoomHotspot={activeZoomClue}
          hotspots={hotspots}
          discoveredIds={discoveredClues}
          onHotspotClick={handleClueClick}
        >
          <CharacterPortrait
            variant={protagonist.variant}
            side="left"
            mood={allCluesFound ? 'determined' : activeLine.speaker === 'protagonist' ? activeLine.mood : 'concerned'}
            isSpeaking={activeLine.speaker === 'protagonist'}
          />
          <CharacterPortrait
            variant={antagonist.variant}
            side="right"
            mood={activeLine.speaker === 'antagonist' ? 'stern' : 'neutral'}
            isSpeaking={activeLine.speaker === 'antagonist'}
          />
        </IllustratedEnvironment>
      </div>

      {/* Top-Left Scene Location & Evidence Counter Badge */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-6 z-20 flex flex-wrap items-center gap-2 pointer-events-none">
        <div className="px-3 py-1.5 rounded-lg bg-[#FAF8F5]/95 border border-[#DFD9CE] text-[#1B365D] text-xs font-mono font-bold shadow-md flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#C2592B]" />
          <span>{stage1.locationTag}</span>
        </div>

        <div
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold shadow-sm border flex items-center gap-2 transition-colors ${
            allCluesFound
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FAF8F5]/95 border-[#DFD9CE] text-[#C2592B]'
          }`}
        >
          {allCluesFound ? <CheckCircle2 className="w-3.5 h-3.5 text-[#065F46]" /> : <Search className="w-3.5 h-3.5 text-[#C2592B]" />}
          <span>Scene Clues: {discoveredClues.length} / {hotspots.length}</span>
        </div>
      </div>

      {/* Bottom Visual Novel Dialogue Box */}
      <VisualNovelDialogueBox
        speaker={activeLine.name}
        speakerRole={activeLine.role}
        speakerType={activeLine.speaker}
        dialogue={activeLine.text}
        hint={
          allCluesFound
            ? 'All clues gathered! Proceed to Stage 2.'
            : 'Click the 3 pulsing clue pins directly inside the scene above.'
        }
        choices={[
          ...(dialogueStep < introLines.length - 1
            ? [
                {
                  label: 'Continue Dialogue',
                  onClick: () => setDialogueStep((s) => s + 1)
                }
              ]
            : []),
          {
            label: allCluesFound
              ? 'Stage 2: Counter with Constitutional Rights →'
              : `Inspect Remaining ${hotspots.length - discoveredClues.length} Clue(s) in Scene`,
            variant: allCluesFound ? 'primary' : 'default',
            disabled: !allCluesFound,
            onClick: onNextStage
          }
        ]}
      />

      {/* Zoomed Clue Inspection Modal */}
      <AnimatePresence>
        {activeZoomClue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 bg-[#1C1917]/45 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={closeZoomModal}
          >
            <motion.div
              initial={{ scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF8F5] border border-[#D6CFC2] rounded-xl p-5 sm:p-6 max-w-md w-full shadow-2xl text-[#111827]"
            >
              <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-md bg-[#EBF2FA] text-[#1B365D] flex items-center justify-center">
                    <Search className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C2592B]">
                    Material Evidence Secured (+12%)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeZoomModal}
                  className="p-1.5 rounded-md text-[#6B7280] hover:text-[#111827] hover:bg-[#F3EFE8]"
                  aria-label="Close inspection"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-editorial text-lg font-bold text-[#111827] mb-2">
                {activeZoomClue.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#374151] leading-relaxed mb-4">
                {activeZoomClue.description}
              </p>

              <div className="p-3.5 rounded-lg bg-[#EBF2FA] border border-[#B8CEE8] mb-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1B365D]">
                    Statutory Admissibility:
                  </span>
                  {activeZoomClue.citationId && onOpenDrawer && (
                    <button
                      type="button"
                      onClick={() => onOpenDrawer(activeZoomClue.citationId)}
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#C2592B] hover:underline"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Read Verbatim Law</span>
                    </button>
                  )}
                </div>
                <p className="text-xs text-[#1B365D] font-medium leading-relaxed">
                  {activeZoomClue.legalRule}
                </p>
              </div>

              <button
                type="button"
                onClick={closeZoomModal}
                className="w-full py-2.5 rounded-lg bg-[#1B365D] hover:bg-[#132845] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
              >
                Keep Evidence in Bag & Zoom Out
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
