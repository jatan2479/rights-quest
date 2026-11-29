import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IllustratedEnvironment from './IllustratedEnvironment';
import CharacterPortrait from './CharacterPortrait';
import VisualNovelDialogueBox from './VisualNovelDialogueBox';
import { Building2, AlertTriangle, CheckCircle2 } from 'lucide-react';

/**
 * Stage 4: High-Stakes Decision & Consequence Simulation
 * Presents 3 realistic options (2 lawful escalations + 1 dangerous trap choice like signing blank slip / paying bribe / deleting chats).
 * Picking the trap triggers a dramatic screen shake, explains the legal harm under BSA 2023 / BNSS,
 * lowers Case Strength (-20%), and lets the player Rewind & choose the right authority.
 */
export default function Stage4BuildCase({
  scenario,
  onNextStage,
  onUnlockEvidence,
  onOpenDrawer,
  setCaseStrength
}) {
  const { stage4, protagonist, antagonist, environment } = scenario;
  const choices = stage4.choices || [];

  const [selectedChoice, setSelectedChoice] = useState(null);
  const [impactEffect, setImpactEffect] = useState(null);
  const [didHitTrap, setDidHitTrap] = useState(false);

  useEffect(() => {
    setSelectedChoice(null);
    setImpactEffect(null);
    setDidHitTrap(false);
  }, [scenario.id]);

  const isTrap = selectedChoice?.isTrap;
  const isSuccess = selectedChoice && !selectedChoice.isTrap;

  const handleChoose = (choice) => {
    setSelectedChoice(choice);
    if (choice.isTrap) {
      setDidHitTrap(true);
      setImpactEffect('trap');
      setTimeout(() => setImpactEffect(null), 650);
      if (setCaseStrength) {
        setCaseStrength((prev) => Math.max(prev - 20, 10));
      }
    } else {
      setImpactEffect('shield');
      setTimeout(() => setImpactEffect(null), 550);
      if (setCaseStrength) {
        setCaseStrength((prev) => Math.min(prev + 22, 100));
      }
      if (onUnlockEvidence) {
        onUnlockEvidence({
          id: `authority_${scenario.id}_${choice.id}`,
          title: `Escalation Path: ${choice.authority}`,
          description: choice.consequence,
          statutoryRef: choice.citationId,
          citationId: choice.citationId
        });
      }
    }
  };

  const handleRewind = () => {
    setSelectedChoice(null);
    if (setCaseStrength) {
      setCaseStrength((prev) => Math.min(prev + 15, 100));
    }
  };

  return (
    <div className="relative w-full h-full flex-1 overflow-hidden">
      <IllustratedEnvironment
        environment={environment}
        speakerFocus={isSuccess ? 'left' : isTrap ? 'right' : 'center'}
        impactEffect={impactEffect}
      >
        <CharacterPortrait
          variant={protagonist.variant}
          side="left"
          mood={isTrap ? 'shocked' : isSuccess ? 'triumphant' : 'determined'}
          isSpeaking={Boolean(isSuccess)}
          shieldActive={Boolean(isSuccess)}
        />
        <CharacterPortrait
          variant={antagonist.variant}
          side="right"
          mood={isTrap ? 'stern' : isSuccess ? 'shocked' : 'neutral'}
          isSpeaking={Boolean(isTrap) || !selectedChoice}
        />
      </IllustratedEnvironment>

      {/* Top HUD Label */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-6 z-20 flex items-center gap-2 bg-[#FAF8F5]/95 border border-[#DFD9CE] px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold text-[#1B365D] shadow-md">
        <Building2 className="w-4 h-4 text-[#C2592B]" />
        <span>Stage 4: High-Stakes Escalation Decision</span>
      </div>

      {/* Trap Trigger Warning Stamp */}
      <AnimatePresence>
        {isTrap && (
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-md bg-[#991B1B] border border-[#FECACA] text-white font-mono font-bold text-xs shadow-xl flex items-center gap-2 text-center"
          >
            <AlertTriangle className="w-4 h-4 text-amber-200 shrink-0" />
            <span>DANGEROUS LEGAL TRAP DETECTED! Case Strength -20%</span>
          </motion.div>
        )}

        {isSuccess && (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-md bg-[#065F46] border border-[#A7F3D0] text-white font-mono font-bold text-xs shadow-xl flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
            <span>LAWFUL AUTHORITY SELECTED! Case Ready (+22%)</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Novel Dialogue Box */}
      <VisualNovelDialogueBox
        speaker={
          isTrap
            ? 'Legal Consequence Alert'
            : isSuccess
            ? `Authority Confirmed: ${selectedChoice.authority}`
            : stage4.promptSpeaker
        }
        speakerRole={
          isTrap
            ? selectedChoice.trapLaw
            : isSuccess
            ? selectedChoice.badge
            : stage4.promptRole
        }
        speakerType={isTrap ? 'antagonist' : isSuccess ? 'protagonist' : 'system'}
        dialogue={selectedChoice ? selectedChoice.consequence : stage4.promptText}
        statusBanner={
          selectedChoice
            ? {
                type: isTrap ? 'danger' : 'success',
                text: isTrap
                  ? '⚠ Evidentiary Chain Jeopardized — Use Rewind below to reverse this mistake!'
                  : `✓ Authority: ${selectedChoice.authority}`,
                citationId: selectedChoice.citationId,
                onInspectLaw: onOpenDrawer
              }
            : null
        }
        hint={
          isTrap
            ? 'Click Rewind to undo this trap and protect your evidence.'
            : isSuccess
            ? 'Advance to Stage 5 for your full Victory Summary & 1-Click PDF.'
            : 'Evaluate all 3 options carefully before acting.'
        }
        choices={
          isTrap
            ? [
                {
                  label: 'Rewind Choice & Pick Proper Authority ↺',
                  variant: 'rewind',
                  onClick: handleRewind
                }
              ]
            : isSuccess
            ? [
                {
                  label: 'Stage 5: Case Victory & Generate Complaint/RTI PDF →',
                  variant: 'primary',
                  onClick: () => onNextStage(selectedChoice.authority)
                },
                {
                  label: 'Compare Other Lawful Options',
                  onClick: () => setSelectedChoice(null)
                }
              ]
            : choices.map((c) => ({
                label: `${c.label}`,
                variant: c.isTrap && didHitTrap ? 'danger' : 'default',
                onClick: () => handleChoose(c)
              }))
        }
      />
    </div>
  );
}
