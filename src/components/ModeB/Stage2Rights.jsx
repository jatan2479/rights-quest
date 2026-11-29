import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IllustratedEnvironment from './IllustratedEnvironment';
import CharacterPortrait from './CharacterPortrait';
import VisualNovelDialogueBox from './VisualNovelDialogueBox';
import { Shield, Sparkles, CheckCircle2 } from 'lucide-react';

/**
 * Stage 2: Constitutional Shield Counter
 * The antagonist delivers 3 realistic intimidating threats in the dialogue box.
 * The player defends by selecting the matching Indian Constitutional Article / Statute card,
 * visually shattering the intimidation with a constitutional shield aura and boosting Case Strength.
 */
export default function Stage2Rights({
  scenario,
  onNextStage,
  onOpenDrawer,
  onUnlockEvidence,
  setCaseStrength
}) {
  const { stage2, protagonist, antagonist, environment } = scenario;
  const rounds = stage2.rounds || [];

  const [roundIndex, setRoundIndex] = useState(0);
  const [counterResult, setCounterResult] = useState(null); // { isCorrect, text, citationId }
  const [clearedRounds, setClearedRounds] = useState([]);
  const [impactEffect, setImpactEffect] = useState(null);

  useEffect(() => {
    setRoundIndex(0);
    setCounterResult(null);
    setClearedRounds([]);
  }, [scenario.id]);

  const currentRound = rounds[roundIndex] || rounds[0];
  const isRoundCleared = counterResult?.isCorrect;
  const allCleared = clearedRounds.length >= rounds.length;

  const handleSelectShield = (opt) => {
    if (opt.isCorrect) {
      setImpactEffect('shield');
      setTimeout(() => setImpactEffect(null), 650);
      setCounterResult({
        isCorrect: true,
        text: opt.rebuttal,
        citationId: opt.citationId
      });

      if (!clearedRounds.includes(roundIndex)) {
        setClearedRounds((prev) => [...prev, roundIndex]);
        if (setCaseStrength) setCaseStrength((prev) => Math.min(prev + 10, 100));
        if (onUnlockEvidence) {
          onUnlockEvidence({
            id: `shield_${scenario.id}_${roundIndex}`,
            title: opt.label,
            description: opt.rebuttal,
            statutoryRef: opt.citationId,
            citationId: opt.citationId
          });
        }
      }
    } else {
      setImpactEffect('trap');
      setTimeout(() => setImpactEffect(null), 450);
      setCounterResult({
        isCorrect: false,
        text: opt.rebuttal
      });
    }
  };

  const handleNextRound = () => {
    setCounterResult(null);
    if (roundIndex < rounds.length - 1) {
      setRoundIndex((prev) => prev + 1);
    } else {
      onNextStage();
    }
  };

  return (
    <div className="relative w-full h-full flex-1 overflow-hidden">
      {/* 2.5D Environment + Expressive Character Reaction */}
      <IllustratedEnvironment
        environment={environment}
        speakerFocus={isRoundCleared ? 'left' : 'right'}
        impactEffect={impactEffect}
      >
        <CharacterPortrait
          variant={protagonist.variant}
          side="left"
          mood={isRoundCleared ? 'determined' : 'concerned'}
          isSpeaking={Boolean(isRoundCleared)}
          shieldActive={Boolean(isRoundCleared)}
        />
        <CharacterPortrait
          variant={antagonist.variant}
          side="right"
          mood={isRoundCleared ? 'shocked' : 'stern'}
          isSpeaking={!isRoundCleared}
        />
      </IllustratedEnvironment>

      {/* Top HUD Shield Progress Pill */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-6 z-20 flex items-center gap-2 bg-[#FAF8F5]/95 border border-[#DFD9CE] px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold text-[#1B365D] shadow-md">
        <Shield className="w-4 h-4 text-[#C2592B]" />
        <span>Shields Engaged: {clearedRounds.length} / {rounds.length}</span>
      </div>

      {/* Animated Shield Impact Overlay Banner */}
      <AnimatePresence>
        {isRoundCleared && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: -8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4 py-2 rounded-md bg-[#1B365D] border border-[#D6CFC2] text-[#FAF8F5] font-mono font-bold text-xs tracking-wider shadow-xl flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>CONSTITUTIONAL SHIELD ENGAGED!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Novel Dialogue Box with Statutory Shield Options */}
      <VisualNovelDialogueBox
        speaker={isRoundCleared ? `${protagonist.name} (Law Cited)` : currentRound.claimSpeaker}
        speakerRole={isRoundCleared ? 'Intimidation Countered (+10%)' : 'Intimidating Claim'}
        speakerType={isRoundCleared ? 'protagonist' : 'antagonist'}
        dialogue={counterResult ? counterResult.text : currentRound.claimText}
        statusBanner={
          counterResult
            ? {
                type: counterResult.isCorrect ? 'success' : 'danger',
                text: counterResult.isCorrect
                  ? '✓ Coercion Shattered by Verified Law!'
                  : '✕ Not the strongest match — check the statute focus and retry.',
                citationId: counterResult.citationId,
                onInspectLaw: onOpenDrawer
              }
            : null
        }
        hint={
          isRoundCleared
            ? 'Move to next claim or inspect verbatim statute.'
            : 'Choose the exact Constitutional Article / Act below that neutralizes this threat.'
        }
        choices={
          isRoundCleared
            ? [
                {
                  label:
                    roundIndex < rounds.length - 1
                      ? `Counter Claim ${roundIndex + 2} of ${rounds.length} →`
                      : allCleared
                      ? 'Stage 3: Spot the Legal Violations →'
                      : 'Next Stage →',
                  variant: 'primary',
                  onClick: handleNextRound
                }
              ]
            : currentRound.options.map((opt) => ({
                label: opt.label,
                variant: 'default',
                onClick: () => handleSelectShield(opt)
              }))
        }
      />
    </div>
  );
}
