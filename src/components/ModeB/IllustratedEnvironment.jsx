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
            <stop offset="0%" stopColor="#E8DFD1" />
            <stop offset="60%" stopColor="#DDD2C0" />
            <stop offset="100%" stopColor="#D0C4B0" />
          </linearGradient>
          <linearGradient id="lampGlow" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#polWall)" />
        {/* Walnut Wainscoting paneling */}
        <rect x="0" y="380" width="1200" height="320" fill="#5C4738" stroke="#3D2D22" strokeWidth="2" />
        <rect x="0" y="374" width="1200" height="8" fill="#8A674D" />

        {/* Station Partition Windows */}
        {[80, 860].map((x, idx) => (
          <g key={idx} transform={`translate(${x}, 105)`}>
            <rect width="260" height="230" rx="4" fill="#453528" stroke="#32251B" strokeWidth="8" />
            <rect x="14" y="14" width="108" height="202" fill="#FAF5EE" opacity="0.85" />
            <rect x="138" y="14" width="108" height="202" fill="#FAF5EE" opacity="0.85" />
            {[45, 85, 125, 165].map((yPos) => (
              <line key={yPos} x1="12" y1={yPos} x2="248" y2={yPos} stroke="#8A674D" strokeWidth="2.5" />
            ))}
          </g>
        ))}

        {/* CCTV Dome */}
        <g transform="translate(245, 68)">
          <rect x="-18" y="-12" width="36" height="14" rx="3" fill="#6B5E52" />
          <path d="M-16 2 A16 16 0 0 0 16 2 Z" fill="#2E2319" stroke="#8A7B6E" strokeWidth="1.6" />
          <circle cx="5" cy="7" r="2.8" fill="#EF4444" />
        </g>

        {/* Center Plaque: State Police Emblem & Wall Clock */}
        <circle cx="600" cy="140" r="48" fill="#FAF8F5" stroke="#5C4738" strokeWidth="6" />
        <line x1="600" y1="140" x2="600" y2="110" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
        <line x1="600" y1="140" x2="624" y2="150" stroke="#C2592B" strokeWidth="3" strokeLinecap="round" />

        {/* Notice Board & State Ashoka Emblem */}
        <rect x="460" y="215" width="280" height="120" rx="6" fill="#453528" stroke="#B48A5A" strokeWidth="3" />
        <circle cx="600" cy="255" r="22" fill="#D97706" opacity="0.9" />
        <rect x="510" y="292" width="180" height="15" rx="2" fill="#FAF8F5" opacity="0.9" />

        {/* Overhead Lamp Cone */}
        <polygon points="560,0 640,0 800,550 400,550" fill="url(#lampGlow)" />
      </svg>
    );
  }

  if (environment === 'university') {
    return (
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="uniBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EDE5D8" />
            <stop offset="100%" stopColor="#E0D5C3" />
          </linearGradient>
          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#uniBg)" />
        <rect x="0" y="420" width="1200" height="280" fill="#5C4738" stroke="#3D2D22" strokeWidth="2" />
        <rect x="0" y="414" width="1200" height="8" fill="#8A674D" />

        {/* Bookshelves */}
        {[55, 865].map((bx, i) => (
          <g key={i} transform={`translate(${bx}, 85)`}>
            <rect width="280" height="330" fill="#453528" stroke="#2E2218" strokeWidth="5" />
            {[75, 155, 235].map((sy) => (
              <g key={sy}>
                <line x1="8" y1={sy} x2="272" y2={sy} stroke="#2E2218" strokeWidth="5" />
                {[20, 44, 70, 98, 128, 158, 190, 222].map((kx, k) => (
                  <rect
                    key={k}
                    x={kx}
                    y={sy - 54}
                    width="18"
                    height="52"
                    rx="1"
                    fill={['#1B365D', '#991B1B', '#C2592B', '#5C4738'][k % 4]}
                    stroke="#2E2218"
                    strokeWidth="0.8"
                  />
                ))}
              </g>
            ))}
          </g>
        ))}

        {/* Center Registrar Window with Venetian Blinds */}
        <rect x="420" y="70" width="360" height="290" fill="#FAF5EE" opacity="0.65" stroke="#5C4738" strokeWidth="8" />
        {[100, 130, 160, 190, 220, 250, 280, 310, 340].map((by) => (
          <line key={by} x1="425" y1={by} x2="775" y2={by} stroke="#5C4738" strokeWidth="4" opacity="0.6" />
        ))}

        <polygon points="420,80 780,80 1040,660 290,660" fill="url(#sunBeam)" />
      </svg>
    );
  }

  if (environment === 'govt') {
    return (
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="govtWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E5DDD0" />
            <stop offset="100%" stopColor="#D8CEBF" />
          </linearGradient>
        </defs>

        <rect width="1200" height="700" fill="url(#govtWall)" />
        <rect x="0" y="395" width="1200" height="305" fill="#5C4738" stroke="#3D2D22" strokeWidth="2" />

        {[120, 420, 780, 1080].map((px, i) => (
          <rect key={i} x={px - 22} y="0" width="44" height="520" fill="#CFC4B2" stroke="#B8AC99" strokeWidth="2" />
        ))}

        {/* Citizen Charter Board */}
        <rect x="450" y="90" width="300" height="190" rx="4" fill="#1B365D" stroke="#D1C7B7" strokeWidth="6" />
        <rect x="470" y="110" width="260" height="26" fill="#FAF8F5" opacity="0.95" />
        <rect x="470" y="152" width="200" height="11" fill="#D1C7B7" opacity="0.75" />
        <rect x="470" y="174" width="230" height="11" fill="#D1C7B7" opacity="0.75" />
        <rect x="470" y="196" width="170" height="11" fill="#D1C7B7" opacity="0.75" />

        {/* Window #04 Brass Counter Grille Frame */}
        <rect x="470" y="305" width="260" height="145" fill="#453528" opacity="0.8" stroke="#B48A5A" strokeWidth="6" />
        <rect x="520" y="280" width="160" height="32" rx="4" fill="#C2592B" />
        <text x="600" y="302" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">
          WINDOW #04
        </text>
        {[505, 540, 575, 610, 645, 680, 715].map((gx) => (
          <line key={gx} x1={gx} y1="312" x2={gx} y2="445" stroke="#B48A5A" strokeWidth="2.5" opacity="0.8" />
        ))}

        {/* File Docket Shelves */}
        {[165, 845].map((rx, idx) => (
          <g key={idx} transform={`translate(${rx}, 145)`}>
            <rect width="190" height="250" fill="#453528" stroke="#685240" strokeWidth="4" />
            {[60, 125, 190].map((ry) => (
              <g key={ry}>
                <line x1="5" y1={ry} x2="185" y2={ry} stroke="#685240" strokeWidth="4" />
                <rect x="18" y={ry - 34} width="68" height="30" fill="#FAF8F5" stroke="#C2592B" strokeWidth="1.5" />
                <rect x="96" y={ry - 28} width="74" height="24" fill="#FAF8F5" stroke="#1B365D" strokeWidth="1.5" />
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
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="700" fill="url(#corridorSky)" />

      {/* Perspective Left & Right Corridor Walls */}
      <polygon points="0,0 380,145 380,460 0,680" fill="#DFD4C4" stroke="#C4B49E" strokeWidth="2.5" />
      <polygon points="1200,0 820,145 820,460 1200,680" fill="#DFD4C4" stroke="#C4B49E" strokeWidth="2.5" />

      {/* Perspective Tiled Floor */}
      <polygon points="0,680 380,460 820,460 1200,680" fill="#D6C7B2" stroke="#B8A68F" strokeWidth="2" />
      <line x1="380" y1="460" x2="120" y2="700" stroke="#B8A68F" strokeWidth="2" />
      <line x1="500" y1="460" x2="400" y2="700" stroke="#B8A68F" strokeWidth="2" />
      <line x1="700" y1="460" x2="800" y2="700" stroke="#B8A68F" strokeWidth="2" />
      <line x1="820" y1="460" x2="1080" y2="700" stroke="#B8A68F" strokeWidth="2" />

      {/* Back Wall */}
      <rect x="380" y="145" width="440" height="315" fill="#E8DEC9" stroke="#C4B49E" strokeWidth="3" />

      {/* Room 304 Door Right */}
      <polygon points="880,190 1050,155 1050,535 880,490" fill="#5C4738" stroke="#3D2D22" strokeWidth="4" />
      <rect x="932" y="210" width="58" height="24" rx="2" fill="#FAF8F5" stroke="#3D2D22" strokeWidth="1" />
      <text x="961" y="227" textAnchor="middle" fill="#1B365D" fontSize="13.5" fontWeight="bold" fontFamily="monospace">
        RM 304
      </text>

      {/* Left Dorm Door */}
      <polygon points="150,155 320,190 320,490 150,535" fill="#5C4738" stroke="#3D2D22" strokeWidth="4" />

      {/* Cork Notice Board Center */}
      <rect x="460" y="180" width="280" height="155" rx="5" fill="#8A674D" stroke="#563D2B" strokeWidth="6" />
      <rect x="485" y="202" width="95" height="110" fill="#FEF3C7" opacity="0.95" />
      <rect x="605" y="206" width="110" height="72" fill="#FAF8F5" opacity="0.95" />

      {/* Overhead Tube Lamp */}
      <rect x="515" y="75" width="170" height="15" rx="7.5" fill="#FEF3C7" />
      <polygon points="515,90 685,90 820,460 380,460" fill="url(#ceilingGlow)" />
    </svg>
  );
}

/* Foreground Props */
function ForegroundProp({ environment }) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-[#5C4738] to-[#3D2D22] border-t-2 border-[#8A674D] shadow-2xl" />
  );
}
