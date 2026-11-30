import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CheckCircle2 } from 'lucide-react';

/**
 * IllustratedEnvironment
 * Multi-layered 2.5D architectural environments with:
 * - Dynamic light beams & subtle ambient dust particles
 * - Rich warm shadows and depth-of-field parallax planes
 * - Smooth camera pans/zooms when inspecting clues or shifting speakers
 * - Glowing interactive hotspot clues with parchment tags
 */
export default function IllustratedEnvironment({
  environment = 'hostel',
  speakerFocus = 'center', // 'left' | 'right' | 'center'
  zoomHotspot = null,      // { zoomOrigin: '24% 58%' } | null
  hotspots = [],           // clickable Stage 1 clues
  discoveredIds = [],
  onHotspotClick,
  impactEffect = null,     // 'shield' | 'objection' | 'trap' | null
  children                 // Character portraits rendered on middle 2.5D plane
}) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  // Compute camera target transform
  const isZoomed = Boolean(zoomHotspot);
  const cameraScale = isZoomed ? 1.28 : 1;
  const cameraX = isZoomed
    ? 0
    : speakerFocus === 'left'
    ? 20
    : speakerFocus === 'right'
    ? -20
    : 0;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      animate={
        impactEffect === 'trap'
          ? { x: [-14, 14, -10, 10, -6, 6, 0], y: [4, -4, 3, -3, 0] }
          : { x: 0, y: 0 }
      }
      transition={{ duration: 0.48 }}
      className="relative w-full h-full overflow-hidden bg-[#EAE4D9]"
    >
      {/* CAMERA VIEWPORT LAYER (Smooth Pan + Clue Zoom-In) */}
      <motion.div
        animate={{
          scale: cameraScale,
          x: cameraX
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: zoomHotspot?.zoomOrigin || '50% 50%'
        }}
        className="relative w-full h-full"
      >
        {/* LAYER 1: BACK ARCHITECTURAL SCENE (Slower parallax plane) */}
        <motion.div
          animate={{ x: -parallax.x * 12, y: -parallax.y * 7 }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
          className="absolute inset-[-24px]"
        >
          <ArchitectureBackdrop environment={environment} />
        </motion.div>

        {/* LAYER 2: WARM CINEMATIC LIGHT CONE & SUBTLE PARTICLES */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              environment === 'university' || environment === 'govt'
                ? 'radial-gradient(ellipse at 50% 20%, rgba(254, 243, 199, 0.28) 0%, rgba(220, 210, 195, 0.25) 65%, rgba(180, 168, 150, 0.45) 100%)'
                : 'radial-gradient(ellipse at 50% 25%, rgba(253, 230, 138, 0.22) 0%, rgba(226, 216, 202, 0.3) 70%, rgba(188, 175, 158, 0.5) 100%)'
          }}
        />

        {/* Floating Ambient Dust / Light Specks */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50">
          {[
            { left: '18%', top: '22%', dur: 4.8 },
            { left: '35%', top: '48%', dur: 6.2 },
            { left: '62%', top: '28%', dur: 5.4 },
            { left: '78%', top: '55%', dur: 4.2 },
            { left: '48%', top: '70%', dur: 7.0 }
          ].map((pt, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -18, 0],
                x: [0, 8, 0],
                opacity: [0.2, 0.7, 0.2]
              }}
              transition={{
                duration: pt.dur,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{ left: pt.left, top: pt.top }}
              className="absolute w-1.5 h-1.5 rounded-full bg-amber-300 blur-[0.5px]"
            />
          ))}
        </div>

        {/* LAYER 3: STAGE 1 INTERACTIVE EDITORIAL HOTSPOTS */}
        {hotspots && hotspots.length > 0 && (
          <div className="absolute inset-0 z-20 pointer-events-none">
            {hotspots.map((spot) => {
              const isFound = discoveredIds.includes(spot.id);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onHotspotClick && onHotspotClick(spot)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20 cursor-pointer"
                  aria-label={`Inspect ${spot.label}`}
                >
                  <div className="relative flex flex-col items-center">
                    {/* Interactive Editorial Clue Marker */}
                    <div
                      className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border shadow-md transition-all duration-200 group-hover:scale-110 ${
                        isFound
                          ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                          : 'bg-[#FAF8F5]/95 border-[#D6CFC2] text-[#1B365D] group-hover:border-[#C2592B]'
                      }`}
                    >
                      {/* Gentle terracotta pulse dot for unfound clue */}
                      {!isFound && (
                        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#C2592B] ring-2 ring-white animate-pulse" />
                      )}

                      {isFound ? (
                        <CheckCircle2 className="w-4 h-4 text-[#065F46]" />
                      ) : (
                        <Search className="w-4 h-4 text-[#C2592B] group-hover:scale-105 transition-transform" />
                      )}
                    </div>

                    {/* Floating Editorial Clue Label */}
                    <span
                      className={`mt-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-editorial font-bold tracking-wide shadow-sm whitespace-nowrap border transition-all ${
                        isFound
                          ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                          : 'bg-[#FAF8F5]/95 border-[#D6CFC2] text-[#1C1917] group-hover:border-[#C2592B]'
                      }`}
                    >
                      {isFound ? `✓ ${spot.shortTag}` : spot.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* LAYER 4: CHARACTER PORTRAIT STAGE PLANE */}
        <motion.div
          animate={{ x: -parallax.x * 5 }}
          transition={{ type: 'spring', stiffness: 100, damping: 24 }}
          className="relative z-10 w-full h-full flex items-end justify-between px-4 sm:px-14 lg:px-24 pb-28 sm:pb-32 pointer-events-none"
        >
          {children}
        </motion.div>

        {/* LAYER 5: FOREGROUND DEPTH PLANE (Desk / Railing / Corridor Edge) */}
        <motion.div
          animate={{ x: parallax.x * 7 }}
          transition={{ type: 'spring', stiffness: 90, damping: 22 }}
          className="absolute bottom-0 left-[-30px] right-[-30px] h-28 sm:h-32 z-[15] pointer-events-none"
        >
          <ForegroundProp environment={environment} />
        </motion.div>
      </motion.div>

      {/* SCREEN IMPACT EFFECTS (OBJECTION / SHIELD / TRAP) */}
      <AnimatePresence>
        {impactEffect === 'objection' && (
          <motion.div
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-tr from-[#C2592B]/40 via-amber-100/70 to-white/80"
          />
        )}

        {impactEffect === 'shield' && (
          <motion.div
            initial={{ opacity: 0.85, scale: 0.96 }}
            animate={{ opacity: 0, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-30 pointer-events-none border-4 border-[#1B365D]/60 bg-[#1B365D]/15"
          />
        )}

        {impactEffect === 'trap' && (
          <motion.div
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-30 pointer-events-none border-4 border-[#991B1B]/80 bg-[#991B1B]/20"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ==========================================================================
   ARCHITECTURAL BACKDROP ILLUSTRATIONS (Warm Sandstone & Walnut Palette)
   ========================================================================== */
function ArchitectureBackdrop({ environment }) {
  if (environment === 'police') {
    return (
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="polWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAE1D2" />
            <stop offset="55%" stopColor="#DDD2C0" />
            <stop offset="100%" stopColor="#C8B99F" />
          </linearGradient>
          <linearGradient id="lampGlow" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
          {/* Wood-grain pattern for wainscoting */}
          <pattern id="woodGrainPol" x="0" y="0" width="40" height="12" patternUnits="userSpaceOnUse">
            <rect width="40" height="12" fill="#5C4738" />
            <line x1="0" y1="3" x2="40" y2="2.5" stroke="#6B5041" strokeWidth="0.7" opacity="0.5" />
            <line x1="0" y1="7" x2="40" y2="7.5" stroke="#4A3328" strokeWidth="0.5" opacity="0.4" />
            <line x1="0" y1="10" x2="40" y2="9.8" stroke="#6B5041" strokeWidth="0.4" opacity="0.35" />
          </pattern>
          {/* Drop shadow filter */}
          <filter id="shadowPol" x="-5%" y="-5%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1C1917" floodOpacity="0.22" />
          </filter>
          {/* Glass-panel highlight */}
          <linearGradient id="glassSheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#polWall)" />

        {/* Ceiling cornice strip */}
        <rect x="0" y="0" width="1200" height="18" fill="#C4B5A0" opacity="0.7" />

        {/* Walnut Wainscoting with wood-grain texture */}
        <rect x="0" y="378" width="1200" height="322" fill="url(#woodGrainPol)" />
        {/* Top dado rail highlight */}
        <rect x="0" y="374" width="1200" height="6" fill="#A07850" />
        <rect x="0" y="380" width="1200" height="2" fill="#3D2D22" opacity="0.6" />

        {/* Station Partition Windows — framed glass with sheen */}
        {[80, 860].map((x, idx) => (
          <g key={idx} transform={`translate(${x}, 105)`} filter="url(#shadowPol)">
            {/* Outer walnut frame */}
            <rect width="260" height="230" rx="5" fill="#3D2B1E" stroke="#28190F" strokeWidth="10" />
            {/* Left pane */}
            <rect x="14" y="14" width="108" height="202" rx="2" fill="#EAF3FA" opacity="0.82" />
            <rect x="14" y="14" width="108" height="202" rx="2" fill="url(#glassSheen)" />
            {/* Right pane */}
            <rect x="138" y="14" width="108" height="202" rx="2" fill="#EAF3FA" opacity="0.82" />
            <rect x="138" y="14" width="108" height="202" rx="2" fill="url(#glassSheen)" />
            {/* Horizontal glazing bars */}
            {[55, 100, 148, 192].map((yPos) => (
              <line key={yPos} x1="12" y1={yPos} x2="248" y2={yPos} stroke="#7A5C40" strokeWidth="3" opacity="0.65" />
            ))}
            {/* Centre mullion */}
            <rect x="124" y="14" width="12" height="202" fill="#3D2B1E" />
            {/* Officer silhouette behind glass */}
            <ellipse cx="68" cy="90" rx="22" ry="24" fill="#2C1F14" opacity="0.18" />
            <rect x="52" y="114" width="32" height="50" rx="4" fill="#1B365D" opacity="0.14" />
          </g>
        ))}

        {/* CCTV Dome — refined */}
        <g transform="translate(245, 68)">
          <rect x="-22" y="-14" width="44" height="16" rx="4" fill="#6B5E52" stroke="#4A3D32" strokeWidth="1.5" />
          <path d="M-18 2 A18 18 0 0 0 18 2 Z" fill="#1A1008" stroke="#6B5E52" strokeWidth="1.8" />
          <ellipse cx="0" cy="4" rx="10" ry="6" fill="#2A1C0E" opacity="0.6" />
          <circle cx="5" cy="6" r="3" fill="#DC2626" />
          <circle cx="5" cy="6" r="1.2" fill="#FCA5A5" opacity="0.8" />
        </g>

        {/* Centre wall — Ashoka emblem plaque */}
        <rect x="548" y="68" width="104" height="104" rx="52" fill="#FAF8F5" stroke="#5C4738" strokeWidth="6" filter="url(#shadowPol)" />
        {/* Clock face */}
        <circle cx="600" cy="120" r="46" fill="#FAF5EE" stroke="#8A674D" strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
          const r = deg * Math.PI / 180;
          return <line key={i} x1={600 + 36 * Math.sin(r)} y1={120 - 36 * Math.cos(r)} x2={600 + 42 * Math.sin(r)} y2={120 - 42 * Math.cos(r)} stroke="#5C4738" strokeWidth={i % 3 === 0 ? 2 : 0.8} />;
        })}
        <line x1="600" y1="120" x2="600" y2="92" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
        <line x1="600" y1="120" x2="622" y2="130" stroke="#C2592B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="600" cy="120" r="3" fill="#1C1917" />

        {/* Notice Board — framed glass with Ashoka emblem text */}
        <rect x="455" y="215" width="290" height="125" rx="8" fill="#2C1E14" stroke="#B48A5A" strokeWidth="4" filter="url(#shadowPol)" />
        <rect x="466" y="224" width="268" height="107" rx="4" fill="#FAF3E8" opacity="0.95" />
        {/* Ashoka wheel icon (simplified) */}
        <circle cx="510" cy="275" r="20" fill="none" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="510" cy="275" r="4" fill="#D97706" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d, i) => {
          const a = d * Math.PI / 180;
          return <line key={i} x1="510" y1="275" x2={510 + 16 * Math.cos(a)} y2={275 + 16 * Math.sin(a)} stroke="#D97706" strokeWidth="1.2" />;
        })}
        <text x="545" y="263" fill="#1B365D" fontSize="11" fontWeight="bold" fontFamily="serif">MAHARASHTRA POLICE</text>
        <text x="545" y="279" fill="#5C4738" fontSize="9" fontFamily="serif">DISTRICT HEADQUARTERS</text>
        <rect x="545" y="287" width="160" height="2" fill="#D97706" opacity="0.5" />
        <text x="545" y="302" fill="#6B5041" fontSize="8.5" fontFamily="sans-serif">Dial 100 · Cyber Crime: 1930</text>

        {/* Overhead warm Lamp Cone */}
        <polygon points="550,0 650,0 820,560 380,560" fill="url(#lampGlow)" />
      </svg>
    );
  }

  if (environment === 'university') {
    return (
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="uniBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EDE5D8" />
            <stop offset="100%" stopColor="#DFD0BB" />
          </linearGradient>
          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
          {/* Wood-grain for shelves */}
          <pattern id="woodGrainUni" x="0" y="0" width="30" height="10" patternUnits="userSpaceOnUse">
            <rect width="30" height="10" fill="#453528" />
            <line x1="0" y1="2.5" x2="30" y2="2" stroke="#5A4030" strokeWidth="0.6" opacity="0.5" />
            <line x1="0" y1="6" x2="30" y2="6.3" stroke="#352616" strokeWidth="0.4" opacity="0.4" />
          </pattern>
          <filter id="shadowUni" x="-5%" y="-5%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#1C1917" floodOpacity="0.2" />
          </filter>
          <linearGradient id="blindSheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#uniBg)" />

        {/* Ceiling cornice */}
        <rect x="0" y="0" width="1200" height="16" fill="#C8B89E" opacity="0.8" />

        {/* Floor — dark walnut panelling with grain */}
        <rect x="0" y="420" width="1200" height="280" fill="url(#woodGrainUni)" />
        <rect x="0" y="414" width="1200" height="8" fill="#8A674D" />
        <rect x="0" y="416" width="1200" height="2" fill="#3D2D22" opacity="0.5" />

        {/* Bookshelves — with wood grain & spines */}
        {[55, 865].map((bx, i) => (
          <g key={i} transform={`translate(${bx}, 85)`} filter="url(#shadowUni)">
            {/* Outer walnut case */}
            <rect width="280" height="330" fill="url(#woodGrainUni)" stroke="#2E2218" strokeWidth="6" />
            {/* Back panel lighter */}
            <rect x="6" y="6" width="268" height="318" fill="#3A2718" />
            {/* Shelves with books */}
            {[75, 155, 235].map((sy) => (
              <g key={sy}>
                {/* Shelf board */}
                <rect x="4" y={sy - 2} width="272" height="7" fill="#6B4F38" />
                {/* Book spines */}
                {[14, 36, 58, 82, 108, 136, 164, 196, 220].map((kx, k) => {
                  const colors = ['#1B365D', '#991B1B', '#C2592B', '#5C4738', '#1B365D', '#7B5E3A', '#374151', '#B45309'];
                  const h = 44 + (k % 3) * 6;
                  return (
                    <g key={k}>
                      <rect x={kx} y={sy - 2 - h} width={16 + (k % 2) * 4} height={h} rx="1.5"
                        fill={colors[k % colors.length]} stroke="#1A100A" strokeWidth="0.5" />
                      {/* Spine title line */}
                      <rect x={kx + 3} y={sy - 2 - h + 8} width={8 + (k % 2) * 2} height="1.5" fill="#FAF8F5" opacity="0.4" />
                    </g>
                  );
                })}
              </g>
            ))}
          </g>
        ))}

        {/* Center Registrar Window — with refined venetian blinds & glass */}
        <g filter="url(#shadowUni)">
          <rect x="420" y="70" width="360" height="290" rx="4" fill="#2E2218" stroke="#2E2218" strokeWidth="10" />
          {/* Glass pane */}
          <rect x="428" y="78" width="344" height="274" fill="#D9EAF5" opacity="0.72" />
          <rect x="428" y="78" width="344" height="274" fill="url(#blindSheen)" />
          {/* Venetian blind slats */}
          {[100, 122, 144, 166, 188, 210, 232, 254, 276, 298, 320, 342].map((by) => (
            <rect key={by} x="428" y={by} width="344" height="10" fill="#5C4738" opacity="0.55" rx="1" />
          ))}
          {/* Centre mullion */}
          <rect x="596" y="78" width="8" height="274" fill="#2E2218" />
          {/* Frame highlight */}
          <rect x="428" y="78" width="344" height="4" fill="#FFFFFF" opacity="0.1" />
        </g>

        {/* Notice board on left wall */}
        <rect x="90" y="140" width="210" height="145" rx="6" fill="#8A674D" stroke="#563D2B" strokeWidth="5" filter="url(#shadowUni)" />
        <rect x="102" y="150" width="186" height="125" rx="3" fill="#FEF3C7" opacity="0.9" />
        <text x="195" y="172" textAnchor="middle" fill="#1B365D" fontSize="10" fontWeight="bold" fontFamily="serif">ANTI-RAGGING COMMITTEE</text>
        <rect x="112" y="178" width="166" height="1.5" fill="#C2592B" opacity="0.7" />
        {[192, 206, 220, 234, 248].map((ty) => (
          <rect key={ty} x="112" y={ty} width={120 + (ty % 30)} height="8" rx="2" fill="#78716C" opacity="0.4" />
        ))}

        {/* Warm sunbeam */}
        <polygon points="420,80 780,80 1040,660 290,660" fill="url(#sunBeam)" />
      </svg>
    );
  }

  if (environment === 'govt') {
    return (
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="govtWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8DFD0" />
            <stop offset="100%" stopColor="#D6CBBA" />
          </linearGradient>
          <pattern id="woodGrainGovt" x="0" y="0" width="40" height="12" patternUnits="userSpaceOnUse">
            <rect width="40" height="12" fill="#5C4738" />
            <line x1="0" y1="3" x2="40" y2="3.5" stroke="#6B5041" strokeWidth="0.6" opacity="0.5" />
            <line x1="0" y1="8" x2="40" y2="7.5" stroke="#4A3328" strokeWidth="0.4" opacity="0.35" />
          </pattern>
          <filter id="shadowGovt" x="-5%" y="-5%" width="130%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1C1917" floodOpacity="0.2" />
          </filter>
          <linearGradient id="grilleMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D4A85A" />
            <stop offset="100%" stopColor="#A07840" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#govtWall)" />
        {/* Ceiling cornice */}
        <rect x="0" y="0" width="1200" height="16" fill="#C0B09A" opacity="0.75" />

        {/* Wainscot floor panel with grain */}
        <rect x="0" y="393" width="1200" height="307" fill="url(#woodGrainGovt)" />
        <rect x="0" y="389" width="1200" height="6" fill="#9A7850" />

        {/* Structural columns — refined with highlight */}
        {[120, 420, 780, 1080].map((px, i) => (
          <g key={i}>
            <rect x={px - 22} y="0" width="44" height="520" fill="#D2C5B0" stroke="#B0A28E" strokeWidth="1.5" />
            {/* Column highlight */}
            <rect x={px - 20} y="0" width="6" height="520" fill="#FFFFFF" opacity="0.12" />
            {/* Capital detail */}
            <rect x={px - 28} y="0" width="56" height="20" rx="3" fill="#C4B49E" />
          </g>
        ))}

        {/* Citizen Charter Board — framed glass notice board */}
        <g filter="url(#shadowGovt)">
          <rect x="448" y="88" width="304" height="196" rx="6" fill="#132742" stroke="#B8A070" strokeWidth="6" />
          <rect x="460" y="98" width="280" height="176" rx="3" fill="#FAF8F5" opacity="0.95" />
          {/* Board header */}
          <rect x="460" y="98" width="280" height="30" rx="3" fill="#1B365D" />
          <text x="600" y="118" textAnchor="middle" fill="#FAF8F5" fontSize="11.5" fontWeight="bold" fontFamily="serif">CITIZEN CHARTER — YOUR RIGHTS</text>
          {/* Text lines */}
          {[145, 165, 184, 203, 222].map((ty, j) => (
            <rect key={ty} x="472" y={ty} width={j % 2 === 0 ? 220 : 180} height="10" rx="2" fill={j === 0 ? '#1B365D' : '#D1C7B7'} opacity={j === 0 ? 0.9 : 0.65} />
          ))}
          {/* Board glass sheen */}
          <rect x="460" y="98" width="280" height="80" rx="3" fill="#FFFFFF" opacity="0.06" />
        </g>

        {/* Window #04 Brass Counter Grille Frame — refined */}
        <g filter="url(#shadowGovt)">
          <rect x="466" y="300" width="268" height="150" rx="4" fill="#2E1E0E" stroke="#B48A5A" strokeWidth="6" />
          {/* Counter surface */}
          <rect x="478" y="390" width="244" height="12" fill="#8A6040" />
          {/* Window label */}
          <rect x="516" y="276" width="168" height="34" rx="5" fill="#C2592B" />
          <text x="600" y="299" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">WINDOW 04</text>
          {/* Grille bars */}
          {[500, 532, 564, 596, 628, 660, 692, 720].map((gx) => (
            <rect key={gx} x={gx} y="310" width="4" height="130" fill="url(#grilleMetal)" opacity="0.85" />
          ))}
          {/* Horizontal cross bars */}
          {[340, 365, 390].map((gy) => (
            <rect key={gy} x="478" y={gy} width="244" height="3" fill="url(#grilleMetal)" opacity="0.6" />
          ))}
        </g>

        {/* File Docket Shelves — wood grain + file tabs */}
        {[165, 845].map((rx, idx) => (
          <g key={idx} transform={`translate(${rx}, 145)`} filter="url(#shadowGovt)">
            <rect width="190" height="250" fill="url(#woodGrainGovt)" stroke="#4A3A2A" strokeWidth="4" />
            {[62, 128, 194].map((ry) => (
              <g key={ry}>
                {/* Shelf board */}
                <rect x="3" y={ry - 2} width="184" height="6" fill="#6B4F38" />
                {/* File folders */}
                <rect x="12" y={ry - 36} width="66" height="32" rx="2" fill="#FAF8F5" stroke="#C2592B" strokeWidth="1.5" />
                <rect x="12" y={ry - 42} width="20" height="8" rx="1" fill="#C2592B" />
                <rect x="88" y={ry - 30} width="72" height="26" rx="2" fill="#FAF8F5" stroke="#1B365D" strokeWidth="1.5" />
                <rect x="88" y={ry - 36} width="20" height="8" rx="1" fill="#1B365D" />
                {/* File title lines */}
                <rect x="20" y={ry - 28} width="42" height="6" rx="1" fill="#78716C" opacity="0.5" />
                <rect x="96" y={ry - 24} width="48" height="6" rx="1" fill="#78716C" opacity="0.5" />
              </g>
            ))}
          </g>
        ))}
      </svg>
    );
  }

  if (environment === 'office') {
    return (
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="skyTwilight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2D7C8" />
            <stop offset="55%" stopColor="#D5B8A8" />
            <stop offset="100%" stopColor="#C49B89" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#skyTwilight)" />
        {/* City Skyline */}
        {[60, 140, 220, 340, 480, 650, 790, 920, 1050].map((sx, idx) => (
          <rect
            key={idx}
            x={sx}
            y={270 + (idx % 3) * 35}
            width={65 + (idx % 2) * 30}
            height="250"
            fill="#5C4738"
            opacity="0.85"
          />
        ))}

        {/* Mullions */}
        {[200, 420, 780, 1000].map((mx) => (
          <rect key={mx} x={mx} y="0" width="14" height="540" fill="#453528" />
        ))}
        <rect x="0" y="470" width="1200" height="230" fill="#5C4738" stroke="#3D2D22" strokeWidth="2" />

        {/* Center Compliance Screen */}
        <rect x="420" y="40" width="360" height="400" fill="#453528" stroke="#2E2218" strokeWidth="8" />
        <rect x="455" y="90" width="290" height="175" rx="6" fill="#FAF8F5" stroke="#1B365D" strokeWidth="2.5" />
        <rect x="475" y="115" width="190" height="18" fill="#1B365D" opacity="0.85" />
        <rect x="475" y="146" width="240" height="11" fill="#78716C" opacity="0.6" />
        <rect x="475" y="170" width="210" height="11" fill="#78716C" opacity="0.6" />
        <rect x="475" y="194" width="160" height="11" fill="#C2592B" opacity="0.85" />
      </svg>
    );
  }

  // Default: 'hostel' (Evening Dormitory Corridor)
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="corridorSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE5D8" />
          <stop offset="100%" stopColor="#DFCDB9" />
        </linearGradient>
        <linearGradient id="ceilingGlow" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
        </linearGradient>
        {/* Wood grain for doors */}
        <pattern id="woodGrainDoor" x="0" y="0" width="20" height="8" patternUnits="userSpaceOnUse">
          <rect width="20" height="8" fill="#5C4738" />
          <line x1="0" y1="2" x2="20" y2="2.3" stroke="#6B5041" strokeWidth="0.5" opacity="0.5" />
          <line x1="0" y1="5.5" x2="20" y2="5.2" stroke="#4A3328" strokeWidth="0.4" opacity="0.4" />
        </pattern>
        {/* Floor tile gradient */}
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D8C8B2" />
          <stop offset="100%" stopColor="#C4B09A" />
        </linearGradient>
        <filter id="shadowCorridor" x="-5%" y="-5%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#1C1917" floodOpacity="0.25" />
        </filter>
        <linearGradient id="corkBoard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A07858" />
          <stop offset="100%" stopColor="#8A6240" />
        </linearGradient>
      </defs>

      <rect width="1200" height="700" fill="url(#corridorSky)" />

      {/* Ceiling with overhead tube lamp highlight */}
      <rect x="0" y="0" width="1200" height="145" fill="#E8DFCE" opacity="0.5" />

      {/* Perspective Left & Right Corridor Walls */}
      <polygon points="0,0 380,145 380,460 0,680" fill="#DFD4C4" stroke="#C4B49E" strokeWidth="2.5" />
      <polygon points="1200,0 820,145 820,460 1200,680" fill="#DFD4C4" stroke="#C4B49E" strokeWidth="2.5" />

      {/* Wall skirting */}
      <polygon points="0,650 380,440 820,440 1200,650 1200,680 820,460 380,460 0,680" fill="#C4B49E" opacity="0.5" />

      {/* Perspective Tiled Floor */}
      <polygon points="0,680 380,460 820,460 1200,680" fill="url(#floorGrad)" />
      {/* Floor tile grout lines — perspective */}
      <line x1="380" y1="460" x2="120" y2="700" stroke="#B0A08A" strokeWidth="1.5" />
      <line x1="490" y1="460" x2="380" y2="700" stroke="#B0A08A" strokeWidth="1.5" />
      <line x1="600" y1="460" x2="600" y2="700" stroke="#B0A08A" strokeWidth="1.5" />
      <line x1="710" y1="460" x2="820" y2="700" stroke="#B0A08A" strokeWidth="1.5" />
      <line x1="820" y1="460" x2="1080" y2="700" stroke="#B0A08A" strokeWidth="1.5" />
      {/* Horizontal grout */}
      <line x1="300" y1="530" x2="900" y2="530" stroke="#B0A08A" strokeWidth="1.2" />
      <line x1="200" y1="600" x2="1000" y2="600" stroke="#B0A08A" strokeWidth="1.2" />
      <line x1="80" y1="660" x2="1120" y2="660" stroke="#B0A08A" strokeWidth="1" />

      {/* Back Wall */}
      <rect x="380" y="145" width="440" height="315" fill="#EAE0CC" stroke="#C8B89E" strokeWidth="3" />

      {/* Room 304 Door — right, wood-grain panelled */}
      <polygon points="880,190 1050,155 1050,535 880,490" fill="url(#woodGrainDoor)" stroke="#3D2D22" strokeWidth="4" filter="url(#shadowCorridor)" />
      {/* Door panels (recessed) */}
      <polygon points="896,210 1030,178 1030,340 896,368" fill="#4A3528" opacity="0.5" />
      <polygon points="896,378 1030,350 1030,515 896,478" fill="#4A3528" opacity="0.5" />
      {/* Door number plate */}
      <rect x="932" y="208" width="62" height="26" rx="3" fill="#FAF8F5" stroke="#8A674D" strokeWidth="1.5" filter="url(#shadowCorridor)" />
      <text x="963" y="226" textAnchor="middle" fill="#1B365D" fontSize="12" fontWeight="bold" fontFamily="monospace">RM 304</text>
      {/* Door handle */}
      <rect x="884" y="330" width="8" height="22" rx="4" fill="#D97706" />

      {/* Left Dorm Door — wood-grain panelled */}
      <polygon points="150,155 320,190 320,490 150,535" fill="url(#woodGrainDoor)" stroke="#3D2D22" strokeWidth="4" filter="url(#shadowCorridor)" />
      {/* Door panels */}
      <polygon points="164,178 304,208 304,345 164,310" fill="#4A3528" opacity="0.45" />
      <polygon points="164,318 304,355 304,468 164,428" fill="#4A3528" opacity="0.45" />
      {/* Handle */}
      <rect x="308" y="330" width="8" height="22" rx="4" fill="#D97706" />

      {/* Cork Notice Board Centre — framed, with pinned papers */}
      <rect x="455" y="176" width="290" height="162" rx="7" fill="#2E1E0E" stroke="#6B4A28" strokeWidth="6" filter="url(#shadowCorridor)" />
      <rect x="465" y="184" width="270" height="146" rx="4" fill="url(#corkBoard)" />
      {/* Pinned papers */}
      <rect x="478" y="196" width="98" height="118" rx="2" fill="#FEF3C7" opacity="0.95" />
      <circle cx="527" cy="198" r="4" fill="#DC2626" />
      {[210, 224, 238, 252, 266, 280, 294].map((ty) => (
        <rect key={ty} x="484" y={ty} width={60 + (ty % 20)} height="8" rx="1" fill="#78716C" opacity="0.5" />
      ))}
      <rect x="590" y="200" width="118" height="80" rx="2" fill="#FAF8F5" opacity="0.95" />
      <circle cx="649" cy="202" r="4" fill="#D97706" />
      <text x="649" y="220" textAnchor="middle" fill="#1B365D" fontSize="9" fontWeight="bold" fontFamily="serif">ANTI-RAGGING</text>
      <text x="649" y="232" textAnchor="middle" fill="#1B365D" fontSize="8" fontFamily="serif">HELPLINE: 1800-180-5522</text>
      {[244, 258, 272].map((ty) => (
        <rect key={ty} x="596" y={ty} width={80 + (ty % 15)} height="7" rx="1" fill="#78716C" opacity="0.45" />
      ))}

      {/* Overhead Tube Lamp — frosted with warm glow */}
      <rect x="510" y="72" width="180" height="16" rx="8" fill="#FEF9EE" stroke="#E8D8A0" strokeWidth="1.5" />
      <rect x="520" y="76" width="160" height="8" rx="4" fill="#FFFFFF" opacity="0.5" />
      <polygon points="510,88 690,88 840,460 370,460" fill="url(#ceilingGlow)" />
    </svg>
  );
}

/* Foreground Props — environment-specific furniture details */
function ForegroundProp({ environment }) {
  if (environment === 'police') {
    return (
      <svg viewBox="0 0 1200 128" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
        <defs>
          <linearGradient id="deskPolFg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A5538" />
            <stop offset="100%" stopColor="#4A3220" />
          </linearGradient>
          <pattern id="woodFgPol" x="0" y="0" width="30" height="8" patternUnits="userSpaceOnUse">
            <rect width="30" height="8" fill="#7A5538" />
            <line x1="0" y1="2" x2="30" y2="2.4" stroke="#8A6040" strokeWidth="0.6" opacity="0.5" />
            <line x1="0" y1="5.5" x2="30" y2="5.2" stroke="#5A3C20" strokeWidth="0.4" opacity="0.4" />
          </pattern>
        </defs>
        {/* Desk top surface */}
        <rect x="0" y="0" width="1200" height="18" fill="url(#woodFgPol)" />
        {/* Desk front face */}
        <rect x="0" y="18" width="1200" height="110" fill="url(#deskPolFg)" />
        {/* Desk top highlight */}
        <rect x="0" y="0" width="1200" height="4" fill="#A07858" />
        {/* Desk edge shadow */}
        <rect x="0" y="18" width="1200" height="6" fill="#2E1E0E" opacity="0.4" />
        {/* Register book on desk */}
        <rect x="80" y="-22" width="140" height="20" rx="2" fill="#1B365D" stroke="#132742" strokeWidth="1.5" />
        <rect x="88" y="-20" width="124" height="2" fill="#FAF8F5" opacity="0.4" />
        {/* Pen */}
        <rect x="236" y="-18" width="4" height="14" rx="2" fill="#C2592B" />
        {/* Stamp pad */}
        <rect x="980" y="-18" width="52" height="16" rx="3" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        <rect x="986" y="-14" width="40" height="8" rx="1" fill="#6B7280" opacity="0.5" />
      </svg>
    );
  }
  if (environment === 'university') {
    return (
      <svg viewBox="0 0 1200 128" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
        <defs>
          <linearGradient id="deskUniFg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8A6540" />
            <stop offset="100%" stopColor="#5A3C22" />
          </linearGradient>
          <pattern id="woodFgUni" x="0" y="0" width="25" height="8" patternUnits="userSpaceOnUse">
            <rect width="25" height="8" fill="#8A6540" />
            <line x1="0" y1="2" x2="25" y2="2.2" stroke="#9A7050" strokeWidth="0.5" opacity="0.5" />
            <line x1="0" y1="5.5" x2="25" y2="5.3" stroke="#6A4820" strokeWidth="0.4" opacity="0.4" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="1200" height="16" fill="url(#woodFgUni)" />
        <rect x="0" y="16" width="1200" height="112" fill="url(#deskUniFg)" />
        <rect x="0" y="0" width="1200" height="4" fill="#A87850" />
        <rect x="0" y="16" width="1200" height="6" fill="#2E1E0E" opacity="0.35" />
        {/* Stack of books on desk */}
        <rect x="60" y="-38" width="120" height="18" rx="2" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1" />
        <rect x="60" y="-52" width="110" height="16" rx="2" fill="#1B365D" stroke="#132742" strokeWidth="1" />
        <rect x="60" y="-64" width="104" height="14" rx="2" fill="#C2592B" stroke="#A0401C" strokeWidth="1" />
        {/* Reading lamp */}
        <rect x="980" y="-50" width="6" height="50" fill="#374151" />
        <ellipse cx="994" cy="-52" rx="22" ry="10" fill="#D97706" opacity="0.9" />
        <ellipse cx="994" cy="-52" rx="16" ry="6" fill="#FEF3C7" opacity="0.6" />
      </svg>
    );
  }
  if (environment === 'govt') {
    return (
      <svg viewBox="0 0 1200 128" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
        <defs>
          <linearGradient id="deskGovtFg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6B4F38" />
            <stop offset="100%" stopColor="#3D2814" />
          </linearGradient>
          <pattern id="woodFgGovt" x="0" y="0" width="28" height="8" patternUnits="userSpaceOnUse">
            <rect width="28" height="8" fill="#6B4F38" />
            <line x1="0" y1="2.2" x2="28" y2="2" stroke="#7B5A40" strokeWidth="0.5" opacity="0.5" />
            <line x1="0" y1="5.8" x2="28" y2="5.5" stroke="#503820" strokeWidth="0.4" opacity="0.4" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="1200" height="18" fill="url(#woodFgGovt)" />
        <rect x="0" y="18" width="1200" height="110" fill="url(#deskGovtFg)" />
        <rect x="0" y="0" width="1200" height="4" fill="#8A6848" />
        <rect x="0" y="18" width="1200" height="6" fill="#1A0E04" opacity="0.4" />
        {/* File stack */}
        <rect x="100" y="-28" width="90" height="12" rx="1" fill="#FAF8F5" stroke="#C2592B" strokeWidth="1.5" />
        <rect x="100" y="-38" width="86" height="12" rx="1" fill="#FAF8F5" stroke="#1B365D" strokeWidth="1.5" />
        <rect x="100" y="-46" width="80" height="10" rx="1" fill="#FAF8F5" stroke="#8A674D" strokeWidth="1" />
        {/* Rubber stamp */}
        <rect x="230" y="-24" width="38" height="22" rx="3" fill="#374151" stroke="#1F2937" strokeWidth="1" />
        <rect x="236" y="-18" width="26" height="12" rx="1" fill="#C2592B" opacity="0.9" />
        {/* Nameplate */}
        <rect x="520" y="-18" width="160" height="16" rx="2" fill="#D97706" opacity="0.9" />
        <rect x="528" y="-14" width="144" height="8" rx="1" fill="#FAF8F5" opacity="0.5" />
      </svg>
    );
  }
  // hostel / default
  return (
    <svg viewBox="0 0 1200 128" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
      <defs>
        <linearGradient id="deskHostelFg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A5A38" />
          <stop offset="100%" stopColor="#4A3420" />
        </linearGradient>
        <pattern id="woodFgHostel" x="0" y="0" width="22" height="7" patternUnits="userSpaceOnUse">
          <rect width="22" height="7" fill="#7A5A38" />
          <line x1="0" y1="2" x2="22" y2="2.2" stroke="#8A6540" strokeWidth="0.5" opacity="0.5" />
          <line x1="0" y1="5" x2="22" y2="4.8" stroke="#5A3C20" strokeWidth="0.4" opacity="0.4" />
        </pattern>
      </defs>
      {/* Corridor baseboard / railing */}
      <rect x="0" y="0" width="1200" height="12" fill="url(#woodFgHostel)" />
      <rect x="0" y="12" width="1200" height="116" fill="url(#deskHostelFg)" />
      <rect x="0" y="0" width="1200" height="3" fill="#9A7050" />
      <rect x="0" y="12" width="1200" height="5" fill="#1E0E04" opacity="0.4" />
    </svg>
  );
}
