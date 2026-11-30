import React from 'react';
import { 
  Heart, 
  MessageCircle, 
  ArrowUpRight, 
  Zap, 
  Radio, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget,
  ConstellationNodeGraph,
  CharacterWatermark,
  IntertwinedWavySMark,
  AnniversaryTenStamp,
  BRAND_COLORS
} from '../brand/BrandMotifs.jsx';
import NewXTileMotif from './NewXTileMotifs.jsx';

export default function InstagramPostTile({ post, onClick, isSelected, isMini = false }) {
  const {
    id,
    pillar,
    pillarColor = BRAND_COLORS.red,
    bg = BRAND_COLORS.white,
    textColor = BRAND_COLORS.black,
    headline,
    subheadline,
    bodyText,
    motif,
    image,
    cropShape,
    tileImage, // Direct slide crop preview if available
    likes = '2.8K',
    gridPosition,
    arrow = true
  } = post;

  const isLightBg = bg === '#FFFFFF' || bg === '#F4F4F4';

  return (
    <div
      onClick={onClick}
      className={`relative aspect-square overflow-hidden cursor-pointer group select-none transition-all duration-300 ${
        isSelected ? 'ring-4 ring-[#D1211E] scale-[0.98]' : 'hover:scale-[0.99] hover:shadow-lg'
      }`}
      style={{ backgroundColor: bg }}
    >
      {/* CASE A: DIRECT SLIDE CROP PREVIEW (100% Fidelity to Slide 22/23) */}
      {tileImage ? (
        <div className="absolute inset-0">
          <img 
            src={tileImage} 
            alt={headline || 'NXT LVL Post'} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        </div>
      ) : (
        /* CASE B: GENERATIVE INTERACTIVE GRAPHIC TILES BASED ON SLIDES 22 & 23 */
        <>
          {/* 1. BACKGROUND PHOTOGRAPHY & SHAPE MASKS */}
          <NewXTileMotif cropShape={cropShape} image={image} isMini={isMini} post={post} />

          {/* Style 1: Stacked TALENT (poppy red background + B&W portrait + massive white letters) */}
          {cropShape === 'stacked-talent' && (
            <div className="absolute inset-0 bg-[#D1211E] overflow-hidden">
              {/* Right half/portrait photo */}
              {image && (
                <div className="absolute right-0 top-0 bottom-0 w-3/5 overflow-hidden">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D1211E] via-transparent to-transparent" />
                </div>
              )}
              {/* Massive stacked TALENT typography */}
              <div className="absolute inset-0 flex flex-col justify-center px-3 z-10 pointer-events-none">
                <span className={`font-condensed font-black text-white tracking-tighter leading-none select-none opacity-95 ${isMini ? 'text-2xl' : 'text-5xl sm:text-6xl'}`}>
                  TAL
                </span>
                <span className={`font-condensed font-black text-white tracking-tighter leading-none select-none opacity-95 ${isMini ? 'text-2xl' : 'text-5xl sm:text-6xl'}`}>
                  ENT
                </span>
              </div>
            </div>
          )}

          {/* Style 2: Red / Blue Crescent Portrait (B&W photo framed by circular color arc) */}
          {cropShape === 'crescent-portrait' && (
            <div className="absolute inset-0 bg-white overflow-hidden">
              {/* Red Crescent shape */}
              <div 
                className="absolute -top-12 -right-12 w-48 h-48 sm:w-56 sm:h-56 rounded-full"
                style={{ backgroundColor: motif === 'blue-crescent' ? BRAND_COLORS.blue : BRAND_COLORS.red }}
              />
              {/* Circular B&W Photo Cutout */}
              {image && (
                <div className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-tl-full overflow-hidden border-t-4 border-l-4 border-white shadow-2xl">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              )}
              {/* Bottom circular accent */}
              <div 
                className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full"
                style={{ backgroundColor: motif === 'blue-crescent' ? BRAND_COLORS.red : BRAND_COLORS.red }}
              />
            </div>
          )}

          {/* Style 3: Triple Photo Bubbles Connected by Constellation Nodes */}
          {cropShape === 'triple-nodes' && (
            <div className="absolute inset-0 bg-[#4076E6] p-4 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 opacity-40">
                <ConstellationNodeGraph color="#FFFFFF" />
              </div>
              <div className="relative z-10 flex gap-2 justify-end pt-2">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img src="/assets/photos/darkwoods_1.jpg" alt="" className="w-full h-full object-cover filter grayscale" />
                </div>
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#D1211E] shadow-md transform -translate-y-2">
                  <img src="/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg" alt="" className="w-full h-full object-cover filter grayscale" />
                </div>
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img src="/assets/photos/nxt_level_imp.jpg" alt="" className="w-full h-full object-cover filter grayscale" />
                </div>
              </div>
            </div>
          )}

          {/* Style 4: Radiating Spikes Burst behind subject */}
          {cropShape === 'spikes-burst' && (
            <div className="absolute inset-0 bg-white overflow-hidden">
              {/* Radiating spikes SVG in corner */}
              <div className="absolute -bottom-6 -left-6 pointer-events-none opacity-90">
                <svg width="120" height="120" viewBox="0 0 100 100" fill="none">
                  <line x1="10" y1="90" x2="10" y2="20" stroke="#D1211E" strokeWidth="5" strokeLinecap="round" />
                  <line x1="10" y1="90" x2="35" y2="30" stroke="#000000" strokeWidth="4" strokeLinecap="round" />
                  <line x1="10" y1="90" x2="60" y2="45" stroke="#D1211E" strokeWidth="4" strokeLinecap="round" />
                  <line x1="10" y1="90" x2="80" y2="70" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
                  <line x1="10" y1="90" x2="90" y2="90" stroke="#D1211E" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              {/* B&W Photo cutout on right */}
              {image && (
                <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
                </div>
              )}
            </div>
          )}

          {/* Style 5: Concert Crowd under Blue & Red Circular Arcs */}
          {cropShape === 'concert-arcs' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-75 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Blue Circular Arc mask at bottom */}
              <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#4076E6]/85" />
              {/* Thin circular line orbits */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" fill="none">
                <circle cx="80" cy="20" r="16" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.6" />
                <circle cx="80" cy="20" r="2" fill="#D1211E" />
                <circle cx="20" cy="80" r="28" stroke="#D1211E" strokeWidth="1" strokeDasharray="6 4" opacity="0.8" />
              </svg>
            </div>
          )}

          {/* Style 6: Process Bars (Vertical Red & Blue bars on dark card) */}
          {cropShape === 'process-bars' && (
            <div className="absolute inset-0 bg-black overflow-hidden p-4 flex flex-col justify-between">
              {image && (
                <div className="absolute inset-0 opacity-30">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale" />
                </div>
              )}
              {/* Left Accent Bars */}
              <div className="absolute left-3 top-8 bottom-12 w-1.5 flex flex-col gap-1 z-10">
                <div className="h-1/3 w-full bg-[#D1211E] rounded-full" />
                <div className="h-2/3 w-full bg-[#4076E6] rounded-full" />
              </div>
            </div>
          )}

          {/* Style 7: Continuous Wavy Ribbon (Flows through the post) */}
          {cropShape === 'wavy-ribbon' && (
            <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: bg }}>
              {image && (
                <div className="absolute inset-0">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125 opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
              )}
              {/* Bold Wavy Graphic Flow */}
              <div className="absolute inset-x-0 bottom-6 z-10">
                <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={5} withShadow={true} />
              </div>
            </div>
          )}

          {/* Style 8: Full Bleed Photo with Solid Bottom Arc */}
          {cropShape === 'photo-bottom-arc' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {image && (
                <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
              )}
              {/* Solid Blue / Red arc at bottom */}
              <div 
                className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full"
                style={{ backgroundColor: motif === 'red-arc' ? BRAND_COLORS.red : BRAND_COLORS.blue }}
              />
            </div>
          )}

          {/* Style 9: Mascot Silhouette Centerpiece */}
          {cropShape === 'mascot-center' && (
            <div className="absolute inset-0 bg-black flex flex-col items-center justify-center p-4">
              <div className="relative mb-2">
                <img 
                  src="/assets/brand/nxt-character-icon.png" 
                  alt="NXT LVL Mascot" 
                  className="w-16 h-16 object-contain filter drop-shadow-[0_0_12px_rgba(209,33,30,0.4)]"
                />
              </div>
              <WavyArmDivider color="#4076E6" strokeWidth={3} className="w-24 my-1" />
            </div>
          )}

          {/* Style 10: 10th Anniversary Campaign Hero Tile */}
          {cropShape === 'anniversary-10' && (
            <div className="absolute inset-0 bg-white overflow-hidden p-4 flex flex-col justify-between">
              {/* Subtle background rays */}
              <div className="absolute -top-10 -right-10 pointer-events-none opacity-20">
                <RadiatingSpikesBurst size={140} />
              </div>
              <div className="relative z-10 flex justify-end">
                <AnniversaryTenStamp size={36} />
              </div>
              {/* Giant 10 watermarked in background */}
              <div className="absolute bottom-2 right-2 pointer-events-none select-none">
                <span className="font-condensed font-black text-7xl sm:text-8xl text-black/[0.07] leading-none">
                  10
                </span>
              </div>
            </div>
          )}

          {/* Style 11: Half-Moon Geometric Cutout with Overlapping Shapes */}
          {cropShape === 'half-moon-geometry' && (
            <div className="absolute inset-0 bg-white overflow-hidden">
              {/* Large blue/red circular shape cutting post */}
              <div 
                className="absolute -top-16 -left-16 w-48 h-48 sm:w-56 sm:h-56 rounded-full"
                style={{ backgroundColor: motif === 'blue-moon' ? BRAND_COLORS.blue : BRAND_COLORS.red }}
              />
              {/* Overlapping secondary circle */}
              <div 
                className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full"
                style={{ backgroundColor: motif === 'blue-moon' ? BRAND_COLORS.red : BRAND_COLORS.blue }}
              />
              {/* Circular B&W photo inset */}
              {image && (
                <div className="absolute inset-y-6 right-4 w-1/2 rounded-full overflow-hidden border-2 border-white shadow-xl">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
              )}
            </div>
          )}

          {/* Style 12: Single Circular Photo Bubble with Constellation Node Lines */}
          {cropShape === 'single-node-bubble' && (
            <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: bg }}>
              {/* Constellation lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" fill="none">
                <line x1="20" y1="20" x2="65" y2="40" stroke={bg === '#4076E6' ? '#FFFFFF' : '#4076E6'} strokeWidth="0.75" strokeDasharray="3 3" opacity="0.6" />
                <line x1="65" y1="40" x2="85" y2="80" stroke={bg === '#4076E6' ? '#FFFFFF' : '#4076E6'} strokeWidth="0.75" strokeDasharray="3 3" opacity="0.6" />
                <circle cx="20" cy="20" r="2.5" fill="#D1211E" />
                <circle cx="85" cy="80" r="4" fill={bg === '#4076E6' ? '#FFFFFF' : '#4076E6'} />
              </svg>
              {/* Circular photo bubble */}
              {image && (
                <div className="absolute top-4 right-4 w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-white shadow-xl">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
              )}
            </div>
          )}

          {/* Style 13: Stacked Split Lettering with custom words */}
          {cropShape === 'stacked-split-text' && (
            <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: bg }}>
              {image && (
                <div className="absolute right-0 top-0 bottom-0 w-3/5 overflow-hidden">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${bg}, transparent)` }} />
                </div>
              )}
              <div className="absolute inset-0 flex flex-col justify-center px-3 z-10 pointer-events-none">
                <span className={`font-condensed font-black text-white tracking-tighter leading-none select-none opacity-95 ${isMini ? 'text-2xl' : 'text-5xl sm:text-6xl'}`}>
                  {post.splitTop || 'TAL'}
                </span>
                <span className={`font-condensed font-black text-white tracking-tighter leading-none select-none opacity-95 ${isMini ? 'text-2xl' : 'text-5xl sm:text-6xl'}`}>
                  {post.splitBottom || 'ENT'}
                </span>
              </div>
            </div>
          )}

          {/* Style 14: X-PATH TOP-LEFT ARM (Post 01) */}
          {cropShape === 'x-path-tl' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {/* Underlying B&W photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Diagonal Poppy Red Band (TL to BR) */}
              <div 
                className="absolute inset-0 bg-[#D1211E] transition-opacity duration-300"
                style={{
                  clipPath: 'polygon(0 0, 30% 0, 100% 70%, 100% 100%, 70% 100%, 0 30%)'
                }}
              >
                {image && (
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-150 mix-blend-multiply opacity-85" 
                  />
                )}
              </div>
              {/* Electric Cobalt Accent Border Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="0" y1="30" x2="70" y2="100" stroke="#4076E6" strokeWidth={isMini ? "2" : "3.5"} strokeLinecap="square" />
                <line x1="30" y1="0" x2="100" y2="70" stroke="#FFFFFF" strokeWidth={isMini ? "1" : "1.5"} opacity="0.75" strokeDasharray="4 2" />
              </svg>
              {/* Subtle Direction Arrow */}
              <div className="absolute bottom-2 right-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↘
              </div>
            </div>
          )}

          {/* Style 15: X-PATH TOP-RIGHT ARM (Post 03) */}
          {cropShape === 'x-path-tr' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {/* Underlying B&W photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Diagonal Poppy Red Band (TR to BL) */}
              <div 
                className="absolute inset-0 bg-[#D1211E] transition-opacity duration-300"
                style={{
                  clipPath: 'polygon(70% 0, 100% 0, 100% 30%, 30% 100%, 0 100%, 0 70%)'
                }}
              >
                {image && (
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-150 mix-blend-multiply opacity-85" 
                  />
                )}
              </div>
              {/* Electric Cobalt Accent Border Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="70" y1="0" x2="0" y2="70" stroke="#4076E6" strokeWidth={isMini ? "2" : "3.5"} strokeLinecap="square" />
                <line x1="100" y1="30" x2="30" y2="100" stroke="#FFFFFF" strokeWidth={isMini ? "1" : "1.5"} opacity="0.75" strokeDasharray="4 2" />
              </svg>
              {/* Subtle Direction Arrow */}
              <div className="absolute bottom-2 left-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↙
              </div>
            </div>
          )}

          {/* Style 16: X-PATH CENTER EPICENTER (Post 05 - The Heart of the Roman 'X') */}
          {cropShape === 'x-path-center' && (
            <div className="absolute inset-0 bg-black overflow-hidden flex items-center justify-center">
              {/* Deep black background with subtle contrast */}
              <div className="absolute inset-0 bg-[#050505]" />
              
              {/* Underlying B&W Photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-20 group-hover:scale-105 transition-transform duration-700" 
                />
              )}

              {/* Crossing Diagonal 1 (TL to BR) */}
              <div 
                className="absolute inset-0 bg-[#D1211E]"
                style={{
                  clipPath: 'polygon(0 0, 30% 0, 100% 70%, 100% 100%, 70% 100%, 0 30%)'
                }}
              />

              {/* Crossing Diagonal 2 (TR to BL) */}
              <div 
                className="absolute inset-0 bg-[#D1211E]"
                style={{
                  clipPath: 'polygon(70% 0, 100% 0, 100% 30%, 30% 100%, 0 100%, 0 70%)'
                }}
              />

              {/* Center Diamond Intersection */}
              <div 
                className="absolute inset-0 bg-[#D1211E]"
                style={{
                  clipPath: 'polygon(50% 30%, 70% 50%, 50% 70%, 30% 50%)'
                }}
              />

              {/* Accent strokes outlining the X arms and center intersection */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Cobalt crossing borders */}
                <line x1="0" y1="30" x2="70" y2="100" stroke="#4076E6" strokeWidth={isMini ? "1.5" : "3"} />
                <line x1="30" y1="0" x2="100" y2="70" stroke="#4076E6" strokeWidth={isMini ? "1.5" : "3"} />
                <line x1="70" y1="0" x2="0" y2="70" stroke="#4076E6" strokeWidth={isMini ? "1.5" : "3"} />
                <line x1="100" y1="30" x2="30" y2="100" stroke="#4076E6" strokeWidth={isMini ? "1.5" : "3"} />
                {/* Center diamond white accent */}
                <polygon points="50,30 70,50 50,70 30,50" fill="none" stroke="#FFFFFF" strokeWidth={isMini ? "1" : "2"} opacity="0.9" />
              </svg>

              {/* Top Notch Spikes Crown */}
              <div className="absolute top-1 inset-x-0 flex justify-center z-10 pointer-events-none">
                <div className={`transform ${isMini ? 'scale-50' : 'scale-90'}`}>
                  <RadiatingSpikesBurst size={isMini ? 24 : 38} />
                </div>
              </div>

              {/* Centerpiece: Concentric Eye + Giant Roman 'X' + 10 Years Badge */}
              <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none select-none">
                <div className="flex flex-col items-center">
                  <span className={`font-condensed font-black text-white tracking-tighter leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] ${isMini ? 'text-3xl' : 'text-6xl sm:text-7xl'}`}>
                    X
                  </span>
                  <div className={`flex items-center gap-1.5 bg-black/90 px-2.5 py-0.5 rounded-full border border-white/40 shadow-lg ${isMini ? 'mt-0.5 scale-75' : 'mt-1'}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4076E6] animate-pulse" />
                    <span className="font-extended text-[7px] sm:text-[9px] font-black text-white tracking-widest uppercase">
                      10 YEARS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Style 17: X-PATH BOTTOM-LEFT ARM (Post 07) */}
          {cropShape === 'x-path-bl' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {/* Underlying B&W photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Diagonal Poppy Red Band (BL to TR) */}
              <div 
                className="absolute inset-0 bg-[#D1211E] transition-opacity duration-300"
                style={{
                  clipPath: 'polygon(70% 0, 100% 0, 100% 30%, 30% 100%, 0 100%, 0 70%)'
                }}
              >
                {image && (
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-150 mix-blend-multiply opacity-85" 
                  />
                )}
              </div>
              {/* Electric Cobalt Accent Border Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="70" y1="0" x2="0" y2="70" stroke="#FFFFFF" strokeWidth={isMini ? "1" : "1.5"} opacity="0.75" strokeDasharray="4 2" />
                <line x1="100" y1="30" x2="30" y2="100" stroke="#4076E6" strokeWidth={isMini ? "2" : "3.5"} strokeLinecap="square" />
              </svg>
              {/* Subtle Direction Arrow */}
              <div className="absolute top-2 right-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↗
              </div>
            </div>
          )}

          {/* Style 18: X-PATH BOTTOM-RIGHT ARM (Post 09) */}
          {cropShape === 'x-path-br' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {/* Underlying B&W photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Diagonal Poppy Red Band (BR to TL) */}
              <div 
                className="absolute inset-0 bg-[#D1211E] transition-opacity duration-300"
                style={{
                  clipPath: 'polygon(0 0, 30% 0, 100% 70%, 100% 100%, 70% 100%, 0 30%)'
                }}
              >
                {image && (
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-150 mix-blend-multiply opacity-85" 
                  />
                )}
              </div>
              {/* Electric Cobalt Accent Border Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="0" y1="30" x2="70" y2="100" stroke="#FFFFFF" strokeWidth={isMini ? "1" : "1.5"} opacity="0.75" strokeDasharray="4 2" />
                <line x1="30" y1="0" x2="100" y2="70" stroke="#4076E6" strokeWidth={isMini ? "2" : "3.5"} strokeLinecap="square" />
              </svg>
              {/* Subtle Direction Arrow */}
              <div className="absolute top-2 left-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↖
              </div>
            </div>
          )}

          {/* Style 19: X SUPPORTING TILE P02 (Pure White Negative Space + Constellation Nodes) */}
          {cropShape === 'x-support-p02' && (
            <div className="absolute inset-0 bg-white p-4 flex flex-col justify-between overflow-hidden">
              {/* Subtle light constellation lines */}
              <div className="absolute inset-0 opacity-25">
                <ConstellationNodeGraph color="#000000" />
              </div>
              {/* B&W circular photo bubbles */}
              <div className="relative z-10 flex gap-2 justify-end pt-2">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-black/20 shadow-md">
                  <img src="/assets/photos/darkwoods_1.jpg" alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#4076E6] shadow-md transform -translate-y-2">
                  <img src="/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg" alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-black/20 shadow-md">
                  <img src="/assets/photos/nxt_level_imp.jpg" alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
              </div>
            </div>
          )}

          {/* Style 20: X SUPPORTING TILE P04 (Pure White Negative Space + Minimal Portrait) */}
          {cropShape === 'x-support-p04' && (
            <div className="absolute inset-0 bg-white overflow-hidden p-3 flex flex-col justify-between">
              {/* Clean circular cutout B&W portrait with thin cobalt ring */}
              {image && (
                <div className="absolute right-3 top-8 w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#4076E6] shadow-xl">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              )}
              {/* Concentric Eye Accent in background */}
              <div className="absolute -bottom-6 -left-6 opacity-15 pointer-events-none">
                <ConcentricEyeTarget size={120} />
              </div>
            </div>
          )}

          {/* Style 21: X SUPPORTING TILE P06 (Deep Obsidian Black + Laser Stage Lights) */}
          {cropShape === 'x-support-p06' && (
            <div className="absolute inset-0 bg-black overflow-hidden">
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-150 opacity-60 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* White & Cobalt Laser beam orbits */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" fill="none">
                <circle cx="85" cy="15" r="22" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.5" />
                <circle cx="85" cy="15" r="2.5" fill="#4076E6" />
                <circle cx="15" cy="85" r="28" stroke="#FFFFFF" strokeWidth="0.75" strokeDasharray="4 3" opacity="0.4" />
                <line x1="85" y1="15" x2="30" y2="70" stroke="#4076E6" strokeWidth="0.75" opacity="0.6" strokeDasharray="3 3" />
              </svg>
            </div>
          )}

          {/* Style 22: X SUPPORTING TILE P08 (Pure White Negative Space + Architectural Production) */}
          {cropShape === 'x-support-p08' && (
            <div className="absolute inset-0 bg-white overflow-hidden p-3 flex flex-col justify-between">
              {/* B&W Production architecture photo inset */}
              {image && (
                <div className="absolute right-2 bottom-2 w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-black/15 shadow-md">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125 opacity-90" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>
              )}
              {/* Subtle vertical process lines in black and blue */}
              <div className="absolute left-3 top-8 bottom-12 w-1 flex flex-col gap-1 z-10 opacity-70">
                <div className="h-1/3 w-full bg-[#000000] rounded-full" />
                <div className="h-2/3 w-full bg-[#4076E6] rounded-full" />
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* CAMPAIGN 02 — THE LIVING X (AN X THAT FLOWS, MOVES AND CONNECTS)          */}
          {/* Inspired by the wavy raised arms & silhouette of the NXT LVL mascot       */}
          {/* ========================================================================= */}

          {/* Style 23: LIVING X - TILE 01 (Post 01 - Wave 1 Origin Top-Left) */}
          {cropShape === 'living-x-p01' && (
            <div className="absolute inset-0 bg-[#000000] overflow-hidden">
              {/* Underlying B&W Historical photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Organic Flowing Wave 1 (TL to BR) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Poppy Red Offset Shadow Outline */}
                <path
                  d="M -5 18 C 30 60, 62 48, 105 106"
                  stroke="#D1211E"
                  strokeWidth={isMini ? "14" : "26"}
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.95"
                />
                {/* Cobalt Blue Main Flowing Wavy Arm */}
                <path
                  d="M -5 12 C 30 54, 62 42, 105 100"
                  stroke="#4076E6"
                  strokeWidth={isMini ? "10" : "18"}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Inner Kinetic Dash Line */}
                <path
                  d="M -2 12 C 30 54, 62 42, 102 100"
                  stroke="#FFFFFF"
                  strokeWidth={isMini ? "1" : "2"}
                  strokeLinecap="round"
                  strokeDasharray="4 3"
                  opacity="0.8"
                  fill="none"
                />
                {/* Wavy Arm Finger Flares near origin */}
                <circle cx="8" cy="16" r={isMini ? "2" : "3.5"} fill="#D1211E" />
                <circle cx="16" cy="22" r={isMini ? "1.5" : "2.5"} fill="#4076E6" />
              </svg>
              {/* Subtle Direction Indicator */}
              <div className="absolute bottom-2 right-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↘
              </div>
            </div>
          )}

          {/* Style 24: LIVING X - TILE 02 (Post 02 - Support Top-Center) */}
          {cropShape === 'living-x-p02' && (
            <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden p-3 flex flex-col justify-between">
              {/* Constellation node line across top */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" fill="none">
                <line x1="10" y1="20" x2="50" y2="35" stroke="#4076E6" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                <line x1="50" y1="35" x2="90" y2="20" stroke="#D1211E" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                <circle cx="10" cy="20" r="2.5" fill="#4076E6" />
                <circle cx="50" cy="35" r="3.5" fill="#D1211E" />
                <circle cx="90" cy="20" r="2.5" fill="#4076E6" />
              </svg>
              {/* Red Crescent Framed B&W Community Portrait */}
              {image && (
                <div className="absolute right-3 top-8 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700" 
                  />
                  {/* Poppy Red Crescent Arc Overlay */}
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full border-4 border-[#D1211E] pointer-events-none" />
                </div>
              )}
              {/* Concentric Target Eye in background */}
              <div className="absolute -bottom-6 -left-6 opacity-15 pointer-events-none">
                <ConcentricEyeTarget size={100} />
              </div>
            </div>
          )}

          {/* Style 25: LIVING X - TILE 03 (Post 03 - Wave 2 Origin Top-Right) */}
          {cropShape === 'living-x-p03' && (
            <div className="absolute inset-0 bg-[#000000] overflow-hidden">
              {/* Underlying B&W Flyer Archive photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Organic Flowing Wave 2 (TR to BL) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Poppy Red Offset Shadow Outline */}
                <path
                  d="M 105 18 C 70 60, 38 48, -5 106"
                  stroke="#D1211E"
                  strokeWidth={isMini ? "14" : "26"}
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.95"
                />
                {/* Cobalt Blue Main Flowing Wavy Arm */}
                <path
                  d="M 105 12 C 70 54, 38 42, -5 100"
                  stroke="#4076E6"
                  strokeWidth={isMini ? "10" : "18"}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Inner Kinetic Dash Line */}
                <path
                  d="M 102 12 C 70 54, 38 42, -2 100"
                  stroke="#FFFFFF"
                  strokeWidth={isMini ? "1" : "2"}
                  strokeLinecap="round"
                  strokeDasharray="4 3"
                  opacity="0.8"
                  fill="none"
                />
                {/* Wavy Arm Finger Flares near origin */}
                <circle cx="92" cy="16" r={isMini ? "2" : "3.5"} fill="#D1211E" />
                <circle cx="84" cy="22" r={isMini ? "1.5" : "2.5"} fill="#4076E6" />
              </svg>
              {/* Subtle Direction Indicator */}
              <div className="absolute bottom-2 left-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↙
              </div>
            </div>
          )}

          {/* Style 26: LIVING X - TILE 04 (Post 04 - Support Mid-Left) */}
          {cropShape === 'living-x-p04' && (
            <div className="absolute inset-0 bg-[#000000] p-4 flex flex-col justify-between overflow-hidden">
              {/* Underlying B&W collaboration photo */}
              {image && (
                <div className="absolute inset-0 opacity-25">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
              )}
              {/* Constellation Network Graph */}
              <div className="absolute inset-0 opacity-40 pointer-events-none">
                <ConstellationNodeGraph color="#FFFFFF" />
              </div>
              {/* Character watermark badge */}
              <div className="absolute bottom-3 right-3 z-10">
                <CharacterWatermark variant="white" />
              </div>
            </div>
          )}

          {/* Style 27: LIVING X - TILE 05 (Post 05 - The Epicenter Intersection) */}
          {cropShape === 'living-x-p05' && (
            <div className="absolute inset-0 bg-[#000000] overflow-hidden flex items-center justify-center">
              {/* Deep black canvas with subtle texture */}
              <div className="absolute inset-0 bg-[#050505]" />

              {/* Underlying atmospheric crowd photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-20" 
                />
              )}

              {/* The Two Continuous Wavy Arms Intersecting (Pixel-Aligned to Tile Boundaries) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Wave 1 Offset Shadow (TL to BR) */}
                <path
                  d="M -5 6 C 24 34, 40 48, 50 54 C 60 60, 76 74, 105 106"
                  stroke="#D1211E"
                  strokeWidth={isMini ? "14" : "26"}
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.95"
                />
                {/* Wave 2 Offset Shadow (TR to BL) */}
                <path
                  d="M 105 6 C 76 34, 60 48, 50 54 C 40 60, 24 74, -5 106"
                  stroke="#D1211E"
                  strokeWidth={isMini ? "14" : "26"}
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.95"
                />
                {/* Wave 1 Core Cobalt Arm (TL to BR) */}
                <path
                  d="M -5 0 C 24 28, 40 42, 50 50 C 60 58, 76 72, 105 100"
                  stroke="#4076E6"
                  strokeWidth={isMini ? "10" : "18"}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Wave 2 Core Cobalt Arm (TR to BL) Crossing Over */}
                <path
                  d="M 105 0 C 76 28, 60 42, 50 50 C 40 58, 24 72, -5 100"
                  stroke="#4076E6"
                  strokeWidth={isMini ? "10" : "18"}
                  strokeLinecap="round"
                  fill="none"
                  style={{ mixBlendMode: 'screen' }}
                />

                {/* White Motion Contour Rings */}
                <circle cx="50" cy="50" r={isMini ? "16" : "24"} stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" fill="none" />
                <circle cx="50" cy="50" r={isMini ? "24" : "34"} stroke="#D1211E" strokeWidth="1" strokeDasharray="5 3" opacity="0.6" fill="none" />
              </svg>

              {/* Top Radiating Spikes Crown Burst */}
              <div className="absolute top-2 inset-x-0 flex justify-center z-20 pointer-events-none">
                <div className={`transform ${isMini ? 'scale-60' : 'scale-90'}`}>
                  <RadiatingSpikesBurst size={isMini ? 26 : 42} />
                </div>
              </div>

              {/* Center Focal Point: Concentric Eye Target + Stacked Manifesto */}
              <div className="relative z-30 flex flex-col items-center justify-center text-center pointer-events-none select-none px-2">
                <div className="mb-1">
                  <ConcentricEyeTarget size={isMini ? 24 : 38} />
                </div>

                <div className="flex flex-col items-center">
                  <span className={`font-condensed font-black text-white tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] ${isMini ? 'text-[11px]' : 'text-base sm:text-lg'}`}>
                    10 YEARS.
                  </span>
                  <span className={`font-condensed font-black text-[#D1211E] tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] ${isMini ? 'text-[11px]' : 'text-base sm:text-lg'}`}>
                    ONE COMMUNITY.
                  </span>
                  <span className={`font-condensed font-black text-white tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] ${isMini ? 'text-[11px]' : 'text-base sm:text-lg'}`}>
                    A NEW LEVEL.
                  </span>

                  <div className={`flex items-center gap-1 bg-black/90 px-2 py-0.5 rounded-full border border-white/30 shadow-md ${isMini ? 'mt-1 scale-75' : 'mt-1.5'}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4076E6] animate-pulse" />
                    <span className="font-extended text-[7px] sm:text-[8px] font-black text-white tracking-widest uppercase">
                      THE LIVING X
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Style 28: LIVING X - TILE 06 (Post 06 - Support Mid-Right) */}
          {cropShape === 'living-x-p06' && (
            <div className="absolute inset-0 bg-[#FFFFFF] overflow-hidden p-3 flex flex-col justify-between">
              {/* Event Crowd B&W photo with circular framing */}
              {image && (
                <div className="absolute left-3 top-8 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img 
                    src={image} 
                    alt="" 
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700" 
                  />
                  {/* Cobalt Blue Crescent Arc Overlay */}
                  <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border-4 border-[#4076E6] pointer-events-none" />
                </div>
              )}
              {/* Concentric Eye Orbit lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" fill="none">
                <circle cx="80" cy="80" r="24" stroke="#D1211E" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
                <circle cx="80" cy="80" r="3" fill="#4076E6" />
              </svg>
            </div>
          )}

          {/* Style 29: LIVING X - TILE 07 (Post 07 - Wave 2 Continuation Bottom-Left) */}
          {cropShape === 'living-x-p07' && (
            <div className="absolute inset-0 bg-[#000000] overflow-hidden">
              {/* Underlying B&W Timeline photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Organic Flowing Wave 2 Continuation (TR to BL) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Poppy Red Offset Shadow Outline (Enters top-right from Post 05 exit) */}
                <path
                  d="M 105 -2 C 72 46, 38 56, -5 94"
                  stroke="#D1211E"
                  strokeWidth={isMini ? "14" : "26"}
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.95"
                />
                {/* Cobalt Blue Main Flowing Wavy Arm */}
                <path
                  d="M 105 -8 C 72 40, 38 50, -5 88"
                  stroke="#4076E6"
                  strokeWidth={isMini ? "10" : "18"}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Inner Kinetic Dash Line */}
                <path
                  d="M 102 -8 C 72 40, 38 50, -2 88"
                  stroke="#FFFFFF"
                  strokeWidth={isMini ? "1" : "2"}
                  strokeLinecap="round"
                  strokeDasharray="4 3"
                  opacity="0.8"
                  fill="none"
                />
                {/* Wavy Arm Finger Flares near terminal */}
                <circle cx="8" cy="86" r={isMini ? "2" : "3.5"} fill="#D1211E" />
                <circle cx="16" cy="80" r={isMini ? "1.5" : "2.5"} fill="#4076E6" />
              </svg>
              {/* Subtle Direction Indicator */}
              <div className="absolute top-2 right-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↗
              </div>
            </div>
          )}

          {/* Style 30: LIVING X - TILE 08 (Post 08 - Support Bottom-Center) */}
          {cropShape === 'living-x-p08' && (
            <div className="absolute inset-0 bg-[#000000] overflow-hidden p-3 flex flex-col justify-between">
              {/* B&W production architecture photo */}
              {image && (
                <div className="absolute inset-0 opacity-25">
                  <img src={image} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                </div>
              )}
              {/* Vertical Process Methodology Bars */}
              <div className="absolute left-3 top-8 bottom-12 w-1.5 flex flex-col gap-1 z-10 opacity-80">
                <div className="h-1/4 w-full bg-[#D1211E] rounded-full" />
                <div className="h-1/4 w-full bg-[#4076E6] rounded-full" />
                <div className="h-1/4 w-full bg-[#FFFFFF] rounded-full" />
                <div className="h-1/4 w-full bg-[#4076E6] rounded-full" />
              </div>
              {/* Radiating Spikes Watermark */}
              <div className="absolute -bottom-6 -right-6 opacity-20 pointer-events-none">
                <RadiatingSpikesBurst size={100} />
              </div>
            </div>
          )}

          {/* Style 31: LIVING X - TILE 09 (Post 09 - Wave 1 Continuation Bottom-Right) */}
          {cropShape === 'living-x-p09' && (
            <div className="absolute inset-0 bg-[#000000] overflow-hidden">
              {/* Underlying B&W Celebration photo */}
              {image && (
                <img 
                  src={image} 
                  alt="" 
                  className="w-full h-full object-cover filter grayscale contrast-125 opacity-30 group-hover:scale-105 transition-transform duration-700" 
                />
              )}
              {/* Organic Flowing Wave 1 Continuation (TL to BR) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Poppy Red Offset Shadow Outline (Enters top-left from Post 05 exit) */}
                <path
                  d="M -5 -2 C 28 46, 62 56, 105 94"
                  stroke="#D1211E"
                  strokeWidth={isMini ? "14" : "26"}
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.95"
                />
                {/* Cobalt Blue Main Flowing Wavy Arm */}
                <path
                  d="M -5 -8 C 28 40, 62 50, 105 88"
                  stroke="#4076E6"
                  strokeWidth={isMini ? "10" : "18"}
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Inner Kinetic Dash Line */}
                <path
                  d="M -2 -8 C 28 40, 62 50, 102 88"
                  stroke="#FFFFFF"
                  strokeWidth={isMini ? "1" : "2"}
                  strokeLinecap="round"
                  strokeDasharray="4 3"
                  opacity="0.8"
                  fill="none"
                />
                {/* Wavy Arm Finger Flares near terminal */}
                <circle cx="92" cy="86" r={isMini ? "2" : "3.5"} fill="#D1211E" />
                <circle cx="84" cy="80" r={isMini ? "1.5" : "2.5"} fill="#4076E6" />
              </svg>
              {/* Subtle Direction Indicator */}
              <div className="absolute top-2 left-2 text-white font-mono text-[10px] font-black z-10 pointer-events-none drop-shadow">
                ↖
              </div>
            </div>
          )}

          {/* 2. OVERLAY TEXT & TYPOGRAPHY HIERARCHY */}
          <div className={`absolute inset-0 z-20 pointer-events-none flex flex-col justify-between ${isMini ? 'p-1' : 'p-3.5 sm:p-4'}`}>
            {/* Top Bar: Pillar Tag & Mini Glyph */}
            <div className="flex items-start justify-between gap-1">
              {pillar && !isMini && (
                <span
                  className="font-extended text-[7px] sm:text-[8px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded-sm truncate max-w-[80px] sm:max-w-none"
                  style={{
                    backgroundColor: textColor === '#FFFFFF' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.9)',
                    color: textColor === '#FFFFFF' ? '#FFFFFF' : '#000000',
                    borderLeft: `2.5px solid ${pillarColor}`
                  }}
                >
                  {pillar}
                </span>
              )}
              {pillar && isMini && (
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: pillarColor }}
                />
              )}

              {/* Top-Right Decorative Motif & Placeholder Tag */}
              <div className="flex items-center gap-1">
                {post.isPlaceholder && !isMini && (
                  <span className="text-[6.5px] font-mono uppercase px-1.5 py-0.5 rounded bg-black/70 text-neutral-200 font-bold border border-white/20 drop-shadow">
                    ARCHIVE PLACEHOLDER
                  </span>
                )}
                {motif === 'intertwined-s' && <IntertwinedWavySMark size={isMini ? 12 : 20} />}
                {motif === 'concentric-eye' && <ConcentricEyeTarget size={isMini ? 10 : 18} />}
                {motif === 'spikes' && <RadiatingSpikesBurst size={isMini ? 12 : 20} />}
                {motif === 'anniversary-10' && <AnniversaryTenStamp size={isMini ? 14 : 28} />}
                {motif === 'arrow-only' && !isMini && <ArrowRight className="w-3.5 h-3.5 text-white" />}
              </div>
            </div>

            {/* Center / Body: Massive Condensed Headline */}
            {cropShape !== 'x-path-center' && cropShape !== 'living-x-p05' ? (
              <div className={`my-auto ${cropShape === 'process-bars' && !isMini ? 'pl-4' : ''}`}>
                {headline && (
                  <h4
                    className={`font-condensed font-black uppercase tracking-tight leading-[0.92] drop-shadow-sm select-none ${
                      isMini ? 'text-[7px] line-clamp-1' : 'text-xl sm:text-2xl'
                    }`}
                    style={{ 
                      color: textColor,
                      textShadow: isLightBg ? '0 1px 3px rgba(255,255,255,0.9)' : '0 2px 4px rgba(0,0,0,0.8)'
                    }}
                  >
                    {headline}
                  </h4>
                )}

                {!isMini && subheadline && (
                  <p
                    className="text-[10px] sm:text-[11px] font-medium mt-1 leading-snug line-clamp-2"
                    style={{ 
                      color: textColor === '#FFFFFF' ? 'rgba(255,255,255,0.85)' : '#333333',
                      textShadow: isLightBg ? '0 1px 2px rgba(255,255,255,0.9)' : 'none'
                    }}
                  >
                    {subheadline}
                  </p>
                )}

                {!isMini && bodyText && (
                  <p
                    className="text-[9px] font-normal mt-1 leading-tight line-clamp-2 opacity-80"
                    style={{ color: textColor }}
                  >
                    {bodyText}
                  </p>
                )}
              </div>
            ) : cropShape === 'x-path-center' ? (
              /* Dedicated bottom caption bar for Center Roman X Tile */
              <div className="mt-auto mb-1 flex justify-center">
                <span className={`font-condensed font-bold uppercase tracking-wider text-white/90 drop-shadow select-none ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                  A DECADE OF EXTRAORDINARY
                </span>
              </div>
            ) : null}

            {/* Bottom Bar: Character Watermark + Arrow */}
            {!isMini && cropShape !== 'living-x-p05' && (
              <div className="flex items-end justify-between pt-1">
                <CharacterWatermark variant={textColor === '#FFFFFF' ? 'white' : 'black'} />
                {arrow && (
                  <span className="font-mono text-xs font-bold" style={{ color: textColor }}>
                    →
                  </span>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* 3. HOVER OVERLAY (Likes & View Post Action) */}
      {!isMini && (
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 text-white z-30">
          <div className="flex items-center gap-4 text-xs font-mono font-bold">
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4 fill-[#D1211E] text-[#D1211E]" />
              {likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4 fill-white text-white" />
              48
            </span>
          </div>
          <span className="px-2.5 py-1 bg-[#D1211E] text-white font-mono text-[9px] font-bold uppercase tracking-wider rounded">
            Inspect Tile #{gridPosition}
          </span>
        </div>
      )}
    </div>
  );
}
