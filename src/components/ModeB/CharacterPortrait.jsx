import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * CharacterPortrait
 * Rich, stylized graphic-novel vector character portraits with:
 * - Natural eye blinking animation (timer-driven)
 * - Subtle speaking mouth/head movement when isSpeaking=true
 * - Layered clothing folds, neck/chin ambient occlusion, and warm rim lighting
 * - Expressive facial moods (worried/concerned, determined, stern, shocked, triumphant/relieved)
 * - Dynamic pointing arm gesture during Ace Attorney objections
 */
export default function CharacterPortrait({
  variant = 'student_male',
  mood = 'neutral', // 'neutral' | 'concerned' | 'determined' | 'stern' | 'shocked' | 'triumphant'
  side = 'left',    // 'left' | 'right'
  isSpeaking = false,
  shieldActive = false
}) {
  const [isBlinking, setIsBlinking] = useState(false);

  // Natural human blinking cycle (every 3.5 to 5.5 seconds)
  useEffect(() => {
    let blinkTimer;
    let unblinkTimer;

    const scheduleBlink = () => {
      const delay = Math.random() * 2000 + 3200;
      blinkTimer = setTimeout(() => {
        setIsBlinking(true);
        unblinkTimer = setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 150);
      }, delay);
    };

    scheduleBlink();
    return () => {
      clearTimeout(blinkTimer);
      clearTimeout(unblinkTimer);
    };
  }, []);

  const configs = {
    student_male: {
      skin: '#E2A980',
      skinShadow: '#C4885E',
      skinHighlight: '#F3C5A2',
      hair: '#1B1F2E',
      hairHighlight: '#3B4866',
      outfit: '#1B365D',
      outfitShadow: '#10223D',
      outfitAccent: '#C2592B',
      shirt: '#FAF8F5',
      hasGlasses: false,
      hasLanyard: true,
      hasTie: false,
      hasCap: false
    },
    student_female: {
      skin: '#E8B28C',
      skinShadow: '#C89069',
      skinHighlight: '#F8CCA9',
      hair: '#1E1E28',
      hairHighlight: '#3E3B52',
      outfit: '#22385E',
      outfitShadow: '#15243E',
      outfitAccent: '#D97736',
      shirt: '#FAF8F5',
      hasGlasses: false,
      hasLanyard: true,
      isFemale: true,
      hasScarf: true
    },
    citizen_male: {
      skin: '#DA9E74',
      skinShadow: '#BA7E54',
      skinHighlight: '#EFC09D',
      hair: '#242836',
      hairHighlight: '#444D63',
      outfit: '#2D4366',
      outfitShadow: '#1B2C46',
      outfitAccent: '#C2592B',
      shirt: '#F4EFEA',
      hasGlasses: true,
      hasTie: false
    },
    citizen_female: {
      skin: '#D99B72',
      skinShadow: '#B87950',
      skinHighlight: '#EEC09C',
      hair: '#21232E',
      hairHighlight: '#3F4457',
      outfit: '#7F3E28',
      outfitShadow: '#572818',
      outfitAccent: '#1B365D',
      shirt: '#FAF8F5',
      isFemale: true,
      hasGlasses: true
    },
    senior_student: {
      skin: '#D4966B',
      skinShadow: '#B37549',
      skinHighlight: '#E9BA94',
      hair: '#1A1D27',
      hairHighlight: '#373E52',
      outfit: '#542028',
      outfitShadow: '#361117',
      outfitAccent: '#E5E7EB',
      shirt: '#1F2937',
      hasVarsityCollar: true
    },
    police_officer: {
      skin: '#CF8E62',
      skinShadow: '#AE6E43',
      skinHighlight: '#E5B28D',
      hair: '#1E2129',
      hairHighlight: '#3B4150',
      outfit: '#967A4F', // Warm khaki
      outfitShadow: '#6B5433',
      outfitAccent: '#D97706',
      shirt: '#826941',
      hasCap: true,
      hasNameplate: true,
      hasMustache: true
    },
    govt_clerk: {
      skin: '#D99F75',
      skinShadow: '#B97D52',
      skinHighlight: '#ECC3A1',
      hair: '#5A6270', // Salt & pepper
      hairHighlight: '#828B99',
      outfit: '#B5ABA0',
      outfitShadow: '#7D756C',
      outfitAccent: '#1B365D',
      shirt: '#FAF8F5',
      hasGlasses: true,
      hasPocketPen: true,
      hasMustache: true
    },
    college_dean: {
      skin: '#DCA27C',
      skinShadow: '#BC815B',
      skinHighlight: '#F1C7A7',
      hair: '#707784',
      hairHighlight: '#9CA3AF',
      outfit: '#2F3442',
      outfitShadow: '#1B1E27',
      outfitAccent: '#C2592B',
      shirt: '#FAF8F5',
      hasGlasses: true,
      hasTie: true
    },
    corp_manager: {
      skin: '#DBA57F',
      skinShadow: '#BA835D',
      skinHighlight: '#F0C9AA',
      hair: '#252B38',
      hairHighlight: '#4B5569',
      outfit: '#373E4D',
      outfitShadow: '#1F242E',
      outfitAccent: '#2563EB',
      shirt: '#FFFFFF',
      hasTie: true
    }
  };

  const c = configs[variant] || configs.student_male;
  const flipTransform = side === 'right' ? 'scale(-1, 1)' : 'scale(1, 1)';

  // Facial expressions
  const isShocked = mood === 'shocked';
  const isDetermined = mood === 'determined' || mood === 'triumphant';
  const isStern = mood === 'stern';
  const isConcerned = mood === 'concerned';

  const leftBrowY = isShocked ? 96 : isConcerned ? 104 : isDetermined ? 107 : isStern ? 109 : 103;
  const browTilt = isStern || isDetermined ? 5 : isConcerned ? -5 : 0;

  return (
    <motion.div
      animate={{
        scale: isSpeaking ? 1.04 : 0.94,
        opacity: isSpeaking ? 1 : 0.78,
        y: isSpeaking ? 0 : 8,
        x: isShocked ? [-6, 6, -5, 5, 0] : 0
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative flex items-end justify-center pointer-events-none select-none"
      style={{
        filter: isSpeaking
          ? 'drop-shadow(0 18px 36px rgba(12, 18, 30, 0.55))'
          : 'brightness(0.78) saturate(0.85) drop-shadow(0 10px 20px rgba(12, 18, 30, 0.35))'
      }}
    >
      {/* Active Constitutional Shield / Triumph Glow Backdrop */}
      {(shieldActive || mood === 'triumphant') && (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-2 bottom-6 top-10 rounded-full bg-gradient-to-t from-sky-400/35 via-amber-300/30 to-transparent blur-2xl"
        />
      )}

      {/* Natural Idle Breathing & Speaking Motion */}
      <motion.div
        animate={{
          y: isSpeaking ? [0, -3.5, 0, -2, 0] : [0, -3.5, 0],
          rotate: isSpeaking ? [0, 0.4, 0, -0.4, 0] : 0
        }}
        transition={{
          duration: isSpeaking ? 1.6 : 3.6,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <svg
          viewBox="0 0 260 330"
          className="w-48 h-60 sm:w-60 sm:h-76 lg:w-72 lg:h-88 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`suitGrad-${variant}-${side}`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor={c.outfit} />
              <stop offset="65%" stopColor={c.outfitShadow} />
              <stop offset="100%" stopColor="#0B101B" />
            </linearGradient>

            <linearGradient id={`skinGrad-${variant}-${side}`} x1="0.3" y1="0" x2="0.7" y2="1">
              <stop offset="0%" stopColor={c.skinHighlight} />
              <stop offset="45%" stopColor={c.skin} />
              <stop offset="100%" stopColor={c.skinShadow} />
            </linearGradient>

            <linearGradient id={`hairGrad-${variant}-${side}`} x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor={c.hairHighlight} />
              <stop offset="40%" stopColor={c.hair} />
              <stop offset="100%" stopColor="#0A0D14" />
            </linearGradient>

            {/* Rim light glow overlay */}
            <linearGradient id="rimGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
              <stop offset="35%" stopColor="#FDE68A" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g transform={`translate(130, 0) ${flipTransform} translate(-130, 0)`}>
            {/* Long Hair Back Layer for Female Variants */}
            {c.isFemale && (
              <path
                d="M70 95 C60 138, 58 190, 72 224 L188 224 C200 190, 198 138, 188 95 Z"
                fill={`url(#hairGrad-${variant}-${side})`}
                stroke="#0A0D14"
                strokeWidth="2"
              />
            )}

            {/* Shoulders & Torso */}
            <path
              d="M34 330 L46 230 C52 198, 80 190, 130 190 C180 190, 208 198, 214 230 L226 330 Z"
              fill={`url(#suitGrad-${variant}-${side})`}
              stroke="#111827"
              strokeWidth="2.5"
            />

            {/* Warm Rim Highlight along Left Shoulder */}
            <path
              d="M46 230 C52 198, 80 190, 130 190"
              fill="none"
              stroke="url(#rimGlow)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Clothing Folds (Graphic Novel Shadow Lines) */}
            <path d="M56 260 Q80 275 110 270" fill="none" stroke="#0F172A" strokeWidth="2.5" opacity="0.65" />
            <path d="M204 260 Q180 275 150 270" fill="none" stroke="#0F172A" strokeWidth="2.5" opacity="0.65" />
            <path d="M75 295 Q105 305 130 300" fill="none" stroke="#0F172A" strokeWidth="2" opacity="0.5" />

            {/* Inner Shirt V-Collar */}
            <path
              d="M102 190 L130 248 L158 190 Z"
              fill={c.shirt}
              stroke="#1E293B"
              strokeWidth="1.8"
            />

            {/* Jacket Lapels with Shadow Crease */}
            <path
              d="M94 194 L118 260 L102 268 L78 210 Z"
              fill={c.outfit}
              stroke="#111827"
              strokeWidth="1.8"
            />
            <path
              d="M166 194 L142 260 L158 268 L182 210 Z"
              fill={c.outfitShadow}
              stroke="#111827"
              strokeWidth="1.8"
            />

            {/* Attire Accents */}
            {c.hasTie && (
              <g>
                <path d="M123 200 L137 200 L140 262 L130 276 L120 262 Z" fill={c.outfitAccent} stroke="#111827" strokeWidth="1.6" />
                <path d="M120 200 L130 214 L140 200 Z" fill={c.outfitShadow} opacity="0.6" />
              </g>
            )}

            {c.hasScarf && (
              <path
                d="M94 193 Q130 228 166 193 L160 212 Q130 244 100 212 Z"
                fill={c.outfitAccent}
                stroke="#111827"
                strokeWidth="1.5"
              />
            )}

            {c.hasLanyard && (
              <g>
                <path d="M104 192 L124 268 L134 268 L156 192" fill="none" stroke={c.outfitAccent} strokeWidth="4.5" strokeLinecap="round" />
                <rect x="117" y="266" width="24" height="32" rx="3.5" fill="#FAF8F5" stroke="#1E293B" strokeWidth="1.8" />
                <rect x="121" y="272" width="16" height="9" rx="1.5" fill="#1B365D" />
                <line x1="121" y1="286" x2="137" y2="286" stroke="#C2592B" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}

            {c.hasNameplate && (
              <g>
                <rect x="62" y="196" width="28" height="10" rx="3" fill="#6E5634" stroke="#FBBF24" strokeWidth="1.2" />
                <circle cx="70" cy="201" r="2.2" fill="#FBBF24" />
                <circle cx="82" cy="201" r="2.2" fill="#FBBF24" />
                <rect x="148" y="226" width="36" height="11" rx="2" fill="#111827" stroke="#FBBF24" strokeWidth="1.2" />
                <line x1="154" y1="231.5" x2="180" y2="231.5" stroke="#FAF8F5" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            )}

            {c.hasPocketPen && (
              <g>
                <rect x="148" y="232" width="32" height="34" rx="2" fill="#DFD9CE" stroke="#334155" strokeWidth="1.5" />
                <line x1="156" y1="218" x2="156" y2="234" stroke="#1B365D" strokeWidth="4" strokeLinecap="round" />
                <line x1="166" y1="220" x2="166" y2="234" stroke="#B91C1C" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            )}

            {c.hasVarsityCollar && (
              <path
                d="M90 193 Q130 222 170 193"
                fill="none"
                stroke="#FAF8F5"
                strokeWidth="8"
                strokeLinecap="round"
              />
            )}

            {/* Neck & Deep Cast Shadow */}
            <path d="M112 156 L112 198 Q130 208 148 198 L148 156 Z" fill={c.skinShadow} />
            <ellipse cx="130" cy="168" rx="18" ry="11" fill="#754125" opacity="0.45" />

            {/* Ears */}
            <ellipse cx="76" cy="126" rx="8.5" ry="14" fill={c.skinShadow} stroke="#1C1917" strokeWidth="1.8" />
            <ellipse cx="184" cy="126" rx="8.5" ry="14" fill={c.skinShadow} stroke="#1C1917" strokeWidth="1.8" />

            {/* Head Silhouette with Gradient & Ambient Shadow */}
            <path
              d="M78 96 C78 54, 182 54, 182 96 L180 134 C178 166, 154 180, 130 180 C106 180, 82 166, 80 134 Z"
              fill={`url(#skinGrad-${variant}-${side})`}
              stroke="#1C1917"
              strokeWidth="2.4"
            />

            {/* Hair / Peaked Cap */}
            {c.hasCap ? (
              <g>
                <path d="M72 84 C72 40, 188 40, 188 84 Z" fill={`url(#suitGrad-${variant}-${side})`} stroke="#111827" strokeWidth="2.2" />
                <path d="M70 84 Q130 99 190 84 L184 96 Q130 109 76 96 Z" fill="#111827" />
                <circle cx="130" cy="66" r="9" fill="#D97706" stroke="#FEF08A" strokeWidth="1.5" />
              </g>
            ) : c.isFemale ? (
              <path
                d="M72 102 C72 50, 188 50, 188 102 C172 82, 146 74, 128 82 C112 76, 90 84, 72 102 Z"
                fill={`url(#hairGrad-${variant}-${side})`}
                stroke="#111827"
                strokeWidth="2.2"
              />
            ) : (
              <path
                d="M74 98 C72 52, 114 42, 146 46 C176 50, 190 74, 184 102 C168 80, 136 72, 108 80 C94 84, 84 92, 74 98 Z"
                fill={`url(#hairGrad-${variant}-${side})`}
                stroke="#111827"
                strokeWidth="2.2"
              />
            )}

            {/* Eyebrows */}
            <path
              d={`M94 ${leftBrowY + browTilt} Q108 ${leftBrowY - 5} 122 ${leftBrowY - browTilt}`}
              fill="none"
              stroke="#1C1917"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path
              d={`M138 ${leftBrowY - browTilt} Q152 ${leftBrowY - 5} 166 ${leftBrowY + browTilt}`}
              fill="none"
              stroke="#1C1917"
              strokeWidth="3.6"
              strokeLinecap="round"
            />

            {/* Eyes (With Natural Blinking Animation) */}
            {isBlinking ? (
              <g stroke="#1C1917" strokeWidth="3" strokeLinecap="round">
                <line x1="98" y1="123" x2="118" y2="123" />
                <line x1="142" y1="123" x2="162" y2="123" />
              </g>
            ) : (
              <g>
                {/* Eye Whites */}
                <ellipse cx="108" cy="122" rx={isShocked ? 9.5 : 8.5} ry={isShocked ? 8.5 : 5.8} fill="#FFFFFF" stroke="#2B1C12" strokeWidth="1" />
                <ellipse cx="152" cy="122" rx={isShocked ? 9.5 : 8.5} ry={isShocked ? 8.5 : 5.8} fill="#FFFFFF" stroke="#2B1C12" strokeWidth="1" />
                {/* Upper Eyelash line */}
                <path d="M98 119 Q108 114 118 119" fill="none" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M142 119 Q152 114 162 119" fill="none" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
                {/* Irises */}
                <circle cx={side === 'left' ? 110 : 109} cy="122" r={isShocked ? 4.2 : 4.8} fill="#1E293B" />
                <circle cx={side === 'left' ? 154 : 153} cy="122" r={isShocked ? 4.2 : 4.8} fill="#1E293B" />
                {/* Highlights */}
                <circle cx="111.5" cy="120" r="1.6" fill="#FFFFFF" />
                <circle cx="155.5" cy="120" r="1.6" fill="#FFFFFF" />
              </g>
            )}

            {/* Glasses */}
            {c.hasGlasses && (
              <g stroke="#111827" strokeWidth="2.4" fill="rgba(255,255,255,0.18)">
                <rect x="92" y="112" width="30" height="20" rx="4" />
                <rect x="138" y="112" width="30" height="20" rx="4" />
                <line x1="122" y1="120" x2="138" y2="120" strokeWidth="2.5" />
              </g>
            )}

            {/* Nose Contour */}
            <path d="M130 124 L125 141 L135 143" fill="none" stroke={c.skinShadow} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Mustache */}
            {c.hasMustache && (
              <path
                d="M112 149 Q130 141 148 149 Q130 155 112 149 Z"
                fill={c.hair}
                stroke="#111827"
                strokeWidth="1"
              />
            )}

            {/* Mouth (Speaking Motion + Expression) */}
            {isSpeaking ? (
              <motion.ellipse
                animate={{ ry: [2, 5, 2] }}
                transition={{ duration: 0.28, repeat: Infinity }}
                cx="130"
                cy="158"
                rx="6.5"
                ry="3.5"
                fill="#7F1D1D"
                stroke="#1C1917"
                strokeWidth="2"
              />
            ) : isShocked ? (
              <ellipse cx="130" cy="158" rx="8.5" ry="6.5" fill="#7F1D1D" stroke="#1C1917" strokeWidth="2" />
            ) : mood === 'triumphant' ? (
              <path d="M114 153 Q130 167 146 153" fill="none" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
            ) : isStern || isConcerned ? (
              <path d="M116 158 Q130 152 144 158" fill="none" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
            ) : (
              <path d="M118 156 Q130 161 142 156" fill="none" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" />
            )}

            {/* Objection Gesture (Arm Raise & Pointing Hand) */}
            {isDetermined && isSpeaking && (
              <motion.g
                initial={{ x: -18, opacity: 0 }}
                animate={{ x: [0, 6, 0], opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <path
                  d="M170 246 L226 206 L232 218 L180 264 Z"
                  fill={c.outfit}
                  stroke="#111827"
                  strokeWidth="2.2"
                />
                <circle cx="232" cy="210" r="11" fill={c.skin} stroke="#1C1917" strokeWidth="1.8" />
                <line x1="236" y1="208" x2="258" y2="200" stroke={c.skin} strokeWidth="6.5" strokeLinecap="round" />
                <line x1="236" y1="208" x2="258" y2="200" stroke="#1C1917" strokeWidth="1" strokeLinecap="round" />
              </motion.g>
            )}

            {/* Shock Drops */}
            {isShocked && (
              <g>
                <path d="M194 90 C198 96, 200 102, 194 106 C188 102, 190 96, 194 90 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
                <line x1="54" y1="72" x2="68" y2="82" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="60" y1="60" x2="72" y2="73" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" />
              </g>
            )}
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
