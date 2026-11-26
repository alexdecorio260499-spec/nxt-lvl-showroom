import React from 'react';

// Official NXT LVL Brand Logo using the actual character logo uploaded by user
export default function BrandLogo({ 
  variant = 'full', // 'full' (icon + wordmark), 'icon' (just character), 'horizontal'
  size = 'md',      // 'sm', 'md', 'lg', 'xl'
  className = '',
  light = true
}) {
  const sizeMap = {
    sm: { h: 'h-8', text: 'text-xs', iconH: 'h-8' },
    md: { h: 'h-11', text: 'text-sm', iconH: 'h-11' },
    lg: { h: 'h-14', text: 'text-base', iconH: 'h-14' },
    xl: { h: 'h-20', text: 'text-xl', iconH: 'h-20' }
  };

  const sz = sizeMap[size] || sizeMap.md;

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <img
          src="/assets/brand/nxt-character-icon.png"
          alt="NXT LVL Character"
          className={`${sz.iconH} w-auto object-contain filter drop-shadow-sm select-none hover:scale-105 transition-transform`}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/assets/brand/nxt-character-icon.png"
        alt="NXT LVL Character"
        className={`${sz.iconH} w-auto object-contain select-none`}
      />
      <div className="flex flex-col leading-none">
        <span className="font-syne font-black tracking-tight text-[#000000] text-lg sm:text-xl">
          NXT<span className="text-[#4076E6]">LVL</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#D1211E] font-bold mt-0.5">
          Escape The Ordinary
        </span>
      </div>
    </div>
  );
}

// Full graphic banner lockup
export function BrandFullLockup({ className = '', maxHeight = 'h-24' }) {
  return (
    <div className={`inline-block ${className}`}>
      <img
        src="/assets/brand/nxt-character-logo-transparent.png"
        alt="NXTLVL Escape The Ordinary"
        className={`${maxHeight} w-auto object-contain mx-auto`}
      />
    </div>
  );
}
