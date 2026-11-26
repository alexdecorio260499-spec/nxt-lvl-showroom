import React from 'react';

export default function BrandLogo({ 
  variant = 'dark', // 'dark', 'light', 'character'
  size = 'md',
  className = '',
  showWordmark = true
}) {
  const sizeMap = {
    sm: { icon: 'h-8', text: 'text-base', sub: 'text-[8px]' },
    md: { icon: 'h-10', text: 'text-xl', sub: 'text-[9px]' },
    lg: { icon: 'h-14', text: 'text-2xl', sub: 'text-[10px]' },
    xl: { icon: 'h-20', text: 'text-3xl', sub: 'text-xs' }
  };

  const sz = sizeMap[size] || sizeMap.md;
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official Character Icon */}
      <img
        src="/assets/brand/nxt-character-icon.png"
        alt="NXT LVL"
        className={`${sz.icon} w-auto object-contain shrink-0`}
      />

      {/* Typography Lockup */}
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={`font-syne font-black tracking-tight ${sz.text} ${isLight ? 'text-black' : 'text-neutral-900'}`}>
            NXT<span className="text-[#4076E6]">LVL</span>
          </span>
          <span className={`font-mono uppercase tracking-[0.25em] ${sz.sub} font-bold text-[#D1211E] mt-0.5`}>
            Escape The Ordinary
          </span>
        </div>
      )}
    </div>
  );
}
