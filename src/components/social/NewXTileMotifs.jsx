import React from 'react';
import { 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget, 
  IntertwinedWavySMark, 
  WavyArmDivider 
} from '../brand/BrandMotifs.jsx';

export default function NewXTileMotif({ cropShape, image, isMini = false, post }) {
  // =========================================================================
  // 1. THE FLOWING X (CONCEPT 01) — PURE WHITE CANVAS
  // Two enormous flowing ribbons with Cobalt Blue body & Poppy Red offset outline
  // =========================================================================

  // Post 01: Top-Left diagonal entry
  if (cropShape === 'flowing-x-p01') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden">
        {/* Organic Flowing Wave (BL to TL exit) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M 105 102 C 62 58, 28 48, -5 8"
            stroke="#D1211E"
            strokeWidth={isMini ? "14" : "24"}
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <path
            d="M 105 96 C 62 52, 28 42, -5 2"
            stroke="#4076E6"
            strokeWidth={isMini ? "10" : "16"}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 102 96 C 62 52, 28 42, -2 2"
            stroke="#FFFFFF"
            strokeWidth={isMini ? "1" : "2"}
            strokeDasharray="4 3"
            fill="none"
            opacity="0.9"
          />
        </svg>

        {/* Circular photo bubble */}
        {image && (
          <div className="absolute top-4 right-4 w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-black/20 shadow-md">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
      </div>
    );
  }

  // Post 02: Support Top-Center
  if (cropShape === 'flowing-x-p02') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex justify-end opacity-20">
          <RadiatingSpikesBurst size={isMini ? 40 : 80} />
        </div>
        {image && (
          <div className="absolute left-4 top-8 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#D1211E] shadow-sm">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
        <div className="absolute bottom-4 right-4 opacity-70">
          <WavyArmDivider color="#4076E6" strokeWidth={2.5} className="w-24" />
        </div>
      </div>
    );
  }

  // Post 03: Top-Right diagonal entry
  if (cropShape === 'flowing-x-p03') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden">
        {/* Organic Flowing Wave (BL to TR exit) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M -5 102 C 38 58, 72 48, 105 8"
            stroke="#D1211E"
            strokeWidth={isMini ? "14" : "24"}
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <path
            d="M -5 96 C 38 52, 72 42, 105 2"
            stroke="#4076E6"
            strokeWidth={isMini ? "10" : "16"}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M -2 96 C 38 52, 72 42, 102 2"
            stroke="#FFFFFF"
            strokeWidth={isMini ? "1" : "2"}
            strokeDasharray="4 3"
            fill="none"
            opacity="0.9"
          />
        </svg>

        {/* Circular photo bubble */}
        {image && (
          <div className="absolute top-4 left-4 w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-black/20 shadow-md">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
      </div>
    );
  }

  // Post 04: Support Mid-Left
  if (cropShape === 'flowing-x-p04') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden p-4">
        {image && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-[#4076E6]/30 shadow-md">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
        <div className="absolute left-3 top-6 bottom-6 flex flex-col justify-between opacity-30 pointer-events-none">
          <div className="w-2 h-2 rounded-full bg-[#D1211E]" />
          <div className="w-0.5 h-16 bg-[#4076E6] mx-auto" />
          <div className="w-2 h-2 rounded-full bg-[#4076E6]" />
        </div>
      </div>
    );
  }

  // Post 05: Center Anchor (Intersection of the two flowing ribbons)
  if (cropShape === 'flowing-x-p05') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden flex items-center justify-center">
        {/* Crossing Flowing Waves */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Wave 1: TL to BR */}
          <path
            d="M -5 6 C 24 34, 40 48, 50 54 C 60 60, 76 74, 105 106"
            stroke="#D1211E"
            strokeWidth={isMini ? "14" : "24"}
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          {/* Wave 2: TR to BL */}
          <path
            d="M 105 6 C 76 34, 60 48, 50 54 C 40 60, 24 74, -5 106"
            stroke="#D1211E"
            strokeWidth={isMini ? "14" : "24"}
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          {/* Wave 1 Cobalt Core */}
          <path
            d="M -5 0 C 24 28, 40 42, 50 50 C 60 58, 76 72, 105 100"
            stroke="#4076E6"
            strokeWidth={isMini ? "10" : "16"}
            strokeLinecap="round"
            fill="none"
          />
          {/* Wave 2 Cobalt Core */}
          <path
            d="M 105 0 C 76 28, 60 42, 50 50 C 40 58, 24 72, -5 100"
            stroke="#4076E6"
            strokeWidth={isMini ? "10" : "16"}
            strokeLinecap="round"
            fill="none"
          />
          {/* Concentric rings */}
          <circle cx="50" cy="50" r={isMini ? "16" : "24"} stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" fill="none" />
        </svg>

        {/* Top Radiating Spikes */}
        <div className="absolute top-2 inset-x-0 flex justify-center z-10 pointer-events-none">
          <RadiatingSpikesBurst size={isMini ? 24 : 38} />
        </div>

        {/* Center Focal Symbol */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-2">
          <div className="mb-1">
            <ConcentricEyeTarget size={isMini ? 22 : 36} />
          </div>
          <div className="bg-white/95 px-3 py-1 rounded-full border border-black/10 shadow-md">
            <span className="font-condensed font-black text-black text-xs sm:text-sm tracking-tight uppercase block leading-none">
              10 YEARS IN MOTION
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Post 06: Support Mid-Right
  if (cropShape === 'flowing-x-p06') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden p-4">
        {image && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-[#D1211E]/30 shadow-md">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
        <div className="absolute right-3 top-4 bottom-4 flex flex-col justify-between opacity-30 pointer-events-none">
          <div className="w-2 h-2 rounded-full bg-[#4076E6]" />
          <div className="w-0.5 h-16 bg-[#D1211E] mx-auto" />
          <div className="w-2 h-2 rounded-full bg-[#D1211E]" />
        </div>
      </div>
    );
  }

  // Post 07: Bottom-Left diagonal entry
  if (cropShape === 'flowing-x-p07') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden">
        {/* Organic Flowing Wave (TR to BL exit) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M 105 -2 C 62 46, 28 56, -5 94"
            stroke="#D1211E"
            strokeWidth={isMini ? "14" : "24"}
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <path
            d="M 105 -8 C 62 40, 28 50, -5 88"
            stroke="#4076E6"
            strokeWidth={isMini ? "10" : "16"}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 102 -8 C 62 40, 28 50, -2 88"
            stroke="#FFFFFF"
            strokeWidth={isMini ? "1" : "2"}
            strokeDasharray="4 3"
            fill="none"
            opacity="0.9"
          />
        </svg>

        {image && (
          <div className="absolute bottom-4 right-4 w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-black/20 shadow-md">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
      </div>
    );
  }

  // Post 08: Support Bottom-Center
  if (cropShape === 'flowing-x-p08') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden p-4 flex flex-col justify-between">
        <div className="flex justify-start opacity-20">
          <RadiatingSpikesBurst size={isMini ? 40 : 80} />
        </div>
        {image && (
          <div className="absolute right-4 top-8 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#4076E6] shadow-sm">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
        <div className="absolute bottom-4 left-4 opacity-70">
          <WavyArmDivider color="#D1211E" strokeWidth={2.5} className="w-24" />
        </div>
      </div>
    );
  }

  // Post 09: Bottom-Right diagonal entry
  if (cropShape === 'flowing-x-p09') {
    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden">
        {/* Organic Flowing Wave (TL to BR exit) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M -5 -2 C 28 46, 62 56, 105 94"
            stroke="#D1211E"
            strokeWidth={isMini ? "14" : "24"}
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <path
            d="M -5 -8 C 28 40, 62 50, 105 88"
            stroke="#4076E6"
            strokeWidth={isMini ? "10" : "16"}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M -2 -8 C 28 40, 62 50, 102 88"
            stroke="#FFFFFF"
            strokeWidth={isMini ? "1" : "2"}
            strokeDasharray="4 3"
            fill="none"
            opacity="0.9"
          />
        </svg>

        {image && (
          <div className="absolute bottom-4 left-4 w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-black/20 shadow-md">
            <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 2. THE RADIATING X (CONCEPT 02) — PURE WHITE CANVAS
  // Built around the circular eye and radiating spikes bursting diagonally
  // =========================================================================

  if (cropShape && cropShape.startsWith('radiating-x-')) {
    const isCenter = cropShape === 'radiating-x-p05';
    const isTL = cropShape === 'radiating-x-p01';
    const isTR = cropShape === 'radiating-x-p03';
    const isBL = cropShape === 'radiating-x-p07';
    const isBR = cropShape === 'radiating-x-p09';

    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden">
        {isCenter && (
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Massive central sunburst / radiating rays */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
              {/* Diagonal radiation beams */}
              <line x1="50" y1="50" x2="0" y2="0" stroke="#D1211E" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
              <line x1="50" y1="50" x2="100" y2="0" stroke="#4076E6" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
              <line x1="50" y1="50" x2="0" y2="100" stroke="#4076E6" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
              <line x1="50" y1="50" x2="100" y2="100" stroke="#D1211E" strokeWidth="8" strokeLinecap="round" opacity="0.8" />

              <circle cx="50" cy="50" r="32" stroke="#D1211E" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
              <circle cx="50" cy="50" r="42" stroke="#4076E6" strokeWidth="1" strokeDasharray="5 3" fill="none" />
            </svg>

            <div className="relative z-10 flex flex-col items-center">
              <ConcentricEyeTarget size={isMini ? 32 : 50} />
              <div className="mt-2 bg-black text-white px-3 py-1 rounded-full text-[10px] font-mono font-bold">
                10 YEARS IN MOTION
              </div>
            </div>
          </div>
        )}

        {(isTL || isTR || isBL || isBR) && (
          <div className="absolute inset-0">
            {/* Diagonal radiating ray entering from center */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
              {isTL && <line x1="100" y1="100" x2="0" y2="0" stroke="#D1211E" strokeWidth="10" strokeLinecap="round" opacity="0.8" />}
              {isTR && <line x1="0" y1="100" x2="100" y2="0" stroke="#4076E6" strokeWidth="10" strokeLinecap="round" opacity="0.8" />}
              {isBL && <line x1="100" y1="0" x2="0" y2="100" stroke="#4076E6" strokeWidth="10" strokeLinecap="round" opacity="0.8" />}
              {isBR && <line x1="0" y1="0" x2="100" y2="100" stroke="#D1211E" strokeWidth="10" strokeLinecap="round" opacity="0.8" />}
            </svg>

            {/* Circular photo bubble */}
            {image && (
              <div className={`absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-3 border-white shadow-lg ${
                isTL ? 'top-4 right-4' : isTR ? 'top-4 left-4' : isBL ? 'bottom-4 right-4' : 'bottom-4 left-4'
              }`}>
                <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
              </div>
            )}
          </div>
        )}

        {!isCenter && !isTL && !isTR && !isBL && !isBR && (
          <div className="absolute inset-0 p-4 flex flex-col justify-between">
            {image && (
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-neutral-200 shadow-sm mx-auto my-auto">
                <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
              </div>
            )}
            <div className="flex justify-center opacity-30">
              <RadiatingSpikesBurst size={isMini ? 30 : 50} />
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. THE CONNECTED X (CONCEPT 03) — PURE WHITE CANVAS
  // Interconnected organic paths and circular network nodes
  // =========================================================================

  if (cropShape && cropShape.startsWith('connected-x-')) {
    const isCenter = cropShape === 'connected-x-p05';
    const isTL = cropShape === 'connected-x-p01';
    const isTR = cropShape === 'connected-x-p03';
    const isBL = cropShape === 'connected-x-p07';
    const isBR = cropShape === 'connected-x-p09';

    return (
      <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden">
        {isCenter && (
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Connected node nexus network */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
              <line x1="50" y1="50" x2="0" y2="0" stroke="#4076E6" strokeWidth="3" strokeDasharray="4 2" />
              <line x1="50" y1="50" x2="100" y2="0" stroke="#D1211E" strokeWidth="3" strokeDasharray="4 2" />
              <line x1="50" y1="50" x2="0" y2="100" stroke="#D1211E" strokeWidth="3" strokeDasharray="4 2" />
              <line x1="50" y1="50" x2="100" y2="100" stroke="#4076E6" strokeWidth="3" strokeDasharray="4 2" />

              <circle cx="50" cy="50" r="18" fill="#4076E6" opacity="0.15" />
              <circle cx="50" cy="50" r="12" fill="#D1211E" opacity="0.25" />
              <circle cx="50" cy="50" r="6" fill="#4076E6" />
            </svg>

            <div className="relative z-10 text-center">
              <div className="bg-white px-3 py-1 rounded-full border-2 border-black shadow-md">
                <span className="font-condensed font-black text-black text-xs sm:text-sm tracking-tight uppercase block leading-none">
                  10 YEARS IN MOTION
                </span>
              </div>
            </div>
          </div>
        )}

        {(isTL || isTR || isBL || isBR) && (
          <div className="absolute inset-0">
            {/* Connected node path */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
              {isTL && (
                <>
                  <line x1="100" y1="100" x2="40" y2="40" stroke="#4076E6" strokeWidth="3" strokeDasharray="4 2" />
                  <circle cx="40" cy="40" r="4" fill="#D1211E" />
                </>
              )}
              {isTR && (
                <>
                  <line x1="0" y1="100" x2="60" y2="40" stroke="#D1211E" strokeWidth="3" strokeDasharray="4 2" />
                  <circle cx="60" cy="40" r="4" fill="#4076E6" />
                </>
              )}
              {isBL && (
                <>
                  <line x1="100" y1="0" x2="40" y2="60" stroke="#D1211E" strokeWidth="3" strokeDasharray="4 2" />
                  <circle cx="40" cy="60" r="4" fill="#4076E6" />
                </>
              )}
              {isBR && (
                <>
                  <line x1="0" y1="0" x2="60" y2="60" stroke="#4076E6" strokeWidth="3" strokeDasharray="4 2" />
                  <circle cx="60" cy="60" r="4" fill="#D1211E" />
                </>
              )}
            </svg>

            {image && (
              <div className={`absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-black/20 shadow-md ${
                isTL ? 'top-4 left-4' : isTR ? 'top-4 right-4' : isBL ? 'bottom-4 left-4' : 'bottom-4 right-4'
              }`}>
                <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
              </div>
            )}
          </div>
        )}

        {!isCenter && !isTL && !isTR && !isBL && !isBR && (
          <div className="absolute inset-0 p-4 flex flex-col justify-between">
            {image && (
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#4076E6]/40 shadow-sm mx-auto my-auto">
                <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
              </div>
            )}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 100 100">
              <circle cx="20" cy="20" r="3" fill="#D1211E" />
              <line x1="20" y1="20" x2="80" y2="80" stroke="#4076E6" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="80" cy="80" r="3" fill="#4076E6" />
            </svg>
          </div>
        )}
      </div>
    );
  }

  return null;
}
