import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IllustratedEnvironment from './IllustratedEnvironment';
import CharacterPortrait from './CharacterPortrait';
import VisualNovelDialogueBox from './VisualNovelDialogueBox';
import { ShieldAlert, Scale, CheckCircle2 } from 'lucide-react';

/**
 * Stage 3: Spot the Legal Violation ("OBJECTION! Cite Law")
 * Ace Attorney style cross-examination where the opposing figure makes 3 unlawful claims
 * and the player cites the exact violated Indian rule / statute to build Case Strength.
 */
export default function Stage3ChoosePath({
  scenario,
  onNextStage,
  onOpenDrawer,
  onUnlockEvidence,
  setCaseStrength
}) {
  const { stage3, protagonist, antagonist, environment } = scenario;
  const challenges = stage3.challenges || [];

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [feedback, setFeedback] = useState(null); // { isCorrect, text, citationId }
  const [solvedIds, setSolvedIds] = useState([]);
  const [impactEffect, setImpactEffect] = useState(null);

  useEffect(() => {
    setChallengeIdx(0);
    setFeedback(null);
    setSolvedIds([]);
  }, [scenario.id]);

  const current = challenges[challengeIdx] || challenges[0];
  const isSolved = feedback?.isCorrect;

  const handleCite = (option) => {
    if (option.isCorrect) {
      setImpactEffect('objection');
      setTimeout(() => setImpactEffect(null), 650);
      setFeedback({
        isCorrect: true,
        text: option.explanation,
        citationId: option.citationId
      });

      if (!solvedIds.includes(challengeIdx)) {
        setSolvedIds((prev) => [...prev, challengeIdx]);
        if (setCaseStrength) setCaseStrength((prev) => Math.min(prev + 10, 100));
        if (onUnlockEvidence) {
          onUnlockEvidence({
            id: `violation_${scenario.id}_${challengeIdx}`,
            title: option.label,
            description: option.explanation,
            statutoryRef: option.citationId,
            citationId: option.citationId
          });
        }
      }
    } else {
      setImpactEffect('trap');
      setTimeout(() => setImpactEffect(null), 450);
      setFeedback({
        isCorrect: false,
        text: option.explanation
      });
      if (setCaseStrength) setCaseStrength((prev) => Math.max(prev - 4, 15));
    }
  };

  const handleContinue = () => {
    setFeedback(null);
    if (challengeIdx < challenges.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onNextStage();
    }
  };

  return (
    <div className="relative w-full h-full flex-1 overflow-hidden">
      {/* 2.5D Environment + Courtroom Flash & Expression Shift */}
      <IllustratedEnvironment
        environment={environment}
        speakerFocus={isSolved ? 'left' : 'right'}
        impactEffect={impactEffect}
      >
        <CharacterPortrait
          variant={protagonist.variant}
          side="left"
          mood={isSolved ? 'determined' : 'neutral'}
          isSpeaking={Boolean(isSolved)}
        />
        <CharacterPortrait
          variant={antagonist.variant}
          side="right"
          mood={isSolved ? 'shocked' : 'stern'}
          isSpeaking={!isSolved}
        />
      </IllustratedEnvironment>

      {/* Top Violation Tracker */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-6 z-20 flex items-center gap-2 bg-[#FAF8F5]/95 border border-[#DFD9CE] px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold text-[#1B365D] shadow-md">
        <Scale className="w-4 h-4 text-[#C2592B]" />
        <span>Violations Exposed: {solvedIds.length} / {challenges.length}</span>
      </div>

      {/* Ace Attorney OBJECTION Stamp */}
      <AnimatePresence>
        {isSolved && (
          <motion.div
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-5 py-2 rounded-md bg-[#C2592B] border border-white/40 text-white font-editorial font-bold text-sm sm:text-base tracking-widest shadow-xl"
          >
            ⚖️ OBJECTION SUSTAINED!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Cross-Examination Dialogue Box */}
      <VisualNovelDialogueBox
        speaker={isSolved ? `${protagonist.name} — OBJECTION!` : `${antagonist.name} (False Claim)`}
        speakerRole={isSolved ? 'Statute Violated Exposed (+10%)' : `Contradiction ${challengeIdx + 1} of ${challenges.length}`}
        speakerType={isSolved ? 'protagonist' : 'antagonist'}
        dialogue={feedback ? feedback.text : current.statement}
        statusBanner={
          feedback
            ? {
                type: feedback.isCorrect ? 'success' : 'danger',
                text: feedback.isCorrect
                  ? '✓ Exact Indian Legal Violation Cited!'
                  : '✕ Incorrect Statute (-4% Case Strength) — Read the false claim closely & retry.',
                citationId: feedback.citationId,
                onInspectLaw: onOpenDrawer
              }
            : null
        }
        hint={
          isSolved
            ? 'Review verbatim clause in Legal Drawer or continue.'
            : 'Click "OBJECTION!" with the exact law broken by this claim.'
        }
        choices={
          isSolved
            ? [
                {
                  label:
                    challengeIdx < challenges.length - 1
                      ? `Next Claim (${challengeIdx + 2}/${challenges.length}) →`
                      : 'Stage 4: High-Stakes Authority Decision →',
                  variant: 'primary',
                  onClick: handleContinue
                }
              ]
            : current.options.map((opt) => ({
                label: opt.label,
                variant: 'objection',
                onClick: () => handleCite(opt)
              }))
        }
      />
    </div>
  );
}
